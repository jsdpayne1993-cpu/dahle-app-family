var i0=Object.defineProperty;var o0=(t,e,n)=>{for(var a in e)i0(t,a,{get:e[a],set:n[a],enumerable:!0,configurable:!0})};var tn={};o0(tn,{unstable_now:()=>Zt,unstable_IdlePriority:()=>Il,unstable_ImmediatePriority:()=>Pl,unstable_LowPriority:()=>ti,unstable_NormalPriority:()=>en,unstable_Profiling:()=>Bc,unstable_UserBlockingPriority:()=>ei,unstable_cancelCallback:()=>ni,unstable_forceFrameRate:()=>Gc,unstable_getCurrentPriorityLevel:()=>ai,unstable_next:()=>qc,unstable_requestPaint:()=>li,unstable_runWithPriority:()=>Qc,unstable_scheduleCallback:()=>nn,unstable_shouldYield:()=>ii,unstable_wrapCallback:()=>Yc},{unstable_now:(M1)=>Zt=M1,unstable_IdlePriority:(M1)=>Il=M1,unstable_ImmediatePriority:(M1)=>Pl=M1,unstable_LowPriority:(M1)=>ti=M1,unstable_NormalPriority:(M1)=>en=M1,unstable_Profiling:(M1)=>Bc=M1,unstable_UserBlockingPriority:(M1)=>ei=M1,unstable_cancelCallback:(M1)=>ni=M1,unstable_forceFrameRate:(M1)=>Gc=M1,unstable_getCurrentPriorityLevel:(M1)=>ai=M1,unstable_next:(M1)=>qc=M1,unstable_requestPaint:(M1)=>li=M1,unstable_runWithPriority:(M1)=>Qc=M1,unstable_scheduleCallback:(M1)=>nn=M1,unstable_shouldYield:(M1)=>ii=M1,unstable_wrapCallback:(M1)=>Yc=M1});var Me=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var s0=class extends Me{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},Ul=new s0;var r0={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},u0=class{#t=r0;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},Aa=new u0;function _u(t){setTimeout(t,0)}var ku=typeof window>"u"||"Deno"in globalThis;function gt(){}function Nu(t,e){return typeof t==="function"?t(e):t}function Uu(t){return typeof t==="number"&&t>=0&&t!==1/0}function ju(t,e){return Math.max(t+(e||0)-Date.now(),0)}function Ta(t,e){return typeof t==="function"?t(e):t}function Bu(t,e){return typeof t==="function"?t(e):t}function zo(t,e){let{type:n="all",exact:a,fetchStatus:l,predicate:i,queryKey:o,stale:s}=t;if(o){if(a){if(e.queryHash!==Ea(o,e.options))return!1}else if(!Rn(e.queryKey,o))return!1}if(n!=="all"){let r=e.isActive();if(n==="active"&&!r)return!1;if(n==="inactive"&&r)return!1}if(typeof s==="boolean"&&e.isStale()!==s)return!1;if(l&&l!==e.state.fetchStatus)return!1;if(i&&!i(e))return!1;return!0}function Co(t,e){let{exact:n,status:a,predicate:l,mutationKey:i}=t;if(i){if(!e.options.mutationKey)return!1;if(n){if(Dn(e.options.mutationKey)!==Dn(i))return!1}else if(!Rn(e.options.mutationKey,i))return!1}if(a&&e.state.status!==a)return!1;if(l&&!l(e))return!1;return!0}function Ea(t,e){return(e?.queryKeyHashFn||Dn)(t)}function Dn(t){return JSON.stringify(t,(e,n)=>Ro(n)?Object.keys(n).sort().reduce((a,l)=>(a[l]=n[l],a),{}):n)}function Rn(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>Rn(t[n],e[n]));return!1}var c0=Object.prototype.hasOwnProperty;function Gu(t,e,n=0){if(t===e)return t;if(n>500)return e;let a=Lu(t)&&Lu(e);if(!a&&!(Ro(t)&&Ro(e)))return e;let i=(a?t:Object.keys(t)).length,o=a?e:Object.keys(e),s=o.length,r=a?Array(s):{},c=0;for(let y=0;y<s;y++){let m=a?y:o[y],p=t[m],h=e[m];if(p===h){if(r[m]=p,a?y<i:c0.call(t,m))c++;continue}if(p===null||h===null||typeof p!=="object"||typeof h!=="object"){r[m]=h;continue}let v=Gu(p,h,n+1);if(r[m]=v,v===p)c++}return i===s&&c===i?t:r}function Lu(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Ro(t){if(!Hu(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!Hu(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function Hu(t){return Object.prototype.toString.call(t)==="[object Object]"}function qu(t){return new Promise((e)=>{Aa.setTimeout(e,t)})}function Qu(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return Gu(t,e);return e}function Yu(t,e,n=0){let a=[...t,e];return n&&a.length>n?a.slice(1):a}function Vu(t,e,n=0){let a=[e,...t];return n&&a.length>n?a.slice(0,-1):a}var wa=Symbol();function jl(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===wa)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function Xu(t,e,n){let a=!1,l;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(l??=e(),a)return l;if(a=!0,l.aborted)n();else l.addEventListener("abort",n,{once:!0});return l}}),t}var Bl=(()=>{let t=()=>ku;return{isServer(){return t()},setIsServer(e){t=e}}})();function Ku(){let t,e,n=new Promise((l,i)=>{t=l,e=i});n.status="pending",n.catch(()=>{});function a(l){Object.assign(n,l),delete n.resolve,delete n.reject}return n.resolve=(l)=>{a({status:"fulfilled",value:l}),t(l)},n.reject=(l)=>{a({status:"rejected",reason:l}),e(l)},n}var f0=_u;function d0(){let t=[],e=0,n=(s)=>{s()},a=(s)=>{s()},l=f0,i=(s)=>{if(e)t.push(s);else l(()=>{n(s)})},o=()=>{let s=t;if(t=[],s.length)l(()=>{a(()=>{s.forEach((r)=>{n(r)})})})};return{batch:(s)=>{let r;e++;try{r=s()}finally{if(e--,!e)o()}return r},batchCalls:(s)=>(...r)=>{i(()=>{s(...r)})},schedule:i,setNotifyFunction:(s)=>{n=s},setBatchNotifyFunction:(s)=>{a=s},setScheduler:(s)=>{l=s}}}var I=d0();var p0=class extends Me{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},zn=new p0;function h0(t){return Math.min(1000*2**t,30000)}function _o(t){return(t??"online")==="online"?zn.isOnline():!0}var Gl=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function ql(t){let e=!1,n=0,a,l=Ku(),i=()=>l.status!=="pending",o=(x)=>{if(!i()){let w=new Gl(x);p(w),t.onCancel?.(w)}},s=()=>{e=!0},r=()=>{e=!1},c=()=>Ul.isFocused()&&(t.networkMode==="always"||zn.isOnline())&&t.canRun(),y=()=>_o(t.networkMode)&&t.canRun(),m=(x)=>{if(!i())a?.(),l.resolve(x)},p=(x)=>{if(!i())a?.(),l.reject(x)},h=()=>new Promise((x)=>{a=(w)=>{if(i()||c())x(w)},t.onPause?.()}).then(()=>{if(a=void 0,!i())t.onContinue?.()}),v=()=>{if(i())return;let x,w=n===0?t.initialPromise:void 0;try{x=w??t.fn()}catch(f){x=Promise.reject(f)}Promise.resolve(x).then(m).catch((f)=>{if(i())return;let u=t.retry??(Bl.isServer()?0:3),d=t.retryDelay??h0,b=typeof d==="function"?d(n,f):d,S=u===!0||typeof u==="number"&&n<u||typeof u==="function"&&u(n,f);if(e||!S){p(f);return}n++,t.onFail?.(n,f),qu(b).then(()=>c()?void 0:h()).then(()=>{if(e)p(f);else v()})})};return{promise:l,status:()=>l.status,cancel:o,continue:()=>(a?.(),l),cancelRetry:s,continueRetry:r,canStart:y,start:()=>{if(y())v();else h().then(v);return l}}}var Ql=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Uu(this.gcTime))this.#t=Aa.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(Bl.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)Aa.clearTimeout(this.#t),this.#t=void 0}};function Ju(t){return{onFetch:(e,n)=>{let a=e.options,l=e.fetchOptions?.meta?.fetchMore?.direction,i=e.state.data?.pages||[],o=e.state.data?.pageParams||[],s={pages:[],pageParams:[]},r=0,c=async()=>{let y=!1,m=(v)=>{Xu(v,()=>e.signal,()=>y=!0)},p=jl(e.options,e.fetchOptions),h=async(v,x,w)=>{if(y)return Promise.reject(e.signal.reason);if(x==null&&v.pages.length)return Promise.resolve(v);let u=(()=>{let O={client:e.client,queryKey:e.queryKey,pageParam:x,direction:w?"backward":"forward",meta:e.options.meta};return m(O),O})(),d=await p(u),{maxPages:b}=e.options,S=w?Vu:Yu;return{pages:S(v.pages,d,b),pageParams:S(v.pageParams,x,b)}};if(l&&i.length){let v=l==="backward",x=v?y0:Zu,w={pages:i,pageParams:o},f=x(a,w);s=await h(w,f,v)}else{let v=t??i.length;do{let x=r===0?o[0]??a.initialPageParam:Zu(a,s);if(r>0&&x==null)break;s=await h(s,x),r++}while(r<v)}return s};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Zu(t,{pages:e,pageParams:n}){let a=e.length-1;return e.length>0?t.getNextPageParam(e[a],e,n[a],n):void 0}function y0(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var $u=class extends Ql{#t;#e;#n;#l;#i;#a;#r;#o;constructor(t){super();this.#o=!1,this.#r=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#i=t.client,this.#l=this.#i.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Fu(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#a?.promise}setOptions(t){if(this.options={...this.#r,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Fu(this.options);if(e.data!==void 0)this.setState(Wu(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#l.remove(this)}setData(t,e){let n=Qu(this.state.data,t,this.options);return this.#s({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#s({type:"setState",state:t})}cancel(t){let e=this.#a?.promise;return this.#a?.cancel(t),e?e.then(gt).catch(gt):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>Bu(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===wa||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>Ta(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!ju(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#l.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#a)if(this.#o||this.#u())this.#a.cancel({revert:!0});else this.#a.cancelRetry();this.scheduleGc()}this.#l.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#u(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#s({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#a?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#a)return this.#a.continueRetry(),this.#a.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let r=this.observers.find((c)=>c.options.queryFn);if(r)this.setOptions(r.options)}let n=new AbortController,a=(r)=>{Object.defineProperty(r,"signal",{enumerable:!0,get:()=>(this.#o=!0,n.signal)})},l=()=>{let r=jl(this.options,e),y=(()=>{let m={client:this.#i,queryKey:this.queryKey,meta:this.meta};return a(m),m})();if(this.#o=!1,this.options.persister)return this.options.persister(r,y,this);return r(y)},o=(()=>{let r={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:l};return a(r),r})();if((this.#t==="infinite"?Ju(this.options.pages):this.options.behavior)?.onFetch(o,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==o.fetchOptions?.meta)this.#s({type:"fetch",meta:o.fetchOptions?.meta});this.#a=ql({initialPromise:e?.initialPromise,fn:o.fetchFn,onCancel:(r)=>{if(r instanceof Gl&&r.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(r,c)=>{this.#s({type:"failed",failureCount:r,error:c})},onPause:()=>{this.#s({type:"pause"})},onContinue:()=>{this.#s({type:"continue"})},retry:o.options.retry,retryDelay:o.options.retryDelay,networkMode:o.options.networkMode,canRun:()=>!0});try{let r=await this.#a.start();if(r===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(r),this.#l.config.onSuccess?.(r,this),this.#l.config.onSettled?.(r,this.state.error,this),r}catch(r){if(r instanceof Gl){if(r.silent)return this.#a.promise;else if(r.revert){if(this.state.data===void 0)throw r;return this.state.data}}throw this.#s({type:"error",error:r}),this.#l.config.onError?.(r,this),this.#l.config.onSettled?.(this.state.data,r,this),r}finally{this.scheduleGc()}}#s(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...m0(n.data,this.options),fetchMeta:t.meta??null};case"success":let a={...n,...Wu(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?a:void 0,a;case"error":let l=t.error;return{...n,error:l,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:l,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),I.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#l.notify({query:this,type:"updated",action:t})})}};function m0(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:_o(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Wu(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Fu(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,a=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?a??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Iu=class extends Ql{#t;#e;#n;#l;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||b0(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#l?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#i({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#l=ql({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(i,o)=>{this.#i({type:"failed",failureCount:i,error:o})},onPause:()=>{this.#i({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let a=this.state.status==="pending",l=!this.#l.canStart();try{if(a)e();else{if(this.#i({type:"pending",variables:t,isPaused:l}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let o=await this.options.onMutate?.(t,n);if(o!==this.state.context)this.#i({type:"pending",context:o,variables:t,isPaused:l})}let i=await this.#l.start();return await this.#n.config.onSuccess?.(i,t,this.state.context,this,n),await this.options.onSuccess?.(i,t,this.state.context,n),await this.#n.config.onSettled?.(i,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(i,null,t,this.state.context,n),this.#i({type:"success",data:i}),i}catch(i){try{await this.#n.config.onError?.(i,t,this.state.context,this,n)}catch(o){Promise.reject(o)}try{await this.options.onError?.(i,t,this.state.context,n)}catch(o){Promise.reject(o)}try{await this.#n.config.onSettled?.(void 0,i,this.state.variables,this.state.context,this,n)}catch(o){Promise.reject(o)}try{await this.options.onSettled?.(void 0,i,t,this.state.context,n)}catch(o){Promise.reject(o)}throw this.#i({type:"error",error:i}),i}finally{this.#n.runNext(this)}}#i(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),I.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function b0(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ma=class extends Me{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let a=new Iu({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(a),a}add(t){this.#t.add(t);let e=Yl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Yl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let a=n.indexOf(t);if(a!==-1)n.splice(a,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Yl(t);if(typeof e==="string"){let a=this.#e.get(e)?.find((l)=>l.state.status==="pending");return!a||a===t}else return!0}runNext(t){let e=Yl(t);if(typeof e==="string")return this.#e.get(e)?.find((a)=>a!==t&&a.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){I.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Co(e,n))}findAll(t={}){return this.getAll().filter((e)=>Co(t,e))}notify(t){I.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return I.batch(()=>Promise.all(t.map((e)=>e.continue().catch(gt))))}};function Yl(t){return t.options.scope?.id}var Pu=class extends Me{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let a=e.queryKey,l=e.queryHash??Ea(a,e),i=this.get(l);if(!i)i=new $u({client:t,queryKey:a,queryHash:l,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(a)}),this.add(i);return i}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){I.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>zo(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>zo(t,n)):e}notify(t){I.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){I.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){I.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Lo=class{#t;#e;#n;#l;#i;#a;#r;#o;constructor(t={}){this.#t=t.queryCache||new Pu,this.#e=t.mutationCache||new Ma,this.#n=t.defaultOptions||{},this.#l=new Map,this.#i=new Map,this.#a=0}mount(){if(this.#a++,this.#a!==1)return;this.#r=Ul.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#o=zn.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#a--,this.#a!==0)return;this.#r?.(),this.#r=void 0,this.#o?.(),this.#o=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),a=n.state.data;if(a===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(Ta(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(a)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let a=n.data;return[e,a]})}setQueryData(t,e,n){let a=this.defaultQueryOptions({queryKey:t}),i=this.#t.get(a.queryHash)?.state.data,o=Nu(e,i);if(o===void 0)return;return this.#t.build(this,a).setData(o,{...n,manual:!0})}setQueriesData(t,e,n){return I.batch(()=>this.#t.findAll(t).map(({queryKey:a})=>[a,this.setQueryData(a,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;I.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return I.batch(()=>(n.findAll(t).forEach((a)=>{a.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},a=I.batch(()=>this.#t.findAll(t).map((l)=>l.cancel(n)));return Promise.all(a).then(gt).catch(gt)}invalidateQueries(t,e={}){return I.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},a=I.batch(()=>this.#t.findAll(t).filter((l)=>!l.isDisabled()&&!l.isStatic()).map((l)=>{let i=l.fetch(void 0,n);if(!n.throwOnError)i=i.catch(gt);return l.state.fetchStatus==="paused"?Promise.resolve():i}));return Promise.all(a).then(gt)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(Ta(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(gt).catch(gt)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(gt).catch(gt)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(zn.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#l.set(Dn(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#l.values()],n={};return e.forEach((a)=>{if(Rn(t,a.queryKey))Object.assign(n,a.defaultOptions)}),n}setMutationDefaults(t,e){this.#i.set(Dn(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((a)=>{if(Rn(t,a.mutationKey))Object.assign(n,a.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Ea(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===wa)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var g0=Symbol.for("react.strict_mode");var v0=Symbol.for("react.consumer"),x0=Symbol.for("react.context");var tc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S0=Object.assign,ec={};function Oa(t,e,n){this.props=t,this.context=e,this.refs=ec,this.updater=n||tc}Oa.prototype.isReactComponent={};Oa.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Oa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function nc(){}nc.prototype=Oa.prototype;function ac(t,e,n){this.props=t,this.context=e,this.refs=ec,this.updater=n||tc}var Ho=ac.prototype=new nc;Ho.constructor=ac;S0(Ho,Oa.prototype);Ho.isPureReactComponent=!0;var ko={H:null,A:null,T:null,S:null};var Uo=g0;var Vl=ko;var jo=function(t){return t={$$typeof:x0,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:v0,_context:t},t};var Da=function(t,e){return ko.H.useEffect(t,e)};var Bo=function(t){return ko.H.useRef(t)};var Go="19.2.5";var A0=Symbol.for("react.transitional.element");function T0(t,e,n){var a=null;if(n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:A0,type:t,key:a,ref:e!==void 0?e:null,props:n}}var $t=T0;var lc=jo(void 0);var qo=({client:t,children:e})=>(Da(()=>(t.mount(),()=>{t.unmount()}),[t]),$t(lc.Provider,{value:t,children:e}));var ic,E0;function w0(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function oc(t){if(typeof document>"u"||document.body===null)return;let e=w0(t),n;try{n=E0?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let a=document.getElementById("hatch-space-failure-notice");if(a===null)a=document.createElement("div"),a.id="hatch-space-failure-notice",a.setAttribute("role","alert"),Object.assign(a.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(a);a.textContent=n??e,a.hidden=!1,clearTimeout(ic),ic=setTimeout(()=>{if(a!==null)a.hidden=!0},6000)}var rc=["light","dark"],M0=["blue","green","red","purple","pink","orange","monochrome"];function Qo(t,e){return typeof e==="string"&&t.includes(e)}function O0(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!Qo(rc,e.colorScheme)||!Qo(M0,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Yo(t){let e=t.dataset.hatchColorScheme,n=Qo(rc,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function D0(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Yo(e)}var sc=!1;function uc(){if(sc||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(sc=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Yo(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=O0(e.data);if(n==null)return;D0(n,t)});Yo(t)}function cc(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((a)=>a!==null&&typeof a==="object").map((a)=>({path:Array.isArray(a.path)?a.path.map(String):[],message:R0(a)}))}function fc(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function R0(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var dc=15000,z0=300000,C0=new Set([401,403,404]);function pc(t){let e=null,n=!1,a=null,l=null,i=!1,o=!1,s=null,r=null,c=new Set,y=(u)=>{for(let d of[...c])d(u)},m=()=>typeof document>"u"||document.visibilityState!=="hidden",p=()=>{if(r!=null)clearTimeout(r),r=null;if(n||c.size===0||!m())return;r=setTimeout(()=>{r=null,f().finally(p)},a??dc)},h=(u)=>{a=null,i=!0;let d=u.present.map(({since_ms:T,...R})=>({...R,sinceMs:T})),b={you:u.you,host:u.host,present:d},S=e,O=S!=null&&JSON.stringify(S)===JSON.stringify(b);if(!O)e=b;l=u.cursor;let A=[];if(S!=null){let T=new Map(S.present.map((X)=>[X.id,X])),R=new Map(d.map((X)=>[X.id,X]));for(let X of d)if(!T.has(X.id))A.push({type:"join",person:X});for(let X of S.present)if(!R.has(X.id))A.push({type:"leave",person:X})}let M=u.resync===!0||o;o=!1;for(let T of u.changes){if(T.call_id!=null&&t.isKnownCall(T.call_id))continue;M=!0,A.push({type:"change",by:T.by,atMs:T.at_ms})}if(M)t.refresh();if(A.length===0&&!O)y();for(let T of A)y(T)},v=()=>(n=!0,e=null,y(),null),x=()=>{if(a=Math.min((a??dc)*2,z0),l=null,o=i,e!=null)e=null,y();return null},w=async()=>{let u=new URL(globalThis.location?.href??"https://hatch.invalid/");u.hash="",u.search="";let d=new URL(l==null?"./_viewer":`./_viewer/${encodeURIComponent(l)}`,u),b;try{b=await globalThis.fetch(d.toString(),{headers:{accept:"application/json"}})}catch{return e}let S=await b.json().catch(()=>null);if(b.ok&&S?.ok!==!0)return v();if(!b.ok){let O=S?.error?.code;if(typeof O!=="string")return e;if(C0.has(b.status))return i?x():v();if(O==="peer_operation_unavailable")return x();return e}return h(S?.result),e},f=()=>{if(n)return Promise.resolve(null);return s??=w().catch(()=>e).finally(()=>{s=null}),s};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(c.size>0&&m())f().finally(p);else p()});return{get:f,current:()=>e,subscribe(u){if(c.add(u),c.size===1)f().finally(p);return()=>{c.delete(u),p()}}}}class le extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,a=!1,l,i=[],o=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=a,this.code=l,this.issues=i,this.detail=o,this.name="SpaceActionError"}}var _0=new Set([400,401,403,404,409,413,415,422]),L0=3,H0=1000,hc=30000,Zo=!0;function k0(t,e){if(e instanceof le&&_0.has(e.status))return!1;return e instanceof le&&e.retrySafe&&t<L0}function N0(t,e){let n=Math.min(hc,H0*2**t);return(e instanceof le&&e.retryAfterMs!=null?Math.min(hc,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var yt=new Lo({mutationCache:new Ma({onSuccess:(t,e,n,a)=>{if(a.meta?.skipAutoInvalidate===!0)return;if(a.options.onSuccess===void 0&&a.options.onSettled===void 0)Rc("all"),za();else za({refetchType:"none"})},onError:(t,e,n,a)=>{if(Zo&&a.options.onError===void 0&&a.options.onSettled===void 0)oc(t)}}),defaultOptions:{queries:{retry:k0,retryDelay:N0,staleTime:30000,refetchOnWindowFocus:!1}}});yt.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)yt.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});yt.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)yt.getQueryCache().remove(t.query)});var yc="__hatchAuditSettle";function U0(t=yt){if(typeof window>"u")return;let e=window;if(typeof e[yc]==="function")return;e[yc]=()=>t.isFetching()+t.isMutating()}U0();uc();var j0="hatch:space:query-invalidated",B0="hatch:space-action-auth-refresh-required",G0="hatch:space-action-auth-refresh-result",q0="hatch:space-unavailable",Mc="space_unavailable",Q0=["notary_missing","notary_expired","notary_invalid","credential_stale"],Y0=1e4,Oc=1000,Dc=30000,V0=30000;function X0(t){return typeof t==="object"&&t!=null&&t.type===j0}function K0(t){return Q0.includes(t)}function Z0(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return K0(e.code)}function mc(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===Mc}function bc(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:B0,reason:t,requestId:e},"*"),!0}function J0(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:q0,reason:Mc,actionCallId:t},"*"),!0}function W0(t,e){return typeof t==="object"&&t!=null&&t.type===G0&&t.requestId===e}function F0(){return`refresh-${_c()}`}function $0(t){let e=F0(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return bc(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((a,l)=>{let i=n.setTimeout(()=>{o(),l(Error("space action auth refresh timed out"))},Y0),o=()=>{n.clearTimeout(i),n.removeEventListener("message",s)},s=(r)=>{if(r.source!==n.parent)return;if(!W0(r.data,e))return;if(o(),r.data.ok===!0){a(r.data);return}let c=typeof r.data.error==="string"&&r.data.error.length>0?r.data.error:"space action auth refresh failed";l(Error(c))};if(n.addEventListener("message",s),!bc(t,e))o(),l(Error("space action auth refresh is unavailable"))})}function I0(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",a=null;try{a=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(a==null||a.length===0)return null;try{let l=new URL(t,n);return l.searchParams.set("viewer_assertion",a),l.toString()}catch{return null}}function P0(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var Cn=new Map,Kl=new Map,Vo=!1,Ra=[];function Ca(){return Date.now()}function Jo(t){let e=t-V0;while(!0){let n=Ra[0];if(n==null||n.tsMs>=e)break;Ra.shift()}}function ty(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function gc(t,e){if(e.length>t.length)return!1;return e.every((n,a)=>ty(n,t[a]))}function ey(t,e){return gc(t,e)||gc(e,t)}function ny(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function Rc(t){let e=Ca();Jo(e),Ra.push({target:t,tsMs:e})}function vc(t,e){let n=Ca();return Jo(n),Ra.some((a)=>a.tsMs>=e&&(a.target==="all"||ey(t,a.target)))}function xc(t){let e=Ca();return Jo(e),Ra.some((n)=>n.tsMs>=t)}function ay(t){let e=Ca();if(Cn.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(Cn.get(t)===e)Cn.delete(t)},Dc)}function ly(t){let e=Ca();for(let[n,a]of Kl)if(e-a>Dc*2)Kl.delete(n);Kl.set(t,e)}function Sc(t){if(Vo)return;Vo=!0,yt.cancelQueries(),J0(t)}function Xl(){if(!Vo)return;throw new le("Space is no longer available",404)}function iy(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function oy(t,e,n){let a=n==null?void 0:Cn.get(n);if(a==null){Ac(t,e);return}if(vc(e,a))return;window.setTimeout(()=>{if(vc(e,a))return;Ac(t,e)},Oc)}function sy(t,e){let n=e==null?void 0:Cn.get(e);if(n==null){Xo(t);return}if(xc(n))return;window.setTimeout(()=>{if(xc(n))return;Xo(t)},Oc)}var za=yt.invalidateQueries.bind(yt);yt.invalidateQueries=(...t)=>{let e=ny(t);if(e!=null)Rc(e);return za(...t)};function Ac(t,e){if(t===yt)return za({queryKey:e});return t.invalidateQueries({queryKey:e})}function Xo(t){if(t===yt)return za();return t.invalidateQueries()}var Tc=!1;function ry(t=yt){if(Tc||typeof window>"u")return;Tc=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!X0(e.data))return;let n=iy(e.data);if(n!=null)ly(n);let a=P0(e.data);if(a==null)return;if(a.length===0){sy(t,n);return}for(let l of a)oy(t,l,n)})}ry();var uy="./actions";function cy(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function zc(t={}){let e=t.endpoint??cy(uy),n=t.fetch??globalThis.fetch,a=(i,o,s,r)=>n(s,{method:"POST",headers:{"content-type":"application/json","x-request-id":r},body:JSON.stringify({action:i,args:o??{},actionCallId:r})}),l=async(i,o)=>{let s=await i.json();if(s&&typeof s==="object"&&"error"in s&&s.error)throw Error(`action ${o} error: ${String(s.error)}`);return s.data};return new Proxy({},{get(i,o){if(typeof o!=="string")return;if(o==="then"||o==="catch"||o==="finally")return;let s=async(r)=>{Xl();let c=_c();ay(c);let y=await a(o,r,e,c);if(!y.ok){let m=await wc(y);if(y.status===404&&mc(m))Sc(c),Xl();if(Z0(m)){let p=await $0(m.error.code);if(!("retrySafe"in m)||m.retrySafe!==!0)throw new le("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let h=I0(e,p.iframeSrc);if(h==null)throw Error(`action ${o} auth refresh did not return a fresh viewer_assertion`);Xl();let v=await a(o,r,h,c);if(!v.ok){let x=await wc(v);if(v.status===404&&mc(x))Sc(c),Xl();throw Ec(o,"failed after auth refresh",v,x)}return l(v,o)}throw Ec(o,"failed",y,m)}return l(y,o)};return(r)=>s(r).catch((c)=>{if(!Zo||c instanceof le)throw c;throw new le(Ko,0,void 0,!1,void 0,[],String(c))})}})}function Ec(t,e,n,a){let l=cc(a),i=my(t,e,n.status,a);return new le(!Zo?hy(a,i):l.length>0?fc(l):yy(n.status,a),n.status,vy(n),fy(a),Fo(a),l,i)}function fy(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var dy="Something went wrong. Please try again.",py="The app is busy right now. Please try again in a moment.",Ko="The app could not confirm the result. Reload to check your changes before trying again.",Wo=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function hy(t,e){let n=Cc(t),a=Fo(t);return a!==void 0&&Wo.has(a)&&n!==void 0&&n.length>0?n:e}function yy(t,e){let n=Cc(e),a=Fo(e);if(a!==void 0&&Wo.has(a)&&n!==void 0&&n.length>0)return n;if(a==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(a==="action_outcome_unknown")return Ko;if(n!==void 0&&/^response validation failed\b/.test(n))return Ko;if(t<502&&n!==void 0&&gy(n))return n;return t===429||t>=502?py:dy}function my(t,e,n,a){let l=typeof a==="string"?a:JSON.stringify(a??null);return`action ${t} ${e}: ${n} ${l}`}function Cc(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var by=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function gy(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!by.test(t)}function Fo(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&Wo.has(n)?n:void 0}function vy(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let a=Date.parse(e);if(Number.isFinite(a))return Math.max(0,a-Date.now());return}async function wc(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function _c(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var E1=pc({isKnownCall:(t)=>Cn.has(t)||Kl.has(t),refresh:()=>{Xo(yt)}});function Wh(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wh)}catch(t){console.error(t)}}function Io(t,e){var n=t.length;t.push(e);t:for(;0<n;){var a=n-1>>>1,l=t[a];if(0<Zl(l,e))t[a]=e,t[n]=l,n=a;else break t}}function It(t){return t.length===0?null:t[0]}function $l(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var o=2*(a+1)-1,s=t[o],r=o+1,c=t[r];if(0>Zl(s,n))r<l&&0>Zl(c,s)?(t[a]=c,t[r]=n,a=r):(t[a]=s,t[o]=n,a=o);else if(r<l&&0>Zl(c,n))t[a]=c,t[r]=n,a=r;else break t}}return e}function Zl(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var Zt=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Po=performance,Zt=function(){return Po.now()};else Jl=Date,ts=Jl.now(),Zt=function(){return Jl.now()-ts};var Po,Jl,ts,ie=[],Oe=[],xy=1,kt=null,ht=3,es=!1,_a=!1,La=!1,as=!1,Hc=typeof setTimeout==="function"?setTimeout:null,kc=typeof clearTimeout==="function"?clearTimeout:null,Lc=typeof setImmediate<"u"?setImmediate:null;function Wl(t){for(var e=It(Oe);e!==null;){if(e.callback===null)$l(Oe);else if(e.startTime<=t)$l(Oe),e.sortIndex=e.expirationTime,Io(ie,e);else break;e=It(Oe)}}function ls(t){if(La=!1,Wl(t),!_a)if(It(ie)!==null)_a=!0,Ln||(Ln=!0,_n());else{var e=It(Oe);e!==null&&is(ls,e.startTime-t)}}var Ln=!1,Ha=-1,Nc=5,Uc=-1;function jc(){return as?!0:tn.unstable_now()-Uc<Nc?!1:!0}function $o(){if(as=!1,Ln){var t=tn.unstable_now();Uc=t;var e=!0;try{t:{_a=!1,La&&(La=!1,kc(Ha),Ha=-1),es=!0;var n=ht;try{e:{Wl(t);for(kt=It(ie);kt!==null&&!(kt.expirationTime>t&&jc());){var a=kt.callback;if(typeof a==="function"){kt.callback=null,ht=kt.priorityLevel;var l=a(kt.expirationTime<=t);if(t=tn.unstable_now(),typeof l==="function"){kt.callback=l,Wl(t),e=!0;break e}kt===It(ie)&&$l(ie),Wl(t)}else $l(ie);kt=It(ie)}if(kt!==null)e=!0;else{var i=It(Oe);i!==null&&is(ls,i.startTime-t),e=!1}}break t}finally{kt=null,ht=n,es=!1}e=void 0}}finally{e?_n():Ln=!1}}}var _n;if(typeof Lc==="function")_n=function(){Lc($o)};else if(typeof MessageChannel<"u")Fl=new MessageChannel,ns=Fl.port2,Fl.port1.onmessage=$o,_n=function(){ns.postMessage(null)};else _n=function(){Hc($o,0)};var Fl,ns;function is(t,e){Ha=Hc(function(){t(tn.unstable_now())},e)}var Il=5,Pl=1,ti=4,en=3,Bc=null,ei=2,ni=function(t){t.callback=null},Gc=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Nc=0<t?Math.floor(1000/t):5},ai=function(){return ht},qc=function(t){switch(ht){case 1:case 2:case 3:var e=3;break;default:e=ht}var n=ht;ht=e;try{return t()}finally{ht=n}},li=function(){as=!0},Qc=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=ht;ht=t;try{return e()}finally{ht=n}},nn=function(t,e,n){var a=tn.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?a+n:a):n=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5000}return l=n+l,t={id:xy++,callback:e,priorityLevel:t,startTime:n,expirationTime:l,sortIndex:-1},n>a?(t.sortIndex=n,Io(Oe,t),It(ie)===null&&t===It(Oe)&&(La?(kc(Ha),Ha=-1):La=!0,is(ls,n-a))):(t.sortIndex=l,Io(ie,t),_a||es||(_a=!0,Ln||(Ln=!0,_n()))),t},ii=jc,Yc=function(t){var e=ht;return function(){var n=ht;ht=e;try{return t.apply(this,arguments)}finally{ht=n}}};function Vc(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vc)}catch(t){console.error(t)}}function Sy(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function De(){}var Ay={d:{f:De,r:function(){throw Error(Sy(522))},D:De,C:De,L:De,m:De,X:De,S:De,M:De},p:0,findDOMNode:null};var os=Ay;Vc();function g(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ey(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function yd(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function md(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Xc(t){if(Tl(t)!==t)throw Error(g(188))}function wy(t){var e=t.alternate;if(!e){if(e=Tl(t),e===null)throw Error(g(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Xc(l),t;if(i===a)return Xc(l),e;i=i.sibling}throw Error(g(188))}if(n.return!==a.return)n=l,a=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,a=i;break}if(s===a){o=!0,a=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,a=l;break}if(s===a){o=!0,a=i,n=l;break}s=s.sibling}if(!o)throw Error(g(189))}}if(n.alternate!==a)throw Error(g(190))}if(n.tag!==3)throw Error(g(188));return n.stateNode.current===n?t:e}function bd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=bd(t),e!==null)return e;t=t.sibling}return null}var V=Object.assign,My=Symbol.for("react.element"),oi=Symbol.for("react.transitional.element"),qa=Symbol.for("react.portal"),Bn=Symbol.for("react.fragment"),gd=Symbol.for("react.strict_mode"),Bs=Symbol.for("react.profiler"),vd=Symbol.for("react.consumer"),pe=Symbol.for("react.context"),Nr=Symbol.for("react.forward_ref"),Gs=Symbol.for("react.suspense"),qs=Symbol.for("react.suspense_list"),Ur=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Qs=Symbol.for("react.activity"),Oy=Symbol.for("react.memo_cache_sentinel"),Kc=Symbol.iterator;function ka(t){if(t===null||typeof t!=="object")return null;return t=Kc&&t[Kc]||t["@@iterator"],typeof t==="function"?t:null}var Dy=Symbol.for("react.client.reference");function Ys(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===Dy?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case Bn:return"Fragment";case Bs:return"Profiler";case gd:return"StrictMode";case Gs:return"Suspense";case qs:return"SuspenseList";case Qs:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case qa:return"Portal";case pe:return t.displayName||"Context";case vd:return(t._context.displayName||"Context")+".Consumer";case Nr:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ur:return e=t.displayName||null,e!==null?e:Ys(t.type)||"Memo";case Re:e=t._payload,t=t._init;try{return Ys(t(e))}catch(n){}}return null}var Qa=Array.isArray,E=Vl,k=os,cn={pending:!1,data:null,method:null,action:null},Vs=[],Gn=-1;function ae(t){return{current:t}}function st(t){0>Gn||(t.current=Vs[Gn],Vs[Gn]=null,Gn--)}function q(t,e){Gn++,Vs[Gn]=t.current,t.current=e}var ne=ae(null),ul=ae(null),Ge=ae(null),Ni=ae(null);function Ui(t,e){switch(q(Ge,e),q(ul,t),q(ne,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?If(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=If(e),t=jh(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}st(ne),q(ne,t)}function la(){st(ne),st(ul),st(Ge)}function Xs(t){t.memoizedState!==null&&q(Ni,t);var e=ne.current,n=jh(e,t.type);e!==n&&(q(ul,t),q(ne,n))}function ji(t){ul.current===t&&(st(ne),st(ul)),Ni.current===t&&(st(Ni),xl._currentValue=cn)}var ss,Zc;function ln(t){if(ss===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ss=e&&e[1]||"",Zc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ss+t+Zc}var rs=!1;function us(t,e){if(!t||rs)return"";rs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var m=function(){throw Error()};if(Object.defineProperty(m.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(m,[])}catch(h){var p=h}Reflect.construct(t,[],m)}else{try{m.call()}catch(h){p=h}t.call(m.prototype)}}else{try{throw Error()}catch(h){p=h}(m=t())&&typeof m.catch==="function"&&m.catch(function(){})}}catch(h){if(h&&p&&typeof h.stack==="string")return[h.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],s=i[1];if(o&&s){var r=o.split(`
`),c=s.split(`
`);for(l=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(a===r.length||l===c.length)for(a=r.length-1,l=c.length-1;1<=a&&0<=l&&r[a]!==c[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==c[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==c[l]){var y=`
`+r[a].replace(" at new "," at ");return t.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",t.displayName)),y}while(1<=a&&0<=l);break}}}finally{rs=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?ln(n):""}function Ry(t,e){switch(t.tag){case 26:case 27:case 5:return ln(t.type);case 16:return ln("Lazy");case 13:return t.child!==e&&e!==null?ln("Suspense Fallback"):ln("Suspense");case 19:return ln("SuspenseList");case 0:case 15:return us(t.type,!1);case 11:return us(t.type.render,!1);case 1:return us(t.type,!0);case 31:return ln("Activity");default:return""}}function Jc(t){try{var e="",n=null;do e+=Ry(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ks=Object.prototype.hasOwnProperty,jr=nn,cs=ni,zy=ii,Cy=li,zt=Zt,_y=ai,xd=Pl,Sd=ei,Bi=en,Ly=ti,Ad=Il,Hy=void 0,ky=void 0,El=null,Ct=null;function ke(t){if(typeof Hy==="function"&&ky(t),Ct&&typeof Ct.setStrictMode==="function")try{Ct.setStrictMode(El,t)}catch(e){}}var _t=Math.clz32?Math.clz32:jy,{log:Ny,LN2:Uy}=Math;function jy(t){return t>>>=0,t===0?32:31-(Ny(t)/Uy|0)|0}var si=256,ri=262144,ui=4194304;function on(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function fo(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,o=t.pingedLanes;t=t.warmLanes;var s=a&134217727;return s!==0?(a=s&~i,a!==0?l=on(a):(o&=s,o!==0?l=on(o):n||(n=s&~t,n!==0&&(l=on(n))))):(s=a&~i,s!==0?l=on(s):o!==0?l=on(o):n||(n=a&~t,n!==0&&(l=on(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function wl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function By(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Td(){var t=ui;return ui<<=1,(ui&62914560)===0&&(ui=4194304),t}function fs(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function po(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gy(t,e,n,a,l,i){var o=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:s,expirationTimes:r,hiddenUpdates:c}=t;for(n=o&~n;0<n;){var y=31-_t(n),m=1<<y;s[y]=0,r[y]=-1;var p=c[y];if(p!==null)for(c[y]=null,y=0;y<p.length;y++){var h=p[y];h!==null&&(h.lane&=-536870913)}n&=~m}a!==0&&Ed(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(o&~e))}function Ed(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-_t(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function wd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-_t(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function Md(t,e){var n=e&-e;return n=(n&42)!==0?1:Od(n),(n&(t.suspendedLanes|e))!==0?0:n}function Od(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Br(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Dd(){var t=k.p;if(t!==0)return t;return t=window.event,t===void 0?32:Zh(t.type)}function Wc(t,e){var n=k.p;try{return k.p=t,e()}finally{k.p=n}}var $e=Math.random().toString(36).slice(2),ct="__reactFiber$"+$e,Et="__reactProps$"+$e,Ml="__reactContainer$"+$e,Zs="__reactEvents$"+$e,qy="__reactListeners$"+$e,Qy="__reactHandles$"+$e,Fc="__reactResources$"+$e,Ol="__reactMarker$"+$e;function Gr(t){delete t[ct],delete t[Et],delete t[Zs],delete t[qy],delete t[Qy]}function qn(t){var e=t[ct];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ml]||n[ct]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ad(t);t!==null;){if(n=t[ct])return n;t=ad(t)}return e}t=n,n=t.parentNode}return null}function ya(t){if(t=t[ct]||t[Ml]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ya(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(g(33))}function $n(t){var e=t[Fc];return e||(e=t[Fc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ot(t){t[Ol]=!0}var Rd=new Set,zd={};function An(t,e){ia(t,e),ia(t+"Capture",e)}function ia(t,e){zd[t]=e;for(t=0;t<e.length;t++)Rd.add(e[t])}var Yy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$c={},Ic={};function Vy(t){if(Ks.call(Ic,t))return!0;if(Ks.call($c,t))return!1;if(Yy.test(t))return Ic[t]=!0;return $c[t]=!0,!1}function xi(t,e,n){if(Vy(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function ci(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function oe(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}function Ut(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Cd(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Xy(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get==="function"&&typeof a.set==="function"){var{get:l,set:i}=a;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(o){n=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Js(t){if(!t._valueTracker){var e=Cd(t)?"checked":"value";t._valueTracker=Xy(t,e,""+t[e])}}function _d(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Cd(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function Gi(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var Ky=/[\n"\\]/g;function Gt(t){return t.replace(Ky,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ws(t,e,n,a,l,i,o,s){if(t.name="",o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.type=o:t.removeAttribute("type"),e!=null)if(o==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Ut(e)}else t.value!==""+Ut(e)&&(t.value=""+Ut(e));else o!=="submit"&&o!=="reset"||t.removeAttribute("value");e!=null?Fs(t,o,Ut(e)):n!=null?Fs(t,o,Ut(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!=="function"&&typeof l!=="symbol"),s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"?t.name=""+Ut(s):t.removeAttribute("name")}function Ld(t,e,n,a,l,i,o,s){if(i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!==void 0&&e!==null)){Js(t);return}n=n!=null?""+Ut(n):"",e=e!=null?""+Ut(e):n,s||e===t.value||(t.value=e),t.defaultValue=e}a=a!=null?a:l,a=typeof a!=="function"&&typeof a!=="symbol"&&!!a,t.checked=s?t.checked:!!a,t.defaultChecked=!!a,o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"&&(t.name=o),Js(t)}function Fs(t,e,n){e==="number"&&Gi(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function In(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{n=""+Ut(n),e=null;for(l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Hd(t,e,n){if(e!=null&&(e=""+Ut(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ut(n):""}function kd(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(g(92));if(Qa(a)){if(1<a.length)throw Error(g(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=Ut(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),Js(t)}function oa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Zy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pc(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!=="number"||n===0||Zy.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Nd(t,e,n){if(e!=null&&typeof e!=="object")throw Error(g(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&Pc(t,l,a)}else for(var i in e)e.hasOwnProperty(i)&&Pc(t,i,e[i])}function qr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(t){return Wy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function he(){}var $s=null;function Qr(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qn=null,Pn=null;function tf(t){var e=ya(t);if(e&&(t=e.stateNode)){var n=t[Et]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ws(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Gt(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[Et]||null;if(!l)throw Error(g(90));Ws(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&_d(a)}break t;case"textarea":Hd(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&In(t,!!n.multiple,e,!1)}}}var ds=!1;function Ud(t,e,n){if(ds)return t(e,n);ds=!0;try{var a=t(e);return a}finally{if(ds=!1,Qn!==null||Pn!==null){if(wo(),Qn&&(e=Qn,t=Pn,Pn=Qn=null,tf(e),t))for(e=0;e<t.length;e++)tf(t[e])}}}function cl(t,e){var n=t.stateNode;if(n===null)return null;var a=n[Et]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(g(231,e,typeof n));return n}var ve=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Is=!1;if(ve)try{sn={},Object.defineProperty(sn,"passive",{get:function(){Is=!0}}),window.addEventListener("test",sn,sn),window.removeEventListener("test",sn,sn)}catch(t){Is=!1}var sn,Ne=null,Yr=null,Ai=null;function jd(){if(Ai)return Ai;var t,e=Yr,n=e.length,a,l="value"in Ne?Ne.value:Ne.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var o=n-t;for(a=1;a<=o&&e[n-a]===l[i-a];a++);return Ai=l.slice(t,1<a?1-a:void 0)}function Ti(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fi(){return!0}function ef(){return!1}function wt(t){function e(n,a,l,i,o){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in t)t.hasOwnProperty(s)&&(n=t[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?fi:ef,this.isPropagationStopped=ef,this}return V(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fi)},persist:function(){},isPersistent:fi}),e}var Tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ho=wt(Tn),Dl=V({},Tn,{view:0,detail:0}),Fy=wt(Dl),ps,hs,Na,yo=V({},Dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vr,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==Na&&(Na&&t.type==="mousemove"?(ps=t.screenX-Na.screenX,hs=t.screenY-Na.screenY):hs=ps=0,Na=t),ps},movementY:function(t){return"movementY"in t?t.movementY:hs}}),nf=wt(yo),$y=V({},yo,{dataTransfer:0}),Iy=wt($y),Py=V({},Dl,{relatedTarget:0}),ys=wt(Py),tm=V({},Tn,{animationName:0,elapsedTime:0,pseudoElement:0}),em=wt(tm),nm=V({},Tn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),am=wt(nm),lm=V({},Tn,{data:0}),af=wt(lm),im={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},om={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rm(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=sm[t])?!!e[t]:!1}function Vr(){return rm}var um=V({},Dl,{key:function(t){if(t.key){var e=im[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ti(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?om[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vr,charCode:function(t){return t.type==="keypress"?Ti(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ti(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cm=wt(um),fm=V({},yo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lf=wt(fm),dm=V({},Dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vr}),pm=wt(dm),hm=V({},Tn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ym=wt(hm),mm=V({},yo,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bm=wt(mm),gm=V({},Tn,{newState:0,oldState:0}),vm=wt(gm),xm=[9,13,27,32],Xr=ve&&"CompositionEvent"in window,Fa=null;ve&&"documentMode"in document&&(Fa=document.documentMode);var Sm=ve&&"TextEvent"in window&&!Fa,Bd=ve&&(!Xr||Fa&&8<Fa&&11>=Fa),of=String.fromCharCode(32),sf=!1;function Gd(t,e){switch(t){case"keyup":return xm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qd(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var Yn=!1;function Am(t,e){switch(t){case"compositionend":return qd(e);case"keypress":if(e.which!==32)return null;return sf=!0,of;case"textInput":return t=e.data,t===of&&sf?null:t;default:return null}}function Tm(t,e){if(Yn)return t==="compositionend"||!Xr&&Gd(t,e)?(t=jd(),Ai=Yr=Ne=null,Yn=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Bd&&e.locale!=="ko"?null:e.data;default:return null}}var Em={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Em[t.type]:e==="textarea"?!0:!1}function Qd(t,e,n,a){Qn?Pn?Pn.push(a):Pn=[a]:Qn=a,e=lo(e,"onChange"),0<e.length&&(n=new ho("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var $a=null,fl=null;function wm(t){Hh(t,0)}function mo(t){var e=Ya(t);if(_d(e))return t}function uf(t,e){if(t==="change")return e}var Yd=!1;if(ve){if(ve){if(Xa="oninput"in document,!Xa)Ei=document.createElement("div"),Ei.setAttribute("oninput","return;"),Xa=typeof Ei.oninput==="function";Va=Xa}else Va=!1;Yd=Va&&(!document.documentMode||9<document.documentMode)}var Va,Xa,Ei;function cf(){$a&&($a.detachEvent("onpropertychange",Vd),fl=$a=null)}function Vd(t){if(t.propertyName==="value"&&mo(fl)){var e=[];Qd(e,fl,t,Qr(t)),Ud(wm,e)}}function Mm(t,e,n){t==="focusin"?(cf(),$a=e,fl=n,$a.attachEvent("onpropertychange",Vd)):t==="focusout"&&cf()}function Om(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return mo(fl)}function Dm(t,e){if(t==="click")return mo(e)}function Rm(t,e){if(t==="input"||t==="change")return mo(e)}function zm(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Lt=typeof Object.is==="function"?Object.is:zm;function dl(t,e){if(Lt(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ks.call(e,l)||!Lt(t[l],e[l]))return!1}return!0}function ff(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function df(t,e){var n=ff(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ff(n)}}function Xd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Xd(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Kd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Gi(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(a){n=!1}if(n)t=e.contentWindow;else break;e=Gi(t.document)}return e}function Kr(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Cm=ve&&"documentMode"in document&&11>=document.documentMode,Vn=null,Ps=null,Ia=null,tr=!1;function pf(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;tr||Vn==null||Vn!==Gi(a)||(a=Vn,("selectionStart"in a)&&Kr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ia&&dl(Ia,a)||(Ia=a,a=lo(Ps,"onSelect"),0<a.length&&(e=new ho("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=Vn)))}function an(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Xn={animationend:an("Animation","AnimationEnd"),animationiteration:an("Animation","AnimationIteration"),animationstart:an("Animation","AnimationStart"),transitionrun:an("Transition","TransitionRun"),transitionstart:an("Transition","TransitionStart"),transitioncancel:an("Transition","TransitionCancel"),transitionend:an("Transition","TransitionEnd")},ms={},Zd={};ve&&(Zd=document.createElement("div").style,("AnimationEvent"in window)||(delete Xn.animationend.animation,delete Xn.animationiteration.animation,delete Xn.animationstart.animation),("TransitionEvent"in window)||delete Xn.transitionend.transition);function En(t){if(ms[t])return ms[t];if(!Xn[t])return t;var e=Xn[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Zd)return ms[t]=e[n];return t}var Jd=En("animationend"),Wd=En("animationiteration"),Fd=En("animationstart"),_m=En("transitionrun"),Lm=En("transitionstart"),Hm=En("transitioncancel"),$d=En("transitionend"),Id=new Map,er="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");er.push("scrollEnd");function Ft(t,e){Id.set(t,e),An(e,[t])}var qi=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},Nt=[],Kn=0,Zr=0;function bo(){for(var t=Kn,e=Zr=Kn=0;e<t;){var n=Nt[e];Nt[e++]=null;var a=Nt[e];Nt[e++]=null;var l=Nt[e];Nt[e++]=null;var i=Nt[e];if(Nt[e++]=null,a!==null&&l!==null){var o=a.pending;o===null?l.next=l:(l.next=o.next,o.next=l),a.pending=l}i!==0&&Pd(n,l,i)}}function go(t,e,n,a){Nt[Kn++]=t,Nt[Kn++]=e,Nt[Kn++]=n,Nt[Kn++]=a,Zr|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Jr(t,e,n,a){return go(t,e,n,a),Qi(t)}function wn(t,e){return go(t,null,null,e),Qi(t)}function Pd(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-_t(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function Qi(t){if(50<sl)throw sl=0,Ar=null,Error(g(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Zn={};function km(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dt(t,e,n,a){return new km(t,e,n,a)}function Wr(t){return t=t.prototype,!(!t||!t.isReactComponent)}function me(t,e){var n=t.alternate;return n===null?(n=Dt(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function tp(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function wi(t,e,n,a,l,i){var o=0;if(a=t,typeof t==="function")Wr(t)&&(o=1);else if(typeof t==="string")o=qb(t,n,ne.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Qs:return t=Dt(31,n,e,l),t.elementType=Qs,t.lanes=i,t;case Bn:return fn(n.children,l,i,e);case gd:o=8,l|=24;break;case Bs:return t=Dt(12,n,e,l|2),t.elementType=Bs,t.lanes=i,t;case Gs:return t=Dt(13,n,e,l),t.elementType=Gs,t.lanes=i,t;case qs:return t=Dt(19,n,e,l),t.elementType=qs,t.lanes=i,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case pe:o=10;break t;case vd:o=9;break t;case Nr:o=11;break t;case Ur:o=14;break t;case Re:o=16,a=null;break t}o=29,n=Error(g(130,t===null?"null":typeof t,"")),a=null}return e=Dt(o,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function fn(t,e,n,a){return t=Dt(7,t,a,e),t.lanes=n,t}function bs(t,e,n){return t=Dt(6,t,null,e),t.lanes=n,t}function ep(t){var e=Dt(18,null,null,0);return e.stateNode=t,e}function gs(t,e,n){return e=Dt(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var hf=new WeakMap;function qt(t,e){if(typeof t==="object"&&t!==null){var n=hf.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:Jc(e)},hf.set(t,e),e}return{value:t,source:e,stack:Jc(e)}}var Jn=[],Wn=0,Yi=null,pl=0,jt=[],Bt=0,Ze=null,Pt=1,te="";function fe(t,e){Jn[Wn++]=pl,Jn[Wn++]=Yi,Yi=t,pl=e}function np(t,e,n){jt[Bt++]=Pt,jt[Bt++]=te,jt[Bt++]=Ze,Ze=t;var a=Pt;t=te;var l=32-_t(a)-1;a&=~(1<<l),n+=1;var i=32-_t(e)+l;if(30<i){var o=l-l%5;i=(a&(1<<o)-1).toString(32),a>>=o,l-=o,Pt=1<<32-_t(e)+l|n<<l|a,te=i+t}else Pt=1<<i|n<<l|a,te=t}function Fr(t){t.return!==null&&(fe(t,1),np(t,1,0))}function $r(t){for(;t===Yi;)Yi=Jn[--Wn],Jn[Wn]=null,pl=Jn[--Wn],Jn[Wn]=null;for(;t===Ze;)Ze=jt[--Bt],jt[Bt]=null,te=jt[--Bt],jt[Bt]=null,Pt=jt[--Bt],jt[Bt]=null}function ap(t,e){jt[Bt++]=Pt,jt[Bt++]=te,jt[Bt++]=Ze,Pt=e.id,te=e.overflow,Ze=t}var ft=null,Y=null,L=!1,qe=null,Qt=!1,nr=Error(g(519));function Je(t){var e=Error(g(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw hl(qt(e,t)),nr}function yf(t){var{stateNode:e,type:n,memoizedProps:a}=t;switch(e[ct]=t,e[Et]=a,n){case"dialog":z("cancel",e),z("close",e);break;case"iframe":case"object":case"embed":z("load",e);break;case"video":case"audio":for(n=0;n<gl.length;n++)z(gl[n],e);break;case"source":z("error",e);break;case"img":case"image":case"link":z("error",e),z("load",e);break;case"details":z("toggle",e);break;case"input":z("invalid",e),Ld(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":z("invalid",e);break;case"textarea":z("invalid",e),kd(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||Uh(e.textContent,n)?(a.popover!=null&&(z("beforetoggle",e),z("toggle",e)),a.onScroll!=null&&z("scroll",e),a.onScrollEnd!=null&&z("scrollend",e),a.onClick!=null&&(e.onclick=he),e=!0):e=!1,e||Je(t,!0)}function mf(t){for(ft=t.return;ft;)switch(ft.tag){case 5:case 31:case 13:Qt=!1;return;case 27:case 3:Qt=!0;return;default:ft=ft.return}}function Hn(t){if(t!==ft)return!1;if(!L)return mf(t),L=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Rr(t.type,t.memoizedProps);n=!n}if(n&&Y&&Je(t),mf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(g(317));Y=nd(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(g(317));Y=nd(t)}else e===27?(e=Y,Ie(t.type)?(t=Lr,Lr=null,Y=t):Y=e):Y=ft?Xt(t.stateNode.nextSibling):null;return!0}function bn(){Y=ft=null,L=!1}function vs(){var t=qe;return t!==null&&(At===null?At=t:At.push.apply(At,t),qe=null),t}function hl(t){qe===null?qe=[t]:qe.push(t)}var ar=ae(null),Mn=null,ye=null;function Ce(t,e,n){q(ar,e._currentValue),e._currentValue=n}function be(t){t._currentValue=ar.current,st(ar)}function lr(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function ir(t,e,n,a){var l=t.child;l!==null&&(l.return=t);for(;l!==null;){var i=l.dependencies;if(i!==null){var o=l.child;i=i.firstContext;t:for(;i!==null;){var s=i;i=l;for(var r=0;r<e.length;r++)if(s.context===e[r]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),lr(i.return,n,t),a||(o=null);break t}i=s.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(g(341));o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),lr(o,n,t),o=null}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function ma(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(g(387));if(o=o.memoizedProps,o!==null){var s=l.type;Lt(l.pendingProps.value,o.value)||(t!==null?t.push(s):t=[s])}}else if(l===Ni.current){if(o=l.alternate,o===null)throw Error(g(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(xl):t=[xl])}l=l.return}t!==null&&ir(e,t,n,a),e.flags|=262144}function Vi(t){for(t=t.firstContext;t!==null;){if(!Lt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function gn(t){Mn=t,ye=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function dt(t){return lp(Mn,t)}function di(t,e){return Mn===null&&gn(t),lp(t,e)}function lp(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},ye===null){if(t===null)throw Error(g(308));ye=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ye=ye.next=e;return n}var Nm=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},Um=nn,jm=en,et={$$typeof:pe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ir(){return{controller:new Nm,data:new Map,refCount:0}}function Rl(t){t.refCount--,t.refCount===0&&Um(jm,function(){t.controller.abort()})}var Pa=null,or=0,sa=0,ta=null;function Bm(t,e){if(Pa===null){var n=Pa=[];or=0,sa=Tu(),ta={status:"pending",value:void 0,then:function(a){n.push(a)}}}return or++,e.then(bf,bf),e}function bf(){if(--or===0&&Pa!==null){ta!==null&&(ta.status="fulfilled");var t=Pa;Pa=null,sa=0,ta=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Gm(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){a.status="rejected",a.reason=l;for(l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var gf=E.S;E.S=function(t,e){yh=zt(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&Bm(t,e),gf!==null&&gf(t,e)};var dn=ae(null);function Pr(){var t=dn.current;return t!==null?t:G.pooledCache}function Mi(t,e){e===null?q(dn,dn.current):q(dn,e.pool)}function ip(){var t=Pr();return t===null?null:{parent:et._currentValue,pool:t}}var ba=Error(g(460)),tu=Error(g(474)),vo=Error(g(542)),Xi={then:function(){}};function vf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function op(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(he,he),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Sf(t),t;default:if(typeof e.status==="string")e.then(he,he);else{if(t=G,t!==null&&100<t.shellSuspendCounter)throw Error(g(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Sf(t),t}throw pn=e,ba}}function rn(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw pn=n,ba;throw n}}var pn=null;function xf(){if(pn===null)throw Error(g(459));var t=pn;return pn=null,t}function Sf(t){if(t===ba||t===vo)throw Error(g(483))}var ea=null,yl=0;function pi(t){var e=yl;return yl+=1,ea===null&&(ea=[]),op(ea,t,e)}function Ua(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function hi(t,e){if(e.$$typeof===My)throw Error(g(525));throw t=Object.prototype.toString.call(e),Error(g(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function sp(t){function e(f,u){if(t){var d=f.deletions;d===null?(f.deletions=[u],f.flags|=16):d.push(u)}}function n(f,u){if(!t)return null;for(;u!==null;)e(f,u),u=u.sibling;return null}function a(f){for(var u=new Map;f!==null;)f.key!==null?u.set(f.key,f):u.set(f.index,f),f=f.sibling;return u}function l(f,u){return f=me(f,u),f.index=0,f.sibling=null,f}function i(f,u,d){if(f.index=d,!t)return f.flags|=1048576,u;if(d=f.alternate,d!==null)return d=d.index,d<u?(f.flags|=67108866,u):d;return f.flags|=67108866,u}function o(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function s(f,u,d,b){if(u===null||u.tag!==6)return u=bs(d,f.mode,b),u.return=f,u;return u=l(u,d),u.return=f,u}function r(f,u,d,b){var S=d.type;if(S===Bn)return y(f,u,d.props.children,b,d.key);if(u!==null&&(u.elementType===S||typeof S==="object"&&S!==null&&S.$$typeof===Re&&rn(S)===u.type))return u=l(u,d.props),Ua(u,d),u.return=f,u;return u=wi(d.type,d.key,d.props,null,f.mode,b),Ua(u,d),u.return=f,u}function c(f,u,d,b){if(u===null||u.tag!==4||u.stateNode.containerInfo!==d.containerInfo||u.stateNode.implementation!==d.implementation)return u=gs(d,f.mode,b),u.return=f,u;return u=l(u,d.children||[]),u.return=f,u}function y(f,u,d,b,S){if(u===null||u.tag!==7)return u=fn(d,f.mode,b,S),u.return=f,u;return u=l(u,d),u.return=f,u}function m(f,u,d){if(typeof u==="string"&&u!==""||typeof u==="number"||typeof u==="bigint")return u=bs(""+u,f.mode,d),u.return=f,u;if(typeof u==="object"&&u!==null){switch(u.$$typeof){case oi:return d=wi(u.type,u.key,u.props,null,f.mode,d),Ua(d,u),d.return=f,d;case qa:return u=gs(u,f.mode,d),u.return=f,u;case Re:return u=rn(u),m(f,u,d)}if(Qa(u)||ka(u))return u=fn(u,f.mode,d,null),u.return=f,u;if(typeof u.then==="function")return m(f,pi(u),d);if(u.$$typeof===pe)return m(f,di(f,u),d);hi(f,u)}return null}function p(f,u,d,b){var S=u!==null?u.key:null;if(typeof d==="string"&&d!==""||typeof d==="number"||typeof d==="bigint")return S!==null?null:s(f,u,""+d,b);if(typeof d==="object"&&d!==null){switch(d.$$typeof){case oi:return d.key===S?r(f,u,d,b):null;case qa:return d.key===S?c(f,u,d,b):null;case Re:return d=rn(d),p(f,u,d,b)}if(Qa(d)||ka(d))return S!==null?null:y(f,u,d,b,null);if(typeof d.then==="function")return p(f,u,pi(d),b);if(d.$$typeof===pe)return p(f,u,di(f,d),b);hi(f,d)}return null}function h(f,u,d,b,S){if(typeof b==="string"&&b!==""||typeof b==="number"||typeof b==="bigint")return f=f.get(d)||null,s(u,f,""+b,S);if(typeof b==="object"&&b!==null){switch(b.$$typeof){case oi:return f=f.get(b.key===null?d:b.key)||null,r(u,f,b,S);case qa:return f=f.get(b.key===null?d:b.key)||null,c(u,f,b,S);case Re:return b=rn(b),h(f,u,d,b,S)}if(Qa(b)||ka(b))return f=f.get(d)||null,y(u,f,b,S,null);if(typeof b.then==="function")return h(f,u,d,pi(b),S);if(b.$$typeof===pe)return h(f,u,d,di(u,b),S);hi(u,b)}return null}function v(f,u,d,b){for(var S=null,O=null,A=u,M=u=0,T=null;A!==null&&M<d.length;M++){A.index>M?(T=A,A=null):T=A.sibling;var R=p(f,A,d[M],b);if(R===null){A===null&&(A=T);break}t&&A&&R.alternate===null&&e(f,A),u=i(R,u,M),O===null?S=R:O.sibling=R,O=R,A=T}if(M===d.length)return n(f,A),L&&fe(f,M),S;if(A===null){for(;M<d.length;M++)A=m(f,d[M],b),A!==null&&(u=i(A,u,M),O===null?S=A:O.sibling=A,O=A);return L&&fe(f,M),S}for(A=a(A);M<d.length;M++)T=h(A,f,M,d[M],b),T!==null&&(t&&T.alternate!==null&&A.delete(T.key===null?M:T.key),u=i(T,u,M),O===null?S=T:O.sibling=T,O=T);return t&&A.forEach(function(X){return e(f,X)}),L&&fe(f,M),S}function x(f,u,d,b){if(d==null)throw Error(g(151));for(var S=null,O=null,A=u,M=u=0,T=null,R=d.next();A!==null&&!R.done;M++,R=d.next()){A.index>M?(T=A,A=null):T=A.sibling;var X=p(f,A,R.value,b);if(X===null){A===null&&(A=T);break}t&&A&&X.alternate===null&&e(f,A),u=i(X,u,M),O===null?S=X:O.sibling=X,O=X,A=T}if(R.done)return n(f,A),L&&fe(f,M),S;if(A===null){for(;!R.done;M++,R=d.next())R=m(f,R.value,b),R!==null&&(u=i(R,u,M),O===null?S=R:O.sibling=R,O=R);return L&&fe(f,M),S}for(A=a(A);!R.done;M++,R=d.next())R=h(A,f,M,R.value,b),R!==null&&(t&&R.alternate!==null&&A.delete(R.key===null?M:R.key),u=i(R,u,M),O===null?S=R:O.sibling=R,O=R);return t&&A.forEach(function(kl){return e(f,kl)}),L&&fe(f,M),S}function w(f,u,d,b){if(typeof d==="object"&&d!==null&&d.type===Bn&&d.key===null&&(d=d.props.children),typeof d==="object"&&d!==null){switch(d.$$typeof){case oi:t:{for(var S=d.key;u!==null;){if(u.key===S){if(S=d.type,S===Bn){if(u.tag===7){n(f,u.sibling),b=l(u,d.props.children),b.return=f,f=b;break t}}else if(u.elementType===S||typeof S==="object"&&S!==null&&S.$$typeof===Re&&rn(S)===u.type){n(f,u.sibling),b=l(u,d.props),Ua(b,d),b.return=f,f=b;break t}n(f,u);break}else e(f,u);u=u.sibling}d.type===Bn?(b=fn(d.props.children,f.mode,b,d.key),b.return=f,f=b):(b=wi(d.type,d.key,d.props,null,f.mode,b),Ua(b,d),b.return=f,f=b)}return o(f);case qa:t:{for(S=d.key;u!==null;){if(u.key===S)if(u.tag===4&&u.stateNode.containerInfo===d.containerInfo&&u.stateNode.implementation===d.implementation){n(f,u.sibling),b=l(u,d.children||[]),b.return=f,f=b;break t}else{n(f,u);break}else e(f,u);u=u.sibling}b=gs(d,f.mode,b),b.return=f,f=b}return o(f);case Re:return d=rn(d),w(f,u,d,b)}if(Qa(d))return v(f,u,d,b);if(ka(d)){if(S=ka(d),typeof S!=="function")throw Error(g(150));return d=S.call(d),x(f,u,d,b)}if(typeof d.then==="function")return w(f,u,pi(d),b);if(d.$$typeof===pe)return w(f,u,di(f,d),b);hi(f,d)}return typeof d==="string"&&d!==""||typeof d==="number"||typeof d==="bigint"?(d=""+d,u!==null&&u.tag===6?(n(f,u.sibling),b=l(u,d),b.return=f,f=b):(n(f,u),b=bs(d,f.mode,b),b.return=f,f=b),o(f)):n(f,u)}return function(f,u,d,b){try{yl=0;var S=w(f,u,d,b);return ea=null,S}catch(A){if(A===ba||A===vo)throw A;var O=Dt(29,A,null,f.mode);return O.lanes=b,O.return=f,O}finally{}}}var vn=sp(!0),rp=sp(!1),ze=!1;function eu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sr(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function hn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function yn(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(H&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Qi(t),Pd(t,null,n),e}return go(t,a,e,n),Qi(t)}function tl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}function xs(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var rr=!1;function el(){if(rr){var t=ta;if(t!==null)throw t}}function nl(t,e,n,a){rr=!1;var l=t.updateQueue;ze=!1;var{firstBaseUpdate:i,lastBaseUpdate:o}=l,s=l.shared.pending;if(s!==null){l.shared.pending=null;var r=s,c=r.next;r.next=null,o===null?i=c:o.next=c,o=r;var y=t.alternate;y!==null&&(y=y.updateQueue,s=y.lastBaseUpdate,s!==o&&(s===null?y.firstBaseUpdate=c:s.next=c,y.lastBaseUpdate=r))}if(i!==null){var m=l.baseState;o=0,y=c=r=null,s=i;do{var p=s.lane&-536870913,h=p!==s.lane;if(h?(_&p)===p:(a&p)===p){p!==0&&p===sa&&(rr=!0),y!==null&&(y=y.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});t:{var v=t,x=s;p=e;var w=n;switch(x.tag){case 1:if(v=x.payload,typeof v==="function"){m=v.call(w,m,p);break t}m=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,p=typeof v==="function"?v.call(w,m,p):v,p===null||p===void 0)break t;m=V({},m,p);break t;case 2:ze=!0}}p=s.callback,p!==null&&(t.flags|=64,h&&(t.flags|=8192),h=l.callbacks,h===null?l.callbacks=[p]:h.push(p))}else h={lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},y===null?(c=y=h,r=m):y=y.next=h,o|=p;if(s=s.next,s===null)if(s=l.shared.pending,s===null)break;else h=s,s=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}while(1);y===null&&(r=m),l.baseState=r,l.firstBaseUpdate=c,l.lastBaseUpdate=y,i===null&&(l.shared.lanes=0),Fe|=o,t.lanes=o,t.memoizedState=m}}function up(t,e){if(typeof t!=="function")throw Error(g(191,t));t.call(e)}function cp(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)up(n[t],e)}var ra=ae(null),Ki=ae(0);function Af(t,e){t=Te,q(Ki,t),q(ra,e),Te=t|e.baseLanes}function ur(){q(Ki,Te),q(ra,ra.current)}function nu(){Te=Ki.current,st(ra),st(Ki)}var Ht=ae(null),Yt=null;function _e(t){var e=t.alternate;q(W,W.current&1),q(Ht,t),Yt===null&&(e===null||ra.current!==null?Yt=t:e.memoizedState!==null&&(Yt=t))}function cr(t){q(W,W.current),q(Ht,t),Yt===null&&(Yt=t)}function fp(t){t.tag===22?(q(W,W.current),q(Ht,t),Yt===null&&(Yt=t)):Le(t)}function Le(){q(W,W.current),q(Ht,Ht.current)}function Ot(t){st(Ht),Yt===t&&(Yt=null),st(W)}var W=ae(0);function Zi(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cr(n)||_r(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xe=0,D=null,B=null,P=null,Ji=!1,na=!1,xn=!1,Wi=0,ml=0,aa=null,qm=0;function Z(){throw Error(g(321))}function au(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Lt(t[n],e[n]))return!1;return!0}function lu(t,e,n,a,l,i){return xe=i,D=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,E.H=t===null||t.memoizedState===null?Qp:yu,xn=!1,i=n(a,l),xn=!1,na&&(i=pp(e,n,a,l)),dp(t),i}function dp(t){E.H=bl;var e=B!==null&&B.next!==null;if(xe=0,P=B=D=null,Ji=!1,ml=0,aa=null,e)throw Error(g(300));t===null||nt||(t=t.dependencies,t!==null&&Vi(t)&&(nt=!0))}function pp(t,e,n,a){D=t;var l=0;do{if(na&&(aa=null),ml=0,na=!1,25<=l)throw Error(g(301));if(l+=1,P=B=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}E.H=Yp,i=e(n,a)}while(na);return i}function Qm(){var t=E.H,e=t.useState()[0];return e=typeof e.then==="function"?zl(e):e,t=t.useState()[0],(B!==null?B.memoizedState:null)!==t&&(D.flags|=1024),e}function iu(){var t=Wi!==0;return Wi=0,t}function ou(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function su(t){if(Ji){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ji=!1}xe=0,P=B=D=null,na=!1,ml=Wi=0,aa=null}function mt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return P===null?D.memoizedState=P=t:P=P.next=t,P}function F(){if(B===null){var t=D.alternate;t=t!==null?t.memoizedState:null}else t=B.next;var e=P===null?D.memoizedState:P.next;if(e!==null)P=e,B=t;else{if(t===null){if(D.alternate===null)throw Error(g(467));throw Error(g(310))}B=t,t={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},P===null?D.memoizedState=P=t:P=P.next=t}return P}function xo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zl(t){var e=ml;return ml+=1,aa===null&&(aa=[]),t=op(aa,t,e),e=D,(P===null?e.memoizedState:P.next)===null&&(e=e.alternate,E.H=e===null||e.memoizedState===null?Qp:yu),t}function So(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return zl(t);if(t.$$typeof===pe)return dt(t)}throw Error(g(438,String(t)))}function ru(t){var e=null,n=D.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=D.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=xo(),D.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=Oy;return e.index++,n}function Se(t,e){return typeof e==="function"?e(t):e}function Oi(t){var e=F();return uu(e,B,t)}function uu(t,e,n){var a=t.queue;if(a===null)throw Error(g(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var s=o=null,r=null,c=e,y=!1;do{var m=c.lane&-536870913;if(m!==c.lane?(_&m)===m:(xe&m)===m){var p=c.revertLane;if(p===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),m===sa&&(y=!0);else if((xe&p)===p){c=c.next,p===sa&&(y=!0);continue}else m={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},r===null?(s=r=m,o=i):r=r.next=m,D.lanes|=p,Fe|=p;m=c.action,xn&&n(i,m),i=c.hasEagerState?c.eagerState:n(i,m)}else p={lane:m,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},r===null?(s=r=p,o=i):r=r.next=p,D.lanes|=m,Fe|=m;c=c.next}while(c!==null&&c!==e);if(r===null?o=i:r.next=s,!Lt(i,t.memoizedState)&&(nt=!0,y&&(n=ta,n!==null)))throw n;t.memoizedState=i,t.baseState=o,t.baseQueue=r,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function Ss(t){var e=F(),n=e.queue;if(n===null)throw Error(g(311));n.lastRenderedReducer=t;var{dispatch:a,pending:l}=n,i=e.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=t(i,o.action),o=o.next;while(o!==l);Lt(i,e.memoizedState)||(nt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function hp(t,e,n){var a=D,l=F(),i=L;if(i){if(n===void 0)throw Error(g(407));n=n()}else n=e();var o=!Lt((B||l).memoizedState,n);if(o&&(l.memoizedState=n,nt=!0),l=l.queue,cu(bp.bind(null,a,l,t),[t]),l.getSnapshot!==e||o||P!==null&&P.memoizedState.tag&1){if(a.flags|=2048,ua(9,{destroy:void 0},mp.bind(null,a,l,n,e),null),G===null)throw Error(g(349));i||(xe&127)!==0||yp(a,e,n)}return n}function yp(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=D.updateQueue,e===null?(e=xo(),D.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function mp(t,e,n,a){e.value=n,e.getSnapshot=a,gp(e)&&vp(t)}function bp(t,e,n){return n(function(){gp(e)&&vp(t)})}function gp(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Lt(t,n)}catch(a){return!0}}function vp(t){var e=wn(t,2);e!==null&&Tt(e,t,2)}function fr(t){var e=mt();if(typeof t==="function"){var n=t;if(t=n(),xn){ke(!0);try{n()}finally{ke(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:t},e}function xp(t,e,n,a){return t.baseState=n,uu(t,B,typeof a==="function"?a:Se)}function Ym(t,e,n,a,l){if(To(t))throw Error(g(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};E.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,Sp(e,i)):(i.next=n.next,e.pending=n.next=i)}}function Sp(t,e){var{action:n,payload:a}=e,l=t.state;if(e.isTransition){var i=E.T,o={};E.T=o;try{var s=n(l,a),r=E.S;r!==null&&r(o,s),Tf(t,e,s)}catch(c){dr(t,e,c)}finally{i!==null&&o.types!==null&&(i.types=o.types),E.T=i}}else try{i=n(l,a),Tf(t,e,i)}catch(c){dr(t,e,c)}}function Tf(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(a){Ef(t,e,a)},function(a){return dr(t,e,a)}):Ef(t,e,n)}function Ef(t,e,n){e.status="fulfilled",e.value=n,Ap(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Sp(t,n)))}function dr(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,Ap(e),e=e.next;while(e!==a)}t.action=null}function Ap(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Tp(t,e){return e}function wf(t,e){if(L){var n=G.formState;if(n!==null){t:{var a=D;if(L){if(Y){e:{var l=Y;for(var i=Qt;l.nodeType!==8;){if(!i){l=null;break e}if(l=Xt(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Y=Xt(l.nextSibling),a=l.data==="F!";break t}}Je(a)}a=!1}a&&(e=n[0])}}return n=mt(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tp,lastRenderedState:e},n.queue=a,n=Bp.bind(null,D,a),a.dispatch=n,a=fr(!1),i=hu.bind(null,D,!1,a.queue),a=mt(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=Ym.bind(null,D,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function Mf(t){var e=F();return Ep(e,B,t)}function Ep(t,e,n){if(e=uu(t,e,Tp)[0],t=Oi(Se)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var a=zl(e)}catch(o){if(o===ba)throw vo;throw o}else a=e;e=F();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(D.flags|=2048,ua(9,{destroy:void 0},Vm.bind(null,l,n),null)),[a,i,t]}function Vm(t,e){t.action=e}function Of(t){var e=F(),n=B;if(n!==null)return Ep(e,n,t);F(),e=e.memoizedState,n=F();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function ua(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=D.updateQueue,e===null&&(e=xo(),D.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function wp(){return F().memoizedState}function Di(t,e,n,a){var l=mt();D.flags|=t,l.memoizedState=ua(1|e,{destroy:void 0},n,a===void 0?null:a)}function Ao(t,e,n,a){var l=F();a=a===void 0?null:a;var i=l.memoizedState.inst;B!==null&&a!==null&&au(a,B.memoizedState.deps)?l.memoizedState=ua(e,i,n,a):(D.flags|=t,l.memoizedState=ua(1|e,i,n,a))}function Df(t,e){Di(8390656,8,t,e)}function cu(t,e){Ao(2048,8,t,e)}function Xm(t){D.flags|=4;var e=D.updateQueue;if(e===null)e=xo(),D.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Mp(t){var e=F().memoizedState;return Xm({ref:e,nextImpl:t}),function(){if((H&2)!==0)throw Error(g(440));return e.impl.apply(void 0,arguments)}}function Op(t,e){return Ao(4,2,t,e)}function Dp(t,e){return Ao(4,4,t,e)}function Rp(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function zp(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Ao(4,4,Rp.bind(null,e,t),n)}function fu(){}function Cp(t,e){var n=F();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&au(e,a[1]))return a[0];return n.memoizedState=[t,e],t}function _p(t,e){var n=F();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&au(e,a[1]))return a[0];if(a=t(),xn){ke(!0);try{t()}finally{ke(!1)}}return n.memoizedState=[a,e],a}function du(t,e,n){if(n===void 0||(xe&1073741824)!==0&&(_&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=bh(),D.lanes|=t,Fe|=t,n}function Lp(t,e,n,a){if(Lt(n,e))return n;if(ra.current!==null)return t=du(t,n,a),Lt(t,e)||(nt=!0),t;if((xe&42)===0||(xe&1073741824)!==0&&(_&261930)===0)return nt=!0,t.memoizedState=n;return t=bh(),D.lanes|=t,Fe|=t,e}function Hp(t,e,n,a,l){var i=k.p;k.p=i!==0&&8>i?i:8;var o=E.T,s={};E.T=s,hu(t,!1,e,n);try{var r=l(),c=E.S;if(c!==null&&c(s,r),r!==null&&typeof r==="object"&&typeof r.then==="function"){var y=Gm(r,a);al(t,e,y,Vt(t))}else al(t,e,a,Vt(t))}catch(m){al(t,e,{then:function(){},status:"rejected",reason:m},Vt())}finally{k.p=i,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function Km(){}function pr(t,e,n,a){if(t.tag!==5)throw Error(g(476));var l=kp(t).queue;Hp(t,l,e,cn,n===null?Km:function(){return Np(t),n(a)})}function kp(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:cn,baseState:cn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:cn},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Np(t){var e=kp(t);e.next===null&&(e=t.alternate.memoizedState),al(t,e.next.queue,{},Vt())}function pu(){return dt(xl)}function Up(){return F().memoizedState}function jp(){return F().memoizedState}function Zm(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Vt();t=hn(n);var a=yn(e,t,n);a!==null&&(Tt(a,e,n),tl(a,e,n)),e={cache:Ir()},t.payload=e;return}e=e.return}}function Jm(t,e,n){var a=Vt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},To(t)?Gp(e,n):(n=Jr(t,e,n,a),n!==null&&(Tt(n,t,a),qp(n,e,a)))}function Bp(t,e,n){var a=Vt();al(t,e,n,a)}function al(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(To(t))Gp(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,Lt(s,o))return go(t,e,l,0),G===null&&bo(),!1}catch(r){}finally{}if(n=Jr(t,e,l,a),n!==null)return Tt(n,t,a),qp(n,e,a),!0}return!1}function hu(t,e,n,a){if(a={lane:2,revertLane:Tu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},To(t)){if(e)throw Error(g(479))}else e=Jr(t,n,a,2),e!==null&&Tt(e,t,2)}function To(t){var e=t.alternate;return t===D||e!==null&&e===D}function Gp(t,e){na=Ji=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function qp(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}var bl={readContext:dt,use:So,useCallback:Z,useContext:Z,useEffect:Z,useImperativeHandle:Z,useLayoutEffect:Z,useInsertionEffect:Z,useMemo:Z,useReducer:Z,useRef:Z,useState:Z,useDebugValue:Z,useDeferredValue:Z,useTransition:Z,useSyncExternalStore:Z,useId:Z,useHostTransitionStatus:Z,useFormState:Z,useActionState:Z,useOptimistic:Z,useMemoCache:Z,useCacheRefresh:Z};bl.useEffectEvent=Z;var Qp={readContext:dt,use:So,useCallback:function(t,e){return mt().memoizedState=[t,e===void 0?null:e],t},useContext:dt,useEffect:Df,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Di(4194308,4,Rp.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Di(4194308,4,t,e)},useInsertionEffect:function(t,e){Di(4,2,t,e)},useMemo:function(t,e){var n=mt();e=e===void 0?null:e;var a=t();if(xn){ke(!0);try{t()}finally{ke(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=mt();if(n!==void 0){var l=n(e);if(xn){ke(!0);try{n(e)}finally{ke(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=Jm.bind(null,D,t),[a.memoizedState,t]},useRef:function(t){var e=mt();return t={current:t},e.memoizedState=t},useState:function(t){t=fr(t);var e=t.queue,n=Bp.bind(null,D,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:fu,useDeferredValue:function(t,e){var n=mt();return du(n,t,e)},useTransition:function(){var t=fr(!1);return t=Hp.bind(null,D,t.queue,!0,!1),mt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=D,l=mt();if(L){if(n===void 0)throw Error(g(407));n=n()}else{if(n=e(),G===null)throw Error(g(349));(_&127)!==0||yp(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,Df(bp.bind(null,a,i,t),[t]),a.flags|=2048,ua(9,{destroy:void 0},mp.bind(null,a,i,n,e),null),n},useId:function(){var t=mt(),e=G.identifierPrefix;if(L){var n=te,a=Pt;n=(a&~(1<<32-_t(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Wi++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=qm++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:pu,useFormState:wf,useActionState:wf,useOptimistic:function(t){var e=mt();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=hu.bind(null,D,!0,n),n.dispatch=e,[t,e]},useMemoCache:ru,useCacheRefresh:function(){return mt().memoizedState=Zm.bind(null,D)},useEffectEvent:function(t){var e=mt(),n={impl:t};return e.memoizedState=n,function(){if((H&2)!==0)throw Error(g(440));return n.impl.apply(void 0,arguments)}}},yu={readContext:dt,use:So,useCallback:Cp,useContext:dt,useEffect:cu,useImperativeHandle:zp,useInsertionEffect:Op,useLayoutEffect:Dp,useMemo:_p,useReducer:Oi,useRef:wp,useState:function(){return Oi(Se)},useDebugValue:fu,useDeferredValue:function(t,e){var n=F();return Lp(n,B.memoizedState,t,e)},useTransition:function(){var t=Oi(Se)[0],e=F().memoizedState;return[typeof t==="boolean"?t:zl(t),e]},useSyncExternalStore:hp,useId:Up,useHostTransitionStatus:pu,useFormState:Mf,useActionState:Mf,useOptimistic:function(t,e){var n=F();return xp(n,B,t,e)},useMemoCache:ru,useCacheRefresh:jp};yu.useEffectEvent=Mp;var Yp={readContext:dt,use:So,useCallback:Cp,useContext:dt,useEffect:cu,useImperativeHandle:zp,useInsertionEffect:Op,useLayoutEffect:Dp,useMemo:_p,useReducer:Ss,useRef:wp,useState:function(){return Ss(Se)},useDebugValue:fu,useDeferredValue:function(t,e){var n=F();return B===null?du(n,t,e):Lp(n,B.memoizedState,t,e)},useTransition:function(){var t=Ss(Se)[0],e=F().memoizedState;return[typeof t==="boolean"?t:zl(t),e]},useSyncExternalStore:hp,useId:Up,useHostTransitionStatus:pu,useFormState:Of,useActionState:Of,useOptimistic:function(t,e){var n=F();if(B!==null)return xp(n,B,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:ru,useCacheRefresh:jp};Yp.useEffectEvent=Mp;function As(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n===null||n===void 0?e:V({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var hr={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=Vt(),l=hn(a);l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=yn(t,l,a),e!==null&&(Tt(e,t,a),tl(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=Vt(),l=hn(a);l.tag=1,l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=yn(t,l,a),e!==null&&(Tt(e,t,a),tl(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vt(),a=hn(n);a.tag=2,e!==void 0&&e!==null&&(a.callback=e),e=yn(t,a,n),e!==null&&(Tt(e,t,n),tl(e,t,n))}};function Rf(t,e,n,a,l,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(a,i,o):e.prototype&&e.prototype.isPureReactComponent?!dl(n,a)||!dl(l,i):!0}function zf(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&hr.enqueueReplaceState(e,e.state,null)}function Sn(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=V({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function Wm(t){qi(t)}function Fm(t){console.error(t)}function $m(t){qi(t)}function Fi(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Cf(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function yr(t,e,n){return n=hn(n),n.tag=3,n.payload={element:null},n.callback=function(){Fi(t,e)},n}function Vp(t){return t=hn(t),t.tag=3,t}function Xp(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l==="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){Cf(e,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==="function"&&(t.callback=function(){Cf(e,n,a),typeof l!=="function"&&(Qe===null?Qe=new Set([this]):Qe.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function Im(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a==="object"&&typeof a.then==="function"){if(e=n.alternate,e!==null&&ma(e,n,l,!0),n=Ht.current,n!==null){switch(n.tag){case 31:case 13:return Yt===null?eo():n.alternate===null&&J===0&&(J=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===Xi?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),Ls(t,a,l)),!1;case 22:return n.flags|=65536,a===Xi?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),Ls(t,a,l)),!1}throw Error(g(435,n.tag))}return Ls(t,a,l),eo(),!1}if(L)return e=Ht.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==nr&&(t=Error(g(422),{cause:a}),hl(qt(t,n)))):(a!==nr&&(e=Error(g(423),{cause:a}),hl(qt(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=qt(a,n),l=yr(t.stateNode,a,l),xs(t,l),J!==4&&(J=2)),!1;var i=Error(g(520),{cause:a});if(i=qt(i,n),ol===null?ol=[i]:ol.push(i),J!==4&&(J=2),e===null)return!0;a=qt(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=yr(n.stateNode,a,t),xs(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||i!==null&&typeof i.componentDidCatch==="function"&&(Qe===null||!Qe.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Vp(l),Xp(l,t,n,a),xs(n,l),!1}n=n.return}while(n!==null);return!1}var mu=Error(g(461)),nt=!1;function ut(t,e,n,a){e.child=t===null?rp(e,null,n,a):vn(e,t.child,n,a)}function _f(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var o={};for(var s in a)s!=="ref"&&(o[s]=a[s])}else o=a;if(gn(e),a=lu(t,e,n,o,i,l),s=iu(),t!==null&&!nt)return ou(t,e,l),Ae(t,e,l);return L&&s&&Fr(e),e.flags|=1,ut(t,e,a,l),e.child}function Lf(t,e,n,a,l){if(t===null){var i=n.type;if(typeof i==="function"&&!Wr(i)&&i.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=i,Kp(t,e,i,a,l);return t=wi(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t}if(i=t.child,!bu(t,l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:dl,n(o,a)&&t.ref===e.ref)return Ae(t,e,l)}return e.flags|=1,t=me(i,a),t.ref=e.ref,t.return=e,e.child=t}function Kp(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(dl(i,a)&&t.ref===e.ref)if(nt=!1,e.pendingProps=a=i,bu(t,l))(t.flags&131072)!==0&&(nt=!0);else return e.lanes=t.lanes,Ae(t,e,l)}return mr(t,e,n,a,l)}function Zp(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){a=e.child=t.child;for(l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return Hf(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Mi(e,i!==null?i.cachePool:null),i!==null?Af(e,i):ur(),fp(e);else return a=e.lanes=536870912,Hf(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Mi(e,i.cachePool),Af(e,i),Le(e),e.memoizedState=null):(t!==null&&Mi(e,null),ur(),Le(e));return ut(t,e,l,n),e.child}function Ka(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Hf(t,e,n,a,l){var i=Pr();return i=i===null?null:{parent:et._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&Mi(e,null),ur(),fp(e),t!==null&&ma(t,e,a,!0),e.childLanes=l,null}function Ri(t,e){return e=$i({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function kf(t,e,n){return vn(e,t.child,null,n),t=Ri(e,e.pendingProps),t.flags|=2,Ot(e),e.memoizedState=null,t}function Pm(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(L){if(a.mode==="hidden")return t=Ri(e,a),e.lanes=536870912,Ka(null,t);if(cr(e),(t=Y)?(t=Gh(t,Qt),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ze!==null?{id:Pt,overflow:te}:null,retryLane:536870912,hydrationErrors:null},n=ep(t),n.return=e,e.child=n,ft=e,Y=null)):t=null,t===null)throw Je(e);return e.lanes=536870912,null}return Ri(e,a)}var i=t.memoizedState;if(i!==null){var o=i.dehydrated;if(cr(e),l)if(e.flags&256)e.flags&=-257,e=kf(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(g(558));else if(nt||ma(t,e,n,!1),l=(n&t.childLanes)!==0,nt||l){if(a=G,a!==null&&(o=Md(a,n),o!==0&&o!==i.retryLane))throw i.retryLane=o,wn(t,o),Tt(a,t,o),mu;eo(),e=kf(t,e,n)}else t=i.treeContext,Y=Xt(o.nextSibling),ft=e,L=!0,qe=null,Qt=!1,t!==null&&ap(e,t),e=Ri(e,a),e.flags|=4096;return e}return t=me(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function zi(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(g(284));if(t===null||t.ref!==n)e.flags|=4194816}}function mr(t,e,n,a,l){if(gn(e),n=lu(t,e,n,a,void 0,l),a=iu(),t!==null&&!nt)return ou(t,e,l),Ae(t,e,l);return L&&a&&Fr(e),e.flags|=1,ut(t,e,n,l),e.child}function Nf(t,e,n,a,l,i){if(gn(e),e.updateQueue=null,n=pp(e,a,n,l),dp(t),a=iu(),t!==null&&!nt)return ou(t,e,i),Ae(t,e,i);return L&&a&&Fr(e),e.flags|=1,ut(t,e,n,i),e.child}function Uf(t,e,n,a,l){if(gn(e),e.stateNode===null){var i=Zn,o=n.contextType;typeof o==="object"&&o!==null&&(i=dt(o)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=hr,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},eu(e),o=n.contextType,i.context=typeof o==="object"&&o!==null?dt(o):Zn,i.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o==="function"&&(As(e,n,o,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof i.getSnapshotBeforeUpdate==="function"||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(o=i.state,typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&hr.enqueueReplaceState(i,i.state,null),nl(e,a,i,l),el(),i.state=e.memoizedState),typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var s=e.memoizedProps,r=Sn(n,s);i.props=r;var c=i.context,y=n.contextType;o=Zn,typeof y==="object"&&y!==null&&(o=dt(y));var m=n.getDerivedStateFromProps;y=typeof m==="function"||typeof i.getSnapshotBeforeUpdate==="function",s=e.pendingProps!==s,y||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(s||c!==o)&&zf(e,i,a,o),ze=!1;var p=e.memoizedState;i.state=p,nl(e,a,i,l),el(),c=e.memoizedState,s||p!==c||ze?(typeof m==="function"&&(As(e,n,m,a),c=e.memoizedState),(r=ze||Rf(e,n,r,a,p,c,o))?(y||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==="function"&&(e.flags|=4194308)):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=c),i.props=a,i.state=c,i.context=o,a=r):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,sr(t,e),o=e.memoizedProps,y=Sn(n,o),i.props=y,m=e.pendingProps,p=i.context,c=n.contextType,r=Zn,typeof c==="object"&&c!==null&&(r=dt(c)),s=n.getDerivedStateFromProps,(c=typeof s==="function"||typeof i.getSnapshotBeforeUpdate==="function")||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(o!==m||p!==r)&&zf(e,i,a,r),ze=!1,p=e.memoizedState,i.state=p,nl(e,a,i,l),el();var h=e.memoizedState;o!==m||p!==h||ze||t!==null&&t.dependencies!==null&&Vi(t.dependencies)?(typeof s==="function"&&(As(e,n,s,a),h=e.memoizedState),(y=ze||Rf(e,n,y,a,p,h,r)||t!==null&&t.dependencies!==null&&Vi(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!=="function"&&typeof i.componentWillUpdate!=="function"||(typeof i.componentWillUpdate==="function"&&i.componentWillUpdate(a,h,r),typeof i.UNSAFE_componentWillUpdate==="function"&&i.UNSAFE_componentWillUpdate(a,h,r)),typeof i.componentDidUpdate==="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!=="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=h),i.props=a,i.state=h,i.context=r,a=y):(typeof i.componentDidUpdate!=="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||o===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,zi(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!=="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=vn(e,t.child,null,l),e.child=vn(e,null,n,l)):ut(t,e,n,l),e.memoizedState=i.state,t=e.child):t=Ae(t,e,l),t}function jf(t,e,n,a){return bn(),e.flags|=256,ut(t,e,n,a),e.child}var Ts={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Es(t){return{baseLanes:t,cachePool:ip()}}function ws(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Rt),t}function Jp(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,o;if((o=i)||(o=t!==null&&t.memoizedState===null?!1:(W.current&2)!==0),o&&(l=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,t===null){if(L){if(l?_e(e):Le(e),(t=Y)?(t=Gh(t,Qt),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ze!==null?{id:Pt,overflow:te}:null,retryLane:536870912,hydrationErrors:null},n=ep(t),n.return=e,e.child=n,ft=e,Y=null)):t=null,t===null)throw Je(e);return _r(t)?e.lanes=32:e.lanes=536870912,null}var s=a.children;if(a=a.fallback,l)return Le(e),l=e.mode,s=$i({mode:"hidden",children:s},l),a=fn(a,l,n,null),s.return=e,a.return=e,s.sibling=a,e.child=s,a=e.child,a.memoizedState=Es(n),a.childLanes=ws(t,o,n),e.memoizedState=Ts,Ka(null,a);return _e(e),br(e,s)}var r=t.memoizedState;if(r!==null&&(s=r.dehydrated,s!==null)){if(i)e.flags&256?(_e(e),e.flags&=-257,e=Ms(t,e,n)):e.memoizedState!==null?(Le(e),e.child=t.child,e.flags|=128,e=null):(Le(e),s=a.fallback,l=e.mode,a=$i({mode:"visible",children:a.children},l),s=fn(s,l,n,null),s.flags|=2,a.return=e,s.return=e,a.sibling=s,e.child=a,vn(e,t.child,null,n),a=e.child,a.memoizedState=Es(n),a.childLanes=ws(t,o,n),e.memoizedState=Ts,e=Ka(null,a));else if(_e(e),_r(s)){if(o=s.nextSibling&&s.nextSibling.dataset,o)var c=o.dgst;o=c,a=Error(g(419)),a.stack="",a.digest=o,hl({value:a,source:null,stack:null}),e=Ms(t,e,n)}else if(nt||ma(t,e,n,!1),o=(n&t.childLanes)!==0,nt||o){if(o=G,o!==null&&(a=Md(o,n),a!==0&&a!==r.retryLane))throw r.retryLane=a,wn(t,a),Tt(o,t,a),mu;Cr(s)||eo(),e=Ms(t,e,n)}else Cr(s)?(e.flags|=192,e.child=t.child,e=null):(t=r.treeContext,Y=Xt(s.nextSibling),ft=e,L=!0,qe=null,Qt=!1,t!==null&&ap(e,t),e=br(e,a.children),e.flags|=4096);return e}if(l)return Le(e),s=a.fallback,l=e.mode,r=t.child,c=r.sibling,a=me(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&65011712,c!==null?s=me(c,s):(s=fn(s,l,n,null),s.flags|=2),s.return=e,a.return=e,a.sibling=s,e.child=a,Ka(null,a),a=e.child,s=t.child.memoizedState,s===null?s=Es(n):(l=s.cachePool,l!==null?(r=et._currentValue,l=l.parent!==r?{parent:r,pool:r}:l):l=ip(),s={baseLanes:s.baseLanes|n,cachePool:l}),a.memoizedState=s,a.childLanes=ws(t,o,n),e.memoizedState=Ts,Ka(t.child,a);return _e(e),n=t.child,t=n.sibling,n=me(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(o=e.deletions,o===null?(e.deletions=[t],e.flags|=16):o.push(t)),e.child=n,e.memoizedState=null,n}function br(t,e){return e=$i({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function $i(t,e){return t=Dt(22,t,null,e),t.lanes=0,t}function Ms(t,e,n){return vn(e,t.child,null,n),t=br(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Bf(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),lr(t.return,e,n)}function Os(t,e,n,a,l,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=l,o.treeForkCount=i)}function Wp(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var o=W.current,s=(o&2)!==0;if(s?(o=o&1|2,e.flags|=128):o&=1,q(W,o),ut(t,e,a,n),a=L?pl:0,!s&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bf(t,n,e);else if(t.tag===19)Bf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":n=e.child;for(l=null;n!==null;)t=n.alternate,t!==null&&Zi(t)===null&&(l=n),n=n.sibling;n=l,n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),Os(e,!1,l,n,i,a);break;case"backwards":case"unstable_legacy-backwards":n=null,l=e.child;for(e.child=null;l!==null;){if(t=l.alternate,t!==null&&Zi(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}Os(e,!0,n,null,i,a);break;case"together":Os(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function Ae(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Fe|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(ma(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(g(153));if(e.child!==null){t=e.child,n=me(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=me(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function bu(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Vi(t)?!0:!1}function tb(t,e,n){switch(e.tag){case 3:Ui(e,e.stateNode.containerInfo),Ce(e,et,t.memoizedState.cache),bn();break;case 27:case 5:Xs(e);break;case 4:Ui(e,e.stateNode.containerInfo);break;case 10:Ce(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,cr(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return _e(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return Jp(t,e,n);return _e(e),t=Ae(t,e,n),t!==null?t.sibling:null}_e(e);break;case 19:var l=(t.flags&128)!==0;if(a=(n&e.childLanes)!==0,a||(ma(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return Wp(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),q(W,W.current),a)break;else return null;case 22:return e.lanes=0,Zp(t,e,n,e.pendingProps);case 24:Ce(e,et,t.memoizedState.cache)}return Ae(t,e,n)}function Fp(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)nt=!0;else{if(!bu(t,n)&&(e.flags&128)===0)return nt=!1,tb(t,e,n);nt=(t.flags&131072)!==0?!0:!1}else nt=!1,L&&(e.flags&1048576)!==0&&np(e,pl,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=rn(e.elementType),e.type=t,typeof t==="function")Wr(t)?(a=Sn(t,a),e.tag=1,e=Uf(null,e,t,a,n)):(e.tag=0,e=mr(null,e,t,a,n));else{if(t!==void 0&&t!==null){var l=t.$$typeof;if(l===Nr){e.tag=11,e=_f(null,e,t,a,n);break t}else if(l===Ur){e.tag=14,e=Lf(null,e,t,a,n);break t}}throw e=Ys(t)||t,Error(g(306,e,""))}}return e;case 0:return mr(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=Sn(a,e.pendingProps),Uf(t,e,a,l,n);case 3:t:{if(Ui(e,e.stateNode.containerInfo),t===null)throw Error(g(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,sr(t,e),nl(e,a,null,n);var o=e.memoizedState;if(a=o.cache,Ce(e,et,a),a!==i.cache&&ir(e,[et],n,!0),el(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=jf(t,e,a,n);break t}else if(a!==l){l=qt(Error(g(424)),e),hl(l),e=jf(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}Y=Xt(t.firstChild),ft=e,L=!0,qe=null,Qt=!0,n=rp(e,null,a,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(bn(),a===l){e=Ae(t,e,n);break t}ut(t,e,a,n)}e=e.child}return e;case 26:return zi(t,e),t===null?(n=id(e.type,null,e.pendingProps,null))?e.memoizedState=n:L||(n=e.type,t=e.pendingProps,a=io(Ge.current).createElement(n),a[ct]=e,a[Et]=t,pt(a,n,t),ot(a),e.stateNode=a):e.memoizedState=id(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Xs(e),t===null&&L&&(a=e.stateNode=qh(e.type,e.pendingProps,Ge.current),ft=e,Qt=!0,l=Y,Ie(e.type)?(Lr=l,Y=Xt(a.firstChild)):Y=l),ut(t,e,e.pendingProps.children,n),zi(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&L){if(l=a=Y)a=Db(a,e.type,e.pendingProps,Qt),a!==null?(e.stateNode=a,ft=e,Y=Xt(a.firstChild),Qt=!1,l=!0):l=!1;l||Je(e)}return Xs(e),l=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,a=i.children,Rr(l,i)?a=null:o!==null&&Rr(l,o)&&(e.flags|=32),e.memoizedState!==null&&(l=lu(t,e,Qm,null,null,n),xl._currentValue=l),zi(t,e),ut(t,e,a,n),e.child;case 6:if(t===null&&L){if(t=n=Y)n=Rb(n,e.pendingProps,Qt),n!==null?(e.stateNode=n,ft=e,Y=null,t=!0):t=!1;t||Je(e)}return null;case 13:return Jp(t,e,n);case 4:return Ui(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=vn(e,null,a,n):ut(t,e,a,n),e.child;case 11:return _f(t,e,e.type,e.pendingProps,n);case 7:return ut(t,e,e.pendingProps,n),e.child;case 8:return ut(t,e,e.pendingProps.children,n),e.child;case 12:return ut(t,e,e.pendingProps.children,n),e.child;case 10:return a=e.pendingProps,Ce(e,e.type,a.value),ut(t,e,a.children,n),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,gn(e),l=dt(l),a=a(l),e.flags|=1,ut(t,e,a,n),e.child;case 14:return Lf(t,e,e.type,e.pendingProps,n);case 15:return Kp(t,e,e.type,e.pendingProps,n);case 19:return Wp(t,e,n);case 31:return Pm(t,e,n);case 22:return Zp(t,e,n,e.pendingProps);case 24:return gn(e),a=dt(et),t===null?(l=Pr(),l===null&&(l=G,i=Ir(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},eu(e),Ce(e,et,l)):((t.lanes&n)!==0&&(sr(t,e),nl(e,null,null,n),el()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ce(e,et,a)):(a=i.cache,Ce(e,et,a),a!==l.cache&&ir(e,[et],n,!0))),ut(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(g(156,e.tag))}function se(t){t.flags|=4}function Ds(t,e,n,a,l){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(xh())t.flags|=8192;else throw pn=Xi,tu}else t.flags&=-16777217}function Gf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Vh(e))if(xh())t.flags|=8192;else throw pn=Xi,tu}function yi(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Td():536870912,t.lanes|=e,ca|=e)}function ja(t,e){if(!L)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function Q(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function eb(t,e,n){var a=e.pendingProps;switch($r(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Q(e),null;case 1:return Q(e),null;case 3:if(n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),be(et),la(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)Hn(e)?se(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,vs());return Q(e),null;case 26:var{type:l,memoizedState:i}=e;return t===null?(se(e),i!==null?(Q(e),Gf(e,i)):(Q(e),Ds(e,l,null,a,n))):i?i!==t.memoizedState?(se(e),Q(e),Gf(e,i)):(Q(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&se(e),Q(e),Ds(e,l,t,a,n)),null;case 27:if(ji(e),n=Ge.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&se(e);else{if(!a){if(e.stateNode===null)throw Error(g(166));return Q(e),null}t=ne.current,Hn(e)?yf(e,t):(t=qh(l,a,n),e.stateNode=t,se(e))}return Q(e),null;case 5:if(ji(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&se(e);else{if(!a){if(e.stateNode===null)throw Error(g(166));return Q(e),null}if(i=ne.current,Hn(e))yf(e,i);else{var o=io(Ge.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=o.createElement("div"),i.innerHTML="<script></script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is==="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is==="string"?o.createElement(l,{is:a.is}):o.createElement(l)}}i[ct]=e,i[Et]=a;t:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break t;for(;o.sibling===null;){if(o.return===null||o.return===e)break t;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=i;t:switch(pt(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&se(e)}}return Q(e),Ds(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&se(e);else{if(typeof a!=="string"&&e.stateNode===null)throw Error(g(166));if(t=Ge.current,Hn(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=ft,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[ct]=e,t=t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Uh(t.nodeValue,n)?!0:!1,t||Je(e,!0)}else t=io(t).createTextNode(a),t[ct]=e,e.stateNode=t}return Q(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Hn(e),n!==null){if(t===null){if(!a)throw Error(g(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(g(557));t[ct]=e}else bn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Q(e),t=!1}else n=vs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return Ot(e),e;return Ot(e),null}if((e.flags&128)!==0)throw Error(g(558))}return Q(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Hn(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(g(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(g(317));l[ct]=e}else bn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Q(e),l=!1}else l=vs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l){if(e.flags&256)return Ot(e),e;return Ot(e),null}}if(Ot(e),(e.flags&128)!==0)return e.lanes=n,e;return n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),yi(e,e.updateQueue),Q(e),null;case 4:return la(),t===null&&kh(e.stateNode.containerInfo),Q(e),null;case 10:return be(e.type),Q(e),null;case 19:if(st(W),a=e.memoizedState,a===null)return Q(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)ja(a,!1);else{if(J!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Zi(t),i!==null){e.flags|=128,ja(a,!1),t=i.updateQueue,e.updateQueue=t,yi(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)tp(n,t),n=n.sibling;return q(W,W.current&1|2),L&&fe(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&zt()>Pi&&(e.flags|=128,l=!0,ja(a,!1),e.lanes=4194304)}else{if(!l)if(t=Zi(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,yi(e,t),ja(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!L)return Q(e),null}else 2*zt()-a.renderingStartTime>Pi&&n!==536870912&&(e.flags|=128,l=!0,ja(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null)return t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=zt(),t.sibling=null,n=W.current,q(W,l?n&1|2:n&1),L&&fe(e,a.treeForkCount),t;return Q(e),null;case 22:case 23:return Ot(e),nu(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(Q(e),e.subtreeFlags&6&&(e.flags|=8192)):Q(e),n=e.updateQueue,n!==null&&yi(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&st(dn),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),be(et),Q(e),null;case 25:return null;case 30:return null}throw Error(g(156,e.tag))}function nb(t,e){switch($r(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return be(et),la(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ji(e),null;case 31:if(e.memoizedState!==null){if(Ot(e),e.alternate===null)throw Error(g(340));bn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ot(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(g(340));bn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return st(W),null;case 4:return la(),null;case 10:return be(e.type),null;case 22:case 23:return Ot(e),nu(),t!==null&&st(dn),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return be(et),null;case 25:return null;default:return null}}function $p(t,e){switch($r(e),e.tag){case 3:be(et),la();break;case 26:case 27:case 5:ji(e);break;case 4:la();break;case 31:e.memoizedState!==null&&Ot(e);break;case 13:Ot(e);break;case 19:st(W);break;case 10:be(e.type);break;case 22:case 23:Ot(e),nu(),t!==null&&st(dn);break;case 24:be(et)}}function Cl(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,o=n.inst;a=i(),o.destroy=a}n=n.next}while(n!==l)}}catch(s){U(e,e.return,s)}}function We(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var o=a.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,l=e;var r=n,c=s;try{c()}catch(y){U(l,r,y)}}}a=a.next}while(a!==i)}}catch(y){U(e,e.return,y)}}function Ip(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{cp(e,n)}catch(a){U(t,t.return,a)}}}function Pp(t,e,n){n.props=Sn(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){U(t,e,a)}}function ll(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof n==="function"?t.refCleanup=n(a):n.current=a}}catch(l){U(t,e,l)}}function ee(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a==="function")try{a()}catch(l){U(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(l){U(t,e,l)}else n.current=null}function th(t){var{type:e,memoizedProps:n,stateNode:a}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){U(t,t.return,l)}}function Rs(t,e,n){try{var a=t.stateNode;Ab(a,t.type,n,e),a[Et]=e}catch(l){U(t,t.return,l)}}function eh(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ie(t.type)||t.tag===4}function zs(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||eh(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ie(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gr(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=he));else if(a!==4&&(a===27&&Ie(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(gr(t,e,n),t=t.sibling;t!==null;)gr(t,e,n),t=t.sibling}function Ii(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(a!==4&&(a===27&&Ie(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Ii(t,e,n),t=t.sibling;t!==null;)Ii(t,e,n),t=t.sibling}function nh(t){var{stateNode:e,memoizedProps:n}=t;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);pt(e,a,n),e[ct]=t,e[Et]=n}catch(i){U(t,t.return,i)}}var de=!1,tt=!1,Cs=!1,qf=typeof WeakSet==="function"?WeakSet:Set,it=null;function ab(t,e){if(t=t.containerInfo,Or=uo,t=Kd(t),Kr(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch(x){n=null;break t}var o=0,s=-1,r=-1,c=0,y=0,m=t,p=null;e:for(;;){for(var h;;){if(m!==n||l!==0&&m.nodeType!==3||(s=o+l),m!==i||a!==0&&m.nodeType!==3||(r=o+a),m.nodeType===3&&(o+=m.nodeValue.length),(h=m.firstChild)===null)break;p=m,m=h}for(;;){if(m===t)break e;if(p===n&&++c===l&&(s=o),p===i&&++y===a&&(r=o),(h=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=h}n=s===-1||r===-1?null:{start:s,end:r}}else n=null}n=n||{start:0,end:0}}else n=null;Dr={focusedElem:t,selectionRange:n},uo=!1;for(it=e;it!==null;)if(e=it,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,it=t;else for(;it!==null;){switch(e=it,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)l=t[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,n=e,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var v=Sn(n.type,l);t=a.getSnapshotBeforeUpdate(v,i),a.__reactInternalSnapshotBeforeUpdate=t}catch(x){U(n,n.return,x)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)zr(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":zr(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(g(163))}if(t=e.sibling,t!==null){t.return=e.return,it=t;break}it=e.return}}function ah(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:ue(t,n),a&4&&Cl(5,n);break;case 1:if(ue(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(o){U(n,n.return,o)}else{var l=Sn(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){U(n,n.return,o)}}a&64&&Ip(n),a&512&&ll(n,n.return);break;case 3:if(ue(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{cp(t,e)}catch(o){U(n,n.return,o)}}break;case 27:e===null&&a&4&&nh(n);case 26:case 5:ue(t,n),e===null&&a&4&&th(n),a&512&&ll(n,n.return);break;case 12:ue(t,n);break;case 31:ue(t,n),a&4&&oh(t,n);break;case 13:ue(t,n),a&4&&sh(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=db.bind(null,n),zb(t,n))));break;case 22:if(a=n.memoizedState!==null||de,!a){e=e!==null&&e.memoizedState!==null||tt,l=de;var i=tt;de=a,(tt=e)&&!i?ce(t,n,(n.subtreeFlags&8772)!==0):ue(t,n),de=l,tt=i}break;case 30:break;default:ue(t,n)}}function lh(t){var e=t.alternate;e!==null&&(t.alternate=null,lh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Gr(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var K=null,St=!1;function re(t,e,n){for(n=n.child;n!==null;)ih(t,e,n),n=n.sibling}function ih(t,e,n){if(Ct&&typeof Ct.onCommitFiberUnmount==="function")try{Ct.onCommitFiberUnmount(El,n)}catch(i){}switch(n.tag){case 26:tt||ee(n,e),re(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tt||ee(n,e);var a=K,l=St;Ie(n.type)&&(K=n.stateNode,St=!1),re(t,e,n),rl(n.stateNode),K=a,St=l;break;case 5:tt||ee(n,e);case 6:if(a=K,l=St,K=null,re(t,e,n),K=a,St=l,K!==null)if(St)try{(K.nodeType===9?K.body:K.nodeName==="HTML"?K.ownerDocument.body:K).removeChild(n.stateNode)}catch(i){U(n,e,i)}else try{K.removeChild(n.stateNode)}catch(i){U(n,e,i)}break;case 18:K!==null&&(St?(t=K,td(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),ha(t)):td(K,n.stateNode));break;case 4:a=K,l=St,K=n.stateNode.containerInfo,St=!0,re(t,e,n),K=a,St=l;break;case 0:case 11:case 14:case 15:We(2,n,e),tt||We(4,n,e),re(t,e,n);break;case 1:tt||(ee(n,e),a=n.stateNode,typeof a.componentWillUnmount==="function"&&Pp(n,e,a)),re(t,e,n);break;case 21:re(t,e,n);break;case 22:tt=(a=tt)||n.memoizedState!==null,re(t,e,n),tt=a;break;default:re(t,e,n)}}function oh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ha(t)}catch(n){U(e,e.return,n)}}}function sh(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ha(t)}catch(n){U(e,e.return,n)}}function lb(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new qf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new qf),e;default:throw Error(g(435,t.tag))}}function mi(t,e){var n=lb(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=pb.bind(null,t,a);a.then(l,l)}})}function vt(t,e){var n=e.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=t,o=e,s=o;t:for(;s!==null;){switch(s.tag){case 27:if(Ie(s.type)){K=s.stateNode,St=!1;break t}break;case 5:K=s.stateNode,St=!1;break t;case 3:case 4:K=s.stateNode.containerInfo,St=!0;break t}s=s.return}if(K===null)throw Error(g(160));ih(i,o,l),K=null,St=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)rh(e,t),e=e.sibling}var Wt=null;function rh(t,e){var n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:vt(e,t),xt(t),a&4&&(We(3,t,t.return),Cl(3,t),We(5,t,t.return));break;case 1:vt(e,t),xt(t),a&512&&(tt||n===null||ee(n,n.return)),a&64&&de&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Wt;if(vt(e,t),xt(t),a&512&&(tt||n===null||ee(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null){t:{a=t.type,n=t.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":if(i=l.getElementsByTagName("title")[0],!i||i[Ol]||i[ct]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"));pt(i,a,n),i[ct]=t,ot(i),a=i;break t;case"link":var o=sd("link","href",l).get(a+(n.href||""));if(o){for(var s=0;s<o.length;s++)if(i=o[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break e}}i=l.createElement(a),pt(i,a,n),l.head.appendChild(i);break;case"meta":if(o=sd("meta","content",l).get(a+(n.content||""))){for(s=0;s<o.length;s++)if(i=o[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(s,1);break e}}i=l.createElement(a),pt(i,a,n),l.head.appendChild(i);break;default:throw Error(g(468,a))}i[ct]=t,ot(i),a=i}t.stateNode=a}else rd(l,t.type,t.stateNode);else t.stateNode=od(l,a,t.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?rd(l,t.type,t.stateNode):od(l,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Rs(t,t.memoizedProps,n.memoizedProps)}break;case 27:vt(e,t),xt(t),a&512&&(tt||n===null||ee(n,n.return)),n!==null&&a&4&&Rs(t,t.memoizedProps,n.memoizedProps);break;case 5:if(vt(e,t),xt(t),a&512&&(tt||n===null||ee(n,n.return)),t.flags&32){l=t.stateNode;try{oa(l,"")}catch(v){U(t,t.return,v)}}a&4&&t.stateNode!=null&&(l=t.memoizedProps,Rs(t,l,n!==null?n.memoizedProps:l)),a&1024&&(Cs=!0);break;case 6:if(vt(e,t),xt(t),a&4){if(t.stateNode===null)throw Error(g(162));a=t.memoizedProps,n=t.stateNode;try{n.nodeValue=a}catch(v){U(t,t.return,v)}}break;case 3:if(Li=null,l=Wt,Wt=oo(e.containerInfo),vt(e,t),Wt=l,xt(t),a&4&&n!==null&&n.memoizedState.isDehydrated)try{ha(e.containerInfo)}catch(v){U(t,t.return,v)}Cs&&(Cs=!1,uh(t));break;case 4:a=Wt,Wt=oo(t.stateNode.containerInfo),vt(e,t),xt(t),Wt=a;break;case 12:vt(e,t),xt(t);break;case 31:vt(e,t),xt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mi(t,a)));break;case 13:vt(e,t),xt(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(Eo=zt()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mi(t,a)));break;case 22:l=t.memoizedState!==null;var r=n!==null&&n.memoizedState!==null,c=de,y=tt;if(de=c||l,tt=y||r,vt(e,t),tt=y,de=c,xt(t),a&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(n===null||r||de||tt||un(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){r=n=e;try{if(i=r.stateNode,l)o=i.style,typeof o.setProperty==="function"?o.setProperty("display","none","important"):o.display="none";else{s=r.stateNode;var m=r.memoizedProps.style,p=m!==void 0&&m!==null&&m.hasOwnProperty("display")?m.display:null;s.style.display=p==null||typeof p==="boolean"?"":(""+p).trim()}}catch(v){U(r,r.return,v)}}}else if(e.tag===6){if(n===null){r=e;try{r.stateNode.nodeValue=l?"":r.memoizedProps}catch(v){U(r,r.return,v)}}}else if(e.tag===18){if(n===null){r=e;try{var h=r.stateNode;l?ed(h,!0):ed(r.stateNode,!1)}catch(v){U(r,r.return,v)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,mi(t,n))));break;case 19:vt(e,t),xt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,mi(t,a)));break;case 30:break;case 21:break;default:vt(e,t),xt(t)}}function xt(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(eh(a)){n=a;break}a=a.return}if(n==null)throw Error(g(160));switch(n.tag){case 27:var l=n.stateNode,i=zs(t);Ii(t,i,l);break;case 5:var o=n.stateNode;n.flags&32&&(oa(o,""),n.flags&=-33);var s=zs(t);Ii(t,s,o);break;case 3:case 4:var r=n.stateNode.containerInfo,c=zs(t);gr(t,c,r);break;default:throw Error(g(161))}}catch(y){U(t,t.return,y)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function uh(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;uh(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function ue(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ah(t,e.alternate,e),e=e.sibling}function un(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:We(4,e,e.return),un(e);break;case 1:ee(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&Pp(e,e.return,n),un(e);break;case 27:rl(e.stateNode);case 26:case 5:ee(e,e.return),un(e);break;case 22:e.memoizedState===null&&un(e);break;case 30:un(e);break;default:un(e)}t=t.sibling}}function ce(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var a=e.alternate,l=t,i=e,o=i.flags;switch(i.tag){case 0:case 11:case 15:ce(l,i,n),Cl(4,i);break;case 1:if(ce(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount==="function")try{l.componentDidMount()}catch(c){U(a,a.return,c)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var r=l.shared.hiddenCallbacks;if(r!==null)for(l.shared.hiddenCallbacks=null,l=0;l<r.length;l++)up(r[l],s)}catch(c){U(a,a.return,c)}}n&&o&64&&Ip(i),ll(i,i.return);break;case 27:nh(i);case 26:case 5:ce(l,i,n),n&&a===null&&o&4&&th(i),ll(i,i.return);break;case 12:ce(l,i,n);break;case 31:ce(l,i,n),n&&o&4&&oh(l,i);break;case 13:ce(l,i,n),n&&o&4&&sh(l,i);break;case 22:i.memoizedState===null&&ce(l,i,n),ll(i,i.return);break;case 30:break;default:ce(l,i,n)}e=e.sibling}}function gu(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Rl(n))}function vu(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Rl(t))}function Jt(t,e,n,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ch(t,e,n,a),e=e.sibling}function ch(t,e,n,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Jt(t,e,n,a),l&2048&&Cl(9,e);break;case 1:Jt(t,e,n,a);break;case 3:Jt(t,e,n,a),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Rl(t)));break;case 12:if(l&2048){Jt(t,e,n,a),t=e.stateNode;try{var i=e.memoizedProps,o=i.id,s=i.onPostCommit;typeof s==="function"&&s(o,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(r){U(e,e.return,r)}}else Jt(t,e,n,a);break;case 31:Jt(t,e,n,a);break;case 13:Jt(t,e,n,a);break;case 23:break;case 22:i=e.stateNode,o=e.alternate,e.memoizedState!==null?i._visibility&2?Jt(t,e,n,a):il(t,e):i._visibility&2?Jt(t,e,n,a):(i._visibility|=2,Nn(t,e,n,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&gu(o,e);break;case 24:Jt(t,e,n,a),l&2048&&vu(e.alternate,e);break;default:Jt(t,e,n,a)}}function Nn(t,e,n,a,l){l=l&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var i=t,o=e,s=n,r=a,c=o.flags;switch(o.tag){case 0:case 11:case 15:Nn(i,o,s,r,l),Cl(8,o);break;case 23:break;case 22:var y=o.stateNode;o.memoizedState!==null?y._visibility&2?Nn(i,o,s,r,l):il(i,o):(y._visibility|=2,Nn(i,o,s,r,l)),l&&c&2048&&gu(o.alternate,o);break;case 24:Nn(i,o,s,r,l),l&&c&2048&&vu(o.alternate,o);break;default:Nn(i,o,s,r,l)}e=e.sibling}}function il(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:il(n,a),l&2048&&gu(a.alternate,a);break;case 24:il(n,a),l&2048&&vu(a.alternate,a);break;default:il(n,a)}e=e.sibling}}var Za=8192;function kn(t,e,n){if(t.subtreeFlags&Za)for(t=t.child;t!==null;)fh(t,e,n),t=t.sibling}function fh(t,e,n){switch(t.tag){case 26:kn(t,e,n),t.flags&Za&&t.memoizedState!==null&&Qb(n,Wt,t.memoizedState,t.memoizedProps);break;case 5:kn(t,e,n);break;case 3:case 4:var a=Wt;Wt=oo(t.stateNode.containerInfo),kn(t,e,n),Wt=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Za,Za=16777216,kn(t,e,n),Za=a):kn(t,e,n));break;default:kn(t,e,n)}}function dh(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ba(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];it=a,hh(a,t)}dh(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ph(t),t=t.sibling}function ph(t){switch(t.tag){case 0:case 11:case 15:Ba(t),t.flags&2048&&We(9,t,t.return);break;case 3:Ba(t);break;case 12:Ba(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ci(t)):Ba(t);break;default:Ba(t)}}function Ci(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];it=a,hh(a,t)}dh(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:We(8,e,e.return),Ci(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Ci(e));break;default:Ci(e)}t=t.sibling}}function hh(t,e){for(;it!==null;){var n=it;switch(n.tag){case 0:case 11:case 15:We(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Rl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,it=a;else t:for(n=t;it!==null;){a=it;var l=a.sibling,i=a.return;if(lh(a),a===n){it=null;break t}if(l!==null){l.return=i,it=l;break t}it=i}}}var ib={getCacheForType:function(t){var e=dt(et),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return dt(et).controller.signal}},ob=typeof WeakMap==="function"?WeakMap:Map,H=0,G=null,C=null,_=0,N=0,Mt=null,Ue=!1,ga=!1,xu=!1,Te=0,J=0,Fe=0,mn=0,Su=0,Rt=0,ca=0,ol=null,At=null,vr=!1,Eo=0,yh=0,Pi=1/0,to=null,Qe=null,lt=0,Ye=null,fa=null,ge=0,xr=0,Sr=null,mh=null,sl=0,Ar=null;function Vt(){return(H&2)!==0&&_!==0?_&-_:E.T!==null?Tu():Dd()}function bh(){if(Rt===0)if((_&536870912)===0||L){var t=ri;ri<<=1,(ri&3932160)===0&&(ri=262144),Rt=t}else Rt=536870912;return t=Ht.current,t!==null&&(t.flags|=32),Rt}function Tt(t,e,n){if(t===G&&(N===2||N===9)||t.cancelPendingCommit!==null)da(t,0),je(t,_,Rt,!1);if(po(t,n),(H&2)===0||t!==G)t===G&&((H&2)===0&&(mn|=n),J===4&&je(t,_,Rt,!1)),Ee(t)}function gh(t,e,n){if((H&6)!==0)throw Error(g(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||wl(t,e),l=a?ub(t,e):_s(t,e,!0),i=a;do{if(l===0){ga&&!a&&je(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!sb(n)){l=_s(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var o=0;else o=t.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;t:{var s=t;l=ol;var r=s.current.memoizedState.isDehydrated;if(r&&(da(s,o).flags|=256),o=_s(s,o,!1),o!==2){if(xu&&!r){s.errorRecoveryDisabledLanes|=i,mn|=i,l=4;break t}i=At,At=l,i!==null&&(At===null?At=i:At.push.apply(At,i))}l=o}if(i=!1,l!==2)continue}}if(l===1){da(t,0),je(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(g(345));case 4:if((e&4194048)!==e)break;case 6:je(a,e,Rt,!Ue);break t;case 2:At=null;break;case 3:case 5:break;default:throw Error(g(329))}if((e&62914560)===e&&(l=Eo+300-zt(),10<l)){if(je(a,e,Rt,!Ue),fo(a,0,!0)!==0)break t;ge=e,a.timeoutHandle=Bh(Qf.bind(null,a,n,At,to,vr,e,Rt,mn,ca,Ue,i,"Throttled",-0,0),l);break t}Qf(a,n,At,to,vr,e,Rt,mn,ca,Ue,i,null,-0,0)}}break}while(1);Ee(t)}function Qf(t,e,n,a,l,i,o,s,r,c,y,m,p,h){if(t.timeoutHandle=-1,m=e.subtreeFlags,m&8192||(m&16785408)===16785408){m={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:he},fh(e,i,m);var v=(i&62914560)===i?Eo-zt():(i&4194048)===i?yh-zt():0;if(v=Yb(m,v),v!==null){ge=i,t.cancelPendingCommit=v(Vf.bind(null,t,e,i,n,a,l,o,s,r,y,m,null,p,h)),je(t,i,o,!c);return}}Vf(t,e,i,n,a,l,o,s,r)}function sb(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!Lt(i(),l))return!1}catch(o){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function je(t,e,n,a){e&=~Su,e&=~mn,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-_t(l),o=1<<i;a[i]=-1,l&=~o}n!==0&&Ed(t,n,e)}function wo(){return(H&6)===0?(_l(0,!1),!1):!0}function Au(){if(C!==null){if(N===0)var t=C.return;else t=C,ye=Mn=null,su(t),ea=null,yl=0,t=C;for(;t!==null;)$p(t.alternate,t),t=t.return;C=null}}function da(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,wb(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ge=0,Au(),G=t,C=n=me(t.current,null),_=e,N=0,Mt=null,Ue=!1,ga=wl(t,e),xu=!1,ca=Rt=Su=mn=Fe=J=0,At=ol=null,vr=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-_t(a),i=1<<l;e|=t[l],a&=~i}return Te=e,bo(),n}function vh(t,e){D=null,E.H=bl,e===ba||e===vo?(e=xf(),N=3):e===tu?(e=xf(),N=4):N=e===mu?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,Mt=e,C===null&&(J=1,Fi(t,qt(e,t.current)))}function xh(){var t=Ht.current;return t===null?!0:(_&4194048)===_?Yt===null?!0:!1:(_&62914560)===_||(_&536870912)!==0?t===Yt:!1}function Sh(){var t=E.H;return E.H=bl,t===null?bl:t}function Ah(){var t=E.A;return E.A=ib,t}function eo(){J=4,Ue||(_&4194048)!==_&&Ht.current!==null||(ga=!0),(Fe&134217727)===0&&(mn&134217727)===0||G===null||je(G,_,Rt,!1)}function _s(t,e,n){var a=H;H|=2;var l=Sh(),i=Ah();if(G!==t||_!==e)to=null,da(t,e);e=!1;var o=J;t:do try{if(N!==0&&C!==null){var s=C,r=Mt;switch(N){case 8:Au(),o=6;break t;case 3:case 2:case 9:case 6:Ht.current===null&&(e=!0);var c=N;if(N=0,Mt=null,Fn(t,s,r,c),n&&ga){o=0;break t}break;default:c=N,N=0,Mt=null,Fn(t,s,r,c)}}rb(),o=J;break}catch(y){vh(t,y)}while(1);return e&&t.shellSuspendCounter++,ye=Mn=null,H=a,E.H=l,E.A=i,C===null&&(G=null,_=0,bo()),o}function rb(){for(;C!==null;)Th(C)}function ub(t,e){var n=H;H|=2;var a=Sh(),l=Ah();G!==t||_!==e?(to=null,Pi=zt()+500,da(t,e)):ga=wl(t,e);t:do try{if(N!==0&&C!==null){e=C;var i=Mt;e:switch(N){case 1:N=0,Mt=null,Fn(t,e,i,1);break;case 2:case 9:if(vf(i)){N=0,Mt=null,Yf(e);break}e=function(){N!==2&&N!==9||G!==t||(N=7),Ee(t)},i.then(e,e);break t;case 3:N=7;break t;case 4:N=5;break t;case 7:vf(i)?(N=0,Mt=null,Yf(e)):(N=0,Mt=null,Fn(t,e,i,7));break;case 5:var o=null;switch(C.tag){case 26:o=C.memoizedState;case 5:case 27:var s=C;if(o?Vh(o):s.stateNode.complete){N=0,Mt=null;var r=s.sibling;if(r!==null)C=r;else{var c=s.return;c!==null?(C=c,Mo(c)):C=null}break e}}N=0,Mt=null,Fn(t,e,i,5);break;case 6:N=0,Mt=null,Fn(t,e,i,6);break;case 8:Au(),J=6;break t;default:throw Error(g(462))}}cb();break}catch(y){vh(t,y)}while(1);if(ye=Mn=null,E.H=a,E.A=l,H=n,C!==null)return 0;return G=null,_=0,bo(),J}function cb(){for(;C!==null&&!zy();)Th(C)}function Th(t){var e=Fp(t.alternate,t,Te);t.memoizedProps=t.pendingProps,e===null?Mo(t):C=e}function Yf(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Nf(n,e,e.pendingProps,e.type,void 0,_);break;case 11:e=Nf(n,e,e.pendingProps,e.type.render,e.ref,_);break;case 5:su(e);default:$p(n,e),e=C=tp(e,Te),e=Fp(n,e,Te)}t.memoizedProps=t.pendingProps,e===null?Mo(t):C=e}function Fn(t,e,n,a){ye=Mn=null,su(e),ea=null,yl=0;var l=e.return;try{if(Im(t,l,e,n,_)){J=1,Fi(t,qt(n,t.current)),C=null;return}}catch(i){if(l!==null)throw C=l,i;J=1,Fi(t,qt(n,t.current)),C=null;return}if(e.flags&32768){if(L||a===1)t=!0;else if(ga||(_&536870912)!==0)t=!1;else if(Ue=t=!0,a===2||a===9||a===3||a===6)a=Ht.current,a!==null&&a.tag===13&&(a.flags|=16384);Eh(e,t)}else Mo(e)}function Mo(t){var e=t;do{if((e.flags&32768)!==0){Eh(e,Ue);return}t=e.return;var n=eb(e.alternate,e,Te);if(n!==null){C=n;return}if(e=e.sibling,e!==null){C=e;return}C=e=t}while(e!==null);J===0&&(J=5)}function Eh(t,e){do{var n=nb(t.alternate,t);if(n!==null){n.flags&=32767,C=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){C=t;return}C=t=n}while(t!==null);J=6,C=null}function Vf(t,e,n,a,l,i,o,s,r){t.cancelPendingCommit=null;do Oo();while(lt!==0);if((H&6)!==0)throw Error(g(327));if(e!==null){if(e===t.current)throw Error(g(177));if(i=e.lanes|e.childLanes,i|=Zr,Gy(t,n,i,o,s,r),t===G&&(C=G=null,_=0),fa=e,Ye=t,ge=n,xr=i,Sr=l,mh=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,hb(Bi,function(){return Rh(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=E.T,E.T=null,l=k.p,k.p=2,o=H,H|=4;try{ab(t,e,n)}finally{H=o,k.p=l,E.T=a}}lt=1,wh(),Mh(),Oh()}}function wh(){if(lt===1){lt=0;var t=Ye,e=fa,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=E.T,E.T=null;var a=k.p;k.p=2;var l=H;H|=4;try{rh(e,t);var i=Dr,o=Kd(t.containerInfo),{focusedElem:s,selectionRange:r}=i;if(o!==s&&s&&s.ownerDocument&&Xd(s.ownerDocument.documentElement,s)){if(r!==null&&Kr(s)){var{start:c,end:y}=r;if(y===void 0&&(y=c),"selectionStart"in s)s.selectionStart=c,s.selectionEnd=Math.min(y,s.value.length);else{var m=s.ownerDocument||document,p=m&&m.defaultView||window;if(p.getSelection){var h=p.getSelection(),v=s.textContent.length,x=Math.min(r.start,v),w=r.end===void 0?x:Math.min(r.end,v);!h.extend&&x>w&&(o=w,w=x,x=o);var f=df(s,x),u=df(s,w);if(f&&u&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==u.node||h.focusOffset!==u.offset)){var d=m.createRange();d.setStart(f.node,f.offset),h.removeAllRanges(),x>w?(h.addRange(d),h.extend(u.node,u.offset)):(d.setEnd(u.node,u.offset),h.addRange(d))}}}}m=[];for(h=s;h=h.parentNode;)h.nodeType===1&&m.push({element:h,left:h.scrollLeft,top:h.scrollTop});typeof s.focus==="function"&&s.focus();for(s=0;s<m.length;s++){var b=m[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}uo=!!Or,Dr=Or=null}finally{H=l,k.p=a,E.T=n}}t.current=e,lt=2}}function Mh(){if(lt===2){lt=0;var t=Ye,e=fa,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=E.T,E.T=null;var a=k.p;k.p=2;var l=H;H|=4;try{ah(t,e.alternate,e)}finally{H=l,k.p=a,E.T=n}}lt=3}}function Oh(){if(lt===4||lt===3){lt=0,Cy();var t=Ye,e=fa,n=ge,a=mh;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?lt=5:(lt=0,fa=Ye=null,Dh(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(Qe=null),Br(n),e=e.stateNode,Ct&&typeof Ct.onCommitFiberRoot==="function")try{Ct.onCommitFiberRoot(El,e,void 0,(e.current.flags&128)===128)}catch(r){}if(a!==null){e=E.T,l=k.p,k.p=2,E.T=null;try{for(var i=t.onRecoverableError,o=0;o<a.length;o++){var s=a[o];i(s.value,{componentStack:s.stack})}}finally{E.T=e,k.p=l}}(ge&3)!==0&&Oo(),Ee(t),l=t.pendingLanes,(n&261930)!==0&&(l&42)!==0?t===Ar?sl++:(sl=0,Ar=t):sl=0,_l(0,!1)}}function Dh(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Rl(e)))}function Oo(){return wh(),Mh(),Oh(),Rh()}function Rh(){if(lt!==5)return!1;var t=Ye,e=xr;xr=0;var n=Br(ge),a=E.T,l=k.p;try{k.p=32>n?32:n,E.T=null,n=Sr,Sr=null;var i=Ye,o=ge;if(lt=0,fa=Ye=null,ge=0,(H&6)!==0)throw Error(g(331));var s=H;if(H|=4,ph(i.current),ch(i,i.current,o,n),H=s,_l(0,!1),Ct&&typeof Ct.onPostCommitFiberRoot==="function")try{Ct.onPostCommitFiberRoot(El,i)}catch(r){}return!0}finally{k.p=l,E.T=a,Dh(t,e)}}function Xf(t,e,n){e=qt(n,e),e=yr(t.stateNode,e,2),t=yn(t,e,2),t!==null&&(po(t,2),Ee(t))}function U(t,e,n){if(t.tag===3)Xf(t,t,n);else for(;e!==null;){if(e.tag===3){Xf(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof a.componentDidCatch==="function"&&(Qe===null||!Qe.has(a))){t=qt(n,t),n=Vp(2),a=yn(e,n,2),a!==null&&(Xp(n,a,e,t),po(a,2),Ee(a));break}}e=e.return}}function Ls(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new ob;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(xu=!0,l.add(n),t=fb.bind(null,t,e,n),e.then(t,t))}function fb(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,G===t&&(_&n)===n&&(J===4||J===3&&(_&62914560)===_&&300>zt()-Eo?(H&2)===0&&da(t,0):Su|=n,ca===_&&(ca=0)),Ee(t)}function zh(t,e){e===0&&(e=Td()),t=wn(t,e),t!==null&&(po(t,e),Ee(t))}function db(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),zh(t,n)}function pb(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:a,memoizedState:l}=t;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(g(314))}a!==null&&a.delete(e),zh(t,n)}function hb(t,e){return jr(t,e)}var no=null,Un=null,Tr=!1,ao=!1,Hs=!1,Be=0;function Ee(t){t!==Un&&t.next===null&&(Un===null?no=Un=t:Un=Un.next=t),ao=!0,Tr||(Tr=!0,mb())}function _l(t,e){if(!Hs&&ao){Hs=!0;do{var n=!1;for(var a=no;a!==null;){if(!e)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var o=a.suspendedLanes,s=a.pingedLanes;i=(1<<31-_t(42|t)+1)-1,i&=l&~(o&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Kf(a,i))}else i=_,i=fo(a,a===G?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||wl(a,i)||(n=!0,Kf(a,i));a=a.next}}while(n);Hs=!1}}function yb(){Ch()}function Ch(){ao=Tr=!1;var t=0;Be!==0&&Eb()&&(t=Be);for(var e=zt(),n=null,a=no;a!==null;){var l=a.next,i=_h(a,e);if(i===0)a.next=null,n===null?no=l:n.next=l,l===null&&(Un=n);else if(n=a,t!==0||(i&3)!==0)ao=!0;a=l}lt!==0&&lt!==5||_l(t,!1),Be!==0&&(Be=0)}function _h(t,e){for(var{suspendedLanes:n,pingedLanes:a,expirationTimes:l}=t,i=t.pendingLanes&-62914561;0<i;){var o=31-_t(i),s=1<<o,r=l[o];if(r===-1){if((s&n)===0||(s&a)!==0)l[o]=By(s,e)}else r<=e&&(t.expiredLanes|=s);i&=~s}if(e=G,n=_,n=fo(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(N===2||N===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&cs(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||wl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&cs(a),Br(n)){case 2:case 8:n=Sd;break;case 32:n=Bi;break;case 268435456:n=Ad;break;default:n=Bi}return a=Lh.bind(null,t),n=jr(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&cs(a),t.callbackPriority=2,t.callbackNode=null,2}function Lh(t,e){if(lt!==0&&lt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Oo()&&t.callbackNode!==n)return null;var a=_;if(a=fo(t,t===G?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0)return null;return gh(t,a,e),_h(t,zt()),t.callbackNode!=null&&t.callbackNode===n?Lh.bind(null,t):null}function Kf(t,e){if(Oo())return null;gh(t,e,!0)}function mb(){Mb(function(){(H&6)!==0?jr(xd,yb):Ch()})}function Tu(){if(Be===0){var t=sa;t===0&&(t=si,si<<=1,(si&261888)===0&&(si=256)),Be=t}return Be}function Zf(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:Si(""+t)}function Jf(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function bb(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=Zf((l[Et]||null).action),o=a.submitter;o&&(e=(e=o[Et]||null)?Zf(e.formAction):o.getAttribute("formAction"),e!==null&&(i=e,o=null));var s=new ho("action","action",null,a,l);t.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Be!==0){var r=o?Jf(l,o):new FormData(l);pr(n,{pending:!0,data:r,method:l.method,action:i},null,r)}}else typeof i==="function"&&(s.preventDefault(),r=o?Jf(l,o):new FormData(l),pr(n,{pending:!0,data:r,method:l.method,action:i},i,r))},currentTarget:l}]})}}for(Ja=0;Ja<er.length;Ja++)Wa=er[Ja],Er=Wa.toLowerCase(),wr=Wa[0].toUpperCase()+Wa.slice(1),Ft(Er,"on"+wr);var Wa,Er,wr,Ja;Ft(Jd,"onAnimationEnd");Ft(Wd,"onAnimationIteration");Ft(Fd,"onAnimationStart");Ft("dblclick","onDoubleClick");Ft("focusin","onFocus");Ft("focusout","onBlur");Ft(_m,"onTransitionRun");Ft(Lm,"onTransitionStart");Ft(Hm,"onTransitionCancel");Ft($d,"onTransitionEnd");ia("onMouseEnter",["mouseout","mouseover"]);ia("onMouseLeave",["mouseout","mouseover"]);ia("onPointerEnter",["pointerout","pointerover"]);ia("onPointerLeave",["pointerout","pointerover"]);An("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));An("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));An("onBeforeInput",["compositionend","keypress","textInput","paste"]);An("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));An("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));An("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gl));function Hh(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var o=a.length-1;0<=o;o--){var s=a[o],r=s.instance,c=s.currentTarget;if(s=s.listener,r!==i&&l.isPropagationStopped())break t;i=s,l.currentTarget=c;try{i(l)}catch(y){qi(y)}l.currentTarget=null,i=r}else for(o=0;o<a.length;o++){if(s=a[o],r=s.instance,c=s.currentTarget,s=s.listener,r!==i&&l.isPropagationStopped())break t;i=s,l.currentTarget=c;try{i(l)}catch(y){qi(y)}l.currentTarget=null,i=r}}}}function z(t,e){var n=e[Zs];n===void 0&&(n=e[Zs]=new Set);var a=t+"__bubble";n.has(a)||(Nh(e,t,2,!1),n.add(a))}function ks(t,e,n){var a=0;e&&(a|=4),Nh(n,t,a,e)}var bi="_reactListening"+Math.random().toString(36).slice(2);function kh(t){if(!t[bi]){t[bi]=!0,Rd.forEach(function(n){n!=="selectionchange"&&(gb.has(n)||ks(n,!1,t),ks(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[bi]||(e[bi]=!0,ks("selectionchange",!1,e))}}function Nh(t,e,n,a){switch(Zh(e)){case 2:var l=Jb;break;case 8:l=Wb;break;default:l=Ou}n=l.bind(null,e,n,t),l=void 0,!Is||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function Ns(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var s=a.stateNode.containerInfo;if(s===l)break;if(o===4)for(o=a.return;o!==null;){var r=o.tag;if((r===3||r===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;s!==null;){if(o=qn(s),o===null)return;if(r=o.tag,r===5||r===6||r===26||r===27){a=i=o;continue t}s=s.parentNode}}a=a.return}Ud(function(){var c=i,y=Qr(n),m=[];t:{var p=Id.get(t);if(p!==void 0){var h=ho,v=t;switch(t){case"keypress":if(Ti(n)===0)break t;case"keydown":case"keyup":h=cm;break;case"focusin":v="focus",h=ys;break;case"focusout":v="blur",h=ys;break;case"beforeblur":case"afterblur":h=ys;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=pm;break;case Jd:case Wd:case Fd:h=em;break;case $d:h=ym;break;case"scroll":case"scrollend":h=Fy;break;case"wheel":h=bm;break;case"copy":case"cut":case"paste":h=am;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=lf;break;case"toggle":case"beforetoggle":h=vm}var x=(e&4)!==0,w=!x&&(t==="scroll"||t==="scrollend"),f=x?p!==null?p+"Capture":null:p;x=[];for(var u=c,d;u!==null;){var b=u;if(d=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||d===null||f===null||(b=cl(u,f),b!=null&&x.push(vl(u,b,d))),w)break;u=u.return}0<x.length&&(p=new h(p,v,null,n,y),m.push({event:p,listeners:x}))}}if((e&7)===0){t:{if(p=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",p&&n!==$s&&(v=n.relatedTarget||n.fromElement)&&(qn(v)||v[Ml]))break t;if(h||p){if(p=y.window===y?y:(p=y.ownerDocument)?p.defaultView||p.parentWindow:window,h){if(v=n.relatedTarget||n.toElement,h=c,v=v?qn(v):null,v!==null&&(w=Tl(v),x=v.tag,v!==w||x!==5&&x!==27&&x!==6))v=null}else h=null,v=c;if(h!==v){if(x=nf,b="onMouseLeave",f="onMouseEnter",u="mouse",t==="pointerout"||t==="pointerover")x=lf,b="onPointerLeave",f="onPointerEnter",u="pointer";if(w=h==null?p:Ya(h),d=v==null?p:Ya(v),p=new x(b,u+"leave",h,n,y),p.target=w,p.relatedTarget=d,b=null,qn(y)===c&&(x=new x(f,u+"enter",v,n,y),x.target=d,x.relatedTarget=w,b=x),w=b,h&&v)e:{x=vb,f=h,u=v,d=0;for(b=f;b;b=x(b))d++;b=0;for(var S=u;S;S=x(S))b++;for(;0<d-b;)f=x(f),d--;for(;0<b-d;)u=x(u),b--;for(;d--;){if(f===u||u!==null&&f===u.alternate){x=f;break e}f=x(f),u=x(u)}x=null}else x=null;h!==null&&Wf(m,p,h,x,!1),v!==null&&w!==null&&Wf(m,w,v,x,!0)}}}t:{if(p=c?Ya(c):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var O=uf;else if(rf(p))if(Yd)O=Rm;else{O=Om;var A=Mm}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?c&&qr(c.elementType)&&(O=uf):O=Dm;if(O&&(O=O(t,c))){Qd(m,O,n,y);break t}A&&A(t,p,c),t==="focusout"&&c&&p.type==="number"&&c.memoizedProps.value!=null&&Fs(p,"number",p.value)}switch(A=c?Ya(c):window,t){case"focusin":if(rf(A)||A.contentEditable==="true")Vn=A,Ps=c,Ia=null;break;case"focusout":Ia=Ps=Vn=null;break;case"mousedown":tr=!0;break;case"contextmenu":case"mouseup":case"dragend":tr=!1,pf(m,n,y);break;case"selectionchange":if(Cm)break;case"keydown":case"keyup":pf(m,n,y)}var M;if(Xr)t:{switch(t){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else Yn?Gd(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");if(T&&(Bd&&n.locale!=="ko"&&(Yn||T!=="onCompositionStart"?T==="onCompositionEnd"&&Yn&&(M=jd()):(Ne=y,Yr=("value"in Ne)?Ne.value:Ne.textContent,Yn=!0)),A=lo(c,T),0<A.length&&(T=new af(T,t,null,n,y),m.push({event:T,listeners:A}),M?T.data=M:(M=qd(n),M!==null&&(T.data=M)))),M=Sm?Am(t,n):Tm(t,n))T=lo(c,"onBeforeInput"),0<T.length&&(A=new af("onBeforeInput","beforeinput",null,n,y),m.push({event:A,listeners:T}),A.data=M);bb(m,t,c,n,y)}Hh(m,e)})}function vl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function lo(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=cl(t,n),l!=null&&a.unshift(vl(t,l,i)),l=cl(t,e),l!=null&&a.push(vl(t,l,i))),t.tag===3)return a;t=t.return}return[]}function vb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Wf(t,e,n,a,l){for(var i=e._reactName,o=[];n!==null&&n!==a;){var s=n,r=s.alternate,c=s.stateNode;if(s=s.tag,r!==null&&r===a)break;s!==5&&s!==26&&s!==27||c===null||(r=c,l?(c=cl(n,i),c!=null&&o.unshift(vl(n,c,r))):l||(c=cl(n,i),c!=null&&o.push(vl(n,c,r)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var xb=/\r\n?/g,Sb=/\u0000|\uFFFD/g;function Ff(t){return(typeof t==="string"?t:""+t).replace(xb,`
`).replace(Sb,"")}function Uh(t,e){return e=Ff(e),Ff(t)===e?!0:!1}function j(t,e,n,a,l,i){switch(n){case"children":typeof a==="string"?e==="body"||e==="textarea"&&a===""||oa(t,a):(typeof a==="number"||typeof a==="bigint")&&e!=="body"&&oa(t,""+a);break;case"className":ci(t,"class",a);break;case"tabIndex":ci(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ci(t,n,a);break;case"style":Nd(t,a,i);break;case"data":if(e!=="object"){ci(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a==="function"||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=Si(""+a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i==="function"&&(n==="formAction"?(e!=="input"&&j(t,e,"name",l.name,l,null),j(t,e,"formEncType",l.formEncType,l,null),j(t,e,"formMethod",l.formMethod,l,null),j(t,e,"formTarget",l.formTarget,l,null)):(j(t,e,"encType",l.encType,l,null),j(t,e,"method",l.method,l,null),j(t,e,"target",l.target,l,null)));if(a==null||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=Si(""+a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=he);break;case"onScroll":a!=null&&z("scroll",t);break;case"onScrollEnd":a!=null&&z("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(g(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(g(60));t.innerHTML=n}}break;case"multiple":t.multiple=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"muted":t.muted=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a==="function"||typeof a==="boolean"||typeof a==="symbol"){t.removeAttribute("xlink:href");break}n=Si(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""+a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a==="function"||typeof a==="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":z("beforetoggle",t),z("toggle",t),xi(t,"popover",a);break;case"xlinkActuate":oe(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":oe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":oe(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":oe(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":oe(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":oe(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":oe(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":oe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":oe(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":xi(t,"is",a);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Jy.get(n)||n,xi(t,n,a)}}function Mr(t,e,n,a,l,i){switch(n){case"style":Nd(t,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(g(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(g(60));t.innerHTML=n}}break;case"children":typeof a==="string"?oa(t,a):(typeof a==="number"||typeof a==="bigint")&&oa(t,""+a);break;case"onScroll":a!=null&&z("scroll",t);break;case"onScrollEnd":a!=null&&z("scrollend",t);break;case"onClick":a!=null&&(t.onclick=he);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!zd.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),e=n.slice(2,l?n.length-7:void 0),i=t[Et]||null,i=i!=null?i[n]:null,typeof i==="function"&&t.removeEventListener(e,i,l),typeof a==="function")){typeof i!=="function"&&i!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,a,l);break t}n in t?t[n]=a:a===!0?t.setAttribute(n,""):xi(t,n,a)}}}function pt(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":z("error",t),z("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var o=n[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(g(137,e));default:j(t,e,i,o,n,null)}}l&&j(t,e,"srcSet",n.srcSet,n,null),a&&j(t,e,"src",n.src,n,null);return;case"input":z("invalid",t);var s=i=o=l=null,r=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var y=n[a];if(y!=null)switch(a){case"name":l=y;break;case"type":o=y;break;case"checked":r=y;break;case"defaultChecked":c=y;break;case"value":i=y;break;case"defaultValue":s=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(g(137,e));break;default:j(t,e,a,y,n,null)}}Ld(t,i,s,r,c,o,l,!1);return;case"select":z("invalid",t),a=o=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":o=s;break;case"multiple":a=s;default:j(t,e,l,s,n,null)}e=i,n=o,t.multiple=!!a,e!=null?In(t,!!a,e,!1):n!=null&&In(t,!!a,n,!0);return;case"textarea":z("invalid",t),i=l=a=null;for(o in n)if(n.hasOwnProperty(o)&&(s=n[o],s!=null))switch(o){case"value":a=s;break;case"defaultValue":l=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(g(91));break;default:j(t,e,o,s,n,null)}kd(t,a,l,i);return;case"option":for(r in n)if(n.hasOwnProperty(r)&&(a=n[r],a!=null))switch(r){case"selected":t.selected=a&&typeof a!=="function"&&typeof a!=="symbol";break;default:j(t,e,r,a,n,null)}return;case"dialog":z("beforetoggle",t),z("toggle",t),z("cancel",t),z("close",t);break;case"iframe":case"object":z("load",t);break;case"video":case"audio":for(a=0;a<gl.length;a++)z(gl[a],t);break;case"image":z("error",t),z("load",t);break;case"details":z("toggle",t);break;case"embed":case"source":case"link":z("error",t),z("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(g(137,e));default:j(t,e,c,a,n,null)}return;default:if(qr(e)){for(y in n)n.hasOwnProperty(y)&&(a=n[y],a!==void 0&&Mr(t,e,y,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&j(t,e,s,a,n,null))}function Ab(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,s=null,r=null,c=null,y=null;for(h in n){var m=n[h];if(n.hasOwnProperty(h)&&m!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":r=m;default:a.hasOwnProperty(h)||j(t,e,h,null,a,m)}}for(var p in a){var h=a[p];if(m=n[p],a.hasOwnProperty(p)&&(h!=null||m!=null))switch(p){case"type":i=h;break;case"name":l=h;break;case"checked":c=h;break;case"defaultChecked":y=h;break;case"value":o=h;break;case"defaultValue":s=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(g(137,e));break;default:h!==m&&j(t,e,p,h,a,m)}}Ws(t,o,s,r,c,y,i,l);return;case"select":h=o=s=p=null;for(i in n)if(r=n[i],n.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":h=r;default:a.hasOwnProperty(i)||j(t,e,i,null,a,r)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":p=i;break;case"defaultValue":s=i;break;case"multiple":o=i;default:i!==r&&j(t,e,l,i,a,r)}e=s,n=o,a=h,p!=null?In(t,!!n,p,!1):!!a!==!!n&&(e!=null?In(t,!!n,e,!0):In(t,!!n,n?[]:"",!1));return;case"textarea":h=p=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:j(t,e,s,null,a,l)}for(o in a)if(l=a[o],i=n[o],a.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":p=l;break;case"defaultValue":h=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(g(91));break;default:l!==i&&j(t,e,o,l,a,i)}Hd(t,p,h);return;case"option":for(var v in n)if(p=n[v],n.hasOwnProperty(v)&&p!=null&&!a.hasOwnProperty(v))switch(v){case"selected":t.selected=!1;break;default:j(t,e,v,null,a,p)}for(r in a)if(p=a[r],h=n[r],a.hasOwnProperty(r)&&p!==h&&(p!=null||h!=null))switch(r){case"selected":t.selected=p&&typeof p!=="function"&&typeof p!=="symbol";break;default:j(t,e,r,p,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)p=n[x],n.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&j(t,e,x,null,a,p);for(c in a)if(p=a[c],h=n[c],a.hasOwnProperty(c)&&p!==h&&(p!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(g(137,e));break;default:j(t,e,c,p,a,h)}return;default:if(qr(e)){for(var w in n)p=n[w],n.hasOwnProperty(w)&&p!==void 0&&!a.hasOwnProperty(w)&&Mr(t,e,w,void 0,a,p);for(y in a)p=a[y],h=n[y],!a.hasOwnProperty(y)||p===h||p===void 0&&h===void 0||Mr(t,e,y,p,a,h);return}}for(var f in n)p=n[f],n.hasOwnProperty(f)&&p!=null&&!a.hasOwnProperty(f)&&j(t,e,f,null,a,p);for(m in a)p=a[m],h=n[m],!a.hasOwnProperty(m)||p===h||p==null&&h==null||j(t,e,m,p,a,h)}function $f(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Tb(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],{transferSize:i,initiatorType:o,duration:s}=l;if(i&&s&&$f(o)){o=0,s=l.responseEnd;for(a+=1;a<n.length;a++){var r=n[a],c=r.startTime;if(c>s)break;var y=r.transferSize,m=r.initiatorType;y&&$f(m)&&(r=r.responseEnd,o+=y*(r<s?1:(s-c)/(r-c)))}if(--a,e+=8*(i+o)/(l.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var Or=null,Dr=null;function io(t){return t.nodeType===9?t:t.ownerDocument}function If(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jh(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Rr(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Us=null;function Eb(){var t=window.event;if(t&&t.type==="popstate"){if(t===Us)return!1;return Us=t,!0}return Us=null,!1}var Bh=typeof setTimeout==="function"?setTimeout:void 0,wb=typeof clearTimeout==="function"?clearTimeout:void 0,Pf=typeof Promise==="function"?Promise:void 0,Mb=typeof queueMicrotask==="function"?queueMicrotask:typeof Pf<"u"?function(t){return Pf.resolve(null).then(t).catch(Ob)}:Bh;function Ob(t){setTimeout(function(){throw t})}function Ie(t){return t==="head"}function td(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),ha(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")rl(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,rl(n);for(var i=n.firstChild;i;){var o=i.nextSibling,s=i.nodeName;i[Ol]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=o}}else n==="body"&&rl(t.ownerDocument.body);n=l}while(n);ha(e)}function ed(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function zr(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":zr(n),Gr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function Db(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!a)if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;else if(!t[Ol])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=Xt(t.nextSibling),t===null)break}return null}function Rb(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=Xt(t.nextSibling),t===null)return null}return t}function Gh(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=Xt(t.nextSibling),t===null)return null}return t}function Cr(t){return t.data==="$?"||t.data==="$~"}function _r(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function zb(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Xt(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Lr=null;function nd(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Xt(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function ad(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function qh(t,e,n){switch(e=io(n),t){case"html":if(t=e.documentElement,!t)throw Error(g(452));return t;case"head":if(t=e.head,!t)throw Error(g(453));return t;case"body":if(t=e.body,!t)throw Error(g(454));return t;default:throw Error(g(451))}}function rl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Gr(t)}var Kt=new Map,ld=new Set;function oo(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var we=k.d;k.d={f:Cb,r:_b,D:Lb,C:Hb,L:kb,m:Nb,X:jb,S:Ub,M:Bb};function Cb(){var t=we.f(),e=wo();return t||e}function _b(t){var e=ya(t);e!==null&&e.tag===5&&e.type==="form"?Np(e):we.r(t)}var va=typeof document>"u"?null:document;function Qh(t,e,n){var a=va;if(a&&typeof e==="string"&&e){var l=Gt(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n==="string"&&(l+='[crossorigin="'+n+'"]'),ld.has(l)||(ld.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),pt(e,"link",t),ot(e),a.head.appendChild(e)))}}function Lb(t){we.D(t),Qh("dns-prefetch",t,null)}function Hb(t,e){we.C(t,e),Qh("preconnect",t,e)}function kb(t,e,n){we.L(t,e,n);var a=va;if(a&&t&&e){var l='link[rel="preload"][as="'+Gt(e)+'"]';e==="image"?n&&n.imageSrcSet?(l+='[imagesrcset="'+Gt(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(l+='[imagesizes="'+Gt(n.imageSizes)+'"]')):l+='[href="'+Gt(t)+'"]':l+='[href="'+Gt(t)+'"]';var i=l;switch(e){case"style":i=pa(t);break;case"script":i=xa(t)}Kt.has(i)||(t=V({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Kt.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(Ll(i))||e==="script"&&a.querySelector(Hl(i))||(e=a.createElement("link"),pt(e,"link",t),ot(e),a.head.appendChild(e)))}}function Nb(t,e){we.m(t,e);var n=va;if(n&&t){var a=e&&typeof e.as==="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Gt(a)+'"][href="'+Gt(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=xa(t)}if(!Kt.has(i)&&(t=V({rel:"modulepreload",href:t},e),Kt.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Hl(i)))return}a=n.createElement("link"),pt(a,"link",t),ot(a),n.head.appendChild(a)}}}function Ub(t,e,n){we.S(t,e,n);var a=va;if(a&&t){var l=$n(a).hoistableStyles,i=pa(t);e=e||"default";var o=l.get(i);if(!o){var s={loading:0,preload:null};if(o=a.querySelector(Ll(i)))s.loading=5;else{t=V({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Kt.get(i))&&Eu(t,n);var r=o=a.createElement("link");ot(r),pt(r,"link",t),r._p=new Promise(function(c,y){r.onload=c,r.onerror=y}),r.addEventListener("load",function(){s.loading|=1}),r.addEventListener("error",function(){s.loading|=2}),s.loading|=4,_i(o,e,a)}o={type:"stylesheet",instance:o,count:1,state:s},l.set(i,o)}}}function jb(t,e){we.X(t,e);var n=va;if(n&&t){var a=$n(n).hoistableScripts,l=xa(t),i=a.get(l);i||(i=n.querySelector(Hl(l)),i||(t=V({src:t,async:!0},e),(e=Kt.get(l))&&wu(t,e),i=n.createElement("script"),ot(i),pt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Bb(t,e){we.M(t,e);var n=va;if(n&&t){var a=$n(n).hoistableScripts,l=xa(t),i=a.get(l);i||(i=n.querySelector(Hl(l)),i||(t=V({src:t,async:!0,type:"module"},e),(e=Kt.get(l))&&wu(t,e),i=n.createElement("script"),ot(i),pt(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function id(t,e,n,a){var l=(l=Ge.current)?oo(l):null;if(!l)throw Error(g(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=pa(n.href),n=$n(l).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=pa(n.href);var i=$n(l).hoistableStyles,o=i.get(t);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,o),(i=l.querySelector(Ll(t)))&&!i._p&&(o.instance=i,o.state.loading=5),Kt.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Kt.set(t,n),i||Gb(l,t,n,o.state))),e&&a===null)throw Error(g(528,""));return o}if(e&&a!==null)throw Error(g(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=xa(n),n=$n(l).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(g(444,t))}}function pa(t){return'href="'+Gt(t)+'"'}function Ll(t){return'link[rel="stylesheet"]['+t+"]"}function Yh(t){return V({},t,{"data-precedence":t.precedence,precedence:null})}function Gb(t,e,n,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),pt(e,"link",n),ot(e),t.head.appendChild(e))}function xa(t){return'[src="'+Gt(t)+'"]'}function Hl(t){return"script[async]"+t}function od(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Gt(n.href)+'"]');if(a)return e.instance=a,ot(a),a;var l=V({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),ot(a),pt(a,"style",l),_i(a,n.precedence,t),e.instance=a;case"stylesheet":l=pa(n.href);var i=t.querySelector(Ll(l));if(i)return e.state.loading|=4,e.instance=i,ot(i),i;a=Yh(n),(l=Kt.get(l))&&Eu(a,l),i=(t.ownerDocument||t).createElement("link"),ot(i);var o=i;return o._p=new Promise(function(s,r){o.onload=s,o.onerror=r}),pt(i,"link",a),e.state.loading|=4,_i(i,n.precedence,t),e.instance=i;case"script":if(i=xa(n.src),l=t.querySelector(Hl(i)))return e.instance=l,ot(l),l;if(a=n,l=Kt.get(i))a=V({},n),wu(a,l);return t=t.ownerDocument||t,l=t.createElement("script"),ot(l),pt(l,"link",a),t.head.appendChild(l),e.instance=l;case"void":return null;default:throw Error(g(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,_i(a,n.precedence,t));return e.instance}function _i(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,o=0;o<a.length;o++){var s=a[o];if(s.dataset.precedence===e)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Eu(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function wu(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Li=null;function sd(t,e,n){if(Li===null){var a=new Map,l=Li=new Map;l.set(n,a)}else l=Li,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;a.set(t,null),n=n.getElementsByTagName(t);for(l=0;l<n.length;l++){var i=n[l];if(!(i[Ol]||i[ct]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(e)||"";o=t+o;var s=a.get(o);s?s.push(i):a.set(o,[i])}}return a}function rd(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function qb(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function Vh(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function Qb(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!=="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=pa(a.href),i=e.querySelector(Ll(l));if(i){e=i._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=so.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,ot(i);return}i=e.ownerDocument||e,a=Yh(a),(l=Kt.get(l))&&Eu(a,l),i=i.createElement("link"),ot(i);var o=i;o._p=new Promise(function(s,r){o.onload=s,o.onerror=r}),pt(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=so.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var js=0;function Yb(t,e){return t.stylesheets&&t.count===0&&Hi(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Hi(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},60000+e);0<t.imgBytes&&js===0&&(js=62500*Tb());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hi(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>js?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function so(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hi(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ro=null;function Hi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ro=new Map,e.forEach(Vb,t),ro=null,so.call(t))}function Vb(t,e){if(!(e.state.loading&4)){var n=ro.get(t);if(n)var a=n.get(null);else{n=new Map,ro.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];if(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")n.set(o.dataset.precedence,o),a=o}a&&n.set(null,a)}l=e.instance,o=l.getAttribute("data-precedence"),i=n.get(o)||a,i===a&&n.set(null,l),n.set(o,l),this.count++,a=so.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var xl={$$typeof:pe,Provider:null,Consumer:null,_currentValue:cn,_currentValue2:cn,_threadCount:0};function Xb(t,e,n,a,l,i,o,s,r){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.incompleteTransitions=new Map}function Kb(t,e,n,a,l,i,o,s,r,c,y,m){return t=new Xb(t,e,n,o,r,c,y,m,s),e=1,i===!0&&(e|=24),i=Dt(3,null,null,e),t.current=i,i.stateNode=t,e=Ir(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},eu(i),t}function Zb(t){if(!t)return Zn;return t=Zn,t}function Xh(t,e,n,a,l,i){l=Zb(l),a.context===null?a.context=l:a.pendingContext=l,a=hn(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=yn(t,a,e),n!==null&&(Tt(n,t,e),tl(n,t,e))}function ud(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Mu(t,e){ud(t,e),(t=t.alternate)&&ud(t,e)}function Kh(t){if(t.tag===13||t.tag===31){var e=wn(t,67108864);e!==null&&Tt(e,t,67108864),Mu(t,67108864)}}function cd(t){if(t.tag===13||t.tag===31){var e=Vt();e=Od(e);var n=wn(t,e);n!==null&&Tt(n,t,e),Mu(t,e)}}var uo=!0;function Jb(t,e,n,a){var l=E.T;E.T=null;var i=k.p;try{k.p=2,Ou(t,e,n,a)}finally{k.p=i,E.T=l}}function Wb(t,e,n,a){var l=E.T;E.T=null;var i=k.p;try{k.p=8,Ou(t,e,n,a)}finally{k.p=i,E.T=l}}function Ou(t,e,n,a){if(uo){var l=Hr(a);if(l===null)Ns(t,e,a,co,n),fd(t,a);else if($b(l,t,e,n,a))a.stopPropagation();else if(fd(t,a),e&4&&-1<Fb.indexOf(t)){for(;l!==null;){var i=ya(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=on(i.pendingLanes);if(o!==0){var s=i;s.pendingLanes|=2;for(s.entangledLanes|=2;o;){var r=1<<31-_t(o);s.entanglements[1]|=r,o&=~r}Ee(i),(H&6)===0&&(Pi=zt()+500,_l(0,!1))}}break;case 31:case 13:s=wn(i,2),s!==null&&Tt(s,i,2),wo(),Mu(i,2)}if(i=Hr(a),i===null&&Ns(t,e,a,co,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else Ns(t,e,a,null,n)}}function Hr(t){return t=Qr(t),Du(t)}var co=null;function Du(t){if(co=null,t=qn(t),t!==null){var e=Tl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=yd(e),t!==null)return t;t=null}else if(n===31){if(t=md(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return co=t,null}function Zh(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_y()){case xd:return 2;case Sd:return 8;case Bi:case Ly:return 32;case Ad:return 268435456;default:return 32}default:return 32}}var kr=!1,Ve=null,Xe=null,Ke=null,Sl=new Map,Al=new Map,He=[],Fb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fd(t,e){switch(t){case"focusin":case"focusout":Ve=null;break;case"dragenter":case"dragleave":Xe=null;break;case"mouseover":case"mouseout":Ke=null;break;case"pointerover":case"pointerout":Sl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Al.delete(e.pointerId)}}function Ga(t,e,n,a,l,i){if(t===null||t.nativeEvent!==i)return t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=ya(e),e!==null&&Kh(e)),t;return t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t}function $b(t,e,n,a,l){switch(e){case"focusin":return Ve=Ga(Ve,t,e,n,a,l),!0;case"dragenter":return Xe=Ga(Xe,t,e,n,a,l),!0;case"mouseover":return Ke=Ga(Ke,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return Sl.set(i,Ga(Sl.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Al.set(i,Ga(Al.get(i)||null,t,e,n,a,l)),!0}return!1}function Jh(t){var e=qn(t.target);if(e!==null){var n=Tl(e);if(n!==null){if(e=n.tag,e===13){if(e=yd(n),e!==null){t.blockedOn=e,Wc(t.priority,function(){cd(n)});return}}else if(e===31){if(e=md(n),e!==null){t.blockedOn=e,Wc(t.priority,function(){cd(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ki(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hr(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);$s=a,n.target.dispatchEvent(a),$s=null}else return e=ya(n),e!==null&&Kh(e),t.blockedOn=n,!1;e.shift()}return!0}function dd(t,e,n){ki(t)&&n.delete(e)}function Ib(){kr=!1,Ve!==null&&ki(Ve)&&(Ve=null),Xe!==null&&ki(Xe)&&(Xe=null),Ke!==null&&ki(Ke)&&(Ke=null),Sl.forEach(dd),Al.forEach(dd)}function gi(t,e){t.blockedOn===e&&(t.blockedOn=null,kr||(kr=!0,nn(en,Ib)))}var vi=null;function pd(t){vi!==t&&(vi=t,nn(en,function(){vi===t&&(vi=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!=="function")if(Du(a||n)===null)continue;else break;var i=ya(n);i!==null&&(t.splice(e,3),e-=3,pr(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function ha(t){function e(r){return gi(r,t)}Ve!==null&&gi(Ve,t),Xe!==null&&gi(Xe,t),Ke!==null&&gi(Ke,t),Sl.forEach(e),Al.forEach(e);for(var n=0;n<He.length;n++){var a=He[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<He.length&&(n=He[0],n.blockedOn===null);)Jh(n),n.blockedOn===null&&He.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],o=l[Et]||null;if(typeof i==="function")o||pd(n);else if(o){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=i[Et]||null)s=o.formAction;else if(Du(l)!==null)continue}else s=o.action;typeof s==="function"?n[a+1]=s:(n.splice(a,3),a-=3),pd(n)}}}function Pb(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return l=o})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Ru(t){this._internalRoot=t}zu.prototype.render=Ru.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(g(409));var n=e.current,a=Vt();Xh(n,a,t,e,null,null)};zu.prototype.unmount=Ru.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Xh(t.current,2,null,t,null,null),wo(),e[Ml]=null}};function zu(t){this._internalRoot=t}zu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Dd();t={blockedOn:null,target:t,priority:e};for(var n=0;n<He.length&&e!==0&&e<He[n].priority;n++);He.splice(n,0,t),n===0&&Jh(t)}};var hd=Go;if(hd!=="19.2.5")throw Error(g(527,hd,"19.2.5"));k.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(g(188));throw t=Object.keys(t).join(","),Error(g(268,t))}return t=wy(e),t=t!==null?bd(t):null,t=t===null?null:t.stateNode,t};var tg={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:E,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(jn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!jn.isDisabled&&jn.supportsFiber)try{El=jn.inject(tg),Ct=jn}catch(t){}}var jn;var Cu=function(t,e){if(!Ey(t))throw Error(g(299));var n=!1,a="",l=Wm,i=Fm,o=$m;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=Kb(t,1,!1,null,null,n,a,null,l,i,o,Pb),t[Ml]=e.current,kh(t),new Ru(e)};Wh();var On=zc();var Fh=`
<canvas id="game"></canvas>
<div id="vignette"></div>

<div class="hud" id="hudTL">
  <div class="statbox">
    <div id="cash"><small>DAHLE MECHANICS™ — CASH</small>$<span id="cashAmt">250</span></div>
    <div id="repRow"><span id="stars"></span><span id="repName">Shade-Tree Tech</span></div>
    <div id="clock">Day <b id="dayNum">1</b> · <b id="clockTime">8:00 AM</b> · Jobs: <b id="jobsDone">0</b><br>Toolboxes: <b id="boxCount">0/24</b> · City: <b id="completion">0%</b></div>
    <div id="heatRow"></div>
  </div>
</div>
<div class="hud" id="hudTR">
  <canvas id="minimap" width="168" height="126"></canvas>
  <div id="speedo"><b id="mph">0</b> <span>MPH</span></div>
</div>
<div id="topBtns">
  <button class="iconbtn" id="btnPause" title="Pause (P)">II</button>
  <button class="iconbtn" id="btnMute" title="Sound on/off">♪</button>
  <button class="iconbtn wide" id="btnRadio" title="Radio">RADIO: OFF</button>
  <button class="iconbtn wide" id="btnBoard" title="Daily job board — bonus pay">DAILY JOBS</button>
</div>
<div class="hud" id="hudBL">
  <div class="barwrap" id="fuelWrap"><label><span>FUEL</span><span id="fuelPct">100%</span></label><div class="bar"><i id="fuelFill" style="width:100%"></i></div></div>
  <div class="barwrap"><label><span>TRUCK CONDITION</span><span id="hpPct">100%</span></label><div class="bar"><i id="hpFill" style="width:100%"></i></div></div>
</div>
<div class="hud" id="jobTracker">
  <div id="jobCard">
    <div class="jt" id="jobTitle">No active job</div>
    <div class="jd" id="jobDesc">Answer dispatch calls, run the job, get paid. HQ garage is in Midtown — park there for upgrades and new trucks.</div>
    <div id="repairWrap"><div class="rlabel" id="repairLabel">HOLD [E] OR THE ACTION BUTTON</div><div id="repairBar"><div id="repairFill"></div></div></div>
  </div>
</div>

<div id="dispatch">
  <div class="ring"><span>INCOMING CALL — DISPATCH</span><span id="dispatchTimer">0:20</span></div>
  <h3 id="dName">Customer</h3>
  <p id="dIssue"></p>
  <p id="dWhere"></p>
  <p>Pays <span class="pay" id="dPay">$0</span> · <span id="dTime"></span> on the clock</p>
  <div class="btns">
    <button class="btn btnAccept" id="btnAcceptJob">ACCEPT JOB</button>
    <button class="btn btnDecline" id="btnDeclineJob">Pass</button>
  </div>
</div>

<div id="toasts"></div>
<div id="bigBanner"><div class="bb" id="bbText"></div><div class="bs" id="bbSub"></div></div>

<div id="touch">
  <div class="cluster">
    <div class="tbtn" id="tLeft">◀</div>
    <div class="tbtn" id="tRight">▶</div>
  </div>
  <div class="spacer"></div>
  <div class="cluster">
    <div class="tbtn wide" id="tBrake">BRAKE</div>
    <div class="tbtn" id="btnActionTouch">FIX</div>
    <div class="tbtn wide" id="tGas">GAS</div>
  </div>
</div>
<div id="hint">WASD / Arrows — drive<br>Hold E — repair · hook · fuel · interact<br>Shift — handbrake · P — pause · R — radio</div>

<div class="overlay" id="menuPanel">
  <div class="panel">
    <h1>GRAND TOOL AUTO<span class="tm">™</span><br><span class="gta">HOUSTON</span></h1>
    <p class="tagline">The whole city is yours — <b>the Heights to Hobby, the Galleria to Pasadena</b>. Build a mobile mechanic empire for <b>Dahle Mechanics™</b>: take dispatch missions, <b>repair, tow, and deliver parts</b> across a living Houston with traffic, pedestrians, and HPD heat that rises every time you get sloppy.</p>
    <p id="menuSave" hidden></p>
    <div class="howto">
      <div><b>DRIVE</b> — WASD / arrows, or the on-screen pedals</div>
      <div><b>MISSIONS</b> — Repairs, tow jobs, and parts runs from dispatch</div>
      <div><b>WORK</b> — Park at the beacon, hold E / FIX to wrench or hook up</div>
      <div><b>TOWS</b> — Hook the dead ride, drag it back to a shop zone</div>
      <div><b>GARAGE</b> — HQ in Midtown: upgrades + 4 trucks to buy and swap</div>
      <div><b>SIDE HUSTLES</b> — 24 lost toolboxes, checkpoint time trials, a 2nd shop to buy</div>
      <div><b>HEAT</b> — Wreck cars, clip peds, speed past HPD = stars. Get busted, get fined</div>
      <div><b>RADIO</b> — R key or the RADIO button: country, beats, or off</div>
    </div>
    <button class="bigbtn" id="btnStart">START ENGINE</button>
    <button class="ghostbtn" id="btnNewGame" hidden>NEW GAME — WIPE SAVE</button>
    <button class="ghostbtn" id="btnBoardMenu">TODAY'S JOB BOARD — BONUS PAY JOBS</button>
    <button class="ghostbtn" id="btnFamily">DAHLE APP FAMILY™ — ALL MY APPS</button>
    <button class="ghostbtn" id="btnShareEmpireMenu">SHARE MY EMPIRE</button>
    <div class="housead" id="houseAd" aria-label="More games from the Dahle App Family">
      <div class="housead-top"><span class="adtag">AD · Dahle App Family™</span></div>
      <div class="housead-body">
        <div class="housead-text">
          <div class="housead-name" id="houseAdName">DahleDash™</div>
          <p class="housead-hook" id="houseAdHook">Endless dash — how far can you run it?</p>
        </div>
        <a class="housead-play" id="houseAdPlay" href="../dahledash/" target="_blank" rel="noreferrer">▶ Play</a>
      </div>
      <div class="housead-dots" id="houseAdDots"></div>
    </div>
    <div class="gearbox">
      <div class="secTitle">TOOLS &amp; GEAR I USE</div>
      <p class="geartext">The real-world tools and gear behind Dahle Mechanics™ — the Houston shop that built this game. Browse the full list on Amazon.</p>
      <a class="gearlink" href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="noopener sponsored">Shop tools &amp; gear on Amazon ›</a>
      <p class="gearnote"><b>Affiliate link:</b> this is an Amazon affiliate link for Dahle Mechanics™ (tag: dahlemechanic-20). If you buy through it, Dahle Mechanics™ may earn a commission at no extra cost to you.</p>
    </div>
    <div class="goalbox"><b>THE GOAL — HOUSTON LEGEND:</b> bank $20,000 and earn a 5-star reputation. 100% the city: every toolbox found, every truck owned, the East End shop bought.<br><b>DAILY CREW BONUS:</b> your progress is saved on this device — come back every day and your streak pays out, starting at $150 a day and growing $50 a day.</div>
  </div>
</div>

<div class="overlay" id="garagePanel" hidden>
  <div class="panel">
    <h2 id="garageTitle">DAHLE MECHANICS™ — HQ GARAGE</h2>
    <div class="garageStats"><span>Cash: <b id="gCash">$0</b></span><span>Truck: <b id="gTruck">Work Pickup</b></span><span>Condition: <b id="gHp">100%</b></span></div>
    <div class="secTitle">UPGRADES</div>
    <div id="upgrades"></div>
    <div class="secTitle">TRUCKS — BUY &amp; SWAP</div>
    <div id="vehicles"></div>
    <div class="secTitle">EMPIRE</div>
    <div id="empire"></div>
    <button class="ghostbtn" id="btnShareEmpireGarage">SHARE MY EMPIRE</button>
    <button class="ghostbtn" id="btnLeaveGarage">BACK TO THE STREETS</button>
  </div>
</div>

<div class="overlay" id="pausePanel" hidden>
  <div class="panel" style="text-align:center;">
    <h2>PAUSED</h2>
    <p class="tagline" style="text-align:center;" id="pauseStats"></p>
    <button class="bigbtn" id="btnResume">RESUME</button>
    <button class="ghostbtn" id="btnShare">SHARE YOUR RUN</button>
    <button class="ghostbtn" id="btnShareEmpire">SHARE MY EMPIRE</button>
    <button class="ghostbtn" id="btnBoardPause">DAILY JOB BOARD</button>
    <button class="ghostbtn" id="btnFamily2">DAHLE APP FAMILY™ — ALL MY APPS</button>
    <button class="ghostbtn" id="btnRestart">RESTART DAY ONE — WIPE SAVE</button>
  </div>
</div>

<div class="overlay" id="legendPanel" hidden>
  <div class="panel">
    <div class="crown">★</div>
    <h2>HOUSTON LEGEND</h2>
    <p class="tagline">$20,000 banked and a 5-star reputation from the Heights to Hobby. Every fleet, every trucker, every stranded driver in Harris County knows one number now — yours. Dahle Mechanics™ runs this city.</p>
    <button class="bigbtn" id="btnKeepGoing">KEEP RUNNING THE CITY</button>
    <button class="ghostbtn" id="btnShareLegend">SHARE YOUR RUN</button>
  </div>
</div>

<div class="overlay" id="boardPanel" hidden>
  <div class="panel">
    <h2>DAILY JOB BOARD</h2>
    <p class="tagline" id="boardSub">Fresh contracts every morning — bonus pay, first come first served.</p>
    <div id="boardList"></div>
    <button class="ghostbtn" id="btnCloseBoard">CLOSE</button>
  </div>
</div>

<div class="overlay" id="familyPanel" hidden>
  <div class="panel">
    <h2>DAHLE APP FAMILY<span class="tm">™</span></h2>
    <p class="tagline">Every app in the family — one tap takes you there. All built by Dahle Mechanics™.</p>
    <a class="hubLink" href="../dahle-promo-hub/"><span>See all apps in one place — Dahle Promo Hub<small>Every Dahle app on a single page</small></span><span class="arr">›</span></a>
    <div class="secTitle">BUSINESS TOOLS</div>
    <div class="famGrid">
      <a class="famLink" href="../before-after-trade-photo-maker/">Before &amp; After Photo Maker™ <span>›</span></a>
      <a class="famLink" href="../bidboard/">BidBoard™ <span>›</span></a>
      <a class="famLink" href="../booked-solid-booking-reminders/">Booked Solid™ <span>›</span></a>
      <a class="famLink" href="../contractor-job-board-houston/">Contractor Job Board — Houston <span>›</span></a>
      <a class="famLink" href="../dahle-job-cam/">Dahle Job Cam™ <span>›</span></a>
      <a class="famLink" href="../instant-quote-contractor-quotes-invoices/">Instant Quote™ <span>›</span></a>
      <a class="famLink" href="../lead-generator/">Lead Generator™ <span>›</span></a>
      <a class="famLink" href="../poolpro-manager/">PoolPro Manager™ <span>›</span></a>
      <a class="famLink" href="../price-book-pro-what-should-i-charge/">Price Book Pro™ <span>›</span></a>
      <a class="famLink" href="../quotecam/">QuoteCam™ <span>›</span></a>
      <a class="famLink" href="../review-rocket-automatic-review-requests/">Review Rocket™ <span>›</span></a>
      <a class="famLink" href="../shirt-order/">Shirt Order™ <span>›</span></a>
    </div>
    <div class="secTitle">GAMES</div>
    <div class="famGrid">
      <a class="famLink" href="../a-e-artificial-emotions-life-simulator-2/">A.E. Life Simulator™ <span>›</span></a>
      <a class="famLink" href="../boltpop/">BoltPop™ <span>›</span></a>
      <a class="famLink" href="../cratestack/">CrateStack™ <span>›</span></a>
      <a class="famLink" href="../creeper-kart-tool-edition/">Creeper Kart™ <span>›</span></a>
      <a class="famLink" href="../dahle-arcade-all-my-games/">Dahle Arcade™ <span>›</span></a>
      <a class="famLink" href="../dahle-valley/">Dahle Valley™ <span>›</span></a>
      <a class="famLink" href="../dahledash/">DahleDash™ <span>›</span></a>
      <a class="famLink" href="../dragon-ball-z-vs-sonic-clash-of-speed-power/">Dragon Ball Z vs Sonic <span>›</span></a>
      <a class="famLink" href="../dynorun/">DynoRun™ <span>›</span></a>
      <a class="famLink" href="../easy-trader-app/">Easy Trader™ <span>›</span></a>
      <a class="famLink" href="../engine-removal-step-by-step-mechanic-game/">Engine Removal™ <span>›</span></a>
      <a class="famLink" href="../five-nights-at-the-shop/">Five Nights at the Shop™ <span>›</span></a>
      <a class="famLink" href="../gearmatch/">GearMatch™ <span>›</span></a>
      <a class="famLink" href="../god-of-torque/">God of Torque™ <span>›</span></a>
      <a class="famLink" href="../highwayhaul/">HighwayHaul™ <span>›</span></a>
      <a class="famLink" href="../legend-of-the-master-wrench/">Legend of the Master Wrench™ <span>›</span></a>
      <a class="famLink" href="../mall-tycoon/">Mall Tycoon™ <span>›</span></a>
      <a class="famLink" href="../partshunt/">PartsHunt™ <span>›</span></a>
      <a class="famLink" href="../puff-puff-pass-the-rotation-game/">Puff Puff Pass™ <span>›</span></a>
      <a class="famLink" href="../red-wrench-redemption/">Red Wrench Redemption™ <span>›</span></a>
      <a class="famLink" href="../robot-lab-build-race-bridge/">Robot Lab™ <span>›</span></a>
      <a class="famLink" href="../the-sims-today-s-era/">The Sims — Today's Era <span>›</span></a>
      <a class="famLink" href="../the-torque-ring/">The Torque Ring™ <span>›</span></a>
      <a class="famLink" href="../the-wrencher/">The Wrencher™ <span>›</span></a>
      <a class="famLink" href="../tool-chest-domination/">Tool Chest Domination™ <span>›</span></a>
      <a class="famLink" href="../tool-kombat/">Tool Kombat™ <span>›</span></a>
      <a class="famLink" href="../tool-snap-tool-hunter-camera-game/">Tool Snap™ <span>›</span></a>
      <a class="famLink" href="../tool-warriors-dynasty-of-the-shop/">Tool Warriors™ <span>›</span></a>
      <a class="famLink" href="../toolbox-tycoon/">ToolBox Tycoon™ <span>›</span></a>
      <a class="famLink" href="../toolcraft/">Toolcraft™ <span>›</span></a>
      <a class="famLink" href="../toolcraft-evolve-starcraft-tool-edition/">ToolCraft Evolve™ <span>›</span></a>
      <a class="famLink" href="../toolemon-tool-edition/">Toolémon™ <span>›</span></a>
      <a class="famLink" href="../tooltris/">Tooltris™ <span>›</span></a>
      <a class="famLink" href="../torquemerge/">TorqueMerge™ <span>›</span></a>
      <a class="famLink" href="../towsnake/">TowSnake™ <span>›</span></a>
      <a class="famLink" href="../wrenchword-daily/">WrenchWord Daily™ <span>›</span></a>
    </div>
    <div class="secTitle">KIDS &amp; LEARNING</div>
    <div class="famGrid">
      <a class="famLink" href="../kids-learning-adventure/">Kids Learning Adventure™ <span>›</span></a>
      <a class="famLink" href="../kids-tool-learning-app/">Kids Tool Learning™ <span>›</span></a>
      <a class="famLink" href="../reading-adventure-game/">Reading Adventure Game™ <span>›</span></a>
      <a class="famLink" href="../scary-maze-tool-edition-kids/">Scary Maze (Kids)™ <span>›</span></a>
      <a class="famLink" href="../tool-kids-arcade-top-5-tool-editions/">Tool Kids Arcade™ <span>›</span></a>
      <a class="famLink" href="../toolmaster-academy/">ToolMaster Academy™ <span>›</span></a>
    </div>
    <div class="secTitle">VIDEO &amp; SOCIAL</div>
    <div class="famGrid">
      <a class="famLink" href="../bloopertube/">BlooperTube™ <span>›</span></a>
      <a class="famLink" href="../crewchat/">CrewChat™ <span>›</span></a>
      <a class="famLink" href="../dahletube/">DahleTube™ <span>›</span></a>
      <a class="famLink" href="../neighborhood-video-marketplace-houston/">Neighborhood Video Marketplace™ <span>›</span></a>
      <a class="famLink" href="../shopgram/">ShopGram™ <span>›</span></a>
      <a class="famLink" href="../torquetunes/">TorqueTunes™ <span>›</span></a>
      <a class="famLink" href="../wrenchreels/">WrenchReels™ <span>›</span></a>
    </div>
    <div class="secTitle">EVERYDAY TOOLS</div>
    <div class="famGrid">
      <a class="famLink" href="../family-locator-stickers/">FindMyThing™ <span>›</span></a>
      <a class="famLink" href="../free-money-finder/">Free Money Finder™ <span>›</span></a>
      <a class="famLink" href="../maintenance-app/">YouMaintain™ <span>›</span></a>
      <a class="famLink" href="../nearyou-2/">NearYou™ <span>›</span></a>
      <a class="famLink" href="../three-apps-in-one/">Three Apps in One™ <span>›</span></a>
    </div>
    
    <div class="secTitle">TOOLS &amp; GEAR</div>
    <p class="gearnote"><a class="gearlink2" href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="noopener sponsored">Shop the real shop's tools &amp; gear on Amazon ›</a><br>Affiliate link: Amazon affiliate link for Dahle Mechanics™ (tag: dahlemechanic-20) — Dahle Mechanics™ may earn a commission at no extra cost to you.</p>
    <button class="ghostbtn" id="btnCloseFamily">CLOSE</button>
  </div>
</div>

<div id="ownerStatsPanel" hidden style="position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;background:rgba(5,6,8,.82);padding:16px;">
  <div style="background:#171a20;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:22px;width:min(420px,94vw);max-height:90dvh;overflow-y:auto;box-shadow:0 24px 70px rgba(0,0,0,.6);">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
      <h2 style="margin:0;font-size:20px;font-weight:900;">Owner Stats</h2>
      <button id="ownerStatsClose" aria-label="Close" style="border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#f4f1ea;border-radius:8px;width:34px;height:34px;min-height:34px;font-size:15px;line-height:1;">✕</button>
    </div>
    <p style="margin:4px 0 14px;color:#b9b2a4;font-size:13.5px;">Grand Tool Auto™: Houston</p>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:14.5px;"><span style="color:#b9b2a4;">Total visits / opens</span><b id="osVisits">0</b></div>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:14.5px;"><span style="color:#b9b2a4;">Total clicks / taps</span><b id="osClicks">0</b></div>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:14.5px;"><span style="color:#b9b2a4;">Total usage time</span><b id="osTotal">0h 0m 0s</b></div>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:14.5px;"><span style="color:#b9b2a4;">Average session length</span><b id="osAvg">0h 0m 0s</b></div>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:14.5px;"><span style="color:#b9b2a4;">Sessions today</span><b id="osToday">0</b></div>
    <div style="display:flex;justify-content:space-between;gap:12px;padding:9px 0;font-size:14.5px;"><span style="color:#b9b2a4;">Last visit</span><b id="osLast">—</b></div>
    
    <div style="margin-top:18px;border-top:1px solid rgba(255,255,255,.14);padding-top:14px;">
      <h3 style="margin:0 0 8px;font-size:15px;font-weight:900;">Audience (server)</h3>
      <div id="srvStats"><p style="color:#b9b2a4;font-size:13.5px;margin:4px 0;">Loading\\u2026</p></div>
      <p style="margin:12px 0 0;color:#b9b2a4;font-size:12.5px;line-height:1.5;">Installs = people who installed this web app (PWA). Store download counts will come from Microsoft Partner Center once the app is listed there.</p>
      <div id="srvDaily" style="margin-top:12px;"></div>
      <button id="srvResetStats" style="display:block;width:100%;margin-top:14px;border:1px solid rgba(255,90,78,.6);background:rgba(255,90,78,.12);color:#ffd2ce;border-radius:10px;padding:12px;font-size:15px;font-weight:800;">Reset stats</button>
    </div>
    <button id="ownerStatsReset" style="display:block;width:100%;margin-top:16px;border:none;border-radius:10px;padding:12px;font-size:15px;font-weight:800;background:linear-gradient(180deg,#ffb52e,#ff8a1e);color:#231600;">Reset counters</button>
  </div>
</div>

`;var $h=`
"use strict";
/* ============================================================
   GRAND TOOL AUTO: HOUSTON — big open-city mechanic game
   ============================================================ */
const cvs = document.getElementById('game'), ctx = cvs.getContext('2d');
const mm = document.getElementById('minimap'), mmx = mm.getContext('2d');
let VW = 0, VH = 0, DPR = 1;
function resize(){
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  VW = window.innerWidth; VH = window.innerHeight;
  cvs.width = VW * DPR; cvs.height = VH * DPR;
  cvs.style.width = VW + 'px'; cvs.style.height = VH + 'px';
}
window.addEventListener('resize', resize); resize();

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const rng = mulberry32(90210);
const rand=(a,b)=>a+rng()*(b-a);
const irand=(a,b)=>Math.floor(rand(a,b+1));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist2=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1;return Math.sqrt(dx*dx+dy*dy);};

