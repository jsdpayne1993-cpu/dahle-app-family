var zp=Object.defineProperty;var Dp=(e,t,n)=>{for(var a in t)zp(e,a,{get:t[a],set:n[a],enumerable:!0,configurable:!0})};var hn={};Dp(hn,{unstable_now:()=>$e,unstable_IdlePriority:()=>fl,unstable_ImmediatePriority:()=>dl,unstable_LowPriority:()=>hl,unstable_NormalPriority:()=>mn,unstable_Profiling:()=>mf,unstable_UserBlockingPriority:()=>ml,unstable_cancelCallback:()=>pl,unstable_forceFrameRate:()=>pf,unstable_getCurrentPriorityLevel:()=>gl,unstable_next:()=>gf,unstable_requestPaint:()=>vl,unstable_runWithPriority:()=>vf,unstable_scheduleCallback:()=>pn,unstable_shouldYield:()=>yl,unstable_wrapCallback:()=>yf},{unstable_now:(L1)=>$e=L1,unstable_IdlePriority:(L1)=>fl=L1,unstable_ImmediatePriority:(L1)=>dl=L1,unstable_LowPriority:(L1)=>hl=L1,unstable_NormalPriority:(L1)=>mn=L1,unstable_Profiling:(L1)=>mf=L1,unstable_UserBlockingPriority:(L1)=>ml=L1,unstable_cancelCallback:(L1)=>pl=L1,unstable_forceFrameRate:(L1)=>pf=L1,unstable_getCurrentPriorityLevel:(L1)=>gl=L1,unstable_next:(L1)=>gf=L1,unstable_requestPaint:(L1)=>vl=L1,unstable_runWithPriority:(L1)=>vf=L1,unstable_scheduleCallback:(L1)=>pn=L1,unstable_shouldYield:(L1)=>yl=L1,unstable_wrapCallback:(L1)=>yf=L1});var Le=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var Rp=class extends Le{#e;#t;#n;constructor(){super();this.#n=(e)=>{if(typeof window<"u"&&window.addEventListener){let t=()=>e();return window.addEventListener("visibilitychange",t,!1),()=>{window.removeEventListener("visibilitychange",t)}}return}}onSubscribe(){if(!this.#t)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#t?.(),this.#t=void 0}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e((t)=>{if(typeof t==="boolean")this.setFocused(t);else this.onFocus()})}setFocused(e){if(this.#e!==e)this.#e=e,this.onFocus()}onFocus(){let e=this.isFocused();this.listeners.forEach((t)=>{t(e)})}isFocused(){if(typeof this.#e==="boolean")return this.#e;return globalThis.document?.visibilityState!=="hidden"}},Gn=new Rp;var _p={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:(e)=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:(e)=>clearInterval(e)},Hp=class{#e=_p;#t=!1;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}},nt=new Hp;function ec(e){setTimeout(e,0)}var Yr=typeof window>"u"||"Deno"in globalThis;function J(){}function ac(e,t){return typeof e==="function"?e(t):e}function Ua(e){return typeof e==="number"&&e>=0&&e!==1/0}function Ji(e,t){return Math.max(e+(t||0)-Date.now(),0)}function We(e,t){return typeof e==="function"?e(t):e}function ge(e,t){return typeof e==="function"?e(t):e}function Wi(e,t){let{type:n="all",exact:a,fetchStatus:i,predicate:l,queryKey:r,stale:o}=e;if(r){if(a){if(t.queryHash!==Ba(r,t.options))return!1}else if(!sn(t.queryKey,r))return!1}if(n!=="all"){let s=t.isActive();if(n==="active"&&!s)return!1;if(n==="inactive"&&s)return!1}if(typeof o==="boolean"&&t.isStale()!==o)return!1;if(i&&i!==t.state.fetchStatus)return!1;if(l&&!l(t))return!1;return!0}function $i(e,t){let{exact:n,status:a,predicate:i,mutationKey:l}=e;if(l){if(!t.options.mutationKey)return!1;if(n){if(at(t.options.mutationKey)!==at(l))return!1}else if(!sn(t.options.mutationKey,l))return!1}if(a&&t.state.status!==a)return!1;if(i&&!i(t))return!1;return!0}function Ba(e,t){return(t?.queryKeyHashFn||at)(e)}function at(e){return JSON.stringify(e,(t,n)=>Qr(n)?Object.keys(n).sort().reduce((a,i)=>(a[i]=n[i],a),{}):n)}function sn(e,t){if(e===t)return!0;if(typeof e!==typeof t)return!1;if(e&&t&&typeof e==="object"&&typeof t==="object")return Object.keys(t).every((n)=>sn(e[n],t[n]));return!1}var Np=Object.prototype.hasOwnProperty;function jr(e,t,n=0){if(e===t)return e;if(n>500)return t;let a=tc(e)&&tc(t);if(!a&&!(Qr(e)&&Qr(t)))return t;let l=(a?e:Object.keys(e)).length,r=a?t:Object.keys(t),o=r.length,s=a?Array(o):{},u=0;for(let h=0;h<o;h++){let g=a?h:r[h],d=e[g],p=t[g];if(d===p){if(s[g]=d,a?h<l:Np.call(e,g))u++;continue}if(d===null||p===null||typeof d!=="object"||typeof p!=="object"){s[g]=p;continue}let b=jr(d,p,n+1);if(s[g]=b,b===d)u++}return l===o&&u===l?e:s}function qn(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(e[n]!==t[n])return!1;return!0}function tc(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function Qr(e){if(!nc(e))return!1;let t=e.constructor;if(t===void 0)return!0;let n=t.prototype;if(!nc(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(e)!==Object.prototype)return!1;return!0}function nc(e){return Object.prototype.toString.call(e)==="[object Object]"}function ic(e){return new Promise((t)=>{nt.setTimeout(t,e)})}function Ga(e,t,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(e,t);else if(n.structuralSharing!==!1)return jr(e,t);return t}function lc(e,t,n=0){let a=[...e,t];return n&&a.length>n?a.slice(1):a}function rc(e,t,n=0){let a=[t,...e];return n&&a.length>n?a.slice(0,-1):a}var Qn=Symbol();function Ii(e,t){if(!e.queryFn&&t?.initialPromise)return()=>t.initialPromise;if(!e.queryFn||e.queryFn===Qn)return()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));return e.queryFn}function Yn(e,t){if(typeof e==="function")return e(...t);return!!e}function oc(e,t,n){let a=!1,i;return Object.defineProperty(e,"signal",{enumerable:!0,get:()=>{if(i??=t(),a)return i;if(a=!0,i.aborted)n();else i.addEventListener("abort",n,{once:!0});return i}}),e}var it=(()=>{let e=()=>Yr;return{isServer(){return e()},setIsServer(t){e=t}}})();function qa(){let e,t,n=new Promise((i,l)=>{e=i,t=l});n.status="pending",n.catch(()=>{});function a(i){Object.assign(n,i),delete n.resolve,delete n.reject}return n.resolve=(i)=>{a({status:"fulfilled",value:i}),e(i)},n.reject=(i)=>{a({status:"rejected",reason:i}),t(i)},n}var sc=ec;function Lp(){let e=[],t=0,n=(o)=>{o()},a=(o)=>{o()},i=sc,l=(o)=>{if(t)e.push(o);else i(()=>{n(o)})},r=()=>{let o=e;if(e=[],o.length)i(()=>{a(()=>{o.forEach((s)=>{n(s)})})})};return{batch:(o)=>{let s;t++;try{s=o()}finally{if(t--,!t)r()}return s},batchCalls:(o)=>(...s)=>{l(()=>{o(...s)})},schedule:l,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{a=o},setScheduler:(o)=>{i=o}}}var U=Lp();var Up=class extends Le{#e=!0;#t;#n;constructor(){super();this.#n=(e)=>{if(typeof window<"u"&&window.addEventListener){let t=()=>e(!0),n=()=>e(!1);return window.addEventListener("online",t,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",t),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#t)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#t?.(),this.#t=void 0}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){if(this.#e!==e)this.#e=e,this.listeners.forEach((n)=>{n(e)})}isOnline(){return this.#e}},jn=new Up;function Bp(e){return Math.min(1000*2**e,30000)}function Xr(e){return(e??"online")==="online"?jn.isOnline():!0}var Pi=class extends Error{constructor(e){super("CancelledError");this.revert=e?.revert,this.silent=e?.silent}};function el(e){let t=!1,n=0,a,i=qa(),l=()=>i.status!=="pending",r=(S)=>{if(!l()){let k=new Pi(S);d(k),e.onCancel?.(k)}},o=()=>{t=!0},s=()=>{t=!1},u=()=>Gn.isFocused()&&(e.networkMode==="always"||jn.isOnline())&&e.canRun(),h=()=>Xr(e.networkMode)&&e.canRun(),g=(S)=>{if(!l())a?.(),i.resolve(S)},d=(S)=>{if(!l())a?.(),i.reject(S)},p=()=>new Promise((S)=>{a=(k)=>{if(l()||u())S(k)},e.onPause?.()}).then(()=>{if(a=void 0,!l())e.onContinue?.()}),b=()=>{if(l())return;let S,k=n===0?e.initialPromise:void 0;try{S=k??e.fn()}catch(f){S=Promise.reject(f)}Promise.resolve(S).then(g).catch((f)=>{if(l())return;let c=e.retry??(it.isServer()?0:3),m=e.retryDelay??Bp,v=typeof m==="function"?m(n,f):m,w=c===!0||typeof c==="number"&&n<c||typeof c==="function"&&c(n,f);if(t||!w){d(f);return}n++,e.onFail?.(n,f),ic(v).then(()=>u()?void 0:p()).then(()=>{if(t)d(f);else b()})})};return{promise:i,status:()=>i.status,cancel:r,continue:()=>(a?.(),i),cancelRetry:o,continueRetry:s,canStart:h,start:()=>{if(h())b();else p().then(b);return i}}}var tl=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Ua(this.gcTime))this.#e=nt.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(it.isServer()?1/0:300000))}clearGcTimeout(){if(this.#e!==void 0)nt.clearTimeout(this.#e),this.#e=void 0}};function cc(e){return{onFetch:(t,n)=>{let a=t.options,i=t.fetchOptions?.meta?.fetchMore?.direction,l=t.state.data?.pages||[],r=t.state.data?.pageParams||[],o={pages:[],pageParams:[]},s=0,u=async()=>{let h=!1,g=(b)=>{oc(b,()=>t.signal,()=>h=!0)},d=Ii(t.options,t.fetchOptions),p=async(b,S,k)=>{if(h)return Promise.reject(t.signal.reason);if(S==null&&b.pages.length)return Promise.resolve(b);let c=(()=>{let T={client:t.client,queryKey:t.queryKey,pageParam:S,direction:k?"backward":"forward",meta:t.options.meta};return g(T),T})(),m=await d(c),{maxPages:v}=t.options,w=k?rc:lc;return{pages:w(b.pages,m,v),pageParams:w(b.pageParams,S,v)}};if(i&&l.length){let b=i==="backward",S=b?Gp:uc,k={pages:l,pageParams:r},f=S(a,k);o=await p(k,f,b)}else{let b=e??l.length;do{let S=s===0?r[0]??a.initialPageParam:uc(a,o);if(s>0&&S==null)break;o=await p(o,S),s++}while(s<b)}return o};if(t.options.persister)t.fetchFn=()=>t.options.persister?.(u,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n);else t.fetchFn=u}}}function uc(e,{pages:t,pageParams:n}){let a=t.length-1;return t.length>0?e.getNextPageParam(t[a],t,n[a],n):void 0}function Gp(e,{pages:t,pageParams:n}){return t.length>0?e.getPreviousPageParam?.(t[0],t,n[0],n):void 0}var hc=class extends tl{#e;#t;#n;#a;#l;#i;#o;#r;constructor(e){super();this.#r=!1,this.#o=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#l=e.client,this.#a=this.#l.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=dc(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#i?.promise}setOptions(e){if(this.options={...this.#o,...e},e?._type)this.#e=e._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let t=dc(this.options);if(t.data!==void 0)this.setState(fc(t.data,t.dataUpdatedAt)),this.#t=t}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#a.remove(this)}setData(e,t){let n=Ga(this.state.data,e,this.options);return this.#s({data:n,type:"success",dataUpdatedAt:t?.updatedAt,manual:t?.manual}),n}setState(e){this.#s({type:"setState",state:e})}cancel(e){let t=this.#i?.promise;return this.#i?.cancel(e),t?t.then(J).catch(J):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((e)=>ge(e.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===Qn||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((e)=>We(e.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((e)=>e.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){if(this.state.data===void 0)return!0;if(e==="static")return!1;if(this.state.isInvalidated)return!0;return!Ji(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find((t)=>t.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#i?.continue()}onOnline(){this.observers.find((t)=>t.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#i?.continue()}addObserver(e){if(!this.observers.includes(e))this.observers.push(e),this.clearGcTimeout(),this.#a.notify({type:"observerAdded",query:this,observer:e})}removeObserver(e){if(this.observers.includes(e)){if(this.observers=this.observers.filter((t)=>t!==e),!this.observers.length){if(this.#i)if(this.#r||this.#c())this.#i.cancel({revert:!0});else this.#i.cancelRetry();this.scheduleGc()}this.#a.notify({type:"observerRemoved",query:this,observer:e})}}getObserversCount(){return this.observers.length}#c(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#s({type:"invalidate"})}async fetch(e,t){if(this.state.fetchStatus!=="idle"&&this.#i?.status()!=="rejected"){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#i)return this.#i.continueRetry(),this.#i.promise}if(e)this.setOptions(e);if(!this.options.queryFn){let s=this.observers.find((u)=>u.options.queryFn);if(s)this.setOptions(s.options)}let n=new AbortController,a=(s)=>{Object.defineProperty(s,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},i=()=>{let s=Ii(this.options,t),h=(()=>{let g={client:this.#l,queryKey:this.queryKey,meta:this.meta};return a(g),g})();if(this.#r=!1,this.options.persister)return this.options.persister(s,h,this);return s(h)},r=(()=>{let s={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#l,state:this.state,fetchFn:i};return a(s),s})();if((this.#e==="infinite"?cc(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#s({type:"fetch",meta:r.fetchOptions?.meta});this.#i=el({initialPromise:t?.initialPromise,fn:r.fetchFn,onCancel:(s)=>{if(s instanceof Pi&&s.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(s,u)=>{this.#s({type:"failed",failureCount:s,error:u})},onPause:()=>{this.#s({type:"pause"})},onContinue:()=>{this.#s({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let s=await this.#i.start();if(s===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(s),this.#a.config.onSuccess?.(s,this),this.#a.config.onSettled?.(s,this.state.error,this),s}catch(s){if(s instanceof Pi){if(s.silent)return this.#i.promise;else if(s.revert){if(this.state.data===void 0)throw s;return this.state.data}}throw this.#s({type:"error",error:s}),this.#a.config.onError?.(s,this),this.#a.config.onSettled?.(this.state.data,s,this),s}finally{this.scheduleGc()}}#s(e){let t=(n)=>{switch(e.type){case"failed":return{...n,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...Vr(n.data,this.options),fetchMeta:e.meta??null};case"success":let a={...n,...fc(e.data,e.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=e.manual?a:void 0,a;case"error":let i=e.error;return{...n,error:i,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:i,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...e.state}}};this.state=t(this.state),U.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#a.notify({query:this,type:"updated",action:e})})}};function Vr(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Xr(t.networkMode)?"fetching":"paused",...e===void 0&&{error:null,status:"pending"}}}function fc(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:"success"}}function dc(e){let t=typeof e.initialData==="function"?e.initialData():e.initialData,n=t!==void 0,a=n?typeof e.initialDataUpdatedAt==="function"?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?a??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Zr=class extends Le{constructor(e,t){super();this.options=t,this.#e=e,this.#r=null,this.#o=qa(),this.bindMethods(),this.setOptions(t)}#e;#t=void 0;#n=void 0;#a=void 0;#l;#i;#o;#r;#c;#s;#m;#f;#d;#u;#p=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#t.addObserver(this),mc(this.#t,this.options))this.#h();else this.updateResult();this.#b()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return Kr(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Kr(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#S(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof ge(this.options.enabled,this.#t)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#w(),this.#t.setOptions(this.options),t._defaulted&&!qn(this.options,t))this.#e.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#t,observer:this});let a=this.hasListeners();if(a&&pc(this.#t,n,this.options,t))this.#h();if(this.updateResult(),a&&(this.#t!==n||ge(this.options.enabled,this.#t)!==ge(t.enabled,this.#t)||We(this.options.staleTime,this.#t)!==We(t.staleTime,this.#t)))this.#g();let i=this.#v();if(a&&(this.#t!==n||ge(this.options.enabled,this.#t)!==ge(t.enabled,this.#t)||i!==this.#u))this.#y(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);if(Qp(this,n))this.#a=n,this.#i=this.options,this.#l=this.#t.state;return n}getCurrentResult(){return this.#a}trackResult(e,t){return new Proxy(e,{get:(n,a)=>{if(this.trackProp(a),t?.(a),a==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(n,a)}})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t);return n.fetch().then(()=>this.createResult(n,t))}fetch(e){return this.#h({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#a))}#h(e){this.#w();let t=this.#t.fetch(this.options,e);if(!e?.throwOnError)t=t.catch(J);return t}#g(){this.#S();let e=We(this.options.staleTime,this.#t);if(it.isServer()||this.#a.isStale||!Ua(e))return;let n=Ji(this.#a.dataUpdatedAt,e)+1;this.#f=nt.setTimeout(()=>{if(!this.#a.isStale)this.updateResult()},n)}#v(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#t):this.options.refetchInterval)??!1}#y(e){if(this.#x(),this.#u=e,it.isServer()||ge(this.options.enabled,this.#t)===!1||!Ua(this.#u)||this.#u===0)return;this.#d=nt.setInterval(()=>{if(this.options.refetchIntervalInBackground||Gn.isFocused())this.#h()},this.#u)}#b(){this.#g(),this.#y(this.#v())}#S(){if(this.#f!==void 0)nt.clearTimeout(this.#f),this.#f=void 0}#x(){if(this.#d!==void 0)nt.clearInterval(this.#d),this.#d=void 0}createResult(e,t){let n=this.#t,a=this.options,i=this.#a,l=this.#l,r=this.#i,s=e!==n?e.state:this.#n,{state:u}=e,h={...u},g=!1,d;if(t._optimisticResults){let E=this.hasListeners(),M=!E&&mc(e,t),O=E&&pc(e,n,t,a);if(M||O)h={...h,...Vr(u.data,e.options)};if(t._optimisticResults==="isRestoring")h.fetchStatus="idle"}let{error:p,errorUpdatedAt:b,status:S}=h;d=h.data;let k=!1;if(t.placeholderData!==void 0&&d===void 0&&S==="pending"){let E;if(i?.isPlaceholderData&&t.placeholderData===r?.placeholderData)E=i.data,k=!0;else E=typeof t.placeholderData==="function"?t.placeholderData(this.#m?.state.data,this.#m):t.placeholderData;if(E!==void 0)S="success",d=Ga(i?.data,E,t),g=!0}if(t.select&&d!==void 0&&!k)if(i&&d===l?.data&&t.select===this.#c)d=this.#s;else try{this.#c=t.select,d=t.select(d),d=Ga(i?.data,d,t),this.#s=d,this.#r=null}catch(E){this.#r=E}if(this.#r)p=this.#r,d=this.#s,b=Date.now(),S="error";let f=h.fetchStatus==="fetching",c=S==="pending",m=S==="error",v=c&&f,w=d!==void 0,x={status:S,fetchStatus:h.fetchStatus,isPending:c,isSuccess:S==="success",isError:m,isInitialLoading:v,isLoading:v,data:d,dataUpdatedAt:h.dataUpdatedAt,error:p,errorUpdatedAt:b,failureCount:h.fetchFailureCount,failureReason:h.fetchFailureReason,errorUpdateCount:h.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:h.dataUpdateCount>s.dataUpdateCount||h.errorUpdateCount>s.errorUpdateCount,isFetching:f,isRefetching:f&&!c,isLoadingError:m&&!w,isPaused:h.fetchStatus==="paused",isPlaceholderData:g,isRefetchError:m&&w,isStale:Fr(e,t),refetch:this.refetch,promise:this.#o,isEnabled:ge(t.enabled,e)!==!1};if(this.options.experimental_prefetchInRender){let E=x.data!==void 0,M=x.status==="error"&&!E,O=(me)=>{if(M)me.reject(x.error);else if(E)me.resolve(x.data)},F=()=>{let me=this.#o=x.promise=qa();O(me)},tt=this.#o;switch(tt.status){case"pending":if(e.queryHash===n.queryHash)O(tt);break;case"fulfilled":if(M||x.data!==tt.value)F();break;case"rejected":if(!M||x.error!==tt.reason)F();break}}return x}updateResult(){let e=this.#a,t=this.createResult(this.#t,this.options);if(this.#l=this.#t.state,this.#i=this.options,this.#l.data!==void 0)this.#m=this.#t;if(qn(t,e))return;this.#a=t;let n=()=>{if(!e)return!0;let{notifyOnChangeProps:a}=this.options,i=typeof a==="function"?a():a;if(i==="all"||!i&&!this.#p.size)return!0;let l=new Set(i??this.#p);if(this.options.throwOnError)l.add("error");return Object.keys(this.#a).some((r)=>{let o=r;return this.#a[o]!==e[o]&&l.has(o)})};this.#E({listeners:n()})}#w(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;if(this.#t=e,this.#n=e.state,this.hasListeners())t?.removeObserver(this),e.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#b()}#E(e){U.batch(()=>{if(e.listeners)this.listeners.forEach((t)=>{t(this.#a)});this.#e.getQueryCache().notify({query:this.#t,type:"observerResultsUpdated"})})}};function qp(e,t){return ge(t.enabled,e)!==!1&&e.state.data===void 0&&!(e.state.status==="error"&&ge(t.retryOnMount,e)===!1)}function mc(e,t){return qp(e,t)||e.state.data!==void 0&&Kr(e,t,t.refetchOnMount)}function Kr(e,t,n){if(ge(t.enabled,e)!==!1&&We(t.staleTime,e)!=="static"){let a=typeof n==="function"?n(e):n;return a==="always"||a!==!1&&Fr(e,t)}return!1}function pc(e,t,n,a){return(e!==t||ge(a.enabled,e)===!1)&&(!n.suspense||e.state.status!=="error")&&Fr(e,n)}function Fr(e,t){return ge(t.enabled,e)!==!1&&e.isStaleByTime(We(t.staleTime,e))}function Qp(e,t){if(!qn(e.getCurrentResult(),t))return!0;return!1}var gc=class extends tl{#e;#t;#n;#a;constructor(e){super();this.#e=e.client,this.mutationId=e.mutationId,this.#n=e.mutationCache,this.#t=[],this.state=e.state||Jr(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){if(!this.#t.includes(e))this.#t.push(e),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:e})}removeObserver(e){this.#t=this.#t.filter((t)=>t!==e),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){if(!this.#t.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#a?.continue()??this.execute(this.state.variables)}async execute(e){let t=()=>{this.#l({type:"continue"})},n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#a=el({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(e,n)},onFail:(l,r)=>{this.#l({type:"failed",failureCount:l,error:r})},onPause:()=>{this.#l({type:"pause"})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let a=this.state.status==="pending",i=!this.#a.canStart();try{if(a)t();else{if(this.#l({type:"pending",variables:e,isPaused:i}),this.#n.config.onMutate)await this.#n.config.onMutate(e,this,n);let r=await this.options.onMutate?.(e,n);if(r!==this.state.context)this.#l({type:"pending",context:r,variables:e,isPaused:i})}let l=await this.#a.start();return await this.#n.config.onSuccess?.(l,e,this.state.context,this,n),await this.options.onSuccess?.(l,e,this.state.context,n),await this.#n.config.onSettled?.(l,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(l,null,e,this.state.context,n),this.#l({type:"success",data:l}),l}catch(l){try{await this.#n.config.onError?.(l,e,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(l,e,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,l,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,l,e,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#l({type:"error",error:l}),l}finally{this.#n.runNext(this)}}#l(e){let t=(n)=>{switch(e.type){case"failed":return{...n,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...n,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:e.error,failureCount:n.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}};this.state=t(this.state),U.batch(()=>{this.#t.forEach((n)=>{n.onMutationUpdate(e)}),this.#n.notify({mutation:this,type:"updated",action:e})})}};function Jr(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Qa=class extends Le{constructor(e={}){super();this.config=e,this.#e=new Set,this.#t=new Map,this.#n=0}#e;#t;#n;build(e,t,n){let a=new gc({client:e,mutationCache:this,mutationId:++this.#n,options:e.defaultMutationOptions(t),state:n});return this.add(a),a}add(e){this.#e.add(e);let t=nl(e);if(typeof t==="string"){let n=this.#t.get(t);if(n)n.push(e);else this.#t.set(t,[e])}this.notify({type:"added",mutation:e})}remove(e){if(this.#e.delete(e)){let t=nl(e);if(typeof t==="string"){let n=this.#t.get(t);if(n){if(n.length>1){let a=n.indexOf(e);if(a!==-1)n.splice(a,1)}else if(n[0]===e)this.#t.delete(t)}}}this.notify({type:"removed",mutation:e})}canRun(e){let t=nl(e);if(typeof t==="string"){let a=this.#t.get(t)?.find((i)=>i.state.status==="pending");return!a||a===e}else return!0}runNext(e){let t=nl(e);if(typeof t==="string")return this.#t.get(t)?.find((a)=>a!==e&&a.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){U.batch(()=>{this.#e.forEach((e)=>{this.notify({type:"removed",mutation:e})}),this.#e.clear(),this.#t.clear()})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find((n)=>$i(t,n))}findAll(e={}){return this.getAll().filter((t)=>$i(e,t))}notify(e){U.batch(()=>{this.listeners.forEach((t)=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter((t)=>t.state.isPaused);return U.batch(()=>Promise.all(e.map((t)=>t.continue().catch(J))))}};function nl(e){return e.options.scope?.id}var Wr=class extends Le{#e;#t=void 0;#n;#a;constructor(e,t){super();this.#e=e,this.setOptions(t),this.bindMethods(),this.#l()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let t=this.options;if(this.options=this.#e.defaultMutationOptions(e),!qn(this.options,t))this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#n,observer:this});if(t?.mutationKey&&this.options.mutationKey&&at(t.mutationKey)!==at(this.options.mutationKey))this.reset();else if(this.#n?.state.status==="pending")this.#n.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#n?.removeObserver(this)}onMutationUpdate(e){this.#l(),this.#i(e)}getCurrentResult(){return this.#t}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#l(),this.#i()}mutate(e,t){return this.#a=t,this.#n?.removeObserver(this),this.#n=this.#e.getMutationCache().build(this.#e,this.options),this.#n.addObserver(this),this.#n.execute(e)}#l(){let e=this.#n?.state??Jr();this.#t={...e,isPending:e.status==="pending",isSuccess:e.status==="success",isError:e.status==="error",isIdle:e.status==="idle",mutate:this.mutate,reset:this.reset}}#i(e){U.batch(()=>{if(this.#a&&this.hasListeners()){let t=this.#t.variables,n=this.#t.context,a={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type==="success"){try{this.#a.onSuccess?.(e.data,t,n,a)}catch(i){Promise.reject(i)}try{this.#a.onSettled?.(e.data,null,t,n,a)}catch(i){Promise.reject(i)}}else if(e?.type==="error"){try{this.#a.onError?.(e.error,t,n,a)}catch(i){Promise.reject(i)}try{this.#a.onSettled?.(void 0,e.error,t,n,a)}catch(i){Promise.reject(i)}}}this.listeners.forEach((t)=>{t(this.#t)})})}};var vc=class extends Le{constructor(e={}){super();this.config=e,this.#e=new Map}#e;build(e,t,n){let a=t.queryKey,i=t.queryHash??Ba(a,t),l=this.get(i);if(!l)l=new hc({client:e,queryKey:a,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(a)}),this.add(l);return l}add(e){if(!this.#e.has(e.queryHash))this.#e.set(e.queryHash,e),this.notify({type:"added",query:e})}remove(e){let t=this.#e.get(e.queryHash);if(t){if(e.destroy(),t===e)this.#e.delete(e.queryHash);this.notify({type:"removed",query:e})}}clear(){U.batch(()=>{this.getAll().forEach((e)=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find((n)=>Wi(t,n))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter((n)=>Wi(e,n)):t}notify(e){U.batch(()=>{this.listeners.forEach((t)=>{t(e)})})}onFocus(){U.batch(()=>{this.getAll().forEach((e)=>{e.onFocus()})})}onOnline(){U.batch(()=>{this.getAll().forEach((e)=>{e.onOnline()})})}};var $r=class{#e;#t;#n;#a;#l;#i;#o;#r;constructor(e={}){this.#e=e.queryCache||new vc,this.#t=e.mutationCache||new Qa,this.#n=e.defaultOptions||{},this.#a=new Map,this.#l=new Map,this.#i=0}mount(){if(this.#i++,this.#i!==1)return;this.#o=Gn.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onFocus()}),this.#r=jn.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onOnline()})}unmount(){if(this.#i--,this.#i!==0)return;this.#o?.(),this.#o=void 0,this.#r?.(),this.#r=void 0}isFetching(e){return this.#e.findAll({...e,fetchStatus:"fetching"}).length}isMutating(e){return this.#t.findAll({...e,status:"pending"}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=this.#e.build(this,t),a=n.state.data;if(a===void 0)return this.fetchQuery(e);if(e.revalidateIfStale&&n.isStaleByTime(We(t.staleTime,n)))this.prefetchQuery(t);return Promise.resolve(a)}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:t,state:n})=>{let a=n.data;return[t,a]})}setQueryData(e,t,n){let a=this.defaultQueryOptions({queryKey:e}),l=this.#e.get(a.queryHash)?.state.data,r=ac(t,l);if(r===void 0)return;return this.#e.build(this,a).setData(r,{...n,manual:!0})}setQueriesData(e,t,n){return U.batch(()=>this.#e.findAll(e).map(({queryKey:a})=>[a,this.setQueryData(a,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;U.batch(()=>{t.findAll(e).forEach((n)=>{t.remove(n)})})}resetQueries(e,t){let n=this.#e;return U.batch(()=>(n.findAll(e).forEach((a)=>{a.reset()}),this.refetchQueries({type:"active",...e},t)))}cancelQueries(e,t={}){let n={revert:!0,...t},a=U.batch(()=>this.#e.findAll(e).map((i)=>i.cancel(n)));return Promise.all(a).then(J).catch(J)}invalidateQueries(e,t={}){return U.batch(()=>{if(this.#e.findAll(e).forEach((n)=>{n.invalidate()}),e?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...e,type:e?.refetchType??e?.type??"active"},t)})}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},a=U.batch(()=>this.#e.findAll(e).filter((i)=>!i.isDisabled()&&!i.isStatic()).map((i)=>{let l=i.fetch(void 0,n);if(!n.throwOnError)l=l.catch(J);return i.state.fetchStatus==="paused"?Promise.resolve():l}));return Promise.all(a).then(J)}fetchQuery(e){let t=this.defaultQueryOptions(e);if(t.retry===void 0)t.retry=!1;let n=this.#e.build(this,t);return n.isStaleByTime(We(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(J).catch(J)}fetchInfiniteQuery(e){return e._type="infinite",this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(J).catch(J)}ensureInfiniteQueryData(e){return e._type="infinite",this.ensureQueryData(e)}resumePausedMutations(){if(jn.isOnline())return this.#t.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#n}setDefaultOptions(e){this.#n=e}setQueryDefaults(e,t){this.#a.set(at(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#a.values()],n={};return t.forEach((a)=>{if(sn(e,a.queryKey))Object.assign(n,a.defaultOptions)}),n}setMutationDefaults(e,t){this.#l.set(at(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#l.values()],n={};return t.forEach((a)=>{if(sn(e,a.mutationKey))Object.assign(n,a.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#n.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};if(!t.queryHash)t.queryHash=Ba(t.queryKey,t);if(t.refetchOnReconnect===void 0)t.refetchOnReconnect=t.networkMode!=="always";if(t.throwOnError===void 0)t.throwOnError=!!t.suspense;if(!t.networkMode&&t.persister)t.networkMode="offlineFirst";if(t.queryFn===Qn)t.enabled=!1;return t}defaultMutationOptions(e){if(e?._defaulted)return e;return{...this.#n.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}};var Yp=Symbol.for("react.strict_mode");var jp=Symbol.for("react.consumer"),Xp=Symbol.for("react.context");var yc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vp=Object.assign,bc={};function Ya(e,t,n){this.props=e,this.context=t,this.refs=bc,this.updater=n||yc}Ya.prototype.isReactComponent={};Ya.prototype.setState=function(e,t){if(typeof e!=="object"&&typeof e!=="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ya.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Sc(){}Sc.prototype=Ya.prototype;function xc(e,t,n){this.props=e,this.context=t,this.refs=bc,this.updater=n||yc}var Ir=xc.prototype=new Sc;Ir.constructor=xc;Vp(Ir,Ya.prototype);Ir.isPureReactComponent=!0;var un={H:null,A:null,T:null,S:null};var Pr=Yp;var al=un;var cn=function(e){return e={$$typeof:Xp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:jp,_context:e},e};var Xn=function(e,t){return un.H.useCallback(e,t)},fn=function(e){return un.H.useContext(e)};var Ae=function(e,t){return un.H.useEffect(e,t)};var eo=function(e){return un.H.useRef(e)},ft=function(e){return un.H.useState(e)},Vn=function(e,t,n){return un.H.useSyncExternalStore(e,t,n)};var to="19.2.5";var Kp=Symbol.for("react.transitional.element");function wc(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:Kp,type:e,key:a,ref:t!==void 0?t:null,props:n}}var L=wc,Ue=wc;var no=cn(void 0),dn=(e)=>{let t=fn(no);if(e)return e;if(!t)throw Error("No QueryClient set, use QueryClientProvider to set one");return t},ao=({client:e,children:t})=>(Ae(()=>(e.mount(),()=>{e.unmount()}),[e]),L(no.Provider,{value:e,children:t}));function Zp(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var Fp=cn(Zp()),Ec=()=>fn(Fp);var Tc=(e,t,n)=>{let a=n?.state.error&&typeof e.throwOnError==="function"?Yn(e.throwOnError,[n.state.error,n]):e.throwOnError;if(e.suspense||e.experimental_prefetchInRender||a){if(!t.isReset())e.retryOnMount=!1}},Mc=(e)=>{Ae(()=>{e.clearReset()},[e])},Ac=({result:e,errorResetBoundary:t,throwOnError:n,query:a,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&a&&(i&&e.data===void 0||Yn(n,[e.error,a]));var kc=cn(!1),Cc=()=>fn(kc),xS=kc.Provider;var Oc=(e)=>{if(e.suspense){let n=(i)=>i==="static"?i:Math.max(i??1000,1000),a=e.staleTime;if(e.staleTime=typeof a==="function"?(...i)=>n(a(...i)):n(a),typeof e.gcTime==="number")e.gcTime=Math.max(e.gcTime,1000)}},zc=(e,t)=>e.isLoading&&e.isFetching&&!t,Dc=(e,t)=>e?.suspense&&t.isPending,io=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()});function Rc(e,t,n){let a=Cc(),i=Ec(),l=dn(n),r=l.defaultQueryOptions(e);l.getDefaultOptions().queries?._experimental_beforeQuery?.(r);let o=l.getQueryCache().get(r.queryHash);r._optimisticResults=a?"isRestoring":"optimistic",Oc(r),Tc(r,i,o),Mc(i);let s=!l.getQueryCache().get(r.queryHash),[u]=ft(()=>new t(l,r)),h=u.getOptimisticResult(r),g=!a&&e.subscribed!==!1;if(Vn(Xn((d)=>{let p=g?u.subscribe(U.batchCalls(d)):J;return u.updateResult(),p},[u,g]),()=>u.getCurrentResult(),()=>u.getCurrentResult()),Ae(()=>{u.setOptions(r)},[r,u]),Dc(r,h))throw io(r,u,i);if(Ac({result:h,errorResetBoundary:i,throwOnError:r.throwOnError,query:o,suspense:r.suspense}))throw h.error;if(l.getDefaultOptions().queries?._experimental_afterQuery?.(r,h),r.experimental_prefetchInRender&&!it.isServer()&&zc(h,a))(s?io(r,u,i):o?.promise)?.catch(J).finally(()=>{u.updateResult()});return!r.notifyOnChangeProps?u.trackResult(h):h}function lo(e,t){return Rc(e,Zr,t)}function ro(e,t){let n=dn(t),[a]=ft(()=>new Wr(n,e));Ae(()=>{a.setOptions(e)},[a,e]);let i=Vn(Xn((r)=>a.subscribe(U.batchCalls(r)),[a]),()=>a.getCurrentResult(),()=>a.getCurrentResult()),l=Xn((r,o)=>{a.mutate(r,o).catch(J)},[a]);if(i.error&&Yn(a.options.throwOnError,[i.error]))throw i.error;return{...i,mutate:l,mutateAsync:i.mutate}}var _c,Jp;function Wp(e){if(e!==null&&typeof e==="object"&&e.name==="SpaceActionError"){let t=e.message;if(typeof t==="string"&&t.length>0)return t}return"Something went wrong. Please try again."}function Hc(e){if(typeof document>"u"||document.body===null)return;let t=Wp(e),n;try{n=Jp?.(e,t)}catch{n=void 0}if(n===null||n==="")return;let a=document.getElementById("hatch-space-failure-notice");if(a===null)a=document.createElement("div"),a.id="hatch-space-failure-notice",a.setAttribute("role","alert"),Object.assign(a.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(a);a.textContent=n??t,a.hidden=!1,clearTimeout(_c),_c=setTimeout(()=>{if(a!==null)a.hidden=!0},6000)}var Lc=["light","dark"],$p=["blue","green","red","purple","pink","orange","monochrome"];function oo(e,t){return typeof t==="string"&&e.includes(t)}function Ip(e){if(e==null||typeof e!=="object")return null;let t=e;if(t.type!=="hatch:space:theme"||t.version!==1)return null;if(!oo(Lc,t.colorScheme)||!oo($p,t.accentColor))return null;return{colorScheme:t.colorScheme,accentColor:t.accentColor}}function so(e){let t=e.dataset.hatchColorScheme,n=oo(Lc,t)?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;e.classList.toggle("dark",n)}function Pp(e,t){t.dataset.hatchColorScheme=e.colorScheme,t.dataset.hatchAccent=e.accentColor,so(t)}var Nc=!1;function Uc(){if(Nc||typeof window>"u")return;let e=document.documentElement;if(!e.hasAttribute("data-hatch-host-theme"))return;if(Nc=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>so(e)),window.parent!==window)window.addEventListener("message",(t)=>{if(t.source!==window.parent)return;let n=Ip(t.data);if(n==null)return;Pp(n,e)});so(e)}function Bc(e){if(e===null||typeof e!=="object")return[];let t="issues"in e?e.issues:void 0,n="error"in e?e.error:void 0;if(t===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{t=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(t))return[];return t.filter((a)=>a!==null&&typeof a==="object").map((a)=>({path:Array.isArray(a.path)?a.path.map(String):[],message:eg(a)}))}function Gc(e){return[...new Set(e.map((t)=>t.message))].join(`
`)}function eg(e){let t=typeof e.message==="string"?e.message.trim():"";return t.length===0?"This value is invalid.":t}var uo=15000,qc=300000,tg=2000,ng=new Set([401,403,404]);function Qc(e){let t=null,n=!1,a=null,i=null,l=!1,r=!1,o=null,s=0,u=null,h=new Set,g=(v)=>{for(let w of[...h])w(v)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",p=()=>{if(u!=null)clearTimeout(u),u=null;if(n||h.size===0||!d())return;u=setTimeout(()=>{u=null,m().finally(p)},a??uo)},b=(v)=>{a=null,l=!0;let w=v.present.map(({since_ms:F,...tt})=>({...tt,sinceMs:F})),T={you:v.you,host:v.host,present:w},x=t,E=x!=null&&JSON.stringify(x)===JSON.stringify(T);if(!E)t=T;i=v.cursor;let M=[];if(x!=null){let F=new Map(x.present.map((me)=>[me.id,me])),tt=new Map(w.map((me)=>[me.id,me]));for(let me of w)if(!F.has(me.id))M.push({type:"join",person:me});for(let me of x.present)if(!tt.has(me.id))M.push({type:"leave",person:me})}let O=v.resync===!0||r;r=!1;for(let F of v.changes){if(F.call_id!=null&&e.isKnownCall(F.call_id))continue;O=!0,M.push({type:"change",by:F.by,atMs:F.at_ms})}if(O)e.refresh();if(M.length===0&&!E)g();for(let F of M)g(F)},S=()=>(n=!0,t=null,g(),null),k=()=>{if(a=Math.min((a??uo)*2,qc),s=Date.now()+a,i=null,r=l,t!=null)t=null,g();return null},f=(v)=>(a=Math.min(Math.max((a??uo)*2,v??0),qc),s=Date.now()+a,t),c=async()=>{let v=new URL(globalThis.location?.href??"https://hatch.invalid/");v.hash="",v.search="";let w=new URL(i==null?"./_viewer":`./_viewer/${encodeURIComponent(i)}`,v),T;try{T=await globalThis.fetch(w.toString(),{headers:{accept:"application/json"}})}catch{return t}let x=await T.json().catch(()=>null);if(T.ok&&x?.ok!==!0)return S();if(!T.ok){let E=x?.error?.code;if(E==="peer_operation_unavailable")return k();if(T.status===429||T.status>=500)return f(co(T));if(typeof E!=="string")return t;if(ng.has(T.status))return l?k():S();return t}return b(x?.result),t},m=()=>{if(n)return Promise.resolve(null);if(o==null&&Date.now()<s)return Promise.resolve(t);return o??=c().catch(()=>t).finally(()=>{o=null,s=Math.max(s,Date.now()+tg)}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(h.size>0&&d())m().finally(p);else p()});return{get:m,current:()=>t,subscribe(v){if(h.add(v),h.size===1)m().finally(p);return()=>{h.delete(v),p()}}}}function co(e){let t=e.headers.get("retry-after");if(t==null)return;let n=Number(t);if(Number.isFinite(n))return Math.max(0,n*1000);let a=Date.parse(t);if(Number.isFinite(a))return Math.max(0,a-Date.now());return}class dt extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(e,t,n,a=!1,i,l=[],r=e){super(e);this.status=t,this.retryAfterMs=n,this.retrySafe=a,this.code=i,this.issues=l,this.detail=r,this.name="SpaceActionError"}}var ag=new Set([400,401,403,404,409,413,415,422]),ig=3,lg=1000,Yc=30000,po=!0;function rg(e,t){if(t instanceof dt&&ag.has(t.status))return!1;return t instanceof dt&&t.retrySafe&&e<ig}function og(e,t){let n=Math.min(Yc,lg*2**e);return(t instanceof dt&&t.retryAfterMs!=null?Math.min(Yc,Math.max(0,t.retryAfterMs)):0)+Math.random()*n}var ve=new $r({mutationCache:new Qa({onSuccess:(e,t,n,a)=>{if(a.meta?.skipAutoInvalidate===!0)return;if(a.options.onSuccess===void 0&&a.options.onSettled===void 0)af("all"),Xa();else Xa({refetchType:"none"})},onError:(e,t,n,a)=>{if(po&&a.options.onError===void 0&&a.options.onSettled===void 0)Hc(e)}}),defaultOptions:{queries:{retry:rg,retryDelay:og,staleTime:30000,refetchOnWindowFocus:!1}}});ve.getMutationCache().subscribe((e)=>{if(e.type==="updated"&&e.action.type==="success"&&e.mutation.meta?.skipAutoInvalidate!==!0)ve.removeQueries({type:"inactive",predicate:(t)=>t.state.isInvalidated})});ve.getQueryCache().subscribe((e)=>{if(e.type==="observerRemoved"&&e.query.getObserversCount()===0&&e.query.state.isInvalidated)ve.getQueryCache().remove(e.query)});var jc="__hatchAuditSettle";function sg(e=ve){if(typeof window>"u")return;let t=window;if(typeof t[jc]==="function")return;t[jc]=()=>e.isFetching()+e.isMutating()}sg();Uc();var ug="hatch:space:query-invalidated",cg="hatch:space-action-auth-refresh-required",fg="hatch:space-action-auth-refresh-result",dg="hatch:space-unavailable",ef="space_unavailable",hg=["notary_missing","notary_expired","notary_invalid","credential_stale"],mg=1e4,tf=1000,nf=30000,pg=30000;function gg(e){return typeof e==="object"&&e!=null&&e.type===ug}function vg(e){return hg.includes(e)}function yg(e){if(typeof e!=="object"||e==null)return!1;let t=e.error;if(typeof t!=="object"||t==null)return!1;return vg(t.code)}function Xc(e){if(typeof e!=="object"||e==null)return!1;let t=e.error;if(typeof t!=="object"||t==null)return!1;return t.code===ef}function Vc(e,t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:cg,reason:e,requestId:t},"*"),!0}function bg(e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:dg,reason:ef,actionCallId:e},"*"),!0}function Sg(e,t){return typeof e==="object"&&e!=null&&e.type===fg&&e.requestId===t}function xg(){return`refresh-${of()}`}function wg(e){let t=xg(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return Vc(e,t),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((a,i)=>{let l=n.setTimeout(()=>{r(),i(Error("space action auth refresh timed out"))},mg),r=()=>{n.clearTimeout(l),n.removeEventListener("message",o)},o=(s)=>{if(s.source!==n.parent)return;if(!Sg(s.data,t))return;if(r(),s.data.ok===!0){a(s.data);return}let u=typeof s.data.error==="string"&&s.data.error.length>0?s.data.error:"space action auth refresh failed";i(Error(u))};if(n.addEventListener("message",o),!Vc(e,t))r(),i(Error("space action auth refresh is unavailable"))})}function Eg(e,t){if(typeof t!=="string"||t.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",a=null;try{a=new URL(t,n).searchParams.get("viewer_assertion")}catch{return null}if(a==null||a.length===0)return null;try{let i=new URL(e,n);return i.searchParams.set("viewer_assertion",a),i.toString()}catch{return null}}function Tg(e){let t=e.payload?.queryKeys;if(!Array.isArray(t))return null;return t.filter((n)=>Array.isArray(n))}var Kn=new Map,ll=new Map,fo=!1,ja=[];function Va(){return Date.now()}function go(e){let t=e-pg;while(!0){let n=ja[0];if(n==null||n.tsMs>=t)break;ja.shift()}}function Mg(e,t){if(Object.is(e,t))return!0;try{return JSON.stringify(e)===JSON.stringify(t)}catch{return!1}}function Kc(e,t){if(t.length>e.length)return!1;return t.every((n,a)=>Mg(n,e[a]))}function Ag(e,t){return Kc(e,t)||Kc(t,e)}function kg(e){let[t]=e;if(t==null)return"all";if(Array.isArray(t))return t;if(typeof t==="object"&&t!=null&&"queryKey"in t&&Array.isArray(t.queryKey))return t.queryKey;return"all"}function af(e){let t=Va();go(t),ja.push({target:e,tsMs:t})}function Zc(e,t){let n=Va();return go(n),ja.some((a)=>a.tsMs>=t&&(a.target==="all"||Ag(e,a.target)))}function Fc(e){let t=Va();return go(t),ja.some((n)=>n.tsMs>=e)}function Cg(e){let t=Va();if(Kn.set(e,t),typeof window>"u")return;window.setTimeout(()=>{if(Kn.get(e)===t)Kn.delete(e)},nf)}function Og(e){let t=Va();for(let[n,a]of ll)if(t-a>nf*2)ll.delete(n);ll.set(e,t)}function Jc(e){if(fo)return;fo=!0,ve.cancelQueries(),bg(e)}function il(){if(!fo)return;throw new dt("Space is no longer available",404)}function zg(e){let t=e.payload?.originActionCallId;return typeof t==="string"&&t.length>0?t:null}function Dg(e,t,n){let a=n==null?void 0:Kn.get(n);if(a==null){Wc(e,t);return}if(Zc(t,a))return;window.setTimeout(()=>{if(Zc(t,a))return;Wc(e,t)},tf)}function Rg(e,t){let n=t==null?void 0:Kn.get(t);if(n==null){ho(e);return}if(Fc(n))return;window.setTimeout(()=>{if(Fc(n))return;ho(e)},tf)}var Xa=ve.invalidateQueries.bind(ve);ve.invalidateQueries=(...e)=>{let t=kg(e);if(t!=null)af(t);return Xa(...e)};function Wc(e,t){if(e===ve)return Xa({queryKey:t});return e.invalidateQueries({queryKey:t})}function ho(e){if(e===ve)return Xa();return e.invalidateQueries()}var $c=!1;function _g(e=ve){if($c||typeof window>"u")return;$c=!0,window.addEventListener("message",(t)=>{if(window.parent!==window){if(t.source!==window.parent)return}else if(t.origin!==window.location.origin)return;if(!gg(t.data))return;let n=zg(t.data);if(n!=null)Og(n);let a=Tg(t.data);if(a==null)return;if(a.length===0){Rg(e,n);return}for(let i of a)Dg(e,i,n)})}_g();var Hg="./actions";function Ng(e){let t=globalThis.location?.href;if(typeof t!=="string"||t.length===0)return e;let n=new URL(t);return n.hash="",n.search="",new URL(e,n).toString()}function lf(e={}){let t=e.endpoint??Ng(Hg),n=e.fetch??globalThis.fetch,a=(l,r,o,s)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":s},body:JSON.stringify({action:l,args:r??{},actionCallId:s})}),i=async(l,r)=>{let o=await l.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${r} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(l,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let o=async(s)=>{il();let u=of();Cg(u);let h=await a(r,s,t,u);if(!h.ok){let g=await Pc(h);if(h.status===404&&Xc(g))Jc(u),il();if(yg(g)){let d=await wg(g.error.code);if(!("retrySafe"in g)||g.retrySafe!==!0)throw new dt("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=Eg(t,d.iframeSrc);if(p==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);il();let b=await a(r,s,p,u);if(!b.ok){let S=await Pc(b);if(b.status===404&&Xc(S))Jc(u),il();throw Ic(r,"failed after auth refresh",b,S)}return i(b,r)}throw Ic(r,"failed",h,g)}return i(h,r)};return(s)=>o(s).catch((u)=>{if(!po||u instanceof dt)throw u;throw new dt(mo,0,void 0,!1,void 0,[],String(u))})}})}function Ic(e,t,n,a){let i=Bc(a),l=Qg(e,t,n.status,a);return new dt(!po?Gg(a,l):i.length>0?Gc(i):qg(n.status,a),n.status,co(n),Lg(a),yo(a),i,l)}function Lg(e){return e!==null&&typeof e==="object"&&"retrySafe"in e&&e.retrySafe===!0}var Ug="Something went wrong. Please try again.",Bg="The app is busy right now. Please try again in a moment.",mo="The app could not confirm the result. Reload to check your changes before trying again.",vo=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function Gg(e,t){let n=rf(e),a=yo(e);return a!==void 0&&vo.has(a)&&n!==void 0&&n.length>0?n:t}function qg(e,t){let n=rf(t),a=yo(t);if(a!==void 0&&vo.has(a)&&n!==void 0&&n.length>0)return n;if(a==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(a==="action_outcome_unknown")return mo;if(n!==void 0&&/^response validation failed\b/.test(n))return mo;if(e<502&&n!==void 0&&jg(n))return n;return e===429||e>=502?Bg:Ug}function Qg(e,t,n,a){let i=typeof a==="string"?a:JSON.stringify(a??null);return`action ${e} ${t}: ${n} ${i}`}function rf(e){let t=e!==null&&typeof e==="object"&&"error"in e?e.error:void 0,n=typeof t==="string"?t:t?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var Yg=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function jg(e){return e.length>0&&e.length<=500&&!e.includes(`
`)&&!Yg.test(e)}function yo(e){if(e===null||typeof e!=="object")return;if("code"in e&&typeof e.code==="string")return e.code;let t="error"in e?e.error:void 0,n=t!==null&&typeof t==="object"&&"code"in t?t.code:void 0;return typeof n==="string"&&vo.has(n)?n:void 0}async function Pc(e){let t=await e.text();if(t.length===0)return"";try{return JSON.parse(t)}catch{return t}}function of(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var H1=Qc({isKnownCall:(e)=>Kn.has(e)||ll.has(e),refresh:()=>{ho(ve)}});function Ep(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ep)}catch(e){console.error(e)}}function So(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<rl(i,t))e[a]=t,e[n]=i,n=a;else break e}}function lt(e){return e.length===0?null:e[0]}function cl(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,l=i>>>1;a<l;){var r=2*(a+1)-1,o=e[r],s=r+1,u=e[s];if(0>rl(o,n))s<i&&0>rl(u,o)?(e[a]=u,e[s]=n,a=s):(e[a]=o,e[r]=n,a=r);else if(s<i&&0>rl(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function rl(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}var $e=void 0;if(typeof performance==="object"&&typeof performance.now==="function")xo=performance,$e=function(){return xo.now()};else ol=Date,wo=ol.now(),$e=function(){return ol.now()-wo};var xo,ol,wo,ht=[],Nt=[],Xg=1,Be=null,pe=3,Eo=!1,Ka=!1,Za=!1,Mo=!1,uf=typeof setTimeout==="function"?setTimeout:null,cf=typeof clearTimeout==="function"?clearTimeout:null,sf=typeof setImmediate<"u"?setImmediate:null;function sl(e){for(var t=lt(Nt);t!==null;){if(t.callback===null)cl(Nt);else if(t.startTime<=e)cl(Nt),t.sortIndex=t.expirationTime,So(ht,t);else break;t=lt(Nt)}}function Ao(e){if(Za=!1,sl(e),!Ka)if(lt(ht)!==null)Ka=!0,Fn||(Fn=!0,Zn());else{var t=lt(Nt);t!==null&&ko(Ao,t.startTime-e)}}var Fn=!1,Fa=-1,ff=5,df=-1;function hf(){return Mo?!0:hn.unstable_now()-df<ff?!1:!0}function bo(){if(Mo=!1,Fn){var e=hn.unstable_now();df=e;var t=!0;try{e:{Ka=!1,Za&&(Za=!1,cf(Fa),Fa=-1),Eo=!0;var n=pe;try{t:{sl(e);for(Be=lt(ht);Be!==null&&!(Be.expirationTime>e&&hf());){var a=Be.callback;if(typeof a==="function"){Be.callback=null,pe=Be.priorityLevel;var i=a(Be.expirationTime<=e);if(e=hn.unstable_now(),typeof i==="function"){Be.callback=i,sl(e),t=!0;break t}Be===lt(ht)&&cl(ht),sl(e)}else cl(ht);Be=lt(ht)}if(Be!==null)t=!0;else{var l=lt(Nt);l!==null&&ko(Ao,l.startTime-e),t=!1}}break e}finally{Be=null,pe=n,Eo=!1}t=void 0}}finally{t?Zn():Fn=!1}}}var Zn;if(typeof sf==="function")Zn=function(){sf(bo)};else if(typeof MessageChannel<"u")ul=new MessageChannel,To=ul.port2,ul.port1.onmessage=bo,Zn=function(){To.postMessage(null)};else Zn=function(){uf(bo,0)};var ul,To;function ko(e,t){Fa=uf(function(){e(hn.unstable_now())},t)}var fl=5,dl=1,hl=4,mn=3,mf=null,ml=2,pl=function(e){e.callback=null},pf=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ff=0<e?Math.floor(1000/e):5},gl=function(){return pe},gf=function(e){switch(pe){case 1:case 2:case 3:var t=3;break;default:t=pe}var n=pe;pe=t;try{return e()}finally{pe=n}},vl=function(){Mo=!0},vf=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=pe;pe=e;try{return t()}finally{pe=n}},pn=function(e,t,n){var a=hn.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5000}return i=n+i,e={id:Xg++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,So(Nt,e),lt(ht)===null&&e===lt(Nt)&&(Za?(cf(Fa),Fa=-1):Za=!0,ko(Ao,n-a))):(e.sortIndex=i,So(ht,e),Ka||Eo||(Ka=!0,Fn||(Fn=!0,Zn()))),e},yl=hf,yf=function(e){var t=pe;return function(){var n=pe;pe=t;try{return e.apply(this,arguments)}finally{pe=n}}};function bf(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bf)}catch(e){console.error(e)}}function Vg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lt(){}var Kg={d:{f:Lt,r:function(){throw Error(Vg(522))},D:Lt,C:Lt,L:Lt,m:Lt,X:Lt,S:Lt,M:Lt},p:0,findDOMNode:null};var Co=Kg;bf();function y(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Fg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ui(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function jd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Xd(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Sf(e){if(Ui(e)!==e)throw Error(y(188))}function Jg(e){var t=e.alternate;if(!t){if(t=Ui(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return Sf(i),e;if(l===a)return Sf(i),t;l=l.sibling}throw Error(y(188))}if(n.return!==a.return)n=i,a=l;else{for(var r=!1,o=i.child;o;){if(o===n){r=!0,n=i,a=l;break}if(o===a){r=!0,a=i,n=l;break}o=o.sibling}if(!r){for(o=l.child;o;){if(o===n){r=!0,n=l,a=i;break}if(o===a){r=!0,a=l,n=i;break}o=o.sibling}if(!r)throw Error(y(189))}}if(n.alternate!==a)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function Vd(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Vd(e),t!==null)return t;e=e.sibling}return null}var K=Object.assign,Wg=Symbol.for("react.element"),bl=Symbol.for("react.transitional.element"),ti=Symbol.for("react.portal"),ea=Symbol.for("react.fragment"),Kd=Symbol.for("react.strict_mode"),os=Symbol.for("react.profiler"),Zd=Symbol.for("react.consumer"),xt=Symbol.for("react.context"),iu=Symbol.for("react.forward_ref"),ss=Symbol.for("react.suspense"),us=Symbol.for("react.suspense_list"),lu=Symbol.for("react.memo"),Ut=Symbol.for("react.lazy"),cs=Symbol.for("react.activity"),$g=Symbol.for("react.memo_cache_sentinel"),xf=Symbol.iterator;function Ja(e){if(e===null||typeof e!=="object")return null;return e=xf&&e[xf]||e["@@iterator"],typeof e==="function"?e:null}var Ig=Symbol.for("react.client.reference");function fs(e){if(e==null)return null;if(typeof e==="function")return e.$$typeof===Ig?null:e.displayName||e.name||null;if(typeof e==="string")return e;switch(e){case ea:return"Fragment";case os:return"Profiler";case Kd:return"StrictMode";case ss:return"Suspense";case us:return"SuspenseList";case cs:return"Activity"}if(typeof e==="object")switch(e.$$typeof){case ti:return"Portal";case xt:return e.displayName||"Context";case Zd:return(e._context.displayName||"Context")+".Consumer";case iu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lu:return t=e.displayName||null,t!==null?t:fs(e.type)||"Memo";case Ut:t=e._payload,e=e._init;try{return fs(e(t))}catch(n){}}return null}var ni=Array.isArray,A=al,N=Co,wn={pending:!1,data:null,method:null,action:null},ds=[],ta=-1;function ct(e){return{current:e}}function se(e){0>ta||(e.current=ds[ta],ds[ta]=null,ta--)}function j(e,t){ta++,ds[ta]=e.current,e.current=t}var ut=ct(null),Ei=ct(null),Ft=ct(null),Jl=ct(null);function Wl(e,t){switch(j(Ft,t),j(Ei,e),j(ut,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)?(e=e.namespaceURI)?Ad(e):0:0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ad(t),e=dp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}se(ut),j(ut,e)}function ba(){se(ut),se(Ei),se(Ft)}function hs(e){e.memoizedState!==null&&j(Jl,e);var t=ut.current,n=dp(t,e.type);t!==n&&(j(Ei,e),j(ut,n))}function $l(e){Ei.current===e&&(se(ut),se(Ei)),Jl.current===e&&(se(Jl),Hi._currentValue=wn)}var Oo,wf;function vn(e){if(Oo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Oo=t&&t[1]||"",wf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Oo+e+wf}var zo=!1;function Do(e,t){if(!e||zo)return"";zo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(p){var d=p}Reflect.construct(e,[],g)}else{try{g.call()}catch(p){d=p}e.call(g.prototype)}}else{try{throw Error()}catch(p){d=p}(g=e())&&typeof g.catch==="function"&&g.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack==="string")return[p.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),r=l[0],o=l[1];if(r&&o){var s=r.split(`
`),u=o.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===u.length)for(a=s.length-1,i=u.length-1;1<=a&&0<=i&&s[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==u[i]){var h=`
`+s[a].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=a&&0<=i);break}}}finally{zo=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?vn(n):""}function Pg(e,t){switch(e.tag){case 26:case 27:case 5:return vn(e.type);case 16:return vn("Lazy");case 13:return e.child!==t&&t!==null?vn("Suspense Fallback"):vn("Suspense");case 19:return vn("SuspenseList");case 0:case 15:return Do(e.type,!1);case 11:return Do(e.type.render,!1);case 1:return Do(e.type,!0);case 31:return vn("Activity");default:return""}}function Ef(e){try{var t="",n=null;do t+=Pg(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ms=Object.prototype.hasOwnProperty,ru=pn,Ro=pl,ev=yl,tv=vl,De=$e,nv=gl,Fd=dl,Jd=ml,Il=mn,av=hl,Wd=fl,iv=void 0,lv=void 0,Bi=null,Re=null;function jt(e){if(typeof iv==="function"&&lv(e),Re&&typeof Re.setStrictMode==="function")try{Re.setStrictMode(Bi,e)}catch(t){}}var _e=Math.clz32?Math.clz32:sv,{log:rv,LN2:ov}=Math;function sv(e){return e>>>=0,e===0?32:31-(rv(e)/ov|0)|0}var Sl=256,xl=262144,wl=4194304;function yn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Tr(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~l,a!==0?i=yn(a):(r&=o,r!==0?i=yn(r):n||(n=o&~e,n!==0&&(i=yn(n))))):(o=a&~l,o!==0?i=yn(o):r!==0?i=yn(r):n||(n=a&~e,n!==0&&(i=yn(n)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,n=t&-t,l>=n||l===32&&(n&4194048)!==0)?t:i}function Gi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function uv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $d(){var e=wl;return wl<<=1,(wl&62914560)===0&&(wl=4194304),e}function _o(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Mr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function cv(e,t,n,a,i,l){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var{entanglements:o,expirationTimes:s,hiddenUpdates:u}=e;for(n=r&~n;0<n;){var h=31-_e(n),g=1<<h;o[h]=0,s[h]=-1;var d=u[h];if(d!==null)for(u[h]=null,h=0;h<d.length;h++){var p=d[h];p!==null&&(p.lane&=-536870913)}n&=~g}a!==0&&Id(e,a,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Id(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-_e(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Pd(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-_e(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function eh(e,t){var n=t&-t;return n=(n&42)!==0?1:th(n),(n&(e.suspendedLanes|t))!==0?0:n}function th(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ou(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function nh(){var e=N.p;if(e!==0)return e;return e=window.event,e===void 0?32:xp(e.type)}function Tf(e,t){var n=N.p;try{return N.p=e,t()}finally{N.p=n}}var rn=Math.random().toString(36).slice(2),ce="__reactFiber$"+rn,Te="__reactProps$"+rn,qi="__reactContainer$"+rn,ps="__reactEvents$"+rn,fv="__reactListeners$"+rn,dv="__reactHandles$"+rn,Mf="__reactResources$"+rn,Qi="__reactMarker$"+rn;function su(e){delete e[ce],delete e[Te],delete e[ps],delete e[fv],delete e[dv]}function na(e){var t=e[ce];if(t)return t;for(var n=e.parentNode;n;){if(t=n[qi]||n[ce]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Dd(e);e!==null;){if(n=e[ce])return n;e=Dd(e)}return t}e=n,n=e.parentNode}return null}function za(e){if(e=e[ce]||e[qi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ai(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(y(33))}function da(e){var t=e[Mf];return t||(t=e[Mf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function oe(e){e[Qi]=!0}var ah=new Set,ih={};function Hn(e,t){Sa(e,t),Sa(e+"Capture",t)}function Sa(e,t){ih[e]=t;for(e=0;e<t.length;e++)ah.add(t[e])}var hv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Af={},kf={};function mv(e){if(ms.call(kf,e))return!0;if(ms.call(Af,e))return!1;if(hv.test(e))return kf[e]=!0;return Af[e]=!0,!1}function _l(e,t,n){if(mv(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function El(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function mt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function qe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function pv(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get==="function"&&typeof a.set==="function"){var{get:i,set:l}=a;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gs(e){if(!e._valueTracker){var t=lh(e)?"checked":"value";e._valueTracker=pv(e,t,""+e[t])}}function rh(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=lh(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Pl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var gv=/[\n"\\]/g;function je(e){return e.replace(gv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vs(e,t,n,a,i,l,r,o){if(e.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?e.type=r:e.removeAttribute("type"),t!=null)if(r==="number"){if(t===0&&e.value===""||e.value!=t)e.value=""+qe(t)}else e.value!==""+qe(t)&&(e.value=""+qe(t));else r!=="submit"&&r!=="reset"||e.removeAttribute("value");t!=null?ys(e,r,qe(t)):n!=null?ys(e,r,qe(n)):a!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!=="function"&&typeof i!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?e.name=""+qe(o):e.removeAttribute("name")}function oh(e,t,n,a,i,l,r,o){if(l!=null&&typeof l!=="function"&&typeof l!=="symbol"&&typeof l!=="boolean"&&(e.type=l),t!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||t!==void 0&&t!==null)){gs(e);return}n=n!=null?""+qe(n):"",t=t!=null?""+qe(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a!=null?a:i,a=typeof a!=="function"&&typeof a!=="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(e.name=r),gs(e)}function ys(e,t,n){t==="number"&&Pl(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function ha(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{n=""+qe(n),t=null;for(i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function sh(e,t,n){if(t!=null&&(t=""+qe(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qe(n):""}function uh(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(y(92));if(ni(a)){if(1<a.length)throw Error(y(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=qe(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),gs(e)}function xa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cf(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!=="number"||n===0||vv.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ch(e,t,n){if(t!=null&&typeof t!=="object")throw Error(y(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&Cf(e,i,a)}else for(var l in t)t.hasOwnProperty(l)&&Cf(e,l,t[l])}function uu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hl(e){return bv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wt(){}var bs=null;function cu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var aa=null,ma=null;function Of(e){var t=za(e);if(t&&(e=t.stateNode)){var n=e[Te]||null;e:switch(e=t.stateNode,t.type){case"input":if(vs(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+je(""+t)+'"][type="radio"]');for(t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Te]||null;if(!i)throw Error(y(90));vs(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&rh(a)}break e;case"textarea":sh(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ha(e,!!n.multiple,t,!1)}}}var Ho=!1;function fh(e,t,n){if(Ho)return e(t,n);Ho=!0;try{var a=e(t);return a}finally{if(Ho=!1,aa!==null||ma!==null){if(Ur(),aa&&(t=aa,e=ma,ma=aa=null,Of(t),e))for(t=0;t<e.length;t++)Of(e[t])}}}function Ti(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Te]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!=="function")throw Error(y(231,t,typeof n));return n}var kt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ss=!1;if(kt)try{bn={},Object.defineProperty(bn,"passive",{get:function(){Ss=!0}}),window.addEventListener("test",bn,bn),window.removeEventListener("test",bn,bn)}catch(e){Ss=!1}var bn,Xt=null,fu=null,Nl=null;function dh(){if(Nl)return Nl;var e,t=fu,n=t.length,a,i="value"in Xt?Xt.value:Xt.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===i[l-a];a++);return Nl=i.slice(e,1<a?1-a:void 0)}function Ll(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tl(){return!0}function zf(){return!1}function Me(e){function t(n,a,i,l,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Tl:zf,this.isPropagationStopped=zf,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),t}var Nn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ar=Me(Nn),Yi=K({},Nn,{view:0,detail:0}),Sv=Me(Yi),No,Lo,Wa,kr=K({},Yi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:du,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;return e!==Wa&&(Wa&&e.type==="mousemove"?(No=e.screenX-Wa.screenX,Lo=e.screenY-Wa.screenY):Lo=No=0,Wa=e),No},movementY:function(e){return"movementY"in e?e.movementY:Lo}}),Df=Me(kr),xv=K({},kr,{dataTransfer:0}),wv=Me(xv),Ev=K({},Yi,{relatedTarget:0}),Uo=Me(Ev),Tv=K({},Nn,{animationName:0,elapsedTime:0,pseudoElement:0}),Mv=Me(Tv),Av=K({},Nn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),kv=Me(Av),Cv=K({},Nn,{data:0}),Rf=Me(Cv),Ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Dv[e])?!!t[e]:!1}function du(){return Rv}var _v=K({},Yi,{key:function(e){if(e.key){var t=Ov[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ll(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:du,charCode:function(e){return e.type==="keypress"?Ll(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ll(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hv=Me(_v),Nv=K({},kr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_f=Me(Nv),Lv=K({},Yi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:du}),Uv=Me(Lv),Bv=K({},Nn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gv=Me(Bv),qv=K({},kr,{deltaX:function(e){return"deltaX"in e?e.deltaX:("wheelDeltaX"in e)?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:("wheelDeltaY"in e)?-e.wheelDeltaY:("wheelDelta"in e)?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qv=Me(qv),Yv=K({},Nn,{newState:0,oldState:0}),jv=Me(Yv),Xv=[9,13,27,32],hu=kt&&"CompositionEvent"in window,ci=null;kt&&"documentMode"in document&&(ci=document.documentMode);var Vv=kt&&"TextEvent"in window&&!ci,hh=kt&&(!hu||ci&&8<ci&&11>=ci),Hf=String.fromCharCode(32),Nf=!1;function mh(e,t){switch(e){case"keyup":return Xv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ph(e){return e=e.detail,typeof e==="object"&&"data"in e?e.data:null}var ia=!1;function Kv(e,t){switch(e){case"compositionend":return ph(t);case"keypress":if(t.which!==32)return null;return Nf=!0,Hf;case"textInput":return e=t.data,e===Hf&&Nf?null:e;default:return null}}function Zv(e,t){if(ia)return e==="compositionend"||!hu&&mh(e,t)?(e=dh(),Nl=fu=Xt=null,ia=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return hh&&t.locale!=="ko"?null:t.data;default:return null}}var Fv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fv[e.type]:t==="textarea"?!0:!1}function gh(e,t,n,a){aa?ma?ma.push(a):ma=[a]:aa=a,t=vr(t,"onChange"),0<t.length&&(n=new Ar("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var fi=null,Mi=null;function Jv(e){sp(e,0)}function Cr(e){var t=ai(e);if(rh(t))return e}function Uf(e,t){if(e==="change")return t}var vh=!1;if(kt){if(kt){if(li="oninput"in document,!li)Ul=document.createElement("div"),Ul.setAttribute("oninput","return;"),li=typeof Ul.oninput==="function";ii=li}else ii=!1;vh=ii&&(!document.documentMode||9<document.documentMode)}var ii,li,Ul;function Bf(){fi&&(fi.detachEvent("onpropertychange",yh),Mi=fi=null)}function yh(e){if(e.propertyName==="value"&&Cr(Mi)){var t=[];gh(t,Mi,e,cu(e)),fh(Jv,t)}}function Wv(e,t,n){e==="focusin"?(Bf(),fi=t,Mi=n,fi.attachEvent("onpropertychange",yh)):e==="focusout"&&Bf()}function $v(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Cr(Mi)}function Iv(e,t){if(e==="click")return Cr(t)}function Pv(e,t){if(e==="input"||e==="change")return Cr(t)}function ey(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var He=typeof Object.is==="function"?Object.is:ey;function Ai(e,t){if(He(e,t))return!0;if(typeof e!=="object"||e===null||typeof t!=="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!ms.call(t,i)||!He(e[i],t[i]))return!1}return!0}function Gf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qf(e,t){var n=Gf(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gf(n)}}function bh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?bh(e,t.parentNode):("contains"in e)?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Pl(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==="string"}catch(a){n=!1}if(n)e=t.contentWindow;else break;t=Pl(e.document)}return t}function mu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var ty=kt&&"documentMode"in document&&11>=document.documentMode,la=null,xs=null,di=null,ws=!1;function Qf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ws||la==null||la!==Pl(a)||(a=la,("selectionStart"in a)&&mu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),di&&Ai(di,a)||(di=a,a=vr(xs,"onSelect"),0<a.length&&(t=new Ar("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=la)))}function gn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ra={animationend:gn("Animation","AnimationEnd"),animationiteration:gn("Animation","AnimationIteration"),animationstart:gn("Animation","AnimationStart"),transitionrun:gn("Transition","TransitionRun"),transitionstart:gn("Transition","TransitionStart"),transitioncancel:gn("Transition","TransitionCancel"),transitionend:gn("Transition","TransitionEnd")},Bo={},xh={};kt&&(xh=document.createElement("div").style,("AnimationEvent"in window)||(delete ra.animationend.animation,delete ra.animationiteration.animation,delete ra.animationstart.animation),("TransitionEvent"in window)||delete ra.transitionend.transition);function Ln(e){if(Bo[e])return Bo[e];if(!ra[e])return e;var t=ra[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xh)return Bo[e]=t[n];return e}var wh=Ln("animationend"),Eh=Ln("animationiteration"),Th=Ln("animationstart"),ny=Ln("transitionrun"),ay=Ln("transitionstart"),iy=Ln("transitioncancel"),Mh=Ln("transitionend"),Ah=new Map,Es="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Es.push("scrollEnd");function et(e,t){Ah.set(e,t),Hn(t,[e])}var er=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},Ge=[],oa=0,pu=0;function Or(){for(var e=oa,t=pu=oa=0;t<e;){var n=Ge[t];Ge[t++]=null;var a=Ge[t];Ge[t++]=null;var i=Ge[t];Ge[t++]=null;var l=Ge[t];if(Ge[t++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}l!==0&&kh(n,i,l)}}function zr(e,t,n,a){Ge[oa++]=e,Ge[oa++]=t,Ge[oa++]=n,Ge[oa++]=a,pu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function gu(e,t,n,a){return zr(e,t,n,a),tr(e)}function Un(e,t){return zr(e,null,null,t),tr(e)}function kh(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,l=e.return;l!==null;)l.childLanes|=n,a=l.alternate,a!==null&&(a.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-_e(n),e=l.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),l):null}function tr(e){if(50<xi)throw xi=0,Xs=null,Error(y(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var sa={};function ly(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oe(e,t,n,a){return new ly(e,t,n,a)}function vu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tt(e,t){var n=e.alternate;return n===null?(n=Oe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ch(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bl(e,t,n,a,i,l){var r=0;if(a=e,typeof e==="function")vu(e)&&(r=1);else if(typeof e==="string")r=f0(e,n,ut.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case cs:return e=Oe(31,n,t,i),e.elementType=cs,e.lanes=l,e;case ea:return En(n.children,i,l,t);case Kd:r=8,i|=24;break;case os:return e=Oe(12,n,t,i|2),e.elementType=os,e.lanes=l,e;case ss:return e=Oe(13,n,t,i),e.elementType=ss,e.lanes=l,e;case us:return e=Oe(19,n,t,i),e.elementType=us,e.lanes=l,e;default:if(typeof e==="object"&&e!==null)switch(e.$$typeof){case xt:r=10;break e;case Zd:r=9;break e;case iu:r=11;break e;case lu:r=14;break e;case Ut:r=16,a=null;break e}r=29,n=Error(y(130,e===null?"null":typeof e,"")),a=null}return t=Oe(r,n,t,i),t.elementType=e,t.type=a,t.lanes=l,t}function En(e,t,n,a){return e=Oe(7,e,a,t),e.lanes=n,e}function Go(e,t,n){return e=Oe(6,e,null,t),e.lanes=n,e}function Oh(e){var t=Oe(18,null,null,0);return t.stateNode=e,t}function qo(e,t,n){return t=Oe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yf=new WeakMap;function Xe(e,t){if(typeof e==="object"&&e!==null){var n=Yf.get(e);if(n!==void 0)return n;return t={value:e,source:t,stack:Ef(t)},Yf.set(e,t),t}return{value:e,source:t,stack:Ef(t)}}var ua=[],ca=0,nr=null,ki=0,Qe=[],Ye=0,tn=null,rt=1,ot="";function bt(e,t){ua[ca++]=ki,ua[ca++]=nr,nr=e,ki=t}function zh(e,t,n){Qe[Ye++]=rt,Qe[Ye++]=ot,Qe[Ye++]=tn,tn=e;var a=rt;e=ot;var i=32-_e(a)-1;a&=~(1<<i),n+=1;var l=32-_e(t)+i;if(30<l){var r=i-i%5;l=(a&(1<<r)-1).toString(32),a>>=r,i-=r,rt=1<<32-_e(t)+i|n<<i|a,ot=l+e}else rt=1<<l|n<<i|a,ot=e}function yu(e){e.return!==null&&(bt(e,1),zh(e,1,0))}function bu(e){for(;e===nr;)nr=ua[--ca],ua[ca]=null,ki=ua[--ca],ua[ca]=null;for(;e===tn;)tn=Qe[--Ye],Qe[Ye]=null,ot=Qe[--Ye],Qe[Ye]=null,rt=Qe[--Ye],Qe[Ye]=null}function Dh(e,t){Qe[Ye++]=rt,Qe[Ye++]=ot,Qe[Ye++]=tn,rt=t.id,ot=t.overflow,tn=e}var fe=null,V=null,_=!1,Jt=null,Ve=!1,Ts=Error(y(519));function nn(e){var t=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ci(Xe(t,e)),Ts}function jf(e){var{stateNode:t,type:n,memoizedProps:a}=e;switch(t[ce]=e,t[Te]=a,n){case"dialog":z("cancel",t),z("close",t);break;case"iframe":case"object":case"embed":z("load",t);break;case"video":case"audio":for(n=0;n<Ri.length;n++)z(Ri[n],t);break;case"source":z("error",t);break;case"img":case"image":case"link":z("error",t),z("load",t);break;case"details":z("toggle",t);break;case"input":z("invalid",t),oh(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":z("invalid",t);break;case"textarea":z("invalid",t),uh(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||fp(t.textContent,n)?(a.popover!=null&&(z("beforetoggle",t),z("toggle",t)),a.onScroll!=null&&z("scroll",t),a.onScrollEnd!=null&&z("scrollend",t),a.onClick!=null&&(t.onclick=wt),t=!0):t=!1,t||nn(e,!0)}function Xf(e){for(fe=e.return;fe;)switch(fe.tag){case 5:case 31:case 13:Ve=!1;return;case 27:case 3:Ve=!0;return;default:fe=fe.return}}function Jn(e){if(e!==fe)return!1;if(!_)return Xf(e),_=!0,!1;var t=e.tag,n;if(n=t!==3&&t!==27){if(n=t===5)n=e.type,n=!(n!=="form"&&n!=="button")||$s(e.type,e.memoizedProps);n=!n}if(n&&V&&nn(e),Xf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));V=zd(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));V=zd(e)}else t===27?(t=V,on(e.type)?(e=tu,tu=null,V=e):V=t):V=fe?Fe(e.stateNode.nextSibling):null;return!0}function On(){V=fe=null,_=!1}function Qo(){var e=Jt;return e!==null&&(we===null?we=e:we.push.apply(we,e),Jt=null),e}function Ci(e){Jt===null?Jt=[e]:Jt.push(e)}var Ms=ct(null),Bn=null,Et=null;function Gt(e,t,n){j(Ms,t._currentValue),t._currentValue=n}function Mt(e){e._currentValue=Ms.current,se(Ms)}function As(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function ks(e,t,n,a){var i=e.child;i!==null&&(i.return=e);for(;i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;e:for(;l!==null;){var o=l;l=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){l.lanes|=n,o=l.alternate,o!==null&&(o.lanes|=n),As(l.return,n,e),a||(r=null);break e}l=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(y(341));r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),As(r,n,e),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Da(e,t,n,a){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(y(387));if(r=r.memoizedProps,r!==null){var o=i.type;He(i.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(i===Jl.current){if(r=i.alternate,r===null)throw Error(y(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Hi):e=[Hi])}i=i.return}e!==null&&ks(t,e,n,a),t.flags|=262144}function ar(e){for(e=e.firstContext;e!==null;){if(!He(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function zn(e){Bn=e,Et=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function de(e){return Rh(Bn,e)}function Ml(e,t){return Bn===null&&zn(e),Rh(e,t)}function Rh(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Et===null){if(e===null)throw Error(y(308));Et=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Et=Et.next=t;return n}var ry=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},oy=pn,sy=mn,ae={$$typeof:xt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Su(){return{controller:new ry,data:new Map,refCount:0}}function ji(e){e.refCount--,e.refCount===0&&oy(sy,function(){e.controller.abort()})}var hi=null,Cs=0,wa=0,pa=null;function uy(e,t){if(hi===null){var n=hi=[];Cs=0,wa=Vu(),pa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Cs++,t.then(Vf,Vf),t}function Vf(){if(--Cs===0&&hi!==null){pa!==null&&(pa.status="fulfilled");var e=hi;hi=null,wa=0,pa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function cy(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){a.status="rejected",a.reason=i;for(i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Kf=A.S;A.S=function(e,t){jm=De(),typeof t==="object"&&t!==null&&typeof t.then==="function"&&uy(e,t),Kf!==null&&Kf(e,t)};var Tn=ct(null);function xu(){var e=Tn.current;return e!==null?e:Y.pooledCache}function Gl(e,t){t===null?j(Tn,Tn.current):j(Tn,t.pool)}function _h(){var e=xu();return e===null?null:{parent:ae._currentValue,pool:e}}var Ra=Error(y(460)),wu=Error(y(474)),Dr=Error(y(542)),ir={then:function(){}};function Zf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Hh(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wt,wt),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jf(e),e;default:if(typeof t.status==="string")t.then(wt,wt);else{if(e=Y,e!==null&&100<e.shellSuspendCounter)throw Error(y(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Jf(e),e}throw Mn=t,Ra}}function Sn(e){try{var t=e._init;return t(e._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw Mn=n,Ra;throw n}}var Mn=null;function Ff(){if(Mn===null)throw Error(y(459));var e=Mn;return Mn=null,e}function Jf(e){if(e===Ra||e===Dr)throw Error(y(483))}var ga=null,Oi=0;function Al(e){var t=Oi;return Oi+=1,ga===null&&(ga=[]),Hh(ga,e,t)}function $a(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function kl(e,t){if(t.$$typeof===Wg)throw Error(y(525));throw e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Nh(e){function t(f,c){if(e){var m=f.deletions;m===null?(f.deletions=[c],f.flags|=16):m.push(c)}}function n(f,c){if(!e)return null;for(;c!==null;)t(f,c),c=c.sibling;return null}function a(f){for(var c=new Map;f!==null;)f.key!==null?c.set(f.key,f):c.set(f.index,f),f=f.sibling;return c}function i(f,c){return f=Tt(f,c),f.index=0,f.sibling=null,f}function l(f,c,m){if(f.index=m,!e)return f.flags|=1048576,c;if(m=f.alternate,m!==null)return m=m.index,m<c?(f.flags|=67108866,c):m;return f.flags|=67108866,c}function r(f){return e&&f.alternate===null&&(f.flags|=67108866),f}function o(f,c,m,v){if(c===null||c.tag!==6)return c=Go(m,f.mode,v),c.return=f,c;return c=i(c,m),c.return=f,c}function s(f,c,m,v){var w=m.type;if(w===ea)return h(f,c,m.props.children,v,m.key);if(c!==null&&(c.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Ut&&Sn(w)===c.type))return c=i(c,m.props),$a(c,m),c.return=f,c;return c=Bl(m.type,m.key,m.props,null,f.mode,v),$a(c,m),c.return=f,c}function u(f,c,m,v){if(c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation)return c=qo(m,f.mode,v),c.return=f,c;return c=i(c,m.children||[]),c.return=f,c}function h(f,c,m,v,w){if(c===null||c.tag!==7)return c=En(m,f.mode,v,w),c.return=f,c;return c=i(c,m),c.return=f,c}function g(f,c,m){if(typeof c==="string"&&c!==""||typeof c==="number"||typeof c==="bigint")return c=Go(""+c,f.mode,m),c.return=f,c;if(typeof c==="object"&&c!==null){switch(c.$$typeof){case bl:return m=Bl(c.type,c.key,c.props,null,f.mode,m),$a(m,c),m.return=f,m;case ti:return c=qo(c,f.mode,m),c.return=f,c;case Ut:return c=Sn(c),g(f,c,m)}if(ni(c)||Ja(c))return c=En(c,f.mode,m,null),c.return=f,c;if(typeof c.then==="function")return g(f,Al(c),m);if(c.$$typeof===xt)return g(f,Ml(f,c),m);kl(f,c)}return null}function d(f,c,m,v){var w=c!==null?c.key:null;if(typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint")return w!==null?null:o(f,c,""+m,v);if(typeof m==="object"&&m!==null){switch(m.$$typeof){case bl:return m.key===w?s(f,c,m,v):null;case ti:return m.key===w?u(f,c,m,v):null;case Ut:return m=Sn(m),d(f,c,m,v)}if(ni(m)||Ja(m))return w!==null?null:h(f,c,m,v,null);if(typeof m.then==="function")return d(f,c,Al(m),v);if(m.$$typeof===xt)return d(f,c,Ml(f,m),v);kl(f,m)}return null}function p(f,c,m,v,w){if(typeof v==="string"&&v!==""||typeof v==="number"||typeof v==="bigint")return f=f.get(m)||null,o(c,f,""+v,w);if(typeof v==="object"&&v!==null){switch(v.$$typeof){case bl:return f=f.get(v.key===null?m:v.key)||null,s(c,f,v,w);case ti:return f=f.get(v.key===null?m:v.key)||null,u(c,f,v,w);case Ut:return v=Sn(v),p(f,c,m,v,w)}if(ni(v)||Ja(v))return f=f.get(m)||null,h(c,f,v,w,null);if(typeof v.then==="function")return p(f,c,m,Al(v),w);if(v.$$typeof===xt)return p(f,c,m,Ml(c,v),w);kl(c,v)}return null}function b(f,c,m,v){for(var w=null,T=null,x=c,E=c=0,M=null;x!==null&&E<m.length;E++){x.index>E?(M=x,x=null):M=x.sibling;var O=d(f,x,m[E],v);if(O===null){x===null&&(x=M);break}e&&x&&O.alternate===null&&t(f,x),c=l(O,c,E),T===null?w=O:T.sibling=O,T=O,x=M}if(E===m.length)return n(f,x),_&&bt(f,E),w;if(x===null){for(;E<m.length;E++)x=g(f,m[E],v),x!==null&&(c=l(x,c,E),T===null?w=x:T.sibling=x,T=x);return _&&bt(f,E),w}for(x=a(x);E<m.length;E++)M=p(x,f,E,m[E],v),M!==null&&(e&&M.alternate!==null&&x.delete(M.key===null?E:M.key),c=l(M,c,E),T===null?w=M:T.sibling=M,T=M);return e&&x.forEach(function(F){return t(f,F)}),_&&bt(f,E),w}function S(f,c,m,v){if(m==null)throw Error(y(151));for(var w=null,T=null,x=c,E=c=0,M=null,O=m.next();x!==null&&!O.done;E++,O=m.next()){x.index>E?(M=x,x=null):M=x.sibling;var F=d(f,x,O.value,v);if(F===null){x===null&&(x=M);break}e&&x&&F.alternate===null&&t(f,x),c=l(F,c,E),T===null?w=F:T.sibling=F,T=F,x=M}if(O.done)return n(f,x),_&&bt(f,E),w;if(x===null){for(;!O.done;E++,O=m.next())O=g(f,O.value,v),O!==null&&(c=l(O,c,E),T===null?w=O:T.sibling=O,T=O);return _&&bt(f,E),w}for(x=a(x);!O.done;E++,O=m.next())O=p(x,f,E,O.value,v),O!==null&&(e&&O.alternate!==null&&x.delete(O.key===null?E:O.key),c=l(O,c,E),T===null?w=O:T.sibling=O,T=O);return e&&x.forEach(function(tt){return t(f,tt)}),_&&bt(f,E),w}function k(f,c,m,v){if(typeof m==="object"&&m!==null&&m.type===ea&&m.key===null&&(m=m.props.children),typeof m==="object"&&m!==null){switch(m.$$typeof){case bl:e:{for(var w=m.key;c!==null;){if(c.key===w){if(w=m.type,w===ea){if(c.tag===7){n(f,c.sibling),v=i(c,m.props.children),v.return=f,f=v;break e}}else if(c.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Ut&&Sn(w)===c.type){n(f,c.sibling),v=i(c,m.props),$a(v,m),v.return=f,f=v;break e}n(f,c);break}else t(f,c);c=c.sibling}m.type===ea?(v=En(m.props.children,f.mode,v,m.key),v.return=f,f=v):(v=Bl(m.type,m.key,m.props,null,f.mode,v),$a(v,m),v.return=f,f=v)}return r(f);case ti:e:{for(w=m.key;c!==null;){if(c.key===w)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){n(f,c.sibling),v=i(c,m.children||[]),v.return=f,f=v;break e}else{n(f,c);break}else t(f,c);c=c.sibling}v=qo(m,f.mode,v),v.return=f,f=v}return r(f);case Ut:return m=Sn(m),k(f,c,m,v)}if(ni(m))return b(f,c,m,v);if(Ja(m)){if(w=Ja(m),typeof w!=="function")throw Error(y(150));return m=w.call(m),S(f,c,m,v)}if(typeof m.then==="function")return k(f,c,Al(m),v);if(m.$$typeof===xt)return k(f,c,Ml(f,m),v);kl(f,m)}return typeof m==="string"&&m!==""||typeof m==="number"||typeof m==="bigint"?(m=""+m,c!==null&&c.tag===6?(n(f,c.sibling),v=i(c,m),v.return=f,f=v):(n(f,c),v=Go(m,f.mode,v),v.return=f,f=v),r(f)):n(f,c)}return function(f,c,m,v){try{Oi=0;var w=k(f,c,m,v);return ga=null,w}catch(x){if(x===Ra||x===Dr)throw x;var T=Oe(29,x,null,f.mode);return T.lanes=v,T.return=f,T}finally{}}}var Dn=Nh(!0),Lh=Nh(!1),Bt=!1;function Eu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Os(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function An(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function kn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(H&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=tr(e),kh(e,null,n),t}return zr(e,a,t,n),tr(e)}function mi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Pd(e,n)}}function Yo(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var zs=!1;function pi(){if(zs){var e=pa;if(e!==null)throw e}}function gi(e,t,n,a){zs=!1;var i=e.updateQueue;Bt=!1;var{firstBaseUpdate:l,lastBaseUpdate:r}=i,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,u=s.next;s.next=null,r===null?l=u:r.next=u,r=s;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=s))}if(l!==null){var g=i.baseState;r=0,h=u=s=null,o=l;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(R&d)===d:(a&d)===d){d!==0&&d===wa&&(zs=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var b=e,S=o;d=t;var k=n;switch(S.tag){case 1:if(b=S.payload,typeof b==="function"){g=b.call(k,g,d);break e}g=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=S.payload,d=typeof b==="function"?b.call(k,g,d):b,d===null||d===void 0)break e;g=K({},g,d);break e;case 2:Bt=!0}}d=o.callback,d!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=p,s=g):h=h.next=p,r|=d;if(o=o.next,o===null)if(o=i.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}while(1);h===null&&(s=g),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=h,l===null&&(i.shared.lanes=0),ln|=r,e.lanes=r,e.memoizedState=g}}function Uh(e,t){if(typeof e!=="function")throw Error(y(191,e));e.call(t)}function Bh(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Uh(n[e],t)}var Ea=ct(null),lr=ct(0);function Wf(e,t){e=Dt,j(lr,e),j(Ea,t),Dt=e|t.baseLanes}function Ds(){j(lr,Dt),j(Ea,Ea.current)}function Tu(){Dt=lr.current,se(Ea),se(lr)}var Ne=ct(null),Ke=null;function qt(e){var t=e.alternate;j(P,P.current&1),j(Ne,e),Ke===null&&(t===null||Ea.current!==null?Ke=e:t.memoizedState!==null&&(Ke=e))}function Rs(e){j(P,P.current),j(Ne,e),Ke===null&&(Ke=e)}function Gh(e){e.tag===22?(j(P,P.current),j(Ne,e),Ke===null&&(Ke=e)):Qt(e)}function Qt(){j(P,P.current),j(Ne,Ne.current)}function Ce(e){se(Ne),Ke===e&&(Ke=null),se(P)}var P=ct(0);function rr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ps(n)||eu(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ct=0,C=null,Q=null,te=null,or=!1,va=!1,Rn=!1,sr=0,zi=0,ya=null,fy=0;function W(){throw Error(y(321))}function Mu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!He(e[n],t[n]))return!1;return!0}function Au(e,t,n,a,i,l){return Ct=l,C=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,A.H=e===null||e.memoizedState===null?gm:Uu,Rn=!1,l=n(a,i),Rn=!1,va&&(l=Qh(t,n,a,i)),qh(e),l}function qh(e){A.H=Di;var t=Q!==null&&Q.next!==null;if(Ct=0,te=Q=C=null,or=!1,zi=0,ya=null,t)throw Error(y(300));e===null||ie||(e=e.dependencies,e!==null&&ar(e)&&(ie=!0))}function Qh(e,t,n,a){C=e;var i=0;do{if(va&&(ya=null),zi=0,va=!1,25<=i)throw Error(y(301));if(i+=1,te=Q=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}A.H=vm,l=t(n,a)}while(va);return l}function dy(){var e=A.H,t=e.useState()[0];return t=typeof t.then==="function"?Xi(t):t,e=e.useState()[0],(Q!==null?Q.memoizedState:null)!==e&&(C.flags|=1024),t}function ku(){var e=sr!==0;return sr=0,e}function Cu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ou(e){if(or){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}or=!1}Ct=0,te=Q=C=null,va=!1,zi=sr=0,ya=null}function ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?C.memoizedState=te=e:te=te.next=e,te}function ee(){if(Q===null){var e=C.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=te===null?C.memoizedState:te.next;if(t!==null)te=t,Q=e;else{if(e===null){if(C.alternate===null)throw Error(y(467));throw Error(y(310))}Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},te===null?C.memoizedState=te=e:te=te.next=e}return te}function Rr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xi(e){var t=zi;return zi+=1,ya===null&&(ya=[]),e=Hh(ya,e,t),t=C,(te===null?t.memoizedState:te.next)===null&&(t=t.alternate,A.H=t===null||t.memoizedState===null?gm:Uu),e}function _r(e){if(e!==null&&typeof e==="object"){if(typeof e.then==="function")return Xi(e);if(e.$$typeof===xt)return de(e)}throw Error(y(438,String(e)))}function zu(e){var t=null,n=C.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=C.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Rr(),C.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=$g;return t.index++,n}function Ot(e,t){return typeof t==="function"?t(e):t}function ql(e){var t=ee();return Du(t,Q,e)}function Du(e,t,n){var a=e.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=n;var i=e.baseQueue,l=a.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}t.baseQueue=i=l,a.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var o=r=null,s=null,u=t,h=!1;do{var g=u.lane&-536870913;if(g!==u.lane?(R&g)===g:(Ct&g)===g){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),g===wa&&(h=!0);else if((Ct&d)===d){u=u.next,d===wa&&(h=!0);continue}else g={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=g,r=l):s=s.next=g,C.lanes|=d,ln|=d;g=u.action,Rn&&n(l,g),l=u.hasEagerState?u.eagerState:n(l,g)}else d={lane:g,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=d,r=l):s=s.next=d,C.lanes|=g,ln|=g;u=u.next}while(u!==null&&u!==t);if(s===null?r=l:s.next=o,!He(l,e.memoizedState)&&(ie=!0,h&&(n=pa,n!==null)))throw n;e.memoizedState=l,e.baseState=r,e.baseQueue=s,a.lastRenderedState=l}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function jo(e){var t=ee(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var{dispatch:a,pending:i}=n,l=t.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do l=e(l,r.action),r=r.next;while(r!==i);He(l,t.memoizedState)||(ie=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,a]}function Yh(e,t,n){var a=C,i=ee(),l=_;if(l){if(n===void 0)throw Error(y(407));n=n()}else n=t();var r=!He((Q||i).memoizedState,n);if(r&&(i.memoizedState=n,ie=!0),i=i.queue,Ru(Vh.bind(null,a,i,e),[e]),i.getSnapshot!==t||r||te!==null&&te.memoizedState.tag&1){if(a.flags|=2048,Ta(9,{destroy:void 0},Xh.bind(null,a,i,n,t),null),Y===null)throw Error(y(349));l||(Ct&127)!==0||jh(a,t,n)}return n}function jh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=C.updateQueue,t===null?(t=Rr(),C.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Xh(e,t,n,a){t.value=n,t.getSnapshot=a,Kh(t)&&Zh(e)}function Vh(e,t,n){return n(function(){Kh(t)&&Zh(e)})}function Kh(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!He(e,n)}catch(a){return!0}}function Zh(e){var t=Un(e,2);t!==null&&Ee(t,e,2)}function _s(e){var t=ye();if(typeof e==="function"){var n=e;if(e=n(),Rn){jt(!0);try{n()}finally{jt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ot,lastRenderedState:e},t}function Fh(e,t,n,a){return e.baseState=n,Du(e,Q,typeof a==="function"?a:Ot)}function hy(e,t,n,a,i){if(Nr(e))throw Error(y(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};A.T!==null?n(!0):l.isTransition=!1,a(l),n=t.pending,n===null?(l.next=t.pending=l,Jh(t,l)):(l.next=n.next,t.pending=n.next=l)}}function Jh(e,t){var{action:n,payload:a}=t,i=e.state;if(t.isTransition){var l=A.T,r={};A.T=r;try{var o=n(i,a),s=A.S;s!==null&&s(r,o),$f(e,t,o)}catch(u){Hs(e,t,u)}finally{l!==null&&r.types!==null&&(l.types=r.types),A.T=l}}else try{l=n(i,a),$f(e,t,l)}catch(u){Hs(e,t,u)}}function $f(e,t,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(a){If(e,t,a)},function(a){return Hs(e,t,a)}):If(e,t,n)}function If(e,t,n){t.status="fulfilled",t.value=n,Wh(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Jh(e,n)))}function Hs(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Wh(t),t=t.next;while(t!==a)}e.action=null}function Wh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $h(e,t){return t}function Pf(e,t){if(_){var n=Y.formState;if(n!==null){e:{var a=C;if(_){if(V){t:{var i=V;for(var l=Ve;i.nodeType!==8;){if(!l){i=null;break t}if(i=Fe(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){V=Fe(i.nextSibling),a=i.data==="F!";break e}}nn(a)}a=!1}a&&(t=n[0])}}return n=ye(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$h,lastRenderedState:t},n.queue=a,n=hm.bind(null,C,a),a.dispatch=n,a=_s(!1),l=Lu.bind(null,C,!1,a.queue),a=ye(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=hy.bind(null,C,i,l,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function ed(e){var t=ee();return Ih(t,Q,e)}function Ih(e,t,n){if(t=Du(e,t,$h)[0],e=ql(Ot)[0],typeof t==="object"&&t!==null&&typeof t.then==="function")try{var a=Xi(t)}catch(r){if(r===Ra)throw Dr;throw r}else a=t;t=ee();var i=t.queue,l=i.dispatch;return n!==t.memoizedState&&(C.flags|=2048,Ta(9,{destroy:void 0},my.bind(null,i,n),null)),[a,l,e]}function my(e,t){e.action=t}function td(e){var t=ee(),n=Q;if(n!==null)return Ih(t,n,e);ee(),t=t.memoizedState,n=ee();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Ta(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=C.updateQueue,t===null&&(t=Rr(),C.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Ph(){return ee().memoizedState}function Ql(e,t,n,a){var i=ye();C.flags|=e,i.memoizedState=Ta(1|t,{destroy:void 0},n,a===void 0?null:a)}function Hr(e,t,n,a){var i=ee();a=a===void 0?null:a;var l=i.memoizedState.inst;Q!==null&&a!==null&&Mu(a,Q.memoizedState.deps)?i.memoizedState=Ta(t,l,n,a):(C.flags|=e,i.memoizedState=Ta(1|t,l,n,a))}function nd(e,t){Ql(8390656,8,e,t)}function Ru(e,t){Hr(2048,8,e,t)}function py(e){C.flags|=4;var t=C.updateQueue;if(t===null)t=Rr(),C.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function em(e){var t=ee().memoizedState;return py({ref:t,nextImpl:e}),function(){if((H&2)!==0)throw Error(y(440));return t.impl.apply(void 0,arguments)}}function tm(e,t){return Hr(4,2,e,t)}function nm(e,t){return Hr(4,4,e,t)}function am(e,t){if(typeof t==="function"){e=e();var n=t(e);return function(){typeof n==="function"?n():t(null)}}if(t!==null&&t!==void 0)return e=e(),t.current=e,function(){t.current=null}}function im(e,t,n){n=n!==null&&n!==void 0?n.concat([e]):null,Hr(4,4,am.bind(null,t,e),n)}function _u(){}function lm(e,t){var n=ee();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Mu(t,a[1]))return a[0];return n.memoizedState=[e,t],e}function rm(e,t){var n=ee();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Mu(t,a[1]))return a[0];if(a=e(),Rn){jt(!0);try{e()}finally{jt(!1)}}return n.memoizedState=[a,t],a}function Hu(e,t,n){if(n===void 0||(Ct&1073741824)!==0&&(R&261930)===0)return e.memoizedState=t;return e.memoizedState=n,e=Vm(),C.lanes|=e,ln|=e,n}function om(e,t,n,a){if(He(n,t))return n;if(Ea.current!==null)return e=Hu(e,n,a),He(e,t)||(ie=!0),e;if((Ct&42)===0||(Ct&1073741824)!==0&&(R&261930)===0)return ie=!0,e.memoizedState=n;return e=Vm(),C.lanes|=e,ln|=e,t}function sm(e,t,n,a,i){var l=N.p;N.p=l!==0&&8>l?l:8;var r=A.T,o={};A.T=o,Lu(e,!1,t,n);try{var s=i(),u=A.S;if(u!==null&&u(o,s),s!==null&&typeof s==="object"&&typeof s.then==="function"){var h=cy(s,a);vi(e,t,h,Ze(e))}else vi(e,t,a,Ze(e))}catch(g){vi(e,t,{then:function(){},status:"rejected",reason:g},Ze())}finally{N.p=l,r!==null&&o.types!==null&&(r.types=o.types),A.T=r}}function gy(){}function Ns(e,t,n,a){if(e.tag!==5)throw Error(y(476));var i=um(e).queue;sm(e,i,t,wn,n===null?gy:function(){return cm(e),n(a)})}function um(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:wn,baseState:wn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ot,lastRenderedState:wn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ot,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cm(e){var t=um(e);t.next===null&&(t=e.alternate.memoizedState),vi(e,t.next.queue,{},Ze())}function Nu(){return de(Hi)}function fm(){return ee().memoizedState}function dm(){return ee().memoizedState}function vy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ze();e=An(n);var a=kn(t,e,n);a!==null&&(Ee(a,t,n),mi(a,t,n)),t={cache:Su()},e.payload=t;return}t=t.return}}function yy(e,t,n){var a=Ze();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nr(e)?mm(t,n):(n=gu(e,t,n,a),n!==null&&(Ee(n,e,a),pm(n,t,a)))}function hm(e,t,n){var a=Ze();vi(e,t,n,a)}function vi(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Nr(e))mm(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,o=l(r,n);if(i.hasEagerState=!0,i.eagerState=o,He(o,r))return zr(e,t,i,0),Y===null&&Or(),!1}catch(s){}finally{}if(n=gu(e,t,i,a),n!==null)return Ee(n,e,a),pm(n,t,a),!0}return!1}function Lu(e,t,n,a){if(a={lane:2,revertLane:Vu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nr(e)){if(t)throw Error(y(479))}else t=gu(e,n,a,2),t!==null&&Ee(t,e,2)}function Nr(e){var t=e.alternate;return e===C||t!==null&&t===C}function mm(e,t){va=or=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Pd(e,n)}}var Di={readContext:de,use:_r,useCallback:W,useContext:W,useEffect:W,useImperativeHandle:W,useLayoutEffect:W,useInsertionEffect:W,useMemo:W,useReducer:W,useRef:W,useState:W,useDebugValue:W,useDeferredValue:W,useTransition:W,useSyncExternalStore:W,useId:W,useHostTransitionStatus:W,useFormState:W,useActionState:W,useOptimistic:W,useMemoCache:W,useCacheRefresh:W};Di.useEffectEvent=W;var gm={readContext:de,use:_r,useCallback:function(e,t){return ye().memoizedState=[e,t===void 0?null:t],e},useContext:de,useEffect:nd,useImperativeHandle:function(e,t,n){n=n!==null&&n!==void 0?n.concat([e]):null,Ql(4194308,4,am.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ql(4194308,4,e,t)},useInsertionEffect:function(e,t){Ql(4,2,e,t)},useMemo:function(e,t){var n=ye();t=t===void 0?null:t;var a=e();if(Rn){jt(!0);try{e()}finally{jt(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=ye();if(n!==void 0){var i=n(t);if(Rn){jt(!0);try{n(t)}finally{jt(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=yy.bind(null,C,e),[a.memoizedState,e]},useRef:function(e){var t=ye();return e={current:e},t.memoizedState=e},useState:function(e){e=_s(e);var t=e.queue,n=hm.bind(null,C,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_u,useDeferredValue:function(e,t){var n=ye();return Hu(n,e,t)},useTransition:function(){var e=_s(!1);return e=sm.bind(null,C,e.queue,!0,!1),ye().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=C,i=ye();if(_){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),Y===null)throw Error(y(349));(R&127)!==0||jh(a,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,nd(Vh.bind(null,a,l,e),[e]),a.flags|=2048,Ta(9,{destroy:void 0},Xh.bind(null,a,l,n,t),null),n},useId:function(){var e=ye(),t=Y.identifierPrefix;if(_){var n=ot,a=rt;n=(a&~(1<<32-_e(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=sr++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=fy++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Nu,useFormState:Pf,useActionState:Pf,useOptimistic:function(e){var t=ye();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Lu.bind(null,C,!0,n),n.dispatch=t,[e,t]},useMemoCache:zu,useCacheRefresh:function(){return ye().memoizedState=vy.bind(null,C)},useEffectEvent:function(e){var t=ye(),n={impl:e};return t.memoizedState=n,function(){if((H&2)!==0)throw Error(y(440));return n.impl.apply(void 0,arguments)}}},Uu={readContext:de,use:_r,useCallback:lm,useContext:de,useEffect:Ru,useImperativeHandle:im,useInsertionEffect:tm,useLayoutEffect:nm,useMemo:rm,useReducer:ql,useRef:Ph,useState:function(){return ql(Ot)},useDebugValue:_u,useDeferredValue:function(e,t){var n=ee();return om(n,Q.memoizedState,e,t)},useTransition:function(){var e=ql(Ot)[0],t=ee().memoizedState;return[typeof e==="boolean"?e:Xi(e),t]},useSyncExternalStore:Yh,useId:fm,useHostTransitionStatus:Nu,useFormState:ed,useActionState:ed,useOptimistic:function(e,t){var n=ee();return Fh(n,Q,e,t)},useMemoCache:zu,useCacheRefresh:dm};Uu.useEffectEvent=em;var vm={readContext:de,use:_r,useCallback:lm,useContext:de,useEffect:Ru,useImperativeHandle:im,useInsertionEffect:tm,useLayoutEffect:nm,useMemo:rm,useReducer:jo,useRef:Ph,useState:function(){return jo(Ot)},useDebugValue:_u,useDeferredValue:function(e,t){var n=ee();return Q===null?Hu(n,e,t):om(n,Q.memoizedState,e,t)},useTransition:function(){var e=jo(Ot)[0],t=ee().memoizedState;return[typeof e==="boolean"?e:Xi(e),t]},useSyncExternalStore:Yh,useId:fm,useHostTransitionStatus:Nu,useFormState:td,useActionState:td,useOptimistic:function(e,t){var n=ee();if(Q!==null)return Fh(n,Q,e,t);return n.baseState=e,[e,n.queue.dispatch]},useMemoCache:zu,useCacheRefresh:dm};vm.useEffectEvent=em;function Xo(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n===null||n===void 0?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ls={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Ze(),i=An(a);i.payload=t,n!==void 0&&n!==null&&(i.callback=n),t=kn(e,i,a),t!==null&&(Ee(t,e,a),mi(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Ze(),i=An(a);i.tag=1,i.payload=t,n!==void 0&&n!==null&&(i.callback=n),t=kn(e,i,a),t!==null&&(Ee(t,e,a),mi(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ze(),a=An(n);a.tag=2,t!==void 0&&t!==null&&(a.callback=t),t=kn(e,a,n),t!==null&&(Ee(t,e,n),mi(t,e,n))}};function ad(e,t,n,a,i,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate==="function"?e.shouldComponentUpdate(a,l,r):t.prototype&&t.prototype.isPureReactComponent?!Ai(n,a)||!Ai(i,l):!0}function id(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps==="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps==="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Ls.enqueueReplaceState(t,t.state,null)}function _n(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=K({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function by(e){er(e)}function Sy(e){console.error(e)}function xy(e){er(e)}function ur(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function ld(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Us(e,t,n){return n=An(n),n.tag=3,n.payload={element:null},n.callback=function(){ur(e,t)},n}function ym(e){return e=An(e),e.tag=3,e}function bm(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i==="function"){var l=a.value;e.payload=function(){return i(l)},e.callback=function(){ld(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(e.callback=function(){ld(t,n,a),typeof i!=="function"&&(Wt===null?Wt=new Set([this]):Wt.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function wy(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a==="object"&&typeof a.then==="function"){if(t=n.alternate,t!==null&&Da(t,n,i,!0),n=Ne.current,n!==null){switch(n.tag){case 31:case 13:return Ke===null?mr():n.alternate===null&&I===0&&(I=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===ir?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),ts(e,a,i)),!1;case 22:return n.flags|=65536,a===ir?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),ts(e,a,i)),!1}throw Error(y(435,n.tag))}return ts(e,a,i),mr(),!1}if(_)return t=Ne.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Ts&&(e=Error(y(422),{cause:a}),Ci(Xe(e,n)))):(a!==Ts&&(t=Error(y(423),{cause:a}),Ci(Xe(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=Xe(a,n),i=Us(e.stateNode,a,i),Yo(e,i),I!==4&&(I=2)),!1;var l=Error(y(520),{cause:a});if(l=Xe(l,n),Si===null?Si=[l]:Si.push(l),I!==4&&(I=2),t===null)return!0;a=Xe(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Us(n.stateNode,a,e),Yo(n,e),!1;case 1:if(t=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError==="function"||l!==null&&typeof l.componentDidCatch==="function"&&(Wt===null||!Wt.has(l))))return n.flags|=65536,i&=-i,n.lanes|=i,i=ym(i),bm(i,e,n,a),Yo(n,i),!1}n=n.return}while(n!==null);return!1}var Bu=Error(y(461)),ie=!1;function ue(e,t,n,a){t.child=e===null?Lh(t,null,n,a):Dn(t,e.child,n,a)}function rd(e,t,n,a,i){n=n.render;var l=t.ref;if("ref"in a){var r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}else r=a;if(zn(t),a=Au(e,t,n,r,l,i),o=ku(),e!==null&&!ie)return Cu(e,t,i),zt(e,t,i);return _&&o&&yu(t),t.flags|=1,ue(e,t,a,i),t.child}function od(e,t,n,a,i){if(e===null){var l=n.type;if(typeof l==="function"&&!vu(l)&&l.defaultProps===void 0&&n.compare===null)return t.tag=15,t.type=l,Sm(e,t,l,a,i);return e=Bl(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e}if(l=e.child,!Gu(e,i)){var r=l.memoizedProps;if(n=n.compare,n=n!==null?n:Ai,n(r,a)&&e.ref===t.ref)return zt(e,t,i)}return t.flags|=1,e=Tt(l,a),e.ref=t.ref,e.return=t,t.child=e}function Sm(e,t,n,a,i){if(e!==null){var l=e.memoizedProps;if(Ai(l,a)&&e.ref===t.ref)if(ie=!1,t.pendingProps=a=l,Gu(e,i))(e.flags&131072)!==0&&(ie=!0);else return t.lanes=e.lanes,zt(e,t,i)}return Bs(e,t,n,a,i)}function xm(e,t,n,a){var i=a.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){a=t.child=e.child;for(i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~l}else a=0,t.child=null;return sd(e,t,l,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gl(t,l!==null?l.cachePool:null),l!==null?Wf(t,l):Ds(),Gh(t);else return a=t.lanes=536870912,sd(e,t,l!==null?l.baseLanes|n:n,n,a)}else l!==null?(Gl(t,l.cachePool),Wf(t,l),Qt(t),t.memoizedState=null):(e!==null&&Gl(t,null),Ds(),Qt(t));return ue(e,t,i,n),t.child}function ri(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function sd(e,t,n,a,i){var l=xu();return l=l===null?null:{parent:ae._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&Gl(t,null),Ds(),Gh(t),e!==null&&Da(e,t,a,!0),t.childLanes=i,null}function Yl(e,t){return t=cr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ud(e,t,n){return Dn(t,e.child,null,n),e=Yl(t,t.pendingProps),e.flags|=2,Ce(t),t.memoizedState=null,e}function Ey(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(_){if(a.mode==="hidden")return e=Yl(t,a),t.lanes=536870912,ri(null,e);if(Rs(t),(e=V)?(e=mp(e,Ve),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:tn!==null?{id:rt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},n=Oh(e),n.return=t,t.child=n,fe=t,V=null)):e=null,e===null)throw nn(t);return t.lanes=536870912,null}return Yl(t,a)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(Rs(t),i)if(t.flags&256)t.flags&=-257,t=ud(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(y(558));else if(ie||Da(e,t,n,!1),i=(n&e.childLanes)!==0,ie||i){if(a=Y,a!==null&&(r=eh(a,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,Un(e,r),Ee(a,e,r),Bu;mr(),t=ud(e,t,n)}else e=l.treeContext,V=Fe(r.nextSibling),fe=t,_=!0,Jt=null,Ve=!1,e!==null&&Dh(t,e),t=Yl(t,a),t.flags|=4096;return t}return e=Tt(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function jl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(y(284));if(e===null||e.ref!==n)t.flags|=4194816}}function Bs(e,t,n,a,i){if(zn(t),n=Au(e,t,n,a,void 0,i),a=ku(),e!==null&&!ie)return Cu(e,t,i),zt(e,t,i);return _&&a&&yu(t),t.flags|=1,ue(e,t,n,i),t.child}function cd(e,t,n,a,i,l){if(zn(t),t.updateQueue=null,n=Qh(t,a,n,i),qh(e),a=ku(),e!==null&&!ie)return Cu(e,t,l),zt(e,t,l);return _&&a&&yu(t),t.flags|=1,ue(e,t,n,l),t.child}function fd(e,t,n,a,i){if(zn(t),t.stateNode===null){var l=sa,r=n.contextType;typeof r==="object"&&r!==null&&(l=de(r)),l=new n(a,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Ls,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=a,l.state=t.memoizedState,l.refs={},Eu(t),r=n.contextType,l.context=typeof r==="object"&&r!==null?de(r):sa,l.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(Xo(t,n,r,a),l.state=t.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof l.getSnapshotBeforeUpdate==="function"||typeof l.UNSAFE_componentWillMount!=="function"&&typeof l.componentWillMount!=="function"||(r=l.state,typeof l.componentWillMount==="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount==="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&Ls.enqueueReplaceState(l,l.state,null),gi(t,a,l,i),pi(),l.state=t.memoizedState),typeof l.componentDidMount==="function"&&(t.flags|=4194308),a=!0}else if(e===null){l=t.stateNode;var o=t.memoizedProps,s=_n(n,o);l.props=s;var u=l.context,h=n.contextType;r=sa,typeof h==="object"&&h!==null&&(r=de(h));var g=n.getDerivedStateFromProps;h=typeof g==="function"||typeof l.getSnapshotBeforeUpdate==="function",o=t.pendingProps!==o,h||typeof l.UNSAFE_componentWillReceiveProps!=="function"&&typeof l.componentWillReceiveProps!=="function"||(o||u!==r)&&id(t,l,a,r),Bt=!1;var d=t.memoizedState;l.state=d,gi(t,a,l,i),pi(),u=t.memoizedState,o||d!==u||Bt?(typeof g==="function"&&(Xo(t,n,g,a),u=t.memoizedState),(s=Bt||ad(t,n,s,a,d,u,r))?(h||typeof l.UNSAFE_componentWillMount!=="function"&&typeof l.componentWillMount!=="function"||(typeof l.componentWillMount==="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount==="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount==="function"&&(t.flags|=4194308)):(typeof l.componentDidMount==="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),l.props=a,l.state=u,l.context=r,a=s):(typeof l.componentDidMount==="function"&&(t.flags|=4194308),a=!1)}else{l=t.stateNode,Os(e,t),r=t.memoizedProps,h=_n(n,r),l.props=h,g=t.pendingProps,d=l.context,u=n.contextType,s=sa,typeof u==="object"&&u!==null&&(s=de(u)),o=n.getDerivedStateFromProps,(u=typeof o==="function"||typeof l.getSnapshotBeforeUpdate==="function")||typeof l.UNSAFE_componentWillReceiveProps!=="function"&&typeof l.componentWillReceiveProps!=="function"||(r!==g||d!==s)&&id(t,l,a,s),Bt=!1,d=t.memoizedState,l.state=d,gi(t,a,l,i),pi();var p=t.memoizedState;r!==g||d!==p||Bt||e!==null&&e.dependencies!==null&&ar(e.dependencies)?(typeof o==="function"&&(Xo(t,n,o,a),p=t.memoizedState),(h=Bt||ad(t,n,h,a,d,p,s)||e!==null&&e.dependencies!==null&&ar(e.dependencies))?(u||typeof l.UNSAFE_componentWillUpdate!=="function"&&typeof l.componentWillUpdate!=="function"||(typeof l.componentWillUpdate==="function"&&l.componentWillUpdate(a,p,s),typeof l.UNSAFE_componentWillUpdate==="function"&&l.UNSAFE_componentWillUpdate(a,p,s)),typeof l.componentDidUpdate==="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate==="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!=="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!=="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=p),l.props=a,l.state=p,l.context=s,a=h):(typeof l.componentDidUpdate!=="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!=="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return l=a,jl(e,t),a=(t.flags&128)!==0,l||a?(l=t.stateNode,n=a&&typeof n.getDerivedStateFromError!=="function"?null:l.render(),t.flags|=1,e!==null&&a?(t.child=Dn(t,e.child,null,i),t.child=Dn(t,null,n,i)):ue(e,t,n,i),t.memoizedState=l.state,e=t.child):e=zt(e,t,i),e}function dd(e,t,n,a){return On(),t.flags|=256,ue(e,t,n,a),t.child}var Vo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ko(e){return{baseLanes:e,cachePool:_h()}}function Zo(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ze),e}function wm(e,t,n){var a=t.pendingProps,i=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(P.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(_){if(i?qt(t):Qt(t),(e=V)?(e=mp(e,Ve),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:tn!==null?{id:rt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},n=Oh(e),n.return=t,t.child=n,fe=t,V=null)):e=null,e===null)throw nn(t);return eu(e)?t.lanes=32:t.lanes=536870912,null}var o=a.children;if(a=a.fallback,i)return Qt(t),i=t.mode,o=cr({mode:"hidden",children:o},i),a=En(a,i,n,null),o.return=t,a.return=t,o.sibling=a,t.child=o,a=t.child,a.memoizedState=Ko(n),a.childLanes=Zo(e,r,n),t.memoizedState=Vo,ri(null,a);return qt(t),Gs(t,o)}var s=e.memoizedState;if(s!==null&&(o=s.dehydrated,o!==null)){if(l)t.flags&256?(qt(t),t.flags&=-257,t=Fo(e,t,n)):t.memoizedState!==null?(Qt(t),t.child=e.child,t.flags|=128,t=null):(Qt(t),o=a.fallback,i=t.mode,a=cr({mode:"visible",children:a.children},i),o=En(o,i,n,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,Dn(t,e.child,null,n),a=t.child,a.memoizedState=Ko(n),a.childLanes=Zo(e,r,n),t.memoizedState=Vo,t=ri(null,a));else if(qt(t),eu(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var u=r.dgst;r=u,a=Error(y(419)),a.stack="",a.digest=r,Ci({value:a,source:null,stack:null}),t=Fo(e,t,n)}else if(ie||Da(e,t,n,!1),r=(n&e.childLanes)!==0,ie||r){if(r=Y,r!==null&&(a=eh(r,n),a!==0&&a!==s.retryLane))throw s.retryLane=a,Un(e,a),Ee(r,e,a),Bu;Ps(o)||mr(),t=Fo(e,t,n)}else Ps(o)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,V=Fe(o.nextSibling),fe=t,_=!0,Jt=null,Ve=!1,e!==null&&Dh(t,e),t=Gs(t,a.children),t.flags|=4096);return t}if(i)return Qt(t),o=a.fallback,i=t.mode,s=e.child,u=s.sibling,a=Tt(s,{mode:"hidden",children:a.children}),a.subtreeFlags=s.subtreeFlags&65011712,u!==null?o=Tt(u,o):(o=En(o,i,n,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,ri(null,a),a=t.child,o=e.child.memoizedState,o===null?o=Ko(n):(i=o.cachePool,i!==null?(s=ae._currentValue,i=i.parent!==s?{parent:s,pool:s}:i):i=_h(),o={baseLanes:o.baseLanes|n,cachePool:i}),a.memoizedState=o,a.childLanes=Zo(e,r,n),t.memoizedState=Vo,ri(e.child,a);return qt(t),n=e.child,e=n.sibling,n=Tt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function Gs(e,t){return t=cr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function cr(e,t){return e=Oe(22,e,null,t),e.lanes=0,e}function Fo(e,t,n){return Dn(t,e.child,null,n),e=Gs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hd(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),As(e.return,t,n)}function Jo(e,t,n,a,i,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=l)}function Em(e,t,n){var a=t.pendingProps,i=a.revealOrder,l=a.tail;a=a.children;var r=P.current,o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,j(P,r),ue(e,t,a,n),a=_?ki:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hd(e,n,t);else if(e.tag===19)hd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":n=t.child;for(i=null;n!==null;)e=n.alternate,e!==null&&rr(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Jo(t,!1,i,n,l,a);break;case"backwards":case"unstable_legacy-backwards":n=null,i=t.child;for(t.child=null;i!==null;){if(e=i.alternate,e!==null&&rr(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Jo(t,!0,n,null,l,a);break;case"together":Jo(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function zt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ln|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Da(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){e=t.child,n=Tt(e,e.pendingProps),t.child=n;for(n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Tt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Gu(e,t){if((e.lanes&t)!==0)return!0;return e=e.dependencies,e!==null&&ar(e)?!0:!1}function Ty(e,t,n){switch(t.tag){case 3:Wl(t,t.stateNode.containerInfo),Gt(t,ae,e.memoizedState.cache),On();break;case 27:case 5:hs(t);break;case 4:Wl(t,t.stateNode.containerInfo);break;case 10:Gt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Rs(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return qt(t),t.flags|=128,null;if((n&t.child.childLanes)!==0)return wm(e,t,n);return qt(t),e=zt(e,t,n),e!==null?e.sibling:null}qt(t);break;case 19:var i=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Da(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return Em(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),j(P,P.current),a)break;else return null;case 22:return t.lanes=0,xm(e,t,n,t.pendingProps);case 24:Gt(t,ae,e.memoizedState.cache)}return zt(e,t,n)}function Tm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ie=!0;else{if(!Gu(e,n)&&(t.flags&128)===0)return ie=!1,Ty(e,t,n);ie=(e.flags&131072)!==0?!0:!1}else ie=!1,_&&(t.flags&1048576)!==0&&zh(t,ki,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Sn(t.elementType),t.type=e,typeof e==="function")vu(e)?(a=_n(e,a),t.tag=1,t=fd(null,t,e,a,n)):(t.tag=0,t=Bs(null,t,e,a,n));else{if(e!==void 0&&e!==null){var i=e.$$typeof;if(i===iu){t.tag=11,t=rd(null,t,e,a,n);break e}else if(i===lu){t.tag=14,t=od(null,t,e,a,n);break e}}throw t=fs(e)||e,Error(y(306,t,""))}}return t;case 0:return Bs(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=_n(a,t.pendingProps),fd(e,t,a,i,n);case 3:e:{if(Wl(t,t.stateNode.containerInfo),e===null)throw Error(y(387));a=t.pendingProps;var l=t.memoizedState;i=l.element,Os(e,t),gi(t,a,null,n);var r=t.memoizedState;if(a=r.cache,Gt(t,ae,a),a!==l.cache&&ks(t,[ae],n,!0),pi(),a=r.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=dd(e,t,a,n);break e}else if(a!==i){i=Xe(Error(y(424)),t),Ci(i),t=dd(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}V=Fe(e.firstChild),fe=t,_=!0,Jt=null,Ve=!0,n=Lh(t,null,a,n);for(t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(On(),a===i){t=zt(e,t,n);break e}ue(e,t,a,n)}t=t.child}return t;case 26:return jl(e,t),e===null?(n=_d(t.type,null,t.pendingProps,null))?t.memoizedState=n:_||(n=t.type,e=t.pendingProps,a=yr(Ft.current).createElement(n),a[ce]=t,a[Te]=e,he(a,n,e),oe(a),t.stateNode=a):t.memoizedState=_d(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return hs(t),e===null&&_&&(a=t.stateNode=pp(t.type,t.pendingProps,Ft.current),fe=t,Ve=!0,i=V,on(t.type)?(tu=i,V=Fe(a.firstChild)):V=i),ue(e,t,t.pendingProps.children,n),jl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:if(e===null&&_){if(i=a=V)a=Iy(a,t.type,t.pendingProps,Ve),a!==null?(t.stateNode=a,fe=t,V=Fe(a.firstChild),Ve=!1,i=!0):i=!1;i||nn(t)}return hs(t),i=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,a=l.children,$s(i,l)?a=null:r!==null&&$s(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=Au(e,t,dy,null,null,n),Hi._currentValue=i),jl(e,t),ue(e,t,a,n),t.child;case 6:if(e===null&&_){if(e=n=V)n=Py(n,t.pendingProps,Ve),n!==null?(t.stateNode=n,fe=t,V=null,e=!0):e=!1;e||nn(t)}return null;case 13:return wm(e,t,n);case 4:return Wl(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Dn(t,null,a,n):ue(e,t,a,n),t.child;case 11:return rd(e,t,t.type,t.pendingProps,n);case 7:return ue(e,t,t.pendingProps,n),t.child;case 8:return ue(e,t,t.pendingProps.children,n),t.child;case 12:return ue(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Gt(t,t.type,a.value),ue(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,zn(t),i=de(i),a=a(i),t.flags|=1,ue(e,t,a,n),t.child;case 14:return od(e,t,t.type,t.pendingProps,n);case 15:return Sm(e,t,t.type,t.pendingProps,n);case 19:return Em(e,t,n);case 31:return Ey(e,t,n);case 22:return xm(e,t,n,t.pendingProps);case 24:return zn(t),a=de(ae),e===null?(i=xu(),i===null&&(i=Y,l=Su(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=n),i=l),t.memoizedState={parent:a,cache:i},Eu(t),Gt(t,ae,i)):((e.lanes&n)!==0&&(Os(e,t),gi(t,null,null,n),pi()),i=e.memoizedState,l=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Gt(t,ae,a)):(a=l.cache,Gt(t,ae,a),a!==i.cache&&ks(t,[ae],n,!0))),ue(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(y(156,t.tag))}function pt(e){e.flags|=4}function Wo(e,t,n,a,i){if(t=(e.mode&32)!==0)t=!1;if(t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Fm())e.flags|=8192;else throw Mn=ir,wu}else e.flags&=-16777217}function md(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!yp(t))if(Fm())e.flags|=8192;else throw Mn=ir,wu}function Cl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?$d():536870912,e.lanes|=t,Ma|=t)}function Ia(e,t){if(!_)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function X(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function My(e,t,n){var a=t.pendingProps;switch(bu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return X(t),null;case 1:return X(t),null;case 3:if(n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Mt(ae),ba(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),e===null||e.child===null)Jn(t)?pt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qo());return X(t),null;case 26:var{type:i,memoizedState:l}=t;return e===null?(pt(t),l!==null?(X(t),md(t,l)):(X(t),Wo(t,i,null,a,n))):l?l!==e.memoizedState?(pt(t),X(t),md(t,l)):(X(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&pt(t),X(t),Wo(t,i,e,a,n)),null;case 27:if($l(t),n=Ft.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&pt(t);else{if(!a){if(t.stateNode===null)throw Error(y(166));return X(t),null}e=ut.current,Jn(t)?jf(t,e):(e=pp(i,a,n),t.stateNode=e,pt(t))}return X(t),null;case 5:if($l(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&pt(t);else{if(!a){if(t.stateNode===null)throw Error(y(166));return X(t),null}if(l=ut.current,Jn(t))jf(t,l);else{var r=yr(Ft.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script></script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is==="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is==="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}l[ce]=t,l[Te]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(he(l,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&pt(t)}}return X(t),Wo(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&pt(t);else{if(typeof a!=="string"&&t.stateNode===null)throw Error(y(166));if(e=Ft.current,Jn(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=fe,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[ce]=t,e=e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||fp(e.nodeValue,n)?!0:!1,e||nn(t,!0)}else e=yr(e).createTextNode(a),e[ce]=t,t.stateNode=e}return X(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Jn(t),n!==null){if(e===null){if(!a)throw Error(y(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(557));e[ce]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;X(t),e=!1}else n=Qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e){if(t.flags&256)return Ce(t),t;return Ce(t),null}if((t.flags&128)!==0)throw Error(y(558))}return X(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Jn(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(y(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(y(317));i[ce]=t}else On(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;X(t),i=!1}else i=Qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i){if(t.flags&256)return Ce(t),t;return Ce(t),null}}if(Ce(t),(t.flags&128)!==0)return t.lanes=n,t;return n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Cl(t,t.updateQueue),X(t),null;case 4:return ba(),e===null&&up(t.stateNode.containerInfo),X(t),null;case 10:return Mt(t.type),X(t),null;case 19:if(se(P),a=t.memoizedState,a===null)return X(t),null;if(i=(t.flags&128)!==0,l=a.rendering,l===null)if(i)Ia(a,!1);else{if(I!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=rr(e),l!==null){t.flags|=128,Ia(a,!1),e=l.updateQueue,t.updateQueue=e,Cl(t,e),t.subtreeFlags=0,e=n;for(n=t.child;n!==null;)Ch(n,e),n=n.sibling;return j(P,P.current&1|2),_&&bt(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&De()>dr&&(t.flags|=128,i=!0,Ia(a,!1),t.lanes=4194304)}else{if(!i)if(e=rr(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Cl(t,e),Ia(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!_)return X(t),null}else 2*De()-a.renderingStartTime>dr&&n!==536870912&&(t.flags|=128,i=!0,Ia(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(e=a.last,e!==null?e.sibling=l:t.child=l,a.last=l)}if(a.tail!==null)return e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=De(),e.sibling=null,n=P.current,j(P,i?n&1|2:n&1),_&&bt(t,a.treeForkCount),e;return X(t),null;case 22:case 23:return Ce(t),Tu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(X(t),t.subtreeFlags&6&&(t.flags|=8192)):X(t),n=t.updateQueue,n!==null&&Cl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&se(Tn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Mt(ae),X(t),null;case 25:return null;case 30:return null}throw Error(y(156,t.tag))}function Ay(e,t){switch(bu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Mt(ae),ba(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return $l(t),null;case 31:if(t.memoizedState!==null){if(Ce(t),t.alternate===null)throw Error(y(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ce(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));On()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return se(P),null;case 4:return ba(),null;case 10:return Mt(t.type),null;case 22:case 23:return Ce(t),Tu(),e!==null&&se(Tn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Mt(ae),null;case 25:return null;default:return null}}function Mm(e,t){switch(bu(t),t.tag){case 3:Mt(ae),ba();break;case 26:case 27:case 5:$l(t);break;case 4:ba();break;case 31:t.memoizedState!==null&&Ce(t);break;case 13:Ce(t);break;case 19:se(P);break;case 10:Mt(t.type);break;case 22:case 23:Ce(t),Tu(),e!==null&&se(Tn);break;case 24:Mt(ae)}}function Vi(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var l=n.create,r=n.inst;a=l(),r.destroy=a}n=n.next}while(n!==i)}}catch(o){G(t,t.return,o)}}function an(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&e)===e){var r=a.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=t;var s=n,u=o;try{u()}catch(h){G(i,s,h)}}}a=a.next}while(a!==l)}}catch(h){G(t,t.return,h)}}function Am(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Bh(t,n)}catch(a){G(e,e.return,a)}}}function km(e,t,n){n.props=_n(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){G(e,t,a)}}function yi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n==="function"?e.refCleanup=n(a):n.current=a}}catch(i){G(e,t,i)}}function st(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a==="function")try{a()}catch(i){G(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(i){G(e,t,i)}else n.current=null}function Cm(e){var{type:t,memoizedProps:n,stateNode:a}=e;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){G(e,e.return,i)}}function $o(e,t,n){try{var a=e.stateNode;Ky(a,e.type,n,t),a[Te]=t}catch(i){G(e,e.return,i)}}function Om(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&on(e.type)||e.tag===4}function Io(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Om(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&on(e.type))continue e;if(e.flags&2)continue e;if(e.child===null||e.tag===4)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qs(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!==null&&n!==void 0||t.onclick!==null||(t.onclick=wt));else if(a!==4&&(a===27&&on(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(qs(e,t,n),e=e.sibling;e!==null;)qs(e,t,n),e=e.sibling}function fr(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&on(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(fr(e,t,n),e=e.sibling;e!==null;)fr(e,t,n),e=e.sibling}function zm(e){var{stateNode:t,memoizedProps:n}=e;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);he(t,a,n),t[ce]=e,t[Te]=n}catch(l){G(e,e.return,l)}}var St=!1,ne=!1,Po=!1,pd=typeof WeakSet==="function"?WeakSet:Set,re=null;function ky(e,t){if(e=e.containerInfo,Js=wr,e=Sh(e),mu(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,l=a.focusNode;a=a.focusOffset;try{n.nodeType,l.nodeType}catch(S){n=null;break e}var r=0,o=-1,s=-1,u=0,h=0,g=e,d=null;t:for(;;){for(var p;;){if(g!==n||i!==0&&g.nodeType!==3||(o=r+i),g!==l||a!==0&&g.nodeType!==3||(s=r+a),g.nodeType===3&&(r+=g.nodeValue.length),(p=g.firstChild)===null)break;d=g,g=p}for(;;){if(g===e)break t;if(d===n&&++u===i&&(o=r),d===l&&++h===a&&(s=r),(p=g.nextSibling)!==null)break;g=d,d=g.parentNode}g=p}n=o===-1||s===-1?null:{start:o,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;Ws={focusedElem:e,selectionRange:n},wr=!1;for(re=t;re!==null;)if(t=re,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,re=e;else for(;re!==null;){switch(t=re,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,n=t,i=l.memoizedProps,l=l.memoizedState,a=n.stateNode;try{var b=_n(n.type,i);e=a.getSnapshotBeforeUpdate(b,l),a.__reactInternalSnapshotBeforeUpdate=e}catch(S){G(n,n.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Is(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Is(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(y(163))}if(e=t.sibling,e!==null){e.return=t.return,re=e;break}re=t.return}}function Dm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:vt(e,n),a&4&&Vi(5,n);break;case 1:if(vt(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){G(n,n.return,r)}else{var i=_n(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){G(n,n.return,r)}}a&64&&Am(n),a&512&&yi(n,n.return);break;case 3:if(vt(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Bh(e,t)}catch(r){G(n,n.return,r)}}break;case 27:t===null&&a&4&&zm(n);case 26:case 5:vt(e,n),t===null&&a&4&&Cm(n),a&512&&yi(n,n.return);break;case 12:vt(e,n);break;case 31:vt(e,n),a&4&&Hm(e,n);break;case 13:vt(e,n),a&4&&Nm(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ly.bind(null,n),e0(e,n))));break;case 22:if(a=n.memoizedState!==null||St,!a){t=t!==null&&t.memoizedState!==null||ne,i=St;var l=ne;St=a,(ne=t)&&!l?yt(e,n,(n.subtreeFlags&8772)!==0):vt(e,n),St=i,ne=l}break;case 30:break;default:vt(e,n)}}function Rm(e){var t=e.alternate;t!==null&&(e.alternate=null,Rm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&su(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Z=null,xe=!1;function gt(e,t,n){for(n=n.child;n!==null;)_m(e,t,n),n=n.sibling}function _m(e,t,n){if(Re&&typeof Re.onCommitFiberUnmount==="function")try{Re.onCommitFiberUnmount(Bi,n)}catch(l){}switch(n.tag){case 26:ne||st(n,t),gt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ne||st(n,t);var a=Z,i=xe;on(n.type)&&(Z=n.stateNode,xe=!1),gt(e,t,n),wi(n.stateNode),Z=a,xe=i;break;case 5:ne||st(n,t);case 6:if(a=Z,i=xe,Z=null,gt(e,t,n),Z=a,xe=i,Z!==null)if(xe)try{(Z.nodeType===9?Z.body:Z.nodeName==="HTML"?Z.ownerDocument.body:Z).removeChild(n.stateNode)}catch(l){G(n,t,l)}else try{Z.removeChild(n.stateNode)}catch(l){G(n,t,l)}break;case 18:Z!==null&&(xe?(e=Z,Cd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Oa(e)):Cd(Z,n.stateNode));break;case 4:a=Z,i=xe,Z=n.stateNode.containerInfo,xe=!0,gt(e,t,n),Z=a,xe=i;break;case 0:case 11:case 14:case 15:an(2,n,t),ne||an(4,n,t),gt(e,t,n);break;case 1:ne||(st(n,t),a=n.stateNode,typeof a.componentWillUnmount==="function"&&km(n,t,a)),gt(e,t,n);break;case 21:gt(e,t,n);break;case 22:ne=(a=ne)||n.memoizedState!==null,gt(e,t,n),ne=a;break;default:gt(e,t,n)}}function Hm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Oa(e)}catch(n){G(t,t.return,n)}}}function Nm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Oa(e)}catch(n){G(t,t.return,n)}}function Cy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pd),t;default:throw Error(y(435,e.tag))}}function Ol(e,t){var n=Cy(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Uy.bind(null,e,a);a.then(i,i)}})}function be(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],l=e,r=t,o=r;e:for(;o!==null;){switch(o.tag){case 27:if(on(o.type)){Z=o.stateNode,xe=!1;break e}break;case 5:Z=o.stateNode,xe=!1;break e;case 3:case 4:Z=o.stateNode.containerInfo,xe=!0;break e}o=o.return}if(Z===null)throw Error(y(160));_m(l,r,i),Z=null,xe=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Lm(t,e),t=t.sibling}var Pe=null;function Lm(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:be(t,e),Se(e),a&4&&(an(3,e,e.return),Vi(3,e),an(5,e,e.return));break;case 1:be(t,e),Se(e),a&512&&(ne||n===null||st(n,n.return)),a&64&&St&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=Pe;if(be(t,e),Se(e),a&512&&(ne||n===null||st(n,n.return)),a&4){var l=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":if(l=i.getElementsByTagName("title")[0],!l||l[Qi]||l[ce]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))l=i.createElement(a),i.head.insertBefore(l,i.querySelector("head > title"));he(l,a,n),l[ce]=e,oe(l),a=l;break e;case"link":var r=Nd("link","href",i).get(a+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(l=r[o],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}l=i.createElement(a),he(l,a,n),i.head.appendChild(l);break;case"meta":if(r=Nd("meta","content",i).get(a+(n.content||""))){for(o=0;o<r.length;o++)if(l=r[o],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}l=i.createElement(a),he(l,a,n),i.head.appendChild(l);break;default:throw Error(y(468,a))}l[ce]=e,oe(l),a=l}e.stateNode=a}else Ld(i,e.type,e.stateNode);else e.stateNode=Hd(i,a,e.memoizedProps);else l!==a?(l===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):l.count--,a===null?Ld(i,e.type,e.stateNode):Hd(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&$o(e,e.memoizedProps,n.memoizedProps)}break;case 27:be(t,e),Se(e),a&512&&(ne||n===null||st(n,n.return)),n!==null&&a&4&&$o(e,e.memoizedProps,n.memoizedProps);break;case 5:if(be(t,e),Se(e),a&512&&(ne||n===null||st(n,n.return)),e.flags&32){i=e.stateNode;try{xa(i,"")}catch(b){G(e,e.return,b)}}a&4&&e.stateNode!=null&&(i=e.memoizedProps,$o(e,i,n!==null?n.memoizedProps:i)),a&1024&&(Po=!0);break;case 6:if(be(t,e),Se(e),a&4){if(e.stateNode===null)throw Error(y(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(b){G(e,e.return,b)}}break;case 3:if(Kl=null,i=Pe,Pe=br(t.containerInfo),be(t,e),Pe=i,Se(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Oa(t.containerInfo)}catch(b){G(e,e.return,b)}Po&&(Po=!1,Um(e));break;case 4:a=Pe,Pe=br(e.stateNode.containerInfo),be(t,e),Se(e),Pe=a;break;case 12:be(t,e),Se(e);break;case 31:be(t,e),Se(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 13:be(t,e),Se(e),e.child.flags&8192&&e.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(Lr=De()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 22:i=e.memoizedState!==null;var s=n!==null&&n.memoizedState!==null,u=St,h=ne;if(St=u||i,ne=h||s,be(t,e),ne=h,St=u,Se(e),a&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||s||St||ne||xn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){s=n=t;try{if(l=s.stateNode,i)r=l.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{o=s.stateNode;var g=s.memoizedProps.style,d=g!==void 0&&g!==null&&g.hasOwnProperty("display")?g.display:null;o.style.display=d==null||typeof d==="boolean"?"":(""+d).trim()}}catch(b){G(s,s.return,b)}}}else if(t.tag===6){if(n===null){s=t;try{s.stateNode.nodeValue=i?"":s.memoizedProps}catch(b){G(s,s.return,b)}}}else if(t.tag===18){if(n===null){s=t;try{var p=s.stateNode;i?Od(p,!0):Od(s.stateNode,!1)}catch(b){G(s,s.return,b)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Ol(e,n))));break;case 19:be(t,e),Se(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 30:break;case 21:break;default:be(t,e),Se(e)}}function Se(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Om(a)){n=a;break}a=a.return}if(n==null)throw Error(y(160));switch(n.tag){case 27:var i=n.stateNode,l=Io(e);fr(e,l,i);break;case 5:var r=n.stateNode;n.flags&32&&(xa(r,""),n.flags&=-33);var o=Io(e);fr(e,o,r);break;case 3:case 4:var s=n.stateNode.containerInfo,u=Io(e);qs(e,u,s);break;default:throw Error(y(161))}}catch(h){G(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Um(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Um(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function vt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Dm(e,t.alternate,t),t=t.sibling}function xn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:an(4,t,t.return),xn(t);break;case 1:st(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==="function"&&km(t,t.return,n),xn(t);break;case 27:wi(t.stateNode);case 26:case 5:st(t,t.return),xn(t);break;case 22:t.memoizedState===null&&xn(t);break;case 30:xn(t);break;default:xn(t)}e=e.sibling}}function yt(e,t,n){n=n&&(t.subtreeFlags&8772)!==0;for(t=t.child;t!==null;){var a=t.alternate,i=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:yt(i,l,n),Vi(4,l);break;case 1:if(yt(i,l,n),a=l,i=a.stateNode,typeof i.componentDidMount==="function")try{i.componentDidMount()}catch(u){G(a,a.return,u)}if(a=l,i=a.updateQueue,i!==null){var o=a.stateNode;try{var s=i.shared.hiddenCallbacks;if(s!==null)for(i.shared.hiddenCallbacks=null,i=0;i<s.length;i++)Uh(s[i],o)}catch(u){G(a,a.return,u)}}n&&r&64&&Am(l),yi(l,l.return);break;case 27:zm(l);case 26:case 5:yt(i,l,n),n&&a===null&&r&4&&Cm(l),yi(l,l.return);break;case 12:yt(i,l,n);break;case 31:yt(i,l,n),n&&r&4&&Hm(i,l);break;case 13:yt(i,l,n),n&&r&4&&Nm(i,l);break;case 22:l.memoizedState===null&&yt(i,l,n),yi(l,l.return);break;case 30:break;default:yt(i,l,n)}t=t.sibling}}function qu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ji(n))}function Qu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ji(e))}function Ie(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Bm(e,t,n,a),t=t.sibling}function Bm(e,t,n,a){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ie(e,t,n,a),i&2048&&Vi(9,t);break;case 1:Ie(e,t,n,a);break;case 3:Ie(e,t,n,a),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ji(e)));break;case 12:if(i&2048){Ie(e,t,n,a),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,o=l.onPostCommit;typeof o==="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){G(t,t.return,s)}}else Ie(e,t,n,a);break;case 31:Ie(e,t,n,a);break;case 13:Ie(e,t,n,a);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?Ie(e,t,n,a):bi(e,t):l._visibility&2?Ie(e,t,n,a):(l._visibility|=2,$n(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),i&2048&&qu(r,t);break;case 24:Ie(e,t,n,a),i&2048&&Qu(t.alternate,t);break;default:Ie(e,t,n,a)}}function $n(e,t,n,a,i){i=i&&((t.subtreeFlags&10256)!==0||!1);for(t=t.child;t!==null;){var l=e,r=t,o=n,s=a,u=r.flags;switch(r.tag){case 0:case 11:case 15:$n(l,r,o,s,i),Vi(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?$n(l,r,o,s,i):bi(l,r):(h._visibility|=2,$n(l,r,o,s,i)),i&&u&2048&&qu(r.alternate,r);break;case 24:$n(l,r,o,s,i),i&&u&2048&&Qu(r.alternate,r);break;default:$n(l,r,o,s,i)}t=t.sibling}}function bi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:bi(n,a),i&2048&&qu(a.alternate,a);break;case 24:bi(n,a),i&2048&&Qu(a.alternate,a);break;default:bi(n,a)}t=t.sibling}}var oi=8192;function Wn(e,t,n){if(e.subtreeFlags&oi)for(e=e.child;e!==null;)Gm(e,t,n),e=e.sibling}function Gm(e,t,n){switch(e.tag){case 26:Wn(e,t,n),e.flags&oi&&e.memoizedState!==null&&d0(n,Pe,e.memoizedState,e.memoizedProps);break;case 5:Wn(e,t,n);break;case 3:case 4:var a=Pe;Pe=br(e.stateNode.containerInfo),Wn(e,t,n),Pe=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=oi,oi=16777216,Wn(e,t,n),oi=a):Wn(e,t,n));break;default:Wn(e,t,n)}}function qm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pa(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];re=a,Ym(a,e)}qm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Qm(e),e=e.sibling}function Qm(e){switch(e.tag){case 0:case 11:case 15:Pa(e),e.flags&2048&&an(9,e,e.return);break;case 3:Pa(e);break;case 12:Pa(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xl(e)):Pa(e);break;default:Pa(e)}}function Xl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];re=a,Ym(a,e)}qm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:an(8,t,t.return),Xl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xl(t));break;default:Xl(t)}e=e.sibling}}function Ym(e,t){for(;re!==null;){var n=re;switch(n.tag){case 0:case 11:case 15:an(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:ji(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,re=a;else e:for(n=e;re!==null;){a=re;var i=a.sibling,l=a.return;if(Rm(a),a===n){re=null;break e}if(i!==null){i.return=l,re=i;break e}re=l}}}var Oy={getCacheForType:function(e){var t=de(ae),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return de(ae).controller.signal}},zy=typeof WeakMap==="function"?WeakMap:Map,H=0,Y=null,D=null,R=0,B=0,ke=null,Vt=!1,_a=!1,Yu=!1,Dt=0,I=0,ln=0,Cn=0,ju=0,ze=0,Ma=0,Si=null,we=null,Qs=!1,Lr=0,jm=0,dr=1/0,hr=null,Wt=null,le=0,$t=null,Aa=null,At=0,Ys=0,js=null,Xm=null,xi=0,Xs=null;function Ze(){return(H&2)!==0&&R!==0?R&-R:A.T!==null?Vu():nh()}function Vm(){if(ze===0)if((R&536870912)===0||_){var e=xl;xl<<=1,(xl&3932160)===0&&(xl=262144),ze=e}else ze=536870912;return e=Ne.current,e!==null&&(e.flags|=32),ze}function Ee(e,t,n){if(e===Y&&(B===2||B===9)||e.cancelPendingCommit!==null)ka(e,0),Kt(e,R,ze,!1);if(Mr(e,n),(H&2)===0||e!==Y)e===Y&&((H&2)===0&&(Cn|=n),I===4&&Kt(e,R,ze,!1)),Rt(e)}function Km(e,t,n){if((H&6)!==0)throw Error(y(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Gi(e,t),i=a?_y(e,t):es(e,t,!0),l=a;do{if(i===0){_a&&!a&&Kt(e,t,0,!1);break}else{if(n=e.current.alternate,l&&!Dy(n)){i=es(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var o=e;i=Si;var s=o.current.memoizedState.isDehydrated;if(s&&(ka(o,r).flags|=256),r=es(o,r,!1),r!==2){if(Yu&&!s){o.errorRecoveryDisabledLanes|=l,Cn|=l,i=4;break e}l=we,we=i,l!==null&&(we===null?we=l:we.push.apply(we,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){ka(e,0),Kt(e,t,0,!0);break}e:{switch(a=e,l=i,l){case 0:case 1:throw Error(y(345));case 4:if((t&4194048)!==t)break;case 6:Kt(a,t,ze,!Vt);break e;case 2:we=null;break;case 3:case 5:break;default:throw Error(y(329))}if((t&62914560)===t&&(i=Lr+300-De(),10<i)){if(Kt(a,t,ze,!Vt),Tr(a,0,!0)!==0)break e;At=t,a.timeoutHandle=hp(gd.bind(null,a,n,we,hr,Qs,t,ze,Cn,Ma,Vt,l,"Throttled",-0,0),i);break e}gd(a,n,we,hr,Qs,t,ze,Cn,Ma,Vt,l,null,-0,0)}}break}while(1);Rt(e)}function gd(e,t,n,a,i,l,r,o,s,u,h,g,d,p){if(e.timeoutHandle=-1,g=t.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wt},Gm(t,l,g);var b=(l&62914560)===l?Lr-De():(l&4194048)===l?jm-De():0;if(b=h0(g,b),b!==null){At=l,e.cancelPendingCommit=b(yd.bind(null,e,t,l,n,a,i,r,o,s,h,g,null,d,p)),Kt(e,l,r,!u);return}}yd(e,t,l,n,a,i,r,o,s)}function Dy(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],l=i.getSnapshot;i=i.value;try{if(!He(l(),i))return!1}catch(r){return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Kt(e,t,n,a){t&=~ju,t&=~Cn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var l=31-_e(i),r=1<<l;a[l]=-1,i&=~r}n!==0&&Id(e,n,t)}function Ur(){return(H&6)===0?(Ki(0,!1),!1):!0}function Xu(){if(D!==null){if(B===0)var e=D.return;else e=D,Et=Bn=null,Ou(e),ga=null,Oi=0,e=D;for(;e!==null;)Mm(e.alternate,e),e=e.return;D=null}}function ka(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Jy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),At=0,Xu(),Y=e,D=n=Tt(e.current,null),R=t,B=0,ke=null,Vt=!1,_a=Gi(e,t),Yu=!1,Ma=ze=ju=Cn=ln=I=0,we=Si=null,Qs=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-_e(a),l=1<<i;t|=e[i],a&=~l}return Dt=t,Or(),n}function Zm(e,t){C=null,A.H=Di,t===Ra||t===Dr?(t=Ff(),B=3):t===wu?(t=Ff(),B=4):B=t===Bu?8:t!==null&&typeof t==="object"&&typeof t.then==="function"?6:1,ke=t,D===null&&(I=1,ur(e,Xe(t,e.current)))}function Fm(){var e=Ne.current;return e===null?!0:(R&4194048)===R?Ke===null?!0:!1:(R&62914560)===R||(R&536870912)!==0?e===Ke:!1}function Jm(){var e=A.H;return A.H=Di,e===null?Di:e}function Wm(){var e=A.A;return A.A=Oy,e}function mr(){I=4,Vt||(R&4194048)!==R&&Ne.current!==null||(_a=!0),(ln&134217727)===0&&(Cn&134217727)===0||Y===null||Kt(Y,R,ze,!1)}function es(e,t,n){var a=H;H|=2;var i=Jm(),l=Wm();if(Y!==e||R!==t)hr=null,ka(e,t);t=!1;var r=I;e:do try{if(B!==0&&D!==null){var o=D,s=ke;switch(B){case 8:Xu(),r=6;break e;case 3:case 2:case 9:case 6:Ne.current===null&&(t=!0);var u=B;if(B=0,ke=null,fa(e,o,s,u),n&&_a){r=0;break e}break;default:u=B,B=0,ke=null,fa(e,o,s,u)}}Ry(),r=I;break}catch(h){Zm(e,h)}while(1);return t&&e.shellSuspendCounter++,Et=Bn=null,H=a,A.H=i,A.A=l,D===null&&(Y=null,R=0,Or()),r}function Ry(){for(;D!==null;)$m(D)}function _y(e,t){var n=H;H|=2;var a=Jm(),i=Wm();Y!==e||R!==t?(hr=null,dr=De()+500,ka(e,t)):_a=Gi(e,t);e:do try{if(B!==0&&D!==null){t=D;var l=ke;t:switch(B){case 1:B=0,ke=null,fa(e,t,l,1);break;case 2:case 9:if(Zf(l)){B=0,ke=null,vd(t);break}t=function(){B!==2&&B!==9||Y!==e||(B=7),Rt(e)},l.then(t,t);break e;case 3:B=7;break e;case 4:B=5;break e;case 7:Zf(l)?(B=0,ke=null,vd(t)):(B=0,ke=null,fa(e,t,l,7));break;case 5:var r=null;switch(D.tag){case 26:r=D.memoizedState;case 5:case 27:var o=D;if(r?yp(r):o.stateNode.complete){B=0,ke=null;var s=o.sibling;if(s!==null)D=s;else{var u=o.return;u!==null?(D=u,Br(u)):D=null}break t}}B=0,ke=null,fa(e,t,l,5);break;case 6:B=0,ke=null,fa(e,t,l,6);break;case 8:Xu(),I=6;break e;default:throw Error(y(462))}}Hy();break}catch(h){Zm(e,h)}while(1);if(Et=Bn=null,A.H=a,A.A=i,H=n,D!==null)return 0;return Y=null,R=0,Or(),I}function Hy(){for(;D!==null&&!ev();)$m(D)}function $m(e){var t=Tm(e.alternate,e,Dt);e.memoizedProps=e.pendingProps,t===null?Br(e):D=t}function vd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=cd(n,t,t.pendingProps,t.type,void 0,R);break;case 11:t=cd(n,t,t.pendingProps,t.type.render,t.ref,R);break;case 5:Ou(t);default:Mm(n,t),t=D=Ch(t,Dt),t=Tm(n,t,Dt)}e.memoizedProps=e.pendingProps,t===null?Br(e):D=t}function fa(e,t,n,a){Et=Bn=null,Ou(t),ga=null,Oi=0;var i=t.return;try{if(wy(e,i,t,n,R)){I=1,ur(e,Xe(n,e.current)),D=null;return}}catch(l){if(i!==null)throw D=i,l;I=1,ur(e,Xe(n,e.current)),D=null;return}if(t.flags&32768){if(_||a===1)e=!0;else if(_a||(R&536870912)!==0)e=!1;else if(Vt=e=!0,a===2||a===9||a===3||a===6)a=Ne.current,a!==null&&a.tag===13&&(a.flags|=16384);Im(t,e)}else Br(t)}function Br(e){var t=e;do{if((t.flags&32768)!==0){Im(t,Vt);return}e=t.return;var n=My(t.alternate,t,Dt);if(n!==null){D=n;return}if(t=t.sibling,t!==null){D=t;return}D=t=e}while(t!==null);I===0&&(I=5)}function Im(e,t){do{var n=Ay(e.alternate,e);if(n!==null){n.flags&=32767,D=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){D=e;return}D=e=n}while(e!==null);I=6,D=null}function yd(e,t,n,a,i,l,r,o,s){e.cancelPendingCommit=null;do Gr();while(le!==0);if((H&6)!==0)throw Error(y(327));if(t!==null){if(t===e.current)throw Error(y(177));if(l=t.lanes|t.childLanes,l|=pu,cv(e,n,l,r,o,s),e===Y&&(D=Y=null,R=0),Aa=t,$t=e,At=n,Ys=l,js=i,Xm=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,By(Il,function(){return ap(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=A.T,A.T=null,i=N.p,N.p=2,r=H,H|=4;try{ky(e,t,n)}finally{H=r,N.p=i,A.T=a}}le=1,Pm(),ep(),tp()}}function Pm(){if(le===1){le=0;var e=$t,t=Aa,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=A.T,A.T=null;var a=N.p;N.p=2;var i=H;H|=4;try{Lm(t,e);var l=Ws,r=Sh(e.containerInfo),{focusedElem:o,selectionRange:s}=l;if(r!==o&&o&&o.ownerDocument&&bh(o.ownerDocument.documentElement,o)){if(s!==null&&mu(o)){var{start:u,end:h}=s;if(h===void 0&&(h=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(h,o.value.length);else{var g=o.ownerDocument||document,d=g&&g.defaultView||window;if(d.getSelection){var p=d.getSelection(),b=o.textContent.length,S=Math.min(s.start,b),k=s.end===void 0?S:Math.min(s.end,b);!p.extend&&S>k&&(r=k,k=S,S=r);var f=qf(o,S),c=qf(o,k);if(f&&c&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==c.node||p.focusOffset!==c.offset)){var m=g.createRange();m.setStart(f.node,f.offset),p.removeAllRanges(),S>k?(p.addRange(m),p.extend(c.node,c.offset)):(m.setEnd(c.node,c.offset),p.addRange(m))}}}}g=[];for(p=o;p=p.parentNode;)p.nodeType===1&&g.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<g.length;o++){var v=g[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}wr=!!Js,Ws=Js=null}finally{H=i,N.p=a,A.T=n}}e.current=t,le=2}}function ep(){if(le===2){le=0;var e=$t,t=Aa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=A.T,A.T=null;var a=N.p;N.p=2;var i=H;H|=4;try{Dm(e,t.alternate,t)}finally{H=i,N.p=a,A.T=n}}le=3}}function tp(){if(le===4||le===3){le=0,tv();var e=$t,t=Aa,n=At,a=Xm;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?le=5:(le=0,Aa=$t=null,np(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(Wt=null),ou(n),t=t.stateNode,Re&&typeof Re.onCommitFiberRoot==="function")try{Re.onCommitFiberRoot(Bi,t,void 0,(t.current.flags&128)===128)}catch(s){}if(a!==null){t=A.T,i=N.p,N.p=2,A.T=null;try{for(var l=e.onRecoverableError,r=0;r<a.length;r++){var o=a[r];l(o.value,{componentStack:o.stack})}}finally{A.T=t,N.p=i}}(At&3)!==0&&Gr(),Rt(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===Xs?xi++:(xi=0,Xs=e):xi=0,Ki(0,!1)}}function np(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ji(t)))}function Gr(){return Pm(),ep(),tp(),ap()}function ap(){if(le!==5)return!1;var e=$t,t=Ys;Ys=0;var n=ou(At),a=A.T,i=N.p;try{N.p=32>n?32:n,A.T=null,n=js,js=null;var l=$t,r=At;if(le=0,Aa=$t=null,At=0,(H&6)!==0)throw Error(y(331));var o=H;if(H|=4,Qm(l.current),Bm(l,l.current,r,n),H=o,Ki(0,!1),Re&&typeof Re.onPostCommitFiberRoot==="function")try{Re.onPostCommitFiberRoot(Bi,l)}catch(s){}return!0}finally{N.p=i,A.T=a,np(e,t)}}function bd(e,t,n){t=Xe(n,t),t=Us(e.stateNode,t,2),e=kn(e,t,2),e!==null&&(Mr(e,2),Rt(e))}function G(e,t,n){if(e.tag===3)bd(e,e,n);else for(;t!==null;){if(t.tag===3){bd(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError==="function"||typeof a.componentDidCatch==="function"&&(Wt===null||!Wt.has(a))){e=Xe(n,e),n=ym(2),a=kn(t,n,2),a!==null&&(bm(n,a,t,e),Mr(a,2),Rt(a));break}}t=t.return}}function ts(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new zy;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Yu=!0,i.add(n),e=Ny.bind(null,e,t,n),t.then(e,e))}function Ny(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Y===e&&(R&n)===n&&(I===4||I===3&&(R&62914560)===R&&300>De()-Lr?(H&2)===0&&ka(e,0):ju|=n,Ma===R&&(Ma=0)),Rt(e)}function ip(e,t){t===0&&(t=$d()),e=Un(e,t),e!==null&&(Mr(e,t),Rt(e))}function Ly(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ip(e,n)}function Uy(e,t){var n=0;switch(e.tag){case 31:case 13:var{stateNode:a,memoizedState:i}=e;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(y(314))}a!==null&&a.delete(t),ip(e,n)}function By(e,t){return ru(e,t)}var pr=null,In=null,Vs=!1,gr=!1,ns=!1,Zt=0;function Rt(e){e!==In&&e.next===null&&(In===null?pr=In=e:In=In.next=e),gr=!0,Vs||(Vs=!0,qy())}function Ki(e,t){if(!ns&&gr){ns=!0;do{var n=!1;for(var a=pr;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var l=0;else{var r=a.suspendedLanes,o=a.pingedLanes;l=(1<<31-_e(42|e)+1)-1,l&=i&~(r&~o),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,Sd(a,l))}else l=R,l=Tr(a,a===Y?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(l&3)===0||Gi(a,l)||(n=!0,Sd(a,l));a=a.next}}while(n);ns=!1}}function Gy(){lp()}function lp(){gr=Vs=!1;var e=0;Zt!==0&&Fy()&&(e=Zt);for(var t=De(),n=null,a=pr;a!==null;){var i=a.next,l=rp(a,t);if(l===0)a.next=null,n===null?pr=i:n.next=i,i===null&&(In=n);else if(n=a,e!==0||(l&3)!==0)gr=!0;a=i}le!==0&&le!==5||Ki(e,!1),Zt!==0&&(Zt=0)}function rp(e,t){for(var{suspendedLanes:n,pingedLanes:a,expirationTimes:i}=e,l=e.pendingLanes&-62914561;0<l;){var r=31-_e(l),o=1<<r,s=i[r];if(s===-1){if((o&n)===0||(o&a)!==0)i[r]=uv(o,t)}else s<=t&&(e.expiredLanes|=o);l&=~o}if(t=Y,n=R,n=Tr(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(B===2||B===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Ro(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Gi(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Ro(a),ou(n)){case 2:case 8:n=Jd;break;case 32:n=Il;break;case 268435456:n=Wd;break;default:n=Il}return a=op.bind(null,e),n=ru(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Ro(a),e.callbackPriority=2,e.callbackNode=null,2}function op(e,t){if(le!==0&&le!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gr()&&e.callbackNode!==n)return null;var a=R;if(a=Tr(e,e===Y?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0)return null;return Km(e,a,t),rp(e,De()),e.callbackNode!=null&&e.callbackNode===n?op.bind(null,e):null}function Sd(e,t){if(Gr())return null;Km(e,t,!0)}function qy(){Wy(function(){(H&6)!==0?ru(Fd,Gy):lp()})}function Vu(){if(Zt===0){var e=wa;e===0&&(e=Sl,Sl<<=1,(Sl&261888)===0&&(Sl=256)),Zt=e}return Zt}function xd(e){return e==null||typeof e==="symbol"||typeof e==="boolean"?null:typeof e==="function"?e:Hl(""+e)}function wd(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Qy(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var l=xd((i[Te]||null).action),r=a.submitter;r&&(t=(t=r[Te]||null)?xd(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var o=new Ar("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Zt!==0){var s=r?wd(i,r):new FormData(i);Ns(n,{pending:!0,data:s,method:i.method,action:l},null,s)}}else typeof l==="function"&&(o.preventDefault(),s=r?wd(i,r):new FormData(i),Ns(n,{pending:!0,data:s,method:i.method,action:l},l,s))},currentTarget:i}]})}}for(si=0;si<Es.length;si++)ui=Es[si],Ks=ui.toLowerCase(),Zs=ui[0].toUpperCase()+ui.slice(1),et(Ks,"on"+Zs);var ui,Ks,Zs,si;et(wh,"onAnimationEnd");et(Eh,"onAnimationIteration");et(Th,"onAnimationStart");et("dblclick","onDoubleClick");et("focusin","onFocus");et("focusout","onBlur");et(ny,"onTransitionRun");et(ay,"onTransitionStart");et(iy,"onTransitionCancel");et(Mh,"onTransitionEnd");Sa("onMouseEnter",["mouseout","mouseover"]);Sa("onMouseLeave",["mouseout","mouseover"]);Sa("onPointerEnter",["pointerout","pointerover"]);Sa("onPointerLeave",["pointerout","pointerover"]);Hn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Hn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Hn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Hn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Hn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Hn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ri));function sp(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var l=void 0;if(t)for(var r=a.length-1;0<=r;r--){var o=a[r],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=u;try{l(i)}catch(h){er(h)}i.currentTarget=null,l=s}else for(r=0;r<a.length;r++){if(o=a[r],s=o.instance,u=o.currentTarget,o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=u;try{l(i)}catch(h){er(h)}i.currentTarget=null,l=s}}}}function z(e,t){var n=t[ps];n===void 0&&(n=t[ps]=new Set);var a=e+"__bubble";n.has(a)||(cp(t,e,2,!1),n.add(a))}function as(e,t,n){var a=0;t&&(a|=4),cp(n,e,a,t)}var zl="_reactListening"+Math.random().toString(36).slice(2);function up(e){if(!e[zl]){e[zl]=!0,ah.forEach(function(n){n!=="selectionchange"&&(Yy.has(n)||as(n,!1,e),as(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zl]||(t[zl]=!0,as("selectionchange",!1,t))}}function cp(e,t,n,a){switch(xp(t)){case 2:var i=y0;break;case 8:i=b0;break;default:i=Ju}n=i.bind(null,t,n,e),i=void 0,!Ss||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function is(e,t,n,a,i){var l=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var o=a.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=a.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=na(o),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){a=l=r;continue e}o=o.parentNode}}a=a.return}fh(function(){var u=l,h=cu(n),g=[];e:{var d=Ah.get(e);if(d!==void 0){var p=Ar,b=e;switch(e){case"keypress":if(Ll(n)===0)break e;case"keydown":case"keyup":p=Hv;break;case"focusin":b="focus",p=Uo;break;case"focusout":b="blur",p=Uo;break;case"beforeblur":case"afterblur":p=Uo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Df;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Uv;break;case wh:case Eh:case Th:p=Mv;break;case Mh:p=Gv;break;case"scroll":case"scrollend":p=Sv;break;case"wheel":p=Qv;break;case"copy":case"cut":case"paste":p=kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=_f;break;case"toggle":case"beforetoggle":p=jv}var S=(t&4)!==0,k=!S&&(e==="scroll"||e==="scrollend"),f=S?d!==null?d+"Capture":null:d;S=[];for(var c=u,m;c!==null;){var v=c;if(m=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||m===null||f===null||(v=Ti(c,f),v!=null&&S.push(_i(c,v,m))),k)break;c=c.return}0<S.length&&(d=new p(d,b,null,n,h),g.push({event:d,listeners:S}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",d&&n!==bs&&(b=n.relatedTarget||n.fromElement)&&(na(b)||b[qi]))break e;if(p||d){if(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p){if(b=n.relatedTarget||n.toElement,p=u,b=b?na(b):null,b!==null&&(k=Ui(b),S=b.tag,b!==k||S!==5&&S!==27&&S!==6))b=null}else p=null,b=u;if(p!==b){if(S=Df,v="onMouseLeave",f="onMouseEnter",c="mouse",e==="pointerout"||e==="pointerover")S=_f,v="onPointerLeave",f="onPointerEnter",c="pointer";if(k=p==null?d:ai(p),m=b==null?d:ai(b),d=new S(v,c+"leave",p,n,h),d.target=k,d.relatedTarget=m,v=null,na(h)===u&&(S=new S(f,c+"enter",b,n,h),S.target=m,S.relatedTarget=k,v=S),k=v,p&&b)t:{S=jy,f=p,c=b,m=0;for(v=f;v;v=S(v))m++;v=0;for(var w=c;w;w=S(w))v++;for(;0<m-v;)f=S(f),m--;for(;0<v-m;)c=S(c),v--;for(;m--;){if(f===c||c!==null&&f===c.alternate){S=f;break t}f=S(f),c=S(c)}S=null}else S=null;p!==null&&Ed(g,d,p,S,!1),b!==null&&k!==null&&Ed(g,k,b,S,!0)}}}e:{if(d=u?ai(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var T=Uf;else if(Lf(d))if(vh)T=Pv;else{T=$v;var x=Wv}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&uu(u.elementType)&&(T=Uf):T=Iv;if(T&&(T=T(e,u))){gh(g,T,n,h);break e}x&&x(e,d,u),e==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&ys(d,"number",d.value)}switch(x=u?ai(u):window,e){case"focusin":if(Lf(x)||x.contentEditable==="true")la=x,xs=u,di=null;break;case"focusout":di=xs=la=null;break;case"mousedown":ws=!0;break;case"contextmenu":case"mouseup":case"dragend":ws=!1,Qf(g,n,h);break;case"selectionchange":if(ty)break;case"keydown":case"keyup":Qf(g,n,h)}var E;if(hu)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else ia?mh(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");if(M&&(hh&&n.locale!=="ko"&&(ia||M!=="onCompositionStart"?M==="onCompositionEnd"&&ia&&(E=dh()):(Xt=h,fu=("value"in Xt)?Xt.value:Xt.textContent,ia=!0)),x=vr(u,M),0<x.length&&(M=new Rf(M,e,null,n,h),g.push({event:M,listeners:x}),E?M.data=E:(E=ph(n),E!==null&&(M.data=E)))),E=Vv?Kv(e,n):Zv(e,n))M=vr(u,"onBeforeInput"),0<M.length&&(x=new Rf("onBeforeInput","beforeinput",null,n,h),g.push({event:x,listeners:M}),x.data=E);Qy(g,e,u,n,h)}sp(g,t)})}function _i(e,t,n){return{instance:e,listener:t,currentTarget:n}}function vr(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Ti(e,n),i!=null&&a.unshift(_i(e,i,l)),i=Ti(e,t),i!=null&&a.push(_i(e,i,l))),e.tag===3)return a;e=e.return}return[]}function jy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e?e:null}function Ed(e,t,n,a,i){for(var l=t._reactName,r=[];n!==null&&n!==a;){var o=n,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||u===null||(s=u,i?(u=Ti(n,l),u!=null&&r.unshift(_i(n,u,s))):i||(u=Ti(n,l),u!=null&&r.push(_i(n,u,s)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Xy=/\r\n?/g,Vy=/\u0000|\uFFFD/g;function Td(e){return(typeof e==="string"?e:""+e).replace(Xy,`
`).replace(Vy,"")}function fp(e,t){return t=Td(t),Td(e)===t?!0:!1}function q(e,t,n,a,i,l){switch(n){case"children":typeof a==="string"?t==="body"||t==="textarea"&&a===""||xa(e,a):(typeof a==="number"||typeof a==="bigint")&&t!=="body"&&xa(e,""+a);break;case"className":El(e,"class",a);break;case"tabIndex":El(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":El(e,n,a);break;case"style":ch(e,a,l);break;case"data":if(t!=="object"){El(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a==="function"||typeof a==="symbol"||typeof a==="boolean"){e.removeAttribute(n);break}a=Hl(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a==="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l==="function"&&(n==="formAction"?(t!=="input"&&q(e,t,"name",i.name,i,null),q(e,t,"formEncType",i.formEncType,i,null),q(e,t,"formMethod",i.formMethod,i,null),q(e,t,"formTarget",i.formTarget,i,null)):(q(e,t,"encType",i.encType,i,null),q(e,t,"method",i.method,i,null),q(e,t,"target",i.target,i,null)));if(a==null||typeof a==="symbol"||typeof a==="boolean"){e.removeAttribute(n);break}a=Hl(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=wt);break;case"onScroll":a!=null&&z("scroll",e);break;case"onScrollEnd":a!=null&&z("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(y(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"muted":e.muted=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a==="function"||typeof a==="boolean"||typeof a==="symbol"){e.removeAttribute("xlink:href");break}n=Hl(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!=="function"&&typeof a!=="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!=="function"&&typeof a!=="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!=="function"&&typeof a!=="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a==="function"||typeof a==="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":z("beforetoggle",e),z("toggle",e),_l(e,"popover",a);break;case"xlinkActuate":mt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":mt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":mt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":mt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":mt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":mt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":mt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":mt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":mt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":_l(e,"is",a);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=yv.get(n)||n,_l(e,n,a)}}function Fs(e,t,n,a,i,l){switch(n){case"style":ch(e,a,l);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(y(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(y(60));e.innerHTML=n}}break;case"children":typeof a==="string"?xa(e,a):(typeof a==="number"||typeof a==="bigint")&&xa(e,""+a);break;case"onScroll":a!=null&&z("scroll",e);break;case"onScrollEnd":a!=null&&z("scrollend",e);break;case"onClick":a!=null&&(e.onclick=wt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ih.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),l=e[Te]||null,l=l!=null?l[n]:null,typeof l==="function"&&e.removeEventListener(t,l,i),typeof a==="function")){typeof l!=="function"&&l!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):_l(e,n,a)}}}function he(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":z("error",e),z("load",e);var a=!1,i=!1,l;for(l in n)if(n.hasOwnProperty(l)){var r=n[l];if(r!=null)switch(l){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:q(e,t,l,r,n,null)}}i&&q(e,t,"srcSet",n.srcSet,n,null),a&&q(e,t,"src",n.src,n,null);return;case"input":z("invalid",e);var o=l=r=i=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var h=n[a];if(h!=null)switch(a){case"name":i=h;break;case"type":r=h;break;case"checked":s=h;break;case"defaultChecked":u=h;break;case"value":l=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(y(137,t));break;default:q(e,t,a,h,n,null)}}oh(e,l,o,s,u,r,i,!1);return;case"select":z("invalid",e),a=r=l=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":r=o;break;case"multiple":a=o;default:q(e,t,i,o,n,null)}t=l,n=r,e.multiple=!!a,t!=null?ha(e,!!a,t,!1):n!=null&&ha(e,!!a,n,!0);return;case"textarea":z("invalid",e),l=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":a=o;break;case"defaultValue":i=o;break;case"children":l=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(y(91));break;default:q(e,t,r,o,n,null)}uh(e,a,i,l);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!=="function"&&typeof a!=="symbol";break;default:q(e,t,s,a,n,null)}return;case"dialog":z("beforetoggle",e),z("toggle",e),z("cancel",e),z("close",e);break;case"iframe":case"object":z("load",e);break;case"video":case"audio":for(a=0;a<Ri.length;a++)z(Ri[a],e);break;case"image":z("error",e),z("load",e);break;case"details":z("toggle",e);break;case"embed":case"source":case"link":z("error",e),z("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,t));default:q(e,t,u,a,n,null)}return;default:if(uu(t)){for(h in n)n.hasOwnProperty(h)&&(a=n[h],a!==void 0&&Fs(e,t,h,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&q(e,t,o,a,n,null))}function Ky(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,o=null,s=null,u=null,h=null;for(p in n){var g=n[p];if(n.hasOwnProperty(p)&&g!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=g;default:a.hasOwnProperty(p)||q(e,t,p,null,a,g)}}for(var d in a){var p=a[d];if(g=n[d],a.hasOwnProperty(d)&&(p!=null||g!=null))switch(d){case"type":l=p;break;case"name":i=p;break;case"checked":u=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(y(137,t));break;default:p!==g&&q(e,t,d,p,a,g)}}vs(e,r,o,s,u,h,l,i);return;case"select":p=r=o=d=null;for(l in n)if(s=n[l],n.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":p=s;default:a.hasOwnProperty(l)||q(e,t,l,null,a,s)}for(i in a)if(l=a[i],s=n[i],a.hasOwnProperty(i)&&(l!=null||s!=null))switch(i){case"value":d=l;break;case"defaultValue":o=l;break;case"multiple":r=l;default:l!==s&&q(e,t,i,l,a,s)}t=o,n=r,a=p,d!=null?ha(e,!!n,d,!1):!!a!==!!n&&(t!=null?ha(e,!!n,t,!0):ha(e,!!n,n?[]:"",!1));return;case"textarea":p=d=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:q(e,t,o,null,a,i)}for(r in a)if(i=a[r],l=n[r],a.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":d=i;break;case"defaultValue":p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(y(91));break;default:i!==l&&q(e,t,r,i,a,l)}sh(e,d,p);return;case"option":for(var b in n)if(d=n[b],n.hasOwnProperty(b)&&d!=null&&!a.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:q(e,t,b,null,a,d)}for(s in a)if(d=a[s],p=n[s],a.hasOwnProperty(s)&&d!==p&&(d!=null||p!=null))switch(s){case"selected":e.selected=d&&typeof d!=="function"&&typeof d!=="symbol";break;default:q(e,t,s,d,a,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)d=n[S],n.hasOwnProperty(S)&&d!=null&&!a.hasOwnProperty(S)&&q(e,t,S,null,a,d);for(u in a)if(d=a[u],p=n[u],a.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(y(137,t));break;default:q(e,t,u,d,a,p)}return;default:if(uu(t)){for(var k in n)d=n[k],n.hasOwnProperty(k)&&d!==void 0&&!a.hasOwnProperty(k)&&Fs(e,t,k,void 0,a,d);for(h in a)d=a[h],p=n[h],!a.hasOwnProperty(h)||d===p||d===void 0&&p===void 0||Fs(e,t,h,d,a,p);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&q(e,t,f,null,a,d);for(g in a)d=a[g],p=n[g],!a.hasOwnProperty(g)||d===p||d==null&&p==null||q(e,t,g,d,a,p)}function Md(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zy(){if(typeof performance.getEntriesByType==="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],{transferSize:l,initiatorType:r,duration:o}=i;if(l&&o&&Md(r)){r=0,o=i.responseEnd;for(a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>o)break;var h=s.transferSize,g=s.initiatorType;h&&Md(g)&&(s=s.responseEnd,r+=h*(s<o?1:(o-u)/(s-u)))}if(--a,t+=8*(l+r)/(i.duration/1000),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==="number")?e:5}var Js=null,Ws=null;function yr(e){return e.nodeType===9?e:e.ownerDocument}function Ad(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function $s(e,t){return e==="textarea"||e==="noscript"||typeof t.children==="string"||typeof t.children==="number"||typeof t.children==="bigint"||typeof t.dangerouslySetInnerHTML==="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ls=null;function Fy(){var e=window.event;if(e&&e.type==="popstate"){if(e===ls)return!1;return ls=e,!0}return ls=null,!1}var hp=typeof setTimeout==="function"?setTimeout:void 0,Jy=typeof clearTimeout==="function"?clearTimeout:void 0,kd=typeof Promise==="function"?Promise:void 0,Wy=typeof queueMicrotask==="function"?queueMicrotask:typeof kd<"u"?function(e){return kd.resolve(null).then(e).catch($y)}:hp;function $y(e){setTimeout(function(){throw e})}function on(e){return e==="head"}function Cd(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Oa(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")wi(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,wi(n);for(var l=n.firstChild;l;){var r=l.nextSibling,o=l.nodeName;l[Qi]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=r}}else n==="body"&&wi(e.ownerDocument.body);n=i}while(n);Oa(t)}function Od(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$")if(e===0)break;else e--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Is(e){var t=e.firstChild;t&&t.nodeType===10&&(t=t.nextSibling);for(;t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Is(n),su(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Iy(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(!a)if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;else if(!e[Qi])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;else if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}if(e=Fe(e.nextSibling),e===null)break}return null}function Py(e,t,n){if(t==="")return null;for(;e.nodeType!==3;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n)return null;if(e=Fe(e.nextSibling),e===null)return null}return e}function mp(e,t){for(;e.nodeType!==8;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t)return null;if(e=Fe(e.nextSibling),e===null)return null}return e}function Ps(e){return e.data==="$?"||e.data==="$~"}function eu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function e0(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Fe(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var tu=null;function zd(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Fe(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Dd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function pp(e,t,n){switch(t=yr(n),e){case"html":if(e=t.documentElement,!e)throw Error(y(452));return e;case"head":if(e=t.head,!e)throw Error(y(453));return e;case"body":if(e=t.body,!e)throw Error(y(454));return e;default:throw Error(y(451))}}function wi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);su(e)}var Je=new Map,Rd=new Set;function br(e){return typeof e.getRootNode==="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _t=N.d;N.d={f:t0,r:n0,D:a0,C:i0,L:l0,m:r0,X:s0,S:o0,M:u0};function t0(){var e=_t.f(),t=Ur();return e||t}function n0(e){var t=za(e);t!==null&&t.tag===5&&t.type==="form"?cm(t):_t.r(e)}var Ha=typeof document>"u"?null:document;function gp(e,t,n){var a=Ha;if(a&&typeof t==="string"&&t){var i=je(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n==="string"&&(i+='[crossorigin="'+n+'"]'),Rd.has(i)||(Rd.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),he(t,"link",e),oe(t),a.head.appendChild(t)))}}function a0(e){_t.D(e),gp("dns-prefetch",e,null)}function i0(e,t){_t.C(e,t),gp("preconnect",e,t)}function l0(e,t,n){_t.L(e,t,n);var a=Ha;if(a&&e&&t){var i='link[rel="preload"][as="'+je(t)+'"]';t==="image"?n&&n.imageSrcSet?(i+='[imagesrcset="'+je(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(i+='[imagesizes="'+je(n.imageSizes)+'"]')):i+='[href="'+je(e)+'"]':i+='[href="'+je(e)+'"]';var l=i;switch(t){case"style":l=Ca(e);break;case"script":l=Na(e)}Je.has(l)||(e=K({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Je.set(l,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Zi(l))||t==="script"&&a.querySelector(Fi(l))||(t=a.createElement("link"),he(t,"link",e),oe(t),a.head.appendChild(t)))}}function r0(e,t){_t.m(e,t);var n=Ha;if(n&&e){var a=t&&typeof t.as==="string"?t.as:"script",i='link[rel="modulepreload"][as="'+je(a)+'"][href="'+je(e)+'"]',l=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Na(e)}if(!Je.has(l)&&(e=K({rel:"modulepreload",href:e},t),Je.set(l,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Fi(l)))return}a=n.createElement("link"),he(a,"link",e),oe(a),n.head.appendChild(a)}}}function o0(e,t,n){_t.S(e,t,n);var a=Ha;if(a&&e){var i=da(a).hoistableStyles,l=Ca(e);t=t||"default";var r=i.get(l);if(!r){var o={loading:0,preload:null};if(r=a.querySelector(Zi(l)))o.loading=5;else{e=K({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Je.get(l))&&Ku(e,n);var s=r=a.createElement("link");oe(s),he(s,"link",e),s._p=new Promise(function(u,h){s.onload=u,s.onerror=h}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Vl(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(l,r)}}}function s0(e,t){_t.X(e,t);var n=Ha;if(n&&e){var a=da(n).hoistableScripts,i=Na(e),l=a.get(i);l||(l=n.querySelector(Fi(i)),l||(e=K({src:e,async:!0},t),(t=Je.get(i))&&Zu(e,t),l=n.createElement("script"),oe(l),he(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function u0(e,t){_t.M(e,t);var n=Ha;if(n&&e){var a=da(n).hoistableScripts,i=Na(e),l=a.get(i);l||(l=n.querySelector(Fi(i)),l||(e=K({src:e,async:!0,type:"module"},t),(t=Je.get(i))&&Zu(e,t),l=n.createElement("script"),oe(l),he(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function _d(e,t,n,a){var i=(i=Ft.current)?br(i):null;if(!i)throw Error(y(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(t=Ca(n.href),n=da(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){e=Ca(n.href);var l=da(i).hoistableStyles,r=l.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=i.querySelector(Zi(e)))&&!l._p&&(r.instance=l,r.state.loading=5),Je.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Je.set(e,n),l||c0(i,e,n,r.state))),t&&a===null)throw Error(y(528,""));return r}if(t&&a!==null)throw Error(y(529,""));return null;case"script":return t=n.async,n=n.src,typeof n==="string"&&t&&typeof t!=="function"&&typeof t!=="symbol"?(t=Na(n),n=da(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,e))}}function Ca(e){return'href="'+je(e)+'"'}function Zi(e){return'link[rel="stylesheet"]['+e+"]"}function vp(e){return K({},e,{"data-precedence":e.precedence,precedence:null})}function c0(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),he(t,"link",n),oe(t),e.head.appendChild(t))}function Na(e){return'[src="'+je(e)+'"]'}function Fi(e){return"script[async]"+e}function Hd(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+je(n.href)+'"]');if(a)return t.instance=a,oe(a),a;var i=K({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),oe(a),he(a,"style",i),Vl(a,n.precedence,e),t.instance=a;case"stylesheet":i=Ca(n.href);var l=e.querySelector(Zi(i));if(l)return t.state.loading|=4,t.instance=l,oe(l),l;a=vp(n),(i=Je.get(i))&&Ku(a,i),l=(e.ownerDocument||e).createElement("link"),oe(l);var r=l;return r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),he(l,"link",a),t.state.loading|=4,Vl(l,n.precedence,e),t.instance=l;case"script":if(l=Na(n.src),i=e.querySelector(Fi(l)))return t.instance=i,oe(i),i;if(a=n,i=Je.get(l))a=K({},n),Zu(a,i);return e=e.ownerDocument||e,i=e.createElement("script"),oe(i),he(i,"link",a),e.head.appendChild(i),t.instance=i;case"void":return null;default:throw Error(y(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Vl(a,n.precedence,e));return t.instance}function Vl(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,l=i,r=0;r<a.length;r++){var o=a[r];if(o.dataset.precedence===t)l=o;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ku(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Zu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Kl=null;function Nd(e,t,n){if(Kl===null){var a=new Map,i=Kl=new Map;i.set(n,a)}else i=Kl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;a.set(e,null),n=n.getElementsByTagName(e);for(i=0;i<n.length;i++){var l=n[i];if(!(l[Qi]||l[ce]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var o=a.get(r);o?o.push(l):a.set(r,[l])}}return a}function Ld(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function f0(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!=="string"||typeof t.href!=="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!=="string"||typeof t.href!=="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence==="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!=="function"&&typeof t.async!=="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==="string")return!0}return!1}function yp(e){return e.type==="stylesheet"&&(e.state.loading&3)===0?!1:!0}function d0(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!=="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Ca(a.href),l=t.querySelector(Zi(i));if(l){t=l._p,t!==null&&typeof t==="object"&&typeof t.then==="function"&&(e.count++,e=Sr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=l,oe(l);return}l=t.ownerDocument||t,a=vp(a),(i=Je.get(i))&&Ku(a,i),l=l.createElement("link"),oe(l);var r=l;r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),he(l,"link",a),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Sr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var rs=0;function h0(e,t){return e.stylesheets&&e.count===0&&Zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},60000+t);0<e.imgBytes&&rs===0&&(rs=62500*Zy());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>rs?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Sr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var xr=null;function Zl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xr=new Map,t.forEach(m0,e),xr=null,Sr.call(e))}function m0(e,t){if(!(t.state.loading&4)){var n=xr.get(e);if(n)var a=n.get(null);else{n=new Map,xr.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),a=r}a&&n.set(null,a)}i=t.instance,r=i.getAttribute("data-precedence"),l=n.get(r)||a,l===a&&n.set(null,i),n.set(r,i),this.count++,a=Sr.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Hi={$$typeof:xt,Provider:null,Consumer:null,_currentValue:wn,_currentValue2:wn,_threadCount:0};function p0(e,t,n,a,i,l,r,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_o(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.hiddenUpdates=_o(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function g0(e,t,n,a,i,l,r,o,s,u,h,g){return e=new p0(e,t,n,r,s,u,h,g,o),t=1,l===!0&&(t|=24),l=Oe(3,null,null,t),e.current=l,l.stateNode=e,t=Su(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:a,isDehydrated:n,cache:t},Eu(l),e}function v0(e){if(!e)return sa;return e=sa,e}function bp(e,t,n,a,i,l){i=v0(i),a.context===null?a.context=i:a.pendingContext=i,a=An(t),a.payload={element:n},l=l===void 0?null:l,l!==null&&(a.callback=l),n=kn(e,a,t),n!==null&&(Ee(n,e,t),mi(n,e,t))}function Ud(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Fu(e,t){Ud(e,t),(e=e.alternate)&&Ud(e,t)}function Sp(e){if(e.tag===13||e.tag===31){var t=Un(e,67108864);t!==null&&Ee(t,e,67108864),Fu(e,67108864)}}function Bd(e){if(e.tag===13||e.tag===31){var t=Ze();t=th(t);var n=Un(e,t);n!==null&&Ee(n,e,t),Fu(e,t)}}var wr=!0;function y0(e,t,n,a){var i=A.T;A.T=null;var l=N.p;try{N.p=2,Ju(e,t,n,a)}finally{N.p=l,A.T=i}}function b0(e,t,n,a){var i=A.T;A.T=null;var l=N.p;try{N.p=8,Ju(e,t,n,a)}finally{N.p=l,A.T=i}}function Ju(e,t,n,a){if(wr){var i=nu(a);if(i===null)is(e,t,a,Er,n),Gd(e,a);else if(x0(i,e,t,n,a))a.stopPropagation();else if(Gd(e,a),t&4&&-1<S0.indexOf(e)){for(;i!==null;){var l=za(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=yn(l.pendingLanes);if(r!==0){var o=l;o.pendingLanes|=2;for(o.entangledLanes|=2;r;){var s=1<<31-_e(r);o.entanglements[1]|=s,r&=~s}Rt(l),(H&6)===0&&(dr=De()+500,Ki(0,!1))}}break;case 31:case 13:o=Un(l,2),o!==null&&Ee(o,l,2),Ur(),Fu(l,2)}if(l=nu(a),l===null&&is(e,t,a,Er,n),l===i)break;i=l}i!==null&&a.stopPropagation()}else is(e,t,a,null,n)}}function nu(e){return e=cu(e),Wu(e)}var Er=null;function Wu(e){if(Er=null,e=na(e),e!==null){var t=Ui(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=jd(t),e!==null)return e;e=null}else if(n===31){if(e=Xd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Er=e,null}function xp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(nv()){case Fd:return 2;case Jd:return 8;case Il:case av:return 32;case Wd:return 268435456;default:return 32}default:return 32}}var au=!1,It=null,Pt=null,en=null,Ni=new Map,Li=new Map,Yt=[],S0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gd(e,t){switch(e){case"focusin":case"focusout":It=null;break;case"dragenter":case"dragleave":Pt=null;break;case"mouseover":case"mouseout":en=null;break;case"pointerover":case"pointerout":Ni.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Li.delete(t.pointerId)}}function ei(e,t,n,a,i,l){if(e===null||e.nativeEvent!==l)return e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:l,targetContainers:[i]},t!==null&&(t=za(t),t!==null&&Sp(t)),e;return e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e}function x0(e,t,n,a,i){switch(t){case"focusin":return It=ei(It,e,t,n,a,i),!0;case"dragenter":return Pt=ei(Pt,e,t,n,a,i),!0;case"mouseover":return en=ei(en,e,t,n,a,i),!0;case"pointerover":var l=i.pointerId;return Ni.set(l,ei(Ni.get(l)||null,e,t,n,a,i)),!0;case"gotpointercapture":return l=i.pointerId,Li.set(l,ei(Li.get(l)||null,e,t,n,a,i)),!0}return!1}function wp(e){var t=na(e.target);if(t!==null){var n=Ui(t);if(n!==null){if(t=n.tag,t===13){if(t=jd(n),t!==null){e.blockedOn=t,Tf(e.priority,function(){Bd(n)});return}}else if(t===31){if(t=Xd(n),t!==null){e.blockedOn=t,Tf(e.priority,function(){Bd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=nu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);bs=a,n.target.dispatchEvent(a),bs=null}else return t=za(n),t!==null&&Sp(t),e.blockedOn=n,!1;t.shift()}return!0}function qd(e,t,n){Fl(e)&&n.delete(t)}function w0(){au=!1,It!==null&&Fl(It)&&(It=null),Pt!==null&&Fl(Pt)&&(Pt=null),en!==null&&Fl(en)&&(en=null),Ni.forEach(qd),Li.forEach(qd)}function Dl(e,t){e.blockedOn===t&&(e.blockedOn=null,au||(au=!0,pn(mn,w0)))}var Rl=null;function Qd(e){Rl!==e&&(Rl=e,pn(mn,function(){Rl===e&&(Rl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!=="function")if(Wu(a||n)===null)continue;else break;var l=za(n);l!==null&&(e.splice(t,3),t-=3,Ns(l,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Oa(e){function t(s){return Dl(s,e)}It!==null&&Dl(It,e),Pt!==null&&Dl(Pt,e),en!==null&&Dl(en,e),Ni.forEach(t),Li.forEach(t);for(var n=0;n<Yt.length;n++){var a=Yt[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Yt.length&&(n=Yt[0],n.blockedOn===null);)wp(n),n.blockedOn===null&&Yt.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],l=n[a+1],r=i[Te]||null;if(typeof l==="function")r||Qd(n);else if(r){var o=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[Te]||null)o=r.formAction;else if(Wu(i)!==null)continue}else o=r.action;typeof o==="function"?n[a+1]=o:(n.splice(a,3),a-=3),Qd(n)}}}function E0(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function $u(e){this._internalRoot=e}Iu.prototype.render=$u.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));var n=t.current,a=Ze();bp(n,a,e,t,null,null)};Iu.prototype.unmount=$u.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bp(e.current,2,null,e,null,null),Ur(),t[qi]=null}};function Iu(e){this._internalRoot=e}Iu.prototype.unstable_scheduleHydration=function(e){if(e){var t=nh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Yt.length&&t!==0&&t<Yt[n].priority;n++);Yt.splice(n,0,e),n===0&&wp(e)}};var Yd=to;if(Yd!=="19.2.5")throw Error(y(527,Yd,"19.2.5"));N.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0){if(typeof e.render==="function")throw Error(y(188));throw e=Object.keys(e).join(","),Error(y(268,e))}return e=Jg(t),e=e!==null?Vd(e):null,e=e===null?null:e.stateNode,e};var T0={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:A,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(Pn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Pn.isDisabled&&Pn.supportsFiber)try{Bi=Pn.inject(T0),Re=Pn}catch(e){}}var Pn;var Pu=function(e,t){if(!Fg(e))throw Error(y(299));var n=!1,a="",i=by,l=Sy,r=xy;return t!==null&&t!==void 0&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=g0(e,1,!1,null,null,n,a,null,i,l,r,E0),e[qi]=t.current,up(e),new $u(t)};Ep();var La=lf();var qr=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>The Sims — Today's Era™</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
    <style>
      button, [role="button"], select, summary, input:not([type="checkbox"], [type="radio"]) { min-height: 2.25rem; }
      body { padding-bottom: max(env(safe-area-inset-bottom, 0px), var(--bottom-padding, 0px)); }
    </style>
    <style>
      :root{
        --bg:#e9f5f0; --bg2:#d9efe6; --surface:#ffffff; --surface2:#f2faf6;
        --ink:#123128; --muted:#4d6f63; --line:#cfe5da;
        --green:#27b563; --green-d:#1a8a4a; --teal:#0e7c86; --plumbob:#37d67a;
        --gold:#e9a13b; --danger:#e5484d; --warn:#e8862e; --violet:#7c5cd6; --pink:#e86a92;
        --shadow:0 10px 30px rgba(18,49,40,.12);
        --radius:18px;
      }
      @media (prefers-color-scheme: dark){
        :root{
          --bg:#0b1d17; --bg2:#0e271e; --surface:#143128; --surface2:#18382c;
          --ink:#e8f5ee; --muted:#9dc4b2; --line:#26503f;
          --green:#35c96f; --green-d:#2aa557; --teal:#39b7c2; --plumbob:#4be584;
          --gold:#f0b45a; --danger:#ff6b6f; --warn:#f59a4e; --violet:#a68bf0; --pink:#f08bb0;
          --shadow:0 10px 30px rgba(0,0,0,.45);
        }
      }
      *{ box-sizing:border-box; }
      html{ -webkit-text-size-adjust:100%; }
      body{ margin:0; font-family:"Nunito",system-ui,sans-serif; color:var(--ink); background:linear-gradient(160deg,var(--bg) 0%,var(--bg2) 100%); min-height:100vh; }
      h1,h2,h3{ margin:0; line-height:1.15; }
      button{ font-family:inherit; cursor:pointer; }
      .wrap{ max-width:1180px; margin:0 auto; padding:14px 14px 28px; }

      /* ---------- Create-a-Sim ---------- */
      #createScreen{ max-width:680px; margin:0 auto; padding:26px 16px 40px; }
      .create-card{ background:var(--surface); border:1px solid var(--line); border-radius:24px; box-shadow:var(--shadow); padding:24px; }
      .create-card h1{ font-size:1.9rem; font-weight:900; letter-spacing:-.02em; }
      .create-card h1 .era{ color:var(--green-d); }
      .create-sub{ color:var(--muted); font-weight:600; margin:8px 0 20px; line-height:1.5; }
      .field{ margin-bottom:18px; }
      .field label{ display:block; font-weight:800; font-size:.85rem; text-transform:uppercase; letter-spacing:.06em; color:var(--muted); margin-bottom:8px; }
      .field input[type="text"]{ width:100%; padding:12px 14px; font-size:1.05rem; font-weight:700; font-family:inherit; border:2px solid var(--line); border-radius:12px; background:var(--surface2); color:var(--ink); }
      .field input[type="text"]:focus{ outline:none; border-color:var(--green); }
      .swatches{ display:flex; gap:10px; flex-wrap:wrap; }
      .swatch{ width:44px; height:44px; border-radius:50%; border:3px solid transparent; padding:0; }
      .swatch.sel{ border-color:var(--ink); transform:scale(1.1); }
      .vibe-grid{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }
      @media (max-width:520px){ .vibe-grid{ grid-template-columns:1fr; } }
      .vibe{ text-align:left; background:var(--surface2); border:2px solid var(--line); border-radius:14px; padding:12px 14px; color:var(--ink); }
      .vibe.sel{ border-color:var(--green); background:var(--surface); box-shadow:0 0 0 3px rgba(39,181,99,.25); }
      .vibe b{ display:block; font-size:1rem; font-weight:900; }
      .vibe span{ font-size:.82rem; color:var(--muted); font-weight:600; line-height:1.35; display:block; }
      .trait-grid{ display:flex; flex-wrap:wrap; gap:8px; }
      .trait-chip{ border:2px solid var(--line); background:var(--surface2); color:var(--ink); border-radius:999px; padding:8px 14px; font-weight:800; font-size:.88rem; }
      .trait-chip.sel{ background:var(--violet); border-color:var(--violet); color:#fff; }
      .start-btn{ width:100%; padding:16px; font-size:1.15rem; font-weight:900; color:#fff; border:none; background:linear-gradient(135deg,var(--green) 0%,var(--teal) 100%); border-radius:16px; box-shadow:0 8px 20px rgba(39,181,99,.35); }
      .start-btn:active{ transform:scale(.98); }
      .preview-row{ display:flex; gap:18px; align-items:center; background:var(--surface2); border:1px solid var(--line); border-radius:16px; padding:14px; margin-bottom:18px; }

      /* ---------- Game layout ---------- */
      #gameScreen{ display:none; }
      .topbar{ display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; background:var(--surface); border:1px solid var(--line); border-radius:var(--radius); padding:10px 14px; box-shadow:var(--shadow); position:sticky; top:10px; z-index:30; }
      .who{ display:flex; align-items:center; gap:10px; min-width:0; }
      .mini-plumbob{ width:18px; height:18px; flex:none; transform:rotate(45deg); border-radius:4px; background:var(--plumbob); box-shadow:0 0 10px var(--plumbob); }
      .who b{ font-size:1.05rem; font-weight:900; white-space:nowrap; }
      .who .vibe-tag{ font-size:.75rem; font-weight:800; color:var(--teal); text-transform:uppercase; letter-spacing:.05em; }
      .stats{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
      .stat{ background:var(--surface2); border:1px solid var(--line); border-radius:999px; padding:6px 12px; font-weight:800; font-size:.9rem; white-space:nowrap; }
      .stat.money{ color:var(--green-d); }
      .stat.followers{ color:var(--violet); }
      .speed{ display:flex; gap:4px; }
      .speed button{ border:1px solid var(--line); background:var(--surface2); color:var(--ink); border-radius:10px; font-weight:900; padding:6px 12px; font-size:.9rem; }
      .speed button.sel{ background:var(--green); color:#fff; border-color:var(--green); }

      .layout{ display:grid; grid-template-columns:400px 1fr; gap:14px; margin-top:14px; align-items:start; }
      @media (max-width:900px){ .layout{ grid-template-columns:1fr; } }
      .panel{ background:var(--surface); border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); padding:14px; }
      .panel h2{ font-size:.95rem; font-weight:900; text-transform:uppercase; letter-spacing:.07em; color:var(--muted); margin-bottom:10px; }

      /* ---------- The House (floorplan) ---------- */
      .house-head{ display:flex; justify-content:space-between; align-items:baseline; gap:8px; margin-bottom:8px; flex-wrap:wrap; }
      .house-head b{ font-size:1rem; font-weight:900; }
      .house-head span{ font-size:.8rem; color:var(--muted); font-weight:700; }
      .floorplan{ display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; }
      @media (max-width:480px){ .floorplan{ grid-template-columns:1fr 1fr; } }
      .roomcell{ position:relative; min-height:118px; border-radius:12px; border:2px solid var(--line); padding:8px; text-align:left; color:var(--ink); overflow:hidden; font-family:inherit; }
      .roomcell.sel{ border-color:var(--green); box-shadow:0 0 0 3px rgba(39,181,99,.25); }
      .roomcell .rname{ font-weight:900; font-size:.82rem; text-transform:uppercase; letter-spacing:.04em; display:block; margin-bottom:4px; }
      .roomcell .ritems{ font-size:.68rem; font-weight:700; line-height:1.5; opacity:.85; display:block; }
      .roomcell .here{ position:absolute; right:6px; bottom:4px; font-size:.68rem; font-weight:900; color:var(--green-d); }
      .rc-living{ background:linear-gradient(180deg,#ffe3b3,#ffd08a); }
      .rc-kitchen{ background:linear-gradient(180deg,#d7f0e2,#b7e3cc); }
      .rc-bedroom{ background:linear-gradient(180deg,#ddd3f5,#c3b2ec); }
      .rc-bath{ background:linear-gradient(180deg,#cdeef5,#a8dfee); }
      .rc-office{ background:linear-gradient(180deg,#d8e6f5,#b3cdea); }
      .rc-gym{ background:linear-gradient(180deg,#f5d3d3,#ecb2b2); }
      .rc-garden{ background:linear-gradient(180deg,#cdeec0,#a5dd8f); }
      @media (prefers-color-scheme: dark){
        .rc-living{ background:linear-gradient(180deg,#5a4322,#4a3719); } .rc-kitchen{ background:linear-gradient(180deg,#1e4634,#173a2b); }
        .rc-bedroom{ background:linear-gradient(180deg,#3a2f5e,#2e2549); } .rc-bath{ background:linear-gradient(180deg,#1c4450,#163842); }
        .rc-office{ background:linear-gradient(180deg,#243a56,#1b2c44); } .rc-gym{ background:linear-gradient(180deg,#562b2b,#452222); }
        .rc-garden{ background:linear-gradient(180deg,#27501f,#1e4018); }
      }
      .house-night .roomcell{ filter:brightness(.72) saturate(.85); }
      .sim-stage{ display:flex; align-items:center; gap:14px; margin-top:12px; background:var(--surface2); border:1px solid var(--line); border-radius:14px; padding:10px 14px; }
      .plumbob{ width:26px; height:26px; flex:none; transform:rotate(45deg); border-radius:6px; background:var(--plumbob); box-shadow:0 0 14px var(--plumbob); animation:bob 1.6s ease-in-out infinite; }
      .plumbob.mid{ background:var(--gold); box-shadow:0 0 14px var(--gold); }
      .plumbob.low{ background:var(--warn); box-shadow:0 0 14px var(--warn); }
      .plumbob.bad{ background:var(--danger); box-shadow:0 0 14px var(--danger); }
      @keyframes bob{ 0%,100%{ transform:rotate(45deg) translate(0,0);} 50%{ transform:rotate(45deg) translate(-4px,-4px);} }
      @media (prefers-reduced-motion: reduce){ .plumbob{ animation:none; } }
      .mood-line{ font-weight:800; font-size:.95rem; }
      .mood-line span{ color:var(--muted); font-weight:700; display:block; font-size:.85rem; }
      .stagebar{ height:10px; background:var(--surface2); border:1px solid var(--line); border-radius:999px; overflow:hidden; margin-top:6px; }
      .stagebar i{ display:block; height:100%; background:var(--violet); }
      .age-line{ font-size:.82rem; font-weight:800; color:var(--muted); margin-top:8px; }

      /* Needs */
      .need{ display:grid; grid-template-columns:26px 84px 1fr 34px; align-items:center; gap:8px; margin-bottom:9px; }
      .need svg{ width:22px; height:22px; }
      .need .nlabel{ font-weight:800; font-size:.88rem; }
      .bar{ height:14px; background:var(--surface2); border:1px solid var(--line); border-radius:999px; overflow:hidden; }
      .bar i{ display:block; height:100%; border-radius:999px; background:var(--green); transition:width .5s ease; }
      .bar i.mid{ background:var(--gold); } .bar i.low{ background:var(--warn); } .bar i.crit{ background:var(--danger); }
      .need .nval{ font-weight:900; font-size:.85rem; text-align:right; }

      .skills{ display:grid; grid-template-columns:1fr 1fr; gap:8px 14px; margin-top:4px; }
      .skill{ font-size:.85rem; font-weight:800; }
      .skill .bar{ height:8px; margin-top:3px; }
      .skill .bar i{ background:var(--teal); }
      .skill .lvl{ color:var(--teal); }

      /* Tabs */
      .tabs{ display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
      .tabs button{ flex:1 1 auto; min-width:80px; padding:10px 6px; border-radius:12px; border:2px solid var(--line); background:var(--surface2); color:var(--ink); font-weight:900; font-size:.9rem; }
      .tabs button.sel{ background:var(--green); border-color:var(--green); color:#fff; }
      .tabpage{ display:none; } .tabpage.on{ display:block; }

      .actions{ display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:10px; }
      .act{ text-align:left; background:var(--surface2); border:2px solid var(--line); border-radius:14px; padding:12px; color:var(--ink); min-height:76px; }
      .act:hover{ border-color:var(--green); }
      .act:active{ transform:scale(.98); }
      .act b{ display:block; font-weight:900; font-size:.98rem; margin-bottom:2px; }
      .act span{ font-size:.8rem; color:var(--muted); font-weight:700; line-height:1.3; display:block; }
      .act:disabled{ opacity:.45; cursor:not-allowed; }
      .room-note{ font-size:.85rem; color:var(--muted); font-weight:700; margin:0 0 10px; }

      .card{ background:var(--surface2); border:1px solid var(--line); border-radius:14px; padding:12px 14px; margin-bottom:10px; }
      .card h3{ font-size:1rem; font-weight:900; margin-bottom:4px; }
      .card p{ margin:0 0 8px; font-size:.88rem; color:var(--muted); font-weight:600; line-height:1.45; }
      .card .row{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; }
      .btn{ border:none; border-radius:10px; padding:9px 16px; font-weight:900; font-size:.9rem; background:var(--green); color:#fff; min-height:40px; }
      .btn:active{ transform:scale(.97); }
      .btn.alt{ background:var(--teal); }
      .btn.pink{ background:var(--pink); }
      .btn.ghost{ background:transparent; color:var(--ink); border:2px solid var(--line); }
      .btn.danger{ background:var(--danger); }
      .btn:disabled{ opacity:.45; cursor:not-allowed; }
      .btn.small{ padding:7px 12px; min-height:38px; font-size:.84rem; }
      .pay{ font-weight:900; color:var(--green-d); }
      .relbar{ height:10px; background:var(--surface); border:1px solid var(--line); border-radius:999px; overflow:hidden; margin:5px 0 3px; }
      .relbar i{ display:block; height:100%; background:var(--violet); }
      .relbar.rom i{ background:var(--pink); }
      .rel-lab{ font-size:.74rem; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:.05em; }
      .avatar-dot{ width:42px; height:42px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center; font-weight:900; color:#fff; font-size:1.05rem; }
      .person-head{ display:flex; gap:10px; align-items:center; }
      .badge{ display:inline-block; font-size:.7rem; font-weight:900; text-transform:uppercase; letter-spacing:.05em; background:var(--violet); color:#fff; border-radius:999px; padding:2px 9px; margin-left:6px; vertical-align:middle; }
      .badge.pinkb{ background:var(--pink); }
      .badge.goldb{ background:var(--gold); color:#3a2703; }

      /* Feed */
      .feed{ max-height:260px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; }
      .feed-item{ background:var(--surface2); border:1px solid var(--line); border-radius:12px; padding:9px 12px; font-size:.88rem; font-weight:600; line-height:1.4; }
      .feed-item .when{ color:var(--muted); font-weight:800; font-size:.75rem; text-transform:uppercase; letter-spacing:.05em; display:block; margin-bottom:2px; }
      .feed-item.good{ border-color:var(--green); }
      .feed-item.bad{ border-color:var(--danger); }
      .feed-item.love{ border-color:var(--pink); }

      .goal{ display:flex; gap:10px; align-items:flex-start; padding:10px 0; border-bottom:1px solid var(--line); }
      .goal:last-child{ border-bottom:none; }
      .goal .box{ width:26px; height:26px; flex:none; border-radius:8px; border:2px solid var(--line); display:flex; align-items:center; justify-content:center; font-weight:900; color:#fff; margin-top:2px; }
      .goal.done .box{ background:var(--green); border-color:var(--green); }
      .goal b{ font-weight:900; }
      .goal p{ margin:2px 0 0; font-size:.85rem; color:var(--muted); font-weight:600; }

      /* Overlays */
      .overlay{ position:fixed; inset:0; background:rgba(8,25,19,.72); display:none; z-index:60; align-items:center; justify-content:center; padding:18px; }
      .overlay.on{ display:flex; }
      .overlay .sheet{ background:var(--surface); color:var(--ink); border-radius:22px; padding:28px 24px; max-width:460px; width:100%; text-align:center; box-shadow:var(--shadow); max-height:88vh; overflow-y:auto; }
      .overlay .sheet h2{ font-size:1.6rem; font-weight:900; margin-bottom:8px; }
      .overlay .sheet p{ color:var(--muted); font-weight:600; line-height:1.5; margin:0 0 16px; }
      .overlay .sheet .big{ font-size:2rem; font-weight:900; color:var(--green-d); }
      #toast{ position:fixed; left:50%; bottom:calc(18px + max(env(safe-area-inset-bottom, 0px), var(--bottom-padding, 0px))); transform:translateX(-50%) translateY(20px); background:var(--ink); color:var(--bg); padding:11px 18px; border-radius:999px; font-weight:800; font-size:.92rem; opacity:0; pointer-events:none; transition:all .3s ease; z-index:80; max-width:92vw; text-align:center; }
      #toast.on{ opacity:1; transform:translateX(-50%) translateY(0); }
      .hint{ font-size:.82rem; color:var(--muted); font-weight:700; line-height:1.45; }
      .continue-box{ background:var(--surface2); border:2px solid var(--green); border-radius:16px; padding:14px 16px; margin-bottom:18px; display:none; }
      .continue-box.on{ display:block; }

      /* ---------- Household spotlight & goals tracker ---------- */
      .spot-name{ font-size:1.15rem; font-weight:900; margin-bottom:4px; }
      .spot-card{ background:var(--surface); border:1px solid var(--line); border-radius:24px; box-shadow:var(--shadow); padding:20px 24px; margin-top:16px; }
      .spot-card h2{ font-size:.95rem; font-weight:900; text-transform:uppercase; letter-spacing:.07em; color:var(--muted); margin-bottom:8px; }
      .gtrack{ margin-top:12px; }
      .gt-head{ display:flex; justify-content:space-between; gap:8px; font-weight:900; font-size:.92rem; }
      .gt-sub{ font-size:.8rem; color:var(--muted); font-weight:700; line-height:1.4; }

      /* ---------- Dahle App Family ---------- */
      .family-section{ background:var(--surface); border:1px solid var(--line); border-radius:24px; box-shadow:var(--shadow); padding:20px 24px; margin-top:16px; }
      #familyGame .family-section{ border-radius:var(--radius); }
      .fam-head h2{ font-size:1.35rem; font-weight:900; letter-spacing:-.01em; }
      .fam-head p{ color:var(--muted); font-weight:600; margin:6px 0 14px; line-height:1.45; font-size:.92rem; }
      .fam-hub{ display:flex; flex-wrap:wrap; gap:6px; align-items:center; justify-content:space-between; background:linear-gradient(135deg,var(--green) 0%,var(--teal) 100%); color:#fff; text-decoration:none; border-radius:14px; padding:14px 16px; font-weight:900; font-size:1rem; }
      .fam-hub span{ font-size:.85rem; font-weight:800; opacity:.9; white-space:nowrap; }
      .fam-hub:active{ transform:scale(.99); }
      .fam-group{ font-size:.78rem; font-weight:900; text-transform:uppercase; letter-spacing:.07em; color:var(--muted); margin:16px 0 8px; }
      .fam-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(158px,1fr)); gap:8px; }
      .fam-app{ display:block; padding:10px 12px; background:var(--surface2); border:1px solid var(--line); border-radius:10px; color:var(--ink); font-weight:800; font-size:.88rem; text-decoration:none; line-height:1.3; }
      .fam-app:hover{ border-color:var(--green); }
      .fam-app:active{ transform:scale(.98); }
      .house-ad{ margin-top:14px; border:1px dashed var(--line); border-radius:14px; padding:12px 14px; background:var(--surface2); display:flex; flex-direction:column; gap:6px; }
      .house-ad-label{ font-size:.72rem; font-weight:900; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
      .house-ad-link{ color:var(--green-d); font-weight:900; text-decoration:none; font-size:.95rem; line-height:1.35; }
      .house-ad-link:hover{ text-decoration:underline; }
      .house-ad-disc{ font-size:.78rem; color:var(--muted); font-weight:600; line-height:1.45; }
    </style>
  </head>
  <body>

    <!-- ================= CREATE-A-SIM ================= -->
    <div id="createScreen">
      <div class="create-card">
        <h1>Create Your Sim <span class="era">— Today's Era</span></h1>
        <p class="create-sub">The full life sim, 2026 edition. Move into a real 7-room house, work one of 9 careers up a 10-level ladder, build 10 skills, fall in love, raise kids, throw parties, get burgled, age from young adult to elder — and yes, the phone, the followers and the rent are all still here. Just like the original: keep the 8 need bars green or face the consequences.</p>

        <div class="continue-box" id="continueBox">
          <b style="font-size:1.05rem; font-weight:900;">Welcome back — your life is saved</b>
          <p class="hint" id="continueText" style="margin:6px 0 10px;">Your saved Sim is waiting.</p>
          <button class="btn" id="continueBtn" style="width:100%;">Continue Your Life →</button>
        </div>

        <div class="preview-row">
          <div id="previewSim"></div>
          <div>
            <b id="previewName" style="font-size:1.15rem; font-weight:900;">Alex Rivers</b>
            <div class="hint" id="previewVibe">Aspiring Creator — starts with 100 followers and a head start in Creativity &amp; Charisma.</div>
            <div class="hint" id="previewTraits" style="margin-top:4px;">Traits: none picked yet — choose up to 3.</div>
          </div>
        </div>

        <div class="field">
          <label for="simName">Sim name</label>
          <input type="text" id="simName" value="Alex Rivers" maxlength="24" />
        </div>

        <div class="field">
          <label>Look — skin, hair &amp; fit</label>
          <div class="swatches" id="skinSwatches" style="margin-bottom:10px;"></div>
          <div class="swatches" id="hairSwatches" style="margin-bottom:10px;"></div>
          <div class="swatches" id="shirtSwatches"></div>
        </div>

        <div class="field">
          <label>Aspiration (your life's big drive)</label>
          <div class="vibe-grid" id="vibeGrid"></div>
        </div>

        <div class="field">
          <label>Traits — pick up to 3</label>
          <div class="trait-grid" id="traitGrid"></div>
        </div>

        <div class="field">
          <label>Starting life stage</label>
          <div class="vibe-grid" id="stageGrid"></div>
        </div>

        <button class="start-btn" id="startBtn">Move In &amp; Start Life →</button>
        <p class="hint" style="margin-top:12px; text-align:center;">You start with §2,500 and a furnished 7-room house. Rent + bills of §640 are due every Monday. Careers, love, kids and chaos sold separately — they're free, actually.</p>
        <p class="hint" style="margin-top:8px; text-align:center;">Your life saves itself as you play — leave any time and pick up right here. Come back on a new day to grow your <b>Daily Streak</b>: every return pays a § and follower bonus, and the streak grows the longer you keep it alive.<br><span style="opacity:.75;">A Dahle Games™ original life sim.</span></p>
      </div>
      <div id="homeSpot"></div>
      <div id="familyHome"></div>
    </div>

    <!-- ================= GAME ================= -->
    <div id="gameScreen">
      <div class="wrap">
        <div class="topbar">
          <div class="who">
            <div class="mini-plumbob" id="topPlumbob"></div>
            <div>
              <b id="uiName">Sim</b>
              <div class="vibe-tag" id="uiVibe">Creator</div>
            </div>
          </div>
          <div class="stats">
            <span class="stat" id="uiClock">Mon · Day 1 · 8:00 AM</span>
            <span class="stat money" id="uiMoney">§2,500</span>
            <span class="stat followers" id="uiFollowers">0 followers</span>
            <span class="stat" id="uiHousehold">Household: 1</span>
            <span class="stat" id="uiMood">Happy</span>
            <span class="stat" id="uiStreak">Streak: 1d</span>
            <a class="stat" href="#familyGame" style="text-decoration:none; color:var(--violet);">Dahle App Family™</a>
          </div>
          <div class="speed" role="group" aria-label="Game speed">
            <button id="spd0" title="Pause">❚❚</button>
            <button id="spd1" class="sel" title="Play">▶</button>
            <button id="spd3" title="Fast forward">▶▶</button>
          </div>
        </div>

        <div class="layout">
          <div>
            <div class="panel" style="margin-bottom:14px;">
              <div class="house-head"><b id="houseName">Maple Street House</b><span id="houseMeta">7 rooms · tap a room to walk there</span></div>
              <div class="floorplan" id="floorplan"></div>
              <div class="sim-stage">
                <div id="stageSim"></div>
                <div style="min-width:0;">
                  <div style="display:flex; align-items:center; gap:10px;"><div class="plumbob" id="plumbob"></div><div class="mood-line" id="moodLine">Feeling great.</div></div>
                  <div class="age-line" id="ageLine">Young Adult</div>
                  <div class="stagebar"><i id="stageBarFill" style="width:0%"></i></div>
                </div>
              </div>
            </div>

            <div class="panel" style="margin-bottom:14px;">
              <h2>Needs — all 8, just like the original</h2>
              <div id="needsList"></div>
            </div>

            <div class="panel" style="margin-bottom:14px;">
              <h2>Skills — 10 to master</h2>
              <div class="skills" id="skillsList"></div>
            </div>

            <div class="panel" style="margin-bottom:14px;">
              <h2>Household of the Day</h2>
              <div id="spotlightBox"></div>
            </div>

            <div class="panel">
              <h2>Life Feed</h2>
              <div class="feed" id="feed"></div>
            </div>
          </div>

          <div class="panel">
            <div class="tabs" role="tablist">
              <button data-tab="live" class="sel">Live</button>
              <button data-tab="phone">Phone</button>
              <button data-tab="career">Career</button>
              <button data-tab="people">People</button>
              <button data-tab="family">Family</button>
              <button data-tab="shop">Build &amp; Buy</button>
              <button data-tab="goals">Goals</button>
            </div>

            <div class="tabpage on" id="tab-live">
              <p class="room-note" id="roomNote"></p>
              <div class="actions" id="liveActions"></div>
            </div>

            <div class="tabpage" id="tab-phone">
              <div id="phoneApps"></div>
            </div>

            <div class="tabpage" id="tab-career">
              <div id="careerPane"></div>
            </div>

            <div class="tabpage" id="tab-people">
              <div id="peopleList"></div>
            </div>

            <div class="tabpage" id="tab-family">
              <div id="familyPane"></div>
            </div>

            <div class="tabpage" id="tab-shop">
              <p class="hint" style="margin-bottom:12px;">Build &amp; Buy mode: furnish all 7 rooms. Nice furniture raises Comfort and Environment, unlocks better actions, and counts toward your net worth — exactly like the original game's catalog, minus the loading screen.</p>
              <div id="shopList"></div>
            </div>

            <div class="tabpage" id="tab-goals">
              <div id="householdGoals"></div>
              <div id="goalsList"></div>
              <p class="hint" style="margin-top:10px;">Complete any 4 of the 7 life goals to win. Miss rent twice and you're evicted. Age all the way through Elder and your story becomes a legacy — your final stats are carved into the family plaque either way.</p>
              <div class="card" style="margin-top:12px;">
                <h3>Share Your Story</h3>
                <p id="sharePreview">Your life so far, in one line — ready to post anywhere.</p>
                <button class="btn alt" id="shareBtn">Copy My Story</button>
                <button class="btn ghost" id="newLifeBtn" style="margin-left:8px;">Start a New Life</button>
              </div>
            </div>
          </div>
        </div>
        <div id="familyGame"></div>
      </div>
    </div>

    <!-- Sleep overlay -->
    <div class="overlay" id="sleepOverlay">
      <div class="sheet">
        <div class="big">Z z z</div>
        <h2 id="sleepTitle">Fast asleep…</h2>
        <p id="sleepText">Your Sim is recharging. Energy is climbing while the world ticks by.</p>
        <button class="btn" id="wakeBtn" style="width:100%;">Wake Up</button>
      </div>
    </div>

    <!-- Event overlay -->
    <div class="overlay" id="eventOverlay">
      <div class="sheet">
        <div class="big" id="eventEmoji">!</div>
        <h2 id="eventTitle">Something happened</h2>
        <p id="eventText"></p>
        <div id="eventChoices"></div>
      </div>
    </div>

    <!-- Win overlay -->
    <div class="overlay" id="winOverlay">
      <div class="sheet">
        <div class="big">★ Life Complete ★</div>
        <h2>You did it!</h2>
        <p id="winText">Your Sim crushed 4 life goals and built a life worth posting about.</p>
        <button class="btn" id="keepPlayingBtn" style="width:100%;">Keep Living</button>
      </div>
    </div>

    <!-- Game over / legacy overlay -->
    <div class="overlay" id="overOverlay">
      <div class="sheet">
        <div class="big" id="overBig" style="color:var(--danger);">Evicted</div>
        <h2 id="overTitle">The landlord changed the locks</h2>
        <p id="overText">Rent came due twice with an empty account.</p>
        <button class="btn" id="restartBtn" style="width:100%;">Start a New Life</button>
      </div>
    </div>

    <div id="toast"></div>

    <script>
      "use strict";
      var $ = function(id){ return document.getElementById(id); };
      var fmt = function(n){ return "§" + Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ","); };
      var fmtF = function(n){ if(n>=1000000) return (n/1000000).toFixed(1)+"M"; if(n>=1000) return (n/1000).toFixed(1).replace(/\\.0$/,"")+"k"; return ""+Math.floor(n); };
      var rand = function(a,b){ return a + Math.random()*(b-a); };
      var pick = function(arr){ return arr[Math.floor(Math.random()*arr.length)]; };
      var clamp = function(v){ return Math.max(0, Math.min(100, v)); };
      var esc = function(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); };

      /* ================= DATA ================= */
      var SKINS = ["#f6cfae","#eebd94","#d99e6a","#b97a45","#8d5524","#5f3a17"];
      var HAIRS = ["#2b2118","#5a3a1a","#a5682a","#d9b23c","#c94f30","#3f6fb5","#8e44ad","#27ae60"];
      var SHIRTS = ["#27b563","#0e7c86","#e5484d","#e9a13b","#7c5cd6","#22303c","#e86a92","#f2f2f2"];
      var ASPIRATIONS = {
        creator:  { name:"Aspiring Creator", desc:"Starts with 100 followers and a head start in Creativity & Charisma. Streaming and posting pay off 50% more.", xp:{creativity:60, charisma:60}, followers:100 },
        fortune:  { name:"Fabulously Wealthy", desc:"Starts with §1,500 extra and a head start in Logic. Careers pay 10% more — money is the personality.", xp:{logic:45}, followers:0, money:1500 },
        family:   { name:"Big Happy Family", desc:"Romance and friendship grow 40% faster, and Maya already adores you. This Sim wants love, a partner, and kids.", xp:{charisma:45, cooking:30}, followers:0 },
        knowledge:{ name:"Renaissance Sim", desc:"All skill gains +20%. Starts with a head start in Logic and Handiness. Wants to know everything.", xp:{logic:60, handiness:45}, followers:0 },
        athlete:  { name:"Bodybuilder", desc:"Energy drains slower and workouts build Body skill 60% faster. Starts strong in Body.", xp:{body:75}, followers:0 },
        popularity:{ name:"Party Animal", desc:"Social need drains slower, parties are legendary, and 3 townies already know your name.", xp:{charisma:60, comedy:45}, followers:25 }
      };
      var TRAITS = [
        { key:"cheerful", name:"Cheerful", desc:"Mood counts 10% higher" },
        { key:"foodie", name:"Foodie", desc:"Cooking XP +50%, meals restore more Fun" },
        { key:"bookworm", name:"Bookworm", desc:"Logic & Writing XP +50%" },
        { key:"active", name:"Active", desc:"Body XP +50%" },
        { key:"creative", name:"Creative", desc:"Creativity, Music & Writing XP +40%" },
        { key:"romantic", name:"Romantic", desc:"Romance gains +50%" },
        { key:"genius", name:"Genius", desc:"Logic XP +50%, career pay +5%" },
        { key:"lazy", name:"Lazy", desc:"Energy drains 25% slower, naps are elite" },
        { key:"neat", name:"Neat", desc:"Environment drains slower, cleaning is fast" },
        { key:"musiclover", name:"Music Lover", desc:"Music XP +60%" }
      ];
      var STAGE_STARTS = {
        youngadult: { name:"Young Adult", desc:"The classic start: a full life ahead — roughly 12 days before Adult." },
        adult: { name:"Adult", desc:"Skip the chaos years: start established, roughly 18 days before Elder." }
      };
      var STAGES = [
        { key:"baby", name:"Baby", days:2 }, { key:"toddler", name:"Toddler", days:3 },
        { key:"child", name:"Child", days:5 }, { key:"teen", name:"Teen", days:6 },
        { key:"youngadult", name:"Young Adult", days:12 }, { key:"adult", name:"Adult", days:18 },
        { key:"elder", name:"Elder", days:14 }
      ];
      function stageDef(key){ for(var i=0;i<STAGES.length;i++) if(STAGES[i].key===key) return STAGES[i]; return STAGES[4]; }
      function nextStage(key){ var order=["baby","toddler","child","teen","youngadult","adult","elder"]; var i=order.indexOf(key); return i>=0 && i<order.length-1 ? order[i+1] : null; }

      var ROOMS = [
        { key:"living", name:"Living Room", base:["Old Couch","TV (small)","Coffee Table"] },
        { key:"kitchen", name:"Kitchen", base:["Fridge","Stove","Sink","Counter"] },
        { key:"bedroom", name:"Bedroom", base:["Single Bed","Dresser","Alarm Clock"] },
        { key:"bath", name:"Bathroom", base:["Toilet","Sink","Basic Shower"] },
        { key:"office", name:"Office / Studio", base:["Desk","Laptop","Office Chair"] },
        { key:"gym", name:"Workout Room", base:["Yoga Mat","Dumbbells"] },
        { key:"garden", name:"Garden & Patio", base:["Lawn","Garden Hose","Plastic Chair"] }
      ];
      function roomName(key){ for(var i=0;i<ROOMS.length;i++) if(ROOMS[i].key===key) return ROOMS[i].name; return key; }

      var NEED_DEFS = [
        { key:"hunger",  label:"Hunger",  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#e8862e" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>' },
        { key:"comfort", label:"Comfort", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#e9a13b" stroke-width="2" stroke-linecap="round"><path d="M5 11 V8 a3 3 0 0 1 3-3 h8 a3 3 0 0 1 3 3 v3"/><path d="M3 13 a2 2 0 0 1 4 0 v1 h10 v-1 a2 2 0 0 1 4 0 v3 H3 Z"/></svg>' },
        { key:"bladder", label:"Bladder", icon:'<svg viewBox="0 0 24 24" fill="#0e7c86"><path d="M12 3 C12 3 5 11 5 15.5 A7 7 0 0 0 19 15.5 C19 11 12 3 12 3 Z"/></svg>' },
        { key:"hygiene", label:"Hygiene", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#39b7c2" stroke-width="2" stroke-linecap="round"><path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z"/></svg>' },
        { key:"energy",  label:"Energy",  icon:'<svg viewBox="0 0 24 24" fill="#e9a13b"><path d="M13 2 L4 14 H11 L9 22 L20 9 H13 Z"/></svg>' },
        { key:"fun",     label:"Fun",     icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#7c5cd6" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5 Q12 17.5 15.5 14.5"/><circle cx="9" cy="9.5" r="1" fill="#7c5cd6"/><circle cx="15" cy="9.5" r="1" fill="#7c5cd6"/></svg>' },
        { key:"social",  label:"Social",  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#27b563" stroke-width="2" stroke-linecap="round"><path d="M4 5 H20 V15 H12 L5 20 V15 H4 Z"/></svg>' },
        { key:"environment", label:"Environment", icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1a8a4a" stroke-width="2" stroke-linecap="round"><path d="M12 21 V11"/><path d="M12 11 C12 6 8 3 3 3 C3 8 6 11 12 11 Z"/><path d="M12 13 C12 8 16 5 21 5 C21 10 18 13 12 13 Z"/></svg>' }
      ];
      var SKILL_DEFS = [
        { key:"cooking", label:"Cooking" }, { key:"body", label:"Body" },
        { key:"charisma", label:"Charisma" }, { key:"logic", label:"Logic" },
        { key:"creativity", label:"Creativity" }, { key:"handiness", label:"Handiness" },
        { key:"music", label:"Music" }, { key:"writing", label:"Writing" },
        { key:"gardening", label:"Gardening" }, { key:"comedy", label:"Comedy" }
      ];
      function skillLabel(key){ for(var i=0;i<SKILL_DEFS.length;i++) if(SKILL_DEFS[i].key===key) return SKILL_DEFS[i].label; return key; }

      var SHOP = [
        { key:"bed",    room:"bedroom", name:"Comfy Double Bed", price:450, desc:"Sleep restores Energy 40% faster. No more waking up broken." },
        { key:"wardrobe", room:"bedroom", name:"Walk-in Wardrobe", price:380, desc:"Getting ready boosts Fun and Environment. Fits are immaculate." },
        { key:"mirror", room:"bedroom", name:"Full-Length Mirror", price:180, desc:"Mirror practice builds Charisma 50% faster." },
        { key:"crib",   room:"bedroom", name:"Crib & Nursery Set", price:300, desc:"Required before a baby can join the household. Comes with a mobile that plays one song. Forever." },
        { key:"couch",  room:"living", name:"Cloud Couch", price:350, desc:"Watching TV and lounging restore 50% more Fun and Comfort." },
        { key:"bigtv",  room:"living", name:"65-inch TV", price:700, desc:"Movie nights restore huge Fun and Social. The neighbors can hear it." },
        { key:"bookshelf", room:"living", name:"Grand Bookshelf", price:280, desc:"Reading builds Logic and Writing 40% faster." },
        { key:"plant",  room:"living", name:"Monstera Plant", price:90, desc:"Good vibes: Fun drains more slowly all day." },
        { key:"aquarium", room:"living", name:"Aquarium", price:520, desc:"Watching the fish restores Fun slowly all day. Environment +." },
        { key:"kitchen", room:"kitchen", name:"Pro Kitchen Suite", price:650, desc:"Home-cooked meals fill you up more and build Cooking faster." },
        { key:"coffee", room:"kitchen", name:"Espresso Machine", price:220, desc:"Coffee action unlocked: quick Energy boost, slight Bladder cost. Obviously." },
        { key:"dishwasher", room:"kitchen", name:"Dishwasher", price:340, desc:"Cleaning the house is faster and Environment stays higher." },
        { key:"shower", room:"bath", name:"Rain Shower", price:400, desc:"Showers max out Hygiene and add a little Fun." },
        { key:"tub",    room:"bath", name:"Soaking Tub", price:550, desc:"Bubble baths restore Hygiene, Comfort AND Fun. Peak self-care." },
        { key:"desk",   room:"office", name:"Standing Desk", price:300, desc:"Work shifts and studying drain less Energy." },
        { key:"ring",   room:"office", name:"Ring Light", price:250, desc:"Posts and streams gain 30% more followers. It's all lighting." },
        { key:"pc",     room:"office", name:"Streaming PC", price:900, desc:"Streams gain 70% more followers and tips. Writing pays better." },
        { key:"pcpro",  room:"office", name:"Pro Stream Rig", price:2000, desc:"Requires Streaming PC. Streams gain 160% more followers and tips.", needs:"pc" },
        { key:"guitar", room:"office", name:"Acoustic Guitar", price:400, desc:"Practice and perform Music at home. Tips possible." },
        { key:"piano",  room:"office", name:"Upright Piano", price:1500, desc:"Music practice builds skill 70% faster and sounds fancy doing it." },
        { key:"easel",  room:"office", name:"Art Easel", price:300, desc:"Paintings can be sold — better Creativity, better prices." },
        { key:"chess",  room:"office", name:"Chess Table", price:260, desc:"Chess builds Logic 50% faster and can be played with friends." },
        { key:"gym",    room:"gym", name:"Home Gym Rack", price:600, desc:"Workouts at home build Body 60% faster." },
        { key:"treadmill", room:"gym", name:"Treadmill", price:800, desc:"Runs restore Fun for Active Sims and build Body even faster." },
        { key:"gardenbeds", room:"garden", name:"Raised Garden Beds", price:150, desc:"Gardening unlocked properly: grow produce, sell it, eat it." },
        { key:"grill",  room:"garden", name:"BBQ Grill", price:320, desc:"Grill parties: cook for friends outdoors, big Social and Fun." },
        { key:"hottub", room:"garden", name:"Hot Tub", price:1200, desc:"The ultimate Sims flex. Restores Comfort, Fun and romance vibes." },
        { key:"telescope", room:"garden", name:"Telescope", price:700, desc:"Stargazing builds Logic and occasionally spots something weird." }
      ];
      function shopItem(key){ for(var i=0;i<SHOP.length;i++) if(SHOP[i].key===key) return SHOP[i]; return null; }

      var CAREERS = [
        { id:"tech", name:"Tech Guru", skill:"logic", base:28, blurb:"Startups, standups, and stock options that are definitely worth something someday.",
          titles:["Beta Tester","Code Monkey","Junior Developer","Developer","Senior Developer","Tech Lead","Staff Engineer","Principal Engineer","CTO","Tech Visionary"] },
        { id:"culinary", name:"Culinary", skill:"cooking", base:24, blurb:"From dish pit to head chef. The kitchen is brutal and delicious.",
          titles:["Dishwasher","Line Cook","Prep Cook","Sous Chef","Station Chef","Head Line Cook","Executive Sous Chef","Head Chef","Celebrity Chef","Culinary Legend"] },
        { id:"entertainer", name:"Entertainer", skill:"music", base:25, blurb:"Open mics to sold-out arenas. Bring your own talent.",
          titles:["Open-Mic Regular","Street Performer","Bar Gig Musician","Studio Session Player","Touring Musician","Opening Act","Headliner","Chart Topper","Superstar","Music Icon"] },
        { id:"business", name:"Business", skill:"charisma", base:27, blurb:"Synergy. Leverage. A corner office with an actual door.",
          titles:["Mailroom Clerk","Office Assistant","Junior Associate","Associate","Team Lead","Manager","Senior Manager","Director","VP","CEO"] },
        { id:"athlete", name:"Athlete", skill:"body", base:26, blurb:"Train, compete, endorse protein powder, repeat.",
          titles:["Gym Rookie","Amateur Competitor","Semi-Pro","Pro Athlete","Starter","Team Captain","All-Star","League MVP","Champion","Hall of Famer"] },
        { id:"creator", name:"Social Media", skill:"charisma", base:23, blurb:"The algorithm is your boss now. Post, stream, trend, repeat.",
          titles:["Micro-Influencer","Content Grinder","Rising Creator","Partnered Streamer","Verified Creator","Brand Magnet","Trend Setter","Internet Celebrity","Media Mogul","Platform Royalty"] },
        { id:"medical", name:"Medical", skill:"logic", base:29, blurb:"Long shifts, longer studies, lives actually saved.",
          titles:["Med Tech","Nurse","Senior Nurse","Physician Assistant","Resident","Doctor","Specialist","Surgeon","Chief of Medicine","Medical Director"] },
        { id:"writer", name:"Author", skill:"writing", base:22, blurb:"Coffee, deadlines, and royalties that arrive like weather.",
          titles:["Blog Hobbyist","Freelance Writer","Columnist","Staff Writer","Senior Writer","Editor","Published Author","Bestselling Author","Prize Winner","Literary Icon"] },
        { id:"criminal", name:"Criminal", skill:"handiness", base:30, blurb:"No questions asked. Pay is great. So is the risk of a very bad day.",
          titles:["Lookout","Pickpocket","Getaway Driver","Safe Cracker","Smuggler","Fixer","Mastermind","Crime Boss","Underworld Kingpin","Legend of the Night"] }
      ];
      function careerDef(id){ for(var i=0;i<CAREERS.length;i++) if(CAREERS[i].id===id) return CAREERS[i]; return null; }
      function careerPay(c){ var lvl = S.career.level; return Math.round(c.base * (1 + (lvl-1)*0.28) * (S.traits.indexOf("genius")>=0 ? 1.05 : 1) * (S.aspiration==="fortune" ? 1.10 : 1)); }

      var GIG_TEMPLATES = [
        { name:"Food Delivery Run", rate:16, hours:2, skill:null, blurb:"Dash burgers across town on an e-bike." },
        { name:"Rideshare Shift", rate:19, hours:3, skill:null, blurb:"Airport runs and small talk with strangers." },
        { name:"Logo Design Gig", rate:27, hours:3, skill:"creativity", blurb:"A startup needs a logo by tonight." },
        { name:"Fix a Leaky Sink", rate:30, hours:2, skill:"handiness", blurb:"Someone's kitchen is flooding. You're the hero." },
        { name:"Personal Training Session", rate:25, hours:2, skill:"body", blurb:"Coach a client through leg day." },
        { name:"Data Entry Marathon", rate:15, hours:4, skill:null, blurb:"Boring, steady, pays the bills." },
        { name:"Stream Moderator", rate:19, hours:3, skill:"charisma", blurb:"Keep a big streamer's chat civil." },
        { name:"Furniture Moving Crew", rate:22, hours:3, skill:"body", blurb:"Third-floor walk-up. No elevator. Pray." },
        { name:"Wedding Photo Assistant", rate:28, hours:4, skill:"creativity", blurb:"Hold the light, catch the moments." },
        { name:"App Bug Hunt", rate:32, hours:3, skill:"logic", blurb:"QA a fintech app and break it before users do." },
        { name:"Catering Shift", rate:26, hours:4, skill:"cooking", blurb:"Canapés for 200 people who will not remember them." },
        { name:"Open-Mic Hosting", rate:21, hours:2, skill:"comedy", blurb:"Warm up a crowd that came for someone else." },
        { name:"Garden Cleanup Crew", rate:20, hours:3, skill:"gardening", blurb:"Someone's yard is a jungle. You have shears." },
        { name:"Ghostwriting Sprint", rate:29, hours:3, skill:"writing", blurb:"Write a CEO's 'authentic' memoir chapter." }
      ];
      var SPONSORS = [
        { at:1000, pay:300, name:"a protein-bar brand" },
        { at:5000, pay:900, name:"an energy-drink brand" },
        { at:20000, pay:2500, name:"a phone-case company" },
        { at:100000, pay:8000, name:"a national meal-kit brand" },
        { at:500000, pay:20000, name:"a global sneaker brand" }
      ];
      var PEOPLE_SEED = [
        { name:"Maya Chen", role:"Neighbor · plant mom", color:"#e86a92" },
        { name:"Jordan Blake", role:"Fellow streamer", color:"#0e7c86" },
        { name:"Priya Nair", role:"Coworker from the old job", color:"#e9a13b" },
        { name:"Leo Torres", role:"Gym regular", color:"#7c5cd6" },
        { name:"Sam Okafor", role:"Barista who knows your order", color:"#27b563" },
        { name:"Riley Novak", role:"Indie game dev", color:"#3f6fb5" },
        { name:"Zoe Marchetti", role:"Food-truck owner", color:"#c94f30" },
        { name:"Devon Park", role:"Local DJ", color:"#8e44ad" },
        { name:"Ana Ruiz", role:"Nurse at County General", color:"#d35400" },
        { name:"Marcus Webb", role:"Realtor with strong opinions", color:"#546e7a" }
      ];
      var CHILD_NAMES = ["Juniper","Theo","Wren","Silas","Noor","Ezra","Ivy","Marco","Lena","Otis","Ruby","Felix"];

      /* ================= CREATE-A-SIM ================= */
      var selSkin = SKINS[1], selHair = HAIRS[0], selShirt = SHIRTS[0], selAsp = "creator", selStage = "youngadult", selTraits = [];
      function simSVG(skin, hair, shirt, mood, size){
        var mouth = mood === "bad" ? "M62 74 Q70 68 78 74" : (mood === "low" ? "M63 72 L77 72" : "M62 70 Q70 78 78 70");
        var brow = mood === "bad" ? '<path d="M52 52 L64 56 M88 52 L76 56" stroke="#333" stroke-width="3" stroke-linecap="round"/>' : "";
        return '<svg width="'+size+'" height="'+(size*1.55)+'" viewBox="0 0 140 217" aria-hidden="true">'
          + '<ellipse cx="70" cy="208" rx="34" ry="7" fill="rgba(0,0,0,.18)"/>'
          + '<rect x="52" y="140" width="14" height="62" rx="6" fill="#2e3d4d"/>'
          + '<rect x="74" y="140" width="14" height="62" rx="6" fill="#2e3d4d"/>'
          + '<rect x="44" y="196" width="22" height="9" rx="4" fill="#17222c"/>'
          + '<rect x="74" y="196" width="22" height="9" rx="4" fill="#17222c"/>'
          + '<path d="M38 92 Q36 150 46 152 L94 152 Q104 150 102 92 Q101 78 92 76 L48 76 Q39 78 38 92 Z" fill="'+shirt+'"/>'
          + '<rect x="26" y="86" width="13" height="46" rx="6" fill="'+skin+'"/>'
          + '<rect x="101" y="86" width="13" height="46" rx="6" fill="'+skin+'"/>'
          + '<circle cx="70" cy="48" r="30" fill="'+skin+'"/>'
          + '<path d="M40 46 Q38 12 70 12 Q102 12 100 46 Q100 30 84 26 Q92 38 88 40 Q70 24 52 40 Q48 38 56 26 Q40 30 40 46 Z" fill="'+hair+'"/>'
          + '<circle cx="59" cy="50" r="3.4" fill="#263238"/><circle cx="81" cy="50" r="3.4" fill="#263238"/>'
          + brow
          + '<path d="'+mouth+'" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>'
          + '<circle cx="49" cy="62" r="5" fill="rgba(233,90,90,.35)"/><circle cx="91" cy="62" r="5" fill="rgba(233,90,90,.35)"/>'
          + '</svg>';
      }
      function buildSwatches(el, colors, current, cb){
        el.innerHTML = "";
        colors.forEach(function(c){
          var b = document.createElement("button");
          b.className = "swatch" + (c === current ? " sel" : "");
          b.style.background = c; b.setAttribute("aria-label", c);
          b.addEventListener("click", function(){ cb(c); refreshCreate(); });
          el.appendChild(b);
        });
      }
      function traitName(k){ for(var i=0;i<TRAITS.length;i++) if(TRAITS[i].key===k) return TRAITS[i].name; return k; }
      function refreshCreate(){
        buildSwatches($("skinSwatches"), SKINS, selSkin, function(c){ selSkin = c; });
        buildSwatches($("hairSwatches"), HAIRS, selHair, function(c){ selHair = c; });
        buildSwatches($("shirtSwatches"), SHIRTS, selShirt, function(c){ selShirt = c; });
        $("previewSim").innerHTML = simSVG(selSkin, selHair, selShirt, "good", 74);
        $("previewName").textContent = $("simName").value.trim() || "Alex Rivers";
        var v = ASPIRATIONS[selAsp];
        $("previewVibe").textContent = v.name + " — " + v.desc;
        $("previewTraits").textContent = selTraits.length ? "Traits: " + selTraits.map(traitName).join(", ") + " · Starts as " + STAGE_STARTS[selStage].name + "." : "Traits: none picked yet — choose up to 3. Starts as " + STAGE_STARTS[selStage].name + ".";
        var grid = $("vibeGrid"); grid.innerHTML = "";
        Object.keys(ASPIRATIONS).forEach(function(k){
          var b = document.createElement("button");
          b.className = "vibe" + (k === selAsp ? " sel" : "");
          b.innerHTML = "<b>" + ASPIRATIONS[k].name + "</b><span>" + ASPIRATIONS[k].desc + "</span>";
          b.addEventListener("click", function(){ selAsp = k; refreshCreate(); });
          grid.appendChild(b);
        });
        var tg = $("traitGrid"); tg.innerHTML = "";
        TRAITS.forEach(function(t){
          var b = document.createElement("button");
          b.className = "trait-chip" + (selTraits.indexOf(t.key) >= 0 ? " sel" : "");
          b.textContent = t.name; b.title = t.desc;
          b.addEventListener("click", function(){
            var i = selTraits.indexOf(t.key);
            if(i >= 0) selTraits.splice(i,1);
            else { if(selTraits.length >= 3) selTraits.shift(); selTraits.push(t.key); }
            refreshCreate();
          });
          tg.appendChild(b);
        });
        var sg = $("stageGrid"); sg.innerHTML = "";
        Object.keys(STAGE_STARTS).forEach(function(k){
          var b = document.createElement("button");
          b.className = "vibe" + (k === selStage ? " sel" : "");
          b.innerHTML = "<b>" + STAGE_STARTS[k].name + "</b><span>" + STAGE_STARTS[k].desc + "</span>";
          b.addEventListener("click", function(){ selStage = k; refreshCreate(); });
          sg.appendChild(b);
        });
      }
      $("simName").addEventListener("input", refreshCreate);
      refreshCreate();

      /* ================= GAME STATE ================= */
      var S = null, speed = 1, timer = null, over = false;

      /* ================= SAVE / CONTINUE (localStorage) ================= */
      var SAVE_KEY = "todays-era-save-v1";
      function todayStr(off){
        var d = new Date();
        if(off) d.setDate(d.getDate() + off);
        return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
      }
      function saveGame(){
        if(!S || over) return;
        try{ localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }catch(e){}
      }
      function loadSave(){
        try{ var raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; }catch(e){ return null; }
      }
      function clearSave(){
        try{ localStorage.removeItem(SAVE_KEY); }catch(e){}
      }
      var WEEKDAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
      function hasTrait(k){ return S && S.traits.indexOf(k) >= 0; }
      function skillLevel(key){ return Math.min(10, Math.floor(S.skills[key] / 30)); }
      function xpMult(key){
        var m = 1;
        if(S.aspiration === "knowledge") m *= 1.2;
        if(key === "cooking" && hasTrait("foodie")) m *= 1.5;
        if((key === "logic" || key === "writing") && hasTrait("bookworm")) m *= 1.5;
        if(key === "logic" && hasTrait("genius")) m *= 1.5;
        if(key === "body" && hasTrait("active")) m *= 1.5;
        if((key === "creativity" || key === "music" || key === "writing") && hasTrait("creative")) m *= 1.4;
        if(key === "music" && hasTrait("musiclover")) m *= 1.6;
        return m;
      }
      function addXP(key, amt){
        if(!key) return;
        var before = skillLevel(key);
        S.skills[key] += amt * xpMult(key);
        var after = skillLevel(key);
        if(after > before) feed(S.name.split(" ")[0] + "'s " + skillLabel(key) + " skill hit level " + after + "!", "good");
      }
      function moodScore(){
        var n = S.needs, sum = 0, keys = Object.keys(n);
        keys.forEach(function(k){ sum += n[k]; });
        var m = sum / keys.length;
        if(hasTrait("cheerful")) m = Math.min(100, m * 1.1);
        return m;
      }
      function moodWord(){ var m = moodScore(); return m>=70 ? "Happy" : m>=50 ? "Content" : m>=32 ? "Stressed" : "Miserable"; }
      function moodMult(){ return 0.7 + (moodScore()/100)*0.6; }
      function netWorth(){
        var w = S.money;
        SHOP.forEach(function(it){ if(S.gear[it.key]) w += it.price; });
        return w;
      }
      function householdSize(){ return 1 + (S.partner ? 1 : 0) + S.children.length; }
      function feed(text, kind){
        S.feed.unshift({ day:S.day, hour:S.hour, text:text, kind:kind||"" });
        if(S.feed.length > 40) S.feed.pop();
      }
      var toastTimer = null;
      function toast(msg){
        var t = $("toast"); t.textContent = msg; t.classList.add("on");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function(){ t.classList.remove("on"); }, 2600);
      }
      function earn(amount){
        var a = Math.round(amount);
        S.money += a; S.totalEarned += Math.max(0, a);
        return a;
      }

      function startLife(){
        var asp = ASPIRATIONS[selAsp];
        S = {
          name: $("simName").value.trim() || "Alex Rivers",
          aspiration: selAsp, traits: selTraits.slice(), skin: selSkin, hair: selHair, shirt: selShirt,
          stage: selStage, stageDay: 0, day: 1, hour: 8, room: "living",
          money: 2500 + (asp.money || 0), followers: asp.followers,
          needs: { hunger:82, comfort:74, bladder:70, hygiene:76, energy:88, fun:70, social:64, environment:68 },
          skills: { cooking:0, body:0, charisma:0, logic:0, creativity:0, handiness:0, music:0, writing:0, gardening:0, comedy:0 },
          gear: {}, career: null, gigs: [], feed: [],
          people: PEOPLE_SEED.map(function(p, i){
            return { name:p.name, role:p.role, color:p.color,
              rel: selAsp === "family" && p.name === "Maya Chen" ? 45 : (selAsp === "popularity" && i < 3 ? 30 : Math.round(rand(6, 24))),
              romance: 0 };
          }),
          partner: null, engaged: null, children: [],
          broken: {}, dirty: 0,
          rentStrikes: 0, sponsorsClaimed: {}, sleeping:false, sleepHours:0,
          streak: 1, lastVisit: todayStr(),
          won:false, totalEarned:0, gigsDone:0, streamsDone:0, partiesThrown:0, datesGone:0, shiftsWorked:0, booksWritten:0, paintingsSold:0
        };
        Object.keys(asp.xp).forEach(function(k){ S.skills[k] += asp.xp[k]; });
        genGigs();
        feed("Moved into the Maple Street house — 7 rooms, a garden, and " + fmt(S.money) + " in the bank. The era awaits.", "good");
        feed("Rent + bills of §640 are due every Monday morning. Don't ghost the landlord.");
        feed("Tip from every Sim ever: watch the Bladder bar. Seriously.");
        $("createScreen").style.display = "none";
        $("gameScreen").style.display = "block";
        over = false; speed = 1; setSpeedUI();
        if(timer) clearInterval(timer);
        timer = setInterval(tick, 950);
        render();
        window.scrollTo(0,0);
      }
      function continueLife(){
        var sv = loadSave();
        if(!sv || !sv.name) return;
        S = sv;
        S.sleeping = false; S.sleepHours = 0;
        if(!S.feed) S.feed = [];
        if(!S.gigs) S.gigs = [];
        if(!S.streak) S.streak = 1;
        var today = todayStr();
        if(S.lastVisit !== today){
          S.streak = (S.lastVisit === todayStr(-1)) ? (S.streak || 0) + 1 : 1;
          var bonus = 100 + S.streak * 25;
          var fbonus = S.streak * 15;
          earn(bonus);
          S.followers += fbonus;
          S.lastVisit = today;
          feed("Welcome back! Daily Streak day " + S.streak + " — return bonus: +" + fmt(bonus) + " and +" + fbonus + " followers. Come back tomorrow to grow the streak.", "good");
          setTimeout(function(){ toast("Daily Streak " + S.streak + ": +" + fmt(bonus) + " bonus!"); }, 500);
        }
        $("createScreen").style.display = "none";
        $("gameScreen").style.display = "block";
        over = false; speed = 1; setSpeedUI();
        if(timer) clearInterval(timer);
        timer = setInterval(tick, 950);
        render();
        window.scrollTo(0,0);
      }
      function genGigs(){
        var pool = GIG_TEMPLATES.slice();
        S.gigs = [];
        for(var i=0;i<3 && pool.length;i++){
          var idx = Math.floor(Math.random()*pool.length);
          S.gigs.push(pool.splice(idx,1)[0]);
        }
      }

      /* ================= TIME ENGINE ================= */
      function tick(){
        if(!S || over || speed === 0) return;
        for(var i=0;i<speed;i++) stepHour();
        render();
      }
      function stepHour(){
        if(over || !S) return;
        S.hour++;
        if(S.hour >= 24){ S.hour = 0; S.day++; newDay(); if(over) return; }
        var n = S.needs;
        if(S.sleeping){
          S.sleepHours++;
          n.energy = clamp(n.energy + (S.gear.bed ? 19 : 13.5));
          n.hunger -= 1.6; n.bladder -= 3; n.hygiene -= 0.8; n.comfort = clamp(n.comfort + 4);
          if(n.energy >= 99 || S.sleepHours >= 11) wakeUp(false);
        } else {
          n.hunger -= 4.2;
          n.energy -= (S.aspiration === "athlete" ? 2.6 : 3.4) * (hasTrait("lazy") ? 0.75 : 1);
          n.bladder -= 5.5; n.hygiene -= 2.4;
          n.fun -= (S.gear.plant ? 2.2 : 3.1) + (S.gear.aquarium ? -0.7 : 0);
          n.social -= (S.aspiration === "popularity" ? 1.7 : 2.4);
          n.comfort -= 3.4;
          n.environment -= (hasTrait("neat") ? 1.2 : 2.0) + S.dirty * 0.35 - (gearCount() >= 12 ? 0.9 : 0);
        }
        Object.keys(n).forEach(function(k){ n[k] = clamp(n[k]); });
        if(!S.sleeping){
          if(n.bladder <= 0){
            n.bladder = 55; n.hygiene = clamp(n.hygiene - 32); n.fun = clamp(n.fun - 12);
            feed("Bladder failure. In public. The group chat will never let this go.", "bad");
            toast("Bladder accident! Hygiene tanked.");
          }
          if(n.energy <= 0){
            feed(S.name.split(" ")[0] + " passed out mid-scroll and face-planted on the rug.", "bad");
            toast("Passed out from exhaustion!");
            startSleep(true);
          }
          if(n.hunger <= 0 && Math.random() < 0.25){
            n.hunger = 8; S.money = Math.max(0, S.money - 18);
            feed("Starving, your Sim panic-ordered §18 of gas-station snacks at 3 AM energy.", "bad");
          }
        }
        if(S.partner && Math.random() < 0.10){
          var gift = earn(rand(25, 90));
          feed(S.partner + " chipped in " + fmt(gift) + " toward the household. Teamwork makes the rent work.", "good");
        }
        checkSponsors();
      }
      function gearCount(){ return SHOP.filter(function(it){ return S.gear[it.key]; }).length; }
      function advanceHours(h){
        for(var i=0;i<h;i++){ if(over) break; stepHour(); }
        render();
      }
      function newDay(){
        genGigs();
        S.dirty = Math.min(10, S.dirty + 1);
        S.people.forEach(function(p){ p.rel = Math.max(0, p.rel - 1); p.romance = Math.max(0, p.romance - 1); });
        S.children.forEach(function(c){
          c.ageDays++;
          var def = stageDef(c.stage);
          if(c.ageDays >= def.days){
            var nx = nextStage(c.stage);
            c.ageDays = 0;
            if(nx){ c.stage = nx; feed(c.name + " aged up to " + stageDef(nx).name + "! Cake was eaten. Tears were shed.", "good"); toast(c.name + " is now a " + stageDef(nx).name + "!"); }
          }
          c.care = clamp(c.care - 6);
        });
        /* Aging */
        S.stageDay++;
        var myDef = stageDef(S.stage);
        if(S.stageDay >= myDef.days){
          var nxt = nextStage(S.stage);
          S.stageDay = 0;
          if(nxt){
            S.stage = nxt;
            feed("BIRTHDAY! " + S.name + " aged up to " + stageDef(nxt).name + ". A new chapter of the story begins.", "good");
            toast("Aged up: " + stageDef(nxt).name + "!");
            if(nxt === "elder") feed("Elder era unlocked: slower Energy, infinite wisdom, and every story starts with 'back in my day'.", "");
          } else {
            legacyEnd();
            return;
          }
        }
        if(S.day > 1 && (S.day - 1) % 7 === 0){
          if(S.money >= 640){
            S.money -= 640;
            feed("Rent + bills paid: −§640. The landlord sends a thumbs-up emoji.", "");
          } else {
            S.rentStrikes++;
            if(S.rentStrikes >= 2){ gameOver(); return; }
            feed("RENT MISSED. Strike " + S.rentStrikes + " of 2 — one more and you're evicted. Earn fast!", "bad");
            toast("Rent missed! One more strike = eviction.");
          }
        }
        dailyEvent();
      }
      function dailyEvent(){
        var roll = Math.random();
        if(roll < 0.42){
          var ev = pick([
            function(){ var g = Math.round(rand(40,220)); S.followers += g; return "A clip you forgot you posted picked up steam overnight: +" + fmtF(g) + " followers."; },
            function(){ var m = Math.round(rand(20,80)); earn(m); return "A stranger tipped you " + fmt(m) + " with the note 'vibes'."; },
            function(){ S.needs.fun = clamp(S.needs.fun - 14); return "Your phone updated overnight and moved every button. Fun took a hit."; },
            function(){ S.needs.social = clamp(S.needs.social + 16); return "The group chat was unhinged last night in the best way. Social +."; },
            function(){ var m = Math.round(rand(15,60)); S.money -= m; return "A subscription you forgot about renewed: −" + fmt(m) + ". Classic."; },
            function(){ S.needs.energy = clamp(S.needs.energy - 12); return "Construction started at 6 AM outside your window. Energy −."; },
            function(){ S.needs.hygiene = clamp(S.needs.hygiene + 18); return "You actually did the full skincare routine. Skin: glowing."; },
            function(){ S.dirty = Math.min(10, S.dirty + 3); S.needs.environment = clamp(S.needs.environment - 15); return "A mystery spill appeared in the kitchen. Nobody is claiming it. The house smells… educational."; },
            function(){ var it = pick(["shower","toilet","stove","sink","tv"]); S.broken[it] = true; return "The " + it + " broke overnight. Classic Sims. Repair it yourself (Handiness) or pay §75 for a repair service in the Live tab."; },
            function(){ var f = pick(S.people); f.rel = Math.min(100, f.rel + 8); return f.name + " dropped by with leftover soup and zero agenda. Friendship +."; },
            function(){ var m = Math.round(rand(50,160)); earn(m); return "Tax rebate / found money / auntie's check: +" + fmt(m) + ". The universe provides."; },
            function(){ S.needs.fun = clamp(S.needs.fun + 18); S.needs.social = clamp(S.needs.social + 10); return "A neighborhood block party erupted spontaneously. You danced. On a lawn. In public."; }
          ]);
          feed(ev(), "");
        } else if(roll < 0.47 && !S.sleeping){
          showChoiceEvent();
        }
      }
      function showChoiceEvent(){
        var evs = [
          { title:"A burglar is casing the street", text:"Neighbors report a burglar in a striped shirt working the block tonight. What do you do?", big:"!", choices:[
            { label:"Install an alarm (−§150)", run:function(){ if(S.money >= 150){ S.money -= 150; S.alarm = true; return "Alarm installed. Sleep easy — the burglar skips your house forever."; } return "Not enough § — you wedge a chair under the door instead. It works, barely."; } },
            { label:"Stay up all night guarding (−Energy)", run:function(){ S.needs.energy = clamp(S.needs.energy - 30); return "You stood guard with a frying pan until dawn. No burglar. Many regrets."; } },
            { label:"Risk it", run:function(){ if(Math.random() < 0.5 && !S.alarm){ var loss = Math.round(rand(60, 300)); S.money = Math.max(0, S.money - loss); return "The burglar struck: −" + fmt(loss) + " of stuff gone. The police took a report and a donut."; } return "Quiet night. The burglar picked the house with the nicer lawn."; } }
          ]},
          { title:"An old friend offers a 'sure thing' investment", text:"'Crypto-mining hamsters. Trust me.' It costs §200 to get in.", big:"§", choices:[
            { label:"Invest §200", run:function(){ if(S.money < 200) return "You couldn't cover it. The hamsters remain unmined."; S.money -= 200; if(Math.random() < 0.45){ var g = Math.round(rand(300, 900)); earn(g); return "The hamsters delivered?! +" + fmt(g) + ". Never speak of this strategy again."; } return "The hamsters have unionized and seized the mine. −§200."; } },
            { label:"Politely decline", run:function(){ S.needs.social = clamp(S.needs.social + 4); return "You declined and bought pizza instead. Correct call, historically."; } }
          ]},
          { title:"A talent scout DMs you", text:"A scout wants you on a reality show: 2 days of filming for §600, but your followers will judge every second of it.", big:"★", choices:[
            { label:"Do the show (+§600)", run:function(){ var p = earn(600); var f = Math.round(rand(-300, 1200)); S.followers = Math.max(0, S.followers + f); advanceHours(6); return "Filming done: +" + fmt(p) + " and " + (f >= 0 ? "+" : "") + fmtF(f) + " followers. You were NOT the villain. Probably."; } },
            { label:"Protect your peace", run:function(){ S.needs.fun = clamp(S.needs.fun + 10); return "You said no and took a bath instead. Growth."; } }
          ]}
        ];
        var ev = pick(evs);
        $("eventEmoji").textContent = ev.big;
        $("eventTitle").textContent = ev.title;
        $("eventText").textContent = ev.text;
        var box = $("eventChoices"); box.innerHTML = "";
        ev.choices.forEach(function(ch){
          var b = document.createElement("button");
          b.className = "btn"; b.style.width = "100%"; b.style.marginBottom = "8px";
          b.textContent = ch.label;
          b.addEventListener("click", function(){
            var result = ch.run();
            $("eventOverlay").classList.remove("on");
            feed(result, result.indexOf("−") >= 0 || result.indexOf("gone") >= 0 ? "bad" : "good");
            toast("Event resolved");
            render();
          });
          box.appendChild(b);
        });
        $("eventOverlay").classList.add("on");
      }
      function checkSponsors(){
        SPONSORS.forEach(function(sp){
          if(S.followers >= sp.at && !S.sponsorsClaimed[sp.at]){
            S.sponsorsClaimed[sp.at] = true;
            earn(sp.pay);
            feed("BRAND DEAL! " + sp.name + " paid " + fmt(sp.pay) + " for a sponsored post at " + fmtF(sp.at) + " followers.", "good");
            toast("Brand deal! +" + fmt(sp.pay));
          }
        });
      }
      function startSleep(onFloor){
        S.sleeping = true; S.sleepHours = 0; S.room = "bedroom";
        $("sleepTitle").textContent = onFloor ? "Passed out cold…" : "Fast asleep…";
        $("sleepText").textContent = onFloor ? "Exhaustion won. Energy is recovering — slowly, and on the floor." : "Your Sim is recharging in the bedroom. Energy climbs while the world ticks by.";
        $("sleepOverlay").classList.add("on");
      }
      function wakeUp(manual){
        if(!S.sleeping) return;
        S.sleeping = false;
        $("sleepOverlay").classList.remove("on");
        if(S.needs.energy > 80) feed("Woke up feeling dangerous. In a productive way.", "good");
        if(manual) render();
      }
      function gameOver(){
        over = true;
        clearSave();
        $("overBig").textContent = "Evicted"; $("overBig").style.color = "var(--danger)";
        $("overTitle").textContent = "The landlord changed the locks";
        $("overText").textContent = S.name + " survived " + S.day + " days, earned " + fmt(S.totalEarned) + " total, and peaked at " + fmtF(S.followers) + " followers before the locks changed. The era is unforgiving — but every Sim gets a fresh start.";
        $("overOverlay").classList.add("on");
      }
      function legacyEnd(){
        over = true;
        clearSave();
        $("overBig").textContent = "A Life Well Lived"; $("overBig").style.color = "var(--green-d)";
        $("overTitle").textContent = "The legacy of " + S.name;
        var kids = S.children.length;
        $("overText").textContent = S.name + " lived a full life across " + S.day + " days: " + fmt(S.totalEarned) + " earned, " + fmtF(S.followers) + " followers, " + (S.partner ? "a life shared with " + S.partner + ", " : "a fiercely independent run, ") + kids + (kids === 1 ? " child" : " children") + " raised, " + S.shiftsWorked + " shifts worked, " + S.partiesThrown + " parties thrown. The plumbob dims — the story stays.";
        $("overOverlay").classList.add("on");
      }

      /* ================= ACTIONS ================= */
      function goRoom(r){ S.room = r; }
      var ACTIONS = [
        { id:"cook", room:"kitchen", name:"Cook a Meal", desc:"1 hr · −§12 · fills Hunger, builds Cooking", run:function(){
            if(S.money < 12){ toast("Not enough § for groceries."); return; }
            if(S.broken.stove){ toast("The stove is broken — repair it first."); return; }
            S.money -= 12;
            var fill = S.gear.kitchen ? 64 : 48;
            S.needs.hunger = clamp(S.needs.hunger + fill);
            S.needs.fun = clamp(S.needs.fun + (hasTrait("foodie") ? 12 : 4));
            S.needs.hygiene = clamp(S.needs.hygiene - 4);
            addXP("cooking", S.gear.kitchen ? 14 : 9);
            advanceHours(1);
            if(skillLevel("cooking") < 2 && Math.random() < 0.08){ S.needs.hygiene = clamp(S.needs.hygiene - 15); feed("Small kitchen fire! You beat it out with a dish towel. Cooking school exists for a reason.", "bad"); toast("Kitchen fire! (minor)"); }
            else toast("Meal cooked. Hunger restored.");
          } },
        { id:"snack", room:"kitchen", name:"Grab a Snack", desc:"Instant · −§4 · small Hunger boost", run:function(){
            if(S.money < 4){ toast("The fridge is empty and so is the wallet."); return; }
            S.money -= 4; S.needs.hunger = clamp(S.needs.hunger + 16); S.needs.bladder = clamp(S.needs.bladder - 4);
            toast("Snack acquired. Chef's kiss.");
          } },
        { id:"coffee", room:"kitchen", name:"Espresso", desc:"Instant · needs Espresso Machine · +Energy", needGear:"coffee", run:function(){
            S.needs.energy = clamp(S.needs.energy + 16); S.needs.bladder = clamp(S.needs.bladder - 10); S.needs.hunger = clamp(S.needs.hunger - 3);
            toast("Espresso acquired. Hands: vibrating.");
          } },
        { id:"grill", room:"garden", name:"Fire Up the Grill", desc:"2 hrs · needs Grill · −§18 · feast + party food", needGear:"grill", run:function(){
            if(S.money < 18){ toast("Grilling costs §18 of supplies."); return; }
            S.money -= 18; S.needs.hunger = clamp(S.needs.hunger + 60); S.needs.fun = clamp(S.needs.fun + 14);
            addXP("cooking", 12); advanceHours(2); toast("Grill master energy achieved.");
          } },
        { id:"garden", room:"garden", name:"Tend the Garden", desc:"2 hrs · needs Garden Beds · grows produce to sell", needGear:"gardenbeds", run:function(){
            addXP("gardening", 16); S.needs.fun = clamp(S.needs.fun + 8); S.needs.hygiene = clamp(S.needs.hygiene - 8);
            advanceHours(2);
            if(skillLevel("gardening") >= 1 && Math.random() < 0.55){ var sale = earn(rand(15, 30 + skillLevel("gardening") * 14)); feed("Sold homegrown produce at the corner stand for " + fmt(sale) + ".", "good"); toast("Harvest sold: +" + fmt(sale)); }
            else toast("Garden tended. The tomatoes believe in you.");
          } },
        { id:"stargaze", room:"garden", name:"Stargaze (Telescope)", desc:"1 hr · needs Telescope · builds Logic", needGear:"telescope", run:function(){
            addXP("logic", 12); S.needs.fun = clamp(S.needs.fun + 10); advanceHours(1);
            if(Math.random() < 0.06) feed("Through the telescope: a light that moved wrong. You log it. You tell no one.", "");
          } },
        { id:"hottub", room:"garden", name:"Soak in the Hot Tub", desc:"1 hr · needs Hot Tub · Comfort + Fun + Hygiene", needGear:"hottub", run:function(){
            S.needs.comfort = 100; S.needs.fun = clamp(S.needs.fun + 22); S.needs.hygiene = clamp(S.needs.hygiene + 12); advanceHours(1);
            toast("Hot tub achieved. This is the peak.");
          } },
        { id:"sleep", room:"bedroom", name:"Sleep", desc:"Until rested · Energy way up", run:function(){ startSleep(false); render(); } },
        { id:"nap", room:"living", name:"Power Nap", desc:"2 hrs · +Energy, +Comfort", run:function(){
            S.needs.energy = clamp(S.needs.energy + (hasTrait("lazy") ? 40 : 30)); S.needs.comfort = clamp(S.needs.comfort + 18);
            advanceHours(2); toast("Nap complete. Brain rebooted.");
          } },
        { id:"mirror", room:"bedroom", name:"Practice in the Mirror", desc:"1 hr · builds Charisma", run:function(){
            addXP("charisma", S.gear.mirror ? 19 : 13); S.needs.social = clamp(S.needs.social + 5); advanceHours(1);
          } },
        { id:"shower", room:"bath", name:"Shower", desc:"1 hr · Hygiene to the max", run:function(){
            if(S.broken.shower){ toast("The shower is broken — repair it first."); return; }
            S.needs.hygiene = 100; if(S.gear.shower) S.needs.fun = clamp(S.needs.fun + 6);
            advanceHours(1); toast("Fresh. New person, basically.");
          } },
        { id:"bath", room:"bath", name:"Bubble Bath", desc:"1 hr · needs Soaking Tub · Hygiene + Comfort + Fun", needGear:"tub", run:function(){
            S.needs.hygiene = 100; S.needs.comfort = clamp(S.needs.comfort + 30); S.needs.fun = clamp(S.needs.fun + 14);
            advanceHours(1); toast("Bubble bath supremacy.");
          } },
        { id:"bathroom", room:"bath", name:"Use Bathroom", desc:"Quick · Bladder emptied, scroll included", run:function(){
            if(S.broken.toilet){ toast("The toilet is broken. This is a crisis. Repair it."); return; }
            S.needs.bladder = 100; S.needs.fun = clamp(S.needs.fun + 3); toast("Handled. Phone scrolling: elite.");
          } },
        { id:"tv", room:"living", name:"Watch TV", desc:"2 hrs · +Fun +Comfort, couch helps", run:function(){
            if(S.broken.tv){ toast("The TV is broken — repair it first."); return; }
            var f = S.gear.bigtv ? 44 : (S.gear.couch ? 34 : 23);
            S.needs.fun = clamp(S.needs.fun + f); S.needs.comfort = clamp(S.needs.comfort + (S.gear.couch ? 26 : 12)); S.needs.social = clamp(S.needs.social + 4);
            advanceHours(2);
          } },
        { id:"movie", room:"living", name:"Movie Night", desc:"3 hrs · needs 65-inch TV · huge Fun + Social", needGear:"bigtv", run:function(){
            S.needs.fun = clamp(S.needs.fun + 45); S.needs.social = clamp(S.needs.social + 12); S.needs.comfort = clamp(S.needs.comfort + 20);
            advanceHours(3); toast("Movie night: cried at the dog scene. Everyone does.");
          } },
        { id:"read", room:"living", name:"Read a Book", desc:"2 hrs · builds Logic & Writing", run:function(){
            addXP("logic", S.gear.bookshelf ? 15 : 10); addXP("writing", S.gear.bookshelf ? 10 : 6);
            S.needs.fun = clamp(S.needs.fun + 6); advanceHours(2);
          } },
        { id:"clean", room:"living", name:"Clean the House", desc:"1–2 hrs · Environment restored, fixes the mess", run:function(){
            var h = S.gear.dishwasher ? 1 : 2;
            S.dirty = 0; S.needs.environment = clamp(55 + gearCount() * 3 + 20);
            S.needs.hygiene = clamp(S.needs.hygiene - 6); advanceHours(h);
            toast("House cleaned. The floor is visible again.");
          } },
        { id:"repair", room:"living", name:"Repair Broken Stuff", desc:"1 hr per item · builds Handiness · or it's §75/item", run:function(){
            var keys = Object.keys(S.broken).filter(function(k){ return S.broken[k]; });
            if(!keys.length){ toast("Nothing is broken. Enjoy this rare moment."); return; }
            var it = keys[0];
            if(skillLevel("handiness") >= 1 || Math.random() < 0.6){
              delete S.broken[it]; addXP("handiness", 14); advanceHours(1);
              feed("Repaired the " + it + " yourself. Handiness pays for itself.", "good"); toast("Fixed the " + it + "!");
            } else {
              S.money -= 75; delete S.broken[it]; advanceHours(1);
              feed("The repair service fixed the " + it + " for §75 and judged your toolbox silently.", ""); toast("Repair service: −§75");
            }
          } },
        { id:"party", room:"living", name:"Throw a House Party", desc:"4 hrs · −§60 · huge Social/Fun, friends love it", run:function(){
            if(S.money < 60){ toast("A party costs §60 (snacks are not optional)."); return; }
            S.money -= 60; S.partiesThrown++;
            S.needs.social = 100; S.needs.fun = clamp(S.needs.fun + 40); S.needs.hunger = clamp(S.needs.hunger + 20);
            S.dirty = Math.min(10, S.dirty + 4);
            S.people.forEach(function(p){ p.rel = Math.min(100, p.rel + rand(4, 10)); });
            addXP("comedy", 8); addXP("charisma", 8);
            advanceHours(4);
            feed("House party: legendary. Someone is asleep in the garden. The house is a disaster. Worth it.", "good");
            toast("Party thrown! Everyone loves you slightly more.");
          } },
        { id:"workout", room:"gym", name:"Work Out", desc:"1 hr · builds Body, −Energy, gets sweaty", run:function(){
            var xp = 13 * (S.gear.gym ? 1.6 : 1) * (S.aspiration === "athlete" ? 1.6 : 1) * (S.gear.treadmill ? 1.25 : 1);
            addXP("body", xp);
            S.needs.energy = clamp(S.needs.energy - 13); S.needs.hygiene = clamp(S.needs.hygiene - 16); S.needs.fun = clamp(S.needs.fun + 6);
            advanceHours(1); toast("Workout done. Future you says thanks.");
          } },
        { id:"yoga", room:"gym", name:"Yoga & Meditate", desc:"1 hr · +Comfort +Fun, gentle Body", run:function(){
            addXP("body", 6); S.needs.comfort = clamp(S.needs.comfort + 20); S.needs.fun = clamp(S.needs.fun + 10); S.needs.energy = clamp(S.needs.energy - 4);
            advanceHours(1); toast("Centered. Aligned. Slightly smug about it.");
          } },
        { id:"study", room:"office", name:"Study & Certs", desc:"2 hrs · builds Logic, boring but bankable", run:function(){
            addXP("logic", 16); S.needs.fun = clamp(S.needs.fun - 8); S.needs.energy = clamp(S.needs.energy - (S.gear.desk ? 2 : 5));
            advanceHours(2);
          } },
        { id:"chess", room:"office", name:"Play Chess", desc:"2 hrs · needs Chess Table for the bonus · Logic", run:function(){
            addXP("logic", S.gear.chess ? 22 : 13); S.needs.fun = clamp(S.needs.fun + 8); advanceHours(2);
          } },
        { id:"write", room:"office", name:"Write", desc:"3 hrs · builds Writing · books pay royalties", run:function(){
            addXP("writing", 16); advanceHours(3);
            if(skillLevel("writing") >= 2 && Math.random() < 0.4){
              var pay = earn(rand(20, 30 + skillLevel("writing") * 26) * (S.gear.pc ? 1.4 : 1));
              S.booksWritten++; feed("Royalties landed: " + fmt(pay) + " from your writing. The words are working.", "good"); toast("Royalties: +" + fmt(pay));
            } else toast("Words written. Some of them good.");
          } },
        { id:"paint", room:"office", name:"Paint a Painting", desc:"2 hrs · needs Easel · paintings sell", needGear:"easel", run:function(){
            addXP("creativity", 16); S.needs.fun = clamp(S.needs.fun + 12); advanceHours(2);
            if(Math.random() < 0.55){ var sale = earn(rand(15, 25 + skillLevel("creativity") * 30)); S.paintingsSold++; feed("A painting sold online for " + fmt(sale) + ". The buyer called it 'raw'.", "good"); toast("Painting sold: +" + fmt(sale)); }
          } },
        { id:"music", room:"office", name:"Practice Music", desc:"2 hrs · guitar/piano helps · builds Music", run:function(){
            addXP("music", S.gear.piano ? 24 : (S.gear.guitar ? 19 : 11));
            S.needs.fun = clamp(S.needs.fun + 12); advanceHours(2);
            if(skillLevel("music") >= 3 && Math.random() < 0.3){ var tips = earn(rand(10, 45)); feed("Busked outside the café after practice: " + fmt(tips) + " in tips.", "good"); }
          } },
        { id:"create", room:"office", name:"Make Something", desc:"2 hrs · builds Creativity, might sell", run:function(){
            addXP("creativity", 15); S.needs.fun = clamp(S.needs.fun + 10); advanceHours(2);
            if(Math.random() < 0.3 && skillLevel("creativity") >= 2){ var sale = earn(rand(25, 40 + skillLevel("creativity") * 22)); feed("Someone bought your creation online for " + fmt(sale) + "!", "good"); toast("Your work sold for " + fmt(sale) + "!"); }
          } },
        { id:"game", room:"office", name:"Play Video Games", desc:"2 hrs · +Fun, builds Logic a little", run:function(){
            S.needs.fun = clamp(S.needs.fun + 30); addXP("logic", 5); advanceHours(2);
          } },
        { id:"delivery", room:"kitchen", name:"Order Delivery", desc:"1 hr · −§24 · tasty, zero dishes", run:function(){
            if(S.money < 24){ toast("Delivery costs §24 — cook instead."); return; }
            S.money -= 24; S.needs.hunger = clamp(S.needs.hunger + 58); S.needs.fun = clamp(S.needs.fun + 9);
            S.dirty = Math.min(10, S.dirty + 1); advanceHours(1); toast("Delivery arrived. Worth every §.");
          } }
      ];

      /* ================= PHONE: STREAMING + GIGS ================= */
      function doGig(g){
        var mult = moodMult() * (g.skill ? 1 + skillLevel(g.skill) * 0.06 : 1);
        var pay = earn(g.rate * g.hours * mult);
        if(g.skill) addXP(g.skill, g.hours * 5);
        S.needs.energy = clamp(S.needs.energy - g.hours * 4.5);
        S.needs.fun = clamp(S.needs.fun - g.hours * 1.6);
        S.gigsDone++;
        S.gigs.splice(S.gigs.indexOf(g), 1);
        advanceHours(g.hours);
        feed("Gig done: " + g.name + " — earned " + fmt(pay) + ".", "good");
        toast(g.name + " complete: +" + fmt(pay));
        render();
      }
      function goLive(){
        goRoom("office");
        var mult = moodMult();
        if(S.aspiration === "creator") mult *= 1.5;
        if(S.gear.ring) mult *= 1.3;
        if(S.gear.pcpro) mult *= 2.6; else if(S.gear.pc) mult *= 1.7;
        var gain = Math.round((16 + skillLevel("charisma") * 9 + skillLevel("creativity") * 6 + S.followers * 0.02) * mult * rand(0.7, 1.4));
        S.followers += gain;
        var tips = earn(gain * 0.45 + rand(4, 18));
        addXP("charisma", 10); addXP("creativity", 7);
        S.needs.energy = clamp(S.needs.energy - 11);
        S.needs.fun = clamp(S.needs.fun + 16);
        S.needs.social = clamp(S.needs.social + 10);
        S.streamsDone++;
        advanceHours(2);
        feed("Went live for 2 hours: +" + fmtF(gain) + " followers, " + fmt(tips) + " in tips.", "good");
        toast("Stream done: +" + fmtF(gain) + " followers, " + fmt(tips) + " tips");
        checkSponsors(); render();
      }
      function postContent(){
        var mult = moodMult();
        if(S.aspiration === "creator") mult *= 1.5;
        if(S.gear.ring) mult *= 1.3;
        var viral = Math.random() < (S.gear.ring ? 0.11 : 0.06);
        var gain = Math.round((7 + skillLevel("creativity") * 5 + skillLevel("charisma") * 3 + S.followers * 0.012) * mult * rand(0.7, 1.3) * (viral ? 12 : 1));
        S.followers += gain;
        addXP("creativity", 8);
        S.needs.fun = clamp(S.needs.fun + 7);
        advanceHours(1);
        if(viral){ feed("YOUR POST WENT VIRAL: +" + fmtF(gain) + " followers in one hour.", "good"); toast("VIRAL! +" + fmtF(gain) + " followers"); }
        else { feed("Posted content: +" + fmtF(gain) + " followers.", ""); toast("Posted: +" + fmtF(gain) + " followers"); }
        checkSponsors(); render();
      }

      /* ================= CAREERS ================= */
      function takeCareer(id){
        var c = careerDef(id);
        S.career = { id:id, level:1, shifts:0 };
        feed("Started the " + c.name + " career as a " + c.titles[0] + " at " + fmt(careerPay(c)) + "/hr. The ladder has 10 rungs — climb it.", "good");
        toast(c.name + " career started!");
        render();
      }
      function quitCareer(){
        var c = careerDef(S.career.id);
        feed("Quit the " + c.name + " career at " + c.titles[S.career.level - 1] + ". Freedom tastes like instant noodles.", "");
        S.career = null;
        render();
      }
      function workShift(mode){
        var c = careerDef(S.career.id);
        var hours = 8;
        var payRate = careerPay(c);
        var mult = moodMult();
        if(mode === "hard") mult *= 1.08;
        if(mode === "slack") mult *= 0.85;
        if(c.id === "criminal" && Math.random() < 0.07){
          var fine = Math.round(rand(150, 500));
          S.money = Math.max(0, S.money - fine);
          S.needs.fun = clamp(S.needs.fun - 20);
          advanceHours(hours);
          feed("The job went sideways — a close call with the law cost " + fmt(fine) + " in 'fees'. The Criminal life is not for the faint-hearted.", "bad");
          toast("Busted (almost): −" + fmt(fine));
          render(); return;
        }
        var pay = earn(payRate * hours * mult);
        addXP(c.skill, 18);
        if(mode === "hard"){ S.career.shifts += 0.5; S.needs.energy = clamp(S.needs.energy - 30); S.needs.fun = clamp(S.needs.fun - 14); }
        else if(mode === "slack"){ S.needs.energy = clamp(S.needs.energy - 16); S.needs.fun = clamp(S.needs.fun - 2); }
        else { S.needs.energy = clamp(S.needs.energy - 24); S.needs.fun = clamp(S.needs.fun - 9); }
        S.needs.social = clamp(S.needs.social - 6);
        S.career.shifts += 1; S.shiftsWorked++;
        advanceHours(hours);
        feed(c.name + " shift done (" + c.titles[S.career.level - 1] + "): " + fmt(pay) + " deposited.", "good");
        toast("Shift complete: +" + fmt(pay));
        /* Promotion check: needs skill level >= current level, and 3 shifts at this level */
        if(S.career.level < 10 && S.career.shifts >= 3 && skillLevel(c.skill) >= S.career.level){
          S.career.level++; S.career.shifts = 0;
          var bonus = earn(c.base * 10);
          feed("PROMOTION! Now a " + c.titles[S.career.level - 1] + " in the " + c.name + " career — " + fmt(careerPay(c)) + "/hr, plus a " + fmt(bonus) + " promotion bonus.", "good");
          toast("Promoted to " + c.titles[S.career.level - 1] + "!");
        } else if(S.career.level < 10 && S.career.shifts >= 3 && skillLevel(c.skill) < S.career.level){
          feed("Promotion review: the boss wants " + skillLabel(c.skill) + " level " + S.career.level + " before the next rung. Current: " + skillLevel(c.skill) + ".", "");
        }
        render();
      }

      /* ================= PEOPLE & ROMANCE ================= */
      function relMult(){ return (S.aspiration === "family" ? 1.4 : 1); }
      function romMult(){ return relMult() * (hasTrait("romantic") ? 1.5 : 1); }
      function personAction(p, kind){
        if(kind === "text"){
          p.rel = Math.min(100, p.rel + 4 * relMult());
          S.needs.social = clamp(S.needs.social + 6);
          feed("Texted " + p.name + ". The reply had three memes. Friendship +.", "");
        } else if(kind === "chat"){
          p.rel = Math.min(100, p.rel + 9 * relMult());
          S.needs.social = clamp(S.needs.social + 20);
          addXP("charisma", 5);
          if(Math.random() < 0.3) addXP("comedy", 4);
          advanceHours(1);
        } else if(kind === "hang"){
          if(S.money < 20){ toast("Hanging out costs §20."); return; }
          S.money -= 20;
          p.rel = Math.min(100, p.rel + 16 * relMult());
          S.needs.social = clamp(S.needs.social + 38);
          S.needs.fun = clamp(S.needs.fun + 18);
          S.needs.hunger = clamp(S.needs.hunger + 14);
          advanceHours(3);
          feed("Hung out with " + p.name + " — tacos, chaos, core memories.", "good");
        } else if(kind === "flirt"){
          if(p.rel < 25){ toast(p.name + " barely knows you — build friendship first (25+)."); return; }
          var gain = rand(7, 13) * romMult();
          p.romance = Math.min(100, p.romance + gain);
          p.rel = Math.min(100, p.rel + 2);
          S.needs.social = clamp(S.needs.social + 8);
          S.needs.fun = clamp(S.needs.fun + 6);
          advanceHours(1);
          feed("Flirted with " + p.name + ". Eye contact was made. The group chat has been notified.", "love");
        } else if(kind === "date"){
          if(p.romance < 30){ toast("Romance needs to hit 30 before a real date."); return; }
          if(S.money < 40){ toast("A proper date costs §40."); return; }
          S.money -= 40; S.datesGone++;
          p.romance = Math.min(100, p.romance + rand(12, 20) * romMult());
          p.rel = Math.min(100, p.rel + 8);
          S.needs.social = clamp(S.needs.social + 30);
          S.needs.fun = clamp(S.needs.fun + 26);
          S.needs.hunger = clamp(S.needs.hunger + 22);
          advanceHours(3);
          feed("Date night with " + p.name + ": candlelit, chaotic, and somehow perfect.", "love");
          toast("Great date with " + p.name + "!");
        } else if(kind === "propose"){
          if(S.partner){ toast("You're already with " + S.partner + "."); return; }
          if(p.romance < 80 || p.rel < 70){ toast("Proposal needs Romance 80+ and Friendship 70+."); return; }
          S.engaged = p.name;
          feed("YOU PROPOSED to " + p.name + " — and they said YES. Wedding planning (and moving in) unlocked in the Family tab.", "love");
          toast(p.name + " said yes!");
        }
        render();
      }

      /* ================= FAMILY ================= */
      function marryPartner(){
        var p = null;
        S.people.forEach(function(x){ if(x.name === S.engaged) p = x; });
        if(!p) return;
        S.partner = p.name; S.engaged = null;
        S.partiesThrown++;
        S.needs.social = 100; S.needs.fun = clamp(S.needs.fun + 30);
        feed("MARRIED! " + S.name + " and " + S.partner + " tied the knot in the garden and moved in together. Household of 2 — " + S.partner + " now chips in toward bills and keeps the Social bar honest.", "love");
        toast("Married " + S.partner + "!");
        advanceHours(4);
        render();
      }
      function haveBaby(){
        if(!S.partner){ toast("A partner is required for this chapter."); return; }
        if(!S.gear.crib){ toast("Buy the Crib & Nursery Set first (Build & Buy → Bedroom)."); return; }
        if(S.children.length >= 4){ toast("Four kids is a full house. A beautiful, loud full house."); return; }
        var used = S.children.map(function(c){ return c.name; });
        var name = pick(CHILD_NAMES.filter(function(n){ return used.indexOf(n) < 0; }).concat(["Robin"]));
        S.children.push({ name:name, stage:"baby", ageDays:0, care:80 });
        S.needs.energy = clamp(S.needs.energy - 25);
        feed("A BABY! Welcome to the world, " + name + " " + S.name.split(" ").slice(-1)[0] + ". Sleep is now a rumor. Love is not.", "love");
        toast("Baby " + name + " has arrived!");
        render();
      }
      function childAction(c, kind){
        if(kind === "feed"){ c.care = clamp(c.care + 30); S.needs.hunger = clamp(S.needs.hunger - 3); feed("Fed " + c.name + ". Half of it is on the floor. This is fine.", ""); }
        else if(kind === "play"){ c.care = clamp(c.care + 26); S.needs.fun = clamp(S.needs.fun + 14); S.needs.social = clamp(S.needs.social + 10); addXP("comedy", 4); advanceHours(1); }
        else if(kind === "teach"){ c.care = clamp(c.care + 18); addXP("logic", 5); addXP("charisma", 4); advanceHours(2); feed("Taught " + c.name + " something important. It may have been about snacks.", ""); }
        else if(kind === "hug"){ c.care = clamp(c.care + 20); S.needs.social = clamp(S.needs.social + 12); feed("Hugged " + c.name + ". Core memory stored.", "love"); }
        render();
      }
      function buyItem(it){
        if(S.money < it.price){ toast("Need " + fmt(it.price) + " for that."); return; }
        S.money -= it.price;
        S.gear[it.key] = true;
        S.needs.environment = clamp(S.needs.environment + 6);
        feed("Bought: " + it.name + " for " + fmt(it.price) + " — installed in the " + roomName(it.room) + ".", "good");
        toast(it.name + " installed!");
        render();
      }

      /* ================= GOALS ================= */
      function goals(){
        var closeFriends = S.people.filter(function(p){ return p.rel >= 80; }).length;
        var maxSkill = 0;
        SKILL_DEFS.forEach(function(d){ maxSkill = Math.max(maxSkill, skillLevel(d.key)); });
        var topCareer = S.career ? S.career.level : 0;
        return [
          { name:"Internet Famous", desc:"Reach 10,000 followers", prog: fmtF(S.followers) + " / 10k followers", done: S.followers >= 10000 },
          { name:"Five Figures", desc:"Reach a net worth of §10,000 (cash + everything you own)", prog: fmt(netWorth()) + " / §10,000", done: netWorth() >= 10000 },
          { name:"Master of One", desc:"Max any of the 10 skills to level 10", prog: "Best skill: level " + maxSkill + " / 10", done: maxSkill >= 10 },
          { name:"Inner Circle", desc:"Get 3 friends to 80+ friendship", prog: closeFriends + " / 3 close friends", done: closeFriends >= 3 },
          { name:"Corner Office", desc:"Reach level 8 in any career", prog: "Career level " + topCareer + " / 8", done: topCareer >= 8 },
          { name:"Love & Legacy", desc:"Get married and raise a child to Teen", prog: (S.partner ? "Married to " + S.partner : "Not married yet") + " · " + S.children.filter(function(c){ return ["teen","youngadult","adult","elder"].indexOf(c.stage) >= 0; }).length + " / 1 teen raised", done: !!S.partner && S.children.some(function(c){ return ["teen","youngadult","adult","elder"].indexOf(c.stage) >= 0; }) },
          { name:"Dream House", desc:"Own 18+ Build & Buy upgrades across all 7 rooms", prog: gearCount() + " / 18 upgrades owned", done: gearCount() >= 18 }
        ];
      }
      function checkWin(){
        if(S.won || over) return;
        var done = goals().filter(function(g){ return g.done; }).length;
        if(done >= 4){
          S.won = true;
          $("winText").textContent = S.name + " completed " + done + " life goals in " + S.day + " days — " + fmtF(S.followers) + " followers, " + fmt(S.totalEarned) + " earned, a household of " + householdSize() + ", and a house worth bragging about. Today's era: conquered. The plumbob has never been greener.";
          $("winOverlay").classList.add("on");
        }
      }

      /* ================= RENDER ================= */
      function barClass(v){ return v >= 50 ? "" : v >= 28 ? "mid" : v >= 14 ? "low" : "crit"; }
      function clockText(){
        var h = S.hour, ap = h >= 12 ? "PM" : "AM", h12 = h % 12 === 0 ? 12 : h % 12;
        return WEEKDAYS[(S.day - 1) % 7] + " · Day " + S.day + " · " + h12 + ":00 " + ap;
      }
      function render(){
        if(!S) return;
        $("uiName").textContent = S.name;
        var jobTxt = S.career ? careerDef(S.career.id).titles[S.career.level - 1] : "Unemployed";
        $("uiVibe").textContent = ASPIRATIONS[S.aspiration].name + " · " + jobTxt;
        $("uiClock").textContent = clockText();
        $("uiMoney").textContent = fmt(S.money);
        $("uiFollowers").textContent = fmtF(S.followers) + " followers";
        $("uiHousehold").textContent = "Household: " + householdSize();
        var mw = moodWord();
        $("uiMood").textContent = mw;
        $("uiStreak").textContent = "Streak: " + (S.streak || 1) + "d";
        var moodKey = (mw === "Happy" || mw === "Content") ? "good" : mw === "Stressed" ? "low" : "bad";
        $("stageSim").innerHTML = simSVG(S.skin, S.hair, S.shirt, moodKey, 64);
        var pb = $("plumbob");
        pb.className = "plumbob" + (mw === "Content" ? " mid" : mw === "Stressed" ? " low" : mw === "Miserable" ? " bad" : "");
        $("topPlumbob").style.background = mw === "Happy" ? "var(--plumbob)" : mw === "Content" ? "var(--gold)" : mw === "Stressed" ? "var(--warn)" : "var(--danger)";
        var def = stageDef(S.stage);
        $("ageLine").textContent = def.name + " · day " + (S.stageDay + 1) + " of " + def.days + (S.stage === "elder" ? " — every day is a gift" : " · next stage: " + (stageDef(nextStage(S.stage) || "elder").name)) + (S.sleeping ? " · Z z z" : "");
        $("stageBarFill").style.width = Math.round(S.stageDay / def.days * 100) + "%";
        $("houseMeta").textContent = "7 rooms · " + gearCount() + " upgrades owned · " + Object.keys(S.broken).filter(function(k){ return S.broken[k]; }).length + " broken" + (S.dirty >= 6 ? " · house is messy" : "");
        var lines = {
          Happy:"Feeling great. <span>Needs are green, the algorithm smiles upon you.</span>",
          Content:"Doing fine. <span>A snack or a nap would not hurt.</span>",
          Stressed:"Running on fumes. <span>Fix the orange bars before they fix you.</span>",
          Miserable:"Running on empty. <span>Eat, sleep, shower — now, in some order.</span>"
        };
        $("moodLine").innerHTML = lines[mw];

        /* Floorplan */
        var fp = $("floorplan"); fp.innerHTML = "";
        fp.parentElement.classList.toggle("house-night", S.hour >= 19 || S.hour < 6);
        ROOMS.forEach(function(r){
          var items = r.base.slice();
          SHOP.forEach(function(it){ if(it.room === r.key && S.gear[it.key]) items.push(it.name); });
          var b = document.createElement("button");
          b.className = "roomcell rc-" + r.key + (S.room === r.key ? " sel" : "");
          b.innerHTML = '<span class="rname">' + r.name + '</span><span class="ritems">' + items.map(esc).join("<br>") + '</span>' + (S.room === r.key ? '<span class="here">● you are here</span>' : '');
          b.addEventListener("click", function(){ if(!S.sleeping && !over){ goRoom(r.key); render(); } });
          fp.appendChild(b);
        });

        var nl = $("needsList"); nl.innerHTML = "";
        NEED_DEFS.forEach(function(d){
          var v = Math.round(S.needs[d.key]);
          var row = document.createElement("div"); row.className = "need";
          row.innerHTML = d.icon + '<span class="nlabel">' + d.label + '</span><div class="bar"><i class="' + barClass(v) + '" style="width:' + v + '%"></i></div><span class="nval">' + v + '</span>';
          nl.appendChild(row);
        });

        var sl = $("skillsList"); sl.innerHTML = "";
        SKILL_DEFS.forEach(function(d){
          var lvl = skillLevel(d.key);
          var into = S.skills[d.key] - lvl * 30;
          var pct = lvl >= 10 ? 100 : Math.round(into / 30 * 100);
          var el = document.createElement("div"); el.className = "skill";
          el.innerHTML = d.label + ' <span class="lvl">Lv ' + lvl + '</span><div class="bar"><i style="width:' + pct + '%"></i></div>';
          sl.appendChild(el);
        });

        var fl = $("feed"); fl.innerHTML = "";
        S.feed.forEach(function(f){
          var el = document.createElement("div");
          el.className = "feed-item " + f.kind;
          var h = f.hour, ap = h >= 12 ? "PM" : "AM", h12 = h % 12 === 0 ? 12 : h % 12;
          el.innerHTML = '<span class="when">Day ' + f.day + " · " + h12 + " " + ap + '</span>' + esc(f.text);
          fl.appendChild(el);
        });

        renderLive(); renderPhone(); renderCareer(); renderPeople(); renderFamily(); renderShop(); renderGoals(); renderSpotlight();
        checkWin();
        saveGame();
      }
      function renderLive(){
        $("roomNote").textContent = "You are in the " + roomName(S.room) + ". Actions for this room are below — walking to another room (tap it in the floorplan) unlocks its actions, just like clicking around the house in the original.";
        var el = $("liveActions"); el.innerHTML = "";
        var roomActions = ACTIONS.filter(function(a){ return a.room === S.room; });
        var brokenKeys = Object.keys(S.broken).filter(function(k){ return S.broken[k]; });
        if(brokenKeys.length){
          var note = document.createElement("p"); note.className = "room-note";
          note.textContent = S.room === "living"
            ? "Broken right now: " + brokenKeys.join(", ") + ". Use Repair Broken Stuff below."
            : "Broken right now: " + brokenKeys.join(", ") + ". Head to the Living Room and use Repair Broken Stuff there.";
          el.appendChild(note);
        }
        roomActions.forEach(function(a){
          var b = document.createElement("button");
          b.className = "act";
          var locked = a.needGear && !S.gear[a.needGear];
          b.disabled = S.sleeping || locked;
          b.innerHTML = "<b>" + a.name + "</b><span>" + a.desc + (locked ? " — locked" : "") + "</span>";
          b.addEventListener("click", function(){ if(!S.sleeping && !over){ a.run(); render(); } });
          el.appendChild(b);
        });
        if(!roomActions.length){
          var p = document.createElement("p"); p.className = "room-note"; p.textContent = "Nothing to do in this room yet — buy furniture for it in Build & Buy.";
          el.appendChild(p);
        }
      }
      function renderPhone(){
        var el = $("phoneApps"); el.innerHTML = "";
        var live = document.createElement("div"); live.className = "card";
        live.innerHTML = "<h3>Go Live</h3><p>Stream for 2 hours from the Office. Followers, tips, and chat chaos scale with Charisma, Creativity" + (S.gear.pcpro ? ", and your Pro Stream Rig." : S.gear.pc ? ", and your Streaming PC." : ". A better PC = a bigger stream.") + "</p>";
        var lb = document.createElement("button"); lb.className = "btn"; lb.textContent = "Start Stream (2 hrs)";
        lb.disabled = S.sleeping;
        lb.addEventListener("click", function(){ if(!S.sleeping && !over) goLive(); });
        live.appendChild(lb); el.appendChild(live);

        var post = document.createElement("div"); post.className = "card";
        post.innerHTML = "<h3>Post Content</h3><p>Shoot, edit, post — 1 hour. Small steady gains, with a real chance to go viral" + (S.gear.ring ? " (Ring Light equipped: viral odds up)." : ".") + "</p>";
        var pb2 = document.createElement("button"); pb2.className = "btn alt"; pb2.textContent = "Post (1 hr)";
        pb2.disabled = S.sleeping;
        pb2.addEventListener("click", function(){ if(!S.sleeping && !over) postContent(); });
        post.appendChild(pb2); el.appendChild(post);

        var gigCard = document.createElement("div"); gigCard.className = "card";
        gigCard.innerHTML = "<h3>GigWork — today's gigs</h3><p>Fresh gigs drop every morning. Skill-linked gigs pay more as that skill grows. No commitment — the hustle is eternal.</p>";
        if(S.gigs.length === 0){
          var none = document.createElement("p"); none.textContent = "No gigs left today — new ones arrive tomorrow morning.";
          gigCard.appendChild(none);
        }
        S.gigs.forEach(function(g){
          var row = document.createElement("div"); row.className = "card"; row.style.margin = "8px 0 0";
          var est = Math.round(g.rate * g.hours * (g.skill ? 1 + skillLevel(g.skill) * 0.06 : 1));
          row.innerHTML = "<div class='row'><div><h3>" + g.name + "</h3><p>" + g.blurb + (g.skill ? " Scales with " + skillLabel(g.skill) + "." : "") + "</p></div><span class='pay'>≈ " + fmt(est) + " · " + g.hours + " hrs</span></div>";
          var gb = document.createElement("button"); gb.className = "btn small"; gb.textContent = "Take Gig";
          gb.disabled = S.sleeping;
          gb.addEventListener("click", function(){ if(!S.sleeping && !over) doGig(g); });
          row.appendChild(gb);
          gigCard.appendChild(row);
        });
        el.appendChild(gigCard);

        var deals = document.createElement("div"); deals.className = "card";
        var next = SPONSORS.filter(function(sp){ return !S.sponsorsClaimed[sp.at]; })[0];
        deals.innerHTML = "<h3>Brand Deals</h3><p>" + (next ? "Next deal unlocks at " + fmtF(next.at) + " followers: " + fmt(next.pay) + " from " + next.name + ". Deals pay out automatically when you cross the line." : "Every brand deal unlocked. You're the sponsor now.") + "</p>";
        el.appendChild(deals);

        var cheat = document.createElement("div"); cheat.className = "card";
        cheat.innerHTML = "<h3>Motherlode Hotline</h3><p>Every Sims player knows the number. One call, §50,000, zero questions, mild shame. (Usable once — some traditions are sacred.)</p>";
        var cb = document.createElement("button"); cb.className = "btn ghost"; cb.textContent = S.motherlodeUsed ? "Already used. The hotline remembers." : "Call the Motherlode Hotline";
        cb.disabled = !!S.motherlodeUsed;
        cb.addEventListener("click", function(){ S.motherlodeUsed = true; earn(50000); feed("MOTHERLODE. +§50,000. Somewhere, a game designer nods approvingly.", "good"); toast("+§50,000. No regrets."); render(); });
        cheat.appendChild(cb); el.appendChild(cheat);
      }
      function renderCareer(){
        var el = $("careerPane"); el.innerHTML = "";
        if(!S.career){
          var intro = document.createElement("p"); intro.className = "hint"; intro.style.marginBottom = "10px";
          intro.textContent = "Nine careers, ten levels each — just like the original. Promotions need shifts worked AND the career skill at the right level. Gigs and streaming still work on the side.";
          el.appendChild(intro);
          CAREERS.forEach(function(c){
            var card = document.createElement("div"); card.className = "card";
            card.innerHTML = "<div class='row'><div><h3>" + c.name + "</h3><p>" + c.blurb + " Key skill: <b>" + skillLabel(c.skill) + "</b> (yours: Lv " + skillLevel(c.skill) + "). Starts as " + c.titles[0] + " at " + fmt(c.base) + "/hr; top job: " + c.titles[9] + ".</p></div></div>";
            var b = document.createElement("button"); b.className = "btn small"; b.textContent = "Take the " + c.name + " Job";
            b.addEventListener("click", function(){ takeCareer(c.id); });
            card.appendChild(b);
            el.appendChild(card);
          });
        } else {
          var c = careerDef(S.career.id);
          var card2 = document.createElement("div"); card2.className = "card";
          var promoTxt = S.career.level >= 10 ? "Top of the ladder — you're the " + c.titles[9] + ". There is no rung above legend." :
            "Next promotion: " + c.titles[S.career.level] + " — needs 3 shifts at this level (done: " + Math.floor(S.career.shifts) + ") and " + skillLabel(c.skill) + " Lv " + S.career.level + " (yours: Lv " + skillLevel(c.skill) + ").";
          card2.innerHTML = "<h3>" + c.name + " — " + c.titles[S.career.level - 1] + " (Level " + S.career.level + " / 10)</h3><p>Pay: <span class='pay'>" + fmt(careerPay(c)) + "/hr</span> · 8-hour shifts · Key skill: " + skillLabel(c.skill) + " Lv " + skillLevel(c.skill) + "</p><p>" + promoTxt + "</p>";
          var row = document.createElement("div"); row.className = "row";
          var wb = document.createElement("button"); wb.className = "btn"; wb.textContent = "Work Shift (8 hrs)";
          wb.disabled = S.sleeping;
          wb.addEventListener("click", function(){ if(!S.sleeping && !over) workShift("normal"); });
          var hb = document.createElement("button"); hb.className = "btn alt"; hb.textContent = "Work Hard";
          hb.disabled = S.sleeping;
          hb.addEventListener("click", function(){ if(!S.sleeping && !over) workShift("hard"); });
          var sb = document.createElement("button"); sb.className = "btn ghost"; sb.textContent = "Slack Off";
          sb.disabled = S.sleeping;
          sb.addEventListener("click", function(){ if(!S.sleeping && !over) workShift("slack"); });
          var qb = document.createElement("button"); qb.className = "btn danger"; qb.textContent = "Quit Job";
          qb.addEventListener("click", function(){ quitCareer(); });
          row.appendChild(wb); row.appendChild(hb); row.appendChild(sb); row.appendChild(qb);
          card2.appendChild(row);
          el.appendChild(card2);
        }
        var stats = document.createElement("div"); stats.className = "card";
        stats.innerHTML = "<h3>Hustle Stats</h3><p>Gigs completed: <b>" + S.gigsDone + "</b> · Streams: <b>" + S.streamsDone + "</b> · Shifts worked: <b>" + S.shiftsWorked + "</b> · Parties: <b>" + S.partiesThrown + "</b> · Dates: <b>" + S.datesGone + "</b><br>Lifetime earnings: <b>" + fmt(S.totalEarned) + "</b> · Rent strikes: <b>" + S.rentStrikes + " / 2</b> · Net worth: <b>" + fmt(netWorth()) + "</b></p>";
        el.appendChild(stats);
      }
      function renderPeople(){
        var el = $("peopleList"); el.innerHTML = "";
        var intro = document.createElement("p"); intro.className = "hint"; intro.style.marginBottom = "10px";
        intro.textContent = "Two bars per person, just like the original: Friendship and Romance. Text free · Chat 1 hr · Hang Out §20/3 hrs · Flirt needs Friendship 25+ · Dates need Romance 30+ (§40) · Propose at Romance 80 + Friendship 70.";
        el.appendChild(intro);
        S.people.forEach(function(p){
          var c = document.createElement("div"); c.className = "card";
          var status = S.partner === p.name ? '<span class="badge pinkb">Spouse</span>' : (S.engaged === p.name ? '<span class="badge goldb">Fiancé(e)</span>' : (p.romance >= 60 ? '<span class="badge pinkb">Romantic interest</span>' : (p.rel >= 80 ? '<span class="badge">Best friend</span>' : "")));
          var head = document.createElement("div"); head.className = "person-head";
          head.innerHTML = '<div class="avatar-dot" style="background:' + p.color + '">' + p.name.split(" ").map(function(w){ return w[0]; }).join("") + '</div><div><h3>' + esc(p.name) + status + '</h3><p style="margin:0">' + esc(p.role) + '</p></div>';
          c.appendChild(head);
          var l1 = document.createElement("div"); l1.className = "rel-lab"; l1.textContent = "Friendship " + Math.round(p.rel) + "/100";
          var b1 = document.createElement("div"); b1.className = "relbar"; b1.innerHTML = '<i style="width:' + p.rel + '%"></i>';
          var l2 = document.createElement("div"); l2.className = "rel-lab"; l2.textContent = "Romance " + Math.round(p.romance) + "/100";
          var b2 = document.createElement("div"); b2.className = "relbar rom"; b2.innerHTML = '<i style="width:' + p.romance + '%"></i>';
          c.appendChild(l1); c.appendChild(b1); c.appendChild(l2); c.appendChild(b2);
          var row = document.createElement("div"); row.style.display = "flex"; row.style.gap = "8px"; row.style.flexWrap = "wrap"; row.style.marginTop = "8px";
          [["text","Text","alt"],["chat","Chat (1 hr)",""],["hang","Hang Out (§20)",""],["flirt","Flirt (1 hr)","pink"],["date","Go on Date (§40)","pink"],["propose","Propose","pink"]].forEach(function(t){
            var b = document.createElement("button");
            b.className = "btn small" + (t[2] ? " " + t[2] : "");
            b.textContent = t[1];
            b.disabled = S.sleeping || (t[0] === "propose" && !!S.partner);
            b.addEventListener("click", function(){ if(!S.sleeping && !over) personAction(p, t[0]); });
            row.appendChild(b);
          });
          c.appendChild(row);
          el.appendChild(c);
        });
      }
      function renderFamily(){
        var el = $("familyPane"); el.innerHTML = "";
        var card = document.createElement("div"); card.className = "card";
        if(S.partner){
          card.innerHTML = "<h3>The " + esc(S.name.split(" ").slice(-1)[0]) + " Household</h3><p>Married to <b>" + esc(S.partner) + "</b>. Household size: " + householdSize() + ". Your partner chips in toward the bills, keeps you company, and has strong opinions about the garden.</p>";
          var bb = document.createElement("button"); bb.className = "btn pink"; bb.textContent = "Have a Baby" + (S.gear.crib ? "" : " (needs Crib — Build & Buy)");
          bb.disabled = S.sleeping;
          bb.addEventListener("click", function(){ if(!S.sleeping && !over) haveBaby(); });
          card.appendChild(bb);
        } else if(S.engaged){
          card.innerHTML = "<h3>Engaged to " + esc(S.engaged) + "!</h3><p>The ring is on, the group chat lost its mind, and the garden is booked. Say the vows to move in together and grow the household.</p>";
          var mb = document.createElement("button"); mb.className = "btn pink"; mb.textContent = "Get Married (garden ceremony, 4 hrs)";
          mb.addEventListener("click", function(){ if(!over) marryPartner(); });
          card.appendChild(mb);
        } else {
          card.innerHTML = "<h3>Single &amp; Simming</h3><p>No partner yet. Build Friendship and Romance in the People tab — Flirt at Friendship 25+, date at Romance 30+, and propose at Romance 80 + Friendship 70. Marriage grows the household; kids need a Crib from Build &amp; Buy.</p>";
        }
        el.appendChild(card);
        if(!S.children.length){
          var nc = document.createElement("p"); nc.className = "hint";
          nc.textContent = "No children yet. When they arrive, they age through Baby → Toddler → Child → Teen → Young Adult, right here in the household — keep their Care bar up with feeding, play, teaching and hugs.";
          el.appendChild(nc);
        }
        S.children.forEach(function(ch){
          var cc = document.createElement("div"); cc.className = "card";
          cc.innerHTML = "<h3>" + esc(ch.name) + " <span class='badge'>" + stageDef(ch.stage).name + "</span></h3><p>Care " + Math.round(ch.care) + "/100 · " + (ch.ageDays + 1) + " day(s) into this stage" + (nextStage(ch.stage) ? " · ages up to " + stageDef(nextStage(ch.stage)).name + " soon" : "") + "</p>";
          var bar = document.createElement("div"); bar.className = "relbar"; bar.innerHTML = '<i style="width:' + ch.care + '%; background:var(--green)"></i>';
          cc.appendChild(bar);
          var row = document.createElement("div"); row.style.display = "flex"; row.style.gap = "8px"; row.style.flexWrap = "wrap"; row.style.marginTop = "8px";
          [["feed","Feed"],["play","Play (1 hr)"],["teach","Teach (2 hrs)"],["hug","Hug"]].forEach(function(t){
            var b = document.createElement("button");
            b.className = "btn small" + (t[0] === "hug" ? " pink" : "");
            b.textContent = t[1];
            b.disabled = S.sleeping;
            b.addEventListener("click", function(){ if(!S.sleeping && !over) childAction(ch, t[0]); });
            row.appendChild(b);
          });
          cc.appendChild(row);
          el.appendChild(cc);
        });
        var legacy = document.createElement("div"); legacy.className = "card";
        legacy.innerHTML = "<h3>Family Plaque</h3><p>Life stage: <b>" + stageDef(S.stage).name + "</b> · Day " + S.day + " of the story · " + S.children.length + " child(ren) · " + fmt(S.totalEarned) + " lifetime earnings · " + S.paintingsSold + " paintings sold · " + S.booksWritten + " royalty checks. When the Elder stage ends, this plaque becomes the legacy screen.</p>";
        el.appendChild(legacy);
      }
      function renderShop(){
        var el = $("shopList"); el.innerHTML = "";
        ROOMS.forEach(function(r){
          var head = document.createElement("h3");
          head.textContent = r.name; head.style.margin = "14px 0 8px"; head.style.fontWeight = "900";
          el.appendChild(head);
          SHOP.filter(function(it){ return it.room === r.key; }).forEach(function(it){
            var c = document.createElement("div"); c.className = "card";
            var owned = !!S.gear[it.key];
            var locked = it.needs && !S.gear[it.needs];
            c.innerHTML = "<div class='row'><div><h3>" + it.name + "</h3><p>" + it.desc + "</p></div><span class='pay'>" + (owned ? "Owned" : fmt(it.price)) + "</span></div>";
            if(!owned){
              var b = document.createElement("button"); b.className = "btn small";
              b.textContent = locked ? "Needs " + shopItem(it.needs).name + " first" : "Buy — " + fmt(it.price);
              b.disabled = locked || S.money < it.price;
              b.addEventListener("click", function(){ buyItem(it); });
              c.appendChild(b);
            }
            el.appendChild(c);
          });
        });
      }
      function renderGoals(){
        renderHouseholdGoals();
        var el = $("goalsList"); el.innerHTML = "";
        var list = goals();
        var doneCount = list.filter(function(g){ return g.done; }).length;
        var head = document.createElement("p"); head.className = "hint"; head.style.marginBottom = "6px";
        head.textContent = doneCount + " of 7 goals complete — finish any 4 to win. Aspiration: " + ASPIRATIONS[S.aspiration].name + " · Traits: " + (S.traits.length ? S.traits.map(traitName).join(", ") : "none") + ".";
        el.appendChild(head);
        list.forEach(function(g){
          var d = document.createElement("div"); d.className = "goal" + (g.done ? " done" : "");
          d.innerHTML = '<div class="box">' + (g.done ? "✓" : "") + '</div><div><b>' + g.name + '</b><p>' + g.desc + " — " + g.prog + "</p></div>";
          el.appendChild(d);
        });
        $("sharePreview").textContent = storyText();
      }
      function storyText(){
        if(!S) return "";
        var job = S.career ? careerDef(S.career.id).titles[S.career.level - 1] + " (career Lv " + S.career.level + ")" : "unemployed";
        return S.name + " — " + stageDef(S.stage).name + ", Day " + S.day + " · " + job + " · " + fmtF(S.followers) + " followers · " + fmt(S.totalEarned) + " lifetime earnings · " + (S.partner ? "married to " + S.partner : "single") + (S.children.length ? " · " + S.children.length + (S.children.length === 1 ? " kid" : " kids") : "") + " · Daily Streak day " + (S.streak || 1) + ". Living the 2026 life in Today's Era — a Dahle Games™ life sim.";
      }

      /* ================= HOUSEHOLD OF THE DAY · GOALS TRACKER · SHARE ================= */
      function daySeed(){
        var d = new Date();
        return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
      }
      function householdMembers(src){
        var members = [{ name:src.name, role:stageDef(src.stage || "youngadult").name + " · " + (ASPIRATIONS[src.aspiration] ? ASPIRATIONS[src.aspiration].name : "Sim") }];
        if(src.partner) members.push({ name:src.partner, role:"Spouse · keeps the household running" });
        (src.children || []).forEach(function(c){ members.push({ name:c.name, role:stageDef(c.stage).name + " · Care " + Math.round(c.care) + "/100" }); });
        return members;
      }
      function renderSpotlight(){
        var el = $("spotlightBox");
        if(!el || !S) return;
        var members = householdMembers(S);
        var m = members[daySeed() % members.length];
        var last = S.name.split(" ").slice(-1)[0];
        el.innerHTML = '<div class="spot-name">The ' + esc(last) + ' Household</div>'
          + '<p class="hint" style="margin:0 0 6px;">Today\\'s spotlight: <b>' + esc(m.name) + '</b> — ' + esc(m.role) + '. The spotlight rotates through your household every day — come back tomorrow to see who\\'s up next.</p>'
          + '<p class="hint" style="margin:0 0 10px;">Day ' + S.day + ' · ' + fmt(S.money) + ' in the bank · Net worth ' + fmt(netWorth()) + ' · ' + fmtF(S.followers) + ' followers · Daily Streak ' + (S.streak || 1) + 'd</p>';
        var sb = document.createElement("button");
        sb.className = "btn alt small"; sb.textContent = "Share My Household";
        sb.addEventListener("click", shareHousehold);
        el.appendChild(sb);
      }
      function householdGoals(){
        var careerPct = 0, careerTxt = "No career yet — pick one in the Career tab. Goal: top of the ladder (Lv 10).";
        if(S.career){
          var c = careerDef(S.career.id);
          careerPct = S.career.level * 10;
          careerTxt = c.name + " · " + c.titles[S.career.level - 1] + " · Level " + S.career.level + " of 10 — goal: top of the ladder.";
        }
        var famPts = 0, famBits = [];
        if(S.partner){ famPts += 40; famBits.push("married to " + S.partner); }
        else if(S.engaged){ famPts += 25; famBits.push("engaged to " + S.engaged); }
        else famBits.push("still single");
        if(S.children.length){ famPts += 30; famBits.push(S.children.length + (S.children.length === 1 ? " child" : " children")); }
        if(S.children.some(function(ch){ return ["teen","youngadult","adult","elder"].indexOf(ch.stage) >= 0; })){ famPts += 30; famBits.push("a teen raised"); }
        return [
          { name:"Career Goal", pct:careerPct, sub:careerTxt, color:"var(--teal)" },
          { name:"Family Goal", pct:Math.min(100, famPts), sub:famBits.join(" · ") + " — goal: married, with a child raised to Teen.", color:"var(--pink)" },
          { name:"Wealth Goal", pct:Math.min(100, Math.round(netWorth() / 100)), sub:fmt(netWorth()) + " net worth — goal: §10,000.", color:"var(--green)" }
        ];
      }
      function renderHouseholdGoals(){
        var el = $("householdGoals");
        if(!el || !S) return;
        el.innerHTML = "";
        var card = document.createElement("div"); card.className = "card";
        card.innerHTML = "<h3>Household Goals Tracker</h3><p>Career, family and wealth progress for the " + esc(S.name.split(" ").slice(-1)[0]) + " household — updated live as you play.</p>";
        householdGoals().forEach(function(g){
          var row = document.createElement("div"); row.className = "gtrack";
          row.innerHTML = '<div class="gt-head"><span>' + g.name + '</span><span>' + g.pct + '%</span></div><div class="bar" style="margin:5px 0 4px;"><i style="width:' + g.pct + '%; background:' + g.color + '"></i></div><div class="gt-sub">' + esc(g.sub) + '</div>';
          card.appendChild(row);
        });
        el.appendChild(card);
      }
      function householdShareText(){
        var last = S.name.split(" ").slice(-1)[0];
        var job = S.career ? careerDef(S.career.id).titles[S.career.level - 1] + " (career Lv " + S.career.level + ")" : "between jobs";
        var gs = householdGoals();
        return "The " + last + " Household — The Sims: Today's Era\\n"
          + S.name + " · " + stageDef(S.stage).name + " · Day " + S.day + " · Household of " + householdSize()
          + (S.partner ? " · married to " + S.partner : "")
          + (S.children.length ? " · " + S.children.length + (S.children.length === 1 ? " kid" : " kids") : "")
          + "\\nCareer: " + job + " · Net worth " + fmt(netWorth()) + " · " + fmtF(S.followers) + " followers"
          + "\\nGoals — Career " + gs[0].pct + "% · Family " + gs[1].pct + "% · Wealth " + gs[2].pct + "%"
          + "\\nPlaying Today's Era, a Dahle Games™ life sim.";
      }
      function copyText(txt, okMsg){
        function done(){ toast(okMsg); }
        function fallback(){
          var ta = document.createElement("textarea");
          ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try{ document.execCommand("copy"); done(); }
          catch(e){ toast("Copy blocked by the browser — your household card is in the Goals tab story line."); }
          document.body.removeChild(ta);
        }
        if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done, fallback); }
        else fallback();
      }
      function shareHousehold(){
        if(!S) return;
        var txt = householdShareText();
        if(navigator.share){
          navigator.share({ title:"My Household — The Sims: Today's Era", text:txt }).catch(function(){});
        } else {
          copyText(txt, "Household card copied — paste it anywhere!");
        }
      }

      /* ================= DAHLE APP FAMILY ================= */
      var FAMILY_GROUPS = [
        { name:"Business Tools", apps:[
          ["Before &amp; After Photo Maker™","before-after-trade-photo-maker"],
          ["BidBoard™","bidboard"],
          ["Booked Solid™","booked-solid-booking-reminders"],
          ["Contractor Job Board — Houston","contractor-job-board-houston"],
          ["CrewChat™","crewchat"],
          ["Dahle Job Cam™","dahle-job-cam"],
          ["Instant Quote™","instant-quote-contractor-quotes-invoices"],
          ["Lead Generator™","lead-generator"],
          ["PoolPro Manager™","poolpro-manager"],
          ["Price Book Pro™","price-book-pro-what-should-i-charge"],
          ["QuoteCam™","quotecam"],
          ["Review Rocket™","review-rocket-automatic-review-requests"],
          ["Shirt Order™","shirt-order"]
        ]},
        { name:"Games", apps:[
          ["A.E. Life Simulator™","a-e-artificial-emotions-life-simulator-2"],
          ["BoltPop™","boltpop"],
          ["CrateStack™","cratestack"],
          ["Creeper Kart™","creeper-kart-tool-edition"],
          ["Dahle Arcade™","dahle-arcade-all-my-games"],
          ["Dahle Valley™","dahle-valley"],
          ["DahleDash™","dahledash"],
          ["Dragon Ball Z vs Sonic","dragon-ball-z-vs-sonic-clash-of-speed-power"],
          ["DynoRun™","dynorun"],
          ["Engine Removal™","engine-removal-step-by-step-mechanic-game"],
          ["Five Nights at the Shop™","five-nights-at-the-shop"],
          ["GearMatch™","gearmatch"],
          ["God of Torque™","god-of-torque"],
          ["Grand Tool Auto: Houston™","grand-tool-auto-houston"],
          ["HighwayHaul™","highwayhaul"],
          ["Legend of the Master Wrench™","legend-of-the-master-wrench"],
          ["Mall Tycoon™","mall-tycoon"],
          ["PartsHunt™","partshunt"],
          ["Puff Puff Pass™","puff-puff-pass-the-rotation-game"],
          ["Red Wrench Redemption™","red-wrench-redemption"],
          ["The Torque Ring™","the-torque-ring"],
          ["The Wrencher™","the-wrencher"],
          ["Tool Chest Domination™","tool-chest-domination"],
          ["Tool Kombat™","tool-kombat"],
          ["Tool Snap™","tool-snap-tool-hunter-camera-game"],
          ["Tool Warriors™","tool-warriors-dynasty-of-the-shop"],
          ["ToolBox Tycoon™","toolbox-tycoon"],
          ["Toolcraft™","toolcraft"],
          ["ToolCraft Evolve™","toolcraft-evolve-starcraft-tool-edition"],
          ["Toolémon™","toolemon-tool-edition"],
          ["Tooltris™","tooltris"],
          ["TorqueMerge™","torquemerge"],
          ["TowSnake™","towsnake"],
          ["WrenchWord Daily™","wrenchword-daily"]
        ]},
        { name:"Kids & Learning", apps:[
          ["Kids Learning Adventure™","kids-learning-adventure"],
          ["Kids Tool Learning™","kids-tool-learning-app"],
          ["Reading Adventure Game™","reading-adventure-game"],
          ["Robot Lab™","robot-lab-build-race-bridge"],
          ["Scary Maze (Kids)™","scary-maze-tool-edition-kids"],
          ["Tool Kids Arcade™","tool-kids-arcade-top-5-tool-editions"],
          ["ToolMaster Academy™","toolmaster-academy"]
        ]},
        { name:"Video & Social", apps:[
          ["BlooperTube™","bloopertube"],
          ["DahleTube™","dahletube"],
          ["Neighborhood Video Marketplace™","neighborhood-video-marketplace-houston"],
          ["ShopGram™","shopgram"],
          ["TorqueTunes™","torquetunes"],
          ["WrenchReels™","wrenchreels"]
        ]},
        { name:"Everyday Tools", apps:[
          ["Easy Trader™","easy-trader-app"],
          ["FindMyThing™","family-locator-stickers"],
          ["Free Money Finder™","free-money-finder"],
          ["YouMaintain™","maintenance-app"],
          ["NearYou™","nearyou-2"],
          ["Three Apps in One™","three-apps-in-one"]
        ]}
      ];
      function familyHTML(){
        var h = '<div class="fam-head"><h2>Dahle App Family™</h2><p>Every other app in the family, one tap away — built by Dahle Mechanics™ and Dahle Games™. Your Sim\\'s life stays right here; the rest of the family is next door.</p></div>';
        h += '<a class="fam-hub" href="../dahle-promo-hub/"><b>See all apps in one place — Dahle Promo Hub</b><span>Open the hub →</span></a>';
        h += '<div class="house-ad"><span class="house-ad-label">AD · Dahle App Family™</span><a class="house-ad-link" href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="sponsored noopener noreferrer">Shop on Amazon — gear picks for your real-life household</a><span class="house-ad-disc">Affiliate disclosure: as an Amazon Associate, Dahle Mechanics™ earns from qualifying purchases made through this link — you pay the same price.</span></div>';
        FAMILY_GROUPS.forEach(function(g){
          h += '<h3 class="fam-group">' + g.name + '</h3><div class="fam-grid">';
          g.apps.forEach(function(a){ h += '<a class="fam-app" href="../' + a[1] + '/">' + a[0] + '</a>'; });
          h += '</div>';
        });
        return h;
      }
      function renderAppFamily(){
        var html = '<div class="family-section">' + familyHTML() + '</div>';
        var home = $("familyHome"); if(home) home.innerHTML = html;
        var game = $("familyGame"); if(game) game.innerHTML = html;
      }
      renderAppFamily();

      /* Home-screen Household of the Day (from the saved life, if any) */
      (function(){
        var sv = loadSave();
        var box = $("homeSpot");
        if(!sv || !sv.name || !box) return;
        var members = householdMembers(sv);
        var m = members[daySeed() % members.length];
        var worth = sv.money || 0;
        SHOP.forEach(function(it){ if(sv.gear && sv.gear[it.key]) worth += it.price; });
        var size = 1 + (sv.partner ? 1 : 0) + (sv.children ? sv.children.length : 0);
        box.innerHTML = '<div class="spot-card"><h2>Household of the Day</h2>'
          + '<div class="spot-name">The ' + esc(sv.name.split(" ").slice(-1)[0]) + ' Household</div>'
          + '<p class="hint" style="margin:0 0 6px;">Today\\'s spotlight: <b>' + esc(m.name) + '</b> — ' + esc(m.role) + '. A new member takes the spotlight every day.</p>'
          + '<p class="hint" style="margin:0;">Day ' + (sv.day || 1) + ' · Household of ' + size + ' · Net worth ' + fmt(worth) + ' · ' + fmtF(sv.followers || 0) + ' followers · Daily Streak ' + (sv.streak || 1) + 'd — hit Continue above to jump back in.</p></div>';
      })();

      /* ================= CONTROLS ================= */
      function setSpeedUI(){
        [0,1,3].forEach(function(v){ $("spd" + v).classList.toggle("sel", speed === v); });
      }
      $("spd0").addEventListener("click", function(){ speed = 0; setSpeedUI(); });
      $("spd1").addEventListener("click", function(){ speed = 1; setSpeedUI(); });
      $("spd3").addEventListener("click", function(){ speed = 3; setSpeedUI(); });
      $("wakeBtn").addEventListener("click", function(){ wakeUp(true); });
      $("keepPlayingBtn").addEventListener("click", function(){ $("winOverlay").classList.remove("on"); });
      $("restartBtn").addEventListener("click", function(){
        $("overOverlay").classList.remove("on");
        $("gameScreen").style.display = "none";
        $("createScreen").style.display = "block";
        $("continueBox").classList.remove("on");
        clearSave();
        if(timer) clearInterval(timer);
        S = null; over = false;
        window.scrollTo(0,0);
      });
      $("startBtn").addEventListener("click", startLife);

      /* Continue a saved life */
      (function(){
        var sv = loadSave();
        if(sv && sv.name){
          $("continueText").textContent = sv.name + " · " + (sv.stage ? stageDef(sv.stage).name : "Young Adult") + " · Day " + (sv.day || 1) + " · " + fmt(sv.money || 0) + " · " + fmtF(sv.followers || 0) + " followers · Daily Streak day " + (sv.streak || 1) + ". Pick up right where you left off — or create a new Sim below to start over.";
          $("continueBox").classList.add("on");
          $("continueBtn").addEventListener("click", continueLife);
        }
      })();

      /* Share your story (copies a text summary — paste it anywhere) */
      $("shareBtn").addEventListener("click", function(){
        if(!S) return;
        var txt = storyText();
        function done(){ toast("Story copied — paste it anywhere!"); }
        function fallback(){
          var ta = document.createElement("textarea");
          ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try{ document.execCommand("copy"); done(); }
          catch(e){ toast("Copy blocked by the browser — long-press the story text above to copy it."); }
          document.body.removeChild(ta);
        }
        if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done, fallback); }
        else fallback();
      });

      /* Start a new life (two-tap confirm, erases the save) */
      var nlArmed = false;
      $("newLifeBtn").addEventListener("click", function(){
        var b = $("newLifeBtn");
        if(!nlArmed){
          nlArmed = true;
          b.textContent = "Tap again to erase & restart";
          setTimeout(function(){ nlArmed = false; b.textContent = "Start a New Life"; }, 3200);
          return;
        }
        clearSave();
        if(timer) clearInterval(timer);
        S = null; over = false;
        $("gameScreen").style.display = "none";
        $("createScreen").style.display = "block";
        $("continueBox").classList.remove("on");
        b.textContent = "Start a New Life";
        window.scrollTo(0,0);
      });
      document.querySelectorAll(".tabs button").forEach(function(b){
        b.addEventListener("click", function(){
          document.querySelectorAll(".tabs button").forEach(function(x){ x.classList.remove("sel"); });
          b.classList.add("sel");
          document.querySelectorAll(".tabpage").forEach(function(p){ p.classList.remove("on"); });
          $("tab-" + b.getAttribute("data-tab")).classList.add("on");
        });
      });
    </script>
  </body>
</html>
`;var Tp="the-sims-today-s-era-visitor-id",Mp="the-sims-today-s-era-install-counted",kp="todays-era-owner-stats",Ap=`<script>(function(){var taps=[];function hit(e){var t=e.target;if(!t||!t.closest)return;if(!t.closest(".create-card h1, .topbar .who"))return;var now=Date.now();taps=taps.filter(function(x){return now-x<900;});taps.push(now);if(taps.length>=3){taps=[];try{parent.postMessage({type:"${kp}"},"*");}catch(err){}}}document.addEventListener("click",hit,true);})();</script>`,k0=qr.includes("</body>")?qr.replace("</body>",`${Ap}</body>`):qr+Ap;function C0(e){if(e<60)return`${e}s`;let t=Math.floor(e/60),n=e%60;return n?`${t}m ${n}s`:`${t}m`}function Cp(){let[e,t]=ft(()=>typeof window<"u"&&window.location.hash==="#owner-stats");return Ae(()=>{let a=null,i=0,l=document.visibilityState==="visible"?Date.now():null,r=()=>Math.floor(i+(l!=null?(Date.now()-l)/1000:0)),o=()=>{if(!a)return;La.audienceHeartbeat({sessionId:a,seconds:r()}).catch(()=>{})},s;try{let b=localStorage.getItem(Tp);if(b)s=b;else s=crypto.randomUUID(),localStorage.setItem(Tp,s)}catch{s=crypto.randomUUID()}La.startAudienceSession({visitorId:s}).then((b)=>{a=b.sessionId}).catch(()=>{});let u=window.setInterval(o,15000),h=()=>{if(document.visibilityState==="hidden"){if(o(),l!=null)i+=(Date.now()-l)/1000,l=null}else if(l==null)l=Date.now()},g=()=>o();document.addEventListener("visibilitychange",h),window.addEventListener("pagehide",g);let d=()=>{try{if(localStorage.getItem(Mp))return;localStorage.setItem(Mp,"1")}catch{return}La.recordInstall({}).catch(()=>{})},p=()=>d();window.addEventListener("appinstalled",p);try{let b=navigator;if(window.matchMedia("(display-mode: standalone)").matches||b.standalone===!0)d()}catch{}return()=>{window.clearInterval(u),document.removeEventListener("visibilitychange",h),window.removeEventListener("pagehide",g),window.removeEventListener("appinstalled",p)}},[]),Ae(()=>{let a=()=>{if(window.location.hash==="#owner-stats")t(!0)},i=(l)=>{if(l.data?.type===kp)t(!0)};return window.addEventListener("hashchange",a),window.addEventListener("message",i),()=>{window.removeEventListener("hashchange",a),window.removeEventListener("message",i)}},[]),Ue("div",{className:"h-dvh w-full bg-[var(--bg)]",children:[L("iframe",{title:"The Sims — Today's Era",srcDoc:k0,className:"block h-full w-full border-0"}),e&&L(O0,{onClose:()=>{if(t(!1),window.location.hash==="#owner-stats")window.history.replaceState(null,"",window.location.pathname+window.location.search)}})]})}function O0({onClose:e}){let t=dn(),n=lo({queryKey:["audienceStats"],queryFn:()=>La.getAudienceStats({})}),[a,i]=ft(!1),l=eo(null),r=ro({mutationFn:async()=>await La.resetAudienceStats({}),onError:()=>{},onSettled:()=>{i(!1),t.invalidateQueries({queryKey:["audienceStats"]})}});Ae(()=>()=>{if(l.current!=null)window.clearTimeout(l.current)},[]);let o=()=>{if(!a){i(!0),l.current=window.setTimeout(()=>i(!1),4000);return}if(l.current!=null)window.clearTimeout(l.current);r.mutate()},s=[{label:"Today",stats:n.data?.today},{label:"Yesterday",stats:n.data?.yesterday},{label:"Last 7 days",stats:n.data?.last7Days},{label:"All time",stats:n.data?.allTime}];return L("div",{className:"fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center",role:"dialog","aria-modal":"true","aria-label":"Owner stats",children:Ue("div",{className:"max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe text-[var(--text)] shadow-xl sm:rounded-3xl",children:[Ue("div",{className:"mb-1 flex items-start justify-between gap-4",children:[L("h2",{className:"text-xl font-black",children:"Owner stats"}),L("button",{type:"button",onClick:e,"aria-label":"Close owner stats",className:"rounded-full bg-[var(--surface-alt)] px-3 py-1 text-sm font-bold text-[var(--dim)]",children:"✕"})]}),L("p",{className:"mb-4 text-sm font-semibold text-[var(--dim)]",children:"Who's playing The Sims — Today's Era, counted on the server."}),n.isPending&&L("p",{className:"py-6 text-center font-bold text-[var(--dim)]",children:"Loading…"}),n.error&&Ue("p",{className:"py-6 text-center font-bold text-[var(--danger)]",children:["Couldn't load stats."," ",L("button",{type:"button",className:"underline",onClick:()=>n.refetch(),children:"Try again"})]}),n.data&&L("div",{className:"flex flex-col gap-3",children:s.map(({label:u,stats:h})=>Ue("section",{className:"rounded-2xl bg-[var(--surface-alt)] p-4",children:[L("h3",{className:"mb-2 text-sm font-black tracking-wide text-[var(--accent)] uppercase",children:u}),Ue("dl",{className:"grid grid-cols-4 gap-2 text-center",children:[Ue("div",{children:[L("dt",{className:"text-[11px] font-bold text-[var(--dim)] uppercase",children:"Visitors"}),L("dd",{className:"text-lg font-black",children:h?.visitors??0})]}),Ue("div",{children:[L("dt",{className:"text-[11px] font-bold text-[var(--dim)] uppercase",children:"Visits"}),L("dd",{className:"text-lg font-black",children:h?.visits??0})]}),Ue("div",{children:[L("dt",{className:"text-[11px] font-bold text-[var(--dim)] uppercase",children:"Installs"}),L("dd",{className:"text-lg font-black",children:h?.installs??0})]}),Ue("div",{children:[L("dt",{className:"text-[11px] font-bold text-[var(--dim)] uppercase",children:"Avg session"}),L("dd",{className:"text-lg font-black",children:C0(h?.avgSessionSeconds??0)})]})]})]},u))}),L("p",{className:"mt-4 text-xs leading-relaxed font-semibold text-[var(--dim)]",children:"Installs = people who installed this web app (PWA). Store download counts will come from Microsoft Partner Center once the app is listed there."}),L("button",{type:"button",onClick:o,disabled:r.isPending,className:`mt-4 w-full rounded-2xl px-4 py-3 font-black ${a?"bg-[var(--danger)] text-white":"bg-[var(--surface-alt)] text-[var(--danger)]"}`,children:r.isPending?"Resetting…":a?"Tap again to confirm reset":"Reset stats"})]})})}var Op=document.querySelector("[data-generated-space-root]");if(!Op)throw Error("missing generated space root element");Pu(Op).render(L(Pr,{children:L(ao,{client:ve,children:L("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:L(Cp,{})})})}));
