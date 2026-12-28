var _m=Object.defineProperty;var Rm=(e,t,a)=>{for(var n in t)_m(e,n,{get:t[n],set:a[n],enumerable:!0,configurable:!0})};var pa={};Rm(pa,{unstable_now:()=>Ie,unstable_IdlePriority:()=>fi,unstable_ImmediatePriority:()=>pi,unstable_LowPriority:()=>hi,unstable_NormalPriority:()=>ha,unstable_Profiling:()=>hd,unstable_UserBlockingPriority:()=>mi,unstable_cancelCallback:()=>yi,unstable_forceFrameRate:()=>md,unstable_getCurrentPriorityLevel:()=>bi,unstable_next:()=>yd,unstable_requestPaint:()=>vi,unstable_runWithPriority:()=>bd,unstable_scheduleCallback:()=>ma,unstable_shouldYield:()=>gi,unstable_wrapCallback:()=>vd},{unstable_now:(Y2)=>Ie=Y2,unstable_IdlePriority:(Y2)=>fi=Y2,unstable_ImmediatePriority:(Y2)=>pi=Y2,unstable_LowPriority:(Y2)=>hi=Y2,unstable_NormalPriority:(Y2)=>ha=Y2,unstable_Profiling:(Y2)=>hd=Y2,unstable_UserBlockingPriority:(Y2)=>mi=Y2,unstable_cancelCallback:(Y2)=>yi=Y2,unstable_forceFrameRate:(Y2)=>md=Y2,unstable_getCurrentPriorityLevel:(Y2)=>bi=Y2,unstable_next:(Y2)=>yd=Y2,unstable_requestPaint:(Y2)=>vi=Y2,unstable_runWithPriority:(Y2)=>bd=Y2,unstable_scheduleCallback:(Y2)=>ma=Y2,unstable_shouldYield:(Y2)=>gi=Y2,unstable_wrapCallback:(Y2)=>vd=Y2});var Ne=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var Hm=class extends Ne{#e;#t;#a;constructor(){super();this.#a=(e)=>{if(typeof window<"u"&&window.addEventListener){let t=()=>e();return window.addEventListener("visibilitychange",t,!1),()=>{window.removeEventListener("visibilitychange",t)}}return}}onSubscribe(){if(!this.#t)this.setEventListener(this.#a)}onUnsubscribe(){if(!this.hasListeners())this.#t?.(),this.#t=void 0}setEventListener(e){this.#a=e,this.#t?.(),this.#t=e((t)=>{if(typeof t==="boolean")this.setFocused(t);else this.onFocus()})}setFocused(e){if(this.#e!==e)this.#e=e,this.onFocus()}onFocus(){let e=this.isFocused();this.listeners.forEach((t)=>{t(e)})}isFocused(){if(typeof this.#e==="boolean")return this.#e;return globalThis.document?.visibilityState!=="hidden"}},qa=new Hm;var Lm={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:(e)=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:(e)=>clearInterval(e)},Nm=class{#e=Lm;#t=!1;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}},at=new Nm;function tc(e){setTimeout(e,0)}var Gs=typeof window>"u"||"Deno"in globalThis;function F(){}function lc(e,t){return typeof e==="function"?e(t):e}function jn(e){return typeof e==="number"&&e>=0&&e!==1/0}function Wl(e,t){return Math.max(e+(t||0)-Date.now(),0)}function We(e,t){return typeof e==="function"?e(t):e}function be(e,t){return typeof e==="function"?e(t):e}function Il(e,t){let{type:a="all",exact:n,fetchStatus:l,predicate:i,queryKey:s,stale:o}=e;if(s){if(n){if(t.queryHash!==Bn(s,t.options))return!1}else if(!ra(t.queryKey,s))return!1}if(a!=="all"){let r=t.isActive();if(a==="active"&&!r)return!1;if(a==="inactive"&&r)return!1}if(typeof o==="boolean"&&t.isStale()!==o)return!1;if(l&&l!==t.state.fetchStatus)return!1;if(i&&!i(t))return!1;return!0}function Pl(e,t){let{exact:a,status:n,predicate:l,mutationKey:i}=e;if(i){if(!t.options.mutationKey)return!1;if(a){if(nt(t.options.mutationKey)!==nt(i))return!1}else if(!ra(t.options.mutationKey,i))return!1}if(n&&t.state.status!==n)return!1;if(l&&!l(t))return!1;return!0}function Bn(e,t){return(t?.queryKeyHashFn||nt)(e)}function nt(e){return JSON.stringify(e,(t,a)=>Ys(a)?Object.keys(a).sort().reduce((n,l)=>(n[l]=a[l],n),{}):a)}function ra(e,t){if(e===t)return!0;if(typeof e!==typeof t)return!1;if(e&&t&&typeof e==="object"&&typeof t==="object")return Object.keys(t).every((a)=>ra(e[a],t[a]));return!1}var jm=Object.prototype.hasOwnProperty;function Xs(e,t,a=0){if(e===t)return e;if(a>500)return t;let n=ac(e)&&ac(t);if(!n&&!(Ys(e)&&Ys(t)))return t;let i=(n?e:Object.keys(e)).length,s=n?t:Object.keys(t),o=s.length,r=n?Array(o):{},u=0;for(let f=0;f<o;f++){let y=n?f:s[f],p=e[y],m=t[y];if(p===m){if(r[y]=p,n?f<i:jm.call(e,y))u++;continue}if(p===null||m===null||typeof p!=="object"||typeof m!=="object"){r[y]=m;continue}let g=Xs(p,m,a+1);if(r[y]=g,g===p)u++}return i===o&&u===i?e:r}function Ua(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(let a in e)if(e[a]!==t[a])return!1;return!0}function ac(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function Ys(e){if(!nc(e))return!1;let t=e.constructor;if(t===void 0)return!0;let a=t.prototype;if(!nc(a))return!1;if(!a.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(e)!==Object.prototype)return!1;return!0}function nc(e){return Object.prototype.toString.call(e)==="[object Object]"}function ic(e){return new Promise((t)=>{at.setTimeout(t,e)})}function qn(e,t,a){if(typeof a.structuralSharing==="function")return a.structuralSharing(e,t);else if(a.structuralSharing!==!1)return Xs(e,t);return t}function sc(e,t,a=0){let n=[...e,t];return a&&n.length>a?n.slice(1):n}function oc(e,t,a=0){let n=[t,...e];return a&&n.length>a?n.slice(0,-1):n}var Qa=Symbol();function $l(e,t){if(!e.queryFn&&t?.initialPromise)return()=>t.initialPromise;if(!e.queryFn||e.queryFn===Qa)return()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));return e.queryFn}function Ya(e,t){if(typeof e==="function")return e(...t);return!!e}function rc(e,t,a){let n=!1,l;return Object.defineProperty(e,"signal",{enumerable:!0,get:()=>{if(l??=t(),n)return l;if(n=!0,l.aborted)a();else l.addEventListener("abort",a,{once:!0});return l}}),e}var lt=(()=>{let e=()=>Gs;return{isServer(){return e()},setIsServer(t){e=t}}})();function Un(){let e,t,a=new Promise((l,i)=>{e=l,t=i});a.status="pending",a.catch(()=>{});function n(l){Object.assign(a,l),delete a.resolve,delete a.reject}return a.resolve=(l)=>{n({status:"fulfilled",value:l}),e(l)},a.reject=(l)=>{n({status:"rejected",reason:l}),t(l)},a}var uc=tc;function Bm(){let e=[],t=0,a=(o)=>{o()},n=(o)=>{o()},l=uc,i=(o)=>{if(t)e.push(o);else l(()=>{a(o)})},s=()=>{let o=e;if(e=[],o.length)l(()=>{n(()=>{o.forEach((r)=>{a(r)})})})};return{batch:(o)=>{let r;t++;try{r=o()}finally{if(t--,!t)s()}return r},batchCalls:(o)=>(...r)=>{i(()=>{o(...r)})},schedule:i,setNotifyFunction:(o)=>{a=o},setBatchNotifyFunction:(o)=>{n=o},setScheduler:(o)=>{l=o}}}var j=Bm();var qm=class extends Ne{#e=!0;#t;#a;constructor(){super();this.#a=(e)=>{if(typeof window<"u"&&window.addEventListener){let t=()=>e(!0),a=()=>e(!1);return window.addEventListener("online",t,!1),window.addEventListener("offline",a,!1),()=>{window.removeEventListener("online",t),window.removeEventListener("offline",a)}}return}}onSubscribe(){if(!this.#t)this.setEventListener(this.#a)}onUnsubscribe(){if(!this.hasListeners())this.#t?.(),this.#t=void 0}setEventListener(e){this.#a=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){if(this.#e!==e)this.#e=e,this.listeners.forEach((a)=>{a(e)})}isOnline(){return this.#e}},Ga=new qm;function Um(e){return Math.min(1000*2**e,30000)}function Vs(e){return(e??"online")==="online"?Ga.isOnline():!0}var ei=class extends Error{constructor(e){super("CancelledError");this.revert=e?.revert,this.silent=e?.silent}};function ti(e){let t=!1,a=0,n,l=Un(),i=()=>l.status!=="pending",s=(S)=>{if(!i()){let C=new ei(S);p(C),e.onCancel?.(C)}},o=()=>{t=!0},r=()=>{t=!1},u=()=>qa.isFocused()&&(e.networkMode==="always"||Ga.isOnline())&&e.canRun(),f=()=>Vs(e.networkMode)&&e.canRun(),y=(S)=>{if(!i())n?.(),l.resolve(S)},p=(S)=>{if(!i())n?.(),l.reject(S)},m=()=>new Promise((S)=>{n=(C)=>{if(i()||u())S(C)},e.onPause?.()}).then(()=>{if(n=void 0,!i())e.onContinue?.()}),g=()=>{if(i())return;let S,C=a===0?e.initialPromise:void 0;try{S=C??e.fn()}catch(d){S=Promise.reject(d)}Promise.resolve(S).then(y).catch((d)=>{if(i())return;let c=e.retry??(lt.isServer()?0:3),h=e.retryDelay??Um,b=typeof h==="function"?h(a,d):h,w=c===!0||typeof c==="number"&&a<c||typeof c==="function"&&c(a,d);if(t||!w){p(d);return}a++,e.onFail?.(a,d),ic(b).then(()=>u()?void 0:m()).then(()=>{if(t)p(d);else g()})})};return{promise:l,status:()=>l.status,cancel:s,continue:()=>(n?.(),l),cancelRetry:o,continueRetry:r,canStart:f,start:()=>{if(f())g();else m().then(g);return l}}}var ai=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),jn(this.gcTime))this.#e=at.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(lt.isServer()?1/0:300000))}clearGcTimeout(){if(this.#e!==void 0)at.clearTimeout(this.#e),this.#e=void 0}};function dc(e){return{onFetch:(t,a)=>{let n=t.options,l=t.fetchOptions?.meta?.fetchMore?.direction,i=t.state.data?.pages||[],s=t.state.data?.pageParams||[],o={pages:[],pageParams:[]},r=0,u=async()=>{let f=!1,y=(g)=>{rc(g,()=>t.signal,()=>f=!0)},p=$l(t.options,t.fetchOptions),m=async(g,S,C)=>{if(f)return Promise.reject(t.signal.reason);if(S==null&&g.pages.length)return Promise.resolve(g);let c=(()=>{let T={client:t.client,queryKey:t.queryKey,pageParam:S,direction:C?"backward":"forward",meta:t.options.meta};return y(T),T})(),h=await p(c),{maxPages:b}=t.options,w=C?oc:sc;return{pages:w(g.pages,h,b),pageParams:w(g.pageParams,S,b)}};if(l&&i.length){let g=l==="backward",S=g?Qm:cc,C={pages:i,pageParams:s},d=S(n,C);o=await m(C,d,g)}else{let g=e??i.length;do{let S=r===0?s[0]??n.initialPageParam:cc(n,o);if(r>0&&S==null)break;o=await m(o,S),r++}while(r<g)}return o};if(t.options.persister)t.fetchFn=()=>t.options.persister?.(u,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},a);else t.fetchFn=u}}}function cc(e,{pages:t,pageParams:a}){let n=t.length-1;return t.length>0?e.getNextPageParam(t[n],t,a[n],a):void 0}function Qm(e,{pages:t,pageParams:a}){return t.length>0?e.getPreviousPageParam?.(t[0],t,a[0],a):void 0}var hc=class extends ai{#e;#t;#a;#n;#i;#l;#o;#s;constructor(e){super();this.#s=!1,this.#o=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#n=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=pc(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#l?.promise}setOptions(e){if(this.options={...this.#o,...e},e?._type)this.#e=e._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let t=pc(this.options);if(t.data!==void 0)this.setState(fc(t.data,t.dataUpdatedAt)),this.#t=t}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#n.remove(this)}setData(e,t){let a=qn(this.state.data,e,this.options);return this.#r({data:a,type:"success",dataUpdatedAt:t?.updatedAt,manual:t?.manual}),a}setState(e){this.#r({type:"setState",state:e})}cancel(e){let t=this.#l?.promise;return this.#l?.cancel(e),t?t.then(F).catch(F):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((e)=>be(e.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===Qa||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((e)=>We(e.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((e)=>e.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){if(this.state.data===void 0)return!0;if(e==="static")return!1;if(this.state.isInvalidated)return!0;return!Wl(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find((t)=>t.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#l?.continue()}onOnline(){this.observers.find((t)=>t.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#l?.continue()}addObserver(e){if(!this.observers.includes(e))this.observers.push(e),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",query:this,observer:e})}removeObserver(e){if(this.observers.includes(e)){if(this.observers=this.observers.filter((t)=>t!==e),!this.observers.length){if(this.#l)if(this.#s||this.#c())this.#l.cancel({revert:!0});else this.#l.cancelRetry();this.scheduleGc()}this.#n.notify({type:"observerRemoved",query:this,observer:e})}}getObserversCount(){return this.observers.length}#c(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#r({type:"invalidate"})}async fetch(e,t){if(this.state.fetchStatus!=="idle"&&this.#l?.status()!=="rejected"){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#l)return this.#l.continueRetry(),this.#l.promise}if(e)this.setOptions(e);if(!this.options.queryFn){let r=this.observers.find((u)=>u.options.queryFn);if(r)this.setOptions(r.options)}let a=new AbortController,n=(r)=>{Object.defineProperty(r,"signal",{enumerable:!0,get:()=>(this.#s=!0,a.signal)})},l=()=>{let r=$l(this.options,t),f=(()=>{let y={client:this.#i,queryKey:this.queryKey,meta:this.meta};return n(y),y})();if(this.#s=!1,this.options.persister)return this.options.persister(r,f,this);return r(f)},s=(()=>{let r={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:l};return n(r),r})();if((this.#e==="infinite"?dc(this.options.pages):this.options.behavior)?.onFetch(s,this),this.#a=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==s.fetchOptions?.meta)this.#r({type:"fetch",meta:s.fetchOptions?.meta});this.#l=ti({initialPromise:t?.initialPromise,fn:s.fetchFn,onCancel:(r)=>{if(r instanceof ei&&r.revert)this.setState({...this.#a,fetchStatus:"idle"});a.abort()},onFail:(r,u)=>{this.#r({type:"failed",failureCount:r,error:u})},onPause:()=>{this.#r({type:"pause"})},onContinue:()=>{this.#r({type:"continue"})},retry:s.options.retry,retryDelay:s.options.retryDelay,networkMode:s.options.networkMode,canRun:()=>!0});try{let r=await this.#l.start();if(r===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(r),this.#n.config.onSuccess?.(r,this),this.#n.config.onSettled?.(r,this.state.error,this),r}catch(r){if(r instanceof ei){if(r.silent)return this.#l.promise;else if(r.revert){if(this.state.data===void 0)throw r;return this.state.data}}throw this.#r({type:"error",error:r}),this.#n.config.onError?.(r,this),this.#n.config.onSettled?.(this.state.data,r,this),r}finally{this.scheduleGc()}}#r(e){let t=(a)=>{switch(e.type){case"failed":return{...a,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...a,fetchStatus:"paused"};case"continue":return{...a,fetchStatus:"fetching"};case"fetch":return{...a,...Js(a.data,this.options),fetchMeta:e.meta??null};case"success":let n={...a,...fc(e.data,e.dataUpdatedAt),dataUpdateCount:a.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#a=e.manual?n:void 0,n;case"error":let l=e.error;return{...a,error:l,errorUpdateCount:a.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:a.fetchFailureCount+1,fetchFailureReason:l,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...a,isInvalidated:!0};case"setState":return{...a,...e.state}}};this.state=t(this.state),j.batch(()=>{this.observers.forEach((a)=>{a.onQueryUpdate()}),this.#n.notify({query:this,type:"updated",action:e})})}};function Js(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Vs(t.networkMode)?"fetching":"paused",...e===void 0&&{error:null,status:"pending"}}}function fc(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:"success"}}function pc(e){let t=typeof e.initialData==="function"?e.initialData():e.initialData,a=t!==void 0,n=a?typeof e.initialDataUpdatedAt==="function"?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:a?n??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:a?"success":"pending",fetchStatus:"idle"}}var Zs=class extends Ne{constructor(e,t){super();this.options=t,this.#e=e,this.#s=null,this.#o=Un(),this.bindMethods(),this.setOptions(t)}#e;#t=void 0;#a=void 0;#n=void 0;#i;#l;#o;#s;#c;#r;#h;#d;#f;#u;#m=new Set;bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){if(this.listeners.size===1){if(this.#t.addObserver(this),mc(this.#t,this.options))this.#p();else this.updateResult();this.#g()}}onUnsubscribe(){if(!this.hasListeners())this.destroy()}shouldFetchOnReconnect(){return Ks(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Ks(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#S(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,a=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=="boolean"&&typeof this.options.enabled!=="function"&&typeof be(this.options.enabled,this.#t)!=="boolean")throw Error("Expected enabled to be a boolean or a callback that returns a boolean");if(this.#w(),this.#t.setOptions(this.options),t._defaulted&&!Ua(this.options,t))this.#e.getQueryCache().notify({type:"observerOptionsUpdated",query:this.#t,observer:this});let n=this.hasListeners();if(n&&yc(this.#t,a,this.options,t))this.#p();if(this.updateResult(),n&&(this.#t!==a||be(this.options.enabled,this.#t)!==be(t.enabled,this.#t)||We(this.options.staleTime,this.#t)!==We(t.staleTime,this.#t)))this.#y();let l=this.#b();if(n&&(this.#t!==a||be(this.options.enabled,this.#t)!==be(t.enabled,this.#t)||l!==this.#u))this.#v(l)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),a=this.createResult(t,e);if(Gm(this,a))this.#n=a,this.#l=this.options,this.#i=this.#t.state;return a}getCurrentResult(){return this.#n}trackResult(e,t){return new Proxy(e,{get:(a,n)=>{if(this.trackProp(n),t?.(n),n==="promise"){if(this.trackProp("data"),!this.options.experimental_prefetchInRender&&this.#o.status==="pending")this.#o.reject(Error("experimental_prefetchInRender feature flag is not enabled"))}return Reflect.get(a,n)}})}trackProp(e){this.#m.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),a=this.#e.getQueryCache().build(this.#e,t);return a.fetch().then(()=>this.createResult(a,t))}fetch(e){return this.#p({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#n))}#p(e){this.#w();let t=this.#t.fetch(this.options,e);if(!e?.throwOnError)t=t.catch(F);return t}#y(){this.#S();let e=We(this.options.staleTime,this.#t);if(lt.isServer()||this.#n.isStale||!jn(e))return;let a=Wl(this.#n.dataUpdatedAt,e)+1;this.#d=at.setTimeout(()=>{if(!this.#n.isStale)this.updateResult()},a)}#b(){return(typeof this.options.refetchInterval==="function"?this.options.refetchInterval(this.#t):this.options.refetchInterval)??!1}#v(e){if(this.#x(),this.#u=e,lt.isServer()||be(this.options.enabled,this.#t)===!1||!jn(this.#u)||this.#u===0)return;this.#f=at.setInterval(()=>{if(this.options.refetchIntervalInBackground||qa.isFocused())this.#p()},this.#u)}#g(){this.#y(),this.#v(this.#b())}#S(){if(this.#d!==void 0)at.clearTimeout(this.#d),this.#d=void 0}#x(){if(this.#f!==void 0)at.clearInterval(this.#f),this.#f=void 0}createResult(e,t){let a=this.#t,n=this.options,l=this.#n,i=this.#i,s=this.#l,r=e!==a?e.state:this.#a,{state:u}=e,f={...u},y=!1,p;if(t._optimisticResults){let E=this.hasListeners(),A=!E&&mc(e,t),D=E&&yc(e,a,t,n);if(A||D)f={...f,...Js(u.data,e.options)};if(t._optimisticResults==="isRestoring")f.fetchStatus="idle"}let{error:m,errorUpdatedAt:g,status:S}=f;p=f.data;let C=!1;if(t.placeholderData!==void 0&&p===void 0&&S==="pending"){let E;if(l?.isPlaceholderData&&t.placeholderData===s?.placeholderData)E=l.data,C=!0;else E=typeof t.placeholderData==="function"?t.placeholderData(this.#h?.state.data,this.#h):t.placeholderData;if(E!==void 0)S="success",p=qn(l?.data,E,t),y=!0}if(t.select&&p!==void 0&&!C)if(l&&p===i?.data&&t.select===this.#c)p=this.#r;else try{this.#c=t.select,p=t.select(p),p=qn(l?.data,p,t),this.#r=p,this.#s=null}catch(E){this.#s=E}if(this.#s)m=this.#s,p=this.#r,g=Date.now(),S="error";let d=f.fetchStatus==="fetching",c=S==="pending",h=S==="error",b=c&&d,w=p!==void 0,x={status:S,fetchStatus:f.fetchStatus,isPending:c,isSuccess:S==="success",isError:h,isInitialLoading:b,isLoading:b,data:p,dataUpdatedAt:f.dataUpdatedAt,error:m,errorUpdatedAt:g,failureCount:f.fetchFailureCount,failureReason:f.fetchFailureReason,errorUpdateCount:f.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:f.dataUpdateCount>r.dataUpdateCount||f.errorUpdateCount>r.errorUpdateCount,isFetching:d,isRefetching:d&&!c,isLoadingError:h&&!w,isPaused:f.fetchStatus==="paused",isPlaceholderData:y,isRefetchError:h&&w,isStale:Fs(e,t),refetch:this.refetch,promise:this.#o,isEnabled:be(t.enabled,e)!==!1};if(this.options.experimental_prefetchInRender){let E=x.data!==void 0,A=x.status==="error"&&!E,D=(he)=>{if(A)he.reject(x.error);else if(E)he.resolve(x.data)},Z=()=>{let he=this.#o=x.promise=Un();D(he)},tt=this.#o;switch(tt.status){case"pending":if(e.queryHash===a.queryHash)D(tt);break;case"fulfilled":if(A||x.data!==tt.value)Z();break;case"rejected":if(!A||x.error!==tt.reason)Z();break}}return x}updateResult(){let e=this.#n,t=this.createResult(this.#t,this.options);if(this.#i=this.#t.state,this.#l=this.options,this.#i.data!==void 0)this.#h=this.#t;if(Ua(t,e))return;this.#n=t;let a=()=>{if(!e)return!0;let{notifyOnChangeProps:n}=this.options,l=typeof n==="function"?n():n;if(l==="all"||!l&&!this.#m.size)return!0;let i=new Set(l??this.#m);if(this.options.throwOnError)i.add("error");return Object.keys(this.#n).some((s)=>{let o=s;return this.#n[o]!==e[o]&&i.has(o)})};this.#E({listeners:a()})}#w(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;if(this.#t=e,this.#a=e.state,this.hasListeners())t?.removeObserver(this),e.addObserver(this)}onQueryUpdate(){if(this.updateResult(),this.hasListeners())this.#g()}#E(e){j.batch(()=>{if(e.listeners)this.listeners.forEach((t)=>{t(this.#n)});this.#e.getQueryCache().notify({query:this.#t,type:"observerResultsUpdated"})})}};function Ym(e,t){return be(t.enabled,e)!==!1&&e.state.data===void 0&&!(e.state.status==="error"&&be(t.retryOnMount,e)===!1)}function mc(e,t){return Ym(e,t)||e.state.data!==void 0&&Ks(e,t,t.refetchOnMount)}function Ks(e,t,a){if(be(t.enabled,e)!==!1&&We(t.staleTime,e)!=="static"){let n=typeof a==="function"?a(e):a;return n==="always"||n!==!1&&Fs(e,t)}return!1}function yc(e,t,a,n){return(e!==t||be(n.enabled,e)===!1)&&(!a.suspense||e.state.status!=="error")&&Fs(e,a)}function Fs(e,t){return be(t.enabled,e)!==!1&&e.isStaleByTime(We(t.staleTime,e))}function Gm(e,t){if(!Ua(e.getCurrentResult(),t))return!0;return!1}var bc=class extends ai{#e;#t;#a;#n;constructor(e){super();this.#e=e.client,this.mutationId=e.mutationId,this.#a=e.mutationCache,this.#t=[],this.state=e.state||Ws(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){if(!this.#t.includes(e))this.#t.push(e),this.clearGcTimeout(),this.#a.notify({type:"observerAdded",mutation:this,observer:e})}removeObserver(e){this.#t=this.#t.filter((t)=>t!==e),this.scheduleGc(),this.#a.notify({type:"observerRemoved",mutation:this,observer:e})}optionalRemove(){if(!this.#t.length)if(this.state.status==="pending")this.scheduleGc();else this.#a.remove(this)}continue(){return this.#n?.continue()??this.execute(this.state.variables)}async execute(e){let t=()=>{this.#i({type:"continue"})},a={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#n=ti({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(e,a)},onFail:(i,s)=>{this.#i({type:"failed",failureCount:i,error:s})},onPause:()=>{this.#i({type:"pause"})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#a.canRun(this)});let n=this.state.status==="pending",l=!this.#n.canStart();try{if(n)t();else{if(this.#i({type:"pending",variables:e,isPaused:l}),this.#a.config.onMutate)await this.#a.config.onMutate(e,this,a);let s=await this.options.onMutate?.(e,a);if(s!==this.state.context)this.#i({type:"pending",context:s,variables:e,isPaused:l})}let i=await this.#n.start();return await this.#a.config.onSuccess?.(i,e,this.state.context,this,a),await this.options.onSuccess?.(i,e,this.state.context,a),await this.#a.config.onSettled?.(i,null,this.state.variables,this.state.context,this,a),await this.options.onSettled?.(i,null,e,this.state.context,a),this.#i({type:"success",data:i}),i}catch(i){try{await this.#a.config.onError?.(i,e,this.state.context,this,a)}catch(s){Promise.reject(s)}try{await this.options.onError?.(i,e,this.state.context,a)}catch(s){Promise.reject(s)}try{await this.#a.config.onSettled?.(void 0,i,this.state.variables,this.state.context,this,a)}catch(s){Promise.reject(s)}try{await this.options.onSettled?.(void 0,i,e,this.state.context,a)}catch(s){Promise.reject(s)}throw this.#i({type:"error",error:i}),i}finally{this.#a.runNext(this)}}#i(e){let t=(a)=>{switch(e.type){case"failed":return{...a,failureCount:e.failureCount,failureReason:e.error};case"pause":return{...a,isPaused:!0};case"continue":return{...a,isPaused:!1};case"pending":return{...a,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:"pending",variables:e.variables,submittedAt:Date.now()};case"success":return{...a,data:e.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...a,data:void 0,error:e.error,failureCount:a.failureCount+1,failureReason:e.error,isPaused:!1,status:"error"}}};this.state=t(this.state),j.batch(()=>{this.#t.forEach((a)=>{a.onMutationUpdate(e)}),this.#a.notify({mutation:this,type:"updated",action:e})})}};function Ws(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Qn=class extends Ne{constructor(e={}){super();this.config=e,this.#e=new Set,this.#t=new Map,this.#a=0}#e;#t;#a;build(e,t,a){let n=new bc({client:e,mutationCache:this,mutationId:++this.#a,options:e.defaultMutationOptions(t),state:a});return this.add(n),n}add(e){this.#e.add(e);let t=ni(e);if(typeof t==="string"){let a=this.#t.get(t);if(a)a.push(e);else this.#t.set(t,[e])}this.notify({type:"added",mutation:e})}remove(e){if(this.#e.delete(e)){let t=ni(e);if(typeof t==="string"){let a=this.#t.get(t);if(a){if(a.length>1){let n=a.indexOf(e);if(n!==-1)a.splice(n,1)}else if(a[0]===e)this.#t.delete(t)}}}this.notify({type:"removed",mutation:e})}canRun(e){let t=ni(e);if(typeof t==="string"){let n=this.#t.get(t)?.find((l)=>l.state.status==="pending");return!n||n===e}else return!0}runNext(e){let t=ni(e);if(typeof t==="string")return this.#t.get(t)?.find((n)=>n!==e&&n.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){j.batch(()=>{this.#e.forEach((e)=>{this.notify({type:"removed",mutation:e})}),this.#e.clear(),this.#t.clear()})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find((a)=>Pl(t,a))}findAll(e={}){return this.getAll().filter((t)=>Pl(e,t))}notify(e){j.batch(()=>{this.listeners.forEach((t)=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter((t)=>t.state.isPaused);return j.batch(()=>Promise.all(e.map((t)=>t.continue().catch(F))))}};function ni(e){return e.options.scope?.id}var Is=class extends Ne{#e;#t=void 0;#a;#n;constructor(e,t){super();this.#e=e,this.setOptions(t),this.bindMethods(),this.#i()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let t=this.options;if(this.options=this.#e.defaultMutationOptions(e),!Ua(this.options,t))this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#a,observer:this});if(t?.mutationKey&&this.options.mutationKey&&nt(t.mutationKey)!==nt(this.options.mutationKey))this.reset();else if(this.#a?.state.status==="pending")this.#a.setOptions(this.options)}onUnsubscribe(){if(!this.hasListeners())this.#a?.removeObserver(this)}onMutationUpdate(e){this.#i(),this.#l(e)}getCurrentResult(){return this.#t}reset(){this.#a?.removeObserver(this),this.#a=void 0,this.#i(),this.#l()}mutate(e,t){return this.#n=t,this.#a?.removeObserver(this),this.#a=this.#e.getMutationCache().build(this.#e,this.options),this.#a.addObserver(this),this.#a.execute(e)}#i(){let e=this.#a?.state??Ws();this.#t={...e,isPending:e.status==="pending",isSuccess:e.status==="success",isError:e.status==="error",isIdle:e.status==="idle",mutate:this.mutate,reset:this.reset}}#l(e){j.batch(()=>{if(this.#n&&this.hasListeners()){let t=this.#t.variables,a=this.#t.context,n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type==="success"){try{this.#n.onSuccess?.(e.data,t,a,n)}catch(l){Promise.reject(l)}try{this.#n.onSettled?.(e.data,null,t,a,n)}catch(l){Promise.reject(l)}}else if(e?.type==="error"){try{this.#n.onError?.(e.error,t,a,n)}catch(l){Promise.reject(l)}try{this.#n.onSettled?.(void 0,e.error,t,a,n)}catch(l){Promise.reject(l)}}}this.listeners.forEach((t)=>{t(this.#t)})})}};var vc=class extends Ne{constructor(e={}){super();this.config=e,this.#e=new Map}#e;build(e,t,a){let n=t.queryKey,l=t.queryHash??Bn(n,t),i=this.get(l);if(!i)i=new hc({client:e,queryKey:n,queryHash:l,options:e.defaultQueryOptions(t),state:a,defaultOptions:e.getQueryDefaults(n)}),this.add(i);return i}add(e){if(!this.#e.has(e.queryHash))this.#e.set(e.queryHash,e),this.notify({type:"added",query:e})}remove(e){let t=this.#e.get(e.queryHash);if(t){if(e.destroy(),t===e)this.#e.delete(e.queryHash);this.notify({type:"removed",query:e})}}clear(){j.batch(()=>{this.getAll().forEach((e)=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find((a)=>Il(t,a))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter((a)=>Il(e,a)):t}notify(e){j.batch(()=>{this.listeners.forEach((t)=>{t(e)})})}onFocus(){j.batch(()=>{this.getAll().forEach((e)=>{e.onFocus()})})}onOnline(){j.batch(()=>{this.getAll().forEach((e)=>{e.onOnline()})})}};var Ps=class{#e;#t;#a;#n;#i;#l;#o;#s;constructor(e={}){this.#e=e.queryCache||new vc,this.#t=e.mutationCache||new Qn,this.#a=e.defaultOptions||{},this.#n=new Map,this.#i=new Map,this.#l=0}mount(){if(this.#l++,this.#l!==1)return;this.#o=qa.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onFocus()}),this.#s=Ga.subscribe(async(e)=>{if(e)await this.resumePausedMutations(),this.#e.onOnline()})}unmount(){if(this.#l--,this.#l!==0)return;this.#o?.(),this.#o=void 0,this.#s?.(),this.#s=void 0}isFetching(e){return this.#e.findAll({...e,fetchStatus:"fetching"}).length}isMutating(e){return this.#t.findAll({...e,status:"pending"}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),a=this.#e.build(this,t),n=a.state.data;if(n===void 0)return this.fetchQuery(e);if(e.revalidateIfStale&&a.isStaleByTime(We(t.staleTime,a)))this.prefetchQuery(t);return Promise.resolve(n)}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:t,state:a})=>{let n=a.data;return[t,n]})}setQueryData(e,t,a){let n=this.defaultQueryOptions({queryKey:e}),i=this.#e.get(n.queryHash)?.state.data,s=lc(t,i);if(s===void 0)return;return this.#e.build(this,n).setData(s,{...a,manual:!0})}setQueriesData(e,t,a){return j.batch(()=>this.#e.findAll(e).map(({queryKey:n})=>[n,this.setQueryData(n,t,a)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;j.batch(()=>{t.findAll(e).forEach((a)=>{t.remove(a)})})}resetQueries(e,t){let a=this.#e;return j.batch(()=>(a.findAll(e).forEach((n)=>{n.reset()}),this.refetchQueries({type:"active",...e},t)))}cancelQueries(e,t={}){let a={revert:!0,...t},n=j.batch(()=>this.#e.findAll(e).map((l)=>l.cancel(a)));return Promise.all(n).then(F).catch(F)}invalidateQueries(e,t={}){return j.batch(()=>{if(this.#e.findAll(e).forEach((a)=>{a.invalidate()}),e?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...e,type:e?.refetchType??e?.type??"active"},t)})}refetchQueries(e,t={}){let a={...t,cancelRefetch:t.cancelRefetch??!0},n=j.batch(()=>this.#e.findAll(e).filter((l)=>!l.isDisabled()&&!l.isStatic()).map((l)=>{let i=l.fetch(void 0,a);if(!a.throwOnError)i=i.catch(F);return l.state.fetchStatus==="paused"?Promise.resolve():i}));return Promise.all(n).then(F)}fetchQuery(e){let t=this.defaultQueryOptions(e);if(t.retry===void 0)t.retry=!1;let a=this.#e.build(this,t);return a.isStaleByTime(We(t.staleTime,a))?a.fetch(t):Promise.resolve(a.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(F).catch(F)}fetchInfiniteQuery(e){return e._type="infinite",this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(F).catch(F)}ensureInfiniteQueryData(e){return e._type="infinite",this.ensureQueryData(e)}resumePausedMutations(){if(Ga.isOnline())return this.#t.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#a}setDefaultOptions(e){this.#a=e}setQueryDefaults(e,t){this.#n.set(nt(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#n.values()],a={};return t.forEach((n)=>{if(ra(e,n.queryKey))Object.assign(a,n.defaultOptions)}),a}setMutationDefaults(e,t){this.#i.set(nt(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#i.values()],a={};return t.forEach((n)=>{if(ra(e,n.mutationKey))Object.assign(a,n.defaultOptions)}),a}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#a.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};if(!t.queryHash)t.queryHash=Bn(t.queryKey,t);if(t.refetchOnReconnect===void 0)t.refetchOnReconnect=t.networkMode!=="always";if(t.throwOnError===void 0)t.throwOnError=!!t.suspense;if(!t.networkMode&&t.persister)t.networkMode="offlineFirst";if(t.queryFn===Qa)t.enabled=!1;return t}defaultMutationOptions(e){if(e?._defaulted)return e;return{...this.#a.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}};var Xm=Symbol.for("react.strict_mode");var Vm=Symbol.for("react.consumer"),Jm=Symbol.for("react.context");var gc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Km=Object.assign,Sc={};function Yn(e,t,a){this.props=e,this.context=t,this.refs=Sc,this.updater=a||gc}Yn.prototype.isReactComponent={};Yn.prototype.setState=function(e,t){if(typeof e!=="object"&&typeof e!=="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Yn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function xc(){}xc.prototype=Yn.prototype;function wc(e,t,a){this.props=e,this.context=t,this.refs=Sc,this.updater=a||gc}var $s=wc.prototype=new xc;$s.constructor=wc;Km($s,Yn.prototype);$s.isPureReactComponent=!0;var ua={H:null,A:null,T:null,S:null};var eo=Xm;var li=ua;var ca=function(e){return e={$$typeof:Jm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Vm,_context:e},e};var Lt=function(e,t){return ua.H.useCallback(e,t)},da=function(e){return ua.H.useContext(e)};var me=function(e,t){return ua.H.useEffect(e,t)};var Gn=function(e){return ua.H.useRef(e)},it=function(e){return ua.H.useState(e)},Xa=function(e,t,a){return ua.H.useSyncExternalStore(e,t,a)};var to="19.2.5";var Zm=Symbol.for("react.transitional.element"),Fm=Symbol.for("react.fragment");function Ec(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var l in t)l!=="key"&&(a[l]=t[l])}else a=t;return t=a.ref,{$$typeof:Zm,type:e,key:n,ref:t!==void 0?t:null,props:a}}var ao=Fm,_=Ec,je=Ec;var no=ca(void 0),fa=(e)=>{let t=da(no);if(e)return e;if(!t)throw Error("No QueryClient set, use QueryClientProvider to set one");return t},lo=({client:e,children:t})=>(me(()=>(e.mount(),()=>{e.unmount()}),[e]),_(no.Provider,{value:e,children:t}));function Wm(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var Im=ca(Wm()),Tc=()=>da(Im);var Ac=(e,t,a)=>{let n=a?.state.error&&typeof e.throwOnError==="function"?Ya(e.throwOnError,[a.state.error,a]):e.throwOnError;if(e.suspense||e.experimental_prefetchInRender||n){if(!t.isReset())e.retryOnMount=!1}},Mc=(e)=>{me(()=>{e.clearReset()},[e])},Cc=({result:e,errorResetBoundary:t,throwOnError:a,query:n,suspense:l})=>e.isError&&!t.isReset()&&!e.isFetching&&n&&(l&&e.data===void 0||Ya(a,[e.error,n]));var kc=ca(!1),Dc=()=>da(kc),C1=kc.Provider;var Oc=(e)=>{if(e.suspense){let a=(l)=>l==="static"?l:Math.max(l??1000,1000),n=e.staleTime;if(e.staleTime=typeof n==="function"?(...l)=>a(n(...l)):a(n),typeof e.gcTime==="number")e.gcTime=Math.max(e.gcTime,1000)}},zc=(e,t)=>e.isLoading&&e.isFetching&&!t,_c=(e,t)=>e?.suspense&&t.isPending,io=(e,t,a)=>t.fetchOptimistic(e).catch(()=>{a.clearReset()});function Rc(e,t,a){let n=Dc(),l=Tc(),i=fa(a),s=i.defaultQueryOptions(e);i.getDefaultOptions().queries?._experimental_beforeQuery?.(s);let o=i.getQueryCache().get(s.queryHash);s._optimisticResults=n?"isRestoring":"optimistic",Oc(s),Ac(s,l,o),Mc(l);let r=!i.getQueryCache().get(s.queryHash),[u]=it(()=>new t(i,s)),f=u.getOptimisticResult(s),y=!n&&e.subscribed!==!1;if(Xa(Lt((p)=>{let m=y?u.subscribe(j.batchCalls(p)):F;return u.updateResult(),m},[u,y]),()=>u.getCurrentResult(),()=>u.getCurrentResult()),me(()=>{u.setOptions(s)},[s,u]),_c(s,f))throw io(s,u,l);if(Cc({result:f,errorResetBoundary:l,throwOnError:s.throwOnError,query:o,suspense:s.suspense}))throw f.error;if(i.getDefaultOptions().queries?._experimental_afterQuery?.(s,f),s.experimental_prefetchInRender&&!lt.isServer()&&zc(f,n))(r?io(s,u,l):o?.promise)?.catch(F).finally(()=>{u.updateResult()});return!s.notifyOnChangeProps?u.trackResult(f):f}function so(e,t){return Rc(e,Zs,t)}function oo(e,t){let a=fa(t),[n]=it(()=>new Is(a,e));me(()=>{n.setOptions(e)},[n,e]);let l=Xa(Lt((s)=>n.subscribe(j.batchCalls(s)),[n]),()=>n.getCurrentResult(),()=>n.getCurrentResult()),i=Lt((s,o)=>{n.mutate(s,o).catch(F)},[n]);if(l.error&&Ya(n.options.throwOnError,[l.error]))throw l.error;return{...l,mutate:i,mutateAsync:l.mutate}}var Hc,Pm;function $m(e){if(e!==null&&typeof e==="object"&&e.name==="SpaceActionError"){let t=e.message;if(typeof t==="string"&&t.length>0)return t}return"Something went wrong. Please try again."}function Lc(e){if(typeof document>"u"||document.body===null)return;let t=$m(e),a;try{a=Pm?.(e,t)}catch{a=void 0}if(a===null||a==="")return;let n=document.getElementById("hatch-space-failure-notice");if(n===null)n=document.createElement("div"),n.id="hatch-space-failure-notice",n.setAttribute("role","alert"),Object.assign(n.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(n);n.textContent=a??t,n.hidden=!1,clearTimeout(Hc),Hc=setTimeout(()=>{if(n!==null)n.hidden=!0},6000)}var jc=["light","dark"],ey=["blue","green","red","purple","pink","orange","monochrome"];function ro(e,t){return typeof t==="string"&&e.includes(t)}function ty(e){if(e==null||typeof e!=="object")return null;let t=e;if(t.type!=="hatch:space:theme"||t.version!==1)return null;if(!ro(jc,t.colorScheme)||!ro(ey,t.accentColor))return null;return{colorScheme:t.colorScheme,accentColor:t.accentColor}}function uo(e){let t=e.dataset.hatchColorScheme,a=ro(jc,t)?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;e.classList.toggle("dark",a)}function ay(e,t){t.dataset.hatchColorScheme=e.colorScheme,t.dataset.hatchAccent=e.accentColor,uo(t)}var Nc=!1;function Bc(){if(Nc||typeof window>"u")return;let e=document.documentElement;if(!e.hasAttribute("data-hatch-host-theme"))return;if(Nc=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>uo(e)),window.parent!==window)window.addEventListener("message",(t)=>{if(t.source!==window.parent)return;let a=ty(t.data);if(a==null)return;ay(a,e)});uo(e)}function qc(e){if(e===null||typeof e!=="object")return[];let t="issues"in e?e.issues:void 0,a="error"in e?e.error:void 0;if(t===void 0&&typeof a==="string"&&a.startsWith("invalid args: "))try{t=JSON.parse(a.slice(14))}catch{return[]}if(!Array.isArray(t))return[];return t.filter((n)=>n!==null&&typeof n==="object").map((n)=>({path:Array.isArray(n.path)?n.path.map(String):[],message:ny(n)}))}function Uc(e){return[...new Set(e.map((t)=>t.message))].join(`
`)}function ny(e){let t=typeof e.message==="string"?e.message.trim():"";return t.length===0?"This value is invalid.":t}var co=15000,Qc=300000,ly=2000,iy=new Set([401,403,404]);function Yc(e){let t=null,a=!1,n=null,l=null,i=!1,s=!1,o=null,r=0,u=null,f=new Set,y=(b)=>{for(let w of[...f])w(b)},p=()=>typeof document>"u"||document.visibilityState!=="hidden",m=()=>{if(u!=null)clearTimeout(u),u=null;if(a||f.size===0||!p())return;u=setTimeout(()=>{u=null,h().finally(m)},n??co)},g=(b)=>{n=null,i=!0;let w=b.present.map(({since_ms:Z,...tt})=>({...tt,sinceMs:Z})),T={you:b.you,host:b.host,present:w},x=t,E=x!=null&&JSON.stringify(x)===JSON.stringify(T);if(!E)t=T;l=b.cursor;let A=[];if(x!=null){let Z=new Map(x.present.map((he)=>[he.id,he])),tt=new Map(w.map((he)=>[he.id,he]));for(let he of w)if(!Z.has(he.id))A.push({type:"join",person:he});for(let he of x.present)if(!tt.has(he.id))A.push({type:"leave",person:he})}let D=b.resync===!0||s;s=!1;for(let Z of b.changes){if(Z.call_id!=null&&e.isKnownCall(Z.call_id))continue;D=!0,A.push({type:"change",by:Z.by,atMs:Z.at_ms})}if(D)e.refresh();if(A.length===0&&!E)y();for(let Z of A)y(Z)},S=()=>(a=!0,t=null,y(),null),C=()=>{if(n=Math.min((n??co)*2,Qc),r=Date.now()+n,l=null,s=i,t!=null)t=null,y();return null},d=(b)=>(n=Math.min(Math.max((n??co)*2,b??0),Qc),r=Date.now()+n,t),c=async()=>{let b=new URL(globalThis.location?.href??"https://hatch.invalid/");b.hash="",b.search="";let w=new URL(l==null?"./_viewer":`./_viewer/${encodeURIComponent(l)}`,b),T;try{T=await globalThis.fetch(w.toString(),{headers:{accept:"application/json"}})}catch{return t}let x=await T.json().catch(()=>null);if(T.ok&&x?.ok!==!0)return S();if(!T.ok){let E=x?.error?.code;if(E==="peer_operation_unavailable")return C();if(T.status===429||T.status>=500)return d(fo(T));if(typeof E!=="string")return t;if(iy.has(T.status))return i?C():S();return t}return g(x?.result),t},h=()=>{if(a)return Promise.resolve(null);if(o==null&&Date.now()<r)return Promise.resolve(t);return o??=c().catch(()=>t).finally(()=>{o=null,r=Math.max(r,Date.now()+ly)}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(f.size>0&&p())h().finally(m);else m()});return{get:h,current:()=>t,subscribe(b){if(f.add(b),f.size===1)h().finally(m);return()=>{f.delete(b),m()}}}}function fo(e){let t=e.headers.get("retry-after");if(t==null)return;let a=Number(t);if(Number.isFinite(a))return Math.max(0,a*1000);let n=Date.parse(t);if(Number.isFinite(n))return Math.max(0,n-Date.now());return}class ft extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(e,t,a,n=!1,l,i=[],s=e){super(e);this.status=t,this.retryAfterMs=a,this.retrySafe=n,this.code=l,this.issues=i,this.detail=s,this.name="SpaceActionError"}}var sy=new Set([400,401,403,404,409,413,415,422]),oy=3,ry=1000,Gc=30000,yo=!0;function uy(e,t){if(t instanceof ft&&sy.has(t.status))return!1;return t instanceof ft&&t.retrySafe&&e<oy}function cy(e,t){let a=Math.min(Gc,ry*2**e);return(t instanceof ft&&t.retryAfterMs!=null?Math.min(Gc,Math.max(0,t.retryAfterMs)):0)+Math.random()*a}var ve=new Ps({mutationCache:new Qn({onSuccess:(e,t,a,n)=>{if(n.meta?.skipAutoInvalidate===!0)return;if(n.options.onSuccess===void 0&&n.options.onSettled===void 0)ld("all"),Vn();else Vn({refetchType:"none"})},onError:(e,t,a,n)=>{if(yo&&n.options.onError===void 0&&n.options.onSettled===void 0)Lc(e)}}),defaultOptions:{queries:{retry:uy,retryDelay:cy,staleTime:30000,refetchOnWindowFocus:!1}}});ve.getMutationCache().subscribe((e)=>{if(e.type==="updated"&&e.action.type==="success"&&e.mutation.meta?.skipAutoInvalidate!==!0)ve.removeQueries({type:"inactive",predicate:(t)=>t.state.isInvalidated})});ve.getQueryCache().subscribe((e)=>{if(e.type==="observerRemoved"&&e.query.getObserversCount()===0&&e.query.state.isInvalidated)ve.getQueryCache().remove(e.query)});var Xc="__hatchAuditSettle";function dy(e=ve){if(typeof window>"u")return;let t=window;if(typeof t[Xc]==="function")return;t[Xc]=()=>e.isFetching()+e.isMutating()}dy();Bc();var fy="hatch:space:query-invalidated",py="hatch:space-action-auth-refresh-required",hy="hatch:space-action-auth-refresh-result",my="hatch:space-unavailable",td="space_unavailable",yy=["notary_missing","notary_expired","notary_invalid","credential_stale"],by=1e4,ad=1000,nd=30000,vy=30000;function gy(e){return typeof e==="object"&&e!=null&&e.type===fy}function Sy(e){return yy.includes(e)}function xy(e){if(typeof e!=="object"||e==null)return!1;let t=e.error;if(typeof t!=="object"||t==null)return!1;return Sy(t.code)}function Vc(e){if(typeof e!=="object"||e==null)return!1;let t=e.error;if(typeof t!=="object"||t==null)return!1;return t.code===td}function Jc(e,t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:py,reason:e,requestId:t},"*"),!0}function wy(e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:my,reason:td,actionCallId:e},"*"),!0}function Ey(e,t){return typeof e==="object"&&e!=null&&e.type===hy&&e.requestId===t}function Ty(){return`refresh-${od()}`}function Ay(e){let t=Ty(),a=typeof window>"u"?null:window;if(a==null||a.parent===a||typeof a.addEventListener!=="function"||typeof a.removeEventListener!=="function")return Jc(e,t),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((n,l)=>{let i=a.setTimeout(()=>{s(),l(Error("space action auth refresh timed out"))},by),s=()=>{a.clearTimeout(i),a.removeEventListener("message",o)},o=(r)=>{if(r.source!==a.parent)return;if(!Ey(r.data,t))return;if(s(),r.data.ok===!0){n(r.data);return}let u=typeof r.data.error==="string"&&r.data.error.length>0?r.data.error:"space action auth refresh failed";l(Error(u))};if(a.addEventListener("message",o),!Jc(e,t))s(),l(Error("space action auth refresh is unavailable"))})}function My(e,t){if(typeof t!=="string"||t.length===0)return null;let a=globalThis.location?.href??"https://hatch.invalid/",n=null;try{n=new URL(t,a).searchParams.get("viewer_assertion")}catch{return null}if(n==null||n.length===0)return null;try{let l=new URL(e,a);return l.searchParams.set("viewer_assertion",n),l.toString()}catch{return null}}function Cy(e){let t=e.payload?.queryKeys;if(!Array.isArray(t))return null;return t.filter((a)=>Array.isArray(a))}var Va=new Map,si=new Map,po=!1,Xn=[];function Jn(){return Date.now()}function bo(e){let t=e-vy;while(!0){let a=Xn[0];if(a==null||a.tsMs>=t)break;Xn.shift()}}function ky(e,t){if(Object.is(e,t))return!0;try{return JSON.stringify(e)===JSON.stringify(t)}catch{return!1}}function Kc(e,t){if(t.length>e.length)return!1;return t.every((a,n)=>ky(a,e[n]))}function Dy(e,t){return Kc(e,t)||Kc(t,e)}function Oy(e){let[t]=e;if(t==null)return"all";if(Array.isArray(t))return t;if(typeof t==="object"&&t!=null&&"queryKey"in t&&Array.isArray(t.queryKey))return t.queryKey;return"all"}function ld(e){let t=Jn();bo(t),Xn.push({target:e,tsMs:t})}function Zc(e,t){let a=Jn();return bo(a),Xn.some((n)=>n.tsMs>=t&&(n.target==="all"||Dy(e,n.target)))}function Fc(e){let t=Jn();return bo(t),Xn.some((a)=>a.tsMs>=e)}function zy(e){let t=Jn();if(Va.set(e,t),typeof window>"u")return;window.setTimeout(()=>{if(Va.get(e)===t)Va.delete(e)},nd)}function _y(e){let t=Jn();for(let[a,n]of si)if(t-n>nd*2)si.delete(a);si.set(e,t)}function Wc(e){if(po)return;po=!0,ve.cancelQueries(),wy(e)}function ii(){if(!po)return;throw new ft("Space is no longer available",404)}function Ry(e){let t=e.payload?.originActionCallId;return typeof t==="string"&&t.length>0?t:null}function Hy(e,t,a){let n=a==null?void 0:Va.get(a);if(n==null){Ic(e,t);return}if(Zc(t,n))return;window.setTimeout(()=>{if(Zc(t,n))return;Ic(e,t)},ad)}function Ly(e,t){let a=t==null?void 0:Va.get(t);if(a==null){ho(e);return}if(Fc(a))return;window.setTimeout(()=>{if(Fc(a))return;ho(e)},ad)}var Vn=ve.invalidateQueries.bind(ve);ve.invalidateQueries=(...e)=>{let t=Oy(e);if(t!=null)ld(t);return Vn(...e)};function Ic(e,t){if(e===ve)return Vn({queryKey:t});return e.invalidateQueries({queryKey:t})}function ho(e){if(e===ve)return Vn();return e.invalidateQueries()}var Pc=!1;function Ny(e=ve){if(Pc||typeof window>"u")return;Pc=!0,window.addEventListener("message",(t)=>{if(window.parent!==window){if(t.source!==window.parent)return}else if(t.origin!==window.location.origin)return;if(!gy(t.data))return;let a=Ry(t.data);if(a!=null)_y(a);let n=Cy(t.data);if(n==null)return;if(n.length===0){Ly(e,a);return}for(let l of n)Hy(e,l,a)})}Ny();var jy="./actions";function By(e){let t=globalThis.location?.href;if(typeof t!=="string"||t.length===0)return e;let a=new URL(t);return a.hash="",a.search="",new URL(e,a).toString()}function id(e={}){let t=e.endpoint??By(jy),a=e.fetch??globalThis.fetch,n=(i,s,o,r)=>a(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":r},body:JSON.stringify({action:i,args:s??{},actionCallId:r})}),l=async(i,s)=>{let o=await i.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${s} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(i,s){if(typeof s!=="string")return;if(s==="then"||s==="catch"||s==="finally")return;let o=async(r)=>{ii();let u=od();zy(u);let f=await n(s,r,t,u);if(!f.ok){let y=await ed(f);if(f.status===404&&Vc(y))Wc(u),ii();if(xy(y)){let p=await Ay(y.error.code);if(!("retrySafe"in y)||y.retrySafe!==!0)throw new ft("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let m=My(t,p.iframeSrc);if(m==null)throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);ii();let g=await n(s,r,m,u);if(!g.ok){let S=await ed(g);if(g.status===404&&Vc(S))Wc(u),ii();throw $c(s,"failed after auth refresh",g,S)}return l(g,s)}throw $c(s,"failed",f,y)}return l(f,s)};return(r)=>o(r).catch((u)=>{if(!yo||u instanceof ft)throw u;throw new ft(mo,0,void 0,!1,void 0,[],String(u))})}})}function $c(e,t,a,n){let l=qc(n),i=Xy(e,t,a.status,n);return new ft(!yo?Yy(n,i):l.length>0?Uc(l):Gy(a.status,n),a.status,fo(a),qy(n),go(n),l,i)}function qy(e){return e!==null&&typeof e==="object"&&"retrySafe"in e&&e.retrySafe===!0}var Uy="Something went wrong. Please try again.",Qy="The app is busy right now. Please try again in a moment.",mo="The app could not confirm the result. Reload to check your changes before trying again.",vo=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function Yy(e,t){let a=sd(e),n=go(e);return n!==void 0&&vo.has(n)&&a!==void 0&&a.length>0?a:t}function Gy(e,t){let a=sd(t),n=go(t);if(n!==void 0&&vo.has(n)&&a!==void 0&&a.length>0)return a;if(n==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(n==="action_outcome_unknown")return mo;if(a!==void 0&&/^response validation failed\b/.test(a))return mo;if(e<502&&a!==void 0&&Jy(a))return a;return e===429||e>=502?Qy:Uy}function Xy(e,t,a,n){let l=typeof n==="string"?n:JSON.stringify(n??null);return`action ${e} ${t}: ${a} ${l}`}function sd(e){let t=e!==null&&typeof e==="object"&&"error"in e?e.error:void 0,a=typeof t==="string"?t:t?.message;return typeof a==="string"?a.replace(/^Error: /,"").trim():void 0}var Vy=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function Jy(e){return e.length>0&&e.length<=500&&!e.includes(`
`)&&!Vy.test(e)}function go(e){if(e===null||typeof e!=="object")return;if("code"in e&&typeof e.code==="string")return e.code;let t="error"in e?e.error:void 0,a=t!==null&&typeof t==="object"&&"code"in t?t.code:void 0;return typeof a==="string"&&vo.has(a)?a:void 0}async function ed(e){let t=await e.text();if(t.length===0)return"";try{return JSON.parse(t)}catch{return t}}function od(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var U2=Yc({isKnownCall:(e)=>Va.has(e)||si.has(e),refresh:()=>{ho(ve)}});function Tm(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tm)}catch(e){console.error(e)}}function xo(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,l=e[n];if(0<oi(l,t))e[n]=t,e[a]=l,a=n;else break e}}function st(e){return e.length===0?null:e[0]}function di(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,l=e.length,i=l>>>1;n<i;){var s=2*(n+1)-1,o=e[s],r=s+1,u=e[r];if(0>oi(o,a))r<l&&0>oi(u,o)?(e[n]=u,e[r]=a,n=r):(e[n]=o,e[s]=a,n=s);else if(r<l&&0>oi(u,a))e[n]=u,e[r]=a,n=r;else break e}}return t}function oi(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}var Ie=void 0;if(typeof performance==="object"&&typeof performance.now==="function")wo=performance,Ie=function(){return wo.now()};else ri=Date,Eo=ri.now(),Ie=function(){return ri.now()-Eo};var wo,ri,Eo,pt=[],Nt=[],Ky=1,Be=null,ye=3,To=!1,Kn=!1,Zn=!1,Mo=!1,ud=typeof setTimeout==="function"?setTimeout:null,cd=typeof clearTimeout==="function"?clearTimeout:null,rd=typeof setImmediate<"u"?setImmediate:null;function ui(e){for(var t=st(Nt);t!==null;){if(t.callback===null)di(Nt);else if(t.startTime<=e)di(Nt),t.sortIndex=t.expirationTime,xo(pt,t);else break;t=st(Nt)}}function Co(e){if(Zn=!1,ui(e),!Kn)if(st(pt)!==null)Kn=!0,Ka||(Ka=!0,Ja());else{var t=st(Nt);t!==null&&ko(Co,t.startTime-e)}}var Ka=!1,Fn=-1,dd=5,fd=-1;function pd(){return Mo?!0:pa.unstable_now()-fd<dd?!1:!0}function So(){if(Mo=!1,Ka){var e=pa.unstable_now();fd=e;var t=!0;try{e:{Kn=!1,Zn&&(Zn=!1,cd(Fn),Fn=-1),To=!0;var a=ye;try{t:{ui(e);for(Be=st(pt);Be!==null&&!(Be.expirationTime>e&&pd());){var n=Be.callback;if(typeof n==="function"){Be.callback=null,ye=Be.priorityLevel;var l=n(Be.expirationTime<=e);if(e=pa.unstable_now(),typeof l==="function"){Be.callback=l,ui(e),t=!0;break t}Be===st(pt)&&di(pt),ui(e)}else di(pt);Be=st(pt)}if(Be!==null)t=!0;else{var i=st(Nt);i!==null&&ko(Co,i.startTime-e),t=!1}}break e}finally{Be=null,ye=a,To=!1}t=void 0}}finally{t?Ja():Ka=!1}}}var Ja;if(typeof rd==="function")Ja=function(){rd(So)};else if(typeof MessageChannel<"u")ci=new MessageChannel,Ao=ci.port2,ci.port1.onmessage=So,Ja=function(){Ao.postMessage(null)};else Ja=function(){ud(So,0)};var ci,Ao;function ko(e,t){Fn=ud(function(){e(pa.unstable_now())},t)}var fi=5,pi=1,hi=4,ha=3,hd=null,mi=2,yi=function(e){e.callback=null},md=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):dd=0<e?Math.floor(1000/e):5},bi=function(){return ye},yd=function(e){switch(ye){case 1:case 2:case 3:var t=3;break;default:t=ye}var a=ye;ye=t;try{return e()}finally{ye=a}},vi=function(){Mo=!0},bd=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=ye;ye=e;try{return t()}finally{ye=a}},ma=function(e,t,a){var n=pa.unstable_now();switch(typeof a==="object"&&a!==null?(a=a.delay,a=typeof a==="number"&&0<a?n+a:n):a=n,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5000}return l=a+l,e={id:Ky++,callback:t,priorityLevel:e,startTime:a,expirationTime:l,sortIndex:-1},a>n?(e.sortIndex=a,xo(Nt,e),st(pt)===null&&e===st(Nt)&&(Zn?(cd(Fn),Fn=-1):Zn=!0,ko(Co,a-n))):(e.sortIndex=l,xo(pt,e),Kn||To||(Kn=!0,Ka||(Ka=!0,Ja()))),e},gi=pd,vd=function(e){var t=ye;return function(){var a=ye;ye=t;try{return e.apply(this,arguments)}finally{ye=a}}};function gd(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gd)}catch(e){console.error(e)}}function Zy(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jt(){}var Fy={d:{f:jt,r:function(){throw Error(Zy(522))},D:jt,C:jt,L:jt,m:jt,X:jt,S:jt,M:jt},p:0,findDOMNode:null};var Do=Fy;gd();function v(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Iy(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bl(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Xf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Vf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Sd(e){if(Bl(e)!==e)throw Error(v(188))}function Py(e){var t=e.alternate;if(!t){if(t=Bl(e),t===null)throw Error(v(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return Sd(l),e;if(i===n)return Sd(l),t;i=i.sibling}throw Error(v(188))}if(a.return!==n.return)a=l,n=i;else{for(var s=!1,o=l.child;o;){if(o===a){s=!0,a=l,n=i;break}if(o===n){s=!0,n=l,a=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===a){s=!0,a=i,n=l;break}if(o===n){s=!0,n=i,a=l;break}o=o.sibling}if(!s)throw Error(v(189))}}if(a.alternate!==n)throw Error(v(190))}if(a.tag!==3)throw Error(v(188));return a.stateNode.current===a?e:t}function Jf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Jf(e),t!==null)return t;e=e.sibling}return null}var J=Object.assign,$y=Symbol.for("react.element"),Si=Symbol.for("react.transitional.element"),al=Symbol.for("react.portal"),$a=Symbol.for("react.fragment"),Kf=Symbol.for("react.strict_mode"),rr=Symbol.for("react.profiler"),Zf=Symbol.for("react.consumer"),xt=Symbol.for("react.context"),iu=Symbol.for("react.forward_ref"),ur=Symbol.for("react.suspense"),cr=Symbol.for("react.suspense_list"),su=Symbol.for("react.memo"),Bt=Symbol.for("react.lazy"),dr=Symbol.for("react.activity"),eb=Symbol.for("react.memo_cache_sentinel"),xd=Symbol.iterator;function Wn(e){if(e===null||typeof e!=="object")return null;return e=xd&&e[xd]||e["@@iterator"],typeof e==="function"?e:null}var tb=Symbol.for("react.client.reference");function fr(e){if(e==null)return null;if(typeof e==="function")return e.$$typeof===tb?null:e.displayName||e.name||null;if(typeof e==="string")return e;switch(e){case $a:return"Fragment";case rr:return"Profiler";case Kf:return"StrictMode";case ur:return"Suspense";case cr:return"SuspenseList";case dr:return"Activity"}if(typeof e==="object")switch(e.$$typeof){case al:return"Portal";case xt:return e.displayName||"Context";case Zf:return(e._context.displayName||"Context")+".Consumer";case iu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case su:return t=e.displayName||null,t!==null?t:fr(e.type)||"Memo";case Bt:t=e._payload,e=e._init;try{return fr(e(t))}catch(a){}}return null}var nl=Array.isArray,M=li,N=Do,wa={pending:!1,data:null,method:null,action:null},pr=[],en=-1;function dt(e){return{current:e}}function re(e){0>en||(e.current=pr[en],pr[en]=null,en--)}function G(e,t){en++,pr[en]=e.current,e.current=t}var ct=dt(null),Tl=dt(null),Ft=dt(null),Wi=dt(null);function Ii(e,t){switch(G(Ft,t),G(Tl,e),G(ct,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)?(e=e.namespaceURI)?Cf(e):0:0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Cf(t),e=pm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}re(ct),G(ct,e)}function gn(){re(ct),re(Tl),re(Ft)}function hr(e){e.memoizedState!==null&&G(Wi,e);var t=ct.current,a=pm(t,e.type);t!==a&&(G(Tl,e),G(ct,a))}function Pi(e){Tl.current===e&&(re(ct),re(Tl)),Wi.current===e&&(re(Wi),Ll._currentValue=wa)}var Oo,wd;function ba(e){if(Oo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Oo=t&&t[1]||"",wd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Oo+e+wd}var zo=!1;function _o(e,t){if(!e||zo)return"";zo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(m){var p=m}Reflect.construct(e,[],y)}else{try{y.call()}catch(m){p=m}e.call(y.prototype)}}else{try{throw Error()}catch(m){p=m}(y=e())&&typeof y.catch==="function"&&y.catch(function(){})}}catch(m){if(m&&p&&typeof m.stack==="string")return[m.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],o=i[1];if(s&&o){var r=s.split(`
`),u=o.split(`
`);for(l=n=0;n<r.length&&!r[n].includes("DetermineComponentFrameRoot");)n++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(n===r.length||l===u.length)for(n=r.length-1,l=u.length-1;1<=n&&0<=l&&r[n]!==u[l];)l--;for(;1<=n&&0<=l;n--,l--)if(r[n]!==u[l]){if(n!==1||l!==1)do if(n--,l--,0>l||r[n]!==u[l]){var f=`
`+r[n].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=n&&0<=l);break}}}finally{zo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ba(a):""}function ab(e,t){switch(e.tag){case 26:case 27:case 5:return ba(e.type);case 16:return ba("Lazy");case 13:return e.child!==t&&t!==null?ba("Suspense Fallback"):ba("Suspense");case 19:return ba("SuspenseList");case 0:case 15:return _o(e.type,!1);case 11:return _o(e.type.render,!1);case 1:return _o(e.type,!0);case 31:return ba("Activity");default:return""}}function Ed(e){try{var t="",a=null;do t+=ab(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var mr=Object.prototype.hasOwnProperty,ou=ma,Ro=yi,nb=gi,lb=vi,ze=Ie,ib=bi,Ff=pi,Wf=mi,$i=ha,sb=hi,If=fi,ob=void 0,rb=void 0,ql=null,_e=null;function Xt(e){if(typeof ob==="function"&&rb(e),_e&&typeof _e.setStrictMode==="function")try{_e.setStrictMode(ql,e)}catch(t){}}var Re=Math.clz32?Math.clz32:db,{log:ub,LN2:cb}=Math;function db(e){return e>>>=0,e===0?32:31-(ub(e)/cb|0)|0}var xi=256,wi=262144,Ei=4194304;function va(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function As(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~i,n!==0?l=va(n):(s&=o,s!==0?l=va(s):a||(a=o&~e,a!==0&&(l=va(a))))):(o=n&~i,o!==0?l=va(o):s!==0?l=va(s):a||(a=n&~e,a!==0&&(l=va(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function Ul(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function fb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pf(){var e=Ei;return Ei<<=1,(Ei&62914560)===0&&(Ei=4194304),e}function Ho(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Ms(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pb(e,t,a,n,l,i){var s=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var{entanglements:o,expirationTimes:r,hiddenUpdates:u}=e;for(a=s&~a;0<a;){var f=31-Re(a),y=1<<f;o[f]=0,r[f]=-1;var p=u[f];if(p!==null)for(u[f]=null,f=0;f<p.length;f++){var m=p[f];m!==null&&(m.lane&=-536870913)}a&=~y}n!==0&&$f(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function $f(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Re(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function ep(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Re(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function tp(e,t){var a=t&-t;return a=(a&42)!==0?1:ap(a),(a&(e.suspendedLanes|t))!==0?0:a}function ap(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ru(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function np(){var e=N.p;if(e!==0)return e;return e=window.event,e===void 0?32:wm(e.type)}function Td(e,t){var a=N.p;try{return N.p=e,t()}finally{N.p=a}}var sa=Math.random().toString(36).slice(2),ce="__reactFiber$"+sa,Ae="__reactProps$"+sa,Ql="__reactContainer$"+sa,yr="__reactEvents$"+sa,hb="__reactListeners$"+sa,mb="__reactHandles$"+sa,Ad="__reactResources$"+sa,Yl="__reactMarker$"+sa;function uu(e){delete e[ce],delete e[Ae],delete e[yr],delete e[hb],delete e[mb]}function tn(e){var t=e[ce];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Ql]||a[ce]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=_f(e);e!==null;){if(a=e[ce])return a;e=_f(e)}return t}e=a,a=e.parentNode}return null}function On(e){if(e=e[ce]||e[Ql]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ll(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(v(33))}function fn(e){var t=e[Ad];return t||(t=e[Ad]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function oe(e){e[Yl]=!0}var lp=new Set,ip={};function Ha(e,t){Sn(e,t),Sn(e+"Capture",t)}function Sn(e,t){ip[e]=t;for(e=0;e<t.length;e++)lp.add(t[e])}var yb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Md={},Cd={};function bb(e){if(mr.call(Cd,e))return!0;if(mr.call(Md,e))return!1;if(yb.test(e))return Cd[e]=!0;return Md[e]=!0,!1}function Hi(e,t,a){if(bb(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Ti(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ht(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function Ue(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sp(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function vb(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get==="function"&&typeof n.set==="function"){var{get:l,set:i}=n;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){a=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function br(e){if(!e._valueTracker){var t=sp(e)?"checked":"value";e._valueTracker=vb(e,t,""+e[t])}}function op(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=sp(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function es(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch(t){return e.body}}var gb=/[\n"\\]/g;function Ge(e){return e.replace(gb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vr(e,t,a,n,l,i,s,o){if(e.name="",s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"?e.type=s:e.removeAttribute("type"),t!=null)if(s==="number"){if(t===0&&e.value===""||e.value!=t)e.value=""+Ue(t)}else e.value!==""+Ue(t)&&(e.value=""+Ue(t));else s!=="submit"&&s!=="reset"||e.removeAttribute("value");t!=null?gr(e,s,Ue(t)):a!=null?gr(e,s,Ue(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!=="function"&&typeof l!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?e.name=""+Ue(o):e.removeAttribute("name")}function rp(e,t,a,n,l,i,s,o){if(i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!==void 0&&t!==null)){br(e);return}a=a!=null?""+Ue(a):"",t=t!=null?""+Ue(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}n=n!=null?n:l,n=typeof n!=="function"&&typeof n!=="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"&&(e.name=s),br(e)}function gr(e,t,a){t==="number"&&es(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function pn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{a=""+Ue(a),t=null;for(l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function up(e,t,a){if(t!=null&&(t=""+Ue(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Ue(a):""}function cp(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(v(92));if(nl(n)){if(1<n.length)throw Error(v(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Ue(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),br(e)}function xn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Sb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function kd(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a==="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!=="number"||a===0||Sb.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function dp(e,t,a){if(t!=null&&typeof t!=="object")throw Error(v(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&kd(e,l,n)}else for(var i in t)t.hasOwnProperty(i)&&kd(e,i,t[i])}function cu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Li(e){return wb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wt(){}var Sr=null;function du(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var an=null,hn=null;function Dd(e){var t=On(e);if(t&&(e=t.stateNode)){var a=e[Ae]||null;e:switch(e=t.stateNode,t.type){case"input":if(vr(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;a=a.querySelectorAll('input[name="'+Ge(""+t)+'"][type="radio"]');for(t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[Ae]||null;if(!l)throw Error(v(90));vr(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&op(n)}break e;case"textarea":up(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&pn(e,!!a.multiple,t,!1)}}}var Lo=!1;function fp(e,t,a){if(Lo)return e(t,a);Lo=!0;try{var n=e(t);return n}finally{if(Lo=!1,an!==null||hn!==null){if(Bs(),an&&(t=an,e=hn,hn=an=null,Dd(t),e))for(t=0;t<e.length;t++)Dd(e[t])}}}function Al(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ae]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!=="function")throw Error(v(231,t,typeof a));return a}var Ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xr=!1;if(Ct)try{ga={},Object.defineProperty(ga,"passive",{get:function(){xr=!0}}),window.addEventListener("test",ga,ga),window.removeEventListener("test",ga,ga)}catch(e){xr=!1}var ga,Vt=null,fu=null,Ni=null;function pp(){if(Ni)return Ni;var e,t=fu,a=t.length,n,l="value"in Vt?Vt.value:Vt.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===l[i-n];n++);return Ni=l.slice(e,1<n?1-n:void 0)}function ji(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ai(){return!0}function Od(){return!1}function Me(e){function t(a,n,l,i,s){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ai:Od,this.isPropagationStopped=Od,this}return J(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ai)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!=="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ai)},persist:function(){},isPersistent:Ai}),t}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cs=Me(La),Gl=J({},La,{view:0,detail:0}),Eb=Me(Gl),No,jo,In,ks=J({},Gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){if("movementX"in e)return e.movementX;return e!==In&&(In&&e.type==="mousemove"?(No=e.screenX-In.screenX,jo=e.screenY-In.screenY):jo=No=0,In=e),No},movementY:function(e){return"movementY"in e?e.movementY:jo}}),zd=Me(ks),Tb=J({},ks,{dataTransfer:0}),Ab=Me(Tb),Mb=J({},Gl,{relatedTarget:0}),Bo=Me(Mb),Cb=J({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),kb=Me(Cb),Db=J({},La,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ob=Me(Db),zb=J({},La,{data:0}),_d=Me(zb),_b={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Hb[e])?!!t[e]:!1}function pu(){return Lb}var Nb=J({},Gl,{key:function(e){if(e.key){var t=_b[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ji(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pu,charCode:function(e){return e.type==="keypress"?ji(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ji(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jb=Me(Nb),Bb=J({},ks,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rd=Me(Bb),qb=J({},Gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pu}),Ub=Me(qb),Qb=J({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yb=Me(Qb),Gb=J({},ks,{deltaX:function(e){return"deltaX"in e?e.deltaX:("wheelDeltaX"in e)?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:("wheelDeltaY"in e)?-e.wheelDeltaY:("wheelDelta"in e)?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xb=Me(Gb),Vb=J({},La,{newState:0,oldState:0}),Jb=Me(Vb),Kb=[9,13,27,32],hu=Ct&&"CompositionEvent"in window,dl=null;Ct&&"documentMode"in document&&(dl=document.documentMode);var Zb=Ct&&"TextEvent"in window&&!dl,hp=Ct&&(!hu||dl&&8<dl&&11>=dl),Hd=String.fromCharCode(32),Ld=!1;function mp(e,t){switch(e){case"keyup":return Kb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yp(e){return e=e.detail,typeof e==="object"&&"data"in e?e.data:null}var nn=!1;function Fb(e,t){switch(e){case"compositionend":return yp(t);case"keypress":if(t.which!==32)return null;return Ld=!0,Hd;case"textInput":return e=t.data,e===Hd&&Ld?null:e;default:return null}}function Wb(e,t){if(nn)return e==="compositionend"||!hu&&mp(e,t)?(e=pp(),Ni=fu=Vt=null,nn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return hp&&t.locale!=="ko"?null:t.data;default:return null}}var Ib={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ib[e.type]:t==="textarea"?!0:!1}function bp(e,t,a,n){an?hn?hn.push(n):hn=[n]:an=n,t=vs(t,"onChange"),0<t.length&&(a=new Cs("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var fl=null,Ml=null;function Pb(e){um(e,0)}function Ds(e){var t=ll(e);if(op(t))return e}function jd(e,t){if(e==="change")return t}var vp=!1;if(Ct){if(Ct){if(sl="oninput"in document,!sl)Bi=document.createElement("div"),Bi.setAttribute("oninput","return;"),sl=typeof Bi.oninput==="function";il=sl}else il=!1;vp=il&&(!document.documentMode||9<document.documentMode)}var il,sl,Bi;function Bd(){fl&&(fl.detachEvent("onpropertychange",gp),Ml=fl=null)}function gp(e){if(e.propertyName==="value"&&Ds(Ml)){var t=[];bp(t,Ml,e,du(e)),fp(Pb,t)}}function $b(e,t,a){e==="focusin"?(Bd(),fl=t,Ml=a,fl.attachEvent("onpropertychange",gp)):e==="focusout"&&Bd()}function ev(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ds(Ml)}function tv(e,t){if(e==="click")return Ds(t)}function av(e,t){if(e==="input"||e==="change")return Ds(t)}function nv(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var He=typeof Object.is==="function"?Object.is:nv;function Cl(e,t){if(He(e,t))return!0;if(typeof e!=="object"||e===null||typeof t!=="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!mr.call(t,l)||!He(e[l],t[l]))return!1}return!0}function qd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ud(e,t){var a=qd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=qd(a)}}function Sp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Sp(e,t.parentNode):("contains"in e)?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=es(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href==="string"}catch(n){a=!1}if(a)e=t.contentWindow;else break;t=es(e.document)}return t}function mu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var lv=Ct&&"documentMode"in document&&11>=document.documentMode,ln=null,wr=null,pl=null,Er=!1;function Qd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Er||ln==null||ln!==es(n)||(n=ln,("selectionStart"in n)&&mu(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),pl&&Cl(pl,n)||(pl=n,n=vs(wr,"onSelect"),0<n.length&&(t=new Cs("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=ln)))}function ya(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var sn={animationend:ya("Animation","AnimationEnd"),animationiteration:ya("Animation","AnimationIteration"),animationstart:ya("Animation","AnimationStart"),transitionrun:ya("Transition","TransitionRun"),transitionstart:ya("Transition","TransitionStart"),transitioncancel:ya("Transition","TransitionCancel"),transitionend:ya("Transition","TransitionEnd")},qo={},wp={};Ct&&(wp=document.createElement("div").style,("AnimationEvent"in window)||(delete sn.animationend.animation,delete sn.animationiteration.animation,delete sn.animationstart.animation),("TransitionEvent"in window)||delete sn.transitionend.transition);function Na(e){if(qo[e])return qo[e];if(!sn[e])return e;var t=sn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in wp)return qo[e]=t[a];return e}var Ep=Na("animationend"),Tp=Na("animationiteration"),Ap=Na("animationstart"),iv=Na("transitionrun"),sv=Na("transitionstart"),ov=Na("transitioncancel"),Mp=Na("transitionend"),Cp=new Map,Tr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Tr.push("scrollEnd");function et(e,t){Cp.set(e,t),Ha(t,[e])}var ts=typeof reportError==="function"?reportError:function(e){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e==="object"&&e!==null&&typeof e.message==="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",e);return}console.error(e)},qe=[],on=0,yu=0;function Os(){for(var e=on,t=yu=on=0;t<e;){var a=qe[t];qe[t++]=null;var n=qe[t];qe[t++]=null;var l=qe[t];qe[t++]=null;var i=qe[t];if(qe[t++]=null,n!==null&&l!==null){var s=n.pending;s===null?l.next=l:(l.next=s.next,s.next=l),n.pending=l}i!==0&&kp(a,l,i)}}function zs(e,t,a,n){qe[on++]=e,qe[on++]=t,qe[on++]=a,qe[on++]=n,yu|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function bu(e,t,a,n){return zs(e,t,a,n),as(e)}function ja(e,t){return zs(e,null,null,t),as(e)}function kp(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-Re(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function as(e){if(50<wl)throw wl=0,Vr=null,Error(v(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rn={};function rv(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function De(e,t,a,n){return new rv(e,t,a,n)}function vu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Tt(e,t){var a=e.alternate;return a===null?(a=De(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Dp(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function qi(e,t,a,n,l,i){var s=0;if(n=e,typeof e==="function")vu(e)&&(s=1);else if(typeof e==="string")s=hg(e,a,ct.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case dr:return e=De(31,a,t,l),e.elementType=dr,e.lanes=i,e;case $a:return Ea(a.children,l,i,t);case Kf:s=8,l|=24;break;case rr:return e=De(12,a,t,l|2),e.elementType=rr,e.lanes=i,e;case ur:return e=De(13,a,t,l),e.elementType=ur,e.lanes=i,e;case cr:return e=De(19,a,t,l),e.elementType=cr,e.lanes=i,e;default:if(typeof e==="object"&&e!==null)switch(e.$$typeof){case xt:s=10;break e;case Zf:s=9;break e;case iu:s=11;break e;case su:s=14;break e;case Bt:s=16,n=null;break e}s=29,a=Error(v(130,e===null?"null":typeof e,"")),n=null}return t=De(s,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function Ea(e,t,a,n){return e=De(7,e,n,t),e.lanes=a,e}function Uo(e,t,a){return e=De(6,e,null,t),e.lanes=a,e}function Op(e){var t=De(18,null,null,0);return t.stateNode=e,t}function Qo(e,t,a){return t=De(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yd=new WeakMap;function Xe(e,t){if(typeof e==="object"&&e!==null){var a=Yd.get(e);if(a!==void 0)return a;return t={value:e,source:t,stack:Ed(t)},Yd.set(e,t),t}return{value:e,source:t,stack:Ed(t)}}var un=[],cn=0,ns=null,kl=0,Qe=[],Ye=0,aa=null,ot=1,rt="";function gt(e,t){un[cn++]=kl,un[cn++]=ns,ns=e,kl=t}function zp(e,t,a){Qe[Ye++]=ot,Qe[Ye++]=rt,Qe[Ye++]=aa,aa=e;var n=ot;e=rt;var l=32-Re(n)-1;n&=~(1<<l),a+=1;var i=32-Re(t)+l;if(30<i){var s=l-l%5;i=(n&(1<<s)-1).toString(32),n>>=s,l-=s,ot=1<<32-Re(t)+l|a<<l|n,rt=i+e}else ot=1<<i|a<<l|n,rt=e}function gu(e){e.return!==null&&(gt(e,1),zp(e,1,0))}function Su(e){for(;e===ns;)ns=un[--cn],un[cn]=null,kl=un[--cn],un[cn]=null;for(;e===aa;)aa=Qe[--Ye],Qe[Ye]=null,rt=Qe[--Ye],Qe[Ye]=null,ot=Qe[--Ye],Qe[Ye]=null}function _p(e,t){Qe[Ye++]=ot,Qe[Ye++]=rt,Qe[Ye++]=aa,ot=t.id,rt=t.overflow,aa=e}var de=null,V=null,H=!1,Wt=null,Ve=!1,Ar=Error(v(519));function na(e){var t=Error(v(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Dl(Xe(t,e)),Ar}function Gd(e){var{stateNode:t,type:a,memoizedProps:n}=e;switch(t[ce]=e,t[Ae]=n,a){case"dialog":O("cancel",t),O("close",t);break;case"iframe":case"object":case"embed":O("load",t);break;case"video":case"audio":for(a=0;a<Rl.length;a++)O(Rl[a],t);break;case"source":O("error",t);break;case"img":case"image":case"link":O("error",t),O("load",t);break;case"details":O("toggle",t);break;case"input":O("invalid",t),rp(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":O("invalid",t);break;case"textarea":O("invalid",t),cp(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!=="string"&&typeof a!=="number"&&typeof a!=="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||fm(t.textContent,a)?(n.popover!=null&&(O("beforetoggle",t),O("toggle",t)),n.onScroll!=null&&O("scroll",t),n.onScrollEnd!=null&&O("scrollend",t),n.onClick!=null&&(t.onclick=wt),t=!0):t=!1,t||na(e,!0)}function Xd(e){for(de=e.return;de;)switch(de.tag){case 5:case 31:case 13:Ve=!1;return;case 27:case 3:Ve=!0;return;default:de=de.return}}function Za(e){if(e!==de)return!1;if(!H)return Xd(e),H=!0,!1;var t=e.tag,a;if(a=t!==3&&t!==27){if(a=t===5)a=e.type,a=!(a!=="form"&&a!=="button")||Pr(e.type,e.memoizedProps);a=!a}if(a&&V&&na(e),Xd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));V=zf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));V=zf(e)}else t===27?(t=V,oa(e.type)?(e=au,au=null,V=e):V=t):V=de?Ze(e.stateNode.nextSibling):null;return!0}function Da(){V=de=null,H=!1}function Yo(){var e=Wt;return e!==null&&(Ee===null?Ee=e:Ee.push.apply(Ee,e),Wt=null),e}function Dl(e){Wt===null?Wt=[e]:Wt.push(e)}var Mr=dt(null),Ba=null,Et=null;function Ut(e,t,a){G(Mr,t._currentValue),t._currentValue=a}function At(e){e._currentValue=Mr.current,re(Mr)}function Cr(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function kr(e,t,a,n){var l=e.child;l!==null&&(l.return=e);for(;l!==null;){var i=l.dependencies;if(i!==null){var s=l.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=l;for(var r=0;r<t.length;r++)if(o.context===t[r]){i.lanes|=a,o=i.alternate,o!==null&&(o.lanes|=a),Cr(i.return,a,e),n||(s=null);break e}i=o.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(v(341));s.lanes|=a,i=s.alternate,i!==null&&(i.lanes|=a),Cr(s,a,e),s=null}else s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function zn(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(v(387));if(s=s.memoizedProps,s!==null){var o=l.type;He(l.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(l===Wi.current){if(s=l.alternate,s===null)throw Error(v(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ll):e=[Ll])}l=l.return}e!==null&&kr(t,e,a,n),t.flags|=262144}function ls(e){for(e=e.firstContext;e!==null;){if(!He(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Oa(e){Ba=e,Et=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function fe(e){return Rp(Ba,e)}function Mi(e,t){return Ba===null&&Oa(e),Rp(e,t)}function Rp(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Et===null){if(e===null)throw Error(v(308));Et=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Et=Et.next=t;return a}var uv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},cv=ma,dv=ha,ne={$$typeof:xt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xu(){return{controller:new uv,data:new Map,refCount:0}}function Xl(e){e.refCount--,e.refCount===0&&cv(dv,function(){e.controller.abort()})}var hl=null,Dr=0,wn=0,mn=null;function fv(e,t){if(hl===null){var a=hl=[];Dr=0,wn=Ju(),mn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Dr++,t.then(Vd,Vd),t}function Vd(){if(--Dr===0&&hl!==null){mn!==null&&(mn.status="fulfilled");var e=hl;hl=null,wn=0,mn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pv(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){n.status="rejected",n.reason=l;for(l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Jd=M.S;M.S=function(e,t){Xh=ze(),typeof t==="object"&&t!==null&&typeof t.then==="function"&&fv(e,t),Jd!==null&&Jd(e,t)};var Ta=dt(null);function wu(){var e=Ta.current;return e!==null?e:Y.pooledCache}function Ui(e,t){t===null?G(Ta,Ta.current):G(Ta,t.pool)}function Hp(){var e=wu();return e===null?null:{parent:ne._currentValue,pool:e}}var _n=Error(v(460)),Eu=Error(v(474)),_s=Error(v(542)),is={then:function(){}};function Kd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Lp(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(wt,wt),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Fd(e),e;default:if(typeof t.status==="string")t.then(wt,wt);else{if(e=Y,e!==null&&100<e.shellSuspendCounter)throw Error(v(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Fd(e),e}throw Aa=t,_n}}function Sa(e){try{var t=e._init;return t(e._payload)}catch(a){if(a!==null&&typeof a==="object"&&typeof a.then==="function")throw Aa=a,_n;throw a}}var Aa=null;function Zd(){if(Aa===null)throw Error(v(459));var e=Aa;return Aa=null,e}function Fd(e){if(e===_n||e===_s)throw Error(v(483))}var yn=null,Ol=0;function Ci(e){var t=Ol;return Ol+=1,yn===null&&(yn=[]),Lp(yn,e,t)}function Pn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ki(e,t){if(t.$$typeof===$y)throw Error(v(525));throw e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Np(e){function t(d,c){if(e){var h=d.deletions;h===null?(d.deletions=[c],d.flags|=16):h.push(c)}}function a(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function n(d){for(var c=new Map;d!==null;)d.key!==null?c.set(d.key,d):c.set(d.index,d),d=d.sibling;return c}function l(d,c){return d=Tt(d,c),d.index=0,d.sibling=null,d}function i(d,c,h){if(d.index=h,!e)return d.flags|=1048576,c;if(h=d.alternate,h!==null)return h=h.index,h<c?(d.flags|=67108866,c):h;return d.flags|=67108866,c}function s(d){return e&&d.alternate===null&&(d.flags|=67108866),d}function o(d,c,h,b){if(c===null||c.tag!==6)return c=Uo(h,d.mode,b),c.return=d,c;return c=l(c,h),c.return=d,c}function r(d,c,h,b){var w=h.type;if(w===$a)return f(d,c,h.props.children,b,h.key);if(c!==null&&(c.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Bt&&Sa(w)===c.type))return c=l(c,h.props),Pn(c,h),c.return=d,c;return c=qi(h.type,h.key,h.props,null,d.mode,b),Pn(c,h),c.return=d,c}function u(d,c,h,b){if(c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation)return c=Qo(h,d.mode,b),c.return=d,c;return c=l(c,h.children||[]),c.return=d,c}function f(d,c,h,b,w){if(c===null||c.tag!==7)return c=Ea(h,d.mode,b,w),c.return=d,c;return c=l(c,h),c.return=d,c}function y(d,c,h){if(typeof c==="string"&&c!==""||typeof c==="number"||typeof c==="bigint")return c=Uo(""+c,d.mode,h),c.return=d,c;if(typeof c==="object"&&c!==null){switch(c.$$typeof){case Si:return h=qi(c.type,c.key,c.props,null,d.mode,h),Pn(h,c),h.return=d,h;case al:return c=Qo(c,d.mode,h),c.return=d,c;case Bt:return c=Sa(c),y(d,c,h)}if(nl(c)||Wn(c))return c=Ea(c,d.mode,h,null),c.return=d,c;if(typeof c.then==="function")return y(d,Ci(c),h);if(c.$$typeof===xt)return y(d,Mi(d,c),h);ki(d,c)}return null}function p(d,c,h,b){var w=c!==null?c.key:null;if(typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint")return w!==null?null:o(d,c,""+h,b);if(typeof h==="object"&&h!==null){switch(h.$$typeof){case Si:return h.key===w?r(d,c,h,b):null;case al:return h.key===w?u(d,c,h,b):null;case Bt:return h=Sa(h),p(d,c,h,b)}if(nl(h)||Wn(h))return w!==null?null:f(d,c,h,b,null);if(typeof h.then==="function")return p(d,c,Ci(h),b);if(h.$$typeof===xt)return p(d,c,Mi(d,h),b);ki(d,h)}return null}function m(d,c,h,b,w){if(typeof b==="string"&&b!==""||typeof b==="number"||typeof b==="bigint")return d=d.get(h)||null,o(c,d,""+b,w);if(typeof b==="object"&&b!==null){switch(b.$$typeof){case Si:return d=d.get(b.key===null?h:b.key)||null,r(c,d,b,w);case al:return d=d.get(b.key===null?h:b.key)||null,u(c,d,b,w);case Bt:return b=Sa(b),m(d,c,h,b,w)}if(nl(b)||Wn(b))return d=d.get(h)||null,f(c,d,b,w,null);if(typeof b.then==="function")return m(d,c,h,Ci(b),w);if(b.$$typeof===xt)return m(d,c,h,Mi(c,b),w);ki(c,b)}return null}function g(d,c,h,b){for(var w=null,T=null,x=c,E=c=0,A=null;x!==null&&E<h.length;E++){x.index>E?(A=x,x=null):A=x.sibling;var D=p(d,x,h[E],b);if(D===null){x===null&&(x=A);break}e&&x&&D.alternate===null&&t(d,x),c=i(D,c,E),T===null?w=D:T.sibling=D,T=D,x=A}if(E===h.length)return a(d,x),H&&gt(d,E),w;if(x===null){for(;E<h.length;E++)x=y(d,h[E],b),x!==null&&(c=i(x,c,E),T===null?w=x:T.sibling=x,T=x);return H&&gt(d,E),w}for(x=n(x);E<h.length;E++)A=m(x,d,E,h[E],b),A!==null&&(e&&A.alternate!==null&&x.delete(A.key===null?E:A.key),c=i(A,c,E),T===null?w=A:T.sibling=A,T=A);return e&&x.forEach(function(Z){return t(d,Z)}),H&&gt(d,E),w}function S(d,c,h,b){if(h==null)throw Error(v(151));for(var w=null,T=null,x=c,E=c=0,A=null,D=h.next();x!==null&&!D.done;E++,D=h.next()){x.index>E?(A=x,x=null):A=x.sibling;var Z=p(d,x,D.value,b);if(Z===null){x===null&&(x=A);break}e&&x&&Z.alternate===null&&t(d,x),c=i(Z,c,E),T===null?w=Z:T.sibling=Z,T=Z,x=A}if(D.done)return a(d,x),H&&gt(d,E),w;if(x===null){for(;!D.done;E++,D=h.next())D=y(d,D.value,b),D!==null&&(c=i(D,c,E),T===null?w=D:T.sibling=D,T=D);return H&&gt(d,E),w}for(x=n(x);!D.done;E++,D=h.next())D=m(x,d,E,D.value,b),D!==null&&(e&&D.alternate!==null&&x.delete(D.key===null?E:D.key),c=i(D,c,E),T===null?w=D:T.sibling=D,T=D);return e&&x.forEach(function(tt){return t(d,tt)}),H&&gt(d,E),w}function C(d,c,h,b){if(typeof h==="object"&&h!==null&&h.type===$a&&h.key===null&&(h=h.props.children),typeof h==="object"&&h!==null){switch(h.$$typeof){case Si:e:{for(var w=h.key;c!==null;){if(c.key===w){if(w=h.type,w===$a){if(c.tag===7){a(d,c.sibling),b=l(c,h.props.children),b.return=d,d=b;break e}}else if(c.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Bt&&Sa(w)===c.type){a(d,c.sibling),b=l(c,h.props),Pn(b,h),b.return=d,d=b;break e}a(d,c);break}else t(d,c);c=c.sibling}h.type===$a?(b=Ea(h.props.children,d.mode,b,h.key),b.return=d,d=b):(b=qi(h.type,h.key,h.props,null,d.mode,b),Pn(b,h),b.return=d,d=b)}return s(d);case al:e:{for(w=h.key;c!==null;){if(c.key===w)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){a(d,c.sibling),b=l(c,h.children||[]),b.return=d,d=b;break e}else{a(d,c);break}else t(d,c);c=c.sibling}b=Qo(h,d.mode,b),b.return=d,d=b}return s(d);case Bt:return h=Sa(h),C(d,c,h,b)}if(nl(h))return g(d,c,h,b);if(Wn(h)){if(w=Wn(h),typeof w!=="function")throw Error(v(150));return h=w.call(h),S(d,c,h,b)}if(typeof h.then==="function")return C(d,c,Ci(h),b);if(h.$$typeof===xt)return C(d,c,Mi(d,h),b);ki(d,h)}return typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint"?(h=""+h,c!==null&&c.tag===6?(a(d,c.sibling),b=l(c,h),b.return=d,d=b):(a(d,c),b=Uo(h,d.mode,b),b.return=d,d=b),s(d)):a(d,c)}return function(d,c,h,b){try{Ol=0;var w=C(d,c,h,b);return yn=null,w}catch(x){if(x===_n||x===_s)throw x;var T=De(29,x,null,d.mode);return T.lanes=b,T.return=d,T}finally{}}}var za=Np(!0),jp=Np(!1),qt=!1;function Tu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Or(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ca(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(L&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=as(e),kp(e,null,a),t}return zs(e,n,t,a),as(e)}function ml(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ep(e,a)}}function Go(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var zr=!1;function yl(){if(zr){var e=mn;if(e!==null)throw e}}function bl(e,t,a,n){zr=!1;var l=e.updateQueue;qt=!1;var{firstBaseUpdate:i,lastBaseUpdate:s}=l,o=l.shared.pending;if(o!==null){l.shared.pending=null;var r=o,u=r.next;r.next=null,s===null?i=u:s.next=u,s=r;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==s&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=r))}if(i!==null){var y=l.baseState;s=0,f=u=r=null,o=i;do{var p=o.lane&-536870913,m=p!==o.lane;if(m?(R&p)===p:(n&p)===p){p!==0&&p===wn&&(zr=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var g=e,S=o;p=t;var C=a;switch(S.tag){case 1:if(g=S.payload,typeof g==="function"){y=g.call(C,y,p);break e}y=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,p=typeof g==="function"?g.call(C,y,p):g,p===null||p===void 0)break e;y=J({},y,p);break e;case 2:qt=!0}}p=o.callback,p!==null&&(e.flags|=64,m&&(e.flags|=8192),m=l.callbacks,m===null?l.callbacks=[p]:m.push(p))}else m={lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=m,r=y):f=f.next=m,s|=p;if(o=o.next,o===null)if(o=l.shared.pending,o===null)break;else m=o,o=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}while(1);f===null&&(r=y),l.baseState=r,l.firstBaseUpdate=u,l.lastBaseUpdate=f,i===null&&(l.shared.lanes=0),ia|=s,e.lanes=s,e.memoizedState=y}}function Bp(e,t){if(typeof e!=="function")throw Error(v(191,e));e.call(t)}function qp(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Bp(a[e],t)}var En=dt(null),ss=dt(0);function Wd(e,t){e=zt,G(ss,e),G(En,t),zt=e|t.baseLanes}function _r(){G(ss,zt),G(En,En.current)}function Au(){zt=ss.current,re(En),re(ss)}var Le=dt(null),Je=null;function Qt(e){var t=e.alternate;G(P,P.current&1),G(Le,e),Je===null&&(t===null||En.current!==null?Je=e:t.memoizedState!==null&&(Je=e))}function Rr(e){G(P,P.current),G(Le,e),Je===null&&(Je=e)}function Up(e){e.tag===22?(G(P,P.current),G(Le,e),Je===null&&(Je=e)):Yt(e)}function Yt(){G(P,P.current),G(Le,Le.current)}function ke(e){re(Le),Je===e&&(Je=null),re(P)}var P=dt(0);function os(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||eu(a)||tu(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var kt=0,k=null,Q=null,te=null,rs=!1,bn=!1,_a=!1,us=0,zl=0,vn=null,hv=0;function W(){throw Error(v(321))}function Mu(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!He(e[a],t[a]))return!1;return!0}function Cu(e,t,a,n,l,i){return kt=i,k=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?bh:Bu,_a=!1,i=a(n,l),_a=!1,bn&&(i=Yp(t,a,n,l)),Qp(e),i}function Qp(e){M.H=_l;var t=Q!==null&&Q.next!==null;if(kt=0,te=Q=k=null,rs=!1,zl=0,vn=null,t)throw Error(v(300));e===null||le||(e=e.dependencies,e!==null&&ls(e)&&(le=!0))}function Yp(e,t,a,n){k=e;var l=0;do{if(bn&&(vn=null),zl=0,bn=!1,25<=l)throw Error(v(301));if(l+=1,te=Q=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}M.H=vh,i=t(a,n)}while(bn);return i}function mv(){var e=M.H,t=e.useState()[0];return t=typeof t.then==="function"?Vl(t):t,e=e.useState()[0],(Q!==null?Q.memoizedState:null)!==e&&(k.flags|=1024),t}function ku(){var e=us!==0;return us=0,e}function Du(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Ou(e){if(rs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}rs=!1}kt=0,te=Q=k=null,bn=!1,zl=us=0,vn=null}function ge(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?k.memoizedState=te=e:te=te.next=e,te}function ee(){if(Q===null){var e=k.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=te===null?k.memoizedState:te.next;if(t!==null)te=t,Q=e;else{if(e===null){if(k.alternate===null)throw Error(v(467));throw Error(v(310))}Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},te===null?k.memoizedState=te=e:te=te.next=e}return te}function Rs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(e){var t=zl;return zl+=1,vn===null&&(vn=[]),e=Lp(vn,e,t),t=k,(te===null?t.memoizedState:te.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?bh:Bu),e}function Hs(e){if(e!==null&&typeof e==="object"){if(typeof e.then==="function")return Vl(e);if(e.$$typeof===xt)return fe(e)}throw Error(v(438,String(e)))}function zu(e){var t=null,a=k.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=k.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Rs(),k.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=eb;return t.index++,a}function Dt(e,t){return typeof t==="function"?t(e):t}function Qi(e){var t=ee();return _u(t,Q,e)}function _u(e,t,a){var n=e.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var s=l.next;l.next=i.next,i.next=s}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var o=s=null,r=null,u=t,f=!1;do{var y=u.lane&-536870913;if(y!==u.lane?(R&y)===y:(kt&y)===y){var p=u.revertLane;if(p===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),y===wn&&(f=!0);else if((kt&p)===p){u=u.next,p===wn&&(f=!0);continue}else y={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},r===null?(o=r=y,s=i):r=r.next=y,k.lanes|=p,ia|=p;y=u.action,_a&&a(i,y),i=u.hasEagerState?u.eagerState:a(i,y)}else p={lane:y,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},r===null?(o=r=p,s=i):r=r.next=p,k.lanes|=y,ia|=y;u=u.next}while(u!==null&&u!==t);if(r===null?s=i:r.next=o,!He(i,e.memoizedState)&&(le=!0,f&&(a=mn,a!==null)))throw a;e.memoizedState=i,e.baseState=s,e.baseQueue=r,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Xo(e){var t=ee(),a=t.queue;if(a===null)throw Error(v(311));a.lastRenderedReducer=e;var{dispatch:n,pending:l}=a,i=t.memoizedState;if(l!==null){a.pending=null;var s=l=l.next;do i=e(i,s.action),s=s.next;while(s!==l);He(i,t.memoizedState)||(le=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function Gp(e,t,a){var n=k,l=ee(),i=H;if(i){if(a===void 0)throw Error(v(407));a=a()}else a=t();var s=!He((Q||l).memoizedState,a);if(s&&(l.memoizedState=a,le=!0),l=l.queue,Ru(Jp.bind(null,n,l,e),[e]),l.getSnapshot!==t||s||te!==null&&te.memoizedState.tag&1){if(n.flags|=2048,Tn(9,{destroy:void 0},Vp.bind(null,n,l,a,t),null),Y===null)throw Error(v(349));i||(kt&127)!==0||Xp(n,t,a)}return a}function Xp(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=k.updateQueue,t===null?(t=Rs(),k.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Vp(e,t,a,n){t.value=a,t.getSnapshot=n,Kp(t)&&Zp(e)}function Jp(e,t,a){return a(function(){Kp(t)&&Zp(e)})}function Kp(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!He(e,a)}catch(n){return!0}}function Zp(e){var t=ja(e,2);t!==null&&Te(t,e,2)}function Hr(e){var t=ge();if(typeof e==="function"){var a=e;if(e=a(),_a){Xt(!0);try{a()}finally{Xt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:e},t}function Fp(e,t,a,n){return e.baseState=a,_u(e,Q,typeof n==="function"?n:Dt)}function yv(e,t,a,n,l){if(Ns(e))throw Error(v(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};M.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,Wp(t,i)):(i.next=a.next,t.pending=a.next=i)}}function Wp(e,t){var{action:a,payload:n}=t,l=e.state;if(t.isTransition){var i=M.T,s={};M.T=s;try{var o=a(l,n),r=M.S;r!==null&&r(s,o),Id(e,t,o)}catch(u){Lr(e,t,u)}finally{i!==null&&s.types!==null&&(i.types=s.types),M.T=i}}else try{i=a(l,n),Id(e,t,i)}catch(u){Lr(e,t,u)}}function Id(e,t,a){a!==null&&typeof a==="object"&&typeof a.then==="function"?a.then(function(n){Pd(e,t,n)},function(n){return Lr(e,t,n)}):Pd(e,t,a)}function Pd(e,t,a){t.status="fulfilled",t.value=a,Ip(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Wp(e,a)))}function Lr(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Ip(t),t=t.next;while(t!==n)}e.action=null}function Ip(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Pp(e,t){return t}function $d(e,t){if(H){var a=Y.formState;if(a!==null){e:{var n=k;if(H){if(V){t:{var l=V;for(var i=Ve;l.nodeType!==8;){if(!i){l=null;break t}if(l=Ze(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){V=Ze(l.nextSibling),n=l.data==="F!";break e}}na(n)}n=!1}n&&(t=a[0])}}return a=ge(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pp,lastRenderedState:t},a.queue=n,a=hh.bind(null,k,n),n.dispatch=a,n=Hr(!1),i=ju.bind(null,k,!1,n.queue),n=ge(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=yv.bind(null,k,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function ef(e){var t=ee();return $p(t,Q,e)}function $p(e,t,a){if(t=_u(e,t,Pp)[0],e=Qi(Dt)[0],typeof t==="object"&&t!==null&&typeof t.then==="function")try{var n=Vl(t)}catch(s){if(s===_n)throw _s;throw s}else n=t;t=ee();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(k.flags|=2048,Tn(9,{destroy:void 0},bv.bind(null,l,a),null)),[n,i,e]}function bv(e,t){e.action=t}function tf(e){var t=ee(),a=Q;if(a!==null)return $p(t,a,e);ee(),t=t.memoizedState,a=ee();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Tn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=k.updateQueue,t===null&&(t=Rs(),k.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function eh(){return ee().memoizedState}function Yi(e,t,a,n){var l=ge();k.flags|=e,l.memoizedState=Tn(1|t,{destroy:void 0},a,n===void 0?null:n)}function Ls(e,t,a,n){var l=ee();n=n===void 0?null:n;var i=l.memoizedState.inst;Q!==null&&n!==null&&Mu(n,Q.memoizedState.deps)?l.memoizedState=Tn(t,i,a,n):(k.flags|=e,l.memoizedState=Tn(1|t,i,a,n))}function af(e,t){Yi(8390656,8,e,t)}function Ru(e,t){Ls(2048,8,e,t)}function vv(e){k.flags|=4;var t=k.updateQueue;if(t===null)t=Rs(),k.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function th(e){var t=ee().memoizedState;return vv({ref:t,nextImpl:e}),function(){if((L&2)!==0)throw Error(v(440));return t.impl.apply(void 0,arguments)}}function ah(e,t){return Ls(4,2,e,t)}function nh(e,t){return Ls(4,4,e,t)}function lh(e,t){if(typeof t==="function"){e=e();var a=t(e);return function(){typeof a==="function"?a():t(null)}}if(t!==null&&t!==void 0)return e=e(),t.current=e,function(){t.current=null}}function ih(e,t,a){a=a!==null&&a!==void 0?a.concat([e]):null,Ls(4,4,lh.bind(null,t,e),a)}function Hu(){}function sh(e,t){var a=ee();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Mu(t,n[1]))return n[0];return a.memoizedState=[e,t],e}function oh(e,t){var a=ee();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Mu(t,n[1]))return n[0];if(n=e(),_a){Xt(!0);try{e()}finally{Xt(!1)}}return a.memoizedState=[n,t],n}function Lu(e,t,a){if(a===void 0||(kt&1073741824)!==0&&(R&261930)===0)return e.memoizedState=t;return e.memoizedState=a,e=Jh(),k.lanes|=e,ia|=e,a}function rh(e,t,a,n){if(He(a,t))return a;if(En.current!==null)return e=Lu(e,a,n),He(e,t)||(le=!0),e;if((kt&42)===0||(kt&1073741824)!==0&&(R&261930)===0)return le=!0,e.memoizedState=a;return e=Jh(),k.lanes|=e,ia|=e,t}function uh(e,t,a,n,l){var i=N.p;N.p=i!==0&&8>i?i:8;var s=M.T,o={};M.T=o,ju(e,!1,t,a);try{var r=l(),u=M.S;if(u!==null&&u(o,r),r!==null&&typeof r==="object"&&typeof r.then==="function"){var f=pv(r,n);vl(e,t,f,Ke(e))}else vl(e,t,n,Ke(e))}catch(y){vl(e,t,{then:function(){},status:"rejected",reason:y},Ke())}finally{N.p=i,s!==null&&o.types!==null&&(s.types=o.types),M.T=s}}function gv(){}function Nr(e,t,a,n){if(e.tag!==5)throw Error(v(476));var l=ch(e).queue;uh(e,l,t,wa,a===null?gv:function(){return dh(e),a(n)})}function ch(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:wa,baseState:wa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:wa},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function dh(e){var t=ch(e);t.next===null&&(t=e.alternate.memoizedState),vl(e,t.next.queue,{},Ke())}function Nu(){return fe(Ll)}function fh(){return ee().memoizedState}function ph(){return ee().memoizedState}function Sv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ke();e=Ma(a);var n=Ca(t,e,a);n!==null&&(Te(n,t,a),ml(n,t,a)),t={cache:xu()},e.payload=t;return}t=t.return}}function xv(e,t,a){var n=Ke();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ns(e)?mh(t,a):(a=bu(e,t,a,n),a!==null&&(Te(a,e,n),yh(a,t,n)))}function hh(e,t,a){var n=Ke();vl(e,t,a,n)}function vl(e,t,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ns(e))mh(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,o=i(s,a);if(l.hasEagerState=!0,l.eagerState=o,He(o,s))return zs(e,t,l,0),Y===null&&Os(),!1}catch(r){}finally{}if(a=bu(e,t,l,n),a!==null)return Te(a,e,n),yh(a,t,n),!0}return!1}function ju(e,t,a,n){if(n={lane:2,revertLane:Ju(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ns(e)){if(t)throw Error(v(479))}else t=bu(e,a,n,2),t!==null&&Te(t,e,2)}function Ns(e){var t=e.alternate;return e===k||t!==null&&t===k}function mh(e,t){bn=rs=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function yh(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ep(e,a)}}var _l={readContext:fe,use:Hs,useCallback:W,useContext:W,useEffect:W,useImperativeHandle:W,useLayoutEffect:W,useInsertionEffect:W,useMemo:W,useReducer:W,useRef:W,useState:W,useDebugValue:W,useDeferredValue:W,useTransition:W,useSyncExternalStore:W,useId:W,useHostTransitionStatus:W,useFormState:W,useActionState:W,useOptimistic:W,useMemoCache:W,useCacheRefresh:W};_l.useEffectEvent=W;var bh={readContext:fe,use:Hs,useCallback:function(e,t){return ge().memoizedState=[e,t===void 0?null:t],e},useContext:fe,useEffect:af,useImperativeHandle:function(e,t,a){a=a!==null&&a!==void 0?a.concat([e]):null,Yi(4194308,4,lh.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Yi(4194308,4,e,t)},useInsertionEffect:function(e,t){Yi(4,2,e,t)},useMemo:function(e,t){var a=ge();t=t===void 0?null:t;var n=e();if(_a){Xt(!0);try{e()}finally{Xt(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=ge();if(a!==void 0){var l=a(t);if(_a){Xt(!0);try{a(t)}finally{Xt(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=xv.bind(null,k,e),[n.memoizedState,e]},useRef:function(e){var t=ge();return e={current:e},t.memoizedState=e},useState:function(e){e=Hr(e);var t=e.queue,a=hh.bind(null,k,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Hu,useDeferredValue:function(e,t){var a=ge();return Lu(a,e,t)},useTransition:function(){var e=Hr(!1);return e=uh.bind(null,k,e.queue,!0,!1),ge().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=k,l=ge();if(H){if(a===void 0)throw Error(v(407));a=a()}else{if(a=t(),Y===null)throw Error(v(349));(R&127)!==0||Xp(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,af(Jp.bind(null,n,i,e),[e]),n.flags|=2048,Tn(9,{destroy:void 0},Vp.bind(null,n,i,a,t),null),a},useId:function(){var e=ge(),t=Y.identifierPrefix;if(H){var a=rt,n=ot;a=(n&~(1<<32-Re(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=us++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=hv++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Nu,useFormState:$d,useActionState:$d,useOptimistic:function(e){var t=ge();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ju.bind(null,k,!0,a),a.dispatch=t,[e,t]},useMemoCache:zu,useCacheRefresh:function(){return ge().memoizedState=Sv.bind(null,k)},useEffectEvent:function(e){var t=ge(),a={impl:e};return t.memoizedState=a,function(){if((L&2)!==0)throw Error(v(440));return a.impl.apply(void 0,arguments)}}},Bu={readContext:fe,use:Hs,useCallback:sh,useContext:fe,useEffect:Ru,useImperativeHandle:ih,useInsertionEffect:ah,useLayoutEffect:nh,useMemo:oh,useReducer:Qi,useRef:eh,useState:function(){return Qi(Dt)},useDebugValue:Hu,useDeferredValue:function(e,t){var a=ee();return rh(a,Q.memoizedState,e,t)},useTransition:function(){var e=Qi(Dt)[0],t=ee().memoizedState;return[typeof e==="boolean"?e:Vl(e),t]},useSyncExternalStore:Gp,useId:fh,useHostTransitionStatus:Nu,useFormState:ef,useActionState:ef,useOptimistic:function(e,t){var a=ee();return Fp(a,Q,e,t)},useMemoCache:zu,useCacheRefresh:ph};Bu.useEffectEvent=th;var vh={readContext:fe,use:Hs,useCallback:sh,useContext:fe,useEffect:Ru,useImperativeHandle:ih,useInsertionEffect:ah,useLayoutEffect:nh,useMemo:oh,useReducer:Xo,useRef:eh,useState:function(){return Xo(Dt)},useDebugValue:Hu,useDeferredValue:function(e,t){var a=ee();return Q===null?Lu(a,e,t):rh(a,Q.memoizedState,e,t)},useTransition:function(){var e=Xo(Dt)[0],t=ee().memoizedState;return[typeof e==="boolean"?e:Vl(e),t]},useSyncExternalStore:Gp,useId:fh,useHostTransitionStatus:Nu,useFormState:tf,useActionState:tf,useOptimistic:function(e,t){var a=ee();if(Q!==null)return Fp(a,Q,e,t);return a.baseState=e,[e,a.queue.dispatch]},useMemoCache:zu,useCacheRefresh:ph};vh.useEffectEvent=th;function Vo(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a===null||a===void 0?t:J({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var jr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ke(),l=Ma(n);l.payload=t,a!==void 0&&a!==null&&(l.callback=a),t=Ca(e,l,n),t!==null&&(Te(t,e,n),ml(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ke(),l=Ma(n);l.tag=1,l.payload=t,a!==void 0&&a!==null&&(l.callback=a),t=Ca(e,l,n),t!==null&&(Te(t,e,n),ml(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ke(),n=Ma(a);n.tag=2,t!==void 0&&t!==null&&(n.callback=t),t=Ca(e,n,a),t!==null&&(Te(t,e,a),ml(t,e,a))}};function nf(e,t,a,n,l,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate==="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!Cl(a,n)||!Cl(l,i):!0}function lf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps==="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps==="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&jr.enqueueReplaceState(t,t.state,null)}function Ra(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=J({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}function wv(e){ts(e)}function Ev(e){console.error(e)}function Tv(e){ts(e)}function cs(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function sf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Br(e,t,a){return a=Ma(a),a.tag=3,a.payload={element:null},a.callback=function(){cs(e,t)},a}function gh(e){return e=Ma(e),e.tag=3,e}function Sh(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l==="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){sf(t,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch==="function"&&(e.callback=function(){sf(t,a,n),typeof l!=="function"&&(It===null?It=new Set([this]):It.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function Av(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n==="object"&&typeof n.then==="function"){if(t=a.alternate,t!==null&&zn(t,a,l,!0),a=Le.current,a!==null){switch(a.tag){case 31:case 13:return Je===null?ms():a.alternate===null&&I===0&&(I=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===is?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),ar(e,n,l)),!1;case 22:return a.flags|=65536,n===is?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),ar(e,n,l)),!1}throw Error(v(435,a.tag))}return ar(e,n,l),ms(),!1}if(H)return t=Le.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Ar&&(e=Error(v(422),{cause:n}),Dl(Xe(e,a)))):(n!==Ar&&(t=Error(v(423),{cause:n}),Dl(Xe(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=Xe(n,a),l=Br(e.stateNode,n,l),Go(e,l),I!==4&&(I=2)),!1;var i=Error(v(520),{cause:n});if(i=Xe(i,a),xl===null?xl=[i]:xl.push(i),I!==4&&(I=2),t===null)return!0;n=Xe(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=Br(a.stateNode,n,e),Go(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError==="function"||i!==null&&typeof i.componentDidCatch==="function"&&(It===null||!It.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=gh(l),Sh(l,e,a,n),Go(a,l),!1}a=a.return}while(a!==null);return!1}var qu=Error(v(461)),le=!1;function ue(e,t,a,n){t.child=e===null?jp(t,null,a,n):za(t,e.child,a,n)}function of(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}else s=n;if(Oa(t),n=Cu(e,t,a,s,i,l),o=ku(),e!==null&&!le)return Du(e,t,l),Ot(e,t,l);return H&&o&&gu(t),t.flags|=1,ue(e,t,n,l),t.child}function rf(e,t,a,n,l){if(e===null){var i=a.type;if(typeof i==="function"&&!vu(i)&&i.defaultProps===void 0&&a.compare===null)return t.tag=15,t.type=i,xh(e,t,i,n,l);return e=qi(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e}if(i=e.child,!Uu(e,l)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:Cl,a(s,n)&&e.ref===t.ref)return Ot(e,t,l)}return t.flags|=1,e=Tt(i,n),e.ref=t.ref,e.return=t,t.child=e}function xh(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if(Cl(i,n)&&e.ref===t.ref)if(le=!1,t.pendingProps=n=i,Uu(e,l))(e.flags&131072)!==0&&(le=!0);else return t.lanes=e.lanes,Ot(e,t,l)}return qr(e,t,a,n,l)}function wh(e,t,a,n){var l=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){n=t.child=e.child;for(l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,t.child=null;return uf(e,t,i,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ui(t,i!==null?i.cachePool:null),i!==null?Wd(t,i):_r(),Up(t);else return n=t.lanes=536870912,uf(e,t,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(Ui(t,i.cachePool),Wd(t,i),Yt(t),t.memoizedState=null):(e!==null&&Ui(t,null),_r(),Yt(t));return ue(e,t,l,a),t.child}function ol(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function uf(e,t,a,n,l){var i=wu();return i=i===null?null:{parent:ne._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Ui(t,null),_r(),Up(t),e!==null&&zn(e,t,n,!0),t.childLanes=l,null}function Gi(e,t){return t=ds({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function cf(e,t,a){return za(t,e.child,null,a),e=Gi(t,t.pendingProps),e.flags|=2,ke(t),t.memoizedState=null,e}function Mv(e,t,a){var n=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(H){if(n.mode==="hidden")return e=Gi(t,n),t.lanes=536870912,ol(null,e);if(Rr(t),(e=V)?(e=mm(e,Ve),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa!==null?{id:ot,overflow:rt}:null,retryLane:536870912,hydrationErrors:null},a=Op(e),a.return=t,t.child=a,de=t,V=null)):e=null,e===null)throw na(t);return t.lanes=536870912,null}return Gi(t,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(Rr(t),l)if(t.flags&256)t.flags&=-257,t=cf(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(v(558));else if(le||zn(e,t,a,!1),l=(a&e.childLanes)!==0,le||l){if(n=Y,n!==null&&(s=tp(n,a),s!==0&&s!==i.retryLane))throw i.retryLane=s,ja(e,s),Te(n,e,s),qu;ms(),t=cf(e,t,a)}else e=i.treeContext,V=Ze(s.nextSibling),de=t,H=!0,Wt=null,Ve=!1,e!==null&&_p(t,e),t=Gi(t,n),t.flags|=4096;return t}return e=Tt(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Xi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!=="function"&&typeof a!=="object")throw Error(v(284));if(e===null||e.ref!==a)t.flags|=4194816}}function qr(e,t,a,n,l){if(Oa(t),a=Cu(e,t,a,n,void 0,l),n=ku(),e!==null&&!le)return Du(e,t,l),Ot(e,t,l);return H&&n&&gu(t),t.flags|=1,ue(e,t,a,l),t.child}function df(e,t,a,n,l,i){if(Oa(t),t.updateQueue=null,a=Yp(t,n,a,l),Qp(e),n=ku(),e!==null&&!le)return Du(e,t,i),Ot(e,t,i);return H&&n&&gu(t),t.flags|=1,ue(e,t,a,i),t.child}function ff(e,t,a,n,l){if(Oa(t),t.stateNode===null){var i=rn,s=a.contextType;typeof s==="object"&&s!==null&&(i=fe(s)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=jr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},Tu(t),s=a.contextType,i.context=typeof s==="object"&&s!==null?fe(s):rn,i.state=t.memoizedState,s=a.getDerivedStateFromProps,typeof s==="function"&&(Vo(t,a,s,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps==="function"||typeof i.getSnapshotBeforeUpdate==="function"||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(s=i.state,typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&jr.enqueueReplaceState(i,i.state,null),bl(t,n,i,l),yl(),i.state=t.memoizedState),typeof i.componentDidMount==="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,r=Ra(a,o);i.props=r;var u=i.context,f=a.contextType;s=rn,typeof f==="object"&&f!==null&&(s=fe(f));var y=a.getDerivedStateFromProps;f=typeof y==="function"||typeof i.getSnapshotBeforeUpdate==="function",o=t.pendingProps!==o,f||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(o||u!==s)&&lf(t,i,n,s),qt=!1;var p=t.memoizedState;i.state=p,bl(t,n,i,l),yl(),u=t.memoizedState,o||p!==u||qt?(typeof y==="function"&&(Vo(t,a,y,n),u=t.memoizedState),(r=qt||nf(t,a,r,n,p,u,s))?(f||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==="function"&&(t.flags|=4194308)):(typeof i.componentDidMount==="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=u),i.props=n,i.state=u,i.context=s,n=r):(typeof i.componentDidMount==="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,Or(e,t),s=t.memoizedProps,f=Ra(a,s),i.props=f,y=t.pendingProps,p=i.context,u=a.contextType,r=rn,typeof u==="object"&&u!==null&&(r=fe(u)),o=a.getDerivedStateFromProps,(u=typeof o==="function"||typeof i.getSnapshotBeforeUpdate==="function")||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(s!==y||p!==r)&&lf(t,i,n,r),qt=!1,p=t.memoizedState,i.state=p,bl(t,n,i,l),yl();var m=t.memoizedState;s!==y||p!==m||qt||e!==null&&e.dependencies!==null&&ls(e.dependencies)?(typeof o==="function"&&(Vo(t,a,o,n),m=t.memoizedState),(f=qt||nf(t,a,f,n,p,m,r)||e!==null&&e.dependencies!==null&&ls(e.dependencies))?(u||typeof i.UNSAFE_componentWillUpdate!=="function"&&typeof i.componentWillUpdate!=="function"||(typeof i.componentWillUpdate==="function"&&i.componentWillUpdate(n,m,r),typeof i.UNSAFE_componentWillUpdate==="function"&&i.UNSAFE_componentWillUpdate(n,m,r)),typeof i.componentDidUpdate==="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate==="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!=="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=m),i.props=n,i.state=m,i.context=r,n=f):(typeof i.componentDidUpdate!=="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Xi(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!=="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=za(t,e.child,null,l),t.child=za(t,null,a,l)):ue(e,t,a,l),t.memoizedState=i.state,e=t.child):e=Ot(e,t,l),e}function pf(e,t,a,n){return Da(),t.flags|=256,ue(e,t,a,n),t.child}var Jo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ko(e){return{baseLanes:e,cachePool:Hp()}}function Zo(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Oe),e}function Eh(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(P.current&2)!==0),s&&(l=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(H){if(l?Qt(t):Yt(t),(e=V)?(e=mm(e,Ve),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:aa!==null?{id:ot,overflow:rt}:null,retryLane:536870912,hydrationErrors:null},a=Op(e),a.return=t,t.child=a,de=t,V=null)):e=null,e===null)throw na(t);return tu(e)?t.lanes=32:t.lanes=536870912,null}var o=n.children;if(n=n.fallback,l)return Yt(t),l=t.mode,o=ds({mode:"hidden",children:o},l),n=Ea(n,l,a,null),o.return=t,n.return=t,o.sibling=n,t.child=o,n=t.child,n.memoizedState=Ko(a),n.childLanes=Zo(e,s,a),t.memoizedState=Jo,ol(null,n);return Qt(t),Ur(t,o)}var r=e.memoizedState;if(r!==null&&(o=r.dehydrated,o!==null)){if(i)t.flags&256?(Qt(t),t.flags&=-257,t=Fo(e,t,a)):t.memoizedState!==null?(Yt(t),t.child=e.child,t.flags|=128,t=null):(Yt(t),o=n.fallback,l=t.mode,n=ds({mode:"visible",children:n.children},l),o=Ea(o,l,a,null),o.flags|=2,n.return=t,o.return=t,n.sibling=o,t.child=n,za(t,e.child,null,a),n=t.child,n.memoizedState=Ko(a),n.childLanes=Zo(e,s,a),t.memoizedState=Jo,t=ol(null,n));else if(Qt(t),tu(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var u=s.dgst;s=u,n=Error(v(419)),n.stack="",n.digest=s,Dl({value:n,source:null,stack:null}),t=Fo(e,t,a)}else if(le||zn(e,t,a,!1),s=(a&e.childLanes)!==0,le||s){if(s=Y,s!==null&&(n=tp(s,a),n!==0&&n!==r.retryLane))throw r.retryLane=n,ja(e,n),Te(s,e,n),qu;eu(o)||ms(),t=Fo(e,t,a)}else eu(o)?(t.flags|=192,t.child=e.child,t=null):(e=r.treeContext,V=Ze(o.nextSibling),de=t,H=!0,Wt=null,Ve=!1,e!==null&&_p(t,e),t=Ur(t,n.children),t.flags|=4096);return t}if(l)return Yt(t),o=n.fallback,l=t.mode,r=e.child,u=r.sibling,n=Tt(r,{mode:"hidden",children:n.children}),n.subtreeFlags=r.subtreeFlags&65011712,u!==null?o=Tt(u,o):(o=Ea(o,l,a,null),o.flags|=2),o.return=t,n.return=t,n.sibling=o,t.child=n,ol(null,n),n=t.child,o=e.child.memoizedState,o===null?o=Ko(a):(l=o.cachePool,l!==null?(r=ne._currentValue,l=l.parent!==r?{parent:r,pool:r}:l):l=Hp(),o={baseLanes:o.baseLanes|a,cachePool:l}),n.memoizedState=o,n.childLanes=Zo(e,s,a),t.memoizedState=Jo,ol(e.child,n);return Qt(t),a=e.child,e=a.sibling,a=Tt(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=a,t.memoizedState=null,a}function Ur(e,t){return t=ds({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ds(e,t){return e=De(22,e,null,t),e.lanes=0,e}function Fo(e,t,a){return za(t,e.child,null,a),e=Ur(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hf(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Cr(e.return,t,a)}function Wo(e,t,a,n,l,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=l,s.treeForkCount=i)}function Th(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var s=P.current,o=(s&2)!==0;if(o?(s=s&1|2,t.flags|=128):s&=1,G(P,s),ue(e,t,n,a),n=H?kl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hf(e,a,t);else if(e.tag===19)hf(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":a=t.child;for(l=null;a!==null;)e=a.alternate,e!==null&&os(e)===null&&(l=a),a=a.sibling;a=l,a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Wo(t,!1,l,a,i,n);break;case"backwards":case"unstable_legacy-backwards":a=null,l=t.child;for(t.child=null;l!==null;){if(e=l.alternate,e!==null&&os(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Wo(t,!0,a,null,i,n);break;case"together":Wo(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ot(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),ia|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(zn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){e=t.child,a=Tt(e,e.pendingProps),t.child=a;for(a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Tt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Uu(e,t){if((e.lanes&t)!==0)return!0;return e=e.dependencies,e!==null&&ls(e)?!0:!1}function Cv(e,t,a){switch(t.tag){case 3:Ii(t,t.stateNode.containerInfo),Ut(t,ne,e.memoizedState.cache),Da();break;case 27:case 5:hr(t);break;case 4:Ii(t,t.stateNode.containerInfo);break;case 10:Ut(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Rr(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return Qt(t),t.flags|=128,null;if((a&t.child.childLanes)!==0)return Eh(e,t,a);return Qt(t),e=Ot(e,t,a),e!==null?e.sibling:null}Qt(t);break;case 19:var l=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(zn(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return Th(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),G(P,P.current),n)break;else return null;case 22:return t.lanes=0,wh(e,t,a,t.pendingProps);case 24:Ut(t,ne,e.memoizedState.cache)}return Ot(e,t,a)}function Ah(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)le=!0;else{if(!Uu(e,a)&&(t.flags&128)===0)return le=!1,Cv(e,t,a);le=(e.flags&131072)!==0?!0:!1}else le=!1,H&&(t.flags&1048576)!==0&&zp(t,kl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Sa(t.elementType),t.type=e,typeof e==="function")vu(e)?(n=Ra(e,n),t.tag=1,t=ff(null,t,e,n,a)):(t.tag=0,t=qr(null,t,e,n,a));else{if(e!==void 0&&e!==null){var l=e.$$typeof;if(l===iu){t.tag=11,t=of(null,t,e,n,a);break e}else if(l===su){t.tag=14,t=rf(null,t,e,n,a);break e}}throw t=fr(e)||e,Error(v(306,t,""))}}return t;case 0:return qr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=Ra(n,t.pendingProps),ff(e,t,n,l,a);case 3:e:{if(Ii(t,t.stateNode.containerInfo),e===null)throw Error(v(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,Or(e,t),bl(t,n,null,a);var s=t.memoizedState;if(n=s.cache,Ut(t,ne,n),n!==i.cache&&kr(t,[ne],a,!0),yl(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=pf(e,t,n,a);break e}else if(n!==l){l=Xe(Error(v(424)),t),Dl(l),t=pf(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}V=Ze(e.firstChild),de=t,H=!0,Wt=null,Ve=!0,a=jp(t,null,n,a);for(t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Da(),n===l){t=Ot(e,t,a);break e}ue(e,t,n,a)}t=t.child}return t;case 26:return Xi(e,t),e===null?(a=Hf(t.type,null,t.pendingProps,null))?t.memoizedState=a:H||(a=t.type,e=t.pendingProps,n=gs(Ft.current).createElement(a),n[ce]=t,n[Ae]=e,pe(n,a,e),oe(n),t.stateNode=n):t.memoizedState=Hf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return hr(t),e===null&&H&&(n=t.stateNode=ym(t.type,t.pendingProps,Ft.current),de=t,Ve=!0,l=V,oa(t.type)?(au=l,V=Ze(n.firstChild)):V=l),ue(e,t,t.pendingProps.children,a),Xi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:if(e===null&&H){if(l=n=V)n=tg(n,t.type,t.pendingProps,Ve),n!==null?(t.stateNode=n,de=t,V=Ze(n.firstChild),Ve=!1,l=!0):l=!1;l||na(t)}return hr(t),l=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Pr(l,i)?n=null:s!==null&&Pr(l,s)&&(t.flags|=32),t.memoizedState!==null&&(l=Cu(e,t,mv,null,null,a),Ll._currentValue=l),Xi(e,t),ue(e,t,n,a),t.child;case 6:if(e===null&&H){if(e=a=V)a=ag(a,t.pendingProps,Ve),a!==null?(t.stateNode=a,de=t,V=null,e=!0):e=!1;e||na(t)}return null;case 13:return Eh(e,t,a);case 4:return Ii(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=za(t,null,n,a):ue(e,t,n,a),t.child;case 11:return of(e,t,t.type,t.pendingProps,a);case 7:return ue(e,t,t.pendingProps,a),t.child;case 8:return ue(e,t,t.pendingProps.children,a),t.child;case 12:return ue(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ut(t,t.type,n.value),ue(e,t,n.children,a),t.child;case 9:return l=t.type._context,n=t.pendingProps.children,Oa(t),l=fe(l),n=n(l),t.flags|=1,ue(e,t,n,a),t.child;case 14:return rf(e,t,t.type,t.pendingProps,a);case 15:return xh(e,t,t.type,t.pendingProps,a);case 19:return Th(e,t,a);case 31:return Mv(e,t,a);case 22:return wh(e,t,a,t.pendingProps);case 24:return Oa(t),n=fe(ne),e===null?(l=wu(),l===null&&(l=Y,i=xu(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},Tu(t),Ut(t,ne,l)):((e.lanes&a)!==0&&(Or(e,t),bl(t,null,null,a),yl()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),Ut(t,ne,n)):(n=i.cache,Ut(t,ne,n),n!==l.cache&&kr(t,[ne],a,!0))),ue(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(v(156,t.tag))}function mt(e){e.flags|=4}function Io(e,t,a,n,l){if(t=(e.mode&32)!==0)t=!1;if(t){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Fh())e.flags|=8192;else throw Aa=is,Eu}else e.flags&=-16777217}function mf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gm(t))if(Fh())e.flags|=8192;else throw Aa=is,Eu}function Di(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Pf():536870912,e.lanes|=t,An|=t)}function $n(e,t){if(!H)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function X(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function kv(e,t,a){var n=t.pendingProps;switch(Su(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return X(t),null;case 1:return X(t),null;case 3:if(a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),At(ne),gn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),e===null||e.child===null)Za(t)?mt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Yo());return X(t),null;case 26:var{type:l,memoizedState:i}=t;return e===null?(mt(t),i!==null?(X(t),mf(t,i)):(X(t),Io(t,l,null,n,a))):i?i!==e.memoizedState?(mt(t),X(t),mf(t,i)):(X(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&mt(t),X(t),Io(t,l,e,n,a)),null;case 27:if(Pi(t),a=Ft.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&mt(t);else{if(!n){if(t.stateNode===null)throw Error(v(166));return X(t),null}e=ct.current,Za(t)?Gd(t,e):(e=ym(l,n,a),t.stateNode=e,mt(t))}return X(t),null;case 5:if(Pi(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&mt(t);else{if(!n){if(t.stateNode===null)throw Error(v(166));return X(t),null}if(i=ct.current,Za(t))Gd(t,i);else{var s=gs(Ft.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=s.createElement("div"),i.innerHTML="<script></script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is==="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is==="string"?s.createElement(l,{is:n.is}):s.createElement(l)}}i[ce]=t,i[Ae]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(pe(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&mt(t)}}return X(t),Io(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&mt(t);else{if(typeof n!=="string"&&t.stateNode===null)throw Error(v(166));if(e=Ft.current,Za(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=de,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[ce]=t,e=e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||fm(e.nodeValue,a)?!0:!1,e||na(t,!0)}else e=gs(e).createTextNode(n),e[ce]=t,t.stateNode=e}return X(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=Za(t),a!==null){if(e===null){if(!n)throw Error(v(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(557));e[ce]=t}else Da(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;X(t),e=!1}else a=Yo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e){if(t.flags&256)return ke(t),t;return ke(t),null}if((t.flags&128)!==0)throw Error(v(558))}return X(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Za(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(v(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[ce]=t}else Da(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;X(t),l=!1}else l=Yo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l){if(t.flags&256)return ke(t),t;return ke(t),null}}if(ke(t),(t.flags&128)!==0)return t.lanes=a,t;return a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Di(t,t.updateQueue),X(t),null;case 4:return gn(),e===null&&cm(t.stateNode.containerInfo),X(t),null;case 10:return At(t.type),X(t),null;case 19:if(re(P),n=t.memoizedState,n===null)return X(t),null;if(l=(t.flags&128)!==0,i=n.rendering,i===null)if(l)$n(n,!1);else{if(I!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=os(e),i!==null){t.flags|=128,$n(n,!1),e=i.updateQueue,t.updateQueue=e,Di(t,e),t.subtreeFlags=0,e=a;for(a=t.child;a!==null;)Dp(a,e),a=a.sibling;return G(P,P.current&1|2),H&&gt(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&ze()>ps&&(t.flags|=128,l=!0,$n(n,!1),t.lanes=4194304)}else{if(!l)if(e=os(i),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,Di(t,e),$n(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!H)return X(t),null}else 2*ze()-n.renderingStartTime>ps&&a!==536870912&&(t.flags|=128,l=!0,$n(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}if(n.tail!==null)return e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=ze(),e.sibling=null,a=P.current,G(P,l?a&1|2:a&1),H&&gt(t,n.treeForkCount),e;return X(t),null;case 22:case 23:return ke(t),Au(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(X(t),t.subtreeFlags&6&&(t.flags|=8192)):X(t),a=t.updateQueue,a!==null&&Di(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&re(Ta),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),At(ne),X(t),null;case 25:return null;case 30:return null}throw Error(v(156,t.tag))}function Dv(e,t){switch(Su(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return At(ne),gn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pi(t),null;case 31:if(t.memoizedState!==null){if(ke(t),t.alternate===null)throw Error(v(340));Da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ke(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));Da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return re(P),null;case 4:return gn(),null;case 10:return At(t.type),null;case 22:case 23:return ke(t),Au(),e!==null&&re(Ta),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return At(ne),null;case 25:return null;default:return null}}function Mh(e,t){switch(Su(t),t.tag){case 3:At(ne),gn();break;case 26:case 27:case 5:Pi(t);break;case 4:gn();break;case 31:t.memoizedState!==null&&ke(t);break;case 13:ke(t);break;case 19:re(P);break;case 10:At(t.type);break;case 22:case 23:ke(t),Au(),e!==null&&re(Ta);break;case 24:At(ne)}}function Jl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,s=a.inst;n=i(),s.destroy=n}a=a.next}while(a!==l)}}catch(o){q(t,t.return,o)}}function la(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var s=n.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,l=t;var r=a,u=o;try{u()}catch(f){q(l,r,f)}}}n=n.next}while(n!==i)}}catch(f){q(t,t.return,f)}}function Ch(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{qp(t,a)}catch(n){q(e,e.return,n)}}}function kh(e,t,a){a.props=Ra(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){q(e,t,n)}}function gl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a==="function"?e.refCleanup=a(n):a.current=n}}catch(l){q(e,t,l)}}function ut(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n==="function")try{n()}catch(l){q(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a==="function")try{a(null)}catch(l){q(e,t,l)}else a.current=null}function Dh(e){var{type:t,memoizedProps:a,stateNode:n}=e;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){q(e,e.return,l)}}function Po(e,t,a){try{var n=e.stateNode;Fv(n,e.type,a,t),n[Ae]=t}catch(l){q(e,e.return,l)}}function Oh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&oa(e.type)||e.tag===4}function $o(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Oh(e.return))return null;e=e.return}e.sibling.return=e.return;for(e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&oa(e.type))continue e;if(e.flags&2)continue e;if(e.child===null||e.tag===4)continue e;else e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!==null&&a!==void 0||t.onclick!==null||(t.onclick=wt));else if(n!==4&&(n===27&&oa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Qr(e,t,a),e=e.sibling;e!==null;)Qr(e,t,a),e=e.sibling}function fs(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&oa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(fs(e,t,a),e=e.sibling;e!==null;)fs(e,t,a),e=e.sibling}function zh(e){var{stateNode:t,memoizedProps:a}=e;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);pe(t,n,a),t[ce]=e,t[Ae]=a}catch(i){q(e,e.return,i)}}var St=!1,ae=!1,er=!1,yf=typeof WeakSet==="function"?WeakSet:Set,se=null;function Ov(e,t){if(e=e.containerInfo,Wr=Es,e=xp(e),mu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch(S){a=null;break e}var s=0,o=-1,r=-1,u=0,f=0,y=e,p=null;t:for(;;){for(var m;;){if(y!==a||l!==0&&y.nodeType!==3||(o=s+l),y!==i||n!==0&&y.nodeType!==3||(r=s+n),y.nodeType===3&&(s+=y.nodeValue.length),(m=y.firstChild)===null)break;p=y,y=m}for(;;){if(y===e)break t;if(p===a&&++u===l&&(o=s),p===i&&++f===n&&(r=s),(m=y.nextSibling)!==null)break;y=p,p=y.parentNode}y=m}a=o===-1||r===-1?null:{start:o,end:r}}else a=null}a=a||{start:0,end:0}}else a=null;Ir={focusedElem:e,selectionRange:a},Es=!1;for(se=t;se!==null;)if(t=se,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,se=e;else for(;se!==null;){switch(t=se,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)l=e[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,l=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var g=Ra(a.type,l);e=n.getSnapshotBeforeUpdate(g,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(S){q(a,a.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)$r(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":$r(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(v(163))}if(e=t.sibling,e!==null){e.return=t.return,se=e;break}se=t.return}}function _h(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:bt(e,a),n&4&&Jl(5,a);break;case 1:if(bt(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(s){q(a,a.return,s)}else{var l=Ra(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){q(a,a.return,s)}}n&64&&Ch(a),n&512&&gl(a,a.return);break;case 3:if(bt(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{qp(e,t)}catch(s){q(a,a.return,s)}}break;case 27:t===null&&n&4&&zh(a);case 26:case 5:bt(e,a),t===null&&n&4&&Dh(a),n&512&&gl(a,a.return);break;case 12:bt(e,a);break;case 31:bt(e,a),n&4&&Lh(e,a);break;case 13:bt(e,a),n&4&&Nh(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=qv.bind(null,a),ng(e,a))));break;case 22:if(n=a.memoizedState!==null||St,!n){t=t!==null&&t.memoizedState!==null||ae,l=St;var i=ae;St=n,(ae=t)&&!i?vt(e,a,(a.subtreeFlags&8772)!==0):bt(e,a),St=l,ae=i}break;case 30:break;default:bt(e,a)}}function Rh(e){var t=e.alternate;t!==null&&(e.alternate=null,Rh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&uu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var K=null,we=!1;function yt(e,t,a){for(a=a.child;a!==null;)Hh(e,t,a),a=a.sibling}function Hh(e,t,a){if(_e&&typeof _e.onCommitFiberUnmount==="function")try{_e.onCommitFiberUnmount(ql,a)}catch(i){}switch(a.tag){case 26:ae||ut(a,t),yt(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ae||ut(a,t);var n=K,l=we;oa(a.type)&&(K=a.stateNode,we=!1),yt(e,t,a),El(a.stateNode),K=n,we=l;break;case 5:ae||ut(a,t);case 6:if(n=K,l=we,K=null,yt(e,t,a),K=n,we=l,K!==null)if(we)try{(K.nodeType===9?K.body:K.nodeName==="HTML"?K.ownerDocument.body:K).removeChild(a.stateNode)}catch(i){q(a,t,i)}else try{K.removeChild(a.stateNode)}catch(i){q(a,t,i)}break;case 18:K!==null&&(we?(e=K,Df(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Dn(e)):Df(K,a.stateNode));break;case 4:n=K,l=we,K=a.stateNode.containerInfo,we=!0,yt(e,t,a),K=n,we=l;break;case 0:case 11:case 14:case 15:la(2,a,t),ae||la(4,a,t),yt(e,t,a);break;case 1:ae||(ut(a,t),n=a.stateNode,typeof n.componentWillUnmount==="function"&&kh(a,t,n)),yt(e,t,a);break;case 21:yt(e,t,a);break;case 22:ae=(n=ae)||a.memoizedState!==null,yt(e,t,a),ae=n;break;default:yt(e,t,a)}}function Lh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Dn(e)}catch(a){q(t,t.return,a)}}}function Nh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Dn(e)}catch(a){q(t,t.return,a)}}function zv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new yf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new yf),t;default:throw Error(v(435,e.tag))}}function Oi(e,t){var a=zv(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var l=Uv.bind(null,e,n);n.then(l,l)}})}function Se(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],i=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 27:if(oa(o.type)){K=o.stateNode,we=!1;break e}break;case 5:K=o.stateNode,we=!1;break e;case 3:case 4:K=o.stateNode.containerInfo,we=!0;break e}o=o.return}if(K===null)throw Error(v(160));Hh(i,s,l),K=null,we=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)jh(t,e),t=t.sibling}var $e=null;function jh(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Se(t,e),xe(e),n&4&&(la(3,e,e.return),Jl(3,e),la(5,e,e.return));break;case 1:Se(t,e),xe(e),n&512&&(ae||a===null||ut(a,a.return)),n&64&&St&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=$e;if(Se(t,e),xe(e),n&512&&(ae||a===null||ut(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,l=l.ownerDocument||l;t:switch(n){case"title":if(i=l.getElementsByTagName("title")[0],!i||i[Yl]||i[ce]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))i=l.createElement(n),l.head.insertBefore(i,l.querySelector("head > title"));pe(i,n,a),i[ce]=e,oe(i),n=i;break e;case"link":var s=Nf("link","href",l).get(n+(a.href||""));if(s){for(var o=0;o<s.length;o++)if(i=s[o],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(o,1);break t}}i=l.createElement(n),pe(i,n,a),l.head.appendChild(i);break;case"meta":if(s=Nf("meta","content",l).get(n+(a.content||""))){for(o=0;o<s.length;o++)if(i=s[o],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(o,1);break t}}i=l.createElement(n),pe(i,n,a),l.head.appendChild(i);break;default:throw Error(v(468,n))}i[ce]=e,oe(i),n=i}e.stateNode=n}else jf(l,e.type,e.stateNode);else e.stateNode=Lf(l,n,e.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?jf(l,e.type,e.stateNode):Lf(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Po(e,e.memoizedProps,a.memoizedProps)}break;case 27:Se(t,e),xe(e),n&512&&(ae||a===null||ut(a,a.return)),a!==null&&n&4&&Po(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Se(t,e),xe(e),n&512&&(ae||a===null||ut(a,a.return)),e.flags&32){l=e.stateNode;try{xn(l,"")}catch(g){q(e,e.return,g)}}n&4&&e.stateNode!=null&&(l=e.memoizedProps,Po(e,l,a!==null?a.memoizedProps:l)),n&1024&&(er=!0);break;case 6:if(Se(t,e),xe(e),n&4){if(e.stateNode===null)throw Error(v(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(g){q(e,e.return,g)}}break;case 3:if(Ki=null,l=$e,$e=Ss(t.containerInfo),Se(t,e),$e=l,xe(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Dn(t.containerInfo)}catch(g){q(e,e.return,g)}er&&(er=!1,Bh(e));break;case 4:n=$e,$e=Ss(e.stateNode.containerInfo),Se(t,e),xe(e),$e=n;break;case 12:Se(t,e),xe(e);break;case 31:Se(t,e),xe(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oi(e,n)));break;case 13:Se(t,e),xe(e),e.child.flags&8192&&e.memoizedState!==null!==(a!==null&&a.memoizedState!==null)&&(js=ze()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oi(e,n)));break;case 22:l=e.memoizedState!==null;var r=a!==null&&a.memoizedState!==null,u=St,f=ae;if(St=u||l,ae=f||r,Se(t,e),ae=f,St=u,xe(e),n&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(a===null||r||St||ae||xa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){r=a=t;try{if(i=r.stateNode,l)s=i.style,typeof s.setProperty==="function"?s.setProperty("display","none","important"):s.display="none";else{o=r.stateNode;var y=r.memoizedProps.style,p=y!==void 0&&y!==null&&y.hasOwnProperty("display")?y.display:null;o.style.display=p==null||typeof p==="boolean"?"":(""+p).trim()}}catch(g){q(r,r.return,g)}}}else if(t.tag===6){if(a===null){r=t;try{r.stateNode.nodeValue=l?"":r.memoizedProps}catch(g){q(r,r.return,g)}}}else if(t.tag===18){if(a===null){r=t;try{var m=r.stateNode;l?Of(m,!0):Of(r.stateNode,!1)}catch(g){q(r,r.return,g)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Oi(e,a))));break;case 19:Se(t,e),xe(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oi(e,n)));break;case 30:break;case 21:break;default:Se(t,e),xe(e)}}function xe(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(Oh(n)){a=n;break}n=n.return}if(a==null)throw Error(v(160));switch(a.tag){case 27:var l=a.stateNode,i=$o(e);fs(e,i,l);break;case 5:var s=a.stateNode;a.flags&32&&(xn(s,""),a.flags&=-33);var o=$o(e);fs(e,o,s);break;case 3:case 4:var r=a.stateNode.containerInfo,u=$o(e);Qr(e,u,r);break;default:throw Error(v(161))}}catch(f){q(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Bh(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_h(e,t.alternate,t),t=t.sibling}function xa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:la(4,t,t.return),xa(t);break;case 1:ut(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount==="function"&&kh(t,t.return,a),xa(t);break;case 27:El(t.stateNode);case 26:case 5:ut(t,t.return),xa(t);break;case 22:t.memoizedState===null&&xa(t);break;case 30:xa(t);break;default:xa(t)}e=e.sibling}}function vt(e,t,a){a=a&&(t.subtreeFlags&8772)!==0;for(t=t.child;t!==null;){var n=t.alternate,l=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:vt(l,i,a),Jl(4,i);break;case 1:if(vt(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount==="function")try{l.componentDidMount()}catch(u){q(n,n.return,u)}if(n=i,l=n.updateQueue,l!==null){var o=n.stateNode;try{var r=l.shared.hiddenCallbacks;if(r!==null)for(l.shared.hiddenCallbacks=null,l=0;l<r.length;l++)Bp(r[l],o)}catch(u){q(n,n.return,u)}}a&&s&64&&Ch(i),gl(i,i.return);break;case 27:zh(i);case 26:case 5:vt(l,i,a),a&&n===null&&s&4&&Dh(i),gl(i,i.return);break;case 12:vt(l,i,a);break;case 31:vt(l,i,a),a&&s&4&&Lh(l,i);break;case 13:vt(l,i,a),a&&s&4&&Nh(l,i);break;case 22:i.memoizedState===null&&vt(l,i,a),gl(i,i.return);break;case 30:break;default:vt(l,i,a)}t=t.sibling}}function Qu(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Xl(a))}function Yu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xl(e))}function Pe(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qh(e,t,a,n),t=t.sibling}function qh(e,t,a,n){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Pe(e,t,a,n),l&2048&&Jl(9,t);break;case 1:Pe(e,t,a,n);break;case 3:Pe(e,t,a,n),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xl(e)));break;case 12:if(l&2048){Pe(e,t,a,n),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,o=i.onPostCommit;typeof o==="function"&&o(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(r){q(t,t.return,r)}}else Pe(e,t,a,n);break;case 31:Pe(e,t,a,n);break;case 13:Pe(e,t,a,n);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?Pe(e,t,a,n):Sl(e,t):i._visibility&2?Pe(e,t,a,n):(i._visibility|=2,Wa(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),l&2048&&Qu(s,t);break;case 24:Pe(e,t,a,n),l&2048&&Yu(t.alternate,t);break;default:Pe(e,t,a,n)}}function Wa(e,t,a,n,l){l=l&&((t.subtreeFlags&10256)!==0||!1);for(t=t.child;t!==null;){var i=e,s=t,o=a,r=n,u=s.flags;switch(s.tag){case 0:case 11:case 15:Wa(i,s,o,r,l),Jl(8,s);break;case 23:break;case 22:var f=s.stateNode;s.memoizedState!==null?f._visibility&2?Wa(i,s,o,r,l):Sl(i,s):(f._visibility|=2,Wa(i,s,o,r,l)),l&&u&2048&&Qu(s.alternate,s);break;case 24:Wa(i,s,o,r,l),l&&u&2048&&Yu(s.alternate,s);break;default:Wa(i,s,o,r,l)}t=t.sibling}}function Sl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:Sl(a,n),l&2048&&Qu(n.alternate,n);break;case 24:Sl(a,n),l&2048&&Yu(n.alternate,n);break;default:Sl(a,n)}t=t.sibling}}var rl=8192;function Fa(e,t,a){if(e.subtreeFlags&rl)for(e=e.child;e!==null;)Uh(e,t,a),e=e.sibling}function Uh(e,t,a){switch(e.tag){case 26:Fa(e,t,a),e.flags&rl&&e.memoizedState!==null&&mg(a,$e,e.memoizedState,e.memoizedProps);break;case 5:Fa(e,t,a);break;case 3:case 4:var n=$e;$e=Ss(e.stateNode.containerInfo),Fa(e,t,a),$e=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=rl,rl=16777216,Fa(e,t,a),rl=n):Fa(e,t,a));break;default:Fa(e,t,a)}}function Qh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function el(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];se=n,Gh(n,e)}Qh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yh(e),e=e.sibling}function Yh(e){switch(e.tag){case 0:case 11:case 15:el(e),e.flags&2048&&la(9,e,e.return);break;case 3:el(e);break;case 12:el(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Vi(e)):el(e);break;default:el(e)}}function Vi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];se=n,Gh(n,e)}Qh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:la(8,t,t.return),Vi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Vi(t));break;default:Vi(t)}e=e.sibling}}function Gh(e,t){for(;se!==null;){var a=se;switch(a.tag){case 0:case 11:case 15:la(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Xl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,se=n;else e:for(a=e;se!==null;){n=se;var l=n.sibling,i=n.return;if(Rh(n),n===a){se=null;break e}if(l!==null){l.return=i,se=l;break e}se=i}}}var _v={getCacheForType:function(e){var t=fe(ne),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return fe(ne).controller.signal}},Rv=typeof WeakMap==="function"?WeakMap:Map,L=0,Y=null,z=null,R=0,B=0,Ce=null,Jt=!1,Rn=!1,Gu=!1,zt=0,I=0,ia=0,ka=0,Xu=0,Oe=0,An=0,xl=null,Ee=null,Yr=!1,js=0,Xh=0,ps=1/0,hs=null,It=null,ie=0,Pt=null,Mn=null,Mt=0,Gr=0,Xr=null,Vh=null,wl=0,Vr=null;function Ke(){return(L&2)!==0&&R!==0?R&-R:M.T!==null?Ju():np()}function Jh(){if(Oe===0)if((R&536870912)===0||H){var e=wi;wi<<=1,(wi&3932160)===0&&(wi=262144),Oe=e}else Oe=536870912;return e=Le.current,e!==null&&(e.flags|=32),Oe}function Te(e,t,a){if(e===Y&&(B===2||B===9)||e.cancelPendingCommit!==null)Cn(e,0),Kt(e,R,Oe,!1);if(Ms(e,a),(L&2)===0||e!==Y)e===Y&&((L&2)===0&&(ka|=a),I===4&&Kt(e,R,Oe,!1)),_t(e)}function Kh(e,t,a){if((L&6)!==0)throw Error(v(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Ul(e,t),l=n?Nv(e,t):tr(e,t,!0),i=n;do{if(l===0){Rn&&!n&&Kt(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Hv(a)){l=tr(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var o=e;l=xl;var r=o.current.memoizedState.isDehydrated;if(r&&(Cn(o,s).flags|=256),s=tr(o,s,!1),s!==2){if(Gu&&!r){o.errorRecoveryDisabledLanes|=i,ka|=i,l=4;break e}i=Ee,Ee=l,i!==null&&(Ee===null?Ee=i:Ee.push.apply(Ee,i))}l=s}if(i=!1,l!==2)continue}}if(l===1){Cn(e,0),Kt(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(v(345));case 4:if((t&4194048)!==t)break;case 6:Kt(n,t,Oe,!Jt);break e;case 2:Ee=null;break;case 3:case 5:break;default:throw Error(v(329))}if((t&62914560)===t&&(l=js+300-ze(),10<l)){if(Kt(n,t,Oe,!Jt),As(n,0,!0)!==0)break e;Mt=t,n.timeoutHandle=hm(bf.bind(null,n,a,Ee,hs,Yr,t,Oe,ka,An,Jt,i,"Throttled",-0,0),l);break e}bf(n,a,Ee,hs,Yr,t,Oe,ka,An,Jt,i,null,-0,0)}}break}while(1);_t(e)}function bf(e,t,a,n,l,i,s,o,r,u,f,y,p,m){if(e.timeoutHandle=-1,y=t.subtreeFlags,y&8192||(y&16785408)===16785408){y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wt},Uh(t,i,y);var g=(i&62914560)===i?js-ze():(i&4194048)===i?Xh-ze():0;if(g=yg(y,g),g!==null){Mt=i,e.cancelPendingCommit=g(gf.bind(null,e,t,i,a,n,l,s,o,r,f,y,null,p,m)),Kt(e,i,s,!u);return}}gf(e,t,i,a,n,l,s,o,r)}function Hv(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!He(i(),l))return!1}catch(s){return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Kt(e,t,a,n){t&=~Xu,t&=~ka,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-Re(l),s=1<<i;n[i]=-1,l&=~s}a!==0&&$f(e,a,t)}function Bs(){return(L&6)===0?(Kl(0,!1),!1):!0}function Vu(){if(z!==null){if(B===0)var e=z.return;else e=z,Et=Ba=null,Ou(e),yn=null,Ol=0,e=z;for(;e!==null;)Mh(e.alternate,e),e=e.return;z=null}}function Cn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Pv(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Mt=0,Vu(),Y=e,z=a=Tt(e.current,null),R=t,B=0,Ce=null,Jt=!1,Rn=Ul(e,t),Gu=!1,An=Oe=Xu=ka=ia=I=0,Ee=xl=null,Yr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Re(n),i=1<<l;t|=e[l],n&=~i}return zt=t,Os(),a}function Zh(e,t){k=null,M.H=_l,t===_n||t===_s?(t=Zd(),B=3):t===Eu?(t=Zd(),B=4):B=t===qu?8:t!==null&&typeof t==="object"&&typeof t.then==="function"?6:1,Ce=t,z===null&&(I=1,cs(e,Xe(t,e.current)))}function Fh(){var e=Le.current;return e===null?!0:(R&4194048)===R?Je===null?!0:!1:(R&62914560)===R||(R&536870912)!==0?e===Je:!1}function Wh(){var e=M.H;return M.H=_l,e===null?_l:e}function Ih(){var e=M.A;return M.A=_v,e}function ms(){I=4,Jt||(R&4194048)!==R&&Le.current!==null||(Rn=!0),(ia&134217727)===0&&(ka&134217727)===0||Y===null||Kt(Y,R,Oe,!1)}function tr(e,t,a){var n=L;L|=2;var l=Wh(),i=Ih();if(Y!==e||R!==t)hs=null,Cn(e,t);t=!1;var s=I;e:do try{if(B!==0&&z!==null){var o=z,r=Ce;switch(B){case 8:Vu(),s=6;break e;case 3:case 2:case 9:case 6:Le.current===null&&(t=!0);var u=B;if(B=0,Ce=null,dn(e,o,r,u),a&&Rn){s=0;break e}break;default:u=B,B=0,Ce=null,dn(e,o,r,u)}}Lv(),s=I;break}catch(f){Zh(e,f)}while(1);return t&&e.shellSuspendCounter++,Et=Ba=null,L=n,M.H=l,M.A=i,z===null&&(Y=null,R=0,Os()),s}function Lv(){for(;z!==null;)Ph(z)}function Nv(e,t){var a=L;L|=2;var n=Wh(),l=Ih();Y!==e||R!==t?(hs=null,ps=ze()+500,Cn(e,t)):Rn=Ul(e,t);e:do try{if(B!==0&&z!==null){t=z;var i=Ce;t:switch(B){case 1:B=0,Ce=null,dn(e,t,i,1);break;case 2:case 9:if(Kd(i)){B=0,Ce=null,vf(t);break}t=function(){B!==2&&B!==9||Y!==e||(B=7),_t(e)},i.then(t,t);break e;case 3:B=7;break e;case 4:B=5;break e;case 7:Kd(i)?(B=0,Ce=null,vf(t)):(B=0,Ce=null,dn(e,t,i,7));break;case 5:var s=null;switch(z.tag){case 26:s=z.memoizedState;case 5:case 27:var o=z;if(s?gm(s):o.stateNode.complete){B=0,Ce=null;var r=o.sibling;if(r!==null)z=r;else{var u=o.return;u!==null?(z=u,qs(u)):z=null}break t}}B=0,Ce=null,dn(e,t,i,5);break;case 6:B=0,Ce=null,dn(e,t,i,6);break;case 8:Vu(),I=6;break e;default:throw Error(v(462))}}jv();break}catch(f){Zh(e,f)}while(1);if(Et=Ba=null,M.H=n,M.A=l,L=a,z!==null)return 0;return Y=null,R=0,Os(),I}function jv(){for(;z!==null&&!nb();)Ph(z)}function Ph(e){var t=Ah(e.alternate,e,zt);e.memoizedProps=e.pendingProps,t===null?qs(e):z=t}function vf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=df(a,t,t.pendingProps,t.type,void 0,R);break;case 11:t=df(a,t,t.pendingProps,t.type.render,t.ref,R);break;case 5:Ou(t);default:Mh(a,t),t=z=Dp(t,zt),t=Ah(a,t,zt)}e.memoizedProps=e.pendingProps,t===null?qs(e):z=t}function dn(e,t,a,n){Et=Ba=null,Ou(t),yn=null,Ol=0;var l=t.return;try{if(Av(e,l,t,a,R)){I=1,cs(e,Xe(a,e.current)),z=null;return}}catch(i){if(l!==null)throw z=l,i;I=1,cs(e,Xe(a,e.current)),z=null;return}if(t.flags&32768){if(H||n===1)e=!0;else if(Rn||(R&536870912)!==0)e=!1;else if(Jt=e=!0,n===2||n===9||n===3||n===6)n=Le.current,n!==null&&n.tag===13&&(n.flags|=16384);$h(t,e)}else qs(t)}function qs(e){var t=e;do{if((t.flags&32768)!==0){$h(t,Jt);return}e=t.return;var a=kv(t.alternate,t,zt);if(a!==null){z=a;return}if(t=t.sibling,t!==null){z=t;return}z=t=e}while(t!==null);I===0&&(I=5)}function $h(e,t){do{var a=Dv(e.alternate,e);if(a!==null){a.flags&=32767,z=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){z=e;return}z=e=a}while(e!==null);I=6,z=null}function gf(e,t,a,n,l,i,s,o,r){e.cancelPendingCommit=null;do Us();while(ie!==0);if((L&6)!==0)throw Error(v(327));if(t!==null){if(t===e.current)throw Error(v(177));if(i=t.lanes|t.childLanes,i|=yu,pb(e,a,i,s,o,r),e===Y&&(z=Y=null,R=0),Mn=t,Pt=e,Mt=a,Gr=i,Xr=l,Vh=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Qv($i,function(){return lm(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=M.T,M.T=null,l=N.p,N.p=2,s=L,L|=4;try{Ov(e,t,a)}finally{L=s,N.p=l,M.T=n}}ie=1,em(),tm(),am()}}function em(){if(ie===1){ie=0;var e=Pt,t=Mn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=M.T,M.T=null;var n=N.p;N.p=2;var l=L;L|=4;try{jh(t,e);var i=Ir,s=xp(e.containerInfo),{focusedElem:o,selectionRange:r}=i;if(s!==o&&o&&o.ownerDocument&&Sp(o.ownerDocument.documentElement,o)){if(r!==null&&mu(o)){var{start:u,end:f}=r;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var y=o.ownerDocument||document,p=y&&y.defaultView||window;if(p.getSelection){var m=p.getSelection(),g=o.textContent.length,S=Math.min(r.start,g),C=r.end===void 0?S:Math.min(r.end,g);!m.extend&&S>C&&(s=C,C=S,S=s);var d=Ud(o,S),c=Ud(o,C);if(d&&c&&(m.rangeCount!==1||m.anchorNode!==d.node||m.anchorOffset!==d.offset||m.focusNode!==c.node||m.focusOffset!==c.offset)){var h=y.createRange();h.setStart(d.node,d.offset),m.removeAllRanges(),S>C?(m.addRange(h),m.extend(c.node,c.offset)):(h.setEnd(c.node,c.offset),m.addRange(h))}}}}y=[];for(m=o;m=m.parentNode;)m.nodeType===1&&y.push({element:m,left:m.scrollLeft,top:m.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<y.length;o++){var b=y[o];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}Es=!!Wr,Ir=Wr=null}finally{L=l,N.p=n,M.T=a}}e.current=t,ie=2}}function tm(){if(ie===2){ie=0;var e=Pt,t=Mn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=M.T,M.T=null;var n=N.p;N.p=2;var l=L;L|=4;try{_h(e,t.alternate,t)}finally{L=l,N.p=n,M.T=a}}ie=3}}function am(){if(ie===4||ie===3){ie=0,lb();var e=Pt,t=Mn,a=Mt,n=Vh;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?ie=5:(ie=0,Mn=Pt=null,nm(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(It=null),ru(a),t=t.stateNode,_e&&typeof _e.onCommitFiberRoot==="function")try{_e.onCommitFiberRoot(ql,t,void 0,(t.current.flags&128)===128)}catch(r){}if(n!==null){t=M.T,l=N.p,N.p=2,M.T=null;try{for(var i=e.onRecoverableError,s=0;s<n.length;s++){var o=n[s];i(o.value,{componentStack:o.stack})}}finally{M.T=t,N.p=l}}(Mt&3)!==0&&Us(),_t(e),l=e.pendingLanes,(a&261930)!==0&&(l&42)!==0?e===Vr?wl++:(wl=0,Vr=e):wl=0,Kl(0,!1)}}function nm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Xl(t)))}function Us(){return em(),tm(),am(),lm()}function lm(){if(ie!==5)return!1;var e=Pt,t=Gr;Gr=0;var a=ru(Mt),n=M.T,l=N.p;try{N.p=32>a?32:a,M.T=null,a=Xr,Xr=null;var i=Pt,s=Mt;if(ie=0,Mn=Pt=null,Mt=0,(L&6)!==0)throw Error(v(331));var o=L;if(L|=4,Yh(i.current),qh(i,i.current,s,a),L=o,Kl(0,!1),_e&&typeof _e.onPostCommitFiberRoot==="function")try{_e.onPostCommitFiberRoot(ql,i)}catch(r){}return!0}finally{N.p=l,M.T=n,nm(e,t)}}function Sf(e,t,a){t=Xe(a,t),t=Br(e.stateNode,t,2),e=Ca(e,t,2),e!==null&&(Ms(e,2),_t(e))}function q(e,t,a){if(e.tag===3)Sf(e,e,a);else for(;t!==null;){if(t.tag===3){Sf(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError==="function"||typeof n.componentDidCatch==="function"&&(It===null||!It.has(n))){e=Xe(a,e),a=gh(2),n=Ca(t,a,2),n!==null&&(Sh(a,n,t,e),Ms(n,2),_t(n));break}}t=t.return}}function ar(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Rv;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(Gu=!0,l.add(a),e=Bv.bind(null,e,t,a),t.then(e,e))}function Bv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Y===e&&(R&a)===a&&(I===4||I===3&&(R&62914560)===R&&300>ze()-js?(L&2)===0&&Cn(e,0):Xu|=a,An===R&&(An=0)),_t(e)}function im(e,t){t===0&&(t=Pf()),e=ja(e,t),e!==null&&(Ms(e,t),_t(e))}function qv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),im(e,a)}function Uv(e,t){var a=0;switch(e.tag){case 31:case 13:var{stateNode:n,memoizedState:l}=e;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(v(314))}n!==null&&n.delete(t),im(e,a)}function Qv(e,t){return ou(e,t)}var ys=null,Ia=null,Jr=!1,bs=!1,nr=!1,Zt=0;function _t(e){e!==Ia&&e.next===null&&(Ia===null?ys=Ia=e:Ia=Ia.next=e),bs=!0,Jr||(Jr=!0,Gv())}function Kl(e,t){if(!nr&&bs){nr=!0;do{var a=!1;for(var n=ys;n!==null;){if(!t)if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var s=n.suspendedLanes,o=n.pingedLanes;i=(1<<31-Re(42|e)+1)-1,i&=l&~(s&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,xf(n,i))}else i=R,i=As(n,n===Y?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Ul(n,i)||(a=!0,xf(n,i));n=n.next}}while(a);nr=!1}}function Yv(){sm()}function sm(){bs=Jr=!1;var e=0;Zt!==0&&Iv()&&(e=Zt);for(var t=ze(),a=null,n=ys;n!==null;){var l=n.next,i=om(n,t);if(i===0)n.next=null,a===null?ys=l:a.next=l,l===null&&(Ia=a);else if(a=n,e!==0||(i&3)!==0)bs=!0;n=l}ie!==0&&ie!==5||Kl(e,!1),Zt!==0&&(Zt=0)}function om(e,t){for(var{suspendedLanes:a,pingedLanes:n,expirationTimes:l}=e,i=e.pendingLanes&-62914561;0<i;){var s=31-Re(i),o=1<<s,r=l[s];if(r===-1){if((o&a)===0||(o&n)!==0)l[s]=fb(o,t)}else r<=t&&(e.expiredLanes|=o);i&=~o}if(t=Y,a=R,a=As(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(B===2||B===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Ro(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ul(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Ro(n),ru(a)){case 2:case 8:a=Wf;break;case 32:a=$i;break;case 268435456:a=If;break;default:a=$i}return n=rm.bind(null,e),a=ou(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Ro(n),e.callbackPriority=2,e.callbackNode=null,2}function rm(e,t){if(ie!==0&&ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Us()&&e.callbackNode!==a)return null;var n=R;if(n=As(e,e===Y?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0)return null;return Kh(e,n,t),om(e,ze()),e.callbackNode!=null&&e.callbackNode===a?rm.bind(null,e):null}function xf(e,t){if(Us())return null;Kh(e,t,!0)}function Gv(){$v(function(){(L&6)!==0?ou(Ff,Yv):sm()})}function Ju(){if(Zt===0){var e=wn;e===0&&(e=xi,xi<<=1,(xi&261888)===0&&(xi=256)),Zt=e}return Zt}function wf(e){return e==null||typeof e==="symbol"||typeof e==="boolean"?null:typeof e==="function"?e:Li(""+e)}function Ef(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Xv(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=wf((l[Ae]||null).action),s=n.submitter;s&&(t=(t=s[Ae]||null)?wf(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var o=new Cs("action","action",null,n,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Zt!==0){var r=s?Ef(l,s):new FormData(l);Nr(a,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i==="function"&&(o.preventDefault(),r=s?Ef(l,s):new FormData(l),Nr(a,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for(ul=0;ul<Tr.length;ul++)cl=Tr[ul],Kr=cl.toLowerCase(),Zr=cl[0].toUpperCase()+cl.slice(1),et(Kr,"on"+Zr);var cl,Kr,Zr,ul;et(Ep,"onAnimationEnd");et(Tp,"onAnimationIteration");et(Ap,"onAnimationStart");et("dblclick","onDoubleClick");et("focusin","onFocus");et("focusout","onBlur");et(iv,"onTransitionRun");et(sv,"onTransitionStart");et(ov,"onTransitionCancel");et(Mp,"onTransitionEnd");Sn("onMouseEnter",["mouseout","mouseover"]);Sn("onMouseLeave",["mouseout","mouseover"]);Sn("onPointerEnter",["pointerout","pointerover"]);Sn("onPointerLeave",["pointerout","pointerover"]);Ha("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ha("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ha("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ha("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ha("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ha("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rl));function um(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],r=o.instance,u=o.currentTarget;if(o=o.listener,r!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=u;try{i(l)}catch(f){ts(f)}l.currentTarget=null,i=r}else for(s=0;s<n.length;s++){if(o=n[s],r=o.instance,u=o.currentTarget,o=o.listener,r!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=u;try{i(l)}catch(f){ts(f)}l.currentTarget=null,i=r}}}}function O(e,t){var a=t[yr];a===void 0&&(a=t[yr]=new Set);var n=e+"__bubble";a.has(n)||(dm(t,e,2,!1),a.add(n))}function lr(e,t,a){var n=0;t&&(n|=4),dm(a,e,n,t)}var zi="_reactListening"+Math.random().toString(36).slice(2);function cm(e){if(!e[zi]){e[zi]=!0,lp.forEach(function(a){a!=="selectionchange"&&(Vv.has(a)||lr(a,!1,e),lr(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zi]||(t[zi]=!0,lr("selectionchange",!1,t))}}function dm(e,t,a,n){switch(wm(t)){case 2:var l=xg;break;case 8:l=wg;break;default:l=Wu}a=l.bind(null,t,a,e),l=void 0,!xr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function ir(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===l)break;if(s===4)for(s=n.return;s!==null;){var r=s.tag;if((r===3||r===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;o!==null;){if(s=tn(o),s===null)return;if(r=s.tag,r===5||r===6||r===26||r===27){n=i=s;continue e}o=o.parentNode}}n=n.return}fp(function(){var u=i,f=du(a),y=[];e:{var p=Cp.get(e);if(p!==void 0){var m=Cs,g=e;switch(e){case"keypress":if(ji(a)===0)break e;case"keydown":case"keyup":m=jb;break;case"focusin":g="focus",m=Bo;break;case"focusout":g="blur",m=Bo;break;case"beforeblur":case"afterblur":m=Bo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=zd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Ab;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Ub;break;case Ep:case Tp:case Ap:m=kb;break;case Mp:m=Yb;break;case"scroll":case"scrollend":m=Eb;break;case"wheel":m=Xb;break;case"copy":case"cut":case"paste":m=Ob;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Rd;break;case"toggle":case"beforetoggle":m=Jb}var S=(t&4)!==0,C=!S&&(e==="scroll"||e==="scrollend"),d=S?p!==null?p+"Capture":null:p;S=[];for(var c=u,h;c!==null;){var b=c;if(h=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||h===null||d===null||(b=Al(c,d),b!=null&&S.push(Hl(c,b,h))),C)break;c=c.return}0<S.length&&(p=new m(p,g,null,a,f),y.push({event:p,listeners:S}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",p&&a!==Sr&&(g=a.relatedTarget||a.fromElement)&&(tn(g)||g[Ql]))break e;if(m||p){if(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,m){if(g=a.relatedTarget||a.toElement,m=u,g=g?tn(g):null,g!==null&&(C=Bl(g),S=g.tag,g!==C||S!==5&&S!==27&&S!==6))g=null}else m=null,g=u;if(m!==g){if(S=zd,b="onMouseLeave",d="onMouseEnter",c="mouse",e==="pointerout"||e==="pointerover")S=Rd,b="onPointerLeave",d="onPointerEnter",c="pointer";if(C=m==null?p:ll(m),h=g==null?p:ll(g),p=new S(b,c+"leave",m,a,f),p.target=C,p.relatedTarget=h,b=null,tn(f)===u&&(S=new S(d,c+"enter",g,a,f),S.target=h,S.relatedTarget=C,b=S),C=b,m&&g)t:{S=Jv,d=m,c=g,h=0;for(b=d;b;b=S(b))h++;b=0;for(var w=c;w;w=S(w))b++;for(;0<h-b;)d=S(d),h--;for(;0<b-h;)c=S(c),b--;for(;h--;){if(d===c||c!==null&&d===c.alternate){S=d;break t}d=S(d),c=S(c)}S=null}else S=null;m!==null&&Tf(y,p,m,S,!1),g!==null&&C!==null&&Tf(y,C,g,S,!0)}}}e:{if(p=u?ll(u):window,m=p.nodeName&&p.nodeName.toLowerCase(),m==="select"||m==="input"&&p.type==="file")var T=jd;else if(Nd(p))if(vp)T=av;else{T=ev;var x=$b}else m=p.nodeName,!m||m.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&cu(u.elementType)&&(T=jd):T=tv;if(T&&(T=T(e,u))){bp(y,T,a,f);break e}x&&x(e,p,u),e==="focusout"&&u&&p.type==="number"&&u.memoizedProps.value!=null&&gr(p,"number",p.value)}switch(x=u?ll(u):window,e){case"focusin":if(Nd(x)||x.contentEditable==="true")ln=x,wr=u,pl=null;break;case"focusout":pl=wr=ln=null;break;case"mousedown":Er=!0;break;case"contextmenu":case"mouseup":case"dragend":Er=!1,Qd(y,a,f);break;case"selectionchange":if(lv)break;case"keydown":case"keyup":Qd(y,a,f)}var E;if(hu)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else nn?mp(e,a)&&(A="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(A="onCompositionStart");if(A&&(hp&&a.locale!=="ko"&&(nn||A!=="onCompositionStart"?A==="onCompositionEnd"&&nn&&(E=pp()):(Vt=f,fu=("value"in Vt)?Vt.value:Vt.textContent,nn=!0)),x=vs(u,A),0<x.length&&(A=new _d(A,e,null,a,f),y.push({event:A,listeners:x}),E?A.data=E:(E=yp(a),E!==null&&(A.data=E)))),E=Zb?Fb(e,a):Wb(e,a))A=vs(u,"onBeforeInput"),0<A.length&&(x=new _d("onBeforeInput","beforeinput",null,a,f),y.push({event:x,listeners:A}),x.data=E);Xv(y,e,u,a,f)}um(y,t)})}function Hl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function vs(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Al(e,a),l!=null&&n.unshift(Hl(e,l,i)),l=Al(e,t),l!=null&&n.push(Hl(e,l,i))),e.tag===3)return n;e=e.return}return[]}function Jv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e?e:null}function Tf(e,t,a,n,l){for(var i=t._reactName,s=[];a!==null&&a!==n;){var o=a,r=o.alternate,u=o.stateNode;if(o=o.tag,r!==null&&r===n)break;o!==5&&o!==26&&o!==27||u===null||(r=u,l?(u=Al(a,i),u!=null&&s.unshift(Hl(a,u,r))):l||(u=Al(a,i),u!=null&&s.push(Hl(a,u,r)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Kv=/\r\n?/g,Zv=/\u0000|\uFFFD/g;function Af(e){return(typeof e==="string"?e:""+e).replace(Kv,`
`).replace(Zv,"")}function fm(e,t){return t=Af(t),Af(e)===t?!0:!1}function U(e,t,a,n,l,i){switch(a){case"children":typeof n==="string"?t==="body"||t==="textarea"&&n===""||xn(e,n):(typeof n==="number"||typeof n==="bigint")&&t!=="body"&&xn(e,""+n);break;case"className":Ti(e,"class",n);break;case"tabIndex":Ti(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ti(e,a,n);break;case"style":dp(e,n,i);break;case"data":if(t!=="object"){Ti(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n==="function"||typeof n==="symbol"||typeof n==="boolean"){e.removeAttribute(a);break}n=Li(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n==="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i==="function"&&(a==="formAction"?(t!=="input"&&U(e,t,"name",l.name,l,null),U(e,t,"formEncType",l.formEncType,l,null),U(e,t,"formMethod",l.formMethod,l,null),U(e,t,"formTarget",l.formTarget,l,null)):(U(e,t,"encType",l.encType,l,null),U(e,t,"method",l.method,l,null),U(e,t,"target",l.target,l,null)));if(n==null||typeof n==="symbol"||typeof n==="boolean"){e.removeAttribute(a);break}n=Li(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=wt);break;case"onScroll":n!=null&&O("scroll",e);break;case"onScrollEnd":n!=null&&O("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(v(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(v(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"muted":e.muted=n&&typeof n!=="function"&&typeof n!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n==="function"||typeof n==="boolean"||typeof n==="symbol"){e.removeAttribute("xlink:href");break}a=Li(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!=="function"&&typeof n!=="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!=="function"&&typeof n!=="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n==="function"||typeof n==="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":O("beforetoggle",e),O("toggle",e),Hi(e,"popover",n);break;case"xlinkActuate":ht(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ht(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ht(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ht(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ht(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ht(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ht(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ht(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ht(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Hi(e,"is",n);break;case"innerText":case"textContent":break;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=xb.get(a)||a,Hi(e,a,n)}}function Fr(e,t,a,n,l,i){switch(a){case"style":dp(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!=="object"||!("__html"in n))throw Error(v(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(v(60));e.innerHTML=a}}break;case"children":typeof n==="string"?xn(e,n):(typeof n==="number"||typeof n==="bigint")&&xn(e,""+n);break;case"onScroll":n!=null&&O("scroll",e);break;case"onScrollEnd":n!=null&&O("scrollend",e);break;case"onClick":n!=null&&(e.onclick=wt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ip.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),t=a.slice(2,l?a.length-7:void 0),i=e[Ae]||null,i=i!=null?i[a]:null,typeof i==="function"&&e.removeEventListener(t,i,l),typeof n==="function")){typeof i!=="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,l);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Hi(e,a,n)}}}function pe(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":O("error",e),O("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:U(e,t,i,s,a,null)}}l&&U(e,t,"srcSet",a.srcSet,a,null),n&&U(e,t,"src",a.src,a,null);return;case"input":O("invalid",e);var o=i=s=l=null,r=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":l=f;break;case"type":s=f;break;case"checked":r=f;break;case"defaultChecked":u=f;break;case"value":i=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(v(137,t));break;default:U(e,t,n,f,a,null)}}rp(e,i,o,r,u,s,l,!1);return;case"select":O("invalid",e),n=s=i=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":i=o;break;case"defaultValue":s=o;break;case"multiple":n=o;default:U(e,t,l,o,a,null)}t=i,a=s,e.multiple=!!n,t!=null?pn(e,!!n,t,!1):a!=null&&pn(e,!!n,a,!0);return;case"textarea":O("invalid",e),i=l=n=null;for(s in a)if(a.hasOwnProperty(s)&&(o=a[s],o!=null))switch(s){case"value":n=o;break;case"defaultValue":l=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(v(91));break;default:U(e,t,s,o,a,null)}cp(e,n,l,i);return;case"option":for(r in a)if(a.hasOwnProperty(r)&&(n=a[r],n!=null))switch(r){case"selected":e.selected=n&&typeof n!=="function"&&typeof n!=="symbol";break;default:U(e,t,r,n,a,null)}return;case"dialog":O("beforetoggle",e),O("toggle",e),O("cancel",e),O("close",e);break;case"iframe":case"object":O("load",e);break;case"video":case"audio":for(n=0;n<Rl.length;n++)O(Rl[n],e);break;case"image":O("error",e),O("load",e);break;case"details":O("toggle",e);break;case"embed":case"source":case"link":O("error",e),O("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:U(e,t,u,n,a,null)}return;default:if(cu(t)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&Fr(e,t,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&U(e,t,o,n,a,null))}function Fv(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,s=null,o=null,r=null,u=null,f=null;for(m in a){var y=a[m];if(a.hasOwnProperty(m)&&y!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":r=y;default:n.hasOwnProperty(m)||U(e,t,m,null,n,y)}}for(var p in n){var m=n[p];if(y=a[p],n.hasOwnProperty(p)&&(m!=null||y!=null))switch(p){case"type":i=m;break;case"name":l=m;break;case"checked":u=m;break;case"defaultChecked":f=m;break;case"value":s=m;break;case"defaultValue":o=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(v(137,t));break;default:m!==y&&U(e,t,p,m,n,y)}}vr(e,s,o,r,u,f,i,l);return;case"select":m=s=o=p=null;for(i in a)if(r=a[i],a.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":m=r;default:n.hasOwnProperty(i)||U(e,t,i,null,n,r)}for(l in n)if(i=n[l],r=a[l],n.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":p=i;break;case"defaultValue":o=i;break;case"multiple":s=i;default:i!==r&&U(e,t,l,i,n,r)}t=o,a=s,n=m,p!=null?pn(e,!!a,p,!1):!!n!==!!a&&(t!=null?pn(e,!!a,t,!0):pn(e,!!a,a?[]:"",!1));return;case"textarea":m=p=null;for(o in a)if(l=a[o],a.hasOwnProperty(o)&&l!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:U(e,t,o,null,n,l)}for(s in n)if(l=n[s],i=a[s],n.hasOwnProperty(s)&&(l!=null||i!=null))switch(s){case"value":p=l;break;case"defaultValue":m=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(v(91));break;default:l!==i&&U(e,t,s,l,n,i)}up(e,p,m);return;case"option":for(var g in a)if(p=a[g],a.hasOwnProperty(g)&&p!=null&&!n.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:U(e,t,g,null,n,p)}for(r in n)if(p=n[r],m=a[r],n.hasOwnProperty(r)&&p!==m&&(p!=null||m!=null))switch(r){case"selected":e.selected=p&&typeof p!=="function"&&typeof p!=="symbol";break;default:U(e,t,r,p,n,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in a)p=a[S],a.hasOwnProperty(S)&&p!=null&&!n.hasOwnProperty(S)&&U(e,t,S,null,n,p);for(u in n)if(p=n[u],m=a[u],n.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(v(137,t));break;default:U(e,t,u,p,n,m)}return;default:if(cu(t)){for(var C in a)p=a[C],a.hasOwnProperty(C)&&p!==void 0&&!n.hasOwnProperty(C)&&Fr(e,t,C,void 0,n,p);for(f in n)p=n[f],m=a[f],!n.hasOwnProperty(f)||p===m||p===void 0&&m===void 0||Fr(e,t,f,p,n,m);return}}for(var d in a)p=a[d],a.hasOwnProperty(d)&&p!=null&&!n.hasOwnProperty(d)&&U(e,t,d,null,n,p);for(y in n)p=n[y],m=a[y],!n.hasOwnProperty(y)||p===m||p==null&&m==null||U(e,t,y,p,n,m)}function Mf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wv(){if(typeof performance.getEntriesByType==="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],{transferSize:i,initiatorType:s,duration:o}=l;if(i&&o&&Mf(s)){s=0,o=l.responseEnd;for(n+=1;n<a.length;n++){var r=a[n],u=r.startTime;if(u>o)break;var f=r.transferSize,y=r.initiatorType;f&&Mf(y)&&(r=r.responseEnd,s+=f*(r<o?1:(o-u)/(r-u)))}if(--n,t+=8*(i+s)/(l.duration/1000),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==="number")?e:5}var Wr=null,Ir=null;function gs(e){return e.nodeType===9?e:e.ownerDocument}function Cf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function pm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Pr(e,t){return e==="textarea"||e==="noscript"||typeof t.children==="string"||typeof t.children==="number"||typeof t.children==="bigint"||typeof t.dangerouslySetInnerHTML==="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var sr=null;function Iv(){var e=window.event;if(e&&e.type==="popstate"){if(e===sr)return!1;return sr=e,!0}return sr=null,!1}var hm=typeof setTimeout==="function"?setTimeout:void 0,Pv=typeof clearTimeout==="function"?clearTimeout:void 0,kf=typeof Promise==="function"?Promise:void 0,$v=typeof queueMicrotask==="function"?queueMicrotask:typeof kf<"u"?function(e){return kf.resolve(null).then(e).catch(eg)}:hm;function eg(e){setTimeout(function(){throw e})}function oa(e){return e==="head"}function Df(e,t){var a=t,n=0;do{var l=a.nextSibling;if(e.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(l),Dn(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")El(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,El(a);for(var i=a.firstChild;i;){var s=i.nextSibling,o=i.nodeName;i[Yl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=s}}else a==="body"&&El(e.ownerDocument.body);a=l}while(a);Dn(t)}function Of(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$")if(e===0)break;else e--;else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function $r(e){var t=e.firstChild;t&&t.nodeType===10&&(t=t.nextSibling);for(;t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$r(a),uu(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function tg(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(!n)if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;else if(!e[Yl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;else if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}if(e=Ze(e.nextSibling),e===null)break}return null}function ag(e,t,a){if(t==="")return null;for(;e.nodeType!==3;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a)return null;if(e=Ze(e.nextSibling),e===null)return null}return e}function mm(e,t){for(;e.nodeType!==8;){if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t)return null;if(e=Ze(e.nextSibling),e===null)return null}return e}function eu(e){return e.data==="$?"||e.data==="$~"}function tu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ng(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ze(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var au=null;function zf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ze(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function _f(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function ym(e,t,a){switch(t=gs(a),e){case"html":if(e=t.documentElement,!e)throw Error(v(452));return e;case"head":if(e=t.head,!e)throw Error(v(453));return e;case"body":if(e=t.body,!e)throw Error(v(454));return e;default:throw Error(v(451))}}function El(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);uu(e)}var Fe=new Map,Rf=new Set;function Ss(e){return typeof e.getRootNode==="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Rt=N.d;N.d={f:lg,r:ig,D:sg,C:og,L:rg,m:ug,X:dg,S:cg,M:fg};function lg(){var e=Rt.f(),t=Bs();return e||t}function ig(e){var t=On(e);t!==null&&t.tag===5&&t.type==="form"?dh(t):Rt.r(e)}var Hn=typeof document>"u"?null:document;function bm(e,t,a){var n=Hn;if(n&&typeof t==="string"&&t){var l=Ge(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a==="string"&&(l+='[crossorigin="'+a+'"]'),Rf.has(l)||(Rf.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),pe(t,"link",e),oe(t),n.head.appendChild(t)))}}function sg(e){Rt.D(e),bm("dns-prefetch",e,null)}function og(e,t){Rt.C(e,t),bm("preconnect",e,t)}function rg(e,t,a){Rt.L(e,t,a);var n=Hn;if(n&&e&&t){var l='link[rel="preload"][as="'+Ge(t)+'"]';t==="image"?a&&a.imageSrcSet?(l+='[imagesrcset="'+Ge(a.imageSrcSet)+'"]',typeof a.imageSizes==="string"&&(l+='[imagesizes="'+Ge(a.imageSizes)+'"]')):l+='[href="'+Ge(e)+'"]':l+='[href="'+Ge(e)+'"]';var i=l;switch(t){case"style":i=kn(e);break;case"script":i=Ln(e)}Fe.has(i)||(e=J({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Fe.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(Zl(i))||t==="script"&&n.querySelector(Fl(i))||(t=n.createElement("link"),pe(t,"link",e),oe(t),n.head.appendChild(t)))}}function ug(e,t){Rt.m(e,t);var a=Hn;if(a&&e){var n=t&&typeof t.as==="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Ge(n)+'"][href="'+Ge(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ln(e)}if(!Fe.has(i)&&(e=J({rel:"modulepreload",href:e},t),Fe.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Fl(i)))return}n=a.createElement("link"),pe(n,"link",e),oe(n),a.head.appendChild(n)}}}function cg(e,t,a){Rt.S(e,t,a);var n=Hn;if(n&&e){var l=fn(n).hoistableStyles,i=kn(e);t=t||"default";var s=l.get(i);if(!s){var o={loading:0,preload:null};if(s=n.querySelector(Zl(i)))o.loading=5;else{e=J({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Fe.get(i))&&Ku(e,a);var r=s=n.createElement("link");oe(r),pe(r,"link",e),r._p=new Promise(function(u,f){r.onload=u,r.onerror=f}),r.addEventListener("load",function(){o.loading|=1}),r.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ji(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:o},l.set(i,s)}}}function dg(e,t){Rt.X(e,t);var a=Hn;if(a&&e){var n=fn(a).hoistableScripts,l=Ln(e),i=n.get(l);i||(i=a.querySelector(Fl(l)),i||(e=J({src:e,async:!0},t),(t=Fe.get(l))&&Zu(e,t),i=a.createElement("script"),oe(i),pe(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function fg(e,t){Rt.M(e,t);var a=Hn;if(a&&e){var n=fn(a).hoistableScripts,l=Ln(e),i=n.get(l);i||(i=a.querySelector(Fl(l)),i||(e=J({src:e,async:!0,type:"module"},t),(t=Fe.get(l))&&Zu(e,t),i=a.createElement("script"),oe(i),pe(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Hf(e,t,a,n){var l=(l=Ft.current)?Ss(l):null;if(!l)throw Error(v(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence==="string"&&typeof a.href==="string"?(t=kn(a.href),a=fn(l).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href==="string"&&typeof a.precedence==="string"){e=kn(a.href);var i=fn(l).hoistableStyles,s=i.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=l.querySelector(Zl(e)))&&!i._p&&(s.instance=i,s.state.loading=5),Fe.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Fe.set(e,a),i||pg(l,e,a,s.state))),t&&n===null)throw Error(v(528,""));return s}if(t&&n!==null)throw Error(v(529,""));return null;case"script":return t=a.async,a=a.src,typeof a==="string"&&t&&typeof t!=="function"&&typeof t!=="symbol"?(t=Ln(a),a=fn(l).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(v(444,e))}}function kn(e){return'href="'+Ge(e)+'"'}function Zl(e){return'link[rel="stylesheet"]['+e+"]"}function vm(e){return J({},e,{"data-precedence":e.precedence,precedence:null})}function pg(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),pe(t,"link",a),oe(t),e.head.appendChild(t))}function Ln(e){return'[src="'+Ge(e)+'"]'}function Fl(e){return"script[async]"+e}function Lf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Ge(a.href)+'"]');if(n)return t.instance=n,oe(n),n;var l=J({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),oe(n),pe(n,"style",l),Ji(n,a.precedence,e),t.instance=n;case"stylesheet":l=kn(a.href);var i=e.querySelector(Zl(l));if(i)return t.state.loading|=4,t.instance=i,oe(i),i;n=vm(a),(l=Fe.get(l))&&Ku(n,l),i=(e.ownerDocument||e).createElement("link"),oe(i);var s=i;return s._p=new Promise(function(o,r){s.onload=o,s.onerror=r}),pe(i,"link",n),t.state.loading|=4,Ji(i,a.precedence,e),t.instance=i;case"script":if(i=Ln(a.src),l=e.querySelector(Fl(i)))return t.instance=l,oe(l),l;if(n=a,l=Fe.get(i))n=J({},a),Zu(n,l);return e=e.ownerDocument||e,l=e.createElement("script"),oe(l),pe(l,"link",n),e.head.appendChild(l),t.instance=l;case"void":return null;default:throw Error(v(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Ji(n,a.precedence,e));return t.instance}function Ji(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,s=0;s<n.length;s++){var o=n[s];if(o.dataset.precedence===t)i=o;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Ku(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Zu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ki=null;function Nf(e,t,a){if(Ki===null){var n=new Map,l=Ki=new Map;l.set(a,n)}else l=Ki,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;n.set(e,null),a=a.getElementsByTagName(e);for(l=0;l<a.length;l++){var i=a[l];if(!(i[Yl]||i[ce]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var o=n.get(s);o?o.push(i):n.set(s,[i])}}return n}function jf(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function hg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!=="string"||typeof t.href!=="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!=="string"||typeof t.href!=="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence==="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!=="function"&&typeof t.async!=="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==="string")return!0}return!1}function gm(e){return e.type==="stylesheet"&&(e.state.loading&3)===0?!1:!0}function mg(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!=="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=kn(n.href),i=t.querySelector(Zl(l));if(i){t=i._p,t!==null&&typeof t==="object"&&typeof t.then==="function"&&(e.count++,e=xs.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,oe(i);return}i=t.ownerDocument||t,n=vm(n),(l=Fe.get(l))&&Ku(n,l),i=i.createElement("link"),oe(i);var s=i;s._p=new Promise(function(o,r){s.onload=o,s.onerror=r}),pe(i,"link",n),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=xs.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var or=0;function yg(e,t){return e.stylesheets&&e.count===0&&Zi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Zi(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},60000+t);0<e.imgBytes&&or===0&&(or=62500*Wv());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zi(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>or?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function xs(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var ws=null;function Zi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ws=new Map,t.forEach(bg,e),ws=null,xs.call(e))}function bg(e,t){if(!(t.state.loading&4)){var a=ws.get(e);if(a)var n=a.get(null);else{a=new Map,ws.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var s=l[i];if(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")a.set(s.dataset.precedence,s),n=s}n&&a.set(null,n)}l=t.instance,s=l.getAttribute("data-precedence"),i=a.get(s)||n,i===n&&a.set(null,l),a.set(s,l),this.count++,n=xs.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ll={$$typeof:xt,Provider:null,Consumer:null,_currentValue:wa,_currentValue2:wa,_threadCount:0};function vg(e,t,a,n,l,i,s,o,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ho(0),this.hiddenUpdates=Ho(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.incompleteTransitions=new Map}function gg(e,t,a,n,l,i,s,o,r,u,f,y){return e=new vg(e,t,a,s,r,u,f,y,o),t=1,i===!0&&(t|=24),i=De(3,null,null,t),e.current=i,i.stateNode=e,t=xu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},Tu(i),e}function Sg(e){if(!e)return rn;return e=rn,e}function Sm(e,t,a,n,l,i){l=Sg(l),n.context===null?n.context=l:n.pendingContext=l,n=Ma(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=Ca(e,n,t),a!==null&&(Te(a,e,t),ml(a,e,t))}function Bf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Fu(e,t){Bf(e,t),(e=e.alternate)&&Bf(e,t)}function xm(e){if(e.tag===13||e.tag===31){var t=ja(e,67108864);t!==null&&Te(t,e,67108864),Fu(e,67108864)}}function qf(e){if(e.tag===13||e.tag===31){var t=Ke();t=ap(t);var a=ja(e,t);a!==null&&Te(a,e,t),Fu(e,t)}}var Es=!0;function xg(e,t,a,n){var l=M.T;M.T=null;var i=N.p;try{N.p=2,Wu(e,t,a,n)}finally{N.p=i,M.T=l}}function wg(e,t,a,n){var l=M.T;M.T=null;var i=N.p;try{N.p=8,Wu(e,t,a,n)}finally{N.p=i,M.T=l}}function Wu(e,t,a,n){if(Es){var l=nu(n);if(l===null)ir(e,t,n,Ts,a),Uf(e,n);else if(Tg(l,e,t,a,n))n.stopPropagation();else if(Uf(e,n),t&4&&-1<Eg.indexOf(e)){for(;l!==null;){var i=On(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=va(i.pendingLanes);if(s!==0){var o=i;o.pendingLanes|=2;for(o.entangledLanes|=2;s;){var r=1<<31-Re(s);o.entanglements[1]|=r,s&=~r}_t(i),(L&6)===0&&(ps=ze()+500,Kl(0,!1))}}break;case 31:case 13:o=ja(i,2),o!==null&&Te(o,i,2),Bs(),Fu(i,2)}if(i=nu(n),i===null&&ir(e,t,n,Ts,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else ir(e,t,n,null,a)}}function nu(e){return e=du(e),Iu(e)}var Ts=null;function Iu(e){if(Ts=null,e=tn(e),e!==null){var t=Bl(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Xf(t),e!==null)return e;e=null}else if(a===31){if(e=Vf(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ts=e,null}function wm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ib()){case Ff:return 2;case Wf:return 8;case $i:case sb:return 32;case If:return 268435456;default:return 32}default:return 32}}var lu=!1,$t=null,ea=null,ta=null,Nl=new Map,jl=new Map,Gt=[],Eg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Uf(e,t){switch(e){case"focusin":case"focusout":$t=null;break;case"dragenter":case"dragleave":ea=null;break;case"mouseover":case"mouseout":ta=null;break;case"pointerover":case"pointerout":Nl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":jl.delete(t.pointerId)}}function tl(e,t,a,n,l,i){if(e===null||e.nativeEvent!==i)return e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=On(t),t!==null&&xm(t)),e;return e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e}function Tg(e,t,a,n,l){switch(t){case"focusin":return $t=tl($t,e,t,a,n,l),!0;case"dragenter":return ea=tl(ea,e,t,a,n,l),!0;case"mouseover":return ta=tl(ta,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return Nl.set(i,tl(Nl.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,jl.set(i,tl(jl.get(i)||null,e,t,a,n,l)),!0}return!1}function Em(e){var t=tn(e.target);if(t!==null){var a=Bl(t);if(a!==null){if(t=a.tag,t===13){if(t=Xf(a),t!==null){e.blockedOn=t,Td(e.priority,function(){qf(a)});return}}else if(t===31){if(t=Vf(a),t!==null){e.blockedOn=t,Td(e.priority,function(){qf(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=nu(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Sr=n,a.target.dispatchEvent(n),Sr=null}else return t=On(a),t!==null&&xm(t),e.blockedOn=a,!1;t.shift()}return!0}function Qf(e,t,a){Fi(e)&&a.delete(t)}function Ag(){lu=!1,$t!==null&&Fi($t)&&($t=null),ea!==null&&Fi(ea)&&(ea=null),ta!==null&&Fi(ta)&&(ta=null),Nl.forEach(Qf),jl.forEach(Qf)}function _i(e,t){e.blockedOn===t&&(e.blockedOn=null,lu||(lu=!0,ma(ha,Ag)))}var Ri=null;function Yf(e){Ri!==e&&(Ri=e,ma(ha,function(){Ri===e&&(Ri=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!=="function")if(Iu(n||a)===null)continue;else break;var i=On(a);i!==null&&(e.splice(t,3),t-=3,Nr(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function Dn(e){function t(r){return _i(r,e)}$t!==null&&_i($t,e),ea!==null&&_i(ea,e),ta!==null&&_i(ta,e),Nl.forEach(t),jl.forEach(t);for(var a=0;a<Gt.length;a++){var n=Gt[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Gt.length&&(a=Gt[0],a.blockedOn===null);)Em(a),a.blockedOn===null&&Gt.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],s=l[Ae]||null;if(typeof i==="function")s||Yf(a);else if(s){var o=null;if(i&&i.hasAttribute("formAction")){if(l=i,s=i[Ae]||null)o=s.formAction;else if(Iu(l)!==null)continue}else o=s.action;typeof o==="function"?a[n+1]=o:(a.splice(n,3),n-=3),Yf(a)}}}function Mg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var n=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Pu(e){this._internalRoot=e}$u.prototype.render=Pu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));var a=t.current,n=Ke();Sm(a,n,e,t,null,null)};$u.prototype.unmount=Pu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Sm(e.current,2,null,e,null,null),Bs(),t[Ql]=null}};function $u(e){this._internalRoot=e}$u.prototype.unstable_scheduleHydration=function(e){if(e){var t=np();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Gt.length&&t!==0&&t<Gt[a].priority;a++);Gt.splice(a,0,e),a===0&&Em(e)}};var Gf=to;if(Gf!=="19.2.5")throw Error(v(527,Gf,"19.2.5"));N.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0){if(typeof e.render==="function")throw Error(v(188));throw e=Object.keys(e).join(","),Error(v(268,e))}return e=Py(t),e=e!==null?Jf(e):null,e=e===null?null:e.stateNode,e};var Cg={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(Pa=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Pa.isDisabled&&Pa.supportsFiber)try{ql=Pa.inject(Cg),_e=Pa}catch(e){}}var Pa;var ec=function(e,t){if(!Iy(e))throw Error(v(299));var a=!1,n="",l=wv,i=Ev,s=Tv;return t!==null&&t!==void 0&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=gg(e,1,!1,null,null,a,n,null,l,i,s,Mg),e[Ql]=t.current,cm(e),new Pu(t)};Tm();var Nn=id();var Am=`

    <!-- ================= TAB BAR ================= -->
    <div class="tabbar">
      <div class="tabbar-inner">
        <div class="tabs" role="tablist" aria-label="Choose an app">
          <button class="tab active" id="tab-joblist" role="tab" aria-selected="true" aria-controls="panel-joblist" data-tab="joblist">
            <span class="dot dot-jobs" aria-hidden="true"></span>
            <span class="tab-name">Joblist<span class="tab-sub">Post jobs · sealed bids</span></span>
          </button>
          <button class="tab" id="tab-market" role="tab" aria-selected="false" aria-controls="panel-market" data-tab="market" tabindex="-1">
            <span class="dot dot-market" aria-hidden="true"></span>
            <span class="tab-name">Neighborhood Video Marketplace<span class="tab-sub">Walkthrough videos · by zone</span></span>
          </button>
          <button class="tab" id="tab-nearyou" role="tab" aria-selected="false" aria-controls="panel-nearyou" data-tab="nearyou" tabindex="-1">
            <span class="dot dot-near" aria-hidden="true"></span>
            <span class="tab-name">NearYou<span class="tab-sub">Prices + classifieds board</span></span>
          </button>
          <button class="tab" id="tab-buysell" role="tab" aria-selected="false" aria-controls="panel-buysell" data-tab="buysell" tabindex="-1">
            <span class="dot dot-buy" aria-hidden="true"></span>
            <span class="tab-name">WeBuyWeSell<span class="tab-sub">Dahle buys · resells used</span></span>
          </button>
          <button class="tab" id="tab-hub" role="tab" aria-selected="false" aria-controls="panel-hub" data-tab="hub" tabindex="-1">
            <span class="dot dot-hub" aria-hidden="true"></span>
            <span class="tab-name">Main Hub<span class="tab-sub">Community forums · ask anyone</span></span>
          </button>
        </div>
        <a class="tabbar-call" href="tel:+13465465070">Call / text Jack · 346-546-5070</a>
      </div>
    </div>

    <main>
      <!-- ================= JOBLIST ================= -->
      <section class="panel" id="panel-joblist" role="tabpanel" aria-labelledby="tab-joblist">
        <p class="kicker">Joblist · Dahle apps · Nationwide · Houston hometown</p>
        <h1>Three Apps in One — The Dahle Bundle</h1>
        <p class="lede">Post the job. Contractors bid sealed. You pick the winner. Joblist is the jobs app in this three apps in one bundle of Dahle apps — city-contract style bidding, built for homeowners. Post a residential job free with scope, photos, and a bid deadline. Contractors submit private bids — they never see each other's numbers. You compare price, timeline, jobs completed, and real reviews, then award one.</p>
        <div class="hero-actions">
          <a class="btn" href="#jobForm">Post a job — free</a>
          <a class="btn ghost" href="#openJobs">See open jobs &amp; bid counts</a>
          <a class="btn ghost" href="tel:+13465465070">Call / text Jack · 346-546-5070</a>
        </div>
        <div class="card session-strip" role="status" aria-live="polite">
          <span class="s-count" id="sessionCount">Saved on this device: 0 posts · 0 sealed bids</span>
          <span class="s-note">Everything you post or bid on is saved on this device and counts up here — it will still be here when you come back. Bid deadlines keep running — come back before a deadline closes to compare the sealed bids, and check your Wanted posts for Jack's price breakdown.</span>
        </div>

        <div class="section" style="margin-top:26px">
          <div class="section-head">
            <h2>Your bundle at a glance</h2>
            <p>One headline number from each app in Three Apps in One™ — tap a card to jump straight there. The tab bar above keeps the app you used most recently first.</p>
          </div>
          <div class="dash-grid">
            <button class="dash-card" type="button" data-goto="joblist">
              <span class="d-name"><span class="dot dot-jobs" aria-hidden="true"></span>Joblist</span>
              <span class="d-num" id="dNumJoblist">—</span>
              <span class="d-sub" id="dSubJoblist"></span>
              <span class="d-last" id="dLastJoblist"></span>
            </button>
            <button class="dash-card" type="button" data-goto="market">
              <span class="d-name"><span class="dot dot-market" aria-hidden="true"></span>Video Marketplace</span>
              <span class="d-num" id="dNumMarket">—</span>
              <span class="d-sub" id="dSubMarket"></span>
              <span class="d-last" id="dLastMarket"></span>
            </button>
            <button class="dash-card" type="button" data-goto="nearyou">
              <span class="d-name"><span class="dot dot-near" aria-hidden="true"></span>NearYou™</span>
              <span class="d-num" id="dNumNear">—</span>
              <span class="d-sub" id="dSubNear"></span>
              <span class="d-last" id="dLastNear"></span>
            </button>
            <button class="dash-card" type="button" data-goto="buysell">
              <span class="d-name"><span class="dot dot-buy" aria-hidden="true"></span>WeBuyWeSell</span>
              <span class="d-num" id="dNumBuy">—</span>
              <span class="d-sub" id="dSubBuy"></span>
              <span class="d-last" id="dLastBuy"></span>
            </button>
            <button class="dash-card" type="button" data-goto="hub">
              <span class="d-name"><span class="dot dot-hub" aria-hidden="true"></span>Main Hub</span>
              <span class="d-num" id="dNumHub">—</span>
              <span class="d-sub" id="dSubHub"></span>
              <span class="d-last" id="dLastHub"></span>
            </button>
          </div>
          <div class="hero-actions">
            <button class="btn" type="button" id="shareBundle">Share this bundle</button>
            <a class="btn ghost" href="#appFamily">Browse the Dahle App Family™ ↓</a>
          </div>
          <p class="note" id="shareStatus" role="status" aria-live="polite" style="margin-top:8px"></p>
        </div>

        <div class="steps">
          <div class="step"><span class="n">1</span><h3>Post free</h3><p>Describe the job, add your state, city, and area, set a budget range and a bid deadline. Posting never costs the homeowner anything.</p></div>
          <div class="step"><span class="n">2</span><h3>Bids stay sealed</h3><p>Every bid is private until the deadline. You see the bid count live, then the full comparison when the clock runs out.</p></div>
          <div class="step"><span class="n">3</span><h3>Award &amp; review</h3><p>Pick on price plus track record. A contractor's completed-job count only goes up after the job is marked done in the app, and reviews — good and bad — stay public.</p></div>
        </div>

        <div class="loc-slot" data-loc="joblist"></div>

        <div class="section jobs-layout">
          <form class="card post-form" id="jobForm">
            <h2>Post a job — free</h2>
            <p class="note" style="margin:0 0 14px">Your job appears in the open jobs list on this page right away and is saved on this device, so it's still here when you come back — call or text Jack to lock it in for real.</p>
            <label class="f"><span>Job title</span><input type="text" id="jfTitle" required placeholder="e.g. Replace garage ceiling sheetrock" /></label>
            <label class="f"><span>Category</span>
              <select id="jfCat">
                <option>Handyman</option><option>Mechanic / auto</option><option>Sheetrock &amp; paint</option>
                <option>Pool</option><option>Epoxy floors</option><option>Concrete</option>
                <option>Electrical</option><option>Remodeling</option><option>Landscaping</option><option>Other</option>
              </select>
            </label>
            <label class="f"><span>Area</span>
              <select id="jfArea">
                <option>North Houston</option><option>West Houston</option><option>South Houston</option>
                <option>East Houston</option><option>Central Houston</option><option>Waller County</option>
              </select>
            </label>
            <label class="f"><span>Budget range</span>
              <select id="jfBudget">
                <option>Under $250</option><option>$250 – $750</option><option>$750 – $2,000</option>
                <option>$2,000 – $5,000</option><option>$5,000+</option><option>Not sure yet</option>
              </select>
            </label>
            <label class="f"><span>Bid deadline</span>
              <select id="jfDeadline"><option>2 days</option><option selected>3 days</option><option>5 days</option><option>1 week</option></select>
            </label>
            <label class="f"><span>Photos of the job</span><input type="file" id="jfPhoto" accept="image/*" multiple style="padding:8px 12px" /></label>
            <label class="f"><span>What needs doing?</span><textarea id="jfDesc" placeholder="Scope, size, access, timing — the more detail, the sharper the bids."></textarea></label>
            <button class="btn" type="submit" style="width:100%;justify-content:center">Post job free</button>
          </form>

          <div id="openJobs">
            <div class="section-head" style="margin-top:0">
              <h2>Open jobs taking sealed bids</h2>
              <span class="tag sample">Example jobs — format preview</span>
            </div>
            <div class="job-list" id="jobList"></div>
          </div>
        </div>

        <div class="section">
          <div class="section-head">
            <h2>Contractor rankings</h2>
            <p>Ranked by jobs completed in the app, then public reviews — bad reviews stay visible.</p>
            <span class="tag sample">Example contractors — format preview</span>
          </div>
          <div class="card rank-wrap">
            <table class="rank-table">
              <thead><tr><th>Contractor</th><th>Jobs done in app</th><th>Public reviews</th><th>Known for</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Example: Bayou Remodel Co.</strong><br /><span class="note">Format example</span></td>
                  <td>41</td>
                  <td><span class="stars">★★★★☆</span> 4.6 · incl. <span class="rev-bad">3 negative</span></td>
                  <td>Bathroom &amp; kitchen remodels</td>
                </tr>
                <tr>
                  <td><strong>Example: ClearView Pool Care</strong><br /><span class="note">Format example</span></td>
                  <td>27</td>
                  <td><span class="stars">★★★★☆</span> 4.4 · incl. <span class="rev-bad">2 negative</span></td>
                  <td>Weekly pool service &amp; repair</td>
                </tr>
                <tr>
                  <td><strong>Example: Slab &amp; Stone Concrete</strong><br /><span class="note">Format example</span></td>
                  <td>18</td>
                  <td><span class="stars">★★★☆☆</span> 3.9 · incl. <span class="rev-bad">4 negative</span></td>
                  <td>Driveways, patios, epoxy floors</td>
                </tr>
                <tr>
                  <td><strong>Dahle Mechanics™</strong> · Houston<br /><span class="note">Gas, diesel, hydraulic · 24/7</span></td>
                  <td>0</td>
                  <td><span class="note">No completed in-app jobs or reviews yet — ranking builds as jobs finish here</span></td>
                  <td>Mobile mechanic, semi &amp; trailer work</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h2>What it costs: nothing, for now</h2><p>Every part of Joblist is free right now — no contractor fee, no listing fee, no paid tier.</p></div>
          <div class="money-strip">
            <div class="card money-cell"><div class="amt">Free</div><h3>Homeowners post</h3><p>Posting a job costs nothing — that's what builds volume.</p></div>
            <div class="card money-cell"><div class="amt">Free</div><h3>Contractors bid</h3><p>Bidding is free for now. No $10/month Pro fee — that fee is off.</p></div>
            <div class="card money-cell"><div class="amt">Free</div><h3>Completed jobs</h3><p>No fee taken on finished jobs for now. What you're quoted is the job price, nothing added by the app.</p></div>
            <div class="card money-cell"><div class="amt">Free</div><h3>Rankings &amp; reviews</h3><p>No paid badges and no boosted rank. Position is earned by completed jobs and real reviews only.</p></div>
          </div>
          <div class="city-row" aria-label="Coverage">
            <span class="city live">Nationwide — all 50 states</span>
            <span class="city">Houston metro — hometown</span>
            <span class="city">Dallas-Fort Worth</span>
            <span class="city">Austin</span>
            <span class="city">San Antonio</span>
          </div>
          <p class="note" style="margin-top:12px">Joblist itself is nationwide — homeowners and contractors post from any state, and the location bar above drills down State → Region → City → Miles. Dahle Mechanics™' own in-person mechanic, handyman, and pool work stays Houston-area.</p>
          <p class="note" style="margin-top:12px">Admin: Jack Dahle · <a href="mailto:jackdahle01@gmail.com">jackdahle01@gmail.com</a> can manage jobs, users, and listings, and sees bids for moderation. Regular contractors never see each other's bids.</p>
        </div>

        <div class="section">
          <div class="section-head">
            <h2>Classifieds board</h2>
            <p>Jack's own Facebook and OfferUp listings, plain text, organized by location first — Craigslist style. The same board also lives in the NearYou tab.</p>
          </div>
          <div class="board" data-board-instance>
            <div class="board-tabs" role="tablist" aria-label="Listing source">
              <button class="board-tab active" role="tab" aria-selected="true" data-board="fb">Facebook listings</button>
              <button class="board-tab" role="tab" aria-selected="false" data-board="ou">OfferUp listings</button>
            </div>
            <div class="board-body"></div>
            <div class="board-foot">All prices are starting prices — final price is per job and confirmed by Jack before work starts. Call or text <a href="tel:+13465465070">346-546-5070</a> · <a href="mailto:jackdahle01@gmail.com">jackdahle01@gmail.com</a></div>
          </div>
        </div>
        <div class="section" id="appFamily">
          <div class="section-head">
            <h2>Dahle App Family™</h2>
            <p>Three Apps in One™ is one bundle in a much bigger family — every app below is its own full app, and tapping one opens it in its own space.</p>
          </div>
          <div>
          <a class="fam-feature" href="../dahle-promo-hub/">
            <span><strong>See all apps in one place — Dahle Promo Hub</strong><span class="fam-feature-sub">The full Dahle App Family™ lineup, promos, and what's new across every app.</span></span>
            <span class="arr" aria-hidden="true">→</span>
          </a>
        </div>

        <div class="fam-group">
          <h3>Business Tools <span class="tag">13 apps</span></h3>
          <div class="fam-grid">
            <a class="fam-link" href="../bidboard/">BidBoard™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../booked-solid-booking-reminders/">Booked Solid™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../contractor-job-board-houston/">Contractor Job Board — Houston <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dahle-job-cam/">Dahle Job Cam™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../easy-trader-app/">Easy Trader™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../free-money-finder/">Free Money Finder™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../instant-quote-contractor-quotes-invoices/">Instant Quote™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../lead-generator/">Lead Generator™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../poolpro-manager/">PoolPro Manager™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../price-book-pro-what-should-i-charge/">Price Book Pro™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../quotecam/">QuoteCam™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../review-rocket-automatic-review-requests/">Review Rocket™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../shirt-order/">Shirt Order™ <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>

        <div class="fam-group">
          <h3>Games <span class="tag">32 apps</span></h3>
          <div class="fam-grid">
            <a class="fam-link" href="../a-e-artificial-emotions-life-simulator-2/">A.E. Life Simulator™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../boltpop/">BoltPop™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../cratestack/">CrateStack™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../creeper-kart-tool-edition/">Creeper Kart™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dahle-arcade-all-my-games/">Dahle Arcade™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dahle-valley/">Dahle Valley™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dragon-ball-z-vs-sonic-clash-of-speed-power/">Dragon Ball Z vs Sonic <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dynorun/">DynoRun™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../engine-removal-step-by-step-mechanic-game/">Engine Removal™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../five-nights-at-the-shop/">Five Nights at the Shop™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../gearmatch/">GearMatch™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../god-of-torque/">God of Torque™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../grand-tool-auto-houston/">Grand Tool Auto: Houston™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../highwayhaul/">HighwayHaul™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../legend-of-the-master-wrench/">Legend of the Master Wrench™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../mall-tycoon/">Mall Tycoon™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../puff-puff-pass-the-rotation-game/">Puff Puff Pass™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../red-wrench-redemption/">Red Wrench Redemption™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../robot-lab-build-race-bridge/">Robot Lab™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../the-sims-today-s-era/">The Sims — Today's Era <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../the-torque-ring/">The Torque Ring™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../the-wrencher/">The Wrencher™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tool-chest-domination/">Tool Chest Domination™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tool-kombat/">Tool Kombat™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tool-warriors-dynasty-of-the-shop/">Tool Warriors™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../toolbox-tycoon/">ToolBox Tycoon™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../toolcraft/">Toolcraft™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../toolcraft-evolve-starcraft-tool-edition/">ToolCraft Evolve™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../toolemon-tool-edition/">Toolémon™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tooltris/">Tooltris™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../torquemerge/">TorqueMerge™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../towsnake/">TowSnake™ <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>

        <div class="fam-group">
          <h3>Kids &amp; Learning <span class="tag">6 apps</span></h3>
          <div class="fam-grid">
            <a class="fam-link" href="../kids-learning-adventure/">Kids Learning Adventure™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../kids-tool-learning-app/">Kids Tool Learning™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../reading-adventure-game/">Reading Adventure Game™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../scary-maze-tool-edition-kids/">Scary Maze (Kids)™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tool-kids-arcade-top-5-tool-editions/">Tool Kids Arcade™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../toolmaster-academy/">ToolMaster Academy™ <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>

        <div class="fam-group">
          <h3>Video &amp; Social <span class="tag">7 apps</span></h3>
          <div class="fam-grid">
            <a class="fam-link" href="../bloopertube/">BlooperTube™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../crewchat/">CrewChat™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dahletube/">DahleTube™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../neighborhood-video-marketplace-houston/">Neighborhood Video Marketplace™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../shopgram/">ShopGram™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../torquetunes/">TorqueTunes™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../wrenchreels/">WrenchReels™ <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>

        <div class="fam-group">
          <h3>Everyday Tools <span class="tag">8 apps</span></h3>
          <div class="fam-grid">
            <a class="fam-link" href="../before-after-trade-photo-maker/">Before &amp; After Photo Maker™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../dahledash/">DahleDash™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../family-locator-stickers/">FindMyThing™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../maintenance-app/">YouMaintain™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../nearyou-2/">NearYou™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../partshunt/">PartsHunt™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../tool-snap-tool-hunter-camera-game/">Tool Snap™ <span class="arr" aria-hidden="true">→</span></a>
            <a class="fam-link" href="../wrenchword-daily/">WrenchWord Daily™ <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
        </div>
      </section>

      <!-- ================= VIDEO MARKETPLACE ================= -->
      <section class="panel" id="panel-market" role="tabpanel" aria-labelledby="tab-market" hidden>
        <p class="kicker">Neighborhood Video Marketplace · Dahle apps</p>
        <h1>Walk it, film it, sell it — by neighborhood.</h1>
        <p class="lede">The marketplace app in the Dahle apps bundle. Walk through a garage, a house, or a lot with your phone. The walkthrough video gets cataloged into an item list you can edit. Every item starts set to sell — you uncheck what you're keeping, and set each item money-only, trade, or either. Posts are anonymous: Neighbor + zone, no names or phone numbers shown.</p>

        <div class="flow steps" style="margin-top:20px">
          <div class="step"><span class="n">1</span><h3>Record a walkthrough</h3><p>One video of the space or the vehicle. Dealerships can post vehicles the same way.</p></div>
          <div class="step"><span class="n">2</span><h3>Check the catalog</h3><p>Items land in your list already marked for sale. Fix names, prices, and anything the video missed.</p></div>
          <div class="step"><span class="n">3</span><h3>Set how it sells</h3><p>Money only, trade only, sale or trade — or not for sale. Your zone sees it, nobody sees your name.</p></div>
        </div>

        <div class="loc-slot" data-loc="market"></div>

        <div class="section">
          <div class="section-head">
            <h2>Pick your zone</h2>
            <p>Zones run about 35,000–50,000 people each. Waller County is one zone. Joining and posting are free for now. The marketplace is nationwide — the zones below are the Houston hometown set; set your own state, region, and city in the location bar above.</p>
          </div>
          <div class="zone-grid" id="zoneGrid" role="group" aria-label="Choose a zone"></div>
        </div>

        <div class="section">
          <div class="section-head">
            <h2 id="itemHead">What's for sale near you</h2>
            <span class="tag sample">Example items — format preview</span>
          </div>
          <div class="item-grid" id="itemGrid"></div>
          <p class="price-note">Free for now: no listing fee — post in one zone or across your whole metro area at no cost. Flip an item's setting below and watch its status change — that's exactly how your own catalog behaves.</p>
        </div>
      </section>

      <!-- ================= NEARYOU ================= -->
      <section class="panel" id="panel-nearyou" role="tabpanel" aria-labelledby="tab-nearyou" hidden>
        <p class="kicker">NearYou · price comparison</p>
        <h1>Same part. Every price. Nearest or cheapest — your call.</h1>
        <p class="lede">Search parts and gear from pullable sources like eBay, Etsy, and Bonanza, plus big-box stores — Home Depot, Lowe's, Menards — as comparison examples, then sort by nearest ship-from or lowest price. Contractors also list unused lumber and leftover materials for sale here, delivered to you. "Nearest" is an approximate ship-from estimate. Free for now — no membership fee to search, sort, or compare.</p>

        <div class="loc-slot" data-loc="nearyou"></div>

        <div class="near-layout" style="margin-top:22px">
          <div>
            <div class="toolbar">
              <input class="search" type="text" id="partSearch" placeholder="Search parts — try “brake”, “alternator”, “wheel”…" aria-label="Search parts" />
              <select id="partSort" aria-label="Sort listings">
                <option value="cheap">Sort: cheapest first</option>
                <option value="near">Sort: nearest first</option>
                <option value="rated">Sort: top rated sellers</option>
              </select>
              <select id="partSource" aria-label="Filter by source">
                <option value="all">All sources</option><option>eBay</option><option>Etsy</option><option>Bonanza</option><option>Home Depot</option><option>Lowe's</option><option>Menards</option>
              </select>
            </div>
            <div class="card">
              <table class="parts-table">
                <thead><tr><th>Item</th><th>Fits</th><th>Price</th><th>Ships from</th><th>Seller rating</th><th>Source</th><th>Need it?</th></tr></thead>
                <tbody id="partsBody"></tbody>
              </table>
              <div class="parts-cards" id="partsCards" style="padding:12px"></div>
              <p class="note" id="partsEmpty" style="padding:14px 16px;display:none">Nothing matches that search and location. Try a shorter word, or widen the state, region, city, or distance above.</p>
            </div>
            <p class="price-note"><span class="tag sample">Example listings — format preview</span>&nbsp; All prices are examples to verify at checkout — there are no live feeds and no partnerships with Home Depot, Lowe's, Menards, or any other store. OfferUp, Car-Part.com, and Craigslist don't offer a feed, so they stay link-out sources, not built-in results. Where a delivery price is shown, it's an estimate for delivery to you.</p>

            <div class="section">
              <div class="section-head">
                <h2>Contractor leftovers — materials for sale</h2>
                <p>Contractors list unused lumber, offcuts, and leftover job materials here. Every item is delivered to you — no pickup-only listings — and the delivery cost is shown up front, in the open.</p>
              </div>
              <div class="cr-layout">
                <form class="card" id="crForm" style="padding:16px">
                  <h3 style="margin-bottom:10px">List your leftovers — free</h3>
                  <label class="f"><span>What have you got?</span><input type="text" id="crItem" required placeholder="e.g. 2×4 studs, 8 ft — bundle of 40" /></label>
                  <label class="f"><span>Material type</span>
                    <select id="crType">
                      <option>Lumber &amp; wood</option><option>Concrete &amp; masonry</option><option>Drywall &amp; paint</option>
                      <option>Roofing</option><option>Plumbing</option><option>Electrical</option><option>Other materials</option>
                    </select>
                  </label>
                  <label class="f"><span>Quantity</span><input type="text" id="crQty" required placeholder="e.g. 40 pcs · 12 bags · 3 bundles" /></label>
                  <label class="f"><span>Your price ($)</span><input type="number" id="crPrice" min="1" step="1" required placeholder="What you want for it" /></label>
                  <label class="f"><span>Your area</span>
                    <select id="crArea">
                      <option>North Houston</option><option>West Houston</option><option>South Houston</option>
                      <option>East Houston</option><option>Central Houston</option><option>Waller County</option>
                    </select>
                  </label>
                  <label class="f"><span>Delivery to the customer ($, estimate)</span><input type="number" id="crDel" min="0" step="1" required placeholder="What delivery to them costs" /></label>
                  <button class="btn" type="submit" style="width:100%;justify-content:center">List it free</button>
                  <p class="price-note">Your listing shows here and is saved on this device, so it's still here when you come back — call or text Jack to keep it listed. Delivery is arranged through you, the seller — each item can go out on its own run to the customer.</p>
                </form>
                <div>
                  <div class="job-list" id="crList"></div>
                  <p class="price-note">Listings are posted by contractors and sellers — prices and delivery costs are theirs, to be confirmed when you buy. Delivery is arranged through the seller; there is no delivery-service partnership behind it.</p>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-head">
                <h2>Classifieds board</h2>
                <p>Jack's own Facebook and OfferUp listings, plain text, organized by location first — Craigslist style. No algorithm, no feed games.</p>
              </div>
              <div class="board" data-board-instance>
                <div class="board-tabs" role="tablist" aria-label="Listing source">
                  <button class="board-tab active" role="tab" aria-selected="true" data-board="fb">Facebook listings</button>
                  <button class="board-tab" role="tab" aria-selected="false" data-board="ou">OfferUp listings</button>
                </div>
                <div class="board-body"></div>
                <div class="board-foot">All prices are starting prices — final price is per job and confirmed by Jack before work starts. Call or text <a href="tel:+13465465070">346-546-5070</a> · <a href="mailto:jackdahle01@gmail.com">jackdahle01@gmail.com</a></div>
              </div>
            </div>
          </div>

          <aside class="ads" aria-label="Sponsors">
            <div class="card ad dark">
              <span class="ad-tag">Ad · Dahle Mechanics™</span>
              <h3>Mechanic, 24/7 — Houston</h3>
              <p>Gas, diesel &amp; hydraulic. Semi trucks, DOT brakes, lift gates, trailer work. We come to you.</p>
              <a href="tel:+13465465070"><strong>Call / text 346-546-5070</strong></a>
            </div>
            <div class="card ad">
              <span class="ad-tag">Ad · Swagged Out Gear</span>
              <h3>Custom team shirts</h3>
              <p>Packs of 3, 10, 25, or 100 with your company name and colors. Mockup approved by you before anything prints.</p>
              <a href="https://af3phi-3c.myshopify.com/products/custom-team-shirts-dahle-mechanics" target="_blank" rel="noopener"><strong>Order on the Dahle Mechanics™ store →</strong></a>
            </div>
            <div class="card ad">
              <span class="ad-tag">NearYou membership</span>
              <h3>Free for now</h3>
              <p>No membership fee right now. Search, sort, and compare across sources with buyer review rankings on every seller.</p>
            </div>
            <div class="card ad">
              <span class="ad-tag">AD · Dahle App Family™</span>
              <h3>More Dahle apps, one family</h3>
              <p>Job boards, quote tools, games, and everyday helpers — every Dahle app in one place.</p>
              <a href="#appFamily"><strong>Browse the Dahle App Family™ →</strong></a>
            </div>
          </aside>
        </div>
      </section>
      <!-- ================= BUY & SELL (MIDDLEMAN) ================= -->
      <section class="panel" id="panel-buysell" role="tabpanel" aria-labelledby="tab-buysell" hidden>
        <p class="kicker">WeBuyWeSell · Dahle middleman</p>
        <h1>You've got stuff. Dahle buys it — and resells it.</h1>
        <p class="lede">Pawn-style, without the pawn shop. Post anything resellable — tools, electronics, auto parts, furniture, household gear, anything. Dahle reviews every post by hand and makes a buy offer on the cheap items it knows it can move. Accept the offer, Dahle takes it off your hands and lists it on the resale shelf. No automatic offers, ever — a person looks at every item.</p>

        <div class="steps">
          <div class="step"><span class="n">1</span><h3>Post what you've got</h3><p>Photos, a straight description, your location, and your asking price. Posting is free.</p></div>
          <div class="step"><span class="n">2</span><h3>Dahle reviews &amp; offers</h3><p>Every post gets reviewed by Dahle personally. If it's something Dahle can resell, you get a buy offer — made by a person, not a formula.</p></div>
          <div class="step"><span class="n">3</span><h3>Accept &amp; it moves</h3><p>Take the offer and the item is Dahle's. It goes on the resale shelf below for the next buyer.</p></div>
        </div>
        <p style="margin:16px 0 0;display:flex;flex-wrap:wrap;gap:10px"><a class="btn ghost small" href="#wantedSection">Looking for something instead? Post a Wanted — free ↓</a><a class="btn small" href="#materialQuoteSection">Get a Material Quote — free ↓</a></p>

        <div class="loc-slot" data-loc="buysell"></div>

        <div class="section" id="materialQuoteSection">
          <div class="section-head">
            <h2>Material Quote — instant estimate</h2>
            <p>Free to use, part of WeBuyWeSell. Dahle prices the materials so you don't have to run store to store.</p>
          </div>
          <p class="lede" style="font-size:15.5px;margin-bottom:18px">Type a project — <strong>porch</strong> or <strong>back patio</strong> — and get a ready quote: the full materials list with the cheapest store option and the cheapest delivery for every item, a step-by-step job breakdown with labor, and a simple layout plan. Every item is delivered to you <strong>separately, DoorDash-style</strong> — each thing on its own run, not one bulk order. <strong>Estimates only</strong> — not a final quote and not a guaranteed lowest price; verify every price at checkout.</p>
          <form class="card" id="mqForm" style="padding:18px;margin-bottom:14px">
            <div class="mq-fields">
              <label class="f" style="margin:0"><span>Project — type it in</span><input type="text" id="mqProject" list="mqProjectList" value="Porch" placeholder="Try “porch” or “back patio”" /></label>
              <label class="f" style="margin:0"><span>Length (ft)</span><input type="number" id="mqLen" min="4" max="60" step="1" value="12" /></label>
              <label class="f" style="margin:0"><span>Width (ft)</span><input type="number" id="mqWid" min="4" max="60" step="1" value="8" /></label>
              <button class="btn" type="submit">Get my estimate</button>
            </div>
            <datalist id="mqProjectList"><option value="Porch"></option><option value="Back patio"></option><option value="Wood deck"></option></datalist>
            <p class="note" id="mqError" style="display:none;color:var(--warn);margin:10px 0 0">That project isn't in the estimator yet — try “porch”, “back patio”, or “wood deck”.</p>
          </form>
          <div id="mqResults"></div>
        </div>

        <div class="section jobs-layout">
          <form class="card post-form" id="sellForm">
            <h2>Sell something to Dahle</h2>
            <p class="note" style="margin:0 0 14px">Your post shows up in the review queue on this page right away and is saved on this device, so it's still here when you come back. Dahle's buy offer comes after review — nothing is automatic — so call or text Jack to make the sale real.</p>
            <label class="f"><span>What is it?</span><input type="text" id="sfName" required placeholder="e.g. Cordless drill set, two batteries" /></label>
            <label class="f"><span>Category — anything resellable</span>
              <select id="sfCat">
                <option>Tools</option><option>Electronics</option><option>Auto parts</option>
                <option>Furniture</option><option>Household</option><option>Appliances</option>
                <option>Vehicles &amp; trailers</option><option>Equipment</option><option>Other — anything resellable</option>
              </select>
            </label>
            <label class="f"><span>Condition</span>
              <select id="sfCond"><option>Works great</option><option>Works, shows wear</option><option>Needs a little work</option><option>For parts</option></select>
            </label>
            <label class="f"><span>Your location</span>
              <select id="sfArea">
                <option>North Houston</option><option>West Houston</option><option>South Houston</option>
                <option>East Houston</option><option>Central Houston</option><option>Waller County</option>
              </select>
            </label>
            <label class="f"><span>Your asking price ($)</span><input type="number" id="sfAsk" min="1" step="1" required placeholder="What you want for it" /></label>
            <label class="f"><span>Photos</span><input type="file" id="sfPhoto" accept="image/*" multiple style="padding:8px 12px" /></label>
            <label class="f"><span>Description</span><textarea id="sfDesc" placeholder="Brand, size, what works, what doesn't — straight talk gets faster offers."></textarea></label>
            <button class="btn" type="submit" style="width:100%;justify-content:center">Post it for review</button>
          </form>

          <div>
            <div class="section-head" style="margin-top:0">
              <h2>Waiting on Dahle's review</h2>
              <p>Offers are made by Dahle after looking at each post — no buy prices are promised or automatic.</p>
            </div>
            <div class="job-list" id="sellList"></div>

            <div class="section-head" style="margin-top:28px">
              <h2>On the resale shelf</h2>
              <p>Used stuff Dahle bought and now resells. Prices are set by Dahle when each item is listed — call or text to ask on an item.</p>
              <span class="tag sample">Example items — format preview</span>
            </div>
            <div class="item-grid" id="shelfGrid"></div>
          </div>
        </div>

        <div class="section" id="wantedSection">
          <div class="section-head">
            <h2>Find It For Me — the item finder app — Wanted</h2>
            <p>Can't find it yourself? Post what you're looking for and what you want to spend. Free to post.</p>
          </div>
          <p class="lede" style="font-size:15.5px;margin-bottom:18px">This item finder app is part of three apps in one. You name the item and your budget. Jack hunts it down, then replies with <strong>his</strong> price — not just one total, but the full breakdown of how much he charges, line by line. You decide yes or no before anything is bought.</p>

          <div class="steps" style="margin-top:0;margin-bottom:20px">
            <div class="step"><span class="n">1</span><h3>Post what you want</h3><p>What it is, the details that matter, where you are, and your budget — how much you want to spend.</p></div>
            <div class="step"><span class="n">2</span><h3>Jack finds it</h3><p>Jack looks for the item at a price that can work inside — or close to — your budget, and checks it's real and available.</p></div>
            <div class="step"><span class="n">3</span><h3>You get Jack's price, broken down</h3><p>Item cost + Jack's finder fee + delivery or pickup, each on its own line, adding up to the one total Jack charges. No breakdown, no deal — you see every line first.</p></div>
          </div>

          <div class="jobs-layout">
            <form class="card post-form" id="wantedForm">
              <h2>Post a Wanted — free</h2>
              <p class="note" style="margin:0 0 14px">Your post appears in the Wanted list on this page right away, saved on this device so it's still here when you come back, marked waiting for Jack to find it — call or text Jack so he can start hunting for real.</p>
              <label class="f"><span>What are you looking for?</span><input type="text" id="wfItem" required placeholder="e.g. Back patio set — table and 6 chairs" /></label>
              <label class="f"><span>Details that matter</span><textarea id="wfDetails" placeholder="Size, brand, color, condition you'll accept, must-haves, deal-breakers…"></textarea></label>
              <label class="f"><span>Your budget — what you want to spend ($)</span><input type="number" id="wfBudget" min="1" step="1" required placeholder="Your target spend" /></label>
              <label class="f"><span>Your area</span>
                <select id="wfArea">
                  <option>North Houston</option><option>West Houston</option><option>South Houston</option>
                  <option>East Houston</option><option>Central Houston</option><option>Waller County</option>
                </select>
              </label>
              <label class="f"><span>How do you want to get it?</span>
                <select id="wfHandoff"><option>Delivery to me</option><option>I'll pick it up</option><option>Either — whatever's cheaper</option></select>
              </label>
              <label class="f"><span>How soon do you need it?</span>
                <select id="wfWhen"><option>No rush</option><option>This week</option><option>This month</option><option>ASAP</option></select>
              </label>
              <label class="f"><span>Photo or example (optional)</span><input type="file" id="wfPhoto" accept="image/*" multiple style="padding:8px 12px" /></label>
              <button class="btn" type="submit" style="width:100%;justify-content:center">Post Wanted free</button>
              <p class="price-note">Free to post. You pay nothing until Jack finds it, sends his price breakdown, and you say yes.</p>
            </form>

            <div>
              <div class="section-head" style="margin-top:0">
                <h2>Wanted posts</h2>
                <p>Jack replies to each one he finds with his price breakdown.</p>
              </div>
              <div class="job-list" id="wantedList"></div>
            </div>
          </div>
        </div>
      </section>
      <!-- ================= MAIN HUB ================= -->
      <section class="panel" id="panel-hub" role="tabpanel" aria-labelledby="tab-hub" hidden>
        <p class="kicker">Main Hub · community forums</p>
        <h1>Ask anyone. Somebody around here knows.</h1>
        <p class="lede">Craigslist-forum style: plain boards organized by category — no feed, no algorithm, no likes chasing. Ask a mechanic, ask a handyman, ask anyone in the neighborhood. Pick a board, post your question, and people reply. Posting and replying are free. Boards run nationwide — set your state, region, and city in the location bar to find posts near you; Houston is home base.</p>

        <div class="loc-slot" data-loc="hub"></div>

        <div id="hubListView">
          <div class="toolbar" style="margin-top:20px">
            <input class="search" type="text" id="hubSearch" placeholder="Search the 69 categories — try “pool”, “diesel”, “pets”…" aria-label="Search categories" />
          </div>
          <div id="hubGroups"></div>
          <p class="note" id="hubNoMatch" style="display:none;margin-top:14px">No category matches that word. Try a shorter one — or post it in “Ask Anyone — Anything Else” at the bottom.</p>
        </div>

        <div id="hubBoardView" hidden>
          <button class="btn ghost small" id="hubBack" type="button">← All categories</button>
          <div class="section-head" style="margin-top:18px">
            <h2 id="hubBoardTitle"></h2>
            <p id="hubBoardDesc"></p>
          </div>
          <div class="jobs-layout">
            <form class="card post-form" id="hubForm">
              <h2>Ask on this board — free</h2>
              <p class="note" style="margin:0 0 14px">Your question shows up on this board right away and is saved on this device, so it's still here when you come back — and anyone here can reply.</p>
              <label class="f"><span>Your question</span><input type="text" id="hfTitle" required placeholder="e.g. Why does my truck shake at 55 mph?" /></label>
              <label class="f"><span>Details</span><textarea id="hfBody" placeholder="Year, model, what you already tried — details get better answers."></textarea></label>
              <label class="f"><span>Your name (optional)</span><input type="text" id="hfName" placeholder="Leave blank to post as Neighbor" /></label>
              <button class="btn" type="submit" style="width:100%;justify-content:center">Post question free</button>
            </form>
            <div>
              <div class="job-list" id="hubPosts"></div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site">
      <div class="inner">
        <span><strong style="color:var(--ink)">Dahle Mechanics™</strong> · Houston, TX · 24/7</span>
        <span>Call / text <a href="tel:+13465465070">346-546-5070</a> · <a href="mailto:jackdahle01@gmail.com">jackdahle01@gmail.com</a></span>
        <span>Five tabs, one place: Joblist · Neighborhood Video Marketplace · NearYou · WeBuyWeSell · Main Hub — all free for now</span>
        <span>Shop tools &amp; parts on <a href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="noopener sponsored">Amazon</a> — affiliate link: as an Amazon Associate, Dahle earns from qualifying purchases, at no extra cost to you.</span>
        <span><a href="#appFamily" id="familyFooterLink"><strong>Dahle App Family™</strong> — every other Dahle app, one tap away</a></span>
      </div>
    </footer>

    `;var Mm=`
      /* ============ Chrome-style tabs: instant switch, place kept ============ */
      var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
      function activateTab(tab, focus){
        tabs.forEach(function(t){
          var on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
        if (typeof noteTabUse === 'function') noteTabUse(tab.getAttribute('data-tab'));
        window.scrollTo(0, 0);
      }
      tabs.forEach(function(tab, i){
        tab.addEventListener('click', function(){ activateTab(tab, false); });
        tab.addEventListener('keydown', function(e){
          var i = tabs.indexOf(tab);
          var j = null;
          if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
          if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
          if (j !== null){ e.preventDefault(); activateTab(tabs[j], true); }
        });
      });

      /* ============ Nationwide location: Scope > State > Region > City > Miles ============ */
      var US_STATES = [
        ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],
        ['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['FL','Florida'],['GA','Georgia'],
        ['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],
        ['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],
        ['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],['MO','Missouri'],
        ['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],['NJ','New Jersey'],
        ['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],
        ['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],
        ['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],['VT','Vermont'],
        ['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],['WY','Wyoming']
      ];
      function stateName(abbr){
        for (var i = 0; i < US_STATES.length; i++){ if (US_STATES[i][0] === abbr) return US_STATES[i][1]; }
        return abbr;
      }
      /* Texas gets the full region list. Other states list major metro regions only;
         a state with no list here shows "All regions" alone — no invented regions. */
      var STATE_REGIONS = {
        TX:['Houston metro','Dallas-Fort Worth','Austin','San Antonio','El Paso','Rio Grande Valley','West Texas','Panhandle'],
        CA:['Los Angeles metro','San Francisco Bay Area','San Diego metro','Sacramento metro'],
        FL:['Miami – Fort Lauderdale','Orlando metro','Tampa Bay','Jacksonville metro'],
        NY:['New York City metro','Buffalo metro','Rochester metro','Albany – Capital Region'],
        IL:['Chicago metro'],
        GA:['Atlanta metro','Savannah metro'],
        NC:['Charlotte metro','Raleigh – Durham'],
        AZ:['Phoenix metro','Tucson metro'],
        WA:['Seattle metro','Spokane metro'],
        CO:['Denver metro','Colorado Springs metro'],
        OH:['Columbus metro','Cleveland metro','Cincinnati metro'],
        PA:['Philadelphia metro','Pittsburgh metro']
      };
      var STATE_CITIES = {
        TX:['Houston','Dallas','Fort Worth','Austin','San Antonio','El Paso','McAllen','Lubbock','Amarillo','Cypress','Tomball','Pearland','Sugar Land','Waller'],
        CA:['Los Angeles','San Francisco','San Diego','Sacramento','San Jose','Fresno'],
        FL:['Miami','Fort Lauderdale','Orlando','Tampa','Jacksonville'],
        NY:['New York City','Buffalo','Rochester','Albany','Syracuse'],
        IL:['Chicago','Springfield','Naperville'],
        GA:['Atlanta','Savannah','Augusta'],
        NC:['Charlotte','Raleigh','Durham','Greensboro'],
        AZ:['Phoenix','Tucson','Mesa','Scottsdale'],
        WA:['Seattle','Spokane','Tacoma','Vancouver'],
        CO:['Denver','Colorado Springs','Boulder','Fort Collins'],
        OH:['Columbus','Cleveland','Cincinnati','Toledo'],
        PA:['Philadelphia','Pittsburgh','Allentown','Erie']
      };
      var TX_CITY_REGION = {
        'Houston':'Houston metro','Katy':'Houston metro','Pasadena':'Houston metro','Conroe':'Houston metro',
        'Dallas':'Dallas-Fort Worth','Fort Worth':'Dallas-Fort Worth',
        'Austin':'Austin','San Antonio':'San Antonio'
      };
      var ZONE_CITY = {
        'Cypress':'Cypress','Tomball':'Tomball','Waller County':'Waller','Pearland':'Pearland',
        'Sugar Land':'Sugar Land','League City':'League City','Texas City':'Texas City',
        'Atascocita':'Atascocita','Jersey Village':'Jersey Village','Stafford':'Stafford',
        'Richmond':'Richmond','Meadows':'Houston'
      };
      function zoneCity(zone){ return ZONE_CITY[zone] || 'Houston'; }
      function houstonCity(area){ return (area && area.indexOf('Waller') !== -1) ? 'Waller' : 'Houston'; }
      function partLoc(p){
        var seg = String(p.from || '').split(',');
        var city = (seg[0] || '').trim();
        var st = (seg[1] || '').trim();
        return { state:st, city:city, region: st === 'TX' ? (TX_CITY_REGION[city] || '') : '', miles:p.miles };
      }
      function hubPostLoc(post){
        if (!post.by) return null;
        if (post.by.indexOf('Waller') !== -1) return { state:'TX', city:'Waller', region:'Houston metro', miles:null };
        if (post.by.indexOf('Houston') !== -1) return { state:'TX', city:'Houston', region:'Houston metro', miles:null };
        return null;
      }
      function locPass(f, loc){
        if (!loc) return true;
        if (f.state !== 'ALL' && loc.state !== f.state) return false;
        if (f.region !== 'ALL' && loc.region !== f.region) return false;
        if (f.city){
          var c = f.city.toLowerCase(), lc = (loc.city || '').toLowerCase();
          if (lc.indexOf(c) === -1 && c.indexOf(lc) === -1) return false;
        }
        if (f.miles !== 'any' && loc.miles != null && loc.miles > parseInt(f.miles, 10)) return false;
        return true;
      }
      function escHtml(s){
        return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
          return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
        });
      }
      function locTagHtml(obj){
        if (obj.loc && (obj.loc.state !== 'TX' || obj.loc.city !== 'Houston')){
          return '<span class="tag">' + escHtml(obj.loc.city) + ', ' + escHtml(obj.loc.state) + '</span>';
        }
        return '';
      }
      function currentLoc(key){
        var f = locFilters[key];
        if (f.state === 'ALL' && f.region === 'ALL' && !f.city) return null;
        return {
          state: f.state !== 'ALL' ? f.state : 'TX',
          city: f.city || 'Houston',
          region: f.region !== 'ALL' ? f.region : (f.state === 'TX' || f.state === 'ALL' ? 'Houston metro' : ''),
          miles: null
        };
      }
      function defaultLocFilter(){ return { scope:'nationwide', state:'ALL', region:'ALL', city:'', miles:'any' }; }
      var locFilters = {
        joblist: defaultLocFilter(), market: defaultLocFilter(), nearyou: defaultLocFilter(),
        buysell: defaultLocFilter(), hub: defaultLocFilter()
      };
      function refreshLocPanel(key){
        if (key === 'joblist'){ renderJobs(); refreshBoardsIn('panel-joblist'); }
        else if (key === 'market'){ renderItems(); }
        else if (key === 'nearyou'){ renderParts(); renderCR(); refreshBoardsIn('panel-nearyou'); }
        else if (key === 'buysell'){ renderSellQueue(); renderShelf(); renderWanted(); }
        else if (key === 'hub'){ if (hubCurrent) renderBoard(); }
      }
      function refreshBoardsIn(panelId){
        var panel = document.getElementById(panelId);
        if (!panel) return;
        panel.querySelectorAll('[data-board-instance]').forEach(function(board){
          renderBoardInto(board.querySelector('.board-body'), board.dataset.which || 'fb');
        });
      }
      var LOC_PIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="color:var(--accent)"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>';
      document.querySelectorAll('.loc-slot').forEach(function(slot){
        var key = slot.getAttribute('data-loc');
        slot.innerHTML =
          '<div class="loc-bar card" role="group" aria-label="Location filter">' +
            '<div class="loc-head"><span class="loc-title">' + LOC_PIN + 'Location</span><span class="loc-path" data-loc-path></span></div>' +
            '<div class="loc-grid">' +
              '<label class="loc-f"><span>Scope</span><select data-loc-scope aria-label="Scope"><option value="nationwide">Nationwide (USA)</option><option value="narrow">Narrow by state / place</option></select></label>' +
              '<label class="loc-f"><span>State</span><select data-loc-state aria-label="State"></select></label>' +
              '<label class="loc-f"><span>Region</span><select data-loc-region aria-label="Region"></select></label>' +
              '<label class="loc-f"><span>City</span><input type="text" data-loc-city list="locCities-' + key + '" placeholder="Any city — e.g. Houston" aria-label="City" /><datalist id="locCities-' + key + '"></datalist></label>' +
              '<label class="loc-f"><span>Distance</span><select data-loc-miles aria-label="Distance in miles"><option value="any">Any distance</option><option value="5">Within 5 miles</option><option value="10">Within 10 miles</option><option value="25">Within 25 miles</option><option value="50">Within 50 miles</option><option value="100">Within 100 miles</option></select></label>' +
            '</div>' +
            '<div class="loc-foot"><p class="loc-note">Starts at Nationwide — all 50 states — then drills down State → Region → City → Miles. Distance narrows listings that show a distance; the rest match by state, region, and city. Nationwide is for browsing, merch, and remote items — Dahle\\'s in-person mechanic, handyman, and pool work stays Houston-area.</p>' +
            '<button type="button" class="btn ghost small" data-loc-reset>Reset to Nationwide</button></div>' +
          '</div>';
        var f = locFilters[key];
        var scopeSel = slot.querySelector('[data-loc-scope]');
        var stateSel = slot.querySelector('[data-loc-state]');
        var regionSel = slot.querySelector('[data-loc-region]');
        var cityInput = slot.querySelector('[data-loc-city]');
        var milesSel = slot.querySelector('[data-loc-miles]');
        var pathEl = slot.querySelector('[data-loc-path]');
        var cityList = slot.querySelector('datalist');
        function fillStates(){
          stateSel.innerHTML = '<option value="ALL">All states (Nationwide)</option>' + US_STATES.map(function(s){
            return '<option value="' + s[0] + '">' + s[1] + '</option>';
          }).join('');
          stateSel.value = f.state;
        }
        function fillRegions(){
          var regs = STATE_REGIONS[f.state] || [];
          regionSel.innerHTML = '<option value="ALL">All regions</option>' + regs.map(function(r){
            return '<option value="' + r + '">' + r + '</option>';
          }).join('');
          regionSel.value = (f.region !== 'ALL' && regs.indexOf(f.region) !== -1) ? f.region : 'ALL';
          f.region = regionSel.value;
        }
        function fillCities(){
          var cities = STATE_CITIES[f.state] || [];
          cityList.innerHTML = cities.map(function(c){ return '<option value="' + c + '"></option>'; }).join('');
        }
        function updatePath(){
          var parts = ['Nationwide'];
          if (f.state !== 'ALL') parts.push(stateName(f.state));
          if (f.region !== 'ALL') parts.push(f.region);
          if (f.city) parts.push(f.city);
          var txt = 'Showing: ' + parts.join(' › ');
          if (f.miles !== 'any') txt += ' · within ' + f.miles + ' miles' + (f.city ? ' of ' + f.city : '');
          pathEl.textContent = txt;
        }
        function syncAndRefresh(){
          scopeSel.value = f.scope;
          stateSel.value = f.state;
          fillRegions();
          fillCities();
          cityInput.value = f.city;
          milesSel.value = f.miles;
          updatePath();
          refreshLocPanel(key);
        }
        fillStates(); fillRegions(); fillCities(); updatePath();
        scopeSel.addEventListener('change', function(){
          if (scopeSel.value === 'nationwide'){
            locFilters[key] = defaultLocFilter();
            f = locFilters[key];
            syncAndRefresh();
          } else {
            f.scope = 'narrow';
            stateSel.focus();
          }
        });
        stateSel.addEventListener('change', function(){
          f.state = stateSel.value;
          f.scope = f.state === 'ALL' ? 'nationwide' : 'narrow';
          f.region = 'ALL';
          syncAndRefresh();
        });
        regionSel.addEventListener('change', function(){
          f.region = regionSel.value;
          updatePath();
          refreshLocPanel(key);
        });
        cityInput.addEventListener('input', function(){
          f.city = cityInput.value.trim();
          updatePath();
          refreshLocPanel(key);
        });
        milesSel.addEventListener('change', function(){
          f.miles = milesSel.value;
          updatePath();
          refreshLocPanel(key);
        });
        slot.querySelector('[data-loc-reset]').addEventListener('click', function(){
          locFilters[key] = defaultLocFilter();
          f = locFilters[key];
          fillStates();
          syncAndRefresh();
        });
      });

      /* ============ Saved on this device: your posts, sealed bids & Wanted items ============
         Your own posts, bids, and Wanted items persist in this browser (localStorage)
         and are restored on load, merged ahead of the seeded example content. */
      var STORE_KEY = 'three-apps-in-one-user-v1';
      function blankUserData(){
        return { posts:0, bids:0, jobs:[], seedBidAdd:{}, seedBidded:[], sell:[], wanted:[], cr:[], hubPosts:{}, hubReplies:{}, tabOrder:[], lastUse:{} };
      }
      var userData = blankUserData();
      try {
        var savedRaw = window.localStorage.getItem(STORE_KEY);
        if (savedRaw){
          var parsedSaved = JSON.parse(savedRaw);
          if (parsedSaved && typeof parsedSaved === 'object'){
            Object.keys(userData).forEach(function(k){ if (parsedSaved[k] !== undefined) userData[k] = parsedSaved[k]; });
          }
        }
      } catch (e) { /* storage blocked — the page still works, just for this visit */ }
      function saveUser(){
        try { window.localStorage.setItem(STORE_KEY, JSON.stringify(userData)); } catch (e) {}
      }

      /* ============ Saved-activity counter ============ */
      var sessionPosts = userData.posts || 0, sessionBids = userData.bids || 0;
      function renderSessionCount(){
        var el = document.getElementById('sessionCount');
        if (el) el.textContent = 'Saved on this device: ' + sessionPosts + (sessionPosts === 1 ? ' post' : ' posts') + ' · ' + sessionBids + (sessionBids === 1 ? ' sealed bid' : ' sealed bids');
      }
      function bumpSession(kind){
        if (kind === 'bid'){ sessionBids++; userData.bids = sessionBids; }
        else { sessionPosts++; userData.posts = sessionPosts; }
        saveUser();
        renderSessionCount();
        if (typeof renderDashboard === 'function') renderDashboard();
      }
      renderSessionCount();

      /* ============ Joblist: jobs + sealed bids (this session) ============ */
      var jobs = [
        { title:'Garage ceiling sheetrock — one panel', cat:'Sheetrock & paint', area:'North Houston', budget:'$250 – $750', deadline:'3 days', bids:4,
          desc:'One water-damaged panel in a garage ceiling needs cutting out and replacing, tape, float, and texture to match.' },
        { title:'Semi truck PM service + DOT brake check', cat:'Mechanic / auto', area:'East Houston', budget:'$750 – $2,000', deadline:'2 days', bids:6,
          desc:'Fleet of two day-cabs due for full PM: oil, filters, grease, brake measure and DOT inspection prep.' },
        { title:'Epoxy floor — standard 2-car garage', cat:'Epoxy floors', area:'West Houston', budget:'$2,000 – $5,000', deadline:'5 days', bids:3,
          desc:'Grind, patch cracks, full flake epoxy with topcoat. Floor is bare concrete, some oil staining near the door.' },
        { title:'Weekly pool cleaning — ongoing', cat:'Pool', area:'South Houston', budget:'Under $250', deadline:'1 week', bids:5,
          desc:'In-ground pool, weekly visits: test water, skim, brush, vacuum as needed, baskets, chemicals, equipment check, written pool report.' },
        { title:'Lift-gate diagnosis on a box truck', cat:'Mechanic / auto', area:'Central Houston', budget:'Not sure yet', deadline:'3 days', bids:2,
          desc:'Lift gate drops slowly under load and chatters going up. Need diagnosis first, repair quote after.' }
      ];
      /* Restore your saved jobs and bids ahead of the seeded jobs */
      jobs.forEach(function(j, i){ j.seedIdx = i; });
      Object.keys(userData.seedBidAdd).forEach(function(k){
        var sj = jobs[Number(k)];
        if (sj) sj.bids += userData.seedBidAdd[k];
      });
      userData.seedBidded.forEach(function(i){ if (jobs[i]) jobs[i].biddedByMe = true; });
      userData.jobs.forEach(function(j){ j.mine = true; });
      jobs = userData.jobs.concat(jobs);
      var jobList = document.getElementById('jobList');
      function renderJobs(){
        jobList.innerHTML = '';
        var shownJobs = 0;
        jobs.forEach(function(job, idx){
          var jloc = job.loc || { state:'TX', city:houstonCity(job.area), region:'Houston metro', miles:null };
          if (!locPass(locFilters.joblist, jloc)) return;
          shownJobs++;
          var el = document.createElement('article');
          el.className = 'card job';
          el.innerHTML =
            '<div class="job-top"><h3></h3><span class="tag">Deadline: ' + job.deadline + '</span></div>' +
            '<div class="job-meta"><span class="tag">' + job.cat + '</span><span class="tag">' + job.area + '</span><span class="tag">Budget ' + job.budget + '</span>' + locTagHtml(job) + (job.photos ? '<span class="tag">' + job.photos + ' photo' + (job.photos === 1 ? '' : 's') + '</span>' : '') + '</div>' +
            '<p></p>' +
            '<div class="job-foot"><span class="sealed">SEALED BIDS: <b data-bids>' + job.bids + '</b> · amounts hidden until deadline</span>' +
            '<button class="btn small" data-bid="' + idx + '"' + (job.biddedByMe ? ' disabled' : '') + '>' + (job.biddedByMe ? 'Bid sealed in ✓' : 'Submit sealed bid') + '</button></div>';
          el.querySelector('h3').textContent = job.title;
          el.querySelector('p').textContent = job.desc;
          jobList.appendChild(el);
        });
        if (!shownJobs){
          jobList.innerHTML = '<p class="note">No open jobs match this location yet — widen the state, region, city, or distance above, or post the first job for this area. Joblist is nationwide: posts from any state appear here.</p>';
        }
      }
      jobList.addEventListener('click', function(e){
        var btn = e.target.closest('[data-bid]');
        if (!btn || btn.disabled) return;
        var job = jobs[Number(btn.getAttribute('data-bid'))];
        job.bids += 1;
        job.biddedByMe = true;
        if (!job.mine && job.seedIdx != null){
          userData.seedBidAdd[job.seedIdx] = (userData.seedBidAdd[job.seedIdx] || 0) + 1;
          if (userData.seedBidded.indexOf(job.seedIdx) === -1) userData.seedBidded.push(job.seedIdx);
        }
        bumpSession('bid');
        btn.disabled = true;
        btn.textContent = 'Bid sealed in ✓';
        btn.closest('.job').querySelector('[data-bids]').textContent = job.bids;
      });
      renderJobs();

      document.getElementById('jobForm').addEventListener('submit', function(e){
        e.preventDefault();
        var title = document.getElementById('jfTitle').value.trim();
        if (!title) return;
        var jfiles = document.getElementById('jfPhoto').files;
        var jLoc = currentLoc('joblist');
        var newJob = {
          title: title,
          cat: document.getElementById('jfCat').value,
          area: document.getElementById('jfArea').value,
          budget: document.getElementById('jfBudget').value,
          deadline: document.getElementById('jfDeadline').value,
          bids: 0,
          photos: jfiles && jfiles.length ? jfiles.length : 0,
          desc: document.getElementById('jfDesc').value.trim() || 'Details to be confirmed with the homeowner before bidding closes.',
          loc: jLoc,
          mine: true
        };
        jobs.unshift(newJob);
        userData.jobs.unshift(newJob);
        bumpSession('post');
        renderJobs();
        this.reset();
        document.getElementById('jfDeadline').value = '3 days';
        jobList.scrollIntoView({ behavior:'smooth', block:'start' });
      });

      /* ============ Video marketplace: zones + catalog ============ */
      var zones = ['All Houston','Third Ward','Fifth Ward','Second Ward','Heights','Independent Heights','NW Houston','Cypress','Willowbrook','Tomball','Magnolia','Jersey Village','Atascocita','Pearland','Sugar Land','Texas City','League City','Meadows','Stafford','Richmond','Waller County'];
      var items = [
        { name:'Rolling tool cabinet, 52 in', zone:'NW Houston', kind:'video walkthrough · garage', price:'$240', mode:'sale' },
        { name:'Sectional couch, gray fabric', zone:'Heights', kind:'video walkthrough · living room', price:'$150 or trade', mode:'both' },
        { name:'2016 Ford F-150 XLT', zone:'Cypress', kind:'dealer video · lot walkaround', price:'$18,900', mode:'money' },
        { name:'Kids bike, 20 in', zone:'Third Ward', kind:'video walkthrough · porch', price:'Trade', mode:'trade' },
        { name:'Washer & dryer set', zone:'Pearland', kind:'video walkthrough · laundry room', price:'$400', mode:'sale' },
        { name:'Dining table + 6 chairs', zone:'Waller County', kind:'video walkthrough · dining room', price:'$120', mode:'sale' },
        { name:'Generator, 7500W', zone:'Tomball', kind:'video walkthrough · shed', price:'$450 or trade', mode:'both' },
        { name:'Kayak, 10 ft sit-on-top', zone:'League City', kind:'video walkthrough · garage', price:'$180', mode:'money' },
        { name:'Bunk bed frame, solid wood', zone:'Fifth Ward', kind:'video walkthrough · bedroom', price:'$90', mode:'sale' },
        { name:'Air compressor, 30 gal', zone:'Jersey Village', kind:'video walkthrough · garage', price:'Trade', mode:'trade' }
      ];
      var zoneGrid = document.getElementById('zoneGrid');
      var itemGrid = document.getElementById('itemGrid');
      var itemHead = document.getElementById('itemHead');
      var activeZone = 'All Houston';
      zones.forEach(function(z){
        var b = document.createElement('button');
        b.className = 'zone' + (z === activeZone ? ' active' : '');
        b.textContent = z;
        b.setAttribute('aria-pressed', z === activeZone ? 'true' : 'false');
        b.addEventListener('click', function(){
          activeZone = z;
          zoneGrid.querySelectorAll('.zone').forEach(function(x){
            var on = x.textContent === z;
            x.classList.toggle('active', on);
            x.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          renderItems();
        });
        zoneGrid.appendChild(b);
      });
      var modeLabels = { sale:'For sale — money or trade', money:'For sale — money only', trade:'Trade only', both:'Sale or trade', off:'Not for sale' };
      function renderItems(){
        var list = items.filter(function(it){
          if (!(activeZone === 'All Houston' || it.zone === activeZone)) return false;
          var iloc = it.loc || { state:'TX', city:zoneCity(it.zone), region:'Houston metro', miles:null };
          return locPass(locFilters.market, iloc);
        });
        itemHead.textContent = activeZone === 'All Houston' ? "What's for sale near you" : 'For sale in ' + activeZone;
        itemGrid.innerHTML = '';
        if (!list.length){
          itemGrid.innerHTML = '<p class="note">No items match this zone and location yet — widen the state, region, city, or distance above, or be the first to post a walkthrough video here.</p>';
          return;
        }
        list.forEach(function(it){
          var card = document.createElement('article');
          card.className = 'card item' + (it.mode === 'off' ? ' off' : '');
          var opts = '';
          Object.keys(modeLabels).forEach(function(k){
            opts += '<option value="' + k + '"' + (it.mode === k ? ' selected' : '') + '>' + modeLabels[k] + '</option>';
          });
          card.innerHTML =
            '<div class="thumb"><span>▶ video</span><span>' + it.kind.split('·')[1].trim() + '</span></div>' +
            '<h3></h3>' +
            '<div class="price">' + it.price + '</div>' +
            '<div class="who">Neighbor · ' + it.zone + ' · from ' + it.kind + '</div>' +
            '<label class="f" style="margin:0"><span class="note">How this item sells</span><select>' + opts + '</select></label>';
          card.querySelector('h3').textContent = it.name;
          card.querySelector('select').addEventListener('change', function(ev){
            it.mode = ev.target.value;
            card.classList.toggle('off', it.mode === 'off');
          });
          itemGrid.appendChild(card);
        });
      }
      renderItems();

      /* ============ NearYou: parts search / sort / filter ============ */
      var parts = [
        { item:'Reman alternator, 130A', fits:'Ford F-150 2015–2020', price:118, from:'Dallas, TX', miles:239, rating:4.8, source:'eBay' },
        { item:'Ceramic brake pad set, front', fits:'Silverado 1500 2014–2019', price:42, from:'Houston, TX', miles:12, rating:4.9, source:'eBay' },
        { item:'Starter motor, gear reduction', fits:'Honda Accord 2013–2017', price:74, from:'Austin, TX', miles:165, rating:4.7, source:'Bonanza' },
        { item:'Used transmission, 4L60E', fits:'Silverado / Tahoe 2000–2006', price:650, from:'San Antonio, TX', miles:197, rating:4.5, source:'Bonanza' },
        { item:'LED headlight pair', fits:'Toyota Camry 2018–2023', price:86, from:'Katy, TX', miles:28, rating:4.6, source:'Etsy' },
        { item:'A/C compressor with clutch', fits:'Dodge Ram 1500 2009–2018', price:132, from:'Fort Worth, TX', miles:262, rating:4.4, source:'eBay' },
        { item:'Alloy wheel, 17 in, single', fits:'Jeep Wrangler JK', price:95, from:'Pasadena, TX', miles:17, rating:4.7, source:'Bonanza' },
        { item:'Radiator, 2-row aluminum', fits:'Ford Mustang 2005–2010', price:109, from:'Beaumont, TX', miles:85, rating:4.8, source:'eBay' },
        { item:'Leather seat covers, full set', fits:'Universal — trucks & SUVs', price:58, from:'Conroe, TX', miles:41, rating:4.3, source:'Etsy' },
        { item:'Tow hitch receiver, Class III', fits:'Toyota Tacoma 2016–2023', price:119, from:'Houston, TX', miles:9, rating:4.9, source:'eBay' },
        { item:'Pressure-treated board, 2×6 × 8 ft', fits:'Porches, decks, fencing', price:12.98, from:'Houston, TX', miles:6, rating:4.7, source:'Home Depot', del:9 },
        { item:'Pressure-treated board, 2×6 × 8 ft', fits:'Porches, decks, fencing', price:11.40, from:'Houston, TX', miles:8, rating:4.6, source:"Lowe's", del:9 },
        { item:'Concrete mix, 60 lb bag', fits:'Post footings, small pads', price:5.98, from:'Houston, TX', miles:6, rating:4.7, source:'Home Depot', del:6 },
        { item:'Concrete paver, 12×12 in', fits:'Patios & walkways', price:1.68, from:'Houston, TX', miles:8, rating:4.5, source:"Lowe's", del:12 },
        { item:'Cordless drill/driver kit, 20V', fits:'General — home & jobsite', price:99, from:'Houston, TX', miles:11, rating:4.6, source:'Menards', del:7 },
        { item:'Interior latex paint, 1 gal', fits:'Walls & trim', price:32.98, from:'Houston, TX', miles:6, rating:4.5, source:'Home Depot', del:5 }
      ];
      var partsBody = document.getElementById('partsBody');
      var partsCards = document.getElementById('partsCards');
      var partsEmpty = document.getElementById('partsEmpty');
      function stars(r){ return '★ ' + r.toFixed(1); }
      function renderParts(){
        var q = document.getElementById('partSearch').value.trim().toLowerCase();
        var sort = document.getElementById('partSort').value;
        var src = document.getElementById('partSource').value;
        var list = parts.filter(function(p){
          return (src === 'all' || p.source === src) &&
                 (!q || (p.item + ' ' + p.fits).toLowerCase().indexOf(q) !== -1) &&
                 locPass(locFilters.nearyou, partLoc(p));
        });
        list.sort(function(a, b){
          if (sort === 'cheap') return a.price - b.price;
          if (sort === 'near') return a.miles - b.miles;
          return b.rating - a.rating;
        });
        partsBody.innerHTML = '';
        partsCards.innerHTML = '';
        partsEmpty.style.display = list.length ? 'none' : 'block';
        list.forEach(function(p){
          var pIdx = parts.indexOf(p);
          var tr = document.createElement('tr');
          tr.innerHTML = '<td><strong>' + p.item + '</strong></td><td>' + p.fits + '</td><td><strong>$' + p.price + '</strong></td><td>' + p.from + ' <span class="note">(~' + p.miles + ' mi)</span>' + (p.del ? '<br /><span class="note">Delivery to you: $' + p.del + ' est</span>' : '') + '</td><td>' + stars(p.rating) + '</td><td>' + p.source + '</td><td><button class="btn small ghost" type="button" data-want="' + pIdx + '">Post as Wanted →</button></td>';
          partsBody.appendChild(tr);
          var c = document.createElement('article');
          c.className = 'card part-card';
          c.innerHTML = '<div class="row"><strong>' + p.item + '</strong><strong>$' + p.price + '</strong></div>' +
            '<div class="note">' + p.fits + ' · ' + p.from + ' (~' + p.miles + ' mi)' + (p.del ? '<br />Delivery to you: $' + p.del + ' est' : '') + '<br />' + stars(p.rating) + ' seller · ' + p.source + '</div>' +
            '<button class="btn small ghost" type="button" data-want="' + pIdx + '" style="margin-top:8px;justify-content:center">Post as Wanted → Jack hunts it</button>';
          partsCards.appendChild(c);
        });
      }
      function wantPart(idx){
        var p = parts[Number(idx)];
        if (!p) return;
        activateTab(document.getElementById('tab-buysell'), false);
        document.getElementById('wfItem').value = p.item + ' — ' + p.fits;
        document.getElementById('wfBudget').value = Math.round(p.price);
        document.getElementById('wantedForm').scrollIntoView({ behavior:'smooth', block:'start' });
        document.getElementById('wfDetails').focus();
      }
      [partsBody, partsCards].forEach(function(wrap){
        wrap.addEventListener('click', function(e){
          var b = e.target.closest('[data-want]');
          if (b) wantPart(b.getAttribute('data-want'));
        });
      });
      ['partSearch','partSort','partSource'].forEach(function(id){
        document.getElementById(id).addEventListener('input', renderParts);
        document.getElementById(id).addEventListener('change', renderParts);
      });
      renderParts();

      /* ============ Buy & Sell: seller posts + resale shelf (this session) ============ */
      var sellQueue = [
        { name:'Example: Window A/C unit, 12,000 BTU', cat:'Appliances', cond:'Works great', area:'East Houston', ask:120, photos:3,
          desc:'Format example post. Cools strong, remote included, pulled during a remodel.', example:true }
      ];
      userData.sell.forEach(function(it){ it.mine = true; });
      sellQueue = userData.sell.concat(sellQueue);
      var sellList = document.getElementById('sellList');
      function renderSellQueue(){
        sellList.innerHTML = '';
        if (!sellQueue.length){
          sellList.innerHTML = '<p class="note">Nothing waiting right now — post the first item with the form and it lands here for Dahle to review.</p>';
          return;
        }
        var shownSell = 0;
        sellQueue.forEach(function(it){
          var sloc = it.loc || { state:'TX', city:houstonCity(it.area), region:'Houston metro', miles:null };
          if (!locPass(locFilters.buysell, sloc)) return;
          shownSell++;
          var el = document.createElement('article');
          el.className = 'card job';
          el.innerHTML =
            '<div class="job-top"><h3></h3>' + (it.example ? '<span class="tag sample">Example post — format preview</span>' : '') + '</div>' +
            '<div class="job-meta"><span class="tag">' + it.cat + '</span><span class="tag">' + it.cond + '</span><span class="tag">' + it.area + '</span>' + locTagHtml(it) + '<span class="tag">' + it.photos + ' photo' + (it.photos === 1 ? '' : 's') + '</span></div>' +
            '<p></p>' +
            '<div class="job-foot"><span class="sealed">ASKING: <b>$' + it.ask + '</b> · seller\\'s price</span>' +
            '<span class="tag" style="color:var(--warn);border-color:var(--warn)">Status: waiting on Dahle review</span></div>';
          el.querySelector('h3').textContent = it.name;
          el.querySelector('p').textContent = it.desc || 'No description added.';
          sellList.appendChild(el);
        });
        if (!shownSell){
          sellList.innerHTML = '<p class="note">Nothing waiting matches this location — widen the state, region, city, or distance above. WeBuyWeSell is nationwide: posts from any state land in this queue.</p>';
        }
      }
      renderSellQueue();
      document.getElementById('sellForm').addEventListener('submit', function(e){
        e.preventDefault();
        var name = document.getElementById('sfName').value.trim();
        var ask = Number(document.getElementById('sfAsk').value);
        if (!name || !(ask > 0)) return;
        var files = document.getElementById('sfPhoto').files;
        var sLoc = currentLoc('buysell');
        var newSell = {
          name: name,
          cat: document.getElementById('sfCat').value,
          cond: document.getElementById('sfCond').value,
          area: document.getElementById('sfArea').value,
          ask: ask,
          photos: files && files.length ? files.length : 0,
          desc: document.getElementById('sfDesc').value.trim(),
          loc: sLoc,
          mine: true
        };
        sellQueue.unshift(newSell);
        userData.sell.unshift(newSell);
        bumpSession('post');
        renderSellQueue();
        this.reset();
        sellList.scrollIntoView({ behavior:'smooth', block:'start' });
      });

      var shelf = [
        { name:'Mechanic tool set, 216-pc', zone:'North Houston', cond:'Works great · tested', kind:'bought by Dahle · resale' },
        { name:'Truck toolbox, diamond plate', zone:'Waller County', cond:'Shows wear · locks work', kind:'bought by Dahle · resale' },
        { name:'Flat-screen TV, 55 in', zone:'West Houston', cond:'Works great · remote included', kind:'bought by Dahle · resale' },
        { name:'Solid wood dresser', zone:'South Houston', cond:'Shows wear · drawers solid', kind:'bought by Dahle · resale' }
      ];
      var shelfGrid = document.getElementById('shelfGrid');
      function renderShelf(){
        shelfGrid.innerHTML = '';
        var shownShelf = 0;
        shelf.forEach(function(it){
          var shloc = it.loc || { state:'TX', city:zoneCity(it.zone), region:'Houston metro', miles:null };
          if (!locPass(locFilters.buysell, shloc)) return;
          shownShelf++;
          var card = document.createElement('article');
          card.className = 'card item';
          card.innerHTML =
            '<div class="thumb"><span>▣ photo</span><span>used</span></div>' +
            '<h3></h3>' +
            '<div class="who">' + it.cond + '<br />Neighbor pickup · ' + it.zone + ' · ' + it.kind + '</div>' +
            '<a class="btn small ghost" href="tel:+13465465070" style="justify-content:center;margin-top:auto">Ask price · 346-546-5070</a>';
          card.querySelector('h3').textContent = it.name;
          shelfGrid.appendChild(card);
        });
        if (!shownShelf){
          shelfGrid.innerHTML = '<p class="note">Nothing on the resale shelf matches this location — widen the state, region, city, or distance above.</p>';
        }
      }
      renderShelf();

      /* ============ Find It For Me / Wanted (this session) ============ */
      function money(n){ return '$' + Number(n).toLocaleString('en-US'); }
      var wanted = [
        { item:'Back patio set — table, 6 chairs & umbrella', details:'Metal or wood, sturdy, no glass top. Some wear is fine. For a back patio, needs to seat six.',
          budget:400, area:'West Houston', handoff:'Delivery to me', when:'This month', photos:0, example:true,
          reply:{ itemCost:260, fee:75, handoffCost:40, handoffLabel:'Delivery' } },
        { item:'Used zero-turn mower, 48–52 in deck', details:'Runs and cuts, no major engine issues. Brand not important if parts are easy to get.',
          budget:1800, area:'Waller County', handoff:'Either — whatever\\'s cheaper', when:'No rush', photos:2, example:true,
          reply:null }
      ];
      userData.wanted.forEach(function(it){ it.mine = true; });
      wanted = userData.wanted.concat(wanted);
      var wantedList = document.getElementById('wantedList');
      function breakdownHTML(it){
        if (!it.reply){
          return '<div class="breakdown" aria-label="Jack\\'s price breakdown — pending">' +
            '<div class="breakdown-head"><span>Jack\\'s price — breakdown</span><span>Waiting for Jack</span></div>' +
            '<div class="breakdown-row"><span class="b-label">Item cost — what Jack pays for it</span><span class="b-amt">— pending</span></div>' +
            '<div class="breakdown-row"><span class="b-label">Jack\\'s finder / markup fee</span><span class="b-amt">— pending</span></div>' +
            '<div class="breakdown-row"><span class="b-label">Delivery or pickup</span><span class="b-amt">— pending</span></div>' +
            '<div class="breakdown-row total"><span class="b-label">Total Jack charges</span><span class="b-amt">— pending</span></div>' +
            '<div class="breakdown-note">Jack fills in each line per item when he finds it — there is no fixed fee, percentage, or delivery price. Nothing is bought until you see this breakdown and say yes.</div>' +
          '</div>';
        }
        var r = it.reply;
        var total = r.itemCost + r.fee + r.handoffCost;
        var handAmt = r.handoffCost > 0 ? money(r.handoffCost) : '$0 — pickup';
        return '<div class="breakdown" aria-label="Jack\\'s price breakdown">' +
          '<div class="breakdown-head"><span>Jack\\'s price — breakdown</span><span>Found by Jack</span></div>' +
          '<div class="breakdown-row"><span class="b-label">Item cost — what Jack pays for it</span><span class="b-amt">' + money(r.itemCost) + '</span></div>' +
          '<div class="breakdown-row"><span class="b-label">Jack\\'s finder / markup fee</span><span class="b-amt">' + money(r.fee) + '</span></div>' +
          '<div class="breakdown-row"><span class="b-label">' + r.handoffLabel + '</span><span class="b-amt">' + handAmt + '</span></div>' +
          '<div class="breakdown-row total"><span class="b-label">Total Jack charges</span><span class="b-amt">' + money(total) + '</span></div>' +
          '<div class="breakdown-note">Example amounts — Jack sets each line per item when he finds it. There is no fixed fee, percentage, or delivery price. Compare the total to your budget above, then call or text Jack to say yes or no.</div>' +
        '</div>';
      }
      function renderWanted(){
        wantedList.innerHTML = '';
        if (!wanted.length){
          wantedList.innerHTML = '<p class="note">No Wanted posts yet — post the first one with the form and it lands here for Jack to hunt down.</p>';
          return;
        }
        var shownWanted = 0;
        wanted.forEach(function(it, wIdx){
          var wloc = it.loc || { state:'TX', city:houstonCity(it.area), region:'Houston metro', miles:null };
          if (!locPass(locFilters.buysell, wloc)) return;
          shownWanted++;
          var el = document.createElement('article');
          el.className = 'card job';
          var statusTag = it.reply
            ? '<span class="tag" style="color:var(--good);border-color:var(--good)">Status: found — Jack\\'s price below</span>'
            : '<span class="tag" style="color:var(--warn);border-color:var(--warn)">Status: waiting — Jack is looking</span>';
          el.innerHTML =
            '<div class="job-top"><h3></h3>' + (it.example ? '<span class="tag sample">Example post — format preview</span>' : '') + '</div>' +
            '<div class="job-meta"><span class="tag">' + it.area + '</span>' + locTagHtml(it) + '<span class="tag">' + it.handoff + '</span><span class="tag">' + it.when + '</span>' + (it.photos ? '<span class="tag">' + it.photos + ' photo' + (it.photos === 1 ? '' : 's') + '</span>' : '') + '</div>' +
            '<p></p>' +
            '<div class="job-foot" style="border-top:none;padding-top:0"><span class="sealed">YOUR BUDGET: <b>' + money(it.budget) + '</b> · what you want to spend</span>' + statusTag + '</div>' +
            breakdownHTML(it) +
            (it.passed
              ? '<p class="note" style="margin-top:12px">Passed — nothing bought, no charge. Post a new Wanted any time and Jack will hunt that one instead.</p>'
              : (it.reply ? '<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px"><a class="btn small" href="tel:+13465465070">Say yes — call / text Jack</a><button class="btn small ghost" type="button" data-pass="' + wIdx + '">Pass on this one</button></div>' : ''));
          el.querySelector('h3').textContent = it.item;
          el.querySelector('p').textContent = it.details || 'No extra details added.';
          wantedList.appendChild(el);
        });
        if (!shownWanted){
          wantedList.innerHTML = '<p class="note">No Wanted posts match this location — widen the state, region, city, or distance above, or post the first Wanted for this area.</p>';
        }
      }
      renderWanted();
      wantedList.addEventListener('click', function(e){
        var b = e.target.closest('[data-pass]');
        if (!b) return;
        var w = wanted[Number(b.getAttribute('data-pass'))];
        if (w) w.passed = true;
        renderWanted();
      });
      document.getElementById('wantedForm').addEventListener('submit', function(e){
        e.preventDefault();
        var item = document.getElementById('wfItem').value.trim();
        var budget = Number(document.getElementById('wfBudget').value);
        if (!item || !(budget > 0)) return;
        var files = document.getElementById('wfPhoto').files;
        var wLoc = currentLoc('buysell');
        var newWanted = {
          item: item,
          details: document.getElementById('wfDetails').value.trim(),
          budget: budget,
          area: document.getElementById('wfArea').value,
          handoff: document.getElementById('wfHandoff').value,
          when: document.getElementById('wfWhen').value,
          photos: files && files.length ? files.length : 0,
          reply: null,
          loc: wLoc,
          mine: true
        };
        wanted.unshift(newWanted);
        userData.wanted.unshift(newWanted);
        bumpSession('post');
        renderWanted();
        this.reset();
        wantedList.scrollIntoView({ behavior:'smooth', block:'start' });
      });

      /* ============ NearYou: contractor leftovers (this session) ============ */
      var crItems = [
        { item:'2×4 studs, 8 ft — bundle left over from a framing job', type:'Lumber & wood', qty:'40 pcs', price:95, area:'North Houston', dfee:15, example:true,
          desc:'Straight, stored dry under a tarp. More than the job needed — priced to move.' },
        { item:'Plywood sheets & pine offcuts, mixed sizes', type:'Lumber & wood', qty:'9 sheets + offcuts', price:40, area:'Waller County', dfee:10, example:true,
          desc:'Half-inch and three-quarter sheets, some cut once. Good for shelving, repairs, small builds.' },
        { item:'Concrete mix, 60 lb bags — unopened', type:'Concrete & masonry', qty:'12 bags', price:45, area:'East Houston', dfee:12, example:true,
          desc:'Bought for a pad that got resized. Bags are sealed and dry.' },
        { item:'Roofing shingles, charcoal — unopened bundles', type:'Roofing', qty:'3 bundles', price:60, area:'West Houston', dfee:15, example:true,
          desc:'Architectural shingles left from a reroof. Same lot number on all three bundles.' }
      ];
      userData.cr.forEach(function(it){ it.mine = true; });
      crItems = userData.cr.concat(crItems);
      var crListEl = document.getElementById('crList');
      function renderCR(){
        crListEl.innerHTML = '';
        if (!crItems.length){
          crListEl.innerHTML = '<p class="note">Nothing listed right now — list the first leftover with the form and it shows up here.</p>';
          return;
        }
        var shownCR = 0;
        crItems.forEach(function(it){
          var cloc = it.loc || { state:'TX', city:houstonCity(it.area), region:'Houston metro', miles:null };
          if (!locPass(locFilters.nearyou, cloc)) return;
          shownCR++;
          var el = document.createElement('article');
          el.className = 'card job';
          el.innerHTML =
            '<div class="job-top"><h3></h3>' + (it.example ? '<span class="tag sample">Example listing — format preview</span>' : '') + '</div>' +
            '<div class="job-meta"><span class="tag">' + it.type + '</span><span class="tag" data-qty></span><span class="tag">' + it.area + '</span>' + locTagHtml(it) + '<span class="tag">Listed by a contractor</span></div>' +
            '<p></p>' +
            '<div class="job-foot"><span class="sealed">PRICE: <b>$' + it.price + '</b></span>' +
            '<span class="sealed">DELIVERY TO YOU: <b>$' + it.dfee + '</b> est · separate run, arranged through the seller</span>' +
            '<a class="btn small" href="tel:+13465465070">Call / text to buy</a></div>';
          el.querySelector('h3').textContent = it.item;
          el.querySelector('p').textContent = it.desc || 'No description added.';
          el.querySelector('[data-qty]').textContent = 'Qty: ' + it.qty;
          crListEl.appendChild(el);
        });
        if (!shownCR){
          crListEl.innerHTML = '<p class="note">No leftovers match this location — widen the state, region, city, or distance above, or list the first leftover for this area.</p>';
        }
      }
      renderCR();
      document.getElementById('crForm').addEventListener('submit', function(e){
        e.preventDefault();
        var item = document.getElementById('crItem').value.trim();
        var price = Number(document.getElementById('crPrice').value);
        var dfee = Number(document.getElementById('crDel').value);
        if (!item || !(price > 0) || !(dfee >= 0)) return;
        var cLoc = currentLoc('nearyou');
        var newCR = {
          item: item,
          type: document.getElementById('crType').value,
          qty: document.getElementById('crQty').value.trim() || 'See description',
          price: price,
          area: document.getElementById('crArea').value,
          dfee: dfee,
          desc: 'Listed just now — call or text to confirm it is still available and lock in delivery.',
          loc: cLoc,
          mine: true
        };
        crItems.unshift(newCR);
        userData.cr.unshift(newCR);
        bumpSession('post');
        renderCR();
        this.reset();
        crListEl.scrollIntoView({ behavior:'smooth', block:'start' });
      });

      /* ============ Material Quote estimator (this session) ============ */
      function money2(n){ return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 }); }
      var MQ_HD_DELIVERY = 79; /* Home Depot one-run bulk delivery benchmark — estimate */
      var mqProjects = {
        porch: { label:'Porch', cat:'Handyman', rate:65, kind:'deck',
          blurb:'Wood porch: posts on concrete footings, a framed floor, deck boards, a simple railing, and steps.',
          materials:[
            { name:'Pressure-treated deck boards, 2×6 × 8 ft', per:0.24, unit:'boards', price:11.40, store:"Lowe's", del:9, hd:12.98 },
            { name:'Pressure-treated joists, 2×8 × 10 ft', per:0.09, unit:'joists', price:13.20, store:'Menards', del:9, hd:14.47 },
            { name:'4×4 posts, 8 ft, ground-contact treated', fixed:6, unit:'posts', price:12.40, store:"Lowe's", del:7, hd:13.98 },
            { name:'Concrete mix, 60 lb bags (post footings)', fixed:6, unit:'bags', price:5.15, store:'Tractor Supply', del:6, hd:5.98 },
            { name:'Deck screws, 5 lb box', fixed:2, unit:'boxes', price:22.97, store:'Walmart', del:5, hd:27.98 },
            { name:'Galvanized joist hangers', per:0.19, unit:'hangers', price:1.85, store:"Lowe's", del:4, hd:2.28 },
            { name:'Pressure-treated rail boards, 2×4 × 8 ft', fixed:6, unit:'boards', price:8.60, store:'Menards', del:7, hd:9.98 },
            { name:'Concrete deck pier blocks', fixed:6, unit:'blocks', price:9.30, store:"Lowe's", del:8, hd:10.48 }
          ],
          steps:[
            { t:'Lay out the footprint', how:'Measure and stake the outline, check it is square with the 3-4-5 method, and mark the post holes. Check local permit rules before digging.', h:1 },
            { t:'Dig and set the posts', how:'Dig the holes, set the 4×4 posts on pier blocks, pour the concrete footings, plumb each post, and let the concrete cure.', h:3 },
            { t:'Frame beams and joists', how:'Bolt the beams to the posts, hang joists 16 in on center with galvanized hangers, then level and square the whole frame.', h:4 },
            { t:'Lay the deck boards', how:'Run the boards with a 1/8 in gap for drainage, two screws at every joist, seams staggered so no two line up.', h:4 },
            { t:'Railing and steps', how:'Build the rail from 2×4s at 36 in high, add balusters, and frame a solid two-step entry.', h:3 },
            { t:'Seal and clean up', how:'Once the treated lumber dries, seal or stain it. Haul off the offcuts and sweep the site.', h:2 }
          ] },
        patio: { label:'Back patio', cat:'Concrete', rate:60, kind:'paver',
          blurb:'Paver back patio: excavated base, compacted gravel, a screeded sand bed, pavers in a running-bond pattern, edged and locked with polymeric sand.',
          materials:[
            { name:'Concrete pavers, 12×12 in', per:1.05, unit:'pavers', price:1.68, store:"Lowe's", del:12, hd:1.98 },
            { name:'Paver base gravel, 0.5 cu ft bags', per:0.5, unit:'bags', price:4.20, store:'Menards', del:14, hd:4.98 },
            { name:'Paver sand, 0.5 cu ft bags', per:0.25, unit:'bags', price:4.45, store:'Walmart', del:10, hd:5.28 },
            { name:'Polymeric sand, 50 lb bags', fixed:3, unit:'bags', price:21.40, store:"Lowe's", del:7, hd:24.98 },
            { name:'Plastic paver edging kits', fixed:4, unit:'kits', price:12.30, store:'Menards', del:6, hd:14.98 },
            { name:'Landscape fabric roll, 3 × 50 ft', fixed:1, unit:'roll', price:18.90, store:'Tractor Supply', del:5, hd:22.98 }
          ],
          steps:[
            { t:'Mark and excavate', how:'Stake the outline, then dig about 7 in down — pavers, sand, and base all have to fit. Slope the dig slightly away from the house so water drains off.', h:4 },
            { t:'Fabric and gravel base', how:'Roll out landscape fabric, spread the gravel base in two lifts, and compact each lift until it rings solid under the tamper.', h:3 },
            { t:'Screed the sand bed', how:'Set screed rails and pull a straight 1 in bed of paver sand. Do not walk on it after screeding.', h:1.5 },
            { t:'Lay the pavers', how:'Lay pavers in a running-bond pattern from one corner, keeping joints tight. Cut edge pieces to fit with a masonry saw.', h:5 },
            { t:'Edge, sand, and lock it in', how:'Install the edging, sweep polymeric sand into every joint, compact once more, mist with water to set the sand, and clean up.', h:2 }
          ] },
        deck: { label:'Wood deck', cat:'Handyman', rate:65, kind:'deck',
          blurb:'Ground-level wood deck: ledger board on the house, posts on concrete footings, framed joists, deck boards, railing, and steps.',
          materials:[
            { name:'Pressure-treated deck boards, 2×6 × 8 ft', per:0.24, unit:'boards', price:11.40, store:"Lowe's", del:9, hd:12.98 },
            { name:'Pressure-treated joists, 2×8 × 10 ft', per:0.09, unit:'joists', price:13.20, store:'Menards', del:9, hd:14.47 },
            { name:'Ledger board, 2×8 × 12 ft, treated', fixed:2, unit:'boards', price:16.40, store:"Lowe's", del:9, hd:18.27 },
            { name:'Ledger flashing roll', fixed:1, unit:'roll', price:13.75, store:'Walmart', del:5, hd:16.98 },
            { name:'4×4 posts, 8 ft, ground-contact treated', fixed:8, unit:'posts', price:12.40, store:"Lowe's", del:7, hd:13.98 },
            { name:'Concrete mix, 60 lb bags (post footings)', fixed:8, unit:'bags', price:5.15, store:'Tractor Supply', del:6, hd:5.98 },
            { name:'Deck screws, 5 lb box', fixed:3, unit:'boxes', price:22.97, store:'Walmart', del:5, hd:27.98 },
            { name:'Galvanized joist hangers', per:0.19, unit:'hangers', price:1.85, store:"Lowe's", del:4, hd:2.28 },
            { name:'Pressure-treated rail boards, 2×4 × 8 ft', fixed:8, unit:'boards', price:8.60, store:'Menards', del:7, hd:9.98 }
          ],
          steps:[
            { t:'Lay out and mark posts', how:'Measure and stake the outline, snap a line for the ledger, and mark post holes clear of utilities. Check local permit rules before digging.', h:1 },
            { t:'Dig and set the posts', how:'Dig the holes, set 4×4 posts on footings, pour concrete, plumb every post, and let it cure before framing.', h:4 },
            { t:'Ledger, beams, and joists', how:'Flash and bolt the ledger to the house, set beams on the posts, and hang joists 16 in on center.', h:5 },
            { t:'Lay the deck boards', how:'Boards down with a 1/8 in drainage gap, two screws per joist, seams staggered.', h:6 },
            { t:'Railing and steps', how:'Rail at 36 in with balusters, plus a framed step set down to grade.', h:4 },
            { t:'Seal and clean up', how:'Seal or stain once the treated wood dries; haul off offcuts and sweep up.', h:2 }
          ] }
      };
      function mqFind(key){
        key = (key || '').toLowerCase();
        if (key.indexOf('patio') !== -1) return mqProjects.patio;
        if (key.indexOf('deck') !== -1) return mqProjects.deck;
        if (key.indexOf('porch') !== -1) return mqProjects.porch;
        return null;
      }
      function mqLayout(p, L, W){
        var vw = 560, vh = 360, x0 = 54, y0 = 34, iw = vw - 54 - 16, ih = vh - 34 - 30;
        var x1 = x0 + iw, y1 = y0 + ih, s = '', i, j, x, y;
        s += '<rect x="' + x0 + '" y="' + (y0 - 12) + '" width="' + iw + '" height="10" fill="var(--ink-2)" opacity=".55" />';
        s += '<text x="' + (x0 + iw / 2) + '" y="' + (y0 - 18) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-2)">HOUSE WALL</text>';
        if (p.kind === 'paver'){
          var cols = Math.max(2, Math.round(L / 2)), rowsN = Math.max(2, Math.round(W / 2));
          for (i = 1; i < cols; i++){ x = x0 + iw * i / cols; s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="var(--line)" />'; }
          for (j = 1; j < rowsN; j++){ y = y0 + ih * j / rowsN; s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="var(--line)" />'; }
        } else {
          var joists = Math.min(16, Math.max(3, Math.round(L * 12 / 16)));
          for (i = 1; i < joists; i++){ x = x0 + iw * i / joists; s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" stroke="var(--line)" />'; }
          [[x0 + 9, y0 + 9], [x1 - 9, y0 + 9], [x0 + 9, y1 - 9], [x1 - 9, y1 - 9], [x0 + iw / 2, y0 + 9], [x0 + iw / 2, y1 - 9]].forEach(function(pt){
            s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" fill="var(--accent)" />';
          });
        }
        s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + iw + '" height="' + ih + '" fill="none" stroke="var(--ink)" stroke-width="2" />';
        s += '<text x="' + (x0 + iw / 2) + '" y="' + (vh - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">' + L + ' ft</text>';
        s += '<text x="16" y="' + (y0 + ih / 2) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" transform="rotate(-90 16 ' + (y0 + ih / 2) + ')">' + W + ' ft</text>';
        var cap = p.kind === 'paver'
          ? 'Layout: paver field in a running-bond pattern over a compacted gravel base, sloped away from the house, with edge restraints on every open side.'
          : 'Layout: joists run 16 in on center out from the house wall; orange dots are post positions on concrete footings.';
        return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" role="img" aria-label="Layout plan for a ' + L + ' by ' + W + ' foot ' + p.label.toLowerCase() + '">' + s + '</svg>' +
          '<p class="note" style="margin:8px 0 0">' + cap + '</p>';
      }
      var mqCurrent = null;
      function renderQuote(p, L, W){
        var area = L * W, mats = 0, hdMats = 0, delSum = 0, rows = '';
        p.materials.forEach(function(m){
          var qty = m.fixed ? m.fixed : Math.max(1, Math.ceil(area * m.per));
          var line = qty * m.price;
          mats += line; hdMats += qty * m.hd; delSum += m.del;
          rows += '<div class="mq-row"><div><span class="mq-name">' + m.name + '</span> <span class="mq-detail">× ' + qty + ' ' + m.unit + '</span><br />' +
            '<span class="mq-detail">Cheapest: <strong>' + m.store + '</strong> at ' + money2(m.price) + ' ea · delivered separately ' + money2(m.del) + ' · Home Depot ' + money2(m.hd) + ' ea</span></div>' +
            '<span class="mq-amt">' + money2(line) + '</span></div>';
        });
        var hrs = 0;
        p.steps.forEach(function(st){ hrs += st.h; });
        var labor = hrs * p.rate;
        var total = mats + delSum + labor;
        var hdTotal = hdMats + MQ_HD_DELIVERY;
        var save = hdTotal - (mats + delSum);
        mqCurrent = { label:p.label, cat:p.cat, L:L, W:W, mats:mats, del:delSum, labor:labor, total:total };
        var stepsHtml = '';
        p.steps.forEach(function(st, i){
          stepsHtml += '<div class="mq-step"><span class="mq-n">' + (i + 1) + '</span>' +
            '<div style="flex:1;min-width:0"><h3 style="margin:0">' + st.t + '</h3><p style="margin:2px 0 0;color:var(--ink-2);font-size:14px">' + st.how + '</p></div>' +
            '<div style="text-align:right"><span class="mq-amt">' + st.h + ' hrs</span><br /><span class="mq-detail">labor ' + money2(st.h * p.rate) + '</span></div></div>';
        });
        var summary =
          '<div class="breakdown" style="margin-top:0">' +
          '<div class="breakdown-head"><span>Quote summary</span><span>Estimate only</span></div>' +
          '<div class="breakdown-row"><span class="b-label">Materials — cheapest store per item</span><span class="b-amt">' + money2(mats) + '</span></div>' +
          '<div class="breakdown-row"><span class="b-label">Delivery — each item sent separately</span><span class="b-amt">' + money2(delSum) + '</span></div>' +
          '<div class="breakdown-row"><span class="b-label">Labor — ' + hrs + ' hrs @ $' + p.rate + '/hr</span><span class="b-amt">' + money2(labor) + '</span></div>' +
          '<div class="breakdown-row total"><span class="b-label">Total — starting quote</span><span class="b-amt">' + money2(total) + '</span></div>' +
          '<div class="breakdown-note">Home Depot benchmark for the same materials: ' + money2(hdMats) + ' + ' + money2(MQ_HD_DELIVERY) + ' bulk delivery = ' + money2(hdTotal) + ' — this estimate lands about <strong>' + money2(save) + ' under</strong> that on materials + delivery. Starting quote only, subject to change; verify every price at checkout.</div></div>';
        document.getElementById('mqResults').innerHTML =
          '<div class="card" style="padding:18px">' +
          '<div class="section-head" style="margin:0 0 6px"><h2 style="font-size:19px">' + p.label + ' — ' + L + ' × ' + W + ' ft (' + area + ' sq ft)</h2><span class="tag sample">Estimate only — not a final quote</span></div>' +
          '<p style="margin:0 0 14px;color:var(--ink-2);font-size:14.5px">' + p.blurb + '</p>' +
          '<div class="mq-cols"><div class="layout-box">' + mqLayout(p, L, W) + '</div><div>' + summary + '</div></div>' +
          '<h3 style="margin:20px 0 8px">Materials — cheapest store &amp; cheapest delivery per item</h3>' +
          '<div class="mq-mat">' + rows + '</div>' +
          '<p class="note" style="margin-top:8px">Nothing ships as one bulk order — each material is delivered to you on its own run, DoorDash-style, at the delivery price shown on its line. Store prices are example estimates to verify at checkout, not live store feeds, and there is no delivery-service partnership behind this — delivery is arranged item by item.</p>' +
          '<h3 style="margin:20px 0 4px">Job breakdown — steps in order</h3>' +
          stepsHtml +
          '<div class="paybar" style="margin-top:18px"><div><div style="font-size:19px;font-weight:900">Total starting quote: ' + money2(total) + '</div>' +
          '<div class="note">Estimate only — subject to change. Materials ' + money2(mats) + ' · delivery ' + money2(delSum) + ' · labor ' + money2(labor) + '.</div></div>' +
          '<button class="btn" type="button" id="mqPayBtn">Pay now — find my contractor →</button></div>' +
          '<p class="note" style="margin-top:10px">Pay Now starts the pay-and-book flow: it carries this project and its estimate straight into Joblist so a contractor can take the job. No payment is charged on this page — Jack or the contractor confirms the final price and how you pay before anything is charged.</p>' +
          '</div>';
        document.getElementById('mqPayBtn').addEventListener('click', mqPayNow);
      }
      function mqBudgetFor(total){
        if (total < 250) return 'Under $250';
        if (total < 750) return '$250 – $750';
        if (total < 2000) return '$750 – $2,000';
        if (total < 5000) return '$2,000 – $5,000';
        return '$5,000+';
      }
      function mqPayNow(){
        if (!mqCurrent) return;
        activateTab(document.getElementById('tab-joblist'), false);
        document.getElementById('jfTitle').value = mqCurrent.label + ' — ' + mqCurrent.L + '×' + mqCurrent.W + ' ft (from a Material Quote)';
        document.getElementById('jfCat').value = mqCurrent.cat;
        document.getElementById('jfBudget').value = mqBudgetFor(mqCurrent.total);
        document.getElementById('jfDesc').value = 'From a WeBuyWeSell Material Quote estimate: materials est ' + money(mqCurrent.mats) + ', delivery est ' + money(mqCurrent.del) + ' (each item delivered separately), labor est ' + money(mqCurrent.labor) + ' — total starting quote ' + money(mqCurrent.total) + '. Estimate only, subject to change; final price to be confirmed before work starts.';
        document.getElementById('jobForm').scrollIntoView({ behavior:'smooth', block:'start' });
      }
      document.getElementById('mqForm').addEventListener('submit', function(e){
        e.preventDefault();
        var p = mqFind(document.getElementById('mqProject').value);
        var err = document.getElementById('mqError');
        if (!p){ err.style.display = 'block'; return; }
        err.style.display = 'none';
        var L = Math.min(60, Math.max(4, Number(document.getElementById('mqLen').value) || 12));
        var W = Math.min(60, Math.max(4, Number(document.getElementById('mqWid').value) || 8));
        renderQuote(p, L, W);
        document.getElementById('mqResults').scrollIntoView({ behavior:'smooth', block:'start' });
      });
      renderQuote(mqProjects.porch, 12, 8);

      /* ============ Main Hub: 69 forum categories (this session) ============ */
      var hubGroups = [
        { group:'Ask a pro — trades & repair', cats:[
          ['Ask a Mechanic','Cars and trucks — noises, no-starts, codes, repairs'],
          ['Ask a Diesel Tech','Diesel engines, semis, DEF, injectors, turbos'],
          ['Ask a Handyman','Small jobs, fixes, mounting, patching, odd tasks'],
          ['Ask an Electrician','Panels, circuits, outlets, lighting, code questions'],
          ['Ask a Plumber','Leaks, drains, water heaters, fixtures'],
          ['Ask an HVAC Tech','A/C, heating, refrigerant, ductwork'],
          ['Ask a Carpenter','Framing, trim, decks, doors, built-ins'],
          ['Ask a Painter','Interior, exterior, prep, products, pricing'],
          ['Ask a Roofer','Leaks, shingles, metal, storm damage'],
          ['Ask a Concrete Pro','Driveways, patios, slabs, cracks, pours'],
          ['Ask a Welder','Fabrication, repairs, gates, trailers'],
          ['Ask a Drywall Pro','Sheetrock hanging, tape, float, texture'],
          ['Ask a Flooring Pro','Tile, laminate, hardwood, epoxy floors'],
          ['Ask a Locksmith','Locks, keys, lockouts, safes'],
          ['Ask an Appliance Tech','Washers, dryers, fridges, ovens'],
          ['Ask a Hydraulic Tech','Cylinders, hoses, pumps, lift systems'],
          ['Ask a Trailer Tech','Axles, brakes, wiring, roll-up doors'],
          ['Ask a Lift-Gate Tech','Lift gates — diagnosis, repair, parts'],
          ['Ask a Small Engine Tech','Mowers, generators, blowers, chainsaws'],
          ['Ask a Tire Tech','Tires, wheels, alignment, balancing']
        ]},
        { group:'Vehicles', cats:[
          ['Cars & Trucks — General','Everyday vehicle talk and troubleshooting'],
          ['Semi Trucks & Fleets','Owner-operators, fleet upkeep, DOT prep'],
          ['Motorcycles & ATVs','Bikes, quads, side-by-sides'],
          ['Boats & Marine','Outboards, hulls, trailers, winterizing'],
          ['RVs & Campers','Travel trailers, fifth wheels, motorhomes'],
          ['Trailers & Towing','Hitches, loads, brakes, towing setups'],
          ['Auto Body & Paint','Dents, rust, paint, collision repair'],
          ['Car Audio & Electronics','Stereos, alarms, lighting, wiring'],
          ['Vehicle Buying Advice','What to check before you buy'],
          ['Vehicle Selling Advice','Pricing, paperwork, where to list']
        ]},
        { group:'Home & yard', cats:[
          ['Lawn & Yard Care','Mowing, edging, cleanups, schedules'],
          ['Pool Care','Cleaning, chemicals, pumps, green pools'],
          ['House Cleaning','Deep cleans, move-outs, recurring service'],
          ['Pest Control','Bugs, rodents, treatments, prevention'],
          ['Tree Work','Trimming, removal, stump grinding'],
          ['Landscaping & Gardens','Beds, plants, drainage, ponds'],
          ['Fencing & Gates','Wood, chain-link, gates, repairs'],
          ['Garage Doors','Openers, springs, panels, remotes'],
          ['Windows & Doors','Replacement, seals, screens, locks'],
          ['Moving & Hauling','Moves, deliveries, heavy items'],
          ['Junk Removal','Cleanouts, debris, appliance haul-off'],
          ['Pressure Washing','Driveways, siding, fences, decks'],
          ['Gutters','Cleaning, guards, repairs, drainage'],
          ['Home Remodeling','Kitchens, baths, additions, planning'],
          ['Epoxy Floors & Garages','Coatings, flakes, garage makeovers']
        ]},
        { group:'Community', cats:[
          ['Houston — General Talk','Anything Houston, anything local'],
          ['Lost & Found','Lost pets, keys, wallets — and found ones'],
          ['Pets & Animals','Care, vets, rehoming, lost pets'],
          ['Jobs & Hiring','Who is hiring, who needs work'],
          ['For Hire — Offer Your Services','Post what you do and get found'],
          ['Free Stuff & Giveaways','Free to a good home — claim it here'],
          ['Deals & Where to Buy','Good prices spotted around town'],
          ['Tools — Borrow, Rent, Buy','Tool talk — lend, rent, or sell'],
          ['Materials — Leftovers & Wanted','Leftover materials and wanted posts'],
          ['Events & Meetups','Local events, markets, get-togethers'],
          ['Food Trucks & Local Eats','Where the good food is parked'],
          ['Kids & Family','Family life, schools, activities'],
          ['Seniors & Help at Home','Help for seniors and their families'],
          ['Church & Faith Community','Services, groups, community help'],
          ['En español — Pregunta lo que sea','Preguntas y respuestas en español'],
          ['Safety & Scam Alerts','Scams, theft, safety heads-ups'],
          ['Storm & Hurricane Help','Prep, damage, cleanup, resources'],
          ['Roadside Help & Rides','Stranded? Rides, jumps, fuel runs'],
          ['Barter & Trade Talk','Trade work, trade stuff, swap offers'],
          ['Business & Side Hustles','Starting up, pricing, getting customers'],
          ['Permits, Codes & Inspections','What needs a permit, how inspections go'],
          ['Real Estate & Renting','Rentals, buying, landlords, tenants'],
          ['DIY Help — Show Your Project','Your project, your questions, your photos'],
          ['Ask Anyone — Anything Else','Does not fit anywhere else? Ask here']
        ]}
      ];
      var hubPosts = {
        'Ask a Mechanic': [
          { title:'Truck cranks strong but won\\'t start after sitting a week — where do I look first?', by:'Example post — Neighbor, West Houston', example:true,
            body:'2011 F-150 sat while I was out of town. Battery is new, it turns over strong, it just never catches.',
            replies:[ { body:'Listen for the fuel pump hum when you turn the key to ON. No hum after sitting usually means the pump lost prime or died — check the fuse and relay before you buy parts.', by:'Example reply' } ] }
        ],
        'Ask a Handyman': [
          { title:'Best way to patch a fist-size hole in sheetrock?', by:'Example post — Neighbor, North Houston', example:true,
            body:'Kid put a hole in a hallway wall. I have the paint matched already. California patch or cut in a square with a backer?',
            replies:[ { body:'For fist-size, cut a clean square, screw in a backer board, mesh tape, two coats of mud. Holds better than a California patch at that size.', by:'Example reply' } ] }
        ],
        'Pool Care': [
          { title:'Pool keeps going green two days after I shock it — what am I missing?', by:'Example post — Neighbor, South Houston', example:true,
            body:'Chlorine tests fine right after shocking, then it drops to zero fast and the green comes back.',
            replies:[ { body:'Check your CYA (stabilizer). If it is sky-high from tablet use, chlorine gets locked out and burns off in the sun. Partial drain and refill usually fixes it.', by:'Example reply' } ] }
        ],
        'Lost & Found': [
          { title:'Found: set of keys on a blue lanyard near the high school', by:'Example post — Neighbor, Waller County', example:true,
            body:'Found Tuesday evening in the parking lot. Describe the keychain charm and they are yours.',
            replies:[] }
        ],
        'Ask Anyone — Anything Else': [
          { title:'Who makes the best breakfast tacos on the northwest side?', by:'Example post — Neighbor, NW Houston', example:true,
            body:'New to the area. Serious answers only — this matters.',
            replies:[ { body:'Follow the work trucks at 6 a.m. Wherever the line is, that is your answer.', by:'Example reply' } ] }
        ]
      };
      var hubCatDesc = {};
      hubGroups.forEach(function(g){ g.cats.forEach(function(c){ hubCatDesc[c[0]] = c[1]; }); });
      var hubCurrent = null;
      /* Restore your saved board questions and replies ahead of the seeded posts */
      Object.keys(userData.hubPosts).forEach(function(board){
        userData.hubPosts[board].forEach(function(p){ p.mine = true; });
        hubPosts[board] = userData.hubPosts[board].concat(hubPosts[board] || []);
      });
      Object.keys(userData.hubReplies).forEach(function(board){
        var posts = hubPosts[board] || [];
        userData.hubReplies[board].forEach(function(rec){
          for (var i = 0; i < posts.length; i++){
            if (!posts[i].mine && posts[i].title === rec.title){
              posts[i].replies.push({ body: rec.body, by: rec.by });
              break;
            }
          }
        });
      });
      var hubGroupsEl = document.getElementById('hubGroups');
      function hubCount(name){ return (hubPosts[name] || []).length; }
      function renderHubCats(){
        var q = document.getElementById('hubSearch').value.trim().toLowerCase();
        hubGroupsEl.innerHTML = '';
        var any = false;
        hubGroups.forEach(function(g){
          var cats = g.cats.filter(function(c){ return !q || (c[0] + ' ' + c[1]).toLowerCase().indexOf(q) !== -1; });
          if (!cats.length) return;
          any = true;
          var wrap = document.createElement('div');
          wrap.className = 'section';
          var head = document.createElement('div');
          head.className = 'section-head';
          head.innerHTML = '<h2></h2>';
          head.querySelector('h2').textContent = g.group;
          wrap.appendChild(head);
          var grid = document.createElement('div');
          grid.className = 'hub-grid';
          cats.forEach(function(c){
            var n = hubCount(c[0]);
            var b = document.createElement('button');
            b.className = 'hub-cat';
            b.type = 'button';
            b.innerHTML = '<h3></h3><p></p><div class="hub-meta">' + (n ? n + (n === 1 ? ' question' : ' questions') + ' posted · open board →' : 'No questions yet — ask the first one →') + '</div>';
            b.querySelector('h3').textContent = c[0];
            b.querySelector('p').textContent = c[1];
            b.addEventListener('click', function(){ openBoard(c[0]); });
            grid.appendChild(b);
          });
          wrap.appendChild(grid);
          hubGroupsEl.appendChild(wrap);
        });
        document.getElementById('hubNoMatch').style.display = any ? 'none' : 'block';
      }
      document.getElementById('hubSearch').addEventListener('input', renderHubCats);
      var hubPostsEl = document.getElementById('hubPosts');
      function renderBoard(){
        /* Keep each post's index in the full board list: the location filter can
           hide posts, and replies must land on the post they were written under. */
        var entries = (hubPosts[hubCurrent] || []).map(function(post, srcIdx){
          return { post: post, srcIdx: srcIdx };
        }).filter(function(entry){
          return locPass(locFilters.hub, hubPostLoc(entry.post));
        });
        hubPostsEl.innerHTML = '';
        if (!entries.length){
          hubPostsEl.innerHTML = '<p class="note">No questions match this location on this board yet — widen the state, region, city, or distance above, or ask the first one here with the form.</p>';
          return;
        }
        entries.forEach(function(entry){
          var post = entry.post, idx = entry.srcIdx;
          var el = document.createElement('article');
          el.className = 'card job';
          var repliesHtml = '';
          post.replies.forEach(function(r){
            repliesHtml += '<div class="reply-item"><p style="margin:0 0 2px"></p><span class="note"></span></div>';
          });
          el.innerHTML =
            '<div class="job-top"><h3></h3>' + (post.example ? '<span class="tag sample">Example post — format preview</span>' : '') + '</div>' +
            '<div class="job-meta"><span class="tag"></span><span class="tag">' + post.replies.length + (post.replies.length === 1 ? ' reply' : ' replies') + '</span></div>' +
            '<p></p>' +
            '<div class="replies">' + repliesHtml + '</div>' +
            '<button class="btn small ghost" type="button" data-reply-toggle="' + idx + '">Reply — free</button>' +
            '<form class="reply-form" data-reply-form="' + idx + '" hidden>' +
              '<input type="text" data-reply-name placeholder="Your name (optional — blank posts as Neighbor)" />' +
              '<textarea data-reply-text required placeholder="Write your reply…"></textarea>' +
              '<div><button class="btn small" type="submit">Post reply</button></div>' +
            '</form>';
          el.querySelector('h3').textContent = post.title;
          el.querySelector('.job-meta .tag').textContent = 'Posted by ' + post.by;
          el.querySelector('p').textContent = post.body || '';
          var replyEls = el.querySelectorAll('.reply-item');
          post.replies.forEach(function(r, ri){
            replyEls[ri].querySelector('p').textContent = r.body;
            replyEls[ri].querySelector('span').textContent = '— ' + r.by;
          });
          hubPostsEl.appendChild(el);
        });
      }
      hubPostsEl.addEventListener('click', function(e){
        var btn = e.target.closest('[data-reply-toggle]');
        if (!btn) return;
        var form = hubPostsEl.querySelector('[data-reply-form="' + btn.getAttribute('data-reply-toggle') + '"]');
        if (form){ form.hidden = !form.hidden; if (!form.hidden) form.querySelector('[data-reply-text]').focus(); }
      });
      hubPostsEl.addEventListener('submit', function(e){
        var form = e.target.closest('[data-reply-form]');
        if (!form) return;
        e.preventDefault();
        var idx = Number(form.getAttribute('data-reply-form'));
        var text = form.querySelector('[data-reply-text]').value.trim();
        if (!text) return;
        var name = form.querySelector('[data-reply-name]').value.trim();
        var targetPost = hubPosts[hubCurrent][idx];
        var newReply = { body:text, by: name || 'Neighbor' };
        targetPost.replies.push(newReply);
        if (!targetPost.mine){
          if (!userData.hubReplies[hubCurrent]) userData.hubReplies[hubCurrent] = [];
          userData.hubReplies[hubCurrent].push({ title: targetPost.title, body: newReply.body, by: newReply.by });
        }
        bumpSession('post');
        renderBoard();
      });
      function openBoard(name){
        hubCurrent = name;
        document.getElementById('hubBoardTitle').textContent = name;
        document.getElementById('hubBoardDesc').textContent = hubCatDesc[name] || '';
        document.getElementById('hubListView').hidden = true;
        document.getElementById('hubBoardView').hidden = false;
        renderBoard();
        document.getElementById('panel-hub').scrollIntoView({ behavior:'smooth', block:'start' });
      }
      document.getElementById('hubBack').addEventListener('click', function(){
        hubCurrent = null;
        document.getElementById('hubBoardView').hidden = true;
        document.getElementById('hubListView').hidden = false;
        renderHubCats();
        document.getElementById('panel-hub').scrollIntoView({ behavior:'smooth', block:'start' });
      });
      document.getElementById('hubForm').addEventListener('submit', function(e){
        e.preventDefault();
        var title = document.getElementById('hfTitle').value.trim();
        if (!title || !hubCurrent) return;
        var name = document.getElementById('hfName').value.trim();
        if (!hubPosts[hubCurrent]) hubPosts[hubCurrent] = [];
        var newHubPost = {
          title: title,
          body: document.getElementById('hfBody').value.trim(),
          by: name || 'Neighbor',
          replies: [],
          mine: true
        };
        hubPosts[hubCurrent].unshift(newHubPost);
        if (!userData.hubPosts[hubCurrent]) userData.hubPosts[hubCurrent] = [];
        userData.hubPosts[hubCurrent].unshift(newHubPost);
        bumpSession('post');
        renderBoard();
        this.reset();
        hubPostsEl.scrollIntoView({ behavior:'smooth', block:'start' });
      });
      renderHubCats();

      /* ============ Classifieds board: Facebook / OfferUp, by location ============ */
      var boardData = {
        fb: [
          { loc:'Houston — North', rows:[
            ['Mobile mechanic — gas & diesel, 24/7, we come to you', '$80 diag starting'],
            ['Motor & transmission swaps — cars, trucks, equipment', 'per-job quote'],
            ['Hydraulic cylinder rebuilds & hose replacement', 'per-job quote'] ]},
          { loc:'Houston — East', rows:[
            ['Semi truck & trailer repair — DOT brakes, axles, roll-up doors', 'roadside $150 starting'],
            ['Lift-gate diagnosis & repair — box trucks and trailers', 'per-job quote'],
            ['Truck PM service — oil, filters, grease, inspection prep', 'per-job quote'] ]},
          { loc:'Houston — West', rows:[
            ['Pool cleaning — weekly service, full visit + written pool report', '$250/mo starting', 'Annual plan $2,250 (pay 9 months, get 12). Twice-a-month $125/mo starting. Apartments quoted by pool size.'],
            ['Epoxy garage floors — grind, patch, flake, topcoat', '$1,750 starting', 'Standard 2-car floor. Final price by size and concrete condition.'] ]},
          { loc:'Houston — South', rows:[
            ['Sheetrock, painting & remodeling', 'per-job quote'],
            ['Concrete work — driveways, patios, crack repair', 'per-job quote'] ]},
          { loc:'Houston — Central', rows:[
            ['Handyman — mounting, recaulk, outlets, move-out repairs', 'per-job quote'],
            ['Electrical — circuits, switches, troubleshooting', 'per-job quote'] ]},
          { loc:'Waller County', rows:[
            ['Pond mowing & pond maintenance', 'per-job quote'],
            ['Heavy equipment repair — on-site', 'per-job quote'] ]}
        ],
        ou: [
          { loc:'Houston — all areas', rows:[
            ['Custom team shirts — your company name & colors', '3 for $99 · 10 for $300', 'Also 25 for $650 and 100 for $2,000. Mockup approved before printing. Order via the Dahle Mechanics™ store link in NearYou.'],
            ['Custom decals — small, medium, large; phone, name, logo, unit numbers', 'per-design quote'],
            ['Dahle swag tees & hoodies — original Dahle designs', 'see store'] ]},
          { loc:'Houston — North', rows:[
            ['Fleet service for shops, rental & equipment companies', 'per-job quote'] ]},
          { loc:'Waller County', rows:[
            ['Trailer service — brakes, bushings, wiring, doors', 'per-job quote'] ]}
        ]
      };
      function renderBoardInto(body, which){
        body.innerHTML = '';
        var panel = body.closest('section');
        var bf = panel && panel.id === 'panel-nearyou' ? locFilters.nearyou : locFilters.joblist;
        var shownGroups = 0;
        boardData[which].forEach(function(group){
          var gloc = { state:'TX', city: group.loc.indexOf('Waller') !== -1 ? 'Waller' : 'Houston', region:'Houston metro', miles:null };
          if (!locPass(bf, gloc)) return;
          shownGroups++;
          var h = document.createElement('h4');
          h.textContent = group.loc;
          body.appendChild(h);
          var ul = document.createElement('ul');
          group.rows.forEach(function(r){
            var li = document.createElement('li');
            var a = document.createElement('span'); a.textContent = r[0];
            var b = document.createElement('span'); b.className = 'b-price'; b.textContent = r[1];
            li.appendChild(a); li.appendChild(b);
            if (r[2]){ var n = document.createElement('span'); n.className = 'b-note'; n.textContent = r[2]; li.appendChild(n); }
            ul.appendChild(li);
          });
          body.appendChild(ul);
        });
        if (!shownGroups){
          body.innerHTML = '<p class="note">No listings from Jack match this location — his own service listings are Houston-area, and his merch ships nationwide. Widen the state, region, city, or distance above to see them.</p>';
        }
      }
      /* The same board lives in Joblist and in NearYou; each copy switches on its own. */
      document.querySelectorAll('[data-board-instance]').forEach(function(board){
        var body = board.querySelector('.board-body');
        var bts = board.querySelectorAll('.board-tab');
        bts.forEach(function(bt){
          bt.addEventListener('click', function(){
            bts.forEach(function(x){
              var on = x === bt;
              x.classList.toggle('active', on);
              x.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            board.dataset.which = bt.getAttribute('data-board');
            renderBoardInto(body, board.dataset.which);
          });
        });
        board.dataset.which = 'fb';
        renderBoardInto(body, 'fb');
      });

      /* ============ Recently used: launcher order + last-opened, persisted ============ */
      function noteTabUse(key){
        if (!key) return;
        if (!userData.lastUse) userData.lastUse = {};
        userData.lastUse[key] = Date.now();
        var order = (userData.tabOrder || []).filter(function(k){ return k !== key; });
        order.unshift(key);
        userData.tabOrder = order;
        saveUser();
        renderDashboard();
      }
      (function applyTabOrder(){
        var order = userData.tabOrder || [];
        if (!order.length) return;
        var wrap = document.querySelector('.tabs');
        var nodes = Array.prototype.slice.call(wrap.children);
        nodes.sort(function(a, b){
          var ia = order.indexOf(a.getAttribute('data-tab'));
          var ib = order.indexOf(b.getAttribute('data-tab'));
          if (ia === -1) ia = 999;
          if (ib === -1) ib = 999;
          return ia - ib;
        });
        nodes.forEach(function(n){ wrap.appendChild(n); });
        tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
        var first = document.querySelector('.tab[data-tab="' + order[0] + '"]');
        if (first && !first.classList.contains('active')) activateTab(first, false);
      })();

      /* ============ Home dashboard: one glanceable stat per app ============ */
      function relTime(ts){
        if (!ts) return '';
        var s = Math.floor((Date.now() - ts) / 1000);
        if (s < 60) return 'just now';
        var m = Math.floor(s / 60);
        if (m < 60) return m + ' min ago';
        var h = Math.floor(m / 60);
        if (h < 24) return h + (h === 1 ? ' hr ago' : ' hrs ago');
        var d = Math.floor(h / 24);
        return d + (d === 1 ? ' day ago' : ' days ago');
      }
      function setDash(suffix, num, sub, key, fallback){
        var n = document.getElementById('dNum' + suffix);
        if (!n) return;
        n.textContent = num;
        document.getElementById('dSub' + suffix).textContent = sub;
        var ts = userData.lastUse && userData.lastUse[key];
        document.getElementById('dLast' + suffix).textContent = ts ? 'Last opened ' + relTime(ts) : fallback;
      }
      function renderDashboard(){
        var totalBids = 0;
        jobs.forEach(function(j){ totalBids += j.bids || 0; });
        setDash('Joblist',
          jobs.length + (jobs.length === 1 ? ' open job' : ' open jobs'),
          totalBids + ' sealed bids in · amounts hidden until the deadline',
          'joblist', 'Post a job or seal a bid to get started');
        setDash('Market',
          items.length + (items.length === 1 ? ' item' : ' items') + ' for sale',
          (zones.length - 1) + ' zones · anonymous Neighbor posts, no names shown',
          'market', 'Pick a zone and browse what neighbors are selling');
        setDash('Near',
          parts.length + ' part listings',
          crItems.length + ' contractor leftover listings · compare prices & sort free',
          'nearyou', 'Search a part to compare every price');
        setDash('Buy',
          wanted.length + (wanted.length === 1 ? ' Wanted post' : ' Wanted posts'),
          sellQueue.length + ' waiting on Dahle review · ' + shelf.length + ' on the resale shelf',
          'buysell', 'Post something to sell or a Wanted — both free');
        var hubQ = 0;
        Object.keys(hubPosts).forEach(function(k){ hubQ += hubPosts[k].length; });
        setDash('Hub',
          hubQ + (hubQ === 1 ? ' question' : ' questions') + ' posted',
          '69 forum categories · ask anyone, posting is free',
          'hub', 'Ask the community anything');
      }
      renderDashboard();
      document.querySelectorAll('[data-goto]').forEach(function(card){
        card.addEventListener('click', function(){
          var t = document.querySelector('.tab[data-tab="' + card.getAttribute('data-goto') + '"]');
          if (t) activateTab(t, false);
        });
      });

      /* ============ Share the bundle: Web Share API + clipboard fallback ============ */
      document.getElementById('shareBundle').addEventListener('click', function(){
        var status = document.getElementById('shareStatus');
        var text = 'Three Apps in One™ by Jack Dahle — the Dahle bundle in one place: Joblist (post jobs, contractors bid sealed), Neighborhood Video Marketplace™ (sell by walkthrough video), NearYou™ (compare part prices + classifieds board), WeBuyWeSell (Dahle buys your stuff and resells it, plus Find It For Me Wanted posts), and Main Hub (community forums). Dahle Mechanics™ · Houston, TX · Call / text 346-546-5070.';
        if (navigator.share){
          navigator.share({ title:'Three Apps in One™ — Dahle Apps Bundle', text:text }).catch(function(){});
        } else if (navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(text).then(function(){
            status.textContent = 'Copied — paste it anywhere to share the bundle.';
          }, function(){
            status.textContent = text;
          });
        } else {
          status.textContent = text;
        }
      });

      /* ============ Footer: Dahle App Family link jumps home, then to the section ============ */
      document.getElementById('familyFooterLink').addEventListener('click', function(e){
        e.preventDefault();
        activateTab(document.getElementById('tab-joblist'), false);
        document.getElementById('appFamily').scrollIntoView({ behavior:'smooth', block:'start' });
      });
    `;var Cm="three-apps-in-one-visitor-id",km="three-apps-in-one-install-counted",Og="three-apps-in-one-user-v1",zg="Installs = people who installed this web app (PWA). Store download counts will come from Microsoft Partner Center once the app is listed there.";function _g(){try{let e=window.localStorage.getItem(Cm);if(e)return e;let t=crypto.randomUUID();return window.localStorage.setItem(Cm,t),t}catch{return crypto.randomUUID()}}function Rg(){me(()=>{let e=null,t=0,a=document.visibilityState==="visible"?performance.now():null,n=!1,l=()=>Math.floor(t+(a!==null?(performance.now()-a)/1000:0)),i=()=>{if(!e)return;let m=l();Nn.audienceHeartbeat({sessionId:e,seconds:m}).catch(()=>{})},s=_g(),o=(m)=>{Nn.startAudienceSession({visitorId:s}).then((g)=>{if(!n)e=g.sessionId}).catch(()=>{if(!n&&m<3)window.setTimeout(()=>o(m+1),700)})};o(0);let r=window.setInterval(i,15000),u=()=>{if(document.visibilityState==="hidden"){if(a!==null)t+=(performance.now()-a)/1000,a=null;i()}else if(a===null)a=performance.now()},f=()=>i();document.addEventListener("visibilitychange",u),window.addEventListener("pagehide",f);let y=()=>{try{if(window.localStorage.getItem(km))return;window.localStorage.setItem(km,"1")}catch{return}Nn.recordInstall({}).catch(()=>{})},p=()=>y();window.addEventListener("appinstalled",p);try{if(window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches||window.navigator.standalone===!0)y()}catch{}return()=>{n=!0,window.clearInterval(r),document.removeEventListener("visibilitychange",u),window.removeEventListener("pagehide",f),window.removeEventListener("appinstalled",p)}},[])}function Dm(){try{let e=window.localStorage.getItem(Og);if(!e)return{posts:0,bids:0};let t=JSON.parse(e);return{posts:typeof t.posts==="number"?t.posts:0,bids:typeof t.bids==="number"?t.bids:0}}catch{return{posts:0,bids:0}}}function Hg(e){if(!e)return"0s";let t=Math.floor(e/60),a=e%60;return t>0?`${t}m ${a}s`:`${a}s`}function Qs({label:e,bucket:t}){return je("tr",{children:[_("th",{scope:"row",style:{textAlign:"left",padding:"8px 6px",fontWeight:700},children:e}),_("td",{style:{padding:"8px 6px",textAlign:"right"},children:t.visitors}),_("td",{style:{padding:"8px 6px",textAlign:"right"},children:t.visits}),_("td",{style:{padding:"8px 6px",textAlign:"right"},children:t.installs}),_("td",{style:{padding:"8px 6px",textAlign:"right",whiteSpace:"nowrap"},children:Hg(t.avgSessionSeconds)})]})}function Lg({onClose:e}){let t=fa(),a=so({queryKey:["audienceStats"],queryFn:()=>Nn.getAudienceStats({})}),[n,l]=it(Dm),[i,s]=it(!1),o=Gn(null);me(()=>{l(Dm())},[a.data]),me(()=>()=>{if(o.current!==null)window.clearTimeout(o.current)},[]);let r=oo({mutationFn:()=>Nn.resetAudienceStats({}),onError:()=>{},onSettled:()=>{s(!1),t.invalidateQueries({queryKey:["audienceStats"]})}}),u=()=>{if(!i){s(!0),o.current=window.setTimeout(()=>s(!1),4000);return}if(o.current!==null)window.clearTimeout(o.current);r.mutate()},f=a.data;return _("div",{role:"dialog","aria-modal":"true","aria-label":"Owner stats",style:{position:"fixed",inset:0,zIndex:9999,background:"rgba(10, 8, 5, 0.62)",display:"flex",alignItems:"flex-start",justifyContent:"center",overflowY:"auto",padding:"max(16px, env(safe-area-inset-top)) 12px 24px"},onClick:(y)=>{if(y.target===y.currentTarget)e()},children:je("div",{style:{background:"var(--surface)",color:"var(--ink)",border:"1px solid var(--line)",borderRadius:"var(--radius)",boxShadow:"var(--shadow)",width:"100%",maxWidth:560,padding:"18px 16px 16px",fontFamily:'"Archivo", system-ui, -apple-system, sans-serif'},children:[je("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[_("h2",{style:{margin:0,fontSize:20},children:"Owner stats"}),_("button",{type:"button",onClick:e,"aria-label":"Close owner stats",className:"btn ghost small",children:"Close"})]}),a.isPending&&_("p",{style:{color:"var(--ink-2)"},children:"Loading stats…"}),a.error&&je("p",{style:{color:"var(--ink-2)"},children:["Couldn't load the server stats."," ",_("button",{type:"button",className:"btn ghost small",onClick:()=>void a.refetch(),children:"Retry"})]}),f&&_("div",{style:{overflowX:"auto",marginTop:8},children:je("table",{style:{borderCollapse:"collapse",width:"100%",fontSize:14},children:[_("thead",{children:je("tr",{style:{borderBottom:"2px solid var(--line)"},children:[_("th",{scope:"col",style:{textAlign:"left",padding:"8px 6px"},children:"Period"}),_("th",{scope:"col",style:{textAlign:"right",padding:"8px 6px"},children:"Visitors"}),_("th",{scope:"col",style:{textAlign:"right",padding:"8px 6px"},children:"Visits"}),_("th",{scope:"col",style:{textAlign:"right",padding:"8px 6px"},children:"Installs"}),_("th",{scope:"col",style:{textAlign:"right",padding:"8px 6px"},children:"Avg session"})]})}),je("tbody",{children:[_(Qs,{label:"Today",bucket:f.today}),_(Qs,{label:"Yesterday",bucket:f.yesterday}),_(Qs,{label:"Last 7 days",bucket:f.last7Days}),_(Qs,{label:"All time",bucket:f.allTime})]})]})}),_("p",{style:{color:"var(--ink-2)",fontSize:14,marginTop:14},children:zg}),je("p",{style:{fontSize:15,marginTop:10},children:["On this device: ",n.posts," ",n.posts===1?"post":"posts"," · ",n.bids," ",n.bids===1?"sealed bid":"sealed bids"," saved"]}),je("div",{style:{marginTop:14},children:[_("button",{type:"button",onClick:u,disabled:r.isPending,className:"btn ghost","aria-label":i?"Tap again to confirm reset of all audience stats":"Reset stats",style:i?{borderColor:"#b3261e",color:"#b3261e",fontWeight:700}:void 0,children:r.isPending?"Resetting…":i?"Tap again to confirm reset":"Reset stats"}),r.isSuccess&&_("p",{role:"status",style:{color:"var(--ink-2)",fontSize:14,marginTop:8},children:"Stats reset to zero."})]})]})})}function Om(){let e=Gn(null),t=Gn(!1),[a,n]=it(()=>typeof window<"u"&&window.location.hash==="#owner-stats");Rg(),me(()=>{if(t.current||!e.current)return;t.current=!0;let i=document.createElement("script");i.textContent=Mm,e.current.appendChild(i)},[]),me(()=>{let i=e.current;if(!i)return;let s=Array.from(i.querySelectorAll("h1")).find((f)=>(f.textContent??"").includes("Three Apps in One"));if(!s)return;let o=0,r=0,u=()=>{let f=Date.now();if(o=f-r<600?o+1:1,r=f,o>=3)o=0,n(!0)};return s.addEventListener("click",u),()=>s.removeEventListener("click",u)},[]),me(()=>{let i=()=>n(window.location.hash==="#owner-stats");return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]);let l=Lt(()=>{if(n(!1),window.location.hash==="#owner-stats")window.history.replaceState(null,"",window.location.pathname+window.location.search)},[]);return je(ao,{children:[_("div",{ref:e,dangerouslySetInnerHTML:{__html:Am}}),a&&_(Lg,{onClose:l})]})}var zm=document.querySelector("[data-generated-space-root]");if(!zm)throw Error("missing generated space root element");ec(zm).render(_(eo,{children:_(lo,{client:ve,children:_("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:_(Om,{})})})}));