/* ---------- world: 4400 x 3200 Houston ---------- */
const W = 4400, H = 3200;
const roadsX = [200,600,1000,1400,1800,2200,2600,3000,3400,3800,4200];
const roadsY = [200,600,1000,1400,1800,2200,2600,3000];
const ROADW = 124;
const vNames = ["N Shepherd Dr","W Loop 610","Main St","Fannin St","Kirby Dr","I-45 Gulf Fwy","US-59 Eastex","E Loop 610","Telephone Rd","Wayside Dr","Harrisburg Blvd"];
const hNames = ["N Loop 610","Allen Pkwy","Westheimer Rd","Richmond Ave","Bissonnet St","Bellaire Blvd","S Loop 610","Airport Blvd"];
function onRoad(x,y,pad){
  pad = pad||0;
  for(const rx of roadsX) if(Math.abs(x-rx) < ROADW/2+pad) return true;
  for(const ry of roadsY) if(Math.abs(y-ry) < ROADW/2+pad) return true;
  return false;
}
const districts = [
  {n:"THE HEIGHTS", x:60,y:60,w:900,h:500},{n:"ACRES HOMES", x:2500,y:60,w:900,h:500},
  {n:"ENERGY CORRIDOR", x:60,y:560,w:900,h:340},{n:"MIDTOWN", x:1500,y:400,w:1000,h:500},
  {n:"THIRD WARD", x:3300,y:400,w:1000,h:500},{n:"DOWNTOWN", x:1500,y:900,w:1000,h:500},
  {n:"THE GALLERIA", x:60,y:900,w:900,h:700},{n:"EAST END", x:3300,y:900,w:1000,h:700},
  {n:"MONTROSE", x:960,y:1400,w:540,h:500},{n:"MEDICAL CENTER", x:1500,y:1400,w:1000,h:500},
  {n:"SPRING BRANCH", x:60,y:1900,w:900,h:600},{n:"NRG · SOUTH LOOP", x:1500,y:1900,w:1000,h:600},
  {n:"PASADENA", x:2500,y:1900,w:800,h:600},{n:"HOBBY AIRPORT", x:3300,y:2400,w:1000,h:700}
];
function districtAt(x,y){
  for(const d of districts) if(x>=d.x&&x<d.x+d.w&&y>=d.y&&y<d.y+d.h) return d.n;
  return "HOUSTON";
}
/* buildings */
const buildings = [], parks = [];
const roofCols = ["#8d8578","#7a7268","#98907f","#6e6a63","#a39a86","#857b6d","#79716a"];
for(let i=0;i<roadsX.length-1;i++) for(let j=0;j<roadsY.length-1;j++){
  const bx0 = roadsX[i]+ROADW/2+16, bx1 = roadsX[i+1]-ROADW/2-16;
  const by0 = roadsY[j]+ROADW/2+16, by1 = roadsY[j+1]-ROADW/2-16;
  if(i===3&&j===2) continue; /* HQ block */
  if(i===0&&j===2) continue; /* parts depot block */
  if(i===8&&j===3) continue; /* east shop block */
  if(rng()<0.11){ parks.push({x:bx0,y:by0,w:bx1-bx0,h:by1-by0}); continue; }
  const cols = irand(2,3), rows = irand(2,3);
  const cw=(bx1-bx0)/cols, ch=(by1-by0)/rows;
  for(let a=0;a<cols;a++) for(let b=0;b<rows;b++){
    if(rng()<0.14) continue;
    const m=7;
    buildings.push({x:bx0+a*cw+m, y:by0+b*ch+m, w:cw-2*m-rand(0,14), h:ch-2*m-rand(0,14),
      c:roofCols[irand(0,roofCols.length-1)], ac:rng()<0.6, tall:rng()<0.25});
  }
}
/* key locations */
const GARAGE = {x:1560,y:1085,w:230,h:150, zone:{x:1545,y:1245,w:260,h:86}, name:"DAHLE MECHANICS HQ"};
buildings.push({x:GARAGE.x,y:GARAGE.y,w:GARAGE.w,h:GARAGE.h,c:"#5b6672",ac:false,tall:false,hq:true});
const DEPOT = {x:290,y:1085,w:210,h:140, zone:{x:275,y:1235,w:240,h:80}, name:"H-TOWN PARTS DEPOT"};
buildings.push({x:DEPOT.x,y:DEPOT.y,w:DEPOT.w,h:DEPOT.h,c:"#6b5a43",ac:false,tall:false,depot:true});
const SHOP2 = {x:3560,y:1485,w:230,h:150, zone:{x:3545,y:1645,w:260,h:86}, name:"DAHLE MECHANICS — EAST END"};
buildings.push({x:SHOP2.x,y:SHOP2.y,w:SHOP2.w,h:SHOP2.h,c:"#5b6672",ac:false,tall:false,shop2:true});
const GAS = [
  {x:600,y:600},{x:2200,y:1000},{x:1400,y:2200},{x:3400,y:1400},{x:4200,y:3000},{x:1000,y:2600},{x:3000,y:200},{x:2600,y:3000}
].map(g=>({x:g.x-52,y:g.y-118,w:104,h:64, cx:g.x, cy:g.y-86}));
function rectHit(cx,cy,r,rc){ const nx=clamp(cx,rc.x,rc.x+rc.w), ny=clamp(cy,rc.y,rc.y+rc.h); const dx=cx-nx,dy=cy-ny; return dx*dx+dy*dy < r*r; }
function collideBuildings(p){
  for(const b of buildings){
    if(rectHit(p.x,p.y,p.r,b)){
      const nx=clamp(p.x,b.x,b.x+b.w), ny=clamp(p.y,b.y,b.y+b.h);
      let dx=p.x-nx, dy=p.y-ny; let d=Math.sqrt(dx*dx+dy*dy);
      if(d<0.001){ dx=0; dy=-1; d=1; }
      p.x = nx + dx/d*p.r; p.y = ny + dy/d*p.r;
      const impact = Math.abs(p.speed);
      p.speed *= -0.25;
      if(impact>60 && p === player) damage(3);
    }
  }
  p.x = clamp(p.x, 26, W-26); p.y = clamp(p.y, 26, H-26);
}
function inZone(z){ return player.x>z.x && player.x<z.x+z.w && player.y>z.y && player.y<z.y+z.h; }

