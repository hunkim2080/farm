(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))d(p);new MutationObserver(p=>{for(const m of p)if(m.type==="childList")for(const f of m.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&d(f)}).observe(document,{childList:!0,subtree:!0});function c(p){const m={};return p.integrity&&(m.integrity=p.integrity),p.referrerPolicy&&(m.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?m.credentials="include":p.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(p){if(p.ep)return;p.ep=!0;const m=c(p);fetch(p.href,m)}})();var So={exports:{}},In={};var mm;function d0(){if(mm)return In;mm=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function c(d,p,m){var f=null;if(m!==void 0&&(f=""+m),p.key!==void 0&&(f=""+p.key),"key"in p){m={};for(var b in p)b!=="key"&&(m[b]=p[b])}else m=p;return p=m.ref,{$$typeof:i,type:d,key:f,ref:p!==void 0?p:null,props:m}}return In.Fragment=o,In.jsx=c,In.jsxs=c,In}var hm;function u0(){return hm||(hm=1,So.exports=d0()),So.exports}var l=u0(),Eo={exports:{}},ce={};var xm;function p0(){if(xm)return ce;xm=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),f=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),U=Symbol.iterator;function Z(w){return w===null||typeof w!="object"?null:(w=U&&w[U]||w["@@iterator"],typeof w=="function"?w:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},V=Object.assign,L={};function H(w,A,G){this.props=w,this.context=A,this.refs=L,this.updater=G||S}H.prototype.isReactComponent={},H.prototype.setState=function(w,A){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,A,"setState")},H.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function q(){}q.prototype=H.prototype;function Y(w,A,G){this.props=w,this.context=A,this.refs=L,this.updater=G||S}var Q=Y.prototype=new q;Q.constructor=Y,V(Q,H.prototype),Q.isPureReactComponent=!0;var J=Array.isArray;function $(){}var I={H:null,A:null,T:null,S:null},ke=Object.prototype.hasOwnProperty;function B(w,A,G){var X=G.ref;return{$$typeof:i,type:w,key:A,ref:X!==void 0?X:null,props:G}}function ne(w,A){return B(w.type,A,w.props)}function ie(w){return typeof w=="object"&&w!==null&&w.$$typeof===i}function P(w){var A={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(G){return A[G]})}var se=/\/+/g;function Ue(w,A){return typeof w=="object"&&w!==null&&w.key!=null?P(""+w.key):A.toString(36)}function we(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then($,$):(w.status="pending",w.then(function(A){w.status==="pending"&&(w.status="fulfilled",w.value=A)},function(A){w.status==="pending"&&(w.status="rejected",w.reason=A)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function R(w,A,G,X,re){var de=typeof w;(de==="undefined"||de==="boolean")&&(w=null);var be=!1;if(w===null)be=!0;else switch(de){case"bigint":case"string":case"number":be=!0;break;case"object":switch(w.$$typeof){case i:case o:be=!0;break;case j:return be=w._init,R(be(w._payload),A,G,X,re)}}if(be)return re=re(w),be=X===""?"."+Ue(w,0):X,J(re)?(G="",be!=null&&(G=be.replace(se,"$&/")+"/"),R(re,A,G,"",function(sn){return sn})):re!=null&&(ie(re)&&(re=ne(re,G+(re.key==null||w&&w.key===re.key?"":(""+re.key).replace(se,"$&/")+"/")+be)),A.push(re)),1;be=0;var Fe=X===""?".":X+":";if(J(w))for(var De=0;De<w.length;De++)X=w[De],de=Fe+Ue(X,De),be+=R(X,A,G,de,re);else if(De=Z(w),typeof De=="function")for(w=De.call(w),De=0;!(X=w.next()).done;)X=X.value,de=Fe+Ue(X,De++),be+=R(X,A,G,de,re);else if(de==="object"){if(typeof w.then=="function")return R(we(w),A,G,X,re);throw A=String(w),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.")}return be}function K(w,A,G){if(w==null)return w;var X=[],re=0;return R(w,X,"","",function(de){return A.call(G,de,re++)}),X}function ee(w){if(w._status===-1){var A=w._result;A=A(),A.then(function(G){(w._status===0||w._status===-1)&&(w._status=1,w._result=G)},function(G){(w._status===0||w._status===-1)&&(w._status=2,w._result=G)}),w._status===-1&&(w._status=0,w._result=A)}if(w._status===1)return w._result.default;throw w._result}var ye=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var A=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(A))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},he={map:K,forEach:function(w,A,G){K(w,function(){A.apply(this,arguments)},G)},count:function(w){var A=0;return K(w,function(){A++}),A},toArray:function(w){return K(w,function(A){return A})||[]},only:function(w){if(!ie(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=N,ce.Children=he,ce.Component=H,ce.Fragment=c,ce.Profiler=p,ce.PureComponent=Y,ce.StrictMode=d,ce.Suspense=g,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return I.H.useMemoCache(w)}},ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,A,G){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var X=V({},w.props),re=w.key;if(A!=null)for(de in A.key!==void 0&&(re=""+A.key),A)!ke.call(A,de)||de==="key"||de==="__self"||de==="__source"||de==="ref"&&A.ref===void 0||(X[de]=A[de]);var de=arguments.length-2;if(de===1)X.children=G;else if(1<de){for(var be=Array(de),Fe=0;Fe<de;Fe++)be[Fe]=arguments[Fe+2];X.children=be}return B(w.type,re,X)},ce.createContext=function(w){return w={$$typeof:f,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:m,_context:w},w},ce.createElement=function(w,A,G){var X,re={},de=null;if(A!=null)for(X in A.key!==void 0&&(de=""+A.key),A)ke.call(A,X)&&X!=="key"&&X!=="__self"&&X!=="__source"&&(re[X]=A[X]);var be=arguments.length-2;if(be===1)re.children=G;else if(1<be){for(var Fe=Array(be),De=0;De<be;De++)Fe[De]=arguments[De+2];re.children=Fe}if(w&&w.defaultProps)for(X in be=w.defaultProps,be)re[X]===void 0&&(re[X]=be[X]);return B(w,de,re)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:b,render:w}},ce.isValidElement=ie,ce.lazy=function(w){return{$$typeof:j,_payload:{_status:-1,_result:w},_init:ee}},ce.memo=function(w,A){return{$$typeof:x,type:w,compare:A===void 0?null:A}},ce.startTransition=function(w){var A=I.T,G={};I.T=G;try{var X=w(),re=I.S;re!==null&&re(G,X),typeof X=="object"&&X!==null&&typeof X.then=="function"&&X.then($,ye)}catch(de){ye(de)}finally{A!==null&&G.types!==null&&(A.types=G.types),I.T=A}},ce.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},ce.use=function(w){return I.H.use(w)},ce.useActionState=function(w,A,G){return I.H.useActionState(w,A,G)},ce.useCallback=function(w,A){return I.H.useCallback(w,A)},ce.useContext=function(w){return I.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,A){return I.H.useDeferredValue(w,A)},ce.useEffect=function(w,A){return I.H.useEffect(w,A)},ce.useEffectEvent=function(w){return I.H.useEffectEvent(w)},ce.useId=function(){return I.H.useId()},ce.useImperativeHandle=function(w,A,G){return I.H.useImperativeHandle(w,A,G)},ce.useInsertionEffect=function(w,A){return I.H.useInsertionEffect(w,A)},ce.useLayoutEffect=function(w,A){return I.H.useLayoutEffect(w,A)},ce.useMemo=function(w,A){return I.H.useMemo(w,A)},ce.useOptimistic=function(w,A){return I.H.useOptimistic(w,A)},ce.useReducer=function(w,A,G){return I.H.useReducer(w,A,G)},ce.useRef=function(w){return I.H.useRef(w)},ce.useState=function(w){return I.H.useState(w)},ce.useSyncExternalStore=function(w,A,G){return I.H.useSyncExternalStore(w,A,G)},ce.useTransition=function(){return I.H.useTransition()},ce.version="19.2.4",ce}var gm;function Fo(){return gm||(gm=1,Eo.exports=p0()),Eo.exports}var v=Fo(),Ao={exports:{}},ei={},To={exports:{}},zo={};var bm;function f0(){return bm||(bm=1,(function(i){function o(R,K){var ee=R.length;R.push(K);e:for(;0<ee;){var ye=ee-1>>>1,he=R[ye];if(0<p(he,K))R[ye]=K,R[ee]=he,ee=ye;else break e}}function c(R){return R.length===0?null:R[0]}function d(R){if(R.length===0)return null;var K=R[0],ee=R.pop();if(ee!==K){R[0]=ee;e:for(var ye=0,he=R.length,w=he>>>1;ye<w;){var A=2*(ye+1)-1,G=R[A],X=A+1,re=R[X];if(0>p(G,ee))X<he&&0>p(re,G)?(R[ye]=re,R[X]=ee,ye=X):(R[ye]=G,R[A]=ee,ye=A);else if(X<he&&0>p(re,ee))R[ye]=re,R[X]=ee,ye=X;else break e}}return K}function p(R,K){var ee=R.sortIndex-K.sortIndex;return ee!==0?ee:R.id-K.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;i.unstable_now=function(){return m.now()}}else{var f=Date,b=f.now();i.unstable_now=function(){return f.now()-b}}var g=[],x=[],j=1,N=null,U=3,Z=!1,S=!1,V=!1,L=!1,H=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;function Q(R){for(var K=c(x);K!==null;){if(K.callback===null)d(x);else if(K.startTime<=R)d(x),K.sortIndex=K.expirationTime,o(g,K);else break;K=c(x)}}function J(R){if(V=!1,Q(R),!S)if(c(g)!==null)S=!0,$||($=!0,P());else{var K=c(x);K!==null&&we(J,K.startTime-R)}}var $=!1,I=-1,ke=5,B=-1;function ne(){return L?!0:!(i.unstable_now()-B<ke)}function ie(){if(L=!1,$){var R=i.unstable_now();B=R;var K=!0;try{e:{S=!1,V&&(V=!1,q(I),I=-1),Z=!0;var ee=U;try{t:{for(Q(R),N=c(g);N!==null&&!(N.expirationTime>R&&ne());){var ye=N.callback;if(typeof ye=="function"){N.callback=null,U=N.priorityLevel;var he=ye(N.expirationTime<=R);if(R=i.unstable_now(),typeof he=="function"){N.callback=he,Q(R),K=!0;break t}N===c(g)&&d(g),Q(R)}else d(g);N=c(g)}if(N!==null)K=!0;else{var w=c(x);w!==null&&we(J,w.startTime-R),K=!1}}break e}finally{N=null,U=ee,Z=!1}K=void 0}}finally{K?P():$=!1}}}var P;if(typeof Y=="function")P=function(){Y(ie)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,Ue=se.port2;se.port1.onmessage=ie,P=function(){Ue.postMessage(null)}}else P=function(){H(ie,0)};function we(R,K){I=H(function(){R(i.unstable_now())},K)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(R){R.callback=null},i.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ke=0<R?Math.floor(1e3/R):5},i.unstable_getCurrentPriorityLevel=function(){return U},i.unstable_next=function(R){switch(U){case 1:case 2:case 3:var K=3;break;default:K=U}var ee=U;U=K;try{return R()}finally{U=ee}},i.unstable_requestPaint=function(){L=!0},i.unstable_runWithPriority=function(R,K){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var ee=U;U=R;try{return K()}finally{U=ee}},i.unstable_scheduleCallback=function(R,K,ee){var ye=i.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?ye+ee:ye):ee=ye,R){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=ee+he,R={id:j++,callback:K,priorityLevel:R,startTime:ee,expirationTime:he,sortIndex:-1},ee>ye?(R.sortIndex=ee,o(x,R),c(g)===null&&R===c(x)&&(V?(q(I),I=-1):V=!0,we(J,ee-ye))):(R.sortIndex=he,o(g,R),S||Z||(S=!0,$||($=!0,P()))),R},i.unstable_shouldYield=ne,i.unstable_wrapCallback=function(R){var K=U;return function(){var ee=U;U=K;try{return R.apply(this,arguments)}finally{U=ee}}}})(zo)),zo}var vm;function m0(){return vm||(vm=1,To.exports=f0()),To.exports}var Co={exports:{}},nt={};var ym;function h0(){if(ym)return nt;ym=1;var i=Fo();function o(g){var x="https://react.dev/errors/"+g;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var j=2;j<arguments.length;j++)x+="&args[]="+encodeURIComponent(arguments[j])}return"Minified React error #"+g+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var d={d:{f:c,r:function(){throw Error(o(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},p=Symbol.for("react.portal");function m(g,x,j){var N=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:p,key:N==null?null:""+N,children:g,containerInfo:x,implementation:j}}var f=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function b(g,x){if(g==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return nt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,nt.createPortal=function(g,x){var j=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(o(299));return m(g,x,null,j)},nt.flushSync=function(g){var x=f.T,j=d.p;try{if(f.T=null,d.p=2,g)return g()}finally{f.T=x,d.p=j,d.d.f()}},nt.preconnect=function(g,x){typeof g=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,d.d.C(g,x))},nt.prefetchDNS=function(g){typeof g=="string"&&d.d.D(g)},nt.preinit=function(g,x){if(typeof g=="string"&&x&&typeof x.as=="string"){var j=x.as,N=b(j,x.crossOrigin),U=typeof x.integrity=="string"?x.integrity:void 0,Z=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;j==="style"?d.d.S(g,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:N,integrity:U,fetchPriority:Z}):j==="script"&&d.d.X(g,{crossOrigin:N,integrity:U,fetchPriority:Z,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},nt.preinitModule=function(g,x){if(typeof g=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var j=b(x.as,x.crossOrigin);d.d.M(g,{crossOrigin:j,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0})}}else x==null&&d.d.M(g)},nt.preload=function(g,x){if(typeof g=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var j=x.as,N=b(j,x.crossOrigin);d.d.L(g,j,{crossOrigin:N,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},nt.preloadModule=function(g,x){if(typeof g=="string")if(x){var j=b(x.as,x.crossOrigin);d.d.m(g,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:j,integrity:typeof x.integrity=="string"?x.integrity:void 0})}else d.d.m(g)},nt.requestFormReset=function(g){d.d.r(g)},nt.unstable_batchedUpdates=function(g,x){return g(x)},nt.useFormState=function(g,x,j){return f.H.useFormState(g,x,j)},nt.useFormStatus=function(){return f.H.useHostTransitionStatus()},nt.version="19.2.4",nt}var jm;function x0(){if(jm)return Co.exports;jm=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),Co.exports=h0(),Co.exports}var Nm;function g0(){if(Nm)return ei;Nm=1;var i=m0(),o=Fo(),c=x0();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function f(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function b(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(m(e)!==e)throw Error(d(188))}function x(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(d(188));return t!==e?null:e}for(var a=e,n=t;;){var s=a.return;if(s===null)break;var r=s.alternate;if(r===null){if(n=s.return,n!==null){a=n;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===a)return g(s),e;if(r===n)return g(s),t;r=r.sibling}throw Error(d(188))}if(a.return!==n.return)a=s,n=r;else{for(var u=!1,h=s.child;h;){if(h===a){u=!0,a=s,n=r;break}if(h===n){u=!0,n=s,a=r;break}h=h.sibling}if(!u){for(h=r.child;h;){if(h===a){u=!0,a=r,n=s;break}if(h===n){u=!0,n=r,a=s;break}h=h.sibling}if(!u)throw Error(d(189))}}if(a.alternate!==n)throw Error(d(190))}if(a.tag!==3)throw Error(d(188));return a.stateNode.current===a?e:t}function j(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=j(e),t!==null)return t;e=e.sibling}return null}var N=Object.assign,U=Symbol.for("react.element"),Z=Symbol.for("react.transitional.element"),S=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),L=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),q=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),ke=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),ne=Symbol.for("react.memo_cache_sentinel"),ie=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=ie&&e[ie]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function Ue(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case H:return"Profiler";case L:return"StrictMode";case J:return"Suspense";case $:return"SuspenseList";case B:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case S:return"Portal";case Y:return e.displayName||"Context";case q:return(e._context.displayName||"Context")+".Consumer";case Q:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return t=e.displayName||null,t!==null?t:Ue(e.type)||"Memo";case ke:t=e._payload,e=e._init;try{return Ue(e(t))}catch{}}return null}var we=Array.isArray,R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee={pending:!1,data:null,method:null,action:null},ye=[],he=-1;function w(e){return{current:e}}function A(e){0>he||(e.current=ye[he],ye[he]=null,he--)}function G(e,t){he++,ye[he]=e.current,e.current=t}var X=w(null),re=w(null),de=w(null),be=w(null);function Fe(e,t){switch(G(de,t),G(re,e),G(X,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bf(t),e=Lf(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}A(X),G(X,e)}function De(){A(X),A(re),A(de)}function sn(e){e.memoizedState!==null&&G(be,e);var t=X.current,a=Lf(t,e.type);t!==a&&(G(re,e),G(X,a))}function gi(e){re.current===e&&(A(X),A(re)),be.current===e&&(A(be),Jn._currentValue=ee)}var sr,pd;function Qa(e){if(sr===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);sr=t&&t[1]||"",pd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sr+e+pd}var rr=!1;function cr(e,t){if(!e||rr)return"";rr=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(D){var C=D}Reflect.construct(e,[],_)}else{try{_.call()}catch(D){C=D}e.call(_.prototype)}}else{try{throw Error()}catch(D){C=D}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(D){if(D&&C&&typeof D.stack=="string")return[D.stack,C.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),u=r[0],h=r[1];if(u&&h){var y=u.split(`
`),z=h.split(`
`);for(s=n=0;n<y.length&&!y[n].includes("DetermineComponentFrameRoot");)n++;for(;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;if(n===y.length||s===z.length)for(n=y.length-1,s=z.length-1;1<=n&&0<=s&&y[n]!==z[s];)s--;for(;1<=n&&0<=s;n--,s--)if(y[n]!==z[s]){if(n!==1||s!==1)do if(n--,s--,0>s||y[n]!==z[s]){var M=`
`+y[n].replace(" at new "," at ");return e.displayName&&M.includes("<anonymous>")&&(M=M.replace("<anonymous>",e.displayName)),M}while(1<=n&&0<=s);break}}}finally{rr=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Qa(a):""}function Gh(e,t){switch(e.tag){case 26:case 27:case 5:return Qa(e.type);case 16:return Qa("Lazy");case 13:return e.child!==t&&t!==null?Qa("Suspense Fallback"):Qa("Suspense");case 19:return Qa("SuspenseList");case 0:case 15:return cr(e.type,!1);case 11:return cr(e.type.render,!1);case 1:return cr(e.type,!0);case 31:return Qa("Activity");default:return""}}function fd(e){try{var t="",a=null;do t+=Gh(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var or=Object.prototype.hasOwnProperty,dr=i.unstable_scheduleCallback,ur=i.unstable_cancelCallback,qh=i.unstable_shouldYield,Vh=i.unstable_requestPaint,gt=i.unstable_now,Zh=i.unstable_getCurrentPriorityLevel,md=i.unstable_ImmediatePriority,hd=i.unstable_UserBlockingPriority,bi=i.unstable_NormalPriority,Kh=i.unstable_LowPriority,xd=i.unstable_IdlePriority,Qh=i.log,Xh=i.unstable_setDisableYieldValue,rn=null,bt=null;function ja(e){if(typeof Qh=="function"&&Xh(e),bt&&typeof bt.setStrictMode=="function")try{bt.setStrictMode(rn,e)}catch{}}var vt=Math.clz32?Math.clz32:Wh,$h=Math.log,Jh=Math.LN2;function Wh(e){return e>>>=0,e===0?32:31-($h(e)/Jh|0)|0}var vi=256,yi=262144,ji=4194304;function Xa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ni(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var s=0,r=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var h=n&134217727;return h!==0?(n=h&~r,n!==0?s=Xa(n):(u&=h,u!==0?s=Xa(u):a||(a=h&~e,a!==0&&(s=Xa(a))))):(h=n&~r,h!==0?s=Xa(h):u!==0?s=Xa(u):a||(a=n&~e,a!==0&&(s=Xa(a)))),s===0?0:t!==0&&t!==s&&(t&r)===0&&(r=s&-s,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:s}function cn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ph(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gd(){var e=ji;return ji<<=1,(ji&62914560)===0&&(ji=4194304),e}function pr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function on(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Fh(e,t,a,n,s,r){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var h=e.entanglements,y=e.expirationTimes,z=e.hiddenUpdates;for(a=u&~a;0<a;){var M=31-vt(a),_=1<<M;h[M]=0,y[M]=-1;var C=z[M];if(C!==null)for(z[M]=null,M=0;M<C.length;M++){var D=C[M];D!==null&&(D.lane&=-536870913)}a&=~_}n!==0&&bd(e,n,0),r!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=r&~(u&~t))}function bd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-vt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function vd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-vt(a),s=1<<n;s&t|e[n]&t&&(e[n]|=t),a&=~s}}function yd(e,t){var a=t&-t;return a=(a&42)!==0?1:fr(a),(a&(e.suspendedLanes|t))!==0?0:a}function fr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function mr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function jd(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:rm(e.type))}function Nd(e,t){var a=K.p;try{return K.p=e,t()}finally{K.p=a}}var Na=Math.random().toString(36).slice(2),Ie="__reactFiber$"+Na,rt="__reactProps$"+Na,fl="__reactContainer$"+Na,hr="__reactEvents$"+Na,Ih="__reactListeners$"+Na,ex="__reactHandles$"+Na,kd="__reactResources$"+Na,dn="__reactMarker$"+Na;function xr(e){delete e[Ie],delete e[rt],delete e[hr],delete e[Ih],delete e[ex]}function ml(e){var t=e[Ie];if(t)return t;for(var a=e.parentNode;a;){if(t=a[fl]||a[Ie]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Kf(e);e!==null;){if(a=e[Ie])return a;e=Kf(e)}return t}e=a,a=e.parentNode}return null}function hl(e){if(e=e[Ie]||e[fl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function un(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function xl(e){var t=e[kd];return t||(t=e[kd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function We(e){e[dn]=!0}var wd=new Set,Sd={};function $a(e,t){gl(e,t),gl(e+"Capture",t)}function gl(e,t){for(Sd[e]=t,e=0;e<t.length;e++)wd.add(t[e])}var tx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ed={},Ad={};function ax(e){return or.call(Ad,e)?!0:or.call(Ed,e)?!1:tx.test(e)?Ad[e]=!0:(Ed[e]=!0,!1)}function ki(e,t,a){if(ax(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function wi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ta(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function At(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Td(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function lx(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,r=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(u){a=""+u,r.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gr(e){if(!e._valueTracker){var t=Td(e)?"checked":"value";e._valueTracker=lx(e,t,""+e[t])}}function zd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Td(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Si(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var nx=/[\n"\\]/g;function Tt(e){return e.replace(nx,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function br(e,t,a,n,s,r,u,h){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+At(t)):e.value!==""+At(t)&&(e.value=""+At(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?vr(e,u,At(t)):a!=null?vr(e,u,At(a)):n!=null&&e.removeAttribute("value"),s==null&&r!=null&&(e.defaultChecked=!!r),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+At(h):e.removeAttribute("name")}function Cd(e,t,a,n,s,r,u,h){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){gr(e);return}a=a!=null?""+At(a):"",t=t!=null?""+At(t):a,h||t===e.value||(e.value=t),e.defaultValue=t}n=n??s,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=h?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),gr(e)}function vr(e,t,a){t==="number"&&Si(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function bl(e,t,a,n){if(e=e.options,t){t={};for(var s=0;s<a.length;s++)t["$"+a[s]]=!0;for(a=0;a<e.length;a++)s=t.hasOwnProperty("$"+e[a].value),e[a].selected!==s&&(e[a].selected=s),s&&n&&(e[a].defaultSelected=!0)}else{for(a=""+At(a),t=null,s=0;s<e.length;s++){if(e[s].value===a){e[s].selected=!0,n&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Rd(e,t,a){if(t!=null&&(t=""+At(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+At(a):""}function Dd(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(d(92));if(we(n)){if(1<n.length)throw Error(d(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=At(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),gr(e)}function vl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ix=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Md(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||ix.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Od(e,t,a){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var s in t)n=t[s],t.hasOwnProperty(s)&&a[s]!==n&&Md(e,s,n)}else for(var r in t)t.hasOwnProperty(r)&&Md(e,r,t[r])}function yr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ei(e){return rx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function aa(){}var jr=null;function Nr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yl=null,jl=null;function _d(e){var t=hl(e);if(t&&(e=t.stateNode)){var a=e[rt]||null;e:switch(e=t.stateNode,t.type){case"input":if(br(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Tt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var s=n[rt]||null;if(!s)throw Error(d(90));br(n,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&zd(n)}break e;case"textarea":Rd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&bl(e,!!a.multiple,t,!1)}}}var kr=!1;function Ud(e,t,a){if(kr)return e(t,a);kr=!0;try{var n=e(t);return n}finally{if(kr=!1,(yl!==null||jl!==null)&&(fs(),yl&&(t=yl,e=jl,jl=yl=null,_d(t),e)))for(t=0;t<e.length;t++)_d(e[t])}}function pn(e,t){var a=e.stateNode;if(a===null)return null;var n=a[rt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(d(231,t,typeof a));return a}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wr=!1;if(la)try{var fn={};Object.defineProperty(fn,"passive",{get:function(){wr=!0}}),window.addEventListener("test",fn,fn),window.removeEventListener("test",fn,fn)}catch{wr=!1}var ka=null,Sr=null,Ai=null;function Bd(){if(Ai)return Ai;var e,t=Sr,a=t.length,n,s="value"in ka?ka.value:ka.textContent,r=s.length;for(e=0;e<a&&t[e]===s[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===s[r-n];n++);return Ai=s.slice(e,1<n?1-n:void 0)}function Ti(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zi(){return!0}function Ld(){return!1}function ct(e){function t(a,n,s,r,u){this._reactName=a,this._targetInst=s,this.type=n,this.nativeEvent=r,this.target=u,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(a=e[h],this[h]=a?a(r):r[h]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?zi:Ld,this.isPropagationStopped=Ld,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zi)},persist:function(){},isPersistent:zi}),t}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ci=ct(Ja),mn=N({},Ja,{view:0,detail:0}),cx=ct(mn),Er,Ar,hn,Ri=N({},mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hn&&(hn&&e.type==="mousemove"?(Er=e.screenX-hn.screenX,Ar=e.screenY-hn.screenY):Ar=Er=0,hn=e),Er)},movementY:function(e){return"movementY"in e?e.movementY:Ar}}),Hd=ct(Ri),ox=N({},Ri,{dataTransfer:0}),dx=ct(ox),ux=N({},mn,{relatedTarget:0}),Tr=ct(ux),px=N({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),fx=ct(px),mx=N({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hx=ct(mx),xx=N({},Ja,{data:0}),Yd=ct(xx),gx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vx[e])?!!t[e]:!1}function zr(){return yx}var jx=N({},mn,{key:function(e){if(e.key){var t=gx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ti(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zr,charCode:function(e){return e.type==="keypress"?Ti(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ti(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Nx=ct(jx),kx=N({},Ri,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gd=ct(kx),wx=N({},mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zr}),Sx=ct(wx),Ex=N({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ax=ct(Ex),Tx=N({},Ri,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zx=ct(Tx),Cx=N({},Ja,{newState:0,oldState:0}),Rx=ct(Cx),Dx=[9,13,27,32],Cr=la&&"CompositionEvent"in window,xn=null;la&&"documentMode"in document&&(xn=document.documentMode);var Mx=la&&"TextEvent"in window&&!xn,qd=la&&(!Cr||xn&&8<xn&&11>=xn),Vd=" ",Zd=!1;function Kd(e,t){switch(e){case"keyup":return Dx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nl=!1;function Ox(e,t){switch(e){case"compositionend":return Qd(t);case"keypress":return t.which!==32?null:(Zd=!0,Vd);case"textInput":return e=t.data,e===Vd&&Zd?null:e;default:return null}}function _x(e,t){if(Nl)return e==="compositionend"||!Cr&&Kd(e,t)?(e=Bd(),Ai=Sr=ka=null,Nl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return qd&&t.locale!=="ko"?null:t.data;default:return null}}var Ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ux[e.type]:t==="textarea"}function $d(e,t,a,n){yl?jl?jl.push(n):jl=[n]:yl=n,t=ys(t,"onChange"),0<t.length&&(a=new Ci("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var gn=null,bn=null;function Bx(e){Rf(e,0)}function Di(e){var t=un(e);if(zd(t))return e}function Jd(e,t){if(e==="change")return t}var Wd=!1;if(la){var Rr;if(la){var Dr="oninput"in document;if(!Dr){var Pd=document.createElement("div");Pd.setAttribute("oninput","return;"),Dr=typeof Pd.oninput=="function"}Rr=Dr}else Rr=!1;Wd=Rr&&(!document.documentMode||9<document.documentMode)}function Fd(){gn&&(gn.detachEvent("onpropertychange",Id),bn=gn=null)}function Id(e){if(e.propertyName==="value"&&Di(bn)){var t=[];$d(t,bn,e,Nr(e)),Ud(Bx,t)}}function Lx(e,t,a){e==="focusin"?(Fd(),gn=t,bn=a,gn.attachEvent("onpropertychange",Id)):e==="focusout"&&Fd()}function Hx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Di(bn)}function Yx(e,t){if(e==="click")return Di(t)}function Gx(e,t){if(e==="input"||e==="change")return Di(t)}function qx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yt=typeof Object.is=="function"?Object.is:qx;function vn(e,t){if(yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var s=a[n];if(!or.call(t,s)||!yt(e[s],t[s]))return!1}return!0}function eu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tu(e,t){var a=eu(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=eu(a)}}function au(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?au(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function lu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Si(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Si(e.document)}return t}function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Vx=la&&"documentMode"in document&&11>=document.documentMode,kl=null,Or=null,yn=null,_r=!1;function nu(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_r||kl==null||kl!==Si(n)||(n=kl,"selectionStart"in n&&Mr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),yn&&vn(yn,n)||(yn=n,n=ys(Or,"onSelect"),0<n.length&&(t=new Ci("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=kl)))}function Wa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var wl={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionrun:Wa("Transition","TransitionRun"),transitionstart:Wa("Transition","TransitionStart"),transitioncancel:Wa("Transition","TransitionCancel"),transitionend:Wa("Transition","TransitionEnd")},Ur={},iu={};la&&(iu=document.createElement("div").style,"AnimationEvent"in window||(delete wl.animationend.animation,delete wl.animationiteration.animation,delete wl.animationstart.animation),"TransitionEvent"in window||delete wl.transitionend.transition);function Pa(e){if(Ur[e])return Ur[e];if(!wl[e])return e;var t=wl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in iu)return Ur[e]=t[a];return e}var su=Pa("animationend"),ru=Pa("animationiteration"),cu=Pa("animationstart"),Zx=Pa("transitionrun"),Kx=Pa("transitionstart"),Qx=Pa("transitioncancel"),ou=Pa("transitionend"),du=new Map,Br="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Br.push("scrollEnd");function Ht(e,t){du.set(e,t),$a(t,[e])}var Mi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},zt=[],Sl=0,Lr=0;function Oi(){for(var e=Sl,t=Lr=Sl=0;t<e;){var a=zt[t];zt[t++]=null;var n=zt[t];zt[t++]=null;var s=zt[t];zt[t++]=null;var r=zt[t];if(zt[t++]=null,n!==null&&s!==null){var u=n.pending;u===null?s.next=s:(s.next=u.next,u.next=s),n.pending=s}r!==0&&uu(a,s,r)}}function _i(e,t,a,n){zt[Sl++]=e,zt[Sl++]=t,zt[Sl++]=a,zt[Sl++]=n,Lr|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Hr(e,t,a,n){return _i(e,t,a,n),Ui(e)}function Fa(e,t){return _i(e,null,null,t),Ui(e)}function uu(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var s=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(s=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,s&&t!==null&&(s=31-vt(a),e=r.hiddenUpdates,n=e[s],n===null?e[s]=[t]:n.push(t),t.lane=a|536870912),r):null}function Ui(e){if(50<qn)throw qn=0,$c=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var El={};function Xx(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,a,n){return new Xx(e,t,a,n)}function Yr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function na(e,t){var a=e.alternate;return a===null?(a=jt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function pu(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,a,n,s,r){var u=0;if(n=e,typeof e=="function")Yr(e)&&(u=1);else if(typeof e=="string")u=Fg(e,a,X.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case B:return e=jt(31,a,t,s),e.elementType=B,e.lanes=r,e;case V:return Ia(a.children,s,r,t);case L:u=8,s|=24;break;case H:return e=jt(12,a,t,s|2),e.elementType=H,e.lanes=r,e;case J:return e=jt(13,a,t,s),e.elementType=J,e.lanes=r,e;case $:return e=jt(19,a,t,s),e.elementType=$,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Y:u=10;break e;case q:u=9;break e;case Q:u=11;break e;case I:u=14;break e;case ke:u=16,n=null;break e}u=29,a=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=jt(u,a,t,s),t.elementType=e,t.type=n,t.lanes=r,t}function Ia(e,t,a,n){return e=jt(7,e,n,t),e.lanes=a,e}function Gr(e,t,a){return e=jt(6,e,null,t),e.lanes=a,e}function fu(e){var t=jt(18,null,null,0);return t.stateNode=e,t}function qr(e,t,a){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var mu=new WeakMap;function Ct(e,t){if(typeof e=="object"&&e!==null){var a=mu.get(e);return a!==void 0?a:(t={value:e,source:t,stack:fd(t)},mu.set(e,t),t)}return{value:e,source:t,stack:fd(t)}}var Al=[],Tl=0,Li=null,jn=0,Rt=[],Dt=0,wa=null,Kt=1,Qt="";function ia(e,t){Al[Tl++]=jn,Al[Tl++]=Li,Li=e,jn=t}function hu(e,t,a){Rt[Dt++]=Kt,Rt[Dt++]=Qt,Rt[Dt++]=wa,wa=e;var n=Kt;e=Qt;var s=32-vt(n)-1;n&=~(1<<s),a+=1;var r=32-vt(t)+s;if(30<r){var u=s-s%5;r=(n&(1<<u)-1).toString(32),n>>=u,s-=u,Kt=1<<32-vt(t)+s|a<<s|n,Qt=r+e}else Kt=1<<r|a<<s|n,Qt=e}function Vr(e){e.return!==null&&(ia(e,1),hu(e,1,0))}function Zr(e){for(;e===Li;)Li=Al[--Tl],Al[Tl]=null,jn=Al[--Tl],Al[Tl]=null;for(;e===wa;)wa=Rt[--Dt],Rt[Dt]=null,Qt=Rt[--Dt],Rt[Dt]=null,Kt=Rt[--Dt],Rt[Dt]=null}function xu(e,t){Rt[Dt++]=Kt,Rt[Dt++]=Qt,Rt[Dt++]=wa,Kt=t.id,Qt=t.overflow,wa=e}var et=null,Me=null,ve=!1,Sa=null,Mt=!1,Kr=Error(d(519));function Ea(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Nn(Ct(t,e)),Kr}function gu(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Ie]=e,t[rt]=n,a){case"dialog":me("cancel",t),me("close",t);break;case"iframe":case"object":case"embed":me("load",t);break;case"video":case"audio":for(a=0;a<Zn.length;a++)me(Zn[a],t);break;case"source":me("error",t);break;case"img":case"image":case"link":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"input":me("invalid",t),Cd(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":me("invalid",t);break;case"textarea":me("invalid",t),Dd(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||_f(t.textContent,a)?(n.popover!=null&&(me("beforetoggle",t),me("toggle",t)),n.onScroll!=null&&me("scroll",t),n.onScrollEnd!=null&&me("scrollend",t),n.onClick!=null&&(t.onclick=aa),t=!0):t=!1,t||Ea(e,!0)}function bu(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:Mt=!1;return;case 27:case 3:Mt=!0;return;default:et=et.return}}function zl(e){if(e!==et)return!1;if(!ve)return bu(e),ve=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||oo(e.type,e.memoizedProps)),a=!a),a&&Me&&Ea(e),bu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Me=Zf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));Me=Zf(e)}else t===27?(t=Me,Ya(e.type)?(e=ho,ho=null,Me=e):Me=t):Me=et?_t(e.stateNode.nextSibling):null;return!0}function el(){Me=et=null,ve=!1}function Qr(){var e=Sa;return e!==null&&(pt===null?pt=e:pt.push.apply(pt,e),Sa=null),e}function Nn(e){Sa===null?Sa=[e]:Sa.push(e)}var Xr=w(null),tl=null,sa=null;function Aa(e,t,a){G(Xr,t._currentValue),t._currentValue=a}function ra(e){e._currentValue=Xr.current,A(Xr)}function $r(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Jr(e,t,a,n){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var r=s.dependencies;if(r!==null){var u=s.child;r=r.firstContext;e:for(;r!==null;){var h=r;r=s;for(var y=0;y<t.length;y++)if(h.context===t[y]){r.lanes|=a,h=r.alternate,h!==null&&(h.lanes|=a),$r(r.return,a,e),n||(u=null);break e}r=h.next}}else if(s.tag===18){if(u=s.return,u===null)throw Error(d(341));u.lanes|=a,r=u.alternate,r!==null&&(r.lanes|=a),$r(u,a,e),u=null}else u=s.child;if(u!==null)u.return=s;else for(u=s;u!==null;){if(u===e){u=null;break}if(s=u.sibling,s!==null){s.return=u.return,u=s;break}u=u.return}s=u}}function Cl(e,t,a,n){e=null;for(var s=t,r=!1;s!==null;){if(!r){if((s.flags&524288)!==0)r=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var u=s.alternate;if(u===null)throw Error(d(387));if(u=u.memoizedProps,u!==null){var h=s.type;yt(s.pendingProps.value,u.value)||(e!==null?e.push(h):e=[h])}}else if(s===be.current){if(u=s.alternate,u===null)throw Error(d(387));u.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Jn):e=[Jn])}s=s.return}e!==null&&Jr(t,e,a,n),t.flags|=262144}function Hi(e){for(e=e.firstContext;e!==null;){if(!yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function al(e){tl=e,sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function tt(e){return vu(tl,e)}function Yi(e,t){return tl===null&&al(e),vu(e,t)}function vu(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},sa===null){if(e===null)throw Error(d(308));sa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else sa=sa.next=t;return a}var $x=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Jx=i.unstable_scheduleCallback,Wx=i.unstable_NormalPriority,Ve={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wr(){return{controller:new $x,data:new Map,refCount:0}}function kn(e){e.refCount--,e.refCount===0&&Jx(Wx,function(){e.controller.abort()})}var wn=null,Pr=0,Rl=0,Dl=null;function Px(e,t){if(wn===null){var a=wn=[];Pr=0,Rl=eo(),Dl={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Pr++,t.then(yu,yu),t}function yu(){if(--Pr===0&&wn!==null){Dl!==null&&(Dl.status="fulfilled");var e=wn;wn=null,Rl=0,Dl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Fx(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(s){a.push(s)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var s=0;s<a.length;s++)(0,a[s])(t)},function(s){for(n.status="rejected",n.reason=s,s=0;s<a.length;s++)(0,a[s])(void 0)}),n}var ju=R.S;R.S=function(e,t){nf=gt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Px(e,t),ju!==null&&ju(e,t)};var ll=w(null);function Fr(){var e=ll.current;return e!==null?e:Re.pooledCache}function Gi(e,t){t===null?G(ll,ll.current):G(ll,t.pool)}function Nu(){var e=Fr();return e===null?null:{parent:Ve._currentValue,pool:e}}var Ml=Error(d(460)),Ir=Error(d(474)),qi=Error(d(542)),Vi={then:function(){}};function ku(e){return e=e.status,e==="fulfilled"||e==="rejected"}function wu(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(aa,aa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Eu(e),e;default:if(typeof t.status=="string")t.then(aa,aa);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=n}},function(n){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Eu(e),e}throw il=t,Ml}}function nl(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(il=a,Ml):a}}var il=null;function Su(){if(il===null)throw Error(d(459));var e=il;return il=null,e}function Eu(e){if(e===Ml||e===qi)throw Error(d(483))}var Ol=null,Sn=0;function Zi(e){var t=Sn;return Sn+=1,Ol===null&&(Ol=[]),wu(Ol,e,t)}function En(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ki(e,t){throw t.$$typeof===U?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Au(e){function t(E,k){if(e){var T=E.deletions;T===null?(E.deletions=[k],E.flags|=16):T.push(k)}}function a(E,k){if(!e)return null;for(;k!==null;)t(E,k),k=k.sibling;return null}function n(E){for(var k=new Map;E!==null;)E.key!==null?k.set(E.key,E):k.set(E.index,E),E=E.sibling;return k}function s(E,k){return E=na(E,k),E.index=0,E.sibling=null,E}function r(E,k,T){return E.index=T,e?(T=E.alternate,T!==null?(T=T.index,T<k?(E.flags|=67108866,k):T):(E.flags|=67108866,k)):(E.flags|=1048576,k)}function u(E){return e&&E.alternate===null&&(E.flags|=67108866),E}function h(E,k,T,O){return k===null||k.tag!==6?(k=Gr(T,E.mode,O),k.return=E,k):(k=s(k,T),k.return=E,k)}function y(E,k,T,O){var te=T.type;return te===V?M(E,k,T.props.children,O,T.key):k!==null&&(k.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===ke&&nl(te)===k.type)?(k=s(k,T.props),En(k,T),k.return=E,k):(k=Bi(T.type,T.key,T.props,null,E.mode,O),En(k,T),k.return=E,k)}function z(E,k,T,O){return k===null||k.tag!==4||k.stateNode.containerInfo!==T.containerInfo||k.stateNode.implementation!==T.implementation?(k=qr(T,E.mode,O),k.return=E,k):(k=s(k,T.children||[]),k.return=E,k)}function M(E,k,T,O,te){return k===null||k.tag!==7?(k=Ia(T,E.mode,O,te),k.return=E,k):(k=s(k,T),k.return=E,k)}function _(E,k,T){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Gr(""+k,E.mode,T),k.return=E,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Z:return T=Bi(k.type,k.key,k.props,null,E.mode,T),En(T,k),T.return=E,T;case S:return k=qr(k,E.mode,T),k.return=E,k;case ke:return k=nl(k),_(E,k,T)}if(we(k)||P(k))return k=Ia(k,E.mode,T,null),k.return=E,k;if(typeof k.then=="function")return _(E,Zi(k),T);if(k.$$typeof===Y)return _(E,Yi(E,k),T);Ki(E,k)}return null}function C(E,k,T,O){var te=k!==null?k.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return te!==null?null:h(E,k,""+T,O);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Z:return T.key===te?y(E,k,T,O):null;case S:return T.key===te?z(E,k,T,O):null;case ke:return T=nl(T),C(E,k,T,O)}if(we(T)||P(T))return te!==null?null:M(E,k,T,O,null);if(typeof T.then=="function")return C(E,k,Zi(T),O);if(T.$$typeof===Y)return C(E,k,Yi(E,T),O);Ki(E,T)}return null}function D(E,k,T,O,te){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return E=E.get(T)||null,h(k,E,""+O,te);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Z:return E=E.get(O.key===null?T:O.key)||null,y(k,E,O,te);case S:return E=E.get(O.key===null?T:O.key)||null,z(k,E,O,te);case ke:return O=nl(O),D(E,k,T,O,te)}if(we(O)||P(O))return E=E.get(T)||null,M(k,E,O,te,null);if(typeof O.then=="function")return D(E,k,T,Zi(O),te);if(O.$$typeof===Y)return D(E,k,T,Yi(k,O),te);Ki(k,O)}return null}function W(E,k,T,O){for(var te=null,je=null,F=k,ue=k=0,ge=null;F!==null&&ue<T.length;ue++){F.index>ue?(ge=F,F=null):ge=F.sibling;var Ne=C(E,F,T[ue],O);if(Ne===null){F===null&&(F=ge);break}e&&F&&Ne.alternate===null&&t(E,F),k=r(Ne,k,ue),je===null?te=Ne:je.sibling=Ne,je=Ne,F=ge}if(ue===T.length)return a(E,F),ve&&ia(E,ue),te;if(F===null){for(;ue<T.length;ue++)F=_(E,T[ue],O),F!==null&&(k=r(F,k,ue),je===null?te=F:je.sibling=F,je=F);return ve&&ia(E,ue),te}for(F=n(F);ue<T.length;ue++)ge=D(F,E,ue,T[ue],O),ge!==null&&(e&&ge.alternate!==null&&F.delete(ge.key===null?ue:ge.key),k=r(ge,k,ue),je===null?te=ge:je.sibling=ge,je=ge);return e&&F.forEach(function(Ka){return t(E,Ka)}),ve&&ia(E,ue),te}function le(E,k,T,O){if(T==null)throw Error(d(151));for(var te=null,je=null,F=k,ue=k=0,ge=null,Ne=T.next();F!==null&&!Ne.done;ue++,Ne=T.next()){F.index>ue?(ge=F,F=null):ge=F.sibling;var Ka=C(E,F,Ne.value,O);if(Ka===null){F===null&&(F=ge);break}e&&F&&Ka.alternate===null&&t(E,F),k=r(Ka,k,ue),je===null?te=Ka:je.sibling=Ka,je=Ka,F=ge}if(Ne.done)return a(E,F),ve&&ia(E,ue),te;if(F===null){for(;!Ne.done;ue++,Ne=T.next())Ne=_(E,Ne.value,O),Ne!==null&&(k=r(Ne,k,ue),je===null?te=Ne:je.sibling=Ne,je=Ne);return ve&&ia(E,ue),te}for(F=n(F);!Ne.done;ue++,Ne=T.next())Ne=D(F,E,ue,Ne.value,O),Ne!==null&&(e&&Ne.alternate!==null&&F.delete(Ne.key===null?ue:Ne.key),k=r(Ne,k,ue),je===null?te=Ne:je.sibling=Ne,je=Ne);return e&&F.forEach(function(o0){return t(E,o0)}),ve&&ia(E,ue),te}function Ce(E,k,T,O){if(typeof T=="object"&&T!==null&&T.type===V&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case Z:e:{for(var te=T.key;k!==null;){if(k.key===te){if(te=T.type,te===V){if(k.tag===7){a(E,k.sibling),O=s(k,T.props.children),O.return=E,E=O;break e}}else if(k.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===ke&&nl(te)===k.type){a(E,k.sibling),O=s(k,T.props),En(O,T),O.return=E,E=O;break e}a(E,k);break}else t(E,k);k=k.sibling}T.type===V?(O=Ia(T.props.children,E.mode,O,T.key),O.return=E,E=O):(O=Bi(T.type,T.key,T.props,null,E.mode,O),En(O,T),O.return=E,E=O)}return u(E);case S:e:{for(te=T.key;k!==null;){if(k.key===te)if(k.tag===4&&k.stateNode.containerInfo===T.containerInfo&&k.stateNode.implementation===T.implementation){a(E,k.sibling),O=s(k,T.children||[]),O.return=E,E=O;break e}else{a(E,k);break}else t(E,k);k=k.sibling}O=qr(T,E.mode,O),O.return=E,E=O}return u(E);case ke:return T=nl(T),Ce(E,k,T,O)}if(we(T))return W(E,k,T,O);if(P(T)){if(te=P(T),typeof te!="function")throw Error(d(150));return T=te.call(T),le(E,k,T,O)}if(typeof T.then=="function")return Ce(E,k,Zi(T),O);if(T.$$typeof===Y)return Ce(E,k,Yi(E,T),O);Ki(E,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,k!==null&&k.tag===6?(a(E,k.sibling),O=s(k,T),O.return=E,E=O):(a(E,k),O=Gr(T,E.mode,O),O.return=E,E=O),u(E)):a(E,k)}return function(E,k,T,O){try{Sn=0;var te=Ce(E,k,T,O);return Ol=null,te}catch(F){if(F===Ml||F===qi)throw F;var je=jt(29,F,null,E.mode);return je.lanes=O,je.return=E,je}}}var sl=Au(!0),Tu=Au(!1),Ta=!1;function ec(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ca(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Se&2)!==0){var s=n.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),n.pending=t,t=Ui(e),uu(e,null,a),t}return _i(e,n,t,a),Ui(e)}function An(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,vd(e,a)}}function ac(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var s=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?s=r=u:r=r.next=u,a=a.next}while(a!==null);r===null?s=r=t:r=r.next=t}else s=r=t;a={baseState:n.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var lc=!1;function Tn(){if(lc){var e=Dl;if(e!==null)throw e}}function zn(e,t,a,n){lc=!1;var s=e.updateQueue;Ta=!1;var r=s.firstBaseUpdate,u=s.lastBaseUpdate,h=s.shared.pending;if(h!==null){s.shared.pending=null;var y=h,z=y.next;y.next=null,u===null?r=z:u.next=z,u=y;var M=e.alternate;M!==null&&(M=M.updateQueue,h=M.lastBaseUpdate,h!==u&&(h===null?M.firstBaseUpdate=z:h.next=z,M.lastBaseUpdate=y))}if(r!==null){var _=s.baseState;u=0,M=z=y=null,h=r;do{var C=h.lane&-536870913,D=C!==h.lane;if(D?(xe&C)===C:(n&C)===C){C!==0&&C===Rl&&(lc=!0),M!==null&&(M=M.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var W=e,le=h;C=t;var Ce=a;switch(le.tag){case 1:if(W=le.payload,typeof W=="function"){_=W.call(Ce,_,C);break e}_=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=le.payload,C=typeof W=="function"?W.call(Ce,_,C):W,C==null)break e;_=N({},_,C);break e;case 2:Ta=!0}}C=h.callback,C!==null&&(e.flags|=64,D&&(e.flags|=8192),D=s.callbacks,D===null?s.callbacks=[C]:D.push(C))}else D={lane:C,tag:h.tag,payload:h.payload,callback:h.callback,next:null},M===null?(z=M=D,y=_):M=M.next=D,u|=C;if(h=h.next,h===null){if(h=s.shared.pending,h===null)break;D=h,h=D.next,D.next=null,s.lastBaseUpdate=D,s.shared.pending=null}}while(!0);M===null&&(y=_),s.baseState=y,s.firstBaseUpdate=z,s.lastBaseUpdate=M,r===null&&(s.shared.lanes=0),_a|=u,e.lanes=u,e.memoizedState=_}}function zu(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function Cu(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)zu(a[e],t)}var _l=w(null),Qi=w(0);function Ru(e,t){e=xa,G(Qi,e),G(_l,t),xa=e|t.baseLanes}function nc(){G(Qi,xa),G(_l,_l.current)}function ic(){xa=Qi.current,A(_l),A(Qi)}var Nt=w(null),Ot=null;function Ra(e){var t=e.alternate;G(Ye,Ye.current&1),G(Nt,e),Ot===null&&(t===null||_l.current!==null||t.memoizedState!==null)&&(Ot=e)}function sc(e){G(Ye,Ye.current),G(Nt,e),Ot===null&&(Ot=e)}function Du(e){e.tag===22?(G(Ye,Ye.current),G(Nt,e),Ot===null&&(Ot=e)):Da()}function Da(){G(Ye,Ye.current),G(Nt,Nt.current)}function kt(e){A(Nt),Ot===e&&(Ot=null),A(Ye)}var Ye=w(0);function Xi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||fo(a)||mo(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ca=0,oe=null,Te=null,Ze=null,$i=!1,Ul=!1,rl=!1,Ji=0,Cn=0,Bl=null,Ix=0;function Le(){throw Error(d(321))}function rc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!yt(e[a],t[a]))return!1;return!0}function cc(e,t,a,n,s,r){return ca=r,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?hp:kc,rl=!1,r=a(n,s),rl=!1,Ul&&(r=Ou(t,a,n,s)),Mu(e),r}function Mu(e){R.H=Mn;var t=Te!==null&&Te.next!==null;if(ca=0,Ze=Te=oe=null,$i=!1,Cn=0,Bl=null,t)throw Error(d(300));e===null||Ke||(e=e.dependencies,e!==null&&Hi(e)&&(Ke=!0))}function Ou(e,t,a,n){oe=e;var s=0;do{if(Ul&&(Bl=null),Cn=0,Ul=!1,25<=s)throw Error(d(301));if(s+=1,Ze=Te=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}R.H=xp,r=t(a,n)}while(Ul);return r}function eg(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?Rn(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(oe.flags|=1024),t}function oc(){var e=Ji!==0;return Ji=0,e}function dc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function uc(e){if($i){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}$i=!1}ca=0,Ze=Te=oe=null,Ul=!1,Cn=Ji=0,Bl=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?oe.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Ge(){if(Te===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ze===null?oe.memoizedState:Ze.next;if(t!==null)Ze=t,Te=e;else{if(e===null)throw oe.alternate===null?Error(d(467)):Error(d(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ze===null?oe.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function Wi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rn(e){var t=Cn;return Cn+=1,Bl===null&&(Bl=[]),e=wu(Bl,e,t),t=oe,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?hp:kc),e}function Pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Rn(e);if(e.$$typeof===Y)return tt(e)}throw Error(d(438,String(e)))}function pc(e){var t=null,a=oe.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=oe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Wi(),oe.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=ne;return t.index++,a}function oa(e,t){return typeof t=="function"?t(e):t}function Fi(e){var t=Ge();return fc(t,Te,e)}function fc(e,t,a){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=a;var s=e.baseQueue,r=n.pending;if(r!==null){if(s!==null){var u=s.next;s.next=r.next,r.next=u}t.baseQueue=s=r,n.pending=null}if(r=e.baseState,s===null)e.memoizedState=r;else{t=s.next;var h=u=null,y=null,z=t,M=!1;do{var _=z.lane&-536870913;if(_!==z.lane?(xe&_)===_:(ca&_)===_){var C=z.revertLane;if(C===0)y!==null&&(y=y.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),_===Rl&&(M=!0);else if((ca&C)===C){z=z.next,C===Rl&&(M=!0);continue}else _={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},y===null?(h=y=_,u=r):y=y.next=_,oe.lanes|=C,_a|=C;_=z.action,rl&&a(r,_),r=z.hasEagerState?z.eagerState:a(r,_)}else C={lane:_,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},y===null?(h=y=C,u=r):y=y.next=C,oe.lanes|=_,_a|=_;z=z.next}while(z!==null&&z!==t);if(y===null?u=r:y.next=h,!yt(r,e.memoizedState)&&(Ke=!0,M&&(a=Dl,a!==null)))throw a;e.memoizedState=r,e.baseState=u,e.baseQueue=y,n.lastRenderedState=r}return s===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function mc(e){var t=Ge(),a=t.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=a.dispatch,s=a.pending,r=t.memoizedState;if(s!==null){a.pending=null;var u=s=s.next;do r=e(r,u.action),u=u.next;while(u!==s);yt(r,t.memoizedState)||(Ke=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function _u(e,t,a){var n=oe,s=Ge(),r=ve;if(r){if(a===void 0)throw Error(d(407));a=a()}else a=t();var u=!yt((Te||s).memoizedState,a);if(u&&(s.memoizedState=a,Ke=!0),s=s.queue,gc(Lu.bind(null,n,s,e),[e]),s.getSnapshot!==t||u||Ze!==null&&Ze.memoizedState.tag&1){if(n.flags|=2048,Ll(9,{destroy:void 0},Bu.bind(null,n,s,a,t),null),Re===null)throw Error(d(349));r||(ca&127)!==0||Uu(n,t,a)}return a}function Uu(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=oe.updateQueue,t===null?(t=Wi(),oe.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Bu(e,t,a,n){t.value=a,t.getSnapshot=n,Hu(t)&&Yu(e)}function Lu(e,t,a){return a(function(){Hu(t)&&Yu(e)})}function Hu(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!yt(e,a)}catch{return!0}}function Yu(e){var t=Fa(e,2);t!==null&&ft(t,e,2)}function hc(e){var t=it();if(typeof e=="function"){var a=e;if(e=a(),rl){ja(!0);try{a()}finally{ja(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:e},t}function Gu(e,t,a,n){return e.baseState=a,fc(e,Te,typeof n=="function"?n:oa)}function tg(e,t,a,n,s){if(ts(e))throw Error(d(485));if(e=t.action,e!==null){var r={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){r.listeners.push(u)}};R.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,qu(t,r)):(r.next=a.next,t.pending=a.next=r)}}function qu(e,t){var a=t.action,n=t.payload,s=e.state;if(t.isTransition){var r=R.T,u={};R.T=u;try{var h=a(s,n),y=R.S;y!==null&&y(u,h),Vu(e,t,h)}catch(z){xc(e,t,z)}finally{r!==null&&u.types!==null&&(r.types=u.types),R.T=r}}else try{r=a(s,n),Vu(e,t,r)}catch(z){xc(e,t,z)}}function Vu(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Zu(e,t,n)},function(n){return xc(e,t,n)}):Zu(e,t,a)}function Zu(e,t,a){t.status="fulfilled",t.value=a,Ku(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,qu(e,a)))}function xc(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Ku(t),t=t.next;while(t!==n)}e.action=null}function Ku(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qu(e,t){return t}function Xu(e,t){if(ve){var a=Re.formState;if(a!==null){e:{var n=oe;if(ve){if(Me){t:{for(var s=Me,r=Mt;s.nodeType!==8;){if(!r){s=null;break t}if(s=_t(s.nextSibling),s===null){s=null;break t}}r=s.data,s=r==="F!"||r==="F"?s:null}if(s){Me=_t(s.nextSibling),n=s.data==="F!";break e}}Ea(n)}n=!1}n&&(t=a[0])}}return a=it(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qu,lastRenderedState:t},a.queue=n,a=pp.bind(null,oe,n),n.dispatch=a,n=hc(!1),r=Nc.bind(null,oe,!1,n.queue),n=it(),s={state:t,dispatch:null,action:e,pending:null},n.queue=s,a=tg.bind(null,oe,s,r,a),s.dispatch=a,n.memoizedState=e,[t,a,!1]}function $u(e){var t=Ge();return Ju(t,Te,e)}function Ju(e,t,a){if(t=fc(e,t,Qu)[0],e=Fi(oa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Rn(t)}catch(u){throw u===Ml?qi:u}else n=t;t=Ge();var s=t.queue,r=s.dispatch;return a!==t.memoizedState&&(oe.flags|=2048,Ll(9,{destroy:void 0},ag.bind(null,s,a),null)),[n,r,e]}function ag(e,t){e.action=t}function Wu(e){var t=Ge(),a=Te;if(a!==null)return Ju(t,a,e);Ge(),t=t.memoizedState,a=Ge();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Ll(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=oe.updateQueue,t===null&&(t=Wi(),oe.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Pu(){return Ge().memoizedState}function Ii(e,t,a,n){var s=it();oe.flags|=e,s.memoizedState=Ll(1|t,{destroy:void 0},a,n===void 0?null:n)}function es(e,t,a,n){var s=Ge();n=n===void 0?null:n;var r=s.memoizedState.inst;Te!==null&&n!==null&&rc(n,Te.memoizedState.deps)?s.memoizedState=Ll(t,r,a,n):(oe.flags|=e,s.memoizedState=Ll(1|t,r,a,n))}function Fu(e,t){Ii(8390656,8,e,t)}function gc(e,t){es(2048,8,e,t)}function lg(e){oe.flags|=4;var t=oe.updateQueue;if(t===null)t=Wi(),oe.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Iu(e){var t=Ge().memoizedState;return lg({ref:t,nextImpl:e}),function(){if((Se&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function ep(e,t){return es(4,2,e,t)}function tp(e,t){return es(4,4,e,t)}function ap(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function lp(e,t,a){a=a!=null?a.concat([e]):null,es(4,4,ap.bind(null,t,e),a)}function bc(){}function np(e,t){var a=Ge();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&rc(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function ip(e,t){var a=Ge();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&rc(t,n[1]))return n[0];if(n=e(),rl){ja(!0);try{e()}finally{ja(!1)}}return a.memoizedState=[n,t],n}function vc(e,t,a){return a===void 0||(ca&1073741824)!==0&&(xe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=rf(),oe.lanes|=e,_a|=e,a)}function sp(e,t,a,n){return yt(a,t)?a:_l.current!==null?(e=vc(e,a,n),yt(e,t)||(Ke=!0),e):(ca&42)===0||(ca&1073741824)!==0&&(xe&261930)===0?(Ke=!0,e.memoizedState=a):(e=rf(),oe.lanes|=e,_a|=e,t)}function rp(e,t,a,n,s){var r=K.p;K.p=r!==0&&8>r?r:8;var u=R.T,h={};R.T=h,Nc(e,!1,t,a);try{var y=s(),z=R.S;if(z!==null&&z(h,y),y!==null&&typeof y=="object"&&typeof y.then=="function"){var M=Fx(y,n);Dn(e,t,M,Et(e))}else Dn(e,t,n,Et(e))}catch(_){Dn(e,t,{then:function(){},status:"rejected",reason:_},Et())}finally{K.p=r,u!==null&&h.types!==null&&(u.types=h.types),R.T=u}}function ng(){}function yc(e,t,a,n){if(e.tag!==5)throw Error(d(476));var s=cp(e).queue;rp(e,s,t,ee,a===null?ng:function(){return op(e),a(n)})}function cp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ee,baseState:ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:ee},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function op(e){var t=cp(e);t.next===null&&(t=e.alternate.memoizedState),Dn(e,t.next.queue,{},Et())}function jc(){return tt(Jn)}function dp(){return Ge().memoizedState}function up(){return Ge().memoizedState}function ig(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Et();e=za(a);var n=Ca(t,e,a);n!==null&&(ft(n,t,a),An(n,t,a)),t={cache:Wr()},e.payload=t;return}t=t.return}}function sg(e,t,a){var n=Et();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ts(e)?fp(t,a):(a=Hr(e,t,a,n),a!==null&&(ft(a,e,n),mp(a,t,n)))}function pp(e,t,a){var n=Et();Dn(e,t,a,n)}function Dn(e,t,a,n){var s={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ts(e))fp(t,s);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var u=t.lastRenderedState,h=r(u,a);if(s.hasEagerState=!0,s.eagerState=h,yt(h,u))return _i(e,t,s,0),Re===null&&Oi(),!1}catch{}if(a=Hr(e,t,s,n),a!==null)return ft(a,e,n),mp(a,t,n),!0}return!1}function Nc(e,t,a,n){if(n={lane:2,revertLane:eo(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ts(e)){if(t)throw Error(d(479))}else t=Hr(e,a,n,2),t!==null&&ft(t,e,2)}function ts(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function fp(e,t){Ul=$i=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function mp(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,vd(e,a)}}var Mn={readContext:tt,use:Pi,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le};Mn.useEffectEvent=Le;var hp={readContext:tt,use:Pi,useCallback:function(e,t){return it().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Fu,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Ii(4194308,4,ap.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Ii(4194308,4,e,t)},useInsertionEffect:function(e,t){Ii(4,2,e,t)},useMemo:function(e,t){var a=it();t=t===void 0?null:t;var n=e();if(rl){ja(!0);try{e()}finally{ja(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=it();if(a!==void 0){var s=a(t);if(rl){ja(!0);try{a(t)}finally{ja(!1)}}}else s=t;return n.memoizedState=n.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},n.queue=e,e=e.dispatch=sg.bind(null,oe,e),[n.memoizedState,e]},useRef:function(e){var t=it();return e={current:e},t.memoizedState=e},useState:function(e){e=hc(e);var t=e.queue,a=pp.bind(null,oe,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:bc,useDeferredValue:function(e,t){var a=it();return vc(a,e,t)},useTransition:function(){var e=hc(!1);return e=rp.bind(null,oe,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=oe,s=it();if(ve){if(a===void 0)throw Error(d(407));a=a()}else{if(a=t(),Re===null)throw Error(d(349));(xe&127)!==0||Uu(n,t,a)}s.memoizedState=a;var r={value:a,getSnapshot:t};return s.queue=r,Fu(Lu.bind(null,n,r,e),[e]),n.flags|=2048,Ll(9,{destroy:void 0},Bu.bind(null,n,r,a,t),null),a},useId:function(){var e=it(),t=Re.identifierPrefix;if(ve){var a=Qt,n=Kt;a=(n&~(1<<32-vt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Ji++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Ix++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:jc,useFormState:Xu,useActionState:Xu,useOptimistic:function(e){var t=it();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Nc.bind(null,oe,!0,a),a.dispatch=t,[e,t]},useMemoCache:pc,useCacheRefresh:function(){return it().memoizedState=ig.bind(null,oe)},useEffectEvent:function(e){var t=it(),a={impl:e};return t.memoizedState=a,function(){if((Se&2)!==0)throw Error(d(440));return a.impl.apply(void 0,arguments)}}},kc={readContext:tt,use:Pi,useCallback:np,useContext:tt,useEffect:gc,useImperativeHandle:lp,useInsertionEffect:ep,useLayoutEffect:tp,useMemo:ip,useReducer:Fi,useRef:Pu,useState:function(){return Fi(oa)},useDebugValue:bc,useDeferredValue:function(e,t){var a=Ge();return sp(a,Te.memoizedState,e,t)},useTransition:function(){var e=Fi(oa)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:Rn(e),t]},useSyncExternalStore:_u,useId:dp,useHostTransitionStatus:jc,useFormState:$u,useActionState:$u,useOptimistic:function(e,t){var a=Ge();return Gu(a,Te,e,t)},useMemoCache:pc,useCacheRefresh:up};kc.useEffectEvent=Iu;var xp={readContext:tt,use:Pi,useCallback:np,useContext:tt,useEffect:gc,useImperativeHandle:lp,useInsertionEffect:ep,useLayoutEffect:tp,useMemo:ip,useReducer:mc,useRef:Pu,useState:function(){return mc(oa)},useDebugValue:bc,useDeferredValue:function(e,t){var a=Ge();return Te===null?vc(a,e,t):sp(a,Te.memoizedState,e,t)},useTransition:function(){var e=mc(oa)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:Rn(e),t]},useSyncExternalStore:_u,useId:dp,useHostTransitionStatus:jc,useFormState:Wu,useActionState:Wu,useOptimistic:function(e,t){var a=Ge();return Te!==null?Gu(a,Te,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:pc,useCacheRefresh:up};xp.useEffectEvent=Iu;function wc(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:N({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Sc={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Et(),s=za(n);s.payload=t,a!=null&&(s.callback=a),t=Ca(e,s,n),t!==null&&(ft(t,e,n),An(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Et(),s=za(n);s.tag=1,s.payload=t,a!=null&&(s.callback=a),t=Ca(e,s,n),t!==null&&(ft(t,e,n),An(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Et(),n=za(a);n.tag=2,t!=null&&(n.callback=t),t=Ca(e,n,a),t!==null&&(ft(t,e,a),An(t,e,a))}};function gp(e,t,a,n,s,r,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,u):t.prototype&&t.prototype.isPureReactComponent?!vn(a,n)||!vn(s,r):!0}function bp(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function cl(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=N({},a));for(var s in e)a[s]===void 0&&(a[s]=e[s])}return a}function vp(e){Mi(e)}function yp(e){console.error(e)}function jp(e){Mi(e)}function as(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Np(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Ec(e,t,a){return a=za(a),a.tag=3,a.payload={element:null},a.callback=function(){as(e,t)},a}function kp(e){return e=za(e),e.tag=3,e}function wp(e,t,a,n){var s=a.type.getDerivedStateFromError;if(typeof s=="function"){var r=n.value;e.payload=function(){return s(r)},e.callback=function(){Np(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Np(t,a,n),typeof s!="function"&&(Ua===null?Ua=new Set([this]):Ua.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})})}function rg(e,t,a,n,s){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Cl(t,a,s,!0),a=Nt.current,a!==null){switch(a.tag){case 31:case 13:return Ot===null?ms():a.alternate===null&&He===0&&(He=3),a.flags&=-257,a.flags|=65536,a.lanes=s,n===Vi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Pc(e,n,s)),!1;case 22:return a.flags|=65536,n===Vi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Pc(e,n,s)),!1}throw Error(d(435,a.tag))}return Pc(e,n,s),ms(),!1}if(ve)return t=Nt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,n!==Kr&&(e=Error(d(422),{cause:n}),Nn(Ct(e,a)))):(n!==Kr&&(t=Error(d(423),{cause:n}),Nn(Ct(t,a))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,n=Ct(n,a),s=Ec(e.stateNode,n,s),ac(e,s),He!==4&&(He=2)),!1;var r=Error(d(520),{cause:n});if(r=Ct(r,a),Gn===null?Gn=[r]:Gn.push(r),He!==4&&(He=2),t===null)return!0;n=Ct(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=s&-s,a.lanes|=e,e=Ec(a.stateNode,n,e),ac(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ua===null||!Ua.has(r))))return a.flags|=65536,s&=-s,a.lanes|=s,s=kp(s),wp(s,e,a,n),ac(a,s),!1}a=a.return}while(a!==null);return!1}var Ac=Error(d(461)),Ke=!1;function at(e,t,a,n){t.child=e===null?Tu(t,null,a,n):sl(t,e.child,a,n)}function Sp(e,t,a,n,s){a=a.render;var r=t.ref;if("ref"in n){var u={};for(var h in n)h!=="ref"&&(u[h]=n[h])}else u=n;return al(t),n=cc(e,t,a,u,r,s),h=oc(),e!==null&&!Ke?(dc(e,t,s),da(e,t,s)):(ve&&h&&Vr(t),t.flags|=1,at(e,t,n,s),t.child)}function Ep(e,t,a,n,s){if(e===null){var r=a.type;return typeof r=="function"&&!Yr(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Ap(e,t,r,n,s)):(e=Bi(a.type,null,n,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!_c(e,s)){var u=r.memoizedProps;if(a=a.compare,a=a!==null?a:vn,a(u,n)&&e.ref===t.ref)return da(e,t,s)}return t.flags|=1,e=na(r,n),e.ref=t.ref,e.return=t,t.child=e}function Ap(e,t,a,n,s){if(e!==null){var r=e.memoizedProps;if(vn(r,n)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=n=r,_c(e,s))(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,da(e,t,s)}return Tc(e,t,a,n,s)}function Tp(e,t,a,n){var s=n.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,e!==null){for(n=t.child=e.child,s=0;n!==null;)s=s|n.lanes|n.childLanes,n=n.sibling;n=s&~r}else n=0,t.child=null;return zp(e,t,r,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gi(t,r!==null?r.cachePool:null),r!==null?Ru(t,r):nc(),Du(t);else return n=t.lanes=536870912,zp(e,t,r!==null?r.baseLanes|a:a,a,n)}else r!==null?(Gi(t,r.cachePool),Ru(t,r),Da(),t.memoizedState=null):(e!==null&&Gi(t,null),nc(),Da());return at(e,t,s,a),t.child}function On(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zp(e,t,a,n,s){var r=Fr();return r=r===null?null:{parent:Ve._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&Gi(t,null),nc(),Du(t),e!==null&&Cl(e,t,n,!0),t.childLanes=s,null}function ls(e,t){return t=is({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Cp(e,t,a){return sl(t,e.child,null,a),e=ls(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function cg(e,t,a){var n=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ve){if(n.mode==="hidden")return e=ls(t,n),t.lanes=536870912,On(null,e);if(sc(t),(e=Me)?(e=Vf(e,Mt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wa!==null?{id:Kt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},a=fu(e),a.return=t,t.child=a,et=t,Me=null)):e=null,e===null)throw Ea(t);return t.lanes=536870912,null}return ls(t,n)}var r=e.memoizedState;if(r!==null){var u=r.dehydrated;if(sc(t),s)if(t.flags&256)t.flags&=-257,t=Cp(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(Ke||Cl(e,t,a,!1),s=(a&e.childLanes)!==0,Ke||s){if(n=Re,n!==null&&(u=yd(n,a),u!==0&&u!==r.retryLane))throw r.retryLane=u,Fa(e,u),ft(n,e,u),Ac;ms(),t=Cp(e,t,a)}else e=r.treeContext,Me=_t(u.nextSibling),et=t,ve=!0,Sa=null,Mt=!1,e!==null&&xu(t,e),t=ls(t,n),t.flags|=4096;return t}return e=na(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ns(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(d(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Tc(e,t,a,n,s){return al(t),a=cc(e,t,a,n,void 0,s),n=oc(),e!==null&&!Ke?(dc(e,t,s),da(e,t,s)):(ve&&n&&Vr(t),t.flags|=1,at(e,t,a,s),t.child)}function Rp(e,t,a,n,s,r){return al(t),t.updateQueue=null,a=Ou(t,n,a,s),Mu(e),n=oc(),e!==null&&!Ke?(dc(e,t,r),da(e,t,r)):(ve&&n&&Vr(t),t.flags|=1,at(e,t,a,r),t.child)}function Dp(e,t,a,n,s){if(al(t),t.stateNode===null){var r=El,u=a.contextType;typeof u=="object"&&u!==null&&(r=tt(u)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Sc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},ec(t),u=a.contextType,r.context=typeof u=="object"&&u!==null?tt(u):El,r.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(wc(t,a,u,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(u=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),u!==r.state&&Sc.enqueueReplaceState(r,r.state,null),zn(t,n,r,s),Tn(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var h=t.memoizedProps,y=cl(a,h);r.props=y;var z=r.context,M=a.contextType;u=El,typeof M=="object"&&M!==null&&(u=tt(M));var _=a.getDerivedStateFromProps;M=typeof _=="function"||typeof r.getSnapshotBeforeUpdate=="function",h=t.pendingProps!==h,M||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(h||z!==u)&&bp(t,r,n,u),Ta=!1;var C=t.memoizedState;r.state=C,zn(t,n,r,s),Tn(),z=t.memoizedState,h||C!==z||Ta?(typeof _=="function"&&(wc(t,a,_,n),z=t.memoizedState),(y=Ta||gp(t,a,y,n,C,z,u))?(M||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=z),r.props=n,r.state=z,r.context=u,n=y):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,tc(e,t),u=t.memoizedProps,M=cl(a,u),r.props=M,_=t.pendingProps,C=r.context,z=a.contextType,y=El,typeof z=="object"&&z!==null&&(y=tt(z)),h=a.getDerivedStateFromProps,(z=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(u!==_||C!==y)&&bp(t,r,n,y),Ta=!1,C=t.memoizedState,r.state=C,zn(t,n,r,s),Tn();var D=t.memoizedState;u!==_||C!==D||Ta||e!==null&&e.dependencies!==null&&Hi(e.dependencies)?(typeof h=="function"&&(wc(t,a,h,n),D=t.memoizedState),(M=Ta||gp(t,a,M,n,C,D,y)||e!==null&&e.dependencies!==null&&Hi(e.dependencies))?(z||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,D,y),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,D,y)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||u===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),r.props=n,r.state=D,r.context=y,n=M):(typeof r.componentDidUpdate!="function"||u===e.memoizedProps&&C===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&C===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,ns(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=sl(t,e.child,null,s),t.child=sl(t,null,a,s)):at(e,t,a,s),t.memoizedState=r.state,e=t.child):e=da(e,t,s),e}function Mp(e,t,a,n){return el(),t.flags|=256,at(e,t,a,n),t.child}var zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cc(e){return{baseLanes:e,cachePool:Nu()}}function Rc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=St),e}function Op(e,t,a){var n=t.pendingProps,s=!1,r=(t.flags&128)!==0,u;if((u=r)||(u=e!==null&&e.memoizedState===null?!1:(Ye.current&2)!==0),u&&(s=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(s?Ra(t):Da(),(e=Me)?(e=Vf(e,Mt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:wa!==null?{id:Kt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},a=fu(e),a.return=t,t.child=a,et=t,Me=null)):e=null,e===null)throw Ea(t);return mo(e)?t.lanes=32:t.lanes=536870912,null}var h=n.children;return n=n.fallback,s?(Da(),s=t.mode,h=is({mode:"hidden",children:h},s),n=Ia(n,s,a,null),h.return=t,n.return=t,h.sibling=n,t.child=h,n=t.child,n.memoizedState=Cc(a),n.childLanes=Rc(e,u,a),t.memoizedState=zc,On(null,n)):(Ra(t),Dc(t,h))}var y=e.memoizedState;if(y!==null&&(h=y.dehydrated,h!==null)){if(r)t.flags&256?(Ra(t),t.flags&=-257,t=Mc(e,t,a)):t.memoizedState!==null?(Da(),t.child=e.child,t.flags|=128,t=null):(Da(),h=n.fallback,s=t.mode,n=is({mode:"visible",children:n.children},s),h=Ia(h,s,a,null),h.flags|=2,n.return=t,h.return=t,n.sibling=h,t.child=n,sl(t,e.child,null,a),n=t.child,n.memoizedState=Cc(a),n.childLanes=Rc(e,u,a),t.memoizedState=zc,t=On(null,n));else if(Ra(t),mo(h)){if(u=h.nextSibling&&h.nextSibling.dataset,u)var z=u.dgst;u=z,n=Error(d(419)),n.stack="",n.digest=u,Nn({value:n,source:null,stack:null}),t=Mc(e,t,a)}else if(Ke||Cl(e,t,a,!1),u=(a&e.childLanes)!==0,Ke||u){if(u=Re,u!==null&&(n=yd(u,a),n!==0&&n!==y.retryLane))throw y.retryLane=n,Fa(e,n),ft(u,e,n),Ac;fo(h)||ms(),t=Mc(e,t,a)}else fo(h)?(t.flags|=192,t.child=e.child,t=null):(e=y.treeContext,Me=_t(h.nextSibling),et=t,ve=!0,Sa=null,Mt=!1,e!==null&&xu(t,e),t=Dc(t,n.children),t.flags|=4096);return t}return s?(Da(),h=n.fallback,s=t.mode,y=e.child,z=y.sibling,n=na(y,{mode:"hidden",children:n.children}),n.subtreeFlags=y.subtreeFlags&65011712,z!==null?h=na(z,h):(h=Ia(h,s,a,null),h.flags|=2),h.return=t,n.return=t,n.sibling=h,t.child=n,On(null,n),n=t.child,h=e.child.memoizedState,h===null?h=Cc(a):(s=h.cachePool,s!==null?(y=Ve._currentValue,s=s.parent!==y?{parent:y,pool:y}:s):s=Nu(),h={baseLanes:h.baseLanes|a,cachePool:s}),n.memoizedState=h,n.childLanes=Rc(e,u,a),t.memoizedState=zc,On(e.child,n)):(Ra(t),a=e.child,e=a.sibling,a=na(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Dc(e,t){return t=is({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function is(e,t){return e=jt(22,e,null,t),e.lanes=0,e}function Mc(e,t,a){return sl(t,e.child,null,a),e=Dc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _p(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),$r(e.return,t,a)}function Oc(e,t,a,n,s,r){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:s,treeForkCount:r}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=s,u.treeForkCount=r)}function Up(e,t,a){var n=t.pendingProps,s=n.revealOrder,r=n.tail;n=n.children;var u=Ye.current,h=(u&2)!==0;if(h?(u=u&1|2,t.flags|=128):u&=1,G(Ye,u),at(e,t,n,a),n=ve?jn:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_p(e,a,t);else if(e.tag===19)_p(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"forwards":for(a=t.child,s=null;a!==null;)e=a.alternate,e!==null&&Xi(e)===null&&(s=a),a=a.sibling;a=s,a===null?(s=t.child,t.child=null):(s=a.sibling,a.sibling=null),Oc(t,!1,s,a,r,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Xi(e)===null){t.child=s;break}e=s.sibling,s.sibling=a,a=s,s=e}Oc(t,!0,a,null,r,n);break;case"together":Oc(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function da(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),_a|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Cl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,a=na(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=na(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function _c(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Hi(e)))}function og(e,t,a){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Aa(t,Ve,e.memoizedState.cache),el();break;case 27:case 5:sn(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Aa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,sc(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ra(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Op(e,t,a):(Ra(t),e=da(e,t,a),e!==null?e.sibling:null);Ra(t);break;case 19:var s=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Cl(e,t,a,!1),n=(a&t.childLanes)!==0),s){if(n)return Up(e,t,a);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),G(Ye,Ye.current),n)break;return null;case 22:return t.lanes=0,Tp(e,t,a,t.pendingProps);case 24:Aa(t,Ve,e.memoizedState.cache)}return da(e,t,a)}function Bp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ke=!0;else{if(!_c(e,a)&&(t.flags&128)===0)return Ke=!1,og(e,t,a);Ke=(e.flags&131072)!==0}else Ke=!1,ve&&(t.flags&1048576)!==0&&hu(t,jn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=nl(t.elementType),t.type=e,typeof e=="function")Yr(e)?(n=cl(e,n),t.tag=1,t=Dp(null,t,e,n,a)):(t.tag=0,t=Tc(null,t,e,n,a));else{if(e!=null){var s=e.$$typeof;if(s===Q){t.tag=11,t=Sp(null,t,e,n,a);break e}else if(s===I){t.tag=14,t=Ep(null,t,e,n,a);break e}}throw t=Ue(e)||e,Error(d(306,t,""))}}return t;case 0:return Tc(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,s=cl(n,t.pendingProps),Dp(e,t,n,s,a);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var r=t.memoizedState;s=r.element,tc(e,t),zn(t,n,null,a);var u=t.memoizedState;if(n=u.cache,Aa(t,Ve,n),n!==r.cache&&Jr(t,[Ve],a,!0),Tn(),n=u.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Mp(e,t,n,a);break e}else if(n!==s){s=Ct(Error(d(424)),t),Nn(s),t=Mp(e,t,n,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Me=_t(e.firstChild),et=t,ve=!0,Sa=null,Mt=!0,a=Tu(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(el(),n===s){t=da(e,t,a);break e}at(e,t,n,a)}t=t.child}return t;case 26:return ns(e,t),e===null?(a=Jf(t.type,null,t.pendingProps,null))?t.memoizedState=a:ve||(a=t.type,e=t.pendingProps,n=js(de.current).createElement(a),n[Ie]=t,n[rt]=e,lt(n,a,e),We(n),t.stateNode=n):t.memoizedState=Jf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return sn(t),e===null&&ve&&(n=t.stateNode=Qf(t.type,t.pendingProps,de.current),et=t,Mt=!0,s=Me,Ya(t.type)?(ho=s,Me=_t(n.firstChild)):Me=s),at(e,t,t.pendingProps.children,a),ns(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((s=n=Me)&&(n=Hg(n,t.type,t.pendingProps,Mt),n!==null?(t.stateNode=n,et=t,Me=_t(n.firstChild),Mt=!1,s=!0):s=!1),s||Ea(t)),sn(t),s=t.type,r=t.pendingProps,u=e!==null?e.memoizedProps:null,n=r.children,oo(s,r)?n=null:u!==null&&oo(s,u)&&(t.flags|=32),t.memoizedState!==null&&(s=cc(e,t,eg,null,null,a),Jn._currentValue=s),ns(e,t),at(e,t,n,a),t.child;case 6:return e===null&&ve&&((e=a=Me)&&(a=Yg(a,t.pendingProps,Mt),a!==null?(t.stateNode=a,et=t,Me=null,e=!0):e=!1),e||Ea(t)),null;case 13:return Op(e,t,a);case 4:return Fe(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=sl(t,null,n,a):at(e,t,n,a),t.child;case 11:return Sp(e,t,t.type,t.pendingProps,a);case 7:return at(e,t,t.pendingProps,a),t.child;case 8:return at(e,t,t.pendingProps.children,a),t.child;case 12:return at(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Aa(t,t.type,n.value),at(e,t,n.children,a),t.child;case 9:return s=t.type._context,n=t.pendingProps.children,al(t),s=tt(s),n=n(s),t.flags|=1,at(e,t,n,a),t.child;case 14:return Ep(e,t,t.type,t.pendingProps,a);case 15:return Ap(e,t,t.type,t.pendingProps,a);case 19:return Up(e,t,a);case 31:return cg(e,t,a);case 22:return Tp(e,t,a,t.pendingProps);case 24:return al(t),n=tt(Ve),e===null?(s=Fr(),s===null&&(s=Re,r=Wr(),s.pooledCache=r,r.refCount++,r!==null&&(s.pooledCacheLanes|=a),s=r),t.memoizedState={parent:n,cache:s},ec(t),Aa(t,Ve,s)):((e.lanes&a)!==0&&(tc(e,t),zn(t,null,null,a),Tn()),s=e.memoizedState,r=t.memoizedState,s.parent!==n?(s={parent:n,cache:n},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Aa(t,Ve,n)):(n=r.cache,Aa(t,Ve,n),n!==s.cache&&Jr(t,[Ve],a,!0))),at(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function ua(e){e.flags|=4}function Uc(e,t,a,n,s){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(uf())e.flags|=8192;else throw il=Vi,Ir}else e.flags&=-16777217}function Lp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!em(t))if(uf())e.flags|=8192;else throw il=Vi,Ir}function ss(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?gd():536870912,e.lanes|=t,ql|=t)}function _n(e,t){if(!ve)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var s=e.child;s!==null;)a|=s.lanes|s.childLanes,n|=s.subtreeFlags&65011712,n|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)a|=s.lanes|s.childLanes,n|=s.subtreeFlags,n|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function dg(e,t,a){var n=t.pendingProps;switch(Zr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ra(Ve),De(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(zl(t)?ua(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qr())),Oe(t),null;case 26:var s=t.type,r=t.memoizedState;return e===null?(ua(t),r!==null?(Oe(t),Lp(t,r)):(Oe(t),Uc(t,s,null,n,a))):r?r!==e.memoizedState?(ua(t),Oe(t),Lp(t,r)):(Oe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&ua(t),Oe(t),Uc(t,s,e,n,a)),null;case 27:if(gi(t),a=de.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ua(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Oe(t),null}e=X.current,zl(t)?gu(t):(e=Qf(s,n,a),t.stateNode=e,ua(t))}return Oe(t),null;case 5:if(gi(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ua(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return Oe(t),null}if(r=X.current,zl(t))gu(t);else{var u=js(de.current);switch(r){case 1:r=u.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:r=u.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":r=u.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":r=u.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":r=u.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?r.multiple=!0:n.size&&(r.size=n.size);break;default:r=typeof n.is=="string"?u.createElement(s,{is:n.is}):u.createElement(s)}}r[Ie]=t,r[rt]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)r.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=r;e:switch(lt(r,s,n),s){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ua(t)}}return Oe(t),Uc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ua(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=de.current,zl(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,s=et,s!==null)switch(s.tag){case 27:case 5:n=s.memoizedProps}e[Ie]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||_f(e.nodeValue,a)),e||Ea(t,!0)}else e=js(e).createTextNode(n),e[Ie]=t,t.stateNode=e}return Oe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=zl(t),a!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Ie]=t}else el(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),e=!1}else a=Qr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Oe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=zl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!s)throw Error(d(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(d(317));s[Ie]=t}else el(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),s=!1}else s=Qr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,s=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(s=n.alternate.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==s&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),ss(t,t.updateQueue),Oe(t),null);case 4:return De(),e===null&&no(t.stateNode.containerInfo),Oe(t),null;case 10:return ra(t.type),Oe(t),null;case 19:if(A(Ye),n=t.memoizedState,n===null)return Oe(t),null;if(s=(t.flags&128)!==0,r=n.rendering,r===null)if(s)_n(n,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Xi(e),r!==null){for(t.flags|=128,_n(n,!1),e=r.updateQueue,t.updateQueue=e,ss(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)pu(a,e),a=a.sibling;return G(Ye,Ye.current&1|2),ve&&ia(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&gt()>us&&(t.flags|=128,s=!0,_n(n,!1),t.lanes=4194304)}else{if(!s)if(e=Xi(r),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,ss(t,e),_n(n,!0),n.tail===null&&n.tailMode==="hidden"&&!r.alternate&&!ve)return Oe(t),null}else 2*gt()-n.renderingStartTime>us&&a!==536870912&&(t.flags|=128,s=!0,_n(n,!1),t.lanes=4194304);n.isBackwards?(r.sibling=t.child,t.child=r):(e=n.last,e!==null?e.sibling=r:t.child=r,n.last=r)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=gt(),e.sibling=null,a=Ye.current,G(Ye,s?a&1|2:a&1),ve&&ia(t,n.treeForkCount),e):(Oe(t),null);case 22:case 23:return kt(t),ic(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),a=t.updateQueue,a!==null&&ss(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&A(ll),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ra(Ve),Oe(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function ug(e,t){switch(Zr(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ra(Ve),De(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return gi(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(d(340));el()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));el()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return A(Ye),null;case 4:return De(),null;case 10:return ra(t.type),null;case 22:case 23:return kt(t),ic(),e!==null&&A(ll),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ra(Ve),null;case 25:return null;default:return null}}function Hp(e,t){switch(Zr(t),t.tag){case 3:ra(Ve),De();break;case 26:case 27:case 5:gi(t);break;case 4:De();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:A(Ye);break;case 10:ra(t.type);break;case 22:case 23:kt(t),ic(),e!==null&&A(ll);break;case 24:ra(Ve)}}function Un(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var s=n.next;a=s;do{if((a.tag&e)===e){n=void 0;var r=a.create,u=a.inst;n=r(),u.destroy=n}a=a.next}while(a!==s)}}catch(h){Ae(t,t.return,h)}}function Ma(e,t,a){try{var n=t.updateQueue,s=n!==null?n.lastEffect:null;if(s!==null){var r=s.next;n=r;do{if((n.tag&e)===e){var u=n.inst,h=u.destroy;if(h!==void 0){u.destroy=void 0,s=t;var y=a,z=h;try{z()}catch(M){Ae(s,y,M)}}}n=n.next}while(n!==r)}}catch(M){Ae(t,t.return,M)}}function Yp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Cu(t,a)}catch(n){Ae(e,e.return,n)}}}function Gp(e,t,a){a.props=cl(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Ae(e,t,n)}}function Bn(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(s){Ae(e,t,s)}}function Xt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(s){Ae(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(s){Ae(e,t,s)}else a.current=null}function qp(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(s){Ae(e,e.return,s)}}function Bc(e,t,a){try{var n=e.stateNode;Mg(n,e.type,a,t),n[rt]=t}catch(s){Ae(e,e.return,s)}}function Vp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ya(e.type)||e.tag===4}function Lc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ya(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hc(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=aa));else if(n!==4&&(n===27&&Ya(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Hc(e,t,a),e=e.sibling;e!==null;)Hc(e,t,a),e=e.sibling}function rs(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Ya(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(rs(e,t,a),e=e.sibling;e!==null;)rs(e,t,a),e=e.sibling}function Zp(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);lt(t,n,a),t[Ie]=e,t[rt]=a}catch(r){Ae(e,e.return,r)}}var pa=!1,Qe=!1,Yc=!1,Kp=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function pg(e,t){if(e=e.containerInfo,ro=Ts,e=lu(e),Mr(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var s=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var u=0,h=-1,y=-1,z=0,M=0,_=e,C=null;t:for(;;){for(var D;_!==a||s!==0&&_.nodeType!==3||(h=u+s),_!==r||n!==0&&_.nodeType!==3||(y=u+n),_.nodeType===3&&(u+=_.nodeValue.length),(D=_.firstChild)!==null;)C=_,_=D;for(;;){if(_===e)break t;if(C===a&&++z===s&&(h=u),C===r&&++M===n&&(y=u),(D=_.nextSibling)!==null)break;_=C,C=_.parentNode}_=D}a=h===-1||y===-1?null:{start:h,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(co={focusedElem:e,selectionRange:a},Ts=!1,Pe=t;Pe!==null;)if(t=Pe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Pe=e;else for(;Pe!==null;){switch(t=Pe,r=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)s=e[a],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,s=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var W=cl(a.type,s);e=n.getSnapshotBeforeUpdate(W,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(le){Ae(a,a.return,le)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)po(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":po(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,Pe=e;break}Pe=t.return}}function Qp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ma(e,a),n&4&&Un(5,a);break;case 1:if(ma(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){Ae(a,a.return,u)}else{var s=cl(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ae(a,a.return,u)}}n&64&&Yp(a),n&512&&Bn(a,a.return);break;case 3:if(ma(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Cu(e,t)}catch(u){Ae(a,a.return,u)}}break;case 27:t===null&&n&4&&Zp(a);case 26:case 5:ma(e,a),t===null&&n&4&&qp(a),n&512&&Bn(a,a.return);break;case 12:ma(e,a);break;case 31:ma(e,a),n&4&&Jp(e,a);break;case 13:ma(e,a),n&4&&Wp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=jg.bind(null,a),Gg(e,a))));break;case 22:if(n=a.memoizedState!==null||pa,!n){t=t!==null&&t.memoizedState!==null||Qe,s=pa;var r=Qe;pa=n,(Qe=t)&&!r?ha(e,a,(a.subtreeFlags&8772)!==0):ma(e,a),pa=s,Qe=r}break;case 30:break;default:ma(e,a)}}function Xp(e){var t=e.alternate;t!==null&&(e.alternate=null,Xp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,ot=!1;function fa(e,t,a){for(a=a.child;a!==null;)$p(e,t,a),a=a.sibling}function $p(e,t,a){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(rn,a)}catch{}switch(a.tag){case 26:Qe||Xt(a,t),fa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Qe||Xt(a,t);var n=Be,s=ot;Ya(a.type)&&(Be=a.stateNode,ot=!1),fa(e,t,a),Qn(a.stateNode),Be=n,ot=s;break;case 5:Qe||Xt(a,t);case 6:if(n=Be,s=ot,Be=null,fa(e,t,a),Be=n,ot=s,Be!==null)if(ot)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(a.stateNode)}catch(r){Ae(a,t,r)}else try{Be.removeChild(a.stateNode)}catch(r){Ae(a,t,r)}break;case 18:Be!==null&&(ot?(e=Be,Gf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Wl(e)):Gf(Be,a.stateNode));break;case 4:n=Be,s=ot,Be=a.stateNode.containerInfo,ot=!0,fa(e,t,a),Be=n,ot=s;break;case 0:case 11:case 14:case 15:Ma(2,a,t),Qe||Ma(4,a,t),fa(e,t,a);break;case 1:Qe||(Xt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Gp(a,t,n)),fa(e,t,a);break;case 21:fa(e,t,a);break;case 22:Qe=(n=Qe)||a.memoizedState!==null,fa(e,t,a),Qe=n;break;default:fa(e,t,a)}}function Jp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Wl(e)}catch(a){Ae(t,t.return,a)}}}function Wp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Wl(e)}catch(a){Ae(t,t.return,a)}}function fg(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Kp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Kp),t;default:throw Error(d(435,e.tag))}}function cs(e,t){var a=fg(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var s=Ng.bind(null,e,n);n.then(s,s)}})}function dt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var s=a[n],r=e,u=t,h=u;e:for(;h!==null;){switch(h.tag){case 27:if(Ya(h.type)){Be=h.stateNode,ot=!1;break e}break;case 5:Be=h.stateNode,ot=!1;break e;case 3:case 4:Be=h.stateNode.containerInfo,ot=!0;break e}h=h.return}if(Be===null)throw Error(d(160));$p(r,u,s),Be=null,ot=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Pp(t,e),t=t.sibling}var Yt=null;function Pp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:dt(t,e),ut(e),n&4&&(Ma(3,e,e.return),Un(3,e),Ma(5,e,e.return));break;case 1:dt(t,e),ut(e),n&512&&(Qe||a===null||Xt(a,a.return)),n&64&&pa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var s=Yt;if(dt(t,e),ut(e),n&512&&(Qe||a===null||Xt(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,s=s.ownerDocument||s;t:switch(n){case"title":r=s.getElementsByTagName("title")[0],(!r||r[dn]||r[Ie]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=s.createElement(n),s.head.insertBefore(r,s.querySelector("head > title"))),lt(r,n,a),r[Ie]=e,We(r),n=r;break e;case"link":var u=Ff("link","href",s).get(n+(a.href||""));if(u){for(var h=0;h<u.length;h++)if(r=u[h],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(h,1);break t}}r=s.createElement(n),lt(r,n,a),s.head.appendChild(r);break;case"meta":if(u=Ff("meta","content",s).get(n+(a.content||""))){for(h=0;h<u.length;h++)if(r=u[h],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(h,1);break t}}r=s.createElement(n),lt(r,n,a),s.head.appendChild(r);break;default:throw Error(d(468,n))}r[Ie]=e,We(r),n=r}e.stateNode=n}else If(s,e.type,e.stateNode);else e.stateNode=Pf(s,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?If(s,e.type,e.stateNode):Pf(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bc(e,e.memoizedProps,a.memoizedProps)}break;case 27:dt(t,e),ut(e),n&512&&(Qe||a===null||Xt(a,a.return)),a!==null&&n&4&&Bc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(dt(t,e),ut(e),n&512&&(Qe||a===null||Xt(a,a.return)),e.flags&32){s=e.stateNode;try{vl(s,"")}catch(W){Ae(e,e.return,W)}}n&4&&e.stateNode!=null&&(s=e.memoizedProps,Bc(e,s,a!==null?a.memoizedProps:s)),n&1024&&(Yc=!0);break;case 6:if(dt(t,e),ut(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(W){Ae(e,e.return,W)}}break;case 3:if(ws=null,s=Yt,Yt=Ns(t.containerInfo),dt(t,e),Yt=s,ut(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Wl(t.containerInfo)}catch(W){Ae(e,e.return,W)}Yc&&(Yc=!1,Fp(e));break;case 4:n=Yt,Yt=Ns(e.stateNode.containerInfo),dt(t,e),ut(e),Yt=n;break;case 12:dt(t,e),ut(e);break;case 31:dt(t,e),ut(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,cs(e,n)));break;case 13:dt(t,e),ut(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ds=gt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,cs(e,n)));break;case 22:s=e.memoizedState!==null;var y=a!==null&&a.memoizedState!==null,z=pa,M=Qe;if(pa=z||s,Qe=M||y,dt(t,e),Qe=M,pa=z,ut(e),n&8192)e:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(a===null||y||pa||Qe||ol(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){y=a=t;try{if(r=y.stateNode,s)u=r.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{h=y.stateNode;var _=y.memoizedProps.style,C=_!=null&&_.hasOwnProperty("display")?_.display:null;h.style.display=C==null||typeof C=="boolean"?"":(""+C).trim()}}catch(W){Ae(y,y.return,W)}}}else if(t.tag===6){if(a===null){y=t;try{y.stateNode.nodeValue=s?"":y.memoizedProps}catch(W){Ae(y,y.return,W)}}}else if(t.tag===18){if(a===null){y=t;try{var D=y.stateNode;s?qf(D,!0):qf(y.stateNode,!1)}catch(W){Ae(y,y.return,W)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,cs(e,a))));break;case 19:dt(t,e),ut(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,cs(e,n)));break;case 30:break;case 21:break;default:dt(t,e),ut(e)}}function ut(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Vp(n)){a=n;break}n=n.return}if(a==null)throw Error(d(160));switch(a.tag){case 27:var s=a.stateNode,r=Lc(e);rs(e,r,s);break;case 5:var u=a.stateNode;a.flags&32&&(vl(u,""),a.flags&=-33);var h=Lc(e);rs(e,h,u);break;case 3:case 4:var y=a.stateNode.containerInfo,z=Lc(e);Hc(e,z,y);break;default:throw Error(d(161))}}catch(M){Ae(e,e.return,M)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Fp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Fp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ma(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Qp(e,t.alternate,t),t=t.sibling}function ol(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ma(4,t,t.return),ol(t);break;case 1:Xt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Gp(t,t.return,a),ol(t);break;case 27:Qn(t.stateNode);case 26:case 5:Xt(t,t.return),ol(t);break;case 22:t.memoizedState===null&&ol(t);break;case 30:ol(t);break;default:ol(t)}e=e.sibling}}function ha(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,s=e,r=t,u=r.flags;switch(r.tag){case 0:case 11:case 15:ha(s,r,a),Un(4,r);break;case 1:if(ha(s,r,a),n=r,s=n.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(z){Ae(n,n.return,z)}if(n=r,s=n.updateQueue,s!==null){var h=n.stateNode;try{var y=s.shared.hiddenCallbacks;if(y!==null)for(s.shared.hiddenCallbacks=null,s=0;s<y.length;s++)zu(y[s],h)}catch(z){Ae(n,n.return,z)}}a&&u&64&&Yp(r),Bn(r,r.return);break;case 27:Zp(r);case 26:case 5:ha(s,r,a),a&&n===null&&u&4&&qp(r),Bn(r,r.return);break;case 12:ha(s,r,a);break;case 31:ha(s,r,a),a&&u&4&&Jp(s,r);break;case 13:ha(s,r,a),a&&u&4&&Wp(s,r);break;case 22:r.memoizedState===null&&ha(s,r,a),Bn(r,r.return);break;case 30:break;default:ha(s,r,a)}t=t.sibling}}function Gc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&kn(a))}function qc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&kn(e))}function Gt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ip(e,t,a,n),t=t.sibling}function Ip(e,t,a,n){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Gt(e,t,a,n),s&2048&&Un(9,t);break;case 1:Gt(e,t,a,n);break;case 3:Gt(e,t,a,n),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&kn(e)));break;case 12:if(s&2048){Gt(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,u=r.id,h=r.onPostCommit;typeof h=="function"&&h(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(y){Ae(t,t.return,y)}}else Gt(e,t,a,n);break;case 31:Gt(e,t,a,n);break;case 13:Gt(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,u=t.alternate,t.memoizedState!==null?r._visibility&2?Gt(e,t,a,n):Ln(e,t):r._visibility&2?Gt(e,t,a,n):(r._visibility|=2,Hl(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),s&2048&&Gc(u,t);break;case 24:Gt(e,t,a,n),s&2048&&qc(t.alternate,t);break;default:Gt(e,t,a,n)}}function Hl(e,t,a,n,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,u=t,h=a,y=n,z=u.flags;switch(u.tag){case 0:case 11:case 15:Hl(r,u,h,y,s),Un(8,u);break;case 23:break;case 22:var M=u.stateNode;u.memoizedState!==null?M._visibility&2?Hl(r,u,h,y,s):Ln(r,u):(M._visibility|=2,Hl(r,u,h,y,s)),s&&z&2048&&Gc(u.alternate,u);break;case 24:Hl(r,u,h,y,s),s&&z&2048&&qc(u.alternate,u);break;default:Hl(r,u,h,y,s)}t=t.sibling}}function Ln(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,s=n.flags;switch(n.tag){case 22:Ln(a,n),s&2048&&Gc(n.alternate,n);break;case 24:Ln(a,n),s&2048&&qc(n.alternate,n);break;default:Ln(a,n)}t=t.sibling}}var Hn=8192;function Yl(e,t,a){if(e.subtreeFlags&Hn)for(e=e.child;e!==null;)ef(e,t,a),e=e.sibling}function ef(e,t,a){switch(e.tag){case 26:Yl(e,t,a),e.flags&Hn&&e.memoizedState!==null&&Ig(a,Yt,e.memoizedState,e.memoizedProps);break;case 5:Yl(e,t,a);break;case 3:case 4:var n=Yt;Yt=Ns(e.stateNode.containerInfo),Yl(e,t,a),Yt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Hn,Hn=16777216,Yl(e,t,a),Hn=n):Yl(e,t,a));break;default:Yl(e,t,a)}}function tf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Pe=n,lf(n,e)}tf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)af(e),e=e.sibling}function af(e){switch(e.tag){case 0:case 11:case 15:Yn(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:Yn(e);break;case 12:Yn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,os(e)):Yn(e);break;default:Yn(e)}}function os(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Pe=n,lf(n,e)}tf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ma(8,t,t.return),os(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,os(t));break;default:os(t)}e=e.sibling}}function lf(e,t){for(;Pe!==null;){var a=Pe;switch(a.tag){case 0:case 11:case 15:Ma(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:kn(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Pe=n;else e:for(a=e;Pe!==null;){n=Pe;var s=n.sibling,r=n.return;if(Xp(n),n===a){Pe=null;break e}if(s!==null){s.return=r,Pe=s;break e}Pe=r}}}var mg={getCacheForType:function(e){var t=tt(Ve),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return tt(Ve).controller.signal}},hg=typeof WeakMap=="function"?WeakMap:Map,Se=0,Re=null,fe=null,xe=0,Ee=0,wt=null,Oa=!1,Gl=!1,Vc=!1,xa=0,He=0,_a=0,dl=0,Zc=0,St=0,ql=0,Gn=null,pt=null,Kc=!1,ds=0,nf=0,us=1/0,ps=null,Ua=null,Xe=0,Ba=null,Vl=null,ga=0,Qc=0,Xc=null,sf=null,qn=0,$c=null;function Et(){return(Se&2)!==0&&xe!==0?xe&-xe:R.T!==null?eo():jd()}function rf(){if(St===0)if((xe&536870912)===0||ve){var e=yi;yi<<=1,(yi&3932160)===0&&(yi=262144),St=e}else St=536870912;return e=Nt.current,e!==null&&(e.flags|=32),St}function ft(e,t,a){(e===Re&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(Zl(e,0),La(e,xe,St,!1)),on(e,a),((Se&2)===0||e!==Re)&&(e===Re&&((Se&2)===0&&(dl|=a),He===4&&La(e,xe,St,!1)),$t(e))}function cf(e,t,a){if((Se&6)!==0)throw Error(d(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||cn(e,t),s=n?bg(e,t):Wc(e,t,!0),r=n;do{if(s===0){Gl&&!n&&La(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!xg(a)){s=Wc(e,t,!1),r=!1;continue}if(s===2){if(r=t,e.errorRecoveryDisabledLanes&r)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var h=e;s=Gn;var y=h.current.memoizedState.isDehydrated;if(y&&(Zl(h,u).flags|=256),u=Wc(h,u,!1),u!==2){if(Vc&&!y){h.errorRecoveryDisabledLanes|=r,dl|=r,s=4;break e}r=pt,pt=s,r!==null&&(pt===null?pt=r:pt.push.apply(pt,r))}s=u}if(r=!1,s!==2)continue}}if(s===1){Zl(e,0),La(e,t,0,!0);break}e:{switch(n=e,r=s,r){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:La(n,t,St,!Oa);break e;case 2:pt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(s=ds+300-gt(),10<s)){if(La(n,t,St,!Oa),Ni(n,0,!0)!==0)break e;ga=t,n.timeoutHandle=Hf(of.bind(null,n,a,pt,ps,Kc,t,St,dl,ql,Oa,r,"Throttled",-0,0),s);break e}of(n,a,pt,ps,Kc,t,St,dl,ql,Oa,r,null,-0,0)}}break}while(!0);$t(e)}function of(e,t,a,n,s,r,u,h,y,z,M,_,C,D){if(e.timeoutHandle=-1,_=t.subtreeFlags,_&8192||(_&16785408)===16785408){_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:aa},ef(t,r,_);var W=(r&62914560)===r?ds-gt():(r&4194048)===r?nf-gt():0;if(W=e0(_,W),W!==null){ga=r,e.cancelPendingCommit=W(gf.bind(null,e,t,r,a,n,s,u,h,y,M,_,null,C,D)),La(e,r,u,!z);return}}gf(e,t,r,a,n,s,u,h,y)}function xg(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var s=a[n],r=s.getSnapshot;s=s.value;try{if(!yt(r(),s))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function La(e,t,a,n){t&=~Zc,t&=~dl,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var s=t;0<s;){var r=31-vt(s),u=1<<r;n[r]=-1,s&=~u}a!==0&&bd(e,a,t)}function fs(){return(Se&6)===0?(Vn(0),!1):!0}function Jc(){if(fe!==null){if(Ee===0)var e=fe.return;else e=fe,sa=tl=null,uc(e),Ol=null,Sn=0,e=fe;for(;e!==null;)Hp(e.alternate,e),e=e.return;fe=null}}function Zl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Ug(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ga=0,Jc(),Re=e,fe=a=na(e.current,null),xe=t,Ee=0,wt=null,Oa=!1,Gl=cn(e,t),Vc=!1,ql=St=Zc=dl=_a=He=0,pt=Gn=null,Kc=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var s=31-vt(n),r=1<<s;t|=e[s],n&=~r}return xa=t,Oi(),a}function df(e,t){oe=null,R.H=Mn,t===Ml||t===qi?(t=Su(),Ee=3):t===Ir?(t=Su(),Ee=4):Ee=t===Ac?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,wt=t,fe===null&&(He=1,as(e,Ct(t,e.current)))}function uf(){var e=Nt.current;return e===null?!0:(xe&4194048)===xe?Ot===null:(xe&62914560)===xe||(xe&536870912)!==0?e===Ot:!1}function pf(){var e=R.H;return R.H=Mn,e===null?Mn:e}function ff(){var e=R.A;return R.A=mg,e}function ms(){He=4,Oa||(xe&4194048)!==xe&&Nt.current!==null||(Gl=!0),(_a&134217727)===0&&(dl&134217727)===0||Re===null||La(Re,xe,St,!1)}function Wc(e,t,a){var n=Se;Se|=2;var s=pf(),r=ff();(Re!==e||xe!==t)&&(ps=null,Zl(e,t)),t=!1;var u=He;e:do try{if(Ee!==0&&fe!==null){var h=fe,y=wt;switch(Ee){case 8:Jc(),u=6;break e;case 3:case 2:case 9:case 6:Nt.current===null&&(t=!0);var z=Ee;if(Ee=0,wt=null,Kl(e,h,y,z),a&&Gl){u=0;break e}break;default:z=Ee,Ee=0,wt=null,Kl(e,h,y,z)}}gg(),u=He;break}catch(M){df(e,M)}while(!0);return t&&e.shellSuspendCounter++,sa=tl=null,Se=n,R.H=s,R.A=r,fe===null&&(Re=null,xe=0,Oi()),u}function gg(){for(;fe!==null;)mf(fe)}function bg(e,t){var a=Se;Se|=2;var n=pf(),s=ff();Re!==e||xe!==t?(ps=null,us=gt()+500,Zl(e,t)):Gl=cn(e,t);e:do try{if(Ee!==0&&fe!==null){t=fe;var r=wt;t:switch(Ee){case 1:Ee=0,wt=null,Kl(e,t,r,1);break;case 2:case 9:if(ku(r)){Ee=0,wt=null,hf(t);break}t=function(){Ee!==2&&Ee!==9||Re!==e||(Ee=7),$t(e)},r.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:ku(r)?(Ee=0,wt=null,hf(t)):(Ee=0,wt=null,Kl(e,t,r,7));break;case 5:var u=null;switch(fe.tag){case 26:u=fe.memoizedState;case 5:case 27:var h=fe;if(u?em(u):h.stateNode.complete){Ee=0,wt=null;var y=h.sibling;if(y!==null)fe=y;else{var z=h.return;z!==null?(fe=z,hs(z)):fe=null}break t}}Ee=0,wt=null,Kl(e,t,r,5);break;case 6:Ee=0,wt=null,Kl(e,t,r,6);break;case 8:Jc(),He=6;break e;default:throw Error(d(462))}}vg();break}catch(M){df(e,M)}while(!0);return sa=tl=null,R.H=n,R.A=s,Se=a,fe!==null?0:(Re=null,xe=0,Oi(),He)}function vg(){for(;fe!==null&&!qh();)mf(fe)}function mf(e){var t=Bp(e.alternate,e,xa);e.memoizedProps=e.pendingProps,t===null?hs(e):fe=t}function hf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Rp(a,t,t.pendingProps,t.type,void 0,xe);break;case 11:t=Rp(a,t,t.pendingProps,t.type.render,t.ref,xe);break;case 5:uc(t);default:Hp(a,t),t=fe=pu(t,xa),t=Bp(a,t,xa)}e.memoizedProps=e.pendingProps,t===null?hs(e):fe=t}function Kl(e,t,a,n){sa=tl=null,uc(t),Ol=null,Sn=0;var s=t.return;try{if(rg(e,s,t,a,xe)){He=1,as(e,Ct(a,e.current)),fe=null;return}}catch(r){if(s!==null)throw fe=s,r;He=1,as(e,Ct(a,e.current)),fe=null;return}t.flags&32768?(ve||n===1?e=!0:Gl||(xe&536870912)!==0?e=!1:(Oa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Nt.current,n!==null&&n.tag===13&&(n.flags|=16384))),xf(t,e)):hs(t)}function hs(e){var t=e;do{if((t.flags&32768)!==0){xf(t,Oa);return}e=t.return;var a=dg(t.alternate,t,xa);if(a!==null){fe=a;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);He===0&&(He=5)}function xf(e,t){do{var a=ug(e.alternate,e);if(a!==null){a.flags&=32767,fe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){fe=e;return}fe=e=a}while(e!==null);He=6,fe=null}function gf(e,t,a,n,s,r,u,h,y){e.cancelPendingCommit=null;do xs();while(Xe!==0);if((Se&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(r=t.lanes|t.childLanes,r|=Lr,Fh(e,a,r,u,h,y),e===Re&&(fe=Re=null,xe=0),Vl=t,Ba=e,ga=a,Qc=r,Xc=s,sf=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,kg(bi,function(){return Nf(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null,s=K.p,K.p=2,u=Se,Se|=4;try{pg(e,t,a)}finally{Se=u,K.p=s,R.T=n}}Xe=1,bf(),vf(),yf()}}function bf(){if(Xe===1){Xe=0;var e=Ba,t=Vl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null;var n=K.p;K.p=2;var s=Se;Se|=4;try{Pp(t,e);var r=co,u=lu(e.containerInfo),h=r.focusedElem,y=r.selectionRange;if(u!==h&&h&&h.ownerDocument&&au(h.ownerDocument.documentElement,h)){if(y!==null&&Mr(h)){var z=y.start,M=y.end;if(M===void 0&&(M=z),"selectionStart"in h)h.selectionStart=z,h.selectionEnd=Math.min(M,h.value.length);else{var _=h.ownerDocument||document,C=_&&_.defaultView||window;if(C.getSelection){var D=C.getSelection(),W=h.textContent.length,le=Math.min(y.start,W),Ce=y.end===void 0?le:Math.min(y.end,W);!D.extend&&le>Ce&&(u=Ce,Ce=le,le=u);var E=tu(h,le),k=tu(h,Ce);if(E&&k&&(D.rangeCount!==1||D.anchorNode!==E.node||D.anchorOffset!==E.offset||D.focusNode!==k.node||D.focusOffset!==k.offset)){var T=_.createRange();T.setStart(E.node,E.offset),D.removeAllRanges(),le>Ce?(D.addRange(T),D.extend(k.node,k.offset)):(T.setEnd(k.node,k.offset),D.addRange(T))}}}}for(_=[],D=h;D=D.parentNode;)D.nodeType===1&&_.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<_.length;h++){var O=_[h];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}Ts=!!ro,co=ro=null}finally{Se=s,K.p=n,R.T=a}}e.current=t,Xe=2}}function vf(){if(Xe===2){Xe=0;var e=Ba,t=Vl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=R.T,R.T=null;var n=K.p;K.p=2;var s=Se;Se|=4;try{Qp(e,t.alternate,t)}finally{Se=s,K.p=n,R.T=a}}Xe=3}}function yf(){if(Xe===4||Xe===3){Xe=0,Vh();var e=Ba,t=Vl,a=ga,n=sf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Xe=5:(Xe=0,Vl=Ba=null,jf(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Ua=null),mr(a),t=t.stateNode,bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(rn,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=R.T,s=K.p,K.p=2,R.T=null;try{for(var r=e.onRecoverableError,u=0;u<n.length;u++){var h=n[u];r(h.value,{componentStack:h.stack})}}finally{R.T=t,K.p=s}}(ga&3)!==0&&xs(),$t(e),s=e.pendingLanes,(a&261930)!==0&&(s&42)!==0?e===$c?qn++:(qn=0,$c=e):qn=0,Vn(0)}}function jf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,kn(t)))}function xs(){return bf(),vf(),yf(),Nf()}function Nf(){if(Xe!==5)return!1;var e=Ba,t=Qc;Qc=0;var a=mr(ga),n=R.T,s=K.p;try{K.p=32>a?32:a,R.T=null,a=Xc,Xc=null;var r=Ba,u=ga;if(Xe=0,Vl=Ba=null,ga=0,(Se&6)!==0)throw Error(d(331));var h=Se;if(Se|=4,af(r.current),Ip(r,r.current,u,a),Se=h,Vn(0,!1),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(rn,r)}catch{}return!0}finally{K.p=s,R.T=n,jf(e,t)}}function kf(e,t,a){t=Ct(a,t),t=Ec(e.stateNode,t,2),e=Ca(e,t,2),e!==null&&(on(e,2),$t(e))}function Ae(e,t,a){if(e.tag===3)kf(e,e,a);else for(;t!==null;){if(t.tag===3){kf(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ua===null||!Ua.has(n))){e=Ct(a,e),a=kp(2),n=Ca(t,a,2),n!==null&&(wp(a,n,t,e),on(n,2),$t(n));break}}t=t.return}}function Pc(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new hg;var s=new Set;n.set(t,s)}else s=n.get(t),s===void 0&&(s=new Set,n.set(t,s));s.has(a)||(Vc=!0,s.add(a),e=yg.bind(null,e,t,a),t.then(e,e))}function yg(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Re===e&&(xe&a)===a&&(He===4||He===3&&(xe&62914560)===xe&&300>gt()-ds?(Se&2)===0&&Zl(e,0):Zc|=a,ql===xe&&(ql=0)),$t(e)}function wf(e,t){t===0&&(t=gd()),e=Fa(e,t),e!==null&&(on(e,t),$t(e))}function jg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),wf(e,a)}function Ng(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,s=e.memoizedState;s!==null&&(a=s.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),wf(e,a)}function kg(e,t){return dr(e,t)}var gs=null,Ql=null,Fc=!1,bs=!1,Ic=!1,Ha=0;function $t(e){e!==Ql&&e.next===null&&(Ql===null?gs=Ql=e:Ql=Ql.next=e),bs=!0,Fc||(Fc=!0,Sg())}function Vn(e,t){if(!Ic&&bs){Ic=!0;do for(var a=!1,n=gs;n!==null;){if(e!==0){var s=n.pendingLanes;if(s===0)var r=0;else{var u=n.suspendedLanes,h=n.pingedLanes;r=(1<<31-vt(42|e)+1)-1,r&=s&~(u&~h),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Tf(n,r))}else r=xe,r=Ni(n,n===Re?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||cn(n,r)||(a=!0,Tf(n,r));n=n.next}while(a);Ic=!1}}function wg(){Sf()}function Sf(){bs=Fc=!1;var e=0;Ha!==0&&_g()&&(e=Ha);for(var t=gt(),a=null,n=gs;n!==null;){var s=n.next,r=Ef(n,t);r===0?(n.next=null,a===null?gs=s:a.next=s,s===null&&(Ql=a)):(a=n,(e!==0||(r&3)!==0)&&(bs=!0)),n=s}Xe!==0&&Xe!==5||Vn(e),Ha!==0&&(Ha=0)}function Ef(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,s=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var u=31-vt(r),h=1<<u,y=s[u];y===-1?((h&a)===0||(h&n)!==0)&&(s[u]=Ph(h,t)):y<=t&&(e.expiredLanes|=h),r&=~h}if(t=Re,a=xe,a=Ni(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&ur(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||cn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&ur(n),mr(a)){case 2:case 8:a=hd;break;case 32:a=bi;break;case 268435456:a=xd;break;default:a=bi}return n=Af.bind(null,e),a=dr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&ur(n),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(Xe!==0&&Xe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(xs()&&e.callbackNode!==a)return null;var n=xe;return n=Ni(e,e===Re?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(cf(e,n,t),Ef(e,gt()),e.callbackNode!=null&&e.callbackNode===a?Af.bind(null,e):null)}function Tf(e,t){if(xs())return null;cf(e,t,!0)}function Sg(){Bg(function(){(Se&6)!==0?dr(md,wg):Sf()})}function eo(){if(Ha===0){var e=Rl;e===0&&(e=vi,vi<<=1,(vi&261888)===0&&(vi=256)),Ha=e}return Ha}function zf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ei(""+e)}function Cf(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Eg(e,t,a,n,s){if(t==="submit"&&a&&a.stateNode===s){var r=zf((s[rt]||null).action),u=n.submitter;u&&(t=(t=u[rt]||null)?zf(t.formAction):u.getAttribute("formAction"),t!==null&&(r=t,u=null));var h=new Ci("action","action",null,n,s);e.push({event:h,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ha!==0){var y=u?Cf(s,u):new FormData(s);yc(a,{pending:!0,data:y,method:s.method,action:r},null,y)}}else typeof r=="function"&&(h.preventDefault(),y=u?Cf(s,u):new FormData(s),yc(a,{pending:!0,data:y,method:s.method,action:r},r,y))},currentTarget:s}]})}}for(var to=0;to<Br.length;to++){var ao=Br[to],Ag=ao.toLowerCase(),Tg=ao[0].toUpperCase()+ao.slice(1);Ht(Ag,"on"+Tg)}Ht(su,"onAnimationEnd"),Ht(ru,"onAnimationIteration"),Ht(cu,"onAnimationStart"),Ht("dblclick","onDoubleClick"),Ht("focusin","onFocus"),Ht("focusout","onBlur"),Ht(Zx,"onTransitionRun"),Ht(Kx,"onTransitionStart"),Ht(Qx,"onTransitionCancel"),Ht(ou,"onTransitionEnd"),gl("onMouseEnter",["mouseout","mouseover"]),gl("onMouseLeave",["mouseout","mouseover"]),gl("onPointerEnter",["pointerout","pointerover"]),gl("onPointerLeave",["pointerout","pointerover"]),$a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$a("onBeforeInput",["compositionend","keypress","textInput","paste"]),$a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zn));function Rf(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],s=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var u=n.length-1;0<=u;u--){var h=n[u],y=h.instance,z=h.currentTarget;if(h=h.listener,y!==r&&s.isPropagationStopped())break e;r=h,s.currentTarget=z;try{r(s)}catch(M){Mi(M)}s.currentTarget=null,r=y}else for(u=0;u<n.length;u++){if(h=n[u],y=h.instance,z=h.currentTarget,h=h.listener,y!==r&&s.isPropagationStopped())break e;r=h,s.currentTarget=z;try{r(s)}catch(M){Mi(M)}s.currentTarget=null,r=y}}}}function me(e,t){var a=t[hr];a===void 0&&(a=t[hr]=new Set);var n=e+"__bubble";a.has(n)||(Df(t,e,2,!1),a.add(n))}function lo(e,t,a){var n=0;t&&(n|=4),Df(a,e,n,t)}var vs="_reactListening"+Math.random().toString(36).slice(2);function no(e){if(!e[vs]){e[vs]=!0,wd.forEach(function(a){a!=="selectionchange"&&(zg.has(a)||lo(a,!1,e),lo(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[vs]||(t[vs]=!0,lo("selectionchange",!1,t))}}function Df(e,t,a,n){switch(rm(t)){case 2:var s=l0;break;case 8:s=n0;break;default:s=yo}a=s.bind(null,t,a,e),s=void 0,!wr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),n?s!==void 0?e.addEventListener(t,a,{capture:!0,passive:s}):e.addEventListener(t,a,!0):s!==void 0?e.addEventListener(t,a,{passive:s}):e.addEventListener(t,a,!1)}function io(e,t,a,n,s){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var h=n.stateNode.containerInfo;if(h===s)break;if(u===4)for(u=n.return;u!==null;){var y=u.tag;if((y===3||y===4)&&u.stateNode.containerInfo===s)return;u=u.return}for(;h!==null;){if(u=ml(h),u===null)return;if(y=u.tag,y===5||y===6||y===26||y===27){n=r=u;continue e}h=h.parentNode}}n=n.return}Ud(function(){var z=r,M=Nr(a),_=[];e:{var C=du.get(e);if(C!==void 0){var D=Ci,W=e;switch(e){case"keypress":if(Ti(a)===0)break e;case"keydown":case"keyup":D=Nx;break;case"focusin":W="focus",D=Tr;break;case"focusout":W="blur",D=Tr;break;case"beforeblur":case"afterblur":D=Tr;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Hd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=dx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=Sx;break;case su:case ru:case cu:D=fx;break;case ou:D=Ax;break;case"scroll":case"scrollend":D=cx;break;case"wheel":D=zx;break;case"copy":case"cut":case"paste":D=hx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Gd;break;case"toggle":case"beforetoggle":D=Rx}var le=(t&4)!==0,Ce=!le&&(e==="scroll"||e==="scrollend"),E=le?C!==null?C+"Capture":null:C;le=[];for(var k=z,T;k!==null;){var O=k;if(T=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||T===null||E===null||(O=pn(k,E),O!=null&&le.push(Kn(k,O,T))),Ce)break;k=k.return}0<le.length&&(C=new D(C,W,null,a,M),_.push({event:C,listeners:le}))}}if((t&7)===0){e:{if(C=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",C&&a!==jr&&(W=a.relatedTarget||a.fromElement)&&(ml(W)||W[fl]))break e;if((D||C)&&(C=M.window===M?M:(C=M.ownerDocument)?C.defaultView||C.parentWindow:window,D?(W=a.relatedTarget||a.toElement,D=z,W=W?ml(W):null,W!==null&&(Ce=m(W),le=W.tag,W!==Ce||le!==5&&le!==27&&le!==6)&&(W=null)):(D=null,W=z),D!==W)){if(le=Hd,O="onMouseLeave",E="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(le=Gd,O="onPointerLeave",E="onPointerEnter",k="pointer"),Ce=D==null?C:un(D),T=W==null?C:un(W),C=new le(O,k+"leave",D,a,M),C.target=Ce,C.relatedTarget=T,O=null,ml(M)===z&&(le=new le(E,k+"enter",W,a,M),le.target=T,le.relatedTarget=Ce,O=le),Ce=O,D&&W)t:{for(le=Cg,E=D,k=W,T=0,O=E;O;O=le(O))T++;O=0;for(var te=k;te;te=le(te))O++;for(;0<T-O;)E=le(E),T--;for(;0<O-T;)k=le(k),O--;for(;T--;){if(E===k||k!==null&&E===k.alternate){le=E;break t}E=le(E),k=le(k)}le=null}else le=null;D!==null&&Mf(_,C,D,le,!1),W!==null&&Ce!==null&&Mf(_,Ce,W,le,!0)}}e:{if(C=z?un(z):window,D=C.nodeName&&C.nodeName.toLowerCase(),D==="select"||D==="input"&&C.type==="file")var je=Jd;else if(Xd(C))if(Wd)je=Gx;else{je=Hx;var F=Lx}else D=C.nodeName,!D||D.toLowerCase()!=="input"||C.type!=="checkbox"&&C.type!=="radio"?z&&yr(z.elementType)&&(je=Jd):je=Yx;if(je&&(je=je(e,z))){$d(_,je,a,M);break e}F&&F(e,C,z),e==="focusout"&&z&&C.type==="number"&&z.memoizedProps.value!=null&&vr(C,"number",C.value)}switch(F=z?un(z):window,e){case"focusin":(Xd(F)||F.contentEditable==="true")&&(kl=F,Or=z,yn=null);break;case"focusout":yn=Or=kl=null;break;case"mousedown":_r=!0;break;case"contextmenu":case"mouseup":case"dragend":_r=!1,nu(_,a,M);break;case"selectionchange":if(Vx)break;case"keydown":case"keyup":nu(_,a,M)}var ue;if(Cr)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else Nl?Kd(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(qd&&a.locale!=="ko"&&(Nl||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&Nl&&(ue=Bd()):(ka=M,Sr="value"in ka?ka.value:ka.textContent,Nl=!0)),F=ys(z,ge),0<F.length&&(ge=new Yd(ge,e,null,a,M),_.push({event:ge,listeners:F}),ue?ge.data=ue:(ue=Qd(a),ue!==null&&(ge.data=ue)))),(ue=Mx?Ox(e,a):_x(e,a))&&(ge=ys(z,"onBeforeInput"),0<ge.length&&(F=new Yd("onBeforeInput","beforeinput",null,a,M),_.push({event:F,listeners:ge}),F.data=ue)),Eg(_,e,z,a,M)}Rf(_,t)})}function Kn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function ys(e,t){for(var a=t+"Capture",n=[];e!==null;){var s=e,r=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||r===null||(s=pn(e,a),s!=null&&n.unshift(Kn(e,s,r)),s=pn(e,t),s!=null&&n.push(Kn(e,s,r))),e.tag===3)return n;e=e.return}return[]}function Cg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Mf(e,t,a,n,s){for(var r=t._reactName,u=[];a!==null&&a!==n;){var h=a,y=h.alternate,z=h.stateNode;if(h=h.tag,y!==null&&y===n)break;h!==5&&h!==26&&h!==27||z===null||(y=z,s?(z=pn(a,r),z!=null&&u.unshift(Kn(a,z,y))):s||(z=pn(a,r),z!=null&&u.push(Kn(a,z,y)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var Rg=/\r\n?/g,Dg=/\u0000|\uFFFD/g;function Of(e){return(typeof e=="string"?e:""+e).replace(Rg,`
`).replace(Dg,"")}function _f(e,t){return t=Of(t),Of(e)===t}function ze(e,t,a,n,s,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||vl(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&vl(e,""+n);break;case"className":wi(e,"class",n);break;case"tabIndex":wi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":wi(e,a,n);break;case"style":Od(e,n,r);break;case"data":if(t!=="object"){wi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Ei(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ze(e,t,"name",s.name,s,null),ze(e,t,"formEncType",s.formEncType,s,null),ze(e,t,"formMethod",s.formMethod,s,null),ze(e,t,"formTarget",s.formTarget,s,null)):(ze(e,t,"encType",s.encType,s,null),ze(e,t,"method",s.method,s,null),ze(e,t,"target",s.target,s,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Ei(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=aa);break;case"onScroll":n!=null&&me("scroll",e);break;case"onScrollEnd":n!=null&&me("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(s.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Ei(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":me("beforetoggle",e),me("toggle",e),ki(e,"popover",n);break;case"xlinkActuate":ta(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ta(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ta(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ta(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ta(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ta(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ta(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ta(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ta(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ki(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=sx.get(a)||a,ki(e,a,n))}}function so(e,t,a,n,s,r){switch(a){case"style":Od(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(a=n.__html,a!=null){if(s.children!=null)throw Error(d(60));e.innerHTML=a}}break;case"children":typeof n=="string"?vl(e,n):(typeof n=="number"||typeof n=="bigint")&&vl(e,""+n);break;case"onScroll":n!=null&&me("scroll",e);break;case"onScrollEnd":n!=null&&me("scrollend",e);break;case"onClick":n!=null&&(e.onclick=aa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Sd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(s=a.endsWith("Capture"),t=a.slice(2,s?a.length-7:void 0),r=e[rt]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,s),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,s);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):ki(e,a,n)}}}function lt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var n=!1,s=!1,r;for(r in a)if(a.hasOwnProperty(r)){var u=a[r];if(u!=null)switch(r){case"src":n=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ze(e,t,r,u,a,null)}}s&&ze(e,t,"srcSet",a.srcSet,a,null),n&&ze(e,t,"src",a.src,a,null);return;case"input":me("invalid",e);var h=r=u=s=null,y=null,z=null;for(n in a)if(a.hasOwnProperty(n)){var M=a[n];if(M!=null)switch(n){case"name":s=M;break;case"type":u=M;break;case"checked":y=M;break;case"defaultChecked":z=M;break;case"value":r=M;break;case"defaultValue":h=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(d(137,t));break;default:ze(e,t,n,M,a,null)}}Cd(e,r,h,y,z,u,s,!1);return;case"select":me("invalid",e),n=u=r=null;for(s in a)if(a.hasOwnProperty(s)&&(h=a[s],h!=null))switch(s){case"value":r=h;break;case"defaultValue":u=h;break;case"multiple":n=h;default:ze(e,t,s,h,a,null)}t=r,a=u,e.multiple=!!n,t!=null?bl(e,!!n,t,!1):a!=null&&bl(e,!!n,a,!0);return;case"textarea":me("invalid",e),r=s=n=null;for(u in a)if(a.hasOwnProperty(u)&&(h=a[u],h!=null))switch(u){case"value":n=h;break;case"defaultValue":s=h;break;case"children":r=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(d(91));break;default:ze(e,t,u,h,a,null)}Dd(e,n,s,r);return;case"option":for(y in a)a.hasOwnProperty(y)&&(n=a[y],n!=null)&&(y==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":ze(e,t,y,n,a,null));return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(n=0;n<Zn.length;n++)me(Zn[n],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in a)if(a.hasOwnProperty(z)&&(n=a[z],n!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ze(e,t,z,n,a,null)}return;default:if(yr(t)){for(M in a)a.hasOwnProperty(M)&&(n=a[M],n!==void 0&&so(e,t,M,n,a,void 0));return}}for(h in a)a.hasOwnProperty(h)&&(n=a[h],n!=null&&ze(e,t,h,n,a,null))}function Mg(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,r=null,u=null,h=null,y=null,z=null,M=null;for(D in a){var _=a[D];if(a.hasOwnProperty(D)&&_!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":y=_;default:n.hasOwnProperty(D)||ze(e,t,D,null,n,_)}}for(var C in n){var D=n[C];if(_=a[C],n.hasOwnProperty(C)&&(D!=null||_!=null))switch(C){case"type":r=D;break;case"name":s=D;break;case"checked":z=D;break;case"defaultChecked":M=D;break;case"value":u=D;break;case"defaultValue":h=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(d(137,t));break;default:D!==_&&ze(e,t,C,D,n,_)}}br(e,u,h,y,z,M,r,s);return;case"select":D=u=h=C=null;for(r in a)if(y=a[r],a.hasOwnProperty(r)&&y!=null)switch(r){case"value":break;case"multiple":D=y;default:n.hasOwnProperty(r)||ze(e,t,r,null,n,y)}for(s in n)if(r=n[s],y=a[s],n.hasOwnProperty(s)&&(r!=null||y!=null))switch(s){case"value":C=r;break;case"defaultValue":h=r;break;case"multiple":u=r;default:r!==y&&ze(e,t,s,r,n,y)}t=h,a=u,n=D,C!=null?bl(e,!!a,C,!1):!!n!=!!a&&(t!=null?bl(e,!!a,t,!0):bl(e,!!a,a?[]:"",!1));return;case"textarea":D=C=null;for(h in a)if(s=a[h],a.hasOwnProperty(h)&&s!=null&&!n.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:ze(e,t,h,null,n,s)}for(u in n)if(s=n[u],r=a[u],n.hasOwnProperty(u)&&(s!=null||r!=null))switch(u){case"value":C=s;break;case"defaultValue":D=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(d(91));break;default:s!==r&&ze(e,t,u,s,n,r)}Rd(e,C,D);return;case"option":for(var W in a)C=a[W],a.hasOwnProperty(W)&&C!=null&&!n.hasOwnProperty(W)&&(W==="selected"?e.selected=!1:ze(e,t,W,null,n,C));for(y in n)C=n[y],D=a[y],n.hasOwnProperty(y)&&C!==D&&(C!=null||D!=null)&&(y==="selected"?e.selected=C&&typeof C!="function"&&typeof C!="symbol":ze(e,t,y,C,n,D));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var le in a)C=a[le],a.hasOwnProperty(le)&&C!=null&&!n.hasOwnProperty(le)&&ze(e,t,le,null,n,C);for(z in n)if(C=n[z],D=a[z],n.hasOwnProperty(z)&&C!==D&&(C!=null||D!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(d(137,t));break;default:ze(e,t,z,C,n,D)}return;default:if(yr(t)){for(var Ce in a)C=a[Ce],a.hasOwnProperty(Ce)&&C!==void 0&&!n.hasOwnProperty(Ce)&&so(e,t,Ce,void 0,n,C);for(M in n)C=n[M],D=a[M],!n.hasOwnProperty(M)||C===D||C===void 0&&D===void 0||so(e,t,M,C,n,D);return}}for(var E in a)C=a[E],a.hasOwnProperty(E)&&C!=null&&!n.hasOwnProperty(E)&&ze(e,t,E,null,n,C);for(_ in n)C=n[_],D=a[_],!n.hasOwnProperty(_)||C===D||C==null&&D==null||ze(e,t,_,C,n,D)}function Uf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Og(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var s=a[n],r=s.transferSize,u=s.initiatorType,h=s.duration;if(r&&h&&Uf(u)){for(u=0,h=s.responseEnd,n+=1;n<a.length;n++){var y=a[n],z=y.startTime;if(z>h)break;var M=y.transferSize,_=y.initiatorType;M&&Uf(_)&&(y=y.responseEnd,u+=M*(y<h?1:(h-z)/(y-z)))}if(--n,t+=8*(r+u)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ro=null,co=null;function js(e){return e.nodeType===9?e:e.ownerDocument}function Bf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function oo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var uo=null;function _g(){var e=window.event;return e&&e.type==="popstate"?e===uo?!1:(uo=e,!0):(uo=null,!1)}var Hf=typeof setTimeout=="function"?setTimeout:void 0,Ug=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,Bg=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(e){return Yf.resolve(null).then(e).catch(Lg)}:Hf;function Lg(e){setTimeout(function(){throw e})}function Ya(e){return e==="head"}function Gf(e,t){var a=t,n=0;do{var s=a.nextSibling;if(e.removeChild(a),s&&s.nodeType===8)if(a=s.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(s),Wl(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Qn(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Qn(a);for(var r=a.firstChild;r;){var u=r.nextSibling,h=r.nodeName;r[dn]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=u}}else a==="body"&&Qn(e.ownerDocument.body);a=s}while(a);Wl(t)}function qf(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function po(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":po(a),xr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Hg(e,t,a,n){for(;e.nodeType===1;){var s=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[dn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=_t(e.nextSibling),e===null)break}return null}function Yg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=_t(e.nextSibling),e===null))return null;return e}function Vf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=_t(e.nextSibling),e===null))return null;return e}function fo(e){return e.data==="$?"||e.data==="$~"}function mo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Gg(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function _t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ho=null;function Zf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return _t(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Kf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Qf(e,t,a){switch(t=js(a),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function Qn(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xr(e)}var Ut=new Map,Xf=new Set;function Ns(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ba=K.d;K.d={f:qg,r:Vg,D:Zg,C:Kg,L:Qg,m:Xg,X:Jg,S:$g,M:Wg};function qg(){var e=ba.f(),t=fs();return e||t}function Vg(e){var t=hl(e);t!==null&&t.tag===5&&t.type==="form"?op(t):ba.r(e)}var Xl=typeof document>"u"?null:document;function $f(e,t,a){var n=Xl;if(n&&typeof t=="string"&&t){var s=Tt(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof a=="string"&&(s+='[crossorigin="'+a+'"]'),Xf.has(s)||(Xf.add(s),e={rel:e,crossOrigin:a,href:t},n.querySelector(s)===null&&(t=n.createElement("link"),lt(t,"link",e),We(t),n.head.appendChild(t)))}}function Zg(e){ba.D(e),$f("dns-prefetch",e,null)}function Kg(e,t){ba.C(e,t),$f("preconnect",e,t)}function Qg(e,t,a){ba.L(e,t,a);var n=Xl;if(n&&e&&t){var s='link[rel="preload"][as="'+Tt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(s+='[imagesrcset="'+Tt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(s+='[imagesizes="'+Tt(a.imageSizes)+'"]')):s+='[href="'+Tt(e)+'"]';var r=s;switch(t){case"style":r=$l(e);break;case"script":r=Jl(e)}Ut.has(r)||(e=N({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ut.set(r,e),n.querySelector(s)!==null||t==="style"&&n.querySelector(Xn(r))||t==="script"&&n.querySelector($n(r))||(t=n.createElement("link"),lt(t,"link",e),We(t),n.head.appendChild(t)))}}function Xg(e,t){ba.m(e,t);var a=Xl;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Tt(n)+'"][href="'+Tt(e)+'"]',r=s;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Jl(e)}if(!Ut.has(r)&&(e=N({rel:"modulepreload",href:e},t),Ut.set(r,e),a.querySelector(s)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($n(r)))return}n=a.createElement("link"),lt(n,"link",e),We(n),a.head.appendChild(n)}}}function $g(e,t,a){ba.S(e,t,a);var n=Xl;if(n&&e){var s=xl(n).hoistableStyles,r=$l(e);t=t||"default";var u=s.get(r);if(!u){var h={loading:0,preload:null};if(u=n.querySelector(Xn(r)))h.loading=5;else{e=N({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ut.get(r))&&xo(e,a);var y=u=n.createElement("link");We(y),lt(y,"link",e),y._p=new Promise(function(z,M){y.onload=z,y.onerror=M}),y.addEventListener("load",function(){h.loading|=1}),y.addEventListener("error",function(){h.loading|=2}),h.loading|=4,ks(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:h},s.set(r,u)}}}function Jg(e,t){ba.X(e,t);var a=Xl;if(a&&e){var n=xl(a).hoistableScripts,s=Jl(e),r=n.get(s);r||(r=a.querySelector($n(s)),r||(e=N({src:e,async:!0},t),(t=Ut.get(s))&&go(e,t),r=a.createElement("script"),We(r),lt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(s,r))}}function Wg(e,t){ba.M(e,t);var a=Xl;if(a&&e){var n=xl(a).hoistableScripts,s=Jl(e),r=n.get(s);r||(r=a.querySelector($n(s)),r||(e=N({src:e,async:!0,type:"module"},t),(t=Ut.get(s))&&go(e,t),r=a.createElement("script"),We(r),lt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(s,r))}}function Jf(e,t,a,n){var s=(s=de.current)?Ns(s):null;if(!s)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=$l(a.href),a=xl(s).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=$l(a.href);var r=xl(s).hoistableStyles,u=r.get(e);if(u||(s=s.ownerDocument||s,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,u),(r=s.querySelector(Xn(e)))&&!r._p&&(u.instance=r,u.state.loading=5),Ut.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ut.set(e,a),r||Pg(s,e,a,u.state))),t&&n===null)throw Error(d(528,""));return u}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Jl(a),a=xl(s).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function $l(e){return'href="'+Tt(e)+'"'}function Xn(e){return'link[rel="stylesheet"]['+e+"]"}function Wf(e){return N({},e,{"data-precedence":e.precedence,precedence:null})}function Pg(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),lt(t,"link",a),We(t),e.head.appendChild(t))}function Jl(e){return'[src="'+Tt(e)+'"]'}function $n(e){return"script[async]"+e}function Pf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Tt(a.href)+'"]');if(n)return t.instance=n,We(n),n;var s=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),We(n),lt(n,"style",s),ks(n,a.precedence,e),t.instance=n;case"stylesheet":s=$l(a.href);var r=e.querySelector(Xn(s));if(r)return t.state.loading|=4,t.instance=r,We(r),r;n=Wf(a),(s=Ut.get(s))&&xo(n,s),r=(e.ownerDocument||e).createElement("link"),We(r);var u=r;return u._p=new Promise(function(h,y){u.onload=h,u.onerror=y}),lt(r,"link",n),t.state.loading|=4,ks(r,a.precedence,e),t.instance=r;case"script":return r=Jl(a.src),(s=e.querySelector($n(r)))?(t.instance=s,We(s),s):(n=a,(s=Ut.get(r))&&(n=N({},a),go(n,s)),e=e.ownerDocument||e,s=e.createElement("script"),We(s),lt(s,"link",n),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,ks(n,a.precedence,e));return t.instance}function ks(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=n.length?n[n.length-1]:null,r=s,u=0;u<n.length;u++){var h=n[u];if(h.dataset.precedence===t)r=h;else if(r!==s)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function xo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function go(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ws=null;function Ff(e,t,a){if(ws===null){var n=new Map,s=ws=new Map;s.set(a,n)}else s=ws,n=s.get(a),n||(n=new Map,s.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),s=0;s<a.length;s++){var r=a[s];if(!(r[dn]||r[Ie]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var u=r.getAttribute(t)||"";u=e+u;var h=n.get(u);h?h.push(r):n.set(u,[r])}}return n}function If(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Fg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function em(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ig(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var s=$l(n.href),r=t.querySelector(Xn(s));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ss.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,We(r);return}r=t.ownerDocument||t,n=Wf(n),(s=Ut.get(s))&&xo(n,s),r=r.createElement("link"),We(r);var u=r;u._p=new Promise(function(h,y){u.onload=h,u.onerror=y}),lt(r,"link",n),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ss.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var bo=0;function e0(e,t){return e.stylesheets&&e.count===0&&As(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&As(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&bo===0&&(bo=62500*Og());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&As(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>bo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(s)}}:null}function Ss(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)As(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Es=null;function As(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Es=new Map,t.forEach(t0,e),Es=null,Ss.call(e))}function t0(e,t){if(!(t.state.loading&4)){var a=Es.get(e);if(a)var n=a.get(null);else{a=new Map,Es.set(e,a);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<s.length;r++){var u=s[r];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}s=t.instance,u=s.getAttribute("data-precedence"),r=a.get(u)||n,r===n&&a.set(null,s),a.set(u,s),this.count++,n=Ss.bind(this),s.addEventListener("load",n),s.addEventListener("error",n),r?r.parentNode.insertBefore(s,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Jn={$$typeof:Y,Provider:null,Consumer:null,_currentValue:ee,_currentValue2:ee,_threadCount:0};function a0(e,t,a,n,s,r,u,h,y){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pr(0),this.hiddenUpdates=pr(null),this.identifierPrefix=n,this.onUncaughtError=s,this.onCaughtError=r,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=y,this.incompleteTransitions=new Map}function tm(e,t,a,n,s,r,u,h,y,z,M,_){return e=new a0(e,t,a,u,y,z,M,_,h),t=1,r===!0&&(t|=24),r=jt(3,null,null,t),e.current=r,r.stateNode=e,t=Wr(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},ec(r),e}function am(e){return e?(e=El,e):El}function lm(e,t,a,n,s,r){s=am(s),n.context===null?n.context=s:n.pendingContext=s,n=za(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=Ca(e,n,t),a!==null&&(ft(a,e,t),An(a,e,t))}function nm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function vo(e,t){nm(e,t),(e=e.alternate)&&nm(e,t)}function im(e){if(e.tag===13||e.tag===31){var t=Fa(e,67108864);t!==null&&ft(t,e,67108864),vo(e,67108864)}}function sm(e){if(e.tag===13||e.tag===31){var t=Et();t=fr(t);var a=Fa(e,t);a!==null&&ft(a,e,t),vo(e,t)}}var Ts=!0;function l0(e,t,a,n){var s=R.T;R.T=null;var r=K.p;try{K.p=2,yo(e,t,a,n)}finally{K.p=r,R.T=s}}function n0(e,t,a,n){var s=R.T;R.T=null;var r=K.p;try{K.p=8,yo(e,t,a,n)}finally{K.p=r,R.T=s}}function yo(e,t,a,n){if(Ts){var s=jo(n);if(s===null)io(e,t,n,zs,a),cm(e,n);else if(s0(s,e,t,a,n))n.stopPropagation();else if(cm(e,n),t&4&&-1<i0.indexOf(e)){for(;s!==null;){var r=hl(s);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var u=Xa(r.pendingLanes);if(u!==0){var h=r;for(h.pendingLanes|=2,h.entangledLanes|=2;u;){var y=1<<31-vt(u);h.entanglements[1]|=y,u&=~y}$t(r),(Se&6)===0&&(us=gt()+500,Vn(0))}}break;case 31:case 13:h=Fa(r,2),h!==null&&ft(h,r,2),fs(),vo(r,2)}if(r=jo(n),r===null&&io(e,t,n,zs,a),r===s)break;s=r}s!==null&&n.stopPropagation()}else io(e,t,n,null,a)}}function jo(e){return e=Nr(e),No(e)}var zs=null;function No(e){if(zs=null,e=ml(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=f(t),e!==null)return e;e=null}else if(a===31){if(e=b(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return zs=e,null}function rm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Zh()){case md:return 2;case hd:return 8;case bi:case Kh:return 32;case xd:return 268435456;default:return 32}default:return 32}}var ko=!1,Ga=null,qa=null,Va=null,Wn=new Map,Pn=new Map,Za=[],i0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cm(e,t){switch(e){case"focusin":case"focusout":Ga=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Va=null;break;case"pointerover":case"pointerout":Wn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pn.delete(t.pointerId)}}function Fn(e,t,a,n,s,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[s]},t!==null&&(t=hl(t),t!==null&&im(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function s0(e,t,a,n,s){switch(t){case"focusin":return Ga=Fn(Ga,e,t,a,n,s),!0;case"dragenter":return qa=Fn(qa,e,t,a,n,s),!0;case"mouseover":return Va=Fn(Va,e,t,a,n,s),!0;case"pointerover":var r=s.pointerId;return Wn.set(r,Fn(Wn.get(r)||null,e,t,a,n,s)),!0;case"gotpointercapture":return r=s.pointerId,Pn.set(r,Fn(Pn.get(r)||null,e,t,a,n,s)),!0}return!1}function om(e){var t=ml(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=f(a),t!==null){e.blockedOn=t,Nd(e.priority,function(){sm(a)});return}}else if(t===31){if(t=b(a),t!==null){e.blockedOn=t,Nd(e.priority,function(){sm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=jo(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);jr=n,a.target.dispatchEvent(n),jr=null}else return t=hl(a),t!==null&&im(t),e.blockedOn=a,!1;t.shift()}return!0}function dm(e,t,a){Cs(e)&&a.delete(t)}function r0(){ko=!1,Ga!==null&&Cs(Ga)&&(Ga=null),qa!==null&&Cs(qa)&&(qa=null),Va!==null&&Cs(Va)&&(Va=null),Wn.forEach(dm),Pn.forEach(dm)}function Rs(e,t){e.blockedOn===t&&(e.blockedOn=null,ko||(ko=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,r0)))}var Ds=null;function um(e){Ds!==e&&(Ds=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Ds===e&&(Ds=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],s=e[t+2];if(typeof n!="function"){if(No(n||a)===null)continue;break}var r=hl(a);r!==null&&(e.splice(t,3),t-=3,yc(r,{pending:!0,data:s,method:a.method,action:n},n,s))}}))}function Wl(e){function t(y){return Rs(y,e)}Ga!==null&&Rs(Ga,e),qa!==null&&Rs(qa,e),Va!==null&&Rs(Va,e),Wn.forEach(t),Pn.forEach(t);for(var a=0;a<Za.length;a++){var n=Za[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Za.length&&(a=Za[0],a.blockedOn===null);)om(a),a.blockedOn===null&&Za.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var s=a[n],r=a[n+1],u=s[rt]||null;if(typeof r=="function")u||um(a);else if(u){var h=null;if(r&&r.hasAttribute("formAction")){if(s=r,u=r[rt]||null)h=u.formAction;else if(No(s)!==null)continue}else h=u.action;typeof h=="function"?a[n+1]=h:(a.splice(n,3),n-=3),um(a)}}}function pm(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(u){return s=u})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function wo(e){this._internalRoot=e}Ms.prototype.render=wo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var a=t.current,n=Et();lm(a,n,e,t,null,null)},Ms.prototype.unmount=wo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;lm(e.current,2,null,e,null,null),fs(),t[fl]=null}};function Ms(e){this._internalRoot=e}Ms.prototype.unstable_scheduleHydration=function(e){if(e){var t=jd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Za.length&&t!==0&&t<Za[a].priority;a++);Za.splice(a,0,e),a===0&&om(e)}};var fm=o.version;if(fm!=="19.2.4")throw Error(d(527,fm,"19.2.4"));K.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=x(t),e=e!==null?j(e):null,e=e===null?null:e.stateNode,e};var c0={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Os=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Os.isDisabled&&Os.supportsFiber)try{rn=Os.inject(c0),bt=Os}catch{}}return ei.createRoot=function(e,t){if(!p(e))throw Error(d(299));var a=!1,n="",s=vp,r=yp,u=jp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=tm(e,1,!1,null,null,a,n,null,s,r,u,pm),e[fl]=t.current,no(e),new wo(t)},ei.hydrateRoot=function(e,t,a){if(!p(e))throw Error(d(299));var n=!1,s="",r=vp,u=yp,h=jp,y=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(s=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(h=a.onRecoverableError),a.formState!==void 0&&(y=a.formState)),t=tm(e,1,!0,t,a??null,n,s,y,r,u,h,pm),t.context=am(null),a=t.current,n=Et(),n=fr(n),s=za(n),s.callback=null,Ca(a,s,n),a=n,t.current.lanes=a,on(t,a),$t(t),e[fl]=t.current,no(e),new Ms(t)},ei.version="19.2.4",ei}var km;function b0(){if(km)return Ao.exports;km=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),Ao.exports=g0(),Ao.exports}var v0=b0();var wm="popstate";function Sm(i){return typeof i=="object"&&i!=null&&"pathname"in i&&"search"in i&&"hash"in i&&"state"in i&&"key"in i}function y0(i={}){function o(d,p){let m=p.state?.masked,{pathname:f,search:b,hash:g}=m||d.location;return Zo("",{pathname:f,search:b,hash:g},p.state&&p.state.usr||null,p.state&&p.state.key||"default",m?{pathname:d.location.pathname,search:d.location.search,hash:d.location.hash}:void 0)}function c(d,p){return typeof p=="string"?p:ci(p)}return N0(o,c,null,i)}function $e(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function Wt(i,o){if(!i){typeof console<"u"&&console.warn(o);try{throw new Error(o)}catch{}}}function j0(){return Math.random().toString(36).substring(2,10)}function Em(i,o){return{usr:i.state,key:i.key,idx:o,masked:i.unstable_mask?{pathname:i.pathname,search:i.search,hash:i.hash}:void 0}}function Zo(i,o,c=null,d,p){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof o=="string"?ui(o):o,state:c,key:o&&o.key||d||j0(),unstable_mask:p}}function ci({pathname:i="/",search:o="",hash:c=""}){return o&&o!=="?"&&(i+=o.charAt(0)==="?"?o:"?"+o),c&&c!=="#"&&(i+=c.charAt(0)==="#"?c:"#"+c),i}function ui(i){let o={};if(i){let c=i.indexOf("#");c>=0&&(o.hash=i.substring(c),i=i.substring(0,c));let d=i.indexOf("?");d>=0&&(o.search=i.substring(d),i=i.substring(0,d)),i&&(o.pathname=i)}return o}function N0(i,o,c,d={}){let{window:p=document.defaultView,v5Compat:m=!1}=d,f=p.history,b="POP",g=null,x=j();x==null&&(x=0,f.replaceState({...f.state,idx:x},""));function j(){return(f.state||{idx:null}).idx}function N(){b="POP";let L=j(),H=L==null?null:L-x;x=L,g&&g({action:b,location:V.location,delta:H})}function U(L,H){b="PUSH";let q=Sm(L)?L:Zo(V.location,L,H);x=j()+1;let Y=Em(q,x),Q=V.createHref(q.unstable_mask||q);try{f.pushState(Y,"",Q)}catch(J){if(J instanceof DOMException&&J.name==="DataCloneError")throw J;p.location.assign(Q)}m&&g&&g({action:b,location:V.location,delta:1})}function Z(L,H){b="REPLACE";let q=Sm(L)?L:Zo(V.location,L,H);x=j();let Y=Em(q,x),Q=V.createHref(q.unstable_mask||q);f.replaceState(Y,"",Q),m&&g&&g({action:b,location:V.location,delta:0})}function S(L){return k0(L)}let V={get action(){return b},get location(){return i(p,f)},listen(L){if(g)throw new Error("A history only accepts one active listener");return p.addEventListener(wm,N),g=L,()=>{p.removeEventListener(wm,N),g=null}},createHref(L){return o(p,L)},createURL:S,encodeLocation(L){let H=S(L);return{pathname:H.pathname,search:H.search,hash:H.hash}},push:U,replace:Z,go(L){return f.go(L)}};return V}function k0(i,o=!1){let c="http://localhost";typeof window<"u"&&(c=window.location.origin!=="null"?window.location.origin:window.location.href),$e(c,"No window.location.(origin|href) available to create URL");let d=typeof i=="string"?i:ci(i);return d=d.replace(/ $/,"%20"),!o&&d.startsWith("//")&&(d=c+d),new URL(d,c)}function lh(i,o,c="/"){return w0(i,o,c,!1)}function w0(i,o,c,d){let p=typeof o=="string"?ui(o):o,m=va(p.pathname||"/",c);if(m==null)return null;let f=nh(i);S0(f);let b=null;for(let g=0;b==null&&g<f.length;++g){let x=U0(m);b=O0(f[g],x,d)}return b}function nh(i,o=[],c=[],d="",p=!1){let m=(f,b,g=p,x)=>{let j={relativePath:x===void 0?f.path||"":x,caseSensitive:f.caseSensitive===!0,childrenIndex:b,route:f};if(j.relativePath.startsWith("/")){if(!j.relativePath.startsWith(d)&&g)return;$e(j.relativePath.startsWith(d),`Absolute route path "${j.relativePath}" nested under path "${d}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),j.relativePath=j.relativePath.slice(d.length)}let N=Jt([d,j.relativePath]),U=c.concat(j);f.children&&f.children.length>0&&($e(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${N}".`),nh(f.children,o,U,N,g)),!(f.path==null&&!f.index)&&o.push({path:N,score:D0(N,f.index),routesMeta:U})};return i.forEach((f,b)=>{if(f.path===""||!f.path?.includes("?"))m(f,b);else for(let g of ih(f.path))m(f,b,!0,g)}),o}function ih(i){let o=i.split("/");if(o.length===0)return[];let[c,...d]=o,p=c.endsWith("?"),m=c.replace(/\?$/,"");if(d.length===0)return p?[m,""]:[m];let f=ih(d.join("/")),b=[];return b.push(...f.map(g=>g===""?m:[m,g].join("/"))),p&&b.push(...f),b.map(g=>i.startsWith("/")&&g===""?"/":g)}function S0(i){i.sort((o,c)=>o.score!==c.score?c.score-o.score:M0(o.routesMeta.map(d=>d.childrenIndex),c.routesMeta.map(d=>d.childrenIndex)))}var E0=/^:[\w-]+$/,A0=3,T0=2,z0=1,C0=10,R0=-2,Am=i=>i==="*";function D0(i,o){let c=i.split("/"),d=c.length;return c.some(Am)&&(d+=R0),o&&(d+=T0),c.filter(p=>!Am(p)).reduce((p,m)=>p+(E0.test(m)?A0:m===""?z0:C0),d)}function M0(i,o){return i.length===o.length&&i.slice(0,-1).every((d,p)=>d===o[p])?i[i.length-1]-o[o.length-1]:0}function O0(i,o,c=!1){let{routesMeta:d}=i,p={},m="/",f=[];for(let b=0;b<d.length;++b){let g=d[b],x=b===d.length-1,j=m==="/"?o:o.slice(m.length)||"/",N=Js({path:g.relativePath,caseSensitive:g.caseSensitive,end:x},j),U=g.route;if(!N&&x&&c&&!d[d.length-1].route.index&&(N=Js({path:g.relativePath,caseSensitive:g.caseSensitive,end:!1},j)),!N)return null;Object.assign(p,N.params),f.push({params:p,pathname:Jt([m,N.pathname]),pathnameBase:Y0(Jt([m,N.pathnameBase])),route:U}),N.pathnameBase!=="/"&&(m=Jt([m,N.pathnameBase]))}return f}function Js(i,o){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[c,d]=_0(i.path,i.caseSensitive,i.end),p=o.match(c);if(!p)return null;let m=p[0],f=m.replace(/(.)\/+$/,"$1"),b=p.slice(1);return{params:d.reduce((x,{paramName:j,isOptional:N},U)=>{if(j==="*"){let S=b[U]||"";f=m.slice(0,m.length-S.length).replace(/(.)\/+$/,"$1")}const Z=b[U];return N&&!Z?x[j]=void 0:x[j]=(Z||"").replace(/%2F/g,"/"),x},{}),pathname:m,pathnameBase:f,pattern:i}}function _0(i,o=!1,c=!0){Wt(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let d=[],p="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,b,g,x,j)=>{if(d.push({paramName:b,isOptional:g!=null}),g){let N=j.charAt(x+f.length);return N&&N!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(d.push({paramName:"*"}),p+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):c?p+="\\/*$":i!==""&&i!=="/"&&(p+="(?:(?=\\/|$))"),[new RegExp(p,o?void 0:"i"),d]}function U0(i){try{return i.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Wt(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),i}}function va(i,o){if(o==="/")return i;if(!i.toLowerCase().startsWith(o.toLowerCase()))return null;let c=o.endsWith("/")?o.length-1:o.length,d=i.charAt(c);return d&&d!=="/"?null:i.slice(c)||"/"}var B0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function L0(i,o="/"){let{pathname:c,search:d="",hash:p=""}=typeof i=="string"?ui(i):i,m;return c?(c=c.replace(/\/\/+/g,"/"),c.startsWith("/")?m=Tm(c.substring(1),"/"):m=Tm(c,o)):m=o,{pathname:m,search:G0(d),hash:q0(p)}}function Tm(i,o){let c=o.replace(/\/+$/,"").split("/");return i.split("/").forEach(p=>{p===".."?c.length>1&&c.pop():p!=="."&&c.push(p)}),c.length>1?c.join("/"):"/"}function Ro(i,o,c,d){return`Cannot include a '${i}' character in a manually specified \`to.${o}\` field [${JSON.stringify(d)}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function H0(i){return i.filter((o,c)=>c===0||o.route.path&&o.route.path.length>0)}function sh(i){let o=H0(i);return o.map((c,d)=>d===o.length-1?c.pathname:c.pathnameBase)}function Io(i,o,c,d=!1){let p;typeof i=="string"?p=ui(i):(p={...i},$e(!p.pathname||!p.pathname.includes("?"),Ro("?","pathname","search",p)),$e(!p.pathname||!p.pathname.includes("#"),Ro("#","pathname","hash",p)),$e(!p.search||!p.search.includes("#"),Ro("#","search","hash",p)));let m=i===""||p.pathname==="",f=m?"/":p.pathname,b;if(f==null)b=c;else{let N=o.length-1;if(!d&&f.startsWith("..")){let U=f.split("/");for(;U[0]==="..";)U.shift(),N-=1;p.pathname=U.join("/")}b=N>=0?o[N]:"/"}let g=L0(p,b),x=f&&f!=="/"&&f.endsWith("/"),j=(m||f===".")&&c.endsWith("/");return!g.pathname.endsWith("/")&&(x||j)&&(g.pathname+="/"),g}var Jt=i=>i.join("/").replace(/\/\/+/g,"/"),Y0=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),G0=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,q0=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i,V0=class{constructor(i,o,c,d=!1){this.status=i,this.statusText=o||"",this.internal=d,c instanceof Error?(this.data=c.toString(),this.error=c):this.data=c}};function Z0(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}function K0(i){return i.map(o=>o.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var rh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function ch(i,o){let c=i;if(typeof c!="string"||!B0.test(c))return{absoluteURL:void 0,isExternal:!1,to:c};let d=c,p=!1;if(rh)try{let m=new URL(window.location.href),f=c.startsWith("//")?new URL(m.protocol+c):new URL(c),b=va(f.pathname,o);f.origin===m.origin&&b!=null?c=b+f.search+f.hash:p=!0}catch{Wt(!1,`<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:d,isExternal:p,to:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var oh=["POST","PUT","PATCH","DELETE"];new Set(oh);var Q0=["GET",...oh];new Set(Q0);var an=v.createContext(null);an.displayName="DataRouter";var Is=v.createContext(null);Is.displayName="DataRouterState";var X0=v.createContext(!1),dh=v.createContext({isTransitioning:!1});dh.displayName="ViewTransition";var $0=v.createContext(new Map);$0.displayName="Fetchers";var J0=v.createContext(null);J0.displayName="Await";var Bt=v.createContext(null);Bt.displayName="Navigation";var er=v.createContext(null);er.displayName="Location";var It=v.createContext({outlet:null,matches:[],isDataRoute:!1});It.displayName="Route";var ed=v.createContext(null);ed.displayName="RouteError";var uh="REACT_ROUTER_ERROR",W0="REDIRECT",P0="ROUTE_ERROR_RESPONSE";function F0(i){if(i.startsWith(`${uh}:${W0}:{`))try{let o=JSON.parse(i.slice(28));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.location=="string"&&typeof o.reloadDocument=="boolean"&&typeof o.replace=="boolean")return o}catch{}}function I0(i){if(i.startsWith(`${uh}:${P0}:{`))try{let o=JSON.parse(i.slice(40));if(typeof o=="object"&&o&&typeof o.status=="number"&&typeof o.statusText=="string")return new V0(o.status,o.statusText,o.data)}catch{}}function eb(i,{relative:o}={}){$e(pi(),"useHref() may be used only in the context of a <Router> component.");let{basename:c,navigator:d}=v.useContext(Bt),{hash:p,pathname:m,search:f}=fi(i,{relative:o}),b=m;return c!=="/"&&(b=m==="/"?c:Jt([c,m])),d.createHref({pathname:b,search:f,hash:p})}function pi(){return v.useContext(er)!=null}function Lt(){return $e(pi(),"useLocation() may be used only in the context of a <Router> component."),v.useContext(er).location}var ph="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function fh(i){v.useContext(Bt).static||v.useLayoutEffect(i)}function Vt(){let{isDataRoute:i}=v.useContext(It);return i?mb():tb()}function tb(){$e(pi(),"useNavigate() may be used only in the context of a <Router> component.");let i=v.useContext(an),{basename:o,navigator:c}=v.useContext(Bt),{matches:d}=v.useContext(It),{pathname:p}=Lt(),m=JSON.stringify(sh(d)),f=v.useRef(!1);return fh(()=>{f.current=!0}),v.useCallback((g,x={})=>{if(Wt(f.current,ph),!f.current)return;if(typeof g=="number"){c.go(g);return}let j=Io(g,JSON.parse(m),p,x.relative==="path");i==null&&o!=="/"&&(j.pathname=j.pathname==="/"?o:Jt([o,j.pathname])),(x.replace?c.replace:c.push)(j,x.state,x)},[o,c,m,p,i])}v.createContext(null);function ab(){let{matches:i}=v.useContext(It),o=i[i.length-1];return o?o.params:{}}function fi(i,{relative:o}={}){let{matches:c}=v.useContext(It),{pathname:d}=Lt(),p=JSON.stringify(sh(c));return v.useMemo(()=>Io(i,JSON.parse(p),d,o==="path"),[i,p,d,o])}function lb(i,o){return mh(i)}function mh(i,o,c){$e(pi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:d}=v.useContext(Bt),{matches:p}=v.useContext(It),m=p[p.length-1],f=m?m.params:{},b=m?m.pathname:"/",g=m?m.pathnameBase:"/",x=m&&m.route;{let L=x&&x.path||"";xh(b,!x||L.endsWith("*")||L.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${b}" (under <Route path="${L}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${L}"> to <Route path="${L==="/"?"*":`${L}/*`}">.`)}let j=Lt(),N;N=j;let U=N.pathname||"/",Z=U;if(g!=="/"){let L=g.replace(/^\//,"").split("/");Z="/"+U.replace(/^\//,"").split("/").slice(L.length).join("/")}let S=lh(i,{pathname:Z});return Wt(x||S!=null,`No routes matched location "${N.pathname}${N.search}${N.hash}" `),Wt(S==null||S[S.length-1].route.element!==void 0||S[S.length-1].route.Component!==void 0||S[S.length-1].route.lazy!==void 0,`Matched leaf route at location "${N.pathname}${N.search}${N.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),cb(S&&S.map(L=>Object.assign({},L,{params:Object.assign({},f,L.params),pathname:Jt([g,d.encodeLocation?d.encodeLocation(L.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:L.pathname]),pathnameBase:L.pathnameBase==="/"?g:Jt([g,d.encodeLocation?d.encodeLocation(L.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:L.pathnameBase])})),p,c)}function nb(){let i=fb(),o=Z0(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),c=i instanceof Error?i.stack:null,d="rgba(200,200,200, 0.5)",p={padding:"0.5rem",backgroundColor:d},m={padding:"2px 4px",backgroundColor:d},f=null;return console.error("Error handled by React Router default ErrorBoundary:",i),f=v.createElement(v.Fragment,null,v.createElement("p",null,"💿 Hey developer 👋"),v.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",v.createElement("code",{style:m},"ErrorBoundary")," or"," ",v.createElement("code",{style:m},"errorElement")," prop on your route.")),v.createElement(v.Fragment,null,v.createElement("h2",null,"Unexpected Application Error!"),v.createElement("h3",{style:{fontStyle:"italic"}},o),c?v.createElement("pre",{style:p},c):null,f)}var ib=v.createElement(nb,null),hh=class extends v.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,o){return o.location!==i.location||o.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:o.error,location:o.location,revalidation:i.revalidation||o.revalidation}}componentDidCatch(i,o){this.props.onError?this.props.onError(i,o):console.error("React Router caught the following error during render",i)}render(){let i=this.state.error;if(this.context&&typeof i=="object"&&i&&"digest"in i&&typeof i.digest=="string"){const c=I0(i.digest);c&&(i=c)}let o=i!==void 0?v.createElement(It.Provider,{value:this.props.routeContext},v.createElement(ed.Provider,{value:i,children:this.props.component})):this.props.children;return this.context?v.createElement(sb,{error:i},o):o}};hh.contextType=X0;var Do=new WeakMap;function sb({children:i,error:o}){let{basename:c}=v.useContext(Bt);if(typeof o=="object"&&o&&"digest"in o&&typeof o.digest=="string"){let d=F0(o.digest);if(d){let p=Do.get(o);if(p)throw p;let m=ch(d.location,c);if(rh&&!Do.get(o))if(m.isExternal||d.reloadDocument)window.location.href=m.absoluteURL||m.to;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(m.to,{replace:d.replace}));throw Do.set(o,f),f}return v.createElement("meta",{httpEquiv:"refresh",content:`0;url=${m.absoluteURL||m.to}`})}}return i}function rb({routeContext:i,match:o,children:c}){let d=v.useContext(an);return d&&d.static&&d.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(d.staticContext._deepestRenderedBoundaryId=o.route.id),v.createElement(It.Provider,{value:i},c)}function cb(i,o=[],c){let d=c?.state;if(i==null){if(!d)return null;if(d.errors)i=d.matches;else if(o.length===0&&!d.initialized&&d.matches.length>0)i=d.matches;else return null}let p=i,m=d?.errors;if(m!=null){let j=p.findIndex(N=>N.route.id&&m?.[N.route.id]!==void 0);$e(j>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),p=p.slice(0,Math.min(p.length,j+1))}let f=!1,b=-1;if(c&&d){f=d.renderFallback;for(let j=0;j<p.length;j++){let N=p[j];if((N.route.HydrateFallback||N.route.hydrateFallbackElement)&&(b=j),N.route.id){let{loaderData:U,errors:Z}=d,S=N.route.loader&&!U.hasOwnProperty(N.route.id)&&(!Z||Z[N.route.id]===void 0);if(N.route.lazy||S){c.isStatic&&(f=!0),b>=0?p=p.slice(0,b+1):p=[p[0]];break}}}}let g=c?.onError,x=d&&g?(j,N)=>{g(j,{location:d.location,params:d.matches?.[0]?.params??{},unstable_pattern:K0(d.matches),errorInfo:N})}:void 0;return p.reduceRight((j,N,U)=>{let Z,S=!1,V=null,L=null;d&&(Z=m&&N.route.id?m[N.route.id]:void 0,V=N.route.errorElement||ib,f&&(b<0&&U===0?(xh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),S=!0,L=null):b===U&&(S=!0,L=N.route.hydrateFallbackElement||null)));let H=o.concat(p.slice(0,U+1)),q=()=>{let Y;return Z?Y=V:S?Y=L:N.route.Component?Y=v.createElement(N.route.Component,null):N.route.element?Y=N.route.element:Y=j,v.createElement(rb,{match:N,routeContext:{outlet:j,matches:H,isDataRoute:d!=null},children:Y})};return d&&(N.route.ErrorBoundary||N.route.errorElement||U===0)?v.createElement(hh,{location:d.location,revalidation:d.revalidation,component:V,error:Z,children:q(),routeContext:{outlet:null,matches:H,isDataRoute:!0},onError:x}):q()},null)}function td(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ob(i){let o=v.useContext(an);return $e(o,td(i)),o}function db(i){let o=v.useContext(Is);return $e(o,td(i)),o}function ub(i){let o=v.useContext(It);return $e(o,td(i)),o}function ad(i){let o=ub(i),c=o.matches[o.matches.length-1];return $e(c.route.id,`${i} can only be used on routes that contain a unique "id"`),c.route.id}function pb(){return ad("useRouteId")}function fb(){let i=v.useContext(ed),o=db("useRouteError"),c=ad("useRouteError");return i!==void 0?i:o.errors?.[c]}function mb(){let{router:i}=ob("useNavigate"),o=ad("useNavigate"),c=v.useRef(!1);return fh(()=>{c.current=!0}),v.useCallback(async(p,m={})=>{Wt(c.current,ph),c.current&&(typeof p=="number"?await i.navigate(p):await i.navigate(p,{fromRouteId:o,...m}))},[i,o])}var zm={};function xh(i,o,c){!o&&!zm[i]&&(zm[i]=!0,Wt(!1,c))}v.memo(hb);function hb({routes:i,future:o,state:c,isStatic:d,onError:p}){return mh(i,void 0,{state:c,isStatic:d,onError:p})}function xb({basename:i="/",children:o=null,location:c,navigationType:d="POP",navigator:p,static:m=!1,unstable_useTransitions:f}){$e(!pi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let b=i.replace(/^\/*/,"/"),g=v.useMemo(()=>({basename:b,navigator:p,static:m,unstable_useTransitions:f,future:{}}),[b,p,m,f]);typeof c=="string"&&(c=ui(c));let{pathname:x="/",search:j="",hash:N="",state:U=null,key:Z="default",unstable_mask:S}=c,V=v.useMemo(()=>{let L=va(x,b);return L==null?null:{location:{pathname:L,search:j,hash:N,state:U,key:Z,unstable_mask:S},navigationType:d}},[b,x,j,N,U,Z,d,S]);return Wt(V!=null,`<Router basename="${b}"> is not able to match the URL "${x}${j}${N}" because it does not start with the basename, so the <Router> won't render anything.`),V==null?null:v.createElement(Bt.Provider,{value:g},v.createElement(er.Provider,{children:o,value:V}))}var Ks="get",Qs="application/x-www-form-urlencoded";function tr(i){return typeof HTMLElement<"u"&&i instanceof HTMLElement}function gb(i){return tr(i)&&i.tagName.toLowerCase()==="button"}function bb(i){return tr(i)&&i.tagName.toLowerCase()==="form"}function vb(i){return tr(i)&&i.tagName.toLowerCase()==="input"}function yb(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function jb(i,o){return i.button===0&&(!o||o==="_self")&&!yb(i)}var _s=null;function Nb(){if(_s===null)try{new FormData(document.createElement("form"),0),_s=!1}catch{_s=!0}return _s}var kb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Mo(i){return i!=null&&!kb.has(i)?(Wt(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Qs}"`),null):i}function wb(i,o){let c,d,p,m,f;if(bb(i)){let b=i.getAttribute("action");d=b?va(b,o):null,c=i.getAttribute("method")||Ks,p=Mo(i.getAttribute("enctype"))||Qs,m=new FormData(i)}else if(gb(i)||vb(i)&&(i.type==="submit"||i.type==="image")){let b=i.form;if(b==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let g=i.getAttribute("formaction")||b.getAttribute("action");if(d=g?va(g,o):null,c=i.getAttribute("formmethod")||b.getAttribute("method")||Ks,p=Mo(i.getAttribute("formenctype"))||Mo(b.getAttribute("enctype"))||Qs,m=new FormData(b,i),!Nb()){let{name:x,type:j,value:N}=i;if(j==="image"){let U=x?`${x}.`:"";m.append(`${U}x`,"0"),m.append(`${U}y`,"0")}else x&&m.append(x,N)}}else{if(tr(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');c=Ks,d=null,p=Qs,f=i}return m&&p==="text/plain"&&(f=m,m=void 0),{action:d,method:c.toLowerCase(),encType:p,formData:m,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ld(i,o){if(i===!1||i===null||typeof i>"u")throw new Error(o)}function Sb(i,o,c,d){let p=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return c?p.pathname.endsWith("/")?p.pathname=`${p.pathname}_.${d}`:p.pathname=`${p.pathname}.${d}`:p.pathname==="/"?p.pathname=`_root.${d}`:o&&va(p.pathname,o)==="/"?p.pathname=`${o.replace(/\/$/,"")}/_root.${d}`:p.pathname=`${p.pathname.replace(/\/$/,"")}.${d}`,p}async function Eb(i,o){if(i.id in o)return o[i.id];try{let c=await import(i.module);return o[i.id]=c,c}catch(c){return console.error(`Error loading route module \`${i.module}\`, reloading page...`),console.error(c),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Ab(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function Tb(i,o,c){let d=await Promise.all(i.map(async p=>{let m=o.routes[p.route.id];if(m){let f=await Eb(m,c);return f.links?f.links():[]}return[]}));return Db(d.flat(1).filter(Ab).filter(p=>p.rel==="stylesheet"||p.rel==="preload").map(p=>p.rel==="stylesheet"?{...p,rel:"prefetch",as:"style"}:{...p,rel:"prefetch"}))}function Cm(i,o,c,d,p,m){let f=(g,x)=>c[x]?g.route.id!==c[x].route.id:!0,b=(g,x)=>c[x].pathname!==g.pathname||c[x].route.path?.endsWith("*")&&c[x].params["*"]!==g.params["*"];return m==="assets"?o.filter((g,x)=>f(g,x)||b(g,x)):m==="data"?o.filter((g,x)=>{let j=d.routes[g.route.id];if(!j||!j.hasLoader)return!1;if(f(g,x)||b(g,x))return!0;if(g.route.shouldRevalidate){let N=g.route.shouldRevalidate({currentUrl:new URL(p.pathname+p.search+p.hash,window.origin),currentParams:c[0]?.params||{},nextUrl:new URL(i,window.origin),nextParams:g.params,defaultShouldRevalidate:!0});if(typeof N=="boolean")return N}return!0}):[]}function zb(i,o,{includeHydrateFallback:c}={}){return Cb(i.map(d=>{let p=o.routes[d.route.id];if(!p)return[];let m=[p.module];return p.clientActionModule&&(m=m.concat(p.clientActionModule)),p.clientLoaderModule&&(m=m.concat(p.clientLoaderModule)),c&&p.hydrateFallbackModule&&(m=m.concat(p.hydrateFallbackModule)),p.imports&&(m=m.concat(p.imports)),m}).flat(1))}function Cb(i){return[...new Set(i)]}function Rb(i){let o={},c=Object.keys(i).sort();for(let d of c)o[d]=i[d];return o}function Db(i,o){let c=new Set;return new Set(o),i.reduce((d,p)=>{let m=JSON.stringify(Rb(p));return c.has(m)||(c.add(m),d.push({key:m,link:p})),d},[])}function gh(){let i=v.useContext(an);return ld(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function Mb(){let i=v.useContext(Is);return ld(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var nd=v.createContext(void 0);nd.displayName="FrameworkContext";function bh(){let i=v.useContext(nd);return ld(i,"You must render this element inside a <HydratedRouter> element"),i}function Ob(i,o){let c=v.useContext(nd),[d,p]=v.useState(!1),[m,f]=v.useState(!1),{onFocus:b,onBlur:g,onMouseEnter:x,onMouseLeave:j,onTouchStart:N}=o,U=v.useRef(null);v.useEffect(()=>{if(i==="render"&&f(!0),i==="viewport"){let V=H=>{H.forEach(q=>{f(q.isIntersecting)})},L=new IntersectionObserver(V,{threshold:.5});return U.current&&L.observe(U.current),()=>{L.disconnect()}}},[i]),v.useEffect(()=>{if(d){let V=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(V)}}},[d]);let Z=()=>{p(!0)},S=()=>{p(!1),f(!1)};return c?i!=="intent"?[m,U,{}]:[m,U,{onFocus:ti(b,Z),onBlur:ti(g,S),onMouseEnter:ti(x,Z),onMouseLeave:ti(j,S),onTouchStart:ti(N,Z)}]:[!1,U,{}]}function ti(i,o){return c=>{i&&i(c),c.defaultPrevented||o(c)}}function _b({page:i,...o}){let{router:c}=gh(),d=v.useMemo(()=>lh(c.routes,i,c.basename),[c.routes,i,c.basename]);return d?v.createElement(Bb,{page:i,matches:d,...o}):null}function Ub(i){let{manifest:o,routeModules:c}=bh(),[d,p]=v.useState([]);return v.useEffect(()=>{let m=!1;return Tb(i,o,c).then(f=>{m||p(f)}),()=>{m=!0}},[i,o,c]),d}function Bb({page:i,matches:o,...c}){let d=Lt(),{future:p,manifest:m,routeModules:f}=bh(),{basename:b}=gh(),{loaderData:g,matches:x}=Mb(),j=v.useMemo(()=>Cm(i,o,x,m,d,"data"),[i,o,x,m,d]),N=v.useMemo(()=>Cm(i,o,x,m,d,"assets"),[i,o,x,m,d]),U=v.useMemo(()=>{if(i===d.pathname+d.search+d.hash)return[];let V=new Set,L=!1;if(o.forEach(q=>{let Y=m.routes[q.route.id];!Y||!Y.hasLoader||(!j.some(Q=>Q.route.id===q.route.id)&&q.route.id in g&&f[q.route.id]?.shouldRevalidate||Y.hasClientLoader?L=!0:V.add(q.route.id))}),V.size===0)return[];let H=Sb(i,b,p.unstable_trailingSlashAwareDataRequests,"data");return L&&V.size>0&&H.searchParams.set("_routes",o.filter(q=>V.has(q.route.id)).map(q=>q.route.id).join(",")),[H.pathname+H.search]},[b,p.unstable_trailingSlashAwareDataRequests,g,d,m,j,o,i,f]),Z=v.useMemo(()=>zb(N,m),[N,m]),S=Ub(N);return v.createElement(v.Fragment,null,U.map(V=>v.createElement("link",{key:V,rel:"prefetch",as:"fetch",href:V,...c})),Z.map(V=>v.createElement("link",{key:V,rel:"modulepreload",href:V,...c})),S.map(({key:V,link:L})=>v.createElement("link",{key:V,nonce:c.nonce,...L,crossOrigin:L.crossOrigin??c.crossOrigin})))}function Lb(...i){return o=>{i.forEach(c=>{typeof c=="function"?c(o):c!=null&&(c.current=o)})}}var Hb=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Hb&&(window.__reactRouterVersion="7.13.1")}catch{}function Yb({basename:i,children:o,unstable_useTransitions:c,window:d}){let p=v.useRef();p.current==null&&(p.current=y0({window:d,v5Compat:!0}));let m=p.current,[f,b]=v.useState({action:m.action,location:m.location}),g=v.useCallback(x=>{c===!1?b(x):v.startTransition(()=>b(x))},[c]);return v.useLayoutEffect(()=>m.listen(g),[m,g]),v.createElement(xb,{basename:i,children:o,location:f.location,navigationType:f.action,navigator:m,unstable_useTransitions:c})}var vh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,pe=v.forwardRef(function({onClick:o,discover:c="render",prefetch:d="none",relative:p,reloadDocument:m,replace:f,unstable_mask:b,state:g,target:x,to:j,preventScrollReset:N,viewTransition:U,unstable_defaultShouldRevalidate:Z,...S},V){let{basename:L,navigator:H,unstable_useTransitions:q}=v.useContext(Bt),Y=typeof j=="string"&&vh.test(j),Q=ch(j,L);j=Q.to;let J=eb(j,{relative:p}),$=Lt(),I=null;if(b){let we=Io(b,[],$.unstable_mask?$.unstable_mask.pathname:"/",!0);L!=="/"&&(we.pathname=we.pathname==="/"?L:Jt([L,we.pathname])),I=H.createHref(we)}let[ke,B,ne]=Ob(d,S),ie=Zb(j,{replace:f,unstable_mask:b,state:g,target:x,preventScrollReset:N,relative:p,viewTransition:U,unstable_defaultShouldRevalidate:Z,unstable_useTransitions:q});function P(we){o&&o(we),we.defaultPrevented||ie(we)}let se=!(Q.isExternal||m),Ue=v.createElement("a",{...S,...ne,href:(se?I:void 0)||Q.absoluteURL||J,onClick:se?P:o,ref:Lb(V,B),target:x,"data-discover":!Y&&c==="render"?"true":void 0});return ke&&!Y?v.createElement(v.Fragment,null,Ue,v.createElement(_b,{page:J})):Ue});pe.displayName="Link";var Gb=v.forwardRef(function({"aria-current":o="page",caseSensitive:c=!1,className:d="",end:p=!1,style:m,to:f,viewTransition:b,children:g,...x},j){let N=fi(f,{relative:x.relative}),U=Lt(),Z=v.useContext(Is),{navigator:S,basename:V}=v.useContext(Bt),L=Z!=null&&Jb(N)&&b===!0,H=S.encodeLocation?S.encodeLocation(N).pathname:N.pathname,q=U.pathname,Y=Z&&Z.navigation&&Z.navigation.location?Z.navigation.location.pathname:null;c||(q=q.toLowerCase(),Y=Y?Y.toLowerCase():null,H=H.toLowerCase()),Y&&V&&(Y=va(Y,V)||Y);const Q=H!=="/"&&H.endsWith("/")?H.length-1:H.length;let J=q===H||!p&&q.startsWith(H)&&q.charAt(Q)==="/",$=Y!=null&&(Y===H||!p&&Y.startsWith(H)&&Y.charAt(H.length)==="/"),I={isActive:J,isPending:$,isTransitioning:L},ke=J?o:void 0,B;typeof d=="function"?B=d(I):B=[d,J?"active":null,$?"pending":null,L?"transitioning":null].filter(Boolean).join(" ");let ne=typeof m=="function"?m(I):m;return v.createElement(pe,{...x,"aria-current":ke,className:B,ref:j,style:ne,to:f,viewTransition:b},typeof g=="function"?g(I):g)});Gb.displayName="NavLink";var qb=v.forwardRef(({discover:i="render",fetcherKey:o,navigate:c,reloadDocument:d,replace:p,state:m,method:f=Ks,action:b,onSubmit:g,relative:x,preventScrollReset:j,viewTransition:N,unstable_defaultShouldRevalidate:U,...Z},S)=>{let{unstable_useTransitions:V}=v.useContext(Bt),L=Xb(),H=$b(b,{relative:x}),q=f.toLowerCase()==="get"?"get":"post",Y=typeof b=="string"&&vh.test(b),Q=J=>{if(g&&g(J),J.defaultPrevented)return;J.preventDefault();let $=J.nativeEvent.submitter,I=$?.getAttribute("formmethod")||f,ke=()=>L($||J.currentTarget,{fetcherKey:o,method:I,navigate:c,replace:p,state:m,relative:x,preventScrollReset:j,viewTransition:N,unstable_defaultShouldRevalidate:U});V&&c!==!1?v.startTransition(()=>ke()):ke()};return v.createElement("form",{ref:S,method:q,action:H,onSubmit:d?g:Q,...Z,"data-discover":!Y&&i==="render"?"true":void 0})});qb.displayName="Form";function Vb(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function yh(i){let o=v.useContext(an);return $e(o,Vb(i)),o}function Zb(i,{target:o,replace:c,unstable_mask:d,state:p,preventScrollReset:m,relative:f,viewTransition:b,unstable_defaultShouldRevalidate:g,unstable_useTransitions:x}={}){let j=Vt(),N=Lt(),U=fi(i,{relative:f});return v.useCallback(Z=>{if(jb(Z,o)){Z.preventDefault();let S=c!==void 0?c:ci(N)===ci(U),V=()=>j(i,{replace:S,unstable_mask:d,state:p,preventScrollReset:m,relative:f,viewTransition:b,unstable_defaultShouldRevalidate:g});x?v.startTransition(()=>V()):V()}},[N,j,U,c,d,p,o,i,m,f,b,g,x])}var Kb=0,Qb=()=>`__${String(++Kb)}__`;function Xb(){let{router:i}=yh("useSubmit"),{basename:o}=v.useContext(Bt),c=pb(),d=i.fetch,p=i.navigate;return v.useCallback(async(m,f={})=>{let{action:b,method:g,encType:x,formData:j,body:N}=wb(m,o);if(f.navigate===!1){let U=f.fetcherKey||Qb();await d(U,c,f.action||b,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:j,body:N,formMethod:f.method||g,formEncType:f.encType||x,flushSync:f.flushSync})}else await p(f.action||b,{unstable_defaultShouldRevalidate:f.unstable_defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:j,body:N,formMethod:f.method||g,formEncType:f.encType||x,replace:f.replace,state:f.state,fromRouteId:c,flushSync:f.flushSync,viewTransition:f.viewTransition})},[d,p,o,c])}function $b(i,{relative:o}={}){let{basename:c}=v.useContext(Bt),d=v.useContext(It);$e(d,"useFormAction must be used inside a RouteContext");let[p]=d.matches.slice(-1),m={...fi(i||".",{relative:o})},f=Lt();if(i==null){m.search=f.search;let b=new URLSearchParams(m.search),g=b.getAll("index");if(g.some(j=>j==="")){b.delete("index"),g.filter(N=>N).forEach(N=>b.append("index",N));let j=b.toString();m.search=j?`?${j}`:""}}return(!i||i===".")&&p.route.index&&(m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index"),c!=="/"&&(m.pathname=m.pathname==="/"?c:Jt([c,m.pathname])),ci(m)}function Jb(i,{relative:o}={}){let c=v.useContext(dh);$e(c!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:d}=yh("useViewTransitionState"),p=fi(i,{relative:o});if(!c.isTransitioning)return!1;let m=va(c.currentLocation.pathname,d)||c.currentLocation.pathname,f=va(c.nextLocation.pathname,d)||c.nextLocation.pathname;return Js(p.pathname,f)!=null||Js(p.pathname,m)!=null}function Wb(){const i=Lt();return l.jsxs("div",{className:"relative flex flex-col items-center justify-center h-screen text-center px-4 bg-[var(--bg)]",children:[l.jsx("div",{"aria-hidden":"true",className:"absolute bottom-0 text-9xl md:text-[12rem] font-black text-[var(--bg-2)] select-none pointer-events-none z-0",children:"404"}),l.jsxs("div",{className:"relative z-10",children:[l.jsx("h1",{className:"text-xl md:text-2xl font-medium mt-6 text-[var(--ink)]",children:"This page has not been generated"}),l.jsx("p",{className:"mt-2 text-base text-[var(--muted-2)] tracking-[0.04em]",children:i.pathname}),l.jsx("p",{className:"mt-4 text-lg md:text-xl text-[var(--muted)]",children:"Tell me more about this page, so I can generate it"})]})]})}const jh="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAABACAYAAABfuzgrAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3dpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDEwLjAtYzAwMCA3OS5kMjBlNDY2MzAsIDIwMjUvMTIvMDktMDI6MTE6MjMgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6NDIzNGE4NjAtMzY3My0yNzRkLTkxNjQtMGNmZTEzMjJiZTg3IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjBGMUQ1ODQ0NThBMzExRjE4Q0Y0RjdERUE1Q0YyN0ZEIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjBGMUQ1ODQzNThBMzExRjE4Q0Y0RjdERUE1Q0YyN0ZEIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCAyNy40IChXaW5kb3dzKSI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjFlNDEyZmE4LWI5NTgtZWY0YS05OTlhLTRmMzgxMTNjMzMyMSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo0MjM0YTg2MC0zNjczLTI3NGQtOTE2NC0wY2ZlMTMyMmJlODciLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz6HZ9cfAAALMElEQVR42uxcTWzjWB1/sRM7zlfrzsx+sawgK3GAE8pwA4lD5jISx4z2gDimVw5I6YUz6YUzzQ0JcWhOXBBSIySkkZCWhr2wq4WdyaJlNDs7s43bpPlObH5/+zl1MkmnKSnNpP+f5Nr1e/772X6/9/96LyHHcQSDwZgNhV8Bg8EEYTCYIAwGE4TBYIIwGEwQBoMJwmAwQRgMJgiDwQRhMBhMEAaDCcJgMEEYDCYIg8EEYTCYIAzGa4XwVd/go4e/u5YVWd//4U9D/HkZK08Qwne++4OF6h89fyIe/vkPYnPrjrj/wS9Eq/7FQtf/65O/8ZdlsInF5GAwQZgcjHU3sVaVHP/++I+r9RD4AQ3PYcPe/zENx/0vsHe8vVtHePUc5+wax9s7Xr2scOyKPB6fl3Uy+JOmvePYJRzXfHmefBtlAmVO2i0TTjko32uQk8VxJdgur8i/lz3ZTuGcyXfP2WftCVwrgvJE8J6yOPB+fvKzX7MGYc1xKexhO4hoRh379NR5OneoRrR9LRorxBKbGUUdj5UFbI9pU1V1X9ONohFLZrCfKT+s6dPyWYOsETmy2IoXqFfBVsVWfk1ei4ktn0jdEtFo3LRHo7xVf7ozHPapbBvndzQtWheh0HikHw56YjQcUvkuCFGKGrGDkKJm/BG+3W6IXrc9IT+eNIUWNUzbHuVP6s93RqMBE2TNNEcFI+O9ePKWKUdNHw8kKUxJony/1y6gE9V63dbOkolCo+++PL67JJlWSFHQyZN5mFjyOCFOm3W38LRxBG6EhHn7G379avDiTrtpdTtNkdy8LVQ1Qqdqs+TrRjzvkPwQjqNx0W4ds5O+bmZVv9exjutPrYb1TIQj+nhrn1p0vobzpU67cVfTY6WU+VZ664339tEZCkt8lJyqhjPm7XdpM5fmztj2Njo5EW4Lx7Vu5/RcQg0H/Sl3yJ4ot0fDl+T3Oi1PvmPTwMEm1rr6HPjYwlZmnx8JbDAvuu3GdnLjTjYaS6VBlGKreVRtnx5XlnD7rI7RHaSsolfSyIz7jpbyXNAU1W6rIQaDrvDd//nxAfvcctt+ubzVtKodaBqXXGv6C52vFUGow372afXa7t88eVGKwGklswNmGZlcFWigeb5NRppovg9TmeEnkHmViWgx9wTk5RyvI1oz6mekXF+mFfCN5ppvw2EvK+tcxYtLjwaD8+T772F3xjNYgfPn+VK5QBCArinJPZtYE6Nh07pWckiUoUnGH9+Im5kZ/sQBbfBtTESHqvHkFsi0Rf8fBDo3dRI4wcoeNIcZgUknry2Q+aZHEzmYdMFOsu9GjCJ6LSCzGItvHIYjWmFGGyjCdEh+laJG9uCL5MJhfZk+U0C+uoc259SwNjYZZXsfe1E0vRiNJUz/mnA4UjSMRCEWS2IfPwy8k2m40TT4N3ldN2pGLEFbDsEDnAsVBGuQMzz69O9Q8aNVaEqt1zm1pFMv0OmzZBpRBEh2nEP4E2Zi441dlO3AjyGtUEad9MbWOzlom/3G8bN70BIUHLgLOW5nIrOKZEMz3fX6kiMG/S78IzdqtKcoSi6RulONaNFy8/g5mUuQqWVAkizqF1uNowoc5PHogZAtOlMqS502HA67kSpyoMnUWgbwjDV0esgP07Erv9OCqTV03wPeS7SGtpJvhbYoVF7sdlpWLJaAL2dYaP++8PIvGYSJ86cn9d3R5PclMuWjRtzSDeOePRwiaOC+iyquP4waRrHTbsGvapfXgiBf1P6xsCnl468HvxXW0YuFrn/73W9f2bOMRsMa2peRndqk/IAkyB6Rw7z9TUERHiJHS0aN4MBW1HAkB82QTW2+hZDo0xKZZv3eE0HRH/g0UvZAWF8/CSbCSEPlEht3hK7HLerg5AyTP9HrnlZVVcuiI5I2yfb7nSqRSkacdtHOXBhlPrGXOUi48u1hLhLSZsmnTltBaLkA7eEl/XAuFk9WnNFINI6/psGuFE9u4n2pIDDei27sts+CCDRo5GOJFBGtbDsjq9k49gfI6mAwqKY2zQy0SQH3WA+CfPThXy597eeffbLwNVdJEL8jhxXPZIEJ4JtMWWgOIgeN5LWAKebazkQIEIS0ThqOvpgqn4cqtE8ZJEI2W+xMO8o0Ykc8EphICApJEEERp07rRLhmmkdkazQVhfofBwkxgsZALkWonpU+EeXq99COUE/oxthMrNI5ap/MpFuUUwFp3MKIjmc4I0he03W8K4PqwsfrTQQQ3HsjXwPTLgMNY161P/J/IQjNyl0Ux/UXl772GpAlTeJnm6FRzKkOmQ5GplT14q8dsh6Q1lCV8FgjSc0ykb2WGu1CWvlqZsmcL384HEy1x5nnlGeR3Q88f9+cKh//TybeWmiQ+x/8crEL7C/F73/zK3ntz8lIWXANyp/EFWepRSCq4o2CmhHsvPXpDgsT69I3bFhfkaWSw8jrR3QqlKuRSby1gqKERCSi+WHj/TMt7UiNHXK3tXLSW/V/LlT/w4dnkwibzz4Wjx49WpXvR50zHej8lRkjJ5lF926/OdfMW9QkyMjpMFmYWjvYHiiKKvr9dlGsPx7EkxuVycmKTtBHs25cFGvFJx66kRk5clc827ozyyyiLPwyzB1ThnfNeGKrDFt9FxEr0Tq13E7iRbzWGmareWIN+r15BLlZeZDXYFZujrLeEm4kSkawKlMjfoZIMG9bAHloK3Nz623ybyrkiyB7v86EmE6QZkPuhEo7sDkT240hyGtADjJpMhSJAna8pOHJ2NQa9DvjD4sRvxCO6PPMpfwiIyjyGb4Dbg567Xm+0EVMw+ssv7j7aTulwdm8MISqtew53+NmEGTFyZGRzmIB+YYaOv42jncxF0sEJ+hBm2zTxEf/wyLjvS9j+mZgWn2RwrYU5p0xizYTqF+Qna4mw8iuTJp+Ls+TLFMJqdNkyc0jmnJ+xCetnB9ZM18ReTMVdWnWernfbZf8fxBK3qcBJxC5y8vZChZyIetPkGsmR9afMiFenubgn6cPZKbMN3dg87+PHEgJc7JmmTq105Pn78OEcpNXNF0E19DMX4po0VSTNAgGp/MWcgDjmH8NJtpOQPPI+moa96LMeonu5xMIZZhaoiNbH7FIlsy5uKaYElKovTWESP1nCo7qOVku/IVO088LAuxNPfvE9bjX4dQ7myw/X/6BlOuXF6a0z6GUKweb3nav29mWCUgzkUwVkfOg536MAEUBicVyMrW5+6rQ8jIQumo7jn72Z96vmswjB+VAvnzyuZsD+dGP710qinWRn/2hJbc0Zwqd1nW8g6FZ6VvQOVcrUHJq0G+/0gcgGZj1mwZBMlPZ5yoRg8g17YfQij60IS2X3KKuU6VEH9WlE4mNW9mokTLl8lPKUlvtFjL1aAv8E8yz0shthZnXtU7pmlDIjCGHRtEuiojSNx4iuYlknmUdPRWJ5JarESj0PF4w1e8hU98TmPYhaO6UFo0KV0N5AtzkKKaDWCdHXxGRTSORFKpb7snHdBAxQtYbC6dEPLHhahTKlPsONcwmq9/t0FoTPG/Kuz/K3fsjRzRE29pIPg56PeEvuUUmnZKNWUy1MQNOetlNhHZa0OCdK19yG77JZtW3vnf/qkKFNTFjekcc29Y7M+u/NBs2cUuIO5MrGuclY8qLhJLfu1io+brLhTjn2cW6L5jiNeQMwetBxMqt52AwVpYgtJ7j6X8e8RtnMEHE6q7nYDBWjyCLkoOiV/4s3hWah8W4gQg5a7rYnsEQ/MuKDAYThMFggjAYTBAGgwnCYDBBGAwmCIPBBGEwGEwQBoMJwmAwQRgMJgiDwQRhMJggDAYThMFggjAYNw7/FWAAi26mbSS44fEAAAAASUVORK5CYII=",Pb="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAABACAYAAABfuzgrAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA3dpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDEwLjAtYzAwMCA3OS5kMjBlNDY2MzAsIDIwMjUvMTIvMDktMDI6MTE6MjMgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6NDIzNGE4NjAtMzY3My0yNzRkLTkxNjQtMGNmZTEzMjJiZTg3IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjExQTg3QUM2NThBNDExRjE5NkY0RkVCOURBRkVDNjk2IiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjExQTg3QUM1NThBNDExRjE5NkY0RkVCOURBRkVDNjk2IiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCAyNy40IChXaW5kb3dzKSI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjFkNjhmZjAxLWMzYjUtYWM0NS04OTM1LTVmZGE1YWU2OTJhMiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo0MjM0YTg2MC0zNjczLTI3NGQtOTE2NC0wY2ZlMTMyMmJlODciLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz6dJ7OqAAAF3klEQVR42uydv48bRRTHZxF/ABuJAomGDaKACq2poNxr0u8pBbWvpUCyG2rs/wBbNEiIwq5oEJKtSEiHkMI515AoP3yLlEQJIooXKaSgwGY3fnN5fuyPG3s3Xq+/H92c92Znxju78515M/NWZy0WCwUASOY13AIAIBAAIBAAIBAAIBAAIBAAIBAAIBAAIBAAIBAAAAQCAAQCAAQCAAQCAAQCAAQCwE7xetlfcHr87VbeyPrwk08tPF5QeYHEvPf+R0bpn/75UB1f+169celNdeXq5+r57L5R/ru3fsWTBTCxIA4AgUAcoO4mVlXF8fEH71arEtbKx8vj83hrJU6nsyx+Vv/9IsaLjsc67jz/Mq8bHTqWZbnRcT86Ds7TLH+cKM598WlF55Q1ZHmpHMuLPsb8elh+tZreUqvplicTrnk1zUpdrf/V/etrpxhBMHKsRS8KoyjM1LKx8/g47iQKgyi01FIsmvjvMwrx+Y44n1c+TKwaicOjhpIX4kbi79BtsaPQTDiOOYrC5Yy83Sg0ojBZs3wIpEYjR2x+HEThkHpJHbosvk9CGlCvWrRQHCbEogjpuuVxGpOE/Jxgw/IhkB02q8KEBqHjA3r4Dfp0mFlSFD4Tpl1guUd03ZcSGrjKEcRFzpuUD4HswZzjiDWEDo0qReCxXjws+JonJd+TiVJYxaoMi/lc3bu91WfSJ3Hoyew4o9HzEWGckNamEckVo4nusWV6l8q1RZpJjvnmUZoyblxe+R4zWWUdQhafNdfx2SKANudChRFklb+fhdsWR8ww4eHLBjOiYLNGw+N03hGtBNksb4uCLxrJgNIHrMwOzVtaCdfQo3NndOwXLIqs8n02XxvRddosT4euWV9/mlmpV9OaVO+Ayj4r2MTd/RFkevuGms//rcKlBNR78YY+EZNtm3rGNhOVwxrOAfX8DRany26o5OVUn75nyMrUvXEnYSQJCjQB0+6Dl3Oei6ZD961BnwM272omjCQ9ig/pfoXMpNMiC0SHtbsCuR/8ZmxKaX4ZfaPCp0+M8r/19jtli8RlvTt/qDYzxZRYLfOpUTUNVn1cYXZJ+99LEGpADc7PWIXatP5Z5Q+pvq2EOG6q9tiI0xUjUJPlC0WdJ3RfWrURyOn1n9bO+/u9W8Z5ShZI2pyDT7aDjFUgx3ASrEegdo6tvskqlSpgJXCTZWROU3QsWZ2HXXbdXolAYq9cU/6aPVk77xbwchrsJjvNhymNo46713bOvbQLXgqvhkCuXP3CLMP8sfruqy8p72fR738M30H5seyHmNUTuuR+UTQ+W9EZq/1goPZhmff57I5R+uvHP5wfP/vjpppOp1V5YI7ouccp5sRBgeaOy/Zd2mxE6eyBQA5zOoNw71axKu546AtxTEp+cDZbHh5eYN+gjiZXqLCTvjNeub5YiUkaSfTyZRE0xWZj3ZEbpJ6Cq8nOiIO7fbfFEqPcKW9lmEvNNec7tuHKlckiQdnnlaG3Au+QvIznsR8Cqbg4XOagGJBPVjfFVysUu8k+W5npUBimLH+6LH2LGl2Q4NToqJe701Is/prLwI6BUNc5rwy9Ffpiot5idW+S2RnuhUC2LA6PuUwoMQKcsJeGbBo1Lmds8gV0fihEMqMH6tCkMxR52qIxzJg4+uz7XOYWH1JZE2aKnbAd7hPR6H3mTq9fdJL17Ym6p+Vfp/wRG1V7YoTVHgie6Gy0c6jN3FLO2AZht/auJhUYOcY5K06mE27dcKUTYpAxoe/SdTgpaY+oQfC5iL6mBhs1ePxBjleynVHPbs5O/3jD8vPOc1OrLxw01avYPa+EQKpgVv18c1rWUmFg6N6R5207vqAD5Sbvd1Tp/EXrXk8TC++QA4X3QVQV3+cAoJoCid/nePRgijsOIBBV3fc5AKieQEzFEXvwai/eCvlhgT3EWiwWuAsAKPx/EAAgEAAgEAAgEAAgEAAgEAAgEAAgEAAgEAAABAIABAIABAIABAIABAIABAIABAJAHfhPgAEAek7EkD6DsgoAAAAASUVORK5CYII=";function Pl(i,o){if(!(typeof window>"u")&&typeof window.gtag=="function")try{window.gtag("event",i,o)}catch{}}const Je={formSubmit:(i,o)=>Pl("form_submit",{areas:i.join(","),region:o}),formSubmitFail:i=>Pl("form_submit_fail",{reason:i}),phoneClick:i=>Pl("phone_click",{source:i}),kakaoClick:i=>Pl("kakao_click",{source:i}),priceCalcUse:(i,o)=>Pl("price_calc_use",{space:i,house_type:o}),quoteSectionView:()=>Pl("quote_section_view")},Rm=[{label:"포트폴리오",href:"/portfolio"},{label:"시공범위",href:"/#scope"},{label:"FAQ",href:"/#faq"},{label:"견적문의",href:"/#quote"}],Dm=[{label:"줄눈시공 하는 이유",href:"/info/why-grout"},{label:"케라폭시 줄눈이란?",href:"/info/kerafoxy"},{label:"폴리우레아 줄눈이란?",href:"/info/polyurea"},{label:"케라폭시 가격 안내",href:"/info/kerafoxy-price"},{label:"케라폭시 제품 소개",href:"/info/kerafoxy-product"},{label:"폴리우레아 vs 케라폭시 비교",href:"/info/comparison"},{label:"줄눈 색상번호 도감",href:"/colors"}];function mt(){const[i,o]=v.useState(!1),[c,d]=v.useState(!1),[p,m]=v.useState(!1),[f,b]=v.useState(!1),g=v.useRef(null),x=v.useRef(!1),j=Vt(),N=Lt(),U=N.pathname==="/";v.useEffect(()=>{const H=()=>o(window.scrollY>60);return window.addEventListener("scroll",H),()=>window.removeEventListener("scroll",H)},[]),v.useEffect(()=>{const H=q=>{g.current&&!g.current.contains(q.target)&&m(!1)};return document.addEventListener("mousedown",H),()=>document.removeEventListener("mousedown",H)},[]),v.useEffect(()=>{if(!c)return;const H=window.scrollY,q=document.documentElement,Y=document.body,Q={htmlOverflow:q.style.overflow,bodyOverflow:Y.style.overflow,bodyPosition:Y.style.position,bodyTop:Y.style.top,bodyWidth:Y.style.width};return q.style.overflow="hidden",Y.style.overflow="hidden",Y.style.position="fixed",Y.style.top=`-${H}px`,Y.style.width="100%",()=>{q.style.overflow=Q.htmlOverflow,Y.style.overflow=Q.bodyOverflow,Y.style.position=Q.bodyPosition,Y.style.top=Q.bodyTop,Y.style.width=Q.bodyWidth,x.current?x.current=!1:window.scrollTo(0,H)}},[c]);const Z=(H,q)=>{if(H.metaKey||H.ctrlKey||H.shiftKey||H.altKey||H.button!==0)return;H.preventDefault(),x.current=!0,d(!1);const Y=q.indexOf("#"),Q=Y>=0?q.slice(Y):null,J=Y>=0?q.slice(0,Y)||"/":q;if(!Q){j(J);return}U&&J==="/"?setTimeout(()=>{const $=document.querySelector(Q);$&&$.scrollIntoView({behavior:"smooth"})},0):(j(J),setTimeout(()=>{const $=document.querySelector(Q);$&&$.scrollIntoView({behavior:"smooth"})},300))},S=i||!U,V=S?"text-stone-700 hover:text-[var(--accent)]":"text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] hover:text-white",L=S?"text-stone-900":"text-white";return l.jsxs("nav",{className:`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${S?"bg-white shadow-sm":"bg-transparent"}`,children:[l.jsxs("div",{className:"px-5 md:px-12 lg:px-20 h-12 md:h-auto md:py-4 flex items-center transition-all duration-300",children:[l.jsx("div",{className:"flex-1",children:l.jsx(pe,{to:"/",className:"flex items-center gap-3 cursor-pointer",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:l.jsx("img",{src:S?Pb:jh,alt:"디테일라인 - 서울·경기 줄눈시공 전문",className:"h-10 md:h-12 w-auto object-contain transition-opacity duration-300"})})}),l.jsx("div",{className:"flex-1 hidden md:flex justify-center",children:l.jsxs("ul",{className:"flex items-center gap-8",children:[Rm.map(H=>l.jsx("li",{children:l.jsx("a",{href:H.href,onClick:q=>Z(q,H.href),className:`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${V}`,children:H.label})},H.href)),l.jsxs("li",{ref:g,className:"relative",children:[l.jsxs("button",{onClick:()=>m(!p),className:`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1 ${N.pathname.startsWith("/info")?L:V}`,children:["줄눈 정보",l.jsx("i",{className:`ri-arrow-down-s-line text-lg transition-transform ${p?"rotate-180":""}`})]}),p&&l.jsx("div",{className:"absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-2xl overflow-hidden w-56",style:{boxShadow:"0 4px 24px 0 rgba(0,0,0,0.10)"},children:l.jsx("ul",{className:"py-2",children:Dm.map(H=>l.jsx("li",{children:l.jsx(pe,{to:H.href,onClick:()=>m(!1),className:"block px-5 py-3 text-sm text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer",children:H.label})},H.href))})})]})]})}),l.jsx("div",{className:"flex-1 hidden md:flex items-center justify-end gap-4",children:l.jsxs("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("navbar"),className:`flex items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${S?"bg-[var(--accent)] text-white px-5 py-2.5 rounded-full hover:bg-[var(--accent-deep)]":"bg-white/10 text-white px-5 py-2.5 rounded-full border border-white/30 hover:bg-white/20 backdrop-blur-sm"}`,children:[l.jsx("i",{className:"ri-phone-line text-sm"}),"010-8005-6674"]})}),l.jsx("button",{className:`md:hidden w-8 h-8 flex items-center justify-center cursor-pointer ml-auto ${S?"text-stone-800":"text-white"}`,onClick:()=>d(!c),children:l.jsx("i",{className:`text-xl ${c?"ri-close-line":"ri-menu-line"}`})})]}),l.jsxs(l.Fragment,{children:[l.jsx("div",{className:`fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300 ${c?"opacity-100 pointer-events-auto":"opacity-0 pointer-events-none"}`,onClick:()=>d(!1)}),l.jsxs("div",{className:`fixed top-0 right-0 h-screen w-4/6 bg-stone-100 z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto md:hidden ${c?"translate-x-0":"translate-x-full"}`,children:[l.jsx("div",{className:"sticky top-0 bg-white h-12 px-5 flex items-center justify-end border-b border-stone-300",children:l.jsx("button",{onClick:()=>d(!1),className:"text-stone-700 hover:text-stone-900 cursor-pointer",children:l.jsx("i",{className:"ri-close-line text-2xl"})})}),l.jsxs("div",{className:"px-6 py-4",children:[l.jsxs("ul",{className:"space-y-3",children:[Rm.map(H=>l.jsx("li",{children:l.jsx("a",{href:H.href,onClick:q=>Z(q,H.href),className:"block w-full border-b border-stone-200 pb-4 text-left text-sm font-medium text-stone-600 hover:text-[var(--accent)] cursor-pointer transition-colors",children:H.label})},H.href)),l.jsxs("li",{children:[l.jsxs("div",{className:"flex flex-row w-full text-sm font-medium text-stone-600 mb-4 items-center justify-between",children:["줄눈 정보",l.jsx("i",{className:"ri-arrow-down-s-line text-xl"})]}),l.jsx("ul",{className:"space-y-4 pl-3 border-stone-100",children:Dm.map(H=>l.jsx("li",{children:l.jsx(pe,{to:H.href,onClick:()=>{x.current=!0,d(!1)},className:"text-sm font-medium text-stone-400 hover:text-[var(--accent)] cursor-pointer transition-colors block",children:H.label})},H.href))})]})]}),l.jsxs("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("navbar"),className:"call-bg mt-8 flex items-center justify-center gap-2 px-6 py-3 bg-[var(--accent)] text-white text-sm font-semibold rounded-full hover:bg-[var(--accent-deep)] transition-colors cursor-pointer w-full",children:[l.jsx("i",{className:"ri-phone-line"}),"010-8005-6674"]}),l.jsx("p",{className:"text-center text-xs text-stone-500 mt-3",children:"번호를 누르면 전화 연결 됩니다."})]})]})]})]})}const Fb=[{label:"포트폴리오",href:"/portfolio"},{label:"색상 도감",href:"/colors"},{label:"시공범위",href:"/#scope"},{label:"FAQ",href:"/#faq"},{label:"견적문의",href:"/#quote"}],Ib=["화장실 줄눈","주방 줄눈","베란다 줄눈","현관 줄눈","수영장 줄눈","목욕탕 줄눈"];function ht(){const i=Vt(),c=Lt().pathname==="/",[d,p]=v.useState(!1),m=(f,b)=>{if(f.metaKey||f.ctrlKey||f.shiftKey||f.altKey||f.button!==0)return;f.preventDefault();const g=b.indexOf("#"),x=g>=0?b.slice(g):null,j=g>=0?b.slice(0,g)||"/":b;if(!x){i(j);return}if(c&&j==="/"){const N=document.querySelector(x);N&&N.scrollIntoView({behavior:"smooth"})}else i(j),setTimeout(()=>{const N=document.querySelector(x);N&&N.scrollIntoView({behavior:"smooth"})},300)};return l.jsx("footer",{className:"bg-[var(--dark)] mx-2 overflow-hidden",children:l.jsxs("div",{className:"px-6 md:px-12 lg:px-16 pt-10 pb-8",children:[l.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-6 md:mb-12",children:[l.jsxs("div",{className:"lg:col-span-1",children:[l.jsx("img",{src:jh,alt:"디테일라인 - 서울·경기 줄눈시공 전문",className:"h-10 w-auto object-contain mb-4"}),l.jsxs("p",{className:"text-stone-400 text-sm leading-relaxed mb-5",children:["집요함이 만들어 내는 완벽함, 디테일라인",l.jsx("br",{}),"완벽한 마감을 약속드립니다."]}),l.jsxs("div",{className:"space-y-2",children:[l.jsxs("div",{className:"flex items-center gap-2 text-stone-400 text-sm",children:[l.jsx("i",{className:"ri-phone-line text-stone-500"}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("footer"),className:"hover:text-white transition-colors cursor-pointer",children:"010-8005-6674"})]}),l.jsxs("div",{className:"flex items-center gap-2 text-stone-400 text-sm",children:[l.jsx("i",{className:"ri-map-pin-line text-stone-500"}),l.jsx("span",{children:"서울 서초구 본마을4길 11 1층 104호"})]}),l.jsxs("div",{className:"flex items-center gap-2 text-stone-400 text-sm",children:[l.jsx("i",{className:"ri-time-line text-stone-500"}),l.jsx("span",{children:"평일 09:00 – 18:00"})]})]})]}),l.jsxs("div",{className:"hidden md:block",children:[l.jsx("h4",{className:"text-white font-bold text-sm mb-5",children:"빠른 링크"}),l.jsx("ul",{className:"space-y-3",children:Fb.map(f=>l.jsx("li",{children:l.jsx("a",{href:f.href,onClick:b=>m(b,f.href),className:"text-stone-400 text-sm hover:text-white transition-colors cursor-pointer",children:f.label})},f.href))})]}),l.jsxs("div",{className:"hidden md:block",children:[l.jsx("h4",{className:"text-white font-bold text-sm mb-5",children:"시공 서비스"}),l.jsx("ul",{className:"space-y-3",children:Ib.map(f=>l.jsx("li",{children:l.jsx("span",{className:"text-stone-400 text-sm",children:f})},f))})]}),l.jsxs("div",{className:"hidden md:block",children:[l.jsx("h4",{className:"text-white font-bold text-sm mb-5",children:"소셜 미디어"}),l.jsx("div",{className:"space-y-3",children:[{icon:"ri-instagram-line",label:"Instagram",href:"https://www.instagram.com"},{icon:"ri-kakao-talk-fill",label:"KakaoTalk",href:"https://pf.kakao.com"}].map(f=>l.jsxs("a",{href:f.href,target:"_blank",rel:"nofollow noreferrer",className:"flex items-center gap-3 text-stone-400 text-sm hover:text-white transition-colors cursor-pointer",children:[l.jsx("div",{className:"w-8 h-8 flex items-center justify-center bg-white/10 rounded-sm",children:l.jsx("i",{className:`${f.icon} text-sm`})}),f.label]},f.label))})]})]}),l.jsxs("div",{className:"border-t border-stone-700 pt-6 pb-6 mb-2",children:[l.jsx("h4",{className:"text-white font-bold text-sm mb-3",children:"출장 시공 안내"}),l.jsxs("p",{className:"text-stone-400 text-sm leading-relaxed mb-4",children:["디테일라인은 서울·경기·인천 전 지역 출장 시공이 가능합니다.",l.jsx("br",{}),"그 외 지역은 출장비 협의 후 진행됩니다."]}),l.jsxs("button",{type:"button",onClick:()=>p(!d),"aria-expanded":d,"aria-controls":"footer-regions-list",className:"text-stone-500 text-[11px] tracking-wider uppercase flex items-center gap-1.5 hover:text-stone-300 transition-colors cursor-pointer",children:["자주 시공한 지역",l.jsx("i",{className:`ri-arrow-down-s-line text-sm transition-transform duration-300 ${d?"rotate-180":""}`})]}),l.jsx("div",{id:"footer-regions-list",className:`overflow-hidden transition-all duration-300 ease-in-out ${d?"max-h-96 mt-3 opacity-100":"max-h-0 mt-0 opacity-0"}`,children:l.jsxs("div",{className:"text-stone-400 text-xs leading-relaxed space-y-1.5 pb-1",children:[l.jsxs("p",{children:[l.jsx("span",{className:"text-stone-300 font-medium mr-2",children:"서울"}),"강남구 · 서초구 · 송파구 · 강동구 · 성동구 · 마포구 · 용산구 · 양천구 · 영등포구 · 종로구"]}),l.jsxs("p",{children:[l.jsx("span",{className:"text-stone-300 font-medium mr-2",children:"경기"}),"성남시 분당구 · 수지구 · 하남시 · 과천시 · 광명시 · 고양시 · 일산 · 용인시"]}),l.jsxs("p",{children:[l.jsx("span",{className:"text-stone-300 font-medium mr-2",children:"인천"}),"송도 · 연수구 · 남동구"]})]})})]}),l.jsx("div",{className:"border-t border-stone-700 pt-6",children:l.jsxs("div",{className:"flex flex-col md:flex-row md:items-center md:justify-between gap-3",children:[l.jsx("p",{className:"text-stone-500 text-xs",children:"© 2026 디테일라인 줄눈시공 전문. All rights reserved."}),l.jsxs("div",{className:"flex items-center gap-4",children:[l.jsx(pe,{to:"/privacy",className:"text-stone-500 text-xs hover:text-white transition-colors cursor-pointer",children:"개인정보처리방침"}),l.jsx("span",{className:"text-stone-600 text-xs",children:"사업자등록번호: 609-33-19473"})]})]})})]})})}const ev="https://pf.kakao.com/_TsIAE";function mi(){const[i,o]=v.useState(!1);return v.useEffect(()=>{const c=()=>{o(window.scrollY>window.innerHeight*.6)};return c(),window.addEventListener("scroll",c,{passive:!0}),()=>window.removeEventListener("scroll",c)},[]),l.jsxs("div",{className:`md:hidden fixed bottom-5 right-4 z-40 flex flex-col gap-3 transition-all duration-300 ${i?"opacity-100 translate-y-0":"opacity-0 translate-y-4 pointer-events-none"}`,"aria-hidden":!i,children:[l.jsx("a",{href:ev,target:"_blank",rel:"noopener noreferrer",onClick:()=>Je.kakaoClick("floating"),className:"w-14 h-14 flex items-center justify-center rounded-full bg-[#FEE500] text-[#191600] shadow-lg active:scale-95 transition-transform","aria-label":"카카오톡 상담",children:l.jsx("i",{className:"ri-kakao-talk-fill text-2xl"})}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("floating"),className:"w-14 h-14 flex items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg active:scale-95 transition-transform","aria-label":"전화 상담",children:l.jsx("i",{className:"ri-phone-fill text-2xl"})})]})}const st={eyebrow:"오직 줄눈, 6년간 한 길",headlineL1:"손끝이 남기는",headlineAccent:"줄눈시공",headlineTail:"",headlineL3:"디테일라인",subL1:"시공 전, 후 사진으로 먼저 확인하고 결정하세요.",subL2:"무료 견적은 24시간 실시간 답변 드립니다.",ctaPrimary:"실시간 무료 견적 상담",ctaSecondary:"시공 포트폴리오 →",captionTag:"KERAPOXY",captionMeta:"프리미엄 줄눈 시공",signatureMeta:"모든 주거공간, 상업공간 시공 가능",footerItems:["2,000세대 이상 시공 경력","하루 한집 시공","5년 무상 AS"],scrollLabel:"SCROLL",srHeading:"서울·경기·인천 줄눈시공 전문 디테일라인 — 화장실·욕실·베란다·현관 케라폭시·폴리우레아 줄눈시공"};function Mm(i){const o=document.querySelector(i);o&&o.scrollIntoView({behavior:"smooth"})}function tv(){return l.jsxs("section",{className:"hero-b-wrap","aria-label":"히어로",children:[l.jsx("div",{className:"tile-floor","aria-hidden":"true",children:l.jsx("div",{className:"tile-floor__plane",children:l.jsx("div",{className:"tile-floor__shine"})})}),l.jsx("div",{className:"hero-b__tint","aria-hidden":"true"}),l.jsx("div",{className:"hero-b__vignette","aria-hidden":"true"}),l.jsx("div",{className:"hero-b__glow","aria-hidden":"true"}),l.jsx("div",{className:"hero-b__grain","aria-hidden":"true"}),l.jsx("div",{className:"hero-b__padded",children:l.jsxs("div",{className:"hero-b",children:[l.jsx("h2",{className:"sr-only",children:st.srHeading}),l.jsxs("div",{className:"hero-b__lead",children:[l.jsxs("div",{className:"hero-b__eyebrow",children:[l.jsx("span",{className:"hero-b__eyebrow-line","aria-hidden":"true"}),l.jsx("span",{children:st.eyebrow})]}),l.jsxs("h1",{className:"hero-b__headline",children:[st.headlineL1,l.jsx("br",{}),l.jsx("em",{children:st.headlineAccent}),st.headlineTail,l.jsx("br",{}),st.headlineL3]}),l.jsxs("p",{className:"hero-b__sub",children:[st.subL1,l.jsx("br",{}),st.subL2]}),l.jsxs("div",{className:"hero-b__cta-row",children:[l.jsxs("button",{type:"button",className:"hero-b__btn",onClick:()=>Mm("#quote"),children:[st.ctaPrimary,l.jsx("span",{className:"hero-b__btn-arrow","aria-hidden":"true",children:"→"})]}),l.jsx("button",{type:"button",className:"hero-b__btn-link",onClick:()=>Mm("#portfolio"),children:st.ctaSecondary})]})]}),l.jsxs("div",{className:"hero-b__caption",children:[l.jsxs("div",{className:"hero-b__caption-row",children:[l.jsx("span",{className:"hero-b__caption-dot","aria-hidden":"true"}),l.jsx("span",{className:"hero-b__caption-after",children:st.captionTag})]}),l.jsx("div",{className:"hero-b__caption-meta",children:st.captionMeta})]}),l.jsx("div",{className:"hero-b__signature",children:l.jsx("div",{className:"hero-b__signature-meta",children:st.signatureMeta})}),l.jsxs("div",{className:"hero-b__footer-meta",children:[l.jsx("ul",{className:"hero-b__footer-items",children:st.footerItems.map(i=>l.jsx("li",{children:i},i))}),l.jsxs("div",{className:"hero-b__scroll","aria-hidden":"true",children:[l.jsx("span",{children:st.scrollLabel}),l.jsx("span",{className:"hero-b__scroll-bar"})]})]})]})})]})}const oi={all:"all",itemOne:"itemOne",itemTwo:"itemTwo"},qe={rawPosition:"--rcs-raw-position",currentPosition:"--rcs-current-position",boundsPadding:"--rcs-bounds-padding",handleColor:"--rcs-handle-color"},Us={capture:!1,passive:!0},Ws={capture:!0,passive:!1};let ai=(function(i){return i.ARROW_LEFT="ArrowLeft",i.ARROW_RIGHT="ArrowRight",i.ARROW_UP="ArrowUp",i.ARROW_DOWN="ArrowDown",i})({});const Ps=(i,o,c,d)=>{let p=v.useRef(void 0);v.useEffect(()=>{p.current=o},[o]),v.useEffect(()=>{if(!c?.addEventListener)return;let m=f=>p.current?.(f);return c.addEventListener(i,m,d),()=>{c.removeEventListener(i,m,d)}},[i,c,d])},Nh=v.createContext(null),av=({children:i,...o})=>l.jsx(Nh.Provider,{value:o,children:i}),ar=()=>{let i=v.useContext(Nh);if(!i)throw Error("useReactCompareSliderContext must be used within the Provider component");return i},Om=({flip:i})=>{let o={width:"0.85rem",height:"0.85rem",clipPath:"polygon(100% 0%, 100% 100%, 30% 50%)",rotate:i?"180deg":"0deg",outline:`0.5rem solid var(${qe.handleColor})`,outlineOffset:"-0.5rem"};return l.jsx("div",{"aria-hidden":"true",className:"__rcs-handle-arrow",style:o})},lv=({className:i="__rcs-handle-root",buttonStyle:o,linesStyle:c,style:d,...p})=>{let{disabled:m,portrait:f}=ar(),b={boxSizing:"border-box",position:"relative",display:"inline-flex",flexDirection:f?"row":"column",placeItems:"center",width:f?"100%":void 0,height:f?void 0:"100%",cursor:m?"not-allowed":f?"ns-resize":"ew-resize",pointerEvents:"none",[qe.handleColor]:"rgba(255, 255, 255, 1)",...d},g={flexGrow:1,height:f?2:"100%",width:f?"100%":2,outline:`1px solid var(${qe.handleColor})`,outlineOffset:-1,pointerEvents:"auto",boxShadow:"0 0 4px rgba(0,0,0,.5)",...c},x={direction:"ltr",display:"grid",gridAutoFlow:"column",gap:"0.5rem",placeContent:"center",flexShrink:0,width:"3.5rem",height:"3.5rem",borderRadius:"50%",border:`2px solid var(${qe.handleColor})`,color:"inherit",pointerEvents:"auto",backdropFilter:"blur(0.5rem)",WebkitBackdropFilter:"blur(0.5rem)",backgroundColor:"rgba(0, 0, 0, 0.125)",boxShadow:"0 0 4px rgba(0,0,0,.35)",transform:f?"rotate(90deg)":void 0,...o};return l.jsxs("div",{"data-rcs":"handle",...p,className:i,style:b,children:[l.jsx("div",{className:"__rcs-handle-line",style:g}),l.jsxs("div",{className:"__rcs-handle-button",style:x,children:[l.jsx(Om,{}),l.jsx(Om,{flip:!0})]}),l.jsx("div",{className:"__rcs-handle-line",style:g})]})},nv=({display:i="block",width:o="100%",height:c="100%",maxWidth:d="100%",boxSizing:p="border-box",objectFit:m="cover",objectPosition:f="center center",...b}={})=>({display:i,width:o,height:c,maxWidth:d,boxSizing:p,objectFit:m,objectPosition:f,...b}),_m=({alt:i,style:o,...c})=>{let d=nv(o);return l.jsx("img",{"data-rcs":"image",...c,alt:i,style:d})},iv=({style:i,...o})=>{let{disabled:c,portrait:d,position:p,handleRootRef:m,onHandleRootClick:f,onHandleRootKeyDown:b}=ar(),g={WebkitAppearance:"none",MozAppearance:"none",WebkitTapHighlightColor:"transparent",boxSizing:"border-box",position:"absolute",display:"flex",flexDirection:d?"row":"column",placeItems:"center",contain:"layout",top:d?"-50%":void 0,left:d?void 0:"-50%",width:"100%",height:"100%",background:"none",border:0,padding:0,pointerEvents:"none",appearance:"none",outline:0,zIndex:1,translate:d?`0 var(${qe.currentPosition}) 0`:`var(${qe.currentPosition}) 0 0`,backfaceVisibility:"hidden",willChange:"translate",...i};return Ps("keydown",b,m.current,Ws),Ps("click",f,m.current,Ws),l.jsx("div",{ref:m,tabIndex:0,"aria-label":"Click and drag or focus and use arrow keys to change the position of the slider","aria-orientation":d?"vertical":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":p.current,"aria-disabled":c,"data-rcs":"handle-root",role:"slider",style:g,...o})},sv=({itemClip:i,portrait:o})=>i===oi.itemOne?o?`inset(0px 0px calc(100% - var(${qe.currentPosition})) 0px)`:`inset(0px calc(100% - var(${qe.currentPosition})) 0px 0px)`:i===oi.itemTwo?o?`inset(var(${qe.currentPosition}) 0px 0px 0px)`:`inset(0px 0px 0px var(${qe.currentPosition}))`:"none",Um=({item:i,style:o,...c})=>{let{clip:d,portrait:p}=ar(),m={KhtmlUserSelect:"none",MozUserSelect:"none",WebkitUserSelect:"none",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",gridArea:"1 / 1",maxWidth:"100%",overflow:"hidden",clipPath:sv({itemClip:d===oi.all||d===i?i:void 0,portrait:p}),boxSizing:"border-box",transform:"translateZ(0)",userSelect:"none",zIndex:i===oi.itemOne?1:void 0,willChange:"clip-path",...o};return l.jsx("div",{"data-rcs":"item","data-rcs-item":i,...c,style:m})},rv=`clamp(var(${qe.boundsPadding}), var(${qe.rawPosition}) - var(${qe.boundsPadding}) + var(${qe.boundsPadding}), calc(100% - var(${qe.boundsPadding})))`,cv=({style:i,...o})=>{let{browsingContext:c,boundsPadding:d,changePositionOnHover:p,clip:m,isDragging:f,portrait:b,position:g,onTouchEnd:x,onPointerDown:j,onPointerMove:N,onPointerUp:U,interactiveTarget:Z,rootRef:S,transition:V,canTransition:L}=ar(),H={position:"relative",boxSizing:"border-box",display:"grid",maxWidth:"100%",maxHeight:"100%",overflow:"hidden",cursor:f?b?"ns-resize":"ew-resize":void 0,touchAction:"pan-y",userSelect:"none",KhtmlUserSelect:"none",msUserSelect:"none",MozUserSelect:"none",WebkitUserSelect:"none",transition:L&&V?`${qe.rawPosition} ${V}`:"none",[qe.rawPosition]:`${g.current}%`,[qe.boundsPadding]:d,[qe.currentPosition]:rv,...i};return Ps("touchend",x,Z,Ws),Ps("pointerdown",j,Z,Ws),v.useEffect(()=>{let q=S.current,Y=Q=>{f||U(Q)};return p&&(q.addEventListener("pointermove",N,Us),q.addEventListener("pointerleave",Y,Us)),()=>{q.removeEventListener("pointermove",N),q.removeEventListener("pointerleave",Y)}},[p,N,U,f,S]),v.useEffect(()=>{if(f)return c.addEventListener("pointermove",N,Us),c.addEventListener("pointerup",U,Us),()=>{c?.removeEventListener("pointermove",N),c?.removeEventListener("pointerup",U)}},[N,U,f,c]),l.jsx("div",{ref:S,style:H,"data-rcs":"root","data-rcs-clip":m,...o})};(()=>{try{typeof CSS<"u"&&CSS.registerProperty({name:qe.rawPosition,syntax:"<percentage>",inherits:!0,initialValue:"50%"})}catch(i){console.debug("[react-compare-slider] register CSS property:",i)}})();const ov=()=>globalThis.matchMedia?.("(prefers-reduced-motion: no-preference)")?.matches?"0.15s ease-out":"none",dv=()=>!!globalThis.matchMedia?.("(pointer: coarse)")?.matches,uv=({boundsPadding:i="0px",browsingContext:o=globalThis,changePositionOnHover:c=!1,clip:d=oi.all,defaultPosition:p=50,disabled:m=!1,keyboardIncrement:f="5%",onlyHandleDraggable:b=dv(),onPositionChange:g,portrait:x=!1,transition:j=ov()}={})=>{let N=v.useRef(null),U=v.useRef(null),Z=v.useRef(p),[S,V]=v.useState(!1),[L,H]=v.useState(!0),[q,Y]=v.useState(null),Q=v.useCallback(P=>{let se=Math.min(Math.max(P,0),100);N.current?.style.setProperty(qe.rawPosition,`${se}%`),U.current?.setAttribute("aria-valuenow",`${Math.round(se)}`),Z.current=se,g?.(se)},[g]),J=v.useCallback(function({x:P,y:se}){let{width:Ue,height:we,top:R,left:K}=N.current.getBoundingClientRect();Ue===0||we===0||Q((x?se-R-o.scrollY:P-K-o.scrollX)/(x?we:Ue)*100)},[o,x,Q]),$=v.useCallback(P=>{P.preventDefault(),!(m||P.button!==0)&&(J({x:P.pageX,y:P.pageY}),V(!0),H(!0))},[m,J]),I=v.useCallback(function(P){H(!1),J({x:P.pageX,y:P.pageY})},[J]),ke=v.useCallback(P=>{V(!1),H(!0)},[]),B=v.useCallback(P=>{V(!1),H(!0)},[]),ne=v.useCallback(P=>{P.preventDefault(),P.currentTarget?.focus()},[]),ie=v.useCallback(P=>{if(!Object.values(ai).includes(P.key))return;P.preventDefault(),H(!0);let se=typeof f=="string"?Number.parseFloat(f):f/N.current?.getBoundingClientRect().width*100;Q((x?P.key===ai.ARROW_LEFT||P.key===ai.ARROW_DOWN:P.key===ai.ARROW_RIGHT||P.key===ai.ARROW_UP)?Z.current+se:Z.current-se)},[f,x,Q]);return v.useLayoutEffect(()=>{Y(b?U.current:N.current)},[b]),v.useEffect(()=>{Q(p)},[p,Q]),{boundsPadding:i,browsingContext:o,changePositionOnHover:c,clip:d,defaultPosition:p,disabled:m,keyboardIncrement:f,onlyHandleDraggable:b,portrait:x,transition:j,onHandleRootKeyDown:ie,onPointerDown:$,onPointerMove:I,onPointerUp:ke,onTouchEnd:B,onHandleRootClick:ne,canTransition:L,isDragging:S,position:Z,setPosition:Q,setPositionFromBounds:J,rootRef:N,handleRootRef:U,interactiveTarget:q}},pv=({boundsPadding:i,browsingContext:o,changePositionOnHover:c,clip:d,defaultPosition:p,disabled:m,handle:f,itemOne:b,itemTwo:g,keyboardIncrement:x,onPositionChange:j,onlyHandleDraggable:N,portrait:U,transition:Z,...S})=>l.jsx(av,{...uv({boundsPadding:i,browsingContext:o,changePositionOnHover:c,clip:d,defaultPosition:p,disabled:m,keyboardIncrement:x,onPositionChange:j,onlyHandleDraggable:N,portrait:U,transition:Z}),children:l.jsxs(cv,{...S,children:[l.jsx(Um,{item:"itemOne",children:b}),l.jsx(Um,{item:"itemTwo",children:g}),l.jsx(iv,{children:f||l.jsx(lv,{})})]})}),lr=["화장실","욕실","베란다","현관","거실","주방","세탁실","수영장","목욕탕"],fv=["서울","경기","인천","기타"],mv=["케라폭시","폴리우레아","실리콘"],ln=[{slug:"seoul-yangcheon-mokdong-daerim-bathroom-34py",apartment:"목동대림아파트",region:"서울",district:"양천구",area:34,space:"화장실",spaceDetail:"바닥 + 샤워공간 벽",material:"케라폭시",duration:"1일",date:"2024-08-15",asPeriod:"5년",images:[{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_01.jpg",alt:"서울 양천구 목동대림아파트 화장실 줄눈시공 시공 전 — 체크무늬 타일 바닥",type:"before"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_02.jpg",alt:"목동대림아파트 화장실 줄눈 변색·곰팡이 시공 전 상태",type:"before"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_03.jpg",alt:"목동대림아파트 화장실 샤워공간 줄눈 시공 전 상태",type:"before"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_04.jpg",alt:"목동대림아파트 화장실 코너 줄눈 시공 전 디테일",type:"before"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after-main.jpg",alt:"서울 양천구 목동대림아파트 화장실 케라폭시 줄눈시공 시공 후 대표",type:"after-main"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_01.jpg",alt:"목동대림아파트 화장실 바닥 케라폭시 줄눈 디테일",type:"after"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_02.jpg",alt:"목동대림아파트 화장실 샤워공간 벽 케라폭시 줄눈 마감",type:"after"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_03.jpg",alt:"목동대림아파트 화장실 코너 케라폭시 줄눈 마감",type:"after"},{src:"/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_04.jpg",alt:"목동대림아파트 화장실 줄눈선 균일 마감 디테일",type:"after"}],title:"목동대림아파트 화장실 케라폭시 줄눈시공 사례 | 디테일라인",description:"서울 양천구 목동 대림아파트 화장실 케라폭시 줄눈시공 사례. 바닥 + 샤워공간 벽 시공, 체크무늬 타일 패턴 살리는 균일한 줄눈 마감. 시공 후 5년 무상 A/S.",excerpt:"베이지·화이트 체크무늬 타일 화장실의 줄눈을 케라폭시로 정리한 사례.",body:{beforeText:"서울 양천구 목동 대림아파트 화장실은 베이지와 화이트의 체크무늬 타일로 마감되어 있었습니다. 사용 연한이 누적되며 줄눈선이 누렇게 변색되고 샤워공간 주변과 코너 부분에는 곰팡이가 자리잡아 일반 세제로는 회복이 어려운 상태였습니다. 타일 자체의 손상은 없어 리모델링 대신 줄눈만 교체하여 위생과 미관을 회복하길 원하셨습니다.",afterText:"바닥 전체와 샤워공간 벽에 케라폭시 줄눈을 시공해 줄눈선을 균일하게 정리했습니다. 화이트와 베이지 타일 사이의 줄눈이 깨끗하게 살아나면서 체크무늬 패턴이 더 또렷하게 표현되었고, 샤워공간의 위생 환경도 함께 회복되었습니다. 케라폭시의 항균 성분으로 향후 5~10년간 곰팡이 재발 걱정 없이 유지가 가능합니다. 시공 후 4일이 지나면 정상 사용이 가능하며, 디테일라인은 시공 후 5년 무상 A/S를 보장합니다."},createdAt:"2024-08-15T00:00:00.000Z"},{slug:"seoul-gangdong-heritage-xi-bathroom-33py",apartment:"강동헤리티지자이",region:"서울",district:"강동구",area:33,space:"화장실",spaceDetail:"전체",material:"케라폭시",extraSpaces:[{space:"현관",material:"폴리우레아"},{space:"베란다",material:"폴리우레아"},{space:"세탁실",material:"폴리우레아"}],duration:"1일",date:"2024-06-29",asPeriod:"케라폭시 5년 · 폴리우레아 1년",images:[{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_01.jpg",alt:"서울 강동구 강동헤리티지자이 화장실 줄눈시공 시공 전",type:"before"},{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_02.jpg",alt:"강동헤리티지자이 화장실 줄눈 변색·곰팡이 상태",type:"before"},{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_03.jpg",alt:"강동헤리티지자이 현관·베란다 줄눈 시공 전 상태",type:"before"},{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_01.jpg",alt:"서울 강동구 강동헤리티지자이 화장실 케라폭시 줄눈시공 시공 후 대표",type:"after"},{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_02.jpg",alt:"강동헤리티지자이 화장실 케라폭시 줄눈 디테일",type:"after"},{src:"/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_03.jpg",alt:"강동헤리티지자이 현관·베란다·세탁실 폴리우레아 줄눈 마감",type:"after"}],title:"강동헤리티지자이 화장실·현관·베란다·세탁실 줄눈시공 사례 | 디테일라인",description:"서울 강동구 강동헤리티지자이 화장실 케라폭시 + 현관·베란다·세탁실 폴리우레아 줄눈시공 사례. 공간별 맞춤 자재 통합 시공, 시공 후 케라폭시 5년 · 폴리우레아 1년 무상 A/S.",excerpt:"화장실은 케라폭시, 현관·베란다·세탁실은 폴리우레아로 한 번에 정리한 통합 시공 사례.",body:{beforeText:"서울 강동구 강동헤리티지자이의 화장실은 사용 연한이 누적되며 줄눈선이 변색되고 코너 부분에 곰팡이가 발생한 상태였습니다. 더불어 현관·베란다·세탁실 등 외부 공간의 줄눈도 균열과 들뜸이 진행 중이었습니다. 고객께서는 공간별로 따로 의뢰하지 않고 한 번에 통합 시공으로 정리하기를 원하셨습니다.",afterText:"화장실은 내수성·항균 성능이 강한 케라폭시로 시공해 위생 환경을 회복하고, 현관·베란다·세탁실 등 외부 공간은 자외선·온도 변화에 강하면서도 가성비가 좋은 폴리우레아로 시공했습니다. 공간 특성에 맞춰 자재를 다르게 적용함으로써 내구성과 비용의 균형을 모두 잡았습니다. 케라폭시는 시공 후 4일이 지나면 정상 사용이 가능하며(경보행 24시간), 디테일라인은 케라폭시 5년·폴리우레아 1년 무상 A/S를 보장합니다."},createdAt:"2024-06-29T00:00:00.000Z"},{slug:"gyeonggi-suwon-hanil-town-bathroom-32py",apartment:"한일타운아파트",region:"경기",district:"수원시 장안구",area:32,space:"화장실",spaceDetail:"전체",material:"케라폭시",duration:"1일",date:"2024-04-07",asPeriod:"5년",images:[{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_01.jpg",alt:"경기 수원시 장안구 한일타운아파트 화장실 줄눈시공 시공 전",type:"before"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_02.jpg",alt:"한일타운아파트 화장실 줄눈 변색 상태",type:"before"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_03.jpg",alt:"한일타운아파트 화장실 코너 줄눈 시공 전 디테일",type:"before"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_04.jpg",alt:"한일타운아파트 화장실 샤워공간 줄눈 시공 전 상태",type:"before"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_05.jpg",alt:"한일타운아파트 화장실 바닥 줄눈 시공 전 상태",type:"before"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_01.jpg",alt:"경기 수원시 장안구 한일타운아파트 화장실 케라폭시 줄눈시공 시공 후 대표",type:"after"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_02.jpg",alt:"한일타운아파트 화장실 케라폭시 줄눈 디테일",type:"after"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_03.jpg",alt:"한일타운아파트 화장실 케라폭시 줄눈 코너 마감",type:"after"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_04.jpg",alt:"한일타운아파트 화장실 케라폭시 줄눈 샤워공간 마감",type:"after"},{src:"/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_05.jpg",alt:"한일타운아파트 화장실 케라폭시 줄눈 균일 마감 디테일",type:"after"}],title:"수원 한일타운아파트 화장실 케라폭시 줄눈시공 사례 | 디테일라인",description:"경기 수원시 장안구 한일타운아파트 화장실 케라폭시 줄눈시공 사례. 변색·곰팡이 해결, 시공 후 5년 무상 A/S.",excerpt:"한일타운아파트 화장실 줄눈을 케라폭시로 새것처럼 정리한 사례.",body:{beforeText:"경기 수원시 장안구 한일타운아파트 화장실은 사용 연한이 쌓이며 줄눈선이 누렇게 변색되고 코너와 샤워공간 주변에는 곰팡이가 자리잡아 일반 세제로 회복이 어려운 상태였습니다. 타일 자체의 손상은 없어 리모델링 대신 줄눈만 교체하여 위생과 미관을 한 번에 회복하기로 했습니다.",afterText:"화장실 전체에 케라폭시 줄눈을 시공해 균일한 줄눈선을 만들었습니다. 케라폭시의 강한 내수성과 항균 성분으로 향후 5~10년간 곰팡이 재발 걱정 없이 위생 유지가 가능하며, 청소 한 번으로 새것처럼 회복됩니다. 시공 후 4일이 지나면 정상 사용이 가능하고, 디테일라인은 시공 후 5년 무상 A/S를 보장합니다."},createdAt:"2024-04-07T00:00:00.000Z"},{slug:"seoul-songpa-helio-city-bathroom-39py",apartment:"송파 헬리오시티",region:"서울",district:"송파구",area:39,space:"화장실",spaceDetail:"바닥",material:"케라폭시",extraSpaces:[{space:"주방",material:"실리콘"},{space:"현관",material:"폴리우레아"}],duration:"1일",date:"2024-04-07",asPeriod:"케라폭시 5년 · 폴리우레아 1년",images:[{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_01.jpg",alt:"서울 송파구 헬리오시티 화장실 바닥 줄눈시공 시공 전",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_02.jpg",alt:"헬리오시티 화장실 바닥 줄눈 변색 상태",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_03.jpg",alt:"헬리오시티 주방 실리콘 코킹 시공 전 상태",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_04.jpg",alt:"헬리오시티 주방 싱크대 주변 시공 전 상태",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_05.jpg",alt:"헬리오시티 현관 바닥 줄눈 시공 전 상태",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/before_06.jpg",alt:"헬리오시티 현관 코너 시공 전 디테일",type:"before"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_01.jpg",alt:"서울 송파구 헬리오시티 화장실 바닥 케라폭시 줄눈시공 시공 후 대표",type:"after"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_02.jpg",alt:"헬리오시티 화장실 바닥 케라폭시 줄눈 디테일",type:"after"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_03.jpg",alt:"헬리오시티 주방 실리콘 코킹 마감 디테일",type:"after"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_04.jpg",alt:"헬리오시티 주방 싱크대 실리콘 코킹 마감",type:"after"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_05.jpg",alt:"헬리오시티 현관 폴리우레아 줄눈 마감",type:"after"},{src:"/portfolio/seoul-songpa-helio-city-bathroom-39py/after_06.jpg",alt:"헬리오시티 현관 코너 폴리우레아 줄눈 디테일",type:"after"}],title:"송파 헬리오시티 화장실·주방·현관 줄눈시공 사례 | 디테일라인",description:"서울 송파구 헬리오시티 화장실 바닥 케라폭시 + 주방 실리콘 코킹 + 현관 폴리우레아 줄눈시공 사례. 공간별 맞춤 자재 통합 시공, 시공 후 케라폭시 5년 · 폴리우레아 1년 무상 A/S.",excerpt:"화장실 바닥·주방·현관을 자재별로 맞춤 시공한 통합 사례.",body:{beforeText:"서울 송파구 헬리오시티는 입주 후 사용 연한이 누적되며 화장실 바닥 줄눈이 변색되고, 주방 싱크대 주변의 실리콘은 들뜸과 곰팡이가 발생한 상태였습니다. 현관 바닥의 줄눈선도 균열이 진행 중이었습니다. 고객께서는 공간별 특성에 맞춰 적합한 자재로 한 번에 정리하길 원하셨습니다.",afterText:"화장실 바닥은 내수성이 핵심이라 케라폭시로 시공해 위생 환경을 회복했고, 주방 싱크대 주변은 들뜸이 있던 기존 실리콘을 깨끗하게 제거하고 새로 코킹해 곰팡이 발생 가능성을 차단했습니다. 현관 바닥은 자외선·온도 변화에 강한 폴리우레아로 가성비 시공을 진행했습니다. 공간별 자재 매칭으로 내구성과 비용을 모두 합리적으로 잡았습니다. 디테일라인은 케라폭시 5년·폴리우레아 1년 무상 A/S를 보장합니다."},createdAt:"2024-04-07T00:00:00.000Z"},{slug:"seoul-mapo-seongsandong-villa-bathroom",apartment:"성산동 빌라",region:"서울",district:"마포구",area:0,space:"욕실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"111번",duration:"1일",date:"2026-06-25",asPeriod:"5년",images:[{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_01.webp",alt:"서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 01",type:"before"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_02.webp",alt:"서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 02",type:"before"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_03.webp",alt:"서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 03",type:"before"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_04.webp",alt:"서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 04",type:"before"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/after-main.webp",alt:"서울 마포구 성산동 빌라 욕실 케라폭시 줄눈시공 시공 후 대표",type:"after-main"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_01.webp",alt:"성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 01",type:"after"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_02.webp",alt:"성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 02",type:"after"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_03.webp",alt:"성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 03",type:"after"},{src:"/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_04.webp",alt:"성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 04",type:"after"}],title:"성산동 빌라 욕실 케라폭시 줄눈시공 사례 | 디테일라인",description:"서울 마포구 성산동 빌라 욕실에 케라폭시 111번 줄눈시공을 진행한 사례입니다. 오염이 심했던 바닥을 입주 청소보다 깨끗하게 밑작업한 후, 500각 타일과 일체감 있는 색상 매칭으로 고급스러운 공간을 완성했습니다.",excerpt:"마포구 성산동 빌라 욕실에 500각 타일과 케라폭시 111번을 매칭하여 일체감 있고 깔끔한 공간을 완성한 시공 사례입니다.",body:{beforeText:"시공 전 마포구 성산동 빌라 욕실은 전체적인 오염도가 매우 심해 타일 사이와 표면이 무척 더러운 상태였습니다. 일반적인 청소로는 해결하기 어려운 찌든 때와 백시멘트 분진이 가득하여 정밀한 줄눈 시공을 위해 철저한 밑작업이 시급하게 요구되었습니다.",afterText:"오염이 심했던 바닥을 입주 청소보다 더 깨끗하게 청소한 뒤, 타일 색상과 가장 잘 어울리는 케라폭시 111번 색상으로 줄눈을 시공했습니다. 500각 대형 타일과 줄눈이 자연스럽게 어우러져 바닥 전체가 하나의 판처럼 보이는 일체감 있고 고급스러운 욕실 공간이 완성되었습니다. 디테일라인은 시공 후 5년 무상 A/S를 보장합니다."},story:[{heading:"500각 타일이 주는 시각적 개방감과 작업의 효율성",text:`보통의 빌라나 아파트 욕실 등 줄눈시공이 필요한 공간에는 300x300mm 크기의 타일이 가장 널리 사용됩니다. 하지만 이번 마포구 성산동 현장은 다소 독특하게 500x500mm 규격의 타일이 시공되어 있었습니다.

타일의 크기가 커지면 공간 전체에 들어가는 줄눈의 절대적인 총길이가 줄어들게 됩니다. 300각 타일에 비해 줄눈 라인이 훨씬 적기 때문에 시각적으로 줄눈 선이 덜 도드라져 공간이 더 넓고 시원해 보이는 시각적 개방감을 줍니다.

작업자 입장에서도 다루어야 할 줄눈의 양 자체가 적어져 작업 효율이 한층 높아지는 이점이 있었습니다. 다만, 타일 한 장의 면적이 넓은 만큼 줄눈 라인의 직선도가 더욱 두드러져 보일 수 있으므로, 라인을 곧고 바르게 잡아내는 정교함이 요구되는 작업이었습니다. 디테일라인은 이러한 타일의 특성을 완벽히 파악하고 한 줄 한 줄 정성을 다해 곧고 바른 라인을 잡아나갔습니다.`},{heading:"케라폭시 시공의 성패를 가르는 정밀 밑작업과 청소",text:`시공을 위해 현장에 처음 진입했을 당시, 현장의 전체적인 오염도가 매우 심한 상태였습니다. 시공 전 타일 사이사이와 표면은 정리가 되지 않아 무척 더러웠으며, 이 상태로는 정밀한 줄눈 주입이 불가능한 상황이었습니다.

특히 이번 현장에 사용될 이탈리아 마페이사의 케라폭시는 에폭시 수지 계열의 프리미엄 줄눈재입니다. 케라폭시는 강력한 접착력과 내구성을 자랑하지만, 시공 부위에 먼지나 오염 물질, 수분이 남아 있을 경우 접착 불량이나 탈락 현상이 발생할 수 있습니다. 즉, 밑작업 단계에서의 청소 상태가 최종 품질의 90% 이상을 결정한다고 해도 과언이 아닙니다.

디테일라인은 본격적인 줄눈재 주입에 앞서 일반적인 입주 청소 업체가 진행하는 수준보다 훨씬 더 깨끗하고 정밀하게 청소 작업을 진행했습니다. 타일 측면에 붙은 미세한 백시멘트 분진과 오염 물질을 수작업으로 긁어내고, 고성능 청소기를 이용해 미세 먼지 하나 남지 않도록 완벽히 흡입해 냈습니다. 이처럼 기초를 타협하지 않고 정직하게 닦아내야만 케라폭시가 타일 측면에 견고하게 접착될 수 있습니다.`},{heading:"타일과 줄눈의 경계를 허무는 케라폭시 111번 색상 매칭",text:`밑작업을 깨끗하게 마친 후, 고객님과의 소통을 통해 최종 선정한 색상은 케라폭시 111번 은회색 계열이었습니다.

줄눈 색상을 선택할 때 가장 중요한 기준 중 하나는 타일과의 조화입니다. 성산동 현장의 500각 타일 톤과 케라폭시 111번 색상은 매우 높은 일체감을 보여주었습니다. 줄눈이 튀지 않고 타일 고유의 색감과 자연스럽게 녹아들어, 시공이 완료된 후에는 마치 바닥 전체가 하나의 거대한 판처럼 보이는 시각적 효과를 얻을 수 있었습니다.

넓은 500각 타일의 레이아웃과 이 차분한 111번 색상이 어우러져 공간이 훨씬 정돈되고 고급스러운 분위기로 탈바꿈했습니다. 타일과 줄눈의 경계가 허물어지면서 욕실 공간이 한층 더 넓어 보이는 효과까지 얻을 수 있어 고객님께서도 매우 만족해하셨습니다.`},{heading:"솔직하게 말씀드리는 부분",text:`디테일라인은 시공의 장점만을 부풀려 광고하지 않습니다. 케라폭시 줄눈재 선택을 고민하시는 분들을 위해 정직하게 단점과 주의사항을 알려드립니다.

첫째, 긴 양생 시간이 필요합니다. 일반 폴리아스파틱 줄눈재는 시공 후 수 시간 내에 도보 및 물 사용이 가능하지만, 케라폭시는 완전 양생까지 최소 3~4일 동안 물 사용을 엄격히 제한해야 합니다. 이 기간을 지키지 못하면 경화에 문제가 생길 수 있어 거주 중인 세대에서는 일정을 조율할 때 주의가 필요합니다.

둘째, 무광의 서글서글한 표면 질감을 가집니다. 케라폭시는 표면이 미세한 모래알 같은 느낌의 매트한 무광 질감으로 마감됩니다. 매끄럽고 반짝이는 유광 질감을 원하시는 고객님께는 다소 낯설거나 거칠게 느껴질 수 있으므로 시공 전에 샘플을 직접 확인하시고 선택하시는 것을 권장합니다.`},{heading:"시공을 마치며",text:`모든 공정이 완료된 후, 현장을 확인하신 고객님께서는 시공 전 무척 더러웠던 공간이 정갈하고 깨끗하게 바뀐 모습을 보시며 매우 크게 만족하셨습니다. 특히 입주 청소보다 더 깨끗하게 진행된 밑작업 과정과 타일과 완벽하게 일치하는 케라폭시 111번의 마감 퀄리티에 감탄하셨습니다.

기대 이상의 완성도에 기뻐하시며 주변 지인분들에게도 저희 디테일라인을 적극적으로 소개해 주시겠다는 정성 어린 약속까지 전해주셨습니다. 믿고 맡겨주신 고객님께 깊은 감사를 드리며, 앞으로도 정직하고 정밀한 시공으로 보답하는 디테일라인이 되겠습니다. 디테일라인은 언제나 고객의 만족을 최우선으로 생각하며 타협 없는 시공을 약속드립니다.`}],createdAt:"2026-06-25T00:00:00.000Z"},{slug:"gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom",apartment:"동탄 금강 펜테리움",region:"경기",district:"화성시",area:34,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번 미디엄 그레이",duration:"1일",date:"2026-06-19",asPeriod:"5년",images:[{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_01.webp",alt:"경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 01",type:"before"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_02.webp",alt:"경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 02",type:"before"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_03.webp",alt:"경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 03",type:"before"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after-main.webp",alt:"경기 화성시 동탄 금강 펜테리움 화장실 케라폭시 줄눈시공 시공 후 대표",type:"after-main"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_01.webp",alt:"동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 01",type:"after"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_02.webp",alt:"동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 02",type:"after"},{src:"/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_03.webp",alt:"동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 03",type:"after"}],title:"동탄 금강 펜테리움 화장실 케라폭시 줄눈시공 사례 | 디테일라인",description:"동탄 금강 펜테리움 34평 아파트 화장실에 구멍 난 줄눈과 덜그럭거리는 타일을 보수하고, 그레이톤 타일에 어울리는 케라폭시 112번 미디엄 그레이로 정밀 시공한 사례입니다.",excerpt:"구멍 난 줄눈과 덜그럭거리는 타일을 정밀 보수하고 케라폭시 112번으로 완성한 동탄 금강 펜테리움 화장실 줄눈시공 사례입니다.",body:{beforeText:"동탄 금강 펜테리움 고객님 댁의 화장실은 기존 백시멘트 줄눈 곳곳에 구멍이 뚫려 물이 스며들기 쉬운 상태였습니다. 또한, 일부 타일이 발로 밟을 때마다 덜그럭거리며 흔들리는 유격 현상이 있어 줄눈 탈락의 위험이 매우 높았습니다.",afterText:"그레이톤 타일과 가장 자연스럽게 어우러지는 케라폭시 112번 미디엄 그레이 색상을 선택하여 일체감 있고 차분한 욕실 분위기를 연출했습니다. 흔들리던 타일을 튼튼하게 고정하는 기초 보수 작업을 선행한 후 정밀하게 충진하여 고객님께서 매우 만족해하셨습니다. 디테일라인은 시공 후 5년 무상 A/S를 보장합니다."},story:[{heading:"현장의 핵심 문제: 구멍 뚫린 기존 줄눈과 흔들리는 타일",text:`안녕하세요. 정직하고 바른 시공을 지향하는 타일 줄눈시공 전문업체 디테일라인입니다.

오늘 소개해 드릴 현장은 동탄에 위치한 금강 펜테리움 아파트 34평형의 화장실 줄눈시공 사례입니다. 화장실은 매일 물을 사용하고 습기에 노출되는 공간인 만큼, 줄눈의 상태가 조금만 불량해도 내부로 물이 침투하여 심각한 하자로 이어질 수 있습니다.

이번 현장의 고객님께서는 기존 화장실 줄눈에 구멍이 생기고, 일부 타일이 제대로 고정되지 않아 덜그럭거리는 증상을 겪으시던 중 저희 디테일라인에 시공을 의뢰해 주셨습니다. 타일의 상태가 불안정하면 일반적인 줄눈 주입만으로는 하자를 해결하기 어렵기 때문에, 한층 더 세심한 진단과 밑작업이 요구되었던 현장입니다.

현장에 방문하여 화장실 바닥 상태를 점검했을 때, 가장 먼저 눈에 띈 것은 줄눈 곳곳에 뚫려 있는 구멍들이었습니다. 백시멘트 혹은 기존에 시공되어 있던 줄눈재가 탈락하면서 생긴 구멍들은 단순히 미관상 보기 좋지 않을 뿐만 아니라, 샤워할 때 흘러나오는 물이 타일 아래쪽으로 고스란히 스며드는 통로가 되고 있었습니다.

더 큰 문제는 일부 타일이 발로 밟거나 손으로 눌렀을 때 덜그럭거리며 흔들리는 현상이었습니다. 타일 아래의 접착제가 깨졌거나 비어 있는 상태에서 줄눈만 새로 채워 넣으면, 타일의 미세한 움직임으로 인해 새로 시공한 줄눈까지 금방 깨지거나 탈락할 위험이 매우 높습니다. 따라서 시공 전에 타일의 유격 상태를 꼼꼼히 체크하는 과정이 선행되었습니다.`},{heading:"디테일라인의 밑작업: 정밀한 수작업과 안정화 공정",text:`줄눈시공의 수명은 수명 그 자체보다 밑작업의 깊이와 정밀도에 의해 결정됩니다. 특히 이번 동탄 금강 펜테리움 현장처럼 타일이 덜그럭거리는 곳에서는 더욱 정밀한 손길이 필요합니다.

첫째로, 구멍이 나고 헐거워진 기존의 줄눈재를 전용 도구를 사용해 타일 측면이 깨끗하게 드러날 때까지 깊고 바르게 파내었습니다. 이 과정에서 타일 모서리가 깨지지 않도록 숙련된 기술로 정밀하게 작업했습니다.

둘째로, 덜그럭거리는 타일의 유격을 그대로 둔 채 줄눈을 주입하면 하자율이 치솟기 때문에, 줄눈재 주입 전에 타일을 고정하는 기초 보수 작업을 병행하였습니다.

셋째로, 파낸 시멘트 가루와 이물질이 조금이라도 남아 있으면 줄눈재의 접착력이 떨어집니다. 고성능 청소기를 이용해 미세한 먼지까지 완벽히 흡입한 후, 유분기를 제거하는 알코올 세척 과정을 거쳤습니다.`},{heading:"타일과의 조화를 고려한 색상 결정: 그레이톤 타일과 112번의 매칭",text:`고객님 댁의 화장실 타일은 모던하고 차분한 느낌을 주는 그레이톤이었습니다. 타일 줄눈은 타일과 별개로 도드라지는 것보다, 타일과 자연스럽게 한 몸처럼 어우러질 때 공간이 훨씬 더 넓어 보이고 정돈된 느낌을 줍니다.

저희 디테일라인은 고객님과의 상담을 통해 그레이톤 타일에 가장 일체감이 뛰어난 케라폭시 112번 미디엄 그레이 색상을 추천해 드렸습니다. 지나치게 밝지도 어둡지도 않은 중도 제색 계열의 112번 색상은 타일의 톤을 차분하게 잡아주면서도, 오염이 타더라도 쉽게 티가 나지 않아 관리가 매우 용이하다는 장점이 있습니다.`},{heading:"솔직하게 말씀드리는 부분",text:`디테일라인은 시공의 장점만을 늘어놓아 눈을 가리지 않습니다. 이번 현장과 관련하여 고객님께서 반드시 인지하셔야 할 정직한 사실을 전해드립니다.

우선 타일 흔들림의 근본적인 한계가 존재합니다. 저희가 줄눈 주입 전 기초 작업을 통해 덜그럭거리는 타일을 최대한 고정하고 줄눈을 충진하였으나, 이는 줄눈시공 범주 내에서의 보수 작업입니다. 만약 타일 배면의 모르타르가 완전히 깨져 벽체나 바닥 콘크리트로부터 완전히 박리된 상태라면, 줄눈재가 타일을 잡아주는 힘만으로는 시간이 흐른 뒤 다시 미세한 유격이 발생할 수 있습니다. 향후 타일 자체의 침하가 더 진행될 경우, 이는 줄눈의 하자가 아닌 타일 자체의 재시공이 필요한 영역임을 정직하게 안내해 드립니다.

또한 줄눈재의 양생 시간 보장이 필수적입니다. 시공 후 완벽한 경화가 이루어지기 전까지는 물 사용을 엄격히 제한해 주셔야 줄눈재가 타일 측면에 단단히 흡착됩니다. 완전 양생 전에 수분에 노출될 경우 접착력이 저하될 수 있으므로 주의가 필요합니다.`},{heading:"시공을 마치며",text:`시공이 모두 완료된 후, 구멍이 숭숭 뚫려 지저분해 보였던 바닥은 112번 그레이톤 줄눈을 통해 물 흐르듯 깔끔한 선으로 채워졌습니다. 덜그럭거리며 불안감을 주었던 타일 부위 역시 단단히 고정되어 한결 안정적인 보행감을 선사하게 되었습니다.

현장을 직접 확인하신 고객님께서는 기존에 스트레스를 받으셨던 줄눈 구멍과 타일 흔들림 문제가 말끔히 해결된 모습을 보시고 매우 만족해하셨습니다. 거듭 너무 만족스럽다는 말씀을 전해주신 덕분에 저희 역시 큰 보람을 느끼며 기분 좋게 현장을 마무리할 수 있었습니다.

디테일라인은 언제나 눈에 보이는 화려함보다, 타일 틈새 깊은 곳의 기초를 먼저 생각합니다. 정직한 시공이 만들어내는 디테일의 차이를 경험해 보세요.`}],createdAt:"2026-06-19T00:00:00.000Z"},{slug:"seoul-seocho-banpo-xi-bathroom",apartment:"반포자이",region:"서울",district:"서초구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"114번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seocho-banpo-xi-bathroom/after-1.webp",alt:"서울 서초구 반포자이 화장실 바닥 케라폭시 114번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-gangnam-yeoksam-raemian-bathroom",apartment:"역삼래미안",region:"서울",district:"강남구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-gangnam-yeoksam-raemian-bathroom/after-1.webp",alt:"서울 강남구 역삼래미안 화장실 바닥 케라폭시 110번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-seongdong-oksu-raemian-rivergen-bathroom",apartment:"래미안 옥수 리버젠",region:"서울",district:"성동구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seongdong-oksu-raemian-rivergen-bathroom/after-1.webp",alt:"서울 성동구 래미안 옥수 리버젠 화장실 바닥 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-seongdong-haengdang-hanjin-town-living",apartment:"행당 한진타운",region:"서울",district:"성동구",area:0,space:"거실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seongdong-haengdang-hanjin-town-living/after-1.webp",alt:"서울 성동구 행당 한진타운 거실 바닥 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-jungnang-sinnae-udiam-1-bathroom",apartment:"신내우디안1단지",region:"서울",district:"중랑구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-jungnang-sinnae-udiam-1-bathroom/after-1.webp",alt:"서울 중랑구 신내우디안1단지 화장실 바닥 케라폭시 110번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-seodaemun-dmc-central-ipark-bathroom",apartment:"DMC센트럴아이파크",region:"서울",district:"서대문구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"114번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seodaemun-dmc-central-ipark-bathroom/after-1.webp",alt:"서울 서대문구 DMC센트럴아이파크 화장실 바닥 케라폭시 114번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-seongbuk-lotte-castle-classia-bathroom",apartment:"롯데캐슬 클라시아",region:"서울",district:"성북구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"187번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seongbuk-lotte-castle-classia-bathroom/after-1.webp",alt:"서울 성북구 롯데캐슬 클라시아 화장실 바닥 케라폭시 187번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-dongdaemun-raemian-crecity-bathroom",apartment:"래미안 크레시티",region:"서울",district:"동대문구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"111번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-dongdaemun-raemian-crecity-bathroom/after-1.webp",alt:"서울 동대문구 래미안 크레시티 화장실 바닥 케라폭시 111번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-hwaseong-byeongjeom-central-hub-city-bathroom",apartment:"병점역 센트럴허브시티",region:"경기",district:"화성시",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-hwaseong-byeongjeom-central-hub-city-bathroom/after-1.webp",alt:"경기 화성시 병점역 센트럴허브시티 화장실 바닥 케라폭시 113번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-hwaseong-bibong-lh4-bathroom-wall",apartment:"화성비봉 LH 4단지 아파트",region:"경기",district:"화성시",area:0,space:"화장실",spaceDetail:"벽",material:"케라폭시",materialDetail:"110번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-hwaseong-bibong-lh4-bathroom-wall/after-1.webp",alt:"경기 화성시 화성비봉 LH 4단지 아파트 화장실 벽 케라폭시 110번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-yongin-suji-dongcheon-central-xi-living",apartment:"동천센트럴자이",region:"경기",district:"용인시 수지구",area:0,space:"거실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"111번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-yongin-suji-dongcheon-central-xi-living/after-1.webp",alt:"경기 용인시 수지구 동천센트럴자이 거실 바닥 케라폭시 111번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-yongin-suji-sinjeong-maeul-7-shower-booth",apartment:"신정마을7단지아파트",region:"경기",district:"용인시 수지구",area:0,space:"욕실",spaceDetail:"샤워부스",material:"케라폭시",materialDetail:"187번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-yongin-suji-sinjeong-maeul-7-shower-booth/after-1.webp",alt:"경기 용인시 수지구 신정마을7단지아파트 욕실 샤워부스 케라폭시 187번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-seongnam-sujeong-wirye-sarang-eubuyeong-55-shower-booth",apartment:"위례사랑으로부영55단지",region:"경기",district:"성남시 수정구",area:0,space:"욕실",spaceDetail:"샤워부스",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-seongnam-sujeong-wirye-sarang-eubuyeong-55-shower-booth/after-1.webp",alt:"경기 성남시 수정구 위례사랑으로부영55단지 욕실 샤워부스 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-seongnam-bundang-botdeul-maeul-bathroom",apartment:"봇들마을",region:"경기",district:"성남시 분당구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-seongnam-bundang-botdeul-maeul-bathroom/after-1.webp",alt:"경기 성남시 분당구 봇들마을 화장실 바닥 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-bucheon-seorak-complex-bathroom",apartment:"설악단지",region:"경기",district:"부천시 원미구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-bucheon-seorak-complex-bathroom/after-1.webp",alt:"경기 부천시 원미구 설악단지 화장실 바닥 케라폭시 110번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-anyang-manan-cl-foret-xi-bathroom",apartment:"안양씨엘포레자이",region:"경기",district:"안양시 만안구",area:0,space:"화장실",spaceDetail:"바닥",material:"폴리우레아",materialDetail:"라이트그레이",asPeriod:"1년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-anyang-manan-cl-foret-xi-bathroom/after-1.webp",alt:"경기 안양시 만안구 안양씨엘포레자이 화장실 바닥 폴리우레아 라이트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-osan-daeu-apartment-bathroom",apartment:"오산대우아파트",region:"경기",district:"오산시",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-osan-daeu-apartment-bathroom/after-1.webp",alt:"경기 오산시 오산대우아파트 화장실 바닥 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"gyeonggi-pyeongtaek-sosabeol-bando-ubora-ivypark-bathroom",apartment:"평택소사벌 반도유보라 아이비파크",region:"경기",district:"평택시",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"112번",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-pyeongtaek-sosabeol-bando-ubora-ivypark-bathroom/after-1.webp",alt:"경기 평택시 평택소사벌 반도유보라 아이비파크 화장실 바닥 케라폭시 112번 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-18T00:00:00.000Z"},{slug:"seoul-gangnam-gaepo-raemian-forest-bathroom",apartment:"개포 래미안 포레스트",region:"서울",district:"강남구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"114번 안트라사이트",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-gangnam-gaepo-raemian-forest-bathroom/after-1.webp",alt:"서울 강남구 개포 래미안 포레스트 화장실 바닥 케라폭시 114번 안트라사이트 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-seocho-thesharp-foret-bathroom",apartment:"서초더샵포레",region:"서울",district:"서초구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-seocho-thesharp-foret-bathroom/after-1.webp",alt:"서울 서초구 서초더샵포레 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-hwaseong-dongtan2-housed-the-lake-bathroom",apartment:"동탄2신도시 하우스디 더 레이크",region:"경기",district:"화성시",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"187번 린넨",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-hwaseong-dongtan2-housed-the-lake-bathroom/after-1.webp",alt:"경기 화성시 동탄2신도시 하우스디 더 레이크 화장실 바닥 케라폭시 187번 린넨 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-hwaseong-dongtan-saegang-maeul-humansia-bathroom",apartment:"동탄새강마을 휴먼시아아파트",region:"경기",district:"화성시",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-hwaseong-dongtan-saegang-maeul-humansia-bathroom/after-1.webp",alt:"경기 화성시 동탄새강마을 휴먼시아아파트 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-anyang-dongan-pyeongchon-thesharp-central-city-bathroom",apartment:"평촌 더샵 센트럴시티",region:"경기",district:"안양시 동안구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번 맨해튼",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-anyang-dongan-pyeongchon-thesharp-central-city-bathroom/after-1.webp",alt:"경기 안양시 동안구 평촌 더샵 센트럴시티 화장실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-seongnam-bundang-michelan-cherville-bathroom",apartment:"미켈란쉐르빌",region:"경기",district:"성남시 분당구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-seongnam-bundang-michelan-cherville-bathroom/after-1.webp",alt:"경기 성남시 분당구 미켈란쉐르빌 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"incheon-michuhol-juan-park-xi-the-platinum-bathroom",apartment:"주안파크자이더플래티넘",region:"인천",district:"미추홀구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"111번 실버그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/incheon-michuhol-juan-park-xi-the-platinum-bathroom/after-1.webp",alt:"인천 미추홀구 주안파크자이더플래티넘 화장실 바닥 케라폭시 111번 실버그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"incheon-jung-yeongjong-halla-vivaldi-bathroom",apartment:"인천 영종하늘도시 한라비발디아파트",region:"인천",district:"중구",area:0,space:"화장실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번 맨해튼",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/incheon-jung-yeongjong-halla-vivaldi-bathroom/after-1.webp",alt:"인천 중구 인천 영종하늘도시 한라비발디아파트 화장실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-guro-han-maeul-apartment-living",apartment:"한마을아파트",region:"서울",district:"구로구",area:0,space:"거실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"110번 맨해튼",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-guro-han-maeul-apartment-living/after-1.webp",alt:"서울 구로구 한마을아파트 거실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-gangdong-raemian-gangdong-palace-living",apartment:"래미안강동팰리스",region:"서울",district:"강동구",area:0,space:"거실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-gangdong-raemian-gangdong-palace-living/after-1.webp",alt:"서울 강동구 래미안강동팰리스 거실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"incheon-namdong-mansu-new-seoul-apartment-living",apartment:"만수뉴서울아파트",region:"인천",district:"남동구",area:0,space:"거실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/incheon-namdong-mansu-new-seoul-apartment-living/after-1.webp",alt:"인천 남동구 만수뉴서울아파트 거실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-guro-gocheok-ipark-shower-booth",apartment:"고척아이파크",region:"서울",district:"구로구",area:0,space:"욕실",spaceDetail:"샤워부스",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-guro-gocheok-ipark-shower-booth/after-1.webp",alt:"서울 구로구 고척아이파크 욕실 샤워부스 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-seongnam-sujeong-wirye-forest-buyeong-shower-booth",apartment:"위례포레스트부영",region:"경기",district:"성남시 수정구",area:0,space:"욕실",spaceDetail:"샤워부스",material:"케라폭시",materialDetail:"110번 맨해튼",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-seongnam-sujeong-wirye-forest-buyeong-shower-booth/after-1.webp",alt:"경기 성남시 수정구 위례포레스트부영 욕실 샤워부스 케라폭시 110번 맨해튼 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-yongin-suji-manhyeon-maeul-9-lg-xi-entrance",apartment:"만현마을9단지 엘지 자이 아파트",region:"경기",district:"용인시 수지구",area:0,space:"현관",spaceDetail:"바닥",material:"케라폭시",materialDetail:"113번 시멘트그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-yongin-suji-manhyeon-maeul-9-lg-xi-entrance/after-1.webp",alt:"경기 용인시 수지구 만현마을9단지 엘지 자이 아파트 현관 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-nowon-sanggye-jugong-7-entrance",apartment:"상계주공7(고층)",region:"서울",district:"노원구",area:0,space:"현관",spaceDetail:"바닥",material:"케라폭시",materialDetail:"100번 화이트",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-nowon-sanggye-jugong-7-entrance/after-1.webp",alt:"서울 노원구 상계주공7(고층) 현관 바닥 케라폭시 100번 화이트 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-gimpo-hillstate-rivercity-2-bathroom-wall",apartment:"힐스테이트 리버시티 2단지",region:"경기",district:"김포시",area:0,space:"화장실",spaceDetail:"벽",material:"케라폭시",materialDetail:"103번 문 화이트",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-gimpo-hillstate-rivercity-2-bathroom-wall/after-1.webp",alt:"경기 김포시 힐스테이트 리버시티 2단지 화장실 벽 케라폭시 103번 문 화이트 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-gwanak-woosung-apartment-bathroom-wall",apartment:"관악 우성아파트",region:"서울",district:"관악구",area:0,space:"화장실",spaceDetail:"벽",material:"케라폭시",materialDetail:"112번 미디엄 그레이",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/seoul-gwanak-woosung-apartment-bathroom-wall/after-1.webp",alt:"서울 관악구 관악 우성아파트 화장실 벽 케라폭시 112번 미디엄 그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-gangdong-raemian-solvenew-veranda",apartment:"래미안 솔베뉴",region:"서울",district:"강동구",area:0,space:"베란다",spaceDetail:"바닥",material:"폴리우레아",materialDetail:"라이트그레이",asPeriod:"1년",hasDetail:!1,images:[{src:"/portfolio/seoul-gangdong-raemian-solvenew-veranda/after-1.webp",alt:"서울 강동구 래미안 솔베뉴 베란다 바닥 폴리우레아 라이트그레이 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"seoul-seongbuk-raemian-gireum-center-piece-bathtub",apartment:"래미안길음센터피스",region:"서울",district:"성북구",area:0,space:"욕실",spaceDetail:"욕조",material:"실리콘",materialDetail:"바이오 코킹",asPeriod:"별도 안내",hasDetail:!1,images:[{src:"/portfolio/seoul-seongbuk-raemian-gireum-center-piece-bathtub/after-1.webp",alt:"서울 성북구 래미안길음센터피스 욕실 욕조 실리콘 재시공(바이오 실리콘 코킹) 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"},{slug:"gyeonggi-siheung-janghyeon-maeul-2-laundry-room",apartment:"장현마을 2단지",region:"경기",district:"시흥시",area:0,space:"세탁실",spaceDetail:"바닥",material:"케라폭시",materialDetail:"130번 자스민",asPeriod:"5년",hasDetail:!1,images:[{src:"/portfolio/gyeonggi-siheung-janghyeon-maeul-2-laundry-room/after-1.webp",alt:"경기 시흥시 장현마을 2단지 세탁실 바닥 케라폭시 130번 자스민 줄눈시공 완료",type:"after-main"}],createdAt:"2026-12-21T00:00:00.000Z"}];function hv(i){return ln.find(o=>o.slug===i)}function kh(i){return[i.space,...(i.extraSpaces??[]).map(o=>o.space)]}function xv(i){return[i.material,...(i.extraSpaces??[]).map(o=>o.material)]}function Bm(i){return ln.filter(o=>{if(i.spaces?.length){const c=kh(o);if(!i.spaces.some(d=>c.includes(d)))return!1}if(i.regions?.length&&!i.regions.includes(o.region))return!1;if(i.materials?.length){const c=xv(o);if(!i.materials.some(d=>c.includes(d)))return!1}return!0}).sort((o,c)=>(c.date??"").localeCompare(o.date??""))}function gv(i,o=6){const c=d=>(d.material===i.material?1:0)+(d.extraSpaces??[]).filter(p=>p.material===i.material).length;return ln.filter(d=>d.slug!==i.slug&&(d.region===i.region||d.material===i.material)).map(d=>({item:d,score:(d.region===i.region?4:0)+(d.material===i.material?4:0)+(d.district===i.district?2:0)+(d.space===i.space?1:0)+c(d)})).sort((d,p)=>d.score!==p.score?p.score-d.score:(p.item.createdAt??"").localeCompare(d.item.createdAt??"")).slice(0,o).map(({item:d})=>d)}function id(i){const o=i.images.find(d=>d.type==="after-main")??i.images.find(d=>d.type==="after")??i.images[0],c=i.images.find(d=>d.type==="before");return{main:o,before:c}}function bv(i){return i.district?`${i.region} · ${i.district}`:i.region}const vv=["전체",...lr.filter(i=>i!=="욕실")];function yv(){const[i,o]=v.useState("전체"),[c,d]=v.useState(null),p=v.useMemo(()=>ln.filter(f=>f.hasDetail!==!1).map(f=>{const b=f.images.find(j=>j.type==="after-main")??f.images.find(j=>j.type==="after"),g=f.images.find(j=>j.type==="before"),x=kh(f).map(j=>j==="욕실"?"화장실":j);return{id:f.slug,slug:f.slug,category:f.space==="욕실"?"화장실":f.space,allCategories:x,title:`${f.apartment}${f.area>0?` ${f.area}평`:""} ${f.space}`,location:f.district?`${f.region} ${f.district}`:f.region,image:b?.src??"",before:g?.src,after:b?.src}}),[]);v.useEffect(()=>{if(!c)return;const f=N=>{N.key==="Escape"&&d(null)},b=window.scrollY,g=document.documentElement,x=document.body,j=g.style.scrollBehavior;return g.style.overflow="hidden",x.style.overflow="hidden",x.style.position="fixed",x.style.top=`-${b}px`,x.style.left="0",x.style.right="0",x.style.width="100%",window.addEventListener("keydown",f),()=>{g.style.overflow="",x.style.overflow="",x.style.position="",x.style.top="",x.style.left="",x.style.right="",x.style.width="",g.style.scrollBehavior="auto",window.scrollTo(0,b),g.style.scrollBehavior=j,window.removeEventListener("keydown",f)}},[c]);const m=v.useMemo(()=>i==="전체"?p:p.filter(f=>f.allCategories.includes(i)),[i,p]);return l.jsxs(l.Fragment,{children:[l.jsx("section",{id:"portfolio",className:"py-20 px-6 md:px-12 lg:px-20 bg-[var(--bg)]",children:l.jsxs("div",{className:"max-w-7xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Our Work"}),l.jsx("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"완성된 프로젝트"}),l.jsx("p",{className:"text-[var(--muted)] mt-1 sm:mt-3 text-base",children:"고객님의 공간을 완벽하게 되살렸습니다"})]}),l.jsx("div",{className:"flex flex-wrap gap-2 mb-10",children:vv.map(f=>l.jsx("button",{onClick:()=>o(f),className:`px-5 py-2 rounded-sm text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${i===f?"bg-[var(--accent)] text-white":"bg-white text-[var(--muted)] border border-[var(--line)] hover:border-[var(--line-strong)]"}`,children:f},f))}),m.length>0?l.jsx("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4",children:m.map(f=>l.jsxs("div",{onClick:()=>d(f),className:"group relative rounded-sm overflow-hidden cursor-pointer aspect-[3/4]",children:[l.jsx("img",{src:f.image,alt:`${f.title} 줄눈시공 사례 - 디테일라인`,className:"w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"}),l.jsxs("div",{className:"absolute bottom-0 left-0 right-0 p-4",children:[l.jsx("span",{className:"inline-block bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-sm mb-2",children:f.category}),l.jsx("h3",{className:"text-white font-bold text-sm leading-snug",children:f.title}),l.jsx("p",{className:"text-white/70 text-xs mt-1",children:f.location})]})]},f.id))}):l.jsxs("div",{className:"border border-dashed border-[var(--line-strong)] rounded-sm py-16 px-6 text-center bg-white/40",children:[l.jsx("i",{className:"ri-image-line text-4xl text-[var(--muted-2)] mb-4 block","aria-hidden":"true"}),l.jsx("h3",{className:"text-2xl text-[var(--ink)] mb-3",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"시공 사례 — 곧 공개됩니다"}),l.jsxs("p",{className:"text-[var(--muted)] text-sm leading-relaxed max-w-md mx-auto",children:["현재 자체 촬영 시공 사례를 정리 중입니다.",l.jsx("br",{}),"실제 현장의 Before / After 사진과 시공 디테일을 곧 보여드리겠습니다."]}),l.jsx("p",{className:"text-[var(--muted-2)] text-xs mt-6",children:"시공 사례가 필요하시면 카카오톡·전화로 즉시 안내해 드립니다."})]}),l.jsx("div",{className:"text-center mt-10",children:l.jsxs(pe,{to:"/portfolio",className:"inline-flex items-center gap-2 px-6 py-2.5 border border-[var(--line-strong)] rounded-[2px] text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors cursor-pointer",children:["전체 시공사례 보기 ",l.jsx("span",{children:"→"})]})})]})}),c&&l.jsx("div",{className:"fixed inset-0 z-[100] bg-black/80 flex items-center justify-center px-4",onClick:()=>d(null),children:l.jsxs("div",{className:"relative w-full max-w-3xl",onClick:f=>f.stopPropagation(),children:[l.jsx("button",{type:"button",onClick:()=>d(null),className:"absolute -top-11 right-0 w-9 h-9 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors","aria-label":"닫기",children:l.jsx("i",{className:"ri-close-line text-xl"})}),l.jsx("div",{className:"rounded-sm overflow-hidden shadow-2xl bg-[var(--dark)]",children:c.before&&c.after?l.jsx(pv,{itemOne:l.jsx(_m,{src:c.before,alt:`${c.title} 시공 전`,style:{objectFit:"cover"}}),itemTwo:l.jsx(_m,{src:c.after,alt:`${c.title} 시공 후`,style:{objectFit:"cover"}}),style:{width:"100%",maxHeight:"80vh"}}):l.jsx("img",{src:c.image,alt:`${c.title} 줄눈시공 사례 - 디테일라인`,onClick:()=>d(null),className:"w-full max-h-[80vh] object-contain cursor-zoom-out"})}),l.jsxs("div",{className:"mt-3 text-white",children:[l.jsx("p",{className:"text-sm font-semibold",children:c.title}),l.jsx("p",{className:"text-xs text-white/70 mt-1",children:c.location})]})]})})]})}const jv=[{n:"01",t:"대표 직접 시공",en:"Founder on every site",d:"외주·하청 없습니다. 첫 현장부터 마지막 줄눈까지 대표가 직접 와서 시공합니다. 6년, 2,000세대 이상의 손맛 그대로."},{n:"02",t:"KC 인증 친환경 자재",en:"Certified, low-VOC",d:"케라폭시·정품 폴리우레아만 사용합니다. 각 시공한 자재서에 가족이 있는 동네 수준의 친환경 등급을 고집합니다."},{n:"03",t:"5년 무상 A/S · 서면",en:"5-year written warranty",d:"에폭시 계열 자재 시공에 한해 시공 후 5년간 무상 재시공. 들뜸·변색·곰팡이가 발생하면 서면 보증서대로 책임집니다."},{n:"04",t:"정밀 기계 작업",en:"Calibrated tooling",d:"커터·믹서·트랜퍼스 — 도구 하나하나를 매 현장 캘리브레이션. 균일한 폭, 균일한 마감, 균일한 광택."}];function Nv(){return l.jsxs("section",{id:"why",className:"relative overflow-hidden bg-[var(--dark)] py-20 px-6 md:px-12 lg:px-20",children:[l.jsx("div",{className:"why-bg","aria-hidden":"true"}),l.jsxs("div",{className:"relative max-w-7xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Why Detailline"}),l.jsxs("h2",{className:"text-4xl md:text-5xl text-[var(--on-dark)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:["싸지 않습니다. 대신",l.jsx("br",{}),"10년 후에도 그 자리에 있습니다."]}),l.jsxs("p",{className:"text-white/70 mt-1 sm:mt-3 text-base max-w-[56ch]",children:["저희는 가장 싼 업체가 아닙니다. 가장 오래 가게 만드는 업체입니다.",l.jsx("br",{}),"아래 네 가지는 디테일라인이 단 한 번도 타협한 적 없는 기준입니다."]})]}),l.jsx("div",{className:"why-grid mt-12",children:jv.map(i=>l.jsxs("div",{className:"why-cell",children:[l.jsxs("span",{className:"why-cell-num",children:["— ",i.n]}),l.jsx("h3",{className:"why-cell-title",children:i.t}),l.jsx("p",{className:"why-cell-en",children:i.en}),l.jsx("p",{className:"why-cell-desc",children:i.d})]},i.n))}),l.jsxs("div",{className:"why-foot",children:[l.jsx("p",{className:"why-quote-text",children:"“줄눈은 결국 사람이 합니다. 그 위에 누가 잡고 있느냐가 10년을 가릅니다.”"}),l.jsx("span",{className:"why-quote-caption",children:"— 대표 제이슨 —"})]})]}),l.jsx("style",{children:kv})]})}const kv=`
.why-bg {
  position: absolute;
  inset: 0;
  opacity: 0.5;
  pointer-events: none;
  background:
    radial-gradient(60% 50% at 80% 10%, rgba(255,255,255,0.04), transparent 60%),
    radial-gradient(60% 50% at 10% 100%, rgba(255,255,255,0.03), transparent 60%);
}

/* ===== 4-cell grid ===== */
.why-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  border-top: 1px solid var(--dark-line);
}
@media (max-width: 980px) {
  .why-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .why-grid { grid-template-columns: 1fr; }
}

.why-cell {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 48px 36px 20px;
  border-right: 1px solid var(--dark-line);
}
.why-cell:last-child { border-right: none; }

@media (max-width: 980px) {
  .why-cell { padding: 40px 28px 48px; }
  /* 2x2 grid: remove right border on 2nd col, add bottom border on first row */
  .why-cell:nth-child(2n) { border-right: none; }
  .why-cell:nth-child(-n+2) { border-bottom: 1px solid var(--dark-line); }
}
@media (max-width: 640px) {
  .why-cell {
    padding: 36px 4px 40px;
    border-right: none;
    border-bottom: 1px solid var(--dark-line);
  }
  .why-cell:last-child { border-bottom: none; }
}

.why-cell-num {
  display: block;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 20px;
}

.why-cell-title {
  font-size: 22px;
  font-weight: 500;
  color: var(--on-dark);
  margin: 0 0 6px;
  letter-spacing: -0.01em;
  line-height: 1.35;
}

.why-cell-en {
  font-family: 'Noto Serif KR', Georgia, serif;
  font-style: italic;
  font-size: 15px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.42);
  margin: 0 0 24px;
}

.why-cell-desc {
  font-size: 14.5px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  margin: auto 0 0;
}

/* ===== Footer ===== */
.why-foot {
  margin-top: 60px;
  padding-top: 28px;
  border-top: 1px solid var(--dark-line);
  text-align: center;
}

.why-quote-text {
  font-family: 'Noto Serif KR', Georgia, serif;
  font-style: italic;
  font-size: 22px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 10px;
  font-weight: 400;
  white-space: nowrap;
}
.why-quote-caption {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-style: normal;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
}

@media (max-width: 900px) {
  .why-quote-text { white-space: normal; font-size: 19px; }
}
`,wv="/assets/bathroom-qafbnYCD.JPG",Sv="/assets/outdoor_wc-CJQL97Jp.JPG",Ev="/assets/living-BQx9vWF-.jpg",Av="/assets/entrance-D-gIu59c.jpg",Tv="/assets/veranda-BQTujKkw.jpg",zv="/assets/commercial-BUQpqBDH.jpg",Cv=[{n:"01",t:"욕실 · 화장실",en:"Bathroom",d:"에폭시 계열 전용. 물이 닿는 환경엔 폴리우레아 시공 불가 → 5년 무상 A/S 대상.",tag:"에폭시 계열",photo:wv},{n:"02",t:"외부 화장실",en:"Outdoor WC",d:"내부 화장실과 동일 → 에폭시 계열만 시공. 물 접촉 환경에서 폴리우레아 시공 불가.",tag:"에폭시 계열",photo:Sv},{n:"03",t:"거실",en:"Living",d:"바닥 줄눈. 20평대 기준 폴리우레아 100만원 · 에폭시 150만원. 30평+ 별도 견적.",tag:"에폭시 / 폴리우레아",photo:Ev},{n:"04",t:"현관",en:"Entrance",d:"첫인상을 결정짓는 1평. 외부 접촉 폴리우레아 가성비 선택 권장.",tag:"폴리우레아 권장",photo:Av},{n:"05",t:"베란다",en:"Veranda",d:"결로·온도차에 폴리우레아 권장. 빠른 경화 2~4시간 마무리.",tag:"폴리우레아 권장",photo:Tv},{n:"06",t:"상업 공간",en:"Commercial",d:"카페·매장·호텔·수영장. 야간·새벽 시공 협의 가능. 환경별 자재 매칭.",tag:"맞춤 자재",photo:zv}];function Rv(){return l.jsxs("section",{id:"scope",className:"scope-section bg-[var(--bg)] py-20 px-6 md:px-12 lg:px-20",children:[l.jsxs("div",{className:"max-w-7xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Scope"}),l.jsxs("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:["줄눈이 필요한 ",l.jsx("br",{}),l.jsx("span",{className:"text-[var(--accent)]",children:"모든 곳에"})]}),l.jsxs("p",{className:"text-[var(--muted)] mt-1 sm:mt-3 text-base max-w-[56ch]",children:["주거 · 상업 · 시설까지. 디테일라인은 환경별로 자재와 시공 방식을 다르게 가져갑니다.",l.jsx("br",{}),"한 가지 방법으로 모든 곳을 시공하지 않습니다."]})]}),l.jsx("div",{className:"scope-grid mt-12",children:Cv.map(i=>l.jsxs("article",{className:"scope-card",children:[l.jsxs("div",{className:`scope-imgph ${i.photo?"has-photo":""}`,children:[i.photo?l.jsx("img",{src:i.photo,alt:`${i.t} 줄눈시공 - 디테일라인`,className:"scope-imgph-img",loading:"lazy"}):l.jsx("span",{className:"scope-imgph-label","aria-hidden":"true",children:i.en.toUpperCase()}),l.jsx("span",{className:"scope-imgph-corner","aria-hidden":"true",children:i.n})]}),l.jsxs("div",{className:"scope-meta",children:[l.jsxs("span",{className:"scope-meta-mono",children:["— ",i.n," · ",i.en.toUpperCase()]}),l.jsx("h3",{className:"scope-meta-title",children:i.t}),l.jsx("p",{className:"scope-meta-body",children:i.d}),l.jsxs("span",{className:"scope-meta-tag",children:[l.jsx("span",{className:"scope-tag-dot","aria-hidden":"true"}),i.tag]})]})]},i.n))})]}),l.jsx("style",{children:Dv})]})}const Dv=`
.scope-section {
  color: var(--ink);
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
}

/* ===== Card grid ===== */
.scope-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px 32px;
}
@media (max-width: 980px) {
  .scope-grid { grid-template-columns: repeat(2, 1fr); gap: 40px 24px; }
}

.scope-card {
  display: flex;
  flex-direction: column;
}

/* ===== Mobile: horizontal scroll-snap carousel ===== */
@media (max-width: 560px) {
  .scope-grid {
    display: flex;
    grid-template-columns: none;
    gap: 16px;
    overflow-x: auto;
    overflow-y: visible;
    scroll-snap-type: x mandatory;
    scroll-padding-left: 20px;
    /* bleed past section padding so cards can edge-peek */
    margin-left: -20px;
    margin-right: -20px;
    padding: 4px 20px 8px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .scope-grid::-webkit-scrollbar { display: none; }
  .scope-card {
    flex: 0 0 78%;
    min-width: 0;
    scroll-snap-align: start;
  }
}

/* ===== Image / placeholder ===== */
.scope-imgph {
  position: relative;
  aspect-ratio: 4 / 5;
  width: 100%;
  border-radius: 2px;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 30% 20%, rgba(255,255,255,0.06), transparent 50%),
    radial-gradient(100% 70% at 80% 100%, rgba(138,106,76,0.18), transparent 60%),
    linear-gradient(180deg, #221b13 0%, #18130e 60%, #120e09 100%);
  color: var(--on-dark);
  display: flex;
  align-items: center;
  justify-content: center;
}
.scope-imgph.has-photo {
  background: var(--dark);
}
.scope-imgph-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.scope-imgph.has-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%);
  pointer-events: none;
}
.scope-imgph-label {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: clamp(13px, 1.4vw, 17px);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(243, 236, 225, 0.78);
}
.scope-imgph-corner {
  position: absolute;
  top: 14px;
  right: 16px;
  z-index: 1;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: rgba(243, 236, 225, 0.7);
}

/* ===== Meta ===== */
.scope-meta {
  padding-top: 20px;
}
.scope-meta-mono {
  display: block;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
  margin-bottom: 8px;
}
.scope-meta-title {
  font-size: 19px;
  font-weight: 500;
  color: var(--ink);
  margin: 0 0 8px;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.scope-meta-body {
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
  margin: 0 0 14px;
}
.scope-meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  border-top: 1px solid var(--line);
  padding-top: 8px;
}
.scope-tag-dot {
  width: 5px;
  height: 5px;
  background: var(--accent);
  display: inline-block;
  border-radius: 0;
}
`,Mv="/assets/re_1-iaNcuT_7.jpg",Ov="/assets/re_2-CcDcgcOi.jpg",_v="/assets/re_3-DPjtmN0S.jpg",Uv=[{star:5,t:"줄눈은 다 똑같은 줄 알았는데",name:"최OO 고객님",photo:{label:"BANPO",corner:"거실 특",src:Mv},body:"다른 곳에서 한 줄눈이 2년만에 변색됐어요. 디테일라인은 하루 종일 걸렸지만 마감이 차원이 다릅니다. 모서리, 코너, 실리콘까지 손이 갔어요. 비싸지만 다시 하라면 또 합니다."},{star:5,t:"대표님이 직접 오십니다",name:"정OO 고객님",photo:{label:"HANNAM",corner:"욕실",src:Ov},body:"견적부터 시공, A/S 안내까지 같은 분이세요. 중간에 누구한테 다시 설명할 필요가 없습니다. 시공도 깔끔하고, 시공 후에도 친절히 안내해 주시고요."},{star:5,t:"5년 보증서 진짜 줍니다",name:"강OO 고객님",photo:{label:"JAMSIL",corner:"욕실",src:_v},body:"대부분 구두 보증인데 여기는 서면으로 보증서를 줍니다. 솔직히 그거 하나만으로도 결정 났어요. 시공도 깔끔하고 청소까지 다 해주고 가시는 게 인상 깊었습니다."}];function Bv({n:i}){return l.jsx("div",{className:"rev-stars",role:"img","aria-label":`별점 5점 만점에 ${i}점`,children:[0,1,2,3,4].map(o=>l.jsx("svg",{className:o<i?"rev-star rev-star-filled":"rev-star rev-star-empty",width:"13",height:"13",viewBox:"0 0 13 13","aria-hidden":"true",children:l.jsx("path",{d:"M6.5 0l1.8 4.3 4.7.4-3.6 3 1.1 4.6L6.5 9.9 2.5 12.3l1.1-4.6L0 4.7l4.7-.4z"})},o))})}function Lv(){return l.jsxs("section",{id:"reviews",className:"rev-section bg-[var(--bg-2)] py-20 px-6 md:px-12 lg:px-20",children:[l.jsxs("div",{className:"max-w-7xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Reviews"}),l.jsxs("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:[l.jsx("span",{className:"md:block text-[var(--accent)]",children:"지금까지 2,000세대 이상의"})," ",l.jsx("span",{className:"md:block",children:"가족이 맡겨 주셨습니다"})]}),l.jsxs("p",{className:"text-[var(--muted)] mt-1 sm:mt-3 text-base max-w-[56ch]",children:["실제 시공 후 30일 내 작성된 후기 중 일부입니다.",l.jsx("br",{}),"좋은 말씀도, 아쉬운 말씀도 모두 받고 있습니다."]})]}),l.jsx("div",{className:"rev-grid mt-12",children:Uv.map(i=>l.jsxs("article",{className:"rev-card",children:[l.jsx("div",{className:"rev-card-photo",children:l.jsxs("div",{className:`rev-imgph ${i.photo.src?"has-photo":""}`,children:[i.photo.src?l.jsx("img",{src:i.photo.src,alt:`${i.photo.label} · ${i.photo.corner}`,className:"rev-imgph-img",loading:"lazy"}):l.jsx("span",{className:"rev-imgph-label","aria-hidden":"true",children:i.photo.label}),l.jsx("span",{className:"rev-imgph-corner","aria-hidden":"true",children:i.photo.corner})]})}),l.jsxs("div",{className:"rev-card-body",children:[l.jsx(Bv,{n:i.star}),l.jsxs("h3",{className:"rev-card-title",children:["“",i.t,"”"]}),l.jsx("p",{className:"rev-card-text",children:i.body}),l.jsx("div",{className:"rev-card-footer",children:l.jsx("div",{className:"rev-card-name",children:i.name})})]})]},i.name))})]}),l.jsx("style",{children:Hv})]})}const Hv=`
.rev-section {
  color: var(--ink);
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
}

/* ===== Card grid ===== */
.rev-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
@media (max-width: 900px) {
  .rev-grid { grid-template-columns: 1fr; }
}

.rev-card {
  display: flex;
  flex-direction: column;
  background: var(--paper);
  border-right: 1px solid var(--line);
  height: 100%;
}
.rev-card:last-child { border-right: none; }
@media (max-width: 900px) {
  .rev-card {
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
  .rev-card:last-child { border-bottom: none; }
}

/* ===== Mobile: horizontal scroll-snap carousel ===== */
@media (max-width: 560px) {
  .rev-grid {
    display: flex;
    grid-template-columns: none;
    gap: 16px;
    overflow-x: auto;
    overflow-y: visible;
    scroll-snap-type: x mandatory;
    scroll-padding-left: 20px;
    margin-left: -20px;
    margin-right: -20px;
    padding: 4px 20px 8px;
    border-top: none;
    border-bottom: none;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .rev-grid::-webkit-scrollbar { display: none; }
  .rev-card {
    flex: 0 0 85%;
    min-width: 0;
    scroll-snap-align: start;
    border-right: none;
    border-bottom: none;
  }
}

.rev-card-photo { padding: 0; }
.rev-imgph {
  position: relative;
  aspect-ratio: 4 / 3;
  width: 100%;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 30% 20%, rgba(255,255,255,0.07), transparent 50%),
    radial-gradient(100% 70% at 80% 100%, rgba(138,106,76,0.20), transparent 60%),
    linear-gradient(180deg, #221b13 0%, #18130e 60%, #120e09 100%);
  color: #f3ece1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rev-imgph.has-photo { background: var(--dark); }
.rev-imgph-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.rev-imgph.has-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%);
  pointer-events: none;
}
.rev-imgph-label {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: clamp(13px, 1.4vw, 17px);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(243, 236, 225, 0.78);
}
.rev-imgph-corner {
  position: absolute;
  top: 14px;
  right: 16px;
  z-index: 1;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: rgba(243, 236, 225, 0.85);
  text-transform: uppercase;
}

.rev-card-body {
  padding: 32px 36px 36px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
@media (max-width: 560px) {
  .rev-card-body { padding: 28px 24px 28px; }
}

/* ===== Stars ===== */
.rev-stars { display: inline-flex; gap: 2px; margin-bottom: 18px; }
.rev-star-filled { fill: var(--accent); }
.rev-star-empty { fill: var(--bg-2); }

/* ===== Quote title ===== */
.rev-card-title {
  font-weight: 500;
  line-height: 1.3;
  font-size: clamp(20px, 1.5vw, 24px);
  color: var(--ink);
  margin: 0 0 18px;
  letter-spacing: -0.01em;
}

/* ===== Body ===== */
.rev-card-text {
  color: var(--muted);
  font-size: 14.5px;
  line-height: 1.7;
  margin: 0 0 32px;
}

/* ===== Card footer ===== */
.rev-card-footer {
  margin-top: auto;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.rev-card-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
}
`,Xs="spc:quote-prefill",Ko="spc:quote-prefill-changed",Yv={화장실:"화장실","거실 바닥":"거실",현관:"현관",베란다:"베란다",세탁실:"기타","다용도/실외기실":"기타"};function Gv(i){return Yv[i]??"기타"}function qv(i){const o=new Set;for(const c of i)o.add(Gv(c));return Array.from(o)}const qt={화장실:{label:"화장실",en:"BATHROOM",icon:"🛁",rec:"kera",materialLocked:!0,multiple:!0,typeAxis:{lbl:"타입",options:["욕조형","샤워부스형"]},scopeAxis:{lbl:"범위",options:["바닥만","전체(바닥+벽)"]},variants:[{id:"bt-floor",label:"욕조형 · 바닥만",type:"욕조형",scope:"바닥만",kera:{신축:40,구축:45},poly:null},{id:"bt-full",label:"욕조형 · 전체 (바닥+벽)",type:"욕조형",scope:"전체(바닥+벽)",kera:{신축:110,구축:115},poly:null},{id:"sh-floor",label:"샤워부스형 · 바닥만",type:"샤워부스형",scope:"바닥만",kera:{신축:45,구축:50},poly:null},{id:"sh-full",label:"샤워부스형 · 전체 (바닥+벽)",type:"샤워부스형",scope:"전체(바닥+벽)",kera:{신축:115,구축:120},poly:null}]},"거실 바닥":{label:"거실 바닥",en:"LIVING FLOOR",icon:"🛋️",rec:"kera",materialLocked:!0,note:"34평 이하 기준",variants:[{id:"lv",label:"34평 미만",kera:{신축:150,구축:150},poly:null}]},현관:{label:"현관",en:"ENTRANCE",icon:"🚪",rec:"poly",materialLocked:!1,variants:[{id:"ent",label:"바닥",kera:{신축:25,구축:25},poly:{신축:5,구축:10}}]},세탁실:{label:"세탁실",en:"LAUNDRY",icon:"🧺",rec:"poly",materialLocked:!1,variants:[{id:"ldy",label:"바닥",kera:{신축:30,구축:30},poly:{신축:15,구축:15}}]},베란다:{label:"베란다",en:"VERANDA",icon:"🌿",rec:"poly",materialLocked:!1,variants:[{id:"ver",label:"바닥",kera:{신축:30,구축:30},poly:{신축:15,구축:15}}]},"다용도/실외기실":{label:"다용도/실외기실",en:"UTILITY",icon:"🪟",rec:"poly",materialLocked:!1,variants:[{id:"utl",label:"바닥",kera:{신축:20,구축:20},poly:{신축:15,구축:15}}]}},Fs={kera:"케라폭시",poly:"폴리우레아"},Oo={1:{name:"세트 1",sub:"기본",desc:"화장실 바닥 ×2 + 현관",prices:{신축:80,구축:95},components:[{space:"화장실",variantId:"bt-floor",material:"kera"},{space:"화장실",variantId:"sh-floor",material:"kera"},{space:"현관",variantId:"ent",material:"poly"}],services:[]},2:{name:"세트 2",sub:"표준",desc:"세트 1 + 욕조벽 or 샤워벽 3면 ×1곳",prices:{신축:150,구축:165},components:[{space:"화장실",variantId:"bt-full",material:"kera"},{space:"화장실",variantId:"sh-floor",material:"kera"},{space:"현관",variantId:"ent",material:"poly"}],services:[]},3:{name:"세트 3",sub:"완성",desc:"화장실 바닥 ×2 + 전체벽 ×2 + 현관",prices:{신축:220,구축:235},components:[{space:"화장실",variantId:"bt-full",material:"kera"},{space:"화장실",variantId:"sh-full",material:"kera"},{space:"현관",variantId:"ent",material:"poly"}],services:[]},4:{name:"세트 4",sub:"확장",desc:"세트 2 + 세탁실",prices:{신축:165,구축:180},components:[{space:"화장실",variantId:"bt-full",material:"kera"},{space:"화장실",variantId:"sh-floor",material:"kera"},{space:"현관",variantId:"ent",material:"poly"},{space:"세탁실",variantId:"ldy",material:"poly"}],services:[]}},Vv=["화장실","거실 바닥","현관","세탁실","베란다","다용도/실외기실"],ri=(i,o)=>qt[i]?.variants.find(c=>c.id===o),Qo=(i,o)=>({"욕조형|바닥만":"bt-floor","욕조형|전체(바닥+벽)":"bt-full","샤워부스형|바닥만":"sh-floor","샤워부스형|전체(바닥+벽)":"sh-full"})[`${i}|${o}`]??"bt-floor",Xo=(i,o)=>{const c=qt[i.space],d=ri(i.space,i.variantId);if(!c||!d)return null;const p=c.materialLocked?c.rec:i.material,m=d[p];return m?m[o]:null},Bs=()=>`sel-${Math.random().toString(36).slice(2,9)}-${Date.now().toString(36)}`,pl=i=>i.toLocaleString("ko-KR");function Zv(){const[i,o]=v.useState("신축"),[c,d]=v.useState([]),[p,m]=v.useState(null),[f,b]=v.useState(!1),[g,x]=v.useState(!1),j=c.filter(B=>B.space==="화장실"),N=j.length>=1,U=j.length>=2,Z=B=>c.some(ne=>ne.space===B),S=()=>m(null),V=B=>{if(S(),Z(B))d(ne=>ne.filter(ie=>ie.space!==B));else{const ne=qt[B],ie=ne.variants[0];d(P=>[...P,{key:Bs(),space:B,variantId:ie.id,material:ne.rec}])}},L=()=>{S(),d(N?B=>B.filter(ne=>ne.space!=="화장실"):B=>[...B,{key:Bs(),space:"화장실",variantId:"bt-floor",material:"kera"}])},H=()=>{if(N)if(S(),U){const ne=c.map((ie,P)=>ie.space==="화장실"?P:-1).filter(ie=>ie>=0)[1];d(ie=>ie.filter((P,se)=>se!==ne))}else{const B=c.find(se=>se.space==="화장실"),ie=(B?ri("화장실",B.variantId)?.type:void 0)==="욕조형"?"샤워부스형":"욕조형",P=Qo(ie,"바닥만");d(se=>[...se,{key:Bs(),space:"화장실",variantId:P,material:"kera"}])}},q=B=>{if(p===B){m(null),d([]);return}const ie=Oo[B].components.map(P=>({key:Bs(),space:P.space,variantId:P.variantId,material:P.material}));d(ie),m(B)},Y=(B,ne)=>{S(),d(ie=>ie.map(P=>P.key===B?{...P,...ne}:P))},Q=B=>{S(),d(ne=>ne.filter(ie=>ie.key!==B))},J=()=>{d([]),m(null)},$=v.useMemo(()=>{const B=c.filter(R=>R.space==="화장실"),ne=c.map(R=>{const K=qt[R.space],ee=ri(R.space,R.variantId),ye=K.materialLocked?K.rec:R.material,he=Xo(R,i),w=B.length>1&&R.space==="화장실";return{key:R.key,space:R.space,icon:K.icon,label:`${R.space}${w?" · "+ee.label:""}`,material:ye,unit:he}}),ie=ne.reduce((R,K)=>R+(K.unit??0),0),P=ne.some(R=>R.unit===null),se=p?Oo[p]:null,Ue=se?se.prices[i]:ie,we=se?Math.max(0,ie-Ue):0;return{lineItems:ne,itemsSum:ie,hasNull:P,finalTotal:Ue,savings:we,set:se}},[c,i,p]),I=()=>{if(c.length===0)return;const B=[];B.push(`[가격 계산기에서 전달된 구성 · ${i} 기준]`),$.set&&B.push(`✓ ${$.set.name} · ${$.set.sub} (${$.set.desc})`),B.push("");const ne=c.filter(se=>se.space==="화장실").length;let ie=0;for(const se of c){const Ue=qt[se.space],we=ri(se.space,se.variantId),R=Ue.materialLocked?Ue.rec:se.material,K=Fs[R],ee=Xo(se,i),ye=ee===null?"별도 견적":`${ee}만원`;let he;se.space==="화장실"?(ie+=1,he=`화장실${ne>1?` ${ie}`:""} · ${we.label}`):Ue.variants.length>1||we.label!=="바닥"?he=`${se.space} · ${we.label}`:he=se.space,B.push(`· ${he} · ${K} — ${ye}`)}if($.set&&$.set.services.length>0){B.push(""),B.push("함께 제공 서비스:");for(const se of $.set.services)B.push(`· ${se}`)}B.push(""),B.push("───────────"),$.set&&$.savings>0&&(B.push(`개별 합계: ${$.itemsSum}만원`),B.push(`세트 적용: -${$.savings}만원`)),B.push(`예상 견적가: ${$.finalTotal}만원${$.hasNull?" +α":""} (VAT 별도, 34평·300각 타일 기준)`),B.push("※정확한 금액은 유선상담 진행 후 안내드립니다.");const P={areas:qv(c.map(se=>se.space)),message:B.join(`
`).slice(0,500)};try{sessionStorage.setItem(Xs,JSON.stringify(P)),window.dispatchEvent(new CustomEvent(Ko))}catch{}x(!0)},ke=()=>{x(!1);const B=document.querySelector("#quote");B&&B.scrollIntoView({behavior:"smooth"})};return v.useEffect(()=>{if(!g)return;const B=ie=>{ie.key==="Escape"&&x(!1)};document.addEventListener("keydown",B);const ne=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",B),document.body.style.overflow=ne}},[g]),l.jsxs("section",{id:"calc",className:"spc-section py-20 px-6 md:px-12 lg:px-20",children:[l.jsxs("div",{className:"spc-container max-w-7xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Price Calculator"}),l.jsxs("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:[l.jsxs("span",{className:"md:block",children:["공간을 고르면,",l.jsx("br",{})]})," ",l.jsx("span",{className:"md:block",children:"가격이 바로 보입니다"})]}),l.jsx("p",{className:"text-stone-500 mt-1 sm:mt-3 text-base max-w-[56ch]",children:"필요한 공간만 골라 실시간 견적을 확인하세요"}),l.jsxs("div",{className:"spc-info-chips mt-5",children:[l.jsx("span",{className:"spc-info-chip",children:"34평 이하 기준"}),l.jsx("span",{className:"spc-info-chip",children:"300각 타일 기준"}),l.jsx("span",{className:"spc-info-chip",children:"VAT 별도"})]})]}),l.jsxs("div",{className:"spc-body",children:[l.jsxs("div",{className:"spc-left",children:[l.jsxs("div",{className:"spc-step",children:[l.jsxs("div",{className:"spc-step-head",children:[l.jsx("div",{className:"spc-step-num",children:"01"}),l.jsxs("div",{className:"spc-step-titles",children:[l.jsx("div",{className:"spc-step-title",children:"시공할 공간을 선택해 주세요"}),l.jsx("div",{className:"spc-step-sub",children:"여러 공간을 자유롭게 조합하세요 · 화장실은 최대 2곳까지"})]}),c.length>0&&l.jsx("button",{type:"button",className:"spc-step-action",onClick:J,children:"전체 초기화"})]}),l.jsx("div",{className:"spc-step-body",children:l.jsxs("div",{className:"spc-space-grid",children:[l.jsx(_o,{icon:qt.화장실.icon,label:"화장실 1",en:"BATHROOM",selected:N,onClick:L}),l.jsx(_o,{icon:qt.화장실.icon,label:"화장실 (추가)",en:"BATHROOM +",selected:U,disabled:!N,onClick:H}),Vv.slice(1).map(B=>l.jsx(_o,{icon:qt[B].icon,label:qt[B].label,en:qt[B].en,selected:Z(B),onClick:()=>V(B)},B))]})})]}),l.jsxs("div",{className:"spc-step",children:[l.jsxs("button",{type:"button",className:"spc-accordion-head",onClick:()=>b(B=>!B),"aria-expanded":f,children:[l.jsx("div",{className:"spc-step-num",children:"02"}),l.jsxs("div",{className:"spc-step-titles",children:[l.jsx("div",{className:"spc-step-title",children:"또는 간편 세트 패키지로 선택"}),l.jsx("div",{className:"spc-step-sub",children:"자주 함께 시공되는 4가지 구성"})]}),l.jsx("span",{className:"spc-accordion-chev","aria-hidden":"true",children:f?"−":"+"})]}),f&&l.jsxs("div",{className:"spc-step-body",children:[l.jsx("div",{className:"spc-set-grid",children:["1","2","3","4"].map(B=>l.jsx(Kv,{id:B,set:Oo[B],selected:p===B,houseType:i,onPick:()=>q(B)},B))}),l.jsx("p",{className:"spc-set-note",children:"※ 세트 가격은 개별 선택 합산가에서 세트 할인 10만원이 적용된 금액입니다."})]})]}),c.length>0&&l.jsxs("div",{className:"spc-step",children:[l.jsxs("div",{className:"spc-step-head",children:[l.jsx("div",{className:"spc-step-num",children:"03"}),l.jsxs("div",{className:"spc-step-titles",children:[l.jsx("div",{className:"spc-step-title",children:"세부 옵션을 조정해 보세요"}),l.jsx("div",{className:"spc-step-sub",children:"타입 · 범위 · 자재를 변경하면 견적이 실시간으로 업데이트됩니다"})]})]}),l.jsx("div",{className:"spc-step-body",children:l.jsx("div",{className:"spc-selrow-list",children:c.map((B,ne)=>l.jsx(Qv,{sel:B,houseType:i,bathroomIndex:B.space==="화장실"?j.findIndex(ie=>ie.key===B.key):-1,bathroomCount:j.length,onUpdate:ie=>Y(B.key,ie),onRemove:()=>Q(B.key)},B.key))})})]})]}),l.jsx("aside",{className:"spc-right",children:l.jsxs("div",{className:"spc-result",children:[l.jsx("div",{className:"spc-result-eyebrow",children:l.jsx("span",{className:"spc-result-ht-lbl",children:"줄눈 시공 계산기"})}),l.jsxs("div",{className:"spc-result-ht",children:[l.jsx("span",{className:"spc-result-ht-lbl",children:"주거 유형"}),l.jsx("div",{className:"spc-ht-toggle",children:["신축","구축"].map(B=>l.jsx("button",{type:"button",className:`spc-ht-btn ${i===B?"on":""}`,onClick:()=>o(B),children:B},B))})]}),$.set&&l.jsxs("div",{className:"spc-set-banner",children:[l.jsxs("div",{className:"spc-set-banner-meta",children:[l.jsx("span",{className:"spc-set-banner-lbl",children:"★ SET APPLIED"}),l.jsxs("span",{className:"spc-set-banner-name",children:[$.set.name," ",l.jsxs("span",{className:"spc-set-banner-sub",children:["· ",$.set.sub]})]})]}),l.jsx("button",{type:"button",className:"spc-set-banner-clear",onClick:S,"aria-label":"세트 해제",children:"×"})]}),c.length===0?l.jsxs("div",{className:"spc-result-empty",children:["좌측에서 공간을 개별로 선택하거나,",l.jsx("br",{}),"세트 패키지를 골라 보세요."]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"spc-result-section",children:[l.jsxs("div",{className:"spc-result-section-lbl",children:["선택 항목 · ",$.lineItems.length,"건"]}),l.jsx("ul",{className:"spc-line-items",children:$.lineItems.map(B=>l.jsxs("li",{className:"spc-line-item",children:[l.jsxs("div",{className:"spc-li-main",children:[l.jsx("span",{className:"spc-li-icon","aria-hidden":"true",children:B.icon}),l.jsxs("div",{className:"spc-li-text",children:[l.jsx("div",{className:"spc-li-label",children:B.label}),l.jsxs("div",{className:"spc-li-meta",children:[Fs[B.material]," · ",i]})]})]}),l.jsx("div",{className:"spc-li-price",children:B.unit===null?l.jsx("span",{className:"spc-li-quote",children:"별도 견적"}):l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"spc-li-val",children:pl(B.unit)}),l.jsx("span",{className:"spc-li-unit",children:"만원"})]})})]},B.key))})]}),$.set&&$.set.services.length>0&&l.jsxs("div",{className:"spc-result-services",children:[l.jsx("div",{className:"spc-result-section-lbl",children:"+ 함께 제공되는 서비스"}),l.jsx("ul",{className:"spc-services-list",children:$.set.services.map(B=>l.jsxs("li",{className:"spc-service-item",children:["✓ ",B]},B))})]}),l.jsxs("div",{className:"spc-totals",children:[$.set&&l.jsxs("div",{className:"spc-subtotal-row",children:[l.jsx("span",{className:"spc-totals-lbl",children:"개별 합계"}),l.jsxs("span",{className:"spc-subtotal-val",children:[l.jsx("span",{className:"strike",children:pl($.itemsSum)}),l.jsx("span",{className:"spc-totals-suffix",children:"만원"})]})]}),$.set&&$.savings>0&&l.jsxs("div",{className:"spc-discount-note",children:["세트 적용 −",pl($.savings),"만원"]}),l.jsxs("div",{className:"spc-final-row",children:[l.jsx("span",{className:"spc-totals-lbl spc-totals-lbl-accent",children:"최종 견적가"}),l.jsxs("span",{className:"spc-final-price",children:[l.jsx("span",{className:"spc-final-val",children:pl($.finalTotal)}),l.jsx("span",{className:"spc-totals-suffix spc-totals-suffix-lg",children:"만원"}),$.hasNull&&l.jsx("span",{className:"spc-hasnull",children:"+α"})]})]}),$.hasNull&&l.jsx("div",{className:"spc-hasnull-note",children:"‘별도 견적’ 항목이 포함되어 있어 현장 확인 후 안내드립니다."})]}),l.jsx("button",{type:"button",className:"spc-cta",onClick:I,children:"이 구성으로 견적 받기 →"})]}),l.jsxs("div",{className:"spc-policy",children:[l.jsx("span",{className:"spc-policy-chip",children:"📷 원격 견적"}),l.jsx("span",{className:"spc-policy-chip",children:"💡 5년 A/S · 케라폭시"}),l.jsx("span",{className:"spc-policy-chip",children:"✓ VAT 별도"})]}),l.jsx("p",{className:"spc-fineprint",children:"※ 34평 이하 · 300각 타일 기준 예상가. 정확한 금액은 사진·정보 확인 후 서면 견적서로 안내드립니다."})]})})]})]}),g&&l.jsx("div",{className:"spc-modal-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"spc-modal-title",onClick:()=>x(!1),children:l.jsxs("div",{className:"spc-modal",onClick:B=>B.stopPropagation(),children:[l.jsx("button",{type:"button",className:"spc-modal-close",onClick:()=>x(!1),"aria-label":"닫기",children:"×"}),l.jsx("span",{className:"spc-modal-eyebrow",children:"견적 전달 완료"}),l.jsx("h3",{id:"spc-modal-title",className:"spc-modal-title",children:"견적 구성이 자동으로 담겼습니다"}),l.jsxs("p",{className:"spc-modal-body",children:[l.jsx("strong",{children:"이름 · 연락처 · 시공 위치 · 희망 날짜"}),l.jsx("br",{}),"4가지 정보만 입력해 주시면",l.jsx("br",{}),"빠른 시간 내 유선으로 안내드리겠습니다."]}),l.jsx("button",{type:"button",className:"spc-modal-cta",onClick:ke,children:"견적 폼으로 이동 →"})]})}),l.jsx("style",{children:Xv})]})}function _o({icon:i,label:o,en:c,selected:d,disabled:p,onClick:m}){return l.jsxs("button",{type:"button",className:`spc-space-card ${d?"on":""} ${p?"is-disabled":""}`,onClick:m,disabled:p,"aria-pressed":d,children:[l.jsx("span",{className:"spc-sc-icon","aria-hidden":"true",children:i}),l.jsxs("span",{className:"spc-sc-meta",children:[l.jsx("span",{className:"spc-sc-label",children:o}),l.jsx("span",{className:"spc-sc-en",children:c})]}),l.jsx("span",{className:"spc-sc-action","aria-hidden":"true",children:p?"🔒":d?"✓":"＋"})]})}function Kv({id:i,set:o,selected:c,houseType:d,onPick:p}){return l.jsxs("div",{className:`spc-set-card ${c?"on":""}`,children:[l.jsxs("div",{className:"spc-set-head",children:[l.jsxs("span",{className:"spc-set-num",children:["SET 0",i]}),l.jsxs("h3",{className:"spc-set-name",children:[o.name," ",l.jsxs("span",{className:"spc-set-sub",children:["· ",o.sub]})]})]}),l.jsx("p",{className:"spc-set-desc",children:o.desc}),l.jsxs("div",{className:"spc-set-prices",children:[l.jsxs("div",{className:"spc-set-price",children:[l.jsx("span",{className:"spc-set-price-lbl",children:"신축"}),l.jsx("span",{className:"spc-set-price-val",children:pl(o.prices.신축)}),l.jsx("span",{className:"spc-set-price-unit",children:"만원"})]}),l.jsxs("div",{className:"spc-set-price",children:[l.jsx("span",{className:"spc-set-price-lbl",children:"구축"}),l.jsx("span",{className:"spc-set-price-val",children:pl(o.prices.구축)}),l.jsx("span",{className:"spc-set-price-unit",children:"만원"})]})]}),o.services.length>0&&l.jsxs("div",{className:"spc-set-services",children:[l.jsx("div",{className:"spc-set-services-lbl",children:"+ 함께 제공"}),l.jsx("ul",{children:o.services.map(m=>l.jsxs("li",{children:["· ",m]},m))})]}),l.jsx("button",{type:"button",className:"spc-set-cta",onClick:p,children:c?"✓ 적용 중 · 다시 누르면 해제":"이 세트로 선택 →"}),l.jsxs("p",{className:"spc-set-note-inner",children:[d==="신축"?"신축":"구축"," 기준"]})]})}function Qv({sel:i,houseType:o,bathroomIndex:c,bathroomCount:d,onUpdate:p,onRemove:m}){const f=qt[i.space],b=ri(i.space,i.variantId),g=i.space==="화장실",x=f.materialLocked?f.rec:i.material,j=Xo(i,o),N=S=>{if(!g)return;const V=b.scope??"바닥만";p({variantId:Qo(S,V)})},U=S=>{if(!g)return;const V=b.type??"욕조형";p({variantId:Qo(V,S)})},Z=g&&d>1?`${f.label} ${c+1}`:f.label;return l.jsxs("div",{className:"spc-sel-row",children:[l.jsxs("div",{className:"spc-sel-row-head",children:[l.jsxs("div",{className:"spc-sel-row-title",children:[l.jsx("span",{className:"spc-sr-icon","aria-hidden":"true",children:f.icon}),l.jsx("span",{children:Z})]}),l.jsx("button",{type:"button",className:"spc-sel-x",onClick:m,"aria-label":"이 항목 삭제",children:"×"})]}),l.jsxs("div",{className:"spc-sel-row-body",children:[g&&f.typeAxis&&l.jsxs("div",{className:"spc-sr-block",children:[l.jsx("div",{className:"spc-sr-lbl",children:f.typeAxis.lbl}),l.jsx("div",{className:"spc-sr-chips",children:f.typeAxis.options.map(S=>l.jsx("button",{type:"button",className:`spc-sr-chip ${b.type===S?"on":""}`,onClick:()=>N(S),children:S},S))})]}),g&&f.scopeAxis&&l.jsxs("div",{className:"spc-sr-block",children:[l.jsx("div",{className:"spc-sr-lbl",children:f.scopeAxis.lbl}),l.jsx("div",{className:"spc-sr-chips",children:f.scopeAxis.options.map(S=>l.jsx("button",{type:"button",className:`spc-sr-chip ${b.scope===S?"on":""}`,onClick:()=>U(S),children:S},S))})]}),!g&&f.variants.length>1&&l.jsxs("div",{className:"spc-sr-block",children:[l.jsx("div",{className:"spc-sr-lbl",children:"옵션"}),l.jsx("div",{className:"spc-sr-chips",children:f.variants.map(S=>l.jsx("button",{type:"button",className:`spc-sr-chip ${i.variantId===S.id?"on":""}`,onClick:()=>p({variantId:S.id}),children:S.label},S.id))})]}),f.materialLocked?l.jsx("div",{className:"spc-sr-locked",children:"EPOXY ONLY · 물 접촉 환경 → 폴리우레아 시공 불가"}):l.jsxs("div",{className:"spc-sr-block",children:[l.jsxs("div",{className:"spc-sr-lbl",children:["자재 ",l.jsxs("span",{className:"spc-sr-lbl-aux",children:["권장 ",Fs[f.rec]]})]}),l.jsx("div",{className:"spc-sr-chips",children:["kera","poly"].map(S=>l.jsx("button",{type:"button",className:`spc-sr-chip ${x===S?"on":""}`,onClick:()=>p({material:S}),children:Fs[S]},S))})]}),l.jsxs("div",{className:"spc-sr-price",children:[l.jsxs("span",{className:"spc-sr-price-lbl",children:[o," · 예상가"]}),j===null?l.jsx("span",{className:"spc-sr-quote",children:"QUOTE NEEDED · 별도 견적"}):l.jsxs("span",{className:"spc-sr-price-val-wrap",children:[l.jsx("span",{className:"spc-sr-price-val",children:pl(j)}),l.jsx("span",{className:"spc-sr-price-unit",children:"만원"})]})]})]})]})}const Xv=`
.spc-section {
  --bg:#f7f4ef; --bg-2:#efeae1; --paper:#fbf9f5;
  --ink:#1c1916; --ink-2:#2d2926;
  --muted:#6f665a; --muted-2:#8c8276;
  --line:rgba(28,25,22,.12);
  --line-strong:rgba(28,25,22,.22);
  --accent:#8a6a4c; --accent-deep:#5e4733;
  --dark:#18130e; --on-dark:#f3ece1;
  --dark-line:rgba(255,255,255,.1);
  background: var(--bg);
  color: var(--ink);
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
}
.spc-section .serif { font-family: 'Noto Serif KR', serif; font-style: italic; }
.spc-section .mono { font-family: 'Pretendard Variable', 'Pretendard', sans-serif; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; }

/* Header chips */
.spc-info-chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-start; }
.spc-info-chip {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--muted);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 5px 12px;
  background: var(--paper);
}

/* Layout */
.spc-body {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  align-items: start;
}
@media (max-width: 980px) {
  .spc-body { grid-template-columns: 1fr; }
}

/* Step blocks */
.spc-step {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 22px 24px;
  margin-bottom: 18px;
}
.spc-step-head, .spc-accordion-head {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  text-align: left;
}
.spc-accordion-head {
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  color: inherit;
}
.spc-step-num {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 36px;
  font-weight: 400;
  color: var(--accent);
  line-height: 1;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
  min-width: 48px;
}
.spc-step-titles { flex: 1; }
.spc-step-title { font-size: 18px; font-weight: 600; color: var(--ink); }
.spc-step-sub { font-size: 13px; color: var(--muted); margin-top: 4px; }
.spc-step-action {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 6px 12px;
  cursor: pointer;
  transition: all .15s ease;
}
.spc-step-action:hover { color: var(--ink); border-color: var(--line-strong); }
.spc-step-body { margin-top: 18px; }
.spc-accordion-chev {
  font-size: 26px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted);
  font-weight: 300;
  background: var(--bg);
  transition: all .15s ease;
}
.spc-accordion-head:hover .spc-accordion-chev {
  color: var(--ink);
  border-color: var(--line-strong);
}
@media (max-width: 980px) {
  .spc-step { padding: 18px 18px; }
  .spc-step-num { font-size: 28px; min-width: 36px; }
  .spc-step-title { font-size: 16px; }
  .spc-accordion-chev { width: 32px; height: 32px; font-size: 22px; }
}

/* Space cards */
.spc-space-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
@media (max-width: 640px) {
  .spc-space-grid { grid-template-columns: 1fr; }
}
.spc-space-card {
  display: grid;
  grid-template-columns: 38px 1fr 24px;
  align-items: center;
  gap: 12px;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 14px 16px;
  cursor: pointer;
  font: inherit;
  color: inherit;
  text-align: left;
  transition: all .15s ease;
}
.spc-space-card:hover:not(.is-disabled):not(.on) {
  border-color: var(--line-strong);
  background: var(--paper);
}
.spc-space-card.on {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--on-dark);
}
.spc-space-card.on .spc-sc-en { color: rgba(255,255,255,.55); }
.spc-space-card.is-disabled {
  border-style: dashed;
  background: var(--bg-2);
  opacity: .45;
  cursor: not-allowed;
}
.spc-sc-icon { font-size: 24px; line-height: 1; }
.spc-sc-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.spc-sc-label { font-size: 15px; font-weight: 600; }
.spc-sc-en {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: var(--muted);
}
.spc-sc-action {
  font-size: 16px;
  color: var(--muted);
  text-align: center;
}
.spc-space-card.on .spc-sc-action { color: var(--on-dark); }

/* Set grid */
.spc-set-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}
@media (max-width: 1100px) {
  .spc-set-grid { grid-template-columns: 1fr; }
}
.spc-set-card {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  transition: border-color .15s ease;
}
.spc-set-card.on { border-color: var(--accent); }
.spc-set-card:hover { border-color: var(--line-strong); }
.spc-set-head { margin-bottom: 8px; }
.spc-set-num {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .16em;
  color: var(--muted);
  text-transform: uppercase;
  display: block;
  margin-bottom: 6px;
}
.spc-set-name {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 22px;
  line-height: 1.35;
  color: var(--ink);
  margin: 0;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}
.spc-set-sub {
  font-style: normal;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  margin-left: 4px;
}
.spc-set-desc {
  font-size: 13px;
  color: var(--muted);
  line-height: 1.55;
  margin: 0 0 14px;
}
.spc-set-prices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 12px;
  padding: 12px;
  background: var(--paper);
  border-radius: 2px;
}
.spc-set-price { display: flex; align-items: baseline; gap: 6px; }
.spc-set-price-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--muted);
  text-transform: uppercase;
}
.spc-set-price-val {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 22px;
  font-weight: 500;
  color: var(--ink);
  line-height: 1.35;
  margin-left: 4px;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}
.spc-set-price-unit {
  font-size: 11px;
  color: var(--muted);
  margin-left: 6px;
}
.spc-set-services { margin-bottom: 14px; }
.spc-set-services-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 6px;
}
.spc-set-services ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  color: var(--ink-2);
  line-height: 1.65;
}
.spc-set-cta {
  margin-top: auto;
  background: var(--ink);
  color: var(--on-dark);
  border: none;
  border-radius: 2px;
  padding: 12px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: .02em;
  transition: background .15s ease;
}
.spc-set-cta:hover { background: var(--accent-deep); }
.spc-set-card.on .spc-set-cta { background: var(--accent); }
.spc-set-card.on .spc-set-cta:hover { background: var(--accent-deep); }
.spc-set-note-inner {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--muted);
  text-transform: uppercase;
  margin: 8px 0 0;
  text-align: center;
}
.spc-set-note {
  font-size: 12px;
  color: var(--muted);
  margin-top: 14px;
  line-height: 1.55;
}

/* Selection rows */
.spc-selrow-list { display: flex; flex-direction: column; gap: 12px; }
.spc-sel-row {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 14px 16px;
}
.spc-sel-row-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}
.spc-sel-row-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 15px;
}
.spc-sr-icon { font-size: 18px; }
.spc-sel-x {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: transparent;
  border: 1px solid var(--line);
  color: var(--muted);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  transition: all .15s ease;
}
.spc-sel-x:hover { color: var(--ink); border-color: var(--line-strong); }
.spc-sel-row-body { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.spc-sr-block {}
.spc-sr-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 6px;
}
.spc-sr-lbl-aux {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  text-transform: none;
  letter-spacing: 0;
  font-size: 11px;
  color: var(--muted-2);
  margin-left: 6px;
}
.spc-sr-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.spc-sr-chip {
  font: inherit;
  font-size: 13px;
  color: var(--ink-2);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 6px 14px;
  cursor: pointer;
  transition: all .15s ease;
}
.spc-sr-chip:hover { border-color: var(--line-strong); }
.spc-sr-chip.on {
  background: var(--ink);
  color: var(--on-dark);
  border-color: var(--ink);
}
.spc-sr-locked {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .1em;
  color: var(--muted);
  background: var(--bg-2);
  border-radius: 2px;
  padding: 8px 12px;
}
.spc-sr-price {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-top: 10px;
  margin-top: 4px;
  border-top: 1px dashed var(--line);
}
.spc-sr-price-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: var(--muted);
  text-transform: uppercase;
}
.spc-sr-price-val-wrap { display: inline-flex; align-items: baseline; gap: 6px; }
.spc-sr-price-val {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 26px;
  color: var(--ink);
  line-height: 1.35;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}
.spc-sr-price-unit { font-size: 12px; color: var(--muted); }
.spc-sr-quote {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 12px;
  letter-spacing: .1em;
  color: var(--accent);
}

/* Result panel */
.spc-right { position: sticky; top: 88px; }
@media (max-width: 980px) {
  .spc-right { position: static; }
}
.spc-result {
  background: var(--dark);
  color: var(--on-dark);
  border-radius: 2px;
  padding: 24px;
}
.spc-result-eyebrow {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .16em;
  color: rgba(255,255,255,.45);
  text-transform: uppercase;
  margin-bottom: 18px;
}
.spc-result-ht {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--dark-line);
  margin-bottom: 16px;
}
.spc-result-ht-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: rgba(255,255,255,.55);
  text-transform: uppercase;
}
.spc-ht-toggle {
  display: inline-flex;
  background: rgba(255,255,255,.08);
  border-radius: 2px;
  padding: 3px;
}
.spc-ht-btn {
  background: transparent;
  border: none;
  color: rgba(255,255,255,.55);
  padding: 6px 16px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all .15s ease;
}
.spc-ht-btn.on { background: var(--on-dark); color: var(--dark); }

.spc-set-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(138,106,76,.18);
  border: 1px solid rgba(138,106,76,.4);
  border-radius: 2px;
  padding: 10px 14px;
  margin-bottom: 16px;
}
.spc-set-banner-meta { display: flex; flex-direction: column; gap: 2px; }
.spc-set-banner-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: rgba(255,255,255,.6);
}
.spc-set-banner-name { font-size: 14px; font-weight: 600; }
.spc-set-banner-sub { font-weight: 400; color: rgba(255,255,255,.6); }
.spc-set-banner-clear {
  background: transparent;
  border: 1px solid rgba(255,255,255,.2);
  color: var(--on-dark);
  width: 26px; height: 26px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
}
.spc-set-banner-clear:hover { background: rgba(255,255,255,.08); }

.spc-result-empty {
  text-align: center;
  padding: 28px 8px;
  color: rgba(255,255,255,.55);
  font-size: 13px;
  line-height: 1.6;
}
.spc-result-section { margin-bottom: 16px; }
.spc-result-section-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: rgba(255,255,255,.5);
  text-transform: uppercase;
  margin-bottom: 10px;
}
.spc-line-items { list-style: none; padding: 0; margin: 0; }
.spc-line-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--dark-line);
}
.spc-line-item:last-child { border-bottom: none; }
.spc-li-main { display: flex; gap: 10px; align-items: center; min-width: 0; }
.spc-li-icon { font-size: 18px; }
.spc-li-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.spc-li-label { font-size: 13px; font-weight: 500; }
.spc-li-meta {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .1em;
  color: rgba(255,255,255,.5);
  text-transform: uppercase;
}
.spc-li-price { display: inline-flex; align-items: baseline; gap: 6px; white-space: nowrap; }
.spc-li-val {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 20px;
  line-height: 1.35;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}
.spc-li-unit { font-size: 11px; color: rgba(255,255,255,.55); }
.spc-li-quote {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .1em;
  color: #d8a373;
}

.spc-result-services {
  background: rgba(255,255,255,.04);
  border-radius: 2px;
  padding: 12px 14px;
  margin-bottom: 16px;
}
.spc-services-list { list-style: none; padding: 0; margin: 0; }
.spc-service-item {
  font-size: 12px;
  color: rgba(255,255,255,.78);
  line-height: 1.8;
}

.spc-totals {
  padding-top: 16px;
  border-top: 1px solid var(--dark-line);
  margin-bottom: 20px;
}
.spc-totals-lbl {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .14em;
  color: rgba(255,255,255,.55);
  text-transform: uppercase;
}
.spc-totals-lbl-accent { color: rgba(255,255,255,.78); }
.spc-subtotal-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 6px;
}
.spc-subtotal-val .strike {
  text-decoration: line-through;
  color: rgba(255,255,255,.4);
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 16px;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
}
.spc-totals-suffix { font-size: 11px; color: rgba(255,255,255,.4); margin-left: 6px; }
.spc-totals-suffix-lg { font-size: 14px; color: rgba(255,255,255,.7); }
.spc-discount-note {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .12em;
  color: #d8a373;
  text-align: right;
  margin-bottom: 12px;
  text-transform: uppercase;
}
.spc-final-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 10px;
}
.spc-final-price { display: inline-flex; align-items: baseline; gap: 8px; }
.spc-final-val {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 44px;
  line-height: 1.35;
  font-variant-numeric: lining-nums;
  font-feature-settings: "lnum" 1;
  color: var(--on-dark);
}
.spc-hasnull {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #d8a373;
  margin-left: 6px;
}
.spc-hasnull-note {
  font-size: 11px;
  color: rgba(255,255,255,.55);
  margin-top: 8px;
}

.spc-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  background: var(--on-dark);
  color: var(--dark);
  border: none;
  border-radius: 2px;
  padding: 14px 20px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  margin-bottom: 18px;
  transition: background .25s ease;
  letter-spacing: -0.005em;
}
.spc-cta:hover { background: #fff; }

.spc-policy {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.spc-policy-chip {
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .1em;
  color: rgba(255,255,255,.7);
  background: rgba(255,255,255,.06);
  border-radius: 2px;
  padding: 5px 10px;
}
.spc-fineprint {
  font-size: 11px;
  color: rgba(255,255,255,.45);
  line-height: 1.6;
  margin: 0;
}

/* ===== Modal ===== */
.spc-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(24, 19, 14, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: spc-fade-in .15s ease-out;
}
.spc-modal {
  position: relative;
  width: 100%;
  max-width: 440px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 40px 32px 32px;
  text-align: center;
  color: var(--ink);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
  animation: spc-modal-in .2s ease-out;
}
.spc-modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  color: var(--muted);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  border-radius: 2px;
  transition: background .15s ease, color .15s ease;
}
.spc-modal-close:hover {
  background: var(--bg-2);
  color: var(--ink);
}
.spc-modal-eyebrow {
  display: inline-block;
  font-family: 'Pretendard Variable', 'Pretendard', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 16px;
}
.spc-modal-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 16px;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.spc-modal-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0 0 28px;
}
.spc-modal-body strong {
  color: var(--ink-2);
  font-weight: 500;
}
.spc-modal-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background: var(--ink);
  color: var(--paper);
  border: none;
  border-radius: 2px;
  padding: 14px 20px;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  letter-spacing: -0.005em;
  transition: background .2s ease;
  font-family: inherit;
}
.spc-modal-cta:hover { background: var(--accent-deep); }
@keyframes spc-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes spc-modal-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
`,$v="/assets/grouting-Bwtwubk9.jpg",Jv="/assets/grouting_m-MwMcW6AJ.jpg",Wv=["Since 2019","누적 2,000+ 현장","전 시공 대표 직접 마감"];function Pv(){return l.jsxs("section",{id:"about",className:"ab-section",children:[l.jsxs("div",{className:"ab-photo-wrap","aria-hidden":"true",children:[l.jsxs("picture",{children:[l.jsx("source",{media:"(max-width: 900px)",srcSet:Jv}),l.jsx("img",{src:$v,alt:"",className:"ab-photo",loading:"lazy"})]}),l.jsx("div",{className:"ab-photo-fade"})]}),l.jsx("div",{className:"ab-text-outer px-6 md:px-12 lg:px-20",children:l.jsx("div",{className:"max-w-7xl mx-auto",children:l.jsxs("div",{className:"ab-text",children:[l.jsx("span",{className:"ab-eyebrow",children:"About Detailline"}),l.jsxs("h2",{className:"ab-headline",children:["보이지 않는",l.jsx("br",{}),"한 줄에도,",l.jsx("br",{}),l.jsx("span",{className:"ab-accent",children:"집요한 정성."})]}),l.jsxs("p",{className:"ab-body",children:["줄눈 한 줄은 손가락 한 마디 폭. 하지만 그 한 줄이",l.jsx("br",{className:"ab-br-pc"}),"공간의 인상을 좌우합니다. 디테일라인은 그 한 줄을",l.jsx("br",{className:"ab-br-pc"}),"끝까지 다듬는 사람들의 이름입니다."]}),l.jsx("ul",{className:"ab-badges",children:Wv.map(i=>l.jsxs("li",{className:"ab-badge",children:[l.jsx("span",{className:"ab-dot","aria-hidden":"true"}),i]},i))})]})})}),l.jsx("style",{children:Fv})]})}const Fv=`
.ab-section {
  position: relative;
  background: var(--bg-2);
  overflow: hidden;
}

/* ───── Photo: absolute background, max 1920px centered, cover-fills section ───── */
.ab-photo-wrap {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 1920px;
  z-index: 1;
}

.ab-photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* Left fade so headline/body remain readable over empty-floor portion */
.ab-photo-fade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to right,
    var(--bg-2) 0%,
    rgba(239, 234, 225, 0.78) 6%,
    rgba(239, 234, 225, 0.4) 22%,
    rgba(239, 234, 225, 0) 40%
  );
}

/* ───── Text: normal flow, drives section height, aligned to max-w-7xl grid ───── */
.ab-text-outer {
  position: relative;
  z-index: 2;
  padding-top: 96px;
  padding-bottom: 96px;
}

@media (min-width: 768px) {
  .ab-text-outer {
    padding-top: 120px;
    padding-bottom: 120px;
  }
}

@media (min-width: 1024px) {
  .ab-text-outer {
    padding-top: 144px;
    padding-bottom: 144px;
  }
}

.ab-text {
  max-width: 720px;
}

/* ───── Eyebrow / Headline / Body ───── */
.ab-eyebrow {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  display: block;
  margin-bottom: 28px;
}

.ab-headline {
  font-family: 'Noto Serif KR', Georgia, serif;
  font-weight: 500;
  font-size: clamp(36px, 5.2vw, 64px);
  line-height: 1.22;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0 0 36px;
  word-break: keep-all;
}

.ab-accent {
  color: var(--accent);
}

.ab-body {
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--muted);
  margin: 0 0 36px;
  max-width: 44ch;
  word-break: keep-all;
}

/* ───── Badges ───── */
.ab-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ab-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-2);
  letter-spacing: -0.005em;
  white-space: nowrap;
}

.ab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

/* ───── Tablet (≤ 1024px): tighten text for smaller image area ───── */
@media (max-width: 1024px) {
  .ab-headline {
    font-size: clamp(34px, 5vw, 48px);
  }
  .ab-body {
    font-size: 15px;
    max-width: 38ch;
  }
  .ab-br-pc { display: none; }
}

/* ───── Mobile (≤ 900px): vertical fade, larger headline ───── */
@media (max-width: 900px) {
  .ab-photo-fade {
    background: linear-gradient(
      180deg,
      rgba(239, 234, 225, 0.7) 0%,
      rgba(239, 234, 225, 0.42) 28%,
      rgba(239, 234, 225, 0.22) 60%,
      rgba(239, 234, 225, 0.38) 100%
    );
  }

  .ab-text-outer {
    padding-top: 72px;
    padding-bottom: 64px;
  }

  .ab-text { max-width: 100%; }

  .ab-headline {
    font-size: clamp(38px, 10vw, 50px);
    line-height: 1.22;
    margin-bottom: 32px;
    text-shadow: 0 1px 0 rgba(239, 234, 225, 0.35);
  }

  .ab-body {
    font-size: 14.5px;
    line-height: 1.8;
    color: var(--ink-2);
    max-width: 32ch;
    margin-bottom: 36px;
  }
}

/* ───── Small phones (≤ 480px): shrink headline more, single-line eyebrow ───── */
@media (max-width: 480px) {
  .ab-headline {
    font-size: clamp(32px, 9vw, 40px);
  }
  .ab-body {
    margin-bottom: 28px;
  }
  .ab-badge {
    padding: 8px 12px;
    font-size: 12px;
  }
}
`,Lm=[{id:1,question:"줄눈 시공은 어떤 공간에 적용할 수 있나요?",answer:"화장실, 주방, 현관, 베란다, 거실, 수영장, 목욕탕 등 타일이 시공된 모든 공간에 적용 가능합니다. 주거 공간뿐만 아니라 상업 시설, 공공시설에도 시공 가능하며, 실내외 모두 가능합니다. 공간별 특성에 맞는 전용 줄눈재를 사용합니다."},{id:2,question:"시공 기간은 얼마나 걸리나요?",answer:"일반 가정용 화장실 기준으로 보통 반나절(4~6시간) 내에 완료됩니다. 시공 면적과 오염 정도에 따라 다를 수 있으며, 대형 공간이나 전면 교체의 경우 1~2일이 소요될 수 있습니다. 정확한 기간은 현장 확인 후 안내드립니다."},{id:3,question:"기존 줄눈을 제거하고 새로 시공하나요?",answer:"오염 정도와 상태에 따라 달라집니다. 경미한 오염의 경우 세척 후 덧시공이 가능하지만, 곰팡이가 심하거나 들뜸 현상이 있는 경우에는 전동 공구를 이용해 기존 줄눈을 완전히 제거한 후 새로 시공합니다. 현장 방문 후 최적의 방법을 제안드립니다."},{id:4,question:"시공 후 관리 방법이 있나요?",answer:"시공 완료 후 24시간은 물에 닿지 않도록 해주세요. 이후에는 일반 중성 세제로 청소하시면 됩니다. 강산성·강알칼리성 세제는 줄눈재를 손상시킬 수 있으니 피해주세요. 정기적인 청소만으로도 시공 효과가 오래 유지됩니다. 보통 5~10년 이상 효과가 지속됩니다."},{id:5,question:"곰팡이가 심한 경우에도 시공이 가능한가요?",answer:"네, 가능합니다. 먼저 항균·항곰팡이 처리를 진행한 후, 곰팡이 방지 성분이 포함된 항균 줄눈재를 사용하여 시공합니다. 심한 경우에는 타일과 방수층까지 점검하여 근본적인 원인을 해결합니다. 재발 방지를 위한 처리까지 함께 진행합니다."},{id:6,question:"견적은 어떻게 받을 수 있나요?",answer:'하단의 "무료 견적 신청" 폼을 작성하시거나 전화로 문의 주시면 됩니다. 시공 면적, 타일 종류, 현재 상태 등 간단한 정보와 사진을 보내주시면 더 정확한 견적을 드릴 수 있습니다. 현장 방문 견적도 무료로 진행하고 있습니다.'}],ae="https://www.detailline.kr",wh="디테일라인",di="010-8005-6674",sd=`${ae}/og_banner.jpg`,ea={"/":{title:"서울·경기·인천 줄눈시공 전문 디테일라인 | 케라폭시·폴리우레아 시공",description:"서울·경기·인천 줄눈시공 전문업체 디테일라인. 화장실·욕실·베란다·현관 케라폭시·폴리우레아 줄눈. 대표 직접 시공, KC 인증 친환경 자재, 시공 후 5년 무상 A/S. 무료 견적 상담.",keywords:"줄눈시공, 케라폭시, 폴리우레아, 화장실 줄눈, 욕실 줄눈, 베란다 줄눈, 현관 줄눈, 서울 줄눈시공, 경기 줄눈시공, 인천 줄눈시공, 강남 줄눈시공, 서초 줄눈시공, 송파 줄눈시공, 마포 줄눈시공, 성남 줄눈시공, 분당 줄눈시공, 노후 아파트 줄눈 보수, 신축 입주 줄눈, 리모델링 줄눈"},"/info/why-grout":{title:"줄눈 곰팡이·들뜸 해결 가이드 — 노후 아파트 줄눈 보수 | 디테일라인",description:"줄눈 곰팡이·균열·들뜸 원인과 해결법. 화장실·욕실·베란다·현관 노후 줄눈 보수 가이드. 신축 입주·리모델링 사전 점검 시 확인할 것.",keywords:"줄눈 곰팡이, 욕실 줄눈 곰팡이, 화장실 줄눈 곰팡이, 줄눈 들뜸, 줄눈 균열, 줄눈 보수 시기, 줄눈 교체 시기, 노후 아파트 줄눈, 신축 사전점검 줄눈, 리모델링 욕실 줄눈"},"/info/kerafoxy":{title:"케라폭시란? 친환경 줄눈 자재의 모든 것 | 디테일라인",description:"이탈리아산 케라폭시 줄눈재 소개. 노후 아파트 욕실·베란다·현관 시공 다수. 일반 줄눈 대비 곰팡이·변색 방지 10배 이상, KC 인증 친환경.",keywords:"케라폭시, 케라폭시 줄눈, 케라폭시란, 욕실 케라폭시, 노후 아파트 케라폭시, 에폭시 줄눈, 친환경 줄눈, 마페이 케라폭시, KC 인증 줄눈"},"/info/kerafoxy-product":{title:"욕실 줄눈 자재 비교 — 케라폭시 계열 라인업·색상 가이드 | 디테일라인",description:"케라폭시·케라폭시 이지디자인·스타라이크 에보·아스팍톤·푸가리테·빅라이언·벤퍼 등 자재 비교. 욕실·베란다·현관 공간별 추천. 색상 가이드 포함.",keywords:"케라폭시 제품, 케라폭시 색상, 스타라이크 에보, 케라폭시 이지디자인, 아스팍톤, 푸가리테, 빅라이언, 벤퍼, 욕실 줄눈 종류, 욕실 줄눈재, 노후 아파트 줄눈 자재"},"/info/comparison":{title:"폴리우레아 vs 케라폭시 — 욕실·베란다 줄눈 선택 | 디테일라인",description:"욕실은 케라폭시, 베란다는 폴리우레아 — 디테일라인 시공 데이터 기반 자재 선택 가이드. 비용·내구성·시공 시간 비교.",keywords:"폴리우레아 케라폭시 차이, 욕실 케라폭시, 베란다 폴리우레아, 줄눈 자재 비교, 노후 아파트 줄눈 자재, 폴리우레아 단점, 케라폭시 단점"},"/info/kerafoxy-price":{title:"줄눈시공 가격 안내 — 평수별 시공비 | 디테일라인",description:"노후 아파트 욕실·베란다·현관 줄눈 시공비 안내. 30평·40평 평수별 표준 단가, 신축/구축 분리. 디테일라인 고유 가격, 시공 후 5년 무상 A/S.",keywords:"줄눈시공 가격, 화장실 줄눈 가격, 욕실 줄눈 가격, 30평 욕실 줄눈, 40평 줄눈 가격, 노후 아파트 줄눈 비용, 케라폭시 가격, 폴리우레아 가격, 줄눈 견적, 리모델링 줄눈 가격"},"/info/polyurea":{title:"폴리우레아 줄눈 — 베란다·외부 공간 가성비 자재 | 디테일라인",description:"베란다·외부화장실·현관 폴리우레아 줄눈시공. 케라폭시 대비 60~70% 가격, 5년+ 수명. 화장실 시공은 케라폭시만 진행합니다.",keywords:"폴리우레아 줄눈, 폴리우레아 시공, 베란다 폴리우레아, 외부화장실 폴리우레아, 폴리우레아 가격, 폴리우레아 케라폭시 차이, 베란다 줄눈 가성비"},"/info/move-in-order":{title:"신축 입주 시공 순서 — 청소·줄눈·실리콘·코팅·가전 반입 | 디테일라인",description:"신축 아파트 입주 전 사전 점검부터 가전 반입까지 표준 시공 순서. 입주 청소 → 줄눈(케라폭시·폴리우레아) → 실리콘 → 코팅 → 가전. 자재별 양생 시간과 자주 하는 순서 실수를 정리했습니다.",keywords:"신축 입주 순서, 입주 전 줄눈, 아파트 입주 체크리스트, 신축 아파트 줄눈, 입주 청소 줄눈 순서, 줄눈 실리콘 순서, 입주 시공 순서, 신축 입주 사전점검, 입주 전 코팅"},"/portfolio":{title:"디테일라인 줄눈시공 사례 모음 | 서울·경기 케라폭시 시공",description:"디테일라인이 시공한 욕실·베란다·현관·주방 줄눈시공 사례. 단지·평수·자재별로 시공 결과를 확인하세요. 케라폭시·폴리우레아 시공. 무료 견적 상담.",keywords:"줄눈시공 사례, 케라폭시 시공 사례, 폴리우레아 시공 사례, 욕실 줄눈 사례, 화장실 줄눈 사례, 베란다 줄눈 사례, 주방 줄눈 사례, 줄눈시공 후기, 줄눈시공 비포에프터, 디테일라인 시공사례"},"/colors":{title:"케라폭시 줄눈 색상번호 실사 도감 | 디테일라인",description:"디테일라인의 실제 시공 완료 사진으로 케라폭시 줄눈 색상번호(110번·111번·112번·113번·114번·187번 등)별 발색과 시공 공간을 비교해 보세요. 욕실·화장실·거실·현관 실제 시공 사례 모음.",keywords:"케라폭시 색상번호, 케라폭시 색상, 줄눈 색상번호, 줄눈 색상 도감, 케라폭시 110번, 케라폭시 111번, 케라폭시 112번, 케라폭시 113번, 케라폭시 114번, 케라폭시 187번, 케라폭시 색상 비교, 욕실 줄눈 색상, 화장실 줄눈 색상, 줄눈 색상 선택, 디테일라인 색상"},"/privacy":{title:"개인정보처리방침 | 디테일라인",description:"디테일라인 개인정보처리방침",keywords:""}};function Iv(i){return{"@context":"https://schema.org","@type":"FAQPage",mainEntity:i.map(({q:o,a:c})=>({"@type":"Question",name:o,acceptedAnswer:{"@type":"Answer",text:c}}))}}function ya(i){return{"@context":"https://schema.org","@type":"Article",headline:i.title,description:i.description,mainEntityOfPage:{"@type":"WebPage","@id":i.url},image:i.image,datePublished:i.datePublished,dateModified:i.dateModified??i.datePublished,author:{"@type":"Organization",name:"디테일라인"},publisher:{"@type":"Organization",name:"디테일라인"}}}function Zt(i){return{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:i.map((o,c)=>({"@type":"ListItem",position:c+1,name:o.name,item:o.url}))}}function Sh(i){return{"@context":"https://schema.org","@type":"CollectionPage","@id":`${i.url}#webpage`,url:i.url,name:i.name,description:i.description,inLanguage:"ko-KR",isPartOf:{"@type":"WebSite",name:wh,url:ae},...i.breadcrumbId?{breadcrumb:{"@id":i.breadcrumbId}}:{},...i.itemListId?{mainEntity:{"@id":i.itemListId}}:{}}}function Eh(i){return{"@context":"https://schema.org","@type":"ItemList",...i.id?{"@id":i.id}:{},name:i.name,url:i.url,numberOfItems:i.items.length,itemListElement:i.items.map((o,c)=>({"@type":"ListItem",position:c+1,item:{"@type":"CreativeWork",name:o.name,...o.url?{url:o.url}:{},...o.image?{image:o.image}:{},...o.region||o.district?{contentLocation:{"@type":"Place",name:[o.region,o.district].filter(Boolean).join(" ")}}:{},...o.material?{material:o.material}:{},...o.description?{description:o.description}:{}}}))}}function _e(i,o){document.getElementById(i)?.remove();const c=document.createElement("script");return c.type="application/ld+json",c.id=i,c.textContent=JSON.stringify(o),document.head.appendChild(c),()=>{document.getElementById(i)?.remove()}}function e1(){return v.useEffect(()=>_e("faq-jsonld",Iv(Lm.map(o=>({q:o.question,a:o.answer})))),[]),l.jsx("section",{id:"faq",className:"py-20 px-6 md:px-12 lg:px-20 bg-[var(--bg-2)]",children:l.jsxs("div",{className:"max-w-3xl mx-auto",children:[l.jsxs("div",{className:"text-center mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"FAQ"}),l.jsx("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"자주 묻는 질문"}),l.jsx("p",{className:"text-[var(--muted)] mt-3 text-base",children:"궁금하신 점을 확인하세요"})]}),l.jsx("div",{className:"space-y-0",children:Lm.map((i,o)=>l.jsxs("details",{className:`group border-b ${o===0?"border-t":""} border-[var(--line)]`,children:[l.jsxs("summary",{className:"w-full flex items-start justify-between gap-4 py-5 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden",children:[l.jsx("span",{className:"text-base font-medium leading-snug transition-colors text-[var(--muted)] group-hover:text-[var(--ink-2)] group-open:text-[var(--ink)]",children:i.question}),l.jsx("span",{className:"w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full transition-all bg-[var(--paper)] text-[var(--muted)] border border-[var(--line)] group-open:bg-[var(--ink)] group-open:text-[var(--paper)] group-open:border-[var(--ink)] group-open:rotate-45",children:l.jsx("i",{className:"ri-add-line text-sm"})})]}),l.jsx("div",{className:"pb-10 bg-[var(--paper)]",children:l.jsx("p",{className:"px-5 pt-3 text-[var(--ink-2)] text-sm leading-relaxed",children:i.answer})})]},i.id))}),l.jsxs("div",{className:"mt-12 text-center bg-[var(--paper)] border border-[var(--line)] rounded-sm py-10 px-6",children:[l.jsx("p",{className:"text-stone-600 font-medium mb-2",children:"원하는 답을 찾지 못하셨나요?"}),l.jsx("p",{className:"text-stone-400 text-sm mb-6",children:"전화로 편하게 문의해 주세요"}),l.jsx("div",{className:"flex justify-center",children:l.jsxs("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("faq"),className:"inline-flex h-12 sm:min-w-[180px] items-center justify-center gap-2 px-7 text-sm font-medium cursor-pointer rounded-sm bg-[var(--accent)] text-white transition-all hover:bg-[var(--accent-deep)]",children:[l.jsx("i",{className:"ri-phone-line"}),"010-8005-6674"]})})]})]})})}const Ah=["일","월","화","수","목","금","토"];function Hm(i,o){return i.getFullYear()===o.getFullYear()&&i.getMonth()===o.getMonth()&&i.getDate()===o.getDate()}function Ym(i){return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}function t1(i){return`${i.getFullYear()}년 ${i.getMonth()+1}월 ${i.getDate()}일 (${Ah[i.getDay()]})`}function a1({name:i="date",onChange:o}){const c=new Date,[d,p]=v.useState(!1),[m,f]=v.useState(c.getFullYear()),[b,g]=v.useState(c.getMonth()),[x,j]=v.useState(null),N=Y=>{const Q=new Date(m,b+Y,1);f(Q.getFullYear()),g(Q.getMonth())},U=Y=>{j(Y),o?.(Ym(Y)),p(!1)},Z=()=>{j(null),o?.("")},S=()=>{f(c.getFullYear()),g(c.getMonth()),U(c)},V=new Date(m,b,1).getDay(),L=new Date(m,b+1,0).getDate(),H=new Date(c.getFullYear(),c.getMonth(),c.getDate()),q=[...Array(V).fill(null),...Array.from({length:L},(Y,Q)=>new Date(m,b,Q+1))];return l.jsxs("div",{className:"relative w-full",children:[l.jsxs("button",{type:"button",onClick:()=>p(Y=>!Y),className:"w-full flex items-center justify-between px-4 py-3 rounded-sm border border-[var(--line)] bg-[var(--paper)] hover:border-[var(--line-strong)] transition-all duration-150",children:[l.jsx("span",{className:`text-sm ${x?"text-[var(--ink)]":"text-[var(--muted-2)]"}`,children:x?t1(x):"날짜를 선택해 주세요"}),l.jsx("i",{className:"ri-calendar-line text-stone-400 text-base"})]}),l.jsx("input",{type:"hidden",name:i,value:x?Ym(x):""}),d&&l.jsxs("div",{className:"absolute z-50 mt-2 w-full bg-[var(--paper)] border border-[var(--line)] rounded-sm shadow-xl overflow-hidden",children:[l.jsxs("div",{className:"flex items-center justify-between px-5 pt-5 pb-3",children:[l.jsx("button",{type:"button",onClick:()=>N(-1),className:"w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors",children:l.jsx("i",{className:"ri-arrow-left-s-line text-stone-500"})}),l.jsxs("span",{className:"text-sm font-medium text-stone-800 tracking-tight",children:[m,"년 ",b+1,"월"]}),l.jsx("button",{type:"button",onClick:()=>N(1),className:"w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors",children:l.jsx("i",{className:"ri-arrow-right-s-line text-stone-500"})})]}),l.jsx("div",{className:"grid grid-cols-7 px-3 pb-1",children:Ah.map((Y,Q)=>l.jsx("div",{className:`text-center text-xs font-medium py-1 ${Q===0||Q===6?"text-[var(--accent)]":"text-[var(--muted-2)]"}`,children:Y},Y))}),l.jsx("div",{className:"grid grid-cols-7 px-3 pb-4 gap-y-1",children:q.map((Y,Q)=>{if(!Y)return l.jsx("div",{},`empty-${Q}`);const J=Y<H,$=Hm(Y,c),I=x?Hm(Y,x):!1,ke=Y.getDay()===0,B=Y.getDay()===6;let ne="w-9 h-9 mx-auto flex items-center justify-center rounded-full text-sm transition-all duration-100 ";return I?ne+="bg-[var(--ink)] text-[var(--paper)] font-medium":J?ne+="text-[var(--muted-2)]/50 cursor-not-allowed":$?ne+="border border-[var(--accent)] text-[var(--accent)] font-medium hover:bg-[var(--accent)]/10":ke||B?ne+="text-[var(--muted-2)] hover:bg-[var(--bg-2)]":ne+="text-[var(--ink-2)] hover:bg-[var(--bg-2)]",l.jsx("button",{type:"button",disabled:J,onClick:()=>U(Y),className:ne,children:Y.getDate()},Y.toISOString())})}),l.jsxs("div",{className:"border-t border-[var(--line)] px-4 py-3 flex justify-between items-center",children:[l.jsx("button",{type:"button",onClick:Z,className:"text-xs text-[var(--muted-2)] hover:text-[var(--ink-2)] transition-colors",children:"초기화"}),l.jsx("button",{type:"button",onClick:S,className:"text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-deep)] transition-colors",children:"오늘"})]})]})]})}const Gm=["현관","화장실","베란다","거실","주방","수영장","목욕탕","기타"],l1="0x4AAAAAADGHPfvxD-MhAQbY";function n1(i){return i.length<=3?i:i.length<=7?`${i.slice(0,3)}-${i.slice(3)}`:`${i.slice(0,3)}-${i.slice(3,7)}-${i.slice(7,11)}`}function i1(){const[i,o]=v.useState(!1),[c,d]=v.useState(!1),[p,m]=v.useState(0),[f,b]=v.useState(""),[g,x]=v.useState(""),[j,N]=v.useState(""),[U,Z]=v.useState(""),[S,V]=v.useState([]),[L,H]=v.useState(""),[q,Y]=v.useState(!1),[Q,J]=v.useState({}),[$,I]=v.useState(""),ke=v.useRef(null),B=v.useRef(null),ne=v.useRef(null),ie=v.useRef(!1),P=500;v.useEffect(()=>{if(!ne.current)return;const A=new IntersectionObserver(G=>{G[0]?.isIntersecting&&!ie.current&&(ie.current=!0,Je.quoteSectionView(),A.disconnect())},{threshold:.3});return A.observe(ne.current),()=>A.disconnect()},[]),v.useEffect(()=>{let A=!1;const G=()=>{if(!A&&ke.current){if(typeof window.turnstile>"u"){setTimeout(G,100);return}B.current=window.turnstile.render(ke.current,{sitekey:l1,callback:X=>I(X),"error-callback":()=>I(""),"expired-callback":()=>I(""),theme:"light",size:"normal"})}};return G(),()=>{A=!0,B.current&&window.turnstile&&(window.turnstile.remove(B.current),B.current=null)}},[]),v.useEffect(()=>{const A=()=>{try{const G=sessionStorage.getItem(Xs);if(!G)return;const X=JSON.parse(G);Array.isArray(X.areas)&&X.areas.length>0&&V(X.areas.filter(re=>Gm.includes(re))),typeof X.message=="string"&&X.message.length>0&&(H(X.message),m(X.message.length)),J(re=>({...re,areas:""}))}catch{}};return A(),window.addEventListener(Ko,A),()=>window.removeEventListener(Ko,A)},[]);const se=A=>{const G=A.target.value.replace(/[0-9]/g,"").slice(0,9);b(G),J(X=>({...X,name:""}))},Ue=A=>{const G=A.target.value.replace(/[^0-9]/g,"").slice(0,11);x(G),J(X=>({...X,phone:""}))},we=A=>{N(A.target.value.slice(0,39)),J(G=>({...G,location:""}))},R=A=>{Z(A),J(G=>({...G,date:""}))},K=A=>{V(G=>G.includes(A)?G.filter(de=>de!==A):[...G,A]),J(G=>({...G,areas:""}))},ee=A=>{Y(A.target.checked),J(G=>({...G,privacy:""}))},ye=()=>{const A={};return f.trim()||(A.name="이름을 입력해주세요."),g.length?g.length<10&&(A.phone="올바른 연락처를 입력해주세요."):A.phone="연락처를 입력해주세요.",j.trim()||(A.location="시공위치를 입력해주세요."),U||(A.date="희망날짜를 선택해주세요."),S.length===0&&(A.areas="시공공간을 1개 이상 선택해주세요."),q||(A.privacy="개인정보처리방침에 동의해주세요."),$||(A.cfToken="봇 검증을 완료해주세요."),J(A),Object.keys(A).length===0},he=f.trim().length>0&&g.length>=10&&j.trim().length>0&&U.length>0&&S.length>0&&$.length>0&&q,w=async A=>{if(A.preventDefault(),!ye())return;const G=A.currentTarget;if(G.querySelector('[name="company_website"]')?.value||""){o(!0);return}if((G.querySelector('[name="message"]')?.value||"").length>P)return;const de=new FormData(G),be=new URLSearchParams;de.forEach((Fe,De)=>{De!=="phone"&&De!=="company_website"&&be.append(De,Fe.toString())}),be.append("phone",g),be.append("cf_turnstile_token",$),d(!0);try{await fetch("https://script.google.com/macros/s/AKfycbyQBvfjjtCFSY4WZUL2Qv_vIwz4xbXyLF5pygpV5d_jpICW_hhXnDnr1r6jZHhS_kEayA/exec",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:be.toString()}),Je.formSubmit(S,j.split(" ")[0]||"unknown"),o(!0),b(""),x(""),N(""),Z(""),V([]),H(""),Y(!1),m(0),J({}),I("");try{sessionStorage.removeItem(Xs)}catch{}B.current&&window.turnstile&&window.turnstile.reset(B.current)}catch{Je.formSubmitFail("network"),alert("제출 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.")}finally{d(!1)}};return l.jsx("section",{ref:ne,id:"quote",className:"py-10 px-6 md:px-12 lg:px-20 bg-[var(--bg)]",children:l.jsxs("div",{className:"max-w-4xl mx-auto",children:[l.jsxs("div",{className:"text-center mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Free Estimate"}),l.jsx("h2",{className:"text-4xl md:text-5xl text-[var(--ink)] mt-2 leading-[1.25] tracking-[-0.01em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"무료 견적 상담 신청"}),l.jsx("p",{className:"text-[var(--muted)] mt-3",children:"양식을 작성하시면 24시간 내 연락드립니다"})]}),l.jsx("div",{className:"bg-white rounded-sm pt-5 px-5 pb-6 md:p-12 border border-[var(--line)]",style:{colorScheme:"light"},children:i?l.jsxs("div",{className:"text-center py-12",children:[l.jsx("div",{className:"w-16 h-16 flex items-center justify-center bg-[var(--ink)] rounded-full mx-auto mb-4",children:l.jsx("i",{className:"ri-check-line text-[var(--paper)] text-2xl"})}),l.jsx("h3",{className:"text-xl font-medium text-[var(--ink)] mb-2",children:"신청이 완료되었습니다!"}),l.jsxs("p",{className:"text-[var(--muted)] text-sm",children:["24시간 내에 담당자가 연락드릴 예정입니다.",l.jsx("br",{}),"감사합니다."]}),l.jsx("button",{onClick:()=>{o(!1),b(""),x(""),N(""),Z(""),V([]),H(""),Y(!1),m(0),J({});try{sessionStorage.removeItem(Xs)}catch{}},className:"mt-6 text-sm text-stone-400 underline cursor-pointer",children:"다시 신청하기"})]}):l.jsxs("form",{"data-readdy-form":!0,onSubmit:w,className:"space-y-6",children:[l.jsxs("div",{"aria-hidden":"true",style:{position:"absolute",left:"-9999px",width:"1px",height:"1px",overflow:"hidden"},children:[l.jsx("label",{htmlFor:"company_website",children:"Website (do not fill)"}),l.jsx("input",{type:"text",id:"company_website",name:"company_website",tabIndex:-1,autoComplete:"off",defaultValue:""})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-sm font-medium text-[var(--ink-2)] mb-1.5",children:["이름 ",l.jsx("span",{className:"text-red-400",children:"*"})]}),l.jsx("input",{type:"text",name:"name",required:!0,value:f,onChange:se,maxLength:9,placeholder:"홍길동",className:"w-full px-4 py-3 border border-[var(--line)] rounded-sm text-base text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-400 transition-colors"}),Q.name&&l.jsx("p",{className:"mt-1 text-xs text-red-500",children:Q.name})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-sm font-medium text-[var(--ink-2)] mb-1.5",children:["연락처 ",l.jsx("span",{className:"text-red-400",children:"*"})]}),l.jsxs("div",{className:"relative",children:[l.jsx("input",{type:"tel",name:"phone",required:!0,value:n1(g),onChange:Ue,inputMode:"numeric",maxLength:13,placeholder:"010-1234-5678",className:"w-full px-4 py-3 border border-[var(--line)] rounded-sm text-base text-stone-700 placeholder-stone-300 focus:outline-none focus:border-stone-400 transition-colors"}),l.jsxs("span",{className:`absolute right-4 top-3 text-xs font-medium ${g.length>=10?"text-[var(--accent)]":"text-[var(--muted-2)]"}`,children:[g.length,"/11"]})]}),Q.phone&&l.jsx("p",{className:"mt-1 text-xs text-red-500",children:Q.phone})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-sm font-medium text-[var(--ink-2)] mb-1.5",children:["시공 아파트 ",l.jsx("span",{className:"text-red-400",children:"*"})]}),l.jsx("input",{type:"text",name:"location",required:!0,value:j,onChange:we,maxLength:39,placeholder:"예 : 서초구 반포동 자이아파트",className:"w-full px-4 py-3 border border-[var(--line)] rounded-sm text-base text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-400 transition-colors"}),Q.location&&l.jsx("p",{className:"mt-1 text-xs text-red-500",children:Q.location})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-sm font-medium text-[var(--ink-2)] mb-1.5",children:["희망 날짜 ",l.jsx("span",{className:"text-red-400",children:"*"})]}),l.jsx(a1,{name:"date",onChange:R}),Q.date&&l.jsx("p",{className:"mt-1 text-xs text-red-500",children:Q.date})]})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-sm font-medium text-stone-700 mb-2",children:["시공 공간 (중복 선택 가능) ",l.jsx("span",{className:"text-red-400",children:"*"})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:Gm.map(A=>l.jsxs("label",{className:"cursor-pointer",children:[l.jsx("input",{type:"checkbox",name:"areas",value:A,checked:S.includes(A),onChange:()=>K(A),className:"sr-only peer"}),l.jsx("span",{className:"inline-block px-5 py-2 rounded-sm text-sm font-medium bg-white text-[var(--muted)] border border-[var(--line)] hover:border-[var(--line-strong)] peer-checked:bg-[var(--accent)] peer-checked:text-white peer-checked:border-[var(--accent)] transition-all cursor-pointer whitespace-nowrap",children:A})]},A))}),Q.areas&&l.jsx("p",{className:"mt-1 text-xs text-red-500",children:Q.areas})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-sm font-medium text-[var(--ink-2)] mb-1.5",children:"상세 내용"}),l.jsxs("div",{className:"relative",children:[l.jsx("textarea",{name:"message",rows:8,maxLength:P,value:L,onChange:A=>{H(A.target.value),m(A.target.value.length)},placeholder:"시공 면적, 현재 상태, 요청 사항 등을 자유롭게 작성해 주세요.",className:"w-full px-4 py-3 border border-[var(--line)] rounded-sm text-base text-stone-800 placeholder-stone-300 focus:outline-none focus:border-stone-400 transition-colors resize-none"}),l.jsxs("span",{className:"absolute bottom-3 right-4 text-xs text-stone-400",children:[p," / ",P]})]})]}),l.jsxs("div",{className:"border-t text-sm text-center text-stone-500 px-4 py-3 border-stone-200",children:["희망 날짜에 시공이 어려울 수 있는 점 양해 부탁드립니다. ",l.jsx("br",{}),l.jsx("span",{className:"font-bold text-red-400",children:"정확한 시공 가능 일정은 상담 후 안내드리며,"})," 최대한 희망에 맞춰 드릴 수 있도록 노력하겠습니다."]}),l.jsxs("div",{children:[l.jsx("div",{ref:ke,className:"flex justify-center"}),Q.cfToken&&l.jsx("p",{className:"mt-1 text-xs text-red-500 text-center",children:Q.cfToken})]}),l.jsxs("div",{className:"flex items-start gap-3",children:[l.jsx("input",{type:"checkbox",id:"privacy",name:"privacy",required:!0,checked:q,onChange:ee,className:"w-5 h-5 mt-0.5 cursor-pointer accent-[var(--accent)]"}),l.jsxs("label",{htmlFor:"privacy",className:"text-sm text-stone-400 leading-relaxed cursor-pointer",children:["수집된 개인정보(이름, 연락처, 시공 위치, 희망 일정, 시공 공간, 상세 내용)는 견적 상담 목적으로만 사용되며, 상담 완료 후 즉시 폐기됩니다."," ",l.jsx(pe,{to:"/privacy",target:"_blank",rel:"noopener noreferrer",onClick:A=>A.stopPropagation(),className:"text-[var(--accent)] font-semibold underline underline-offset-2 hover:opacity-80",children:"개인정보 처리방침"}),"에 동의합니다."]})]}),Q.privacy&&l.jsx("p",{className:"-mt-3 text-xs text-red-500",children:Q.privacy}),l.jsx("button",{type:"submit",disabled:c||!he,className:"w-full py-4 bg-[var(--ink)] text-[var(--paper)] font-medium text-base rounded-sm hover:bg-[var(--accent-deep)] transition-all cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed",children:c?"제출 중...":"견적 신청하기"})]})})]})})}function xt(i){const{pathname:o}=Lt();v.useEffect(()=>{const c=ea[o],d=i?.title??c?.title??wh,p=i?.description??c?.description??"",m=i?.keywords??c?.keywords??"",f=i?.ogImage??sd,b=`${ae}${o==="/"?"/":o}`;document.title=d,Fl("description",p),Fl("keywords",m),li("og:title",d),li("og:description",p),li("og:url",b),li("og:image",f),li("og:image:secure_url",f),Fl("twitter:title",d),Fl("twitter:description",p),Fl("twitter:image",f),s1("canonical",b),Fl("robots",i?.noindex?"noindex,nofollow":"index,follow,max-image-preview:large")},[o,i])}function Fl(i,o){let c=document.querySelector(`meta[name="${i}"]`);c||(c=document.createElement("meta"),c.name=i,document.head.appendChild(c)),c.content=o}function li(i,o){let c=document.querySelector(`meta[property="${i}"]`);c||(c=document.createElement("meta"),c.setAttribute("property",i),document.head.appendChild(c)),c.content=o}function s1(i,o){let c=document.querySelector(`link[rel="${i}"]`);c||(c=document.createElement("link"),c.rel=i,document.head.appendChild(c)),c.href=o}function r1(){return xt(),l.jsxs("div",{className:"min-h-screen bg-white",children:[l.jsx(mt,{}),l.jsxs("main",{children:[l.jsx(tv,{}),l.jsx(Pv,{}),l.jsx(yv,{}),l.jsx(Nv,{}),l.jsx(Rv,{}),l.jsx(Lv,{}),l.jsx(Zv,{}),l.jsx(e1,{}),l.jsx(i1,{})]}),l.jsx(mi,{}),l.jsx(ht,{})]})}const Th="/assets/before-DA_T54W5.jpg",zh="/assets/after-Cw81fPXQ.jpg",c1="/assets/kerafoxy-C29B-TmB.jpg",Ch="/assets/bg-zCXDQjbF.webp",Rh="/assets/bg_m-D6VSEPhL.webp",o1=[{k:"소재 분류",v:"에폭시 계열"},{k:"원산지",v:"이탈리아"},{k:"수명",v:"10년+"},{k:"A/S",v:"5년"}],d1=[{k:"압축강도",v:"65 N/mm²"},{k:"수축률",v:"≈ 0% (거의 없음)"},{k:"흡수율",v:"0.02 g (EN 12808-5)"}],u1=[{idx:"01",title:"강력한 내수성",body:"물에 강한 에폭시 성분으로 화장실·욕실의 지속적인 수분 노출에도 변형 없이 줄눈이 유지됩니다.",k:"흡수율",v:"0.02 g (EN 12808-5)"},{idx:"02",title:"곰팡이·세균 차단",body:"항균 성분이 배합되어 습한 환경에서도 곰팡이와 세균이 번식하지 않아 위생적인 공간을 유지합니다.",k:"항균 등급",v:"JIS Z 2801"},{idx:"03",title:"다양한 색상 선택",body:"화이트·베이지·그레이·블랙 등 20여 가지 색상으로 인테리어 스타일에 맞는 선택이 가능합니다.",k:"컬러 옵션",v:"20+ Colors"},{idx:"04",title:"월등한 내구성",body:"일반 시멘트 줄눈 대비 3~5배 긴 수명을 자랑하며, 균열·탈락 없이 깔끔한 마감이 오래 유지됩니다.",k:"예상 수명",v:"10년+"},{idx:"05",title:"손쉬운 유지관리",body:"표면이 매끄럽고 오염이 잘 스며들지 않아 간단한 청소만으로 항상 깨끗한 상태를 유지할 수 있습니다.",k:"청소",v:"솔 청소 가능"},{idx:"+",title:"대표 직접 시공. 5년 무상 A/S.",body:"소재의 차이만큼이나 중요한 것은 시공자의 손. 디테일라인은 모든 현장을 대표가 직접 마감합니다.",k:"누적",v:"2,000+ 세대",dark:!0}],p1=[{name:"시멘트 줄눈",tag:"Standard",items:["시공 비용이 가장 저렴","1~2년 후 변색·균열 발생","곰팡이 번식에 취약","주기적 재시공 필요"]},{name:"케라폭시 줄눈",tag:"Detailline 추천",hero:!0,items:["에폭시 결합 — 균열·변색 없음","항균 처리 — 곰팡이 차단","20+ 색상으로 인테리어 매칭","10년+ 수명 · 5년 무상 A/S"]},{name:"폴리우레아",tag:"Heavy-duty",items:["압도적 내구성·하중 강도","주차장·산업 현장에 적합","주거 인테리어엔 과도","색상·질감 선택이 제한적"]}],f1=[{code:"SP · 01",ko:"화장실 · 욕실",en:"Bath / Powder Room",desc:"가장 많이 사용하는 공간으로, 케라폭시의 내수성과 항균 기능이 극대화됩니다."},{code:"SP · 02",ko:"주방 · 싱크대 주변",en:"Kitchen / Counter",desc:"음식물 오염과 물에 강해 주방 타일 줄눈에 이상적인 소재입니다."},{code:"SP · 03",ko:"베란다 · 발코니",en:"Veranda / Balcony",desc:"자외선과 온도 변화에도 변색이 거의 없어 실외 공간에도 적합합니다."},{code:"SP · 04",ko:"현관 바닥",en:"Entrance Floor",desc:"먼지와 오염이 많은 현관 바닥에서도 변색 없이 깔끔한 마감을 유지합니다."},{code:"SP · 05",ko:"수영장 · 목욕탕",en:"Pool / Sauna",desc:"항시 수분에 노출되는 환경에서도 박리 없이 완벽한 방수 성능을 발휘합니다."}],m1=[{k:"시공 시간",v:"1일 (평형별 상이)"},{k:"경보행",v:"24시간 후"},{k:"정상 사용",v:"4일 후 (수영장·수조 10일)"},{k:"A/S",v:"5년 (무상)"}],h1=[{idx:"No. 02 · Pricing",href:"/info/kerafoxy-price",title:"케라폭시 가격 안내",desc:"시공 비용에 영향을 주는 요인과 평형별 표준 가격을 한눈에."},{idx:"No. 03 · Product",href:"/info/kerafoxy-product",title:"케라폭시 계열 제품 소개",desc:"케라폭시·케라폭시 이지디자인·스타라이크 에보 등 주요 제품 라인업과 색상 가이드."},{idx:"No. 04 · Compare",href:"/info/comparison",title:"폴리우레아 vs 케라폭시",desc:"두 소재의 차이점과, 어떤 공간에 어떤 소재가 적합한지."},{idx:"No. 05 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"위생·미관·내구성을 위한 필수 시공인 이유를 정리했습니다."}];function Ls({num:i,ko:o,en:c,title:d,lede:p,dark:m}){return l.jsxs("div",{className:`sec-head ${m?"sec-head-dark":""}`,children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),l.jsx("p",{className:"sec-lede",children:p})]})]})}function x1(){const i=Vt();xt(),v.useEffect(()=>{const c="/info/kerafoxy",d=ea[c],p=`${ae}${c}`,m=_e("article-jsonld",ya({title:d.title,description:d.description,url:p,image:`${ae}/og_banner.jpg`,datePublished:"2026-03-01",dateModified:"2026-05-29"})),f=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"케라폭시 줄눈이란?",url:p}]));return()=>{m(),f()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const o=()=>{i("/#calc"),setTimeout(()=>{const c=document.querySelector("#calc");c&&c.scrollIntoView({behavior:"smooth"})},300)};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"01 Hero",children:[l.jsx("div",{className:"kf-hero-bg",style:{"--hero-img-d":`url(${Ch})`,"--hero-img-m":`url(${Rh})`},"aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 01"}),l.jsxs("h1",{className:"hero-title",children:["케라폭시 줄눈,",l.jsx("br",{}),"한 줄의 깊이 ",l.jsx("em",{children:"완벽"}),"의 기준."]}),l.jsxs("p",{className:"hero-lede",children:["마페이의 80년 경험치를 흡수한 2액형 고성능 줄눈 소재.",l.jsx("br",{}),"일반 시멘트 줄눈과 무엇이 다른지, 왜 프리미엄 공간에 선택되는지 정리했습니다."]}),l.jsx("ul",{className:"hero-meta",children:o1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:c.k}),l.jsx("span",{className:"hero-meta-v",children:c.v})]},c.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"케라폭시 줄눈이란?"})]})}),l.jsx("section",{className:"section","data-screen-label":"02 Introduction",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"kf-intro",children:[l.jsxs("div",{className:"kf-intro-left",children:[l.jsx("div",{className:"eyebrow",children:"Introduction · 들어가며"}),l.jsxs("h2",{className:"kf-intro-title",children:["케라폭시 줄눈,",l.jsx("br",{}),"왜 ",l.jsx("em",{children:"프리미엄 소재"}),"인가요?"]}),l.jsxs("p",{className:"kf-intro-body",children:[l.jsx("em",{className:"kf-hl",children:"케라폭시(Kerapoxy)는 에폭시 수지와 경화제를 혼합한 2액형 고성능 줄눈 소재"}),"입니다. 시멘트 줄눈이 물과 함께 굳는 방식과 달리, 화학적 결합으로 경화되어 본질적으로 다른 강도와 방수성을 만들어냅니다."]}),l.jsx("p",{className:"kf-intro-body",children:"이탈리아 건설 소재 전문 브랜드가 개발한 케라폭시는 국내외 수많은 고급 주택·호텔·상업 공간에서 사용되며 줄눈 소재로서의 우수성이 검증되어 있습니다."}),l.jsx("p",{className:"kf-intro-body",children:"특히 곰팡이가 쉽게 번식하는 욕실·주방 환경에서, 케라폭시는 일반 시멘트 줄눈 대비 압도적인 위생 유지 효과를 보여줍니다."}),l.jsx("ul",{className:"kf-intro-stats",children:d1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"kf-stat-k",children:c.k}),l.jsx("span",{className:"kf-stat-v",children:c.v})]},c.k))})]}),l.jsx("div",{className:"kf-intro-right",children:l.jsx("div",{className:"kf-intro-photo",children:l.jsx("img",{src:c1,alt:"케라폭시 줄눈 시공 디테일",loading:"lazy"})})})]})})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"03 Benefits",children:l.jsxs("div",{className:"container",children:[l.jsx(Ls,{num:"02",ko:"5가지 핵심 장점",en:"Benefits",title:l.jsxs(l.Fragment,{children:["일반 시멘트 줄눈과 비교할 수 없는 ",l.jsx("em",{children:"성능 차이"}),"."]}),lede:"물·세균·시간이라는 줄눈의 세 가지 적에 대해, 케라폭시가 어떻게 대응하는지 정리했습니다."}),l.jsx("div",{className:"kf-benefits-grid",children:u1.map(c=>l.jsxs("article",{className:`kf-benefit ${c.dark?"kf-benefit-dark":""}`,children:[l.jsxs("div",{className:"kf-benefit-head",children:[l.jsxs("span",{className:"kf-benefit-lbl",children:["Benefit / ",c.idx]}),l.jsx("span",{className:"kf-benefit-idx",children:c.idx})]}),l.jsx("h3",{className:"kf-benefit-title",children:c.title.split(`
`).map((d,p)=>l.jsx("span",{className:"kf-benefit-title-line",children:d},p))}),l.jsx("p",{className:"kf-benefit-body",children:c.body}),l.jsxs("div",{className:"kf-benefit-spec",children:[l.jsx("span",{className:"kf-spec-k",children:c.k}),l.jsx("span",{className:"kf-spec-v",children:c.v})]})]},c.idx))}),l.jsx("div",{className:"kf-compare",children:p1.map(c=>l.jsxs("div",{className:`kf-compare-col ${c.hero?"kf-is-hero":""}`,children:[l.jsxs("div",{className:"kf-compare-head",children:[l.jsx("h3",{className:"kf-compare-name",children:c.name}),l.jsx("span",{className:"kf-compare-tag",children:c.tag})]}),l.jsx("ul",{className:"kf-compare-list",children:c.items.map(d=>l.jsx("li",{children:d},d))})]},c.name))})]})}),l.jsx("section",{className:"section","data-screen-label":"04 Spaces",children:l.jsxs("div",{className:"container",children:[l.jsx(Ls,{num:"03",ko:"적합한 공간",en:"Spaces",title:l.jsxs(l.Fragment,{children:["어떤 공간에 케라폭시를 ",l.jsx("em",{children:"시공"}),"해야 할까요?"]}),lede:"물과 오염이 가까운 곳, 미관과 위생을 동시에 잡아야 하는 곳에 케라폭시가 강합니다."}),l.jsx("ul",{className:"kf-spaces",children:f1.map(c=>l.jsxs("li",{className:"kf-space-row",children:[l.jsx("span",{className:"kf-space-code",children:c.code}),l.jsxs("span",{className:"kf-space-lbl",children:[l.jsx("span",{className:"kf-space-ko",children:c.ko}),l.jsx("span",{className:"kf-space-en",children:c.en})]}),l.jsx("span",{className:"kf-space-desc",children:c.desc}),l.jsxs("span",{className:"kf-space-more",children:["자세히 ",l.jsx("span",{className:"kf-space-arr",children:"→"})]})]},c.code))})]})}),l.jsx("section",{className:"section-dark","data-screen-label":"05 Before · After",children:l.jsxs("div",{className:"container",children:[l.jsx(Ls,{dark:!0,num:"04",ko:"시공 전 · 후 비교",en:"Before · After",title:l.jsxs(l.Fragment,{children:["한 번의 시공으로, 줄눈이 ",l.jsx("em",{children:"인테리어의 점"}),"이 됩니다."]}),lede:"실제 시공 현장에서 발견되는 변화를 정리했습니다. 같은 공간, 다른 마감."}),l.jsxs("div",{className:"kf-ba-grid",children:[l.jsxs("figure",{className:"kf-ba-item",children:[l.jsxs("div",{className:"kf-ba-photo",children:[l.jsx("img",{src:Th,alt:"시공 전 — 시멘트 줄눈 상태",loading:"lazy"}),l.jsx("span",{className:"kf-ba-pill kf-ba-pill-light",children:"Before"})]}),l.jsxs("figcaption",{className:"kf-ba-cap",children:[l.jsx("h4",{className:"kf-ba-cap-title",children:"변색·균열·곰팡이 발생, 청소 어려움"}),l.jsx("p",{className:"kf-ba-cap-body",children:"시간이 지나며 흡수된 수분과 오염으로 줄눈이 어둡게 변하고, 모서리 부근부터 균열이 나타납니다."})]})]}),l.jsxs("figure",{className:"kf-ba-item",children:[l.jsxs("div",{className:"kf-ba-photo",children:[l.jsx("img",{src:zh,alt:"시공 후 — 케라폭시 줄눈 마감",loading:"lazy"}),l.jsx("span",{className:"kf-ba-pill kf-ba-pill-accent",children:"After"})]}),l.jsxs("figcaption",{className:"kf-ba-cap",children:[l.jsx("h4",{className:"kf-ba-cap-title",children:"매끄럽고 균일한 마감, 위생적인 깨끗함"}),l.jsx("p",{className:"kf-ba-cap-body",children:"균일한 두께·색상으로 타일 사이의 선이 이어지며, 청소 한 번으로 새것처럼 유지됩니다."})]})]})]}),l.jsx("ul",{className:"kf-ba-bottom",children:m1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"kf-ba-bot-k",children:c.k}),l.jsx("span",{className:"kf-ba-bot-v",children:c.v})]},c.k))})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"06 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(Ls,{num:"05",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["줄눈에 대해 알아야 할, 다른 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"가격 · 제품 · 비교 · 시공 — 네 가지 관점으로 줄눈을 더 깊이 살펴보세요."}),l.jsx("div",{className:"related-grid",children:h1.map(c=>l.jsxs(pe,{to:c.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:c.idx}),l.jsx("h4",{className:"related-title",children:c.title}),l.jsx("p",{className:"related-desc",children:c.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},c.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["우리 집 줄눈에 맞는 답이 궁금하다면, ",l.jsx("em",{children:"무료 견적"}),"으로 시작하세요."]}),l.jsx("p",{className:"cta-sub",children:"평형 · 공간 · 색상을 알려주시면 24시간 내에 회신드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:o,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:g1})]})}const g1=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related/imgph는 모두 글로벌(src/index.css) 처리.
   페이지 고유: .kf-hero-bg(이미지 합성) + intro/benefit/compare/spaces/ba */

/* ===== Hero 배경 (페이지 고유 이미지 합성) ===== */
.kf-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(20,16,12,.25) 0%, rgba(20,16,12,.25) 35%, rgba(14,11,8,.95) 100%),
    radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
    var(--hero-img-d, none) center top / 100% auto no-repeat,
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
}
@media (max-width: 720px) {
  .kf-hero-bg {
    background:
      linear-gradient(180deg, rgba(20,16,12,.35) 0%, rgba(14,11,8,.78) 100%),
      radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
      var(--hero-img-m, none) center/cover no-repeat,
      linear-gradient(180deg, #251d14 0%, #18130e 100%);
  }
}
.kf-hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 100% at 50% 0%, rgba(0,0,0,.15), rgba(0,0,0,.55) 80%);
  pointer-events: none;
}

/* crumb/sec-*는 글로벌(src/index.css) 처리 */

/* ===== Intro ===== */
.kf-intro {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 80px;
  align-items: start;
}
@media (max-width: 820px) {
  .kf-intro { grid-template-columns: 1fr; gap: 40px; }
}
.kf-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: clamp(28px, 3.2vw, 44px);
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 16px 0 28px;
  word-break: keep-all;
}
.kf-intro-body {
  font-size: 16px;
  line-height: 1.85;
  color: var(--ink-2);
  margin: 0 0 18px;
  word-break: keep-all;
}
.kf-hl {
  background: linear-gradient(180deg, transparent 62%, rgba(138,106,76,.18) 62%);
}
.kf-intro-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  list-style: none;
  padding: 22px 0 0;
  margin: 28px 0 0;
  border-top: 1px solid var(--line);
  gap: 0;
}
.kf-intro-stats li {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 18px;
}
.kf-intro-stats li + li {
  border-left: 1px solid var(--line);
  padding-left: 18px;
}
.kf-stat-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.kf-stat-v {
  font-family: 'Noto Serif KR', serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 1.3;
  color: var(--ink);
  font-variant-numeric: lining-nums;
}

/* ===== Intro photo ===== */
.kf-intro-photo {
  position: relative;
  width: 80%;
  margin-left: auto;
  aspect-ratio: 5 / 6;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
}
@media (max-width: 820px) {
  .kf-intro-photo { width: 100%; margin-left: 0; }
}
.kf-intro-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ===== Image placeholder ===== */
.imgph {
  position: relative;
  width: 100%;
  overflow: hidden;
  background:
    repeating-linear-gradient(
      135deg,
      rgba(28,25,22,.04) 0 1px,
      transparent 1px 24px
    ),
    radial-gradient(120% 80% at 30% 20%, rgba(255,255,255,.5), transparent 55%),
    linear-gradient(180deg, #ece5d8 0%, #d9cfbf 100%);
  border: 1px solid var(--line);
}
.imgph-dark {
  background:
    repeating-linear-gradient(
      135deg,
      rgba(255,255,255,.05) 0 1px,
      transparent 1px 24px
    ),
    radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.25), transparent 60%),
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
  border-color: rgba(255,255,255,.1);
  color: var(--on-dark);
}
.ph-corner {
  position: absolute;
  top: 14px;
  right: 16px;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.imgph-dark .ph-corner { color: rgba(255,255,255,.55); }
.ph-label {
  position: absolute;
  left: 18px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.imgph-dark .ph-label { color: rgba(255,255,255,.55); }
.ph-sq {
  display: inline-block;
  width: 6px;
  height: 6px;
  background: var(--accent);
}

/* ===== Benefits ===== */
.kf-benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  margin-bottom: 80px;
}
@media (max-width: 900px) {
  .kf-benefits-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .kf-benefits-grid { grid-template-columns: 1fr; }
}
.kf-benefit {
  background: var(--bg);
  padding: 40px 36px 36px;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  transition: background .25s ease;
}
.kf-benefit:hover { background: var(--paper); }
.kf-benefit-dark {
  background: var(--ink);
  color: var(--on-dark);
}
.kf-benefit-dark:hover { background: var(--ink); }
.kf-benefit-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}
.kf-benefit-lbl {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.kf-benefit-dark .kf-benefit-lbl { color: #d9b790; }
.kf-benefit-idx {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-style: italic;
  font-size: 40px;
  line-height: 1;
  color: var(--accent);
  opacity: .35;
  letter-spacing: -0.02em;
  padding-right: 2px;
  flex-shrink: 0;
}
@media (max-width: 900px) {
  .kf-benefit-idx { font-size: 32px; }
}
.kf-benefit-dark .kf-benefit-idx { color: #d9b790; opacity: .55; }
.kf-benefit-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 500;
  font-size: 22px;
  line-height: 1.35;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
}
.kf-benefit-dark .kf-benefit-title { color: #fff; }
.kf-benefit-title-line { display: block; }
.kf-benefit-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  min-height: calc(1.75em * 3);
}
.kf-benefit-dark .kf-benefit-body { color: rgba(255,255,255,.7); }
.kf-benefit-spec {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  margin-top: auto;
  border-top: 1px solid var(--line);
}
.kf-benefit-dark .kf-benefit-spec { border-top-color: rgba(255,255,255,.14); }
.kf-spec-k {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.kf-benefit-dark .kf-spec-k { color: #d9b790; }
.kf-spec-v {
  font-family: 'Noto Serif KR', serif;
  font-weight: 500;
  font-size: 16px;
  color: var(--ink);
  font-variant-numeric: lining-nums;
}
.kf-benefit-dark .kf-spec-v { color: #fff; }

/* ===== Compare ===== */
.kf-compare {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  border: 1px solid var(--line);
}
@media (max-width: 820px) {
  .kf-compare { grid-template-columns: 1fr; }
}
.kf-compare-col {
  background: var(--bg);
  padding: 36px 32px;
  border-right: 1px solid var(--line);
}
.kf-compare-col:last-child { border-right: none; }
@media (max-width: 820px) {
  .kf-compare-col {
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
  .kf-compare-col:last-child { border-bottom: none; }
}
.kf-compare-col.kf-is-hero {
  background: var(--ink);
  color: var(--on-dark);
}
.kf-compare-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--line);
}
.kf-compare-col.kf-is-hero .kf-compare-head { border-bottom-color: rgba(255,255,255,.14); }
.kf-compare-name {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 20px;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin: 0;
}
.kf-compare-col.kf-is-hero .kf-compare-name { color: #fff; }
.kf-compare-tag {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.kf-compare-col.kf-is-hero .kf-compare-tag { color: #d9b790; }
.kf-compare-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.kf-compare-list li {
  font-size: 14px;
  line-height: 1.7;
  color: var(--ink-2);
  padding-left: 14px;
  position: relative;
}
.kf-compare-list li::before {
  content: '';
  position: absolute;
  left: 0; top: 0.75em;
  width: 6px; height: 1px;
  background: var(--muted-2);
}
.kf-compare-col.kf-is-hero .kf-compare-list li { color: rgba(255,255,255,.85); }
.kf-compare-col.kf-is-hero .kf-compare-list li::before { background: #d9b790; }

/* ===== Spaces ===== */
.kf-spaces { list-style: none; padding: 0; margin: 0; }
.kf-space-row {
  display: grid;
  grid-template-columns: 90px 1fr 2fr 100px;
  gap: 32px;
  align-items: center;
  padding: 32px 8px;
  border-bottom: 1px solid var(--line);
  transition: background .25s ease, padding .25s ease;
}
.kf-space-row:first-child { border-top: 1px solid var(--line); }
.kf-space-row:hover {
  background: var(--paper);
  padding-left: 28px;
}
.kf-space-row:hover .kf-space-more {
  color: var(--accent);
}
.kf-space-row:hover .kf-space-arr {
  transform: translateX(4px);
}
.kf-space-code {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.kf-space-lbl { display: flex; flex-direction: column; gap: 4px; }
.kf-space-ko {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 21px;
  color: var(--ink);
  letter-spacing: -0.005em;
}
.kf-space-en {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.kf-space-desc {
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--muted);
}
.kf-space-more {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
  text-align: right;
  transition: color .25s ease;
}
.kf-space-arr {
  display: inline-block;
  margin-left: 4px;
  transition: transform .3s ease;
}
@media (max-width: 820px) {
  .kf-space-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 24px 8px;
  }
  .kf-space-row:hover { padding-left: 18px; }
  .kf-space-code { display: none; }
  .kf-space-desc, .kf-space-more { grid-column: 1; }
  .kf-space-more { text-align: left; }
}

/* ===== Before · After ===== */
.kf-ba-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
@media (max-width: 820px) { .kf-ba-grid { grid-template-columns: 1fr; } }
.kf-ba-item { margin: 0; }
.kf-ba-photo {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #1f1a14;
  border: 1px solid rgba(255,255,255,.1);
}
.kf-ba-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.kf-ba-pill {
  position: absolute;
  top: 16px;
  left: 16px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
}
.kf-ba-pill-light {
  background: rgba(255,255,255,.92);
  color: var(--ink);
}
.kf-ba-pill-accent {
  background: #d9b790;
  color: var(--dark);
}
.kf-ba-cap { padding: 22px 4px 0; }
.kf-ba-cap-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 19px;
  line-height: 1.4;
  color: var(--on-dark);
  margin: 0 0 8px;
}
.kf-ba-cap-body {
  font-size: 14px;
  line-height: 1.7;
  color: var(--dark-muted);
  margin: 0;
}
.kf-ba-bottom {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  padding: 32px 0 0;
  margin: 80px 0 0;
  border-top: 1px solid rgba(255,255,255,.14);
  gap: 0;
}
@media (max-width: 820px) {
  .kf-ba-bottom { grid-template-columns: repeat(2, 1fr); row-gap: 24px; }
}
.kf-ba-bottom li {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 18px;
  border-right: 1px solid rgba(255,255,255,.14);
}
.kf-ba-bottom li:last-child { border-right: none; }
.kf-ba-bottom li:not(:first-child) { padding-left: 18px; }
@media (max-width: 820px) {
  .kf-ba-bottom li:nth-child(2) { border-right: none; }
  .kf-ba-bottom li:nth-child(3) { padding-left: 0; }
}
.kf-ba-bot-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255,255,255,.55);
}
.kf-ba-bot-v {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 18px;
  color: var(--on-dark);
  letter-spacing: -0.005em;
}
@media (max-width: 820px) {
  .kf-ba-bot-v { font-size: 16px; }
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,b1="/assets/bg-CP9CkGLZ.webp",v1="/assets/bg_m-DjojSNnF.webp",y1=[{k:"기준 연도",v:"2026",small:"VAT 별도"},{k:"단위",v:"만원",small:"1ea / 1줄"},{k:"A/S",v:"5년",small:"무상"},{k:"결제",v:"현금 / 카드",small:"분할 OK"}],j1=[{label:"화장실",group:"bath",rows:[{scope:"욕조형 · 바닥만",new:[40,30],old:[45,35],polyNote:"케라폭시 전용"},{scope:"욕조형 · 전체 (바닥+벽)",new:[110,65],old:[115,75],polyNote:"케라폭시 전용"},{scope:"샤워부스형 · 바닥만",new:[45,35],old:[50,40],polyNote:"케라폭시 전용"},{scope:"샤워부스형 · 전체 (바닥+벽)",new:[115,70],old:[120,80],polyNote:"케라폭시 전용"}]},{label:"거실",group:"living",rows:[{scope:"바닥 · 20평대",new:[150,100],old:[150,100]},{scope:"바닥 · 30평대+",new:[null,null],old:[null,null],note:"별도 협의"}]},{label:"현관",group:"etc",rows:[{scope:"바닥",new:[15,5],old:[20,10]}]},{label:"베란다",group:"etc",rows:[{scope:"바닥",new:[20,15],old:[25,15]}]},{label:"외부 화장실",group:"etc",rows:[{scope:"바닥",new:[30,25],old:[35,25]}]}],N1=[{num:"01",name:"세트 1",sub:"· 기본",desc:"화장실 바닥 ×2 + 현관",newPrice:80,oldPrice:95,services:[],emptyLabel:"기본 시공 패키지"},{num:"02",name:"세트 2",sub:"· 표준",desc:"세트 1 + 욕조벽 or 샤워벽 3면 ×1곳",newPrice:150,oldPrice:165,services:[]},{num:"03",name:"세트 3",sub:"· 완성",desc:"화장실 바닥 ×2 + 전체벽 ×2 + 현관",newPrice:220,oldPrice:235,services:[]},{num:"04",name:"세트 4",sub:"· 확장",desc:"세트 2 + 세탁실",newPrice:165,oldPrice:180,services:[]}],k1=[{n:"01",name:"시공 면적",en:"Area / Size",desc:"면적이 넓을수록 평단가가 내려가며, 협소한 공간은 작업 난이도로 인해 단가가 높아질 수 있습니다.",impact:"평단가 ↘",impactClass:"down"},{n:"02",name:"타일 크기 · 줄눈 간격",en:"Tile Size",desc:"타일이 작을수록 줄눈 길이가 길어져 작업 시간과 자재비가 증가합니다.",impact:"자재·시간 ↗",impactClass:"up"},{n:"03",name:"기존 줄눈 상태",en:"Existing Grout",desc:"기존 줄눈 제거가 필요한 경우 추가 작업비가 발생하며, 손상이 심할수록 비용이 올라갑니다.",impact:"+10만원~",impactClass:"up"},{n:"04",name:"색상 선택",en:"Color",desc:"특수 색상이나 다색 시공의 경우 단가가 다를 수 있으며, 컬러 매칭 작업이 추가됩니다.",impact:"옵션 변동",impactClass:"var"},{n:"05",name:"지역 · 접근성",en:"Location",desc:"지방이나 접근이 어려운 고층 건물의 경우 추가 출장비가 반영될 수 있습니다.",impact:"출장비 가산",impactClass:"up"}],w1=[{idx:"No. 01 · Intro",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"에폭시 줄눈 소재의 특징과 장점을 정리했습니다."},{idx:"No. 03 · Product",href:"/info/kerafoxy-product",title:"케라폭시 계열 제품 소개",desc:"주요 제품 라인업과 색상 가이드."},{idx:"No. 04 · Compare",href:"/info/comparison",title:"폴리우레아 vs 케라폭시",desc:"두 소재의 차이점과 적합한 공간 정리."},{idx:"No. 05 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"위생·미관·내구성을 위한 필수 시공."}];function Hs({num:i,ko:o,en:c,title:d,lede:p}){return l.jsxs("div",{className:"sec-head",children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),p&&l.jsx("p",{className:"sec-lede",children:p})]})]})}function S1(){const i=Vt(),[o,c]=v.useState("all"),[d,p]=v.useState("new");xt(),v.useEffect(()=>{const b="/info/kerafoxy-price",g=ea[b],x=`${ae}${b}`,j=_e("article-jsonld",ya({title:g.title,description:g.description,url:x,image:`${ae}/og_banner.jpg`,datePublished:"2026-03-01",dateModified:"2026-05-29"})),N=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"케라폭시 가격 안내",url:x}]));return()=>{j(),N()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const m=()=>{i("/#calc"),setTimeout(()=>{const b=document.querySelector("#calc");b&&b.scrollIntoView({behavior:"smooth"})},300)},f=v.useMemo(()=>j1.filter(b=>o==="all"||o===b.group),[o]);return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"kp-hero-bg",style:{"--hero-img-d":`url(${b1})`,"--hero-img-m":`url(${v1})`},"aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 02"}),l.jsxs("h1",{className:"hero-title",children:["케라폭시 가격",l.jsx("em",{children:","}),l.jsx("br",{}),"한 줄까지 ",l.jsx("em",{children:"투명하게"}),"."]}),l.jsxs("p",{className:"hero-lede",children:["2026년 디테일라인 표준 가격표.",l.jsx("br",{}),"공간 · 평형 · 시공 범위에 따른 단가를 그대로 공개합니다."]}),l.jsx("ul",{className:"hero-meta",children:y1.map(b=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:b.k}),l.jsxs("span",{className:"hero-meta-v",children:[b.v," ",l.jsx("small",{children:b.small})]})]},b.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"케라폭시 가격 안내"})]})}),l.jsx("section",{className:"section","data-screen-label":"01 Pricing Table",children:l.jsxs("div",{className:"container",children:[l.jsx(Hs,{num:"01",ko:"2026 가격 테이블",en:"Pricing Table",title:l.jsxs(l.Fragment,{children:["공간별 시공 단가,",l.jsx("br",{}),l.jsx("em",{children:"그대로 공개"}),"합니다."]}),lede:"케라폭시·폴리우레아 두 소재의 표준 단가입니다. 단, 실내 화장실은 위생·항균을 위해 폴리우레아를 시공하지 않고 케라폭시로만 시공합니다. 현장 상황에 따라 ±10% 조정될 수 있습니다."}),l.jsxs("div",{className:"kp-pt-controls",children:[l.jsx("div",{className:"kp-chips",role:"tablist","aria-label":"공간 필터",children:["all","bath","living","etc"].map(b=>l.jsx("button",{type:"button",className:`kp-chip ${o===b?"on":""}`,onClick:()=>c(b),role:"tab","aria-selected":o===b,children:b==="all"?"전체":b==="bath"?"화장실":b==="living"?"거실":"현관·기타"},b))}),l.jsx("div",{className:"kp-toggle",role:"tablist","aria-label":"건물 유형",children:["new","old"].map(b=>l.jsx("button",{type:"button",className:d===b?"on":"",onClick:()=>p(b),role:"tab","aria-selected":d===b,children:b==="new"?"신축":"구축"},b))})]}),l.jsx("div",{className:"kp-ptable-wrap",children:l.jsxs("table",{className:"kp-ptable",children:[l.jsx("caption",{className:"sr-only",children:"2026년 공간별 표준 단가 (만원, VAT 별도)"}),l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{style:{width:"160px"},children:"공간"}),l.jsx("th",{children:"범위"}),l.jsx("th",{className:"right",style:{width:"200px"},children:"케라폭시"}),l.jsx("th",{className:"right",style:{width:"200px"},children:"폴리우레아"})]})}),l.jsx("tbody",{children:f.flatMap(b=>b.rows.map((g,x)=>{const[j,N]=d==="new"?g.new:g.old;return l.jsxs("tr",{children:[l.jsx("td",{className:"kp-cell-space",children:x===0?b.label:""}),l.jsx("td",{className:"kp-cell-scope",children:g.scope}),l.jsx("td",{className:"right",children:g.note?l.jsx("span",{className:"kp-price note",children:g.note}):l.jsxs("span",{className:"kp-price kp",children:[j,l.jsx("small",{children:"만원"})]})}),l.jsx("td",{className:"right",children:g.note?l.jsx("span",{className:"kp-price note",children:g.note}):g.polyNote?l.jsx("span",{className:"kp-price note",children:g.polyNote}):l.jsxs("span",{className:"kp-price",children:[N,l.jsx("small",{children:"만원"})]})})]},`${b.label}-${g.scope}`)}))})]})}),l.jsx("ul",{className:"kp-pcards","aria-label":"공간별 가격 카드",children:f.flatMap(b=>b.rows.map(g=>{const[x,j]=d==="new"?g.new:g.old;return l.jsxs("li",{className:"kp-pcard",children:[l.jsxs("div",{className:"kp-pcard-info",children:[l.jsx("span",{className:"kp-pcard-space",children:b.label}),l.jsx("span",{className:"kp-pcard-scope",children:g.scope})]}),l.jsxs("div",{className:"kp-pcard-prices",children:[l.jsxs("div",{className:"kp-pcard-pr",children:[l.jsx("span",{className:"kp-pcard-pr-lbl",children:"케라폭시"}),g.note?l.jsx("span",{className:"kp-pcard-pr-note",children:g.note}):l.jsxs("span",{className:"kp-pcard-pr-val kp",children:[x,l.jsx("small",{children:"만원"})]})]}),l.jsxs("div",{className:"kp-pcard-pr",children:[l.jsx("span",{className:"kp-pcard-pr-lbl",children:"폴리우레아"}),g.note?l.jsx("span",{className:"kp-pcard-pr-note",children:g.note}):g.polyNote?l.jsx("span",{className:"kp-pcard-pr-note",children:g.polyNote}):l.jsxs("span",{className:"kp-pcard-pr-val",children:[j,l.jsx("small",{children:"만원"})]})]})]})]},`m-${b.label}-${g.scope}`)}))}),l.jsxs("div",{className:"kp-pt-foot",children:[l.jsx("div",{children:"* 모든 가격은 VAT 별도 · 자재비·인건비·출장비 포함 · 케라폭시 5년 · 폴리우레아 1년 무상 A/S"}),l.jsx("div",{children:"* 실내 화장실은 위생·항균을 위해 폴리우레아 시공을 권장하지 않으며, 케라폭시로만 시공합니다."}),l.jsx("div",{children:"* 평형 30평 초과 또는 특수 상황은 별도 협의"})]})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"02 Set Packages",children:l.jsxs("div",{className:"container",children:[l.jsx(Hs,{num:"02",ko:"세트 할인 패키지",en:"Set Packages",title:l.jsxs(l.Fragment,{children:["4가지 패키지로,",l.jsx("br",{}),"한 번에 ",l.jsx("em",{children:"합리적으로"}),"."]}),lede:"화장실·현관·벽 등 주요 공간을 묶어 시공하면 세트 할인가가 적용됩니다. VAT 별도 · 34평 이하 · 300각 타일 기준."}),l.jsx("div",{className:"kp-sets",children:N1.map(b=>l.jsxs("div",{className:"kp-set-card",children:[l.jsxs("div",{className:"kp-set-badge",children:["— SET ",b.num]}),l.jsxs("div",{className:"kp-set-title",children:[l.jsx("h3",{className:"kp-set-name",children:b.name}),l.jsx("span",{className:"kp-set-sub",children:b.sub})]}),l.jsx("p",{className:"kp-set-desc",children:b.desc}),l.jsxs("div",{className:"kp-set-prices",children:[l.jsxs("div",{className:"kp-set-pr",children:[l.jsx("span",{className:"kp-set-pr-lbl",children:"신축"}),l.jsx("span",{className:"kp-set-pr-val",children:b.newPrice}),l.jsx("span",{className:"kp-set-pr-unit",children:"만원"})]}),l.jsxs("div",{className:"kp-set-pr",children:[l.jsx("span",{className:"kp-set-pr-lbl",children:"구축"}),l.jsx("span",{className:"kp-set-pr-val",children:b.oldPrice}),l.jsx("span",{className:"kp-set-pr-unit",children:"만원"})]})]}),b.services.length>0?l.jsxs("div",{className:"kp-set-services",children:[l.jsx("div",{className:"kp-set-s-lbl",children:"+ 함께 제공"}),l.jsx("ul",{children:b.services.map(g=>l.jsx("li",{children:g.text},g.text))})]}):l.jsx("div",{className:"kp-set-services-empty",children:b.emptyLabel})]},b.num))}),l.jsxs("p",{className:"kp-set-foot",children:["※ 가격은 ",l.jsx("b",{children:"VAT 별도 · 34평 이하 · 300각 타일"})," 기준. 세트 외 추가 옵션은 상담 후 별도 산정됩니다.",l.jsx("br",{}),"※ 세트 실리콘은 기존 실리콘 양호 기준이며, 제거 후 재시공 시 추가 비용이 발생합니다. 기존 줄눈 시공 이력이 있는 경우 ",l.jsx("b",{children:"공간당 +10만원"}),"이 추가됩니다."]})]})}),l.jsx("section",{className:"section","data-screen-label":"03 Cost Factors",children:l.jsxs("div",{className:"container",children:[l.jsx(Hs,{num:"03",ko:"시공 가격에 영향을 주는 요인",en:"Cost Factors",title:l.jsxs(l.Fragment,{children:["같은 평형이라도,",l.jsx("br",{}),"견적이 ",l.jsx("em",{children:"달라지는 이유"}),"."]}),lede:"현장의 디테일이 가격을 만듭니다. 자주 영향을 주는 다섯 가지 요인입니다."}),l.jsx("ul",{className:"kp-factors",children:k1.map(b=>l.jsxs("li",{className:"kp-f-row",children:[l.jsx("span",{className:"kp-f-n",children:b.n}),l.jsxs("span",{className:"kp-f-name",children:[b.name,l.jsx("small",{children:b.en})]}),l.jsx("span",{className:"kp-f-desc",children:b.desc}),l.jsx("span",{className:`kp-f-impact kp-f-impact--${b.impactClass}`,children:b.impact})]},b.n))})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"04 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(Hs,{num:"04",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["줄눈에 대해 알아야 할, 다른 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"가격 · 제품 · 비교 · 시공 — 네 가지 관점으로 줄눈을 더 깊이 살펴보세요."}),l.jsx("div",{className:"related-grid",children:w1.map(b=>l.jsxs(pe,{to:b.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:b.idx}),l.jsx("h4",{className:"related-title",children:b.title}),l.jsx("p",{className:"related-desc",children:b.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},b.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["정확한 시공 비용이 ",l.jsx("em",{children:"궁금하신가요?"})]}),l.jsx("p",{className:"cta-sub",children:"현장 상황에 따라 가격이 달라질 수 있습니다. 공간별 맞춤 견적을 안내해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:m,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:E1})]})}const E1=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related/imgph는 글로벌(src/index.css) 처리.
   페이지 고유: .kp-hero-bg + chip/ptable/sets/cell-* 등 가격표 */

/* ===== Hero 배경 (페이지 고유 이미지 합성) ===== */
.kp-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(20,16,12,.25) 0%, rgba(20,16,12,.25) 35%, rgba(14,11,8,.95) 100%),
    radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
    var(--hero-img-d, none) center top / 100% auto no-repeat,
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
}
@media (max-width: 720px) {
  .kp-hero-bg {
    background:
      linear-gradient(180deg, rgba(20,16,12,.35) 0%, rgba(14,11,8,.78) 100%),
      radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
      var(--hero-img-m, none) center/cover no-repeat,
      linear-gradient(180deg, #251d14 0%, #18130e 100%);
  }
}
.kp-hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 100% at 50% 0%, rgba(0,0,0,.15), rgba(0,0,0,.55) 80%);
  pointer-events: none;
}
/* ph-*/crumb/sec-*는 글로벌(src/index.css) 처리 */

/* ===== Pricing Table ===== */
.kp-pt-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 20px;
}
.kp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.kp-chip {
  padding: 10px 18px;
  font-size: 13px;
  letter-spacing: -0.005em;
  border: 1px solid var(--line-strong);
  background: transparent;
  color: var(--ink-2);
  border-radius: 999px;
  cursor: pointer;
  transition: all .2s ease;
  font-family: inherit;
}
.kp-chip:hover { border-color: var(--ink); color: var(--ink); }
.kp-chip.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.kp-toggle {
  display: inline-flex;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  padding: 3px;
  background: var(--bg);
}
.kp-toggle button {
  padding: 8px 18px;
  font-size: 13px;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
  color: var(--muted);
  transition: all .2s ease;
  font-family: inherit;
}
.kp-toggle button.on { background: var(--ink); color: var(--paper); }

.kp-ptable-wrap {
  border: 1px solid var(--line);
  overflow: hidden;
}
.kp-ptable {
  width: 100%;
  border-collapse: collapse;
  background: var(--paper);
}
/* Mobile cards default hidden — only shown ≤720px */
.kp-pcards { display: none; }
@media (max-width: 720px) {
  .kp-ptable-wrap { display: none; }
  .kp-pcards {
    display: flex;
    flex-direction: column;
    gap: 0;
    list-style: none;
    margin: 0;
    padding: 0;
    background: var(--paper);
    border: 1px solid var(--line);
  }
  .kp-pcard {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: 16px;
    align-items: center;
    padding: 18px 18px;
    border-bottom: 1px solid var(--line);
  }
  .kp-pcard:last-child { border-bottom: 0; }
  .kp-pcard-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .kp-pcard-space {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    color: var(--muted-2);
  }
  .kp-pcard-scope {
    font-size: 14.5px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.35;
    letter-spacing: -0.005em;
    word-break: keep-all;
  }
  .kp-pcard-prices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
  }
  .kp-pcard-pr {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    padding: 0 4px 0 12px;
    border-left: 1px solid var(--line);
  }
  .kp-pcard-pr:first-child {
    border-left: 0;
    padding-left: 0;
  }
  .kp-pcard-pr-lbl {
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: var(--muted-2);
  }
  .kp-pcard-pr-val {
    font-family: 'Noto Serif KR', serif;
    font-size: 18px;
    font-weight: 500;
    color: var(--ink);
    letter-spacing: -0.01em;
    line-height: 1.2;
  }
  .kp-pcard-pr-val.kp { color: var(--accent-deep); }
  .kp-pcard-pr-val small {
    font-family: 'Pretendard Variable', sans-serif;
    font-size: 11px;
    font-weight: 500;
    color: var(--muted-2);
    margin-left: 2px;
    letter-spacing: 0;
  }
  .kp-pcard-pr-note {
    font-size: 13px;
    font-weight: 600;
    color: #c0625c;
    letter-spacing: -0.005em;
  }
}
.kp-ptable thead th {
  background: var(--ink);
  color: var(--paper);
  text-align: left;
  font-weight: 500;
  font-size: 12.5px;
  letter-spacing: 0.04em;
  padding: 18px 24px;
  border-right: 1px solid rgba(255,255,255,.08);
}
.kp-ptable thead th:last-child { border-right: 0; }
.kp-ptable thead th.right { text-align: right; }
.kp-ptable tbody td {
  padding: 14px 24px;
  border-bottom: 1px solid var(--line);
  border-right: 1px solid var(--line);
  font-size: 14.5px;
  color: var(--ink-2);
  vertical-align: middle;
}
.kp-ptable tbody tr:last-child td { border-bottom: 0; }
.kp-ptable tbody td:last-child { border-right: 0; }
.kp-ptable tbody td.right { text-align: right; }
.kp-ptable tbody tr { transition: background .2s ease; }
.kp-ptable tbody tr:hover { background: var(--bg); }
.kp-cell-space {
  font-family: 'Noto Serif KR', serif;
  font-size: 16px;
  color: var(--ink);
  letter-spacing: -0.01em;
}
.kp-cell-scope {
  color: var(--muted);
  font-size: 13.5px;
}
.kp-price {
  font-family: 'Noto Serif KR', serif;
  font-size: 18px;
  color: var(--ink);
  letter-spacing: -0.005em;
}
.kp-price.kp { color: var(--accent-deep); }
.kp-price small {
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 11px;
  color: var(--muted-2);
  margin-left: 3px;
  letter-spacing: 0;
}
.kp-price.note {
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 13px;
  color: var(--muted-2);
  font-weight: 400;
}
.kp-pt-foot {
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 11.5px;
  color: var(--muted-2);
  letter-spacing: 0.02em;
}

/* ===== Set Packages ===== */
.kp-sets {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
@media (max-width: 1100px) {
  .kp-sets { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .kp-sets { grid-template-columns: 1fr; }
}
.kp-set-card {
  position: relative;
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 28px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 2px;
  transition: all .25s ease;
  min-height: 380px;
}
.kp-set-card:hover {
  border-color: var(--ink);
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -16px rgba(28,25,22,.18);
}
.kp-set-badge {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.kp-set-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: -2px;
}
.kp-set-name {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 26px;
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1.45;
  font-variant-numeric: lining-nums;
  margin: 0;
}
.kp-set-sub {
  font-size: 13.5px;
  color: var(--muted);
  font-weight: 500;
}
.kp-set-desc {
  font-size: 13.5px;
  color: var(--muted);
  line-height: 1.6;
  margin: 0;
}
.kp-set-prices {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.kp-set-pr {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.kp-set-pr-lbl {
  font-size: 10.5px;
  letter-spacing: 0.12em;
  color: var(--muted-2);
  text-transform: uppercase;
  width: 32px;
  flex: 0 0 auto;
  font-weight: 500;
}
.kp-set-pr-val {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 30px;
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1.35;
  color: var(--ink);
  font-variant-numeric: lining-nums;
}
.kp-set-pr-unit {
  font-size: 12px;
  color: var(--muted);
  margin-left: 4px;
}
.kp-set-services {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
}
.kp-set-s-lbl {
  font-size: 10.5px;
  letter-spacing: 0.12em;
  color: var(--accent);
  text-transform: uppercase;
  font-weight: 500;
}
.kp-set-services ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.kp-set-services li {
  font-size: 12.5px;
  color: var(--ink-2);
  line-height: 1.55;
  position: relative;
  padding-left: 10px;
}
.kp-set-services li::before {
  content: "·";
  position: absolute;
  left: 2px;
  color: var(--accent);
  font-weight: 700;
}
.kp-set-services-empty {
  margin-top: auto;
  font-size: 12.5px;
  color: var(--muted-2);
  font-style: italic;
  line-height: 1.55;
  padding: 8px 0;
}
.kp-set-foot {
  margin-top: 28px;
  color: var(--muted-2);
  font-size: 12.5px;
  font-style: italic;
  line-height: 1.7;
}
.kp-set-foot b {
  color: var(--ink-2);
  font-weight: 500;
  font-style: normal;
}

/* ===== Cost Factors ===== */
.kp-factors {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.kp-f-row {
  display: grid;
  grid-template-columns: 84px 1.3fr 2fr 150px;
  gap: 32px;
  align-items: center;
  padding: 32px 8px;
  border-bottom: 1px solid var(--line);
  transition: all .25s ease;
}
.kp-f-row:hover {
  background: var(--paper);
  padding-left: 20px;
}
.kp-f-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 28px;
  color: var(--accent);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
}
.kp-f-name {
  font-family: 'Noto Serif KR', serif;
  font-size: 22px;
  letter-spacing: -0.01em;
  color: var(--ink);
  font-weight: 500;
  line-height: 1.3;
  display: block;
}
.kp-f-name small {
  display: block;
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 10.5px;
  color: var(--muted-2);
  letter-spacing: 0.12em;
  margin-top: 6px;
  text-transform: uppercase;
  font-weight: 500;
}
.kp-f-desc {
  color: var(--muted);
  font-size: 14.5px;
  line-height: 1.7;
}
.kp-f-impact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  font-size: 11px;
  letter-spacing: 0.04em;
  border-radius: 999px;
  width: fit-content;
  justify-self: end;
  white-space: nowrap;
  font-weight: 500;
}
.kp-f-impact--up { background: rgba(138,106,76,.14); color: var(--accent-deep); }
.kp-f-impact--down { background: rgba(28,25,22,.06); color: var(--ink-2); }
.kp-f-impact--var { background: var(--bg-2); color: var(--muted); }
@media (max-width: 820px) {
  .kp-f-row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 22px 4px;
  }
  .kp-f-row:hover { padding-left: 18px; }
  .kp-f-n { display: none; }
  .kp-f-name, .kp-f-desc, .kp-f-impact { grid-column: 1; }
  .kp-f-impact { justify-self: start; margin-top: 4px; }
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,A1="/assets/kerafoxy-DrWysCxm.jpg",T1="/assets/strikeevo-CoKoyCPo.jpg",z1="/assets/aspactone-CtALWUuf.jpg",Dh="/assets/Polyurea-DMhrJjtC.jpg",C1="/assets/bg-LU8nN9ip.webp",R1="/assets/bg_m-BSEgDA_R.webp",D1=[{k:"라인업",v:"7종",small:"케라폭시 계열"},{k:"컬러",v:"20+",small:"표준 색상"},{k:"친환경",v:"EC1+",small:"GEV 인증"},{k:"A/S",v:"5년",small:"무상"}],Ys=[{id:"pure",name:"순백",hex:"#f1ede4",group:"white",tagEn:"WHITE",light:!0},{id:"ivory",name:"아이보리",hex:"#e6dccb",group:"white",tagEn:"WHITE",light:!0},{id:"beige",name:"베이지",hex:"#d9c8a2",group:"earth",tagEn:"EARTH",light:!0},{id:"sand",name:"샌드",hex:"#bfa478",group:"earth",tagEn:"EARTH",light:!1},{id:"khaki",name:"카키",hex:"#8a7d5e",group:"earth",tagEn:"EARTH",light:!1},{id:"brown",name:"브라운",hex:"#6f4a2a",group:"earth",tagEn:"EARTH",light:!1},{id:"silver",name:"실버그레이",hex:"#c4c0bc",group:"gray",tagEn:"GRAY",light:!0},{id:"lightgray",name:"라이트그레이",hex:"#a8a59f",group:"gray",tagEn:"GRAY",light:!1},{id:"mediumgray",name:"미디엄그레이",hex:"#7a766f",group:"gray",tagEn:"GRAY",light:!1},{id:"darkgray",name:"다크그레이",hex:"#4a4842",group:"dark",tagEn:"DARK",light:!1},{id:"charcoal",name:"차콜",hex:"#2a2825",group:"dark",tagEn:"DARK",light:!1},{id:"black",name:"블랙",hex:"#16140f",group:"dark",tagEn:"DARK",light:!1}],ni={all:"전체",white:"화이트 계열",earth:"베이지·어스 계열",gray:"그레이 계열",dark:"다크 계열"},Uo={white:"타일과 통일감을 주어 깔끔하고 넓어 보이는 효과를 만듭니다. 오염은 비교적 잘 보이는 편이므로 청소 빈도가 높은 공간에 적합합니다.",earth:"원목·가구·내추럴 인테리어와 잘 어우러집니다. 오염 자국이 눈에 잘 띄지 않아 관리가 편합니다.",gray:"오염이 덜 보이고 유지관리가 편하며, 모던하고 차분한 분위기를 만듭니다. 대부분의 타일과 무난하게 어울립니다.",dark:"타일과 강한 대비를 만들어 그래픽한 인테리어 포인트가 됩니다. 좁은 공간에서는 답답하게 보일 수 있어 주의가 필요합니다."},Gs={white:{label:"화이트",hex:"#ece6dc"},gray:{label:"그레이",hex:"#b5b1a8"},dark:{label:"다크",hex:"#3a3530"}},qm=[{id:"kerafoxy",name:"케라폭시",badge:{label:"프리미엄",variant:"premium"},desc:"에폭시 수지+경화제 2액형의 대표 프리미엄 줄눈재. 화장실·욕실·주방 등 물 접촉 공간에서 가장 안정적인 성능을 보입니다.",specs:[{k:"베이스",v:"에폭시 + 경화제 2액형"},{k:"경화 시간",v:"경보행 24시간 · 정상 사용 4일"},{k:"표면",v:"고광택"},{k:"추천 공간",v:"화장실 · 욕실 · 주방"},{k:"컬러",v:"20+ 색상"},{k:"수명",v:"10년+"}],image:A1},{id:"strikeevo",name:"스타라이크 에보",badge:{label:"프리미엄",variant:"premium"},desc:"3세대 에폭시 줄눈재로 무광·유광 선택이 가능하며, 균일한 컬러와 변색 저항성이 뛰어납니다. 프리미엄 인테리어에 자주 채택됩니다.",specs:[{k:"베이스",v:"에폭시 (이탈리아산)"},{k:"경화 시간",v:"24 ~ 72시간"},{k:"표면",v:"무광 / 유광 선택"},{k:"추천 공간",v:"화장실 · 주방 · 디자인 강조"},{k:"컬러",v:"30+ 색상"},{k:"수명",v:"10년+"}],image:T1},{id:"aspactone",name:"아스팍톤",badge:{label:"개선형",variant:"premium"},desc:"무광·무펄·무수축·무황변을 구현한 신소재 에폭시. 기존 무광 에폭시의 단점을 보완해 어린이방·욕실에 추천됩니다.",specs:[{k:"베이스",v:"에폭시 개선형"},{k:"경화 시간",v:"24 ~ 36시간"},{k:"표면",v:"균일 무광"},{k:"추천 공간",v:"패턴 타일 · 디자인 욕실"},{k:"컬러",v:"25+ 색상"},{k:"수명",v:"10년+"}],image:z1},{id:"polyurea",name:"폴리우레아",badge:{label:"하이브리드",variant:"hybrid"},desc:"시멘트 + 에폭시 하이브리드 줄눈재. 매트한 질감으로 내추럴 인테리어에 잘 맞고, 가격대가 합리적이라 비수계 공간에 추천됩니다.",specs:[{k:"베이스",v:"시멘트 + 에폭시"},{k:"경화 시간",v:"48 ~ 96시간"},{k:"표면",v:"매트"},{k:"추천 공간",v:"현관 · 베란다 · 거실 일부"},{k:"컬러",v:"16+ 색상"},{k:"수명",v:"5년+"}],image:Dh}],M1=[{idx:"No. 01 · Intro",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"에폭시 줄눈 소재의 특징과 장점을 정리했습니다."},{idx:"No. 02 · Pricing",href:"/info/kerafoxy-price",title:"케라폭시 가격 안내",desc:"시공 비용에 영향을 주는 요인과 표준 가격."},{idx:"No. 04 · Compare",href:"/info/comparison",title:"폴리우레아 vs 케라폭시",desc:"두 소재의 차이점과 적합한 공간 정리."},{idx:"No. 05 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"위생·미관·내구성을 위한 필수 시공."}];function Bo({num:i,ko:o,en:c,title:d,lede:p}){return l.jsxs("div",{className:"sec-head",children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),p&&l.jsx("p",{className:"sec-lede",children:p})]})]})}function O1(){const i=Vt(),[o,c]=v.useState("kerafoxy"),[d,p]=v.useState("silver"),[m,f]=v.useState("all"),[b,g]=v.useState("white");xt(),v.useEffect(()=>{const S="/info/kerafoxy-product",V=ea[S],L=`${ae}${S}`,H=_e("article-jsonld",ya({title:V.title,description:V.description,url:L,image:`${ae}/og_banner.jpg`,datePublished:"2026-03-01",dateModified:"2026-05-29"})),q=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"케라폭시 제품 소개",url:L}]));return()=>{H(),q()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const x=()=>{i("/#calc"),setTimeout(()=>{const S=document.querySelector("#calc");S&&S.scrollIntoView({behavior:"smooth"})},300)},j=qm.find(S=>S.id===o),N=Ys.find(S=>S.id===d),U=v.useMemo(()=>m==="all"?Ys:Ys.filter(S=>S.group===m),[m]),Z={"--grout-color":N.hex,"--tile-color":Gs[b].hex};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"ep-hero-bg",style:{"--hero-img-d":`url(${C1})`,"--hero-img-m":`url(${R1})`},"aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 03"}),l.jsxs("h1",{className:"hero-title",children:["내 공간에 맞는",l.jsx("br",{}),"에폭시 계열 ",l.jsx("em",{children:"한 가지"}),"."]}),l.jsxs("p",{className:"hero-lede",children:["디테일라인이 직접 시공하는 케라폭시 계열 줄눈재와",l.jsx("br",{}),"줄눈 색상을 미리 확인할 수 있는 라이브 시뮬레이터를 제공합니다."]}),l.jsx("ul",{className:"hero-meta",children:D1.map(S=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:S.k}),l.jsxs("span",{className:"hero-meta-v",children:[S.v," ",l.jsx("small",{children:S.small})]})]},S.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"에폭시 계열 제품 소개"})]})}),l.jsx("section",{className:"section","data-screen-label":"01 Product Lineup",children:l.jsxs("div",{className:"container",children:[l.jsx(Bo,{num:"01",ko:"제품 라인업",en:"Product Lineup",title:l.jsxs(l.Fragment,{children:["같은 에폭시여도,",l.jsx("br",{}),l.jsx("em",{children:"맞춤 선택"}),"이 가능합니다."]}),lede:"공간 · 표면 질감 · 색상 선호에 따라 케라폭시 계열 제품 중 가장 적합한 것을 안내해 드립니다."}),l.jsx("div",{className:"ep-prod-tabs",role:"tablist","aria-label":"제품 선택",children:qm.map(S=>l.jsx("button",{type:"button",role:"tab","aria-selected":o===S.id,className:`ep-prod-tab ${o===S.id?"on":""}`,onClick:()=>c(S.id),children:S.name},S.id))}),l.jsxs("div",{className:"ep-prod-panel",role:"tabpanel",children:[l.jsx("div",{className:"ep-prod-image",children:l.jsx("img",{src:j.image,alt:`${j.name} 시공 결과`,loading:"lazy"})}),l.jsxs("div",{className:"ep-prod-info",children:[l.jsxs("div",{className:"ep-prod-head",children:[l.jsx("h3",{className:"ep-prod-name",children:j.name}),l.jsx("span",{className:`ep-prod-badge ep-prod-badge--${j.badge.variant}`,children:j.badge.label})]}),l.jsx("p",{className:"ep-prod-desc",children:j.desc}),l.jsx("dl",{className:"ep-prod-specs",children:j.specs.map(S=>l.jsxs("div",{className:"ep-prod-spec-row",children:[l.jsx("dt",{children:S.k}),l.jsx("dd",{children:S.v})]},S.k))})]})]}),l.jsx("p",{className:"ep-prod-note",children:"디테일라인 취급 라인업: 케라폭시 · 케라폭시 이지디자인 · 스타라이크 에보 · 아스팍톤 · 푸가리테 · 빅라이언 · 벤퍼"})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"02 Color Simulator",children:l.jsxs("div",{className:"container",children:[l.jsx(Bo,{num:"02",ko:"라이브 컬러 시뮬레이터",en:"Live Color Simulator",title:l.jsxs(l.Fragment,{children:["시공 전에, 줄눈 색을 ",l.jsx("em",{children:"미리 보세요"}),"."]}),lede:"아래 스와치를 클릭하면 좌측 타일 그리드의 줄눈 색이 즉시 바뀝니다. 타일 색·계열 필터로 다양한 조합을 빠르게 확인해 보세요."}),l.jsxs("div",{className:"ep-sim-grid",children:[l.jsxs("div",{className:"ep-sim-left",children:[l.jsx("div",{className:"ep-tile-preview",children:l.jsx("div",{className:"ep-tile-stage",style:Z,"aria-hidden":"true",children:Array.from({length:30}).map((S,V)=>l.jsx("span",{className:"ep-tile"},V))})}),l.jsx("div",{className:"ep-tile-toggle",role:"tablist","aria-label":"타일 색상",children:Object.keys(Gs).map(S=>l.jsxs("button",{type:"button",role:"tab","aria-selected":b===S,className:`ep-tile-toggle-btn ${b===S?"on":""}`,onClick:()=>g(S),children:[l.jsx("span",{className:"ep-tile-toggle-dot",style:{"--td":Gs[S].hex}}),l.jsx("span",{children:Gs[S].label})]},S))})]}),l.jsxs("div",{className:"ep-sim-right",children:[l.jsx("div",{className:"ep-group-tabs",role:"tablist","aria-label":"색상 계열",children:Object.keys(ni).map(S=>l.jsx("button",{type:"button",role:"tab","aria-selected":m===S,className:`ep-group-tab ${m===S?"on":""}`,onClick:()=>f(S),children:ni[S]},S))}),l.jsx("div",{className:"ep-swatches",children:U.map(S=>l.jsx("button",{type:"button",className:`ep-swatch ${d===S.id?"is-active":""}`,style:{background:S.hex},"data-light":S.light?"true":"false",onClick:()=>p(S.id),"aria-label":`${S.name} · ${S.hex.toUpperCase()} · ${ni[S.group]}`,"aria-pressed":d===S.id},S.id))}),l.jsxs("div",{className:"ep-sel-card","aria-live":"polite",children:[l.jsx("div",{className:"ep-sel-chip",style:{"--c":N.hex},"aria-hidden":"true"}),l.jsxs("div",{className:"ep-sel-info",children:[l.jsx("h4",{className:"ep-sel-name",children:N.name}),l.jsxs("div",{className:"ep-sel-meta",children:[l.jsx("span",{className:"ep-sel-hex",children:N.hex.toUpperCase()}),l.jsxs("span",{className:"ep-sel-tag",children:["· ",N.tagEn]})]}),l.jsx("div",{className:"ep-sel-group",children:ni[N.group]}),l.jsx("p",{className:"ep-sel-tip",children:Uo[N.group]})]})]})]})]}),l.jsx("ul",{className:"ep-tips-grid",children:Object.keys(Uo).map(S=>{const V=Ys.filter(L=>L.group===S).slice(0,3);return l.jsxs("li",{className:"ep-tip-cell",children:[l.jsx("div",{className:"ep-tip-swatches","aria-hidden":"true",children:V.map(L=>l.jsx("span",{style:{background:L.hex}},L.id))}),l.jsx("h4",{className:"ep-tip-name",children:ni[S]}),l.jsx("p",{className:"ep-tip-desc",children:Uo[S]})]},S)})}),l.jsxs("p",{className:"ep-prod-note",children:["실제 시공 완료 사진으로 색상번호별 발색을 비교해 보시려면"," ",l.jsx(pe,{to:"/colors",className:"text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors",children:"케라폭시 줄눈 색상번호 실사 도감 →"})]})]})}),l.jsx("section",{className:"section","data-screen-label":"03 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(Bo,{num:"03",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["줄눈에 대해 알아야 할, 다른 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"가격 · 제품 · 비교 · 시공 — 네 가지 관점으로 줄눈을 더 깊이 살펴보세요."}),l.jsx("div",{className:"related-grid",children:M1.map(S=>l.jsxs(pe,{to:S.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:S.idx}),l.jsx("h4",{className:"related-title",children:S.title}),l.jsx("p",{className:"related-desc",children:S.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},S.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["어떤 제품·색이 우리 집에 맞을지 ",l.jsx("em",{children:"고민되신다면"}),"?"]}),l.jsx("p",{className:"cta-sub",children:"공간 사진 한 장만 보내주시면, 가장 잘 어울리는 제품과 색을 추천해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:x,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:_1})]})}const _1=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related/imgph는 글로벌(src/index.css) 처리.
   페이지 고유: .ep-hero-bg(이미지 합성) + prod-*/sel-*/sim-*/tile-*/tip-* */

/* ===== Hero 배경 (페이지 고유 이미지 합성) ===== */
.ep-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(20,16,12,.25) 0%, rgba(20,16,12,.25) 35%, rgba(14,11,8,.95) 100%),
    radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
    var(--hero-img-d, none) center top / 100% auto no-repeat,
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
}
@media (max-width: 720px) {
  .ep-hero-bg {
    background:
      linear-gradient(180deg, rgba(20,16,12,.35) 0%, rgba(14,11,8,.78) 100%),
      radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
      var(--hero-img-m, none) center/cover no-repeat,
      linear-gradient(180deg, #251d14 0%, #18130e 100%);
  }
}
.ep-hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 100% at 50% 0%, rgba(0,0,0,.15), rgba(0,0,0,.55) 80%);
  pointer-events: none;
}
/* ph-*/crumb/sec-*는 글로벌(src/index.css) 처리 */

/* ===== Product Lineup ===== */
.ep-prod-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 32px;
}
.ep-prod-tab {
  padding: 12px 22px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.005em;
  border: 1px solid var(--line-strong);
  background: transparent;
  color: var(--ink-2);
  border-radius: 999px;
  cursor: pointer;
  transition: all .2s ease;
}
.ep-prod-tab:hover { border-color: var(--ink); color: var(--ink); }
.ep-prod-tab.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }

.ep-prod-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 40px;
  align-items: start;
}
@media (max-width: 900px) {
  .ep-prod-panel { grid-template-columns: 1fr; padding: 28px 24px; gap: 28px; }
}
.ep-prod-image {
  position: relative;
  aspect-ratio: 16 / 13;
  overflow: hidden;
  background: var(--bg-2);
  border: 1px solid var(--line);
}
.ep-prod-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.ep-prod-info { display: flex; flex-direction: column; gap: 18px; }
.ep-prod-head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.ep-prod-name {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(24px, 2.6vw, 32px);
  font-weight: 500;
  letter-spacing: -0.015em;
  margin: 0;
  color: var(--ink);
}
.ep-prod-badge {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
}
.ep-prod-badge--premium { background: var(--accent); color: #fff; }
.ep-prod-badge--standard { background: var(--bg-2); color: var(--ink-2); border: 1px solid var(--line-strong); }
.ep-prod-badge--hybrid { background: #3a3833; color: #d9b790; }
.ep-prod-desc {
  font-size: 15px;
  line-height: 1.8;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.ep-prod-specs {
  margin: 4px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  border-top: 1px solid var(--line);
}
.ep-prod-spec-row {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.ep-prod-spec-row:last-child { border-bottom: 0; }
.ep-prod-spec-row dt {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
  align-self: center;
}
.ep-prod-spec-row dd {
  margin: 0;
  font-family: 'Noto Serif KR', serif;
  font-size: 15px;
  font-weight: 400;
  color: var(--ink);
  letter-spacing: -0.005em;
}
.ep-prod-note {
  margin: 20px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
  word-break: keep-all;
}

/* ===== Color Simulator ===== */
.ep-sim-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 40px;
  align-items: start;
}
@media (max-width: 980px) {
  .ep-sim-grid { grid-template-columns: 1fr; }
}
.ep-sim-left { display: flex; flex-direction: column; gap: 20px; }
.ep-tile-preview {
  position: relative;
  aspect-ratio: 6 / 5;
  overflow: hidden;
  background: var(--bg);
  border: 1px solid var(--line);
  box-shadow: 0 24px 64px -32px rgba(28,25,22,.32);
}
.ep-tile-preview::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 80% at 30% 0%, rgba(255,255,255,.08), transparent 60%);
  pointer-events: none;
  z-index: 2;
}
.ep-tile-stage {
  position: absolute;
  inset: 0;
  background: var(--grout-color, #c4c0bc);
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 5px;
  padding: 5px;
  transition: background .35s ease;
}
.ep-tile {
  position: relative;
  background: var(--tile-color, #ece6dc);
  transition: background .35s ease;
  overflow: hidden;
}
.ep-tile::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,.18) 0%, transparent 35%);
  pointer-events: none;
}
.ep-tile::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 40% at 20% 100%, rgba(255,255,255,.06), transparent 70%);
  pointer-events: none;
}

/* Tile toggle */
.ep-tile-toggle {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ep-tile-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px 8px 8px;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.005em;
  border: 1px solid var(--line-strong);
  background: var(--paper);
  color: var(--ink-2);
  border-radius: 999px;
  cursor: pointer;
  transition: all .2s ease;
}
.ep-tile-toggle-btn:hover { border-color: var(--ink); }
.ep-tile-toggle-btn.on { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.ep-tile-toggle-dot {
  width: 18px;
  height: 18px;
  background: var(--td);
  border: 1px solid rgba(0,0,0,.1);
  border-radius: 50%;
  display: inline-block;
}

/* Group filter */
.ep-group-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}
.ep-group-tab {
  padding: 8px 14px;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.005em;
  border: 1px solid var(--line-strong);
  background: transparent;
  color: var(--ink-2);
  border-radius: 999px;
  cursor: pointer;
  transition: all .2s ease;
}
.ep-group-tab:hover { border-color: var(--ink); color: var(--ink); }
.ep-group-tab.on { background: var(--ink-2); color: var(--paper); border-color: var(--ink-2); }

/* Swatches */
.ep-swatches {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-bottom: 24px;
}
@media (max-width: 560px) {
  .ep-swatches { grid-template-columns: repeat(4, 1fr); }
}
.ep-swatch {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border: 1px solid rgba(0,0,0,.1);
  border-radius: 4px;
  cursor: pointer;
  padding: 0;
  transition: transform .15s ease, box-shadow .15s ease;
}
.ep-swatch:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px -4px rgba(28,25,22,.18);
}
.ep-swatch.is-active {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.ep-swatch.is-active::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 10px;
  height: 6px;
  border-left: 1.8px solid #fff;
  border-bottom: 1.8px solid #fff;
  transform: translate(-50%, -65%) rotate(-45deg);
  mix-blend-mode: difference;
  filter: invert(1);
}
.ep-swatch[data-light="true"].is-active::after {
  filter: none;
  border-color: #1c1916;
}

/* Selected color card */
.ep-sel-card {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 18px;
  align-items: start;
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 20px;
}
.ep-sel-chip {
  width: 64px;
  height: 64px;
  background: var(--c, var(--bg-2));
  border: 1px solid rgba(0,0,0,.08);
  border-radius: 4px;
}
.ep-sel-info { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ep-sel-name {
  font-family: 'Noto Serif KR', serif;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.01em;
  margin: 0;
  color: var(--ink);
}
.ep-sel-meta {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-2);
  font-weight: 500;
}
.ep-sel-hex { color: var(--ink-2); }
.ep-sel-group {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  margin-top: 4px;
}
.ep-sel-tip {
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  margin: 8px 0 0;
  word-break: keep-all;
}

/* Tips grid */
.ep-tips-grid {
  list-style: none;
  padding: 0;
  margin: 56px 0 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
@media (max-width: 820px) {
  .ep-tips-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .ep-tips-grid { grid-template-columns: 1fr; }
}
.ep-tip-cell {
  background: var(--bg);
  border: 1px solid var(--line);
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ep-tip-swatches {
  display: inline-flex;
  gap: 4px;
}
.ep-tip-swatches span {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  border: 1px solid rgba(0,0,0,.08);
  display: inline-block;
}
.ep-tip-name {
  font-family: 'Noto Serif KR', serif;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.005em;
  margin: 4px 0 0;
  color: var(--ink);
}
.ep-tip-desc {
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,Il=({n:i,best:o})=>{const c=Math.max(0,Math.min(5,i));return l.jsxs(l.Fragment,{children:[l.jsxs("span",{className:"cp-stars",role:"img","aria-label":`별점 5점 만점에 ${c}점`,children:["★".repeat(c),"☆".repeat(5-c)]}),l.jsx("span",{className:`cp-rating ${o?"best":""}`,children:o?"탁월":i>=4?"우수":i>=3?"보통":"낮음"})]})},Vm=[{k:"소재 성분",kerafoxy:l.jsxs(l.Fragment,{children:["에폭시 수지 ",l.jsx("span",{className:"cp-plus",children:"+"})," 경화제"," ",l.jsx("span",{className:"cp-rating",children:"2액형"})]}),polyurea:l.jsxs(l.Fragment,{children:["폴리우레아 수지 ",l.jsx("span",{className:"cp-rating",children:"1액형"})]})},{k:"경화 방식",kerafoxy:l.jsxs(l.Fragment,{children:["화학 반응 경화 ",l.jsx("span",{className:"cp-rating",children:"수동 혼합"})]}),polyurea:l.jsxs(l.Fragment,{children:["자연 경화 ",l.jsx("span",{className:"cp-rating",children:"습기·공기 반응"})]})},{k:"내수성",kerafoxy:l.jsx(Il,{n:5,best:!0}),polyurea:l.jsx(Il,{n:3})},{k:"항균성",kerafoxy:l.jsx(Il,{n:5,best:!0}),polyurea:l.jsx(Il,{n:3})},{k:"내구성 · 수명",kerafoxy:l.jsxs("span",{className:"cp-num",children:["10~15",l.jsx("small",{children:"년 이상"})]}),polyurea:l.jsxs("span",{className:"cp-num",children:["2~4",l.jsx("small",{children:"년"})]})},{k:"탄성 · 신축성",kerafoxy:l.jsx(Il,{n:4}),polyurea:l.jsx(Il,{n:5,best:!0})},{k:"시공 난이도",kerafoxy:"전문 기술 필요",polyurea:"비교적 간단"},{k:"가격",kerafoxy:l.jsxs("span",{className:"cp-num",children:["평균 30",l.jsx("small",{children:"만원"})]}),polyurea:l.jsxs("span",{className:"cp-num",children:["평균 20",l.jsx("small",{children:"만원"})]})},{k:"색상 선택",kerafoxy:l.jsxs("span",{className:"cp-num",children:["16",l.jsx("small",{children:"여 가지"})]}),polyurea:l.jsxs("span",{className:"cp-num",children:["20",l.jsx("small",{children:"여 가지"})]})},{k:"적합 환경",kerafoxy:l.jsxs(l.Fragment,{children:["욕실 · 주방 · 수영장 등 ",l.jsx("strong",{className:"cp-strong",children:"수분 多"})]}),polyurea:l.jsxs(l.Fragment,{children:["베란다 · 외벽 등 ",l.jsx("strong",{className:"cp-strong",children:"진동·충격 多"})]})}],U1=[{variant:"kp",title:"케라폭시 줄눈 추천",sub:"For Home · Indoor",items:[{text:"화장실·욕실·주방처럼 상시 수분에 노출되는 공간"},{text:"위생이 특히 중요한 가정 (어린이, 노약자)"},{text:"오랫동안 재시공 없이 사용하고 싶은 경우"},{text:"다양한 색상으로 인테리어를 연출하고 싶은 경우"}]},{variant:"pu",title:"폴리우레아 줄눈 추천",sub:"For Outdoor · Industrial",items:[{text:"베란다·테라스 등 온도 변화와 진동이 많은 공간"},{text:"건물 외벽·주차장처럼 하중과 충격이 큰 환경"},{text:"빠른 시공과 조기 경화가 필요한 경우"},{text:"비용을 절감하면서도 품질을 원하는 경우"}]}],B1=[{idx:"No. 01 · Kerapoxy",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"에폭시 계열 고성능 줄눈 소재 케라폭시의 5가지 핵심 장점."},{idx:"No. 02 · Product",href:"/info/kerafoxy-product",title:"케라폭시 계열 제품 소개",desc:"케라폭시·스타라이크 에보·푸가리테 등 주요 제품 라인업과 색상 가이드."},{idx:"No. 03 · Pricing",href:"/info/kerafoxy-price",title:"케라폭시 가격 안내",desc:"시공 비용에 영향을 주는 요인과 평형별 표준 가격을 한눈에."},{idx:"No. 04 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"위생·미관·내구성을 위한 필수 시공인 이유를 정리했습니다."}];function Lo({num:i,ko:o,en:c,title:d,lede:p}){return l.jsxs("div",{className:"sec-head",children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),p&&l.jsx("p",{className:"sec-lede",children:p})]})]})}function L1(){const i=Vt();xt(),v.useEffect(()=>{const c="/info/comparison",d=ea[c],p=`${ae}${c}`,m=_e("article-jsonld",ya({title:d.title,description:d.description,url:p,image:`${ae}/og_banner.jpg`,datePublished:"2026-03-01",dateModified:"2026-05-29"})),f=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"폴리우레아 vs 케라폭시 비교",url:p}]));return()=>{m(),f()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const o=()=>{i("/#calc"),setTimeout(()=>{const c=document.querySelector("#calc");c&&c.scrollIntoView({behavior:"smooth"})},300)};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"cp-hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"cp-hero-bg","aria-hidden":"true"}),l.jsxs("div",{className:"container cp-hero-inner",children:[l.jsx("div",{className:"eyebrow eyebrow-light",children:"Material Compare Guide"}),l.jsxs("h1",{className:"cp-hero-title",children:["폴리우레아 ",l.jsx("span",{className:"cp-vs",children:"vs"})," 케라폭시"]}),l.jsxs("p",{className:"cp-hero-lede",children:["두 소재의 차이점과 장단점을 비교해",l.jsx("br",{}),"공간에 가장 알맞은 소재를 선택하세요."]})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"폴리우레아 vs 케라폭시"})]})}),l.jsx("section",{className:"cp-intro","data-screen-label":"Intro",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"cp-intro-grid",children:[l.jsxs("h2",{className:"cp-intro-title",children:["폴리우레아 줄눈과",l.jsx("br",{}),"케라폭시 줄눈,",l.jsx("br",{}),l.jsx("em",{children:"어떻게 다를까?"})]}),l.jsxs("div",{className:"cp-intro-body",children:[l.jsxs("p",{children:["줄눈 시공을 알아보다 보면 ",l.jsx("b",{children:"폴리우레아 줄눈"}),"과 ",l.jsx("b",{children:"케라폭시 줄눈"}),", 두 가지 선택지를 마주하게 됩니다. 두 소재 모두 기존 시멘트 줄눈보다 월등히 우수한 성능을 자랑하지만, 각자의 강점이 다릅니다."]}),l.jsxs("p",{children:["간단히 말하면, ",l.jsx("b",{children:"케라폭시는 방수·항균 성능"}),"이 극강이고"," ",l.jsx("b",{children:"폴리우레아는 탄성·신축성"}),"이 뛰어납니다. 공간의 특성에 따라 알맞은 소재를 선택하는 것이 핵심입니다."]}),l.jsxs("div",{className:"cp-vs-mark",children:[l.jsxs("span",{className:"cp-pill",children:["방수·항균 ",l.jsx("b",{children:"케라폭시"})]}),l.jsx("span",{className:"cp-vs-x",children:"×"}),l.jsxs("span",{className:"cp-pill",children:["탄성·내충격 ",l.jsx("b",{children:"폴리우레아"})]})]})]})]})})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"01 Detailed Comparison",children:l.jsxs("div",{className:"container",children:[l.jsx(Lo,{num:"01",ko:"상세 비교표",en:"Detailed Comparison",title:l.jsxs(l.Fragment,{children:["10가지 항목으로,",l.jsx("br",{}),"두 소재를 ",l.jsx("em",{children:"나란히 본다"}),"."]}),lede:"성분·내구성·가격·시공성까지. 한 줄씩 짚어가며 비교하세요. ★은 5점 만점 기준의 상대 성능입니다."}),l.jsx("div",{className:"cp-cmp-wrap",children:l.jsxs("table",{className:"cp-cmp-table",children:[l.jsx("caption",{className:"sr-only",children:"케라폭시 vs 폴리우레아 10항목 비교"}),l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"cp-cmp-first",children:l.jsxs("span",{className:"cp-cmp-mat",children:["비교 항목",l.jsx("small",{children:"Criteria"})]})}),l.jsx("th",{children:l.jsxs("span",{className:"cp-cmp-mat",children:["케라폭시 줄눈",l.jsx("small",{children:"Kerapoxy"})]})}),l.jsx("th",{children:l.jsxs("span",{className:"cp-cmp-mat",children:["폴리우레아 줄눈",l.jsx("small",{children:"Polyurea"})]})})]})}),l.jsx("tbody",{children:Vm.map(c=>l.jsxs("tr",{children:[l.jsx("td",{className:"cp-row-label",children:c.k}),l.jsx("td",{className:"cp-col-kp",children:c.kerafoxy}),l.jsx("td",{children:c.polyurea})]},c.k))})]})}),l.jsx("ul",{className:"cp-cmp-cards","aria-label":"비교 항목별 카드",children:Vm.map(c=>l.jsxs("li",{className:"cp-cmp-card",children:[l.jsx("div",{className:"cp-cmp-card-k",children:c.k}),l.jsxs("div",{className:"cp-cmp-card-row",children:[l.jsxs("div",{className:"cp-cmp-card-side cp-cmp-card-kp",children:[l.jsx("span",{className:"cp-cmp-card-side-lbl",children:"케라폭시"}),l.jsx("span",{className:"cp-cmp-card-side-val",children:c.kerafoxy})]}),l.jsxs("div",{className:"cp-cmp-card-side",children:[l.jsx("span",{className:"cp-cmp-card-side-lbl",children:"폴리우레아"}),l.jsx("span",{className:"cp-cmp-card-side-val",children:c.polyurea})]})]})]},`m-${c.k}`))}),l.jsx("p",{className:"cp-cmp-foot",children:"* 가격은 화장실 양변기 전체(바닥+벽) 시공 기준 평균값이며, 평형·현장 상황에 따라 달라질 수 있습니다."})]})}),l.jsx("section",{className:"section","data-screen-label":"02 Recommend",children:l.jsxs("div",{className:"container",children:[l.jsx(Lo,{num:"02",ko:"어떤 소재를 선택해야 할까요?",en:"Which to Choose",title:l.jsxs(l.Fragment,{children:["공간 용도와 목적에 따라,",l.jsx("br",{}),"최적의 ",l.jsx("em",{children:"줄눈 소재"}),"를 선택하세요."]}),lede:"아래 체크리스트로 본인 공간에 더 어울리는 소재를 확인할 수 있습니다."}),l.jsx("div",{className:"cp-reco-grid",children:U1.map(c=>l.jsxs("article",{className:`cp-reco cp-reco-${c.variant}`,children:[l.jsxs("div",{className:"cp-reco-head",children:[l.jsx("h3",{className:"cp-reco-title",children:c.title}),l.jsx("span",{className:"cp-reco-sub",children:c.sub})]}),l.jsx("ul",{className:"cp-reco-list",children:c.items.map(d=>l.jsx("li",{children:d.text},d.text))})]},c.variant))})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"03 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(Lo,{num:"03",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["줄눈에 대해 알아야 할, 다른 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"자재 · 제품 · 가격 · 시공 이유 — 네 가지 관점으로 줄눈을 더 깊이 살펴보세요."}),l.jsx("div",{className:"related-grid",children:B1.map(c=>l.jsxs(pe,{to:c.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:c.idx}),l.jsx("h4",{className:"related-title",children:c.title}),l.jsx("p",{className:"related-desc",children:c.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},c.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["어떤 소재가 맞을지 ",l.jsx("em",{children:"아직 고민되시나요?"})]}),l.jsx("p",{className:"cta-sub",children:"현장 상황과 요구 사항을 듣고 최적의 소재를 추천해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:o,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:H1})]})}const H1=`
/* page/container/section/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리.
   페이지 고유: .cp-hero (중앙정렬·큰 타이틀) + cp-vs/cp-intro/cp-pill/compare-table */
.cp-hero em { color: #e3c5a3; }

/* ===== Hero (페이지 고유 — 중앙정렬 + 큰 타이틀) ===== */
.cp-hero {
  position: relative;
  padding: 168px 0 92px;
  overflow: hidden;
  isolation: isolate;
  text-align: center;
  color-scheme: dark;
}
@media (max-width: 720px) {
  .cp-hero { padding: 120px 0 64px; }
}
.cp-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(20,16,12,.45) 0%, rgba(14,11,8,.78) 100%),
    radial-gradient(120% 80% at 50% 20%, rgba(138,106,76,.18), transparent 60%),
    var(--hero-img, none) center/cover no-repeat,
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
}
.cp-hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 100% at 50% 0%, rgba(0,0,0,.15), rgba(0,0,0,.55) 80%);
  pointer-events: none;
}
.cp-hero-inner { position: relative; z-index: 1; }
.cp-hero .eyebrow {
  display: inline-flex;
  justify-content: center;
}
.cp-hero-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: clamp(40px, 5.4vw, 76px);
  line-height: 1.1;
  letter-spacing: -0.022em;
  color: #fff;
  margin: 18px 0 0;
  word-break: keep-all;
}
.cp-vs {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  color: #d9b790;
  font-weight: 300;
  padding: 0 0.1em;
}
.cp-hero-lede {
  font-size: 15.5px;
  line-height: 1.7;
  color: rgba(255,255,255,.78);
  margin: 18px auto 0;
  max-width: 54ch;
}

/* crumb은 글로벌(src/index.css) 처리 */

/* ===== Intro ===== */
.cp-intro {
  padding: 96px 0;
}
@media (max-width: 720px) {
  .cp-intro { padding: 64px 0; }
}
.cp-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .cp-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.cp-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.cp-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.cp-intro-body p { margin: 0; }
.cp-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}
.cp-vs-mark {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  flex-wrap: wrap;
}
.cp-pill {
  padding: 7px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--ink-2);
  letter-spacing: -0.005em;
}
.cp-pill b {
  font-weight: 500;
  color: var(--accent-deep);
}
.cp-vs-x {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  color: var(--muted-2);
  font-size: 18px;
}

/* sec-*는 글로벌(src/index.css) 처리 */

/* ===== Compare Table (desktop) ===== */
.cp-cmp-wrap {
  border: 1px solid var(--line);
  overflow: hidden;
}
.cp-cmp-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--paper);
}
.cp-cmp-table thead th {
  background: var(--ink);
  color: var(--paper);
  text-align: left;
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.02em;
  padding: 20px 28px;
  border-right: 1px solid rgba(255,255,255,.08);
  vertical-align: top;
}
.cp-cmp-table thead th:last-child { border-right: 0; }
.cp-cmp-mat {
  display: block;
  font-family: 'Noto Serif KR', serif;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: -0.005em;
  color: #fff;
}
.cp-cmp-mat small {
  display: block;
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  color: rgba(255,255,255,.55);
  text-transform: uppercase;
  margin-top: 6px;
  font-weight: 400;
}
.cp-cmp-first { width: 200px; }
.cp-cmp-first .cp-cmp-mat { color: rgba(255,255,255,.7); }

.cp-cmp-table tbody td {
  padding: 22px 28px;
  border-bottom: 1px solid var(--line);
  border-right: 1px solid var(--line);
  font-size: 15px;
  color: var(--ink-2);
  vertical-align: middle;
  line-height: 1.55;
}
.cp-cmp-table tbody tr:last-child td { border-bottom: 0; }
.cp-cmp-table tbody td:last-child { border-right: 0; }
.cp-cmp-table tbody tr { transition: background .2s ease; }
.cp-cmp-table tbody tr:hover { background: var(--bg); }
.cp-row-label {
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 13.5px;
  color: var(--muted);
  letter-spacing: 0.02em;
  width: 200px;
}
.cp-col-kp { background: rgba(217,183,144,.06); }
.cp-stars {
  letter-spacing: 0.08em;
  color: var(--accent);
  font-size: 15px;
  display: inline-block;
  margin-right: 8px;
  line-height: 1;
}
.cp-rating {
  font-family: 'Pretendard Variable', sans-serif;
  font-size: 13px;
  color: var(--muted);
  letter-spacing: 0.04em;
  margin-left: 4px;
}
.cp-rating.best { color: var(--accent-deep); font-weight: 500; }
.cp-num {
  font-family: 'Noto Serif KR', serif;
  font-size: 17px;
  color: var(--ink);
  letter-spacing: -0.005em;
}
.cp-num small {
  font-size: 11.5px;
  color: var(--muted-2);
  margin-left: 2px;
  letter-spacing: 0;
  font-family: 'Pretendard Variable', sans-serif;
}
.cp-plus { color: var(--muted-2); }
.cp-strong {
  color: var(--accent-deep);
  font-weight: 500;
}
.cp-cmp-foot {
  margin-top: 16px;
  font-size: 11.5px;
  color: var(--muted-2);
  letter-spacing: 0.02em;
}

/* ===== Compare Cards (mobile only) ===== */
.cp-cmp-cards { display: none; }
@media (max-width: 820px) {
  .cp-cmp-wrap { display: none; }
  .cp-cmp-cards {
    display: flex;
    flex-direction: column;
    list-style: none;
    margin: 0;
    padding: 0;
    background: var(--paper);
    border: 1px solid var(--line);
  }
  .cp-cmp-card {
    display: grid;
    grid-template-columns: 0.85fr 1fr 1fr;
    gap: 0;
    align-items: stretch;
    border-bottom: 1px solid var(--line);
  }
  .cp-cmp-card:last-child { border-bottom: 0; }
  .cp-cmp-card-k {
    display: flex;
    align-items: center;
    padding: 16px 14px;
    font-size: 14px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.35;
    word-break: keep-all;
    letter-spacing: -0.005em;
  }
  .cp-cmp-card-row {
    display: contents;
  }
  .cp-cmp-card-side {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 14px 12px;
    border-left: 1px solid var(--line);
    background: transparent;
    border-radius: 0;
  }
  .cp-cmp-card-kp {
    background: rgba(217,183,144,.10);
  }
  .cp-cmp-card-side-lbl {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted-2);
  }
  .cp-cmp-card-side-val {
    font-size: 13.5px;
    color: var(--ink);
    line-height: 1.55;
    word-break: keep-all;
  }
  /* Mobile-tuned inline display for ratings / nums / strong */
  .cp-cmp-card-side-val .cp-rating { margin-left: 0; display: block; margin-top: 2px; font-size: 11.5px; }
  .cp-cmp-card-side-val .cp-stars { display: block; margin-right: 0; font-size: 14px; }
  .cp-cmp-card-side-val .cp-num { font-size: 15px; }
}

/* ===== Recommend ===== */
.cp-reco-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 820px) {
  .cp-reco-grid { grid-template-columns: 1fr; }
}
.cp-reco {
  position: relative;
  padding: 48px 44px;
  border: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 340px;
  border-radius: 2px;
  transition: all .25s ease;
}
.cp-reco:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 36px -20px rgba(28,25,22,.22);
}
@media (max-width: 720px) {
  .cp-reco { padding: 36px 28px; }
}
.cp-reco-kp {
  background: var(--ink);
  color: var(--paper);
  border-color: var(--ink);
}
.cp-reco-pu {
  background: var(--bg-2);
  color: var(--ink-2);
}
.cp-reco-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cp-reco-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
  margin: 0;
}
.cp-reco-sub {
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: .65;
  font-weight: 500;
}
.cp-reco-kp .cp-reco-sub { color: rgba(255,255,255,.6); }
.cp-reco-pu .cp-reco-sub { color: var(--muted-2); }
.cp-reco-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cp-reco-list li {
  font-size: 14.5px;
  line-height: 1.6;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.cp-reco-list li::before {
  content: '';
  flex: 0 0 auto;
  width: 14px;
  height: 8px;
  border-left: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(-45deg);
  margin-top: 6px;
  opacity: .9;
}
.cp-reco-kp .cp-reco-list li { color: rgba(255,255,255,.82); }
.cp-reco-kp .cp-reco-list li::before { color: #d9b790; }
.cp-reco-pu .cp-reco-list li::before { color: var(--accent); }

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,Y1=[{k:"핵심 가치",v:"위생·미관·방수",small:"3대 효과"},{k:"권장 주기",v:"5년+",small:"시멘트 줄눈 기준"},{k:"시공 시간",v:"1일",small:"평형별 상이"},{k:"A/S",v:"5년",small:"무상"}],G1=[{n:"01",title:"위생 관리 — 곰팡이와 세균 차단",body:"타일 사이 줄눈은 습기가 모이기 쉬운 공간입니다. 시멘트 줄눈이 낡으면 균열과 기공이 생겨 곰팡이와 세균이 번식합니다. 정기적인 줄눈시공은 이런 위생 문제를 근본적으로 차단합니다.",k:"위생 지표",v:"곰팡이 0"},{n:"02",title:"미관 개선 — 공간의 첫인상을 바꾸다",body:"낡고 변색된 줄눈은 아무리 깨끗한 타일이어도 공간 전체를 낡아 보이게 만듭니다. 반대로 깔끔한 줄눈 하나만으로도 화장실·주방이 리모델링한 것처럼 새로워집니다.",k:"체감 효과",v:"리모델링 급"},{n:"03",title:"방수 보강 — 구조물 손상 예방",body:"줄눈이 갈라지면 물이 타일 아래로 스며들어 시멘트 바닥과 벽체에 수분이 침투합니다. 장기적으로 곰팡이, 타일 박리, 구조물 부식으로 이어져 훨씬 큰 수리 비용을 만듭니다.",k:"방수 효과",v:"구조 보호"},{n:"04",title:"비용 절감 — 조기 시공이 유리한 이유",body:"줄눈 문제를 방치하면 타일 전체 교체·방수 공사·구조 보수 등 수백만 원대 공사가 필요해집니다. 초기에 줄눈시공만 해도 이런 대규모 수리를 미연에 방지할 수 있습니다.",k:"예상 절감",v:"수백만 원"}],q1=[{k:"PB · 01",title:"곰팡이 대량 번식",body:"검은 곰팡이가 타일 줄눈을 따라 번지며 제거가 점점 어려워집니다."},{k:"PB · 02",title:"물이 벽·바닥 내부로 침투",body:"균열된 줄눈을 통해 물이 내부로 스며들어 구조 손상이 시작됩니다."},{k:"PB · 03",title:"타일 박리 · 탈락",body:"수분 침투로 접착력이 약해지며 타일이 들뜨거나 깨져 나갑니다."},{k:"PB · 04",title:"악취 발생",body:"유기물과 습기가 결합해 욕실 특유의 불쾌한 냄새가 심해집니다."}],V1=[{k:"TM · 01",title:"5년 이상 된 욕실·화장실",body:"시멘트 줄눈의 평균 수명을 넘은 경우 교체 시공을 권장합니다."},{k:"TM · 02",title:"변색·흑화가 눈에 띄는 경우",body:"줄눈이 검게 변했다면 이미 곰팡이가 깊이 침투한 상태일 수 있습니다."},{k:"TM · 03",title:"균열·탈락이 발생한 경우",body:"방치하면 물 침투로 인한 구조 손상으로 이어질 수 있습니다."},{k:"TM · 04",title:"집 매매 · 임대 전후",body:"줄눈 시공만으로도 체감 상태가 크게 달라져 매도·임대에 유리합니다."}],Z1=[{idx:"No. 01 · Kerapoxy",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"에폭시 계열 고성능 줄눈 소재 케라폭시의 5가지 핵심 장점을 정리했습니다."},{idx:"No. 02 · Pricing",href:"/info/kerafoxy-price",title:"케라폭시 가격 안내",desc:"시공 비용에 영향을 주는 요인과 평형별 표준 가격을 한눈에."},{idx:"No. 03 · Product",href:"/info/kerafoxy-product",title:"케라폭시 계열 제품 소개",desc:"케라폭시·스타라이크 에보·푸가리테 등 주요 제품 라인업과 색상 가이드."},{idx:"No. 04 · Compare",href:"/info/comparison",title:"폴리우레아 vs 케라폭시",desc:"두 소재의 차이점과, 어떤 공간에 어떤 소재가 적합한지."},{idx:"No. 06 · Move-in",href:"/info/move-in-order",title:"신축 입주 시공 순서",desc:"입주 청소·줄눈·실리콘·코팅·가전 반입의 표준 순서와 자재별 양생 시간."}],K1=[{k:"CK · 01",title:"줄눈 색이 어두워졌는지",body:"시멘트 줄눈은 시간이 지나면 흡습·곰팡이·때로 거뭇하게 변합니다. 전체적으로 색이 가라앉아 보이면 교체 시점입니다."},{k:"CK · 02",title:"곰팡이·흑점이 보이는지",body:"코너와 바닥 쪽을 집중적으로 확인하세요. 점 모양으로 흑변이 시작됐다면 이미 균에 침투된 상태입니다."},{k:"CK · 03",title:"줄눈 균열·조각 떨어짐",body:"손톱으로 눌러 가루가 나오거나 조각이 떨어진다면 방수층이 위협받고 있는 신호입니다."},{k:"CK · 04",title:"타일 들뜸·소리",body:"타일을 가볍게 두드려 공명음이 다른 부분이 있다면 접착이 약해졌을 가능성이 있습니다."},{k:"CK · 05",title:"수전·배수구 코너 실리콘",body:"수전·세면대·욕조 주변 실리콘이 변색·갈라짐·곰팡이 중 하나라도 보이면 재코킹을 함께 고려합니다."},{k:"CK · 06",title:"욕실 악취",body:"청소 직후에도 냄새가 남는다면 줄눈·실리콘 내부 곰팡이나 배수구 트랩 문제일 수 있습니다."},{k:"CK · 07",title:"신축 — 사전 점검 하자 목록",body:"시공사 사전 점검일에 타일 깨짐·수전 유격 등을 미리 적어 두면, 보수 완료 후 줄눈·실리콘 일정이 안정적으로 잡힙니다."},{k:"CK · 08",title:"매매·임대 계획",body:"집을 내놓을 예정이라면 줄눈·실리콘만 다시 해도 매수자 체감이 크게 달라집니다. 매매 일정 역산으로 양생 시간을 확보하세요."}];function ii({num:i,ko:o,en:c,title:d,lede:p,dark:m}){return l.jsxs("div",{className:`sec-head ${m?"sec-head-dark":""}`,children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),p&&l.jsx("p",{className:"sec-lede",children:p})]})]})}function Q1(){const i=Vt();xt(),v.useEffect(()=>{const c="/info/why-grout",d=ea[c],p=`${ae}${c}`,m=_e("article-jsonld",ya({title:d.title,description:d.description,url:p,image:`${ae}/og_banner.jpg`,datePublished:"2026-03-01",dateModified:"2026-05-29"})),f=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"줄눈시공 하는 이유",url:p}]));return()=>{m(),f()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const o=()=>{i("/#calc"),setTimeout(()=>{const c=document.querySelector("#calc");c&&c.scrollIntoView({behavior:"smooth"})},300)};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"hero-bg","aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 05"}),l.jsxs("h1",{className:"hero-title",children:["줄눈시공",l.jsx("em",{children:","}),l.jsx("br",{}),"선택이 아닌 ",l.jsx("em",{children:"필수"}),"인 이유."]}),l.jsxs("p",{className:"hero-lede",children:["위생 · 미관 · 방수 · 비용 절감.",l.jsx("br",{}),"줄눈 하나만 바꿔도 공간의 수명이 크게 달라집니다."]}),l.jsx("ul",{className:"hero-meta",children:Y1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:c.k}),l.jsxs("span",{className:"hero-meta-v",children:[c.v," ",l.jsx("small",{children:c.small})]})]},c.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"줄눈시공 하는 이유"})]})}),l.jsx("section",{className:"section","data-screen-label":"Intro",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"wg-intro-grid",children:[l.jsxs("h2",{className:"wg-intro-title",children:["줄눈시공은",l.jsx("br",{}),"선택이 아니라 ",l.jsx("em",{children:"필수"}),"입니다."]}),l.jsxs("div",{className:"wg-intro-body",children:[l.jsxs("p",{children:["많은 분들이 줄눈을 단순한 타일 사이 채움재로 생각하지만, 실제로는"," ",l.jsx("b",{children:"방수 · 위생 · 구조 보호"}),"를 담당하는 핵심 요소입니다. 줄눈이 낡으면 눈에 보이는 미관 문제를 넘어, 심각한 주거 환경 문제로 이어집니다."]}),l.jsxs("p",{children:["특히 매일 물을 사용하는 욕실·화장실·주방에서 ",l.jsx("b",{children:"줄눈시공"}),"은 가장 효과적인 유지보수 방법 중 하나입니다. 작은 투자로 공간 수명을 크게 연장할 수 있습니다."]})]})]})})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"01 Reasons",children:l.jsxs("div",{className:"container",children:[l.jsx(ii,{num:"01",ko:"줄눈시공을 해야 하는 이유",en:"4 Reasons",title:l.jsxs(l.Fragment,{children:["네 가지 이유로,",l.jsx("br",{}),l.jsx("em",{children:"지금"})," 시공해야 합니다."]}),lede:"위생 · 미관 · 방수 · 비용. 줄눈시공이 만들어내는 효과를 한 줄씩 짚어봅니다."}),l.jsx("ul",{className:"wg-reasons",children:G1.map(c=>l.jsxs("li",{className:"wg-r-row",children:[l.jsx("span",{className:"wg-r-n",children:c.n}),l.jsxs("div",{className:"wg-r-text",children:[l.jsx("h3",{className:"wg-r-title",children:c.title}),l.jsx("p",{className:"wg-r-body",children:c.body})]}),l.jsxs("div",{className:"wg-r-spec",children:[l.jsx("span",{className:"wg-r-k",children:c.k}),l.jsx("span",{className:"wg-r-v",children:c.v})]})]},c.n))})]})}),l.jsx("section",{className:"section-dark","data-screen-label":"02 Problems",children:l.jsxs("div",{className:"container",children:[l.jsx(ii,{dark:!0,num:"02",ko:"줄눈시공을 미루면 생기는 문제",en:"What Happens",title:l.jsxs(l.Fragment,{children:["작은 균열이,",l.jsx("br",{}),l.jsx("em",{children:"큰 손상"}),"으로 이어집니다."]}),lede:"줄눈 노후를 방치하면 단순한 미관 문제를 넘어 주거 구조 자체에 영향을 줍니다."}),l.jsx("div",{className:"wg-prob-grid",children:q1.map(c=>l.jsxs("article",{className:"wg-prob-card",children:[l.jsx("span",{className:"wg-prob-k",children:c.k}),l.jsx("h3",{className:"wg-prob-title",children:c.title}),l.jsx("p",{className:"wg-prob-body",children:c.body})]},c.k))})]})}),l.jsx("section",{className:"section","data-screen-label":"03 Timing",children:l.jsxs("div",{className:"container",children:[l.jsx(ii,{num:"03",ko:"줄눈시공이 필요한 시점",en:"When to Start",title:l.jsxs(l.Fragment,{children:["이런 상황이라면,",l.jsx("br",{}),l.jsx("em",{children:"지금"})," 점검해 보세요."]}),lede:"아래 중 하나라도 해당된다면 줄눈 상태를 한 번 확인해볼 시점입니다."}),l.jsx("div",{className:"wg-timing-grid",children:V1.map(c=>l.jsxs("article",{className:"wg-timing-card",children:[l.jsx("span",{className:"wg-timing-k",children:c.k}),l.jsx("h3",{className:"wg-timing-title",children:c.title}),l.jsx("p",{className:"wg-timing-body",children:c.body})]},c.k))})]})}),l.jsx("section",{className:"section","data-screen-label":"04 Checklist",children:l.jsxs("div",{className:"container",children:[l.jsx(ii,{num:"04",ko:"노후 아파트 · 신축 입주 전 사전 점검 체크리스트",en:"Pre-Inspection Checklist",title:l.jsxs(l.Fragment,{children:["눈으로 확인할 수 있는,",l.jsx("br",{}),l.jsx("em",{children:"여덟 가지 체크"}),"."]}),lede:"전문 장비 없이 집에서 바로 확인할 수 있는 항목만 모았습니다. 하나라도 해당되면 줄눈 상태 점검을 권장합니다."}),l.jsx("div",{className:"wg-check-grid",children:K1.map(c=>l.jsxs("article",{className:"wg-check-card",children:[l.jsx("span",{className:"wg-check-k",children:c.k}),l.jsx("h3",{className:"wg-check-title",children:c.title}),l.jsx("p",{className:"wg-check-body",children:c.body})]},c.k))}),l.jsxs("p",{className:"wg-check-note",children:["신축 아파트 입주 전에는"," ",l.jsx(pe,{to:"/info/move-in-order",className:"text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors",children:"신축 입주 시공 순서 가이드 →"}),"도 함께 확인해 보세요."]})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"05 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(ii,{num:"05",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["줄눈에 대해 알아야 할, 다른 ",l.jsx("em",{children:"다섯 가지"}),"."]}),lede:"자재 · 가격 · 제품 · 비교 · 입주 순서 — 다섯 가지 관점으로 줄눈을 더 깊이 살펴보세요."}),l.jsx("div",{className:"related-grid",children:Z1.map(c=>l.jsxs(pe,{to:c.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:c.idx}),l.jsx("h4",{className:"related-title",children:c.title}),l.jsx("p",{className:"related-desc",children:c.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},c.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["지금 우리 집 줄눈이 ",l.jsx("em",{children:"괜찮은지"})," 점검받아 보세요."]}),l.jsx("p",{className:"cta-sub",children:"사진 한 장만 보내주시면 현재 상태와 시공 필요 여부를 안내해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:o,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:X1})]})}const X1=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related/imgph는 모두 글로벌(src/index.css) 처리.
   이하 룰은 why-grout 페이지 고유 (Intro·Reasons·Problems·Timing). */

/* ===== Intro ===== */
.wg-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .wg-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.wg-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.wg-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.wg-intro-body p { margin: 0; }
.wg-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}

/* ===== Reasons (editorial row list) ===== */
.wg-reasons {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.wg-r-row {
  display: grid;
  grid-template-columns: 84px 1fr 200px;
  gap: 40px;
  align-items: center;
  padding: 36px 8px;
  border-bottom: 1px solid var(--line);
  transition: all .25s ease;
}
.wg-r-row:hover {
  background: var(--bg);
  padding-left: 20px;
}
.wg-r-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 32px;
  color: var(--accent);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
}
.wg-r-text { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.wg-r-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.wg-r-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.wg-r-spec {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  border-left: 1px solid var(--line);
  padding-left: 24px;
}
.wg-r-k {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.wg-r-v {
  font-family: 'Noto Serif KR', serif;
  font-size: 17px;
  font-weight: 500;
  color: var(--accent-deep);
  letter-spacing: -0.005em;
}
@media (max-width: 820px) {
  .wg-r-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 28px 4px;
  }
  .wg-r-row:hover { padding-left: 18px; }
  .wg-r-n { font-size: 26px; }
  .wg-r-spec {
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
    border-left: 0;
    padding-left: 0;
    padding-top: 8px;
    border-top: 1px dashed var(--line);
  }
}

/* ===== Problems (dark section, 4 cards) ===== */
.wg-prob-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(255,255,255,.14);
  border: 1px solid rgba(255,255,255,.14);
}
@media (max-width: 900px) {
  .wg-prob-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .wg-prob-grid { grid-template-columns: 1fr; }
}
.wg-prob-card {
  background: var(--dark);
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 200px;
}
.wg-prob-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #d9b790;
}
.wg-prob-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: #fff;
  margin: 0;
  line-height: 1.35;
}
.wg-prob-body {
  font-size: 13.5px;
  line-height: 1.7;
  color: rgba(255,255,255,.65);
  margin: 0;
  word-break: keep-all;
}

/* ===== Timing ===== */
.wg-timing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 720px) {
  .wg-timing-grid { grid-template-columns: 1fr; }
}
.wg-timing-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 28px 28px 26px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all .25s ease;
}
.wg-timing-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-2px);
}
.wg-timing-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.wg-timing-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.wg-timing-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== Checklist ===== */
.wg-check-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
@media (max-width: 1000px) {
  .wg-check-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .wg-check-grid { grid-template-columns: 1fr; }
}
.wg-check-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 22px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: all .25s ease;
}
.wg-check-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-2px);
}
.wg-check-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.wg-check-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 16.5px;
  font-weight: 500;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
  word-break: keep-all;
}
.wg-check-body {
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.wg-check-note {
  margin: 28px 0 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  word-break: keep-all;
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,$1=[{k:"소재 분류",v:"폴리우레아 수지"},{k:"수명",v:"5년+"},{k:"시공 시간",v:"약 4~6시간"},{k:"A/S",v:"1년 무상"}],J1=[{idx:"01",title:"뛰어난 가성비",body:"케라폭시 대비 시공비 약 60~70% 수준으로 합리적입니다.",k:"시공비",v:"5만원~"},{idx:"02",title:"빠른 시공 시간",body:"경화 속도가 빨라 평수에 따라 반나절~1일 내 완료됩니다.",k:"경화",v:"수 시간"},{idx:"03",title:"강한 탄성",body:"약간의 변형·진동에도 균열 없이 견딥니다.",k:"연신율",v:"높음"},{idx:"04",title:"내후성",body:"자외선·온도 변화에 강해 베란다·외부 공간에 적합합니다.",k:"용도",v:"실외 OK"},{idx:"05",title:"경제적 보수",body:"5년 주기로 재시공해도 누적 비용이 부담스럽지 않습니다.",k:"5년 후",v:"재시공 가능"},{idx:"+",title:"단, 화장실엔 케라폭시가 답입니다.",body:"폴리우레아는 강한 내수성·항균이 필요한 화장실엔 적합하지 않습니다. 화장실은 케라폭시 시공만 진행합니다.",k:"화장실",v:"케라폭시 전용",dark:!0}],W1=[{name:"시멘트 줄눈",tag:"Standard",items:["저렴","1~2년 수명","곰팡이 취약","주기 재시공 필요"]},{name:"폴리우레아",tag:"Detailline 가성비 추천",hero:!0,items:["케라폭시 대비 60~70% 가격","5년+ 수명","베란다·외부화장실 적합","빠른 시공"]},{name:"케라폭시",tag:"Premium",items:["10년+ 수명","강한 내수성·항균","20+ 색상","화장실·욕실 권장"]}],P1=[{code:"SP · 01",ko:"베란다 · 발코니",en:"Veranda / Balcony",desc:"자외선·온도 변화에 강한 폴리우레아의 강점이 가장 잘 나타나는 공간입니다."},{code:"SP · 02",ko:"외부 화장실",en:"Outdoor Bath",desc:"실외 노출 화장실의 줄눈 보수에 적합합니다."},{code:"SP · 03",ko:"현관 바닥",en:"Entrance Floor",desc:"구축 아파트 현관 바닥의 가성비 보수 옵션입니다."},{code:"SP · 04",ko:"실내 화장실 (비추천)",en:"Indoor Bath (NOT recommended)",desc:"실내 화장실은 위생·항균이 중요해 케라폭시 시공만 진행합니다."}],F1=[{k:"시공 시간",v:"약 4~6시간"},{k:"경화",v:"수 시간 내"},{k:"사용 가능",v:"24시간 후 권장"},{k:"A/S",v:"1년 (무상)"}],I1=[{idx:"No. 01 · Compare",href:"/info/comparison",title:"폴리우레아 vs 케라폭시",desc:"두 자재의 차이와 공간별 추천 정리."},{idx:"No. 02 · Pricing",href:"/info/kerafoxy-price",title:"가격 안내",desc:"폴리우레아·케라폭시 평형별 표준 시공비."},{idx:"No. 03 · Kerapoxy",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"실내 화장실에 권장되는 자재."},{idx:"No. 04 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"위생·미관·내구성을 위한 필수 시공."}];function qs({num:i,ko:o,en:c,title:d,lede:p,dark:m}){return l.jsxs("div",{className:`sec-head ${m?"sec-head-dark":""}`,children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),l.jsx("p",{className:"sec-lede",children:p})]})]})}function ey(){const i=Vt();xt(),v.useEffect(()=>{const c="/info/polyurea",d=ea[c],p=`${ae}${c}`,m=_e("article-jsonld",ya({title:d.title,description:d.description,url:p,image:`${ae}/og_banner.jpg`,datePublished:"2026-05-29",dateModified:"2026-05-29"})),f=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"폴리우레아 줄눈이란?",url:p}]));return()=>{m(),f()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const o=()=>{i("/#calc"),setTimeout(()=>{const c=document.querySelector("#calc");c&&c.scrollIntoView({behavior:"smooth"})},300)};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"01 Hero",children:[l.jsx("div",{className:"pu-hero-bg",style:{"--hero-img-d":`url(${Ch})`,"--hero-img-m":`url(${Rh})`},"aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 03"}),l.jsxs("h1",{className:"hero-title",children:["폴리우레아 줄눈,",l.jsx("br",{}),l.jsx("em",{children:"가성비"}),"의 정답."]}),l.jsxs("p",{className:"hero-lede",children:["베란다·외부화장실·현관 — 자외선과 온도 변화에 강한 폴리우레아 줄눈.",l.jsx("br",{}),"케라폭시 대비 60~70% 가격으로, 5년+ 수명을 확보합니다."]}),l.jsx("ul",{className:"hero-meta",children:$1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:c.k}),l.jsx("span",{className:"hero-meta-v",children:c.v})]},c.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"폴리우레아 줄눈이란?"})]})}),l.jsx("section",{className:"section","data-screen-label":"02 Introduction",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"pu-intro",children:[l.jsxs("div",{className:"pu-intro-left",children:[l.jsx("div",{className:"eyebrow",children:"Introduction · 들어가며"}),l.jsxs("h2",{className:"pu-intro-title",children:["폴리우레아 줄눈,",l.jsx("br",{}),"왜 ",l.jsx("em",{children:"가성비 추천"}),"일까요?"]}),l.jsxs("p",{className:"pu-intro-body",children:[l.jsx("em",{className:"pu-hl",children:"폴리우레아(Polyurea)는 빠른 경화 속도와 강한 탄성을 갖춘 고분자 줄눈 소재"}),"입니다. 케라폭시만큼의 화학적 항균성·내수성은 아니지만, 베란다·외부 공간에서는 자외선·온도 변화에 대한 내후성이 더 빛을 발합니다."]}),l.jsx("p",{className:"pu-intro-body",children:"무엇보다도 케라폭시 대비 시공비가 60~70% 수준이라, 보수 주기·예산 관점에서 합리적인 선택지입니다."}),l.jsxs("p",{className:"pu-intro-body",children:["⚠️ 실내 화장실·욕실은 위생과 항균이 중요해 폴리우레아가 적합하지 않습니다. 해당 공간은 ",l.jsx(pe,{to:"/info/kerafoxy",className:"pu-inline-link",children:"케라폭시 시공"}),"만 진행합니다."]})]}),l.jsx("div",{className:"pu-intro-right",children:l.jsx("div",{className:"pu-intro-photo",children:l.jsx("img",{src:Dh,alt:"폴리우레아 줄눈 시공 디테일",loading:"lazy"})})})]})})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"03 Benefits",children:l.jsxs("div",{className:"container",children:[l.jsx(qs,{num:"02",ko:"5가지 핵심 장점",en:"Benefits",title:l.jsxs(l.Fragment,{children:["베란다·외부 공간에서 빛을 발하는 ",l.jsx("em",{children:"가성비 자재"}),"."]}),lede:"가격·시간·내후성 — 폴리우레아가 어떤 강점으로 베란다와 외부 공간에 적합한지 정리했습니다."}),l.jsx("div",{className:"pu-benefits-grid",children:J1.map(c=>l.jsxs("article",{className:`pu-benefit ${c.dark?"pu-benefit-dark":""}`,children:[l.jsxs("div",{className:"pu-benefit-head",children:[l.jsxs("span",{className:"pu-benefit-lbl",children:["Benefit / ",c.idx]}),l.jsx("span",{className:"pu-benefit-idx",children:c.idx})]}),l.jsx("h3",{className:"pu-benefit-title",children:c.title.split(`
`).map((d,p)=>l.jsx("span",{className:"pu-benefit-title-line",children:d},p))}),l.jsx("p",{className:"pu-benefit-body",children:c.body}),l.jsxs("div",{className:"pu-benefit-spec",children:[l.jsx("span",{className:"pu-spec-k",children:c.k}),l.jsx("span",{className:"pu-spec-v",children:c.v})]})]},c.idx))}),l.jsx("div",{className:"pu-compare",children:W1.map(c=>l.jsxs("div",{className:`pu-compare-col ${c.hero?"pu-is-hero":""}`,children:[l.jsxs("div",{className:"pu-compare-head",children:[l.jsx("h3",{className:"pu-compare-name",children:c.name}),l.jsx("span",{className:"pu-compare-tag",children:c.tag})]}),l.jsx("ul",{className:"pu-compare-list",children:c.items.map(d=>l.jsx("li",{children:d},d))})]},c.name))})]})}),l.jsx("section",{className:"section","data-screen-label":"04 Spaces",children:l.jsxs("div",{className:"container",children:[l.jsx(qs,{num:"03",ko:"적합한 공간",en:"Spaces",title:l.jsxs(l.Fragment,{children:["폴리우레아는 ",l.jsx("em",{children:"외부 공간"}),"에 강합니다."]}),lede:"자외선과 온도 변화가 큰 베란다·외부화장실·현관에 폴리우레아가 적합합니다. 실내 화장실은 케라폭시 전용."}),l.jsx("ul",{className:"pu-spaces",children:P1.map(c=>l.jsxs("li",{className:"pu-space-row",children:[l.jsx("span",{className:"pu-space-code",children:c.code}),l.jsxs("span",{className:"pu-space-lbl",children:[l.jsx("span",{className:"pu-space-ko",children:c.ko}),l.jsx("span",{className:"pu-space-en",children:c.en})]}),l.jsx("span",{className:"pu-space-desc",children:c.desc}),l.jsxs("span",{className:"pu-space-more",children:["자세히 ",l.jsx("span",{className:"pu-space-arr",children:"→"})]})]},c.code))})]})}),l.jsx("section",{className:"section-dark","data-screen-label":"05 Before · After",children:l.jsxs("div",{className:"container",children:[l.jsx(qs,{dark:!0,num:"04",ko:"시공 전 · 후 비교",en:"Before · After",title:l.jsxs(l.Fragment,{children:["같은 베란다, ",l.jsx("em",{children:"다른 마감"}),"."]}),lede:"실제 시공 현장에서 발견되는 변화를 정리했습니다. 노후 줄눈을 가성비로 되살리는 한 방."}),l.jsxs("div",{className:"pu-ba-grid",children:[l.jsxs("figure",{className:"pu-ba-item",children:[l.jsxs("div",{className:"pu-ba-photo",children:[l.jsx("img",{src:Th,alt:"시공 전 — 노후 베란다 줄눈",loading:"lazy"}),l.jsx("span",{className:"pu-ba-pill pu-ba-pill-light",children:"Before"})]}),l.jsxs("figcaption",{className:"pu-ba-cap",children:[l.jsx("h4",{className:"pu-ba-cap-title",children:"자외선·균열로 손상된 줄눈"}),l.jsx("p",{className:"pu-ba-cap-body",children:"베란다의 시멘트 줄눈은 자외선과 온도 변화로 균열·박락이 빠르게 진행됩니다."})]})]}),l.jsxs("figure",{className:"pu-ba-item",children:[l.jsxs("div",{className:"pu-ba-photo",children:[l.jsx("img",{src:zh,alt:"시공 후 — 폴리우레아 줄눈 마감",loading:"lazy"}),l.jsx("span",{className:"pu-ba-pill pu-ba-pill-accent",children:"After"})]}),l.jsxs("figcaption",{className:"pu-ba-cap",children:[l.jsx("h4",{className:"pu-ba-cap-title",children:"균일한 마감, 5년+ 수명"}),l.jsx("p",{className:"pu-ba-cap-body",children:"탄성 있는 폴리우레아 마감으로 변형·균열 없이 깨끗한 상태가 유지됩니다."})]})]})]}),l.jsx("ul",{className:"pu-ba-bottom",children:F1.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"pu-ba-bot-k",children:c.k}),l.jsx("span",{className:"pu-ba-bot-v",children:c.v})]},c.k))})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"06 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(qs,{num:"05",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["폴리우레아를 더 깊이 알아볼 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"비교 · 가격 · 케라폭시 · 시공 — 네 가지 관점으로 줄눈을 살펴보세요."}),l.jsx("div",{className:"related-grid",children:I1.map(c=>l.jsxs(pe,{to:c.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:c.idx}),l.jsx("h4",{className:"related-title",children:c.title}),l.jsx("p",{className:"related-desc",children:c.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},c.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["베란다·외부 공간 줄눈, ",l.jsx("em",{children:"무료 견적"}),"으로 시작하세요."]}),l.jsx("p",{className:"cta-sub",children:"평형 · 공간을 알려주시면 24시간 내에 회신드립니다. 서울·경기·인천 베란다·외부화장실·현관 폴리우레아 줄눈 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:o,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:ty})]})}const ty=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리.
   페이지 고유: .pu-hero-bg(이미지 합성) + intro/benefit/compare/spaces/ba + pu-inline-link */

.pu-inline-link {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.pu-inline-link:hover { color: var(--accent-deep); }

/* ===== Hero 배경 (페이지 고유 이미지 합성) ===== */
.pu-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(20,16,12,.25) 0%, rgba(20,16,12,.25) 35%, rgba(14,11,8,.95) 100%),
    radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
    var(--hero-img-d, none) center top / 100% auto no-repeat,
    linear-gradient(180deg, #251d14 0%, #18130e 100%);
}
@media (max-width: 720px) {
  .pu-hero-bg {
    background:
      linear-gradient(180deg, rgba(20,16,12,.35) 0%, rgba(14,11,8,.78) 100%),
      radial-gradient(120% 80% at 70% 20%, rgba(138,106,76,.18), transparent 60%),
      var(--hero-img-m, none) center/cover no-repeat,
      linear-gradient(180deg, #251d14 0%, #18130e 100%);
  }
}
.pu-hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 100% at 50% 0%, rgba(0,0,0,.15), rgba(0,0,0,.55) 80%);
  pointer-events: none;
}

/* crumb/sec-*는 글로벌(src/index.css) 처리 */

/* ===== Intro ===== */
.pu-intro {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 80px;
  align-items: start;
}
@media (max-width: 820px) {
  .pu-intro { grid-template-columns: 1fr; gap: 40px; }
}
.pu-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: clamp(28px, 3.2vw, 44px);
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 16px 0 28px;
  word-break: keep-all;
}
.pu-intro-body {
  font-size: 16px;
  line-height: 1.85;
  color: var(--ink-2);
  margin: 0 0 18px;
  word-break: keep-all;
}
.pu-hl {
  background: linear-gradient(180deg, transparent 62%, rgba(138,106,76,.18) 62%);
}
.pu-intro-photo {
  position: relative;
  width: 80%;
  margin-left: auto;
  aspect-ratio: 5 / 6;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
}
@media (max-width: 820px) {
  .pu-intro-photo { width: 100%; margin-left: 0; }
}
.pu-intro-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ===== Benefits ===== */
.pu-benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  margin-bottom: 80px;
}
@media (max-width: 900px) {
  .pu-benefits-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .pu-benefits-grid { grid-template-columns: 1fr; }
}
.pu-benefit {
  background: var(--bg);
  padding: 40px 36px 36px;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  transition: background .25s ease;
}
.pu-benefit:hover { background: var(--paper); }
.pu-benefit-dark {
  background: var(--ink);
  color: var(--on-dark);
}
.pu-benefit-dark:hover { background: var(--ink); }
.pu-benefit-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}
.pu-benefit-lbl {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.pu-benefit-dark .pu-benefit-lbl { color: #d9b790; }
.pu-benefit-idx {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-style: italic;
  font-size: 40px;
  line-height: 1;
  color: var(--accent);
  opacity: .35;
  letter-spacing: -0.02em;
  padding-right: 2px;
  flex-shrink: 0;
}
@media (max-width: 900px) {
  .pu-benefit-idx { font-size: 32px; }
}
.pu-benefit-dark .pu-benefit-idx { color: #d9b790; opacity: .55; }
.pu-benefit-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 500;
  font-size: 22px;
  line-height: 1.35;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
}
.pu-benefit-dark .pu-benefit-title { color: #fff; }
.pu-benefit-title-line { display: block; }
.pu-benefit-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  min-height: calc(1.75em * 3);
}
.pu-benefit-dark .pu-benefit-body { color: rgba(255,255,255,.7); }
.pu-benefit-spec {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  margin-top: auto;
  border-top: 1px solid var(--line);
}
.pu-benefit-dark .pu-benefit-spec { border-top-color: rgba(255,255,255,.14); }
.pu-spec-k {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.pu-benefit-dark .pu-spec-k { color: #d9b790; }
.pu-spec-v {
  font-family: 'Noto Serif KR', serif;
  font-weight: 500;
  font-size: 16px;
  color: var(--ink);
  font-variant-numeric: lining-nums;
}
.pu-benefit-dark .pu-spec-v { color: #fff; }

/* ===== Compare ===== */
.pu-compare {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  border: 1px solid var(--line);
}
@media (max-width: 820px) {
  .pu-compare { grid-template-columns: 1fr; }
}
.pu-compare-col {
  background: var(--bg);
  padding: 36px 32px;
  border-right: 1px solid var(--line);
}
.pu-compare-col:last-child { border-right: none; }
@media (max-width: 820px) {
  .pu-compare-col {
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
  .pu-compare-col:last-child { border-bottom: none; }
}
.pu-compare-col.pu-is-hero {
  background: var(--ink);
  color: var(--on-dark);
}
.pu-compare-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--line);
}
.pu-compare-col.pu-is-hero .pu-compare-head { border-bottom-color: rgba(255,255,255,.14); }
.pu-compare-name {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 20px;
  letter-spacing: -0.005em;
  color: var(--ink);
  margin: 0;
}
.pu-compare-col.pu-is-hero .pu-compare-name { color: #fff; }
.pu-compare-tag {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.pu-compare-col.pu-is-hero .pu-compare-tag { color: #d9b790; }
.pu-compare-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pu-compare-list li {
  font-size: 14px;
  line-height: 1.7;
  color: var(--ink-2);
  padding-left: 14px;
  position: relative;
}
.pu-compare-list li::before {
  content: '';
  position: absolute;
  left: 0; top: 0.75em;
  width: 6px; height: 1px;
  background: var(--muted-2);
}
.pu-compare-col.pu-is-hero .pu-compare-list li { color: rgba(255,255,255,.85); }
.pu-compare-col.pu-is-hero .pu-compare-list li::before { background: #d9b790; }

/* ===== Spaces ===== */
.pu-spaces { list-style: none; padding: 0; margin: 0; }
.pu-space-row {
  display: grid;
  grid-template-columns: 90px 1fr 2fr 100px;
  gap: 32px;
  align-items: center;
  padding: 32px 8px;
  border-bottom: 1px solid var(--line);
  transition: background .25s ease, padding .25s ease;
}
.pu-space-row:first-child { border-top: 1px solid var(--line); }
.pu-space-row:hover {
  background: var(--paper);
  padding-left: 28px;
}
.pu-space-row:hover .pu-space-more { color: var(--accent); }
.pu-space-row:hover .pu-space-arr { transform: translateX(4px); }
.pu-space-code {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.pu-space-lbl { display: flex; flex-direction: column; gap: 4px; }
.pu-space-ko {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 21px;
  color: var(--ink);
  letter-spacing: -0.005em;
}
.pu-space-en {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.pu-space-desc {
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--muted);
}
.pu-space-more {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
  text-align: right;
  transition: color .25s ease;
}
.pu-space-arr {
  display: inline-block;
  margin-left: 4px;
  transition: transform .3s ease;
}
@media (max-width: 820px) {
  .pu-space-row {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 24px 8px;
  }
  .pu-space-row:hover { padding-left: 18px; }
  .pu-space-code { display: none; }
  .pu-space-desc, .pu-space-more { grid-column: 1; }
  .pu-space-more { text-align: left; }
}

/* ===== Before · After ===== */
.pu-ba-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
@media (max-width: 820px) { .pu-ba-grid { grid-template-columns: 1fr; } }
.pu-ba-item { margin: 0; }
.pu-ba-photo {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #1f1a14;
  border: 1px solid rgba(255,255,255,.1);
}
.pu-ba-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.pu-ba-pill {
  position: absolute;
  top: 16px;
  left: 16px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
}
.pu-ba-pill-light {
  background: rgba(255,255,255,.92);
  color: var(--ink);
}
.pu-ba-pill-accent {
  background: #d9b790;
  color: var(--dark);
}
.pu-ba-cap { padding: 22px 4px 0; }
.pu-ba-cap-title {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 19px;
  line-height: 1.4;
  color: var(--on-dark);
  margin: 0 0 8px;
}
.pu-ba-cap-body {
  font-size: 14px;
  line-height: 1.7;
  color: var(--dark-muted);
  margin: 0;
}
.pu-ba-bottom {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  padding: 32px 0 0;
  margin: 80px 0 0;
  border-top: 1px solid rgba(255,255,255,.14);
  gap: 0;
}
@media (max-width: 820px) {
  .pu-ba-bottom { grid-template-columns: repeat(2, 1fr); row-gap: 24px; }
}
.pu-ba-bottom li {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 18px;
  border-right: 1px solid rgba(255,255,255,.14);
}
.pu-ba-bottom li:last-child { border-right: none; }
.pu-ba-bottom li:not(:first-child) { padding-left: 18px; }
@media (max-width: 820px) {
  .pu-ba-bottom li:nth-child(2) { border-right: none; }
  .pu-ba-bottom li:nth-child(3) { padding-left: 0; }
}
.pu-ba-bot-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255,255,255,.55);
}
.pu-ba-bot-v {
  font-family: 'Noto Serif KR', serif;
  font-weight: 400;
  font-size: 18px;
  color: var(--on-dark);
  letter-spacing: -0.005em;
}
@media (max-width: 820px) {
  .pu-ba-bot-v { font-size: 16px; }
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`,ay=[{k:"대상",v:"신축 입주",small:"사전점검 ~ 가전 반입"},{k:"핵심",v:"순서",small:"되돌리기 어려움"},{k:"디테일라인",v:"줄눈 담당",small:"2·3단계 전문"},{k:"A/S",v:"5년",small:"케라폭시 기준"}],ly=[{n:"01",title:"사전 점검 · 하자 보수 완료",body:"시공사의 사전 점검 기간에 타일 깨짐·수전 누수·방수 불량 같은 하자를 접수해 보수가 끝난 상태를 만듭니다. 줄눈·실리콘·코팅은 타일과 수전이 제자리에 있고 방수가 정상이라는 전제에서 시작합니다.",responsible:"시공사 / 입주자"},{n:"02",title:"입주 청소 (전체 세척)",body:"전체 바닥·타일·창틀의 공사 먼지와 보양재 잔여물을 걷어냅니다. 줄눈 시공 전에 타일 표면이 깨끗해야 자재가 제대로 부착됩니다. 청소 전에 줄눈을 시공하면 청소 과정에서 미경화 줄눈이 오염되거나 긁힐 수 있습니다.",responsible:"입주 청소 업체"},{n:"03",title:"줄눈 시공",body:"타일 사이 줄눈을 공간별 자재로 시공합니다. 디테일라인 기준으로 화장실·욕실은 케라폭시(에폭시 계열), 베란다·현관·외부 공간은 폴리우레아를 적용합니다. 자재별 양생 시간은 아래 섹션 02에서 정리합니다.",note:"디테일라인이 직접 시공하는 범위",responsible:"줄눈 전문 (디테일라인)"},{n:"04",title:"실리콘 코킹",body:"벽-바닥·벽-벽 코너, 수전·세면대·욕조 주변 등 움직임이 있는 틈을 실리콘으로 마감합니다. 줄눈이 경화된 후에 진행해야 접합부가 깔끔하게 정리됩니다.",responsible:"실리콘 전문"},{n:"05",title:"코팅 · 탄성코트 (선택)",body:"유리·주방 상판 나노 코팅이나 베란다 바닥 탄성코트는 줄눈·실리콘이 완전히 경화된 뒤에 올리는 마감 공정입니다. 경화 시간·적용 범위는 제품별로 달라 담당 업체 안내를 따릅니다.",responsible:"코팅 전문 (해당 시)"},{n:"06",title:"가전·가구 반입",body:"모든 습식 공정이 완전 경화된 뒤 냉장고·세탁기·침대·소파 등 대형 가전·가구를 반입합니다. 경화가 끝나지 않은 상태에서 가전을 설치하면 줄눈·실리콘이 눌리거나 긁혀 재시공으로 이어질 수 있습니다.",responsible:"이사 / 가전 설치"}],ny=[{k:"CR · 01",material:"케라폭시 (에폭시 계열)",body:"경보행 24시간 · 정상 사용 4일. 가전 반입 전 4일 양생을 권장합니다."},{k:"CR · 02",material:"폴리우레아",body:"시공 완료 후 24시간 동안 물에 닿지 않도록 합니다. 베란다·현관 등 비수계 공간에 적용됩니다."},{k:"CR · 03",material:"실리콘 코킹",body:"제품별로 다릅니다. 통상 24시간 전후로 안정되나, 담당 업체의 안내 시간을 따르는 것이 안전합니다."},{k:"CR · 04",material:"코팅 · 탄성코트",body:"제품·두께·온습도에 따라 편차가 큽니다. 담당 업체가 안내한 완전 경화 시간이 지난 뒤 가전·가구를 들이세요."}],iy=[{k:"MS · 01",title:"청소 전에 줄눈을 먼저",body:"먼지·보양재 잔여물이 남은 상태에서 줄눈을 시공하면 부착이 나빠지고, 이후 청소 중 긁힘·오염이 생깁니다."},{k:"MS · 02",title:"줄눈 양생 중 가전 반입",body:"케라폭시는 정상 사용까지 4일이 걸립니다. 그 전에 세탁기·냉장고 등을 올리면 눌림·긁힘으로 재시공이 필요해질 수 있습니다."},{k:"MS · 03",title:"줄눈·실리콘 순서를 뒤바꿈",body:"실리콘을 먼저 쏘고 그 위에 줄눈을 시공하면 경계가 지저분해지고 들뜸·곰팡이의 원인이 됩니다."},{k:"MS · 04",title:"코팅을 먼저 올리고 줄눈 시공",body:"타일·수전에 코팅을 먼저 걸면 줄눈 자재의 접착이 약해집니다. 코팅은 가장 마지막 공정입니다."}],sy=[{idx:"No. 01 · Why",href:"/info/why-grout",title:"줄눈시공 하는 이유",desc:"신축이든 노후든 줄눈이 필수인 이유와 미루면 생기는 문제."},{idx:"No. 02 · Kerapoxy",href:"/info/kerafoxy",title:"케라폭시 줄눈이란?",desc:"화장실·욕실에 쓰이는 에폭시 계열 줄눈재의 특징과 장점."},{idx:"No. 03 · Polyurea",href:"/info/polyurea",title:"폴리우레아 줄눈",desc:"베란다·외부 공간에 적용하는 폴리우레아 자재 안내."},{idx:"No. 04 · Pricing",href:"/info/kerafoxy-price",title:"줄눈시공 가격 안내",desc:"평형별 표준 단가와 신축/구축 분리 안내."}];function Vs({num:i,ko:o,en:c,title:d,lede:p}){return l.jsxs("div",{className:"sec-head",children:[l.jsxs("div",{className:"sec-bar",children:[l.jsx("span",{className:"sec-n",children:i}),l.jsx("span",{className:"sec-rule"}),l.jsxs("span",{className:"sec-lbl",children:[l.jsx("span",{className:"sec-ko",children:o}),l.jsx("span",{className:"sec-en",children:c})]})]}),l.jsxs("div",{className:"sec-body",children:[l.jsx("h2",{className:"sec-title",children:d}),p&&l.jsx("p",{className:"sec-lede",children:p})]})]})}function ry(){const i=Vt();xt(),v.useEffect(()=>{const c="/info/move-in-order",d=ea[c],p=`${ae}${c}`,m=_e("article-jsonld",ya({title:d.title,description:d.description,url:p,image:`${ae}/og_banner.jpg`,datePublished:"2026-12-23",dateModified:"2026-12-23"})),f=_e("breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"줄눈 정보",url:`${ae}/#info`},{name:"신축 입주 시공 순서",url:p}]));return()=>{m(),f()}},[]),v.useEffect(()=>{window.scrollTo(0,0)},[]);const o=()=>{i("/#calc"),setTimeout(()=>{const c=document.querySelector("#calc");c&&c.scrollIntoView({behavior:"smooth"})},300)};return l.jsxs("div",{className:"page",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"hero-bg","aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Grout Knowledge · 06"}),l.jsxs("h1",{className:"hero-title",children:["신축 입주 시공 순서",l.jsx("em",{children:","}),l.jsx("br",{}),"한 번 틀리면 ",l.jsx("em",{children:"다시"}),"."]}),l.jsxs("p",{className:"hero-lede",children:["입주 청소 → 줄눈 → 실리콘 → 코팅 → 가전 반입.",l.jsx("br",{}),"순서를 지키면 양생도 안전하고 재시공도 없습니다."]}),l.jsx("ul",{className:"hero-meta",children:ay.map(c=>l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:c.k}),l.jsxs("span",{className:"hero-meta-v",children:[c.v," ",l.jsx("small",{children:c.small})]})]},c.k))})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:"줄눈 정보"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"신축 입주 시공 순서"})]})}),l.jsx("section",{className:"section","data-screen-label":"Intro",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"mo-intro-grid",children:[l.jsxs("h2",{className:"mo-intro-title",children:["순서가 ",l.jsx("em",{children:"곧 품질"}),"입니다."]}),l.jsxs("div",{className:"mo-intro-body",children:[l.jsxs("p",{children:["신축 입주 시 줄눈·실리콘·코팅·가전 설치는 ",l.jsx("b",{children:"되돌리기 어려운 공정"}),"입니다. 한 번 앉힌 가전을 들어내고 바닥 줄눈을 다시 시공하면 비용이 두 배가 됩니다."]}),l.jsxs("p",{children:["디테일라인은 이 중 ",l.jsx("b",{children:"줄눈 시공(3단계)"}),"만 담당합니다. 다른 공정은 각각의 전문 업체가 진행하며, 아래 순서와 양생 시간은 디테일라인이 확인한 자재(케라폭시·폴리우레아) 기준입니다. 실리콘·코팅 세부 사항은 담당 업체 안내를 따라 주세요."]})]})]})})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"01 Steps",children:l.jsxs("div",{className:"container",children:[l.jsx(Vs,{num:"01",ko:"표준 입주 시공 순서",en:"6 Steps",title:l.jsxs(l.Fragment,{children:["여섯 단계,",l.jsx("br",{}),l.jsx("em",{children:"순서대로"})," 진행합니다."]}),lede:"사전 점검 완료부터 가전 반입까지. 각 단계의 담당 주체와 핵심 포인트를 정리했습니다."}),l.jsx("ul",{className:"mo-steps",children:ly.map(c=>l.jsxs("li",{className:"mo-step-row",children:[l.jsx("span",{className:"mo-step-n",children:c.n}),l.jsxs("div",{className:"mo-step-text",children:[l.jsx("h3",{className:"mo-step-title",children:c.title}),l.jsx("p",{className:"mo-step-body",children:c.body}),c.note&&l.jsx("span",{className:"mo-step-note",children:c.note})]}),l.jsxs("div",{className:"mo-step-resp",children:[l.jsx("span",{className:"mo-step-k",children:"담당"}),l.jsx("span",{className:"mo-step-v",children:c.responsible})]})]},c.n))})]})}),l.jsx("section",{className:"section","data-screen-label":"02 Curing",children:l.jsxs("div",{className:"container",children:[l.jsx(Vs,{num:"02",ko:"자재별 양생 시간",en:"Curing",title:l.jsxs(l.Fragment,{children:["가전 반입 전,",l.jsx("br",{}),l.jsx("em",{children:"완전 경화"}),"가 기준입니다."]}),lede:"디테일라인이 확인한 자재의 양생 시간입니다. 실리콘·코팅은 제품별 편차가 크므로 담당 업체 안내를 따라주세요."}),l.jsx("div",{className:"mo-cure-grid",children:ny.map(c=>l.jsxs("article",{className:"mo-cure-card",children:[l.jsx("span",{className:"mo-cure-k",children:c.k}),l.jsx("h3",{className:"mo-cure-title",children:c.material}),l.jsx("p",{className:"mo-cure-body",children:c.body})]},c.k))})]})}),l.jsx("section",{className:"section bg-paper","data-screen-label":"03 Mistakes",children:l.jsxs("div",{className:"container",children:[l.jsx(Vs,{num:"03",ko:"자주 하는 실수",en:"Common Mistakes",title:l.jsxs(l.Fragment,{children:["이 순서를 바꾸면,",l.jsx("br",{}),l.jsx("em",{children:"재시공"}),"이 필요해집니다."]}),lede:"현장에서 가장 자주 마주치는 네 가지 순서 실수와 그 결과."}),l.jsx("div",{className:"mo-miss-grid",children:iy.map(c=>l.jsxs("article",{className:"mo-miss-card",children:[l.jsx("span",{className:"mo-miss-k",children:c.k}),l.jsx("h3",{className:"mo-miss-title",children:c.title}),l.jsx("p",{className:"mo-miss-body",children:c.body})]},c.k))})]})}),l.jsx("section",{className:"section","data-screen-label":"04 Related",children:l.jsxs("div",{className:"container",children:[l.jsx(Vs,{num:"04",ko:"관련 정보 더 보기",en:"Related",title:l.jsxs(l.Fragment,{children:["입주 전에 함께 확인하면 좋은 ",l.jsx("em",{children:"네 가지"}),"."]}),lede:"이유 · 자재 · 가격 — 줄눈 공정을 결정하기 전에 살펴보세요."}),l.jsx("div",{className:"related-grid",children:sy.map(c=>l.jsxs(pe,{to:c.href,className:"related-card",children:[l.jsx("span",{className:"related-idx",children:c.idx}),l.jsx("h4",{className:"related-title",children:c.title}),l.jsx("p",{className:"related-desc",children:c.desc}),l.jsxs("span",{className:"related-more",children:["more ",l.jsx("span",{className:"related-arr",children:"→"})]})]},c.href))})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["입주 일정이 ",l.jsx("em",{children:"잡히셨나요"}),"?"]}),l.jsx("p",{className:"cta-sub",children:"청소 · 실리콘 · 코팅 업체 일정과 맞춰 줄눈 시공 날짜를 잡아 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs("button",{type:"button",className:"btn btn-primary",onClick:o,children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsx("a",{href:"tel:010-8005-6674",onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:"전화 상담 010-8005-6674"})]})]})}),l.jsx(ht,{}),l.jsx("style",{children:cy})]})}const cy=`
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리.
   이하 룰은 move-in-order 페이지 고유 (Intro·Steps·Curing·Mistakes). */

/* ===== Intro ===== */
.mo-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .mo-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.mo-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.mo-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.mo-intro-body p { margin: 0; }
.mo-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}

/* ===== Steps (editorial row list) ===== */
.mo-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.mo-step-row {
  display: grid;
  grid-template-columns: 84px 1fr 200px;
  gap: 40px;
  align-items: start;
  padding: 32px 8px;
  border-bottom: 1px solid var(--line);
}
.mo-step-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 32px;
  color: var(--accent);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
  padding-top: 4px;
}
.mo-step-text { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.mo-step-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-step-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.mo-step-note {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--accent-deep);
  background: var(--bg);
  border: 1px solid var(--line-strong);
  padding: 4px 10px;
  display: inline-block;
  align-self: flex-start;
  margin-top: 4px;
}
.mo-step-resp {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  border-left: 1px solid var(--line);
  padding-left: 24px;
  padding-top: 4px;
}
.mo-step-k {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.mo-step-v {
  font-family: 'Noto Serif KR', serif;
  font-size: 15px;
  font-weight: 500;
  color: var(--ink);
  letter-spacing: -0.005em;
  text-align: right;
  word-break: keep-all;
}
@media (max-width: 820px) {
  .mo-step-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 24px 4px;
  }
  .mo-step-n { font-size: 26px; padding-top: 0; }
  .mo-step-resp {
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
    border-left: 0;
    padding-left: 0;
    padding-top: 8px;
    border-top: 1px dashed var(--line);
  }
  .mo-step-v { text-align: left; }
}

/* ===== Curing (4 cards) ===== */
.mo-cure-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 720px) {
  .mo-cure-grid { grid-template-columns: 1fr; }
}
.mo-cure-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mo-cure-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.mo-cure-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-cure-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== Mistakes (4 cards) ===== */
.mo-miss-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 720px) {
  .mo-miss-grid { grid-template-columns: 1fr; }
}
.mo-miss-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all .25s ease;
}
.mo-miss-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-2px);
}
.mo-miss-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.mo-miss-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-miss-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`;function $o({corner:i,label:o,dark:c=!1,className:d=""}){const p=c?"bg-[#1f1a14] border-[var(--dark-line)]":"bg-[var(--bg-2)] border-[var(--line)]",m=c?"text-[var(--dark-muted)]":"text-[var(--muted-2)]",f=c?"repeating-linear-gradient(135deg,transparent 0 14px,rgba(255,255,255,.022) 14px 28px)":"repeating-linear-gradient(135deg,transparent 0 14px,rgba(28,25,22,.022) 14px 28px)",b=c?"radial-gradient(120% 80% at 50% 100%, rgba(0,0,0,.5), transparent 60%)":"radial-gradient(120% 80% at 50% 100%, rgba(28,25,22,.07), transparent 60%)";return l.jsxs("div",{className:`absolute inset-0 overflow-hidden border ${p} ${d}`,children:[l.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:f}}),l.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:b}}),i&&l.jsx("span",{className:`absolute right-3.5 top-3 text-[9.5px] tracking-[0.12em] uppercase opacity-75 ${m}`,children:i}),o&&l.jsxs("span",{className:`absolute left-4 bottom-3.5 z-[1] flex items-center gap-2.5 text-[10.5px] tracking-[0.14em] uppercase ${m}`,children:[l.jsx("span",{className:"inline-block w-1.5 h-1.5 bg-[var(--accent)]"}),l.jsx("span",{children:o})]})]})}function rd({item:i}){const{main:o,before:c}=id(i),[d,p]=v.useState(!1),[m,f]=v.useState(!1),[b,g]=v.useState(!1),x=v.useRef(!1);v.useEffect(()=>{x.current=window.matchMedia("(hover: none)").matches},[]);const j=()=>{x.current||p(!0)},N=()=>{x.current||p(!1)},U=S=>{x.current&&c&&!d&&(S.preventDefault(),p(!0))},Z=l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"relative aspect-[4/3] overflow-hidden border border-[var(--line)] bg-[var(--bg-2)]",children:[o&&!m?l.jsx("img",{src:o.src,alt:o.alt,onError:()=>f(!0),className:`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${d&&c&&!b?"opacity-0":"opacity-100"}`,loading:"lazy"}):l.jsx("div",{className:`absolute inset-0 transition-opacity duration-300 ${d&&c?"opacity-0":"opacity-100"}`,children:l.jsx($o,{corner:"AFTER · 1200×900",label:o?.alt??"시공 후"})}),c&&(b?l.jsx("div",{className:`absolute inset-0 transition-opacity duration-300 ${d?"opacity-100":"opacity-0"}`,children:l.jsx($o,{dark:!0,corner:"BEFORE · 1200×900",label:c.alt})}):l.jsx("img",{src:c.src,alt:c.alt,onError:()=>g(!0),className:`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${d?"opacity-100":"opacity-0"}`,loading:"lazy"})),l.jsx("span",{className:`absolute top-3 left-3 text-[10.5px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 rounded-[2px] transition-colors ${d?"bg-black/40 text-white":"bg-white/40 text-[var(--ink)]"}`,children:d?"Before":"After"})]}),l.jsxs("div",{className:"bg-[var(--paper)] border border-t-0 border-[var(--line)] px-5 py-3",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.14em] text-[var(--muted-2)] uppercase",children:bv(i)}),l.jsxs("h2",{className:"text-[17px] text-[var(--ink)] leading-[1.35] tracking-[-0.005em] break-keep group-hover:text-[var(--accent)] transition-colors",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:[i.apartment,i.area>0?` ${i.area}평`:""]}),l.jsxs("p",{className:"text-[13px] text-[var(--muted)] mt-3",children:[i.space,i.spaceDetail?` ${i.spaceDetail}`:""," · ",i.material,i.materialDetail?` ${i.materialDetail}`:""]})]})]});return l.jsx(pe,{to:`/portfolio/${i.slug}`,onMouseEnter:j,onMouseLeave:N,onClick:U,className:"block group transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(28,25,22,0.22)]",children:Z})}const Ho=ln.length;function oy(){xt(),v.useEffect(()=>{window.scrollTo(0,0)},[]);const[i,o]=v.useState([]),[c,d]=v.useState([]),[p,m]=v.useState([]),[f,b]=v.useState(Ho),g=v.useMemo(()=>Bm({spaces:i,regions:c,materials:p}),[i,c,p]);v.useEffect(()=>{b(Ho)},[i,c,p]),v.useEffect(()=>{const S=`${ae}/portfolio`,V=ea["/portfolio"],L=`${S}#itemlist`,H=`${S}#breadcrumb`,q=_e("portfolio-collection-jsonld",Sh({url:S,name:V.title,description:V.description,itemListId:L,breadcrumbId:H})),Y=_e("portfolio-list-breadcrumb-jsonld",{"@id":H,...Zt([{name:"홈",url:`${ae}/`},{name:"시공사례",url:S}])}),Q=_e("portfolio-itemlist-jsonld",Eh({id:L,name:"디테일라인 줄눈시공 사례",url:S,items:Bm({}).map(J=>{const{main:$}=id(J);return{name:`${J.apartment}${J.area>0?` ${J.area}평`:""} ${J.space} ${J.material} 줄눈시공`,url:`${S}/${J.slug}`,image:$?`${ae}${$.src}`:void 0,region:J.region,district:J.district||void 0,material:`${J.material}${J.materialDetail?` ${J.materialDetail}`:""}`,description:"description"in J?J.description:void 0}})}));return()=>{q(),Y(),Q()}},[]);const x=g.slice(0,f),j=f<g.length,N=g.length,U=i.length+c.length+p.length>0,Z=()=>{o([]),d([]),m([])};return l.jsxs("div",{className:"page min-h-screen bg-[var(--bg)]",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"hero-bg","aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Portfolio"}),l.jsxs("h1",{className:"hero-title",children:["줄눈 한 줄로",l.jsx("br",{}),l.jsx("em",{children:"달라진 공간들"}),"."]}),l.jsxs("p",{className:"hero-lede",children:["디테일라인이 시공한 시공 사례 모음입니다.",l.jsx("br",{}),"욕실·베란다·현관·주방등 케라폭시·폴리우레아 시공 결과를 단지·평수·자재별로 직접 확인하세요."]})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"시공사례"})]})}),l.jsxs("main",{className:"pt-6 md:pt-6 pb-24",children:[l.jsx("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto pb-5",children:l.jsxs(pe,{to:"/colors",className:"inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]",children:"Color Catalog"}),l.jsxs("span",{children:["케라폭시 색상번호별로 시공 사례 찾기 — 색상번호 실사 도감 ",l.jsx("span",{"aria-hidden":"true",children:"→"})]})]})}),l.jsx("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto mb-8 pb-6 border-b border-[var(--line)]",children:l.jsxs("div",{className:"flex flex-wrap gap-2 items-center",children:[l.jsx(Yo,{label:"공간",options:lr,selected:i,onChange:o}),l.jsx(Yo,{label:"지역",options:fv,selected:c,onChange:d}),l.jsx(Yo,{label:"자재",options:mv,selected:p,onChange:m}),U&&l.jsx("button",{onClick:Z,className:"ml-1.5 text-xs text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-2 cursor-pointer",children:"필터 초기화"}),l.jsxs("span",{className:"ml-auto text-[12.5px] tracking-[0.06em] text-[var(--muted-2)] font-medium",children:["총 ",l.jsx("span",{className:"text-[var(--ink)]",children:N}),"건"]})]})}),l.jsx("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto",children:x.length===0?l.jsx(dy,{onReset:Z,hasFilter:U}):l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",children:x.map(S=>l.jsx(rd,{item:S},S.slug))}),j&&l.jsx("div",{className:"text-center mt-14",children:l.jsxs("button",{onClick:()=>b(S=>S+Ho),className:"inline-flex items-center gap-2.5 px-7 py-3.5 border border-[var(--line-strong)] rounded-[2px] text-sm font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors cursor-pointer",children:["더보기",l.jsxs("span",{className:"text-[var(--muted-2)]",children:["(",g.length-f,"건 남음)"]})]})})]})})]}),l.jsx(mi,{}),l.jsx(ht,{})]})}function Yo({label:i,options:o,selected:c,onChange:d}){const[p,m]=v.useState(!1),f=v.useRef(null);v.useEffect(()=>{const x=j=>{f.current&&!f.current.contains(j.target)&&m(!1)};return document.addEventListener("mousedown",x),()=>document.removeEventListener("mousedown",x)},[]);const b=x=>{d(c.includes(x)?c.filter(j=>j!==x):[...c,x])},g=c.length>0;return l.jsxs("div",{ref:f,className:"relative",children:[l.jsxs("button",{onClick:()=>m(!p),className:`h-9 px-4 rounded-full text-[13px] border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${g?"bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]":"bg-[var(--paper)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--line-strong)]"}`,children:[i,g&&l.jsxs("span",{className:"text-[11px] text-[var(--accent-soft)]",children:["(",c.length,")"]}),l.jsx("i",{className:`ri-arrow-down-s-line text-base leading-none transition-transform ${p?"rotate-180":""}`})]}),p&&l.jsx("div",{className:"absolute top-full left-0 mt-2 bg-[var(--paper)] border border-[var(--line)] rounded-[2px] shadow-[0_18px_36px_-20px_rgba(28,25,22,0.22)] z-20 min-w-[180px] py-2",children:o.map(x=>l.jsxs("button",{onClick:()=>b(x),className:"w-full px-4 py-2.5 text-left text-[13.5px] flex items-center gap-2.5 hover:bg-[var(--bg-2)] cursor-pointer",children:[l.jsx("input",{type:"checkbox",checked:c.includes(x),readOnly:!0,className:"accent-[var(--accent)] cursor-pointer"}),l.jsx("span",{className:c.includes(x)?"text-[var(--ink)] font-medium":"text-[var(--ink-2)]",children:x})]},x))})]})}function dy({onReset:i,hasFilter:o}){return l.jsxs("div",{className:"text-center py-24 border border-dashed border-[var(--line)] bg-[var(--paper)]",children:[l.jsx("i",{className:"ri-search-line text-5xl text-[var(--muted-2)] opacity-60"}),l.jsx("p",{className:"mt-5 text-[20px] text-[var(--ink)]",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:o?"해당 조건의 사례가 없습니다":"시공 사례가 곧 공개됩니다"}),l.jsx("p",{className:"mt-2 text-sm text-[var(--muted)]",children:o?"다른 조건으로 다시 시도해보세요":"실제 현장 사례를 정리해 업로드 중입니다"}),o&&l.jsx("button",{onClick:i,className:"mt-7 px-5 py-2.5 border border-[var(--line-strong)] rounded-[2px] text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors cursor-pointer",children:"필터 초기화"})]})}function Mh({images:i,startIndex:o,onClose:c}){const[d,p]=v.useState(o);v.useEffect(()=>{p(o)},[o]),v.useEffect(()=>{const f=g=>{g.key==="Escape"&&c(),g.key==="ArrowLeft"&&p(x=>Math.max(0,x-1)),g.key==="ArrowRight"&&p(x=>Math.min(i.length-1,x+1))};document.addEventListener("keydown",f);const b=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",f),document.body.style.overflow=b}},[c,i.length]);const m=i[d];return m?l.jsxs("div",{role:"dialog","aria-modal":"true",className:"fixed inset-0 z-[1000] bg-black/95 flex items-center justify-center",onClick:c,children:[l.jsx("button",{onClick:f=>{f.stopPropagation(),c()},className:"absolute top-5 right-5 text-white text-3xl w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer","aria-label":"닫기",children:l.jsx("i",{className:"ri-close-line"})}),d>0&&l.jsx("button",{onClick:f=>{f.stopPropagation(),p(b=>b-1)},className:"absolute left-4 md:left-8 text-white text-3xl w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer","aria-label":"이전 사진",children:l.jsx("i",{className:"ri-arrow-left-s-line text-4xl"})}),l.jsx("img",{src:m.src,alt:m.alt,className:"max-w-[92vw] max-h-[82vh] object-contain cursor-zoom-out"}),d<i.length-1&&l.jsx("button",{onClick:f=>{f.stopPropagation(),p(b=>b+1)},className:"absolute right-4 md:right-8 text-white text-3xl w-12 h-12 flex items-center justify-center hover:bg-white/10 rounded-full cursor-pointer","aria-label":"다음 사진",children:l.jsx("i",{className:"ri-arrow-right-s-line text-4xl"})}),l.jsxs("div",{className:"absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm font-medium tracking-[0.1em]",children:[d+1," / ",i.length]})]}):null}function uy(){const{slug:i}=ab(),o=i?hv(i):void 0;return o?o.hasDetail===!1?l.jsx(my,{item:o},o.slug):l.jsx(fy,{item:o},o.slug):l.jsx(py,{})}function py(){return xt({noindex:!0}),v.useEffect(()=>{window.scrollTo(0,0)},[]),l.jsxs("div",{className:"min-h-screen bg-[var(--bg)]",children:[l.jsx(mt,{}),l.jsxs("main",{className:"pt-32 pb-24 px-6 text-center",children:[l.jsx("h1",{className:"text-3xl text-[var(--ink)]",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"사례를 찾을 수 없습니다"}),l.jsx("p",{className:"mt-4 text-[var(--muted)]",children:"URL을 다시 확인해주세요."}),l.jsx(pe,{to:"/portfolio",className:"inline-block mt-7 px-6 py-2.5 border border-[var(--line-strong)] rounded-[2px] text-sm cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors",children:"전체 시공사례 보기"})]}),l.jsx(ht,{})]})}function fy({item:i}){xt({title:i.title,description:i.description,ogImage:i.images[0]?.src?`${ae}${i.images[0].src}`:sd}),v.useEffect(()=>{window.scrollTo(0,0)},[]),v.useEffect(()=>{const g=`${ae}/portfolio/${i.slug}`,x=i.images.find(U=>U.type==="after-main")??i.images[0],j=_e("portfolio-article-jsonld",ya({title:i.title,description:i.description,url:g,image:x?`${ae}${x.src}`:void 0,datePublished:i.date,dateModified:i.date})),N=_e("portfolio-breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"시공사례",url:`${ae}/portfolio`},{name:i.region,url:`${ae}/portfolio`},...i.district?[{name:i.district,url:`${ae}/portfolio`}]:[],{name:`${i.apartment}${i.area?` ${i.area}평`:""}`,url:g}]));return()=>{j(),N()}},[i]);const[o,c]=v.useState(null),d=i.images.filter(g=>g.type==="before"),p=i.images.filter(g=>g.type==="after-main"||g.type==="after"),m=[...d,...p],f=g=>{const x=m.findIndex(j=>j.src===g.src);c(x>=0?x:0)},b=()=>{const g=`${ae}/portfolio/${i.slug}`;navigator.share?navigator.share({title:i.title,url:g}).catch(()=>{}):navigator.clipboard&&(navigator.clipboard.writeText(g),alert("링크가 복사되었습니다. 카카오톡에 붙여넣어 공유하세요."))};return l.jsxs("div",{className:"min-h-screen bg-[var(--bg)]",children:[l.jsx(mt,{}),l.jsx("div",{className:"h-12 md:h-20","aria-hidden":"true"}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx(pe,{to:"/portfolio",className:"crumb-item",children:"시공사례"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:i.region}),i.district&&l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:i.district})]}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsxs("span",{className:"crumb-here",children:[i.apartment,i.area?` ${i.area}평`:""]})]})}),l.jsxs("main",{className:"pb-24",children:[l.jsx(hy,{item:i,onMainClick:f,shareKakao:b}),d.length>0&&l.jsxs("section",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto mb-16 pt-14 border-t border-[var(--line)]",children:[l.jsx($s,{eyebrow:"Before",title:"시공 전"}),l.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8",children:d.map((g,x)=>l.jsx(Zm,{image:g,label:"Before",onClick:()=>f(g),dark:!0},x))}),l.jsx("p",{className:"text-[var(--ink-2)] leading-[1.85] text-[15.5px] md:text-[16.5px] break-keep bg-[var(--bg-2)] px-6 md:px-8 py-6 md:py-8 rounded-[2px]",children:i.body.beforeText})]}),l.jsxs("section",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto mb-20 pt-14 border-t border-[var(--line)]",children:[l.jsx($s,{eyebrow:"After",title:"시공 후",accent:!0}),l.jsx("div",{className:"grid grid-cols-2 gap-4 md:gap-6 mb-8",children:p.map((g,x)=>l.jsx(Zm,{image:g,label:"After",accent:!0,onClick:()=>f(g)},x))}),l.jsx("p",{className:"text-[var(--ink-2)] leading-[1.85] text-[15.5px] md:text-[16.5px] break-keep bg-[var(--bg-2)] px-6 md:px-8 py-6 md:py-8 rounded-[2px]",children:i.body.afterText})]}),i.story&&i.story.length>0&&l.jsxs("section",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto mb-20 pt-14 border-t border-[var(--line)]",children:[l.jsx($s,{eyebrow:"Story",title:"시공 이야기"}),l.jsx("div",{className:"max-w-[860px]",children:i.story.map((g,x)=>l.jsxs("div",{className:"mb-10 last:mb-0",children:[l.jsx("h3",{className:"text-[20px] md:text-[22px] tracking-[-0.01em] leading-[1.5] mb-4 text-[var(--ink)]",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:g.heading}),g.text.split(`

`).map((j,N)=>l.jsx("p",{className:"text-[var(--ink-2)] leading-[1.9] text-[15.5px] md:text-[16.5px] break-keep mb-4 last:mb-0",children:j},N))]},x))})]})]}),l.jsx(Oh,{}),l.jsx(mi,{}),l.jsx(ht,{}),o!==null&&l.jsx(Mh,{images:m,startIndex:o,onClose:()=>c(null)})]})}function my({item:i}){const o=`${i.space}${i.spaceDetail?` ${i.spaceDetail}`:""}`,c=`${i.material}${i.materialDetail?` ${i.materialDetail}`:""}`,d=`${i.material}${i.materialDetail?`(${i.materialDetail})`:""}`,p=`${i.apartment} ${i.space}${i.spaceDetail?` (${i.spaceDetail})`:""} ${i.material} 줄눈 시공 사례`,m=`${i.region} ${i.district} ${i.apartment} ${i.space} ${i.material} 줄눈 시공 | 디테일라인`.replace(/\s+/g," ").trim(),f=`${i.region} ${i.district} ${i.apartment} ${o}에 ${d}로 시공한 실제 사례 사진과 자재·A/S 정보.`.replace(/\s+/g," ").trim(),b=i.district?`${i.region} ${i.district}`:i.region,g=i.images.find(L=>L.type==="after-main")??i.images[0],x=/^\d+년$/.test(i.asPeriod),j=x?`시공 후 ${i.asPeriod} 무상 A/S`:i.asPeriod,N=x?`디테일라인은 시공 후 ${i.asPeriod} 무상 A/S를 제공합니다.`:`A/S 보증 조건은 ${i.asPeriod==="별도 안내"?"별도로 안내합니다":`${i.asPeriod}입니다`}.`,U=i.createdAt?i.createdAt.slice(0,10).replace(/-/g,"."):"",Z=gv(i,6);xt({title:m,description:f,ogImage:i.images[0]?.src?`${ae}${i.images[0].src}`:sd}),v.useEffect(()=>{window.scrollTo(0,0)},[]),v.useEffect(()=>{const L=`${ae}/portfolio/${i.slug}`,H=i.images.find(Q=>Q.type==="after-main")??i.images[0],q=_e("portfolio-article-jsonld",ya({title:p,description:f,url:L,image:H?`${ae}${H.src}`:void 0,datePublished:i.createdAt||void 0,dateModified:i.createdAt||void 0})),Y=_e("portfolio-breadcrumb-jsonld",Zt([{name:"홈",url:ae},{name:"시공사례",url:`${ae}/portfolio`},{name:i.region,url:`${ae}/portfolio`},...i.district?[{name:i.district,url:`${ae}/portfolio`}]:[],{name:i.apartment,url:L}]));return()=>{q(),Y()}},[i,p,f]);const[S,V]=v.useState(null);return l.jsxs("div",{className:"min-h-screen bg-[var(--bg)]",children:[l.jsx(mt,{}),l.jsx("div",{className:"h-12 md:h-20","aria-hidden":"true"}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx(pe,{to:"/portfolio",className:"crumb-item",children:"시공사례"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:i.region}),i.district&&l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-item",children:i.district})]}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:i.apartment})]})}),l.jsx("main",{className:"pb-24",children:l.jsxs("article",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto pt-8 md:pt-12",children:[l.jsxs("header",{className:"max-w-[900px]",children:[l.jsxs("p",{className:"eyebrow m-0",children:[b," · ",i.space," 줄눈 시공 사례"]}),l.jsx("h1",{className:"mt-3 mb-0 text-[clamp(26px,3.2vw,40px)] leading-[1.3] tracking-[-0.015em] text-[var(--ink)] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:p})]}),l.jsxs("div",{className:"mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] gap-8 lg:gap-14 items-start",children:[l.jsxs("figure",{className:"m-0",children:[g&&l.jsx("button",{type:"button",onClick:()=>V(0),className:"block w-full aspect-[4/3] overflow-hidden border border-[var(--line)] bg-[var(--bg-2)] cursor-zoom-in group","aria-label":`${g.alt} 확대 보기`,children:l.jsx("img",{src:g.src,alt:g.alt,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",loading:"eager"})}),l.jsxs("figcaption",{className:"mt-2.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[12px] text-[var(--muted-2)]",children:[l.jsx("span",{children:g?.alt}),l.jsxs("span",{className:"shrink-0",children:["현장 사진 ",i.images.length,"컷 · 클릭하여 확대"]})]})]}),l.jsxs("aside",{children:[l.jsx("h2",{className:"text-[20px] md:text-[22px] tracking-[-0.01em] leading-[1.4] mb-4 text-[var(--ink)]",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:"시공 요약"}),l.jsxs("table",{className:"w-full border-collapse border border-[var(--line)] text-[13.5px]",children:[l.jsx("caption",{className:"sr-only",children:"시공 요약"}),l.jsxs("tbody",{children:[l.jsx(ul,{label:"단지명",value:i.apartment}),l.jsx(ul,{label:"지역",value:b}),l.jsx(ul,{label:"공간",value:`${i.space}${i.spaceDetail?` (${i.spaceDetail})`:""}`}),l.jsx(ul,{label:"자재",value:c}),i.area>0&&l.jsx(ul,{label:"평형",value:`${i.area}평${i.areaSqm?` / ${i.areaSqm}㎡`:""}`}),l.jsx(ul,{label:"A/S 보증",value:j}),U&&l.jsx(ul,{label:"등록일",value:U})]})]}),l.jsxs("p",{className:"mt-5 text-[var(--ink-2)] leading-[1.85] text-[15px] break-keep",children:[i.region," ",i.district," ",i.apartment," ",o,"에 ",d," 자재로 시공한 실제 사례입니다. ",N]})]})]}),Z.length>0&&l.jsxs("section",{className:"mt-16 md:mt-20 pt-12 md:pt-14 border-t border-[var(--line)]",children:[l.jsx($s,{eyebrow:"More Cases",title:"같은 지역·같은 자재의 다른 시공 사례"}),l.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",children:Z.map(L=>l.jsx(rd,{item:L},L.slug))}),l.jsx("div",{className:"mt-8",children:l.jsxs(pe,{to:"/portfolio",className:"inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--line-strong)] rounded-[2px] text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors",children:["전체 시공사례 보기 ",l.jsx("span",{"aria-hidden":"true",children:"→"})]})})]})]})}),l.jsx(Oh,{}),l.jsx(mi,{}),l.jsx(ht,{}),S!==null&&l.jsx(Mh,{images:i.images,startIndex:S,onClose:()=>V(null)})]})}function ul({label:i,value:o}){return l.jsxs("tr",{className:"border-t border-[var(--line)] first:border-t-0",children:[l.jsx("th",{scope:"row",className:"w-[92px] sm:w-[104px] align-top text-left px-4 py-3 text-[12px] font-normal tracking-[0.02em] text-[var(--muted-2)] bg-[var(--bg-2)] border-r border-[var(--line)] whitespace-nowrap",children:i}),l.jsx("td",{className:"px-4 py-3 text-[var(--ink-2)] leading-[1.5]",children:o})]})}function Oh(){return l.jsx("section",{className:"bg-[var(--bg-2)] border-t border-[var(--line)] py-14 max-[720px]:py-[56px] md:py-[72px]",children:l.jsxs("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-8",children:[l.jsxs("div",{className:"flex flex-col gap-2 flex-[1_1_380px]",children:[l.jsxs("h3",{className:"text-[clamp(26px,3vw,38px)] tracking-[-0.015em] leading-[1.35] break-keep m-0 text-[var(--ink)]",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:400},children:["내 집 줄눈도 이렇게 ",l.jsx("em",{className:"not-italic text-[var(--accent)]",children:"새것처럼"})," 만들 수 있을까요?"]}),l.jsx("p",{className:"text-sm text-[var(--muted)] m-0",children:"평형 · 공간 · 색상을 알려주시면 24시간 내에 회신드립니다. 서울·경기 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"flex flex-wrap gap-3 justify-end max-[820px]:flex-nowrap max-[820px]:justify-start max-[820px]:gap-2 max-[820px]:w-full",children:[l.jsxs(pe,{to:"/#calc",className:"inline-flex items-center gap-2.5 px-[22px] py-4 rounded-[2px] text-sm font-medium bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent-deep)] transition-colors cursor-pointer max-[820px]:flex-1 max-[820px]:min-w-0 max-[820px]:px-3 max-[820px]:py-3.5 max-[820px]:text-[13px] max-[820px]:whitespace-nowrap max-[820px]:justify-center",children:["무료 견적 받기 ",l.jsx("span",{children:"→"})]}),l.jsxs("a",{href:`tel:${di}`,onClick:()=>Je.phoneClick("info_cta"),className:"inline-flex items-center gap-2.5 px-[22px] py-4 rounded-[2px] text-sm font-medium border border-[var(--line-strong)] text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--paper)] hover:border-[var(--ink)] transition-colors cursor-pointer max-[820px]:flex-1 max-[820px]:min-w-0 max-[820px]:px-3 max-[820px]:py-3.5 max-[820px]:text-[13px] max-[820px]:whitespace-nowrap max-[820px]:justify-center",children:["전화 상담 ",di]})]})]})})}function hy({item:i,onMainClick:o,shareKakao:c}){const d=i.images.filter(q=>q.type==="after"),p=i.images.filter(q=>q.type==="before"),[m,f]=v.useState(0),[b,g]=v.useState(!1),[x,j]=v.useState(!1),[N,U]=v.useState(!1);v.useEffect(()=>{j(!1),U(!1)},[m]);const Z=d[m],S=p[m],V=d.length,L=q=>q<10?`0${q}`:`${q}`,H=i.district?`${i.region} ${i.district}`:i.region;return l.jsxs("section",{className:"px-6 md:px-12 lg:px-20 pt-6 max-w-[1360px] mx-auto mb-20","data-screen-label":"Detail PDP",children:[l.jsxs("div",{className:"pdp",children:[l.jsxs("div",{className:"pdp-gallery",children:[l.jsx("div",{className:"pdp-thumbs",role:"tablist","aria-label":"시공 사진",children:d.map((q,Y)=>l.jsxs("button",{role:"tab","aria-selected":Y===m,"aria-label":q.alt,className:`pdp-thumb ${Y===m?"is-active":""}`,onClick:()=>f(Y),children:[l.jsx("img",{src:q.src,alt:q.alt,className:"pdp-thumb-img",loading:"lazy"}),l.jsx("span",{className:"sq"})]},q.src))}),l.jsxs("div",{className:`pdp-main ${b?"show-before":""}`,onMouseEnter:()=>g(!0),onMouseLeave:()=>g(!1),children:[l.jsxs("button",{type:"button",className:"stage",onClick:()=>Z&&o(Z),"aria-label":Z?`${Z.alt} 확대 보기`:"확대",children:[Z&&!x&&l.jsx("img",{src:Z.src,alt:Z.alt,className:"pdp-stage-img",onError:()=>j(!0),loading:"eager"}),S&&!N&&l.jsx("img",{src:S.src,alt:S.alt,className:"pdp-before-img",onError:()=>U(!0),loading:"lazy"}),l.jsxs("span",{className:"pdp-counter",children:[L(m+1)," / ",L(V)]})]}),l.jsxs("div",{className:"pdp-main-foot",children:[l.jsx("div",{className:"pdp-dots","aria-hidden":"true",children:d.map((q,Y)=>l.jsx("i",{className:Y===m?"on":""},q.src))}),l.jsxs("button",{type:"button",onClick:c,className:"pdp-share","aria-label":"공유하기",children:[l.jsx("i",{className:"ri-share-line"}),"공유"]})]})]})]}),l.jsxs("div",{className:"pdp-info",children:[l.jsxs("h1",{className:"pdp-title",children:[i.apartment,i.area?` ${i.area}평`:""," — ",i.space," 줄눈시공"]}),l.jsxs("div",{className:"pdp-rows",children:[l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"위치"}),l.jsxs("span",{className:"v",children:[H," ",i.apartment]})]}),l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"평형"}),l.jsx("span",{className:"v",children:i.area?`${i.area}평${i.areaSqm?` / ${i.areaSqm}㎡`:""}`:"확인 중"})]}),l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"공간·자재"}),l.jsx("span",{className:"v",children:[{space:i.space,spaceDetail:i.spaceDetail,material:i.material,materialDetail:i.materialDetail},...i.extraSpaces??[]].map((q,Y)=>l.jsxs("span",{children:[q.space,q.spaceDetail?` (${q.spaceDetail})`:""," ·"," ",l.jsxs("b",{children:[q.material,q.materialDetail?` ${q.materialDetail}`:""]})]},Y))})]}),l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"시공 기간"}),l.jsx("span",{className:"v",children:i.duration})]}),l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"시공일자"}),l.jsx("span",{className:"v",children:i.date.replace(/-/g,".")})]}),l.jsxs("div",{className:"pdp-row",children:[l.jsx("span",{className:"k",children:"보증"}),l.jsxs("span",{className:"v",children:["시공 후 ",i.asPeriod," 무상 A/S"]})]})]}),l.jsxs("div",{className:"pdp-cta-block",children:[l.jsxs("a",{href:`tel:${di}`,onClick:()=>Je.phoneClick("info_cta"),className:"pdp-cta-btn pdp-cta-primary",children:[l.jsx("i",{className:"ri-phone-line"})," 전화 상담"]}),l.jsxs(pe,{to:"/#calc",className:"pdp-cta-btn pdp-cta-dark",children:[l.jsx("i",{className:"ri-edit-line"})," 무료 견적 받기"]})]})]})]}),l.jsx("style",{children:xy})]})}function $s({eyebrow:i,title:o,accent:c=!1}){return l.jsxs("div",{className:"mb-8 md:mb-10",children:[l.jsxs("span",{className:`inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] uppercase ${c?"text-[var(--accent)]":"text-[var(--muted-2)]"}`,children:[l.jsx("span",{className:`inline-block w-1.5 h-1.5 ${c?"bg-[var(--accent)]":"bg-[var(--muted-2)]"}`}),i]}),l.jsx("h2",{className:"text-[clamp(24px,2.8vw,34px)] text-[var(--ink)] mt-3 leading-[1.25] tracking-[-0.015em] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:500},children:o})]})}function Zm({image:i,label:o,accent:c=!1,dark:d=!1,onClick:p}){const[m,f]=v.useState(!1);return l.jsxs("button",{onClick:p,className:"relative aspect-[4/3] overflow-hidden border border-[var(--line)] bg-[var(--bg-2)] cursor-zoom-in group","aria-label":`${i.alt} 확대 보기`,children:[m?l.jsx($o,{dark:d,corner:`${o.toUpperCase()} · 1200×900`,label:i.alt}):l.jsx("img",{src:i.src,alt:i.alt,onError:()=>f(!0),className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",loading:"lazy"}),l.jsx("span",{className:`absolute top-3 left-3 text-[10.5px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 rounded-[2px] ${c?"bg-[var(--accent)] text-white":"bg-white/95 text-[var(--ink)]"}`,children:o})]})}const xy=`
/* container/crumb는 글로벌(src/index.css) 처리 */

.pdp{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:48px;align-items:start}
@media (max-width:900px){ .pdp{grid-template-columns:1fr;gap:30px} }

.pdp-gallery{display:flex;gap:14px;position:sticky;top:90px}
.pdp-thumbs{display:flex;flex-direction:column;gap:10px;flex:0 0 70px}
.pdp-thumb{padding:0;border:1px solid var(--line);background:var(--bg-2);cursor:pointer;
  aspect-ratio:1/1;position:relative;overflow:hidden;transition:border-color .2s}
.pdp-thumb::before{content:"";position:absolute;inset:0;z-index:0;
  background:repeating-linear-gradient(135deg,transparent 0 8px,rgba(28,25,22,.03) 8px 16px);pointer-events:none}
.pdp-thumb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;display:block}
.pdp-thumb.is-active{border-color:var(--ink)}
.pdp-thumb .sq{position:absolute;left:5px;top:5px;width:5px;height:5px;background:var(--accent);opacity:0;transition:opacity .2s;display:inline-block;z-index:2}
.pdp-thumb.is-active .sq{opacity:1}

/* Mobile: 메인 위 / 썸네일 아래 + 가로 스크롤 */
@media (max-width:900px){
  .pdp-gallery{flex-direction:column-reverse;position:static;gap:12px}
  .pdp-thumbs{flex-direction:row;flex:0 0 auto;gap:8px;
    overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;
    scroll-snap-type:x mandatory;padding-bottom:2px}
  .pdp-thumb{flex:0 0 72px;scroll-snap-align:start}
}
@media (max-width:560px){
  .pdp-thumb{flex-basis:64px}
}

.pdp-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px}
.pdp-main .stage{position:relative;aspect-ratio:1/1;overflow:hidden;background:var(--bg-2);
  border:1px solid var(--line);padding:0;cursor:zoom-in;width:100%}
.pdp-main .stage::before{content:"";position:absolute;inset:0;z-index:0;
  background:repeating-linear-gradient(135deg,transparent 0 14px,rgba(28,25,22,.022) 14px 28px);pointer-events:none}
.pdp-main .stage::after{content:"";position:absolute;inset:0;z-index:0;
  background:radial-gradient(120% 80% at 50% 100%, rgba(28,25,22,.07), transparent 60%);pointer-events:none}
.pdp-stage-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;display:block}
.pdp-before-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;display:block;
  opacity:0;transition:opacity .45s ease;pointer-events:none}
.pdp-main.show-before .pdp-before-img,
.pdp-main:hover .pdp-before-img{opacity:1}
.pdp-stage-label{position:absolute;left:18px;bottom:16px;z-index:3;display:flex;align-items:center;gap:10px;
  pointer-events:none;transition:opacity .3s ease;
  font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:10.5px;letter-spacing:.12em;
  text-transform:uppercase;color:var(--muted-2)}
.pdp-stage-label .sq{width:6px;height:6px;background:var(--accent);display:inline-block}
.pdp-main:hover .pdp-stage-label[data-pdp="main-label"]{opacity:0}
.pdp-stage-label.pdp-before-label{opacity:0}
.pdp-main.show-before .pdp-stage-label.pdp-before-label,
.pdp-main:hover .pdp-stage-label.pdp-before-label{opacity:1}
.pdp-counter{position:absolute;right:16px;bottom:14px;z-index:3;pointer-events:none;
  font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:9.5px;letter-spacing:.1em;color:var(--muted-2)}

.pdp-main-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.pdp-dots{display:flex;gap:7px;align-items:center}
.pdp-dots i{width:7px;height:7px;border-radius:999px;background:var(--line-strong);display:block;transition:all .25s}
.pdp-dots i.on{background:var(--ink);width:20px}
.pdp-share{border:0;background:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;
  font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:12px;color:var(--muted);transition:color .2s;padding:4px 0}
.pdp-share:hover{color:var(--ink)}

.pdp-info{display:flex;flex-direction:column}
.pdp-title{font-family:'Noto Serif KR',serif;font-size:clamp(21px,2.1vw,27px);font-weight:500;line-height:1.36;letter-spacing:-.01em;margin-top:10px;color:var(--ink);word-break:keep-all}

.pdp-rows{margin-top:26px;border:1px solid var(--line)}
.pdp-row{display:flex;gap:16px;padding:14px 18px;border-top:1px solid var(--line);font-size:13.5px}
.pdp-row:first-child{border-top:0}
.pdp-row .k{flex:0 0 84px;color:var(--muted-2);font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:12px;letter-spacing:.02em;padding-top:1px}
.pdp-row .v{color:var(--ink-2);line-height:1.5;display:flex;flex-direction:column;gap:5px}
.pdp-row .v b{font-weight:600;color:var(--accent-deep)}

.pdp-cta-block{display:flex;flex-direction:column;gap:8px;margin-top:20px}
.pdp-cta-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;border-radius:2px;
  font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;
  transition:background .2s, color .2s, border-color .2s}
.pdp-cta-primary{background:var(--accent);color:#fff}
.pdp-cta-primary:hover{background:var(--accent-deep)}
.pdp-cta-ghost{background:transparent;border:1px solid var(--line-strong);color:var(--ink)}
.pdp-cta-ghost:hover{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.pdp-cta-dark{background:var(--ink);color:var(--paper)}
.pdp-cta-dark:hover{background:var(--accent-deep)}
`,Km={케라폭시:0,폴리우레아:1,실리콘:2},gy={케라폭시:"kerafoxy",폴리우레아:"polyurea",실리콘:"silicone"};function by(i){const o=i.trim(),c=o.match(/^(\d+번)\s*(.*)$/);return c?{code:c[1],name:c[2].trim()}:{code:o,name:""}}function vy(i){const o=c=>"date"in c&&c.date?c.date:c.createdAt.slice(0,10);return[...i].sort((c,d)=>o(d).localeCompare(o(c))||c.slug.localeCompare(d.slug))}function yy(i){const o=new Map;for(const p of i){const m=p.materialDetail?.trim();if(!m)continue;const{code:f,name:b}=by(m),g=`${p.material}|${f}`,x=o.get(g)??{material:p.material,code:f,names:new Set,items:[]};b&&x.names.add(b),x.items.push(p),o.set(g,x)}const c=[...o.values()].map(p=>{const m=p.code.match(/^(\d+)번$/);return{bucket:p,names:[...p.names],spaces:lr.filter(f=>p.items.some(b=>b.space===f)),numValue:m?Number(m[1]):Number.POSITIVE_INFINITY}});c.sort((p,m)=>{const f=Km[p.bucket.material],b=Km[m.bucket.material];return f!==b?f-b:m.bucket.items.length!==p.bucket.items.length?m.bucket.items.length-p.bucket.items.length:p.numValue!==m.numValue?p.numValue-m.numValue:p.bucket.code.localeCompare(m.bucket.code,"ko")});const d={};return c.map(({bucket:p,names:m,spaces:f,numValue:b})=>{let g;if(p.material==="케라폭시"&&Number.isFinite(b))g=`color-${b}`;else{const x=d[p.material]=(d[p.material]??0)+1;g=`color-${gy[p.material]}-${x}`}return{id:g,material:p.material,code:p.code,subtitle:m.join(" · "),names:m,count:p.items.length,spaces:f,items:vy(p.items)}})}const tn=yy(ln),Go=tn.filter(i=>i.material==="케라폭시"),Qm=tn.filter(i=>i.material!=="케라폭시"),jy=tn.flatMap(i=>i.items),Ny=jy.length,Xm=lr.filter(i=>tn.some(o=>o.spaces.includes(i))),ky=[{k:"촬영 환경에 따라 발색이 다르게 보일 수 있습니다",v:"아래 사진은 실제 시공 완료 현장을 촬영한 것이지만, 조명과 촬영 각도, 타일의 광택·질감, 화면 설정에 따라 보이는 색이 달라질 수 있습니다."},{k:"현장 실물 색상 샘플로 대조하세요",v:"같은 색상번호라도 타일 색과 공간의 조명에 따라 체감이 달라지므로, 시공 전 현장 실물 색상 샘플로 확인하시길 권장합니다."},{k:"색상번호와 시공 공간을 함께 확인하세요",v:"이 도감은 디테일라인 실제 시공 기록의 자재·색상번호·공간 정보만으로 정리했습니다. 케라폭시는 시공 후 5년, 폴리우레아는 1년 무상 A/S 기준입니다."}];function wy(){xt(),v.useEffect(()=>{window.scrollTo(0,0)},[]),v.useEffect(()=>{const o="/colors",c=ea[o],d=`${ae}${o}`,p=`${d}#itemlist`,m=`${d}#breadcrumb`,f=_e("colors-collection-jsonld",Sh({url:d,name:c.title,description:c.description,itemListId:p,breadcrumbId:m})),b=_e("colors-breadcrumb-jsonld",{"@id":m,...Zt([{name:"홈",url:`${ae}/`},{name:"색상 도감",url:d}])}),g=_e("colors-itemlist-jsonld",Eh({id:p,name:"케라폭시 줄눈 색상번호 실사 도감",url:d,items:tn.flatMap(x=>x.items.map(j=>{const{main:N}=id(j);return{name:`${j.apartment} ${j.space}${j.spaceDetail?` ${j.spaceDetail}`:""} ${j.material} ${j.materialDetail} 줄눈시공`.replace(/\s+/g," ").trim(),url:`${ae}/portfolio/${j.slug}`,image:N?`${ae}${N.src}`:void 0,region:j.region,district:j.district||void 0,material:`${j.material} ${j.materialDetail??""}`.trim(),description:"description"in j?j.description:void 0}}))}));return()=>{f(),b(),g()}},[]);const i=Go.map(o=>o.code).join(" · ");return l.jsxs("div",{className:"page min-h-screen bg-[var(--bg)]",children:[l.jsx(mt,{}),l.jsxs("header",{className:"hero","data-screen-label":"Hero",children:[l.jsx("div",{className:"hero-bg","aria-hidden":"true"}),l.jsxs("div",{className:"hero-inner",children:[l.jsx("div",{className:"hero-eyebrow hero-eyebrow-light",children:"Color Catalog"}),l.jsx("h1",{className:"hero-title",children:"케라폭시 줄눈 색상번호 실사 도감"}),l.jsxs("p",{className:"hero-lede",children:["디테일라인이 실제 시공을 마친 현장 사진으로 케라폭시 줄눈 색상번호별 발색을 비교해 보세요.",l.jsx("br",{}),"실제 시공에 사용된 ",i," 등 색상번호별 사례를 모았습니다."]}),l.jsxs("ul",{className:"hero-meta",children:[l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:"색상번호"}),l.jsxs("span",{className:"hero-meta-v",children:[Go.length,"종 ",l.jsx("small",{children:"케라폭시 기준"})]})]}),l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:"실사 사례"}),l.jsxs("span",{className:"hero-meta-v",children:[Ny,"건 ",l.jsx("small",{children:"실제 시공 완료"})]})]}),l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:"시공 공간"}),l.jsxs("span",{className:"hero-meta-v",children:[Xm.length,"종 ",l.jsx("small",{children:Xm.join(" · ")})]})]}),l.jsxs("li",{children:[l.jsx("span",{className:"hero-meta-k",children:"A/S"}),l.jsxs("span",{className:"hero-meta-v",children:["5년 · 1년 ",l.jsx("small",{children:"케라폭시 · 폴리우레아"})]})]})]})]})]}),l.jsx("nav",{className:"crumb","aria-label":"현재 위치",children:l.jsxs("div",{className:"container crumb-inner",children:[l.jsx(pe,{to:"/",className:"crumb-item",children:"홈"}),l.jsx("span",{className:"crumb-sep",children:"/"}),l.jsx("span",{className:"crumb-here",children:"색상 도감"})]})}),l.jsx("section",{id:"color-jump",className:"border-b border-[var(--line)] bg-[var(--paper)]",children:l.jsx("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto py-5",children:l.jsxs("nav",{"aria-label":"색상번호 빠른 이동",className:"flex flex-wrap items-center gap-2",children:[l.jsx("span",{className:"mr-1 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--muted-2)]",children:"Jump to"}),l.jsx("a",{href:"#colors-list",className:"inline-flex h-9 items-center rounded-full border border-[var(--ink)] bg-[var(--ink)] px-4 text-[13px] text-[var(--paper)] transition-colors hover:border-[var(--accent-deep)] hover:bg-[var(--accent-deep)]",children:"전체"}),tn.map(o=>l.jsx("a",{href:`#${o.id}`,className:"inline-flex h-9 items-center rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--bg-2)]",children:o.material==="케라폭시"?o.code:`${o.material} ${o.code}`},o.id))]})})}),l.jsx("main",{className:"pb-24",children:l.jsxs("div",{id:"colors-list",className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto scroll-mt-[110px] md:scroll-mt-[130px]",children:[l.jsxs("div",{className:"pt-12 md:pt-16",children:[l.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 border-b border-[var(--line)]",children:[l.jsxs("div",{children:[l.jsx("div",{className:"eyebrow",children:"Kerafoxy · Color Code"}),l.jsx("h2",{className:"mt-3 mb-0 text-[clamp(28px,3.4vw,44px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:400},children:"케라폭시 색상번호별 실사 사례"})]}),l.jsx("p",{className:"m-0 max-w-[48ch] text-[14.5px] leading-[1.75] text-[var(--muted)] break-keep",children:"실제 시공 완료 사진과 시공 기록을 기준으로 색상번호별 사례를 모았습니다. 위 색상번호를 누르면 해당 사례 위치로 바로 이동합니다."})]}),Go.map(o=>l.jsx($m,{group:o},o.id))]}),Qm.length>0&&l.jsxs("div",{className:"mt-6 pt-12 md:pt-16 border-t-2 border-[var(--line-strong)]",children:[l.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 border-b border-[var(--line)]",children:[l.jsxs("div",{children:[l.jsx("div",{className:"eyebrow",children:"Polyurea · Silicone"}),l.jsx("h2",{className:"mt-3 mb-0 text-[clamp(28px,3.4vw,44px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:400},children:"폴리우레아 · 실리콘 색상"})]}),l.jsx("p",{className:"m-0 max-w-[48ch] text-[14.5px] leading-[1.75] text-[var(--muted)] break-keep",children:"색상번호가 아닌 색상명으로 기록된 폴리우레아·실리콘 시공 사례입니다."})]}),Qm.map(o=>l.jsx($m,{group:o},o.id))]})]})}),l.jsx("section",{className:"border-t border-[var(--line)] bg-[var(--paper)] py-14 md:py-16","data-screen-label":"Color Tips",children:l.jsxs("div",{className:"px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto",children:[l.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-16",children:[l.jsxs("div",{children:[l.jsx("div",{className:"eyebrow",children:"Before You Choose"}),l.jsx("h2",{className:"mt-3 mb-0 text-[clamp(26px,3vw,38px)] leading-[1.3] tracking-[-0.015em] text-[var(--ink)] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:400},children:"색상 선택 팁"}),l.jsx("p",{className:"mt-4 mb-0 text-[14px] leading-[1.8] text-[var(--muted)] break-keep",children:"색상번호별 실제 시공 사례를 비교하실 때 아래 내용을 함께 확인해 주세요."})]}),l.jsx("ol",{className:"list-none p-0 m-0 space-y-5",children:ky.map((o,c)=>l.jsxs("li",{className:"flex gap-4 border-b border-[var(--line)] pb-5 last:border-b-0 last:pb-0",children:[l.jsxs("span",{className:"shrink-0 text-[18px] leading-[1.5] text-[var(--accent)]",style:{fontFamily:"'Noto Serif KR', serif",fontStyle:"italic"},"aria-hidden":"true",children:["0",c+1]}),l.jsxs("div",{children:[l.jsx("p",{className:"m-0 text-[15px] font-medium text-[var(--ink)] break-keep",children:o.k}),l.jsx("p",{className:"mt-1.5 mb-0 text-[14px] leading-[1.8] text-[var(--muted)] break-keep",children:o.v})]})]},o.k))})]}),l.jsxs("div",{className:"mt-10 pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]",children:[l.jsxs(pe,{to:"/info/kerafoxy-product",className:"inline-flex items-center gap-1.5 text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors",children:["케라폭시 제품 라인업 · 색상 가이드 ",l.jsx("span",{"aria-hidden":"true",children:"→"})]}),l.jsxs(pe,{to:"/portfolio",className:"inline-flex items-center gap-1.5 text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors",children:["전체 시공 사례 보기 ",l.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]})}),l.jsx("section",{className:"cta-band","data-screen-label":"CTA Band",children:l.jsxs("div",{className:"container cta-row",children:[l.jsxs("div",{className:"cta-text",children:[l.jsxs("h3",{className:"cta-title",children:["어떤 색상번호가 우리 집 타일과 ",l.jsx("em",{children:"잘 어울릴지"})," 고민되신다면?"]}),l.jsx("p",{className:"cta-sub",children:"공간 사진 한 장만 보내주시면 실제 시공 사례를 바탕으로 어울리는 색상번호를 안내해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담."})]}),l.jsxs("div",{className:"cta-actions",children:[l.jsxs(pe,{to:"/#calc",className:"btn btn-primary",children:["무료 견적 받기 ",l.jsx("span",{className:"btn-arr",children:"→"})]}),l.jsxs("a",{href:`tel:${di}`,onClick:()=>Je.phoneClick("info_cta"),className:"btn btn-ghost",children:["전화 상담 ",di]})]})]})}),l.jsx(mi,{}),l.jsx(ht,{})]})}function $m({group:i}){return l.jsxs("section",{id:i.id,"aria-labelledby":`${i.id}-title`,className:"scroll-mt-[120px] md:scroll-mt-[140px] py-12 md:py-14 border-b border-[var(--line)] last:border-b-0",children:[l.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-8",children:[l.jsxs("div",{children:[l.jsx("div",{className:"eyebrow",children:i.material}),l.jsxs("h3",{id:`${i.id}-title`,className:"mt-2 mb-0 text-[clamp(26px,3vw,40px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep",style:{fontFamily:"'Noto Serif KR', serif",fontWeight:400},children:[i.material," ",i.code,i.subtitle&&l.jsx("span",{className:"ml-2.5 text-[0.52em] tracking-[0.01em] text-[var(--muted)]",children:i.subtitle})]}),l.jsxs("p",{className:"mt-2.5 mb-0 text-[13px] text-[var(--muted)]",children:["실제 시공 ",l.jsxs("strong",{className:"font-medium text-[var(--ink)]",children:[i.count,"건"]})]})]}),l.jsx("ul",{className:"flex flex-wrap gap-1.5 list-none p-0 m-0","aria-label":`${i.material} ${i.code} 시공 공간`,children:i.spaces.map(o=>l.jsx("li",{className:"px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] text-[12px] text-[var(--ink-2)]",children:o},o))})]}),l.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",children:i.items.map(o=>l.jsx(rd,{item:o},o.slug))})]})}const Sy=[{title:"1. 개인정보의 처리 목적",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:'디테일라인(이하 "회사")은 다음의 목적을 위하여 개인정보를 처리하며, 다음의 목적 이외의 용도로는 이용하지 않습니다.'}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsx("li",{children:"견적 상담 및 방문 일정 조율"}),l.jsx("li",{children:"시공 서비스 안내, 견적 회신, 후속 응대"}),l.jsx("li",{children:"본인 확인 및 부정 이용 방지"})]})]})},{title:"2. 수집하는 개인정보 항목",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"회사는 무료 견적 상담 신청 시 다음의 개인정보를 수집합니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsxs("li",{children:[l.jsx("strong",{children:"필수 항목"}),": 이름, 연락처(휴대전화), 시공 위치(주소), 희망 시공 일정, 시공 공간(현관/화장실/베란다 등)"]}),l.jsxs("li",{children:[l.jsx("strong",{children:"선택 항목"}),": 이메일, 상세 시공 내역(요청 사항)"]}),l.jsxs("li",{children:[l.jsx("strong",{children:"자동 수집"}),": 접속 일시(상담 신청 시각)"]})]})]})},{title:"3. 개인정보의 보유 및 이용 기간",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"수집된 개인정보는 상담 완료 후 즉시 폐기하는 것을 원칙으로 합니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsx("li",{children:"상담 완료(견적 회신 또는 거절 의사 확인) 후 지체 없이 파기"}),l.jsx("li",{children:"다만, 시공 계약이 체결된 경우에는 「전자상거래 등에서의 소비자보호에 관한 법률」 등 관계 법령에 따라 거래 기록을 5년간 보관할 수 있습니다."})]})]})},{title:"4. 개인정보의 제3자 제공 및 처리 위탁",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"회사는 정보주체의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 다만, 견적 신청서 접수 처리를 위해 다음의 클라우드 서비스를 이용합니다."}),l.jsx("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:l.jsxs("li",{children:[l.jsx("strong",{children:"Google LLC (Google Workspace · Apps Script)"})," — 견적 신청 데이터 저장 및 처리. 데이터 처리 위치: 미국"]})}),l.jsx("p",{className:"mt-3 text-[var(--muted)] text-sm",children:"위 위탁업체는 Google이 제공하는 표준 데이터 보호 약관에 따라 운영되며, 회사는 위탁 처리 과정을 정기적으로 점검합니다."})]})},{title:"5. 개인정보의 파기 절차 및 방법",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"회사는 보유 기간이 경과하거나 처리 목적이 달성된 개인정보를 다음의 절차와 방법에 따라 지체 없이 파기합니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsxs("li",{children:[l.jsx("strong",{children:"파기 절차"}),": 상담 완료 시점에 자동/수동으로 식별, 즉시 파기 처리"]}),l.jsxs("li",{children:[l.jsx("strong",{children:"전자적 파일"}),": 복원이 불가능한 방법으로 영구 삭제"]}),l.jsxs("li",{children:[l.jsx("strong",{children:"출력물"}),": 분쇄 또는 소각"]})]})]})},{title:"6. 정보주체의 권리·의무 및 행사 방법",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"정보주체는 회사에 대해 언제든지 다음의 권리를 행사할 수 있습니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsx("li",{children:"개인정보 열람 요구"}),l.jsx("li",{children:"오류 등이 있을 경우 정정 요구"}),l.jsx("li",{children:"삭제 요구"}),l.jsx("li",{children:"처리 정지 요구"})]}),l.jsx("p",{className:"mt-3",children:"위 권리 행사는 아래 연락처를 통해 요청하실 수 있으며, 회사는 지체 없이 조치합니다."})]})},{title:"7. 개인정보의 안전성 확보 조치",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"회사는 개인정보 보호를 위해 다음의 조치를 취하고 있습니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsx("li",{children:"관리적 조치: 개인정보 취급자 최소화, 정기 점검"}),l.jsx("li",{children:"기술적 조치: 전송 구간 HTTPS 암호화, 접근 권한 통제"}),l.jsx("li",{children:"물리적 조치: 자료 보관 장소 출입 통제"})]})]})},{title:"8. 개인정보 보호 책임자",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만 처리 및 피해 구제 등을 위하여 아래와 같이 개인정보 보호 책임자를 지정하고 있습니다."}),l.jsxs("div",{className:"mt-3 p-4 bg-[var(--bg)] rounded-sm text-sm space-y-1",children:[l.jsxs("p",{children:[l.jsx("strong",{children:"상호"}),": 디테일라인"]}),l.jsxs("p",{children:[l.jsx("strong",{children:"사업자등록번호"}),": 609-33-19473"]}),l.jsxs("p",{children:[l.jsx("strong",{children:"주소"}),": 서울 서초구 본마을4길 11 1층 104호"]}),l.jsxs("p",{children:[l.jsx("strong",{children:"연락처"}),": 010-8005-6674"]})]})]})},{title:"9. 권익 침해 구제 방법",body:l.jsxs(l.Fragment,{children:[l.jsx("p",{children:"개인정보 침해로 인한 구제가 필요한 경우 아래 기관에 문의하실 수 있습니다."}),l.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-1",children:[l.jsx("li",{children:"개인정보분쟁조정위원회: 1833-6972 (privacy.go.kr)"}),l.jsx("li",{children:"개인정보침해신고센터: 118 (privacy.kisa.or.kr)"}),l.jsx("li",{children:"대검찰청 사이버수사과: 1301 (spo.go.kr)"}),l.jsx("li",{children:"경찰청 사이버수사국: 182 (ecrm.cyber.go.kr)"})]})]})},{title:"10. 개인정보 처리방침의 변경",body:l.jsx(l.Fragment,{children:l.jsx("p",{children:"이 개인정보 처리방침은 2026년 4월 29일부터 적용됩니다. 법령·정책 또는 보안 기술의 변경에 따라 내용이 추가, 삭제 및 수정될 경우 시행 7일 전부터 본 페이지를 통해 공지합니다."})})}];function Ey(){return xt(),v.useEffect(()=>{window.scrollTo({top:0,behavior:"instant"})},[]),l.jsxs("div",{className:"min-h-screen bg-[var(--paper)]",children:[l.jsx(mt,{}),l.jsx("main",{className:"pt-28 pb-20 px-6 md:px-12 lg:px-20",children:l.jsxs("div",{className:"max-w-3xl mx-auto",children:[l.jsxs("div",{className:"mb-10",children:[l.jsx("span",{className:"text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase",children:"Privacy Policy"}),l.jsx("h1",{className:"text-4xl md:text-5xl font-black text-[var(--ink)] mt-2",children:"개인정보 처리방침"}),l.jsx("p",{className:"text-[var(--muted)] mt-3 text-sm",children:"시행일: 2026년 4월 29일"})]}),l.jsx("p",{className:"text-[var(--muted)] leading-relaxed mb-12",children:'디테일라인(이하 "회사")은 「개인정보 보호법」 제30조에 따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보 처리방침을 수립·공개합니다.'}),l.jsx("div",{className:"space-y-10",children:Sy.map(i=>l.jsxs("section",{children:[l.jsx("h2",{className:"text-xl md:text-2xl font-bold text-[var(--ink)] mb-3",children:i.title}),l.jsx("div",{className:"text-[var(--muted)] leading-relaxed text-sm md:text-base",children:i.body})]},i.title))}),l.jsx("div",{className:"mt-16 pt-8 border-t border-[var(--line)] text-center",children:l.jsxs(pe,{to:"/",className:"inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors",children:[l.jsx("i",{className:"ri-arrow-left-line"}),"홈으로 돌아가기"]})})]})}),l.jsx(ht,{})]})}const Ay=[{path:"/",element:l.jsx(r1,{})},{path:"/privacy",element:l.jsx(Ey,{})},{path:"/info/kerafoxy",element:l.jsx(x1,{})},{path:"/info/kerafoxy-price",element:l.jsx(S1,{})},{path:"/info/kerafoxy-product",element:l.jsx(O1,{})},{path:"/info/comparison",element:l.jsx(L1,{})},{path:"/info/why-grout",element:l.jsx(Q1,{})},{path:"/info/polyurea",element:l.jsx(ey,{})},{path:"/info/move-in-order",element:l.jsx(ry,{})},{path:"/portfolio",element:l.jsx(oy,{})},{path:"/portfolio/:slug",element:l.jsx(uy,{})},{path:"/colors",element:l.jsx(wy,{})},{path:"*",element:l.jsx(Wb,{})}];let _h;new Promise(i=>{_h=i});function Ty(){const i=lb(Ay),o=Vt();return v.useEffect(()=>{window.REACT_APP_NAVIGATE=o,_h(window.REACT_APP_NAVIGATE)}),i}function zy(){return l.jsx(Yb,{basename:"/",children:l.jsx(Ty,{})})}let Uh=-1;const nn=i=>{addEventListener("pageshow",o=>{o.persisted&&(Uh=o.timeStamp,i(o))},!0)},Pt=(i,o,c,d)=>{let p,m;return f=>{o.value>=0&&(f||d)&&(m=o.value-(p??0),(m||p===void 0)&&(p=o.value,o.delta=m,o.rating=((b,g)=>b>g[1]?"poor":b>g[0]?"needs-improvement":"good")(o.value,c),i(o)))}},cd=i=>{requestAnimationFrame(()=>requestAnimationFrame(i))},od=()=>{const i=performance.getEntriesByType("navigation")[0];if(i&&i.responseStart>0&&i.responseStart<performance.now())return i},hi=()=>od()?.activationStart??0,Ft=(i,o=-1)=>{const c=od();let d="navigate";return Uh>=0?d="back-forward-cache":c&&(document.prerendering||hi()>0?d="prerender":document.wasDiscarded?d="restore":c.type&&(d=c.type.replace(/_/g,"-"))),{name:i,value:o,rating:"good",delta:0,entries:[],id:`v5-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,navigationType:d}},qo=new WeakMap;function dd(i,o){return qo.get(i)||qo.set(i,new o),qo.get(i)}class Cy{t;i=0;o=[];h(o){if(o.hadRecentInput)return;const c=this.o[0],d=this.o.at(-1);this.i&&c&&d&&o.startTime-d.startTime<1e3&&o.startTime-c.startTime<5e3?(this.i+=o.value,this.o.push(o)):(this.i=o.value,this.o=[o]),this.t?.(o)}}const xi=(i,o,c={})=>{try{if(PerformanceObserver.supportedEntryTypes.includes(i)){const d=new PerformanceObserver(p=>{queueMicrotask(()=>{o(p.getEntries())})});return d.observe({type:i,buffered:!0,...c}),d}}catch{}},ud=i=>{let o=!1;return()=>{o||(i(),o=!0)}};let en=-1;const Bh=new Set,Jm=()=>document.visibilityState!=="hidden"||document.prerendering?1/0:0,Jo=i=>{if(document.visibilityState==="hidden"){if(i.type==="visibilitychange")for(const o of Bh)o();isFinite(en)||(en=i.type==="visibilitychange"?i.timeStamp:0,removeEventListener("prerenderingchange",Jo,!0))}},nr=()=>{if(en<0){const i=hi();en=(document.prerendering?void 0:globalThis.performance.getEntriesByType("visibility-state").find(c=>c.name==="hidden"&&c.startTime>=i)?.startTime)??Jm(),addEventListener("visibilitychange",Jo,!0),addEventListener("prerenderingchange",Jo,!0),nn(()=>{setTimeout(()=>{en=Jm()})})}return{get firstHiddenTime(){return en},onHidden(i){Bh.add(i)}}},ir=i=>{document.prerendering?addEventListener("prerenderingchange",i,!0):i()},Wm=[1800,3e3],Lh=(i,o={})=>{ir(()=>{const c=nr();let d,p=Ft("FCP");const m=xi("paint",f=>{for(const b of f)b.name==="first-contentful-paint"&&(m.disconnect(),b.startTime<c.firstHiddenTime&&(p.value=Math.max(b.startTime-hi(),0),p.entries.push(b),d(!0)))});m&&(d=Pt(i,p,Wm,o.reportAllChanges),nn(f=>{p=Ft("FCP"),d=Pt(i,p,Wm,o.reportAllChanges),cd(()=>{p.value=performance.now()-f.timeStamp,d(!0)})}))})},Pm=[.1,.25],Ry=(i,o={})=>{const c=nr();Lh(ud(()=>{let d,p=Ft("CLS",0);const m=dd(o,Cy),f=g=>{for(const x of g)m.h(x);m.i>p.value&&(p.value=m.i,p.entries=m.o,d())},b=xi("layout-shift",f);b&&(d=Pt(i,p,Pm,o.reportAllChanges),c.onHidden(()=>{f(b.takeRecords()),d(!0)}),nn(()=>{m.i=0,p=Ft("CLS",0),d=Pt(i,p,Pm,o.reportAllChanges),cd(d)}),setTimeout(d))}))};let Hh=0,Vo=1/0,Zs=0;const Dy=i=>{for(const o of i)o.interactionId&&(Vo=Math.min(Vo,o.interactionId),Zs=Math.max(Zs,o.interactionId),Hh=Zs?(Zs-Vo)/7+1:0)};let Wo;const Fm=()=>Wo?Hh:performance.interactionCount??0,My=()=>{"interactionCount"in performance||Wo||(Wo=xi("event",Dy,{durationThreshold:0}))};let Im=0;class Oy{l=[];u=new Map;m;p;v(){Im=Fm(),this.l.length=0,this.u.clear()}T(){const o=Math.min(this.l.length-1,Math.floor((Fm()-Im)/50));return this.l[o]}h(o){if(this.m?.(o),!o.interactionId&&o.entryType!=="first-input")return;const c=this.l.at(-1);let d=this.u.get(o.interactionId);if(d||this.l.length<10||o.duration>c.L){if(d?o.duration>d.L?(d.entries=[o],d.L=o.duration):o.duration===d.L&&o.startTime===d.entries[0].startTime&&d.entries.push(o):(d={id:o.interactionId,entries:[o],L:o.duration},this.u.set(d.id,d),this.l.push(d)),this.l.sort((p,m)=>m.L-p.L),this.l.length>10){const p=this.l.splice(10);for(const m of p)this.u.delete(m.id)}this.p?.(d)}}}const Yh=i=>{const o=globalThis.requestIdleCallback||setTimeout,c=globalThis.cancelIdleCallback||clearTimeout;if(document.visibilityState==="hidden")i();else{const d=ud(i);let p=-1;const m=()=>{c(p),d()};addEventListener("visibilitychange",m,{once:!0,capture:!0}),p=o(()=>{removeEventListener("visibilitychange",m,{capture:!0}),d()})}},eh=[200,500],_y=(i,o={})=>{if(!globalThis.PerformanceEventTiming||!("interactionId"in PerformanceEventTiming.prototype))return;const c=nr();ir(()=>{My();let d,p=Ft("INP");const m=dd(o,Oy),f=g=>{Yh(()=>{for(const j of g)m.h(j);const x=m.T();x&&x.L!==p.value&&(p.value=x.L,p.entries=x.entries,d())})},b=xi("event",f,{durationThreshold:o.durationThreshold??40});d=Pt(i,p,eh,o.reportAllChanges),b&&(b.observe({type:"first-input",buffered:!0}),c.onHidden(()=>{f(b.takeRecords()),d(!0)}),nn(()=>{m.v(),p=Ft("INP"),d=Pt(i,p,eh,o.reportAllChanges)}))})};class Uy{m;h(o){this.m?.(o)}}const th=[2500,4e3],By=(i,o={})=>{ir(()=>{const c=nr();let d,p=Ft("LCP");const m=dd(o,Uy),f=g=>{o.reportAllChanges||(g=g.slice(-1));for(const x of g)m.h(x),x.startTime<c.firstHiddenTime&&(p.value=Math.max(x.startTime-hi(),0),p.entries=[x],d())},b=xi("largest-contentful-paint",f);if(b){d=Pt(i,p,th,o.reportAllChanges);const g=ud(()=>{f(b.takeRecords()),b.disconnect(),d(!0)}),x=j=>{j.isTrusted&&(Yh(g),removeEventListener(j.type,x,{capture:!0}))};for(const j of["keydown","click","visibilitychange"])addEventListener(j,x,{capture:!0});nn(j=>{p=Ft("LCP"),d=Pt(i,p,th,o.reportAllChanges),cd(()=>{p.value=performance.now()-j.timeStamp,d(!0)})})}})},ah=[800,1800],Po=i=>{document.prerendering?ir(()=>Po(i)):document.readyState!=="complete"?addEventListener("load",()=>Po(i),!0):setTimeout(i)},Ly=(i,o={})=>{let c=Ft("TTFB"),d=Pt(i,c,ah,o.reportAllChanges);Po(()=>{const p=od();p&&(c.value=Math.max(p.responseStart-hi(),0),c.entries=[p],d(!0),nn(()=>{c=Ft("TTFB",0),d=Pt(i,c,ah,o.reportAllChanges),d(!0)}))})};function si(i){window.gtag?.("event",i.name,{metric_id:i.id,metric_value:i.value,metric_rating:i.rating,value:i.name==="CLS"?Math.round(i.value*1e3):Math.round(i.value),non_interaction:!0})}function Hy(){Ry(si),_y(si),By(si),Lh(si),Ly(si)}v0.createRoot(document.getElementById("root")).render(l.jsx(v.StrictMode,{children:l.jsx(zy,{})}));Hy();
