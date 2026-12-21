(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var mg={exports:{}},sc={},gg={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var to=Symbol.for("react.element"),Tx=Symbol.for("react.portal"),Ax=Symbol.for("react.fragment"),bx=Symbol.for("react.strict_mode"),Cx=Symbol.for("react.profiler"),Rx=Symbol.for("react.provider"),Nx=Symbol.for("react.context"),Px=Symbol.for("react.forward_ref"),Lx=Symbol.for("react.suspense"),Dx=Symbol.for("react.memo"),Ux=Symbol.for("react.lazy"),Ff=Symbol.iterator;function Ix(t){return t===null||typeof t!="object"?null:(t=Ff&&t[Ff]||t["@@iterator"],typeof t=="function"?t:null)}var vg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_g=Object.assign,xg={};function Vs(t,e,n){this.props=t,this.context=e,this.refs=xg,this.updater=n||vg}Vs.prototype.isReactComponent={};Vs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Vs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function yg(){}yg.prototype=Vs.prototype;function yh(t,e,n){this.props=t,this.context=e,this.refs=xg,this.updater=n||vg}var Sh=yh.prototype=new yg;Sh.constructor=yh;_g(Sh,Vs.prototype);Sh.isPureReactComponent=!0;var Of=Array.isArray,Sg=Object.prototype.hasOwnProperty,Mh={current:null},Mg={key:!0,ref:!0,__self:!0,__source:!0};function Eg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Sg.call(e,i)&&!Mg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:to,type:t,key:s,ref:a,props:r,_owner:Mh.current}}function kx(t,e){return{$$typeof:to,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Eh(t){return typeof t=="object"&&t!==null&&t.$$typeof===to}function Fx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Bf=/\/+/g;function Nc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Fx(""+t.key):e.toString(36)}function dl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case to:case Tx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Nc(a,0):i,Of(r)?(n="",t!=null&&(n=t.replace(Bf,"$&/")+"/"),dl(r,e,n,"",function(u){return u})):r!=null&&(Eh(r)&&(r=kx(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Bf,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Of(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Nc(s,o);a+=dl(s,e,n,l,r)}else if(l=Ix(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Nc(s,o++),a+=dl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function go(t,e,n){if(t==null)return t;var i=[],r=0;return dl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ox(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Qt={current:null},hl={transition:null},Bx={ReactCurrentDispatcher:Qt,ReactCurrentBatchConfig:hl,ReactCurrentOwner:Mh};function wg(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:go,forEach:function(t,e,n){go(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return go(t,function(){e++}),e},toArray:function(t){return go(t,function(e){return e})||[]},only:function(t){if(!Eh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};je.Component=Vs;je.Fragment=Ax;je.Profiler=Cx;je.PureComponent=yh;je.StrictMode=bx;je.Suspense=Lx;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bx;je.act=wg;je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=_g({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Mh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Sg.call(e,l)&&!Mg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:to,type:t.type,key:r,ref:s,props:i,_owner:a}};je.createContext=function(t){return t={$$typeof:Nx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Rx,_context:t},t.Consumer=t};je.createElement=Eg;je.createFactory=function(t){var e=Eg.bind(null,t);return e.type=t,e};je.createRef=function(){return{current:null}};je.forwardRef=function(t){return{$$typeof:Px,render:t}};je.isValidElement=Eh;je.lazy=function(t){return{$$typeof:Ux,_payload:{_status:-1,_result:t},_init:Ox}};je.memo=function(t,e){return{$$typeof:Dx,type:t,compare:e===void 0?null:e}};je.startTransition=function(t){var e=hl.transition;hl.transition={};try{t()}finally{hl.transition=e}};je.unstable_act=wg;je.useCallback=function(t,e){return Qt.current.useCallback(t,e)};je.useContext=function(t){return Qt.current.useContext(t)};je.useDebugValue=function(){};je.useDeferredValue=function(t){return Qt.current.useDeferredValue(t)};je.useEffect=function(t,e){return Qt.current.useEffect(t,e)};je.useId=function(){return Qt.current.useId()};je.useImperativeHandle=function(t,e,n){return Qt.current.useImperativeHandle(t,e,n)};je.useInsertionEffect=function(t,e){return Qt.current.useInsertionEffect(t,e)};je.useLayoutEffect=function(t,e){return Qt.current.useLayoutEffect(t,e)};je.useMemo=function(t,e){return Qt.current.useMemo(t,e)};je.useReducer=function(t,e,n){return Qt.current.useReducer(t,e,n)};je.useRef=function(t){return Qt.current.useRef(t)};je.useState=function(t){return Qt.current.useState(t)};je.useSyncExternalStore=function(t,e,n){return Qt.current.useSyncExternalStore(t,e,n)};je.useTransition=function(){return Qt.current.useTransition()};je.version="18.3.1";gg.exports=je;var q=gg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zx=q,jx=Symbol.for("react.element"),Hx=Symbol.for("react.fragment"),Vx=Object.prototype.hasOwnProperty,Gx=zx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wx={key:!0,ref:!0,__self:!0,__source:!0};function Tg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Vx.call(e,i)&&!Wx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jx,type:t,key:s,ref:a,props:r,_owner:Gx.current}}sc.Fragment=Hx;sc.jsx=Tg;sc.jsxs=Tg;mg.exports=sc;var c=mg.exports,Ag={exports:{}},vn={},bg={exports:{}},Cg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(D,Z){var H=D.length;D.push(Z);e:for(;0<H;){var te=H-1>>>1,de=D[te];if(0<r(de,Z))D[te]=Z,D[H]=de,H=te;else break e}}function n(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var Z=D[0],H=D.pop();if(H!==Z){D[0]=H;e:for(var te=0,de=D.length,Oe=de>>>1;te<Oe;){var V=2*(te+1)-1,ie=D[V],me=V+1,oe=D[me];if(0>r(ie,H))me<de&&0>r(oe,ie)?(D[te]=oe,D[me]=H,te=me):(D[te]=ie,D[V]=H,te=V);else if(me<de&&0>r(oe,H))D[te]=oe,D[me]=H,te=me;else break e}}return Z}function r(D,Z){var H=D.sortIndex-Z.sortIndex;return H!==0?H:D.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],f=1,h=null,p=3,m=!1,g=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(D){for(var Z=n(u);Z!==null;){if(Z.callback===null)i(u);else if(Z.startTime<=D)i(u),Z.sortIndex=Z.expirationTime,e(l,Z);else break;Z=n(u)}}function S(D){if(x=!1,_(D),!g)if(n(l)!==null)g=!0,j(b);else{var Z=n(u);Z!==null&&Y(S,Z.startTime-D)}}function b(D,Z){g=!1,x&&(x=!1,d(R),R=-1),m=!0;var H=p;try{for(_(Z),h=n(l);h!==null&&(!(h.expirationTime>Z)||D&&!L());){var te=h.callback;if(typeof te=="function"){h.callback=null,p=h.priorityLevel;var de=te(h.expirationTime<=Z);Z=t.unstable_now(),typeof de=="function"?h.callback=de:h===n(l)&&i(l),_(Z)}else i(l);h=n(l)}if(h!==null)var Oe=!0;else{var V=n(u);V!==null&&Y(S,V.startTime-Z),Oe=!1}return Oe}finally{h=null,p=H,m=!1}}var E=!1,C=null,R=-1,w=5,M=-1;function L(){return!(t.unstable_now()-M<w)}function B(){if(C!==null){var D=t.unstable_now();M=D;var Z=!0;try{Z=C(!0,D)}finally{Z?P():(E=!1,C=null)}}else E=!1}var P;if(typeof y=="function")P=function(){y(B)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,U=W.port2;W.port1.onmessage=B,P=function(){U.postMessage(null)}}else P=function(){v(B,0)};function j(D){C=D,E||(E=!0,P())}function Y(D,Z){R=v(function(){D(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(D){D.callback=null},t.unstable_continueExecution=function(){g||m||(g=!0,j(b))},t.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<D?Math.floor(1e3/D):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(D){switch(p){case 1:case 2:case 3:var Z=3;break;default:Z=p}var H=p;p=Z;try{return D()}finally{p=H}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(D,Z){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var H=p;p=D;try{return Z()}finally{p=H}},t.unstable_scheduleCallback=function(D,Z,H){var te=t.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?te+H:te):H=te,D){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=H+de,D={id:f++,callback:Z,priorityLevel:D,startTime:H,expirationTime:de,sortIndex:-1},H>te?(D.sortIndex=H,e(u,D),n(l)===null&&D===n(u)&&(x?(d(R),R=-1):x=!0,Y(S,H-te))):(D.sortIndex=de,e(l,D),g||m||(g=!0,j(b))),D},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(D){var Z=p;return function(){var H=p;p=Z;try{return D.apply(this,arguments)}finally{p=H}}}})(Cg);bg.exports=Cg;var $x=bg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xx=q,gn=$x;function re(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rg=new Set,Ia={};function kr(t,e){Rs(t,e),Rs(t+"Capture",e)}function Rs(t,e){for(Ia[t]=e,t=0;t<e.length;t++)Rg.add(e[t])}var Mi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ou=Object.prototype.hasOwnProperty,qx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,zf={},jf={};function Yx(t){return Ou.call(jf,t)?!0:Ou.call(zf,t)?!1:qx.test(t)?jf[t]=!0:(zf[t]=!0,!1)}function Kx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Zx(t,e,n,i){if(e===null||typeof e>"u"||Kx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Jt(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Ft={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Ft[t]=new Jt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Ft[e]=new Jt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Ft[t]=new Jt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Ft[t]=new Jt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Ft[t]=new Jt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Ft[t]=new Jt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Ft[t]=new Jt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Ft[t]=new Jt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Ft[t]=new Jt(t,5,!1,t.toLowerCase(),null,!1,!1)});var wh=/[\-:]([a-z])/g;function Th(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(wh,Th);Ft[e]=new Jt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(wh,Th);Ft[e]=new Jt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(wh,Th);Ft[e]=new Jt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Ft[t]=new Jt(t,1,!1,t.toLowerCase(),null,!1,!1)});Ft.xlinkHref=new Jt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Ft[t]=new Jt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Ah(t,e,n,i){var r=Ft.hasOwnProperty(e)?Ft[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Zx(e,n,r,i)&&(n=null),i||r===null?Yx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var bi=Xx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vo=Symbol.for("react.element"),as=Symbol.for("react.portal"),os=Symbol.for("react.fragment"),bh=Symbol.for("react.strict_mode"),Bu=Symbol.for("react.profiler"),Ng=Symbol.for("react.provider"),Pg=Symbol.for("react.context"),Ch=Symbol.for("react.forward_ref"),zu=Symbol.for("react.suspense"),ju=Symbol.for("react.suspense_list"),Rh=Symbol.for("react.memo"),Oi=Symbol.for("react.lazy"),Lg=Symbol.for("react.offscreen"),Hf=Symbol.iterator;function Zs(t){return t===null||typeof t!="object"?null:(t=Hf&&t[Hf]||t["@@iterator"],typeof t=="function"?t:null)}var vt=Object.assign,Pc;function ma(t){if(Pc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Pc=e&&e[1]||""}return`
`+Pc+t}var Lc=!1;function Dc(t,e){if(!t||Lc)return"";Lc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Lc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ma(t):""}function Qx(t){switch(t.tag){case 5:return ma(t.type);case 16:return ma("Lazy");case 13:return ma("Suspense");case 19:return ma("SuspenseList");case 0:case 2:case 15:return t=Dc(t.type,!1),t;case 11:return t=Dc(t.type.render,!1),t;case 1:return t=Dc(t.type,!0),t;default:return""}}function Hu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case os:return"Fragment";case as:return"Portal";case Bu:return"Profiler";case bh:return"StrictMode";case zu:return"Suspense";case ju:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Pg:return(t.displayName||"Context")+".Consumer";case Ng:return(t._context.displayName||"Context")+".Provider";case Ch:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Rh:return e=t.displayName||null,e!==null?e:Hu(t.type)||"Memo";case Oi:e=t._payload,t=t._init;try{return Hu(t(e))}catch{}}return null}function Jx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Hu(e);case 8:return e===bh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function tr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Dg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function e0(t){var e=Dg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _o(t){t._valueTracker||(t._valueTracker=e0(t))}function Ug(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Dg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Rl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Vu(t,e){var n=e.checked;return vt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Vf(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=tr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ig(t,e){e=e.checked,e!=null&&Ah(t,"checked",e,!1)}function Gu(t,e){Ig(t,e);var n=tr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Wu(t,e.type,n):e.hasOwnProperty("defaultValue")&&Wu(t,e.type,tr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Gf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Wu(t,e,n){(e!=="number"||Rl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ga=Array.isArray;function xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+tr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function $u(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(re(91));return vt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Wf(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(re(92));if(ga(n)){if(1<n.length)throw Error(re(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:tr(n)}}function kg(t,e){var n=tr(e.value),i=tr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function $f(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Fg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Fg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var xo,Og=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(xo=xo||document.createElement("div"),xo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=xo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ka(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Sa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},t0=["Webkit","ms","Moz","O"];Object.keys(Sa).forEach(function(t){t0.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Sa[e]=Sa[t]})});function Bg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Sa.hasOwnProperty(t)&&Sa[t]?(""+e).trim():e+"px"}function zg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Bg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var n0=vt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qu(t,e){if(e){if(n0[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(re(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(re(62))}}function Yu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ku=null;function Nh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zu=null,ys=null,Ss=null;function Xf(t){if(t=ro(t)){if(typeof Zu!="function")throw Error(re(280));var e=t.stateNode;e&&(e=uc(e),Zu(t.stateNode,t.type,e))}}function jg(t){ys?Ss?Ss.push(t):Ss=[t]:ys=t}function Hg(){if(ys){var t=ys,e=Ss;if(Ss=ys=null,Xf(t),e)for(t=0;t<e.length;t++)Xf(e[t])}}function Vg(t,e){return t(e)}function Gg(){}var Uc=!1;function Wg(t,e,n){if(Uc)return t(e,n);Uc=!0;try{return Vg(t,e,n)}finally{Uc=!1,(ys!==null||Ss!==null)&&(Gg(),Hg())}}function Fa(t,e){var n=t.stateNode;if(n===null)return null;var i=uc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(re(231,e,typeof n));return n}var Qu=!1;if(Mi)try{var Qs={};Object.defineProperty(Qs,"passive",{get:function(){Qu=!0}}),window.addEventListener("test",Qs,Qs),window.removeEventListener("test",Qs,Qs)}catch{Qu=!1}function i0(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Ma=!1,Nl=null,Pl=!1,Ju=null,r0={onError:function(t){Ma=!0,Nl=t}};function s0(t,e,n,i,r,s,a,o,l){Ma=!1,Nl=null,i0.apply(r0,arguments)}function a0(t,e,n,i,r,s,a,o,l){if(s0.apply(this,arguments),Ma){if(Ma){var u=Nl;Ma=!1,Nl=null}else throw Error(re(198));Pl||(Pl=!0,Ju=u)}}function Fr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $g(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function qf(t){if(Fr(t)!==t)throw Error(re(188))}function o0(t){var e=t.alternate;if(!e){if(e=Fr(t),e===null)throw Error(re(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return qf(r),t;if(s===i)return qf(r),e;s=s.sibling}throw Error(re(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(re(189))}}if(n.alternate!==i)throw Error(re(190))}if(n.tag!==3)throw Error(re(188));return n.stateNode.current===n?t:e}function Xg(t){return t=o0(t),t!==null?qg(t):null}function qg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=qg(t);if(e!==null)return e;t=t.sibling}return null}var Yg=gn.unstable_scheduleCallback,Yf=gn.unstable_cancelCallback,l0=gn.unstable_shouldYield,c0=gn.unstable_requestPaint,Et=gn.unstable_now,u0=gn.unstable_getCurrentPriorityLevel,Ph=gn.unstable_ImmediatePriority,Kg=gn.unstable_UserBlockingPriority,Ll=gn.unstable_NormalPriority,d0=gn.unstable_LowPriority,Zg=gn.unstable_IdlePriority,ac=null,Qn=null;function h0(t){if(Qn&&typeof Qn.onCommitFiberRoot=="function")try{Qn.onCommitFiberRoot(ac,t,void 0,(t.current.flags&128)===128)}catch{}}var Hn=Math.clz32?Math.clz32:m0,f0=Math.log,p0=Math.LN2;function m0(t){return t>>>=0,t===0?32:31-(f0(t)/p0|0)|0}var yo=64,So=4194304;function va(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Dl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=va(o):(s&=a,s!==0&&(i=va(s)))}else a=n&~r,a!==0?i=va(a):s!==0&&(i=va(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Hn(e),r=1<<n,i|=t[n],e&=~r;return i}function g0(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v0(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Hn(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=g0(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function ed(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Qg(){var t=yo;return yo<<=1,!(yo&4194240)&&(yo=64),t}function Ic(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function no(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Hn(e),t[e]=n}function _0(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Hn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Lh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Hn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var nt=0;function Jg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var ev,Dh,tv,nv,iv,td=!1,Mo=[],Wi=null,$i=null,Xi=null,Oa=new Map,Ba=new Map,zi=[],x0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kf(t,e){switch(t){case"focusin":case"focusout":Wi=null;break;case"dragenter":case"dragleave":$i=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":Oa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ba.delete(e.pointerId)}}function Js(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ro(e),e!==null&&Dh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function y0(t,e,n,i,r){switch(e){case"focusin":return Wi=Js(Wi,t,e,n,i,r),!0;case"dragenter":return $i=Js($i,t,e,n,i,r),!0;case"mouseover":return Xi=Js(Xi,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Oa.set(s,Js(Oa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ba.set(s,Js(Ba.get(s)||null,t,e,n,i,r)),!0}return!1}function rv(t){var e=Mr(t.target);if(e!==null){var n=Fr(e);if(n!==null){if(e=n.tag,e===13){if(e=$g(n),e!==null){t.blockedOn=e,iv(t.priority,function(){tv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=nd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ku=i,n.target.dispatchEvent(i),Ku=null}else return e=ro(n),e!==null&&Dh(e),t.blockedOn=n,!1;e.shift()}return!0}function Zf(t,e,n){fl(t)&&n.delete(e)}function S0(){td=!1,Wi!==null&&fl(Wi)&&(Wi=null),$i!==null&&fl($i)&&($i=null),Xi!==null&&fl(Xi)&&(Xi=null),Oa.forEach(Zf),Ba.forEach(Zf)}function ea(t,e){t.blockedOn===e&&(t.blockedOn=null,td||(td=!0,gn.unstable_scheduleCallback(gn.unstable_NormalPriority,S0)))}function za(t){function e(r){return ea(r,t)}if(0<Mo.length){ea(Mo[0],t);for(var n=1;n<Mo.length;n++){var i=Mo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Wi!==null&&ea(Wi,t),$i!==null&&ea($i,t),Xi!==null&&ea(Xi,t),Oa.forEach(e),Ba.forEach(e),n=0;n<zi.length;n++)i=zi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<zi.length&&(n=zi[0],n.blockedOn===null);)rv(n),n.blockedOn===null&&zi.shift()}var Ms=bi.ReactCurrentBatchConfig,Ul=!0;function M0(t,e,n,i){var r=nt,s=Ms.transition;Ms.transition=null;try{nt=1,Uh(t,e,n,i)}finally{nt=r,Ms.transition=s}}function E0(t,e,n,i){var r=nt,s=Ms.transition;Ms.transition=null;try{nt=4,Uh(t,e,n,i)}finally{nt=r,Ms.transition=s}}function Uh(t,e,n,i){if(Ul){var r=nd(t,e,n,i);if(r===null)Wc(t,e,i,Il,n),Kf(t,i);else if(y0(r,t,e,n,i))i.stopPropagation();else if(Kf(t,i),e&4&&-1<x0.indexOf(t)){for(;r!==null;){var s=ro(r);if(s!==null&&ev(s),s=nd(t,e,n,i),s===null&&Wc(t,e,i,Il,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Wc(t,e,i,null,n)}}var Il=null;function nd(t,e,n,i){if(Il=null,t=Nh(i),t=Mr(t),t!==null)if(e=Fr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$g(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Il=t,null}function sv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(u0()){case Ph:return 1;case Kg:return 4;case Ll:case d0:return 16;case Zg:return 536870912;default:return 16}default:return 16}}var Vi=null,Ih=null,pl=null;function av(){if(pl)return pl;var t,e=Ih,n=e.length,i,r="value"in Vi?Vi.value:Vi.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return pl=r.slice(t,1<i?1-i:void 0)}function ml(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Eo(){return!0}function Qf(){return!1}function _n(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Eo:Qf,this.isPropagationStopped=Qf,this}return vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Eo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Eo)},persist:function(){},isPersistent:Eo}),e}var Gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kh=_n(Gs),io=vt({},Gs,{view:0,detail:0}),w0=_n(io),kc,Fc,ta,oc=vt({},io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ta&&(ta&&t.type==="mousemove"?(kc=t.screenX-ta.screenX,Fc=t.screenY-ta.screenY):Fc=kc=0,ta=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:Fc}}),Jf=_n(oc),T0=vt({},oc,{dataTransfer:0}),A0=_n(T0),b0=vt({},io,{relatedTarget:0}),Oc=_n(b0),C0=vt({},Gs,{animationName:0,elapsedTime:0,pseudoElement:0}),R0=_n(C0),N0=vt({},Gs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),P0=_n(N0),L0=vt({},Gs,{data:0}),ep=_n(L0),D0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},I0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function k0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=I0[t])?!!e[t]:!1}function Fh(){return k0}var F0=vt({},io,{key:function(t){if(t.key){var e=D0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ml(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?U0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fh,charCode:function(t){return t.type==="keypress"?ml(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ml(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),O0=_n(F0),B0=vt({},oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tp=_n(B0),z0=vt({},io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fh}),j0=_n(z0),H0=vt({},Gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),V0=_n(H0),G0=vt({},oc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),W0=_n(G0),$0=[9,13,27,32],Oh=Mi&&"CompositionEvent"in window,Ea=null;Mi&&"documentMode"in document&&(Ea=document.documentMode);var X0=Mi&&"TextEvent"in window&&!Ea,ov=Mi&&(!Oh||Ea&&8<Ea&&11>=Ea),np=" ",ip=!1;function lv(t,e){switch(t){case"keyup":return $0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function q0(t,e){switch(t){case"compositionend":return cv(e);case"keypress":return e.which!==32?null:(ip=!0,np);case"textInput":return t=e.data,t===np&&ip?null:t;default:return null}}function Y0(t,e){if(ls)return t==="compositionend"||!Oh&&lv(t,e)?(t=av(),pl=Ih=Vi=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ov&&e.locale!=="ko"?null:e.data;default:return null}}var K0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!K0[t.type]:e==="textarea"}function uv(t,e,n,i){jg(i),e=kl(e,"onChange"),0<e.length&&(n=new kh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var wa=null,ja=null;function Z0(t){Sv(t,0)}function lc(t){var e=ds(t);if(Ug(e))return t}function Q0(t,e){if(t==="change")return e}var dv=!1;if(Mi){var Bc;if(Mi){var zc="oninput"in document;if(!zc){var sp=document.createElement("div");sp.setAttribute("oninput","return;"),zc=typeof sp.oninput=="function"}Bc=zc}else Bc=!1;dv=Bc&&(!document.documentMode||9<document.documentMode)}function ap(){wa&&(wa.detachEvent("onpropertychange",hv),ja=wa=null)}function hv(t){if(t.propertyName==="value"&&lc(ja)){var e=[];uv(e,ja,t,Nh(t)),Wg(Z0,e)}}function J0(t,e,n){t==="focusin"?(ap(),wa=e,ja=n,wa.attachEvent("onpropertychange",hv)):t==="focusout"&&ap()}function ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return lc(ja)}function ty(t,e){if(t==="click")return lc(e)}function ny(t,e){if(t==="input"||t==="change")return lc(e)}function iy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Wn=typeof Object.is=="function"?Object.is:iy;function Ha(t,e){if(Wn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Ou.call(e,r)||!Wn(t[r],e[r]))return!1}return!0}function op(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function lp(t,e){var n=op(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=op(n)}}function fv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?fv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function pv(){for(var t=window,e=Rl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Rl(t.document)}return e}function Bh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function ry(t){var e=pv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&fv(n.ownerDocument.documentElement,n)){if(i!==null&&Bh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=lp(n,s);var a=lp(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var sy=Mi&&"documentMode"in document&&11>=document.documentMode,cs=null,id=null,Ta=null,rd=!1;function cp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;rd||cs==null||cs!==Rl(i)||(i=cs,"selectionStart"in i&&Bh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ta&&Ha(Ta,i)||(Ta=i,i=kl(id,"onSelect"),0<i.length&&(e=new kh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=cs)))}function wo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var us={animationend:wo("Animation","AnimationEnd"),animationiteration:wo("Animation","AnimationIteration"),animationstart:wo("Animation","AnimationStart"),transitionend:wo("Transition","TransitionEnd")},jc={},mv={};Mi&&(mv=document.createElement("div").style,"AnimationEvent"in window||(delete us.animationend.animation,delete us.animationiteration.animation,delete us.animationstart.animation),"TransitionEvent"in window||delete us.transitionend.transition);function cc(t){if(jc[t])return jc[t];if(!us[t])return t;var e=us[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in mv)return jc[t]=e[n];return t}var gv=cc("animationend"),vv=cc("animationiteration"),_v=cc("animationstart"),xv=cc("transitionend"),yv=new Map,up="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function sr(t,e){yv.set(t,e),kr(e,[t])}for(var Hc=0;Hc<up.length;Hc++){var Vc=up[Hc],ay=Vc.toLowerCase(),oy=Vc[0].toUpperCase()+Vc.slice(1);sr(ay,"on"+oy)}sr(gv,"onAnimationEnd");sr(vv,"onAnimationIteration");sr(_v,"onAnimationStart");sr("dblclick","onDoubleClick");sr("focusin","onFocus");sr("focusout","onBlur");sr(xv,"onTransitionEnd");Rs("onMouseEnter",["mouseout","mouseover"]);Rs("onMouseLeave",["mouseout","mouseover"]);Rs("onPointerEnter",["pointerout","pointerover"]);Rs("onPointerLeave",["pointerout","pointerover"]);kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ly=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function dp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,a0(i,e,void 0,t),t.currentTarget=null}function Sv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;dp(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;dp(r,o,u),s=l}}}if(Pl)throw t=Ju,Pl=!1,Ju=null,t}function dt(t,e){var n=e[cd];n===void 0&&(n=e[cd]=new Set);var i=t+"__bubble";n.has(i)||(Mv(e,t,2,!1),n.add(i))}function Gc(t,e,n){var i=0;e&&(i|=4),Mv(n,t,i,e)}var To="_reactListening"+Math.random().toString(36).slice(2);function Va(t){if(!t[To]){t[To]=!0,Rg.forEach(function(n){n!=="selectionchange"&&(ly.has(n)||Gc(n,!1,t),Gc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[To]||(e[To]=!0,Gc("selectionchange",!1,e))}}function Mv(t,e,n,i){switch(sv(e)){case 1:var r=M0;break;case 4:r=E0;break;default:r=Uh}n=r.bind(null,e,n,t),r=void 0,!Qu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Wc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Mr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Wg(function(){var u=s,f=Nh(n),h=[];e:{var p=yv.get(t);if(p!==void 0){var m=kh,g=t;switch(t){case"keypress":if(ml(n)===0)break e;case"keydown":case"keyup":m=O0;break;case"focusin":g="focus",m=Oc;break;case"focusout":g="blur",m=Oc;break;case"beforeblur":case"afterblur":m=Oc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=A0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=j0;break;case gv:case vv:case _v:m=R0;break;case xv:m=V0;break;case"scroll":m=w0;break;case"wheel":m=W0;break;case"copy":case"cut":case"paste":m=P0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=tp}var x=(e&4)!==0,v=!x&&t==="scroll",d=x?p!==null?p+"Capture":null:p;x=[];for(var y=u,_;y!==null;){_=y;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,d!==null&&(S=Fa(y,d),S!=null&&x.push(Ga(y,S,_)))),v)break;y=y.return}0<x.length&&(p=new m(p,g,null,n,f),h.push({event:p,listeners:x}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",p&&n!==Ku&&(g=n.relatedTarget||n.fromElement)&&(Mr(g)||g[Ei]))break e;if((m||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,m?(g=n.relatedTarget||n.toElement,m=u,g=g?Mr(g):null,g!==null&&(v=Fr(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=u),m!==g)){if(x=Jf,S="onMouseLeave",d="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(x=tp,S="onPointerLeave",d="onPointerEnter",y="pointer"),v=m==null?p:ds(m),_=g==null?p:ds(g),p=new x(S,y+"leave",m,n,f),p.target=v,p.relatedTarget=_,S=null,Mr(f)===u&&(x=new x(d,y+"enter",g,n,f),x.target=_,x.relatedTarget=v,S=x),v=S,m&&g)t:{for(x=m,d=g,y=0,_=x;_;_=zr(_))y++;for(_=0,S=d;S;S=zr(S))_++;for(;0<y-_;)x=zr(x),y--;for(;0<_-y;)d=zr(d),_--;for(;y--;){if(x===d||d!==null&&x===d.alternate)break t;x=zr(x),d=zr(d)}x=null}else x=null;m!==null&&hp(h,p,m,x,!1),g!==null&&v!==null&&hp(h,v,g,x,!0)}}e:{if(p=u?ds(u):window,m=p.nodeName&&p.nodeName.toLowerCase(),m==="select"||m==="input"&&p.type==="file")var b=Q0;else if(rp(p))if(dv)b=ny;else{b=ey;var E=J0}else(m=p.nodeName)&&m.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(b=ty);if(b&&(b=b(t,u))){uv(h,b,n,f);break e}E&&E(t,p,u),t==="focusout"&&(E=p._wrapperState)&&E.controlled&&p.type==="number"&&Wu(p,"number",p.value)}switch(E=u?ds(u):window,t){case"focusin":(rp(E)||E.contentEditable==="true")&&(cs=E,id=u,Ta=null);break;case"focusout":Ta=id=cs=null;break;case"mousedown":rd=!0;break;case"contextmenu":case"mouseup":case"dragend":rd=!1,cp(h,n,f);break;case"selectionchange":if(sy)break;case"keydown":case"keyup":cp(h,n,f)}var C;if(Oh)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else ls?lv(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(ov&&n.locale!=="ko"&&(ls||R!=="onCompositionStart"?R==="onCompositionEnd"&&ls&&(C=av()):(Vi=f,Ih="value"in Vi?Vi.value:Vi.textContent,ls=!0)),E=kl(u,R),0<E.length&&(R=new ep(R,t,null,n,f),h.push({event:R,listeners:E}),C?R.data=C:(C=cv(n),C!==null&&(R.data=C)))),(C=X0?q0(t,n):Y0(t,n))&&(u=kl(u,"onBeforeInput"),0<u.length&&(f=new ep("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:u}),f.data=C))}Sv(h,e)})}function Ga(t,e,n){return{instance:t,listener:e,currentTarget:n}}function kl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Fa(t,n),s!=null&&i.unshift(Ga(t,s,r)),s=Fa(t,e),s!=null&&i.push(Ga(t,s,r))),t=t.return}return i}function zr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function hp(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Fa(n,s),l!=null&&a.unshift(Ga(n,l,o))):r||(l=Fa(n,s),l!=null&&a.push(Ga(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var cy=/\r\n?/g,uy=/\u0000|\uFFFD/g;function fp(t){return(typeof t=="string"?t:""+t).replace(cy,`
`).replace(uy,"")}function Ao(t,e,n){if(e=fp(e),fp(t)!==e&&n)throw Error(re(425))}function Fl(){}var sd=null,ad=null;function od(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ld=typeof setTimeout=="function"?setTimeout:void 0,dy=typeof clearTimeout=="function"?clearTimeout:void 0,pp=typeof Promise=="function"?Promise:void 0,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof pp<"u"?function(t){return pp.resolve(null).then(t).catch(fy)}:ld;function fy(t){setTimeout(function(){throw t})}function $c(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),za(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);za(e)}function qi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function mp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ws=Math.random().toString(36).slice(2),Kn="__reactFiber$"+Ws,Wa="__reactProps$"+Ws,Ei="__reactContainer$"+Ws,cd="__reactEvents$"+Ws,py="__reactListeners$"+Ws,my="__reactHandles$"+Ws;function Mr(t){var e=t[Kn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ei]||n[Kn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=mp(t);t!==null;){if(n=t[Kn])return n;t=mp(t)}return e}t=n,n=t.parentNode}return null}function ro(t){return t=t[Kn]||t[Ei],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(re(33))}function uc(t){return t[Wa]||null}var ud=[],hs=-1;function ar(t){return{current:t}}function ht(t){0>hs||(t.current=ud[hs],ud[hs]=null,hs--)}function at(t,e){hs++,ud[hs]=t.current,t.current=e}var nr={},Wt=ar(nr),rn=ar(!1),Rr=nr;function Ns(t,e){var n=t.type.contextTypes;if(!n)return nr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function sn(t){return t=t.childContextTypes,t!=null}function Ol(){ht(rn),ht(Wt)}function gp(t,e,n){if(Wt.current!==nr)throw Error(re(168));at(Wt,e),at(rn,n)}function Ev(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(re(108,Jx(t)||"Unknown",r));return vt({},n,i)}function Bl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||nr,Rr=Wt.current,at(Wt,t),at(rn,rn.current),!0}function vp(t,e,n){var i=t.stateNode;if(!i)throw Error(re(169));n?(t=Ev(t,e,Rr),i.__reactInternalMemoizedMergedChildContext=t,ht(rn),ht(Wt),at(Wt,t)):ht(rn),at(rn,n)}var di=null,dc=!1,Xc=!1;function wv(t){di===null?di=[t]:di.push(t)}function gy(t){dc=!0,wv(t)}function or(){if(!Xc&&di!==null){Xc=!0;var t=0,e=nt;try{var n=di;for(nt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}di=null,dc=!1}catch(r){throw di!==null&&(di=di.slice(t+1)),Yg(Ph,or),r}finally{nt=e,Xc=!1}}return null}var fs=[],ps=0,zl=null,jl=0,En=[],wn=0,Nr=null,fi=1,pi="";function gr(t,e){fs[ps++]=jl,fs[ps++]=zl,zl=t,jl=e}function Tv(t,e,n){En[wn++]=fi,En[wn++]=pi,En[wn++]=Nr,Nr=t;var i=fi;t=pi;var r=32-Hn(i)-1;i&=~(1<<r),n+=1;var s=32-Hn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,fi=1<<32-Hn(e)+r|n<<r|i,pi=s+t}else fi=1<<s|n<<r|i,pi=t}function zh(t){t.return!==null&&(gr(t,1),Tv(t,1,0))}function jh(t){for(;t===zl;)zl=fs[--ps],fs[ps]=null,jl=fs[--ps],fs[ps]=null;for(;t===Nr;)Nr=En[--wn],En[wn]=null,pi=En[--wn],En[wn]=null,fi=En[--wn],En[wn]=null}var pn=null,fn=null,ft=!1,Bn=null;function Av(t,e){var n=An(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function _p(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,pn=t,fn=qi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,pn=t,fn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Nr!==null?{id:fi,overflow:pi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=An(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,pn=t,fn=null,!0):!1;default:return!1}}function dd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hd(t){if(ft){var e=fn;if(e){var n=e;if(!_p(t,e)){if(dd(t))throw Error(re(418));e=qi(n.nextSibling);var i=pn;e&&_p(t,e)?Av(i,n):(t.flags=t.flags&-4097|2,ft=!1,pn=t)}}else{if(dd(t))throw Error(re(418));t.flags=t.flags&-4097|2,ft=!1,pn=t}}}function xp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;pn=t}function bo(t){if(t!==pn)return!1;if(!ft)return xp(t),ft=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!od(t.type,t.memoizedProps)),e&&(e=fn)){if(dd(t))throw bv(),Error(re(418));for(;e;)Av(t,e),e=qi(e.nextSibling)}if(xp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){fn=qi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}fn=null}}else fn=pn?qi(t.stateNode.nextSibling):null;return!0}function bv(){for(var t=fn;t;)t=qi(t.nextSibling)}function Ps(){fn=pn=null,ft=!1}function Hh(t){Bn===null?Bn=[t]:Bn.push(t)}var vy=bi.ReactCurrentBatchConfig;function na(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(re(309));var i=n.stateNode}if(!i)throw Error(re(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(re(284));if(!n._owner)throw Error(re(290,t))}return t}function Co(t,e){throw t=Object.prototype.toString.call(e),Error(re(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function yp(t){var e=t._init;return e(t._payload)}function Cv(t){function e(d,y){if(t){var _=d.deletions;_===null?(d.deletions=[y],d.flags|=16):_.push(y)}}function n(d,y){if(!t)return null;for(;y!==null;)e(d,y),y=y.sibling;return null}function i(d,y){for(d=new Map;y!==null;)y.key!==null?d.set(y.key,y):d.set(y.index,y),y=y.sibling;return d}function r(d,y){return d=Qi(d,y),d.index=0,d.sibling=null,d}function s(d,y,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<y?(d.flags|=2,y):_):(d.flags|=2,y)):(d.flags|=1048576,y)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function o(d,y,_,S){return y===null||y.tag!==6?(y=eu(_,d.mode,S),y.return=d,y):(y=r(y,_),y.return=d,y)}function l(d,y,_,S){var b=_.type;return b===os?f(d,y,_.props.children,S,_.key):y!==null&&(y.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Oi&&yp(b)===y.type)?(S=r(y,_.props),S.ref=na(d,y,_),S.return=d,S):(S=Ml(_.type,_.key,_.props,null,d.mode,S),S.ref=na(d,y,_),S.return=d,S)}function u(d,y,_,S){return y===null||y.tag!==4||y.stateNode.containerInfo!==_.containerInfo||y.stateNode.implementation!==_.implementation?(y=tu(_,d.mode,S),y.return=d,y):(y=r(y,_.children||[]),y.return=d,y)}function f(d,y,_,S,b){return y===null||y.tag!==7?(y=Cr(_,d.mode,S,b),y.return=d,y):(y=r(y,_),y.return=d,y)}function h(d,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return y=eu(""+y,d.mode,_),y.return=d,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vo:return _=Ml(y.type,y.key,y.props,null,d.mode,_),_.ref=na(d,null,y),_.return=d,_;case as:return y=tu(y,d.mode,_),y.return=d,y;case Oi:var S=y._init;return h(d,S(y._payload),_)}if(ga(y)||Zs(y))return y=Cr(y,d.mode,_,null),y.return=d,y;Co(d,y)}return null}function p(d,y,_,S){var b=y!==null?y.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return b!==null?null:o(d,y,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case vo:return _.key===b?l(d,y,_,S):null;case as:return _.key===b?u(d,y,_,S):null;case Oi:return b=_._init,p(d,y,b(_._payload),S)}if(ga(_)||Zs(_))return b!==null?null:f(d,y,_,S,null);Co(d,_)}return null}function m(d,y,_,S,b){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(_)||null,o(y,d,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case vo:return d=d.get(S.key===null?_:S.key)||null,l(y,d,S,b);case as:return d=d.get(S.key===null?_:S.key)||null,u(y,d,S,b);case Oi:var E=S._init;return m(d,y,_,E(S._payload),b)}if(ga(S)||Zs(S))return d=d.get(_)||null,f(y,d,S,b,null);Co(y,S)}return null}function g(d,y,_,S){for(var b=null,E=null,C=y,R=y=0,w=null;C!==null&&R<_.length;R++){C.index>R?(w=C,C=null):w=C.sibling;var M=p(d,C,_[R],S);if(M===null){C===null&&(C=w);break}t&&C&&M.alternate===null&&e(d,C),y=s(M,y,R),E===null?b=M:E.sibling=M,E=M,C=w}if(R===_.length)return n(d,C),ft&&gr(d,R),b;if(C===null){for(;R<_.length;R++)C=h(d,_[R],S),C!==null&&(y=s(C,y,R),E===null?b=C:E.sibling=C,E=C);return ft&&gr(d,R),b}for(C=i(d,C);R<_.length;R++)w=m(C,d,R,_[R],S),w!==null&&(t&&w.alternate!==null&&C.delete(w.key===null?R:w.key),y=s(w,y,R),E===null?b=w:E.sibling=w,E=w);return t&&C.forEach(function(L){return e(d,L)}),ft&&gr(d,R),b}function x(d,y,_,S){var b=Zs(_);if(typeof b!="function")throw Error(re(150));if(_=b.call(_),_==null)throw Error(re(151));for(var E=b=null,C=y,R=y=0,w=null,M=_.next();C!==null&&!M.done;R++,M=_.next()){C.index>R?(w=C,C=null):w=C.sibling;var L=p(d,C,M.value,S);if(L===null){C===null&&(C=w);break}t&&C&&L.alternate===null&&e(d,C),y=s(L,y,R),E===null?b=L:E.sibling=L,E=L,C=w}if(M.done)return n(d,C),ft&&gr(d,R),b;if(C===null){for(;!M.done;R++,M=_.next())M=h(d,M.value,S),M!==null&&(y=s(M,y,R),E===null?b=M:E.sibling=M,E=M);return ft&&gr(d,R),b}for(C=i(d,C);!M.done;R++,M=_.next())M=m(C,d,R,M.value,S),M!==null&&(t&&M.alternate!==null&&C.delete(M.key===null?R:M.key),y=s(M,y,R),E===null?b=M:E.sibling=M,E=M);return t&&C.forEach(function(B){return e(d,B)}),ft&&gr(d,R),b}function v(d,y,_,S){if(typeof _=="object"&&_!==null&&_.type===os&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case vo:e:{for(var b=_.key,E=y;E!==null;){if(E.key===b){if(b=_.type,b===os){if(E.tag===7){n(d,E.sibling),y=r(E,_.props.children),y.return=d,d=y;break e}}else if(E.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Oi&&yp(b)===E.type){n(d,E.sibling),y=r(E,_.props),y.ref=na(d,E,_),y.return=d,d=y;break e}n(d,E);break}else e(d,E);E=E.sibling}_.type===os?(y=Cr(_.props.children,d.mode,S,_.key),y.return=d,d=y):(S=Ml(_.type,_.key,_.props,null,d.mode,S),S.ref=na(d,y,_),S.return=d,d=S)}return a(d);case as:e:{for(E=_.key;y!==null;){if(y.key===E)if(y.tag===4&&y.stateNode.containerInfo===_.containerInfo&&y.stateNode.implementation===_.implementation){n(d,y.sibling),y=r(y,_.children||[]),y.return=d,d=y;break e}else{n(d,y);break}else e(d,y);y=y.sibling}y=tu(_,d.mode,S),y.return=d,d=y}return a(d);case Oi:return E=_._init,v(d,y,E(_._payload),S)}if(ga(_))return g(d,y,_,S);if(Zs(_))return x(d,y,_,S);Co(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,y!==null&&y.tag===6?(n(d,y.sibling),y=r(y,_),y.return=d,d=y):(n(d,y),y=eu(_,d.mode,S),y.return=d,d=y),a(d)):n(d,y)}return v}var Ls=Cv(!0),Rv=Cv(!1),Hl=ar(null),Vl=null,ms=null,Vh=null;function Gh(){Vh=ms=Vl=null}function Wh(t){var e=Hl.current;ht(Hl),t._currentValue=e}function fd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Es(t,e){Vl=t,Vh=ms=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(nn=!0),t.firstContext=null)}function Rn(t){var e=t._currentValue;if(Vh!==t)if(t={context:t,memoizedValue:e,next:null},ms===null){if(Vl===null)throw Error(re(308));ms=t,Vl.dependencies={lanes:0,firstContext:t}}else ms=ms.next=t;return e}var Er=null;function $h(t){Er===null?Er=[t]:Er.push(t)}function Nv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,$h(e)):(n.next=r.next,r.next=n),e.interleaved=n,wi(t,i)}function wi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Bi=!1;function Xh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function xi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Yi(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ye&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,wi(t,n)}return r=i.interleaved,r===null?(e.next=e,$h(i)):(e.next=r.next,r.next=e),i.interleaved=e,wi(t,n)}function gl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}function Sp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Gl(t,e,n,i){var r=t.updateQueue;Bi=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,f=u=l=null,o=s;do{var p=o.lane,m=o.eventTime;if((i&p)===p){f!==null&&(f=f.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=t,x=o;switch(p=e,m=n,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(m,h,p);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,p=typeof g=="function"?g.call(m,h,p):g,p==null)break e;h=vt({},h,p);break e;case 2:Bi=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[o]:p.push(o))}else m={eventTime:m,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=m,l=h):f=f.next=m,a|=p;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;p=o,o=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Lr|=a,t.lanes=a,t.memoizedState=h}}function Mp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(re(191,r));r.call(i)}}}var so={},Jn=ar(so),$a=ar(so),Xa=ar(so);function wr(t){if(t===so)throw Error(re(174));return t}function qh(t,e){switch(at(Xa,e),at($a,t),at(Jn,so),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Xu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Xu(e,t)}ht(Jn),at(Jn,e)}function Ds(){ht(Jn),ht($a),ht(Xa)}function Lv(t){wr(Xa.current);var e=wr(Jn.current),n=Xu(e,t.type);e!==n&&(at($a,t),at(Jn,n))}function Yh(t){$a.current===t&&(ht(Jn),ht($a))}var mt=ar(0);function Wl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var qc=[];function Kh(){for(var t=0;t<qc.length;t++)qc[t]._workInProgressVersionPrimary=null;qc.length=0}var vl=bi.ReactCurrentDispatcher,Yc=bi.ReactCurrentBatchConfig,Pr=0,gt=null,bt=null,Lt=null,$l=!1,Aa=!1,qa=0,_y=0;function Bt(){throw Error(re(321))}function Zh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Wn(t[n],e[n]))return!1;return!0}function Qh(t,e,n,i,r,s){if(Pr=s,gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,vl.current=t===null||t.memoizedState===null?My:Ey,t=n(i,r),Aa){s=0;do{if(Aa=!1,qa=0,25<=s)throw Error(re(301));s+=1,Lt=bt=null,e.updateQueue=null,vl.current=wy,t=n(i,r)}while(Aa)}if(vl.current=Xl,e=bt!==null&&bt.next!==null,Pr=0,Lt=bt=gt=null,$l=!1,e)throw Error(re(300));return t}function Jh(){var t=qa!==0;return qa=0,t}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t,Lt}function Nn(){if(bt===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=bt.next;var e=Lt===null?gt.memoizedState:Lt.next;if(e!==null)Lt=e,bt=t;else{if(t===null)throw Error(re(310));bt=t,t={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},Lt===null?gt.memoizedState=Lt=t:Lt=Lt.next=t}return Lt}function Ya(t,e){return typeof e=="function"?e(t):e}function Kc(t){var e=Nn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=bt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var f=u.lane;if((Pr&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,gt.lanes|=f,Lr|=f}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Wn(i,e.memoizedState)||(nn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,gt.lanes|=s,Lr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Zc(t){var e=Nn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Wn(s,e.memoizedState)||(nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Dv(){}function Uv(t,e){var n=gt,i=Nn(),r=e(),s=!Wn(i.memoizedState,r);if(s&&(i.memoizedState=r,nn=!0),i=i.queue,ef(Fv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Lt!==null&&Lt.memoizedState.tag&1){if(n.flags|=2048,Ka(9,kv.bind(null,n,i,r,e),void 0,null),Dt===null)throw Error(re(349));Pr&30||Iv(n,e,r)}return r}function Iv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function kv(t,e,n,i){e.value=n,e.getSnapshot=i,Ov(e)&&Bv(t)}function Fv(t,e,n){return n(function(){Ov(e)&&Bv(t)})}function Ov(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Wn(t,n)}catch{return!0}}function Bv(t){var e=wi(t,1);e!==null&&Vn(e,t,1,-1)}function Ep(t){var e=qn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},e.queue=t,t=t.dispatch=Sy.bind(null,gt,t),[e.memoizedState,t]}function Ka(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function zv(){return Nn().memoizedState}function _l(t,e,n,i){var r=qn();gt.flags|=t,r.memoizedState=Ka(1|e,n,void 0,i===void 0?null:i)}function hc(t,e,n,i){var r=Nn();i=i===void 0?null:i;var s=void 0;if(bt!==null){var a=bt.memoizedState;if(s=a.destroy,i!==null&&Zh(i,a.deps)){r.memoizedState=Ka(e,n,s,i);return}}gt.flags|=t,r.memoizedState=Ka(1|e,n,s,i)}function wp(t,e){return _l(8390656,8,t,e)}function ef(t,e){return hc(2048,8,t,e)}function jv(t,e){return hc(4,2,t,e)}function Hv(t,e){return hc(4,4,t,e)}function Vv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Gv(t,e,n){return n=n!=null?n.concat([t]):null,hc(4,4,Vv.bind(null,e,t),n)}function tf(){}function Wv(t,e){var n=Nn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Zh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function $v(t,e){var n=Nn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Zh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Xv(t,e,n){return Pr&21?(Wn(n,e)||(n=Qg(),gt.lanes|=n,Lr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,nn=!0),t.memoizedState=n)}function xy(t,e){var n=nt;nt=n!==0&&4>n?n:4,t(!0);var i=Yc.transition;Yc.transition={};try{t(!1),e()}finally{nt=n,Yc.transition=i}}function qv(){return Nn().memoizedState}function yy(t,e,n){var i=Zi(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Yv(t))Kv(e,n);else if(n=Nv(t,e,n,i),n!==null){var r=Kt();Vn(n,t,i,r),Zv(n,e,i)}}function Sy(t,e,n){var i=Zi(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yv(t))Kv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Wn(o,a)){var l=e.interleaved;l===null?(r.next=r,$h(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Nv(t,e,r,i),n!==null&&(r=Kt(),Vn(n,t,i,r),Zv(n,e,i))}}function Yv(t){var e=t.alternate;return t===gt||e!==null&&e===gt}function Kv(t,e){Aa=$l=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Zv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}var Xl={readContext:Rn,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useInsertionEffect:Bt,useLayoutEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useMutableSource:Bt,useSyncExternalStore:Bt,useId:Bt,unstable_isNewReconciler:!1},My={readContext:Rn,useCallback:function(t,e){return qn().memoizedState=[t,e===void 0?null:e],t},useContext:Rn,useEffect:wp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,_l(4194308,4,Vv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return _l(4194308,4,t,e)},useInsertionEffect:function(t,e){return _l(4,2,t,e)},useMemo:function(t,e){var n=qn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=qn();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=yy.bind(null,gt,t),[i.memoizedState,t]},useRef:function(t){var e=qn();return t={current:t},e.memoizedState=t},useState:Ep,useDebugValue:tf,useDeferredValue:function(t){return qn().memoizedState=t},useTransition:function(){var t=Ep(!1),e=t[0];return t=xy.bind(null,t[1]),qn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=gt,r=qn();if(ft){if(n===void 0)throw Error(re(407));n=n()}else{if(n=e(),Dt===null)throw Error(re(349));Pr&30||Iv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,wp(Fv.bind(null,i,s,t),[t]),i.flags|=2048,Ka(9,kv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=qn(),e=Dt.identifierPrefix;if(ft){var n=pi,i=fi;n=(i&~(1<<32-Hn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=qa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=_y++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ey={readContext:Rn,useCallback:Wv,useContext:Rn,useEffect:ef,useImperativeHandle:Gv,useInsertionEffect:jv,useLayoutEffect:Hv,useMemo:$v,useReducer:Kc,useRef:zv,useState:function(){return Kc(Ya)},useDebugValue:tf,useDeferredValue:function(t){var e=Nn();return Xv(e,bt.memoizedState,t)},useTransition:function(){var t=Kc(Ya)[0],e=Nn().memoizedState;return[t,e]},useMutableSource:Dv,useSyncExternalStore:Uv,useId:qv,unstable_isNewReconciler:!1},wy={readContext:Rn,useCallback:Wv,useContext:Rn,useEffect:ef,useImperativeHandle:Gv,useInsertionEffect:jv,useLayoutEffect:Hv,useMemo:$v,useReducer:Zc,useRef:zv,useState:function(){return Zc(Ya)},useDebugValue:tf,useDeferredValue:function(t){var e=Nn();return bt===null?e.memoizedState=t:Xv(e,bt.memoizedState,t)},useTransition:function(){var t=Zc(Ya)[0],e=Nn().memoizedState;return[t,e]},useMutableSource:Dv,useSyncExternalStore:Uv,useId:qv,unstable_isNewReconciler:!1};function Fn(t,e){if(t&&t.defaultProps){e=vt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function pd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:vt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var fc={isMounted:function(t){return(t=t._reactInternals)?Fr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Kt(),r=Zi(t),s=xi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Yi(t,s,r),e!==null&&(Vn(e,t,r,i),gl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Kt(),r=Zi(t),s=xi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Yi(t,s,r),e!==null&&(Vn(e,t,r,i),gl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Kt(),i=Zi(t),r=xi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Yi(t,r,i),e!==null&&(Vn(e,t,i,n),gl(e,t,i))}};function Tp(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Ha(n,i)||!Ha(r,s):!0}function Qv(t,e,n){var i=!1,r=nr,s=e.contextType;return typeof s=="object"&&s!==null?s=Rn(s):(r=sn(e)?Rr:Wt.current,i=e.contextTypes,s=(i=i!=null)?Ns(t,r):nr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=fc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Ap(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&fc.enqueueReplaceState(e,e.state,null)}function md(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Xh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Rn(s):(s=sn(e)?Rr:Wt.current,r.context=Ns(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(pd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&fc.enqueueReplaceState(r,r.state,null),Gl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Us(t,e){try{var n="",i=e;do n+=Qx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Qc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function gd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Ty=typeof WeakMap=="function"?WeakMap:Map;function Jv(t,e,n){n=xi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Yl||(Yl=!0,Ad=i),gd(t,e)},n}function e_(t,e,n){n=xi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){gd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){gd(t,e),typeof i!="function"&&(Ki===null?Ki=new Set([this]):Ki.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function bp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Ty;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=By.bind(null,t,e,n),e.then(t,t))}function Cp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Rp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=xi(-1,1),e.tag=2,Yi(n,e,1))),n.lanes|=1),t)}var Ay=bi.ReactCurrentOwner,nn=!1;function Yt(t,e,n,i){e.child=t===null?Rv(e,null,n,i):Ls(e,t.child,n,i)}function Np(t,e,n,i,r){n=n.render;var s=e.ref;return Es(e,r),i=Qh(t,e,n,i,s,r),n=Jh(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ti(t,e,r)):(ft&&n&&zh(e),e.flags|=1,Yt(t,e,i,r),e.child)}function Pp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!uf(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,t_(t,e,s,i,r)):(t=Ml(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ha,n(a,i)&&t.ref===e.ref)return Ti(t,e,r)}return e.flags|=1,t=Qi(s,i),t.ref=e.ref,t.return=e,e.child=t}function t_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ha(s,i)&&t.ref===e.ref)if(nn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(nn=!0);else return e.lanes=t.lanes,Ti(t,e,r)}return vd(t,e,n,i,r)}function n_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},at(vs,dn),dn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,at(vs,dn),dn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,at(vs,dn),dn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,at(vs,dn),dn|=i;return Yt(t,e,r,n),e.child}function i_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function vd(t,e,n,i,r){var s=sn(n)?Rr:Wt.current;return s=Ns(e,s),Es(e,r),n=Qh(t,e,n,i,s,r),i=Jh(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ti(t,e,r)):(ft&&i&&zh(e),e.flags|=1,Yt(t,e,n,r),e.child)}function Lp(t,e,n,i,r){if(sn(n)){var s=!0;Bl(e)}else s=!1;if(Es(e,r),e.stateNode===null)xl(t,e),Qv(e,n,i),md(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=Rn(u):(u=sn(n)?Rr:Wt.current,u=Ns(e,u));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Ap(e,a,i,u),Bi=!1;var p=e.memoizedState;a.state=p,Gl(e,i,a,r),l=e.memoizedState,o!==i||p!==l||rn.current||Bi?(typeof f=="function"&&(pd(e,n,f,i),l=e.memoizedState),(o=Bi||Tp(e,n,o,i,p,l,u))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Pv(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:Fn(e.type,o),a.props=u,h=e.pendingProps,p=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Rn(l):(l=sn(n)?Rr:Wt.current,l=Ns(e,l));var m=n.getDerivedStateFromProps;(f=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||p!==l)&&Ap(e,a,i,l),Bi=!1,p=e.memoizedState,a.state=p,Gl(e,i,a,r);var g=e.memoizedState;o!==h||p!==g||rn.current||Bi?(typeof m=="function"&&(pd(e,n,m,i),g=e.memoizedState),(u=Bi||Tp(e,n,u,i,p,g,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return _d(t,e,n,i,s,r)}function _d(t,e,n,i,r,s){i_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&vp(e,n,!1),Ti(t,e,s);i=e.stateNode,Ay.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Ls(e,t.child,null,s),e.child=Ls(e,null,o,s)):Yt(t,e,o,s),e.memoizedState=i.state,r&&vp(e,n,!0),e.child}function r_(t){var e=t.stateNode;e.pendingContext?gp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&gp(t,e.context,!1),qh(t,e.containerInfo)}function Dp(t,e,n,i,r){return Ps(),Hh(r),e.flags|=256,Yt(t,e,n,i),e.child}var xd={dehydrated:null,treeContext:null,retryLane:0};function yd(t){return{baseLanes:t,cachePool:null,transitions:null}}function s_(t,e,n){var i=e.pendingProps,r=mt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),at(mt,r&1),t===null)return hd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=gc(a,i,0,null),t=Cr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=yd(n),e.memoizedState=xd,t):nf(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return by(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Qi(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Qi(o,s):(s=Cr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?yd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=xd,i}return s=t.child,t=s.sibling,i=Qi(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function nf(t,e){return e=gc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ro(t,e,n,i){return i!==null&&Hh(i),Ls(e,t.child,null,n),t=nf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function by(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Qc(Error(re(422))),Ro(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=gc({mode:"visible",children:i.children},r,0,null),s=Cr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ls(e,t.child,null,a),e.child.memoizedState=yd(a),e.memoizedState=xd,s);if(!(e.mode&1))return Ro(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(re(419)),i=Qc(s,i,void 0),Ro(t,e,a,i)}if(o=(a&t.childLanes)!==0,nn||o){if(i=Dt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,wi(t,r),Vn(i,t,r,-1))}return cf(),i=Qc(Error(re(421))),Ro(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=zy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,fn=qi(r.nextSibling),pn=e,ft=!0,Bn=null,t!==null&&(En[wn++]=fi,En[wn++]=pi,En[wn++]=Nr,fi=t.id,pi=t.overflow,Nr=e),e=nf(e,i.children),e.flags|=4096,e)}function Up(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),fd(t.return,e,n)}function Jc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function a_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Yt(t,e,i.children,n),i=mt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Up(t,n,e);else if(t.tag===19)Up(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(at(mt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Jc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Jc(e,!0,n,null,s);break;case"together":Jc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function xl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ti(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Lr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(re(153));if(e.child!==null){for(t=e.child,n=Qi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Qi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Cy(t,e,n){switch(e.tag){case 3:r_(e),Ps();break;case 5:Lv(e);break;case 1:sn(e.type)&&Bl(e);break;case 4:qh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;at(Hl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(at(mt,mt.current&1),e.flags|=128,null):n&e.child.childLanes?s_(t,e,n):(at(mt,mt.current&1),t=Ti(t,e,n),t!==null?t.sibling:null);at(mt,mt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return a_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),at(mt,mt.current),i)break;return null;case 22:case 23:return e.lanes=0,n_(t,e,n)}return Ti(t,e,n)}var o_,Sd,l_,c_;o_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Sd=function(){};l_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,wr(Jn.current);var s=null;switch(n){case"input":r=Vu(t,r),i=Vu(t,i),s=[];break;case"select":r=vt({},r,{value:void 0}),i=vt({},i,{value:void 0}),s=[];break;case"textarea":r=$u(t,r),i=$u(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fl)}qu(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ia.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ia.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&dt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};c_=function(t,e,n,i){n!==i&&(e.flags|=4)};function ia(t,e){if(!ft)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function zt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ry(t,e,n){var i=e.pendingProps;switch(jh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zt(e),null;case 1:return sn(e.type)&&Ol(),zt(e),null;case 3:return i=e.stateNode,Ds(),ht(rn),ht(Wt),Kh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(bo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Bn!==null&&(Rd(Bn),Bn=null))),Sd(t,e),zt(e),null;case 5:Yh(e);var r=wr(Xa.current);if(n=e.type,t!==null&&e.stateNode!=null)l_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(re(166));return zt(e),null}if(t=wr(Jn.current),bo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Kn]=e,i[Wa]=s,t=(e.mode&1)!==0,n){case"dialog":dt("cancel",i),dt("close",i);break;case"iframe":case"object":case"embed":dt("load",i);break;case"video":case"audio":for(r=0;r<_a.length;r++)dt(_a[r],i);break;case"source":dt("error",i);break;case"img":case"image":case"link":dt("error",i),dt("load",i);break;case"details":dt("toggle",i);break;case"input":Vf(i,s),dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},dt("invalid",i);break;case"textarea":Wf(i,s),dt("invalid",i)}qu(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ao(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ao(i.textContent,o,t),r=["children",""+o]):Ia.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&dt("scroll",i)}switch(n){case"input":_o(i),Gf(i,s,!0);break;case"textarea":_o(i),$f(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Fg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Kn]=e,t[Wa]=i,o_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Yu(n,i),n){case"dialog":dt("cancel",t),dt("close",t),r=i;break;case"iframe":case"object":case"embed":dt("load",t),r=i;break;case"video":case"audio":for(r=0;r<_a.length;r++)dt(_a[r],t);r=i;break;case"source":dt("error",t),r=i;break;case"img":case"image":case"link":dt("error",t),dt("load",t),r=i;break;case"details":dt("toggle",t),r=i;break;case"input":Vf(t,i),r=Vu(t,i),dt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=vt({},i,{value:void 0}),dt("invalid",t);break;case"textarea":Wf(t,i),r=$u(t,i),dt("invalid",t);break;default:r=i}qu(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?zg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Og(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ka(t,l):typeof l=="number"&&ka(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ia.hasOwnProperty(s)?l!=null&&s==="onScroll"&&dt("scroll",t):l!=null&&Ah(t,s,l,a))}switch(n){case"input":_o(t),Gf(t,i,!1);break;case"textarea":_o(t),$f(t);break;case"option":i.value!=null&&t.setAttribute("value",""+tr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return zt(e),null;case 6:if(t&&e.stateNode!=null)c_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(re(166));if(n=wr(Xa.current),wr(Jn.current),bo(e)){if(i=e.stateNode,n=e.memoizedProps,i[Kn]=e,(s=i.nodeValue!==n)&&(t=pn,t!==null))switch(t.tag){case 3:Ao(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ao(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Kn]=e,e.stateNode=i}return zt(e),null;case 13:if(ht(mt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ft&&fn!==null&&e.mode&1&&!(e.flags&128))bv(),Ps(),e.flags|=98560,s=!1;else if(s=bo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(re(317));s[Kn]=e}else Ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;zt(e),s=!1}else Bn!==null&&(Rd(Bn),Bn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||mt.current&1?Ct===0&&(Ct=3):cf())),e.updateQueue!==null&&(e.flags|=4),zt(e),null);case 4:return Ds(),Sd(t,e),t===null&&Va(e.stateNode.containerInfo),zt(e),null;case 10:return Wh(e.type._context),zt(e),null;case 17:return sn(e.type)&&Ol(),zt(e),null;case 19:if(ht(mt),s=e.memoizedState,s===null)return zt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)ia(s,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Wl(t),a!==null){for(e.flags|=128,ia(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return at(mt,mt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Et()>Is&&(e.flags|=128,i=!0,ia(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wl(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ia(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ft)return zt(e),null}else 2*Et()-s.renderingStartTime>Is&&n!==1073741824&&(e.flags|=128,i=!0,ia(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Et(),e.sibling=null,n=mt.current,at(mt,i?n&1|2:n&1),e):(zt(e),null);case 22:case 23:return lf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?dn&1073741824&&(zt(e),e.subtreeFlags&6&&(e.flags|=8192)):zt(e),null;case 24:return null;case 25:return null}throw Error(re(156,e.tag))}function Ny(t,e){switch(jh(e),e.tag){case 1:return sn(e.type)&&Ol(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ds(),ht(rn),ht(Wt),Kh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Yh(e),null;case 13:if(ht(mt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(re(340));Ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ht(mt),null;case 4:return Ds(),null;case 10:return Wh(e.type._context),null;case 22:case 23:return lf(),null;case 24:return null;default:return null}}var No=!1,Vt=!1,Py=typeof WeakSet=="function"?WeakSet:Set,ge=null;function gs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){xt(t,e,i)}else n.current=null}function Md(t,e,n){try{n()}catch(i){xt(t,e,i)}}var Ip=!1;function Ly(t,e){if(sd=Ul,t=pv(),Bh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,f=0,h=t,p=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(m=h.firstChild)!==null;)p=h,h=m;for(;;){if(h===t)break t;if(p===n&&++u===r&&(o=a),p===s&&++f===i&&(l=a),(m=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ad={focusedElem:t,selectionRange:n},Ul=!1,ge=e;ge!==null;)if(e=ge,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ge=t;else for(;ge!==null;){e=ge;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,v=g.memoizedState,d=e.stateNode,y=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Fn(e.type,x),v);d.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(re(163))}}catch(S){xt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ge=t;break}ge=e.return}return g=Ip,Ip=!1,g}function ba(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Md(e,n,s)}r=r.next}while(r!==i)}}function pc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Ed(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function u_(t){var e=t.alternate;e!==null&&(t.alternate=null,u_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Kn],delete e[Wa],delete e[cd],delete e[py],delete e[my])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function d_(t){return t.tag===5||t.tag===3||t.tag===4}function kp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||d_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fl));else if(i!==4&&(t=t.child,t!==null))for(wd(t,e,n),t=t.sibling;t!==null;)wd(t,e,n),t=t.sibling}function Td(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Td(t,e,n),t=t.sibling;t!==null;)Td(t,e,n),t=t.sibling}var Ut=null,On=!1;function Ni(t,e,n){for(n=n.child;n!==null;)h_(t,e,n),n=n.sibling}function h_(t,e,n){if(Qn&&typeof Qn.onCommitFiberUnmount=="function")try{Qn.onCommitFiberUnmount(ac,n)}catch{}switch(n.tag){case 5:Vt||gs(n,e);case 6:var i=Ut,r=On;Ut=null,Ni(t,e,n),Ut=i,On=r,Ut!==null&&(On?(t=Ut,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ut.removeChild(n.stateNode));break;case 18:Ut!==null&&(On?(t=Ut,n=n.stateNode,t.nodeType===8?$c(t.parentNode,n):t.nodeType===1&&$c(t,n),za(t)):$c(Ut,n.stateNode));break;case 4:i=Ut,r=On,Ut=n.stateNode.containerInfo,On=!0,Ni(t,e,n),Ut=i,On=r;break;case 0:case 11:case 14:case 15:if(!Vt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Md(n,e,a),r=r.next}while(r!==i)}Ni(t,e,n);break;case 1:if(!Vt&&(gs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){xt(n,e,o)}Ni(t,e,n);break;case 21:Ni(t,e,n);break;case 22:n.mode&1?(Vt=(i=Vt)||n.memoizedState!==null,Ni(t,e,n),Vt=i):Ni(t,e,n);break;default:Ni(t,e,n)}}function Fp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Py),e.forEach(function(i){var r=jy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Dn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Ut=o.stateNode,On=!1;break e;case 3:Ut=o.stateNode.containerInfo,On=!0;break e;case 4:Ut=o.stateNode.containerInfo,On=!0;break e}o=o.return}if(Ut===null)throw Error(re(160));h_(s,a,r),Ut=null,On=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){xt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)f_(e,t),e=e.sibling}function f_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Dn(e,t),Xn(t),i&4){try{ba(3,t,t.return),pc(3,t)}catch(x){xt(t,t.return,x)}try{ba(5,t,t.return)}catch(x){xt(t,t.return,x)}}break;case 1:Dn(e,t),Xn(t),i&512&&n!==null&&gs(n,n.return);break;case 5:if(Dn(e,t),Xn(t),i&512&&n!==null&&gs(n,n.return),t.flags&32){var r=t.stateNode;try{ka(r,"")}catch(x){xt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Ig(r,s),Yu(o,a);var u=Yu(o,s);for(a=0;a<l.length;a+=2){var f=l[a],h=l[a+1];f==="style"?zg(r,h):f==="dangerouslySetInnerHTML"?Og(r,h):f==="children"?ka(r,h):Ah(r,f,h,u)}switch(o){case"input":Gu(r,s);break;case"textarea":kg(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?xs(r,!!s.multiple,m,!1):p!==!!s.multiple&&(s.defaultValue!=null?xs(r,!!s.multiple,s.defaultValue,!0):xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wa]=s}catch(x){xt(t,t.return,x)}}break;case 6:if(Dn(e,t),Xn(t),i&4){if(t.stateNode===null)throw Error(re(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){xt(t,t.return,x)}}break;case 3:if(Dn(e,t),Xn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{za(e.containerInfo)}catch(x){xt(t,t.return,x)}break;case 4:Dn(e,t),Xn(t);break;case 13:Dn(e,t),Xn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(af=Et())),i&4&&Fp(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Vt=(u=Vt)||f,Dn(e,t),Vt=u):Dn(e,t),Xn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(ge=t,f=t.child;f!==null;){for(h=ge=f;ge!==null;){switch(p=ge,m=p.child,p.tag){case 0:case 11:case 14:case 15:ba(4,p,p.return);break;case 1:gs(p,p.return);var g=p.stateNode;if(typeof g.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){xt(i,n,x)}}break;case 5:gs(p,p.return);break;case 22:if(p.memoizedState!==null){Bp(h);continue}}m!==null?(m.return=p,ge=m):Bp(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Bg("display",a))}catch(x){xt(t,t.return,x)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){xt(t,t.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Dn(e,t),Xn(t),i&4&&Fp(t);break;case 21:break;default:Dn(e,t),Xn(t)}}function Xn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(d_(n)){var i=n;break e}n=n.return}throw Error(re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ka(r,""),i.flags&=-33);var s=kp(t);Td(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=kp(t);wd(t,o,a);break;default:throw Error(re(161))}}catch(l){xt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Dy(t,e,n){ge=t,p_(t)}function p_(t,e,n){for(var i=(t.mode&1)!==0;ge!==null;){var r=ge,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||No;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Vt;o=No;var u=Vt;if(No=a,(Vt=l)&&!u)for(ge=r;ge!==null;)a=ge,l=a.child,a.tag===22&&a.memoizedState!==null?zp(r):l!==null?(l.return=a,ge=l):zp(r);for(;s!==null;)ge=s,p_(s),s=s.sibling;ge=r,No=o,Vt=u}Op(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ge=s):Op(t)}}function Op(t){for(;ge!==null;){var e=ge;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Vt||pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Vt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Fn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Mp(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Mp(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&za(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(re(163))}Vt||e.flags&512&&Ed(e)}catch(p){xt(e,e.return,p)}}if(e===t){ge=null;break}if(n=e.sibling,n!==null){n.return=e.return,ge=n;break}ge=e.return}}function Bp(t){for(;ge!==null;){var e=ge;if(e===t){ge=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ge=n;break}ge=e.return}}function zp(t){for(;ge!==null;){var e=ge;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{pc(4,e)}catch(l){xt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){xt(e,r,l)}}var s=e.return;try{Ed(e)}catch(l){xt(e,s,l)}break;case 5:var a=e.return;try{Ed(e)}catch(l){xt(e,a,l)}}}catch(l){xt(e,e.return,l)}if(e===t){ge=null;break}var o=e.sibling;if(o!==null){o.return=e.return,ge=o;break}ge=e.return}}var Uy=Math.ceil,ql=bi.ReactCurrentDispatcher,rf=bi.ReactCurrentOwner,bn=bi.ReactCurrentBatchConfig,Ye=0,Dt=null,Tt=null,kt=0,dn=0,vs=ar(0),Ct=0,Za=null,Lr=0,mc=0,sf=0,Ca=null,tn=null,af=0,Is=1/0,ui=null,Yl=!1,Ad=null,Ki=null,Po=!1,Gi=null,Kl=0,Ra=0,bd=null,yl=-1,Sl=0;function Kt(){return Ye&6?Et():yl!==-1?yl:yl=Et()}function Zi(t){return t.mode&1?Ye&2&&kt!==0?kt&-kt:vy.transition!==null?(Sl===0&&(Sl=Qg()),Sl):(t=nt,t!==0||(t=window.event,t=t===void 0?16:sv(t.type)),t):1}function Vn(t,e,n,i){if(50<Ra)throw Ra=0,bd=null,Error(re(185));no(t,n,i),(!(Ye&2)||t!==Dt)&&(t===Dt&&(!(Ye&2)&&(mc|=n),Ct===4&&ji(t,kt)),an(t,i),n===1&&Ye===0&&!(e.mode&1)&&(Is=Et()+500,dc&&or()))}function an(t,e){var n=t.callbackNode;v0(t,e);var i=Dl(t,t===Dt?kt:0);if(i===0)n!==null&&Yf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Yf(n),e===1)t.tag===0?gy(jp.bind(null,t)):wv(jp.bind(null,t)),hy(function(){!(Ye&6)&&or()}),n=null;else{switch(Jg(i)){case 1:n=Ph;break;case 4:n=Kg;break;case 16:n=Ll;break;case 536870912:n=Zg;break;default:n=Ll}n=M_(n,m_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function m_(t,e){if(yl=-1,Sl=0,Ye&6)throw Error(re(327));var n=t.callbackNode;if(ws()&&t.callbackNode!==n)return null;var i=Dl(t,t===Dt?kt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Zl(t,i);else{e=i;var r=Ye;Ye|=2;var s=v_();(Dt!==t||kt!==e)&&(ui=null,Is=Et()+500,br(t,e));do try{Fy();break}catch(o){g_(t,o)}while(!0);Gh(),ql.current=s,Ye=r,Tt!==null?e=0:(Dt=null,kt=0,e=Ct)}if(e!==0){if(e===2&&(r=ed(t),r!==0&&(i=r,e=Cd(t,r))),e===1)throw n=Za,br(t,0),ji(t,i),an(t,Et()),n;if(e===6)ji(t,i);else{if(r=t.current.alternate,!(i&30)&&!Iy(r)&&(e=Zl(t,i),e===2&&(s=ed(t),s!==0&&(i=s,e=Cd(t,s))),e===1))throw n=Za,br(t,0),ji(t,i),an(t,Et()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(re(345));case 2:vr(t,tn,ui);break;case 3:if(ji(t,i),(i&130023424)===i&&(e=af+500-Et(),10<e)){if(Dl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Kt(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=ld(vr.bind(null,t,tn,ui),e);break}vr(t,tn,ui);break;case 4:if(ji(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Hn(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Et()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Uy(i/1960))-i,10<i){t.timeoutHandle=ld(vr.bind(null,t,tn,ui),i);break}vr(t,tn,ui);break;case 5:vr(t,tn,ui);break;default:throw Error(re(329))}}}return an(t,Et()),t.callbackNode===n?m_.bind(null,t):null}function Cd(t,e){var n=Ca;return t.current.memoizedState.isDehydrated&&(br(t,e).flags|=256),t=Zl(t,e),t!==2&&(e=tn,tn=n,e!==null&&Rd(e)),t}function Rd(t){tn===null?tn=t:tn.push.apply(tn,t)}function Iy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Wn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ji(t,e){for(e&=~sf,e&=~mc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Hn(e),i=1<<n;t[n]=-1,e&=~i}}function jp(t){if(Ye&6)throw Error(re(327));ws();var e=Dl(t,0);if(!(e&1))return an(t,Et()),null;var n=Zl(t,e);if(t.tag!==0&&n===2){var i=ed(t);i!==0&&(e=i,n=Cd(t,i))}if(n===1)throw n=Za,br(t,0),ji(t,e),an(t,Et()),n;if(n===6)throw Error(re(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,vr(t,tn,ui),an(t,Et()),null}function of(t,e){var n=Ye;Ye|=1;try{return t(e)}finally{Ye=n,Ye===0&&(Is=Et()+500,dc&&or())}}function Dr(t){Gi!==null&&Gi.tag===0&&!(Ye&6)&&ws();var e=Ye;Ye|=1;var n=bn.transition,i=nt;try{if(bn.transition=null,nt=1,t)return t()}finally{nt=i,bn.transition=n,Ye=e,!(Ye&6)&&or()}}function lf(){dn=vs.current,ht(vs)}function br(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,dy(n)),Tt!==null)for(n=Tt.return;n!==null;){var i=n;switch(jh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ol();break;case 3:Ds(),ht(rn),ht(Wt),Kh();break;case 5:Yh(i);break;case 4:Ds();break;case 13:ht(mt);break;case 19:ht(mt);break;case 10:Wh(i.type._context);break;case 22:case 23:lf()}n=n.return}if(Dt=t,Tt=t=Qi(t.current,null),kt=dn=e,Ct=0,Za=null,sf=mc=Lr=0,tn=Ca=null,Er!==null){for(e=0;e<Er.length;e++)if(n=Er[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Er=null}return t}function g_(t,e){do{var n=Tt;try{if(Gh(),vl.current=Xl,$l){for(var i=gt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}$l=!1}if(Pr=0,Lt=bt=gt=null,Aa=!1,qa=0,rf.current=null,n===null||n.return===null){Ct=1,Za=e,Tt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=kt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=o,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=Cp(a);if(m!==null){m.flags&=-257,Rp(m,a,o,s,e),m.mode&1&&bp(s,u,e),e=m,l=u;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){bp(s,u,e),cf();break e}l=Error(re(426))}}else if(ft&&o.mode&1){var v=Cp(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Rp(v,a,o,s,e),Hh(Us(l,o));break e}}s=l=Us(l,o),Ct!==4&&(Ct=2),Ca===null?Ca=[s]:Ca.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Jv(s,l,e);Sp(s,d);break e;case 1:o=l;var y=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof y.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Ki===null||!Ki.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=e_(s,o,e);Sp(s,S);break e}}s=s.return}while(s!==null)}x_(n)}catch(b){e=b,Tt===n&&n!==null&&(Tt=n=n.return);continue}break}while(!0)}function v_(){var t=ql.current;return ql.current=Xl,t===null?Xl:t}function cf(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),Dt===null||!(Lr&268435455)&&!(mc&268435455)||ji(Dt,kt)}function Zl(t,e){var n=Ye;Ye|=2;var i=v_();(Dt!==t||kt!==e)&&(ui=null,br(t,e));do try{ky();break}catch(r){g_(t,r)}while(!0);if(Gh(),Ye=n,ql.current=i,Tt!==null)throw Error(re(261));return Dt=null,kt=0,Ct}function ky(){for(;Tt!==null;)__(Tt)}function Fy(){for(;Tt!==null&&!l0();)__(Tt)}function __(t){var e=S_(t.alternate,t,dn);t.memoizedProps=t.pendingProps,e===null?x_(t):Tt=e,rf.current=null}function x_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Ny(n,e),n!==null){n.flags&=32767,Tt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,Tt=null;return}}else if(n=Ry(n,e,dn),n!==null){Tt=n;return}if(e=e.sibling,e!==null){Tt=e;return}Tt=e=t}while(e!==null);Ct===0&&(Ct=5)}function vr(t,e,n){var i=nt,r=bn.transition;try{bn.transition=null,nt=1,Oy(t,e,n,i)}finally{bn.transition=r,nt=i}return null}function Oy(t,e,n,i){do ws();while(Gi!==null);if(Ye&6)throw Error(re(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(re(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(_0(t,s),t===Dt&&(Tt=Dt=null,kt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Po||(Po=!0,M_(Ll,function(){return ws(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=bn.transition,bn.transition=null;var a=nt;nt=1;var o=Ye;Ye|=4,rf.current=null,Ly(t,n),f_(n,t),ry(ad),Ul=!!sd,ad=sd=null,t.current=n,Dy(n),c0(),Ye=o,nt=a,bn.transition=s}else t.current=n;if(Po&&(Po=!1,Gi=t,Kl=r),s=t.pendingLanes,s===0&&(Ki=null),h0(n.stateNode),an(t,Et()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Yl)throw Yl=!1,t=Ad,Ad=null,t;return Kl&1&&t.tag!==0&&ws(),s=t.pendingLanes,s&1?t===bd?Ra++:(Ra=0,bd=t):Ra=0,or(),null}function ws(){if(Gi!==null){var t=Jg(Kl),e=bn.transition,n=nt;try{if(bn.transition=null,nt=16>t?16:t,Gi===null)var i=!1;else{if(t=Gi,Gi=null,Kl=0,Ye&6)throw Error(re(331));var r=Ye;for(Ye|=4,ge=t.current;ge!==null;){var s=ge,a=s.child;if(ge.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(ge=u;ge!==null;){var f=ge;switch(f.tag){case 0:case 11:case 15:ba(8,f,s)}var h=f.child;if(h!==null)h.return=f,ge=h;else for(;ge!==null;){f=ge;var p=f.sibling,m=f.return;if(u_(f),f===u){ge=null;break}if(p!==null){p.return=m,ge=p;break}ge=m}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}ge=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,ge=a;else e:for(;ge!==null;){if(s=ge,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ba(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ge=d;break e}ge=s.return}}var y=t.current;for(ge=y;ge!==null;){a=ge;var _=a.child;if(a.subtreeFlags&2064&&_!==null)_.return=a,ge=_;else e:for(a=y;ge!==null;){if(o=ge,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:pc(9,o)}}catch(b){xt(o,o.return,b)}if(o===a){ge=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,ge=S;break e}ge=o.return}}if(Ye=r,or(),Qn&&typeof Qn.onPostCommitFiberRoot=="function")try{Qn.onPostCommitFiberRoot(ac,t)}catch{}i=!0}return i}finally{nt=n,bn.transition=e}}return!1}function Hp(t,e,n){e=Us(n,e),e=Jv(t,e,1),t=Yi(t,e,1),e=Kt(),t!==null&&(no(t,1,e),an(t,e))}function xt(t,e,n){if(t.tag===3)Hp(t,t,n);else for(;e!==null;){if(e.tag===3){Hp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ki===null||!Ki.has(i))){t=Us(n,t),t=e_(e,t,1),e=Yi(e,t,1),t=Kt(),e!==null&&(no(e,1,t),an(e,t));break}}e=e.return}}function By(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Kt(),t.pingedLanes|=t.suspendedLanes&n,Dt===t&&(kt&n)===n&&(Ct===4||Ct===3&&(kt&130023424)===kt&&500>Et()-af?br(t,0):sf|=n),an(t,e)}function y_(t,e){e===0&&(t.mode&1?(e=So,So<<=1,!(So&130023424)&&(So=4194304)):e=1);var n=Kt();t=wi(t,e),t!==null&&(no(t,e,n),an(t,n))}function zy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),y_(t,n)}function jy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(re(314))}i!==null&&i.delete(e),y_(t,n)}var S_;S_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||rn.current)nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return nn=!1,Cy(t,e,n);nn=!!(t.flags&131072)}else nn=!1,ft&&e.flags&1048576&&Tv(e,jl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;xl(t,e),t=e.pendingProps;var r=Ns(e,Wt.current);Es(e,n),r=Qh(null,e,i,t,r,n);var s=Jh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,sn(i)?(s=!0,Bl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Xh(e),r.updater=fc,e.stateNode=r,r._reactInternals=e,md(e,i,t,n),e=_d(null,e,i,!0,s,n)):(e.tag=0,ft&&s&&zh(e),Yt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(xl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Vy(i),t=Fn(i,t),r){case 0:e=vd(null,e,i,t,n);break e;case 1:e=Lp(null,e,i,t,n);break e;case 11:e=Np(null,e,i,t,n);break e;case 14:e=Pp(null,e,i,Fn(i.type,t),n);break e}throw Error(re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fn(i,r),vd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fn(i,r),Lp(t,e,i,r,n);case 3:e:{if(r_(e),t===null)throw Error(re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Pv(t,e),Gl(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Us(Error(re(423)),e),e=Dp(t,e,i,n,r);break e}else if(i!==r){r=Us(Error(re(424)),e),e=Dp(t,e,i,n,r);break e}else for(fn=qi(e.stateNode.containerInfo.firstChild),pn=e,ft=!0,Bn=null,n=Rv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ps(),i===r){e=Ti(t,e,n);break e}Yt(t,e,i,n)}e=e.child}return e;case 5:return Lv(e),t===null&&hd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,od(i,r)?a=null:s!==null&&od(i,s)&&(e.flags|=32),i_(t,e),Yt(t,e,a,n),e.child;case 6:return t===null&&hd(e),null;case 13:return s_(t,e,n);case 4:return qh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ls(e,null,i,n):Yt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fn(i,r),Np(t,e,i,r,n);case 7:return Yt(t,e,e.pendingProps,n),e.child;case 8:return Yt(t,e,e.pendingProps.children,n),e.child;case 12:return Yt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,at(Hl,i._currentValue),i._currentValue=a,s!==null)if(Wn(s.value,a)){if(s.children===r.children&&!rn.current){e=Ti(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=xi(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),fd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(re(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),fd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Yt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Es(e,n),r=Rn(r),i=i(r),e.flags|=1,Yt(t,e,i,n),e.child;case 14:return i=e.type,r=Fn(i,e.pendingProps),r=Fn(i.type,r),Pp(t,e,i,r,n);case 15:return t_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fn(i,r),xl(t,e),e.tag=1,sn(i)?(t=!0,Bl(e)):t=!1,Es(e,n),Qv(e,i,r),md(e,i,r,n),_d(null,e,i,!0,t,n);case 19:return a_(t,e,n);case 22:return n_(t,e,n)}throw Error(re(156,e.tag))};function M_(t,e){return Yg(t,e)}function Hy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(t,e,n,i){return new Hy(t,e,n,i)}function uf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Vy(t){if(typeof t=="function")return uf(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ch)return 11;if(t===Rh)return 14}return 2}function Qi(t,e){var n=t.alternate;return n===null?(n=An(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ml(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")uf(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case os:return Cr(n.children,r,s,e);case bh:a=8,r|=8;break;case Bu:return t=An(12,n,e,r|2),t.elementType=Bu,t.lanes=s,t;case zu:return t=An(13,n,e,r),t.elementType=zu,t.lanes=s,t;case ju:return t=An(19,n,e,r),t.elementType=ju,t.lanes=s,t;case Lg:return gc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ng:a=10;break e;case Pg:a=9;break e;case Ch:a=11;break e;case Rh:a=14;break e;case Oi:a=16,i=null;break e}throw Error(re(130,t==null?t:typeof t,""))}return e=An(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Cr(t,e,n,i){return t=An(7,t,i,e),t.lanes=n,t}function gc(t,e,n,i){return t=An(22,t,i,e),t.elementType=Lg,t.lanes=n,t.stateNode={isHidden:!1},t}function eu(t,e,n){return t=An(6,t,null,e),t.lanes=n,t}function tu(t,e,n){return e=An(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Gy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ic(0),this.expirationTimes=Ic(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ic(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function df(t,e,n,i,r,s,a,o,l){return t=new Gy(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=An(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xh(s),t}function Wy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:as,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function E_(t){if(!t)return nr;t=t._reactInternals;e:{if(Fr(t)!==t||t.tag!==1)throw Error(re(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(sn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(re(171))}if(t.tag===1){var n=t.type;if(sn(n))return Ev(t,n,e)}return e}function w_(t,e,n,i,r,s,a,o,l){return t=df(n,i,!0,t,r,s,a,o,l),t.context=E_(null),n=t.current,i=Kt(),r=Zi(n),s=xi(i,r),s.callback=e??null,Yi(n,s,r),t.current.lanes=r,no(t,r,i),an(t,i),t}function vc(t,e,n,i){var r=e.current,s=Kt(),a=Zi(r);return n=E_(n),e.context===null?e.context=n:e.pendingContext=n,e=xi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Yi(r,e,a),t!==null&&(Vn(t,r,a,s),gl(t,r,a)),a}function Ql(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Vp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function hf(t,e){Vp(t,e),(t=t.alternate)&&Vp(t,e)}function $y(){return null}var T_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ff(t){this._internalRoot=t}_c.prototype.render=ff.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(re(409));vc(t,e,null,null)};_c.prototype.unmount=ff.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Dr(function(){vc(null,t,null,null)}),e[Ei]=null}};function _c(t){this._internalRoot=t}_c.prototype.unstable_scheduleHydration=function(t){if(t){var e=nv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<zi.length&&e!==0&&e<zi[n].priority;n++);zi.splice(n,0,t),n===0&&rv(t)}};function pf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Gp(){}function Xy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ql(a);s.call(u)}}var a=w_(e,i,t,0,null,!1,!1,"",Gp);return t._reactRootContainer=a,t[Ei]=a.current,Va(t.nodeType===8?t.parentNode:t),Dr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Ql(l);o.call(u)}}var l=df(t,0,!1,null,null,!1,!1,"",Gp);return t._reactRootContainer=l,t[Ei]=l.current,Va(t.nodeType===8?t.parentNode:t),Dr(function(){vc(e,l,n,i)}),l}function yc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ql(a);o.call(l)}}vc(e,a,t,r)}else a=Xy(n,e,t,r,i);return Ql(a)}ev=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=va(e.pendingLanes);n!==0&&(Lh(e,n|1),an(e,Et()),!(Ye&6)&&(Is=Et()+500,or()))}break;case 13:Dr(function(){var i=wi(t,1);if(i!==null){var r=Kt();Vn(i,t,1,r)}}),hf(t,1)}};Dh=function(t){if(t.tag===13){var e=wi(t,134217728);if(e!==null){var n=Kt();Vn(e,t,134217728,n)}hf(t,134217728)}};tv=function(t){if(t.tag===13){var e=Zi(t),n=wi(t,e);if(n!==null){var i=Kt();Vn(n,t,e,i)}hf(t,e)}};nv=function(){return nt};iv=function(t,e){var n=nt;try{return nt=t,e()}finally{nt=n}};Zu=function(t,e,n){switch(e){case"input":if(Gu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=uc(i);if(!r)throw Error(re(90));Ug(i),Gu(i,r)}}}break;case"textarea":kg(t,n);break;case"select":e=n.value,e!=null&&xs(t,!!n.multiple,e,!1)}};Vg=of;Gg=Dr;var qy={usingClientEntryPoint:!1,Events:[ro,ds,uc,jg,Hg,of]},ra={findFiberByHostInstance:Mr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Yy={bundleType:ra.bundleType,version:ra.version,rendererPackageName:ra.rendererPackageName,rendererConfig:ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:bi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Xg(t),t===null?null:t.stateNode},findFiberByHostInstance:ra.findFiberByHostInstance||$y,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lo.isDisabled&&Lo.supportsFiber)try{ac=Lo.inject(Yy),Qn=Lo}catch{}}vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qy;vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pf(e))throw Error(re(200));return Wy(t,e,null,n)};vn.createRoot=function(t,e){if(!pf(t))throw Error(re(299));var n=!1,i="",r=T_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=df(t,1,!1,null,null,n,!1,i,r),t[Ei]=e.current,Va(t.nodeType===8?t.parentNode:t),new ff(e)};vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(re(188)):(t=Object.keys(t).join(","),Error(re(268,t)));return t=Xg(e),t=t===null?null:t.stateNode,t};vn.flushSync=function(t){return Dr(t)};vn.hydrate=function(t,e,n){if(!xc(e))throw Error(re(200));return yc(null,t,e,!0,n)};vn.hydrateRoot=function(t,e,n){if(!pf(t))throw Error(re(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=T_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=w_(e,null,t,1,n??null,r,!1,s,a),t[Ei]=e.current,Va(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new _c(e)};vn.render=function(t,e,n){if(!xc(e))throw Error(re(200));return yc(null,t,e,!1,n)};vn.unmountComponentAtNode=function(t){if(!xc(t))throw Error(re(40));return t._reactRootContainer?(Dr(function(){yc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ei]=null})}),!0):!1};vn.unstable_batchedUpdates=of;vn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!xc(n))throw Error(re(200));if(t==null||t._reactInternals===void 0)throw Error(re(38));return yc(t,e,n,!1,i)};vn.version="18.3.1-next-f1338f8080-20240426";function A_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A_)}catch(t){console.error(t)}}A_(),Ag.exports=vn;var Ky=Ag.exports,b_,Wp=Ky;b_=Wp.createRoot,Wp.hydrateRoot;const $p=t=>t>=1e3?`${(t/1e3).toFixed(1)} kHz`:`${Math.round(t)} Hz`,C_={en:{machine:"Machine",checkTitle:"Walk-around Check",checkSub:"Hold the phone near the machine for 10 seconds. The answer comes at once.",listenAfterSave:"Save the check to keep this clip (speech removed) as evidence.",src:{record:"Record",upload:"Upload file",demo:"Demo clip"},demoNote:"Demo clips are simulated sounds made by the computer.",recordBtn:t=>`Record ${t} s`,stop:"Stop",listening:t=>`Listening… ${t} s left`,holdStill:"Hold the phone still, close to the machine.",micBlocked:"The browser blocks the microphone on this address. Use Upload, or open the phone address (start_phone.command).",micDenied:"Microphone not allowed. Allow it in the browser's address bar, or use Upload.",tooShort:"The recording was too short. Try again.",filtered:"This browser still filtered the microphone, so the result may be less reliable.",chooseFile:"Choose a sound file",fileTypes:"wav, m4a, mp3 or a phone recording",mode:{quick:"Quick check · 1 recording",sure:"Sure check · 3 recordings"},sureExplain:"Three recordings, the middle one decides, so one door bang or passing forklift cannot cause an alarm. On real pumps this raised the AUC from 0.75 to 0.82.",clipN:t=>`Recording ${t}`,checkNow:"Check now",analysing:"Listening to the sound…",again:"Start again",hallNoise:"Hall noise",bgExplain:"Switch THIS machine off, leave the rest of the hall running, and record 5 seconds. This hall sound is then removed from every check of this machine, also after its repair.",bgState:{machine:"Today's background for this machine is saved.",hall:"Using the saved background of this hall.",none:"No background saved, so hall noise is not removed."},bgRecord:"Record background (5 s)",bgSaved:t=>`Background saved (${t} s).`,of100:"of 100",likelyCause:"Likely cause (hint)",level:t=>`Anomaly level ${t.toFixed(1)} · warning from 1.0, fault from 2.0`,plain:{healthy:"Sounds like this machine's normal sound.",imbalance:"No new tone, but the loudness swings with every turn.",pattern:"The pattern of the sound changed, not one single tone.",louder:(t,e)=>`About ${Math.round(e)} dB louder than normal near ${$p(t)}.`},tags:{simClip:"simulated sound",simAI:"AI trained on simulated sound",noOwn:"compared with the average machine of its kind",clips:t=>`${t} recordings, middle one decides`,realClip:"real recording"},demoRealNote:"Real recordings of a real pump in a factory (DCASE 2020). The AI never heard them while learning.",realOnSynthetic:"This is a real sound, but the AI for this machine has only heard simulated sound, so the result means little. Record this machine's normal sound and train on it first.",noise:{clear:"Clear",noisy:"Noisy: move closer",too_noisy:"Too noisy: not judged",unknown:"No background clip"},noiseTitle:"How much of the machine is heard above the hall noise",readAloud:"Read aloud",save:"Save check",saved:"Saved",startRepair:"Start repair",alarmAfterSave:{ok:"Saved to this machine's history.",check_again:"Saved. One abnormal check only: check again later before calling the technician.",alarm:"Saved. The problem repeated in 2 of the last 3 checks: this is an alarm."},changed:"What changed compared with normal",louderBar:"Clearly louder",nearBar:"Near normal",dbVsNormal:"dB vs normal",spectro:"Sound picture (spectrogram)",seconds:"seconds",quiet:"quiet",loud:"loud",whatsapp:"WhatsApp message preview",group:"Maintenance Group",listen:"Listen to the clip (speech removed)",savedChecks:"Saved checks of this machine",noChecks:"No checks saved yet. The floor shows simulated readings until the first real check.",qr:"QR code",qrText:"Stick this on the machine. Scanning it opens this page with the machine already chosen.",qrNoWifi:"The laptop is not on Wi-Fi, so a phone cannot open this yet.",qrMic:"Same Wi-Fi needed. The phone shows a certificate warning the first time: choose Advanced, then Proceed.",qrNoMic:"Same Wi-Fi needed. On this address phones block the microphone, so record with the phone's recorder and choose Upload. For the phone's own mic, open start_phone.command once.",printLabels:"Print all QR labels (PDF)",notJudged:"This sound could not be judged",problem:{cannot_open:"This file could not be opened. Record again or choose a .wav or .m4a file.",no_such_demo:"That demo clip does not exist.",background_short:"The background clip is too short. Record at least 2 seconds.",already_saved:"Already saved.",need_name:"Write the technician's name first.",no_repair:"No repair is running for this machine.",no_voice:"Speech recognition is not installed. Use the buttons.",offline:"Cannot reach the app server. Is the black window still open?"},alertMsg:(t,e,n)=>e==="Healthy"?`✅ ${t.name} (${t.hall}) is running normally.
Health: ${t.health}/100
— Machine ki Awaaz`:`${e==="Fault"?"🚨 FAULT":"⚠️ WARNING"}: ${t.name} (${t.hall})
The sound is not normal.
Health: ${t.health}/100
Likely cause: ${n}
${e==="Fault"?"Send a technician now.":"Check it today."}
— Machine ki Awaaz`,repairTitle:"Voice Repair Assistant",repairSub:"Step by step, read aloud in Urdu. Proven by sound at the end.",stages:["Safety","Repair","Power on","Sound check"],beforeRec:"“Before” recording",noBefore:"No recording of this fault yet. Without it the repair cannot be proven or counted in savings.",recordFirst:"Record it first",tech:"Technician name",guide:"Repair guide",fromSound:"Chosen from the sound. Change it if you know the real fault.",bring:"Bring",start:"Start repair",healthyNo:t=>`${t} sounds healthy. No repair needed.`,activeTag:"repair running",safetyHead:"SAFETY FIRST",powerOff:"The power is off",tagged:"Tagged, and the machine has fully stopped",unlock:"Show the steps",unlockHint:"Confirm both, then the steps unlock.",stepOf:(t,e)=>`Step ${t} of ${e}`,paused:"PAUSED",next:"Next",repeat:"Repeat",pause:"Pause",resume:"Continue",help:"Help",back:"Previous step",timeOnStep:"Time on this step",powerHead:"BEFORE SWITCHING ON",clearOk:"Guards on, tools out, everyone clear",powerBtn:"Power on, now check the sound",verifyTitle:"Record the machine again",verifyHint:"Same place and distance as the first recording. Let the machine run for a minute first.",ok:"Repair successful",okSub:"The sound is back to this machine's normal sound. Proven by sound.",bad:"The problem is still there",notProven:"The machine sounds normal, but there was no recording of the fault, so we cannot prove the repair fixed it.",beforeLbl:"Before",afterLbl:"After",compare:"Difference from this machine's normal sound",compareNote:"A repaired machine lies flat near zero.",record:"Repair record",parts:"Parts used",addPart:"Type another part and press Enter",note:"Note (optional)",saveRepair:"Save repair",repairAgain:"Repair again",times:"Time per step",total:"Total",min:"min",savedOk:(t,e)=>`Repair saved and proven. Proven repairs: ${t}. Estimated savings: ${e}.`,savedNot:"Repair saved, but not proven, so it does not count in savings.",cancel:"Cancel this repair",cancelSure:"Cancel? The steps done so far are forgotten. The “before” recording stays.",yesCancel:"Yes, cancel",no:"No",helpTitle:"Message for the senior engineer",helpTo:t=>`${t} (Senior Engineer)`,voice:"Voice command",voiceHint:"Say: agla (next), dobara (repeat), ruko (pause), madad (help), power band kar di",voiceListening:"Speak now…",voiceWorking:"Understanding…",voiceHeard:(t,e)=>`Heard: “${t}”${e?"":" · not understood, use the buttons"}`,voiceNoisy:"Too noisy to trust the words. Use the buttons.",autoRead:"Read steps aloud",disclaimer:"This guide is general advice. The machine's manual and your senior engineer come first.",history:"Repairs of this machine",proven:"Proven",notProvenShort:"Not proven",guideName:{bearing:"Worn bearing",rubbing:"Rubbing or loose part",imbalance:"Imbalance or belt problem",general:"General inspection"},helpMsg:(t,e,n)=>{var i;return[`🆘 ${t.engineer} sahib, help needed`,`Machine: ${t.name} (${t.hall}, ${t.code})`,`Problem: ${t.guideName}`,t.before?`Health: ${t.before.health}/100 (${t.before.status}), checked ${t.before.time}`:null,(i=t.before)!=null&&i.clip?`Sound clip: ${t.before.clip}`:null,e,`Time so far: ${Math.round(n)} min`,`Technician: ${t.technician}`].filter(Boolean).join(`
`)},whereNotStarted:"Not started yet",whereDone:"All steps done",whereVerify:"Sound check after the repair"},ur:{machine:"مشین",checkTitle:"چکر والا چیک",checkSub:"فون کو مشین کے قریب دس سیکنڈ رکھیں۔ نتیجہ فوراً آتا ہے۔",listenAfterSave:"یہ کلپ (باتیں حذف) ثبوت کے طور پر رکھنے کے لیے چیک محفوظ کریں۔",src:{record:"ریکارڈ",upload:"فائل اپ لوڈ",demo:"ڈیمو کلپ"},demoNote:"ڈیمو کلپ فرضی آوازیں ہیں، کمپیوٹر کی بنائی ہوئی۔",recordBtn:t=>`${t} سیکنڈ ریکارڈ کریں`,stop:"روکیں",listening:t=>`سن رہا ہوں… ${t} سیکنڈ باقی`,holdStill:"فون کو مشین کے قریب، ایک جگہ ساکن رکھیں۔",micBlocked:"اس پتے پر براؤزر مائیک بند رکھتا ہے۔ فائل اپ لوڈ کریں، یا فون والا پتہ کھولیں (start_phone.command)۔",micDenied:"مائیک کی اجازت نہیں ملی۔ براؤزر کے ایڈریس بار میں اجازت دیں، یا فائل اپ لوڈ کریں۔",tooShort:"ریکارڈنگ بہت چھوٹی تھی۔ دوبارہ کریں۔",filtered:"اس براؤزر نے مائیک کی آواز پھر بھی فلٹر کی، اس لیے نتیجہ کم قابلِ بھروسہ ہو سکتا ہے۔",chooseFile:"آواز کی فائل چنیں",fileTypes:"wav، m4a، mp3 یا فون کی ریکارڈنگ",mode:{quick:"فوری چیک · ایک ریکارڈنگ",sure:"پکا چیک · تین ریکارڈنگ"},sureExplain:"تین ریکارڈنگ، درمیان والی فیصلہ کرتی ہے، تاکہ دروازے کی آواز یا گزرتی فورک لفٹ الارم نہ بنے۔ اصل پمپوں پر اس سے AUC 0.75 سے 0.82 ہوا۔",clipN:t=>`ریکارڈنگ ${t}`,checkNow:"ابھی چیک کریں",analysing:"آواز سن رہا ہوں…",again:"دوبارہ شروع کریں",hallNoise:"ہال کا شور",bgExplain:"صرف اس مشین کو بند کریں، باقی ہال چلنے دیں، اور پانچ سیکنڈ ریکارڈ کریں۔ پھر یہ ہال کی آواز اس مشین کے ہر چیک سے نکال دی جاتی ہے، مرمت کے بعد بھی۔",bgState:{machine:"اس مشین کے لیے آج کا پس منظر محفوظ ہے۔",hall:"اس ہال کا محفوظ پس منظر استعمال ہو رہا ہے۔",none:"کوئی پس منظر محفوظ نہیں، اس لیے ہال کا شور نہیں نکالا جاتا۔"},bgRecord:"پس منظر ریکارڈ کریں (5 سیکنڈ)",bgSaved:t=>`پس منظر محفوظ ہو گیا (${t} سیکنڈ)۔`,of100:"100 میں سے",likelyCause:"ممکنہ وجہ (اشارہ)",level:t=>`خرابی کی سطح ${t.toFixed(1)} · 1.0 سے خبردار، 2.0 سے خرابی`,plain:{healthy:"آواز اس مشین کی عام آواز جیسی ہے۔",imbalance:"کوئی نئی تیز آواز نہیں، لیکن آواز ہر چکر میں اوپر نیچے ہو رہی ہے۔",pattern:"آواز کا انداز بدلا ہوا ہے، کسی ایک جگہ نہیں۔",louder:(t,e)=>`${$p(t)} کے قریب آواز عام سے تقریباً ${Math.round(e)} dB زیادہ ہے۔`},tags:{simClip:"فرضی آواز",simAI:"اے آئی فرضی آواز پر سکھائی گئی",noOwn:"اسی قسم کی اوسط مشین سے موازنہ",clips:t=>`${t} ریکارڈنگ، درمیان والی نے فیصلہ کیا`,realClip:"اصل ریکارڈنگ"},demoRealNote:"فیکٹری میں چلتے اصل پمپ کی اصل ریکارڈنگ (DCASE 2020)۔ سیکھتے وقت اے آئی نے یہ نہیں سنیں۔",realOnSynthetic:"یہ اصل آواز ہے، لیکن اس مشین کی اے آئی نے صرف فرضی آواز سنی ہے، اس لیے نتیجہ زیادہ معنی نہیں رکھتا۔ پہلے اس مشین کی عام آواز ریکارڈ کر کے اے آئی کو سکھائیں۔",noise:{clear:"صاف",noisy:"شور زیادہ: قریب جائیں",too_noisy:"بہت شور: فیصلہ نہیں ہوا",unknown:"پس منظر کلپ نہیں"},noiseTitle:"ہال کے شور کے اوپر مشین کی کتنی آواز سنائی دی",readAloud:"سنائیں",save:"چیک محفوظ کریں",saved:"محفوظ ہو گیا",startRepair:"مرمت شروع کریں",alarmAfterSave:{ok:"مشین کی ہسٹری میں محفوظ ہو گیا۔",check_again:"محفوظ ہو گیا۔ صرف ایک خراب چیک ہے: ٹیکنیشن بلانے سے پہلے کچھ دیر بعد دوبارہ چیک کریں۔",alarm:"محفوظ ہو گیا۔ آخری تین میں سے دو چیک خراب ہیں: یہ الارم ہے۔"},changed:"عام آواز کے مقابلے میں کیا بدلا",louderBar:"واضح طور پر زیادہ",nearBar:"تقریباً عام",dbVsNormal:"عام سے فرق (dB)",spectro:"آواز کی تصویر (اسپیکٹروگرام)",seconds:"سیکنڈ",quiet:"آہستہ",loud:"تیز",whatsapp:"واٹس ایپ پیغام",group:"مینٹیننس گروپ",listen:"کلپ سنیں (باتیں حذف)",savedChecks:"اس مشین کے محفوظ چیک",noChecks:"ابھی کوئی چیک محفوظ نہیں۔ پہلے اصل چیک تک فلور پر فرضی ریڈنگ دکھائی جاتی ہے۔",qr:"کیو آر کوڈ",qrText:"اسے مشین پر لگائیں۔ اسکین کرنے سے یہی صفحہ اسی مشین کے ساتھ کھلتا ہے۔",qrNoWifi:"لیپ ٹاپ وائی فائی پر نہیں، اس لیے فون ابھی اسے نہیں کھول سکتا۔",qrMic:"ایک ہی وائی فائی ضروری ہے۔ پہلی بار فون سرٹیفکیٹ کی وارننگ دکھائے گا: Advanced پھر Proceed چنیں۔",qrNoMic:"ایک ہی وائی فائی ضروری ہے۔ اس پتے پر فون مائیک بند رکھتا ہے، اس لیے فون کے ریکارڈر سے ریکارڈ کر کے اپ لوڈ کریں۔ فون کا اپنا مائیک چلانے کے لیے ایک بار start_phone.command کھولیں۔",printLabels:"تمام کیو آر لیبل پرنٹ کریں (PDF)",notJudged:"اس آواز پر فیصلہ نہیں ہو سکا",problem:{cannot_open:"یہ فائل نہیں کھل سکی۔ دوبارہ ریکارڈ کریں یا wav یا m4a فائل چنیں۔",no_such_demo:"یہ ڈیمو کلپ موجود نہیں۔",background_short:"پس منظر کا کلپ بہت چھوٹا ہے۔ کم از کم دو سیکنڈ ریکارڈ کریں۔",already_saved:"پہلے ہی محفوظ ہے۔",need_name:"پہلے ٹیکنیشن کا نام لکھیں۔",no_repair:"اس مشین کی کوئی مرمت جاری نہیں۔",no_voice:"آواز پہچاننے کا نظام انسٹال نہیں۔ بٹن استعمال کریں۔",offline:"ایپ سرور سے رابطہ نہیں ہو رہا۔ کیا کالی ونڈو ابھی کھلی ہے؟"},alertMsg:(t,e,n)=>e==="Healthy"?`✅ ${t.name} (${t.hall}) ٹھیک چل رہی ہے۔
صحت: ${t.health}/100
— مشین کی آواز`:`${e==="Fault"?"🚨 خرابی":"⚠️ خبردار"}: ${t.name} (${t.hall})
آواز نارمل نہیں ہے۔
صحت: ${t.health}/100
ممکنہ وجہ: ${n}
${e==="Fault"?"فوراً ٹیکنیشن بھیجیں۔":"آج ہی چیک کریں۔"}
— مشین کی آواز`,repairTitle:"آواز والا مرمت مددگار",repairSub:"قدم بہ قدم، اردو میں پڑھ کر سنایا جاتا ہے۔ آخر میں آواز سے ثبوت۔",stages:["حفاظت","مرمت","پاور آن","آواز کا چیک"],beforeRec:"مرمت سے پہلے کی ریکارڈنگ",noBefore:"اس خرابی کی آواز ابھی ریکارڈ نہیں ہوئی۔ اس کے بغیر مرمت ثابت نہیں ہو سکتی اور بچت میں نہیں گنی جائے گی۔",recordFirst:"پہلے ریکارڈ کریں",tech:"ٹیکنیشن کا نام",guide:"مرمت کی گائیڈ",fromSound:"آواز سے چنی گئی۔ اگر اصل خرابی معلوم ہے تو بدل دیں۔",bring:"ساتھ لائیں",start:"مرمت شروع کریں",healthyNo:t=>`${t} ٹھیک ہے۔ مرمت کی ضرورت نہیں۔`,activeTag:"مرمت جاری",safetyHead:"حفاظت پہلے",powerOff:"پاور بند کر دی",tagged:"ٹیگ لگا دیا، مشین پوری طرح رک گئی",unlock:"قدم دکھائیں",unlockHint:"دونوں کی تصدیق کریں، پھر قدم کھلیں گے۔",stepOf:(t,e)=>`قدم ${t} از ${e}`,paused:"رکا ہوا",next:"اگلا",repeat:"دوبارہ",pause:"رکیں",resume:"جاری",help:"مدد",back:"پچھلا قدم",timeOnStep:"اس قدم پر وقت",powerHead:"پاور آن کرنے سے پہلے",clearOk:"گارڈ لگ گئے، اوزار ہٹ گئے، سب لوگ دور ہیں",powerBtn:"پاور آن، اب آواز چیک کریں",verifyTitle:"مشین کو دوبارہ ریکارڈ کریں",verifyHint:"اسی جگہ اور اسی فاصلے سے جیسے پہلی ریکارڈنگ۔ پہلے مشین کو ایک منٹ چلنے دیں۔",ok:"مرمت کامیاب",okSub:"مشین کی آواز واپس عام ہو گئی۔ آواز سے ثابت۔",bad:"مسئلہ ابھی باقی ہے",notProven:"مشین کی آواز عام ہے، لیکن خرابی کی ریکارڈنگ نہیں تھی، اس لیے ثابت نہیں ہو سکتا کہ مرمت سے ٹھیک ہوئی۔",beforeLbl:"پہلے",afterLbl:"بعد",compare:"اس مشین کی عام آواز سے فرق",compareNote:"ٹھیک ہوئی مشین کی لکیر صفر کے قریب سیدھی رہتی ہے۔",record:"مرمت کا ریکارڈ",parts:"استعمال شدہ پرزے",addPart:"کوئی اور پرزہ لکھ کر Enter دبائیں",note:"نوٹ (اختیاری)",saveRepair:"مرمت محفوظ کریں",repairAgain:"دوبارہ مرمت کریں",times:"ہر قدم کا وقت",total:"کل",min:"منٹ",savedOk:(t,e)=>`مرمت محفوظ اور ثابت ہو گئی۔ ثابت شدہ مرمتیں: ${t}۔ اندازاً بچت: ${e}۔`,savedNot:"مرمت محفوظ ہو گئی، لیکن ثابت نہیں ہوئی، اس لیے بچت میں نہیں گنی گئی۔",cancel:"یہ مرمت منسوخ کریں",cancelSure:"منسوخ کریں؟ اب تک کے قدم بھلا دیے جائیں گے۔ پہلے والی ریکارڈنگ محفوظ رہے گی۔",yesCancel:"ہاں، منسوخ کریں",no:"نہیں",helpTitle:"سینئر انجینئر کے لیے پیغام",helpTo:t=>`${t} (سینئر انجینئر)`,voice:"آواز سے حکم",voiceHint:"بولیں: اگلا، دوبارہ، رکو، مدد، پاور بند کر دی",voiceListening:"اب بولیں…",voiceWorking:"سمجھ رہا ہوں…",voiceHeard:(t,e)=>`سنا: “${t}”${e?"":" · سمجھ نہیں آیا، بٹن دبائیں"}`,voiceNoisy:"شور بہت ہے، الفاظ پر بھروسہ نہیں۔ بٹن دبائیں۔",autoRead:"قدم پڑھ کر سنائیں",disclaimer:"یہ گائیڈ عام مشورہ ہے۔ مشین کا مینوئل اور سینئر انجینئر پہلے ہیں۔",history:"اس مشین کی مرمتیں",proven:"ثابت",notProvenShort:"ثابت نہیں",guideName:{bearing:"بیئرنگ کی خرابی",rubbing:"رگڑ یا ڈھیلا پرزہ",imbalance:"بیلنس یا بیلٹ کا مسئلہ",general:"عام معائنہ"},helpMsg:(t,e,n)=>{var i;return[`🆘 ${t.engineer} صاحب، مدد چاہیے`,`مشین: ${t.name} (${t.hall}, ${t.code})`,`مسئلہ: ${t.guideName}`,t.before?`صحت: ${t.before.health}/100، چیک ${t.before.time}`:null,(i=t.before)!=null&&i.clip?`آواز کا کلپ: ${t.before.clip}`:null,e,`اب تک: ${Math.round(n)} منٹ`,`ٹیکنیشن: ${t.technician}`].filter(Boolean).join(`
`)},whereNotStarted:"ابھی شروع نہیں ہوئی",whereDone:"سب قدم مکمل",whereVerify:"مرمت کے بعد آواز کا چیک"}},R_={en:{scDemo:"Watch the demo",scGit:"Code on GitHub",scVideoKicker:"4-minute demo",scVideoTitle:"See the app working",scVideoText:"A walk through every page: a fault found by sound, the Urdu repair assistant, real pump recordings (one caught, one missed), idle time and the owner's report. Screens marked SIMULATED use computer-made sound.",scNote:"This web page is a showcase. The working app runs offline on a laptop: download it from GitHub and double-click start.command."},ur:{scDemo:"ڈیمو دیکھیں",scGit:"گٹ ہب پر کوڈ",scVideoKicker:"۴ منٹ کا ڈیمو",scVideoTitle:"ایپ کو چلتے دیکھیں",scVideoText:"ہر صفحے کا جائزہ: آواز سے پکڑی گئی خرابی، اردو مرمت مددگار، اصل پمپ کی ریکارڈنگ (ایک پکڑی گئی، ایک رہ گئی)، رکنے کا وقت اور مالک کی رپورٹ۔ جن اسکرینوں پر SIMULATED لکھا ہے وہاں کمپیوٹر کی بنائی آواز ہے۔",scNote:"یہ ویب صفحہ صرف تعارف ہے۔ اصل ایپ لیپ ٹاپ پر بغیر انٹرنیٹ چلتی ہے: گٹ ہب سے ڈاؤن لوڈ کریں اور start.command پر ڈبل کلک کریں۔"}},Zy={en:{nav:{log:"Voice Log",usage:"Machine Usage",report:"Shift Report",train:"Train AI",record:"Record Sounds",settings:"Settings",future:"Future Scope",more:"More"},problemMore:{need_note:"Write or speak a note, and the technician's name.",too_short:"The recording is too short. At least 10 seconds are needed.",shift_gone:"This recording was forgotten by the server. Load it again.",needs_answer:"Say first whether the machine was running.",need_worker:"Write the worker's name first.",bad_set_name:"Give the set a simple name, like my_fan.",bad_kind:"Choose normal, abnormal or background.",no_normal_folder:"That folder has no 'normal' folder inside it.",need_normal:"At least 10 normal clips are needed. 25 or more is better.",busy:"Training is already running. Wait for it to finish.",cannot_remove:"Simulated demo models cannot be removed.",bad_cost:"Write the cost as a number."},logTitle:"Voice Maintenance Log",logSub:"Say “Loom 7 ka bearing badal diya”. It becomes a written note in that machine's history.",speakNote:"Speak the note",langUr:"Urdu",langEn:"English",speakBtn:"Speak (up to 15 s)",stopBtn:"Stop",writing:"Writing it down…",noVoice:"Speech recognition is not installed on this laptop, so type the note. (To add it, open install_voice.command once.)",logNoisy:"Too noisy to understand. Speak closer to the phone, or type the note.",noteLabel:"Note (check it and correct it if needed)",notePh:"Loom 7 ka bearing badal diya",asrWarn:"Written by speech recognition, so it can contain mistakes. Your voice is not stored, only this text.",found:t=>`Machine found in the note: ${t}`,notFound:"No machine found in the note. Choose it below.",saveNote:"Save note",noteSaved:t=>`Note saved in ${t}'s history.`,historyOf:t=>`History of ${t}`,noHistory:"Nothing recorded for this machine yet. Checks, repairs and notes appear here.",kindWord:{Check:"Check",Repair:"Repair",Note:"Note"},recentNotes:"Recent notes",usageTitle:"Machine Usage and Idle Time",usageSub:"When the machine ran, when it stopped, and why. From machine sound only.",usagePrivacy:"Only the loudness of each second is measured. The recording is not stored and nobody's words are read.",worker:"Worker name",startAt:"Recording started at",askAfter:"Ask for a reason after (minutes)",shiftFrom:"Shift recording",shiftUpload:"Upload a recording",shiftUploadHint:"Leave a phone recording beside the machine for the shift. Any length; long files take a little while.",shiftRecord:"Record now (up to 2 min)",shiftDemo:"Demo shift",shiftDemoNote:"Simulated: 2 hours squeezed into 2 minutes, so 1 second of sound = 1 minute.",measuring:"Measuring loudness…",sameLevel:"The whole recording is equally loud, so sound alone cannot tell. Was the machine running?",wasRunning:"It was running",wasOff:"It was off",kinds:{Running:"Running",Planned:"Planned stop","Not worker's fault":"Not the worker's fault","No reason":"No reason (wasted)","Short pause":"Short pause","Reason not chosen":"Reason not chosen yet"},tRecording:"Recording",tRan:"Machine ran",tUtil:"Utilization",tFair:"Fair utilization",tWasted:"No reason",sRecording:"total time",sRan:"from the sound",sUtil:"ran ÷ total time",sFair:"without planned and not-worker stops",sWasted:"really wasted",whyStop:"Why did it stop?",whyHelp:"The worker picks the reason. Breaks, missing material and a broken machine never count against the worker.",noLongStop:t=>`No stop longer than ${t} minutes.`,stopRow:(t,e,n)=>`${t} to ${e} · ${n} min`,chooseReason:"Choose a reason",reasons:{break:"Planned break (chai, namaz, food)",material_change:"Material change (yarn / beam)",no_material:"No material arrived",broken:"Machine broken",none:"No reason"},waiting:t=>`${t} stop${t>1?"s":""} still need a reason. Until then they lower the fair utilization.`,saveShift:"Save shift",shiftSaved:"Shift saved. It appears in the Shift Report.",savedShifts:"Saved shifts",colDate:"Date",colWorker:"Worker",colMachine:"Machine",colShift:"Shift (min)",colRan:"Ran (min)",colUtil:"Utilization",colFair:"Fair",colWasted:"Wasted (min)",colData:"Data",measured:"measured",reportTitle:"End-of-shift Report",reportSub:"The whole shift in one WhatsApp message for the owner.",owner:"Factory Owner",hearSummary:"Hear the summary",copyMsg:"Copy the message",copied:"Copied. Paste it into WhatsApp; the stars become bold there.",msgNote:"The message is in Roman Urdu, which most owners read on WhatsApp. Everything in it comes from saved checks, repairs and shifts.",repairsSoFar:"Repairs so far",colTime:"Time",colTech:"Technician",colHealth:"Health before → after",colProven:"Proven by sound",yes:"Yes",noRepairs:"No repairs saved yet.",recordTitle:"Record Sounds",recordSub:"Collect your own machine's sound, then teach the AI on the Train AI page.",setName:"Name of this set",whatNow:"What are you recording now?",kindName:{normal:"Normal",abnormal:"Abnormal",background:"Background"},kindTip:{normal:"Machine running normally. Change the speed and move the mic a little between clips.",abnormal:"Optional, only to test the AI. For a fan: let a thin paper strip touch the blade from outside the guard. Keep fingers away.",background:"Machine OFF, same room, same mic place. Used to subtract the hall noise."},ofGoal:(t,e)=>`${t} of ${e}`,clipSaved:"Clip saved.",clipNotSaved:"Not saved.",lastClip:"Last clip",deleteLast:"Delete this last clip",bulk:"Upload many files at once",bulkBtn:t=>`Add ${t} files`,bulkDone:(t,e)=>`${t} of ${e} files added.`,readyTrain:t=>`${t} normal clips are ready. You can train now.`,goTrain:"Go to Train AI",trainTitle:"Train AI",trainSub:"Teach it only what normal sounds like. No broken machine is needed.",whichMachine:"1. Which machine is this?",whichClips:"2. Which recordings?",otherFolder:"A folder on this computer…",folderPh:"/Users/you/Downloads/fan/id_00",folderHelp:"A folder that contains 'normal' and, if you have it, 'abnormal' (for example one MIMII machine).",foundClips:(t,e,n)=>`Found ${t} normal, ${e} abnormal and ${n} background clips.`,trainBtn:"3. Train",training:"Training…",trainedOk:(t,e)=>`Model ${t} is ready. ${e} is now judged by it, on all pages.`,trainFail:"Training stopped:",results:"Results",simWarn:"SIMULATED sound. These numbers prove the software works, not that it works in a real mill.",realBadge:"real recordings",simBadge:"simulated sound",kAuc:"AUC",kAucSub:"1.0 perfect, 0.5 guessing",kCaught:"Faults caught",kFalse:"False alarms",kHint:"Likely cause correct",kHintSub:"of the faults caught",range:(t,e)=>`true rate likely ${Math.round(t)} to ${Math.round(e)}%`,of:(t,e)=>`${t} of ${e}`,threeSets:t=>`Three separate sets: ${t.train_clips} clips to learn from, ${t.limit_clips} to set the warning and fault lines, and ${t.test_normal} normal + ${t.test_abnormal} abnormal clips used only for this test.`+(t.skipped_clips?` ${t.skipped_clips} clips were skipped (too short, too quiet or with talking).`:"")+(t.background_used?" Hall noise was subtracted.":""),smallTest:"This is a small test, so the numbers can change a lot with more clips. Say this when you present them.",noAbnormal:"Add abnormal clips to measure AUC and how many faults are caught.",roc:"ROC curve",rocX:"False alarms (%)",rocY:"Faults caught (%)",guessing:"guessing",hist:"How far each test clip is from normal",histX:"Anomaly level (last bar includes everything higher)",histN:"Normal",histA:"Abnormal",warnLine:"warning",faultLine:"fault",clips:"clips",removeModel:"Stop using this model",removeSure:"The machine goes back to the simulated model. Your recordings are kept, so you can train again.",yesRemove:"Yes, remove it",cancelBtn:"Cancel",realTitle:"Measured on real recordings",realText:t=>`On real factory pump recordings (DCASE 2020, 4 pumps), with only normal sound for training: AUC ${t.auc_one} for one 10-second clip and ${t.auc_three} for the middle of three clips. At about 5% false alarms that catches ${Math.round(t.caught_one*100)}% of faulty clips with one clip and ${Math.round(t.caught_three*100)}% with three.`,realNot:"The real-recording test has not been run on this laptop.",howTitle:"How the AI works",trainHow:["The sound becomes a picture of 64 frequency bands over time (log-mel spectrogram).","For each machine it learns a sound fingerprint: how loud each band usually is, how much it varies and how fast it changes.","A new clip is compared with that fingerprint (Mahalanobis distance). The further away, the higher the anomaly level.","Normal clips it has never heard set the lines: 1 is the warning line, 2 is the fault line.","The level becomes a health number from 0 to 100. An autoencoder is trained too, for comparison; on real pumps the fingerprint did better."],settingsTitle:"Settings",settingsSub:"Factory details, QR labels and demo reset.",factory:"Factory name",cost:"Cost of one breakdown (Rs)",costHelp:"Your own estimate: lost production + parts + labour. Savings = this × repairs proven by sound.",engineer:"Senior engineer (gets the help messages)",saveBtn:"Save",savedOkS:"Saved.",qrTitle:"QR labels",qrPageText:"Stick one on each machine. Scanning it opens the Walk-around Check with that machine chosen.",qrAddr:"Address inside the QR codes",qrWifi:"The Wi-Fi address can change, so print the labels on the network you will use.",qrDownload:"Download label sheet (PDF, A4)",resetTitle:"Reset the demo",resetText:"Use this before a presentation. It clears checks, repairs, notes and shifts. Trained models and recorded sets stay.",resetBtn:"Reset demo data",resetSure:t=>`This permanently clears ${t.checks} checks, ${t.repairs} repairs, ${t.notes} notes and ${t.shifts} shifts. Factory settings stay.`,yesReset:"Yes, reset",resetDone:"The demo factory is fresh again.",futureTitle:"Future Scope",futureSub:"Where the project can go next. Nothing on this page is built yet.",devKicker:"Next step",devTitle:"A low-cost listening device for critical machines",devText:"The phone is the way to start: no hardware, no cost. For the most expensive machines, a small device fixed to the machine could listen all day, from the same spot every time, and add vibration, temperature and motor current.",flow:[["Device on the machine","mic + vibration + temperature + current"],["Works out the health score itself","every few minutes"],["Sends numbers over Wi-Fi","a short clip only when abnormal"],["Office laptop","same AI, same app"],["Owner's phone","status and Urdu alerts"]],whyResults:"Why it sends results, not live audio",whyResultsList:["Privacy: a live microphone on the floor would pick up workers talking. The app's rule is machine sound only.","Network: twenty live audio streams are too heavy for mill Wi-Fi.","The owner wants “Loom 7: Warning, bearing”, not to listen to noise."],partsTitle:"Rough parts cost for one device",partsNote:"Approximate local prices, not quotes. Not built or tested yet, so no accuracy is claimed.",devParts:[["Wi-Fi microcontroller (ESP32)","1,500–2,500"],["Digital microphone (INMP441)","600–1,000"],["Vibration sensor (MPU6050 / ADXL345)","400–800"],["Temperature sensor (DS18B20)","about 300"],["Motor current clamp (SCT-013)","about 1,500"],["Dust-proof box and power","1,000–1,500"]],partsTotal:["Per machine","about Rs 5,000–8,000 · 20 machines ≈ Rs 1–1.6 lakh"],roadTitle:"Roadmap",road:[["Today","Phone check","No hardware. Start tomorrow."],["Next","Clip-on device","Only on critical machines. Listens all day."],["Later","AI on the chip","TinyML on a Rs 1,500 chip. No laptop needed."]],honest:"Honest trade-offs: a device costs money, needs mounting, power and Wi-Fi, and must survive cotton dust and heat. Sensor companies (Augury, ABB, Neuron Soundware) already do this with years of data. Our edge stays the low price, Urdu, offline use and repair proof.",ideasTitle:"Other ideas",ideas:[["Fault type classification","Needs many labelled recordings of real faults. Today the app gives a rule-based hint only."],["Sound source location","Several microphones together could point to the part that makes the noise."],["Multi-factory view","One screen for an owner with several mills."],["Federated learning","Mills improve a shared AI without sending their recordings to anyone."],["Sound and fabric quality","Study whether a change in loom sound comes before fabric defects."],["Generator monitoring","The same method for the diesel generators every mill depends on."],["Trained voice-activity detector","Replaces today's simple speech check, so quiet voices are removed too."]]},ur:{nav:{log:"آواز سے لاگ",usage:"مشین کا استعمال",report:"شفٹ رپورٹ",train:"اے آئی سکھائیں",record:"آوازیں ریکارڈ کریں",settings:"سیٹنگز",future:"آئندہ منصوبے",more:"مزید"},problemMore:{need_note:"نوٹ لکھیں یا بولیں، اور ٹیکنیشن کا نام لکھیں۔",too_short:"ریکارڈنگ بہت چھوٹی ہے۔ کم از کم دس سیکنڈ چاہئیں۔",shift_gone:"سرور یہ ریکارڈنگ بھول گیا۔ دوبارہ لوڈ کریں۔",needs_answer:"پہلے بتائیں کہ مشین چل رہی تھی یا نہیں۔",need_worker:"پہلے ورکر کا نام لکھیں۔",bad_set_name:"سیٹ کا سادہ نام رکھیں، جیسے my_fan۔",bad_kind:"ٹھیک، خراب یا پس منظر چنیں۔",no_normal_folder:"اس فولڈر میں 'normal' فولڈر نہیں ہے۔",need_normal:"کم از کم دس ٹھیک کلپ چاہئیں۔ پچیس یا زیادہ بہتر ہیں۔",busy:"تربیت پہلے سے چل رہی ہے۔ ختم ہونے کا انتظار کریں۔",cannot_remove:"فرضی ڈیمو ماڈل ہٹائے نہیں جا سکتے۔",bad_cost:"قیمت نمبر میں لکھیں۔"},logTitle:"آواز سے مرمت کا ریکارڈ",logSub:"بولیں “لوم 7 کا بیئرنگ بدل دیا”۔ یہ اسی مشین کی تاریخ میں لکھا جائے گا۔",speakNote:"نوٹ بولیں",langUr:"اردو",langEn:"انگریزی",speakBtn:"بولیں (پندرہ سیکنڈ تک)",stopBtn:"روکیں",writing:"لکھ رہا ہوں…",noVoice:"اس لیپ ٹاپ پر آواز پہچاننے کا نظام نہیں، اس لیے نوٹ لکھ دیں۔ (install_voice.command ایک بار کھولیں)",logNoisy:"شور زیادہ ہے، سمجھ نہیں آیا۔ فون کے قریب بولیں یا لکھ دیں۔",noteLabel:"نوٹ (دیکھ لیں اور ضرورت ہو تو درست کریں)",notePh:"لوم 7 کا بیئرنگ بدل دیا",asrWarn:"یہ مشین نے لکھا ہے، غلطی ہو سکتی ہے۔ آپ کی آواز محفوظ نہیں ہوتی، صرف یہ تحریر۔",found:t=>`نوٹ میں مشین ملی: ${t}`,notFound:"نوٹ میں کوئی مشین نہیں ملی۔ نیچے سے چنیں۔",saveNote:"نوٹ محفوظ کریں",noteSaved:t=>`نوٹ ${t} کی تاریخ میں محفوظ ہو گیا۔`,historyOf:t=>`${t} کی تاریخ`,noHistory:"اس مشین کا ابھی کچھ ریکارڈ نہیں۔ چیک، مرمت اور نوٹ یہاں آئیں گے۔",kindWord:{Check:"چیک",Repair:"مرمت",Note:"نوٹ"},recentNotes:"حالیہ نوٹ",usageTitle:"مشین کا استعمال اور رکنے کا وقت",usageSub:"مشین کب چلی، کب رکی، اور کیوں۔ صرف مشین کی آواز سے۔",usagePrivacy:"صرف ہر سیکنڈ کی بلندی ناپی جاتی ہے۔ ریکارڈنگ محفوظ نہیں ہوتی اور کسی کی بات نہیں سنی جاتی۔",worker:"ورکر کا نام",startAt:"ریکارڈنگ شروع ہوئی",askAfter:"اتنے منٹ بعد وجہ پوچھیں",shiftFrom:"شفٹ کی ریکارڈنگ",shiftUpload:"ریکارڈنگ اپ لوڈ کریں",shiftUploadHint:"شفٹ کے دوران فون مشین کے پاس ریکارڈنگ پر چھوڑ دیں۔ لمبی فائل میں تھوڑا وقت لگتا ہے۔",shiftRecord:"ابھی ریکارڈ کریں (دو منٹ تک)",shiftDemo:"ڈیمو شفٹ",shiftDemoNote:"فرضی: دو گھنٹے دو منٹ میں، یعنی آواز کا ایک سیکنڈ = ایک منٹ۔",measuring:"آواز کی بلندی ناپ رہا ہوں…",sameLevel:"پوری ریکارڈنگ ایک جیسی بلند ہے، اس لیے صرف آواز سے پتا نہیں چلتا۔ کیا مشین چل رہی تھی؟",wasRunning:"چل رہی تھی",wasOff:"بند تھی",kinds:{Running:"چل رہی تھی",Planned:"طے شدہ وقفہ","Not worker's fault":"ورکر کی غلطی نہیں","No reason":"بے وجہ (ضائع)","Short pause":"چھوٹا وقفہ","Reason not chosen":"وجہ ابھی نہیں چنی"},tRecording:"ریکارڈنگ",tRan:"مشین چلی",tUtil:"استعمال",tFair:"منصفانہ استعمال",tWasted:"بے وجہ",sRecording:"کل وقت",sRan:"آواز سے",sUtil:"چلی ÷ کل وقت",sFair:"طے شدہ اور ورکر کے بغیر وقفوں کے بغیر",sWasted:"اصل ضائع وقت",whyStop:"مشین کیوں رکی؟",whyHelp:"وجہ ورکر چنتا ہے۔ وقفہ، مال نہ آنا اور مشین خراب ہونا کبھی ورکر کے خلاف نہیں گنا جاتا۔",noLongStop:t=>`${t} منٹ سے لمبا کوئی وقفہ نہیں۔`,stopRow:(t,e,n)=>`${t} سے ${e} · ${n} منٹ`,chooseReason:"وجہ چنیں",reasons:{break:"طے شدہ وقفہ (چائے، نماز، کھانا)",material_change:"مال کی تبدیلی (دھاگا / بیم)",no_material:"مال نہیں آیا",broken:"مشین خراب",none:"کوئی وجہ نہیں"},waiting:t=>`${t} وقفوں کی وجہ ابھی باقی ہے۔ تب تک یہ منصفانہ استعمال کم دکھاتے ہیں۔`,saveShift:"شفٹ محفوظ کریں",shiftSaved:"شفٹ محفوظ ہو گئی۔ یہ شفٹ رپورٹ میں آئے گی۔",savedShifts:"محفوظ شفٹیں",colDate:"تاریخ",colWorker:"ورکر",colMachine:"مشین",colShift:"شفٹ (منٹ)",colRan:"چلی (منٹ)",colUtil:"استعمال",colFair:"منصفانہ",colWasted:"ضائع (منٹ)",colData:"ڈیٹا",measured:"ناپا گیا",reportTitle:"شفٹ کے آخر کی رپورٹ",reportSub:"مالک کے لیے پوری شفٹ ایک واٹس ایپ پیغام میں۔",owner:"فیکٹری مالک",hearSummary:"خلاصہ سنیں",copyMsg:"پیغام کاپی کریں",copied:"کاپی ہو گیا۔ واٹس ایپ میں پیسٹ کریں۔",msgNote:"پیغام رومن اردو میں ہے جو زیادہ تر مالکان واٹس ایپ پر پڑھتے ہیں۔ اس میں سب کچھ محفوظ چیک، مرمت اور شفٹوں سے آتا ہے۔",repairsSoFar:"اب تک کی مرمت",colTime:"وقت",colTech:"ٹیکنیشن",colHealth:"صحت پہلے → بعد",colProven:"آواز سے ثابت",yes:"ہاں",noRepairs:"ابھی کوئی مرمت محفوظ نہیں۔",recordTitle:"آوازیں ریکارڈ کریں",recordSub:"اپنی مشین کی آواز جمع کریں، پھر اے آئی سکھائیں والے صفحے پر سکھائیں۔",setName:"اس سیٹ کا نام",whatNow:"ابھی کیا ریکارڈ کر رہے ہیں؟",kindName:{normal:"ٹھیک",abnormal:"خراب",background:"پس منظر"},kindTip:{normal:"مشین ٹھیک چل رہی ہے۔ ہر کلپ کے بیچ رفتار بدلیں اور مائیک تھوڑا ہلائیں۔",abnormal:"اختیاری، صرف جانچ کے لیے۔ پنکھے کے لیے: کاغذ کی پتلی پٹی جالی کے باہر سے پر کو چھوئے۔ انگلیاں دور رکھیں۔",background:"مشین بند، وہی کمرہ، مائیک کی وہی جگہ۔ ہال کا شور ہٹانے کے لیے۔"},ofGoal:(t,e)=>`${e} میں سے ${t}`,clipSaved:"کلپ محفوظ ہو گیا۔",clipNotSaved:"محفوظ نہیں ہوا۔",lastClip:"آخری کلپ",deleteLast:"یہ آخری کلپ مٹائیں",bulk:"ایک ساتھ کئی فائلیں اپ لوڈ کریں",bulkBtn:t=>`${t} فائلیں شامل کریں`,bulkDone:(t,e)=>`${e} میں سے ${t} فائلیں شامل ہوئیں۔`,readyTrain:t=>`${t} ٹھیک کلپ تیار ہیں۔ اب سکھا سکتے ہیں۔`,goTrain:"اے آئی سکھائیں پر جائیں",trainTitle:"اے آئی سکھائیں",trainSub:"اسے صرف ٹھیک آواز سکھائیں۔ خراب مشین کی ضرورت نہیں۔",whichMachine:"1. یہ کون سی مشین ہے؟",whichClips:"2. کون سی ریکارڈنگز؟",otherFolder:"اس کمپیوٹر پر کوئی فولڈر…",folderPh:"/Users/you/Downloads/fan/id_00",folderHelp:"ایسا فولڈر جس میں 'normal' اور اگر ہو تو 'abnormal' فولڈر ہو (مثلاً MIMII کی ایک مشین)۔",foundClips:(t,e,n)=>`${t} ٹھیک، ${e} خراب اور ${n} پس منظر کلپ ملے۔`,trainBtn:"3. سکھائیں",training:"سکھا رہا ہوں…",trainedOk:(t,e)=>`ماڈل ${t} تیار ہے۔ اب ${e} کو یہی جانچے گا، ہر صفحے پر۔`,trainFail:"تربیت رک گئی:",results:"نتائج",simWarn:"فرضی آواز۔ یہ نمبر صرف یہ دکھاتے ہیں کہ سافٹ ویئر چلتا ہے، اصل مل میں نہیں۔",realBadge:"اصل ریکارڈنگز",simBadge:"فرضی آواز",kAuc:"AUC",kAucSub:"1.0 بہترین، 0.5 اندازہ",kCaught:"پکڑی گئی خرابیاں",kFalse:"غلط الارم",kHint:"وجہ درست",kHintSub:"پکڑی گئی خرابیوں میں",range:(t,e)=>`اصل شرح غالباً ${Math.round(t)} سے ${Math.round(e)}%`,of:(t,e)=>`${e} میں سے ${t}`,threeSets:t=>`تین الگ سیٹ: ${t.train_clips} کلپ سیکھنے کے لیے، ${t.limit_clips} وارننگ اور خرابی کی لکیریں طے کرنے کے لیے، اور ${t.test_normal} ٹھیک + ${t.test_abnormal} خراب کلپ صرف اس جانچ کے لیے۔`,smallTest:"یہ چھوٹی جانچ ہے، زیادہ کلپس سے نمبر کافی بدل سکتے ہیں۔ پیش کرتے وقت یہ بتائیں۔",noAbnormal:"AUC ناپنے کے لیے خراب کلپ شامل کریں۔",roc:"ROC کرو",rocX:"غلط الارم (%)",rocY:"پکڑی گئی خرابیاں (%)",guessing:"اندازہ",hist:"ہر جانچ کلپ عام آواز سے کتنا دور ہے",histX:"غیر معمولی سطح",histN:"ٹھیک",histA:"خراب",warnLine:"وارننگ",faultLine:"خرابی",clips:"کلپ",removeModel:"یہ ماڈل استعمال نہ کریں",removeSure:"مشین فرضی ماڈل پر واپس چلی جائے گی۔ آپ کی ریکارڈنگز رہیں گی۔",yesRemove:"ہاں، ہٹا دیں",cancelBtn:"منسوخ",realTitle:"اصل ریکارڈنگز پر ناپا گیا",realText:t=>`اصل فیکٹری پمپس کی ریکارڈنگز (DCASE 2020، چار پمپ) پر، صرف ٹھیک آواز سے سکھا کر: ایک کلپ پر AUC ${t.auc_one} اور تین کلپس کے درمیانے پر ${t.auc_three}۔ تقریباً 5% غلط الارم پر ایک کلپ سے ${Math.round(t.caught_one*100)}% اور تین سے ${Math.round(t.caught_three*100)}% خراب کلپ پکڑے گئے۔`,realNot:"اس لیپ ٹاپ پر اصل ریکارڈنگز کی جانچ نہیں چلائی گئی۔",howTitle:"اے آئی کیسے کام کرتی ہے",trainHow:["آواز کو 64 فریکوئنسی بینڈز کی تصویر بنایا جاتا ہے (لاگ میل سپیکٹروگرام)۔","ہر مشین کا آواز کا فنگر پرنٹ سیکھا جاتا ہے: ہر بینڈ عموماً کتنا بلند ہے، کتنا بدلتا ہے اور کتنی تیزی سے۔","نیا کلپ اس فنگر پرنٹ سے ملایا جاتا ہے۔ جتنا دور، اتنی زیادہ غیر معمولی سطح۔","نئے ٹھیک کلپ لکیریں طے کرتے ہیں: 1 وارننگ، 2 خرابی۔","سطح 0 سے 100 کی صحت بن جاتی ہے۔ موازنے کے لیے آٹو انکوڈر بھی سکھایا جاتا ہے؛ اصل پمپس پر فنگر پرنٹ بہتر رہا۔"],settingsTitle:"سیٹنگز",settingsSub:"فیکٹری کی معلومات، کیو آر لیبل اور ڈیمو ری سیٹ۔",factory:"فیکٹری کا نام",cost:"ایک خرابی کا نقصان (روپے)",costHelp:"آپ کا اندازہ: رکی پیداوار + پرزے + مزدوری۔ بچت = یہ × آواز سے ثابت مرمتیں۔",engineer:"سینئر انجینئر (مدد کے پیغام انہیں جاتے ہیں)",saveBtn:"محفوظ کریں",savedOkS:"محفوظ ہو گیا۔",qrTitle:"کیو آر لیبل",qrPageText:"ہر مشین پر ایک لگائیں۔ سکین کرنے پر اسی مشین کا چیک کھلتا ہے۔",qrAddr:"کیو آر کوڈ کے اندر کا پتا",qrWifi:"وائی فائی کا پتا بدل سکتا ہے، اس لیے لیبل اسی نیٹ ورک پر پرنٹ کریں جو استعمال ہوگا۔",qrDownload:"لیبل شیٹ ڈاؤن لوڈ کریں (PDF، A4)",resetTitle:"ڈیمو ری سیٹ",resetText:"پیشکش سے پہلے استعمال کریں۔ چیک، مرمت، نوٹ اور شفٹیں صاف ہو جاتی ہیں۔ سکھائے ماڈل اور ریکارڈ سیٹ رہتے ہیں۔",resetBtn:"ڈیمو ڈیٹا ری سیٹ کریں",resetSure:t=>`یہ ${t.checks} چیک، ${t.repairs} مرمتیں، ${t.notes} نوٹ اور ${t.shifts} شفٹیں ہمیشہ کے لیے صاف کر دے گا۔ فیکٹری سیٹنگز رہیں گی۔`,yesReset:"ہاں، ری سیٹ کریں",resetDone:"ڈیمو فیکٹری پھر سے نئی ہے۔",futureTitle:"آئندہ منصوبے",futureSub:"پروجیکٹ آگے کہاں جا سکتا ہے۔ اس صفحے پر کچھ بھی ابھی بنا نہیں۔",devKicker:"اگلا قدم",devTitle:"اہم مشینوں کے لیے سستا سننے والا آلہ",devText:"فون سے شروع کرنا آسان ہے: نہ ہارڈویئر، نہ خرچ۔ مہنگی مشینوں کے لیے ایک چھوٹا آلہ مشین پر لگ کر سارا دن، ہر بار اسی جگہ سے سن سکتا ہے، اور ساتھ وائبریشن، درجہ حرارت اور موٹر کا کرنٹ بھی۔",flow:[["مشین پر آلہ","مائیک + وائبریشن + درجہ حرارت + کرنٹ"],["صحت خود نکالتا ہے","ہر چند منٹ"],["وائی فائی سے نمبر بھیجتا ہے","خرابی پر صرف چھوٹا کلپ"],["دفتر کا لیپ ٹاپ","وہی اے آئی، وہی ایپ"],["مالک کا فون","حالت اور اردو الرٹ"]],whyResults:"یہ نتیجے کیوں بھیجتا ہے، لائیو آواز کیوں نہیں",whyResultsList:["پرائیویسی: فلور پر ہر وقت کھلا مائیک ورکرز کی باتیں بھی سنے گا۔ ایپ کا اصول ہے: صرف مشین کی آواز۔","نیٹ ورک: بیس لائیو آوازیں مل کے وائی فائی کے لیے بہت بھاری ہیں۔","مالک کو “لوم 7: وارننگ، بیئرنگ” چاہیے، شور سننا نہیں۔"],partsTitle:"ایک آلے کے پرزوں کا اندازاً خرچ",partsNote:"مقامی بازار کی اندازاً قیمتیں، کوٹیشن نہیں۔ ابھی بنا یا جانچا نہیں، اس لیے کوئی درستگی کا دعویٰ نہیں۔",devParts:[["وائی فائی مائیکرو کنٹرولر (ESP32)","1,500–2,500"],["ڈیجیٹل مائیک (INMP441)","600–1,000"],["وائبریشن سینسر (MPU6050 / ADXL345)","400–800"],["درجہ حرارت سینسر (DS18B20)","تقریباً 300"],["موٹر کرنٹ کلیمپ (SCT-013)","تقریباً 1,500"],["مٹی سے بچاؤ کا ڈبہ اور بجلی","1,000–1,500"]],partsTotal:["فی مشین","تقریباً 5,000–8,000 روپے · 20 مشینیں ≈ 1 سے 1.6 لاکھ"],roadTitle:"راستہ",road:[["آج","فون سے چیک","کوئی ہارڈویئر نہیں۔ کل سے شروع۔"],["اگلا","مشین پر آلہ","صرف اہم مشینوں پر۔ سارا دن سنتا ہے۔"],["بعد میں","چپ پر اے آئی","1,500 روپے کی چپ پر TinyML۔ لیپ ٹاپ کی ضرورت نہیں۔"]],honest:"سچی بات: آلے پر خرچ آتا ہے، اسے لگانا، بجلی اور وائی فائی چاہیے، اور روئی کی دھول اور گرمی سہنی ہے۔ سینسر کمپنیاں (Augury، ABB، Neuron Soundware) برسوں کے ڈیٹا کے ساتھ یہ پہلے سے کرتی ہیں۔ ہماری برتری کم قیمت، اردو، بغیر انٹرنیٹ اور مرمت کا ثبوت ہے۔",ideasTitle:"دوسرے خیالات",ideas:[["خرابی کی قسم پہچاننا","اصل خرابیوں کی بہت سی لیبل شدہ ریکارڈنگز چاہئیں۔ ابھی صرف اندازاً وجہ بتائی جاتی ہے۔"],["آواز کی جگہ معلوم کرنا","کئی مائیک مل کر بتا سکتے ہیں کہ شور کس پرزے سے آ رہا ہے۔"],["کئی فیکٹریوں کا منظر","کئی ملوں کے مالک کے لیے ایک اسکرین۔"],["فیڈریٹڈ لرننگ","ملیں اپنی ریکارڈنگز بھیجے بغیر مشترکہ اے آئی بہتر کریں۔"],["آواز اور کپڑے کا معیار","کیا لوم کی آواز کا بدلنا کپڑے کے نقص سے پہلے آتا ہے؟"],["جنریٹر کی نگرانی","یہی طریقہ ڈیزل جنریٹروں کے لیے، جن پر ہر مل چلتی ہے۔"],["سکھایا ہوا آواز پہچاننے والا نظام","آج کے سادہ طریقے کی جگہ، تاکہ دھیمی آوازیں بھی ہٹ جائیں۔"]]}},mi={en:{nav:{home:"Home",floor:"Factory Floor",check:"Check",repair:"Repair",reports:"Reports",more:"More"},classic:"opens the current version",lang:"اردو",simulated:"simulated",heroKicker:"AI that listens to machines",heroTitle:"Hear a breakdown before it happens.",heroText:"A technician holds a phone near a machine for 10 seconds. Machine ki Awaaz compares the sound with that machine's own normal sound and says Healthy, Warning or Fault, in Urdu or English. No sensors, no internet.",ctaFloor:"Open the Factory Floor",ctaHow:"How it works",heroBadges:["Works offline","No hardware to start","Urdu voice alerts","Speech removed for privacy"],problemKicker:"The problem",problemTitle:"In Pakistani textile mills, faults are found when the machine stops.",problems:[["Found too late","A worn bearing or a loose belt changes the sound days before it breaks. Nobody listens to every machine every day."],["Sensors are expensive","Vibration sensor systems cost lakhs, need installation, internet and a subscription in dollars."],["Knowledge walks away","The senior fitter who can hear a fault retires or changes jobs. His ear is not written down anywhere."],["Repairs are not checked","After a repair, nobody measures whether the machine really sounds normal again."]],solutionKicker:"The solution",solutionTitle:"A phone becomes a stethoscope for every machine.",solutionText:"The AI learns what each machine sounds like when it is healthy. Every check is compared with that machine's own normal sound, not with a general rule. The result is a health score from 0 to 100, a status and a likely cause.",howKicker:"How it works",how:[["Record 10 seconds","Phone or cheap mic near the machine. A quality check refuses clips that are too short, too quiet or too loud."],["Clean the sound","Seconds with human speech are removed. The hall's background noise (machine off) is subtracted."],["Compare with normal","The machine's sound fingerprint is compared with its own healthy fingerprint."],["Act on it","Health score, likely cause, Urdu voice alert, a guided repair, and a second recording that proves the repair worked."]],featKicker:"Features",featTitle:"Everything a maintenance team needs, in one offline app",features:[["10-second check","Record, upload, or scan the machine's QR code."],["3D Factory Floor","All machines at a glance. Problem machines blink."],["Urdu voice repair guide","Step-by-step, hands-free: agla, dobara, ruko."],["Proof by sound","A repair counts only if the 'after' recording sounds normal."],["Noisy halls","Noise meter, 3-recording check, alarm only when the problem repeats."],["Fair idle time","Stops that are not the worker's fault are not counted against him."],["Voice maintenance log","Say 'Loom 7 ka bearing badal diya' and it is saved."],["WhatsApp shift report","A short Urdu summary for the owner at the end of the shift."]],whyKicker:"A fair question",whyTitle:"A good technician can hear a fault. Why use an app?",why:[["Earlier","Ears notice a fault when it is loud. The AI compares small changes against the machine's own normal sound."],["Every machine, every day","One technician cannot listen carefully to 20 machines every shift. A 10-second check can."],["Memory","The app remembers how each machine sounded last month. People forget, and people leave."],["Proof","Before and after recordings show a repair worked, and give the owner a record."]],whyLine:"It does not replace the technician's ears. It gives every worker an expert's memory.",useKicker:"Use cases",useTitle:"Who uses it, and when",uses:[["Technician, morning round","Scans the QR code on each loom, records 10 seconds, moves on. Problem machines get a second recording."],["Maintenance head","Sees the whole floor in 3D, the 'needs attention' list and how long each machine has been abnormal."],["Fitter during a repair","Follows the Urdu voice guide with greasy hands, then records again to prove the fix."],["Mill owner","Gets a WhatsApp summary: problem machines, proven repairs, idle time and estimated savings."]],accKicker:"Honest accuracy",accTitle:"Measured on real factory recordings",accText:"Tested on real pumps with real factory noise (DCASE 2020 public dataset). The AI never heard the test clips before.",accOne:"AUC, one recording",accThree:"AUC, three recordings",accCaughtOne:"faults caught, one recording",accCaughtThree:"faults caught, three recordings",accNote:"AUC 1.0 is perfect, 0.5 is guessing. Faults caught at about 6 false alarms per 100 normal checks. Textile looms are not measured yet: that needs recordings from a mill. The demo machines use simulated sound.",accNone:"Real-recording test has not been run on this laptop.",costKicker:"Cost",costTitle:"About PKR 1 million for a 20-machine setup (target)",costText:"Starts with the phones a mill already has. Priced in rupees, works offline, no monthly dollar subscription.",footer:"AIC378 Speech Processing · COMSATS University · Machine ki Awaaz",floorTitle:"Factory Floor",healthy:"Healthy",warning:"Warning",fault:"Fault",machines:"machines",provenRepairs:"Proven repairs",savings:"Estimated savings",checkedBySound:"checked by sound",perBreakdown:"per breakdown avoided",allHalls:"All halls",view3d:"3D",view2d:"Grid",needsAttention:"Needs attention",nothing:"All machines sound normal.",abnormalFor:"Abnormal for",lowest:"Lowest health",simNote:(t,e)=>`${t} of ${e} machines show simulated readings. A reading becomes measured after the first real check.`,health:"Health",likelyCause:"Likely cause (hint)",lastCheck:"Last check",trend:"Health, last 15 readings",checkBtn:"Check this machine",repairBtn:"Start repair",close:"Close",dragHint:"Drag to turn · scroll to zoom · click a machine",alarm:{check_again:"One bad check: check again",alarm:"Problem repeated: alarm",ok:""},status:{Healthy:"Healthy",Warning:"Warning",Fault:"Fault"},kind:{Loom:"Loom",Pump:"Pump",Compressor:"Compressor",Fan:"Fan"},hall:t=>t,cause:{bearing:"High whine, likely a worn bearing",rubbing:"Scraping, likely a rubbing or loose part",imbalance:"Uneven swing, likely imbalance or belt",general:"Sound has changed, needs a general inspection",null:"Sound has changed"},hours:t=>t<24?`${Math.round(t)} h`:`${Math.floor(t/24)} d ${Math.round(t%24)} h`,loading:"Loading…",offline:"Cannot reach the app server. Is the black window still open?"},ur:{nav:{home:"ہوم",floor:"فیکٹری فلور",check:"چیک",repair:"مرمت",reports:"رپورٹ",more:"مزید"},classic:"موجودہ ورژن میں کھلتا ہے",lang:"English",simulated:"فرضی",heroKicker:"مشینوں کی آواز سننے والی اے آئی",heroTitle:"خرابی سے پہلے خرابی کی آواز سنیں۔",heroText:"ٹیکنیشن فون کو مشین کے قریب دس سیکنڈ رکھتا ہے۔ مشین کی آواز اس آواز کا موازنہ اسی مشین کی عام آواز سے کرتی ہے اور بتاتی ہے: ٹھیک، خبردار یا خرابی۔ نہ سینسر، نہ انٹرنیٹ۔",ctaFloor:"فیکٹری فلور کھولیں",ctaHow:"یہ کیسے کام کرتی ہے",heroBadges:["بغیر انٹرنیٹ","کوئی ہارڈویئر نہیں","اردو آواز میں الرٹ","پرائیویسی کے لیے باتیں حذف"],problemKicker:"مسئلہ",problemTitle:"پاکستانی ٹیکسٹائل ملوں میں خرابی تب پتا چلتی ہے جب مشین رک جاتی ہے۔",problems:[["دیر سے پتا چلتا ہے","گھسا ہوا بیئرنگ یا ڈھیلی بیلٹ ٹوٹنے سے کئی دن پہلے آواز بدل دیتی ہے۔ کوئی ہر روز ہر مشین نہیں سنتا۔"],["سینسر مہنگے ہیں","وائبریشن سینسر سسٹم لاکھوں کے ہیں، انہیں لگانا، انٹرنیٹ اور ڈالر میں ماہانہ فیس چاہیے۔"],["تجربہ ساتھ چلا جاتا ہے","جو سینئر فٹر آواز سے خرابی پہچانتا ہے، وہ ریٹائر ہو جاتا ہے یا نوکری بدل لیتا ہے۔"],["مرمت کی جانچ نہیں ہوتی","مرمت کے بعد کوئی نہیں ناپتا کہ مشین کی آواز واقعی ٹھیک ہو گئی یا نہیں۔"]],solutionKicker:"حل",solutionTitle:"فون ہر مشین کے لیے اسٹیتھوسکوپ بن جاتا ہے۔",solutionText:"اے آئی سیکھتی ہے کہ ہر مشین ٹھیک حالت میں کیسی آواز دیتی ہے۔ ہر چیک کا موازنہ اسی مشین کی اپنی عام آواز سے ہوتا ہے۔ نتیجہ: صفر سے سو تک صحت نمبر، حالت اور ممکنہ وجہ۔",howKicker:"طریقہ",how:[["دس سیکنڈ ریکارڈ کریں","فون یا سستا مائیک مشین کے قریب۔ بہت چھوٹی، بہت ہلکی یا بہت تیز ریکارڈنگ رد ہو جاتی ہے۔"],["آواز صاف کریں","انسانی باتوں والے سیکنڈ نکال دیے جاتے ہیں۔ ہال کا پس منظر شور منفی کیا جاتا ہے۔"],["عام آواز سے موازنہ","مشین کی آواز کا فنگر پرنٹ اسی مشین کے صحت مند فنگر پرنٹ سے ملایا جاتا ہے۔"],["عمل کریں","صحت نمبر، ممکنہ وجہ، اردو آواز میں الرٹ، مرمت کی رہنمائی، اور مرمت کا آواز سے ثبوت۔"]],featKicker:"خصوصیات",featTitle:"مینٹیننس ٹیم کی ہر ضرورت، ایک آف لائن ایپ میں",features:[["دس سیکنڈ چیک","ریکارڈ کریں، فائل دیں، یا مشین کا کیو آر کوڈ اسکین کریں۔"],["تھری ڈی فیکٹری فلور","سب مشینیں ایک نظر میں۔ خراب مشینیں جھلملاتی ہیں۔"],["اردو آواز میں مرمت گائیڈ","قدم بہ قدم، ہاتھ لگائے بغیر: اگلا، دوبارہ، رکو۔"],["آواز سے ثبوت","مرمت تبھی گنی جاتی ہے جب بعد کی آواز ٹھیک ہو۔"],["شور والے ہال","شور میٹر، تین ریکارڈنگ چیک، الارم صرف مسئلہ دہرانے پر۔"],["منصفانہ فارغ وقت","جو رکاوٹ کاریگر کی غلطی نہیں، وہ اس کے خلاف نہیں گنی جاتی۔"],["آواز سے مینٹیننس لاگ","بولیں 'لوم سات کا بیئرنگ بدل دیا' اور یہ محفوظ ہو جاتا ہے۔"],["واٹس ایپ شفٹ رپورٹ","شفٹ کے آخر میں مالک کے لیے مختصر اردو خلاصہ۔"]],whyKicker:"ایک جائز سوال",whyTitle:"اچھا ٹیکنیشن آواز سے خرابی پہچان لیتا ہے۔ پھر ایپ کیوں؟",why:[["جلدی","کان خرابی تب پکڑتے ہیں جب آواز اونچی ہو جائے۔ اے آئی چھوٹی تبدیلی بھی مشین کی اپنی آواز سے ملا کر دیکھتی ہے۔"],["ہر مشین، ہر روز","ایک ٹیکنیشن ہر شفٹ میں بیس مشینیں غور سے نہیں سن سکتا۔ دس سیکنڈ کا چیک کر سکتا ہے۔"],["یادداشت","ایپ کو یاد ہے کہ پچھلے مہینے ہر مشین کیسی آواز دیتی تھی۔ لوگ بھول جاتے ہیں اور چلے جاتے ہیں۔"],["ثبوت","پہلے اور بعد کی ریکارڈنگ دکھاتی ہے کہ مرمت کامیاب ہوئی، اور مالک کے پاس ریکارڈ رہتا ہے۔"]],whyLine:"یہ ٹیکنیشن کے کانوں کی جگہ نہیں لیتی۔ یہ ہر کاریگر کو ماہر کی یادداشت دیتی ہے۔",useKicker:"استعمال",useTitle:"کون، کب استعمال کرتا ہے",uses:[["ٹیکنیشن، صبح کا چکر","ہر لوم کا کیو آر کوڈ اسکین کرتا ہے، دس سیکنڈ ریکارڈ کرتا ہے، آگے بڑھتا ہے۔"],["مینٹیننس ہیڈ","پورا فلور تھری ڈی میں، توجہ طلب مشینیں، اور کب سے خراب ہیں۔"],["مرمت کے دوران فٹر","گندے ہاتھوں سے اردو آواز گائیڈ کے ساتھ کام، پھر دوبارہ ریکارڈ کر کے ثبوت۔"],["مل مالک","واٹس ایپ پر خلاصہ: خراب مشینیں، ثابت شدہ مرمت، فارغ وقت اور اندازاً بچت۔"]],accKicker:"سچی درستگی",accTitle:"اصل فیکٹری ریکارڈنگ پر ناپا گیا",accText:"اصل فیکٹری شور والے اصل پمپوں پر جانچا گیا (DCASE 2020 عوامی ڈیٹا)۔ اے آئی نے یہ آوازیں پہلے کبھی نہیں سنی تھیں۔",accOne:"AUC، ایک ریکارڈنگ",accThree:"AUC، تین ریکارڈنگ",accCaughtOne:"خرابیاں پکڑی گئیں، ایک ریکارڈنگ",accCaughtThree:"خرابیاں پکڑی گئیں، تین ریکارڈنگ",accNote:"AUC ایک کا مطلب مکمل درست، آدھے کا مطلب اندازہ۔ ہر سو عام چیک میں تقریباً چھ غلط الارم پر۔ ٹیکسٹائل لوم ابھی نہیں ناپے گئے، اس کے لیے مل کی ریکارڈنگ چاہیے۔ ڈیمو مشینیں فرضی آواز استعمال کرتی ہیں۔",accNone:"اس لیپ ٹاپ پر اصل ریکارڈنگ کا ٹیسٹ نہیں چلایا گیا۔",costKicker:"لاگت",costTitle:"بیس مشینوں کے لیے تقریباً دس لاکھ روپے (ہدف)",costText:"مل کے پاس موجود فونز سے شروع۔ قیمت روپوں میں، بغیر انٹرنیٹ، کوئی ماہانہ ڈالر فیس نہیں۔",footer:"AIC378 اسپیچ پروسیسنگ · کامسیٹس یونیورسٹی · مشین کی آواز",floorTitle:"فیکٹری فلور",healthy:"ٹھیک",warning:"خبردار",fault:"خرابی",machines:"مشینیں",provenRepairs:"ثابت شدہ مرمت",savings:"اندازاً بچت",checkedBySound:"آواز سے جانچی گئی",perBreakdown:"فی ٹلی ہوئی خرابی",allHalls:"تمام ہال",view3d:"تھری ڈی",view2d:"گرڈ",needsAttention:"توجہ طلب",nothing:"سب مشینوں کی آواز ٹھیک ہے۔",abnormalFor:"خراب حالت میں",lowest:"سب سے کم صحت",simNote:(t,e)=>`${e} میں سے ${t} مشینوں کی ریڈنگ فرضی ہے۔ پہلے اصل چیک کے بعد ریڈنگ ناپی ہوئی بن جاتی ہے۔`,health:"صحت",likelyCause:"ممکنہ وجہ (اشارہ)",lastCheck:"آخری چیک",trend:"صحت، آخری پندرہ ریڈنگ",checkBtn:"اس مشین کو چیک کریں",repairBtn:"مرمت شروع کریں",close:"بند کریں",dragHint:"گھمانے کے لیے کھینچیں · زوم کے لیے اسکرول · مشین پر کلک کریں",alarm:{check_again:"ایک خراب چیک: دوبارہ چیک کریں",alarm:"مسئلہ دہرایا گیا: الارم",ok:""},status:{Healthy:"ٹھیک",Warning:"خبردار",Fault:"خرابی"},kind:{Loom:"لوم",Pump:"پمپ",Compressor:"کمپریسر",Fan:"پنکھا"},hall:t=>t.replace("Hall","ہال").replace("Utility","یوٹیلیٹی"),cause:{bearing:"بیئرنگ کی تیز سیٹی جیسی آواز",rubbing:"کوئی پرزہ رگڑ کھا رہا ہے یا ڈھیلا ہے",imbalance:"مشین جھول رہی ہے: بیلنس یا بیلٹ دیکھیں",general:"آواز بدلی ہوئی ہے: عام معائنہ کریں",null:"آواز بدلی ہوئی ہے"},hours:t=>t<24?`${Math.round(t)} گھنٹے`:`${Math.floor(t/24)} دن ${Math.round(t%24)} گھنٹے`,loading:"لوڈ ہو رہا ہے…",offline:"ایپ سرور سے رابطہ نہیں ہو رہا۔ کیا کالی ونڈو ابھی کھلی ہے؟"}};Object.assign(mi.en,C_.en,R_.en);Object.assign(mi.ur,C_.ur,R_.ur);for(const t of["en","ur"]){const{nav:e,problemMore:n,...i}=Zy[t];for(const r of Object.keys(i))r in mi[t]&&console.warn(`words_more.js overrides "${r}"`);Object.assign(mi[t],i),Object.assign(mi[t].nav,e),Object.assign(mi[t].problem,n)}const Xp=!1,N_=q.createContext({lang:"en",t:mi.en,setLang:()=>{}}),We=()=>q.useContext(N_),Cn=(t,e)=>e==="ur"?t.name.replace(/^(\w+)/,n=>mi.ur.kind[n]||n):t.name,Jl=t=>"Rs "+Math.round(t).toLocaleString("en-PK");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mf="170",Mb={ROTATE:0,DOLLY:1,PAN:2},Eb={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qy=0,qp=1,Jy=2,P_=1,eS=2,ci=3,ir=0,on=1,hi=2,Ji=0,Ts=1,Yp=2,Kp=3,Zp=4,tS=5,yr=100,nS=101,iS=102,rS=103,sS=104,aS=200,oS=201,lS=202,cS=203,Nd=204,Pd=205,uS=206,dS=207,hS=208,fS=209,pS=210,mS=211,gS=212,vS=213,_S=214,Ld=0,Dd=1,Ud=2,ks=3,Id=4,kd=5,Fd=6,Od=7,L_=0,xS=1,yS=2,er=0,SS=1,MS=2,ES=3,wS=4,TS=5,AS=6,bS=7,D_=300,Fs=301,Os=302,Bd=303,zd=304,Sc=306,jd=1e3,Tr=1001,Hd=1002,Gn=1003,CS=1004,Do=1005,Zn=1006,nu=1007,Ar=1008,Ai=1009,U_=1010,I_=1011,Qa=1012,gf=1013,Ur=1014,gi=1015,ao=1016,vf=1017,_f=1018,Bs=1020,k_=35902,F_=1021,O_=1022,jn=1023,B_=1024,z_=1025,As=1026,zs=1027,j_=1028,xf=1029,H_=1030,yf=1031,Sf=1033,El=33776,wl=33777,Tl=33778,Al=33779,Vd=35840,Gd=35841,Wd=35842,$d=35843,Xd=36196,qd=37492,Yd=37496,Kd=37808,Zd=37809,Qd=37810,Jd=37811,eh=37812,th=37813,nh=37814,ih=37815,rh=37816,sh=37817,ah=37818,oh=37819,lh=37820,ch=37821,bl=36492,uh=36494,dh=36495,V_=36283,hh=36284,fh=36285,ph=36286,RS=3200,NS=3201,G_=0,PS=1,Hi="",Mn="srgb",$s="srgb-linear",Mc="linear",it="srgb",jr=7680,Qp=519,LS=512,DS=513,US=514,W_=515,IS=516,kS=517,FS=518,OS=519,mh=35044,Jp="300 es",vi=2e3,ec=2001;class Or{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let em=1234567;const bs=Math.PI/180,Ja=180/Math.PI;function yi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[t&255]+jt[t>>8&255]+jt[t>>16&255]+jt[t>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[n&63|128]+jt[n>>8&255]+"-"+jt[n>>16&255]+jt[n>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Gt(t,e,n){return Math.max(e,Math.min(n,t))}function Mf(t,e){return(t%e+e)%e}function BS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function zS(t,e,n){return t!==e?(n-t)/(e-t):0}function Na(t,e,n){return(1-n)*t+n*e}function jS(t,e,n,i){return Na(t,e,1-Math.exp(-n*i))}function HS(t,e=1){return e-Math.abs(Mf(t,e*2)-e)}function VS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function GS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function WS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function $S(t,e){return t+Math.random()*(e-t)}function XS(t){return t*(.5-Math.random())}function qS(t){t!==void 0&&(em=t);let e=em+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function YS(t){return t*bs}function KS(t){return t*Ja}function ZS(t){return(t&t-1)===0&&t!==0}function QS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function JS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function eM(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),u=s((e+i)/2),f=a((e+i)/2),h=s((e-i)/2),p=a((e-i)/2),m=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":t.set(o*f,l*h,l*p,o*u);break;case"YZY":t.set(l*p,o*f,l*h,o*u);break;case"ZXZ":t.set(l*h,l*p,o*f,o*u);break;case"XZX":t.set(o*f,l*g,l*m,o*u);break;case"YXY":t.set(l*m,o*f,l*g,o*u);break;case"ZYZ":t.set(l*g,l*m,o*f,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function tt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const wb={DEG2RAD:bs,RAD2DEG:Ja,generateUUID:yi,clamp:Gt,euclideanModulo:Mf,mapLinear:BS,inverseLerp:zS,lerp:Na,damp:jS,pingpong:HS,smoothstep:VS,smootherstep:GS,randInt:WS,randFloat:$S,randFloatSpread:XS,seededRandom:qS,degToRad:YS,radToDeg:KS,isPowerOfTwo:ZS,ceilPowerOfTwo:QS,floorPowerOfTwo:JS,setQuaternionFromProperEuler:eM,normalize:tt,denormalize:zn};class Be{constructor(e=0,n=0){Be.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,n,i,r,s,a,o,l,u){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],f=i[4],h=i[7],p=i[2],m=i[5],g=i[8],x=r[0],v=r[3],d=r[6],y=r[1],_=r[4],S=r[7],b=r[2],E=r[5],C=r[8];return s[0]=a*x+o*y+l*b,s[3]=a*v+o*_+l*E,s[6]=a*d+o*S+l*C,s[1]=u*x+f*y+h*b,s[4]=u*v+f*_+h*E,s[7]=u*d+f*S+h*C,s[2]=p*x+m*y+g*b,s[5]=p*v+m*_+g*E,s[8]=p*d+m*S+g*C,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return n*a*f-n*o*u-i*s*f+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=f*a-o*u,p=o*l-f*s,m=u*s-a*l,g=n*h+i*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*u-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=p*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=m*x,e[7]=(i*l-u*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(iu.makeScale(e,n)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,n){return this.premultiply(iu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const iu=new Ue;function $_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function tc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tM(){const t=tc("canvas");return t.style.display="block",t}const tm={};function xa(t){t in tm||(tm[t]=!0,console.warn(t))}function nM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function iM(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rM(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===it&&(t.r=Si(t.r),t.g=Si(t.g),t.b=Si(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===it&&(t.r=Cs(t.r),t.g=Cs(t.g),t.b=Cs(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Hi?Mc:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Si(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Cs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const nm=[.64,.33,.3,.6,.15,.06],im=[.2126,.7152,.0722],rm=[.3127,.329],sm=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),am=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[$s]:{primaries:nm,whitePoint:rm,transfer:Mc,toXYZ:sm,fromXYZ:am,luminanceCoefficients:im,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:nm,whitePoint:rm,transfer:it,toXYZ:sm,fromXYZ:am,luminanceCoefficients:im,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});let Hr;class sM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=tc("canvas")),Hr.width=e.width,Hr.height=e.height;const i=Hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=tc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Si(n[i]/255)*255):n[i]=Si(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aM=0;class X_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ru(r[a].image)):s.push(ru(r[a]))}else s=ru(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function ru(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?sM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let oM=0;class Zt extends Or{constructor(e=Zt.DEFAULT_IMAGE,n=Zt.DEFAULT_MAPPING,i=Tr,r=Tr,s=Zn,a=Ar,o=jn,l=Ai,u=Zt.DEFAULT_ANISOTROPY,f=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=yi(),this.name="",this.source=new X_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jd:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jd:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=D_;Zt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,n=0,i=0,r=1){yt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],h=l[8],p=l[1],m=l[5],g=l[9],x=l[2],v=l[6],d=l[10];if(Math.abs(f-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+v)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(u+1)/2,S=(m+1)/2,b=(d+1)/2,E=(f+p)/4,C=(h+x)/4,R=(g+v)/4;return _>S&&_>b?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=C/i):S>b?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=R/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=C/s,r=R/s),this.set(i,r,s,n),this}let y=Math.sqrt((v-g)*(v-g)+(h-x)*(h-x)+(p-f)*(p-f));return Math.abs(y)<.001&&(y=1),this.x=(v-g)/y,this.y=(h-x)/y,this.z=(p-f)/y,this.w=Math.acos((u+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lM extends Or{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new yt(0,0,e,n),this.scissorTest=!1,this.viewport=new yt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new X_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ir extends lM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class q_ extends Zt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cM extends Zt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=x;return}if(h!==x||l!==p||u!==m||f!==g){let v=1-o;const d=l*p+u*m+f*g+h*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const b=Math.sqrt(_),E=Math.atan2(b,d*y);v=Math.sin(v*E)/b,o=Math.sin(o*E)/b}const S=o*y;if(l=l*v+p*S,u=u*v+m*S,f=f*v+g*S,h=h*v+x*S,v===1-o){const b=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=b,u*=b,f*=b,h*=b}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],f=i[r+3],h=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return e[n]=o*g+f*h+l*m-u*p,e[n+1]=l*g+f*p+u*h-o*m,e[n+2]=u*g+f*m+o*p-l*h,e[n+3]=f*g-o*h-l*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),f=o(r/2),h=o(s/2),p=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*f*h+u*m*g,this._y=u*m*h-p*f*g,this._z=u*f*g+p*m*h,this._w=u*f*h-p*m*g;break;case"YXZ":this._x=p*f*h+u*m*g,this._y=u*m*h-p*f*g,this._z=u*f*g-p*m*h,this._w=u*f*h+p*m*g;break;case"ZXY":this._x=p*f*h-u*m*g,this._y=u*m*h+p*f*g,this._z=u*f*g+p*m*h,this._w=u*f*h-p*m*g;break;case"ZYX":this._x=p*f*h-u*m*g,this._y=u*m*h+p*f*g,this._z=u*f*g-p*m*h,this._w=u*f*h+p*m*g;break;case"YZX":this._x=p*f*h+u*m*g,this._y=u*m*h+p*f*g,this._z=u*f*g-p*m*h,this._w=u*f*h-p*m*g;break;case"XZY":this._x=p*f*h-u*m*g,this._y=u*m*h-p*f*g,this._z=u*f*g+p*m*h,this._w=u*f*h+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],f=n[6],h=n[10],p=i+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+a*o+r*u-s*l,this._y=r*f+a*l+s*o-i*u,this._z=s*f+a*u+i*l-r*o,this._w=a*f-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-n;return this._w=m*a+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}const u=Math.sqrt(l),f=Math.atan2(u,o),h=Math.sin((1-n)*f)/u,p=Math.sin(n*f)/u;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,n=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(om.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(om.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),f=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*u+a*h-o*f,this.y=i+l*f+o*u-s*h,this.z=r+l*h+s*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return su.copy(this).projectOnVector(e),this.sub(su)}reflect(e){return this.sub(su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const su=new z,om=new oo;class lo{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Un.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Un.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Un.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(s,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Io.subVectors(this.max,sa),Vr.subVectors(e.a,sa),Gr.subVectors(e.b,sa),Wr.subVectors(e.c,sa),Pi.subVectors(Gr,Vr),Li.subVectors(Wr,Gr),ur.subVectors(Vr,Wr);let n=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ur.z,ur.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ur.z,0,-ur.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ur.y,ur.x,0];return!au(n,Vr,Gr,Wr,Io)||(n=[1,0,0,0,1,0,0,0,1],!au(n,Vr,Gr,Wr,Io))?!1:(ko.crossVectors(Pi,Li),n=[ko.x,ko.y,ko.z],au(n,Vr,Gr,Wr,Io))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,Uo=new lo,Vr=new z,Gr=new z,Wr=new z,Pi=new z,Li=new z,ur=new z,sa=new z,Io=new z,ko=new z,dr=new z;function au(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){dr.fromArray(t,s);const o=r.x*Math.abs(dr.x)+r.y*Math.abs(dr.y)+r.z*Math.abs(dr.z),l=e.dot(dr),u=n.dot(dr),f=i.dot(dr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}const uM=new lo,aa=new z,ou=new z;class co{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):uM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const n=aa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(ou)),this.expandByPoint(aa.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new z,lu=new z,Fo=new z,Di=new z,cu=new z,Oo=new z,uu=new z;class Ec{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,n),si.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){lu.copy(e).add(n).multiplyScalar(.5),Fo.copy(n).sub(e).normalize(),Di.copy(this.origin).sub(lu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Fo),o=Di.dot(this.direction),l=-Di.dot(Fo),u=Di.lengthSq(),f=Math.abs(1-a*a);let h,p,m,g;if(f>0)if(h=a*l-o,p=a*o-l,g=s*f,h>=0)if(p>=-g)if(p<=g){const x=1/f;h*=x,p*=x,m=h*(h+a*p+2*o)+p*(a*h+p+2*l)+u}else p=s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+u;else p=-s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+u;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+u):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+u):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+u);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lu).addScaledVector(Fo,p),m}intersectSphere(e,n){si.subVectors(e.center,this.origin);const i=si.dot(this.direction),r=si.dot(si)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,r=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,r=(e.min.x-p.x)*u),f>=0?(s=(e.min.y-p.y)*f,a=(e.max.y-p.y)*f):(s=(e.max.y-p.y)*f,a=(e.min.y-p.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,n,i,r,s){cu.subVectors(n,e),Oo.subVectors(i,e),uu.crossVectors(cu,Oo);let a=this.direction.dot(uu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const l=o*this.direction.dot(Oo.crossVectors(Di,Oo));if(l<0)return null;const u=o*this.direction.dot(cu.cross(Di));if(u<0||l+u>a)return null;const f=-o*Di.dot(uu);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,n,i,r,s,a,o,l,u,f,h,p,m,g,x,v){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,f,h,p,m,g,x,v)}set(e,n,i,r,s,a,o,l,u,f,h,p,m,g,x,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=u,d[6]=f,d[10]=h,d[14]=p,d[3]=m,d[7]=g,d[11]=x,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*f,m=a*h,g=o*f,x=o*h;n[0]=l*f,n[4]=-l*h,n[8]=u,n[1]=m+g*u,n[5]=p-x*u,n[9]=-o*l,n[2]=x-p*u,n[6]=g+m*u,n[10]=a*l}else if(e.order==="YXZ"){const p=l*f,m=l*h,g=u*f,x=u*h;n[0]=p+x*o,n[4]=g*o-m,n[8]=a*u,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=m*o-g,n[6]=x+p*o,n[10]=a*l}else if(e.order==="ZXY"){const p=l*f,m=l*h,g=u*f,x=u*h;n[0]=p-x*o,n[4]=-a*h,n[8]=g+m*o,n[1]=m+g*o,n[5]=a*f,n[9]=x-p*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const p=a*f,m=a*h,g=o*f,x=o*h;n[0]=l*f,n[4]=g*u-m,n[8]=p*u+x,n[1]=l*h,n[5]=x*u+p,n[9]=m*u-g,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*u,g=o*l,x=o*u;n[0]=l*f,n[4]=x-p*h,n[8]=g*h+m,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-u*f,n[6]=m*h+g,n[10]=p-x*h}else if(e.order==="XZY"){const p=a*l,m=a*u,g=o*l,x=o*u;n[0]=l*f,n[4]=-h,n[8]=u*f,n[1]=p*h+x,n[5]=a*f,n[9]=m*h-g,n[2]=g*h-m,n[6]=o*f,n[10]=x*h+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dM,e,hM)}lookAt(e,n,i){const r=this.elements;return cn.subVectors(e,n),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ui.crossVectors(i,cn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ui.crossVectors(i,cn)),Ui.normalize(),Bo.crossVectors(cn,Ui),r[0]=Ui.x,r[4]=Bo.x,r[8]=cn.x,r[1]=Ui.y,r[5]=Bo.y,r[9]=cn.y,r[2]=Ui.z,r[6]=Bo.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],f=i[1],h=i[5],p=i[9],m=i[13],g=i[2],x=i[6],v=i[10],d=i[14],y=i[3],_=i[7],S=i[11],b=i[15],E=r[0],C=r[4],R=r[8],w=r[12],M=r[1],L=r[5],B=r[9],P=r[13],W=r[2],U=r[6],j=r[10],Y=r[14],D=r[3],Z=r[7],H=r[11],te=r[15];return s[0]=a*E+o*M+l*W+u*D,s[4]=a*C+o*L+l*U+u*Z,s[8]=a*R+o*B+l*j+u*H,s[12]=a*w+o*P+l*Y+u*te,s[1]=f*E+h*M+p*W+m*D,s[5]=f*C+h*L+p*U+m*Z,s[9]=f*R+h*B+p*j+m*H,s[13]=f*w+h*P+p*Y+m*te,s[2]=g*E+x*M+v*W+d*D,s[6]=g*C+x*L+v*U+d*Z,s[10]=g*R+x*B+v*j+d*H,s[14]=g*w+x*P+v*Y+d*te,s[3]=y*E+_*M+S*W+b*D,s[7]=y*C+_*L+S*U+b*Z,s[11]=y*R+_*B+S*j+b*H,s[15]=y*w+_*P+S*Y+b*te,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],f=e[2],h=e[6],p=e[10],m=e[14],g=e[3],x=e[7],v=e[11],d=e[15];return g*(+s*l*h-r*u*h-s*o*p+i*u*p+r*o*m-i*l*m)+x*(+n*l*m-n*u*p+s*a*p-r*a*m+r*u*f-s*l*f)+v*(+n*u*h-n*o*m-s*a*h+i*a*m+s*o*f-i*u*f)+d*(-r*o*f-n*l*h+n*o*p+r*a*h-i*a*p+i*l*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=e[9],p=e[10],m=e[11],g=e[12],x=e[13],v=e[14],d=e[15],y=h*v*u-x*p*u+x*l*m-o*v*m-h*l*d+o*p*d,_=g*p*u-f*v*u-g*l*m+a*v*m+f*l*d-a*p*d,S=f*x*u-g*h*u+g*o*m-a*x*m-f*o*d+a*h*d,b=g*h*l-f*x*l-g*o*p+a*x*p+f*o*v-a*h*v,E=n*y+i*_+r*S+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=y*C,e[1]=(x*p*s-h*v*s-x*r*m+i*v*m+h*r*d-i*p*d)*C,e[2]=(o*v*s-x*l*s+x*r*u-i*v*u-o*r*d+i*l*d)*C,e[3]=(h*l*s-o*p*s-h*r*u+i*p*u+o*r*m-i*l*m)*C,e[4]=_*C,e[5]=(f*v*s-g*p*s+g*r*m-n*v*m-f*r*d+n*p*d)*C,e[6]=(g*l*s-a*v*s-g*r*u+n*v*u+a*r*d-n*l*d)*C,e[7]=(a*p*s-f*l*s+f*r*u-n*p*u-a*r*m+n*l*m)*C,e[8]=S*C,e[9]=(g*h*s-f*x*s-g*i*m+n*x*m+f*i*d-n*h*d)*C,e[10]=(a*x*s-g*o*s+g*i*u-n*x*u-a*i*d+n*o*d)*C,e[11]=(f*o*s-a*h*s-f*i*u+n*h*u+a*i*m-n*o*m)*C,e[12]=b*C,e[13]=(f*x*r-g*h*r+g*i*p-n*x*p-f*i*v+n*h*v)*C,e[14]=(g*o*r-a*x*r-g*i*l+n*x*l+a*i*v-n*o*v)*C,e[15]=(a*h*r-f*o*r+f*i*l-n*h*l-a*i*p+n*o*p)*C,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,f=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,f*o+i,f*l-r*a,0,u*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,f=a+a,h=o+o,p=s*u,m=s*f,g=s*h,x=a*f,v=a*h,d=o*h,y=l*u,_=l*f,S=l*h,b=i.x,E=i.y,C=i.z;return r[0]=(1-(x+d))*b,r[1]=(m+S)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(m-S)*E,r[5]=(1-(p+d))*E,r[6]=(v+y)*E,r[7]=0,r[8]=(g+_)*C,r[9]=(v-y)*C,r[10]=(1-(p+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=$r.set(r[0],r[1],r[2]).length();const a=$r.set(r[4],r[5],r[6]).length(),o=$r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);const u=1/s,f=1/a,h=1/o;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=f,In.elements[5]*=f,In.elements[6]*=f,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,n.setFromRotationMatrix(In),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=vi){const l=this.elements,u=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r);let m,g;if(o===vi)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ec)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=vi){const l=this.elements,u=1/(n-e),f=1/(i-r),h=1/(a-s),p=(n+e)*u,m=(i+r)*f;let g,x;if(o===vi)g=(a+s)*h,x=-2*h;else if(o===ec)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const $r=new z,In=new ot,dM=new z(0,0,0),hM=new z(1,1,1),Ui=new z,Bo=new z,cn=new z,lm=new ot,cm=new oo;class ti{constructor(e=0,n=0,i=0,r=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],f=r[9],h=r[2],p=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return cm.setFromEuler(this),this.setFromQuaternion(cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Ef{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fM=0;const um=new z,Xr=new oo,ai=new ot,zo=new z,oa=new z,pM=new z,mM=new oo,dm=new z(1,0,0),hm=new z(0,1,0),fm=new z(0,0,1),pm={type:"added"},gM={type:"removed"},qr={type:"childadded",child:null},du={type:"childremoved",child:null};class At extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new z,n=new ti,i=new oo,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ue}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Xr.setFromAxisAngle(e,n),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,n){return Xr.setFromAxisAngle(e,n),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(hm,e)}rotateZ(e){return this.rotateOnAxis(fm,e)}translateOnAxis(e,n){return um.copy(e).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(hm,e)}translateZ(e){return this.translateOnAxis(fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?zo.copy(e):zo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(oa,zo,this.up):ai.lookAt(zo,oa,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Xr.setFromRotationMatrix(ai),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pm),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(gM),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pm),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,pM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,mM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),f=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}At.DEFAULT_UP=new z(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new z,oi=new z,hu=new z,li=new z,Yr=new z,Kr=new z,mm=new z,fu=new z,pu=new z,mu=new z,gu=new yt,vu=new yt,_u=new yt;class hn{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),kn.subVectors(e,n),r.cross(kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){kn.subVectors(r,n),oi.subVectors(i,n),hu.subVectors(e,n);const a=kn.dot(kn),o=kn.dot(oi),l=kn.dot(hu),u=oi.dot(oi),f=oi.dot(hu),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,m=(u*l-o*f)*p,g=(a*f-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return gu.setScalar(0),vu.setScalar(0),_u.setScalar(0),gu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gu,s.x),a.addScaledVector(vu,s.y),a.addScaledVector(_u,s.z),a}static isFrontFacing(e,n,i,r){return kn.subVectors(i,n),oi.subVectors(e,n),kn.cross(oi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),kn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return hn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return hn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Yr.subVectors(r,i),Kr.subVectors(s,i),fu.subVectors(e,i);const l=Yr.dot(fu),u=Kr.dot(fu);if(l<=0&&u<=0)return n.copy(i);pu.subVectors(e,r);const f=Yr.dot(pu),h=Kr.dot(pu);if(f>=0&&h<=f)return n.copy(r);const p=l*h-f*u;if(p<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Yr,a);mu.subVectors(e,s);const m=Yr.dot(mu),g=Kr.dot(mu);if(g>=0&&m<=g)return n.copy(s);const x=m*u-l*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),n.copy(i).addScaledVector(Kr,o);const v=f*g-m*h;if(v<=0&&h-f>=0&&m-g>=0)return mm.subVectors(s,r),o=(h-f)/(h-f+(m-g)),n.copy(r).addScaledVector(mm,o);const d=1/(v+x+p);return a=x*d,o=p*d,n.copy(i).addScaledVector(Yr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Y_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},jo={h:0,s:0,l:0};function xu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Fe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,qe.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=qe.workingColorSpace){if(e=Mf(e,1),n=Gt(n,0,1),i=Gt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=xu(a,s,e+1/3),this.g=xu(a,s,e),this.b=xu(a,s,e-1/3)}return qe.toWorkingColorSpace(this,r),this}setStyle(e,n=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Mn){const i=Y_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return qe.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Gt(Ht.r*255,0,255))*65536+Math.round(Gt(Ht.g*255,0,255))*256+Math.round(Gt(Ht.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=qe.workingColorSpace){qe.fromWorkingColorSpace(Ht.copy(this),n);const i=Ht.r,r=Ht.g,s=Ht.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const f=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=qe.workingColorSpace){return qe.fromWorkingColorSpace(Ht.copy(this),n),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Mn){qe.fromWorkingColorSpace(Ht.copy(this),e);const n=Ht.r,i=Ht.g,r=Ht.b;return e!==Mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+n,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ii),e.getHSL(jo);const i=Na(Ii.h,jo.h,n),r=Na(Ii.s,jo.s,n),s=Na(Ii.l,jo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Fe;Fe.NAMES=Y_;let vM=0;class lr extends Or{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=yi(),this.name="",this.blending=Ts,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Pd,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==ir&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nd&&(i.blendSrc=this.blendSrc),this.blendDst!==Pd&&(i.blendDst=this.blendDst),this.blendEquation!==yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class K_ extends lr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=L_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new z,Ho=new Be;class mn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ho.fromBufferAttribute(this,n),Ho.applyMatrix3(e),this.setXY(n,Ho.x,Ho.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix3(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix4(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyNormalMatrix(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.transformDirection(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=zn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=tt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=zn(n,this.array)),n}setX(e,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=zn(n,this.array)),n}setY(e,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=zn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=zn(n,this.array)),n}setW(e,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}}class Z_ extends mn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Q_ extends mn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class St extends mn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let _M=0;const Sn=new ot,yu=new At,Zr=new z,un=new lo,la=new lo,Pt=new z;class $t extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($_(e)?Q_:Z_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,n,i){return Sn.makeTranslation(e,n,i),this.applyMatrix4(Sn),this}scale(e,n,i){return Sn.makeScale(e,n,i),this.applyMatrix4(Sn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(un.min,la.min),un.expandByPoint(Pt),Pt.addVectors(un.max,la.max),un.expandByPoint(Pt)):(un.expandByPoint(la.min),un.expandByPoint(la.max))}un.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)Pt.fromBufferAttribute(o,u),l&&(Zr.fromBufferAttribute(e,u),Pt.add(Zr)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new z,l[R]=new z;const u=new z,f=new z,h=new z,p=new Be,m=new Be,g=new Be,x=new z,v=new z;function d(R,w,M){u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),f.sub(u),h.sub(u),m.sub(p),g.sub(p);const L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(L),v.copy(h).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(L),o[R].add(x),o[w].add(x),o[M].add(x),l[R].add(v),l[w].add(v),l[M].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){const M=y[R],L=M.start,B=M.count;for(let P=L,W=L+B;P<W;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const _=new z,S=new z,b=new z,E=new z;function C(R){b.fromBufferAttribute(r,R),E.copy(b);const w=o[R];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),S.crossVectors(E,w);const L=S.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,w=y.length;R<w;++R){const M=y[R],L=M.start,B=M.count;for(let P=L,W=L+B;P<W;P+=3)C(e.getX(P+0)),C(e.getX(P+1)),C(e.getX(P+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,u=new z,f=new z,h=new z;if(e)for(let p=0,m=e.count;p<m;p+=3){const g=e.getX(p+0),x=e.getX(p+1),v=e.getX(p+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,v),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),o.add(f),l.add(f),u.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let p=0,m=n.count;p<m;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Pt.fromBufferAttribute(e,n),Pt.normalize(),e.setXYZ(n,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const u=o.array,f=o.itemSize,h=o.normalized,p=new u.constructor(l.length*f);let m=0,g=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*f;for(let d=0;d<f;d++)p[g++]=u[m++]}return new mn(p,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $t,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){const p=u[f],m=e(p,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,p=u.length;h<p;h++){const m=u[h];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let p=0,m=h.length;p<m;p++)f.push(h[p].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gm=new ot,hr=new Ec,Vo=new co,vm=new z,Go=new z,Wo=new z,$o=new z,Su=new z,Xo=new z,_m=new z,qo=new z;class _i extends At{constructor(e=new $t,n=new K_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Xo.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=o[l],h=s[l];f!==0&&(Su.fromBufferAttribute(h,e),a?Xo.addScaledVector(Su,f):Xo.addScaledVector(Su.sub(n),f))}n.add(Xo)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),hr.copy(e.ray).recast(e.near),!(Vo.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Vo,vm)===null||hr.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(gm.copy(s).invert(),hr.copy(e.ray).applyMatrix4(gm),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,hr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const v=p[g],d=a[v.materialIndex],y=Math.max(v.start,m.start),_=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let S=y,b=_;S<b;S+=3){const E=o.getX(S),C=o.getX(S+1),R=o.getX(S+2);r=Yo(this,d,e,i,u,f,h,E,C,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let v=g,d=x;v<d;v+=3){const y=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);r=Yo(this,a,e,i,u,f,h,y,_,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){const v=p[g],d=a[v.materialIndex],y=Math.max(v.start,m.start),_=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let S=y,b=_;S<b;S+=3){const E=S,C=S+1,R=S+2;r=Yo(this,d,e,i,u,f,h,E,C,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let v=g,d=x;v<d;v+=3){const y=v,_=v+1,S=v+2;r=Yo(this,a,e,i,u,f,h,y,_,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function xM(t,e,n,i,r,s,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ir,o),l===null)return null;qo.copy(o),qo.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(qo);return u<n.near||u>n.far?null:{distance:u,point:qo.clone(),object:t}}function Yo(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,Go),t.getVertexPosition(l,Wo),t.getVertexPosition(u,$o);const f=xM(t,e,n,i,Go,Wo,$o,_m);if(f){const h=new z;hn.getBarycoord(_m,Go,Wo,$o,h),r&&(f.uv=hn.getInterpolatedAttribute(r,o,l,u,h,new Be)),s&&(f.uv1=hn.getInterpolatedAttribute(s,o,l,u,h,new Be)),a&&(f.normal=hn.getInterpolatedAttribute(a,o,l,u,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const p={a:o,b:l,c:u,normal:new z,materialIndex:0};hn.getNormal(Go,Wo,$o,p.normal),f.face=p,f.barycoord=h}return f}class uo extends $t{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],f=[],h=[];let p=0,m=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2));function g(x,v,d,y,_,S,b,E,C,R,w){const M=S/C,L=b/R,B=S/2,P=b/2,W=E/2,U=C+1,j=R+1;let Y=0,D=0;const Z=new z;for(let H=0;H<j;H++){const te=H*L-P;for(let de=0;de<U;de++){const Oe=de*M-B;Z[x]=Oe*y,Z[v]=te*_,Z[d]=W,u.push(Z.x,Z.y,Z.z),Z[x]=0,Z[v]=0,Z[d]=E>0?1:-1,f.push(Z.x,Z.y,Z.z),h.push(de/C),h.push(1-H/R),Y+=1}}for(let H=0;H<R;H++)for(let te=0;te<C;te++){const de=p+te+U*H,Oe=p+te+U*(H+1),V=p+(te+1)+U*(H+1),ie=p+(te+1)+U*H;l.push(de,Oe,ie),l.push(Oe,V,ie),D+=6}o.addGroup(m,D,w),m+=D,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function qt(t){const e={};for(let n=0;n<t.length;n++){const i=js(t[n]);for(const r in i)e[r]=i[r]}return e}function yM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function J_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const SM={clone:js,merge:qt};var MM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends lr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MM,this.fragmentShader=EM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=yM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ex extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new z,xm=new Be,ym=new Be;class Tn extends ex{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ja*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,n){return this.getViewBounds(e,xm,ym),n.subVectors(ym,xm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bs*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Qr=-90,Jr=1;class wM extends At{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Tn(Qr,Jr,e,n);r.layers=this.layers,this.add(r);const s=new Tn(Qr,Jr,e,n);s.layers=this.layers,this.add(s);const a=new Tn(Qr,Jr,e,n);a.layers=this.layers,this.add(a);const o=new Tn(Qr,Jr,e,n);o.layers=this.layers,this.add(o);const l=new Tn(Qr,Jr,e,n);l.layers=this.layers,this.add(l);const u=new Tn(Qr,Jr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ec)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,f]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(h,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class tx extends Zt{constructor(e,n,i,r,s,a,o,l,u,f){e=e!==void 0?e:[],n=n!==void 0?n:Fs,super(e,n,i,r,s,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class TM extends Ir{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tx(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new uo(5,5,5),s=new rr({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Ji});s.uniforms.tEquirect.value=n;const a=new _i(r,s),o=n.minFilter;return n.minFilter===Ar&&(n.minFilter=Zn),new wM(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Mu=new z,AM=new z,bM=new Ue;class _r{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Mu.subVectors(i,n).cross(AM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Mu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||bM.getNormalMatrix(e),r=this.coplanarPoint(Mu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new co,Ko=new z;class wf{constructor(e=new _r,n=new _r,i=new _r,r=new _r,s=new _r,a=new _r){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=vi){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],m=r[8],g=r[9],x=r[10],v=r[11],d=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-s,p-u,v-m,S-d).normalize(),i[1].setComponents(l+s,p+u,v+m,S+d).normalize(),i[2].setComponents(l+a,p+f,v+g,S+y).normalize(),i[3].setComponents(l-a,p-f,v-g,S-y).normalize(),i[4].setComponents(l-o,p-h,v-x,S-_).normalize(),n===vi)i[5].setComponents(l+o,p+h,v+x,S+_).normalize();else if(n===ec)i[5].setComponents(o,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ko.x=r.normal.x>0?e.max.x:e.min.x,Ko.y=r.normal.y>0?e.max.y:e.min.y,Ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nx(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function CM(t){const e=new WeakMap;function n(o,l){const u=o.array,f=o.usage,h=u.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,u){const f=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,f);else{h.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<h.length;m++){const g=h[p],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let m=0,g=h.length;m<g;m++){const x=h[m];t.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}class wc extends $t{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,f=l+1,h=e/o,p=n/l,m=[],g=[],x=[],v=[];for(let d=0;d<f;d++){const y=d*p-a;for(let _=0;_<u;_++){const S=_*h-s;g.push(S,-y,0),x.push(0,0,1),v.push(_/o),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const _=y+u*d,S=y+u*(d+1),b=y+1+u*(d+1),E=y+1+u*d;m.push(_,S,E),m.push(S,b,E)}this.setIndex(m),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.widthSegments,e.heightSegments)}}var RM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NM=`#ifdef USE_ALPHAHASH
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
#endif`,PM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IM=`#ifdef USE_AOMAP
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
#endif`,kM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FM=`#ifdef USE_BATCHING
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
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HM=`#ifdef USE_IRIDESCENCE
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
#endif`,VM=`#ifdef USE_BUMPMAP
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
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,QM=`#define PI 3.141592653589793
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
} // validated`,JM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eE=`vec3 transformedNormal = objectNormal;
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
#endif`,tE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sE="gl_FragColor = linearToOutputTexel( gl_FragColor );",aE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oE=`#ifdef USE_ENVMAP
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
#endif`,lE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gE=`#ifdef USE_GRADIENTMAP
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
}`,vE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_E=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yE=`uniform bool receiveShadow;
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
#endif`,SE=`#ifdef USE_ENVMAP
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
#endif`,ME=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AE=`PhysicalMaterial material;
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
#endif`,bE=`struct PhysicalMaterial {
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
}`,CE=`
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
#endif`,RE=`#if defined( RE_IndirectDiffuse )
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
#endif`,NE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OE=`#if defined( USE_POINTS_UV )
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
#endif`,BE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GE=`#ifdef USE_MORPHTARGETS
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
#endif`,WE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ZE=`#ifdef USE_NORMALMAP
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
#endif`,QE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ew=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ow=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fw=`float getShadowMask() {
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
}`,pw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mw=`#ifdef USE_SKINNING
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
#endif`,gw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,_w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mw=`#ifdef USE_TRANSMISSION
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
#endif`,Ew=`#ifdef USE_TRANSMISSION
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
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rw=`uniform sampler2D t2D;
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
}`,Nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uw=`#include <common>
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
}`,Iw=`#if DEPTH_PACKING == 3200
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
}`,kw=`#define DISTANCE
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
}`,Fw=`#define DISTANCE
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
}`,Ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zw=`uniform float scale;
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
}`,jw=`uniform vec3 diffuse;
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
}`,Hw=`#include <common>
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Gw=`#define LAMBERT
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
}`,Ww=`#define LAMBERT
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
}`,$w=`#define MATCAP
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
}`,Xw=`#define MATCAP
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
}`,qw=`#define NORMAL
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
}`,Yw=`#define NORMAL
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
}`,Kw=`#define PHONG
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
}`,Zw=`#define PHONG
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
}`,Qw=`#define STANDARD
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
}`,Jw=`#define STANDARD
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
}`,eT=`#define TOON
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
}`,tT=`#define TOON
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
}`,nT=`uniform float size;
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
}`,iT=`uniform vec3 diffuse;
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
}`,rT=`#include <common>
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
}`,sT=`uniform vec3 color;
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
}`,aT=`uniform float rotation;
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
}`,oT=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:RM,alphahash_pars_fragment:NM,alphamap_fragment:PM,alphamap_pars_fragment:LM,alphatest_fragment:DM,alphatest_pars_fragment:UM,aomap_fragment:IM,aomap_pars_fragment:kM,batching_pars_vertex:FM,batching_vertex:OM,begin_vertex:BM,beginnormal_vertex:zM,bsdfs:jM,iridescence_fragment:HM,bumpmap_pars_fragment:VM,clipping_planes_fragment:GM,clipping_planes_pars_fragment:WM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:XM,color_fragment:qM,color_pars_fragment:YM,color_pars_vertex:KM,color_vertex:ZM,common:QM,cube_uv_reflection_fragment:JM,defaultnormal_vertex:eE,displacementmap_pars_vertex:tE,displacementmap_vertex:nE,emissivemap_fragment:iE,emissivemap_pars_fragment:rE,colorspace_fragment:sE,colorspace_pars_fragment:aE,envmap_fragment:oE,envmap_common_pars_fragment:lE,envmap_pars_fragment:cE,envmap_pars_vertex:uE,envmap_physical_pars_fragment:SE,envmap_vertex:dE,fog_vertex:hE,fog_pars_vertex:fE,fog_fragment:pE,fog_pars_fragment:mE,gradientmap_pars_fragment:gE,lightmap_pars_fragment:vE,lights_lambert_fragment:_E,lights_lambert_pars_fragment:xE,lights_pars_begin:yE,lights_toon_fragment:ME,lights_toon_pars_fragment:EE,lights_phong_fragment:wE,lights_phong_pars_fragment:TE,lights_physical_fragment:AE,lights_physical_pars_fragment:bE,lights_fragment_begin:CE,lights_fragment_maps:RE,lights_fragment_end:NE,logdepthbuf_fragment:PE,logdepthbuf_pars_fragment:LE,logdepthbuf_pars_vertex:DE,logdepthbuf_vertex:UE,map_fragment:IE,map_pars_fragment:kE,map_particle_fragment:FE,map_particle_pars_fragment:OE,metalnessmap_fragment:BE,metalnessmap_pars_fragment:zE,morphinstance_vertex:jE,morphcolor_vertex:HE,morphnormal_vertex:VE,morphtarget_pars_vertex:GE,morphtarget_vertex:WE,normal_fragment_begin:$E,normal_fragment_maps:XE,normal_pars_fragment:qE,normal_pars_vertex:YE,normal_vertex:KE,normalmap_pars_fragment:ZE,clearcoat_normal_fragment_begin:QE,clearcoat_normal_fragment_maps:JE,clearcoat_pars_fragment:ew,iridescence_pars_fragment:tw,opaque_fragment:nw,packing:iw,premultiplied_alpha_fragment:rw,project_vertex:sw,dithering_fragment:aw,dithering_pars_fragment:ow,roughnessmap_fragment:lw,roughnessmap_pars_fragment:cw,shadowmap_pars_fragment:uw,shadowmap_pars_vertex:dw,shadowmap_vertex:hw,shadowmask_pars_fragment:fw,skinbase_vertex:pw,skinning_pars_vertex:mw,skinning_vertex:gw,skinnormal_vertex:vw,specularmap_fragment:_w,specularmap_pars_fragment:xw,tonemapping_fragment:yw,tonemapping_pars_fragment:Sw,transmission_fragment:Mw,transmission_pars_fragment:Ew,uv_pars_fragment:ww,uv_pars_vertex:Tw,uv_vertex:Aw,worldpos_vertex:bw,background_vert:Cw,background_frag:Rw,backgroundCube_vert:Nw,backgroundCube_frag:Pw,cube_vert:Lw,cube_frag:Dw,depth_vert:Uw,depth_frag:Iw,distanceRGBA_vert:kw,distanceRGBA_frag:Fw,equirect_vert:Ow,equirect_frag:Bw,linedashed_vert:zw,linedashed_frag:jw,meshbasic_vert:Hw,meshbasic_frag:Vw,meshlambert_vert:Gw,meshlambert_frag:Ww,meshmatcap_vert:$w,meshmatcap_frag:Xw,meshnormal_vert:qw,meshnormal_frag:Yw,meshphong_vert:Kw,meshphong_frag:Zw,meshphysical_vert:Qw,meshphysical_frag:Jw,meshtoon_vert:eT,meshtoon_frag:tT,points_vert:nT,points_frag:iT,shadow_vert:rT,shadow_frag:sT,sprite_vert:aT,sprite_frag:oT},le={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Yn={basic:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:qt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:qt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:qt([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:qt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:qt([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:qt([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:qt([le.common,le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:qt([le.lights,le.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Yn.physical={uniforms:qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Zo={r:0,b:0,g:0},pr=new ti,lT=new ot;function cT(t,e,n,i,r,s,a){const o=new Fe(0);let l=s===!0?0:1,u,f,h=null,p=0,m=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?n:e).get(_)),_}function x(y){let _=!1;const S=g(y);S===null?d(o,l):S&&S.isColor&&(d(S,1),_=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===Sc)?(f===void 0&&(f=new _i(new uo(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:js(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),pr.copy(_.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(lT.makeRotationFromEuler(pr)),f.material.toneMapped=qe.getTransfer(S.colorSpace)!==it,(h!==S||p!==S.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,h=S,p=S.version,m=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new _i(new wc(2,2),new rr({name:"BackgroundMaterial",uniforms:js(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=qe.getTransfer(S.colorSpace)!==it,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||p!==S.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,h=S,p=S.version,m=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function d(y,_){y.getRGB(Zo,J_(t)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:x,addToRenderList:v}}function uT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(M,L,B,P,W){let U=!1;const j=h(P,B,L);s!==j&&(s=j,u(s.object)),U=m(M,P,B,W),U&&g(M,P,B,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(M,L,B,P),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function f(M){return t.deleteVertexArray(M)}function h(M,L,B){const P=B.wireframe===!0;let W=i[M.id];W===void 0&&(W={},i[M.id]=W);let U=W[L.id];U===void 0&&(U={},W[L.id]=U);let j=U[P];return j===void 0&&(j=p(l()),U[P]=j),j}function p(M){const L=[],B=[],P=[];for(let W=0;W<n;W++)L[W]=0,B[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:P,object:M,attributes:{},index:null}}function m(M,L,B,P){const W=s.attributes,U=L.attributes;let j=0;const Y=B.getAttributes();for(const D in Y)if(Y[D].location>=0){const H=W[D];let te=U[D];if(te===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),H===void 0||H.attribute!==te||te&&H.data!==te.data)return!0;j++}return s.attributesNum!==j||s.index!==P}function g(M,L,B,P){const W={},U=L.attributes;let j=0;const Y=B.getAttributes();for(const D in Y)if(Y[D].location>=0){let H=U[D];H===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));const te={};te.attribute=H,H&&H.data&&(te.data=H.data),W[D]=te,j++}s.attributes=W,s.attributesNum=j,s.index=P}function x(){const M=s.newAttributes;for(let L=0,B=M.length;L<B;L++)M[L]=0}function v(M){d(M,0)}function d(M,L){const B=s.newAttributes,P=s.enabledAttributes,W=s.attributeDivisors;B[M]=1,P[M]===0&&(t.enableVertexAttribArray(M),P[M]=1),W[M]!==L&&(t.vertexAttribDivisor(M,L),W[M]=L)}function y(){const M=s.newAttributes,L=s.enabledAttributes;for(let B=0,P=L.length;B<P;B++)L[B]!==M[B]&&(t.disableVertexAttribArray(B),L[B]=0)}function _(M,L,B,P,W,U,j){j===!0?t.vertexAttribIPointer(M,L,B,W,U):t.vertexAttribPointer(M,L,B,P,W,U)}function S(M,L,B,P){x();const W=P.attributes,U=B.getAttributes(),j=L.defaultAttributeValues;for(const Y in U){const D=U[Y];if(D.location>=0){let Z=W[Y];if(Z===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const H=Z.normalized,te=Z.itemSize,de=e.get(Z);if(de===void 0)continue;const Oe=de.buffer,V=de.type,ie=de.bytesPerElement,me=V===t.INT||V===t.UNSIGNED_INT||Z.gpuType===gf;if(Z.isInterleavedBufferAttribute){const oe=Z.data,Ce=oe.stride,Pe=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let ze=0;ze<D.locationSize;ze++)d(D.location+ze,oe.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<D.locationSize;ze++)v(D.location+ze);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let ze=0;ze<D.locationSize;ze++)_(D.location+ze,te/D.locationSize,V,H,Ce*ie,(Pe+te/D.locationSize*ze)*ie,me)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<D.locationSize;oe++)d(D.location+oe,Z.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<D.locationSize;oe++)v(D.location+oe);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let oe=0;oe<D.locationSize;oe++)_(D.location+oe,te/D.locationSize,V,H,te*ie,te/D.locationSize*oe*ie,me)}}else if(j!==void 0){const H=j[Y];if(H!==void 0)switch(H.length){case 2:t.vertexAttrib2fv(D.location,H);break;case 3:t.vertexAttrib3fv(D.location,H);break;case 4:t.vertexAttrib4fv(D.location,H);break;default:t.vertexAttrib1fv(D.location,H)}}}}y()}function b(){R();for(const M in i){const L=i[M];for(const B in L){const P=L[B];for(const W in P)f(P[W].object),delete P[W];delete L[B]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const B in L){const P=L[B];for(const W in P)f(P[W].object),delete P[W];delete L[B]}delete i[M.id]}function C(M){for(const L in i){const B=i[L];if(B[M.id]===void 0)continue;const P=B[M.id];for(const W in P)f(P[W].object),delete P[W];delete B[M.id]}}function R(){w(),a=!0,s!==r&&(s=r,u(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:v,disableUnusedAttributes:y}}function dT(t,e,n){let i;function r(u){i=u}function s(u,f){t.drawArrays(i,u,f),n.update(f,i,1)}function a(u,f,h){h!==0&&(t.drawArraysInstanced(i,u,f,h),n.update(f,i,h))}function o(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=f[g];n.update(m,i,1)}function l(u,f,h,p){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)a(u[g],f[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,u,0,f,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x]*p[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==jn&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ai&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gi&&!R)}function l(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:b,maxSamples:E}}function fT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new _r,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||r;return r=p,i=h.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){n=f(h,p,0)},this.setState=function(h,p,m){const g=h.clippingPlanes,x=h.clipIntersection,v=h.clipShadows,d=t.get(h);if(!r||g===null||g.length===0||s&&!v)s?f(null):u();else{const y=s?0:i,_=y*4;let S=d.clippingState||null;l.value=S,S=f(g,p,_,m);for(let b=0;b!==_;++b)S[b]=n[b];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,p,m,g){const x=h!==null?h.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const d=m+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<d)&&(v=new Float32Array(d));for(let _=0,S=m;_!==x;++_,S+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function pT(t){let e=new WeakMap;function n(a,o){return o===Bd?a.mapping=Fs:o===zd&&(a.mapping=Os),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bd||o===zd)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const u=new TM(l.height);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class ix extends ex{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const _s=4,Sm=[.125,.215,.35,.446,.526,.582],Sr=20,Eu=new ix,Mm=new Fe;let wu=null,Tu=0,Au=0,bu=!1;const xr=(1+Math.sqrt(5))/2,es=1/xr,Em=[new z(-xr,es,0),new z(xr,es,0),new z(-es,0,xr),new z(es,0,xr),new z(0,xr,-es),new z(0,xr,es),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class wm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Tu,Au),this._renderer.xr.enabled=bu,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:ao,format:jn,colorSpace:$s,depthBuffer:!1},r=Tm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mT(s)),this._blurMaterial=gT(s,e,n)}return r}_compileMaterial(e){const n=new _i(this._lodPlanes[0],e);this._renderer.compile(n,Eu)}_sceneToCubeUV(e,n,i,r){const o=new Tn(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Mm),f.toneMapping=er,f.autoClear=!1;const m=new K_({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new _i(new uo,m);let x=!1;const v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,x=!0):(m.color.copy(Mm),x=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(u[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,u[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,u[d]));const _=this._cubeSize;Qo(r,y*_,d>2?_:0,_,_),f.setRenderTarget(r),x&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Fs||e.mapping===Os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new _i(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Qo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Eu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Em[(r-s-1)%Em.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new _i(this._lodPlanes[r],u),p=u.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Sr-1),x=s/g,v=isFinite(s)?1+Math.floor(f*x):Sr;v>Sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Sr}`);const d=[];let y=0;for(let C=0;C<Sr;++C){const R=C/x,w=Math.exp(-R*R/2);d.push(w),C===0?y+=w:C<v&&(y+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;const S=this._sizeLods[r],b=3*S*(r>_-_s?r-_+_s:0),E=4*(this._cubeSize-S);Qo(n,b,E,3*S,2*S),l.setRenderTarget(n),l.render(h,Eu)}}function mT(t){const e=[],n=[],i=[];let r=t;const s=t-_s+1+Sm.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-_s?l=Sm[a-t+_s-1]:a===0&&(l=0),i.push(l);const u=1/(o-2),f=-u,h=1+u,p=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,g=6,x=3,v=2,d=1,y=new Float32Array(x*g*m),_=new Float32Array(v*g*m),S=new Float32Array(d*g*m);for(let E=0;E<m;E++){const C=E%3*2/3-1,R=E>2?0:-1,w=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(w,x*g*E),_.set(p,v*g*E);const M=[E,E,E,E,E,E];S.set(M,d*g*E)}const b=new $t;b.setAttribute("position",new mn(y,x)),b.setAttribute("uv",new mn(_,v)),b.setAttribute("faceIndex",new mn(S,d)),e.push(b),r>_s&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Tm(t,e,n){const i=new Ir(t,e,n);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function gT(t,e,n){const i=new Float32Array(Sr),r=new z(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Am(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function bm(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Tf(){return`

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
	`}function vT(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,u=l===Bd||l===zd,f=l===Fs||l===Os;if(u||f){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new wm(t)),h=u?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return u&&m&&m.height>0||f&&m&&r(m)?(n===null&&(n=new wm(t)),h=u?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function _T(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&xa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function xT(t,e,n,i){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let v=0,d=x.length;v<d;v++)e.remove(x[v])}p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,n.memory.geometries++),p}function l(h){const p=h.attributes;for(const g in p)e.update(p[g],t.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const x=m[g];for(let v=0,d=x.length;v<d;v++)e.update(x[v],t.ARRAY_BUFFER)}}function u(h){const p=[],m=h.index,g=h.attributes.position;let x=0;if(m!==null){const y=m.array;x=m.version;for(let _=0,S=y.length;_<S;_+=3){const b=y[_+0],E=y[_+1],C=y[_+2];p.push(b,E,E,C,C,b)}}else if(g!==void 0){const y=g.array;x=g.version;for(let _=0,S=y.length/3-1;_<S;_+=3){const b=_+0,E=_+1,C=_+2;p.push(b,E,E,C,C,b)}}else return;const v=new($_(p)?Q_:Z_)(p,1);v.version=x;const d=s.get(h);d&&e.remove(d),s.set(h,v)}function f(h){const p=s.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function yT(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){t.drawElements(i,m,s,p*a),n.update(m,i,1)}function u(p,m,g){g!==0&&(t.drawElementsInstanced(i,m,s,p*a,g),n.update(m,i,g))}function f(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,g);let v=0;for(let d=0;d<g;d++)v+=m[d];n.update(v,i,1)}function h(p,m,g,x){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let d=0;d<p.length;d++)u(p[d]/a,m[d],x[d]);else{v.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];n.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function ST(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function MT(t,e,n){const i=new WeakMap,r=new yt;function s(a,o,l){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let S=o.attributes.position.count*_,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*b*4*h),C=new q_(E,S,b,h);C.type=gi,C.needsUpdate=!0;const R=_*4;for(let M=0;M<h;M++){const L=v[M],B=d[M],P=y[M],W=S*b*4*M;for(let U=0;U<L.count;U++){const j=U*R;m===!0&&(r.fromBufferAttribute(L,U),E[W+j+0]=r.x,E[W+j+1]=r.y,E[W+j+2]=r.z,E[W+j+3]=0),g===!0&&(r.fromBufferAttribute(B,U),E[W+j+4]=r.x,E[W+j+5]=r.y,E[W+j+6]=r.z,E[W+j+7]=0),x===!0&&(r.fromBufferAttribute(P,U),E[W+j+8]=r.x,E[W+j+9]=r.y,E[W+j+10]=r.z,E[W+j+11]=P.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new Be(S,b)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let x=0;x<u.length;x++)m+=u[x];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function ET(t,e,n,i){let r=new WeakMap;function s(l){const u=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}class rx extends Zt{constructor(e,n,i,r,s,a,o,l,u,f=As){if(f!==As&&f!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===As&&(i=Ur),i===void 0&&f===zs&&(i=Bs),super(null,r,s,a,o,l,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const sx=new Zt,Cm=new rx(1,1),ax=new q_,ox=new cM,lx=new tx,Rm=[],Nm=[],Pm=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function Xs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Rm[r];if(s===void 0&&(s=new Float32Array(r),Rm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Rt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Nt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Tc(t,e){let n=Nm[e];n===void 0&&(n=new Int32Array(e),Nm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function wT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2fv(this.addr,e),Nt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Rt(n,e))return;t.uniform3fv(this.addr,e),Nt(n,e)}}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4fv(this.addr,e),Nt(n,e)}}function CT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;Dm.set(i),t.uniformMatrix2fv(this.addr,!1,Dm),Nt(n,i)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;Lm.set(i),t.uniformMatrix3fv(this.addr,!1,Lm),Nt(n,i)}}function NT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Nt(n,e)}else{if(Rt(n,i))return;Pm.set(i),t.uniformMatrix4fv(this.addr,!1,Pm),Nt(n,i)}}function PT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function LT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2iv(this.addr,e),Nt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3iv(this.addr,e),Nt(n,e)}}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4iv(this.addr,e),Nt(n,e)}}function IT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function kT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2uiv(this.addr,e),Nt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3uiv(this.addr,e),Nt(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4uiv(this.addr,e),Nt(n,e)}}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Cm.compareFunction=W_,s=Cm):s=sx,n.setTexture2D(e||s,r)}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ox,r)}function jT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||lx,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ax,r)}function VT(t){switch(t){case 5126:return wT;case 35664:return TT;case 35665:return AT;case 35666:return bT;case 35674:return CT;case 35675:return RT;case 35676:return NT;case 5124:case 35670:return PT;case 35667:case 35671:return LT;case 35668:case 35672:return DT;case 35669:case 35673:return UT;case 5125:return IT;case 36294:return kT;case 36295:return FT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return HT}}function GT(t,e){t.uniform1fv(this.addr,e)}function WT(t,e){const n=Xs(e,this.size,2);t.uniform2fv(this.addr,n)}function $T(t,e){const n=Xs(e,this.size,3);t.uniform3fv(this.addr,n)}function XT(t,e){const n=Xs(e,this.size,4);t.uniform4fv(this.addr,n)}function qT(t,e){const n=Xs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function YT(t,e){const n=Xs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function KT(t,e){const n=Xs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ZT(t,e){t.uniform1iv(this.addr,e)}function QT(t,e){t.uniform2iv(this.addr,e)}function JT(t,e){t.uniform3iv(this.addr,e)}function e1(t,e){t.uniform4iv(this.addr,e)}function t1(t,e){t.uniform1uiv(this.addr,e)}function n1(t,e){t.uniform2uiv(this.addr,e)}function i1(t,e){t.uniform3uiv(this.addr,e)}function r1(t,e){t.uniform4uiv(this.addr,e)}function s1(t,e,n){const i=this.cache,r=e.length,s=Tc(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||sx,s[a])}function a1(t,e,n){const i=this.cache,r=e.length,s=Tc(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||ox,s[a])}function o1(t,e,n){const i=this.cache,r=e.length,s=Tc(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||lx,s[a])}function l1(t,e,n){const i=this.cache,r=e.length,s=Tc(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||ax,s[a])}function c1(t){switch(t){case 5126:return GT;case 35664:return WT;case 35665:return $T;case 35666:return XT;case 35674:return qT;case 35675:return YT;case 35676:return KT;case 5124:case 35670:return ZT;case 35667:case 35671:return QT;case 35668:case 35672:return JT;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}class u1{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VT(n.type)}}class d1{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=c1(n.type)}}class h1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Cu=/(\w+)(\])?(\[|\.)?/g;function Um(t,e){t.seq.push(e),t.map[e.id]=e}function f1(t,e,n){const i=t.name,r=i.length;for(Cu.lastIndex=0;;){const s=Cu.exec(i),a=Cu.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){Um(n,u===void 0?new u1(o,t,e):new d1(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new h1(o),Um(n,h)),n=h}}}class Cl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);f1(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Im(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const p1=37297;let m1=0;function g1(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const km=new Ue;function v1(t){qe._getMatrix(km,qe.workingColorSpace,t);const e=`mat3( ${km.elements.map(n=>n.toFixed(4))} )`;switch(qe.getTransfer(t)){case Mc:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Fm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+g1(t.getShaderSource(e),a)}else return r}function _1(t,e){const n=v1(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function x1(t,e){let n;switch(e){case SS:n="Linear";break;case MS:n="Reinhard";break;case ES:n="Cineon";break;case wS:n="ACESFilmic";break;case AS:n="AgX";break;case bS:n="Neutral";break;case TS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Jo=new z;function y1(){qe.getLuminanceCoefficients(Jo);const t=Jo.x.toFixed(4),e=Jo.y.toFixed(4),n=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function M1(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function E1(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ya(t){return t!==""}function Om(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(t){return t.replace(w1,A1)}const T1=new Map;function A1(t,e){let n=ke[e];if(n===void 0){const i=T1.get(e);if(i!==void 0)n=ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gh(n)}const b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(t){return t.replace(b1,C1)}function C1(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R1(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===P_?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===eS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function N1(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function L1(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case L_:e="ENVMAP_BLENDING_MULTIPLY";break;case xS:e="ENVMAP_BLENDING_MIX";break;case yS:e="ENVMAP_BLENDING_ADD";break}return e}function D1(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function U1(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=R1(n),u=N1(n),f=P1(n),h=L1(n),p=D1(n),m=S1(n),g=M1(s),x=r.createProgram();let v,d,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ya).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ya).join(`
`),d.length>0&&(d+=`
`)):(v=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),d=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==er?"#define TONE_MAPPING":"",n.toneMapping!==er?ke.tonemapping_pars_fragment:"",n.toneMapping!==er?x1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,_1("linearToOutputTexel",n.outputColorSpace),y1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ya).join(`
`)),a=gh(a),a=Om(a,n),a=Bm(a,n),o=gh(o),o=Om(o,n),o=Bm(o,n),a=zm(a),o=zm(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",n.glslVersion===Jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=y+v+a,S=y+d+o,b=Im(r,r.VERTEX_SHADER,_),E=Im(r,r.FRAGMENT_SHADER,S);r.attachShader(x,b),r.attachShader(x,E),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(L){if(t.debug.checkShaderErrors){const B=r.getProgramInfoLog(x).trim(),P=r.getShaderInfoLog(b).trim(),W=r.getShaderInfoLog(E).trim();let U=!0,j=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,b,E);else{const Y=Fm(r,b,"vertex"),D=Fm(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Y+`
`+D)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||W==="")&&(j=!1);j&&(L.diagnostics={runnable:U,programLog:B,vertexShader:{log:P,prefix:v},fragmentShader:{log:W,prefix:d}})}r.deleteShader(b),r.deleteShader(E),R=new Cl(r,x),w=E1(r,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,p1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}let I1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new F1(e),n.set(e,i)),i}}class F1{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}}function O1(t,e,n,i,r,s,a){const o=new Ef,l=new k1,u=new Set,f=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function v(w,M,L,B,P){const W=B.fog,U=P.geometry,j=w.isMeshStandardMaterial?B.environment:null,Y=(w.isMeshStandardMaterial?n:e).get(w.envMap||j),D=Y&&Y.mapping===Sc?Y.image.height:null,Z=g[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,te=H!==void 0?H.length:0;let de=0;U.morphAttributes.position!==void 0&&(de=1),U.morphAttributes.normal!==void 0&&(de=2),U.morphAttributes.color!==void 0&&(de=3);let Oe,V,ie,me;if(Z){const et=Yn[Z];Oe=et.vertexShader,V=et.fragmentShader}else Oe=w.vertexShader,V=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),me=l.getFragmentShaderID(w);const oe=t.getRenderTarget(),Ce=t.state.buffers.depth.getReversed(),Pe=P.isInstancedMesh===!0,ze=P.isBatchedMesh===!0,pt=!!w.map,$e=!!w.matcap,Mt=!!Y,O=!!w.aoMap,xn=!!w.lightMap,He=!!w.bumpMap,Ve=!!w.normalMap,Ae=!!w.displacementMap,lt=!!w.emissiveMap,Te=!!w.metalnessMap,N=!!w.roughnessMap,T=w.anisotropy>0,G=w.clearcoat>0,J=w.dispersion>0,ne=w.iridescence>0,Q=w.sheen>0,Ee=w.transmission>0,ue=T&&!!w.anisotropyMap,ve=G&&!!w.clearcoatMap,Xe=G&&!!w.clearcoatNormalMap,se=G&&!!w.clearcoatRoughnessMap,_e=ne&&!!w.iridescenceMap,be=ne&&!!w.iridescenceThicknessMap,Re=Q&&!!w.sheenColorMap,xe=Q&&!!w.sheenRoughnessMap,Ge=!!w.specularMap,Ie=!!w.specularColorMap,rt=!!w.specularIntensityMap,I=Ee&&!!w.transmissionMap,ce=Ee&&!!w.thicknessMap,K=!!w.gradientMap,ee=!!w.alphaMap,pe=w.alphaTest>0,he=!!w.alphaHash,Le=!!w.extensions;let _t=er;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_t=t.toneMapping);const Ot={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Oe,fragmentShader:V,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:me,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:ze,batchingColor:ze&&P._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&P.instanceColor!==null,instancingMorph:Pe&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:$s,alphaToCoverage:!!w.alphaToCoverage,map:pt,matcap:$e,envMap:Mt,envMapMode:Mt&&Y.mapping,envMapCubeUVHeight:D,aoMap:O,lightMap:xn,bumpMap:He,normalMap:Ve,displacementMap:p&&Ae,emissiveMap:lt,normalMapObjectSpace:Ve&&w.normalMapType===PS,normalMapTangentSpace:Ve&&w.normalMapType===G_,metalnessMap:Te,roughnessMap:N,anisotropy:T,anisotropyMap:ue,clearcoat:G,clearcoatMap:ve,clearcoatNormalMap:Xe,clearcoatRoughnessMap:se,dispersion:J,iridescence:ne,iridescenceMap:_e,iridescenceThicknessMap:be,sheen:Q,sheenColorMap:Re,sheenRoughnessMap:xe,specularMap:Ge,specularColorMap:Ie,specularIntensityMap:rt,transmission:Ee,transmissionMap:I,thicknessMap:ce,gradientMap:K,opaque:w.transparent===!1&&w.blending===Ts&&w.alphaToCoverage===!1,alphaMap:ee,alphaTest:pe,alphaHash:he,combine:w.combine,mapUv:pt&&x(w.map.channel),aoMapUv:O&&x(w.aoMap.channel),lightMapUv:xn&&x(w.lightMap.channel),bumpMapUv:He&&x(w.bumpMap.channel),normalMapUv:Ve&&x(w.normalMap.channel),displacementMapUv:Ae&&x(w.displacementMap.channel),emissiveMapUv:lt&&x(w.emissiveMap.channel),metalnessMapUv:Te&&x(w.metalnessMap.channel),roughnessMapUv:N&&x(w.roughnessMap.channel),anisotropyMapUv:ue&&x(w.anisotropyMap.channel),clearcoatMapUv:ve&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(w.sheenRoughnessMap.channel),specularMapUv:Ge&&x(w.specularMap.channel),specularColorMapUv:Ie&&x(w.specularColorMap.channel),specularIntensityMapUv:rt&&x(w.specularIntensityMap.channel),transmissionMapUv:I&&x(w.transmissionMap.channel),thicknessMapUv:ce&&x(w.thicknessMap.channel),alphaMapUv:ee&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ve||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(pt||ee),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:pt&&w.map.isVideoTexture===!0&&qe.getTransfer(w.map.colorSpace)===it,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&qe.getTransfer(w.emissiveMap.colorSpace)===it,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===hi,flipSided:w.side===on,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ot.vertexUv1s=u.has(1),Ot.vertexUv2s=u.has(2),Ot.vertexUv3s=u.has(3),u.clear(),Ot}function d(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(t.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){const M=g[w.type];let L;if(M){const B=Yn[M];L=SM.clone(B.uniforms)}else L=w.uniforms;return L}function b(w,M){let L;for(let B=0,P=f.length;B<P;B++){const W=f[B];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new U1(t,M,w,s),f.push(L)),L}function E(w){if(--w.usedTimes===0){const M=f.indexOf(w);f[M]=f[f.length-1],f.pop(),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:v,getProgramCacheKey:d,getUniforms:S,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:f,dispose:R}}function B1(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function z1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Hm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Vm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h,p,m,g,x,v){let d=t[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:v},t[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=v),e++,d}function o(h,p,m,g,x,v){const d=a(h,p,m,g,x,v);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):n.push(d)}function l(h,p,m,g,x,v){const d=a(h,p,m,g,x,v);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):n.unshift(d)}function u(h,p){n.length>1&&n.sort(h||z1),i.length>1&&i.sort(p||Hm),r.length>1&&r.sort(p||Hm)}function f(){for(let h=e,p=t.length;h<p;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:u}}function j1(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Vm,t.set(i,[a])):r>=s.length?(a=new Vm,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function H1(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new z,color:new Fe};break;case"SpotLight":n={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function V1(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let G1=0;function W1(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function $1(t){const e=new H1,n=V1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new ot,a=new ot;function o(u){let f=0,h=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,x=0,v=0,d=0,y=0,_=0,S=0,b=0,E=0,C=0;u.sort(W1);for(let w=0,M=u.length;w<M;w++){const L=u[w],B=L.color,P=L.intensity,W=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*P,h+=B.g*P,p+=B.b*P;else if(L.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(L.sh.coefficients[j],P);C++}else if(L.isDirectionalLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,D=n.get(L);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=L.shadow.matrix,y++}i.directional[m]=j,m++}else if(L.isSpotLight){const j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(B).multiplyScalar(P),j.distance=W,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[x]=j;const Y=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,Y.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=Y.matrix,L.castShadow){const D=n.get(L);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=U,S++}x++}else if(L.isRectAreaLight){const j=e.get(L);j.color.copy(B).multiplyScalar(P),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=j,v++}else if(L.isPointLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const Y=L.shadow,D=n.get(L);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,D.shadowCameraNear=Y.camera.near,D.shadowCameraFar=Y.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=j,g++}else if(L.isHemisphereLight){const j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(P),j.groundColor.copy(L.groundColor).multiplyScalar(P),i.hemi[d]=j,d++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=p;const R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==v||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==S||R.numSpotMaps!==b||R.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=v,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=v,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=S,R.numSpotMaps=b,R.numLightProbes=C,i.version=G1++)}function l(u,f){let h=0,p=0,m=0,g=0,x=0;const v=f.matrixWorldInverse;for(let d=0,y=u.length;d<y;d++){const _=u[d];if(_.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),h++}else if(_.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),m++}else if(_.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),a.identity(),s.copy(_.matrixWorld),s.premultiply(v),a.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:i}}function Gm(t){const e=new $1(t),n=[],i=[];function r(f){u.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function X1(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Gm(t),e.set(r,[o])):s>=a.length?(o=new Gm(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}class q1 extends lr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=RS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Y1 extends lr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function Q1(t,e,n){let i=new wf;const r=new Be,s=new Be,a=new yt,o=new q1({depthPacking:NS}),l=new Y1,u={},f=n.maxTextureSize,h={[ir]:on,[on]:ir,[hi]:hi},p=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:K1,fragmentShader:Z1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _i(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=P_;let d=this.type;this.render=function(E,C,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;const w=t.getRenderTarget(),M=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),B=t.state;B.setBlending(Ji),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const P=d!==ci&&this.type===ci,W=d===ci&&this.type!==ci;for(let U=0,j=E.length;U<j;U++){const Y=E[U],D=Y.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const Z=D.getFrameExtents();if(r.multiply(Z),s.copy(D.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Z.x),r.x=s.x*Z.x,D.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Z.y),r.y=s.y*Z.y,D.mapSize.y=s.y)),D.map===null||P===!0||W===!0){const te=this.type!==ci?{minFilter:Gn,magFilter:Gn}:{};D.map!==null&&D.map.dispose(),D.map=new Ir(r.x,r.y,te),D.map.texture.name=Y.name+".shadowMap",D.camera.updateProjectionMatrix()}t.setRenderTarget(D.map),t.clear();const H=D.getViewportCount();for(let te=0;te<H;te++){const de=D.getViewport(te);a.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),B.viewport(a),D.updateMatrices(Y,te),i=D.getFrustum(),S(C,R,D.camera,Y,this.type)}D.isPointLightShadow!==!0&&this.type===ci&&y(D,R),D.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(w,M,L)};function y(E,C){const R=e.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ir(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(C,null,R,p,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(C,null,R,m,x,null)}function _(E,C,R,w){let M=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=M.uuid,P=C.uuid;let W=u[B];W===void 0&&(W={},u[B]=W);let U=W[P];U===void 0&&(U=M.clone(),W[P]=U,C.addEventListener("dispose",b)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,w===ci?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=t.properties.get(M);B.light=R}return M}function S(E,C,R,w,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const P=e.update(E),W=E.material;if(Array.isArray(W)){const U=P.groups;for(let j=0,Y=U.length;j<Y;j++){const D=U[j],Z=W[D.materialIndex];if(Z&&Z.visible){const H=_(E,Z,w,M);E.onBeforeShadow(t,E,C,R,P,H,D),t.renderBufferDirect(R,null,P,H,E,D),E.onAfterShadow(t,E,C,R,P,H,D)}}}else if(W.visible){const U=_(E,W,w,M);E.onBeforeShadow(t,E,C,R,P,U,null),t.renderBufferDirect(R,null,P,U,E,null),E.onAfterShadow(t,E,C,R,P,U,null)}}const B=E.children;for(let P=0,W=B.length;P<W;P++)S(B[P],C,R,w,M)}function b(E){E.target.removeEventListener("dispose",b);for(const R in u){const w=u[R],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const J1={[Ld]:Dd,[Ud]:Fd,[Id]:Od,[ks]:kd,[Dd]:Ld,[Fd]:Ud,[Od]:Id,[kd]:ks};function eA(t,e){function n(){let I=!1;const ce=new yt;let K=null;const ee=new yt(0,0,0,0);return{setMask:function(pe){K!==pe&&!I&&(t.colorMask(pe,pe,pe,pe),K=pe)},setLocked:function(pe){I=pe},setClear:function(pe,he,Le,_t,Ot){Ot===!0&&(pe*=_t,he*=_t,Le*=_t),ce.set(pe,he,Le,_t),ee.equals(ce)===!1&&(t.clearColor(pe,he,Le,_t),ee.copy(ce))},reset:function(){I=!1,K=null,ee.set(-1,0,0,0)}}}function i(){let I=!1,ce=!1,K=null,ee=null,pe=null;return{setReversed:function(he){if(ce!==he){const Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const _t=pe;pe=null,this.setClear(_t)}ce=he},getReversed:function(){return ce},setTest:function(he){he?oe(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(he){K!==he&&!I&&(t.depthMask(he),K=he)},setFunc:function(he){if(ce&&(he=J1[he]),ee!==he){switch(he){case Ld:t.depthFunc(t.NEVER);break;case Dd:t.depthFunc(t.ALWAYS);break;case Ud:t.depthFunc(t.LESS);break;case ks:t.depthFunc(t.LEQUAL);break;case Id:t.depthFunc(t.EQUAL);break;case kd:t.depthFunc(t.GEQUAL);break;case Fd:t.depthFunc(t.GREATER);break;case Od:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ee=he}},setLocked:function(he){I=he},setClear:function(he){pe!==he&&(ce&&(he=1-he),t.clearDepth(he),pe=he)},reset:function(){I=!1,K=null,ee=null,pe=null,ce=!1}}}function r(){let I=!1,ce=null,K=null,ee=null,pe=null,he=null,Le=null,_t=null,Ot=null;return{setTest:function(et){I||(et?oe(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(et){ce!==et&&!I&&(t.stencilMask(et),ce=et)},setFunc:function(et,Pn,ni){(K!==et||ee!==Pn||pe!==ni)&&(t.stencilFunc(et,Pn,ni),K=et,ee=Pn,pe=ni)},setOp:function(et,Pn,ni){(he!==et||Le!==Pn||_t!==ni)&&(t.stencilOp(et,Pn,ni),he=et,Le=Pn,_t=ni)},setLocked:function(et){I=et},setClear:function(et){Ot!==et&&(t.clearStencil(et),Ot=et)},reset:function(){I=!1,ce=null,K=null,ee=null,pe=null,he=null,Le=null,_t=null,Ot=null}}}const s=new n,a=new i,o=new r,l=new WeakMap,u=new WeakMap;let f={},h={},p=new WeakMap,m=[],g=null,x=!1,v=null,d=null,y=null,_=null,S=null,b=null,E=null,C=new Fe(0,0,0),R=0,w=!1,M=null,L=null,B=null,P=null,W=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Y=0;const D=t.getParameter(t.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),j=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),j=Y>=2);let Z=null,H={};const te=t.getParameter(t.SCISSOR_BOX),de=t.getParameter(t.VIEWPORT),Oe=new yt().fromArray(te),V=new yt().fromArray(de);function ie(I,ce,K,ee){const pe=new Uint8Array(4),he=t.createTexture();t.bindTexture(I,he),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Le=0;Le<K;Le++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(ce,0,t.RGBA,1,1,ee,0,t.RGBA,t.UNSIGNED_BYTE,pe):t.texImage2D(ce+Le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,pe);return he}const me={};me[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(t.DEPTH_TEST),a.setFunc(ks),He(!1),Ve(qp),oe(t.CULL_FACE),O(Ji);function oe(I){f[I]!==!0&&(t.enable(I),f[I]=!0)}function Ce(I){f[I]!==!1&&(t.disable(I),f[I]=!1)}function Pe(I,ce){return h[I]!==ce?(t.bindFramebuffer(I,ce),h[I]=ce,I===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ce),I===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ce),!0):!1}function ze(I,ce){let K=m,ee=!1;if(I){K=p.get(ce),K===void 0&&(K=[],p.set(ce,K));const pe=I.textures;if(K.length!==pe.length||K[0]!==t.COLOR_ATTACHMENT0){for(let he=0,Le=pe.length;he<Le;he++)K[he]=t.COLOR_ATTACHMENT0+he;K.length=pe.length,ee=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,ee=!0);ee&&t.drawBuffers(K)}function pt(I){return g!==I?(t.useProgram(I),g=I,!0):!1}const $e={[yr]:t.FUNC_ADD,[nS]:t.FUNC_SUBTRACT,[iS]:t.FUNC_REVERSE_SUBTRACT};$e[rS]=t.MIN,$e[sS]=t.MAX;const Mt={[aS]:t.ZERO,[oS]:t.ONE,[lS]:t.SRC_COLOR,[Nd]:t.SRC_ALPHA,[pS]:t.SRC_ALPHA_SATURATE,[hS]:t.DST_COLOR,[uS]:t.DST_ALPHA,[cS]:t.ONE_MINUS_SRC_COLOR,[Pd]:t.ONE_MINUS_SRC_ALPHA,[fS]:t.ONE_MINUS_DST_COLOR,[dS]:t.ONE_MINUS_DST_ALPHA,[mS]:t.CONSTANT_COLOR,[gS]:t.ONE_MINUS_CONSTANT_COLOR,[vS]:t.CONSTANT_ALPHA,[_S]:t.ONE_MINUS_CONSTANT_ALPHA};function O(I,ce,K,ee,pe,he,Le,_t,Ot,et){if(I===Ji){x===!0&&(Ce(t.BLEND),x=!1);return}if(x===!1&&(oe(t.BLEND),x=!0),I!==tS){if(I!==v||et!==w){if((d!==yr||S!==yr)&&(t.blendEquation(t.FUNC_ADD),d=yr,S=yr),et)switch(I){case Ts:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yp:t.blendFunc(t.ONE,t.ONE);break;case Kp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ts:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Kp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,_=null,b=null,E=null,C.set(0,0,0),R=0,v=I,w=et}return}pe=pe||ce,he=he||K,Le=Le||ee,(ce!==d||pe!==S)&&(t.blendEquationSeparate($e[ce],$e[pe]),d=ce,S=pe),(K!==y||ee!==_||he!==b||Le!==E)&&(t.blendFuncSeparate(Mt[K],Mt[ee],Mt[he],Mt[Le]),y=K,_=ee,b=he,E=Le),(_t.equals(C)===!1||Ot!==R)&&(t.blendColor(_t.r,_t.g,_t.b,Ot),C.copy(_t),R=Ot),v=I,w=!1}function xn(I,ce){I.side===hi?Ce(t.CULL_FACE):oe(t.CULL_FACE);let K=I.side===on;ce&&(K=!K),He(K),I.blending===Ts&&I.transparent===!1?O(Ji):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const ee=I.stencilWrite;o.setTest(ee),ee&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),lt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function He(I){M!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),M=I)}function Ve(I){I!==Qy?(oe(t.CULL_FACE),I!==L&&(I===qp?t.cullFace(t.BACK):I===Jy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),L=I}function Ae(I){I!==B&&(j&&t.lineWidth(I),B=I)}function lt(I,ce,K){I?(oe(t.POLYGON_OFFSET_FILL),(P!==ce||W!==K)&&(t.polygonOffset(ce,K),P=ce,W=K)):Ce(t.POLYGON_OFFSET_FILL)}function Te(I){I?oe(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function N(I){I===void 0&&(I=t.TEXTURE0+U-1),Z!==I&&(t.activeTexture(I),Z=I)}function T(I,ce,K){K===void 0&&(Z===null?K=t.TEXTURE0+U-1:K=Z);let ee=H[K];ee===void 0&&(ee={type:void 0,texture:void 0},H[K]=ee),(ee.type!==I||ee.texture!==ce)&&(Z!==K&&(t.activeTexture(K),Z=K),t.bindTexture(I,ce||me[I]),ee.type=I,ee.texture=ce)}function G(){const I=H[Z];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{t.compressedTexImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{t.compressedTexImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{t.texSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{t.texStorage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{t.texStorage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{t.texImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{t.texImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(I){Oe.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),Oe.copy(I))}function xe(I){V.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),V.copy(I))}function Ge(I,ce){let K=u.get(ce);K===void 0&&(K=new WeakMap,u.set(ce,K));let ee=K.get(I);ee===void 0&&(ee=t.getUniformBlockIndex(ce,I.name),K.set(I,ee))}function Ie(I,ce){const ee=u.get(ce).get(I);l.get(ce)!==ee&&(t.uniformBlockBinding(ce,ee,I.__bindingPointIndex),l.set(ce,ee))}function rt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Z=null,H={},h={},p=new WeakMap,m=[],g=null,x=!1,v=null,d=null,y=null,_=null,S=null,b=null,E=null,C=new Fe(0,0,0),R=0,w=!1,M=null,L=null,B=null,P=null,W=null,Oe.set(0,0,t.canvas.width,t.canvas.height),V.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:Pe,drawBuffers:ze,useProgram:pt,setBlending:O,setMaterial:xn,setFlipSided:He,setCullFace:Ve,setLineWidth:Ae,setPolygonOffset:lt,setScissorTest:Te,activeTexture:N,bindTexture:T,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:ne,texImage2D:_e,texImage3D:be,updateUBOMapping:Ge,uniformBlockBinding:Ie,texStorage2D:Xe,texStorage3D:se,texSubImage2D:Q,texSubImage3D:Ee,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:Re,viewport:xe,reset:rt}}function Wm(t,e,n,i){const r=tA(i);switch(n){case F_:return t*e;case B_:return t*e;case z_:return t*e*2;case j_:return t*e/r.components*r.byteLength;case xf:return t*e/r.components*r.byteLength;case H_:return t*e*2/r.components*r.byteLength;case yf:return t*e*2/r.components*r.byteLength;case O_:return t*e*3/r.components*r.byteLength;case jn:return t*e*4/r.components*r.byteLength;case Sf:return t*e*4/r.components*r.byteLength;case El:case wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Al:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gd:case $d:return Math.max(t,16)*Math.max(e,8)/4;case Vd:case Wd:return Math.max(t,8)*Math.max(e,8)/2;case Xd:case qd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Yd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bl:case uh:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case V_:case hh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case fh:case ph:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function tA(t){switch(t){case Ai:case U_:return{byteLength:1,components:1};case Qa:case I_:case ao:return{byteLength:2,components:1};case vf:case _f:return{byteLength:2,components:4};case Ur:case gf:case gi:return{byteLength:4,components:1};case k_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function nA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Be,f=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return m?new OffscreenCanvas(N,T):tc("canvas")}function x(N,T,G){let J=1;const ne=Te(N);if((ne.width>G||ne.height>G)&&(J=G/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Q=Math.floor(J*ne.width),Ee=Math.floor(J*ne.height);h===void 0&&(h=g(Q,Ee));const ue=T?g(Q,Ee):h;return ue.width=Q,ue.height=Ee,ue.getContext("2d").drawImage(N,0,0,Q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Ee+")."),ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function v(N){return N.generateMipmaps}function d(N){t.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(N,T,G,J,ne=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=T;if(T===t.RED&&(G===t.FLOAT&&(Q=t.R32F),G===t.HALF_FLOAT&&(Q=t.R16F),G===t.UNSIGNED_BYTE&&(Q=t.R8)),T===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.R8UI),G===t.UNSIGNED_SHORT&&(Q=t.R16UI),G===t.UNSIGNED_INT&&(Q=t.R32UI),G===t.BYTE&&(Q=t.R8I),G===t.SHORT&&(Q=t.R16I),G===t.INT&&(Q=t.R32I)),T===t.RG&&(G===t.FLOAT&&(Q=t.RG32F),G===t.HALF_FLOAT&&(Q=t.RG16F),G===t.UNSIGNED_BYTE&&(Q=t.RG8)),T===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RG8UI),G===t.UNSIGNED_SHORT&&(Q=t.RG16UI),G===t.UNSIGNED_INT&&(Q=t.RG32UI),G===t.BYTE&&(Q=t.RG8I),G===t.SHORT&&(Q=t.RG16I),G===t.INT&&(Q=t.RG32I)),T===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),G===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),G===t.UNSIGNED_INT&&(Q=t.RGB32UI),G===t.BYTE&&(Q=t.RGB8I),G===t.SHORT&&(Q=t.RGB16I),G===t.INT&&(Q=t.RGB32I)),T===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),G===t.UNSIGNED_INT&&(Q=t.RGBA32UI),G===t.BYTE&&(Q=t.RGBA8I),G===t.SHORT&&(Q=t.RGBA16I),G===t.INT&&(Q=t.RGBA32I)),T===t.RGB&&G===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),T===t.RGBA){const Ee=ne?Mc:qe.getTransfer(J);G===t.FLOAT&&(Q=t.RGBA32F),G===t.HALF_FLOAT&&(Q=t.RGBA16F),G===t.UNSIGNED_BYTE&&(Q=Ee===it?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function S(N,T){let G;return N?T===null||T===Ur||T===Bs?G=t.DEPTH24_STENCIL8:T===gi?G=t.DEPTH32F_STENCIL8:T===Qa&&(G=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ur||T===Bs?G=t.DEPTH_COMPONENT24:T===gi?G=t.DEPTH_COMPONENT32F:T===Qa&&(G=t.DEPTH_COMPONENT16),G}function b(N,T){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==Gn&&N.minFilter!==Zn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function E(N){const T=N.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&f.delete(T)}function C(N){const T=N.target;T.removeEventListener("dispose",C),M(T)}function R(N){const T=i.get(N);if(T.__webglInit===void 0)return;const G=N.source,J=p.get(G);if(J){const ne=J[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(N),Object.keys(J).length===0&&p.delete(G)}i.remove(N)}function w(N){const T=i.get(N);t.deleteTexture(T.__webglTexture);const G=N.source,J=p.get(G);delete J[T.__cacheKey],a.memory.textures--}function M(N){const T=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ne=0;ne<T.__webglFramebuffer[J].length;ne++)t.deleteFramebuffer(T.__webglFramebuffer[J][ne]);else t.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)t.deleteFramebuffer(T.__webglFramebuffer[J]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=N.textures;for(let J=0,ne=G.length;J<ne;J++){const Q=i.get(G[J]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(N)}let L=0;function B(){L=0}function P(){const N=L;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),L+=1,N}function W(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function U(N,T){const G=i.get(N);if(N.isVideoTexture&&Ae(N),N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){const J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(G,N,T);return}}n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+T)}function j(N,T){const G=i.get(N);if(N.version>0&&G.__version!==N.version){V(G,N,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+T)}function Y(N,T){const G=i.get(N);if(N.version>0&&G.__version!==N.version){V(G,N,T);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+T)}function D(N,T){const G=i.get(N);if(N.version>0&&G.__version!==N.version){ie(G,N,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+T)}const Z={[jd]:t.REPEAT,[Tr]:t.CLAMP_TO_EDGE,[Hd]:t.MIRRORED_REPEAT},H={[Gn]:t.NEAREST,[CS]:t.NEAREST_MIPMAP_NEAREST,[Do]:t.NEAREST_MIPMAP_LINEAR,[Zn]:t.LINEAR,[nu]:t.LINEAR_MIPMAP_NEAREST,[Ar]:t.LINEAR_MIPMAP_LINEAR},te={[LS]:t.NEVER,[OS]:t.ALWAYS,[DS]:t.LESS,[W_]:t.LEQUAL,[US]:t.EQUAL,[FS]:t.GEQUAL,[IS]:t.GREATER,[kS]:t.NOTEQUAL};function de(N,T){if(T.type===gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zn||T.magFilter===nu||T.magFilter===Do||T.magFilter===Ar||T.minFilter===Zn||T.minFilter===nu||T.minFilter===Do||T.minFilter===Ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,Z[T.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,Z[T.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,Z[T.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,H[T.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Gn||T.minFilter!==Do&&T.minFilter!==Ar||T.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(N,T){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",E));const J=T.source;let ne=p.get(J);ne===void 0&&(ne={},p.set(J,ne));const Q=W(T);if(Q!==N.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[Q].usedTimes++;const Ee=ne[N.__cacheKey];Ee!==void 0&&(ne[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(T)),N.__cacheKey=Q,N.__webglTexture=ne[Q].texture}return G}function V(N,T,G){let J=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=t.TEXTURE_3D);const ne=Oe(N,T),Q=T.source;n.bindTexture(J,N.__webglTexture,t.TEXTURE0+G);const Ee=i.get(Q);if(Q.version!==Ee.__version||ne===!0){n.activeTexture(t.TEXTURE0+G);const ue=qe.getPrimaries(qe.workingColorSpace),ve=T.colorSpace===Hi?null:qe.getPrimaries(T.colorSpace),Xe=T.colorSpace===Hi||ue===ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let se=x(T.image,!1,r.maxTextureSize);se=lt(T,se);const _e=s.convert(T.format,T.colorSpace),be=s.convert(T.type);let Re=_(T.internalFormat,_e,be,T.colorSpace,T.isVideoTexture);de(J,T);let xe;const Ge=T.mipmaps,Ie=T.isVideoTexture!==!0,rt=Ee.__version===void 0||ne===!0,I=Q.dataReady,ce=b(T,se);if(T.isDepthTexture)Re=S(T.format===zs,T.type),rt&&(Ie?n.texStorage2D(t.TEXTURE_2D,1,Re,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,Re,se.width,se.height,0,_e,be,null));else if(T.isDataTexture)if(Ge.length>0){Ie&&rt&&n.texStorage2D(t.TEXTURE_2D,ce,Re,Ge[0].width,Ge[0].height);for(let K=0,ee=Ge.length;K<ee;K++)xe=Ge[K],Ie?I&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,xe.width,xe.height,_e,be,xe.data):n.texImage2D(t.TEXTURE_2D,K,Re,xe.width,xe.height,0,_e,be,xe.data);T.generateMipmaps=!1}else Ie?(rt&&n.texStorage2D(t.TEXTURE_2D,ce,Re,se.width,se.height),I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,se.width,se.height,_e,be,se.data)):n.texImage2D(t.TEXTURE_2D,0,Re,se.width,se.height,0,_e,be,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&rt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Re,Ge[0].width,Ge[0].height,se.depth);for(let K=0,ee=Ge.length;K<ee;K++)if(xe=Ge[K],T.format!==jn)if(_e!==null)if(Ie){if(I)if(T.layerUpdates.size>0){const pe=Wm(xe.width,xe.height,T.format,T.type);for(const he of T.layerUpdates){const Le=xe.data.subarray(he*pe/xe.data.BYTES_PER_ELEMENT,(he+1)*pe/xe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,he,xe.width,xe.height,1,_e,Le)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,se.depth,_e,xe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,Re,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?I&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,se.depth,_e,be,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,Re,xe.width,xe.height,se.depth,0,_e,be,xe.data)}else{Ie&&rt&&n.texStorage2D(t.TEXTURE_2D,ce,Re,Ge[0].width,Ge[0].height);for(let K=0,ee=Ge.length;K<ee;K++)xe=Ge[K],T.format!==jn?_e!==null?Ie?I&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,xe.width,xe.height,_e,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,K,Re,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?I&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,xe.width,xe.height,_e,be,xe.data):n.texImage2D(t.TEXTURE_2D,K,Re,xe.width,xe.height,0,_e,be,xe.data)}else if(T.isDataArrayTexture)if(Ie){if(rt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Re,se.width,se.height,se.depth),I)if(T.layerUpdates.size>0){const K=Wm(se.width,se.height,T.format,T.type);for(const ee of T.layerUpdates){const pe=se.data.subarray(ee*K/se.data.BYTES_PER_ELEMENT,(ee+1)*K/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,_e,be,pe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,be,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,_e,be,se.data);else if(T.isData3DTexture)Ie?(rt&&n.texStorage3D(t.TEXTURE_3D,ce,Re,se.width,se.height,se.depth),I&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,be,se.data)):n.texImage3D(t.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,_e,be,se.data);else if(T.isFramebufferTexture){if(rt)if(Ie)n.texStorage2D(t.TEXTURE_2D,ce,Re,se.width,se.height);else{let K=se.width,ee=se.height;for(let pe=0;pe<ce;pe++)n.texImage2D(t.TEXTURE_2D,pe,Re,K,ee,0,_e,be,null),K>>=1,ee>>=1}}else if(Ge.length>0){if(Ie&&rt){const K=Te(Ge[0]);n.texStorage2D(t.TEXTURE_2D,ce,Re,K.width,K.height)}for(let K=0,ee=Ge.length;K<ee;K++)xe=Ge[K],Ie?I&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,_e,be,xe):n.texImage2D(t.TEXTURE_2D,K,Re,_e,be,xe);T.generateMipmaps=!1}else if(Ie){if(rt){const K=Te(se);n.texStorage2D(t.TEXTURE_2D,ce,Re,K.width,K.height)}I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,be,se)}else n.texImage2D(t.TEXTURE_2D,0,Re,_e,be,se);v(T)&&d(J),Ee.__version=Q.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ie(N,T,G){if(T.image.length!==6)return;const J=Oe(N,T),ne=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+G);const Q=i.get(ne);if(ne.version!==Q.__version||J===!0){n.activeTexture(t.TEXTURE0+G);const Ee=qe.getPrimaries(qe.workingColorSpace),ue=T.colorSpace===Hi?null:qe.getPrimaries(T.colorSpace),ve=T.colorSpace===Hi||Ee===ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Xe=T.isCompressedTexture||T.image[0].isCompressedTexture,se=T.image[0]&&T.image[0].isDataTexture,_e=[];for(let ee=0;ee<6;ee++)!Xe&&!se?_e[ee]=x(T.image[ee],!0,r.maxCubemapSize):_e[ee]=se?T.image[ee].image:T.image[ee],_e[ee]=lt(T,_e[ee]);const be=_e[0],Re=s.convert(T.format,T.colorSpace),xe=s.convert(T.type),Ge=_(T.internalFormat,Re,xe,T.colorSpace),Ie=T.isVideoTexture!==!0,rt=Q.__version===void 0||J===!0,I=ne.dataReady;let ce=b(T,be);de(t.TEXTURE_CUBE_MAP,T);let K;if(Xe){Ie&&rt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ce,Ge,be.width,be.height);for(let ee=0;ee<6;ee++){K=_e[ee].mipmaps;for(let pe=0;pe<K.length;pe++){const he=K[pe];T.format!==jn?Re!==null?Ie?I&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,he.width,he.height,Re,he.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ge,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,he.width,he.height,Re,xe,he.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,Ge,he.width,he.height,0,Re,xe,he.data)}}}else{if(K=T.mipmaps,Ie&&rt){K.length>0&&ce++;const ee=Te(_e[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ce,Ge,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){Ie?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,_e[ee].width,_e[ee].height,Re,xe,_e[ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,_e[ee].width,_e[ee].height,0,Re,xe,_e[ee].data);for(let pe=0;pe<K.length;pe++){const Le=K[pe].image[ee].image;Ie?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Le.width,Le.height,Re,xe,Le.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ge,Le.width,Le.height,0,Re,xe,Le.data)}}else{Ie?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,xe,_e[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ge,Re,xe,_e[ee]);for(let pe=0;pe<K.length;pe++){const he=K[pe];Ie?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,Re,xe,he.image[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,Ge,Re,xe,he.image[ee])}}}v(T)&&d(t.TEXTURE_CUBE_MAP),Q.__version=ne.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function me(N,T,G,J,ne,Q){const Ee=s.convert(G.format,G.colorSpace),ue=s.convert(G.type),ve=_(G.internalFormat,Ee,ue,G.colorSpace),Xe=i.get(T),se=i.get(G);if(se.__renderTarget=T,!Xe.__hasExternalTextures){const _e=Math.max(1,T.width>>Q),be=Math.max(1,T.height>>Q);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,Q,ve,_e,be,T.depth,0,Ee,ue,null):n.texImage2D(ne,Q,ve,_e,be,0,Ee,ue,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),Ve(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,ne,se.__webglTexture,0,He(T)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,J,ne,se.__webglTexture,Q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(N,T,G){if(t.bindRenderbuffer(t.RENDERBUFFER,N),T.depthBuffer){const J=T.depthTexture,ne=J&&J.isDepthTexture?J.type:null,Q=S(T.stencilBuffer,ne),Ee=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=He(T);Ve(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ue,Q,T.width,T.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,ue,Q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Q,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,N)}else{const J=T.textures;for(let ne=0;ne<J.length;ne++){const Q=J[ne],Ee=s.convert(Q.format,Q.colorSpace),ue=s.convert(Q.type),ve=_(Q.internalFormat,Ee,ue,Q.colorSpace),Xe=He(T);G&&Ve(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Xe,ve,T.width,T.height):Ve(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Xe,ve,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ve,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ce(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const ne=J.__webglTexture,Q=He(T);if(T.depthTexture.format===As)Ve(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(T.depthTexture.format===zs)Ve(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(N){const T=i.get(N),G=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const J=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=J}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ce(T.__webglFramebuffer,N)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=t.createRenderbuffer(),oe(T.__webglDepthbuffer[J],N,!1);else{const ne=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,Q)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),oe(T.__webglDepthbuffer,N,!1);else{const J=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ne)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ze(N,T,G){const J=i.get(N);T!==void 0&&me(J.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&Pe(N)}function pt(N){const T=N.texture,G=i.get(N),J=i.get(T);N.addEventListener("dispose",C);const ne=N.textures,Q=N.isWebGLCubeRenderTarget===!0,Ee=ne.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=t.createTexture()),J.__version=T.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let ve=0;ve<T.mipmaps.length;ve++)G.__webglFramebuffer[ue][ve]=t.createFramebuffer()}else G.__webglFramebuffer[ue]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)G.__webglFramebuffer[ue]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let ue=0,ve=ne.length;ue<ve;ue++){const Xe=i.get(ne[ue]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=t.createTexture(),a.memory.textures++)}if(N.samples>0&&Ve(N)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const ve=ne[ue];G.__webglColorRenderbuffer[ue]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);const Xe=s.convert(ve.format,ve.colorSpace),se=s.convert(ve.type),_e=_(ve.internalFormat,Xe,se,ve.colorSpace,N.isXRRenderTarget===!0),be=He(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,be,_e,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),oe(G.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),de(t.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)me(G.__webglFramebuffer[ue][ve],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ve);else me(G.__webglFramebuffer[ue],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(T)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let ue=0,ve=ne.length;ue<ve;ue++){const Xe=ne[ue],se=i.get(Xe);n.bindTexture(t.TEXTURE_2D,se.__webglTexture),de(t.TEXTURE_2D,Xe),me(G.__webglFramebuffer,N,Xe,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,0),v(Xe)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let ue=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,J.__webglTexture),de(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)me(G.__webglFramebuffer[ve],N,T,t.COLOR_ATTACHMENT0,ue,ve);else me(G.__webglFramebuffer,N,T,t.COLOR_ATTACHMENT0,ue,0);v(T)&&d(ue),n.unbindTexture()}N.depthBuffer&&Pe(N)}function $e(N){const T=N.textures;for(let G=0,J=T.length;G<J;G++){const ne=T[G];if(v(ne)){const Q=y(N),Ee=i.get(ne).__webglTexture;n.bindTexture(Q,Ee),d(Q),n.unbindTexture()}}}const Mt=[],O=[];function xn(N){if(N.samples>0){if(Ve(N)===!1){const T=N.textures,G=N.width,J=N.height;let ne=t.COLOR_BUFFER_BIT;const Q=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(N),ue=T.length>1;if(ue)for(let ve=0;ve<T.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),ue){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const Xe=i.get(T[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Xe,0)}t.blitFramebuffer(0,0,G,J,0,0,G,J,ne,t.NEAREST),l===!0&&(Mt.length=0,O.length=0,Mt.push(t.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Mt.push(Q),O.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,O)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<T.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const Xe=i.get(T[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,Xe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const T=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function He(N){return Math.min(r.maxSamples,N.samples)}function Ve(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(N){const T=a.render.frame;f.get(N)!==T&&(f.set(N,T),N.update())}function lt(N,T){const G=N.colorSpace,J=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==$s&&G!==Hi&&(qe.getTransfer(G)===it?(J!==jn||ne!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=P,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=D,this.rebindTextures=ze,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ve}function iA(t,e){function n(i,r=Hi){let s;const a=qe.getTransfer(r);if(i===Ai)return t.UNSIGNED_BYTE;if(i===vf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_f)return t.UNSIGNED_SHORT_5_5_5_1;if(i===k_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===U_)return t.BYTE;if(i===I_)return t.SHORT;if(i===Qa)return t.UNSIGNED_SHORT;if(i===gf)return t.INT;if(i===Ur)return t.UNSIGNED_INT;if(i===gi)return t.FLOAT;if(i===ao)return t.HALF_FLOAT;if(i===F_)return t.ALPHA;if(i===O_)return t.RGB;if(i===jn)return t.RGBA;if(i===B_)return t.LUMINANCE;if(i===z_)return t.LUMINANCE_ALPHA;if(i===As)return t.DEPTH_COMPONENT;if(i===zs)return t.DEPTH_STENCIL;if(i===j_)return t.RED;if(i===xf)return t.RED_INTEGER;if(i===H_)return t.RG;if(i===yf)return t.RG_INTEGER;if(i===Sf)return t.RGBA_INTEGER;if(i===El||i===wl||i===Tl||i===Al)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vd||i===Gd||i===Wd||i===$d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Vd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xd||i===qd||i===Yd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xd||i===qd)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yd)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kd||i===Zd||i===Qd||i===Jd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kd)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zd)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qd)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jd)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===uh||i===dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bl)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===V_||i===hh||i===fh||i===ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class rA extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class el extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sA={type:"move"};class Ru{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new el,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new el,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new el,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),d=this._getHandJoint(u,x);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],p=f.position.distanceTo(h.position),m=.02,g=.005;u.inputState.pinching&&p>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new el;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const aA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oA=`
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

}`;class lA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Zt,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new rr({vertexShader:aA,fragmentShader:oA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _i(new wc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cA extends Or{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,f=null,h=null,p=null,m=null,g=null;const x=new lA,v=n.getContextAttributes();let d=null,y=null;const _=[],S=[],b=new Be;let E=null;const C=new Tn;C.viewport=new yt;const R=new Tn;R.viewport=new yt;const w=[C,R],M=new rA;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ie=_[V];return ie===void 0&&(ie=new Ru,_[V]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(V){let ie=_[V];return ie===void 0&&(ie=new Ru,_[V]=ie),ie.getGripSpace()},this.getHand=function(V){let ie=_[V];return ie===void 0&&(ie=new Ru,_[V]=ie),ie.getHandSpace()};function P(V){const ie=S.indexOf(V.inputSource);if(ie===-1)return;const me=_[ie];me!==void 0&&(me.update(V.inputSource,V.frame,u||a),me.dispatchEvent({type:V.type,data:V.inputSource}))}function W(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",U);for(let V=0;V<_.length;V++){const ie=S[V];ie!==null&&(S[V]=null,_[V].disconnect(ie))}L=null,B=null,x.reset(),e.setRenderTarget(d),m=null,p=null,h=null,r=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",W),r.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){const ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ir(m.framebufferWidth,m.framebufferHeight,{format:jn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ie=null,me=null,oe=null;v.depth&&(oe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=v.stencil?zs:As,me=v.stencil?Bs:Ur);const Ce={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:s};h=new XRWebGLBinding(r,n),p=h.createProjectionLayer(Ce),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Ir(p.textureWidth,p.textureHeight,{format:jn,type:Ai,depthTexture:new rx(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(V){for(let ie=0;ie<V.removed.length;ie++){const me=V.removed[ie],oe=S.indexOf(me);oe>=0&&(S[oe]=null,_[oe].disconnect(me))}for(let ie=0;ie<V.added.length;ie++){const me=V.added[ie];let oe=S.indexOf(me);if(oe===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=S.length){S.push(me),oe=Pe;break}else if(S[Pe]===null){S[Pe]=me,oe=Pe;break}if(oe===-1)break}const Ce=_[oe];Ce&&Ce.connect(me)}}const j=new z,Y=new z;function D(V,ie,me){j.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(me.matrixWorld);const oe=j.distanceTo(Y),Ce=ie.projectionMatrix.elements,Pe=me.projectionMatrix.elements,ze=Ce[14]/(Ce[10]-1),pt=Ce[14]/(Ce[10]+1),$e=(Ce[9]+1)/Ce[5],Mt=(Ce[9]-1)/Ce[5],O=(Ce[8]-1)/Ce[0],xn=(Pe[8]+1)/Pe[0],He=ze*O,Ve=ze*xn,Ae=oe/(-O+xn),lt=Ae*-O;if(ie.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(lt),V.translateZ(Ae),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ce[10]===-1)V.projectionMatrix.copy(ie.projectionMatrix),V.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Te=ze+Ae,N=pt+Ae,T=He-lt,G=Ve+(oe-lt),J=$e*pt/N*Te,ne=Mt*pt/N*Te;V.projectionMatrix.makePerspective(T,G,J,ne,Te,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Z(V,ie){ie===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ie.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let ie=V.near,me=V.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(me=x.depthFar)),M.near=R.near=C.near=ie,M.far=R.far=C.far=me,(L!==M.near||B!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,B=M.far),C.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;const oe=V.parent,Ce=M.cameras;Z(M,oe);for(let Pe=0;Pe<Ce.length;Pe++)Z(Ce[Pe],oe);Ce.length===2?D(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),H(V,M,oe)};function H(V,ie,me){me===null?V.matrix.copy(ie.matrixWorld):(V.matrix.copy(me.matrixWorld),V.matrix.invert(),V.matrix.multiply(ie.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ie.projectionMatrix),V.projectionMatrixInverse.copy(ie.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ja*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let te=null;function de(V,ie){if(f=ie.getViewerPose(u||a),g=ie,f!==null){const me=f.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let oe=!1;me.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let Pe=0;Pe<me.length;Pe++){const ze=me[Pe];let pt=null;if(m!==null)pt=m.getViewport(ze);else{const Mt=h.getViewSubImage(p,ze);pt=Mt.viewport,Pe===0&&(e.setRenderTargetTextures(y,Mt.colorTexture,p.ignoreDepthValues?void 0:Mt.depthStencilTexture),e.setRenderTarget(y))}let $e=w[Pe];$e===void 0&&($e=new Tn,$e.layers.enable(Pe),$e.viewport=new yt,w[Pe]=$e),$e.matrix.fromArray(ze.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(ze.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(pt.x,pt.y,pt.width,pt.height),Pe===0&&(M.matrix.copy($e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push($e)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Pe=h.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(e,Pe,r.renderState)}}for(let me=0;me<_.length;me++){const oe=S[me],Ce=_[me];oe!==null&&Ce!==void 0&&Ce.update(oe,ie,u||a)}te&&te(V,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Oe=new nx;Oe.setAnimationLoop(de),this.setAnimationLoop=function(V){te=V},this.dispose=function(){}}}const mr=new ti,uA=new ot;function dA(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,J_(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,y,_,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(v,d):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),f(v,d)):d.isMeshStandardMaterial?(s(v,d),p(v,d),d.isMeshPhysicalMaterial&&m(v,d,S)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),x(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?l(v,d,y,_):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===on&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===on&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const y=e.get(d),_=y.envMap,S=y.envMapRotation;_&&(v.envMap.value=_,mr.copy(S),mr.x*=-1,mr.y*=-1,mr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),v.envMapRotation.value.setFromMatrix4(uA.makeRotationFromEuler(mr)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,y,_){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*y,v.scale.value=_*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function f(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function p(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function m(v,d,y){v.ior.value=d.ior,d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function x(v,d){const y=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hA(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const S=_.program;i.uniformBlockBinding(y,S)}function u(y,_){let S=r[y.id];S===void 0&&(g(y),S=f(y),r[y.id]=S,y.addEventListener("dispose",v));const b=_.program;i.updateUBOMapping(y,b);const E=e.render.frame;s[y.id]!==E&&(p(y),s[y.id]=E)}function f(y){const _=h();y.__bindingPointIndex=_;const S=t.createBuffer(),b=y.__size,E=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,b,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,S),S}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const _=r[y.id],S=y.uniforms,b=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let E=0,C=S.length;E<C;E++){const R=Array.isArray(S[E])?S[E]:[S[E]];for(let w=0,M=R.length;w<M;w++){const L=R[w];if(m(L,E,w,b)===!0){const B=L.__offset,P=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let U=0;U<P.length;U++){const j=P[U],Y=x(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,B+W,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,W),W+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,B,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(y,_,S,b){const E=y.value,C=_+"_"+S;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{const R=b[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return b[C]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){const _=y.uniforms;let S=0;const b=16;for(let C=0,R=_.length;C<R;C++){const w=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,L=w.length;M<L;M++){const B=w[M],P=Array.isArray(B.value)?B.value:[B.value];for(let W=0,U=P.length;W<U;W++){const j=P[W],Y=x(j),D=S%b,Z=D%Y.boundary,H=D+Z;S+=Z,H!==0&&b-H<Y.storage&&(S+=b-H),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=Y.storage}}}const E=S%b;return E>0&&(S+=b-E),y.__size=S,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function v(y){const _=y.target;_.removeEventListener("dispose",v);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const y in r)t.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:u,dispose:d}}class fA{constructor(e={}){const{canvas:n=tM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),x=new Int32Array(4);let v=null,d=null;const y=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=er,this.toneMappingExposure=1;const S=this;let b=!1,E=0,C=0,R=null,w=-1,M=null;const L=new yt,B=new yt;let P=null;const W=new Fe(0);let U=0,j=n.width,Y=n.height,D=1,Z=null,H=null;const te=new yt(0,0,j,Y),de=new yt(0,0,j,Y);let Oe=!1;const V=new wf;let ie=!1,me=!1;const oe=new ot,Ce=new ot,Pe=new z,ze=new yt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function Mt(){return R===null?D:1}let O=i;function xn(A,k){return n.getContext(A,k)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${mf}`),n.addEventListener("webglcontextlost",ee,!1),n.addEventListener("webglcontextrestored",pe,!1),n.addEventListener("webglcontextcreationerror",he,!1),O===null){const k="webgl2";if(O=xn(k,A),O===null)throw xn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let He,Ve,Ae,lt,Te,N,T,G,J,ne,Q,Ee,ue,ve,Xe,se,_e,be,Re,xe,Ge,Ie,rt,I;function ce(){He=new _T(O),He.init(),Ie=new iA(O,He),Ve=new hT(O,He,e,Ie),Ae=new eA(O,He),Ve.reverseDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),lt=new ST(O),Te=new B1,N=new nA(O,He,Ae,Te,Ve,Ie,lt),T=new pT(S),G=new vT(S),J=new CM(O),rt=new uT(O,J),ne=new xT(O,J,lt,rt),Q=new ET(O,ne,J,lt),Re=new MT(O,Ve,N),se=new fT(Te),Ee=new O1(S,T,G,He,Ve,rt,se),ue=new dA(S,Te),ve=new j1,Xe=new X1(He),be=new cT(S,T,G,Ae,Q,m,l),_e=new Q1(S,Q,Ve),I=new hA(O,lt,Ve,Ae),xe=new dT(O,He,lt),Ge=new yT(O,He,lt),lt.programs=Ee.programs,S.capabilities=Ve,S.extensions=He,S.properties=Te,S.renderLists=ve,S.shadowMap=_e,S.state=Ae,S.info=lt}ce();const K=new cA(S,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(A){A!==void 0&&(D=A,this.setSize(j,Y,!1))},this.getSize=function(A){return A.set(j,Y)},this.setSize=function(A,k,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,Y=k,n.width=Math.floor(A*D),n.height=Math.floor(k*D),$===!0&&(n.style.width=A+"px",n.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(j*D,Y*D).floor()},this.setDrawingBufferSize=function(A,k,$){j=A,Y=k,D=$,n.width=Math.floor(A*$),n.height=Math.floor(k*$),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,k,$,X){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,k,$,X),Ae.viewport(L.copy(te).multiplyScalar(D).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,k,$,X){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,k,$,X),Ae.scissor(B.copy(de).multiplyScalar(D).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){Ae.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){H=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(A=!0,k=!0,$=!0){let X=0;if(A){let F=!1;if(R!==null){const ae=R.texture.format;F=ae===Sf||ae===yf||ae===xf}if(F){const ae=R.texture.type,fe=ae===Ai||ae===Ur||ae===Qa||ae===Bs||ae===vf||ae===_f,ye=be.getClearColor(),Se=be.getClearAlpha(),Ne=ye.r,De=ye.g,Me=ye.b;fe?(g[0]=Ne,g[1]=De,g[2]=Me,g[3]=Se,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Ne,x[1]=De,x[2]=Me,x[3]=Se,O.clearBufferiv(O.COLOR,0,x))}else X|=O.COLOR_BUFFER_BIT}k&&(X|=O.DEPTH_BUFFER_BIT),$&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ee,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",he,!1),ve.dispose(),Xe.dispose(),Te.dispose(),T.dispose(),G.dispose(),Q.dispose(),rt.dispose(),I.dispose(),Ee.dispose(),K.dispose(),K.removeEventListener("sessionstart",Rf),K.removeEventListener("sessionend",Nf),cr.stop()};function ee(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=lt.autoReset,k=_e.enabled,$=_e.autoUpdate,X=_e.needsUpdate,F=_e.type;ce(),lt.autoReset=A,_e.enabled=k,_e.autoUpdate=$,_e.needsUpdate=X,_e.type=F}function he(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Le(A){const k=A.target;k.removeEventListener("dispose",Le),_t(k)}function _t(A){Ot(A),Te.remove(A)}function Ot(A){const k=Te.get(A).programs;k!==void 0&&(k.forEach(function($){Ee.releaseProgram($)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,$,X,F,ae){k===null&&(k=pt);const fe=F.isMesh&&F.matrixWorld.determinant()<0,ye=Mx(A,k,$,X,F);Ae.setMaterial(X,fe);let Se=$.index,Ne=1;if(X.wireframe===!0){if(Se=ne.getWireframeAttribute($),Se===void 0)return;Ne=2}const De=$.drawRange,Me=$.attributes.position;let Ze=De.start*Ne,st=(De.start+De.count)*Ne;ae!==null&&(Ze=Math.max(Ze,ae.start*Ne),st=Math.min(st,(ae.start+ae.count)*Ne)),Se!==null?(Ze=Math.max(Ze,0),st=Math.min(st,Se.count)):Me!=null&&(Ze=Math.max(Ze,0),st=Math.min(st,Me.count));const ct=st-Ze;if(ct<0||ct===1/0)return;rt.setup(F,X,ye,$,Se);let en,Qe=xe;if(Se!==null&&(en=J.get(Se),Qe=Ge,Qe.setIndex(en)),F.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*Mt()),Qe.setMode(O.LINES)):Qe.setMode(O.TRIANGLES);else if(F.isLine){let we=X.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*Mt()),F.isLineSegments?Qe.setMode(O.LINES):F.isLineLoop?Qe.setMode(O.LINE_LOOP):Qe.setMode(O.LINE_STRIP)}else F.isPoints?Qe.setMode(O.POINTS):F.isSprite&&Qe.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const we=F._multiDrawStarts,ii=F._multiDrawCounts,Je=F._multiDrawCount,Ln=Se?J.get(Se).bytesPerElement:1,Br=Te.get(X).currentProgram.getUniforms();for(let ln=0;ln<Je;ln++)Br.setValue(O,"_gl_DrawID",ln),Qe.render(we[ln]/Ln,ii[ln])}else if(F.isInstancedMesh)Qe.renderInstances(Ze,ct,F.count);else if($.isInstancedBufferGeometry){const we=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ii=Math.min($.instanceCount,we);Qe.renderInstances(Ze,ct,ii)}else Qe.render(Ze,ct)};function et(A,k,$){A.transparent===!0&&A.side===hi&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,mo(A,k,$),A.side=ir,A.needsUpdate=!0,mo(A,k,$),A.side=hi):mo(A,k,$)}this.compile=function(A,k,$=null){$===null&&($=A),d=Xe.get($),d.init(k),_.push(d),$.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),A!==$&&A.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const X=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ae=F.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const ye=ae[fe];et(ye,$,F),X.add(ye)}else et(ae,$,F),X.add(ae)}),_.pop(),d=null,X},this.compileAsync=function(A,k,$=null){const X=this.compile(A,k,$);return new Promise(F=>{function ae(){if(X.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&X.delete(fe)}),X.size===0){F(A);return}setTimeout(ae,10)}He.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Pn=null;function ni(A){Pn&&Pn(A)}function Rf(){cr.stop()}function Nf(){cr.start()}const cr=new nx;cr.setAnimationLoop(ni),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(A){Pn=A,K.setAnimationLoop(A),A===null?cr.stop():cr.start()},K.addEventListener("sessionstart",Rf),K.addEventListener("sessionend",Nf),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,k,R),d=Xe.get(A,_.length),d.init(k),_.push(d),Ce.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V.setFromProjectionMatrix(Ce),me=this.localClippingEnabled,ie=se.init(this.clippingPlanes,me),v=ve.get(A,y.length),v.init(),y.push(v),K.enabled===!0&&K.isPresenting===!0){const ae=S.xr.getDepthSensingMesh();ae!==null&&Rc(ae,k,-1/0,S.sortObjects)}Rc(A,k,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(Z,H),$e=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,$e&&be.addToRenderList(v,A),this.info.render.frame++,ie===!0&&se.beginShadows();const $=d.state.shadowsArray;_e.render($,A,k),ie===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,F=v.transmissive;if(d.setupLights(),k.isArrayCamera){const ae=k.cameras;if(F.length>0)for(let fe=0,ye=ae.length;fe<ye;fe++){const Se=ae[fe];Lf(X,F,A,Se)}$e&&be.render(A);for(let fe=0,ye=ae.length;fe<ye;fe++){const Se=ae[fe];Pf(v,A,Se,Se.viewport)}}else F.length>0&&Lf(X,F,A,k),$e&&be.render(A),Pf(v,A,k);R!==null&&(N.updateMultisampleRenderTarget(R),N.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(S,A,k),rt.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],ie===!0&&se.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function Rc(A,k,$,X){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||V.intersectsSprite(A)){X&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);const fe=Q.update(A),ye=A.material;ye.visible&&v.push(A,fe,ye,$,ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||V.intersectsObject(A))){const fe=Q.update(A),ye=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ze.copy(fe.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(ye)){const Se=fe.groups;for(let Ne=0,De=Se.length;Ne<De;Ne++){const Me=Se[Ne],Ze=ye[Me.materialIndex];Ze&&Ze.visible&&v.push(A,fe,Ze,$,ze.z,Me)}}else ye.visible&&v.push(A,fe,ye,$,ze.z,null)}}const ae=A.children;for(let fe=0,ye=ae.length;fe<ye;fe++)Rc(ae[fe],k,$,X)}function Pf(A,k,$,X){const F=A.opaque,ae=A.transmissive,fe=A.transparent;d.setupLightsView($),ie===!0&&se.setGlobalState(S.clippingPlanes,$),X&&Ae.viewport(L.copy(X)),F.length>0&&po(F,k,$),ae.length>0&&po(ae,k,$),fe.length>0&&po(fe,k,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Lf(A,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Ir(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?ao:Ai,minFilter:Ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ae=d.state.transmissionRenderTarget[X.id],fe=X.viewport||L;ae.setSize(fe.z,fe.w);const ye=S.getRenderTarget();S.setRenderTarget(ae),S.getClearColor(W),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5),S.clear(),$e&&be.render($);const Se=S.toneMapping;S.toneMapping=er;const Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ie===!0&&se.setGlobalState(S.clippingPlanes,X),po(A,$,X),N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae),He.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Me=0,Ze=k.length;Me<Ze;Me++){const st=k[Me],ct=st.object,en=st.geometry,Qe=st.material,we=st.group;if(Qe.side===hi&&ct.layers.test(X.layers)){const ii=Qe.side;Qe.side=on,Qe.needsUpdate=!0,Df(ct,$,X,en,Qe,we),Qe.side=ii,Qe.needsUpdate=!0,De=!0}}De===!0&&(N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae))}S.setRenderTarget(ye),S.setClearColor(W,U),Ne!==void 0&&(X.viewport=Ne),S.toneMapping=Se}function po(A,k,$){const X=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ae=A.length;F<ae;F++){const fe=A[F],ye=fe.object,Se=fe.geometry,Ne=X===null?fe.material:X,De=fe.group;ye.layers.test($.layers)&&Df(ye,k,$,Se,Ne,De)}}function Df(A,k,$,X,F,ae){A.onBeforeRender(S,k,$,X,F,ae),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(S,k,$,X,A,ae),F.transparent===!0&&F.side===hi&&F.forceSinglePass===!1?(F.side=on,F.needsUpdate=!0,S.renderBufferDirect($,k,X,F,A,ae),F.side=ir,F.needsUpdate=!0,S.renderBufferDirect($,k,X,F,A,ae),F.side=hi):S.renderBufferDirect($,k,X,F,A,ae),A.onAfterRender(S,k,$,X,F,ae)}function mo(A,k,$){k.isScene!==!0&&(k=pt);const X=Te.get(A),F=d.state.lights,ae=d.state.shadowsArray,fe=F.state.version,ye=Ee.getParameters(A,F.state,ae,k,$),Se=Ee.getProgramCacheKey(ye);let Ne=X.programs;X.environment=A.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",Le),Ne=new Map,X.programs=Ne);let De=Ne.get(Se);if(De!==void 0){if(X.currentProgram===De&&X.lightsStateVersion===fe)return If(A,ye),De}else ye.uniforms=Ee.getUniforms(A),A.onBeforeCompile(ye,S),De=Ee.acquireProgram(ye,Se),Ne.set(Se,De),X.uniforms=ye.uniforms;const Me=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Me.clippingPlanes=se.uniform),If(A,ye),X.needsLights=wx(A),X.lightsStateVersion=fe,X.needsLights&&(Me.ambientLightColor.value=F.state.ambient,Me.lightProbe.value=F.state.probe,Me.directionalLights.value=F.state.directional,Me.directionalLightShadows.value=F.state.directionalShadow,Me.spotLights.value=F.state.spot,Me.spotLightShadows.value=F.state.spotShadow,Me.rectAreaLights.value=F.state.rectArea,Me.ltc_1.value=F.state.rectAreaLTC1,Me.ltc_2.value=F.state.rectAreaLTC2,Me.pointLights.value=F.state.point,Me.pointLightShadows.value=F.state.pointShadow,Me.hemisphereLights.value=F.state.hemi,Me.directionalShadowMap.value=F.state.directionalShadowMap,Me.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Me.spotShadowMap.value=F.state.spotShadowMap,Me.spotLightMatrix.value=F.state.spotLightMatrix,Me.spotLightMap.value=F.state.spotLightMap,Me.pointShadowMap.value=F.state.pointShadowMap,Me.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=De,X.uniformsList=null,De}function Uf(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=Cl.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function If(A,k){const $=Te.get(A);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Mx(A,k,$,X,F){k.isScene!==!0&&(k=pt),N.resetTextureUnits();const ae=k.fog,fe=X.isMeshStandardMaterial?k.environment:null,ye=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$s,Se=(X.isMeshStandardMaterial?G:T).get(X.envMap||fe),Ne=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,De=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Me=!!$.morphAttributes.position,Ze=!!$.morphAttributes.normal,st=!!$.morphAttributes.color;let ct=er;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ct=S.toneMapping);const en=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qe=en!==void 0?en.length:0,we=Te.get(X),ii=d.state.lights;if(ie===!0&&(me===!0||A!==M)){const yn=A===M&&X.id===w;se.setState(X,A,yn)}let Je=!1;X.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ii.state.version||we.outputColorSpace!==ye||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==Se||X.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Ne||we.vertexTangents!==De||we.morphTargets!==Me||we.morphNormals!==Ze||we.morphColors!==st||we.toneMapping!==ct||we.morphTargetsCount!==Qe)&&(Je=!0):(Je=!0,we.__version=X.version);let Ln=we.currentProgram;Je===!0&&(Ln=mo(X,k,F));let Br=!1,ln=!1,Ys=!1;const ut=Ln.getUniforms(),$n=we.uniforms;if(Ae.useProgram(Ln.program)&&(Br=!0,ln=!0,Ys=!0),X.id!==w&&(w=X.id,ln=!0),Br||M!==A){Ae.buffers.depth.getReversed()?(oe.copy(A.projectionMatrix),iM(oe),rM(oe),ut.setValue(O,"projectionMatrix",oe)):ut.setValue(O,"projectionMatrix",A.projectionMatrix),ut.setValue(O,"viewMatrix",A.matrixWorldInverse);const Ci=ut.map.cameraPosition;Ci!==void 0&&Ci.setValue(O,Pe.setFromMatrixPosition(A.matrixWorld)),Ve.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ln=!0,Ys=!0)}if(F.isSkinnedMesh){ut.setOptional(O,F,"bindMatrix"),ut.setOptional(O,F,"bindMatrixInverse");const yn=F.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),ut.setValue(O,"boneTexture",yn.boneTexture,N))}F.isBatchedMesh&&(ut.setOptional(O,F,"batchingTexture"),ut.setValue(O,"batchingTexture",F._matricesTexture,N),ut.setOptional(O,F,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",F._indirectTexture,N),ut.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",F._colorsTexture,N));const Ks=$.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Re.update(F,$,Ln),(ln||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ut.setValue(O,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&($n.envMap.value=Se,$n.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&($n.envMapIntensity.value=k.environmentIntensity),ln&&(ut.setValue(O,"toneMappingExposure",S.toneMappingExposure),we.needsLights&&Ex($n,Ys),ae&&X.fog===!0&&ue.refreshFogUniforms($n,ae),ue.refreshMaterialUniforms($n,X,D,Y,d.state.transmissionRenderTarget[A.id]),Cl.upload(O,Uf(we),$n,N)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Cl.upload(O,Uf(we),$n,N),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(O,"center",F.center),ut.setValue(O,"modelViewMatrix",F.modelViewMatrix),ut.setValue(O,"normalMatrix",F.normalMatrix),ut.setValue(O,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const yn=X.uniformsGroups;for(let Ci=0,Ri=yn.length;Ci<Ri;Ci++){const kf=yn[Ci];I.update(kf,Ln),I.bind(kf,Ln)}}return Ln}function Ex(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function wx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,$){Te.get(A.texture).__webglTexture=k,Te.get(A.depthTexture).__webglTexture=$;const X=Te.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const $=Te.get(A);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,$=0){R=A,E=k,C=$;let X=!0,F=null,ae=!1,fe=!1;if(A){const Se=Te.get(A);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)N.setupRenderTarget(A);else if(Se.__hasExternalTextures)N.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Me=A.depthTexture;if(Se.__boundDepthTexture!==Me){if(Me!==null&&Te.has(Me)&&(A.width!==Me.image.width||A.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(A)}}const Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);const De=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[k])?F=De[k][$]:F=De[k],ae=!0):A.samples>0&&N.useMultisampledRTT(A)===!1?F=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[$]:F=De,L.copy(A.viewport),B.copy(A.scissor),P=A.scissorTest}else L.copy(te).multiplyScalar(D).floor(),B.copy(de).multiplyScalar(D).floor(),P=Oe;if(Ae.bindFramebuffer(O.FRAMEBUFFER,F)&&X&&Ae.drawBuffers(A,F),Ae.viewport(L),Ae.scissor(B),Ae.setScissorTest(P),ae){const Se=Te.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,$)}else if(fe){const Se=Te.get(A.texture),Ne=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,$||0,Ne)}w=-1},this.readRenderTargetPixels=function(A,k,$,X,F,ae,fe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){Ae.bindFramebuffer(O.FRAMEBUFFER,ye);try{const Se=A.texture,Ne=Se.format,De=Se.type;if(!Ve.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-X&&$>=0&&$<=A.height-F&&O.readPixels(k,$,X,F,Ie.convert(Ne),Ie.convert(De),ae)}finally{const Se=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(A,k,$,X,F,ae,fe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){const Se=A.texture,Ne=Se.format,De=Se.type;if(!Ve.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-X&&$>=0&&$<=A.height-F){Ae.bindFramebuffer(O.FRAMEBUFFER,ye);const Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,ae.byteLength,O.STREAM_READ),O.readPixels(k,$,X,F,Ie.convert(Ne),Ie.convert(De),0);const Ze=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,Ze);const st=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await nM(O,st,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ae),O.deleteBuffer(Me),O.deleteSync(st),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,$=0){A.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-$),F=Math.floor(A.image.width*X),ae=Math.floor(A.image.height*X),fe=k!==null?k.x:0,ye=k!==null?k.y:0;N.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,fe,ye,F,ae),Ae.unbindTexture()},this.copyTextureToTexture=function(A,k,$=null,X=null,F=0){A.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],k=arguments[2],F=arguments[3]||0,$=null);let ae,fe,ye,Se,Ne,De,Me,Ze,st;const ct=A.isCompressedTexture?A.mipmaps[F]:A.image;$!==null?(ae=$.max.x-$.min.x,fe=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,Se=$.min.x,Ne=$.min.y,De=$.isBox3?$.min.z:0):(ae=ct.width,fe=ct.height,ye=ct.depth||1,Se=0,Ne=0,De=0),X!==null?(Me=X.x,Ze=X.y,st=X.z):(Me=0,Ze=0,st=0);const en=Ie.convert(k.format),Qe=Ie.convert(k.type);let we;k.isData3DTexture?(N.setTexture3D(k,0),we=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(N.setTexture2DArray(k,0),we=O.TEXTURE_2D_ARRAY):(N.setTexture2D(k,0),we=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const ii=O.getParameter(O.UNPACK_ROW_LENGTH),Je=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ln=O.getParameter(O.UNPACK_SKIP_PIXELS),Br=O.getParameter(O.UNPACK_SKIP_ROWS),ln=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ct.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Se),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,De);const Ys=A.isDataArrayTexture||A.isData3DTexture,ut=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const $n=Te.get(A),Ks=Te.get(k),yn=Te.get($n.__renderTarget),Ci=Te.get(Ks.__renderTarget);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ri=0;Ri<ye;Ri++)Ys&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,F,De+Ri),A.isDepthTexture?(ut&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(k).__webglTexture,F,st+Ri),O.blitFramebuffer(Se,Ne,ae,fe,Me,Ze,ae,fe,O.DEPTH_BUFFER_BIT,O.NEAREST)):ut?O.copyTexSubImage3D(we,F,Me,Ze,st+Ri,Se,Ne,ae,fe):O.copyTexSubImage2D(we,F,Me,Ze,st+Ri,Se,Ne,ae,fe);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ut?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(we,F,Me,Ze,st,ae,fe,ye,en,Qe,ct.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(we,F,Me,Ze,st,ae,fe,ye,en,ct.data):O.texSubImage3D(we,F,Me,Ze,st,ae,fe,ye,en,Qe,ct):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Me,Ze,ae,fe,en,Qe,ct.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Me,Ze,ct.width,ct.height,en,ct.data):O.texSubImage2D(O.TEXTURE_2D,F,Me,Ze,ae,fe,en,Qe,ct);O.pixelStorei(O.UNPACK_ROW_LENGTH,ii),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Je),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ln),O.pixelStorei(O.UNPACK_SKIP_ROWS,Br),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ln),F===0&&k.generateMipmaps&&O.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(A,k,$=null,X=null,F=0){return A.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,A=arguments[2],k=arguments[3],F=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,$,X,F)},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&N.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?N.setTextureCube(A,0):A.isData3DTexture?N.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?N.setTexture2DArray(A,0):N.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){E=0,C=0,R=null,Ae.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=qe._getUnpackColorSpace()}}class cx{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=n,this.far=i}clone(){return new cx(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pA extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class mA{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new z;class nc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=zn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=zn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=zn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=zn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=zn(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array),s=tt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new mn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new nc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gA extends lr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ts;const ca=new z,ns=new z,is=new z,rs=new Be,ua=new Be,ux=new ot,tl=new z,da=new z,nl=new z,$m=new Be,Nu=new Be,Xm=new Be;class Tb extends At{constructor(e=new gA){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new $t;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mA(n,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new nc(i,3,0,!1)),ts.setAttribute("uv",new nc(i,2,3,!1))}this.geometry=ts,this.material=e,this.center=new Be(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),ux.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;il(tl.set(-.5,-.5,0),is,a,ns,r,s),il(da.set(.5,-.5,0),is,a,ns,r,s),il(nl.set(.5,.5,0),is,a,ns,r,s),$m.set(0,0),Nu.set(1,0),Xm.set(1,1);let o=e.ray.intersectTriangle(tl,da,nl,!1,ca);if(o===null&&(il(da.set(-.5,.5,0),is,a,ns,r,s),Nu.set(0,1),o=e.ray.intersectTriangle(tl,nl,da,!1,ca),o===null))return;const l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||n.push({distance:l,point:ca.clone(),uv:hn.getInterpolation(ca,tl,da,nl,$m,Nu,Xm,new Be),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function il(t,e,n,i,r,s){rs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(ua.x=s*rs.x-r*rs.y,ua.y=r*rs.x+s*rs.y):ua.copy(rs),t.copy(e),t.x+=ua.x,t.y+=ua.y,t.applyMatrix4(ux)}class vA extends lr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ic=new z,rc=new z,qm=new ot,ha=new Ec,rl=new co,Pu=new z,Ym=new z;class _A extends At{constructor(e=new $t,n=new vA){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)ic.fromBufferAttribute(n,r-1),rc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=ic.distanceTo(rc);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;qm.copy(r).invert(),ha.copy(e.ray).applyMatrix4(qm);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=i.index,p=i.attributes.position;if(f!==null){const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=m,v=g-1;x<v;x+=u){const d=f.getX(x),y=f.getX(x+1),_=sl(this,e,ha,l,d,y);_&&n.push(_)}if(this.isLineLoop){const x=f.getX(g-1),v=f.getX(m),d=sl(this,e,ha,l,x,v);d&&n.push(d)}}else{const m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=m,v=g-1;x<v;x+=u){const d=sl(this,e,ha,l,x,x+1);d&&n.push(d)}if(this.isLineLoop){const x=sl(this,e,ha,l,g-1,m);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function sl(t,e,n,i,r,s){const a=t.geometry.attributes.position;if(ic.fromBufferAttribute(a,r),rc.fromBufferAttribute(a,s),n.distanceSqToSegment(ic,rc,Pu,Ym)>i)return;Pu.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Pu);if(!(l<e.near||l>e.far))return{distance:l,point:Ym.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}const Km=new z,Zm=new z;class Ab extends _A{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Km.fromBufferAttribute(n,r),Zm.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Km.distanceTo(Zm);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dx extends lr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Qm=new ot,vh=new Ec,al=new co,ol=new z;class xA extends At{constructor(e=new $t,n=new dx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),al.radius+=s,e.ray.intersectsSphere(al)===!1)return;Qm.copy(r).invert(),vh.copy(e.ray).applyMatrix4(Qm);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,x=m;g<x;g++){const v=u.getX(g);ol.fromBufferAttribute(h,v),Jm(ol,v,l,r,e,n,this)}}else{const p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=p,x=m;g<x;g++)ol.fromBufferAttribute(h,g),Jm(ol,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Jm(t,e,n,i,r,s,a){const o=vh.distanceSqToPoint(t);if(o<n){const l=new z;vh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bb extends Zt{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hx extends $t{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],p=[],m=[];let g=0;const x=[],v=i/2;let d=0;y(),a===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(m,2));function y(){const S=new z,b=new z;let E=0;const C=(n-e)/i;for(let R=0;R<=s;R++){const w=[],M=R/s,L=M*(n-e)+e;for(let B=0;B<=r;B++){const P=B/r,W=P*l+o,U=Math.sin(W),j=Math.cos(W);b.x=L*U,b.y=-M*i+v,b.z=L*j,h.push(b.x,b.y,b.z),S.set(U,C,j).normalize(),p.push(S.x,S.y,S.z),m.push(P,1-M),w.push(g++)}x.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){const M=x[w][R],L=x[w+1][R],B=x[w+1][R+1],P=x[w][R+1];(e>0||w!==0)&&(f.push(M,L,P),E+=3),(n>0||w!==s-1)&&(f.push(L,B,P),E+=3)}u.addGroup(d,E,0),d+=E}function _(S){const b=g,E=new Be,C=new z;let R=0;const w=S===!0?e:n,M=S===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,v*M,0),p.push(0,M,0),m.push(.5,.5),g++;const L=g;for(let B=0;B<=r;B++){const W=B/r*l+o,U=Math.cos(W),j=Math.sin(W);C.x=w*j,C.y=v*M,C.z=w*U,h.push(C.x,C.y,C.z),p.push(0,M,0),E.x=U*.5+.5,E.y=j*.5*M+.5,m.push(E.x,E.y),g++}for(let B=0;B<r;B++){const P=b+B,W=L+B;S===!0?f.push(W,W+1,P):f.push(W+1,W,P),R+=3}u.addGroup(d,R,S===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hx(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const ll=new z,cl=new z,Lu=new z,ul=new hn;class Cb extends $t{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(bs*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],f=["a","b","c"],h=new Array(3),p={},m=[];for(let g=0;g<l;g+=3){a?(u[0]=a.getX(g),u[1]=a.getX(g+1),u[2]=a.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:v,c:d}=ul;if(x.fromBufferAttribute(o,u[0]),v.fromBufferAttribute(o,u[1]),d.fromBufferAttribute(o,u[2]),ul.getNormal(Lu),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const _=(y+1)%3,S=h[y],b=h[_],E=ul[f[y]],C=ul[f[_]],R=`${S}_${b}`,w=`${b}_${S}`;w in p&&p[w]?(Lu.dot(p[w].normal)<=s&&(m.push(E.x,E.y,E.z),m.push(C.x,C.y,C.z)),p[w]=null):R in p||(p[R]={index0:u[y],index1:u[_],normal:Lu.clone()})}}for(const g in p)if(p[g]){const{index0:x,index1:v}=p[g];ll.fromBufferAttribute(o,x),cl.fromBufferAttribute(o,v),m.push(ll.x,ll.y,ll.z),m.push(cl.x,cl.y,cl.z)}this.setAttribute("position",new St(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class fx extends $t{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],u=[],f=[];let h=e;const p=(n-e)/r,m=new z,g=new Be;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const d=s+v/i*a;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),u.push(0,0,1),g.x=(m.x/n+1)/2,g.y=(m.y/n+1)/2,f.push(g.x,g.y)}h+=p}for(let x=0;x<r;x++){const v=x*(i+1);for(let d=0;d<i;d++){const y=d+v,_=y,S=y+i+1,b=y+i+2,E=y+1;o.push(_,S,E),o.push(S,b,E)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fx(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class px extends $t{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const f=[],h=new z,p=new z,m=[],g=[],x=[],v=[];for(let d=0;d<=i;d++){const y=[],_=d/i;let S=0;d===0&&a===0?S=.5/n:d===i&&l===Math.PI&&(S=-.5/n);for(let b=0;b<=n;b++){const E=b/n;h.x=-e*Math.cos(r+E*s)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(r+E*s)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),v.push(E+S,1-_),y.push(u++)}f.push(y)}for(let d=0;d<i;d++)for(let y=0;y<n;y++){const _=f[d][y+1],S=f[d][y],b=f[d+1][y],E=f[d+1][y+1];(d!==0||a>0)&&m.push(_,S,E),(d!==i-1||l<Math.PI)&&m.push(S,b,E)}this.setIndex(m),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new px(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mx extends $t{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],u=[],f=new z,h=new z,p=new z;for(let m=0;m<=i;m++)for(let g=0;g<=r;g++){const x=g/r*s,v=m/i*Math.PI*2;h.x=(e+n*Math.cos(v))*Math.cos(x),h.y=(e+n*Math.cos(v))*Math.sin(x),h.z=n*Math.sin(v),o.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(h,f).normalize(),l.push(p.x,p.y,p.z),u.push(g/r),u.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=r;g++){const x=(r+1)*m+g-1,v=(r+1)*(m-1)+g-1,d=(r+1)*(m-1)+g,y=(r+1)*m+g;a.push(x,v,y),a.push(v,d,y)}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mx(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Rb extends lr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=G_,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gx extends At{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class Nb extends gx{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Du=new ot,eg=new z,tg=new z;class yA{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wf,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(eg),tg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(tg),n.updateMatrixWorld(),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class SA extends yA{constructor(){super(new ix(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pb extends gx{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new SA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ng(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=ng();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function ng(){return performance.now()}const ig=new ot;class Db{constructor(e,n,i=0,r=1/0){this.ray=new Ec(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Ef,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,n=!0,i=[]){return _h(e,this,i,n),i.sort(rg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)_h(e[r],this,i,n);return i.sort(rg),i}}function rg(t,e){return t.distance-e.distance}function _h(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)_h(s[a],e,n,!0)}}class Ub{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Gt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ib extends Or{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mf);function MA(){const t=q.useRef();return q.useEffect(()=>{const e=t.current;let n;try{n=new fA({canvas:e,antialias:!0,alpha:!0})}catch{return}n.setPixelRatio(Math.min(devicePixelRatio,2));const i=new pA,r=new Tn(50,1,.1,100);r.position.set(0,3.2,9),r.lookAt(0,0,0);const s=140,a=46,o=22,l=9,u=new Float32Array(s*a*3),f=new Float32Array(s*a*3);for(let E=0;E<s;E++)for(let C=0;C<a;C++){const R=(E*a+C)*3;u[R]=(E/(s-1)-.5)*o,u[R+2]=(C/(a-1)-.5)*l}const h=new $t;h.setAttribute("position",new mn(u,3)),h.setAttribute("color",new mn(f,3));const p=new xA(h,new dx({size:.05,vertexColors:!0,transparent:!0,opacity:.95}));p.position.x=3.5,i.add(p);const m=new Fe("#2dd4bf"),g=new Fe("#ef4444"),x=new Fe("#0b1215"),v=matchMedia("(prefers-reduced-motion: reduce)").matches,d=()=>{const E=e.clientWidth,C=e.clientHeight;n.setSize(E,C,!1),r.aspect=E/C,r.updateProjectionMatrix()};d(),addEventListener("resize",d);let y,_=performance.now();const S=new Fe,b=()=>{const E=v?2:(performance.now()-_)/1e3;for(let R=0;R<s;R++)for(let w=0;w<a;w++){const M=(R*a+w)*3,L=u[M],B=u[M+2],P=.35*Math.sin(L*.9+E*1.6)*Math.cos(B*.7+E*.6),W=Math.exp(-((L-6*Math.sin(E*.35))**2)/1.6)*.9*Math.sin(L*4-E*7);u[M+1]=P+W*Math.exp(-(B*B)/6);const U=1-Math.abs(B)/(l/2);S.copy(m).lerp(g,Math.min(Math.abs(W),1)*.85).lerp(x,1-U*.9),f[M]=S.r,f[M+1]=S.g,f[M+2]=S.b}h.attributes.position.needsUpdate=h.attributes.color.needsUpdate=!0;const C=document.documentElement.dir==="rtl"?-1:1;p.position.x=e.clientWidth<700?0:3.5*C,p.rotation.y=v?0:Math.sin(E*.08)*.12,n.render(i,r),y=requestAnimationFrame(b)};return b(),()=>{cancelAnimationFrame(y),removeEventListener("resize",d),n.dispose(),h.dispose()}},[]),c.jsx("canvas",{className:"wave",ref:t,"aria-hidden":"true"})}const EA={clock:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",coin:"M12 3c4.4 0 8 1.8 8 4s-3.6 4-8 4-8-1.8-8-4 3.6-4 8-4Zm-8 4v5c0 2.2 3.6 4 8 4s8-1.8 8-4V7m-16 5v5c0 2.2 3.6 4 8 4s8-1.8 8-4v-5",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",check:"M4 12.5 9 17 20 6",mic:"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-6 9a6 6 0 0 0 12 0M12 18v3",filter:"M3 12h3l2-6 4 12 3-9 2 3h4",compare:"M4 17l5-5 4 3 7-8M14 7h6v6",bell:"M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Zm4 4h4",floor:"M3 9l9-5 9 5-9 5-9-5Zm0 5 9 5 9-5",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4L15 12l-3-3 2.7-2.7Z",wave:"M2 12h3l2-5 3 10 3-12 3 9 2-2h4",noise:"M4 9v6M8 6v12M12 9v6M16 4v16M20 8v8",timer:"M12 8v5l3 2M9 2h6M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",log:"M5 4h11l3 3v13H5V4Zm4 6h6m-6 4h6",chat:"M4 5h16v11H8l-4 4V5Z",brain:"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 3 4 3 3 0 0 0 5 2V5a3 3 0 0 0-3-1Zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-3 4 3 3 0 0 1-5 2",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",boss:"M4 20V9l8-5 8 5v11M9 20v-6h6v6",lock:"M6 11h12v9H6v-9Zm2 0V8a4 4 0 0 1 8 0v3"};function wA({name:t,size:e=22}){return c.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:EA[t]})})}const TA="modulepreload",AA=function(t,e){return new URL(t,e).href},sg={},bA=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.allSettled(n.map(u=>{if(u=AA(u,i),u in sg)return;sg[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!i)for(let g=a.length-1;g>=0;g--){const x=a[g];if(x.href===u&&(!f||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":TA,f||(m.as="script"),m.crossOrigin="",m.href=u,l&&m.setAttribute("nonce",l),document.head.appendChild(m),f)return new Promise((g,x)=>{m.addEventListener("load",g),m.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},CA=q.lazy(()=>bA(()=>import("./Floor3D-vCTSeIjI.js"),[],import.meta.url)),ei={Healthy:"#22c55e",Warning:"#f5b301",Fault:"#ef4444"},ag={Fault:0,Warning:1,Healthy:2},og=()=>{try{const t=document.createElement("canvas");return!!(t.getContext("webgl2")||t.getContext("webgl"))}catch{return!1}};function qs({health:t,status:e,size:n=56}){const i=n/2-5,r=2*Math.PI*i;return c.jsxs("svg",{width:n,height:n,className:"ring-s",role:"img","aria-label":`${t}/100`,children:[c.jsx("circle",{cx:n/2,cy:n/2,r:i,stroke:"var(--line)",strokeWidth:"6",fill:"none"}),c.jsx("circle",{cx:n/2,cy:n/2,r:i,stroke:ei[e],strokeWidth:"6",fill:"none",strokeLinecap:"round",strokeDasharray:`${r*t/100} ${r}`,transform:`rotate(-90 ${n/2} ${n/2})`}),c.jsx("text",{x:"50%",y:"50%",dominantBaseline:"central",textAnchor:"middle",fill:"var(--text)",style:{font:`700 ${n*.3}px Inter, sans-serif`},children:t})]})}function RA({points:t}){if(!(t!=null&&t.length))return null;const e=360,n=90,i=t.length,r=o=>8+o*(e-16)/Math.max(i-1,1),s=o=>n-8-(n-16)*o/100,a=t.map((o,l)=>`${l?"L":"M"}${r(l).toFixed(1)},${s(o.health).toFixed(1)}`).join("");return c.jsxs("svg",{className:"spark",viewBox:`0 0 ${e} ${n}`,preserveAspectRatio:"none",children:[[60,30].map(o=>c.jsx("line",{x1:"0",x2:e,y1:s(o),y2:s(o),stroke:"var(--line)",strokeDasharray:"4 4"},o)),c.jsx("path",{d:a,stroke:"var(--accent)",strokeWidth:"2",fill:"none"}),t.map((o,l)=>c.jsx("circle",{cx:r(l),cy:s(o.health),r:"4",vectorEffect:"non-scaling-stroke",fill:o.data==="measured"?"var(--accent)":"var(--card)",stroke:"var(--accent)",strokeWidth:"1.5",children:c.jsx("title",{children:`${o.time} · ${o.health} · ${o.data}`})},l))]})}function NA({m:t,onClose:e}){const{t:n,lang:i}=We();return q.useEffect(()=>{const r=s=>s.key==="Escape"&&e();return addEventListener("keydown",r),()=>removeEventListener("keydown",r)},[e]),c.jsxs("aside",{className:"drawer",role:"dialog","aria-label":t.name,children:[c.jsx("button",{className:"x",onClick:e,"aria-label":n.close,children:"✕"}),c.jsxs("div",{style:{color:"var(--muted)"},children:[n.kind[t.kind]," · ",n.hall(t.hall)," · ",c.jsx("span",{className:"code ltr",children:t.code})]}),c.jsx("h2",{style:{fontSize:30,margin:"4px 0 0"},children:Cn(t,i)}),c.jsxs("div",{className:"big-ring",children:[c.jsx(qs,{health:t.health,status:t.status,size:112}),c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:26,fontWeight:700,color:ei[t.status]},children:n.status[t.status]}),t.simulated&&c.jsx("span",{className:"tag",children:n.simulated}),t.alarm&&t.alarm!=="ok"&&c.jsx("div",{style:{marginTop:6,fontSize:14},children:n.alarm[t.alarm]})]})]}),t.status!=="Healthy"&&c.jsxs("div",{className:"row",children:[c.jsx("span",{children:n.likelyCause}),c.jsx("span",{children:n.cause[t.cause??"null"]})]}),t.hours_abnormal!=null&&c.jsxs("div",{className:"row",children:[c.jsx("span",{children:n.abnormalFor}),c.jsx("span",{children:n.hours(t.hours_abnormal)})]}),c.jsxs("div",{className:"row",children:[c.jsx("span",{children:n.lastCheck}),c.jsx("span",{className:"ltr",children:t.last_check==="simulated"?n.simulated:t.last_check})]}),c.jsx("h3",{style:{marginTop:20,fontSize:15},children:n.trend}),c.jsx(RA,{points:t.trend}),c.jsxs("div",{className:"btns",style:{marginTop:18},children:[c.jsx("a",{className:"btn primary",href:`#/check/${t.code}`,children:n.checkBtn}),t.status!=="Healthy"&&c.jsx("a",{className:"btn",href:`#/repair/${t.code}`,children:n.repairBtn})]})]})}function PA({machines:t,onSelect:e}){const{t:n,lang:i}=We();return[...new Set(t.map(s=>s.hall))].map(s=>c.jsxs("div",{children:[c.jsx("div",{className:"hall-title",children:n.hall(s)}),c.jsx("div",{className:"grid2d",children:t.filter(a=>a.hall===s).map(a=>c.jsxs("div",{className:`tile ${a.status}`,onClick:()=>e(a.code),role:"button",tabIndex:0,onKeyDown:o=>o.key==="Enter"&&e(a.code),children:[c.jsx("div",{className:"nm",children:Cn(a,i)}),c.jsxs("div",{className:"sub",children:[c.jsx("span",{className:"dot",style:{background:ei[a.status]}})," ",n.status[a.status]]}),c.jsx("div",{className:"hv num",children:a.health})]},a.code))})]},s))}function LA(){const{t,lang:e}=We(),[n,i]=q.useState(null),[r,s]=q.useState(!1),[a,o]=q.useState("all"),[l,u]=q.useState(()=>og()?"3d":"2d"),[f,h]=q.useState(null);q.useEffect(()=>{const d=()=>fetch("api/overview").then(_=>_.json()).then(_=>{i(_),s(!1)}).catch(()=>s(!0));d();const y=setInterval(d,15e3);return()=>clearInterval(y)},[]);const p=q.useMemo(()=>n?n.machines.filter(d=>a==="all"||d.hall===a):[],[n,a]);if(r&&!n)return c.jsx("div",{className:"loading",children:t.offline});if(!n)return c.jsx("div",{className:"loading",children:t.loading});const m=p.filter(d=>d.status!=="Healthy").sort((d,y)=>ag[d.status]-ag[y.status]||d.health-y.health),g=[...p].sort((d,y)=>d.health-y.health).slice(0,6),x=n.machines.find(d=>d.code===f),v=[["Healthy",t.healthy,n.counts.Healthy,`${t.machines}`],["Warning",t.warning,n.counts.Warning,""],["Fault",t.fault,n.counts.Fault,""],[null,t.provenRepairs,n.proven_repairs,t.checkedBySound],[null,t.savings,Jl(n.savings),`${Jl(n.breakdown_cost)} ${t.perBreakdown}`]];return c.jsxs("div",{className:"floor",children:[c.jsxs("div",{className:"floor-head",children:[c.jsx("h1",{children:t.floorTitle}),c.jsx("span",{className:"factory",children:n.factory})]}),c.jsx("div",{className:"kpis",children:v.map(([d,y,_,S])=>c.jsxs("div",{className:"kpi",children:[c.jsxs("div",{className:"lbl",children:[d&&c.jsx("span",{className:"dot",style:{background:ei[d]}}),y]}),c.jsx("div",{className:"val num",children:_}),S&&c.jsx("div",{className:"sub",children:S})]},y))}),n.simulated>0&&c.jsxs("p",{className:"sim-note",children:[c.jsx("span",{className:"tag",children:t.simulated})," ",t.simNote(n.simulated,n.machines.length)]}),c.jsxs("div",{className:"toolbar",children:[c.jsx("div",{className:"chips",children:["all",...n.halls].map(d=>c.jsx("button",{className:a===d?"chip on":"chip",onClick:()=>o(d),children:d==="all"?t.allHalls:t.hall(d)},d))}),c.jsxs("div",{className:"seg",children:[c.jsx("button",{className:l==="3d"?"on":"",onClick:()=>u("3d"),disabled:!og(),children:t.view3d}),c.jsx("button",{className:l==="2d"?"on":"",onClick:()=>u("2d"),children:t.view2d})]})]}),c.jsxs("div",{className:"floor-body",children:[c.jsx("div",{children:l==="3d"?c.jsxs("div",{className:"stage",children:[c.jsx(q.Suspense,{fallback:c.jsx("div",{className:"loading",children:t.loading}),children:c.jsx(CA,{machines:p,selected:f,onSelect:h,lang:e})}),c.jsx("div",{className:"hint",children:t.dragHint})]}):c.jsx(PA,{machines:p,onSelect:h})}),c.jsxs("div",{className:"side",children:[c.jsxs("div",{className:"panel",children:[c.jsxs("h3",{children:[t.needsAttention," ",c.jsx("span",{className:"num",style:{color:"var(--muted)"},children:m.length})]}),m.length===0&&c.jsx("p",{style:{color:"var(--muted)",margin:0},children:t.nothing}),m.map(d=>c.jsxs("div",{className:f===d.code?"att sel":"att",onClick:()=>h(d.code),children:[c.jsx(qs,{health:d.health,status:d.status,size:50}),c.jsxs("div",{children:[c.jsxs("div",{className:"t1",children:[Cn(d,e)," ",c.jsx("span",{style:{color:ei[d.status],fontSize:14},children:t.status[d.status]}),d.simulated&&c.jsx("span",{className:"tag",children:t.simulated})]}),c.jsx("div",{className:"t2",children:t.cause[d.cause??"null"]}),d.hours_abnormal!=null&&c.jsxs("div",{className:"t2",children:[t.abnormalFor," ",t.hours(d.hours_abnormal)]})]})]},d.code))]}),c.jsxs("div",{className:"panel",children:[c.jsx("h3",{children:t.lowest}),g.map(d=>c.jsxs("div",{className:"rank",onClick:()=>h(d.code),children:[c.jsx("span",{style:{width:118},children:Cn(d,e)}),c.jsx("span",{className:"bar",children:c.jsx("i",{style:{width:`${d.health}%`,background:ei[d.status]}})}),c.jsx("span",{className:"n",children:d.health})]},d.code))]})]})]}),x&&c.jsx(NA,{m:x,onClose:()=>h(null)})]})}const DA=["clock","coin","user","check"],UA=["mic","filter","compare","bell"],IA=["timer","floor","wrench","check","noise","clock","log","chat"],kA=["timer","floor","brain","check"],FA=["user","eye","wrench","boss"];function ss({id:t,kicker:e,title:n,text:i,alt:r,children:s}){return c.jsx("section",{id:t,className:r?"block alt":"block",children:c.jsxs("div",{className:"wrap",children:[c.jsxs("div",{className:"intro",children:[c.jsx("span",{className:"kicker",children:e}),c.jsx("h2",{children:n}),i&&c.jsx("p",{children:i})]}),s]})})}function fa({items:t,icons:e,cols:n="g4",numbered:i,bad:r}){return c.jsx("div",{className:`grid ${n}`,children:t.map(([s,a],o)=>c.jsxs("div",{className:"card",children:[i?c.jsxs("span",{className:"step-n",children:["0",o+1]}):null,c.jsx("div",{className:r?"icon bad":"icon",children:c.jsx(wA,{name:e[o]})}),c.jsx("h3",{children:s}),c.jsx("p",{children:a})]},o))})}function OA(){const{t,lang:e}=We();return c.jsxs("div",{className:"phone",children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[c.jsx("b",{children:e==="ur"?"لوم 07":"Loom 07"}),c.jsx("span",{className:"tag",children:e==="ur"?"مثال":"example"})]}),c.jsxs("div",{className:"big-ring",children:[c.jsx(qs,{health:31,status:"Warning",size:110}),c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:24,fontWeight:700,color:"var(--warn)"},children:t.status.Warning}),c.jsx("div",{style:{color:"var(--muted)",fontSize:14},children:t.likelyCause}),c.jsx("div",{style:{fontWeight:600},children:t.cause.bearing})]})]}),c.jsx("div",{className:"card",style:{padding:14,background:"var(--card2)"},children:c.jsx("p",{style:{fontSize:14},children:e==="ur"?"⚠️ خبردار: لوم 07 (ہال اے) کی آواز عام نہیں۔ صحت 31/100۔ آج ہی چیک کریں۔":"⚠️ WARNING: Loom 07 (Hall A) does not sound normal. Health 31/100. Check today."})})]})}function Uu(){const{t}=We();return c.jsxs("a",{className:"btn primary",href:"#/floor",children:[t.ctaFloor," →"]})}function BA(){const{t}=We(),[e,n]=q.useState(null);return q.useEffect(()=>{fetch("api/results").then(i=>i.json()).then(n).catch(()=>n({measured:!1}))},[]),c.jsxs(c.Fragment,{children:[c.jsxs("section",{className:"hero",children:[c.jsx(MA,{}),c.jsx("div",{className:"wrap",children:c.jsxs("div",{className:"hero-in",children:[c.jsx("span",{className:"kicker",children:t.heroKicker}),c.jsx("h1",{children:t.heroTitle}),c.jsx("p",{className:"lead",children:t.heroText}),c.jsxs("div",{className:"btns",children:[c.jsx(Uu,{}),c.jsx("a",{className:"btn",href:"#how",onClick:i=>{i.preventDefault(),document.getElementById("how").scrollIntoView()},children:t.ctaHow}),Xp]}),c.jsx("div",{className:"badges",children:t.heroBadges.map(i=>c.jsx("span",{className:"badge",children:i},i))})]})})]}),Xp,c.jsx(ss,{kicker:t.problemKicker,title:t.problemTitle,children:c.jsx(fa,{items:t.problems,icons:DA,bad:!0})}),c.jsx("section",{className:"block alt",children:c.jsxs("div",{className:"wrap split",children:[c.jsxs("div",{children:[c.jsx("span",{className:"kicker",children:t.solutionKicker}),c.jsx("h2",{children:t.solutionTitle}),c.jsx("p",{className:"lead",children:t.solutionText}),c.jsx(Uu,{})]}),c.jsx(OA,{})]})}),c.jsx(ss,{id:"how",kicker:t.howKicker,title:t.ctaHow,children:c.jsx(fa,{items:t.how,icons:UA,numbered:!0})}),c.jsx(ss,{kicker:t.featKicker,title:t.featTitle,alt:!0,children:c.jsx(fa,{items:t.features,icons:IA})}),c.jsxs(ss,{kicker:t.whyKicker,title:t.whyTitle,children:[c.jsx(fa,{items:t.why,icons:kA}),c.jsx("div",{className:"quote",children:t.whyLine})]}),c.jsx(ss,{kicker:t.useKicker,title:t.useTitle,alt:!0,children:c.jsx(fa,{items:t.uses,icons:FA,cols:"g2"})}),c.jsxs(ss,{kicker:t.accKicker,title:t.accTitle,text:t.accText,children:[e!=null&&e.measured?c.jsx("div",{className:"stats",children:[[e.auc_one.toFixed(2),t.accOne],[e.auc_three.toFixed(2),t.accThree],[`${Math.round(e.caught_one*100)}%`,t.accCaughtOne],[`${Math.round(e.caught_three*100)}%`,t.accCaughtThree]].map(([i,r])=>c.jsxs("div",{className:"card stat",children:[c.jsx("div",{className:"num",children:i}),c.jsx("div",{className:"lbl",children:r})]},r))}):e?c.jsx("p",{className:"note",children:t.accNone}):null,c.jsx("p",{className:"note",children:t.accNote})]}),c.jsx("section",{className:"block alt cta-band",children:c.jsxs("div",{className:"wrap",children:[c.jsx("span",{className:"kicker",children:t.costKicker}),c.jsx("h2",{children:t.costTitle}),c.jsx("p",{className:"lead",style:{marginInline:"auto"},children:t.costText}),c.jsx(Uu,{})]})}),c.jsx("footer",{children:t.footer})]})}const vx=[[100,"100 Hz"],[500,"500"],[1e3,"1 kHz"],[2e3,"2 kHz"],[4e3,"4 kHz"]],Af=(t,e)=>t.reduce((n,i,r)=>Math.abs(i-e)<Math.abs(t[n]-e)?r:n,0),_x=t=>t>=1e3?`${(t/1e3).toFixed(2)} kHz`:`${Math.round(t)} Hz`,Pa=t=>(t>0?"+":"")+t.toFixed(1),Iu="#f59e0b",ku="#2dd4bf",lg="#ef4444",cg="#5b6f74";function xx({tip:t}){return t?c.jsx("div",{className:"ctip",style:{left:`${t.x}%`,top:t.y},children:t.lines.map((e,n)=>c.jsx("div",{className:n?"":"h",children:e},n))}):null}function zA({diff:t,freqs:e}){const{t:n}=We(),[i,r]=q.useState(null),s=640,a=230,o=46,l=8,u=10,f=28,h=t.length,p=Math.max(10,Math.ceil(Math.max(...t.map(Math.abs))+1)),m=(s-o-l)/h,g=v=>u+(p-v)*(a-u-f)/(2*p),x=[p,p/2,0,-p/2,-p].map(v=>Math.round(v));return c.jsxs("div",{className:"chart",children:[c.jsxs("div",{className:"legend",children:[c.jsxs("span",{children:[c.jsx("i",{style:{background:lg}}),n.louderBar]}),c.jsxs("span",{children:[c.jsx("i",{style:{background:cg}}),n.nearBar]})]}),c.jsxs("div",{className:"plot",onMouseLeave:()=>r(null),children:[c.jsxs("svg",{viewBox:`0 0 ${s} ${a}`,role:"img","aria-label":n.changed,children:[x.map(v=>c.jsxs("g",{children:[c.jsx("line",{x1:o,x2:s-l,y1:g(v),y2:g(v),stroke:v===0?"#3a4c52":"var(--line)"}),c.jsx("text",{x:o-8,y:g(v),className:"ax",textAnchor:"end",dominantBaseline:"central",children:Pa(v).replace(".0","")})]},v)),t.map((v,d)=>{const y=Math.min(g(v),g(0)),_=Math.max(Math.abs(g(v)-g(0)),1.5);return c.jsx("rect",{x:o+d*m+1,y,width:Math.max(m-2,1),height:_,rx:"2",fill:v>=3?lg:cg,opacity:i&&i.i!==d?.55:1},d)}),vx.map(([v,d])=>{const y=Af(e,v);return c.jsx("text",{x:o+(y+.5)*m,y:a-8,className:"ax",textAnchor:"middle",children:d},v)}),c.jsx("text",{x:12,y:(a-f)/2,className:"ax",transform:`rotate(-90 12 ${(a-f)/2})`,textAnchor:"middle",children:"dB"}),t.map((v,d)=>c.jsx("rect",{x:o+d*m,y:u,width:m,height:a-u-f,fill:"transparent",onMouseEnter:()=>r({i:d,x:(o+(d+.5)*m)/s*100,y:6,lines:[_x(e[d]),`${Pa(v)} ${n.dbVsNormal}`]})},"h"+d))]}),c.jsx(xx,{tip:i})]})]})}const pa=[[0,[11,18,21]],[.35,[19,78,74]],[.68,[45,212,191]],[1,[254,240,138]]],jA=t=>{for(let e=1;e<pa.length;e++){const[n,i]=pa[e],[r,s]=pa[e-1];if(t<=n){const a=(t-r)/(n-r);return s.map((o,l)=>Math.round(o+a*(i[l]-o)))}}return pa[pa.length-1][1]};function HA({picture:t,freqs:e}){const{t:n}=We(),i=q.useRef(null);return q.useEffect(()=>{const{bands:r,frames:s,values:a}=t,o=i.current;o.width=s,o.height=r;const l=o.getContext("2d"),u=l.createImageData(s,r);for(let f=0;f<r;f++)for(let h=0;h<s;h++){const[p,m,g]=jA(a[f*s+h]/255),x=((r-1-f)*s+h)*4;u.data.set([p,m,g,255],x)}l.putImageData(u,0,0)},[t]),c.jsxs("div",{className:"chart",children:[c.jsxs("div",{className:"spec",children:[c.jsx("div",{className:"yl",children:[[4e3,"4 kHz"],[1e3,"1 kHz"],[500,"500"],[100,"100 Hz"]].map(([r,s])=>c.jsx("span",{style:{bottom:`${(Af(e,r)+.5)/e.length*100}%`},children:s},r))}),c.jsx("canvas",{ref:i,role:"img","aria-label":n.spectro})]}),c.jsxs("div",{className:"spec-x",children:[c.jsx("span",{children:"0"}),c.jsx("span",{children:n.seconds}),c.jsx("span",{children:t.seconds})]}),c.jsxs("div",{className:"ramp",children:[c.jsx("span",{children:n.quiet}),c.jsx("i",{}),c.jsx("span",{children:n.loud})]})]})}function VA({before:t,after:e,freqs:n}){const{t:i}=We(),[r,s]=q.useState(null),a=640,o=230,l=46,u=8,f=10,h=28,p=e.length,m=[...e,...t||[]],g=Math.max(10,Math.ceil(Math.max(...m.map(Math.abs))+1)),x=_=>l+_*(a-l-u)/(p-1),v=_=>f+(g-_)*(o-f-h)/(2*g),d=_=>_.map((S,b)=>`${b?"L":"M"}${x(b).toFixed(1)},${v(S).toFixed(1)}`).join(""),y=[g,g/2,0,-g/2,-g].map(_=>Math.round(_));return c.jsxs("div",{className:"chart",children:[c.jsxs("div",{className:"legend",children:[t&&c.jsxs("span",{children:[c.jsx("i",{className:"ln dash",style:{borderColor:Iu}}),i.beforeLbl]}),c.jsxs("span",{children:[c.jsx("i",{className:"ln",style:{borderColor:ku}}),i.afterLbl]})]}),c.jsxs("div",{className:"plot",onMouseLeave:()=>s(null),children:[c.jsxs("svg",{viewBox:`0 0 ${a} ${o}`,role:"img","aria-label":i.compare,onMouseMove:_=>{const S=_.currentTarget.getBoundingClientRect(),b=(_.clientX-S.left)/S.width*a,E=Math.max(0,Math.min(p-1,Math.round((b-l)/(a-l-u)*(p-1))));s({i:E,x:x(E)/a*100,y:6,lines:[_x(n[E]),...t?[`${i.beforeLbl}: ${Pa(t[E])} dB`]:[],`${i.afterLbl}: ${Pa(e[E])} dB`]})},children:[y.map(_=>c.jsxs("g",{children:[c.jsx("line",{x1:l,x2:a-u,y1:v(_),y2:v(_),stroke:_===0?"#3a4c52":"var(--line)"}),c.jsx("text",{x:l-8,y:v(_),className:"ax",textAnchor:"end",dominantBaseline:"central",children:Pa(_).replace(".0","")})]},_)),vx.map(([_,S])=>c.jsx("text",{x:x(Af(n,_)),y:o-8,className:"ax",textAnchor:"middle",children:S},_)),r&&c.jsx("line",{x1:x(r.i),x2:x(r.i),y1:f,y2:o-h,stroke:"var(--muted)",strokeDasharray:"3 3"}),t&&c.jsx("path",{d:d(t),stroke:Iu,strokeWidth:"2",strokeDasharray:"6 4",fill:"none"}),c.jsx("path",{d:d(e),stroke:ku,strokeWidth:"2",fill:"none"}),r&&t&&c.jsx("circle",{cx:x(r.i),cy:v(t[r.i]),r:"4.5",fill:Iu,stroke:"var(--card)",strokeWidth:"2"}),r&&c.jsx("circle",{cx:x(r.i),cy:v(e[r.i]),r:"4.5",fill:ku,stroke:"var(--card)",strokeWidth:"2"})]}),c.jsx(xx,{tip:r})]})]})}async function Ke(t,e){let n;try{n=await fetch("api/"+t,e===void 0?void 0:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch{throw Object.assign(new Error("offline"),{problem:"offline"})}const i=await n.json().catch(()=>({}));if(!n.ok)throw Object.assign(new Error(i.problem||i.error||"error"),{problem:i.problem,detail:i.error});return i}const bf=t=>new Promise((e,n)=>{const i=new FileReader;i.onload=()=>e(String(i.result).split(",")[1]),i.onerror=n,i.readAsDataURL(t)});function GA(t,e){const n=new ArrayBuffer(44+t.length*2),i=new DataView(n),r=(o,l)=>[...l].forEach((u,f)=>i.setUint8(o+f,u.charCodeAt(0)));r(0,"RIFF"),i.setUint32(4,36+t.length*2,!0),r(8,"WAVE"),r(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),r(36,"data"),i.setUint32(40,t.length*2,!0);for(let o=0;o<t.length;o++)i.setInt16(44+o*2,Math.max(-1,Math.min(1,t[o]))*32767,!0);let s="";const a=new Uint8Array(n);for(let o=0;o<a.length;o+=32768)s+=String.fromCharCode.apply(null,a.subarray(o,o+32768));return btoa(s)}class Ac{async start(e,n){var u;if(!((u=navigator.mediaDevices)!=null&&u.getUserMedia))throw Object.assign(new Error("mic"),{problem:"micBlocked"});const i=new(window.AudioContext||window.webkitAudioContext);let r;try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}})}catch{throw i.close(),Object.assign(new Error("mic"),{problem:"micDenied"})}await i.resume();const s=[],a=i.createMediaStreamSource(r),o=i.createScriptProcessor(4096,1,1),l=Date.now();return new Promise((f,h)=>{o.onaudioprocess=p=>{const m=p.inputBuffer.getChannelData(0);s.push(new Float32Array(m));let g=0;for(const v of m)g+=v*v;const x=e-(Date.now()-l)/1e3;n==null||n({level:Math.sqrt(g/m.length),left:Math.max(0,Math.ceil(x))}),x<=0&&this.stop()},a.connect(o),o.connect(i.destination),this.stop=async()=>{this.stop=()=>{},o.disconnect();const p=!!r.getAudioTracks()[0].getSettings().noiseSuppression;r.getTracks().forEach(b=>b.stop());const m=i.sampleRate;i.close();let g=0;for(const b of s)g+=b.length;let x=new Float32Array(g),v=0;for(const b of s)x.set(b,v),v+=b.length;if(x=x.subarray(Math.min(g,Math.round(m*.4))),x.length<m*.5)return h(Object.assign(new Error("short"),{problem:"tooShort"}));const d=new OfflineAudioContext(1,Math.ceil(x.length*16e3/m),16e3),y=d.createBuffer(1,x.length,m);y.copyToChannel(x,0);const _=d.createBufferSource();_.buffer=y,_.connect(d.destination),_.start();const S=(await d.startRendering()).getChannelData(0);f({data:GA(S,16e3),name:"recording.wav",source:"recorded",cleaned:p})}})}stop(){}}function Hs(t,e,n){const i=window.speechSynthesis;if(!i)return;const r=()=>{const s=i.getVoices(),a=p=>s.find(m=>m.lang.replace("_","-").toLowerCase().startsWith(p)),o=e&&a("ur"),l=n&&a("hi"),u=a("en-in"),f=new SpeechSynthesisUtterance(o?e:l?n:t),h=o||l||u;h&&(f.voice=h,f.lang=h.lang),f.rate=.92,i.cancel(),i.speak(f),window.__mkU=f};i.getVoices().length?r():setTimeout(r,400)}const La=()=>{var t;return(t=window.speechSynthesis)==null?void 0:t.cancel()},WA={en:{healthy:"Healthy",bearing:"Worn bearing",rubbing:"Rubbing",imbalance:"Imbalance",after_repair:"After repair",real_normal:"Real: normal pump",real_fault:"Real: faulty pump"},ur:{healthy:"ٹھیک",bearing:"خراب بیئرنگ",rubbing:"رگڑ",imbalance:"بیلنس",after_repair:"مرمت کے بعد",real_normal:"اصل: ٹھیک پمپ",real_fault:"اصل: خراب پمپ"}},ug=(t,e)=>{const n=t.replace(/^\d+_/,"").replace(/\.wav$/,""),i=WA[e][n]||n;return n==="real_fault"?`${i} ${t.startsWith("2")?"A":"B"}`:i};function bc({seconds:t=10,demoClips:e=[],highlight:n,onSound:i,busy:r,label:s,sources:a=["record","upload","demo"]}){const{t:o,lang:l}=We(),[u,f]=q.useState("record"),[h,p]=q.useState(null),[m,g]=q.useState(null),x=q.useRef(null),v=q.useRef(null);q.useEffect(()=>()=>{var _;return(_=x.current)==null?void 0:_.stop()},[]),q.useEffect(()=>{const _=v.current;if(!_||!h)return;_.width=_.clientWidth*2,_.height=72;const S=_.getContext("2d"),b=Math.floor(_.width/10);S.clearRect(0,0,_.width,_.height),S.fillStyle="#2dd4bf",h.levels.slice(-b).forEach((E,C)=>{const R=Math.max(4,Math.min(70,E*300));S.fillRect(C*10,36-R/2,6,R)})},[h]);const d=async()=>{g(null);const _=new Ac;x.current=_;const S=[];p({left:t,levels:S});try{const b=await _.start(t,({level:E,left:C})=>{S.push(E),p({left:C,levels:[...S]})});p(null),i({...b,label:o.src.record}),b.cleaned&&g(o.filtered)}catch(b){p(null),g(o[b.problem]||o.micDenied)}},y=async _=>{var b;const S=(b=_.target.files)==null?void 0:b[0];_.target.value="",S&&i({data:await bf(S),name:S.name,source:"uploaded",label:S.name})};return c.jsxs("div",{className:"sound-in",children:[s&&c.jsx("div",{className:"lbl-sm",children:s}),c.jsx("div",{className:"seg left",role:"tablist",children:a.map(_=>c.jsx("button",{role:"tab","aria-selected":u===_,className:u===_?"on":"",disabled:!!h,onClick:()=>{f(_),g(null)},children:o.src[_]},_))}),u==="record"&&c.jsxs("div",{className:"rec-box",children:[h?c.jsxs("button",{className:"btn rec",onClick:()=>{var _;return(_=x.current)==null?void 0:_.stop()},children:["■ ",o.stop]}):c.jsxs("button",{className:"btn primary",onClick:d,disabled:r,children:["● ",o.recordBtn(t)]}),c.jsxs("div",{className:"rec-side",children:[c.jsx("div",{children:h?o.listening(h.left):o.holdStill}),h&&c.jsx("canvas",{ref:v,className:"levels"})]})]}),u==="upload"&&c.jsxs("label",{className:"drop"+(r?" off":""),children:[c.jsx("input",{type:"file",accept:"audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff",onChange:y,disabled:r}),c.jsx("b",{children:o.chooseFile}),c.jsx("span",{children:o.fileTypes})]}),u==="demo"&&c.jsxs("div",{children:[c.jsx("div",{className:"chips",children:e.map(_=>c.jsx("button",{className:"chip"+(n&&_.includes(n)?" hl":""),disabled:r,onClick:()=>i({demo:_,label:ug(_,l),source:"simulated clip"}),children:ug(_,l)},_))}),e.length>0&&e.every(_=>_.includes("real"))?c.jsxs("p",{className:"small-note",children:[c.jsx("span",{className:"tag real",children:o.tags.realClip})," ",o.demoRealNote]}):c.jsxs("p",{className:"small-note",children:[c.jsx("span",{className:"tag",children:o.simulated})," ",o.demoNote]})]}),m&&c.jsx("p",{className:"warn-line",children:m})]})}function ho({machines:t,code:e,onPick:n,extra:i}){const{t:r,lang:s}=We(),a=[...new Set(t.map(o=>o.hall))];return c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:r.machine}),c.jsx("select",{value:e||"",onChange:o=>n(o.target.value),children:a.map(o=>c.jsx("optgroup",{label:r.hall(o),children:t.filter(l=>l.hall===o).map(l=>c.jsxs("option",{value:l.code,children:[Cn(l,s)," · ",r.status[l.status]," · ",l.health,(i==null?void 0:i(l))||""]},l.code))},o))})]})}function Cf({to:t,text:e}){const n=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});return c.jsxs("div",{className:"wa",children:[c.jsxs("div",{className:"wa-head",children:[c.jsx("span",{className:"wa-av",children:t[0]}),t]}),c.jsx("div",{className:"wa-body",children:c.jsxs("div",{className:"wa-msg",children:[e,c.jsxs("span",{className:"wa-t",children:[n," ✓✓"]})]})})]})}function Cc({title:t,onClose:e,children:n}){return q.useEffect(()=>{const i=r=>r.key==="Escape"&&e();return addEventListener("keydown",i),()=>removeEventListener("keydown",i)},[e]),c.jsx("div",{className:"modal-bg",onClick:e,children:c.jsxs("div",{className:"modal",role:"dialog","aria-label":t,onClick:i=>i.stopPropagation(),children:[c.jsx("button",{className:"x",onClick:e,"aria-label":"Close",children:"✕"}),c.jsx("h3",{children:t}),n]})})}const eo=({status:t})=>{const{t:e}=We();return c.jsx("span",{className:"st "+t,children:e.status[t]})};function yx({items:t}){return c.jsx("div",{className:"kpis",children:t.map(([e,n,i,r])=>c.jsxs("div",{className:"kpi",children:[c.jsxs("div",{className:"lbl",children:[r&&c.jsx("span",{className:"dot",style:{background:r}}),e]}),c.jsx("div",{className:"val num",children:n}),i&&c.jsx("div",{className:"sub",children:i})]},e))})}const It=(t,e)=>e.problem[t==null?void 0:t.problem]||(t!=null&&t.detail?`${t.detail}`:e.problem.offline),fo=(t,e)=>{const[n,i]=q.useState(null),[r,s]=q.useState(null),a=q.useCallback(()=>{Ke("overview").then(h=>i(h.machines)).catch(h=>s(h.problem||"offline"))},[]);q.useEffect(a,[a]);const o={Fault:0,Warning:1,Healthy:2},l=n&&(localStorage.getItem("mka-code")&&n.some(h=>h.code===localStorage.getItem("mka-code"))?localStorage.getItem("mka-code"):[...n].sort((h,p)=>o[h.status]-o[p.status]||h.health-p.health)[0].code),u=n&&n.some(h=>h.code===t)?t:l;return q.useEffect(()=>{u&&localStorage.setItem("mka-code",u)},[u]),{machines:n,code:u,pick:h=>{location.hash=`#/${e}/${h}`},error:r,refresh:a}};function $A(t,e,n){if(t.status==="Healthy")return n.plain.healthy;if(t.cause==="imbalance")return n.plain.imbalance;const i=t.diff.reduce((r,s,a)=>s>t.diff[r]?a:r,0);return t.diff[i]<3?n.plain.pattern:n.plain.louder(e[i],t.diff[i])}function XA({r:t,extra:e}){const{t:n}=We();return c.jsxs("div",{className:"res-head",children:[c.jsx(qs,{health:t.health,status:t.status,size:150}),c.jsxs("div",{children:[c.jsx("div",{className:"res-status",style:{color:ei[t.status]},children:n.status[t.status]}),c.jsx("div",{className:"muted num-ok",children:n.level(t.index)}),e]})]})}function xh({clips:t}){const{t:e}=We();return c.jsx("div",{className:"clip-notes",children:t.map((n,i)=>c.jsxs("div",{className:"clip-note",children:[c.jsxs("div",{className:"cn-top",children:[c.jsx("b",{children:e.clipN(i+1)}),n.ok?c.jsxs("span",{children:[c.jsx(eo,{status:n.status})," · ",c.jsx("span",{className:"num",children:n.health})]}):c.jsx("span",{className:"bad-txt",children:e.notJudged}),c.jsxs("span",{className:"noise "+n.noise,title:e.noiseTitle,children:[e.noise[n.noise],n.audible_share!=null&&c.jsx("span",{className:"meter",children:c.jsx("i",{style:{width:`${n.audible_share*100}%`}})})]})]}),n.messages.length>0&&c.jsx("ul",{className:"msgs ltr",children:n.messages.map((r,s)=>c.jsx("li",{children:r},s))})]},i))})}function qA({code:t,name:e,onClose:n}){const{t:i}=We(),[r,s]=q.useState(null);return q.useEffect(()=>{Ke("phone").then(s).catch(()=>{})},[]),c.jsxs(Cc,{title:`${i.qr} · ${e}`,onClose:n,children:[c.jsx("p",{className:"muted",children:i.qrText}),c.jsx("img",{className:"qr",src:`api/qr?code=${t}`,alt:`QR code for ${e}`,width:"230",height:"230"}),r&&c.jsxs("p",{className:"code-line ltr",children:[r.base,"/#/check/",t]}),r&&c.jsx("p",{className:"small-note",children:r.wifi?r.mic?i.qrMic:i.qrNoMic:i.qrNoWifi}),c.jsx("a",{className:"btn sm",href:"api/qr/labels.pdf",target:"_blank",rel:"noreferrer",children:i.printLabels})]})}function YA({info:t,onSaved:e}){const{t:n}=We(),[i,r]=q.useState(null),[s,a]=q.useState(!1),o=async l=>{a(!0),r(null);try{const u=await Ke("background",{code:t.code,data:l.data,name:l.name});r(n.bgSaved(u.seconds)),e()}catch(u){r(n.problem[u.problem]||u.message)}a(!1)};return c.jsxs("details",{className:"fold",children:[c.jsxs("summary",{children:[n.hallNoise," ",c.jsxs("span",{className:"muted",children:["· ",n.bgState[t.background||"none"]]})]}),c.jsx("p",{className:"muted",children:n.bgExplain}),c.jsx(bc,{seconds:5,onSound:o,busy:s}),i&&c.jsx("p",{className:"ok-line",children:i})]})}function KA({routeCode:t}){var U,j;const{t:e,lang:n}=We(),{machines:i,code:r,pick:s,error:a,refresh:o}=fo(t,"check"),[l,u]=q.useState(null),[f,h]=q.useState("quick"),[p,m]=q.useState([]),[g,x]=q.useState(null),[v,d]=q.useState(!1),[y,_]=q.useState(null),[S,b]=q.useState(null),[E,C]=q.useState(!1),R=q.useCallback(()=>r&&Ke(`machine?code=${r}`).then(u).catch(Y=>_(Y.problem||"offline")),[r]);q.useEffect(()=>(u(null),m([]),x(null),b(null),_(null),R(),La),[r,R]);const w=async Y=>{d(!0),_(null),x(null),b(null);try{const D=await Ke("check",{code:r,clips:Y.map(({label:Z,cleaned:H,...te})=>te)});x(D),D.result&&Hs(...D.speech)}catch(D){_(D.problem||"offline")}d(!1)},M=Y=>{const D=f==="quick"?[Y]:[...p,Y].slice(0,3);m(D),f==="quick"||D.length===3?w(D):x(null)},L=async()=>{try{const Y=await Ke("check/save",{id:g.id});b(Y),R(),o()}catch(Y){_(Y.problem||"offline")}};if(a)return c.jsx("div",{className:"loading",children:e.problem[a]||e.offline});if(!i||!l)return c.jsx("div",{className:"loading",children:e.loading});const B=Cn(l,n),P=g==null?void 0:g.result,W=P&&e.alertMsg({name:B,hall:e.hall(l.hall),health:P.health},P.status,e.cause[P.cause??"null"]);return c.jsxs("div",{className:"page",children:[c.jsxs("div",{className:"page-head",children:[c.jsxs("div",{children:[c.jsx("h1",{children:e.checkTitle}),c.jsx("p",{className:"muted",children:e.checkSub})]}),c.jsxs("div",{className:"head-tools",children:[c.jsx(ho,{machines:i,code:r,onPick:s}),c.jsxs("button",{className:"btn sm",onClick:()=>C(!0),children:["▦ ",e.qr]})]})]}),c.jsxs("div",{className:"check-top",children:[c.jsxs("section",{className:"panel big",children:[c.jsx("div",{className:"seg left mode",children:["quick","sure"].map(Y=>c.jsx("button",{className:f===Y?"on":"",disabled:v,onClick:()=>{h(Y),m([]),x(null),b(null)},children:e.mode[Y]},Y))}),f==="sure"&&c.jsx("p",{className:"small-note",children:e.sureExplain}),f==="sure"&&c.jsx("div",{className:"clip-slots",children:[0,1,2].map(Y=>{var D;return c.jsxs("div",{className:"slot"+(p[Y]?" full":Y===p.length?" now":""),children:[c.jsx("b",{children:e.clipN(Y+1)}),c.jsx("span",{children:((D=p[Y])==null?void 0:D.label)||"—"})]},Y)})}),c.jsx(bc,{demoClips:l.demo_clips,onSound:M,busy:v||f==="sure"&&p.length===3}),f==="sure"&&p.length>0&&p.length<3&&!v&&c.jsxs("div",{className:"btns",children:[c.jsxs("button",{className:"btn sm",onClick:()=>w(p),children:[e.checkNow," (",p.length,")"]}),c.jsx("button",{className:"btn sm ghost",onClick:()=>{m([]),x(null)},children:e.again})]}),f==="sure"&&p.length===3&&!v&&c.jsx("button",{className:"btn sm ghost",onClick:()=>{m([]),x(null),b(null)},children:e.again}),c.jsx(YA,{info:l,onSaved:R})]}),c.jsxs("aside",{className:"panel now-card",children:[c.jsxs("div",{className:"lbl-sm",children:[e.hall(l.hall)," · ",c.jsx("span",{className:"num",children:l.code})]}),c.jsx("h2",{className:"m-name",children:B}),c.jsxs("div",{className:"big-ring",children:[c.jsx(qs,{health:l.health,status:l.status,size:86}),c.jsxs("div",{children:[c.jsx(eo,{status:l.status}),l.simulated&&c.jsx("div",{children:c.jsx("span",{className:"tag",children:e.simulated})}),l.alarm&&l.alarm!=="ok"&&c.jsx("div",{className:"muted small",children:e.alarm[l.alarm]})]})]}),c.jsx("div",{className:"lbl-sm",children:e.savedChecks}),l.history.length===0&&c.jsx("p",{className:"small-note",children:e.noChecks}),c.jsx("div",{className:"hist",children:l.history.map((Y,D)=>c.jsxs("div",{className:"hist-row",children:[c.jsxs("div",{className:"hr-top",children:[c.jsx("span",{className:"dot",style:{background:ei[Y.status]}}),c.jsx("span",{className:"num",children:Y.time}),c.jsx("span",{className:"num",children:Y.health}),Y.simulated&&c.jsx("span",{className:"tag",children:e.simulated})]}),Y.clip&&c.jsx("audio",{controls:!0,preload:"none",src:`api/evidence/${Y.clip}`})]},D))})]})]}),v&&c.jsxs("div",{className:"panel busy",children:[c.jsx("span",{className:"spin"}),e.analysing]}),y&&c.jsx("div",{className:"panel bad-box",children:e.problem[y]||y}),g&&c.jsxs("section",{className:"result",children:[!P&&c.jsxs("div",{className:"panel bad-box",children:[c.jsx("h3",{children:e.notJudged}),c.jsx(xh,{clips:g.clips})]}),P&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"panel res-card",children:[c.jsx(XA,{r:P}),c.jsxs("div",{className:"res-words",children:[P.status!=="Healthy"&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"lbl-sm",children:e.likelyCause}),c.jsx("div",{className:"cause",children:e.cause[P.cause??"null"]})]}),c.jsx("p",{children:$A(P,g.freqs,e)}),c.jsxs("div",{className:"tags",children:[g.simulated&&c.jsx("span",{className:"tag",children:e.tags.simClip}),((U=g.clips)==null?void 0:U.some(Y=>Y.source==="real recording"))&&c.jsx("span",{className:"tag real",children:e.tags.realClip}),P.synthetic&&c.jsx("span",{className:"tag",children:e.tags.simAI}),!P.own_baseline&&c.jsx("span",{className:"tag grey",children:e.tags.noOwn}),P.clips>1&&c.jsx("span",{className:"tag grey",children:e.tags.clips(P.clips)})]}),P.synthetic&&!g.simulated&&c.jsx("p",{className:"warn-line",children:e.realOnSynthetic}),c.jsxs("div",{className:"btns",children:[c.jsxs("button",{className:"btn sm",onClick:()=>Hs(...g.speech),children:["🔊 ",e.readAloud]}),S?c.jsxs("button",{className:"btn sm",disabled:!0,children:["✓ ",e.saved]}):c.jsx("button",{className:"btn sm primary",onClick:L,children:e.save}),S&&P.status!=="Healthy"&&c.jsxs("a",{className:"btn sm primary",href:`#/repair/${r}`,children:[e.startRepair," →"]})]}),S&&c.jsx("p",{className:S.alarm==="alarm"?"warn-line":"ok-line",children:e.alarmAfterSave[S.alarm]})]}),c.jsx(xh,{clips:g.clips})]}),c.jsxs("div",{className:"grid g2 charts",children:[c.jsxs("div",{className:"panel",children:[c.jsx("h3",{children:e.changed}),c.jsx(zA,{diff:P.diff,freqs:g.freqs})]}),c.jsxs("div",{className:"panel",children:[c.jsx("h3",{children:e.spectro}),c.jsx(HA,{picture:g.picture,freqs:g.freqs})]})]}),c.jsxs("div",{className:"grid g2 charts",children:[c.jsxs("div",{className:"panel",children:[c.jsx("h3",{children:e.whatsapp}),c.jsx(Cf,{to:e.group,text:W})]}),c.jsxs("div",{className:"panel",children:[c.jsx("h3",{children:e.listen}),(j=S==null?void 0:S.saved)!=null&&j.clip?c.jsx("audio",{controls:!0,src:`api/evidence/${S.saved.clip}`}):c.jsx("p",{className:"small-note",children:e.listenAfterSave})]})]})]})]}),E&&c.jsx(qA,{code:r,name:B,onClose:()=>C(!1)})]})}const ZA=["safety","steps","power_on","verify"],Sx=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function Fu({s:t,head:e,tone:n,lang:i}){return c.jsxs("div",{className:"big-say "+(n||""),children:[e&&c.jsx("div",{className:"bs-head",children:e}),c.jsx("div",{className:"bs-main",children:i==="ur"?t[2]:t[1]}),i==="en"&&c.jsx("div",{className:"bs-sub",lang:"ur-Latn",children:t[0]})]})}function QA({stage:t}){const{t:e}=We(),n=ZA.indexOf(t);return c.jsx("ol",{className:"stagebar",children:e.stages.map((i,r)=>c.jsxs("li",{className:r<n?"done":r===n?"now":"",children:[r<n?"✓ ":"",i]},r))})}function JA({onCommand:t}){const{t:e}=We(),[n,i]=q.useState(null),[r,s]=q.useState(null),a=async()=>{s(null),i("listen");try{const o=await new Ac().start(3);i("work");const l=await Ke("voice",{data:o.data});s(l.noisy?e.voiceNoisy:e.voiceHeard(l.text,!!l.command)),l.command&&t(l.command)}catch(o){s(e.problem[o.problem]||e[o.problem]||e.micDenied)}i(null)};return c.jsxs("div",{className:"voice",children:[c.jsxs("button",{className:"btn sm",onClick:a,disabled:!!n,children:["🎤 ",n==="listen"?e.voiceListening:n==="work"?e.voiceWorking:e.voice]}),c.jsx("span",{className:"small-note",children:r||e.voiceHint})]})}function eb({v:t,onStart:e,done:n}){var f;const{t:i,lang:r}=We(),[s,a]=q.useState(localStorage.getItem("mka-tech")||""),[o,l]=q.useState(((f=t.before)==null?void 0:f.cause)||t.cause||"general"),u=t.before;return c.jsxs("div",{className:"grid g2",children:[c.jsxs("section",{className:"panel",children:[c.jsxs("h3",{children:["1 · ",i.beforeRec]}),u?c.jsxs("div",{children:[c.jsxs("div",{className:"big-ring",children:[c.jsx(qs,{health:u.health,status:u.status,size:70}),c.jsxs("div",{children:[c.jsx(eo,{status:u.status}),c.jsx("div",{className:"muted num",children:u.time}),u.simulated&&c.jsx("span",{className:"tag",children:i.simulated})]})]}),u.clip&&c.jsx("audio",{controls:!0,preload:"none",src:`api/evidence/${u.clip}`})]}):c.jsxs("div",{children:[c.jsxs("p",{className:"warn-line",children:[t.status==="Healthy"&&!n?i.healthyNo(Cn(t,r))+" ":"",i.noBefore]}),c.jsxs("a",{className:"btn sm",href:`#/check/${t.code}`,children:[i.recordFirst," →"]})]})]}),c.jsxs("section",{className:"panel",children:[c.jsxs("h3",{children:["2 · ",i.tech]}),c.jsx("input",{className:"inp",value:s,onChange:h=>a(h.target.value),placeholder:"Aslam",maxLength:40}),c.jsx("label",{className:"lbl-sm",htmlFor:"guide",children:i.guide}),c.jsx("select",{id:"guide",className:"inp",value:o,onChange:h=>l(h.target.value),children:Object.keys(t.guides).map(h=>c.jsx("option",{value:h,children:i.guideName[h]},h))}),c.jsx("p",{className:"small-note",children:i.fromSound}),c.jsxs("p",{children:[c.jsxs("b",{children:[i.bring,":"]})," ",t.guides[o].parts.join(" · ")]}),c.jsxs("button",{className:"btn primary",disabled:!s.trim(),onClick:()=>{localStorage.setItem("mka-tech",s.trim()),e(s.trim(),o)},children:["▶ ",i.start]})]})]})}function tb({v:t,act:e,onSaved:n}){const{t:i}=We(),[r,s]=q.useState(null),[a,o]=q.useState(!1),[l,u]=q.useState(null),f=t.guides[t.active.cause],[h,p]=q.useState([]),[m,g]=q.useState(""),[x,v]=q.useState(""),d=async b=>{o(!0),u(null),s(null);try{const E=await Ke("repair/verify",{code:t.code,clips:[{...b,label:void 0}]});s(E),E.result&&Hs(...E.speech)}catch(E){u(E.problem||"offline")}o(!1)},y=async()=>{try{n(await Ke("repair/save",{code:t.code,id:r.id,parts:h,note:x}))}catch(b){u(b.problem||"offline")}},_=r==null?void 0:r.result,S=t.active.times;return c.jsxs("div",{children:[c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:i.verifyTitle}),c.jsx("p",{className:"muted",children:i.verifyHint}),c.jsx(bc,{demoClips:t.demo_clips,highlight:"after_repair",onSound:d,busy:a})]}),a&&c.jsxs("div",{className:"panel busy",children:[c.jsx("span",{className:"spin"}),i.analysing]}),l&&c.jsx("div",{className:"panel bad-box",children:i.problem[l]||l}),r&&!_&&c.jsxs("div",{className:"panel bad-box",children:[c.jsx("h3",{children:i.notJudged}),c.jsx(xh,{clips:r.clips})]}),_&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"verdict "+(r.verified?"good":r.reason==="still_abnormal"?"bad":"info"),children:[c.jsx("b",{children:r.verified?"✓ "+i.ok:r.reason==="still_abnormal"?"✕ "+i.bad:i.notProven}),r.verified&&c.jsx("span",{children:i.okSub}),r.reason==="still_abnormal"&&c.jsx("span",{children:i.cause[_.cause??"null"]}),c.jsxs("button",{className:"btn sm",onClick:()=>Hs(...r.speech),children:["🔊 ",i.readAloud]})]}),r.simulated&&c.jsxs("p",{className:"small-note",children:[c.jsx("span",{className:"tag",children:i.simulated})," ",i.demoNote]}),c.jsxs("div",{className:"ba",children:[r.before&&c.jsxs("div",{className:"panel score",children:[c.jsx("div",{className:"lbl-sm",children:i.beforeLbl}),c.jsxs("div",{className:"sv num",children:[r.before.health,c.jsx("small",{children:"/100"})]}),c.jsx(eo,{status:r.before.status})]}),c.jsxs("div",{className:"panel score",children:[c.jsx("div",{className:"lbl-sm",children:i.afterLbl}),c.jsxs("div",{className:"sv num",style:{color:ei[_.status]},children:[_.health,c.jsx("small",{children:"/100"})]}),c.jsx(eo,{status:_.status})]}),c.jsxs("div",{className:"panel grow",children:[c.jsx("h3",{children:i.compare}),c.jsx(VA,{before:r.before_diff,after:_.diff,freqs:r.freqs}),c.jsx("p",{className:"small-note",children:i.compareNote})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:i.record}),c.jsx("div",{className:"lbl-sm",children:i.parts}),c.jsx("div",{className:"chips",children:[...new Set([...f.parts,...h])].map(b=>c.jsx("button",{className:"chip"+(h.includes(b)?" on":""),onClick:()=>p(h.includes(b)?h.filter(E=>E!==b):[...h,b]),children:b},b))}),c.jsx("input",{className:"inp",value:m,placeholder:i.addPart,maxLength:40,onChange:b=>g(b.target.value),onKeyDown:b=>{b.key==="Enter"&&m.trim()&&(p([...h,m.trim()]),g(""))}}),c.jsx("input",{className:"inp",value:x,placeholder:i.note,maxLength:300,onChange:b=>v(b.target.value)}),S.length>0&&c.jsxs("p",{className:"small-note num-ok",children:[i.times,": ",S.map((b,E)=>`${E+1}: ${Sx(b)}`).join(" · ")," · ",i.total," ",t.active.total_minutes," ",i.min]}),c.jsxs("div",{className:"btns",children:[c.jsx("button",{className:"btn primary",onClick:y,children:i.saveRepair}),r.reason==="still_abnormal"&&c.jsxs("button",{className:"btn",onClick:()=>e("work_again"),children:["↺ ",i.repairAgain]})]})]})]})]})}function nb({routeCode:t}){const{t:e,lang:n}=We(),{machines:i,code:r,pick:s,error:a,refresh:o}=fo(t,"repair"),[l,u]=q.useState(null),[f,h]=q.useState(0),[p,m]=q.useState(Date.now()),[g,x]=q.useState(null),[v,d]=q.useState({}),[y,_]=q.useState(!1),[S,b]=q.useState(!1),[E,C]=q.useState(null),[R,w]=q.useState(localStorage.getItem("mka-autoread")!=="off"),M=V=>{u(V),h(Date.now())},L=q.useCallback(()=>r&&Ke(`repair?code=${r}`).then(M).catch(V=>x(V.problem||"offline")),[r]);q.useEffect(()=>(u(null),d({}),C(null),_(!1),L(),La),[r,L]);const B=async(V,ie={})=>{x(null);try{M(await Ke("repair",{code:r,action:V,...ie}))}catch(me){x(me.problem||"offline")}V==="work_again"&&d({})},P=l==null?void 0:l.active,W=P&&l.guides[P.cause],U=(P==null?void 0:P.stage)==="steps"&&!P.paused;q.useEffect(()=>{if(!U)return;const V=setInterval(()=>m(Date.now()),500);return()=>clearInterval(V)},[U]);const j=P?P.stage==="safety"?l.safety:P.stage==="steps"?W.steps[P.step]:P.stage==="power_on"?l.power_on:null:null,Y=()=>j&&Hs(j[0],j[2],j[3]),D=q.useRef("");q.useEffect(()=>{const V=P?`${r}-${P.stage}-${P.step}-${P.rounds}`:"";R&&j&&V!==D.current&&!(P.stage==="steps"&&P.paused)&&(D.current=V,Y())});const Z=V=>{V==="safe"&&(P==null?void 0:P.stage)==="safety"?d(ie=>({...ie,power:!0})):V==="next"&&U?B("next"):V==="pause"&&U?B("pause"):V==="repeat"?Y():V==="help"&&H()},H=()=>{B("help"),_(!0)};if(a)return c.jsx("div",{className:"loading",children:e.problem[a]||e.offline});if(!i||!l)return c.jsx("div",{className:"loading",children:g?e.problem[g]:e.loading});const te=Cn(l,n),de=P?P.step_seconds+(U?(p-f)/1e3:0):0,Oe=P?P.stage==="safety"?e.whereNotStarted:P.stage==="power_on"?e.whereDone:P.stage==="verify"?e.whereVerify:`${e.stepOf(P.step+1,W.steps.length)}: ${n==="ur"?W.steps[P.step][2]:W.steps[P.step][1]}`:"";return c.jsxs("div",{className:"page",children:[c.jsxs("div",{className:"page-head",children:[c.jsxs("div",{children:[c.jsx("h1",{children:e.repairTitle}),c.jsx("p",{className:"muted",children:e.repairSub})]}),c.jsxs("div",{className:"head-tools",children:[c.jsx(ho,{machines:i,code:r,onPick:s}),c.jsxs("label",{className:"switch",children:[c.jsx("input",{type:"checkbox",checked:R,onChange:V=>{w(V.target.checked),localStorage.setItem("mka-autoread",V.target.checked?"on":"off"),V.target.checked||La()}}),c.jsx("span",{children:e.autoRead})]})]})]}),g&&c.jsx("div",{className:"panel bad-box",children:e.problem[g]||g}),E&&c.jsxs("div",{className:"verdict "+(E.verified?"good":"info"),children:[c.jsx("b",{children:E.verified?e.savedOk(E.proven,Jl(E.rupees)):e.savedNot}),E.simulated&&c.jsx("span",{className:"tag",children:e.simulated})]}),!P&&c.jsx(eb,{v:l,done:E,onStart:(V,ie)=>B("start",{technician:V,cause:ie})}),P&&c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"rep-head",children:[c.jsx("span",{className:"dot",style:{background:ei[l.status]}}),c.jsx("b",{children:te}),c.jsx("span",{className:"pill",children:e.guideName[P.cause]}),c.jsx("span",{className:"pill",children:P.technician}),P.rounds>1&&c.jsxs("span",{className:"pill",children:["× ",P.rounds]})]}),c.jsx(QA,{stage:P.stage}),P.stage==="safety"&&c.jsxs("section",{className:"panel stage-card",children:[c.jsx(Fu,{s:l.safety,head:e.safetyHead,tone:"warn",lang:n}),c.jsxs("label",{className:"check",children:[c.jsx("input",{type:"checkbox",checked:!!v.power,onChange:V=>d({...v,power:V.target.checked})}),e.powerOff]}),c.jsxs("label",{className:"check",children:[c.jsx("input",{type:"checkbox",checked:!!v.tag,onChange:V=>d({...v,tag:V.target.checked})}),e.tagged]}),c.jsxs("div",{className:"btns",children:[c.jsxs("button",{className:"btn primary",disabled:!(v.power&&v.tag),onClick:()=>B("begin",{power:v.power,tag:v.tag}),children:["🔓 ",e.unlock]}),c.jsxs("button",{className:"btn",onClick:Y,children:["🔊 ",e.repeat]})]}),!(v.power&&v.tag)&&c.jsx("p",{className:"small-note",children:e.unlockHint})]}),P.stage==="steps"&&c.jsxs("section",{className:"panel stage-card",children:[c.jsx("div",{className:"progress",children:c.jsx("i",{style:{width:`${P.step/W.steps.length*100}%`}})}),c.jsx(Fu,{s:W.steps[P.step],head:P.paused?e.paused:e.stepOf(P.step+1,W.steps.length),tone:P.paused?"grey":"",lang:n}),c.jsxs("div",{className:"timer",children:[e.timeOnStep,": ",c.jsx("b",{className:"num",children:Sx(de)})]}),c.jsxs("div",{className:"ctl",children:[c.jsxs("button",{className:"btn primary xl",disabled:P.paused,onClick:()=>B("next"),children:[e.next," →"]}),c.jsxs("button",{className:"btn xl",onClick:Y,children:["↻ ",e.repeat]}),c.jsx("button",{className:"btn xl",onClick:()=>B("pause"),children:P.paused?"▶ "+e.resume:"❚❚ "+e.pause}),c.jsxs("button",{className:"btn xl",onClick:H,children:["🆘 ",e.help]})]}),P.step>0&&c.jsxs("button",{className:"link-btn",onClick:()=>B("back"),children:["← ",e.back]})]}),P.stage==="power_on"&&c.jsxs("section",{className:"panel stage-card",children:[c.jsx(Fu,{s:l.power_on,head:e.powerHead,tone:"warn",lang:n}),c.jsxs("label",{className:"check",children:[c.jsx("input",{type:"checkbox",checked:!!v.clear,onChange:V=>d({...v,clear:V.target.checked})}),e.clearOk]}),c.jsx("button",{className:"btn primary",disabled:!v.clear,onClick:()=>B("power_on",{clear:!0}),children:e.powerBtn})]}),P.stage==="verify"&&c.jsx(tb,{v:l,act:B,onSaved:V=>{C(V),L(),o()}}),P.stage!=="verify"&&l.voice&&c.jsx(JA,{onCommand:Z}),c.jsx("p",{className:"small-note",children:e.disclaimer}),S?c.jsxs("div",{className:"confirm",children:[e.cancelSure,c.jsx("button",{className:"btn sm",onClick:()=>{B("cancel"),b(!1),La()},children:e.yesCancel}),c.jsx("button",{className:"btn sm ghost",onClick:()=>b(!1),children:e.no})]}):c.jsx("button",{className:"link-btn",onClick:()=>b(!0),children:e.cancel})]}),l.history.length>0&&c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:e.history}),c.jsx("table",{className:"tbl",children:c.jsx("tbody",{children:l.history.map((V,ie)=>c.jsxs("tr",{children:[c.jsx("td",{className:"num",children:V.time}),c.jsx("td",{children:V.technician}),c.jsxs("td",{className:"num",children:[V.health_before??"—"," → ",V.health_after]}),c.jsx("td",{children:V.verified?c.jsx("span",{className:"st Healthy",children:e.proven}):c.jsx("span",{className:"muted",children:e.notProvenShort})}),c.jsx("td",{children:V.simulated&&c.jsx("span",{className:"tag",children:e.simulated})})]},ie))})})]}),y&&P&&c.jsx(Cc,{title:e.helpTitle,onClose:()=>_(!1),children:c.jsx(Cf,{to:e.helpTo(l.engineer),text:e.helpMsg({...l,name:te,hall:e.hall(l.hall),guideName:e.guideName[P.cause],technician:P.technician},Oe,(P.times.reduce((V,ie)=>V+ie,0)+de)/60)})})]})}function ib({routeCode:t}){const{t:e,lang:n}=We(),{machines:i,code:r,pick:s,error:a}=fo(t,"log"),[o,l]=q.useState(null),[u,f]=q.useState(""),[h,p]=q.useState(!1),[m,g]=q.useState(null),[x,v]=q.useState("ur"),[d,y]=q.useState(null),[_,S]=q.useState(15),[b,E]=q.useState(localStorage.getItem("mka-tech")||""),[C,R]=q.useState(null),w=q.useRef(null),M=(U=r)=>U&&Ke(`log?code=${U}`).then(l).catch(j=>R(["bad",It(j,e)]));q.useEffect(()=>{M()},[r]),q.useEffect(()=>{if(!u.trim()){g(null);return}const U=setTimeout(()=>Ke("log/parse",{text:u}).then(j=>{g(j),j.machine&&j.machine!==r&&s(j.machine)}).catch(()=>{}),350);return()=>clearTimeout(U)},[u]);const L=async()=>{R(null),y("listen"),S(15);const U=new Ac;w.current=U;try{const j=await U.start(15,({left:D})=>S(D));y("work");const Y=await Ke("log/listen",{data:j.data,lang:x});Y.noisy?R(["warn",e.logNoisy]):(f(Y.text),p(!0))}catch(j){R(["bad",e[j.problem]||It(j,e)])}y(null)},B=async()=>{R(null);try{localStorage.setItem("mka-tech",b.trim());const U=await Ke("log/save",{text:u,code:r,technician:b,spoken:h});l(U),R(["good",e.noteSaved(Cn(i.find(j=>j.code===r),n))]),f(""),p(!1),g(null)}catch(U){R(["bad",It(U,e)])}};if(a)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"bad-txt",children:e.problem[a]||e.offline})});if(!i||!o)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"muted",children:e.loading})});const P=i.find(U=>U.code===r),W=u.trim()&&b.trim()&&r;return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:e.logTitle}),c.jsx("p",{className:"muted",children:e.logSub})]})}),c.jsxs("div",{className:"check-top",children:[c.jsxs("section",{className:"panel big",children:[c.jsx("h3",{children:e.speakNote}),o.voice?c.jsxs("div",{className:"rec-box",children:[d==="listen"?c.jsxs("button",{className:"btn rec",onClick:()=>{var U;return(U=w.current)==null?void 0:U.stop()},children:["■ ",e.stopBtn," · ",c.jsx("span",{className:"num",children:_})]}):c.jsxs("button",{className:"btn primary",onClick:L,disabled:!!d,children:["🎤 ",d==="work"?e.writing:e.speakBtn]}),c.jsx("div",{className:"seg left",role:"tablist",children:[["ur",e.langUr],["en",e.langEn]].map(([U,j])=>c.jsx("button",{className:x===U?"on":"","aria-selected":x===U,onClick:()=>v(U),disabled:!!d,children:j},U))})]}):c.jsx("p",{className:"warn-line",children:e.noVoice}),c.jsx("label",{className:"lbl-sm",children:e.noteLabel}),c.jsx("textarea",{className:"inp",rows:3,value:u,placeholder:e.notePh,onChange:U=>{f(U.target.value)}}),h&&c.jsx("p",{className:"small-note",children:e.asrWarn}),u.trim()&&m&&c.jsxs("div",{className:"tags",children:[c.jsx("span",{className:m.machine?"ok-line":"warn-line",style:{margin:0},children:m.machine?e.found(Cn(i.find(U=>U.code===m.machine),n)):e.notFound}),m.work.map(U=>c.jsx("span",{className:"tag grey",children:U},U))]}),c.jsxs("div",{className:"grid g2",style:{marginTop:12},children:[c.jsx(ho,{machines:i,code:r,onPick:s}),c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:e.tech}),c.jsx("input",{className:"inp",style:{margin:0},value:b,placeholder:"Aslam",onChange:U=>E(U.target.value)})]})]}),c.jsx("div",{style:{marginTop:14},children:c.jsxs("button",{className:"btn primary",onClick:B,disabled:!W,children:["💾 ",e.saveNote]})}),C&&c.jsx("p",{className:C[0]==="good"?"ok-line":C[0]==="warn"?"warn-line":"bad-txt",children:C[1]})]}),c.jsxs("aside",{className:"panel",children:[c.jsx("h3",{children:e.historyOf(Cn(P,n))}),o.history.length?c.jsx("div",{className:"hist",children:o.history.map((U,j)=>c.jsxs("div",{className:"hist-row",children:[c.jsxs("div",{className:"hr-top",children:[c.jsx("b",{children:e.kindWord[U.type]||U.type}),c.jsx("span",{className:"num muted",children:U.time})]}),c.jsx("div",{className:"muted",children:U.details})]},j))}):c.jsx("p",{className:"muted small",children:e.noHistory})]})]}),o.notes.length>0&&c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:e.recentNotes}),c.jsx("table",{className:"tbl",children:c.jsx("tbody",{children:o.notes.map((U,j)=>c.jsxs("tr",{children:[c.jsx("td",{className:"num muted",children:U.time}),c.jsx("td",{children:U.machine}),c.jsx("td",{children:U.technician}),c.jsx("td",{children:U.note}),c.jsx("td",{children:U.spoken?"🎤":"⌨️"})]},j))})})]})]})}const rb=["Running","Planned","Not worker's fault","No reason","Short pause","Reason not chosen"],Da={Running:"#2dd4bf",Planned:"#5b8def","Not worker's fault":"#e8a33d","No reason":"#ef5b5b","Short pause":"#3d4f56","Reason not chosen":"url(#unk)"},sb=["break","material_change","no_material","broken","none"],Ua=(t,e)=>{const[n,i]=t.split(":").map(Number);return new Date(2e3,0,1,n,i+e).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})},Fi=t=>t>=10||Number.isInteger(t)?Math.round(t):Number(t.toFixed(1));function ab({segs:t,total:e,start:n}){const{t:i}=We(),[r,s]=q.useState(null),a=1e3,o=64,l=h=>h/e*a,u=Array.from({length:7},(h,p)=>p*e/6),f=rb.filter(h=>t.some(p=>p[2]===h));return c.jsxs("div",{className:"chart",children:[c.jsx("div",{className:"legend",children:f.map(h=>c.jsxs("span",{children:[c.jsx("i",{className:h==="Reason not chosen"?"unk":"",style:{background:h==="Reason not chosen"?void 0:Da[h]}}),i.kinds[h]]},h))}),c.jsxs("div",{className:"plot",onMouseLeave:()=>s(null),children:[c.jsxs("svg",{viewBox:`0 0 ${a} ${o+26}`,role:"img","aria-label":i.whyStop,children:[c.jsx("defs",{children:c.jsxs("pattern",{id:"unk",width:"8",height:"8",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[c.jsx("rect",{width:"8",height:"8",fill:"#55656b"}),c.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"8",stroke:"#8a9a9f",strokeWidth:"3"})]})}),t.map(([h,p,m],g)=>c.jsx("rect",{x:l(h)+1,y:4,width:Math.max(1,l(p)-l(h)-2),height:o-8,rx:3,fill:Da[m],onMouseMove:x=>{const v=x.currentTarget.ownerSVGElement.getBoundingClientRect();s({left:x.clientX-v.left,k:m,a:h,b:p})}},g)),u.map((h,p)=>c.jsx("text",{className:"ax",x:Math.min(a-24,Math.max(24,l(h))),y:o+18,textAnchor:"middle",children:Ua(n,h)},p))]}),r&&c.jsxs("div",{className:"ctip",style:{left:r.left,top:-8},children:[c.jsx("b",{children:i.kinds[r.k]})," ",c.jsxs("span",{className:"h",children:[Ua(n,r.a),"–",Ua(n,r.b)," · ",Fi(r.b-r.a)," ",i.min]})]})]})]})}function ob({routeCode:t}){const{t:e}=We(),{machines:n,code:i,pick:r,error:s}=fo(t,"usage"),[a,o]=q.useState(localStorage.getItem("mka-worker")||""),[l,u]=q.useState("08:00"),[f,h]=q.useState(5),[p,m]=q.useState("demo"),[g,x]=q.useState(null),[v,d]=q.useState(null),[y,_]=q.useState([]),[S,b]=q.useState(null),[E,C]=q.useState(null),[R,w]=q.useState(null),[M,L]=q.useState(null),B=q.useRef(null),[P,W]=q.useState(null);q.useEffect(()=>{Ke("usage").then(H=>L(H.shifts)).catch(()=>{})},[]),q.useEffect(()=>{g&&Ke("usage/summary",{id:g.id,min_gap:f,reasons:y,assume:v}).then(b).catch(H=>w(["bad",It(H,e)]))},[g,f,y,v]);const U=async H=>{w(null),b(null),x(null),_([]),d(null),C("measure");try{x(await Ke("usage/analyse",H))}catch(te){w(["bad",It(te,e)])}C(null)},j=async H=>{var de;const te=(de=H.target.files)==null?void 0:de[0];H.target.value="",te&&U({data:await bf(te),name:te.name})},Y=async()=>{const H=new Ac;B.current=H,C("rec");try{const te=await H.start(120,({left:de})=>W(de));W(null),await U({data:te.data,name:"recording.wav"})}catch(te){W(null),C(null),w(["bad",e[te.problem]||It(te,e)])}},D=async()=>{w(null);try{localStorage.setItem("mka-worker",a.trim());const H=await Ke("usage/save",{id:g.id,min_gap:f,reasons:y,assume:v,worker:a,code:i,start:l});L(H.shifts),w(["good",e.shiftSaved])}catch(H){w(["bad",It(H,e)])}};if(s)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"bad-txt",children:e.problem[s]||e.offline})});if(!n)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"muted",children:e.loading})});const Z=S!=null&&S.gaps?S.gaps.filter(H=>!H.reason).length:0;return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:e.usageTitle}),c.jsx("p",{className:"muted",children:e.usageSub})]})}),c.jsxs("p",{className:"small-note",children:["🔒 ",e.usagePrivacy]}),c.jsxs("section",{className:"panel big",children:[c.jsxs("div",{className:"form-row",children:[c.jsx(ho,{machines:n,code:i,onPick:r}),c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:e.worker}),c.jsx("input",{className:"inp",value:a,placeholder:"Ahmed",onChange:H=>o(H.target.value)})]}),c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:e.startAt}),c.jsx("input",{className:"inp num",type:"time",value:l,onChange:H=>u(H.target.value||"08:00")})]}),c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:e.askAfter}),c.jsx("input",{className:"inp num",type:"number",min:1,max:60,value:f,onChange:H=>{h(Math.max(1,Math.min(60,Number(H.target.value)||5))),_([])}})]})]}),c.jsx("div",{className:"lbl-sm",children:e.shiftFrom}),c.jsx("div",{className:"seg left",role:"tablist",children:[["demo",e.shiftDemo],["upload",e.shiftUpload],["record",e.shiftRecord]].map(([H,te])=>c.jsx("button",{role:"tab","aria-selected":p===H,className:p===H?"on":"",disabled:!!E,onClick:()=>m(H),children:te},H))}),p==="demo"&&c.jsxs("div",{className:"rec-box",children:[c.jsxs("button",{className:"btn primary",disabled:!!E,onClick:()=>U({demo:!0}),children:["▶ ",e.shiftDemo]}),c.jsxs("p",{className:"small-note",children:[c.jsx("span",{className:"tag",children:e.simulated})," ",e.shiftDemoNote]})]}),p==="upload"&&c.jsxs("label",{className:"drop"+(E?" off":""),children:[c.jsx("input",{type:"file",accept:"audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff",onChange:j}),c.jsx("b",{children:e.chooseFile}),c.jsx("span",{children:e.shiftUploadHint})]}),p==="record"&&c.jsx("div",{className:"rec-box",children:E==="rec"&&P!==null?c.jsxs("button",{className:"btn rec",onClick:()=>{var H;return(H=B.current)==null?void 0:H.stop()},children:["■ ",e.stop," · ",c.jsx("span",{className:"num",children:P})]}):c.jsxs("button",{className:"btn primary",disabled:!!E,onClick:Y,children:["● ",e.shiftRecord]})}),E==="measure"&&c.jsxs("div",{className:"busy",style:{marginTop:12},children:[c.jsx("span",{className:"spin"}),e.measuring]}),R&&c.jsx("p",{className:R[0]==="good"?"ok-line":"bad-txt",children:R[1]})]}),(S==null?void 0:S.needs_answer)&&c.jsxs("section",{className:"panel",children:[c.jsx("p",{children:e.sameLevel}),c.jsxs("div",{className:"chips",children:[c.jsx("button",{className:"chip",onClick:()=>d("running"),children:e.wasRunning}),c.jsx("button",{className:"chip",onClick:()=>d("off"),children:e.wasOff})]})]}),S&&!S.needs_answer&&c.jsxs("div",{className:"result",children:[c.jsxs("section",{className:"panel",children:[S.simulated&&c.jsxs("p",{className:"small-note",children:[c.jsx("span",{className:"tag",children:e.simulated})," ",e.shiftDemoNote]}),c.jsx(ab,{segs:S.segments,total:S.total,start:l})]}),c.jsx(yx,{items:[[e.tRecording,`${Fi(S.total)} ${e.min}`,e.sRecording],[e.tRan,`${Fi(S.minutes.Running)} ${e.min}`,e.sRan,Da.Running],[e.tUtil,`${S.utilization}%`,e.sUtil],[e.tFair,`${S.fair_utilization}%`,e.sFair],[e.tWasted,`${Fi(S.minutes["No reason"])} ${e.min}`,e.sWasted,Da["No reason"]]]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:e.whyStop}),S.gaps.length===0?c.jsx("p",{className:"ok-line",children:e.noLongStop(f)}):c.jsx("p",{className:"small-note",children:e.whyHelp}),c.jsx("div",{className:"stops",children:S.gaps.map((H,te)=>c.jsxs("div",{className:"stop",children:[c.jsx("span",{className:"num",children:e.stopRow(Ua(l,H.start),Ua(l,H.start+H.minutes),Fi(H.minutes))}),c.jsxs("select",{className:"inp",value:y[te]||"",onChange:de=>{const Oe=[...y];for(;Oe.length<S.gaps.length;)Oe.push(null);Oe[te]=de.target.value||null,_(Oe)},children:[c.jsx("option",{value:"",children:e.chooseReason}),sb.map(de=>c.jsx("option",{value:de,children:e.reasons[de]},de))]}),H.reason&&c.jsx("span",{className:"dot",style:{background:Da[H.counts_as]},title:e.kinds[H.counts_as]})]},`${H.start}-${H.minutes}`))}),Z>0&&c.jsx("p",{className:"warn-line",children:e.waiting(Z)}),c.jsxs("button",{className:"btn primary",disabled:!a.trim(),onClick:D,children:["💾 ",e.saveShift]}),!a.trim()&&c.jsx("span",{className:"small-note",style:{marginInlineStart:10},children:e.problem.need_worker})]})]}),(M==null?void 0:M.length)>0&&c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:e.savedShifts}),c.jsx("div",{className:"tbl-wrap",children:c.jsxs("table",{className:"tbl",children:[c.jsx("thead",{children:c.jsx("tr",{children:[e.colDate,e.colWorker,e.colMachine,e.colShift,e.colRan,e.colUtil,e.colFair,e.colWasted,e.colData].map(H=>c.jsx("th",{children:H},H))})}),c.jsx("tbody",{children:M.map((H,te)=>c.jsxs("tr",{children:[c.jsx("td",{className:"num muted",children:H.date}),c.jsx("td",{children:H.worker}),c.jsx("td",{children:H.machine}),c.jsx("td",{className:"num",children:Fi(H.shift_min)}),c.jsx("td",{className:"num",children:Fi(H.run_min)}),c.jsxs("td",{className:"num",children:[H.utilization,"%"]}),c.jsxs("td",{className:"num",children:[H.fair_utilization,"%"]}),c.jsx("td",{className:"num",children:Fi(H.wasted_min)}),c.jsx("td",{children:H.simulated?c.jsx("span",{className:"tag",children:e.simulated}):e.measured})]},te))})]})})]})]})}function lb(){const{t}=We(),[e,n]=q.useState(null),[i,r]=q.useState(null),[s,a]=q.useState(!1);q.useEffect(()=>(Ke("report").then(n).catch(l=>r(It(l,t))),La),[]);const o=async()=>{try{await navigator.clipboard.writeText(e.text)}catch{const l=document.createElement("textarea");l.value=e.text,document.body.appendChild(l),l.select(),document.execCommand("copy"),l.remove()}a(!0),setTimeout(()=>a(!1),4e3)};return i?c.jsx("div",{className:"page",children:c.jsx("p",{className:"bad-txt",children:i})}):e?c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:t.reportTitle}),c.jsx("p",{className:"muted",children:t.reportSub})]})}),c.jsxs("div",{className:"grid g2 report",children:[c.jsx("section",{className:"panel",dir:"ltr",children:c.jsx(Cf,{to:t.owner,text:e.text.replaceAll("*","")})}),c.jsxs("section",{className:"panel",children:[c.jsxs("div",{className:"chips",style:{marginBottom:12},children:[c.jsxs("button",{className:"btn",onClick:()=>Hs(...e.speech),children:["🔊 ",t.hearSummary]}),c.jsxs("button",{className:"btn primary",onClick:o,children:["📋 ",t.copyMsg]})]}),s&&c.jsx("p",{className:"ok-line",children:t.copied}),c.jsx("p",{className:"small-note",children:t.msgNote}),c.jsx("h3",{style:{marginTop:18},children:t.repairsSoFar}),e.repairs.length?c.jsx("div",{className:"tbl-wrap",children:c.jsxs("table",{className:"tbl",children:[c.jsx("thead",{children:c.jsx("tr",{children:[t.colTime,t.colMachine,t.colTech,t.colHealth,t.colProven].map(l=>c.jsx("th",{children:l},l))})}),c.jsx("tbody",{children:e.repairs.map((l,u)=>c.jsxs("tr",{children:[c.jsx("td",{className:"num muted",children:l.time}),c.jsx("td",{children:l.machine}),c.jsx("td",{children:l.technician}),c.jsxs("td",{className:"num",children:[l.health_before??"–"," → ",l.health_after]}),c.jsxs("td",{children:[l.proven?c.jsxs("span",{className:"st Healthy",children:["✓ ",t.yes]}):c.jsx("span",{className:"muted",children:t.no}),l.simulated&&c.jsx("span",{className:"tag",style:{marginInlineStart:6},children:t.simulated})]})]},u))})]})}):c.jsx("p",{className:"muted small",children:t.noRepairs})]})]})]}):c.jsx("div",{className:"page",children:c.jsx("p",{className:"muted",children:t.loading})})}const dg=["normal","abnormal","background"];function cb(){const{t}=We(),[e,n]=q.useState(localStorage.getItem("mka-set")||"my_fan"),[i,r]=q.useState("normal"),[s,a]=q.useState(null),[o,l]=q.useState(!1),[u,f]=q.useState(null),[h,p]=q.useState(null),g=(b=>b.trim().replace(/[^A-Za-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"my_fan")(e),x=()=>Ke(`datasets?set=${encodeURIComponent(g)}`).then(a).catch(b=>f(["bad",It(b,t)]));q.useEffect(()=>{localStorage.setItem("mka-set",g);const b=setTimeout(x,250);return()=>clearTimeout(b)},[g]);const v=(s==null?void 0:s.sets.find(b=>b.name===g))||{counts:{normal:0,abnormal:0,background:0},last:{}},d=async b=>{l(!0),f(null);try{const E=await Ke("record",{set:g,kind:i,data:b.data,name:b.name});a(E);const C=E.messages.filter(R=>!R.includes("✓")).join(" ");f(E.ok?["good",t.clipSaved+(C?" "+C:"")]:["bad",t.clipNotSaved+" "+C])}catch(E){f(["bad",It(E,t)])}l(!1)},y=async b=>{const E=[...b.target.files||[]];if(b.target.value="",!E.length)return;l(!0),f(null);let C=0;const R=[];for(let w=0;w<E.length;w++){p({done:w,n:E.length});try{const M=await Ke("record",{set:g,kind:i,data:await bf(E[w]),name:E[w].name});M.ok?C++:R.push(`${E[w].name}: ${M.messages.at(-1)}`),w===E.length-1&&a(M)}catch{R.push(`${E[w].name}: ${t.problem.cannot_open}`)}}p(null),l(!1),f([C?"good":"bad",[t.bulkDone(C,E.length),...R.slice(0,5)].join(" · ")]),x()},_=async()=>{try{a(await Ke("record/delete",{set:g,kind:i}))}catch(b){f(["bad",It(b,t)])}},S=v.last[i];return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:t.recordTitle}),c.jsx("p",{className:"muted",children:t.recordSub})]})}),c.jsxs("section",{className:"panel big",children:[c.jsxs("div",{className:"form-row",children:[c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:t.setName}),c.jsx("input",{className:"inp num",value:e,onChange:b=>n(b.target.value),list:"sets"}),c.jsx("datalist",{id:"sets",children:s==null?void 0:s.sets.map(b=>c.jsx("option",{value:b.name},b.name))})]}),c.jsxs("div",{className:"picker",children:[c.jsx("span",{children:t.whatNow}),c.jsx("div",{className:"seg left",role:"tablist",style:{marginBottom:0},children:dg.map(b=>c.jsxs("button",{role:"tab","aria-selected":i===b,className:i===b?"on":"",disabled:o,onClick:()=>{r(b),f(null)},children:[t.kindName[b]," (",c.jsx("span",{className:"num",children:v.counts[b]}),")"]},b))})]})]}),c.jsx("div",{className:"goals",children:dg.map(b=>{const E=(s==null?void 0:s.goals[b])||1,C=v.counts[b];return c.jsxs("div",{className:"goal",children:[c.jsxs("div",{className:"lbl-sm",style:{margin:0},children:[t.kindName[b],": ",t.ofGoal(C,E)," ",C>=E&&"✓"]}),c.jsx("div",{className:"progress",children:c.jsx("i",{style:{width:`${Math.min(100,100*C/E)}%`}})})]},b)})}),c.jsx("p",{className:"warn-line",style:{color:"var(--text)",background:"var(--accent-soft)",borderColor:"rgba(45,212,191,.3)"},children:t.kindTip[i]}),c.jsx(bc,{seconds:10,sources:["record","upload"],onSound:d,busy:o}),o&&c.jsxs("div",{className:"busy",children:[c.jsx("span",{className:"spin"}),h?`${h.done+1} / ${h.n}`:t.loading]}),u&&c.jsx("p",{className:u[0]==="good"?"ok-line":"bad-txt",children:u[1]}),S&&c.jsxs("div",{className:"last-clip",children:[c.jsxs("span",{className:"lbl-sm",style:{margin:0},children:[t.lastClip,": ",c.jsx("span",{className:"num",children:S})]}),c.jsx("audio",{controls:!0,preload:"none",src:`api/clip/${g}/${i}/${S}`}),c.jsxs("button",{className:"btn sm ghost",onClick:_,disabled:o,children:["🗑 ",t.deleteLast]})]}),c.jsxs("details",{className:"fold",children:[c.jsx("summary",{children:t.bulk}),c.jsxs("label",{className:"drop"+(o?" off":""),style:{marginTop:10},children:[c.jsx("input",{type:"file",multiple:!0,accept:"audio/*,.wav,.m4a,.mp3,.aac,.caf,.3gp,.amr,.flac,.aiff",onChange:y}),c.jsx("b",{children:t.chooseFile}),c.jsx("span",{children:t.fileTypes})]})]})]}),v.counts.normal>=((s==null?void 0:s.min_normal)||10)&&c.jsxs("div",{className:"verdict good",children:[c.jsx("b",{children:t.readyTrain(v.counts.normal)}),c.jsxs("a",{className:"btn primary",href:`#/train?set=${g}`,children:[t.goTrain," →"]})]})]})}const hg="#5b8def",fg="#e8a33d";function ub({m:t}){const{t:e}=We(),[n,i]=q.useState(null),r=420,s=300,a=46,o=40,l=12,u=10,f=g=>a+g*(r-a-l),h=g=>s-o-g*(s-o-u),p=t.roc_fpr.map((g,x)=>[g,t.roc_tpr[x]]);let m="";return p.forEach(([g,x],v)=>{m+=v===0?`M${f(g)},${h(x)}`:`H${f(g)}V${h(x)}`}),c.jsx("div",{className:"chart",children:c.jsxs("div",{className:"plot",onMouseLeave:()=>i(null),children:[c.jsxs("svg",{viewBox:`0 0 ${r} ${s}`,role:"img","aria-label":e.roc,children:[[0,.25,.5,.75,1].map(g=>c.jsxs("g",{children:[c.jsx("line",{x1:a,x2:r-l,y1:h(g),y2:h(g),stroke:"#233238"}),c.jsx("text",{className:"ax",x:a-8,y:h(g)+4,textAnchor:"end",children:g*100}),c.jsx("text",{className:"ax",x:f(g),y:s-o+16,textAnchor:"middle",children:g*100})]},g)),c.jsx("line",{x1:f(0),y1:h(0),x2:f(1),y2:h(1),stroke:"#93a7aa",strokeDasharray:"4 4"}),c.jsx("text",{className:"ax",x:f(.62),y:h(.52),children:e.guessing}),c.jsx("path",{d:m,fill:"none",stroke:"#2dd4bf",strokeWidth:"2.5"}),p.map(([g,x],v)=>c.jsx("circle",{cx:f(g),cy:h(x),r:9,fill:"transparent",onMouseEnter:()=>i({left:f(g)/r*100,f:g,tp:x})},v)),p.map(([g,x],v)=>c.jsx("circle",{cx:f(g),cy:h(x),r:3.5,fill:"#2dd4bf",pointerEvents:"none"},"d"+v)),c.jsx("text",{className:"ax",x:(a+r-l)/2,y:s-6,textAnchor:"middle",children:e.rocX}),c.jsx("text",{className:"ax",transform:`translate(12 ${(s-o)/2}) rotate(-90)`,textAnchor:"middle",children:e.rocY})]}),n&&c.jsxs("div",{className:"ctip",style:{left:`${n.left}%`,top:0},children:[e.rocX,": ",c.jsx("b",{children:Math.round(n.f*100)})," · ",e.rocY,": ",c.jsx("b",{children:Math.round(n.tp*100)})]})]})})}function db({m:t}){const{t:e}=We(),[n,i]=q.useState(null),r=[...t.normal_index,...t.abnormal_index||[]],s=Math.min(Math.max(...r,2.6),8),a=Math.min(Math.min(...t.normal_index),-.5),o=22,l=Array.from({length:o+1},(E,C)=>a+(s-a)*C/o),u=E=>{const C=Array(o).fill(0);return E.forEach(R=>{C[Math.min(o-1,Math.max(0,Math.floor((Math.min(R,s)-a)/(s-a)*o)))]++}),C},f=u(t.normal_index),h=u(t.abnormal_index||[]),p=Math.max(...f,...h,1),m=420,g=300,x=36,v=40,d=10,y=22,_=E=>x+(E-a)/(s-a)*(m-x-d),S=E=>g-v-E/p*(g-v-y),b=(m-x-d)/o;return c.jsxs("div",{className:"chart",children:[c.jsxs("div",{className:"legend",children:[c.jsxs("span",{children:[c.jsx("i",{style:{background:hg}}),e.histN]}),c.jsxs("span",{children:[c.jsx("i",{style:{background:fg}}),e.histA]})]}),c.jsxs("div",{className:"plot",onMouseLeave:()=>i(null),children:[c.jsxs("svg",{viewBox:`0 0 ${m} ${g}`,role:"img","aria-label":e.hist,children:[[0,.5,1].map(E=>c.jsxs("g",{children:[c.jsx("line",{x1:x,x2:m-d,y1:S(p*E),y2:S(p*E),stroke:"#233238"}),c.jsx("text",{className:"ax",x:x-6,y:S(p*E)+4,textAnchor:"end",children:Math.round(p*E)})]},E)),[[f,hg,0],[h,fg,1]].map(([E,C,R])=>E.map((w,M)=>w>0&&c.jsx("rect",{x:_(l[M])+1+R*b/2,y:S(w),width:Math.max(1,b/2-2),height:g-v-S(w),rx:2,fill:C,onMouseEnter:()=>i({left:_(l[M])/m*100,k:R,v:w,a:l[M],b:l[M+1]})},`${R}-${M}`))),[[1,e.warnLine,"end",-4],[2,e.faultLine,"start",4]].map(([E,C,R,w])=>E<=s&&c.jsxs("g",{children:[c.jsx("line",{x1:_(E),x2:_(E),y1:y-8,y2:g-v,stroke:"#e9f1f0",strokeDasharray:"4 3"}),c.jsx("text",{className:"ax",x:_(E)+w,y,textAnchor:R,children:C})]},E)),l.filter((E,C)=>C%4===0).map(E=>c.jsx("text",{className:"ax",x:_(E),y:g-v+16,textAnchor:"middle",children:E.toFixed(1)},E)),c.jsx("text",{className:"ax",x:(x+m-d)/2,y:g-6,textAnchor:"middle",children:e.histX})]}),n&&c.jsxs("div",{className:"ctip",style:{left:`${n.left}%`,top:0},children:[c.jsx("b",{children:n.k?e.histA:e.histN}),": ",n.v," ",e.clips," ",c.jsxs("span",{className:"h",children:["(",n.a.toFixed(1),"–",n.b.toFixed(1),")"]})]})]})]})}function hb({m:t,onRemove:e}){const{t:n}=We(),i=[];return t.auc!==void 0&&i.push([n.kAuc,t.auc.toFixed(3),n.kAucSub],[n.kCaught,n.of(t.detected,t.test_abnormal),n.range(...t.detected_range)]),i.push([n.kFalse,n.of(t.false_alarms,t.test_normal),n.range(...t.false_alarm_range)]),t.hint_total&&i.push([n.kHint,n.of(t.hint_correct,t.hint_total),n.kHintSub]),c.jsxs("div",{className:"result",children:[t.synthetic&&c.jsx("p",{className:"warn-line",children:c.jsx("b",{children:n.simWarn})}),c.jsx(yx,{items:i}),c.jsx("p",{className:"small-note",children:n.threeSets(t)}),t.auc===void 0?c.jsx("p",{className:"warn-line",children:n.noAbnormal}):c.jsxs(c.Fragment,{children:[(t.test_normal<10||t.test_abnormal<10)&&c.jsxs("p",{className:"warn-line",children:["⚠️ ",n.smallTest]}),c.jsxs("div",{className:"grid g2",children:[c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:n.roc}),c.jsx(ub,{m:t})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:n.hist}),c.jsx(db,{m:t})]})]})]}),!t.synthetic&&c.jsx("button",{className:"link-btn",onClick:e,children:n.removeModel})]})}function fb({routeCode:t}){const{t:e,lang:n}=We(),{machines:i,code:r,pick:s,error:a}=fo(t,"train"),[o,l]=q.useState(null),[u,f]=q.useState(null),[h,p]=q.useState(()=>new URLSearchParams(location.hash.split("?")[1]||"").get("set")||""),[m,g]=q.useState(""),[x,v]=q.useState(null),[d,y]=q.useState(null),[_,S]=q.useState(null),[b,E]=q.useState(null),C=q.useRef(null),R=()=>Ke("train").then(U=>{l(U),p(j=>{var Y;return j||((Y=U.sets[0])==null?void 0:Y.name)||"__folder"}),v(j=>j&&U.results[j]?j:U.order.includes("demo_loom")&&U.results[U.order[0]].synthetic?"demo_loom":U.order[0]),U.job.running&&w()}).catch(U=>S(["bad",It(U,e)]));q.useEffect(()=>(R(),Ke("results").then(f).catch(()=>{}),()=>clearInterval(C.current)),[]);const w=()=>{clearInterval(C.current),C.current=setInterval(async()=>{const{job:U}=await Ke("train/status").catch(()=>({job:null}));if(U&&(y(U),!U.running)){if(clearInterval(C.current),U.error)S(["bad",`${e.trainFail} ${U.error}`]);else if(U.done){const j=i==null?void 0:i.find(Y=>Y.code===U.code);S(["good",e.trainedOk(U.name,j?Cn(j,n):U.code)]),v(U.name)}R()}},700)},M=async()=>{S(null);try{const U=await Ke("train",h==="__folder"?{code:r,folder:m}:{code:r,set:h});y(U.job),w()}catch(U){S(["bad",It(U,e)])}},L=async()=>{try{const U=await Ke("train/remove",{name:b});l(U),v(U.order[0])}catch(U){S(["bad",It(U,e)])}E(null)};if(a)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"bad-txt",children:e.problem[a]||e.offline})});if(!i||!o)return c.jsx("div",{className:"page",children:c.jsx("p",{className:"muted",children:e.loading})});const B=o.sets.find(U=>U.name===h),P=d==null?void 0:d.running,W=h==="__folder"?m.trim().length>1:((B==null?void 0:B.counts.normal)||0)>=o.min_normal;return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:e.trainTitle}),c.jsx("p",{className:"muted",children:e.trainSub})]})}),c.jsxs("section",{className:"panel big",children:[c.jsxs("div",{className:"form-row",children:[c.jsx(ho,{machines:i,code:r,onPick:s}),c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:e.whichClips}),c.jsxs("select",{value:h,onChange:U=>p(U.target.value),disabled:P,children:[o.sets.map(U=>c.jsx("option",{value:U.name,children:U.name},U.name)),c.jsx("option",{value:"__folder",children:e.otherFolder})]})]})]}),h==="__folder"?c.jsxs(c.Fragment,{children:[c.jsx("input",{className:"inp num",value:m,placeholder:e.folderPh,onChange:U=>g(U.target.value)}),c.jsx("p",{className:"small-note",children:e.folderHelp})]}):B&&c.jsxs("p",{className:"small-note",children:[e.foundClips(B.counts.normal,B.counts.abnormal,B.counts.background),B.counts.normal<o.min_normal&&c.jsxs("span",{className:"bad-txt",children:[" ",e.problem.need_normal]})]}),!o.sets.length&&h!=="__folder"&&c.jsx("p",{className:"small-note",children:c.jsxs("a",{href:"#/record",children:[e.nav.record," →"]})}),c.jsxs("button",{className:"btn primary",onClick:M,disabled:P||!W,children:["🧠 ",P?e.training:e.trainBtn]}),P&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{className:"progress",children:c.jsx("i",{style:{width:`${Math.round((d.progress||0)*100)}%`}})}),c.jsx("p",{className:"small-note",children:d.text})]}),_&&c.jsx("p",{className:_[0]==="good"?"ok-line":"bad-txt",children:_[1]})]}),c.jsxs("div",{className:"page-head",style:{marginTop:8},children:[c.jsx("h2",{style:{margin:0},children:e.results}),c.jsx("label",{className:"picker",children:c.jsx("select",{value:x||"",onChange:U=>v(U.target.value),children:o.order.map(U=>c.jsxs("option",{value:U,children:[U," · ",o.results[U].synthetic?e.simBadge:e.realBadge]},U))})})]}),x&&o.results[x]&&c.jsx(hb,{m:o.results[x],onRemove:()=>E(x)}),c.jsxs("section",{className:"panel real-card",children:[c.jsxs("h3",{children:["📏 ",e.realTitle]}),c.jsx("p",{children:u!=null&&u.measured?e.realText(u):e.realNot})]}),c.jsxs("details",{className:"fold panel",children:[c.jsx("summary",{children:e.howTitle}),c.jsx("ol",{children:e.trainHow.map(U=>c.jsx("li",{children:U},U))})]}),b&&c.jsxs(Cc,{title:e.removeModel,onClose:()=>E(null),children:[c.jsx("p",{children:e.removeSure}),c.jsxs("div",{className:"chips",children:[c.jsx("button",{className:"btn primary",onClick:L,children:e.yesRemove}),c.jsx("button",{className:"btn",onClick:()=>E(null),children:e.cancelBtn})]})]})]})}function pb(){const{t}=We(),[e,n]=q.useState(null),[i,r]=q.useState(null),[s,a]=q.useState([]),[o,l]=q.useState(null),[u,f]=q.useState(!1);q.useEffect(()=>{Ke("settings").then(g=>{n(g),r(g.settings)}).catch(g=>l(["bad",It(g,t)])),Ke("overview").then(g=>a(g.machines)).catch(()=>{})},[]);const h=async g=>{g.preventDefault();try{const x=await Ke("settings",i);n(x),r(x.settings),l(["good",`${t.savedOkS} ${Jl(x.settings.breakdown_cost)}`])}catch(x){l(["bad",It(x,t)])}},p=async()=>{try{const g=await Ke("reset",{confirm:!0});n(g),l(["good",t.resetDone])}catch(g){l(["bad",It(g,t)])}f(!1)};if(!e||!i)return c.jsx("div",{className:"page",children:o?c.jsx("p",{className:"bad-txt",children:o[1]}):c.jsx("p",{className:"muted",children:t.loading})});const m=(g,x,v="text",d)=>c.jsxs("label",{className:"picker",children:[c.jsx("span",{children:x}),c.jsx("input",{className:"inp",type:v,value:i[g]??"",onChange:y=>r({...i,[g]:v==="number"?Number(y.target.value):y.target.value})}),d&&c.jsx("small",{className:"muted",children:d})]});return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:t.settingsTitle}),c.jsx("p",{className:"muted",children:t.settingsSub})]})}),o&&c.jsx("p",{className:o[0]==="good"?"ok-line":"bad-txt",children:o[1]}),c.jsxs("form",{className:"panel big",onSubmit:h,children:[c.jsxs("div",{className:"form-row",children:[m("factory",t.factory),m("breakdown_cost",t.cost,"number",t.costHelp),m("engineer",t.engineer)]}),c.jsxs("button",{className:"btn primary",type:"submit",children:["💾 ",t.saveBtn]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:t.qrTitle}),c.jsx("p",{className:"muted",children:t.qrPageText}),c.jsx("div",{className:"lbl-sm",children:t.qrAddr}),c.jsx("div",{className:"code-line",children:e.address.base}),c.jsx("p",{className:"small-note",children:t.qrWifi}),c.jsxs("a",{className:"btn primary",href:"api/qr/labels.pdf",download:"machine_qr_labels.pdf",children:["🖨 ",t.qrDownload]}),c.jsx("div",{className:"qr-grid",children:s.map(g=>c.jsxs("figure",{children:[c.jsx("img",{src:`api/qr?code=${g.code}`,alt:`QR ${g.name}`,loading:"lazy"}),c.jsxs("figcaption",{children:[g.name," · ",c.jsx("span",{className:"num",children:g.code})]})]},g.code))})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:t.resetTitle}),c.jsx("p",{className:"muted",children:t.resetText}),c.jsxs("button",{className:"btn",onClick:()=>f(!0),children:["↺ ",t.resetBtn]})]}),u&&c.jsxs(Cc,{title:t.resetTitle,onClose:()=>f(!1),children:[c.jsx("p",{children:t.resetSure(e.counts)}),c.jsxs("div",{className:"chips",children:[c.jsx("button",{className:"btn primary",onClick:p,children:t.yesReset}),c.jsx("button",{className:"btn",onClick:()=>f(!1),children:t.cancelBtn})]})]})]})}function mb(){const{t}=We();return c.jsxs("div",{className:"page",children:[c.jsx("div",{className:"page-head",children:c.jsxs("div",{children:[c.jsx("h1",{children:t.futureTitle}),c.jsx("p",{className:"muted",children:t.futureSub})]})}),c.jsxs("section",{className:"panel big device",children:[c.jsx("div",{className:"kicker",children:t.devKicker}),c.jsx("h2",{children:t.devTitle}),c.jsx("p",{className:"muted",children:t.devText}),c.jsx("ol",{className:"flow",children:t.flow.map(([e,n],i)=>c.jsxs("li",{children:[c.jsx("span",{className:"fn num",children:i+1}),c.jsx("b",{children:e}),c.jsx("small",{children:n})]},e))})]}),c.jsxs("div",{className:"grid g2",children:[c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:t.whyResults}),c.jsx("ul",{className:"plain-list",children:t.whyResultsList.map(e=>c.jsx("li",{children:e},e))})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:t.partsTitle}),c.jsx("table",{className:"tbl",children:c.jsxs("tbody",{children:[t.devParts.map(([e,n])=>c.jsxs("tr",{children:[c.jsx("td",{children:e}),c.jsxs("td",{className:"num",style:{textAlign:"end"},children:["Rs ",n]})]},e)),c.jsx("tr",{className:"total",children:c.jsx("td",{colSpan:2,children:c.jsxs("b",{children:[t.partsTotal[0],": ",t.partsTotal[1]]})})})]})}),c.jsx("p",{className:"small-note",children:t.partsNote})]})]}),c.jsxs("section",{className:"panel",children:[c.jsx("h3",{children:t.roadTitle}),c.jsx("div",{className:"road",children:t.road.map(([e,n,i],r)=>c.jsxs("div",{className:"road-step"+(r===0?" now":""),children:[c.jsx("div",{className:"kicker",children:e}),c.jsx("b",{children:n}),c.jsx("p",{className:"muted",children:i})]},e))}),c.jsx("p",{className:"small-note",children:t.honest})]}),c.jsx("h2",{style:{margin:"8px 0 0"},children:t.ideasTitle}),c.jsx("div",{className:"grid g3",children:t.ideas.map(([e,n])=>c.jsxs("section",{className:"panel idea",children:[c.jsx("b",{children:e}),c.jsx("p",{className:"muted",children:n})]},e))})]})}const gb=()=>{const t=()=>(location.hash.replace(/^#\/?/,"")||"home").split("?")[0].split("/"),[e,n]=q.useState(t);return q.useEffect(()=>{const i=()=>{const[r]=t();n(s=>(s[0]!==r&&window.scrollTo(0,0),t()))};return addEventListener("hashchange",i),()=>removeEventListener("hashchange",i)},[]),e};function vb(){return c.jsxs("a",{className:"logo",href:"#/",children:[c.jsxs("svg",{viewBox:"0 0 32 32",width:"30",height:"30","aria-hidden":"true",children:[c.jsx("rect",{width:"32",height:"32",rx:"9",fill:"var(--accent-soft)"}),c.jsx("path",{d:"M5 16h4l3-8 4 16 4-12 3 4h4",stroke:"var(--accent)",strokeWidth:"2.6",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})]}),c.jsx("span",{children:"Machine ki Awaaz"})]})}const _b=["floor","check","repair","report"],pg=["log","usage","train","record","settings","future"];function xb({page:t}){const{t:e,lang:n,setLang:i}=We(),[r,s]=q.useState(!1),[a,o]=q.useState(!1);q.useEffect(()=>{s(!1),o(!1)},[t]),q.useEffect(()=>{if(!a)return;const u=f=>{var h,p;(p=(h=f.target).closest)!=null&&p.call(h,".more")||o(!1)};return addEventListener("click",u),()=>removeEventListener("click",u)},[a]);const l=u=>c.jsx("a",{href:`#/${u}`,className:t===u?"active":"",children:e.nav[u]},u);return c.jsx("header",{className:"top",children:c.jsxs("div",{className:"top-in",children:[c.jsx(vb,{}),c.jsxs("nav",{className:r?"nav open":"nav",children:[c.jsx("a",{href:"#/",className:t==="home"?"active":"",children:e.nav.home}),c.jsxs(c.Fragment,{children:[_b.map(l),c.jsxs("div",{className:"more"+(a?" open":"")+(pg.includes(t)?" has-active":""),children:[c.jsxs("button",{className:"more-btn","aria-expanded":a,onClick:()=>o(!a),children:[e.nav.more," ▾"]}),c.jsx("div",{className:"more-menu",children:pg.map(l)})]})]})]}),c.jsx("button",{className:"lang",onClick:()=>i(n==="en"?"ur":"en"),"aria-label":"Switch language",children:c.jsx("span",{className:n==="ur"?"en-font":"ur-font",children:e.lang})}),c.jsx("button",{className:"burger",onClick:()=>s(!r),"aria-label":"Menu",children:"☰"})]})})}const yb={floor:LA,check:KA,repair:nb,log:ib,usage:ob,report:lb,record:cb,train:fb,settings:pb,future:mb};function Sb(){const[t,e]=q.useState(()=>localStorage.getItem("mka-lang")||"en"),[n,i]=gb();q.useEffect(()=>{localStorage.setItem("mka-lang",t),document.documentElement.lang=t,document.documentElement.dir=t==="ur"?"rtl":"ltr"},[t]);const r=q.useMemo(()=>({lang:t,t:mi[t],setLang:e}),[t]);return c.jsxs(N_.Provider,{value:r,children:[c.jsx(xb,{page:n}),c.jsx("main",{className:t==="ur"?"ur":"",children:(()=>{const s=yb[n]||BA;return c.jsx(s,{routeCode:i},n)})()})]})}b_(document.getElementById("root")).render(c.jsx(Sb,{}));export{gA as A,uo as B,Ib as C,Pb as D,Cb as E,cx as F,el as G,Nb as H,Ab as L,Mb as M,_r as P,oo as Q,Ec as R,Ub as S,Eb as T,z as V,fA as W,Be as a,wb as b,eS as c,pA as d,Tn as e,_i as f,wc as g,Rb as h,Lb as i,c as j,vA as k,mi as l,Fe as m,ei as n,px as o,fx as p,K_ as q,q as r,hi as s,Cn as t,Db as u,bb as v,hx as w,mx as x,Mn as y,Tb as z};