/* ---------- audio + radio ---------- */
let AC = null, muted = false;
function beep(f,d,type,g,slide,when){
  if(muted) return;
  try{
    if(!AC) AC = new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended') AC.resume();
    const t0 = AC.currentTime + (when||0);
    const o=AC.createOscillator(), gn=AC.createGain();
    o.type=type||'square'; o.frequency.setValueAtTime(f,t0);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide,t0+d);
    gn.gain.setValueAtTime(g||0.05,t0);
    gn.gain.exponentialRampToValueAtTime(0.0001,t0+d);
    o.connect(gn); gn.connect(AC.destination); o.start(t0); o.stop(t0+d);
  }catch(e){}
}
const sfx = {
  coin(){ beep(880,.09,'square',.05); beep(1320,.14,'square',.05,0,.07); },
  accept(){ beep(620,.08,'square',.045); beep(930,.1,'square',.045,0,.08); },
  fail(){ beep(220,.25,'sawtooth',.05,110); },
  crash(){ beep(120,.18,'sawtooth',.09,50); },
  wrench(){ beep(1400,.04,'square',.028); },
  level(){ [523,659,784,1046].forEach((f,i)=>beep(f,.16,'triangle',.06,0,i*0.09)); },
  siren(){ beep(700,.22,'triangle',.03,980); },
  pickup(){ beep(520,.07,'triangle',.05); beep(780,.09,'triangle',.05,0,.06); },
  hook(){ beep(300,.08,'square',.06,180); beep(190,.12,'square',.06,120,.09); }
};
/* radio: tiny step sequencer, 2 stations */
const RADIO = { station:0, step:0, timer:null,
  names:["OFF","K-WRENCH COUNTRY","H-TOWN BEATS"],
  country:[262,0,330,0,392,0,330,0,294,0,262,0,220,0,196,0,262,0,330,0,392,0,523,0,392,0,330,0,294,0,0,0],
  beats:[65,0,0,65,0,0,98,0,65,0,0,65,0,110,0,98,0,65,0,0,65,0,0,98,0,73,0,0,73,0,123,0,110,0]
};
/* engine soundtrack — two detuned oscillators through a lowpass, pitch follows speed */
let engNodes = null;
function startEngineAudio(){
  try{
    if(!AC) AC = new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended') AC.resume();
    if(engNodes) return;
    const o1 = AC.createOscillator(), o2 = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
    o1.type='sawtooth'; o2.type='square';
    o1.frequency.value = 55; o2.frequency.value = 27;
    f.type='lowpass'; f.frequency.value = 380; f.Q.value = 2;
    g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(AC.destination);
    o1.start(); o2.start();
    engNodes = {o1:o1, o2:o2, g:g, f:f};
  }catch(e){}
}
function engineAudio(){
  if(!engNodes || !AC) return;
  const sp = Math.abs(player.speed);
  const on = !muted && (state==='play');
  const target = on? 0.016 + sp/450*0.030 : 0;
  engNodes.g.gain.setTargetAtTime(target, AC.currentTime, 0.09);
  const fq = 48 + sp*0.36 + ((keys['w']||keys['arrowup']||touch.gas)? 16:0);
  engNodes.o1.frequency.setTargetAtTime(fq, AC.currentTime, 0.06);
  engNodes.o2.frequency.setTargetAtTime(fq/2, AC.currentTime, 0.06);
  engNodes.f.frequency.setTargetAtTime(320 + sp*1.1, AC.currentTime, 0.1);
}
function radioTick(){
  if(RADIO.station===0 || muted || state==='menu'){ return; }
  const pat = RADIO.station===1? RADIO.country : RADIO.beats;
  const f = pat[RADIO.step % pat.length]; RADIO.step++;
  if(f) beep(f, RADIO.station===1? .22 : .16, RADIO.station===1? 'triangle':'sawtooth', RADIO.station===1? .035 : .045);
  if(RADIO.station===2 && RADIO.step%4===0) beep(1200,.03,'square',.012);
}
function setRadio(s){
  RADIO.station = s; RADIO.step = 0;
  document.getElementById('btnRadio').textContent = 'RADIO: '+RADIO.names[s];
  if(RADIO.timer) clearInterval(RADIO.timer);
  if(s>0) RADIO.timer = setInterval(radioTick, 235);
}

/* ---------- vehicles & upgrades ---------- */
const VEHICLES = [
  {name:"Work Pickup", price:0, speed:1.0, pay:1.0, armor:1.0, color:"#ffb52e", len:50},
  {name:"Shop Van", price:2800, speed:0.94, pay:1.08, armor:0.8, color:"#e8e4da", len:54},
  {name:"Flatbed Hauler", price:5500, speed:0.9, pay:1.15, armor:0.62, color:"#4f7fa6", len:62, towBonus:1.35},
  {name:"Heavy Wrecker", price:9000, speed:1.06, pay:1.25, armor:0.5, color:"#d8622b", len:64, towBonus:1.5, starReq:3}
];
const UP = {
  engine:{name:"Engine & Tune", desc:"Top speed + acceleration", costs:[900,2200,4800], max:3},
  tires:{name:"Tires & Suspension", desc:"Grip, steering, off-road control", costs:[700,1800,3900], max:3},
  toolbox:{name:"Toolbox & Gear", desc:"Faster repairs, +10% pay per level", costs:[800,2000,4200], max:3}
};
const player = {
  x:1620, y:1400, angle:-Math.PI/2, speed:0, r:19,
  cash:250, rep:0, fuel:100, hp:100, jobs:0,
  up:{engine:0,tires:0,toolbox:0}, veh:0, ownedVeh:[0], shop2:false,
  boxes:0, trials:0,
  heat:0, heatTimer:0, lastCrime:-99, bustMeter:0
};
function veh(){ return VEHICLES[player.veh]; }
/* per-vehicle lifetime stats: miles driven + jobs finished in each truck */
let vehStats = VEHICLES.map(()=>({miles:0, jobs:0}));
let state = 'menu';
let cam = {x:player.x, y:player.y};
let day = 1, clockMin = 8*60;
let job = null, offer = null, offerTimer = 0, nextOfferIn = 6;
let repair = 0, slipTimer = 0, slipCd = 0, legendShown = false;
let floaters = [], traffic = [], cops = [], peds = [], copSpawnCd = 0;
let parts = [], skids = [], shake = 0, prevPX = player.x, prevPY = player.y;
function spawnPart(x,y,vx,vy,life,size,color,grav){
  if(parts.length>340) parts.shift();
  parts.push({x:x,y:y,vx:vx,vy:vy,t:0,life:life,size:size,c:color,grav:grav||0});
}
function burst(x,y,n,colors,speed,life,size){
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, s = speed*(0.3+Math.random()*0.7);
    spawnPart(x,y,Math.cos(a)*s,Math.sin(a)*s - 30, life*(0.6+Math.random()*0.7), size*(0.7+Math.random()*0.6), colors[i%colors.length], 150);
  }
}
let crimeCd = 0, speedCrimeCd = 0, time = 0, garageArmed = true;
let towed = null;

/* collectibles: 24 lost toolboxes */
const toolboxes = [];
for(let i=0;i<24;i++){
  const pt = (function(){ if(rng()<0.5){ const rx=roadsX[irand(0,roadsX.length-1)]; return {x:rx+(rng()<0.5?-46:46), y:rand(120,H-120)}; } const ry=roadsY[irand(0,roadsY.length-1)]; return {x:rand(120,W-120), y:ry+(rng()<0.5?-46:46)}; })();
  toolboxes.push({x:pt.x, y:pt.y, got:false});
}
/* time trial */
const TRIAL_START = {x:1000, y:600};
const TRIAL_PTS = [{x:1000,y:600},{x:2200,y:600},{x:2200,y:1800},{x:3400,y:1800},{x:3400,y:3000},{x:1800,y:3000},{x:600,y:2200},{x:1000,y:600}];
let trial = null;

const NAMES = ["Marcus T.","Big Rig Bobby","Ms. Delgado","Fleet Mgr. Dana","Uncle Ray","Priya S.","Coach Williams","Tanya R.","Mr. Nguyen","Liliana G.","Pastor James","Rosa M.","DeShawn K.","Mrs. Alvarado","Tommy the Trucker","Grace H.","Fleet Mgr. Ortiz","Ms. Kowalski"];
const ISSUES = [
  {t:"Blown alternator", v:"2016 F-250 diesel", base:220},
  {t:"DOT brake job — air brakes failing inspection", v:"Freightliner Cascadia", base:640, heavy:true},
  {t:"Hydraulic cylinder leaking bad", v:"Hino rollback wrecker", base:520, heavy:true},
  {t:"Liftgate won't lift", v:"Isuzu NPR box truck", base:380},
  {t:"No-start — starter just clicks", v:"Silverado 1500", base:200},
  {t:"Trailer roll-up door jammed shut", v:"53' dry van trailer", base:340, heavy:true},
  {t:"Diesel crank-no-start on the shoulder", v:"Ram 3500 dually", base:300},
  {t:"AC compressor seized", v:"Ford Transit van", base:280},
  {t:"Fleet PM service — oil, filters, inspection", v:"Kenworth T680", base:560, heavy:true},
  {t:"Flat tire + spare swap", v:"Chevy Tahoe", base:150},
  {t:"Trailer axle bushings worn out", v:"Utility flatbed trailer", base:430, heavy:true},
  {t:"Fuel gel / water in diesel", v:"Peterbilt 389", base:470, heavy:true},
  {t:"Dead batteries, needs a jump + test", v:"Ford F-150", base:130},
  {t:"Busted hydraulic hose on the lift", v:"Scissor lift (rental)", base:390}
];
const TOW_RIDES = ["dead F-150","stalled Camry","wrecked Silverado","blown-out Tahoe","dead Peterbilt","flooded Civic","burnt-out Ram 1500"];
function randomJobPoint(){
  if(rng()<0.5){ const rx = roadsX[irand(0,roadsX.length-1)]; return {x:rx+(rng()<0.5?-44:44), y:rand(120,H-120)}; }
  const ry = roadsY[irand(0,roadsY.length-1)]; return {x:rand(120,W-120), y:ry+(rng()<0.5?-44:44)};
}
function payCalc(base, d, kind){
  let p = (base + d*0.085) * (1 + player.up.toolbox*0.10) * veh().pay;
  if(kind==='tow') p *= 1.45 * (veh().towBonus||1);
  if(kind==='delivery') p *= 1.1;
  return Math.round(p);
}
function makeOffer(){
  const roll = rng();
  const kind = roll<0.52? 'repair' : roll<0.78? 'tow' : 'delivery';
  const pt = randomJobPoint();
  const d = dist2(player.x,player.y,pt.x,pt.y);
  const name = NAMES[irand(0,NAMES.length-1)];
  if(kind==='repair'){
    const iss = ISSUES[irand(0,ISSUES.length-1)];
    return { kind:kind, name:name, issue:iss.t, vehicle:iss.v, heavy:!!iss.heavy, x:pt.x, y:pt.y,
      pay:payCalc(iss.base, d, kind), timeLeft:0, district:districtAt(pt.x,pt.y), stage:'work' };
  }
  if(kind==='tow'){
    const ride = TOW_RIDES[irand(0,TOW_RIDES.length-1)];
    const back = dist2(pt.x,pt.y, GARAGE.zone.x+130, GARAGE.zone.y+40);
    return { kind:kind, name:name, issue:'Needs a tow — '+ride, vehicle:ride, heavy:false, x:pt.x, y:pt.y,
      pay:payCalc(300, d+back*0.7, kind), timeLeft:0, district:districtAt(pt.x,pt.y), stage:'hook' };
  }
  const iss = ISSUES[irand(0,ISSUES.length-1)];
  return { kind:kind, name:name, issue:'Parts run — '+iss.t.toLowerCase(), vehicle:iss.v, heavy:false, x:pt.x, y:pt.y,
    pay:payCalc(210, d + dist2(DEPOT.zone.x,DEPOT.zone.y,pt.x,pt.y)*0.6, kind), timeLeft:0, district:districtAt(pt.x,pt.y), stage:'pickup', payCut:0 };
}
function jobTarget(){
  if(!job) return null;
  if(job.kind==='repair') return {x:job.x, y:job.y, label:job.district};
  if(job.kind==='tow'){
    if(job.stage==='hook') return {x:job.x, y:job.y, label:job.district};
    return {x:GARAGE.zone.x+GARAGE.zone.w/2, y:GARAGE.zone.y+GARAGE.zone.h/2, label:'DAHLE HQ — DROP-OFF'};
  }
  if(job.stage==='pickup') return {x:DEPOT.zone.x+DEPOT.zone.w/2, y:DEPOT.zone.y+DEPOT.zone.h/2, label:'PARTS DEPOT'};
  return {x:job.x, y:job.y, label:job.district};
}

/* ---------- traffic ---------- */
function spawnTraffic(){
  traffic = [];
  const cols = ["#c8ccd2","#9fb4c7","#c75b4f","#5f7fa6","#d8b25c","#7d8a96","#4f6157","#e3e6ea"];
  for(let i=0;i<22;i++){
    const horiz = rng()<0.5;
    const type = rng()<0.16? 'truck' : rng()<0.3? 'van' : 'car';
    const c = { horiz:horiz, speed:rand(75,150)*(type==='truck'?0.72:1), dir:rng()<0.5?1:-1, stopped:0, spin:0,
      c:cols[irand(0,cols.length-1)], r:type==='truck'?20:16, x:0, y:0, angle:0, type:type, len:type==='truck'?64:type==='van'?50:42 };
    if(horiz){ c.y = roadsY[irand(0,roadsY.length-1)] + (c.dir>0?30:-30); c.x = rand(80,W-80); }
    else { c.x = roadsX[irand(0,roadsX.length-1)] + (c.dir>0?-30:30); c.y = rand(80,H-80); }
    traffic.push(c);
  }
}
spawnTraffic();
function updateTraffic(dt){
  for(const c of traffic){
    if(c.spin>0){ c.spin-=dt; continue; }
    if(c.stopped>0){ c.stopped-=dt; continue; }
    /* brake for the player's truck ahead — no farming a parked player */
    {
      const dxp = player.x-c.x, dyp = player.y-c.y;
      const dp = Math.sqrt(dxp*dxp+dyp*dyp);
      if(dp<72){
        const hx = c.horiz? c.dir : 0, hy = c.horiz? 0 : c.dir;
        if((dxp*hx + dyp*hy) > dp*0.45){ c.stopped = 0.25; continue; }
      }
    }
    const sp = c.speed*c.dir;
    if(c.horiz){
      c.x += sp*dt; c.angle = c.dir>0?0:Math.PI;
      for(const rx of roadsX) if(Math.abs(c.x-rx)<8 && rng()<0.26){
        c.horiz=false; c.x=rx+(c.dir>0?-30:30); c.y = clamp(c.y,60,H-60); break;
      }
      if(c.x<40){c.x=40;c.dir=1;} if(c.x>W-40){c.x=W-40;c.dir=-1;}
    } else {
      c.y += sp*dt; c.angle = c.dir>0?Math.PI/2:-Math.PI/2;
      for(const ry of roadsY) if(Math.abs(c.y-ry)<8 && rng()<0.26){
        c.horiz=true; c.y=ry+(c.dir>0?30:-30); c.x = clamp(c.x,60,W-60); break;
      }
      if(c.y<40){c.y=40;c.dir=1;} if(c.y>H-40){c.y=H-40;c.dir=-1;}
    }
    const d = dist2(player.x,player.y,c.x,c.y);
    if(d < 38 && crimeCd<=0){
      crimeCd = 1.2;
      c.spin = 1.4; c.stopped = 2.2;
      const impact = Math.abs(player.speed);
      player.speed *= -0.3;
      damage(clamp(impact/28,3,14));
      /* getting rear-ended while parked is not your crime — only moving hits draw heat */
      if(impact > 45){ commitCrime(1); addFloater(player.x, player.y-34, "CRASH!", "#ff5a4e"); }
      else addFloater(player.x, player.y-34, "FENDER BENDER", "#ffb52e");
      sfx.crash();
      if(impact > 45 && job && job.kind==='delivery' && job.stage==='drop' && job.payCut<50){
        job.payCut += 12;
        toast('Parts damaged! Payout cut by 12%.','bad');
      }
    }
  }
}
/* ---------- pedestrians ---------- */
function spawnPeds(){
  peds = [];
  const cols = ["#d8b25c","#7fb069","#c75b8f","#5f7fa6","#e3e6ea","#d97b4f"];
  for(let i=0;i<26;i++){
    const horiz = rng()<0.5;
    const p = { horiz:horiz, dir:rng()<0.5?1:-1, speed:rand(26,46), side:rng()<0.5?1:-1, c:cols[irand(0,cols.length-1)], x:0, y:0, flee:0, bob:rand(0,6) };
    if(horiz){ p.y = roadsY[irand(0,roadsY.length-1)] + p.side*(ROADW/2+15); p.x = rand(80,W-80); }
    else { p.x = roadsX[irand(0,roadsX.length-1)] + p.side*(ROADW/2+15); p.y = rand(80,H-80); }
    peds.push(p);
  }
}
spawnPeds();
function updatePeds(dt){
  for(const p of peds){
    const dp = dist2(player.x,player.y,p.x,p.y);
    let sp = p.speed;
    if(dp<110 && Math.abs(player.speed)>40){ /* flee sideways */
      p.flee = 0.7;
      const away = Math.atan2(p.y-player.y, p.x-player.x);
      p.x += Math.cos(away)*130*dt; p.y += Math.sin(away)*130*dt;
    }
    if(p.flee>0) p.flee-=dt;
    else {
      if(p.horiz){ p.x += sp*p.dir*dt; if(p.x<50){p.x=50;p.dir=1;} if(p.x>W-50){p.x=W-50;p.dir=-1;}
        for(const rx of roadsX) if(Math.abs(p.x-rx)<6 && rng()<0.3){ p.horiz=false; p.x=rx+p.side*(ROADW/2+15); break; } }
      else { p.y += sp*p.dir*dt; if(p.y<50){p.y=50;p.dir=1;} if(p.y>H-50){p.y=H-50;p.dir=-1;}
        for(const ry of roadsY) if(Math.abs(p.y-ry)<6 && rng()<0.3){ p.horiz=true; p.y=ry+p.side*(ROADW/2+15); break; } }
    }
    p.bob += dt*7;
    if(dp < 24 && Math.abs(player.speed)>55 && crimeCd<=0){
      crimeCd = 1.4;
      commitCrime(2);
      damage(4);
      sfx.crash();
      showBanner('PEDESTRIAN DOWN', 'HPD is coming — GO', '#ff5a4e');
      /* ped dives clear and respawns on a sidewalk across town */
      if(p.horiz){ p.y = roadsY[irand(0,roadsY.length-1)] + p.side*(ROADW/2+15); p.x = rand(120,W-120); }
      else { p.x = roadsX[irand(0,roadsX.length-1)] + p.side*(ROADW/2+15); p.y = rand(120,H-120); }
    }
  }
}
/* ---------- cops & heat ---------- */
function commitCrime(n){
  player.heat = clamp(player.heat + n, 0, 5);
  player.lastCrime = time;
  player.heatTimer = 0;
}
function damage(n){
  if(state!=='play') return;
  shake = Math.min(15, shake + n*0.8);
  player.hp = clamp(player.hp - n*veh().armor, 0, 100);
  if(player.hp<=0){
    player.hp = 45; player.cash = Math.max(0, player.cash-150);
    player.x = GARAGE.zone.x+GARAGE.zone.w/2; player.y = GARAGE.zone.y+GARAGE.zone.h/2;
    player.speed = 0; player.heat = 0; cops = []; dropTow();
    toast("Truck totaled — towed to HQ. -$150 tow bill.", "bad");
  }
}
function updateCops(dt){
  copSpawnCd -= dt; speedCrimeCd -= dt;
  const want = player.heat>=4 ? 3 : player.heat>=2 ? 2 : player.heat>=1 ? 1 : 0;
  if(cops.length < want && copSpawnCd<=0){
    copSpawnCd = 3;
    const a = rand(0,Math.PI*2), d = 640;
    cops.push({x:clamp(player.x+Math.cos(a)*d,60,W-60), y:clamp(player.y+Math.sin(a)*d,60,H-60), angle:0, speed:0, r:18});
    sfx.siren();
  }
  /* speeding past a cop */
  if(speedCrimeCd<=0){
    for(const cp of cops){
      if(dist2(cp.x,cp.y,player.x,player.y)<230 && Math.abs(player.speed)>330){
        commitCrime(1); speedCrimeCd = 6;
        addFloater(player.x, player.y-36, "SPEEDING!", "#ff5a4e");
        break;
      }
    }
  }
  if(player.heat>0 && time - player.lastCrime > 22){
    player.heatTimer += dt;
    if(player.heatTimer > 6){ player.heat--; player.heatTimer = 0; if(player.heat===0) toast("You lost HPD. Heat's off.","good"); }
  }
  let nearCop = false;
  cops = cops.filter(cp => !(player.heat===0 && dist2(cp.x,cp.y,player.x,player.y)>750));
  for(const cp of cops){
    const d = dist2(cp.x,cp.y,player.x,player.y);
    if(d<430) nearCop = true;
    const target = Math.atan2(player.y-cp.y, player.x-cp.x);
    let da = target - cp.angle;
    while(da>Math.PI)da-=Math.PI*2; while(da<-Math.PI)da+=Math.PI*2;
    cp.angle += clamp(da, -2.4*dt, 2.4*dt);
    const top = 305 + player.heat*13;
    cp.speed = clamp(cp.speed + (Math.abs(da)<0.6? 300*dt : -160*dt), 0, top);
    cp.x += Math.cos(cp.angle)*cp.speed*dt;
    cp.y += Math.sin(cp.angle)*cp.speed*dt;
    collideBuildings(cp);
    if(d < 40){
      cp.speed *= 0.4;
      if(Math.abs(player.speed) < 26){
        player.bustMeter += dt;
        if(player.bustMeter > 2.4){
          player.bustMeter = 0;
          const fine = Math.round(player.cash*0.15)+60;
          player.cash = Math.max(0, player.cash-fine);
          player.heat = 0; cops = [];
          showBanner('BUSTED', 'HPD impounded your dignity — fined $'+fine, '#ff5a4e');
          sfx.fail();
        }
      }
    }
  }
  if(!nearCop) player.bustMeter = Math.max(0, player.bustMeter - dt*1.4);
  else if(Math.abs(player.speed)>=26) player.bustMeter = Math.max(0, player.bustMeter - dt*0.8);
}

/* ---------- input ---------- */
const keys = {};
let actionHeld = false;
window.addEventListener('keydown', e=>{
  if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)) e.preventDefault();
  keys[e.key.toLowerCase()] = true;
  if(e.key.toLowerCase()==='e') actionHeld = true;
  if(e.key.toLowerCase()==='r') cycleRadio();
  if(e.key.toLowerCase()==='p'){ if(state==='play') pauseGame(); else if(state==='pause') resumeGame(); }
});
window.addEventListener('keyup', e=>{ keys[e.key.toLowerCase()] = false; if(e.key.toLowerCase()==='e') actionHeld = false; });
function bindHold(id, on, off){
  const el = document.getElementById(id);
  const start = e=>{ e.preventDefault(); el.classList.add('on'); on(); };
  const end = e=>{ e.preventDefault(); el.classList.remove('on'); if(off) off(); };
  el.addEventListener('touchstart', start, {passive:false});
  el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
  el.addEventListener('mousedown', start); el.addEventListener('mouseup', end); el.addEventListener('mouseleave', end);
}
const touch = {left:false,right:false,gas:false,brake:false};
bindHold('tLeft', ()=>touch.left=true, ()=>touch.left=false);
bindHold('tRight', ()=>touch.right=true, ()=>touch.right=false);
bindHold('tGas', ()=>touch.gas=true, ()=>touch.gas=false);
bindHold('tBrake', ()=>touch.brake=true, ()=>touch.brake=false);
bindHold('btnActionTouch', ()=>actionHeld=true, ()=>actionHeld=false);
function cycleRadio(){ setRadio((RADIO.station+1)%3); if(RADIO.station>0) toast('Radio: '+RADIO.names[RADIO.station],'gold'); }
document.getElementById('btnRadio').addEventListener('click', cycleRadio);

/* ---------- UI helpers ---------- */
const $ = id => document.getElementById(id);
function toast(msg, cls){
  const t = document.createElement('div');
  t.className = 'toast' + (cls?' '+cls:''); t.textContent = msg;
  $('toasts').appendChild(t);
  setTimeout(()=>{ t.classList.add('out'); setTimeout(()=>t.remove(), 450); }, 3400);
  while($('toasts').children.length > 3) $('toasts').firstChild.remove();
}
function showBanner(main, sub, color){
  $('bbText').textContent = main; $('bbText').style.color = color||'#ffb52e';
  $('bbSub').textContent = sub||'';
  const b = $('bigBanner');
  b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
}
function addFloater(x,y,txt,c){ floaters.push({x:x,y:y,txt:txt,c:c,t:0}); }
function repStars(){ return clamp(1 + Math.floor(player.rep/150), 1, 5); }
function starsHTML(){
  const s = repStars(); let h = '';
  for(let i=1;i<=5;i++) h += i<=s ? '★' : '<span class="off">★</span>';
  return h;
}
const REP_NAMES = ["","Shade-Tree Tech","Wrench Hand","Roadside Pro","Master Tech","Houston Legend Tech"];
function fmtClock(){
  const h24 = Math.floor(clockMin/60)%24, m = Math.floor(clockMin%60);
  const ap = h24>=12?'PM':'AM'; let h = h24%12; if(h===0)h=12;
  return h+':'+String(m).padStart(2,'0')+' '+ap;
}
function completion(){
  let c = (player.boxes/24)*35 + Math.min(player.jobs,25)/25*30 + (player.ownedVeh.length/VEHICLES.length)*15 + (player.shop2?10:0) + Math.min(player.trials,3)/3*10;
  return Math.round(clamp(c,0,100));
}

/* ---------- dispatch & missions ---------- */
function showOffer(){
  offer = makeOffer(); offerTimer = 20;
  const kindName = offer.kind==='repair'?'REPAIR':offer.kind==='tow'?'TOW JOB':'PARTS RUN';
  $('dName').innerHTML = offer.name + '<span class="kindtag">'+kindName+'</span>';
  $('dIssue').innerHTML = '<b>'+(offer.kind==='delivery'?'Job':offer.kind==='tow'?'Tow':'Problem')+':</b> ' + offer.issue + (offer.kind!=='tow'? ' — '+offer.vehicle : '');
  const tgt = offer.kind==='delivery' ? 'Parts Depot first, then '+offer.district : offer.district;
  $('dWhere').innerHTML = '<b>Where:</b> ' + tgt + ' · ' + Math.round(dist2(player.x,player.y,offer.x,offer.y)/52) + ' blocks away';
  $('dPay').textContent = '$' + offer.pay;
  const secs = missionSeconds(offer);
  $('dTime').textContent = Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
  $('dispatch').classList.add('show');
  beep(1050,.12,'square',.04); setTimeout(()=>beep(1050,.12,'square',.04),180);
}
function missionSeconds(o){
  let route = dist2(player.x,player.y,o.x,o.y);
  if(o.kind==='tow') route += dist2(o.x,o.y,GARAGE.zone.x,GARAGE.zone.y)*0.8;
  if(o.kind==='delivery') route += dist2(DEPOT.zone.x,DEPOT.zone.y,o.x,o.y)*0.7;
  return Math.round(clamp(85 + route/8.5, 95, 380));
}
function hideOffer(){ offer = null; $('dispatch').classList.remove('show'); }
function startJob(o){
  if(offer) hideOffer();
  job = o; job.timeLeft = missionSeconds(o); job.totalTime = job.timeLeft;
  repair = 0; nextOfferIn = 99999;
  sfx.accept();
  const tgt = jobTarget();
  toast('Job accepted — '+(job.kind==='tow'?'go hook the '+job.vehicle:job.kind==='delivery'?'hit the Parts Depot first':'follow the gold beacon')+' · '+tgt.label+'.','gold');
  updateJobCard();
}
$('btnAcceptJob').addEventListener('click', ()=>{
  if(!offer) return;
  const o = offer; hideOffer(); startJob(o);
});
$('btnDeclineJob').addEventListener('click', ()=>{ hideOffer(); nextOfferIn = rand(7,13); });
function stageText(){
  if(!job) return '';
  if(job.kind==='repair') return job.issue;
  if(job.kind==='tow') return job.stage==='hook' ? 'Hook up the '+job.vehicle : 'TOWING — deliver to Dahle HQ (gold zone)';
  return job.stage==='pickup' ? 'Pick up parts at H-Town Parts Depot' : 'Deliver parts to '+job.name+' — no hard hits, parts are fragile';
}
function updateJobCard(){
  if(job){
    $('jobTitle').textContent = (job.kind==='tow'?'TOW: ':job.kind==='delivery'?'PARTS RUN: ':'') + job.name + (job.kind==='repair'? ' — '+job.vehicle : '');
    $('jobDesc').innerHTML = stageText()+' · <b style="color:var(--green)">$'+currentPay()+'</b> · <span class="jtimer" id="jobTimer"></span>';
  } else {
    $('jobTitle').textContent = 'No active job';
    $('jobDesc').textContent = 'Answer dispatch calls, run the job, get paid. Trial rings at Main & N Loop — gold rings pay. HQ garage is in Midtown.';
    $('repairWrap').style.display = 'none';
  }
}
function currentPay(){
  if(!job) return 0;
  if(job.kind==='delivery' && job.payCut) return Math.round(job.pay*(1-job.payCut/100));
  return job.pay;
}
function completeJob(){
  const pay = currentPay();
  player.cash += pay; player.rep += job.heavy? 34 : job.kind==='tow'? 30 : 24; player.jobs++;
  vehStats[player.veh].jobs++;
  if(job.dailyIdx!=null && !dailyDone.includes(job.dailyIdx)){
    dailyDone.push(job.dailyIdx);
    setTimeout(()=>toast('Daily board job done — bonus pay banked. '+dailyDone.length+'/4 cleared today.','gold'), 600);
  }
  burst(player.x, player.y-10, 30, ['#5fd35f','#ffb52e','#37d0b2','#f4f1ea'], 170, 1.1, 4);
  addFloater(player.x, player.y-40, '+$'+pay, '#5fd35f');
  sfx.coin(); setTimeout(()=>sfx.level(), 200);
  showBanner('JOB COMPLETE', job.name+' paid $'+pay, '#5fd35f');
  dropTow();
  job = null; repair = 0; nextOfferIn = rand(6,11);
  updateJobCard(); saveGame(); checkLegend();
}
function failJob(){
  player.rep = Math.max(0, player.rep-15);
  toast('Too slow — '+job.name+' called someone else. Rep down.', 'bad');
  sfx.fail(); dropTow(); job = null; repair = 0; nextOfferIn = rand(5,9);
  updateJobCard();
}
function dropTow(){ towed = null; }
function checkLegend(){
  if(!legendShown && player.cash>=20000 && repStars()>=5){
    legendShown = true; state = 'pause';
    $('legendPanel').hidden = false; sfx.level();
  }
}
$('btnKeepGoing').addEventListener('click', ()=>{ $('legendPanel').hidden = true; state='play'; });

/* ---------- garage ---------- */
function renderGarage(){
  $('gCash').textContent = '$'+Math.floor(player.cash);
  $('gTruck').textContent = veh().name;
  $('gHp').textContent = Math.round(player.hp)+'%';
  let html = '';
  for(const k of Object.keys(UP)){
    const u = UP[k], lvl = player.up[k];
    let pips = ''; for(let i=0;i<u.max;i++) pips += i<lvl?'●':'<span class="off">●</span>';
    const maxed = lvl>=u.max;
    const cost = maxed? null : u.costs[lvl];
    html += '<div class="upRow"><div class="info"><b>'+u.name+'</b><span>'+u.desc+'</span></div>'+
      '<span class="pips">'+pips+'</span>'+
      (maxed? '<button class="buybtn" disabled>MAXED</button>'
            : '<button class="buybtn" data-up="'+k+'" '+(player.cash<cost?'disabled':'')+'>$'+cost+'</button>')+'</div>';
  }
  const repCost = Math.ceil((100-player.hp)*4);
  html += '<div class="upRow"><div class="info"><b>Full Repair</b><span>Body, frame, and a wash</span></div><span class="pips"></span>'+
    (player.hp>=99? '<button class="buybtn" disabled>FULL</button>'
      : '<button class="buybtn" id="btnRepairTruck" '+(player.cash<repCost?'disabled':'')+'>$'+repCost+'</button>')+'</div>';
  $('upgrades').innerHTML = html;
  let vh = '';
  VEHICLES.forEach((v,i)=>{
    const owned = player.ownedVeh.includes(i), active = player.veh===i;
    const locked = v.starReq && repStars()<v.starReq;
    vh += '<div class="upRow"><div class="info"><b>'+v.name+'</b><span>Speed ×'+v.speed.toFixed(2)+' · Pay ×'+v.pay.toFixed(2)+' · Armor '+(v.armor<1?'reinforced':'standard')+(v.towBonus?' · Tow pay ×'+v.towBonus:'')+(v.starReq?' · Needs ★★★':'')+(owned?' · Driven '+vehStats[i].miles.toFixed(1)+' mi · '+vehStats[i].jobs+' jobs in this truck':'')+'</span></div>'+
      (active? '<button class="buybtn sel" disabled>DRIVING</button>'
        : owned? '<button class="buybtn" data-swap="'+i+'">SWAP IN</button>'
        : '<button class="buybtn" data-buyveh="'+i+'" '+((player.cash<v.price||locked)?'disabled':'')+'>$'+v.price.toLocaleString()+'</button>')+'</div>';
  });
  $('vehicles').innerHTML = vh;
  $('empire').innerHTML = '<div class="upRow"><div class="info"><b>East End Shop — Second Location</b><span>'+(player.shop2?'Owned: pays $180/day rent-free income, works as a garage + tow drop-off':'Buy the East End shop: $180/day income, second garage, second tow drop-off')+'</span></div>'+
    (player.shop2? '<button class="buybtn sel" disabled>OWNED</button>' : '<button class="buybtn" id="btnBuyShop" '+(player.cash<7500?'disabled':'')+'>$7,500</button>')+'</div>';
  document.querySelectorAll('[data-up]').forEach(b=>b.addEventListener('click', ()=>{
    const k = b.getAttribute('data-up'), u = UP[k], cost = u.costs[player.up[k]];
    if(player.cash<cost) return;
    player.cash -= cost; player.up[k]++; sfx.level();
    toast(u.name+' upgraded to level '+player.up[k]+'.','gold');
    renderGarage();
  }));
  document.querySelectorAll('[data-buyveh]').forEach(b=>b.addEventListener('click', ()=>{
    const i = +b.getAttribute('data-buyveh'), v = VEHICLES[i];
    if(player.cash<v.price) return;
    player.cash -= v.price; player.ownedVeh.push(i); player.veh = i; player.r = v.len>58?22:19;
    sfx.level(); showBanner(v.name.toUpperCase(), 'New truck in service', '#ffb52e');
    renderGarage();
  }));
  document.querySelectorAll('[data-swap]').forEach(b=>b.addEventListener('click', ()=>{
    player.veh = +b.getAttribute('data-swap'); player.r = veh().len>58?22:19;
    sfx.pickup(); renderGarage();
  }));
  const rb = $('btnRepairTruck');
  if(rb) rb.addEventListener('click', ()=>{ const c=Math.ceil((100-player.hp)*4); if(player.cash>=c){ player.cash-=c; player.hp=100; sfx.coin(); renderGarage(); }});
  const sb = $('btnBuyShop');
  if(sb) sb.addEventListener('click', ()=>{ if(player.cash>=7500){ player.cash-=7500; player.shop2=true; sfx.level(); showBanner('EAST END SHOP','Second location open — $180/day income','#5fd35f'); renderGarage(); }});
}
function openGarage(title){
  state='garage'; $('garageTitle').textContent = title||'DAHLE MECHANICS™ — HQ GARAGE';
  renderGarage(); $('garagePanel').hidden=false;
}
$('btnLeaveGarage').addEventListener('click', ()=>{ $('garagePanel').hidden=true; state='play'; });

/* ---------- save / streak / share ---------- */
const SAVE_KEY = 'gta-houston-save-v1';
let streakDays = 1, lastPlayDay = '', pendingBonus = 0, hadSave = false, wiping = false;
function dayStr(off){
  const d = new Date(); if(off) d.setDate(d.getDate()+off);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function saveGame(){
  if(wiping) return;
  try{
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      cash:player.cash, rep:player.rep, jobs:player.jobs, day:day, clockMin:clockMin,
      up:player.up, veh:player.veh, ownedVeh:player.ownedVeh, shop2:player.shop2,
      boxes:player.boxes, trials:player.trials, hp:player.hp, fuel:player.fuel,
      x:player.x, y:player.y, angle:player.angle,
      tbGot:toolboxes.map(t=>t.got?1:0), legendShown:legendShown,
      streakDays:streakDays, lastPlayDay:lastPlayDay,
      vehStats:vehStats, dailyDate:dailyDate, dailyDone:dailyDone
    }));
  }catch(e){}
}
function loadGame(){
  let s = null;
  try{ s = JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); }catch(e){}
  if(!s || typeof s.cash!=='number'){ lastPlayDay = dayStr(0); return; }
  hadSave = true;
  player.cash = s.cash; player.rep = s.rep||0; player.jobs = s.jobs||0;
  day = s.day||1; clockMin = s.clockMin||8*60;
  if(s.up) for(const k of Object.keys(UP)) player.up[k] = clamp(s.up[k]||0, 0, UP[k].max);
  if(Array.isArray(s.ownedVeh) && s.ownedVeh.length) player.ownedVeh = s.ownedVeh.filter(i=>VEHICLES[i]);
  player.veh = VEHICLES[s.veh] && player.ownedVeh.includes(s.veh)? s.veh : 0;
  player.r = veh().len>58? 22 : 19;
  player.shop2 = !!s.shop2; player.boxes = s.boxes||0; player.trials = s.trials||0;
  player.hp = clamp(s.hp==null?100:s.hp, 5, 100); player.fuel = clamp(s.fuel==null?100:s.fuel, 0, 100);
  if(typeof s.x==='number' && typeof s.y==='number'){ player.x = clamp(s.x,40,W-40); player.y = clamp(s.y,40,H-40); }
  if(typeof s.angle==='number') player.angle = s.angle;
  cam.x = player.x; cam.y = player.y;
  if(Array.isArray(s.tbGot)) s.tbGot.forEach((g,i)=>{ if(toolboxes[i]) toolboxes[i].got = !!g; });
  legendShown = !!s.legendShown;
  if(Array.isArray(s.vehStats)) s.vehStats.forEach((vs,i)=>{ if(vehStats[i] && vs){ vehStats[i].miles = +vs.miles||0; vehStats[i].jobs = +vs.jobs||0; } });
  dailyDate = s.dailyDate||''; dailyDone = Array.isArray(s.dailyDone)? s.dailyDone.filter(n=>typeof n==='number') : [];
  streakDays = s.streakDays||1; lastPlayDay = s.lastPlayDay||'';
  const today = dayStr(0);
  if(lastPlayDay !== today){
    streakDays = (lastPlayDay === dayStr(-1))? streakDays+1 : 1;
    pendingBonus = 150 + Math.min(350, (streakDays-1)*50);
    lastPlayDay = today;
  }
  $('btnStart').textContent = 'CONTINUE — DAY '+day;
  $('btnNewGame').hidden = false;
  const ms = $('menuSave');
  ms.hidden = false;
  ms.innerHTML = 'Welcome back, boss. <b>$'+Math.floor(player.cash).toLocaleString()+'</b> banked · <b>'+player.jobs+'</b> jobs done · <b>'+repStars()+'-star</b> rep · day <b>'+day+'</b> · streak <b>'+streakDays+' day'+(streakDays===1?'':'s')+'</b>'+(pendingBonus? ' · <b>+$'+pendingBonus+' daily crew bonus</b> waiting when you start' : '')+'.';
}
function wipeSave(){ wiping = true; try{ localStorage.removeItem(SAVE_KEY); }catch(e){} }
function shareRun(){
  const txt = 'Grand Tool Auto™: Houston — I banked $'+Math.floor(player.cash).toLocaleString()+' running Dahle Mechanics™ across Houston: '+player.jobs+' jobs done, '+repStars()+'-star rep ('+REP_NAMES[repStars()]+'), '+player.boxes+'/24 toolboxes, city '+completion()+'% complete. Think you can out-wrench me?';
  if(navigator.share){ navigator.share({title:'Grand Tool Auto™: Houston', text:txt}).catch(()=>{}); }
  else if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>toast('Run copied — paste it anywhere to challenge a friend.','gold'), ()=>toast('Sharing is not available here.','bad'));
  } else toast('Sharing is not available here.','bad');
}
$('btnShare').addEventListener('click', shareRun);
$('btnShareLegend').addEventListener('click', shareRun);

/* ---------- share my empire ---------- */
function bestVehicle(){
  let bi = player.ownedVeh[0]||0, bj = -1;
  for(const i of player.ownedVeh){ if(vehStats[i].jobs > bj){ bj = vehStats[i].jobs; bi = i; } }
  return { name: VEHICLES[bi].name, jobs: Math.max(0, bj), miles: vehStats[bi].miles };
}
function shareEmpire(){
  const bv = bestVehicle();
  const txt = 'My Dahle Mechanics™ empire in Grand Tool Auto™: Houston — $'+Math.floor(player.cash).toLocaleString()+' banked · '+player.jobs+' jobs done · '+repStars()+'-star rep ('+REP_NAMES[repStars()]+') · best truck: '+bv.name+' ('+bv.jobs+' jobs, '+bv.miles.toFixed(1)+' mi driven) · '+player.ownedVeh.length+' of '+VEHICLES.length+' trucks owned'+(player.shop2?' · 2 shops running':'')+' · '+player.boxes+'/24 toolboxes · city '+completion()+'% complete. Think you can out-wrench me?';
  if(navigator.share){ navigator.share({title:'Grand Tool Auto™: Houston — My Empire', text:txt}).catch(()=>{}); }
  else if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>toast('Empire stats copied — paste them anywhere.','gold'), ()=>toast('Sharing is not available here.','bad'));
  } else toast('Sharing is not available here.','bad');
}
$('btnShareEmpire').addEventListener('click', shareEmpire);
$('btnShareEmpireMenu').addEventListener('click', shareEmpire);
$('btnShareEmpireGarage').addEventListener('click', shareEmpire);

/* ---------- Dahle App Family™ panel ---------- */
function openFamily(){ $('familyPanel').hidden = false; }
function closeFamily(){ $('familyPanel').hidden = true; }
$('btnFamily').addEventListener('click', openFamily);
$('btnFamily2').addEventListener('click', openFamily);
$('btnCloseFamily').addEventListener('click', closeFamily);

/* ---------- daily job board (date-seeded, +50% bonus pay) ---------- */
let dailyJobs = [], dailyDone = [], dailyDate = '';
function dailySeedNum(){
  const s = dayStr(0); let h = 7;
  for(let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i))|0;
  return h;
}
function genDailyJobs(){
  const dr = mulberry32(dailySeedNum());
  const pick = arr => arr[Math.floor(dr()*arr.length)];
  const point = ()=>{
    if(dr()<0.5){ const rx = pick(roadsX); return {x:rx+(dr()<0.5?-44:44), y:120+dr()*(H-240)}; }
    const ry = pick(roadsY); return {x:120+dr()*(W-240), y:ry+(dr()<0.5?-44:44)};
  };
  const kinds = ['repair','tow','delivery','repair'];
  dailyJobs = kinds.map((kind, idx)=>{
    const pt = point();
    const name = pick(NAMES), iss = pick(ISSUES);
    const dHere = dist2(player.x,player.y,pt.x,pt.y);
    const base = { name:name, x:pt.x, y:pt.y, district:districtAt(pt.x,pt.y), dailyIdx:idx };
    if(kind==='repair') return Object.assign(base, { kind:kind, issue:iss.t, vehicle:iss.v, heavy:!!iss.heavy, stage:'work',
      pay:Math.round(payCalc(iss.base, dHere, kind)*1.5) });
    if(kind==='tow'){ const ride = pick(TOW_RIDES); const back = dist2(pt.x,pt.y, GARAGE.zone.x+130, GARAGE.zone.y+40);
      return Object.assign(base, { kind:kind, issue:'Needs a tow — '+ride, vehicle:ride, heavy:false, stage:'hook',
        pay:Math.round(payCalc(300, dHere+back*0.7, kind)*1.5) }); }
    return Object.assign(base, { kind:kind, issue:'Parts run — '+iss.t.toLowerCase(), vehicle:iss.v, heavy:false, stage:'pickup', payCut:0,
      pay:Math.round(payCalc(210, dHere + dist2(DEPOT.zone.x,DEPOT.zone.y,pt.x,pt.y)*0.6, kind)*1.5) });
  });
}
function ensureDaily(){
  if(dailyDate !== dayStr(0)){ dailyDate = dayStr(0); dailyDone = []; genDailyJobs(); }
  else if(!dailyJobs.length) genDailyJobs();
}
function renderBoard(){
  ensureDaily();
  const d = new Date();
  $('boardSub').textContent = 'Contracts for '+d.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric'})+' — every board job pays a +50% daily bonus. One job at a time: finish a run, come back for the next. Cleared '+dailyDone.length+' of '+dailyJobs.length+' today.';
  let html = '';
  dailyJobs.forEach((dj, idx)=>{
    const done = dailyDone.includes(idx);
    const kindName = dj.kind==='repair'?'REPAIR':dj.kind==='tow'?'TOW':'PARTS RUN';
    const dist = Math.round(dist2(player.x,player.y,dj.x,dj.y)/52);
    html += '<div class="upRow"><div class="info"><b>'+dj.name+'<span class="boardTag">'+kindName+'</span></b>'+
      '<span>'+dj.issue+(dj.kind!=='tow'?' — '+dj.vehicle:'')+' · '+dj.district+' · '+dist+' blocks · <b style="color:var(--green)">$'+dj.pay+'</b> <span class="bonusTag">DAILY BONUS +50%</span></span></div>'+
      (done? '<button class="buybtn sel" disabled>DONE</button>'
        : job? '<button class="buybtn" disabled>JOB ACTIVE</button>'
        : '<button class="buybtn" data-daily="'+idx+'">ACCEPT</button>')+'</div>';
  });
  $('boardList').innerHTML = html;
  document.querySelectorAll('[data-daily]').forEach(b=>b.addEventListener('click', ()=>{
    const idx = +b.getAttribute('data-daily');
    if(job || dailyDone.includes(idx)) return;
    closeBoard();
    startJob(Object.assign({}, dailyJobs[idx]));
  }));
}
let boardReturn = 'play';
function openBoard(){
  if(state==='play' || state==='menu' || state==='pause') boardReturn = state;
  if(boardReturn==='play') state = 'board';
  renderBoard();
  $('boardPanel').hidden = false;
}
function closeBoard(){
  $('boardPanel').hidden = true;
  if(state==='board') state = 'play';
}
$('btnBoard').addEventListener('click', ()=>{ if(state==='play') openBoard(); });
$('btnBoardMenu').addEventListener('click', openBoard);
$('btnBoardPause').addEventListener('click', openBoard);
$('btnCloseBoard').addEventListener('click', closeBoard);
$('btnNewGame').addEventListener('click', ()=>{ wipeSave(); location.reload(); });
setInterval(()=>{ if(state==='play'||state==='pause'||state==='garage') saveGame(); }, 4000);
window.addEventListener('beforeunload', saveGame);
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) saveGame(); });

/* ---------- pause / menu ---------- */
function pauseGame(){
  if(state!=='play')return; state='pause'; saveGame();
  $('pauseStats').innerHTML = 'Cash <b>$'+Math.floor(player.cash)+'</b> · Jobs done <b>'+player.jobs+'</b> · Toolboxes <b>'+player.boxes+'/24</b> · Time trials won <b>'+player.trials+'</b> · City completion <b>'+completion()+'%</b> · Daily streak <b>'+streakDays+' day'+(streakDays===1?'':'s')+'</b>';
  $('pausePanel').hidden=false;
}
function resumeGame(){ $('pausePanel').hidden=true; state='play'; }
$('btnPause').addEventListener('click', ()=>{ if(!$('legendPanel').hidden) return; if(state==='play')pauseGame(); else if(state==='pause')resumeGame(); });
$('btnResume').addEventListener('click', resumeGame);
$('btnRestart').addEventListener('click', ()=>{ wipeSave(); location.reload(); });
$('btnMute').addEventListener('click', ()=>{ muted=!muted; $('btnMute').textContent = muted?'✕':'♪'; $('btnMute').style.opacity = muted?.5:1; });
$('btnStart').addEventListener('click', ()=>{
  $('menuPanel').style.display='none'; state='play';
  startEngineAudio();
  beep(392,.12,'triangle',.06); setTimeout(()=>beep(523,.12,'triangle',.06),110); setTimeout(()=>beep(659,.2,'triangle',.06),220);
  if(pendingBonus>0){
    player.cash += pendingBonus;
    showBanner('DAILY CREW BONUS', '+$'+pendingBonus+' — '+streakDays+'-day streak. The city missed you.', '#ffb52e');
    sfx.coin(); pendingBonus = 0; saveGame();
  } else {
    toast(hadSave? 'Welcome back — progress restored. Dispatch is live.' : 'Dispatch is live. First call coming in…','gold');
  }
});

/* ---------- main update ---------- */
function update(dt){
  time += dt;
  clockMin += dt*1.0;
  if(clockMin >= 24*60){
    clockMin -= 24*60; day++;
    if(player.shop2){ player.cash += 180; toast('East End shop banked $180 overnight.','good'); }
  }
  crimeCd -= dt; garageCdTick(dt); slipCd -= dt; speedCrimeCd -= 0; /* decremented in cops */
  if(slipTimer>0) slipTimer -= dt;

  /* --- driving --- */
  const eng = player.up.engine, tir = player.up.tires;
  const maxF = (295 + eng*48) * veh().speed * (player.fuel<=0? 0.12 : 1);
  const maxR = 110;
  const accel = 250 + eng*45;
  let gas = keys['w']||keys['arrowup']||touch.gas, brake = keys['s']||keys['arrowdown']||touch.brake;
  let left = keys['a']||keys['arrowleft']||touch.left, right = keys['d']||keys['arrowright']||touch.right;
  if(gas) player.speed += accel*dt;
  else if(brake) player.speed -= (player.speed>10? 380 : accel*0.7)*dt;
  else player.speed -= player.speed*0.55*dt;
  if(keys[' ']) player.speed -= player.speed*2.2*dt;
  if(towed) player.speed = clamp(player.speed, -80, maxF*0.72); /* towing is slower */
  const offroad = !onRoad(player.x,player.y,6);
  const topSpeed = offroad? maxF*(0.45+tir*0.09) : maxF;
  player.speed = clamp(player.speed, -maxR, topSpeed);
  if(Math.abs(player.speed)>3){
    const steer = (left?-1:0)+(right?1:0);
    const grip = (1.55 + tir*0.22) * (towed? 0.8:1);
    player.angle += steer * grip * dt * clamp(player.speed/120,-1.4,1.4) * (player.speed<0?-1:1);
  }
  const _ox = player.x, _oy = player.y;
  player.x += Math.cos(player.angle)*player.speed*dt;
  player.y += Math.sin(player.angle)*player.speed*dt;
  collideBuildings(player);
  vehStats[player.veh].miles += dist2(_ox,_oy,player.x,player.y)/900;
  /* --- particles, skids, shake --- */
  shake = Math.max(0, shake - dt*30);
  const rearX = player.x - Math.cos(player.angle)*veh().len*0.5, rearY = player.y - Math.sin(player.angle)*veh().len*0.5;
  if(gas && Math.abs(player.speed)>20 && Math.random()<dt*22)
    spawnPart(rearX, rearY, -Math.cos(player.angle)*24 + rand(-9,9), -Math.sin(player.angle)*24 + rand(-9,9), rand(.35,.7), rand(2.5,4.5), 'rgba(200,200,200,0.5)', -30);
  if(offroad && Math.abs(player.speed)>90 && Math.random()<dt*30)
    spawnPart(rearX, rearY, rand(-26,26), rand(-26,26), rand(.4,.8), rand(3,5.5), 'rgba(178,156,110,0.55)', 0);
  const drifting = (keys[' '] || ((left||right) && Math.abs(player.speed)>230));
  if(drifting && Math.abs(player.speed)>150){
    skids.push({x1:prevPX,y1:prevPY,x2:player.x,y2:player.y});
    if(skids.length>420) skids.shift();
    if(Math.random()<dt*7) beep(900+Math.random()*300,.06,'sawtooth',.012,500);
  }
  prevPX = player.x; prevPY = player.y;
  for(const pt of parts){ pt.t += dt; pt.x += pt.vx*dt; pt.y += pt.vy*dt; pt.vy += (pt.grav||0)*dt; }
  parts = parts.filter(pt=>pt.t<pt.life);
  if(Math.abs(player.speed)>4) player.fuel = clamp(player.fuel - dt*Math.abs(player.speed)/Math.max(topSpeed,1)*1.9 - dt*0.1, 0, 100);

  /* towed vehicle follows */
  if(towed){
    const hx = player.x - Math.cos(player.angle)*52, hy = player.y - Math.sin(player.angle)*52;
    towed.x += (hx-towed.x)*Math.min(1,dt*7);
    towed.y += (hy-towed.y)*Math.min(1,dt*7);
    towed.angle = Math.atan2(player.y-towed.y, player.x-towed.x);
  }

  updateTraffic(dt);
  updatePeds(dt);
  updateCops(dt);

  /* --- collectibles --- */
  for(const tb of toolboxes){
    if(!tb.got && dist2(player.x,player.y,tb.x,tb.y)<34){
      tb.got = true; player.boxes++; player.cash += 75; saveGame();
      sfx.pickup(); addFloater(tb.x, tb.y-20, 'LOST TOOLBOX +$75', '#ffb52e');
      if(player.boxes===24){ player.cash += 1500; showBanner('ALL 24 TOOLBOXES', 'City swept clean — $1,500 bonus', '#ffb52e'); }
      else if(player.boxes%6===0) toast('Toolboxes: '+player.boxes+'/24 found.','gold');
    }
  }
  /* --- time trial --- */
  updateTrial(dt);

  /* --- dispatch offers --- */
  if(!job && !offer){
    nextOfferIn -= dt;
    if(nextOfferIn<=0) showOffer();
  }
  if(offer){
    offerTimer -= dt;
    $('dispatchTimer').textContent = '0:'+String(Math.max(0,Math.ceil(offerTimer))).padStart(2,'0');
    if(offerTimer<=0){ hideOffer(); nextOfferIn = rand(6,11); }
  }
  /* --- active job --- */
  let atWork = false, workLabel = '';
  if(job){
    job.timeLeft -= dt;
    const jt = $('jobTimer');
    if(jt){
      jt.textContent = '⏱ '+Math.max(0,Math.floor(job.timeLeft/60))+':'+String(Math.max(0,Math.floor(job.timeLeft%60))).padStart(2,'0');
      jt.classList.toggle('late', job.timeLeft<25);
    }
    if(job.timeLeft<=0){ failJob(); }
    else {
      const tgt = jobTarget();
      const d = dist2(player.x,player.y,tgt.x,tgt.y);
      if(job.kind==='repair'){
        atWork = d<58 && Math.abs(player.speed)<8;
        workLabel = 'HOLD [E] / FIX TO REPAIR';
        if(atWork) doWork(dt, 24 + player.up.toolbox*11, true);
      } else if(job.kind==='tow' && job.stage==='hook'){
        atWork = d<62 && Math.abs(player.speed)<8;
        workLabel = 'HOLD [E] / FIX TO HOOK UP';
        if(atWork) doWork(dt, 55, false);
      } else if(job.kind==='tow' && job.stage==='deliver'){
        const atHQ = inZone(GARAGE.zone) || (player.shop2 && inZone(SHOP2.zone));
        if(atHQ && towed && Math.abs(player.speed)<10) completeJob();
      } else if(job.kind==='delivery' && job.stage==='pickup'){
        if(inZone(DEPOT.zone) && Math.abs(player.speed)<8){
          job.stage='drop'; sfx.pickup();
          showBanner('PARTS LOADED','Deliver to '+job.name+' in '+job.district,'#37d0b2');
          updateJobCard();
        }
      } else if(job.kind==='delivery' && job.stage==='drop'){
        if(d<52 && Math.abs(player.speed)<8) completeJob();
      }
      $('repairWrap').style.display = atWork? 'block':'none';
      if(atWork) $('repairLabel').textContent = slipTimer>0? 'BOLT SLIPPED — EASE OFF!' : workLabel;
    }
  }
  function doWork(dt, rate, canSlip){
    if(actionHeld && slipTimer<=0){
      repair += dt*rate;
      if(Math.random()<dt*2.2) sfx.wrench();
      if(Math.random()<dt*26){
        const fx = player.x + Math.cos(player.angle)*26, fy = player.y + Math.sin(player.angle)*26;
        spawnPart(fx, fy, rand(-70,70), rand(-110,-20), rand(.25,.5), rand(1.6,3), Math.random()<0.5?'#ffd76a':'#fff3c4', 320);
      }
      if(canSlip && slipCd<=0 && Math.random()<dt*0.16){ slipTimer=0.7; slipCd=3.5; addFloater(player.x,player.y-30,'BOLT SLIPPED!','#ff5a4e'); }
    }
    $('repairWrap').classList.toggle('slip', slipTimer>0);
    $('repairFill').style.width = clamp(repair,0,100)+'%';
    if(repair>=100){
      repair = 0;
      if(job.kind==='repair') completeJob();
      else if(job.kind==='tow' && job.stage==='hook'){
        job.stage='deliver';
        towed = {x:job.x, y:job.y, angle:player.angle, c:'#7a4a42'};
        sfx.hook(); showBanner('HOOKED UP','Drag it to the Dahle HQ gold zone','#ffb52e');
        updateJobCard();
      }
    }
  }
  /* --- gas stations --- */
  let atGas = false;
  for(const g of GAS){ if(player.x>g.x-14 && player.x<g.x+g.w+14 && player.y>g.y-14 && player.y<g.y+g.h+30) atGas = true; }
  if(atGas && Math.abs(player.speed)<8 && actionHeld && player.fuel<100){
    const cost = 2.4*dt*8;
    if(player.cash>=cost){ player.cash-=cost; player.fuel=clamp(player.fuel+dt*26,0,100); }
  }
  /* --- garage zones --- */
  const atHQ = inZone(GARAGE.zone) && Math.abs(player.speed)<8;
  const atShop2 = player.shop2 && inZone(SHOP2.zone) && Math.abs(player.speed)<8;
  if((atHQ||atShop2) && garageArmed && state==='play'){
    garageArmed = false;
    openGarage(atShop2 && !atHQ ? 'DAHLE MECHANICS™ — EAST END' : undefined);
  }
  if(!inZone(GARAGE.zone) && !inZone(SHOP2.zone)) garageArmed = true;

  /* --- action button label --- */
  const ab = $('btnActionTouch');
  if(atWork) ab.textContent = job && job.kind==='tow' ? 'HOOK' : 'FIX';
  else if(atGas) ab.textContent = 'FUEL';
  else if(!trial && !job && dist2(player.x,player.y,TRIAL_START.x,TRIAL_START.y)<70) ab.textContent = 'TRIAL';
  else ab.textContent = 'HORN';
  if(actionHeld && !atWork && !atGas && Math.abs(player.speed)<8 && !atHQ && !atShop2){ if(!update._horn || time-update._horn>0.35){ update._horn=time; beep(330,.12,'square',.04); beep(415,.12,'square',.03);} }

  /* --- floaters --- */
  for(const f of floaters) f.t += dt;
  floaters = floaters.filter(f=>f.t<1.4);

  /* --- camera --- */
  const look = 0.32;
  const tx = player.x + Math.cos(player.angle)*player.speed*look;
  const ty = player.y + Math.sin(player.angle)*player.speed*look;
  cam.x += (tx-cam.x)*Math.min(1,dt*4.2);
  cam.y += (ty-cam.y)*Math.min(1,dt*4.2);

  updateHUD();
}
let _garageCd = 0;
function garageCdTick(dt){ _garageCd -= dt; }
function updateTrial(dt){
  if(!trial){
    if(!job && actionHeld && dist2(player.x,player.y,TRIAL_START.x,TRIAL_START.y)<70){
      trial = { idx:1, timeLeft:150 };
      showBanner('TIME TRIAL','Hit every gold ring — +20s each','#ffb52e');
      sfx.level();
    }
    return;
  }
  trial.timeLeft -= dt;
  const cp = TRIAL_PTS[trial.idx];
  if(dist2(player.x,player.y,cp.x,cp.y)<78){
    trial.idx++; trial.timeLeft += 20; sfx.pickup();
    addFloater(cp.x, cp.y-30, 'CHECKPOINT +20s', '#37d0b2');
    if(trial.idx>=TRIAL_PTS.length){
      trial = null; player.trials++; player.cash += 700; player.rep += 30;
      showBanner('TRIAL COMPLETE','+$700 — the city respects the hustle','#5fd35f');
      sfx.coin(); checkLegend();
      return;
    }
  }
  if(trial.timeLeft<=0){
    trial = null;
    toast('Time trial failed — rings reset at Main & N Loop.','bad');
    sfx.fail();
  }
}
function updateHUD(){
  $('cashAmt').textContent = Math.floor(player.cash).toLocaleString();
  $('stars').innerHTML = starsHTML();
  $('repName').textContent = REP_NAMES[repStars()];
  $('dayNum').textContent = day;
  $('clockTime').textContent = fmtClock();
  $('jobsDone').textContent = player.jobs;
  $('boxCount').textContent = player.boxes+'/24';
  $('completion').textContent = completion()+'%';
  let hh = '<span class="heatlbl">HEAT</span>';
  for(let i=1;i<=5;i++) hh += i<=player.heat? '★' : '<span class="off">★</span>';
  if(player.bustMeter>0.1) hh += ' <span style="font-size:11px;letter-spacing:0;">BUSTED IN '+Math.max(0,(2.4-player.bustMeter)).toFixed(1)+'</span>';
  if(trial) hh += ' <span style="font-size:11px;letter-spacing:0;color:var(--teal);">TRIAL '+Math.max(0,trial.timeLeft).toFixed(0)+'s · RING '+(trial.idx)+'/'+(TRIAL_PTS.length-1)+'</span>';
  $('heatRow').innerHTML = hh;
  $('fuelFill').style.width = player.fuel+'%';
  $('fuelPct').textContent = Math.round(player.fuel)+'%';
  $('fuelWrap').classList.toggle('lowfuel', player.fuel<20);
  $('hpFill').style.width = player.hp+'%';
  $('hpPct').textContent = Math.round(player.hp)+'%';
  $('mph').textContent = Math.round(Math.abs(player.speed)*0.24);
}

/* ---------- drawing ---------- */
function draw(){
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const camX = clamp(cam.x, VW/2, Math.max(VW/2, W-VW/2)), camY = clamp(cam.y, VH/2, Math.max(VH/2, H-VH/2));
  const ox = VW/2 - camX, oy = VH/2 - camY;
  const h24now = clockMin/60;
  const nightF = h24now<6? 1 : h24now<7.5? 1-(h24now-6)/1.5 : h24now>19? Math.min(1,(h24now-19)/1.5) : h24now>17.5? 0 : 0;
  ctx.fillStyle = '#565b52'; ctx.fillRect(0,0,VW,VH);
  ctx.save(); ctx.translate(ox,oy);
  if(shake>0.2) ctx.translate((Math.random()-0.5)*shake, (Math.random()-0.5)*shake);
  for(const d of districts){
    ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fillRect(d.x,d.y,d.w,d.h);
    ctx.fillStyle = 'rgba(20,22,20,0.35)';
    ctx.font = '800 30px "Avenir Next",sans-serif'; ctx.textAlign='center';
    ctx.fillText(d.n, d.x+d.w/2, d.y+44);
  }
  for(const p of parks){
    ctx.fillStyle = '#47663c'; ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.fillStyle = '#527a46';
    for(let i=0;i<7;i++){ const px=p.x+((i*67)%Math.max(40,p.w-30))+14, py=p.y+((i*91)%Math.max(40,p.h-30))+14; ctx.beginPath(); ctx.arc(px,py,13,0,7); ctx.fill(); }
  }
  /* bayous */
  ctx.strokeStyle = '#3d6d8c'; ctx.lineWidth = 34; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-40, 880);
  for(let x=0;x<=W+40;x+=160) ctx.lineTo(x, 880 + Math.sin(x*0.004)*36);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, 2480);
  for(let x=0;x<=W+40;x+=160) ctx.lineTo(x, 2480 + Math.sin(x*0.003+2)*30);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-40, 872);
  for(let x=0;x<=W+40;x+=160) ctx.lineTo(x, 872 + Math.sin(x*0.004)*36);
  ctx.stroke();
  /* roads */
  ctx.fillStyle = '#33363b';
  for(const rx of roadsX) ctx.fillRect(rx-ROADW/2, 0, ROADW, H);
  for(const ry of roadsY) ctx.fillRect(0, ry-ROADW/2, W, ROADW);
  ctx.strokeStyle = 'rgba(255,205,60,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([22,26]);
  for(const rx of roadsX){ ctx.beginPath(); ctx.moveTo(rx,0); ctx.lineTo(rx,H); ctx.stroke(); }
  for(const ry of roadsY){ ctx.beginPath(); ctx.moveTo(0,ry); ctx.lineTo(W,ry); ctx.stroke(); }
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.5;
  for(const rx of roadsX){ ctx.beginPath(); ctx.moveTo(rx-ROADW/2+5,0); ctx.lineTo(rx-ROADW/2+5,H); ctx.moveTo(rx+ROADW/2-5,0); ctx.lineTo(rx+ROADW/2-5,H); ctx.stroke(); }
  for(const ry of roadsY){ ctx.beginPath(); ctx.moveTo(0,ry-ROADW/2+5); ctx.lineTo(W,ry-ROADW/2+5); ctx.moveTo(0,ry+ROADW/2-5); ctx.lineTo(W,ry+ROADW/2-5); ctx.stroke(); }
  /* crosswalks at visible intersections */
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  for(const rx of roadsX) for(const ry of roadsY){
    if(rx<camX-VW/2-120 || rx>camX+VW/2+120 || ry<camY-VH/2-120 || ry>camY+VH/2+120) continue;
    for(let s=0;s<5;s++) ctx.fillRect(rx-ROADW/2+10+s*((ROADW-20)/5), ry-ROADW/2-15, 9, 30);
    for(let s=0;s<5;s++) ctx.fillRect(rx-ROADW/2+10+s*((ROADW-20)/5), ry+ROADW/2-15, 9, 30);
    for(let s=0;s<5;s++) ctx.fillRect(rx-ROADW/2-15, ry-ROADW/2+10+s*((ROADW-20)/5), 30, 9);
    for(let s=0;s<5;s++) ctx.fillRect(rx+ROADW/2-15, ry-ROADW/2+10+s*((ROADW-20)/5), 30, 9);
  }
  /* skid marks */
  ctx.strokeStyle = 'rgba(18,18,20,0.5)'; ctx.lineWidth = 5; ctx.lineCap='round';
  ctx.beginPath();
  for(const s of skids){ ctx.moveTo(s.x1,s.y1); ctx.lineTo(s.x2,s.y2); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.34)'; ctx.font = '700 13px sans-serif'; ctx.textAlign='center';
  roadsX.forEach((rx,i)=>{ ctx.save(); ctx.translate(rx+16, 1640); ctx.rotate(Math.PI/2); ctx.fillText(vNames[i].toUpperCase(),0,0); ctx.restore(); });
  roadsY.forEach((ry,i)=>{ ctx.fillText(hNames[i].toUpperCase(), 2220, ry-ROADW/2+18); });
  /* buildings */
  for(const b of buildings){
    if(b.x+b.w < camX-VW/2-60 || b.x > camX+VW/2+60 || b.y+b.h < camY-VH/2-60 || b.y > camY+VH/2+60) continue;
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(b.x+6,b.y+8,b.w,b.h);
    ctx.fillStyle = b.c; ctx.fillRect(b.x,b.y,b.w,b.h);
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(b.x+5,b.y+5,b.w-10,7);
    if(b.ac){ ctx.fillStyle = 'rgba(30,32,36,0.5)'; ctx.fillRect(b.x+b.w*0.3,b.y+b.h*0.3,20,14); ctx.fillRect(b.x+b.w*0.62,b.y+b.h*0.55,16,12); }
    if(nightF>0.05){ /* lit windows after dark */
      for(let wi=0;wi<4;wi++){
        const hsh = Math.sin(b.x*12.9898 + b.y*78.233 + wi*37.7)*43758.5453;
        if((hsh-Math.floor(hsh)) > 0.45) continue;
        const wx = b.x + 8 + ((hsh*91)%Math.max(20,b.w-26)), wy = b.y + 8 + ((hsh*57)%Math.max(16,b.h-24));
        ctx.fillStyle = 'rgba(255,205,110,'+(0.75*nightF)+')';
        ctx.fillRect(wx, wy, 7, 9);
      }
    }
    if(b.hq || b.shop2){
      ctx.fillStyle = player.shop2 || b.hq? '#ffb52e':'#8a8f96'; ctx.fillRect(b.x,b.y+b.h-26,b.w,26);
      ctx.fillStyle = '#1c1405'; ctx.font='900 15px sans-serif'; ctx.fillText(b.hq?'DAHLE MECHANICS™ HQ':(player.shop2?'DAHLE MECHANICS™ — EAST END':'SHOP SPACE — FOR SALE'), b.x+b.w/2, b.y+b.h-7);
    }
    if(b.depot){
      ctx.fillStyle = '#37d0b2'; ctx.fillRect(b.x,b.y+b.h-26,b.w,26);
      ctx.fillStyle = '#06231d'; ctx.font='900 15px sans-serif'; ctx.fillText('H-TOWN PARTS DEPOT', b.x+b.w/2, b.y+b.h-7);
    }
  }
  drawZone(GARAGE.zone, 'GARAGE — PARK HERE', '#ffb52e');
  drawZone(DEPOT.zone, 'PARTS PICKUP', '#37d0b2');
  if(player.shop2) drawZone(SHOP2.zone, 'EAST END GARAGE', '#ffb52e');
  /* gas stations */
  for(const g of GAS){
    ctx.fillStyle = '#4a4d52'; ctx.fillRect(g.x-16,g.y-24,g.w+32,g.h+44);
    ctx.fillStyle = '#ff8a1e'; ctx.fillRect(g.x,g.y,g.w,20);
    ctx.fillStyle = '#fff'; ctx.font='900 14px sans-serif'; ctx.textAlign='center'; ctx.fillText('GAS', g.cx, g.y+15);
    ctx.fillStyle = '#dfe3e8'; ctx.fillRect(g.x+14,g.y+28,14,22); ctx.fillRect(g.x+g.w-28,g.y+28,14,22);
    ctx.fillStyle = '#20242a'; ctx.fillRect(g.x+18,g.y+32,6,8); ctx.fillRect(g.x+g.w-24,g.y+32,6,8);
  }
  /* toolboxes */
  for(const tb of toolboxes){
    if(tb.got) continue;
    const pulse = 0.75 + Math.sin(time*4 + tb.x)*0.25;
    ctx.fillStyle = 'rgba(255,150,30,'+(0.25*pulse)+')';
    ctx.beginPath(); ctx.arc(tb.x,tb.y,20*pulse+6,0,7); ctx.fill();
    ctx.fillStyle = '#ff8a1e'; ctx.fillRect(tb.x-9,tb.y-7,18,14);
    ctx.fillStyle = '#ffd9a0'; ctx.fillRect(tb.x-9,tb.y-2,18,3);
    ctx.fillStyle = '#7a4a12'; ctx.fillRect(tb.x-3,tb.y-9,6,4);
  }
  /* trial rings */
  if(!trial && !job){
    ring(TRIAL_START.x, TRIAL_START.y, '#ffb52e', 'TIME TRIAL');
  }
  if(trial){
    const cp = TRIAL_PTS[trial.idx];
    ring(cp.x, cp.y, '#37d0b2', 'RING '+(trial.idx)+'/'+(TRIAL_PTS.length-1));
    for(let i=trial.idx+1;i<TRIAL_PTS.length;i++){
      ctx.strokeStyle = 'rgba(55,208,178,0.3)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(TRIAL_PTS[i].x, TRIAL_PTS[i].y, 30, 0, 7); ctx.stroke();
    }
  }
  /* mission beacon */
  if(job){
    const tgt = jobTarget();
    const pulse = 1 + Math.sin(time*5)*0.16;
    const grd = ctx.createRadialGradient(tgt.x,tgt.y,4,tgt.x,tgt.y,64*pulse);
    grd.addColorStop(0,'rgba(255,181,46,0.5)'); grd.addColorStop(1,'rgba(255,181,46,0)');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(tgt.x,tgt.y,64*pulse,0,7); ctx.fill();
    ctx.fillStyle = '#ffb52e'; ctx.beginPath(); ctx.arc(tgt.x,tgt.y,13,0,7); ctx.fill();
    ctx.fillStyle = '#231600'; ctx.font='900 15px sans-serif'; ctx.textAlign='center'; ctx.fillText('!', tgt.x, tgt.y+5.5);
    if(job.kind==='repair') drawCar(job.x+30, job.y+16, Math.PI/5, '#7a4a42', 42, true);
    if(job.kind==='tow' && job.stage==='hook') drawCar(job.x, job.y, Math.PI/3, '#7a4a42', 42, true);
  }
  /* towed vehicle + cable */
  if(towed){
    ctx.strokeStyle = 'rgba(220,220,220,0.8)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(player.x - Math.cos(player.angle)*26, player.y - Math.sin(player.angle)*26);
    ctx.lineTo(towed.x + Math.cos(towed.angle)*20, towed.y + Math.sin(towed.angle)*20); ctx.stroke();
    drawCar(towed.x, towed.y, towed.angle, towed.c, 42, false);
  }
  /* traffic, peds, cops, player */
  for(const c of traffic) drawCar(c.x, c.y, c.angle + (c.spin>0? Math.sin(c.spin*10)*0.7:0), c.c, c.len, false);
  for(const p of peds) drawPed(p);
  for(const cp of cops) drawCop(cp);
  drawPlayer();
  /* particles */
  for(const pt of parts){
    ctx.globalAlpha = Math.max(0, 1 - pt.t/pt.life);
    ctx.fillStyle = pt.c;
    ctx.fillRect(pt.x-pt.size/2, pt.y-pt.size/2, pt.size, pt.size);
  }
  ctx.globalAlpha = 1;
  ctx.font = '900 17px sans-serif'; ctx.textAlign='center';
  for(const f of floaters){
    ctx.globalAlpha = 1 - f.t/1.4;
    ctx.fillStyle = f.c; ctx.fillText(f.txt, f.x, f.y - f.t*36);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  /* night tint */
  const dark = nightF*0.34;
  if(dark>0.01){ ctx.fillStyle = 'rgba(8,12,32,'+dark+')'; ctx.fillRect(0,0,VW,VH); }

  /* off-screen target arrow */
  if(job){
    const tgt = jobTarget();
    const sx = tgt.x + ox, sy = tgt.y + oy;
    if(sx<-20||sx>VW+20||sy<-20||sy>VH+20){
      const a = Math.atan2(sy-VH/2, sx-VW/2);
      const ax = clamp(sx, 44, VW-44), ay = clamp(sy, 70, VH-90);
      ctx.save(); ctx.translate(ax,ay); ctx.rotate(a);
      ctx.fillStyle = '#ffb52e'; ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(-10,-10); ctx.lineTo(-10,10); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#ffe3ae'; ctx.font='800 11px sans-serif'; ctx.textAlign='center';
      ctx.fillText(Math.round(dist2(player.x,player.y,tgt.x,tgt.y)/52)+' BLKS', ax, ay+26);
    }
  }
  if(player.bustMeter>0.1){
    ctx.strokeStyle = 'rgba(255,60,40,'+(0.35+Math.sin(time*10)*0.2)+')'; ctx.lineWidth = 10;
    ctx.strokeRect(5,5,VW-10,VH-10);
  }
  drawMinimap(camX, camY);
}
function drawZone(z, label, color){
  ctx.fillStyle = 'rgba(255,181,46,0.10)'; ctx.fillRect(z.x,z.y,z.w,z.h);
  ctx.strokeStyle = color; ctx.lineWidth=2; ctx.setLineDash([8,7]);
  ctx.strokeRect(z.x,z.y,z.w,z.h); ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font='800 12px sans-serif'; ctx.textAlign='center';
  ctx.fillText(label, z.x+z.w/2, z.y+18);
}
function ring(x,y,color,label){
  const p = 1 + Math.sin(time*4)*0.12;
  ctx.strokeStyle = color; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x,y,34*p,0,7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x,y,26*p,0,7); ctx.stroke();
  ctx.fillStyle = color; ctx.font='900 12px sans-serif'; ctx.textAlign='center';
  ctx.fillText(label, x, y-46);
}
function drawCar(x,y,angle,color,len,broken){
  const L = len||42, Wd = L*0.52;
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-L/2+2,-Wd/2+3,L,Wd+2);
  ctx.fillStyle = color; roundRect(-L/2,-Wd/2,L,Wd,6); ctx.fill();
  ctx.fillStyle = 'rgba(20,26,34,0.85)'; roundRect(-L*0.12,-Wd/2+2,L*0.3,Wd-4,3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; roundRect(L*0.24,-Wd/2+2,L*0.18,Wd-4,3); ctx.fill();
  ctx.fillStyle = '#15161a';
  ctx.fillRect(-L*0.36,-Wd/2-3,9,5); ctx.fillRect(L*0.16,-Wd/2-3,9,5); ctx.fillRect(-L*0.36,Wd/2-2,9,5); ctx.fillRect(L*0.16,Wd/2-2,9,5);
  if(broken){ ctx.fillStyle = 'rgba(255,255,255,0.5)'; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(-L*0.3+Math.sin(time*2+i)*3, -4-i*5, 3.4-i*0.7, 0, 7); ctx.fill(); } }
  ctx.restore();
}
function drawPed(p){
  ctx.save(); ctx.translate(p.x, p.y + Math.abs(Math.sin(p.bob))*1.6);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0,4,6,3,0,0,7); ctx.fill();
  ctx.fillStyle = p.c; roundRect(-4,-6,8,11,3); ctx.fill();
  ctx.fillStyle = '#e8c39a'; ctx.beginPath(); ctx.arc(0,-9,3.6,0,7); ctx.fill();
  ctx.restore();
}
function drawCop(cp){
  ctx.save(); ctx.translate(cp.x,cp.y); ctx.rotate(cp.angle);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-20,-10,44,24);
  ctx.fillStyle = '#e8eaee'; roundRect(-22,-11,44,22,6); ctx.fill();
  ctx.fillStyle = '#191c20'; roundRect(-8,-11,18,22,3); ctx.fill();
  ctx.fillStyle = '#15161a'; ctx.fillRect(-16,-14,9,5); ctx.fillRect(8,-14,9,5); ctx.fillRect(-16,9,9,5); ctx.fillRect(8,9,9,5);
  const flash = Math.sin(time*11)>0;
  ctx.fillStyle = flash? '#ff3b30':'#3050ff'; roundRect(-3,-4,7,8,2); ctx.fill();
  ctx.fillStyle = flash? '#3050ff':'#ff3b30'; roundRect(5,-4,7,8,2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = Math.sin(time*11)>0? 'rgba(255,60,40,0.10)':'rgba(50,80,255,0.10)';
  ctx.beginPath(); ctx.arc(cp.x,cp.y,52,0,7); ctx.fill();
}
function drawPlayer(){
  const p = player, v = veh();
  ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.angle);
  if(slipTimer>0) ctx.translate(rand(-2,2), rand(-2,2));
  const L = v.len, Wd = L*0.52;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-L/2+2,-Wd/2+3,L,Wd+2);
  ctx.fillStyle = v.color; roundRect(-L/2,-Wd/2,L,Wd,7); ctx.fill();
  ctx.fillStyle = '#20262e'; roundRect(L*0.02,-Wd/2+3,15,Wd-6,4); ctx.fill();
  ctx.fillStyle = 'rgba(140,200,235,0.75)'; roundRect(L*0.2,-Wd/2+5,4,Wd-10,2); ctx.fill();
  if(p.veh===3){ /* wrecker boom */
    ctx.fillStyle = '#3a3f46'; ctx.fillRect(-L/2+2,-Wd/2+3,26,Wd-6);
    ctx.strokeStyle = '#22262c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-L/2+6,0); ctx.lineTo(-L/2-8,-8); ctx.stroke();
  } else if(p.veh===2){ /* flatbed */
    ctx.fillStyle = '#2c3138'; ctx.fillRect(-L/2+2,-Wd/2+3,L*0.52,Wd-6);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth=2;
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(-L/2+8+i*9,-Wd/2+4); ctx.lineTo(-L/2+8+i*9,Wd/2-4); ctx.stroke(); }
  } else { /* toolbox bed */
    ctx.fillStyle = '#3a3f46'; roundRect(-L/2+2,-Wd/2+2,17,Wd-4,3); ctx.fill();
    ctx.fillStyle = v.color; ctx.fillRect(-L/2+6,-Wd/2+6,9,4); ctx.fillRect(-L/2+6,Wd/2-10,9,4);
  }
  ctx.fillStyle = '#121317';
  ctx.fillRect(L*0.3,-Wd/2-3,12,6); ctx.fillRect(L*0.3,Wd/2-3,12,6);
  ctx.fillRect(-L*0.42,-Wd/2-3,12,6); ctx.fillRect(-L*0.42,Wd/2-3,12,6);
  const h24 = clockMin/60;
  if(h24<6.5||h24>18.5){
    const g = ctx.createRadialGradient(L/2+4,0,2, L/2+4,0,86);
    g.addColorStop(0,'rgba(255,240,180,0.30)'); g.addColorStop(1,'rgba(255,240,180,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(L/2+4,0,86,0,7); ctx.fill();
  }
  ctx.restore();
}
function roundRect(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}
function drawMinimap(camX, camY){
  const mw = mm.width, mh = mm.height, sx = mw/W, sy = mh/H;
  mmx.fillStyle = '#22252a'; mmx.fillRect(0,0,mw,mh);
  mmx.fillStyle = '#3a3e45';
  for(const rx of roadsX) mmx.fillRect(rx*sx-1,0,2,mh);
  for(const ry of roadsY) mmx.fillRect(0,ry*sy-1,mw,2);
  mmx.fillStyle = '#ff8a1e';
  for(const g of GAS) mmx.fillRect(g.cx*sx-2, g.cy*sy-2, 4, 4);
  mmx.fillStyle = '#37d0b2'; mmx.fillRect(GARAGE.zone.x*sx-2, GARAGE.zone.y*sy-2, 5, 5);
  mmx.fillRect(DEPOT.zone.x*sx-2, DEPOT.zone.y*sy-2, 4, 4);
  if(player.shop2) mmx.fillRect(SHOP2.zone.x*sx-2, SHOP2.zone.y*sy-2, 5, 5);
  mmx.fillStyle = '#ffb52e';
  for(const tb of toolboxes){ if(!tb.got) mmx.fillRect(tb.x*sx-1, tb.y*sy-1, 2, 2); }
  if(job){ const tgt = jobTarget(); mmx.fillStyle = '#ffb52e'; const p = 2.5+Math.sin(time*6)*1.1; mmx.beginPath(); mmx.arc(tgt.x*sx, tgt.y*sy, 3.5+p, 0, 7); mmx.fill(); }
  if(trial){ const cp = TRIAL_PTS[trial.idx]; mmx.fillStyle = '#37d0b2'; mmx.beginPath(); mmx.arc(cp.x*sx, cp.y*sy, 4, 0, 7); mmx.fill(); }
  mmx.fillStyle = '#ff5a4e';
  for(const cp of cops) mmx.fillRect(cp.x*sx-2, cp.y*sy-2, 4, 4);
  mmx.fillStyle = '#fff'; mmx.beginPath(); mmx.arc(player.x*sx, player.y*sy, 3.4, 0, 7); mmx.fill();
  mmx.strokeStyle = 'rgba(255,255,255,0.35)'; mmx.lineWidth = 1;
  mmx.strokeRect((camX-VW/2)*sx, (camY-VH/2)*sy, VW*sx, VH*sy);
}

/* ---------- loop ---------- */
let lastT = performance.now();
function loop(now){
  requestAnimationFrame(loop);
  let dt = Math.min(0.05, (now-lastT)/1000); lastT = now;
  if(state==='play') update(dt);
  else if(state==='menu'){ time += dt; cam.x = 1620 + Math.sin(time*0.11)*520; cam.y = 1250 + Math.cos(time*0.09)*380; }
  engineAudio();
  draw();
}
loadGame();
requestAnimationFrame(loop);
updateJobCard(); updateHUD();
`,Ih=`
/* ---------- private owner traffic counter (Dahle app family pattern) ----------
   Local only: counters live in this app's own localStorage, nothing is sent anywhere.
   No visible UI — the panel opens only via #owner-stats in the URL or a
   triple-tap on the app title. */
(function(){
  "use strict";
  var KEY = 'dahleOwnerStats:grand-tool-auto-houston';
  function todayStr(d){
    function p(n){ return (n<10?'0':'')+n; }
    return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
  }
  function blank(){ return {visits:0, clicks:0, totalMs:0, sessionsToday:0, today:'', lastVisit:0}; }
  var stats = blank();
  try{
    var raw = localStorage.getItem(KEY);
    if(raw){
      var p = JSON.parse(raw);
      if(p && typeof p === 'object'){
        stats.visits = +p.visits || 0;
        stats.clicks = +p.clicks || 0;
        stats.totalMs = +p.totalMs || 0;
        stats.sessionsToday = +p.sessionsToday || 0;
        stats.today = typeof p.today === 'string' ? p.today : '';
        stats.lastVisit = +p.lastVisit || 0;
      }
    }
  }catch(e){}
  var prevVisit = stats.lastVisit;
  var nowDate = new Date();
  stats.visits += 1;
  var t = todayStr(nowDate);
  if(stats.today === t) stats.sessionsToday += 1;
  else { stats.today = t; stats.sessionsToday = 1; }
  stats.lastVisit = nowDate.getTime();
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(stats)); }catch(e){} }
  save();

  /* clicks / taps anywhere in the app — taps inside the owner panel itself don't count */
  document.addEventListener('pointerdown', function(e){
    if(e.target && panel && panel.contains(e.target)) return;
    stats.clicks += 1; save();
  }, true);

  /* usage time — counts only while the page is visible */
  var lastTick = performance.now();
  setInterval(function(){
    var n = performance.now();
    var dt = n - lastTick;
    lastTick = n;
    if(document.visibilityState === 'visible'){
      if(dt > 0 && dt < 10000) stats.totalMs += dt;
      save();
      if(panelOpen) render();
    }
  }, 1000);
  document.addEventListener('visibilitychange', function(){
    lastTick = performance.now();
    if(document.visibilityState === 'hidden') save();
  });
  window.addEventListener('pagehide', save);
  window.addEventListener('beforeunload', save);

  /* ---------- hidden owner panel ---------- */
  var panel = document.getElementById('ownerStatsPanel');
  var panelOpen = false;
  function fmtDur(ms){
    var s = Math.max(0, Math.round(ms/1000));
    var h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec = s%60;
    return h+'h '+m+'m '+sec+'s';
  }
  function render(){
    document.getElementById('osVisits').textContent = stats.visits;
    document.getElementById('osClicks').textContent = stats.clicks;
    document.getElementById('osTotal').textContent = fmtDur(stats.totalMs);
    document.getElementById('osAvg').textContent = stats.visits > 0 ? fmtDur(stats.totalMs/stats.visits) : '0h 0m 0s';
    document.getElementById('osToday').textContent = stats.sessionsToday;
    document.getElementById('osLast').textContent = prevVisit ? new Date(prevVisit).toLocaleString() : 'First visit';
  }
  function openPanel(){ render(); panel.hidden = false; panelOpen = true; }
  function closePanel(){ panel.hidden = true; panelOpen = false; }
  document.getElementById('ownerStatsClose').addEventListener('click', closePanel);
  panel.addEventListener('pointerdown', function(e){ if(e.target === panel) closePanel(); });
  document.getElementById('ownerStatsReset').addEventListener('click', function(){
    stats = blank();
    stats.today = todayStr(new Date());
    prevVisit = 0;
    save();
    render();
  });

  /* open via #owner-stats */
  function checkHash(){ if(window.location.hash === '#owner-stats') openPanel(); }
  window.addEventListener('hashchange', checkHash);
  checkHash();

  /* open via triple-tap on the app title */
  var titleEl = document.querySelector('#menuPanel h1');
  if(titleEl){
    var tapCount = 0, tapTimer = null;
    titleEl.addEventListener('pointerdown', function(){
      tapCount += 1;
      if(tapTimer) clearTimeout(tapTimer);
      tapTimer = setTimeout(function(){ tapCount = 0; }, 700);
      if(tapCount >= 3){ tapCount = 0; if(tapTimer) clearTimeout(tapTimer); openPanel(); }
    });
  }
})();
`;var Ph=!1;function t0(t){let e=Math.max(0,Math.round(t)),n=Math.floor(e/3600),a=Math.floor(e%3600/60),l=e%60;return`${n}h ${a}m ${l}s`}function e0(){let t=Bo(null);return Da(()=>{if(Ph)return;Ph=!0;let e=t.current;if(!e)return;e.innerHTML=Fh;for(let at of[$h,Ih]){let rt=document.createElement("script");rt.textContent=at,document.body.appendChild(rt)}let n=[{name:"DahleDash™",hook:"Endless dash — how far can you run it?",href:"../dahledash/"},{name:"God of Torque™",hook:"Wrench-powered god game.",href:"../god-of-torque/"},{name:"Five Nights at the Shop™",hook:"Survive five nights at the shop.",href:"../five-nights-at-the-shop/"},{name:"The Wrencher™",hook:"Open-world wrenching mayhem.",href:"../the-wrencher/"}],a=document.getElementById("houseAdName"),l=document.getElementById("houseAdHook"),i=document.getElementById("houseAdPlay"),o=document.getElementById("houseAdDots"),s=0,r=0,c=[],y=(at)=>{let rt=n[at];if(!rt)return;if(s=at,a)a.textContent=rt.name;if(l)l.textContent=rt.hook;if(i)i.href=rt.href;c.forEach((bt,Do)=>bt.setAttribute("aria-current",Do===at?"true":"false"))};if(o)n.forEach((at,rt)=>{let bt=document.createElement("button");bt.type="button",bt.textContent=String(rt+1),bt.setAttribute("aria-label",`Show ad for ${at.name}`),bt.setAttribute("aria-current",rt===0?"true":"false"),bt.addEventListener("click",()=>{y(rt),window.clearInterval(r),r=window.setInterval(()=>y((s+1)%n.length),5000)}),o.appendChild(bt),c.push(bt)}),r=window.setInterval(()=>y((s+1)%n.length),5000);let m="grand-tool-auto-houston-visitor-id",p="grand-tool-auto-houston-install-counted",h="";try{if(h=localStorage.getItem(m)||"",!h)h=crypto.randomUUID(),localStorage.setItem(m,h)}catch{h=crypto.randomUUID()}let v=null,x=0,w=performance.now(),f=()=>{let at=performance.now();if(document.visibilityState==="visible")x+=(at-w)/1000;w=at},u=window.setInterval(f,1000),d=()=>{if(!v)return;f(),On.audienceHeartbeat({sessionId:v,seconds:Math.floor(x)}).catch(()=>{})};On.startAudienceSession({visitorId:h}).then((at)=>{v=at.sessionId}).catch(()=>{});let b=window.setInterval(d,15000),S=()=>{if(document.visibilityState==="hidden")d();else w=performance.now()},O=()=>d();document.addEventListener("visibilitychange",S),window.addEventListener("pagehide",O);let A=()=>{try{if(localStorage.getItem(p))return;localStorage.setItem(p,"1")}catch{return}On.recordInstall({}).catch(()=>{})};if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)A();window.addEventListener("appinstalled",A);let T=!1,R=!1,X=0,kl=async()=>{let at=document.getElementById("srvStats"),rt=document.getElementById("srvDaily");if(!at)return;try{let[bt,Do]=await Promise.all([On.getAudienceStats({}),On.getAudienceDaily({})]),l0=[["Today",bt.today],["Yesterday",bt.yesterday],["Last 7 days",bt.last7Days],["All time",bt.allTime]];if(at.innerHTML=l0.map(([Pe,Nl])=>`<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.1);"><div style="font-weight:800;font-size:14px;margin-bottom:3px;">${Pe}</div><div style="display:flex;justify-content:space-between;font-size:13.5px;color:#b9b2a4;"><span>Visitors</span><b style="color:#f4f1ea;">${Nl.visitors}</b></div><div style="display:flex;justify-content:space-between;font-size:13.5px;color:#b9b2a4;"><span>Visits</span><b style="color:#f4f1ea;">${Nl.visits}</b></div><div style="display:flex;justify-content:space-between;font-size:13.5px;color:#b9b2a4;"><span>Installs</span><b style="color:#f4f1ea;">${Nl.installs}</b></div><div style="display:flex;justify-content:space-between;font-size:13.5px;color:#b9b2a4;"><span>Avg session</span><b style="color:#f4f1ea;">${t0(Nl.avgSessionSeconds)}</b></div></div>`).join(""),rt)rt.innerHTML='<div style="font-weight:800;font-size:13px;margin-bottom:4px;">Last 30 days</div>'+Do.days.map((Pe)=>`<div style="display:flex;justify-content:space-between;font-size:12px;color:#b9b2a4;padding:2px 0;"><span>${Pe.day}</span><span>${Pe.visitors} visitors · ${Pe.visits} visits · ${Pe.installs} installs · ${t0(Pe.totalSeconds)}</span></div>`).join("")}catch{at.innerHTML=`<p style="color:#b9b2a4;font-size:13.5px;margin:4px 0;">Couldn't load audience stats.</p>`}},Sa=document.getElementById("srvResetStats");if(Sa)Sa.addEventListener("click",()=>{if(!R){R=!0,Sa.textContent="Tap again to confirm reset",window.clearTimeout(X),X=window.setTimeout(()=>{R=!1,Sa.textContent="Reset stats"},3000);return}R=!1,window.clearTimeout(X),Sa.textContent="Reset stats",On.resetAudienceStats({}).then(()=>kl()).catch(()=>{})});let a0=window.setInterval(()=>{let at=document.getElementById("ownerStatsPanel"),rt=!!at&&!at.hidden;if(rt&&!T)kl();T=rt},500);return()=>{window.clearInterval(r),window.clearInterval(u),window.clearInterval(b),window.clearInterval(a0),document.removeEventListener("visibilitychange",S),window.removeEventListener("pagehide",O),window.removeEventListener("appinstalled",A)}},[]),$t("div",{ref:t,className:"game-host"})}var n0=document.querySelector("[data-generated-space-root]");if(!n0)throw Error("missing generated space root element");Cu(n0).render($t(Uo,{children:$t(qo,{client:yt,children:$t("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:$t(e0,{})})})}));
