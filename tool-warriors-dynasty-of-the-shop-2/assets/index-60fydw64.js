var em=Object.defineProperty;var nm=(t,e,n)=>{for(var a in e)em(t,a,{get:e[a],set:n[a],enumerable:!0,configurable:!0})};var $e={};nm($e,{unstable_now:()=>Vt,unstable_IdlePriority:()=>Zl,unstable_ImmediatePriority:()=>Jl,unstable_LowPriority:()=>Wl,unstable_NormalPriority:()=>Ie,unstable_Profiling:()=>Uc,unstable_UserBlockingPriority:()=>Fl,unstable_cancelCallback:()=>$l,unstable_forceFrameRate:()=>Hc,unstable_getCurrentPriorityLevel:()=>Il,unstable_next:()=>Bc,unstable_requestPaint:()=>Pl,unstable_runWithPriority:()=>Lc,unstable_scheduleCallback:()=>Pe,unstable_shouldYield:()=>ti,unstable_wrapCallback:()=>qc},{unstable_now:(A1)=>Vt=A1,unstable_IdlePriority:(A1)=>Zl=A1,unstable_ImmediatePriority:(A1)=>Jl=A1,unstable_LowPriority:(A1)=>Wl=A1,unstable_NormalPriority:(A1)=>Ie=A1,unstable_Profiling:(A1)=>Uc=A1,unstable_UserBlockingPriority:(A1)=>Fl=A1,unstable_cancelCallback:(A1)=>$l=A1,unstable_forceFrameRate:(A1)=>Hc=A1,unstable_getCurrentPriorityLevel:(A1)=>Il=A1,unstable_next:(A1)=>Bc=A1,unstable_requestPaint:(A1)=>Pl=A1,unstable_runWithPriority:(A1)=>Lc=A1,unstable_scheduleCallback:(A1)=>Pe=A1,unstable_shouldYield:(A1)=>ti=A1,unstable_wrapCallback:(A1)=>qc=A1});var Ee=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var am=class extends Ee{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},kl=new am;var lm={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},im=class{#t=lm;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},ba=new im;function Cr(t){setTimeout(t,0)}var kr=typeof window>"u"||"Deno"in globalThis;function mt(){}function _r(t,e){return typeof t==="function"?t(e):t}function Gr(t){return typeof t==="number"&&t>=0&&t!==1/0}function Nr(t,e){return Math.max(t+(e||0)-Date.now(),0)}function xa(t,e){return typeof t==="function"?t(e):t}function Ur(t,e){return typeof t==="function"?t(e):t}function Ts(t,e){let{type:n="all",exact:a,fetchStatus:l,predicate:i,queryKey:s,stale:o}=t;if(s){if(a){if(e.queryHash!==Sa(s,e.options))return!1}else if(!An(e.queryKey,s))return!1}if(n!=="all"){let u=e.isActive();if(n==="active"&&!u)return!1;if(n==="inactive"&&u)return!1}if(typeof o==="boolean"&&e.isStale()!==o)return!1;if(l&&l!==e.state.fetchStatus)return!1;if(i&&!i(e))return!1;return!0}function Es(t,e){let{exact:n,status:a,predicate:l,mutationKey:i}=t;if(i){if(!e.options.mutationKey)return!1;if(n){if(En(e.options.mutationKey)!==En(i))return!1}else if(!An(e.options.mutationKey,i))return!1}if(a&&e.state.status!==a)return!1;if(l&&!l(e))return!1;return!0}function Sa(t,e){return(e?.queryKeyHashFn||En)(t)}function En(t){return JSON.stringify(t,(e,n)=>ws(n)?Object.keys(n).sort().reduce((a,l)=>(a[l]=n[l],a),{}):n)}function An(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>An(t[n],e[n]));return!1}var sm=Object.prototype.hasOwnProperty;function Hr(t,e,n=0){if(t===e)return t;if(n>500)return e;let a=Rr(t)&&Rr(e);if(!a&&!(ws(t)&&ws(e)))return e;let i=(a?t:Object.keys(t)).length,s=a?e:Object.keys(e),o=s.length,u=a?Array(o):{},c=0;for(let m=0;m<o;m++){let g=a?m:s[m],d=t[g],p=e[g];if(d===p){if(u[g]=d,a?m<i:sm.call(t,g))c++;continue}if(d===null||p===null||typeof d!=="object"||typeof p!=="object"){u[g]=p;continue}let b=Hr(d,p,n+1);if(u[g]=b,b===d)c++}return i===o&&c===i?t:u}function Rr(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function ws(t){if(!zr(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!zr(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function zr(t){return Object.prototype.toString.call(t)==="[object Object]"}function Br(t){return new Promise((e)=>{ba.setTimeout(e,t)})}function Lr(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return Hr(t,e);return e}function qr(t,e,n=0){let a=[...t,e];return n&&a.length>n?a.slice(1):a}function Qr(t,e,n=0){let a=[e,...t];return n&&a.length>n?a.slice(0,-1):a}var wa=Symbol();function _l(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===wa)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function jr(t,e,n){let a=!1,l;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(l??=e(),a)return l;if(a=!0,l.aborted)n();else l.addEventListener("abort",n,{once:!0});return l}}),t}var Gl=(()=>{let t=()=>kr;return{isServer(){return t()},setIsServer(e){t=e}}})();function Yr(){let t,e,n=new Promise((l,i)=>{t=l,e=i});n.status="pending",n.catch(()=>{});function a(l){Object.assign(n,l),delete n.resolve,delete n.reject}return n.resolve=(l)=>{a({status:"fulfilled",value:l}),t(l)},n.reject=(l)=>{a({status:"rejected",reason:l}),e(l)},n}var om=Cr;function um(){let t=[],e=0,n=(o)=>{o()},a=(o)=>{o()},l=om,i=(o)=>{if(e)t.push(o);else l(()=>{n(o)})},s=()=>{let o=t;if(t=[],o.length)l(()=>{a(()=>{o.forEach((u)=>{n(u)})})})};return{batch:(o)=>{let u;e++;try{u=o()}finally{if(e--,!e)s()}return u},batchCalls:(o)=>(...u)=>{i(()=>{o(...u)})},schedule:i,setNotifyFunction:(o)=>{n=o},setBatchNotifyFunction:(o)=>{a=o},setScheduler:(o)=>{l=o}}}var F=um();var rm=class extends Ee{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},Mn=new rm;function cm(t){return Math.min(1000*2**t,30000)}function As(t){return(t??"online")==="online"?Mn.isOnline():!0}var Nl=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function Ul(t){let e=!1,n=0,a,l=Yr(),i=()=>l.status!=="pending",s=(x)=>{if(!i()){let M=new Nl(x);d(M),t.onCancel?.(M)}},o=()=>{e=!0},u=()=>{e=!1},c=()=>kl.isFocused()&&(t.networkMode==="always"||Mn.isOnline())&&t.canRun(),m=()=>As(t.networkMode)&&t.canRun(),g=(x)=>{if(!i())a?.(),l.resolve(x)},d=(x)=>{if(!i())a?.(),l.reject(x)},p=()=>new Promise((x)=>{a=(M)=>{if(i()||c())x(M)},t.onPause?.()}).then(()=>{if(a=void 0,!i())t.onContinue?.()}),b=()=>{if(i())return;let x,M=n===0?t.initialPromise:void 0;try{x=M??t.fn()}catch(f){x=Promise.reject(f)}Promise.resolve(x).then(g).catch((f)=>{if(i())return;let r=t.retry??(Gl.isServer()?0:3),h=t.retryDelay??cm,y=typeof h==="function"?h(n,f):h,w=r===!0||typeof r==="number"&&n<r||typeof r==="function"&&r(n,f);if(e||!w){d(f);return}n++,t.onFail?.(n,f),Br(y).then(()=>c()?void 0:p()).then(()=>{if(e)d(f);else b()})})};return{promise:l,status:()=>l.status,cancel:s,continue:()=>(a?.(),l),cancelRetry:o,continueRetry:u,canStart:m,start:()=>{if(m())b();else p().then(b);return l}}}var Hl=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Gr(this.gcTime))this.#t=ba.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(Gl.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)ba.clearTimeout(this.#t),this.#t=void 0}};function Vr(t){return{onFetch:(e,n)=>{let a=e.options,l=e.fetchOptions?.meta?.fetchMore?.direction,i=e.state.data?.pages||[],s=e.state.data?.pageParams||[],o={pages:[],pageParams:[]},u=0,c=async()=>{let m=!1,g=(b)=>{jr(b,()=>e.signal,()=>m=!0)},d=_l(e.options,e.fetchOptions),p=async(b,x,M)=>{if(m)return Promise.reject(e.signal.reason);if(x==null&&b.pages.length)return Promise.resolve(b);let r=(()=>{let E={client:e.client,queryKey:e.queryKey,pageParam:x,direction:M?"backward":"forward",meta:e.options.meta};return g(E),E})(),h=await d(r),{maxPages:y}=e.options,w=M?Qr:qr;return{pages:w(b.pages,h,y),pageParams:w(b.pageParams,x,y)}};if(l&&i.length){let b=l==="backward",x=b?fm:Kr,M={pages:i,pageParams:s},f=x(a,M);o=await p(M,f,b)}else{let b=t??i.length;do{let x=u===0?s[0]??a.initialPageParam:Kr(a,o);if(u>0&&x==null)break;o=await p(o,x),u++}while(u<b)}return o};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(c,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=c}}}function Kr(t,{pages:e,pageParams:n}){let a=e.length-1;return e.length>0?t.getNextPageParam(e[a],e,n[a],n):void 0}function fm(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var Jr=class extends Hl{#t;#e;#n;#l;#i;#a;#u;#s;constructor(t){super();this.#s=!1,this.#u=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#i=t.client,this.#l=this.#i.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Zr(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#a?.promise}setOptions(t){if(this.options={...this.#u,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Zr(this.options);if(e.data!==void 0)this.setState(Xr(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#l.remove(this)}setData(t,e){let n=Lr(this.state.data,t,this.options);return this.#o({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#o({type:"setState",state:t})}cancel(t){let e=this.#a?.promise;return this.#a?.cancel(t),e?e.then(mt).catch(mt):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>Ur(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===wa||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>xa(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!Nr(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#l.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#a)if(this.#s||this.#r())this.#a.cancel({revert:!0});else this.#a.cancelRetry();this.scheduleGc()}this.#l.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#r(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#o({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#a?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#a)return this.#a.continueRetry(),this.#a.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let u=this.observers.find((c)=>c.options.queryFn);if(u)this.setOptions(u.options)}let n=new AbortController,a=(u)=>{Object.defineProperty(u,"signal",{enumerable:!0,get:()=>(this.#s=!0,n.signal)})},l=()=>{let u=_l(this.options,e),m=(()=>{let g={client:this.#i,queryKey:this.queryKey,meta:this.meta};return a(g),g})();if(this.#s=!1,this.options.persister)return this.options.persister(u,m,this);return u(m)},s=(()=>{let u={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:l};return a(u),u})();if((this.#t==="infinite"?Vr(this.options.pages):this.options.behavior)?.onFetch(s,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==s.fetchOptions?.meta)this.#o({type:"fetch",meta:s.fetchOptions?.meta});this.#a=Ul({initialPromise:e?.initialPromise,fn:s.fetchFn,onCancel:(u)=>{if(u instanceof Nl&&u.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(u,c)=>{this.#o({type:"failed",failureCount:u,error:c})},onPause:()=>{this.#o({type:"pause"})},onContinue:()=>{this.#o({type:"continue"})},retry:s.options.retry,retryDelay:s.options.retryDelay,networkMode:s.options.networkMode,canRun:()=>!0});try{let u=await this.#a.start();if(u===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(u),this.#l.config.onSuccess?.(u,this),this.#l.config.onSettled?.(u,this.state.error,this),u}catch(u){if(u instanceof Nl){if(u.silent)return this.#a.promise;else if(u.revert){if(this.state.data===void 0)throw u;return this.state.data}}throw this.#o({type:"error",error:u}),this.#l.config.onError?.(u,this),this.#l.config.onSettled?.(this.state.data,u,this),u}finally{this.scheduleGc()}}#o(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...dm(n.data,this.options),fetchMeta:t.meta??null};case"success":let a={...n,...Xr(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?a:void 0,a;case"error":let l=t.error;return{...n,error:l,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:l,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),F.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#l.notify({query:this,type:"updated",action:t})})}};function dm(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:As(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Xr(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Zr(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,a=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?a??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Wr=class extends Hl{#t;#e;#n;#l;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||hm(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#l?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#i({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#l=Ul({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(i,s)=>{this.#i({type:"failed",failureCount:i,error:s})},onPause:()=>{this.#i({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let a=this.state.status==="pending",l=!this.#l.canStart();try{if(a)e();else{if(this.#i({type:"pending",variables:t,isPaused:l}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let s=await this.options.onMutate?.(t,n);if(s!==this.state.context)this.#i({type:"pending",context:s,variables:t,isPaused:l})}let i=await this.#l.start();return await this.#n.config.onSuccess?.(i,t,this.state.context,this,n),await this.options.onSuccess?.(i,t,this.state.context,n),await this.#n.config.onSettled?.(i,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(i,null,t,this.state.context,n),this.#i({type:"success",data:i}),i}catch(i){try{await this.#n.config.onError?.(i,t,this.state.context,this,n)}catch(s){Promise.reject(s)}try{await this.options.onError?.(i,t,this.state.context,n)}catch(s){Promise.reject(s)}try{await this.#n.config.onSettled?.(void 0,i,this.state.variables,this.state.context,this,n)}catch(s){Promise.reject(s)}try{await this.options.onSettled?.(void 0,i,t,this.state.context,n)}catch(s){Promise.reject(s)}throw this.#i({type:"error",error:i}),i}finally{this.#n.runNext(this)}}#i(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),F.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function hm(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ta=class extends Ee{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let a=new Wr({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(a),a}add(t){this.#t.add(t);let e=Bl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Bl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let a=n.indexOf(t);if(a!==-1)n.splice(a,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Bl(t);if(typeof e==="string"){let a=this.#e.get(e)?.find((l)=>l.state.status==="pending");return!a||a===t}else return!0}runNext(t){let e=Bl(t);if(typeof e==="string")return this.#e.get(e)?.find((a)=>a!==t&&a.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){F.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Es(e,n))}findAll(t={}){return this.getAll().filter((e)=>Es(t,e))}notify(t){F.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return F.batch(()=>Promise.all(t.map((e)=>e.continue().catch(mt))))}};function Bl(t){return t.options.scope?.id}var Fr=class extends Ee{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let a=e.queryKey,l=e.queryHash??Sa(a,e),i=this.get(l);if(!i)i=new Jr({client:t,queryKey:a,queryHash:l,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(a)}),this.add(i);return i}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){F.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Ts(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>Ts(t,n)):e}notify(t){F.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){F.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){F.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Ms=class{#t;#e;#n;#l;#i;#a;#u;#s;constructor(t={}){this.#t=t.queryCache||new Fr,this.#e=t.mutationCache||new Ta,this.#n=t.defaultOptions||{},this.#l=new Map,this.#i=new Map,this.#a=0}mount(){if(this.#a++,this.#a!==1)return;this.#u=kl.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#s=Mn.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#a--,this.#a!==0)return;this.#u?.(),this.#u=void 0,this.#s?.(),this.#s=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),a=n.state.data;if(a===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(xa(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(a)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let a=n.data;return[e,a]})}setQueryData(t,e,n){let a=this.defaultQueryOptions({queryKey:t}),i=this.#t.get(a.queryHash)?.state.data,s=_r(e,i);if(s===void 0)return;return this.#t.build(this,a).setData(s,{...n,manual:!0})}setQueriesData(t,e,n){return F.batch(()=>this.#t.findAll(t).map(({queryKey:a})=>[a,this.setQueryData(a,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;F.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return F.batch(()=>(n.findAll(t).forEach((a)=>{a.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},a=F.batch(()=>this.#t.findAll(t).map((l)=>l.cancel(n)));return Promise.all(a).then(mt).catch(mt)}invalidateQueries(t,e={}){return F.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},a=F.batch(()=>this.#t.findAll(t).filter((l)=>!l.isDisabled()&&!l.isStatic()).map((l)=>{let i=l.fetch(void 0,n);if(!n.throwOnError)i=i.catch(mt);return l.state.fetchStatus==="paused"?Promise.resolve():i}));return Promise.all(a).then(mt)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(xa(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(mt).catch(mt)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(mt).catch(mt)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(Mn.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#l.set(En(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#l.values()],n={};return e.forEach((a)=>{if(An(t,a.queryKey))Object.assign(n,a.defaultOptions)}),n}setMutationDefaults(t,e){this.#i.set(En(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((a)=>{if(An(t,a.mutationKey))Object.assign(n,a.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Sa(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===wa)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var pm=Symbol.for("react.strict_mode");var mm=Symbol.for("react.consumer"),ym=Symbol.for("react.context");var $r={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gm=Object.assign,Ir={};function Ea(t,e,n){this.props=t,this.context=e,this.refs=Ir,this.updater=n||$r}Ea.prototype.isReactComponent={};Ea.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ea.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Pr(){}Pr.prototype=Ea.prototype;function tc(t,e,n){this.props=t,this.context=e,this.refs=Ir,this.updater=n||$r}var Os=tc.prototype=new Pr;Os.constructor=tc;gm(Os,Ea.prototype);Os.isPureReactComponent=!0;var Ds={H:null,A:null,T:null,S:null};var Rs=pm;var Ll=Ds;var zs=function(t){return t={$$typeof:ym,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:mm,_context:t},t};var Aa=function(t,e){return Ds.H.useEffect(t,e)};var ks=function(t){return Ds.H.useRef(t)};var _s="19.2.5";var vm=Symbol.for("react.transitional.element");function bm(t,e,n){var a=null;if(n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:vm,type:t,key:a,ref:e!==void 0?e:null,props:n}}var Wt=bm;var ec=zs(void 0);var Gs=({client:t,children:e})=>(Aa(()=>(t.mount(),()=>{t.unmount()}),[t]),Wt(ec.Provider,{value:t,children:e}));var nc,xm;function Sm(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function ac(t){if(typeof document>"u"||document.body===null)return;let e=Sm(t),n;try{n=xm?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let a=document.getElementById("hatch-space-failure-notice");if(a===null)a=document.createElement("div"),a.id="hatch-space-failure-notice",a.setAttribute("role","alert"),Object.assign(a.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(a);a.textContent=n??e,a.hidden=!1,clearTimeout(nc),nc=setTimeout(()=>{if(a!==null)a.hidden=!0},6000)}var ic=["light","dark"],wm=["blue","green","red","purple","pink","orange","monochrome"];function Ns(t,e){return typeof e==="string"&&t.includes(e)}function Tm(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!Ns(ic,e.colorScheme)||!Ns(wm,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Us(t){let e=t.dataset.hatchColorScheme,n=Ns(ic,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function Em(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Us(e)}var lc=!1;function sc(){if(lc||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(lc=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Us(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=Tm(e.data);if(n==null)return;Em(n,t)});Us(t)}function oc(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((a)=>a!==null&&typeof a==="object").map((a)=>({path:Array.isArray(a.path)?a.path.map(String):[],message:Am(a)}))}function uc(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function Am(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var Hs=15000,rc=300000,Mm=2000,Om=new Set([401,403,404]);function cc(t){let e=null,n=!1,a=null,l=null,i=!1,s=!1,o=null,u=0,c=null,m=new Set,g=(y)=>{for(let w of[...m])w(y)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",p=()=>{if(c!=null)clearTimeout(c),c=null;if(n||m.size===0||!d())return;c=setTimeout(()=>{c=null,h().finally(p)},a??Hs)},b=(y)=>{a=null,i=!0;let w=y.present.map(({since_ms:nt,...va})=>({...va,sinceMs:nt})),E={you:y.you,host:y.host,present:w},S=e,A=S!=null&&JSON.stringify(S)===JSON.stringify(E);if(!A)e=E;l=y.cursor;let O=[];if(S!=null){let nt=new Map(S.present.map((Kt)=>[Kt.id,Kt])),va=new Map(w.map((Kt)=>[Kt.id,Kt]));for(let Kt of w)if(!nt.has(Kt.id))O.push({type:"join",person:Kt});for(let Kt of S.present)if(!va.has(Kt.id))O.push({type:"leave",person:Kt})}let k=y.resync===!0||s;s=!1;for(let nt of y.changes){if(nt.call_id!=null&&t.isKnownCall(nt.call_id))continue;k=!0,O.push({type:"change",by:nt.by,atMs:nt.at_ms})}if(k)t.refresh();if(O.length===0&&!A)g();for(let nt of O)g(nt)},x=()=>(n=!0,e=null,g(),null),M=()=>{if(a=Math.min((a??Hs)*2,rc),u=Date.now()+a,l=null,s=i,e!=null)e=null,g();return null},f=(y)=>(a=Math.min(Math.max((a??Hs)*2,y??0),rc),u=Date.now()+a,e),r=async()=>{let y=new URL(globalThis.location?.href??"https://hatch.invalid/");y.hash="",y.search="";let w=new URL(l==null?"./_viewer":`./_viewer/${encodeURIComponent(l)}`,y),E;try{E=await globalThis.fetch(w.toString(),{headers:{accept:"application/json"}})}catch{return e}let S=await E.json().catch(()=>null);if(E.ok&&S?.ok!==!0)return x();if(!E.ok){let A=S?.error?.code;if(A==="peer_operation_unavailable")return M();if(E.status===429||E.status>=500)return f(Bs(E));if(typeof A!=="string")return e;if(Om.has(E.status))return i?M():x();return e}return b(S?.result),e},h=()=>{if(n)return Promise.resolve(null);if(o==null&&Date.now()<u)return Promise.resolve(e);return o??=r().catch(()=>e).finally(()=>{o=null,u=Math.max(u,Date.now()+Mm)}),o};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(m.size>0&&d())h().finally(p);else p()});return{get:h,current:()=>e,subscribe(y){if(m.add(y),m.size===1)h().finally(p);return()=>{m.delete(y),p()}}}}function Bs(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let a=Date.parse(e);if(Number.isFinite(a))return Math.max(0,a-Date.now());return}class ne extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,a=!1,l,i=[],s=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=a,this.code=l,this.issues=i,this.detail=s,this.name="SpaceActionError"}}var Dm=new Set([400,401,403,404,409,413,415,422]),Cm=3,Rm=1000,fc=30000,js=!0;function zm(t,e){if(e instanceof ne&&Dm.has(e.status))return!1;return e instanceof ne&&e.retrySafe&&t<Cm}function km(t,e){let n=Math.min(fc,Rm*2**t);return(e instanceof ne&&e.retryAfterMs!=null?Math.min(fc,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ht=new Ms({mutationCache:new Ta({onSuccess:(t,e,n,a)=>{if(a.meta?.skipAutoInvalidate===!0)return;if(a.options.onSuccess===void 0&&a.options.onSettled===void 0)Mc("all"),Oa();else Oa({refetchType:"none"})},onError:(t,e,n,a)=>{if(js&&a.options.onError===void 0&&a.options.onSettled===void 0)ac(t)}}),defaultOptions:{queries:{retry:zm,retryDelay:km,staleTime:30000,refetchOnWindowFocus:!1}}});ht.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ht.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ht.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ht.getQueryCache().remove(t.query)});var dc="__hatchAuditSettle";function _m(t=ht){if(typeof window>"u")return;let e=window;if(typeof e[dc]==="function")return;e[dc]=()=>t.isFetching()+t.isMutating()}_m();sc();var Gm="hatch:space:query-invalidated",Nm="hatch:space-action-auth-refresh-required",Um="hatch:space-action-auth-refresh-result",Hm="hatch:space-unavailable",Tc="space_unavailable",Bm=["notary_missing","notary_expired","notary_invalid","credential_stale"],Lm=1e4,Ec=1000,Ac=30000,qm=30000;function Qm(t){return typeof t==="object"&&t!=null&&t.type===Gm}function jm(t){return Bm.includes(t)}function Ym(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return jm(e.code)}function hc(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===Tc}function pc(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Nm,reason:t,requestId:e},"*"),!0}function Km(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Hm,reason:Tc,actionCallId:t},"*"),!0}function Vm(t,e){return typeof t==="object"&&t!=null&&t.type===Um&&t.requestId===e}function Xm(){return`refresh-${Cc()}`}function Zm(t){let e=Xm(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return pc(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((a,l)=>{let i=n.setTimeout(()=>{s(),l(Error("space action auth refresh timed out"))},Lm),s=()=>{n.clearTimeout(i),n.removeEventListener("message",o)},o=(u)=>{if(u.source!==n.parent)return;if(!Vm(u.data,e))return;if(s(),u.data.ok===!0){a(u.data);return}let c=typeof u.data.error==="string"&&u.data.error.length>0?u.data.error:"space action auth refresh failed";l(Error(c))};if(n.addEventListener("message",o),!pc(t,e))s(),l(Error("space action auth refresh is unavailable"))})}function Jm(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",a=null;try{a=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(a==null||a.length===0)return null;try{let l=new URL(t,n);return l.searchParams.set("viewer_assertion",a),l.toString()}catch{return null}}function Wm(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var On=new Map,Ql=new Map,Ls=!1,Ma=[];function Da(){return Date.now()}function Ys(t){let e=t-qm;while(!0){let n=Ma[0];if(n==null||n.tsMs>=e)break;Ma.shift()}}function Fm(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function mc(t,e){if(e.length>t.length)return!1;return e.every((n,a)=>Fm(n,t[a]))}function $m(t,e){return mc(t,e)||mc(e,t)}function Im(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function Mc(t){let e=Da();Ys(e),Ma.push({target:t,tsMs:e})}function yc(t,e){let n=Da();return Ys(n),Ma.some((a)=>a.tsMs>=e&&(a.target==="all"||$m(t,a.target)))}function gc(t){let e=Da();return Ys(e),Ma.some((n)=>n.tsMs>=t)}function Pm(t){let e=Da();if(On.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(On.get(t)===e)On.delete(t)},Ac)}function t0(t){let e=Da();for(let[n,a]of Ql)if(e-a>Ac*2)Ql.delete(n);Ql.set(t,e)}function vc(t){if(Ls)return;Ls=!0,ht.cancelQueries(),Km(t)}function ql(){if(!Ls)return;throw new ne("Space is no longer available",404)}function e0(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function n0(t,e,n){let a=n==null?void 0:On.get(n);if(a==null){bc(t,e);return}if(yc(e,a))return;window.setTimeout(()=>{if(yc(e,a))return;bc(t,e)},Ec)}function a0(t,e){let n=e==null?void 0:On.get(e);if(n==null){qs(t);return}if(gc(n))return;window.setTimeout(()=>{if(gc(n))return;qs(t)},Ec)}var Oa=ht.invalidateQueries.bind(ht);ht.invalidateQueries=(...t)=>{let e=Im(t);if(e!=null)Mc(e);return Oa(...t)};function bc(t,e){if(t===ht)return Oa({queryKey:e});return t.invalidateQueries({queryKey:e})}function qs(t){if(t===ht)return Oa();return t.invalidateQueries()}var xc=!1;function l0(t=ht){if(xc||typeof window>"u")return;xc=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!Qm(e.data))return;let n=e0(e.data);if(n!=null)t0(n);let a=Wm(e.data);if(a==null)return;if(a.length===0){a0(t,n);return}for(let l of a)n0(t,l,n)})}l0();var i0="./actions";function s0(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function Oc(t={}){let e=t.endpoint??s0(i0),n=t.fetch??globalThis.fetch,a=(i,s,o,u)=>n(o,{method:"POST",headers:{"content-type":"application/json","x-request-id":u},body:JSON.stringify({action:i,args:s??{},actionCallId:u})}),l=async(i,s)=>{let o=await i.json();if(o&&typeof o==="object"&&"error"in o&&o.error)throw Error(`action ${s} error: ${String(o.error)}`);return o.data};return new Proxy({},{get(i,s){if(typeof s!=="string")return;if(s==="then"||s==="catch"||s==="finally")return;let o=async(u)=>{ql();let c=Cc();Pm(c);let m=await a(s,u,e,c);if(!m.ok){let g=await wc(m);if(m.status===404&&hc(g))vc(c),ql();if(Ym(g)){let d=await Zm(g.error.code);if(!("retrySafe"in g)||g.retrySafe!==!0)throw new ne("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let p=Jm(e,d.iframeSrc);if(p==null)throw Error(`action ${s} auth refresh did not return a fresh viewer_assertion`);ql();let b=await a(s,u,p,c);if(!b.ok){let x=await wc(b);if(b.status===404&&hc(x))vc(c),ql();throw Sc(s,"failed after auth refresh",b,x)}return l(b,s)}throw Sc(s,"failed",m,g)}return l(m,s)};return(u)=>o(u).catch((c)=>{if(!js||c instanceof ne)throw c;throw new ne(Qs,0,void 0,!1,void 0,[],String(c))})}})}function Sc(t,e,n,a){let l=oc(a),i=d0(t,e,n.status,a);return new ne(!js?c0(a,i):l.length>0?uc(l):f0(n.status,a),n.status,Bs(n),o0(a),Vs(a),l,i)}function o0(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var u0="Something went wrong. Please try again.",r0="The app is busy right now. Please try again in a moment.",Qs="The app could not confirm the result. Reload to check your changes before trying again.",Ks=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function c0(t,e){let n=Dc(t),a=Vs(t);return a!==void 0&&Ks.has(a)&&n!==void 0&&n.length>0?n:e}function f0(t,e){let n=Dc(e),a=Vs(e);if(a!==void 0&&Ks.has(a)&&n!==void 0&&n.length>0)return n;if(a==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(a==="action_outcome_unknown")return Qs;if(n!==void 0&&/^response validation failed\b/.test(n))return Qs;if(t<502&&n!==void 0&&p0(n))return n;return t===429||t>=502?r0:u0}function d0(t,e,n,a){let l=typeof a==="string"?a:JSON.stringify(a??null);return`action ${t} ${e}: ${n} ${l}`}function Dc(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var h0=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function p0(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!h0.test(t)}function Vs(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&Ks.has(n)?n:void 0}async function wc(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function Cc(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var T1=cc({isKnownCall:(t)=>On.has(t)||Ql.has(t),refresh:()=>{qs(ht)}});function Xp(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xp)}catch(t){console.error(t)}}function Zs(t,e){var n=t.length;t.push(e);t:for(;0<n;){var a=n-1>>>1,l=t[a];if(0<jl(l,e))t[a]=e,t[n]=l,n=a;else break t}}function Ft(t){return t.length===0?null:t[0]}function Xl(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var s=2*(a+1)-1,o=t[s],u=s+1,c=t[u];if(0>jl(o,n))u<l&&0>jl(c,o)?(t[a]=c,t[u]=n,a=u):(t[a]=o,t[s]=n,a=s);else if(u<l&&0>jl(c,n))t[a]=c,t[u]=n,a=u;else break t}}return e}function jl(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var Vt=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Js=performance,Vt=function(){return Js.now()};else Yl=Date,Ws=Yl.now(),Vt=function(){return Yl.now()-Ws};var Js,Yl,Ws,ae=[],Ae=[],m0=1,kt=null,dt=3,Fs=!1,Ca=!1,Ra=!1,Is=!1,zc=typeof setTimeout==="function"?setTimeout:null,kc=typeof clearTimeout==="function"?clearTimeout:null,Rc=typeof setImmediate<"u"?setImmediate:null;function Kl(t){for(var e=Ft(Ae);e!==null;){if(e.callback===null)Xl(Ae);else if(e.startTime<=t)Xl(Ae),e.sortIndex=e.expirationTime,Zs(ae,e);else break;e=Ft(Ae)}}function Ps(t){if(Ra=!1,Kl(t),!Ca)if(Ft(ae)!==null)Ca=!0,Cn||(Cn=!0,Dn());else{var e=Ft(Ae);e!==null&&to(Ps,e.startTime-t)}}var Cn=!1,za=-1,_c=5,Gc=-1;function Nc(){return Is?!0:$e.unstable_now()-Gc<_c?!1:!0}function Xs(){if(Is=!1,Cn){var t=$e.unstable_now();Gc=t;var e=!0;try{t:{Ca=!1,Ra&&(Ra=!1,kc(za),za=-1),Fs=!0;var n=dt;try{e:{Kl(t);for(kt=Ft(ae);kt!==null&&!(kt.expirationTime>t&&Nc());){var a=kt.callback;if(typeof a==="function"){kt.callback=null,dt=kt.priorityLevel;var l=a(kt.expirationTime<=t);if(t=$e.unstable_now(),typeof l==="function"){kt.callback=l,Kl(t),e=!0;break e}kt===Ft(ae)&&Xl(ae),Kl(t)}else Xl(ae);kt=Ft(ae)}if(kt!==null)e=!0;else{var i=Ft(Ae);i!==null&&to(Ps,i.startTime-t),e=!1}}break t}finally{kt=null,dt=n,Fs=!1}e=void 0}}finally{e?Dn():Cn=!1}}}var Dn;if(typeof Rc==="function")Dn=function(){Rc(Xs)};else if(typeof MessageChannel<"u")Vl=new MessageChannel,$s=Vl.port2,Vl.port1.onmessage=Xs,Dn=function(){$s.postMessage(null)};else Dn=function(){zc(Xs,0)};var Vl,$s;function to(t,e){za=zc(function(){t($e.unstable_now())},e)}var Zl=5,Jl=1,Wl=4,Ie=3,Uc=null,Fl=2,$l=function(t){t.callback=null},Hc=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_c=0<t?Math.floor(1000/t):5},Il=function(){return dt},Bc=function(t){switch(dt){case 1:case 2:case 3:var e=3;break;default:e=dt}var n=dt;dt=e;try{return t()}finally{dt=n}},Pl=function(){Is=!0},Lc=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=dt;dt=t;try{return e()}finally{dt=n}},Pe=function(t,e,n){var a=$e.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?a+n:a):n=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5000}return l=n+l,t={id:m0++,callback:e,priorityLevel:t,startTime:n,expirationTime:l,sortIndex:-1},n>a?(t.sortIndex=n,Zs(Ae,t),Ft(ae)===null&&t===Ft(Ae)&&(Ra?(kc(za),za=-1):Ra=!0,to(Ps,n-a))):(t.sortIndex=l,Zs(ae,t),Ca||Fs||(Ca=!0,Cn||(Cn=!0,Dn()))),t},ti=Nc,qc=function(t){var e=dt;return function(){var n=dt;dt=e;try{return t.apply(this,arguments)}finally{dt=n}}};function Qc(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qc)}catch(t){console.error(t)}}function y0(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Me(){}var g0={d:{f:Me,r:function(){throw Error(y0(522))},D:Me,C:Me,L:Me,m:Me,X:Me,S:Me,M:Me},p:0,findDOMNode:null};var eo=g0;Qc();function v(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function b0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function dd(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function hd(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function jc(t){if(xl(t)!==t)throw Error(v(188))}function x0(t){var e=t.alternate;if(!e){if(e=xl(t),e===null)throw Error(v(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return jc(l),t;if(i===a)return jc(l),e;i=i.sibling}throw Error(v(188))}if(n.return!==a.return)n=l,a=i;else{for(var s=!1,o=l.child;o;){if(o===n){s=!0,n=l,a=i;break}if(o===a){s=!0,a=l,n=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===n){s=!0,n=i,a=l;break}if(o===a){s=!0,a=i,n=l;break}o=o.sibling}if(!s)throw Error(v(189))}}if(n.alternate!==a)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?t:e}function pd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=pd(t),e!==null)return e;t=t.sibling}return null}var K=Object.assign,S0=Symbol.for("react.element"),ei=Symbol.for("react.transitional.element"),Ba=Symbol.for("react.portal"),Nn=Symbol.for("react.fragment"),md=Symbol.for("react.strict_mode"),No=Symbol.for("react.profiler"),yd=Symbol.for("react.consumer"),fe=Symbol.for("react.context"),ku=Symbol.for("react.forward_ref"),Uo=Symbol.for("react.suspense"),Ho=Symbol.for("react.suspense_list"),_u=Symbol.for("react.memo"),Oe=Symbol.for("react.lazy"),Bo=Symbol.for("react.activity"),w0=Symbol.for("react.memo_cache_sentinel"),Yc=Symbol.iterator;function ka(t){if(t===null||typeof t!=="object")return null;return t=Yc&&t[Yc]||t["@@iterator"],typeof t==="function"?t:null}var T0=Symbol.for("react.client.reference");function Lo(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===T0?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case Nn:return"Fragment";case No:return"Profiler";case md:return"StrictMode";case Uo:return"Suspense";case Ho:return"SuspenseList";case Bo:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case Ba:return"Portal";case fe:return t.displayName||"Context";case yd:return(t._context.displayName||"Context")+".Consumer";case ku:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _u:return e=t.displayName||null,e!==null?e:Lo(t.type)||"Memo";case Oe:e=t._payload,t=t._init;try{return Lo(t(e))}catch(n){}}return null}var La=Array.isArray,T=Ll,N=eo,on={pending:!1,data:null,method:null,action:null},qo=[],Un=-1;function ee(t){return{current:t}}function st(t){0>Un||(t.current=qo[Un],qo[Un]=null,Un--)}function Q(t,e){Un++,qo[Un]=t.current,t.current=e}var te=ee(null),sl=ee(null),Be=ee(null),zi=ee(null);function ki(t,e){switch(Q(Be,e),Q(sl,t),Q(te,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?Wf(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Wf(e),t=Np(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}st(te),Q(te,t)}function ta(){st(te),st(sl),st(Be)}function Qo(t){t.memoizedState!==null&&Q(zi,t);var e=te.current,n=Np(e,t.type);e!==n&&(Q(sl,t),Q(te,n))}function _i(t){sl.current===t&&(st(te),st(sl)),zi.current===t&&(st(zi),gl._currentValue=on)}var no,Kc;function en(t){if(no===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);no=e&&e[1]||"",Kc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+no+t+Kc}var ao=!1;function lo(t,e){if(!t||ao)return"";ao=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(p){var d=p}Reflect.construct(t,[],g)}else{try{g.call()}catch(p){d=p}t.call(g.prototype)}}else{try{throw Error()}catch(p){d=p}(g=t())&&typeof g.catch==="function"&&g.catch(function(){})}}catch(p){if(p&&d&&typeof p.stack==="string")return[p.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),s=i[0],o=i[1];if(s&&o){var u=s.split(`
`),c=o.split(`
`);for(l=a=0;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(a===u.length||l===c.length)for(a=u.length-1,l=c.length-1;1<=a&&0<=l&&u[a]!==c[l];)l--;for(;1<=a&&0<=l;a--,l--)if(u[a]!==c[l]){if(a!==1||l!==1)do if(a--,l--,0>l||u[a]!==c[l]){var m=`
`+u[a].replace(" at new "," at ");return t.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",t.displayName)),m}while(1<=a&&0<=l);break}}}finally{ao=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?en(n):""}function E0(t,e){switch(t.tag){case 26:case 27:case 5:return en(t.type);case 16:return en("Lazy");case 13:return t.child!==e&&e!==null?en("Suspense Fallback"):en("Suspense");case 19:return en("SuspenseList");case 0:case 15:return lo(t.type,!1);case 11:return lo(t.type.render,!1);case 1:return lo(t.type,!0);case 31:return en("Activity");default:return""}}function Vc(t){try{var e="",n=null;do e+=E0(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var jo=Object.prototype.hasOwnProperty,Gu=Pe,io=$l,A0=ti,M0=Pl,Ot=Vt,O0=Il,gd=Jl,vd=Fl,Gi=Ie,D0=Wl,bd=Zl,C0=void 0,R0=void 0,Sl=null,Dt=null;function _e(t){if(typeof C0==="function"&&R0(t),Dt&&typeof Dt.setStrictMode==="function")try{Dt.setStrictMode(Sl,t)}catch(e){}}var Ct=Math.clz32?Math.clz32:_0,{log:z0,LN2:k0}=Math;function _0(t){return t>>>=0,t===0?32:31-(z0(t)/k0|0)|0}var ni=256,ai=262144,li=4194304;function nn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ss(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,s=t.pingedLanes;t=t.warmLanes;var o=a&134217727;return o!==0?(a=o&~i,a!==0?l=nn(a):(s&=o,s!==0?l=nn(s):n||(n=o&~t,n!==0&&(l=nn(n))))):(o=a&~i,o!==0?l=nn(o):s!==0?l=nn(s):n||(n=a&~t,n!==0&&(l=nn(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function wl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function G0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xd(){var t=li;return li<<=1,(li&62914560)===0&&(li=4194304),t}function so(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function os(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function N0(t,e,n,a,l,i){var s=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:o,expirationTimes:u,hiddenUpdates:c}=t;for(n=s&~n;0<n;){var m=31-Ct(n),g=1<<m;o[m]=0,u[m]=-1;var d=c[m];if(d!==null)for(c[m]=null,m=0;m<d.length;m++){var p=d[m];p!==null&&(p.lane&=-536870913)}n&=~g}a!==0&&Sd(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(s&~e))}function Sd(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-Ct(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function wd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-Ct(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function Td(t,e){var n=e&-e;return n=(n&42)!==0?1:Ed(n),(n&(t.suspendedLanes|e))!==0?0:n}function Ed(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Nu(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ad(){var t=N.p;if(t!==0)return t;return t=window.event,t===void 0?32:Kp(t.type)}function Xc(t,e){var n=N.p;try{return N.p=t,e()}finally{N.p=n}}var We=Math.random().toString(36).slice(2),ut="__reactFiber$"+We,St="__reactProps$"+We,Tl="__reactContainer$"+We,Yo="__reactEvents$"+We,U0="__reactListeners$"+We,H0="__reactHandles$"+We,Zc="__reactResources$"+We,El="__reactMarker$"+We;function Uu(t){delete t[ut],delete t[St],delete t[Yo],delete t[U0],delete t[H0]}function Hn(t){var e=t[ut];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Tl]||n[ut]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=td(t);t!==null;){if(n=t[ut])return n;t=td(t)}return e}t=n,n=t.parentNode}return null}function fa(t){if(t=t[ut]||t[Tl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function qa(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(v(33))}function Zn(t){var e=t[Zc];return e||(e=t[Zc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function it(t){t[El]=!0}var Md=new Set,Od={};function bn(t,e){ea(t,e),ea(t+"Capture",e)}function ea(t,e){Od[t]=e;for(t=0;t<e.length;t++)Md.add(e[t])}var B0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Jc={},Wc={};function L0(t){if(jo.call(Wc,t))return!0;if(jo.call(Jc,t))return!1;if(B0.test(t))return Wc[t]=!0;return Jc[t]=!0,!1}function mi(t,e,n){if(L0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function ii(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function le(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}function Gt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Dd(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function q0(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get==="function"&&typeof a.set==="function"){var{get:l,set:i}=a;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(s){n=""+s,i.call(this,s)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ko(t){if(!t._valueTracker){var e=Dd(t)?"checked":"value";t._valueTracker=q0(t,e,""+t[e])}}function Cd(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Dd(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function Ni(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var Q0=/[\n"\\]/g;function Ht(t){return t.replace(Q0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Vo(t,e,n,a,l,i,s,o){if(t.name="",s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"?t.type=s:t.removeAttribute("type"),e!=null)if(s==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Gt(e)}else t.value!==""+Gt(e)&&(t.value=""+Gt(e));else s!=="submit"&&s!=="reset"||t.removeAttribute("value");e!=null?Xo(t,s,Gt(e)):n!=null?Xo(t,s,Gt(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!=="function"&&typeof l!=="symbol"),o!=null&&typeof o!=="function"&&typeof o!=="symbol"&&typeof o!=="boolean"?t.name=""+Gt(o):t.removeAttribute("name")}function Rd(t,e,n,a,l,i,s,o){if(i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!==void 0&&e!==null)){Ko(t);return}n=n!=null?""+Gt(n):"",e=e!=null?""+Gt(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}a=a!=null?a:l,a=typeof a!=="function"&&typeof a!=="symbol"&&!!a,t.checked=o?t.checked:!!a,t.defaultChecked=!!a,s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"&&(t.name=s),Ko(t)}function Xo(t,e,n){e==="number"&&Ni(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Jn(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{n=""+Gt(n),e=null;for(l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function zd(t,e,n){if(e!=null&&(e=""+Gt(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Gt(n):""}function kd(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(v(92));if(La(a)){if(1<a.length)throw Error(v(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=Gt(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),Ko(t)}function na(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var j0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fc(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!=="number"||n===0||j0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function _d(t,e,n){if(e!=null&&typeof e!=="object")throw Error(v(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&Fc(t,l,a)}else for(var i in e)e.hasOwnProperty(i)&&Fc(t,i,e[i])}function Hu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Y0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),K0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(t){return K0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function de(){}var Zo=null;function Bu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Bn=null,Wn=null;function $c(t){var e=fa(t);if(e&&(t=e.stateNode)){var n=t[St]||null;t:switch(t=e.stateNode,e.type){case"input":if(Vo(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Ht(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[St]||null;if(!l)throw Error(v(90));Vo(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&Cd(a)}break t;case"textarea":zd(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Jn(t,!!n.multiple,e,!1)}}}var oo=!1;function Gd(t,e,n){if(oo)return t(e,n);oo=!0;try{var a=t(e);return a}finally{if(oo=!1,Bn!==null||Wn!==null){if(bs(),Bn&&(e=Bn,t=Wn,Wn=Bn=null,$c(e),t))for(e=0;e<t.length;e++)$c(t[e])}}}function ol(t,e){var n=t.stateNode;if(n===null)return null;var a=n[St]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(v(231,e,typeof n));return n}var ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jo=!1;if(ge)try{an={},Object.defineProperty(an,"passive",{get:function(){Jo=!0}}),window.addEventListener("test",an,an),window.removeEventListener("test",an,an)}catch(t){Jo=!1}var an,Ge=null,Lu=null,gi=null;function Nd(){if(gi)return gi;var t,e=Lu,n=e.length,a,l="value"in Ge?Ge.value:Ge.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var s=n-t;for(a=1;a<=s&&e[n-a]===l[i-a];a++);return gi=l.slice(t,1<a?1-a:void 0)}function vi(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function si(){return!0}function Ic(){return!1}function wt(t){function e(n,a,l,i,s){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?si:Ic,this.isPropagationStopped=Ic,this}return K(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=si)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=si)},persist:function(){},isPersistent:si}),e}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},us=wt(xn),Al=K({},xn,{view:0,detail:0}),V0=wt(Al),uo,ro,_a,rs=K({},Al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==_a&&(_a&&t.type==="mousemove"?(uo=t.screenX-_a.screenX,ro=t.screenY-_a.screenY):ro=uo=0,_a=t),uo},movementY:function(t){return"movementY"in t?t.movementY:ro}}),Pc=wt(rs),X0=K({},rs,{dataTransfer:0}),Z0=wt(X0),J0=K({},Al,{relatedTarget:0}),co=wt(J0),W0=K({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),F0=wt(W0),$0=K({},xn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),I0=wt($0),P0=K({},xn,{data:0}),tf=wt(P0),ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ey={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ay(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ny[t])?!!e[t]:!1}function qu(){return ay}var ly=K({},Al,{key:function(t){if(t.key){var e=ty[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=vi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ey[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qu,charCode:function(t){return t.type==="keypress"?vi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),iy=wt(ly),sy=K({},rs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ef=wt(sy),oy=K({},Al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qu}),uy=wt(oy),ry=K({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),cy=wt(ry),fy=K({},rs,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dy=wt(fy),hy=K({},xn,{newState:0,oldState:0}),py=wt(hy),my=[9,13,27,32],Qu=ge&&"CompositionEvent"in window,Za=null;ge&&"documentMode"in document&&(Za=document.documentMode);var yy=ge&&"TextEvent"in window&&!Za,Ud=ge&&(!Qu||Za&&8<Za&&11>=Za),nf=String.fromCharCode(32),af=!1;function Hd(t,e){switch(t){case"keyup":return my.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bd(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var Ln=!1;function gy(t,e){switch(t){case"compositionend":return Bd(e);case"keypress":if(e.which!==32)return null;return af=!0,nf;case"textInput":return t=e.data,t===nf&&af?null:t;default:return null}}function vy(t,e){if(Ln)return t==="compositionend"||!Qu&&Hd(t,e)?(t=Nd(),gi=Lu=Ge=null,Ln=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ud&&e.locale!=="ko"?null:e.data;default:return null}}var by={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!by[t.type]:e==="textarea"?!0:!1}function Ld(t,e,n,a){Bn?Wn?Wn.push(a):Wn=[a]:Bn=a,e=Pi(e,"onChange"),0<e.length&&(n=new us("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Ja=null,ul=null;function xy(t){zp(t,0)}function cs(t){var e=qa(t);if(Cd(e))return t}function sf(t,e){if(t==="change")return e}var qd=!1;if(ge){if(ge){if(ja="oninput"in document,!ja)bi=document.createElement("div"),bi.setAttribute("oninput","return;"),ja=typeof bi.oninput==="function";Qa=ja}else Qa=!1;qd=Qa&&(!document.documentMode||9<document.documentMode)}var Qa,ja,bi;function of(){Ja&&(Ja.detachEvent("onpropertychange",Qd),ul=Ja=null)}function Qd(t){if(t.propertyName==="value"&&cs(ul)){var e=[];Ld(e,ul,t,Bu(t)),Gd(xy,e)}}function Sy(t,e,n){t==="focusin"?(of(),Ja=e,ul=n,Ja.attachEvent("onpropertychange",Qd)):t==="focusout"&&of()}function wy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return cs(ul)}function Ty(t,e){if(t==="click")return cs(e)}function Ey(t,e){if(t==="input"||t==="change")return cs(e)}function Ay(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Rt=typeof Object.is==="function"?Object.is:Ay;function rl(t,e){if(Rt(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!jo.call(e,l)||!Rt(t[l],e[l]))return!1}return!0}function uf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rf(t,e){var n=uf(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=uf(n)}}function jd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?jd(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Yd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Ni(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(a){n=!1}if(n)t=e.contentWindow;else break;e=Ni(t.document)}return e}function ju(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var My=ge&&"documentMode"in document&&11>=document.documentMode,qn=null,Wo=null,Wa=null,Fo=!1;function cf(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fo||qn==null||qn!==Ni(a)||(a=qn,("selectionStart"in a)&&ju(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Wa&&rl(Wa,a)||(Wa=a,a=Pi(Wo,"onSelect"),0<a.length&&(e=new us("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=qn)))}function tn(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qn={animationend:tn("Animation","AnimationEnd"),animationiteration:tn("Animation","AnimationIteration"),animationstart:tn("Animation","AnimationStart"),transitionrun:tn("Transition","TransitionRun"),transitionstart:tn("Transition","TransitionStart"),transitioncancel:tn("Transition","TransitionCancel"),transitionend:tn("Transition","TransitionEnd")},fo={},Kd={};ge&&(Kd=document.createElement("div").style,("AnimationEvent"in window)||(delete Qn.animationend.animation,delete Qn.animationiteration.animation,delete Qn.animationstart.animation),("TransitionEvent"in window)||delete Qn.transitionend.transition);function Sn(t){if(fo[t])return fo[t];if(!Qn[t])return t;var e=Qn[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Kd)return fo[t]=e[n];return t}var Vd=Sn("animationend"),Xd=Sn("animationiteration"),Zd=Sn("animationstart"),Oy=Sn("transitionrun"),Dy=Sn("transitionstart"),Cy=Sn("transitioncancel"),Jd=Sn("transitionend"),Wd=new Map,$o="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$o.push("scrollEnd");function Jt(t,e){Wd.set(t,e),bn(e,[t])}var Ui=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},_t=[],jn=0,Yu=0;function fs(){for(var t=jn,e=Yu=jn=0;e<t;){var n=_t[e];_t[e++]=null;var a=_t[e];_t[e++]=null;var l=_t[e];_t[e++]=null;var i=_t[e];if(_t[e++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}i!==0&&Fd(n,l,i)}}function ds(t,e,n,a){_t[jn++]=t,_t[jn++]=e,_t[jn++]=n,_t[jn++]=a,Yu|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Ku(t,e,n,a){return ds(t,e,n,a),Hi(t)}function wn(t,e){return ds(t,null,null,e),Hi(t)}function Fd(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-Ct(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function Hi(t){if(50<ll)throw ll=0,vu=null,Error(v(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Yn={};function Ry(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function At(t,e,n,a){return new Ry(t,e,n,a)}function Vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pe(t,e){var n=t.alternate;return n===null?(n=At(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function $d(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function xi(t,e,n,a,l,i){var s=0;if(a=t,typeof t==="function")Vu(t)&&(s=1);else if(typeof t==="string")s=Ug(t,n,te.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Bo:return t=At(31,n,e,l),t.elementType=Bo,t.lanes=i,t;case Nn:return un(n.children,l,i,e);case md:s=8,l|=24;break;case No:return t=At(12,n,e,l|2),t.elementType=No,t.lanes=i,t;case Uo:return t=At(13,n,e,l),t.elementType=Uo,t.lanes=i,t;case Ho:return t=At(19,n,e,l),t.elementType=Ho,t.lanes=i,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case fe:s=10;break t;case yd:s=9;break t;case ku:s=11;break t;case _u:s=14;break t;case Oe:s=16,a=null;break t}s=29,n=Error(v(130,t===null?"null":typeof t,"")),a=null}return e=At(s,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function un(t,e,n,a){return t=At(7,t,a,e),t.lanes=n,t}function ho(t,e,n){return t=At(6,t,null,e),t.lanes=n,t}function Id(t){var e=At(18,null,null,0);return e.stateNode=t,e}function po(t,e,n){return e=At(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ff=new WeakMap;function Bt(t,e){if(typeof t==="object"&&t!==null){var n=ff.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:Vc(e)},ff.set(t,e),e}return{value:t,source:e,stack:Vc(e)}}var Kn=[],Vn=0,Bi=null,cl=0,Nt=[],Ut=0,Ve=null,$t=1,It="";function re(t,e){Kn[Vn++]=cl,Kn[Vn++]=Bi,Bi=t,cl=e}function Pd(t,e,n){Nt[Ut++]=$t,Nt[Ut++]=It,Nt[Ut++]=Ve,Ve=t;var a=$t;t=It;var l=32-Ct(a)-1;a&=~(1<<l),n+=1;var i=32-Ct(e)+l;if(30<i){var s=l-l%5;i=(a&(1<<s)-1).toString(32),a>>=s,l-=s,$t=1<<32-Ct(e)+l|n<<l|a,It=i+t}else $t=1<<i|n<<l|a,It=t}function Xu(t){t.return!==null&&(re(t,1),Pd(t,1,0))}function Zu(t){for(;t===Bi;)Bi=Kn[--Vn],Kn[Vn]=null,cl=Kn[--Vn],Kn[Vn]=null;for(;t===Ve;)Ve=Nt[--Ut],Nt[Ut]=null,It=Nt[--Ut],Nt[Ut]=null,$t=Nt[--Ut],Nt[Ut]=null}function th(t,e){Nt[Ut++]=$t,Nt[Ut++]=It,Nt[Ut++]=Ve,$t=e.id,It=e.overflow,Ve=t}var rt=null,Y=null,_=!1,Le=null,Lt=!1,Io=Error(v(519));function Xe(t){var e=Error(v(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fl(Bt(e,t)),Io}function df(t){var{stateNode:e,type:n,memoizedProps:a}=t;switch(e[ut]=t,e[St]=a,n){case"dialog":C("cancel",e),C("close",e);break;case"iframe":case"object":case"embed":C("load",e);break;case"video":case"audio":for(n=0;n<ml.length;n++)C(ml[n],e);break;case"source":C("error",e);break;case"img":case"image":case"link":C("error",e),C("load",e);break;case"details":C("toggle",e);break;case"input":C("invalid",e),Rd(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":C("invalid",e);break;case"textarea":C("invalid",e),kd(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||Gp(e.textContent,n)?(a.popover!=null&&(C("beforetoggle",e),C("toggle",e)),a.onScroll!=null&&C("scroll",e),a.onScrollEnd!=null&&C("scrollend",e),a.onClick!=null&&(e.onclick=de),e=!0):e=!1,e||Xe(t,!0)}function hf(t){for(rt=t.return;rt;)switch(rt.tag){case 5:case 31:case 13:Lt=!1;return;case 27:case 3:Lt=!0;return;default:rt=rt.return}}function Rn(t){if(t!==rt)return!1;if(!_)return hf(t),_=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Au(t.type,t.memoizedProps);n=!n}if(n&&Y&&Xe(t),hf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(317));Y=Pf(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(317));Y=Pf(t)}else e===27?(e=Y,Fe(t.type)?(t=Cu,Cu=null,Y=t):Y=e):Y=rt?jt(t.stateNode.nextSibling):null;return!0}function pn(){Y=rt=null,_=!1}function mo(){var t=Le;return t!==null&&(bt===null?bt=t:bt.push.apply(bt,t),Le=null),t}function fl(t){Le===null?Le=[t]:Le.push(t)}var Po=ee(null),Tn=null,he=null;function Ce(t,e,n){Q(Po,e._currentValue),e._currentValue=n}function me(t){t._currentValue=Po.current,st(Po)}function tu(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function eu(t,e,n,a){var l=t.child;l!==null&&(l.return=t);for(;l!==null;){var i=l.dependencies;if(i!==null){var s=l.child;i=i.firstContext;t:for(;i!==null;){var o=i;i=l;for(var u=0;u<e.length;u++)if(o.context===e[u]){i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),tu(i.return,n,t),a||(s=null);break t}i=o.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(v(341));s.lanes|=n,i=s.alternate,i!==null&&(i.lanes|=n),tu(s,n,t),s=null}else s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===t){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function da(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(v(387));if(s=s.memoizedProps,s!==null){var o=l.type;Rt(l.pendingProps.value,s.value)||(t!==null?t.push(o):t=[o])}}else if(l===zi.current){if(s=l.alternate,s===null)throw Error(v(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(gl):t=[gl])}l=l.return}t!==null&&eu(e,t,n,a),e.flags|=262144}function Li(t){for(t=t.firstContext;t!==null;){if(!Rt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function mn(t){Tn=t,he=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ct(t){return eh(Tn,t)}function oi(t,e){return Tn===null&&mn(t),eh(t,e)}function eh(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},he===null){if(t===null)throw Error(v(308));he=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else he=he.next=e;return n}var zy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},ky=Pe,_y=Ie,tt={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ju(){return{controller:new zy,data:new Map,refCount:0}}function Ml(t){t.refCount--,t.refCount===0&&ky(_y,function(){t.controller.abort()})}var Fa=null,nu=0,aa=0,Fn=null;function Gy(t,e){if(Fa===null){var n=Fa=[];nu=0,aa=br(),Fn={status:"pending",value:void 0,then:function(a){n.push(a)}}}return nu++,e.then(pf,pf),e}function pf(){if(--nu===0&&Fa!==null){Fn!==null&&(Fn.status="fulfilled");var t=Fa;Fa=null,aa=0,Fn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ny(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){a.status="rejected",a.reason=l;for(l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var mf=T.S;T.S=function(t,e){dp=Ot(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&Gy(t,e),mf!==null&&mf(t,e)};var rn=ee(null);function Wu(){var t=rn.current;return t!==null?t:q.pooledCache}function Si(t,e){e===null?Q(rn,rn.current):Q(rn,e.pool)}function nh(){var t=Wu();return t===null?null:{parent:tt._currentValue,pool:t}}var ha=Error(v(460)),Fu=Error(v(474)),hs=Error(v(542)),qi={then:function(){}};function yf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ah(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(de,de),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vf(t),t;default:if(typeof e.status==="string")e.then(de,de);else{if(t=q,t!==null&&100<t.shellSuspendCounter)throw Error(v(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vf(t),t}throw cn=e,ha}}function ln(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw cn=n,ha;throw n}}var cn=null;function gf(){if(cn===null)throw Error(v(459));var t=cn;return cn=null,t}function vf(t){if(t===ha||t===hs)throw Error(v(483))}var $n=null,dl=0;function ui(t){var e=dl;return dl+=1,$n===null&&($n=[]),ah($n,t,e)}function Ga(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ri(t,e){if(e.$$typeof===S0)throw Error(v(525));throw t=Object.prototype.toString.call(e),Error(v(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function lh(t){function e(f,r){if(t){var h=f.deletions;h===null?(f.deletions=[r],f.flags|=16):h.push(r)}}function n(f,r){if(!t)return null;for(;r!==null;)e(f,r),r=r.sibling;return null}function a(f){for(var r=new Map;f!==null;)f.key!==null?r.set(f.key,f):r.set(f.index,f),f=f.sibling;return r}function l(f,r){return f=pe(f,r),f.index=0,f.sibling=null,f}function i(f,r,h){if(f.index=h,!t)return f.flags|=1048576,r;if(h=f.alternate,h!==null)return h=h.index,h<r?(f.flags|=67108866,r):h;return f.flags|=67108866,r}function s(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function o(f,r,h,y){if(r===null||r.tag!==6)return r=ho(h,f.mode,y),r.return=f,r;return r=l(r,h),r.return=f,r}function u(f,r,h,y){var w=h.type;if(w===Nn)return m(f,r,h.props.children,y,h.key);if(r!==null&&(r.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Oe&&ln(w)===r.type))return r=l(r,h.props),Ga(r,h),r.return=f,r;return r=xi(h.type,h.key,h.props,null,f.mode,y),Ga(r,h),r.return=f,r}function c(f,r,h,y){if(r===null||r.tag!==4||r.stateNode.containerInfo!==h.containerInfo||r.stateNode.implementation!==h.implementation)return r=po(h,f.mode,y),r.return=f,r;return r=l(r,h.children||[]),r.return=f,r}function m(f,r,h,y,w){if(r===null||r.tag!==7)return r=un(h,f.mode,y,w),r.return=f,r;return r=l(r,h),r.return=f,r}function g(f,r,h){if(typeof r==="string"&&r!==""||typeof r==="number"||typeof r==="bigint")return r=ho(""+r,f.mode,h),r.return=f,r;if(typeof r==="object"&&r!==null){switch(r.$$typeof){case ei:return h=xi(r.type,r.key,r.props,null,f.mode,h),Ga(h,r),h.return=f,h;case Ba:return r=po(r,f.mode,h),r.return=f,r;case Oe:return r=ln(r),g(f,r,h)}if(La(r)||ka(r))return r=un(r,f.mode,h,null),r.return=f,r;if(typeof r.then==="function")return g(f,ui(r),h);if(r.$$typeof===fe)return g(f,oi(f,r),h);ri(f,r)}return null}function d(f,r,h,y){var w=r!==null?r.key:null;if(typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint")return w!==null?null:o(f,r,""+h,y);if(typeof h==="object"&&h!==null){switch(h.$$typeof){case ei:return h.key===w?u(f,r,h,y):null;case Ba:return h.key===w?c(f,r,h,y):null;case Oe:return h=ln(h),d(f,r,h,y)}if(La(h)||ka(h))return w!==null?null:m(f,r,h,y,null);if(typeof h.then==="function")return d(f,r,ui(h),y);if(h.$$typeof===fe)return d(f,r,oi(f,h),y);ri(f,h)}return null}function p(f,r,h,y,w){if(typeof y==="string"&&y!==""||typeof y==="number"||typeof y==="bigint")return f=f.get(h)||null,o(r,f,""+y,w);if(typeof y==="object"&&y!==null){switch(y.$$typeof){case ei:return f=f.get(y.key===null?h:y.key)||null,u(r,f,y,w);case Ba:return f=f.get(y.key===null?h:y.key)||null,c(r,f,y,w);case Oe:return y=ln(y),p(f,r,h,y,w)}if(La(y)||ka(y))return f=f.get(h)||null,m(r,f,y,w,null);if(typeof y.then==="function")return p(f,r,h,ui(y),w);if(y.$$typeof===fe)return p(f,r,h,oi(r,y),w);ri(r,y)}return null}function b(f,r,h,y){for(var w=null,E=null,S=r,A=r=0,O=null;S!==null&&A<h.length;A++){S.index>A?(O=S,S=null):O=S.sibling;var k=d(f,S,h[A],y);if(k===null){S===null&&(S=O);break}t&&S&&k.alternate===null&&e(f,S),r=i(k,r,A),E===null?w=k:E.sibling=k,E=k,S=O}if(A===h.length)return n(f,S),_&&re(f,A),w;if(S===null){for(;A<h.length;A++)S=g(f,h[A],y),S!==null&&(r=i(S,r,A),E===null?w=S:E.sibling=S,E=S);return _&&re(f,A),w}for(S=a(S);A<h.length;A++)O=p(S,f,A,h[A],y),O!==null&&(t&&O.alternate!==null&&S.delete(O.key===null?A:O.key),r=i(O,r,A),E===null?w=O:E.sibling=O,E=O);return t&&S.forEach(function(nt){return e(f,nt)}),_&&re(f,A),w}function x(f,r,h,y){if(h==null)throw Error(v(151));for(var w=null,E=null,S=r,A=r=0,O=null,k=h.next();S!==null&&!k.done;A++,k=h.next()){S.index>A?(O=S,S=null):O=S.sibling;var nt=d(f,S,k.value,y);if(nt===null){S===null&&(S=O);break}t&&S&&nt.alternate===null&&e(f,S),r=i(nt,r,A),E===null?w=nt:E.sibling=nt,E=nt,S=O}if(k.done)return n(f,S),_&&re(f,A),w;if(S===null){for(;!k.done;A++,k=h.next())k=g(f,k.value,y),k!==null&&(r=i(k,r,A),E===null?w=k:E.sibling=k,E=k);return _&&re(f,A),w}for(S=a(S);!k.done;A++,k=h.next())k=p(S,f,A,k.value,y),k!==null&&(t&&k.alternate!==null&&S.delete(k.key===null?A:k.key),r=i(k,r,A),E===null?w=k:E.sibling=k,E=k);return t&&S.forEach(function(va){return e(f,va)}),_&&re(f,A),w}function M(f,r,h,y){if(typeof h==="object"&&h!==null&&h.type===Nn&&h.key===null&&(h=h.props.children),typeof h==="object"&&h!==null){switch(h.$$typeof){case ei:t:{for(var w=h.key;r!==null;){if(r.key===w){if(w=h.type,w===Nn){if(r.tag===7){n(f,r.sibling),y=l(r,h.props.children),y.return=f,f=y;break t}}else if(r.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Oe&&ln(w)===r.type){n(f,r.sibling),y=l(r,h.props),Ga(y,h),y.return=f,f=y;break t}n(f,r);break}else e(f,r);r=r.sibling}h.type===Nn?(y=un(h.props.children,f.mode,y,h.key),y.return=f,f=y):(y=xi(h.type,h.key,h.props,null,f.mode,y),Ga(y,h),y.return=f,f=y)}return s(f);case Ba:t:{for(w=h.key;r!==null;){if(r.key===w)if(r.tag===4&&r.stateNode.containerInfo===h.containerInfo&&r.stateNode.implementation===h.implementation){n(f,r.sibling),y=l(r,h.children||[]),y.return=f,f=y;break t}else{n(f,r);break}else e(f,r);r=r.sibling}y=po(h,f.mode,y),y.return=f,f=y}return s(f);case Oe:return h=ln(h),M(f,r,h,y)}if(La(h))return b(f,r,h,y);if(ka(h)){if(w=ka(h),typeof w!=="function")throw Error(v(150));return h=w.call(h),x(f,r,h,y)}if(typeof h.then==="function")return M(f,r,ui(h),y);if(h.$$typeof===fe)return M(f,r,oi(f,h),y);ri(f,h)}return typeof h==="string"&&h!==""||typeof h==="number"||typeof h==="bigint"?(h=""+h,r!==null&&r.tag===6?(n(f,r.sibling),y=l(r,h),y.return=f,f=y):(n(f,r),y=ho(h,f.mode,y),y.return=f,f=y),s(f)):n(f,r)}return function(f,r,h,y){try{dl=0;var w=M(f,r,h,y);return $n=null,w}catch(S){if(S===ha||S===hs)throw S;var E=At(29,S,null,f.mode);return E.lanes=y,E.return=f,E}finally{}}}var yn=lh(!0),ih=lh(!1),De=!1;function $u(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function au(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function fn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function dn(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(G&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Hi(t),Fd(t,null,n),e}return ds(t,a,e,n),Hi(t)}function $a(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}function yo(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var lu=!1;function Ia(){if(lu){var t=Fn;if(t!==null)throw t}}function Pa(t,e,n,a){lu=!1;var l=t.updateQueue;De=!1;var{firstBaseUpdate:i,lastBaseUpdate:s}=l,o=l.shared.pending;if(o!==null){l.shared.pending=null;var u=o,c=u.next;u.next=null,s===null?i=c:s.next=c,s=u;var m=t.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==s&&(o===null?m.firstBaseUpdate=c:o.next=c,m.lastBaseUpdate=u))}if(i!==null){var g=l.baseState;s=0,m=c=u=null,o=i;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(z&d)===d:(a&d)===d){d!==0&&d===aa&&(lu=!0),m!==null&&(m=m.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var b=t,x=o;d=e;var M=n;switch(x.tag){case 1:if(b=x.payload,typeof b==="function"){g=b.call(M,g,d);break t}g=b;break t;case 3:b.flags=b.flags&-65537|128;case 0:if(b=x.payload,d=typeof b==="function"?b.call(M,g,d):b,d===null||d===void 0)break t;g=K({},g,d);break t;case 2:De=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=l.callbacks,p===null?l.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(c=m=p,u=g):m=m.next=p,s|=d;if(o=o.next,o===null)if(o=l.shared.pending,o===null)break;else p=o,o=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}while(1);m===null&&(u=g),l.baseState=u,l.firstBaseUpdate=c,l.lastBaseUpdate=m,i===null&&(l.shared.lanes=0),Je|=s,t.lanes=s,t.memoizedState=g}}function sh(t,e){if(typeof t!=="function")throw Error(v(191,t));t.call(e)}function oh(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)sh(n[t],e)}var la=ee(null),Qi=ee(0);function bf(t,e){t=Se,Q(Qi,t),Q(la,e),Se=t|e.baseLanes}function iu(){Q(Qi,Se),Q(la,la.current)}function Iu(){Se=Qi.current,st(la),st(Qi)}var zt=ee(null),qt=null;function Re(t){var e=t.alternate;Q(J,J.current&1),Q(zt,t),qt===null&&(e===null||la.current!==null?qt=t:e.memoizedState!==null&&(qt=t))}function su(t){Q(J,J.current),Q(zt,t),qt===null&&(qt=t)}function uh(t){t.tag===22?(Q(J,J.current),Q(zt,t),qt===null&&(qt=t)):ze(t)}function ze(){Q(J,J.current),Q(zt,zt.current)}function Et(t){st(zt),qt===t&&(qt=null),st(J)}var J=ee(0);function ji(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ou(n)||Du(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ve=0,D=null,L=null,I=null,Yi=!1,In=!1,gn=!1,Ki=0,hl=0,Pn=null,Uy=0;function X(){throw Error(v(321))}function Pu(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Rt(t[n],e[n]))return!1;return!0}function tr(t,e,n,a,l,i){return ve=i,D=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,T.H=t===null||t.memoizedState===null?Lh:fr,gn=!1,i=n(a,l),gn=!1,In&&(i=ch(e,n,a,l)),rh(t),i}function rh(t){T.H=pl;var e=L!==null&&L.next!==null;if(ve=0,I=L=D=null,Yi=!1,hl=0,Pn=null,e)throw Error(v(300));t===null||et||(t=t.dependencies,t!==null&&Li(t)&&(et=!0))}function ch(t,e,n,a){D=t;var l=0;do{if(In&&(Pn=null),hl=0,In=!1,25<=l)throw Error(v(301));if(l+=1,I=L=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}T.H=qh,i=e(n,a)}while(In);return i}function Hy(){var t=T.H,e=t.useState()[0];return e=typeof e.then==="function"?Ol(e):e,t=t.useState()[0],(L!==null?L.memoizedState:null)!==t&&(D.flags|=1024),e}function er(){var t=Ki!==0;return Ki=0,t}function nr(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function ar(t){if(Yi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Yi=!1}ve=0,I=L=D=null,In=!1,hl=Ki=0,Pn=null}function pt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return I===null?D.memoizedState=I=t:I=I.next=t,I}function W(){if(L===null){var t=D.alternate;t=t!==null?t.memoizedState:null}else t=L.next;var e=I===null?D.memoizedState:I.next;if(e!==null)I=e,L=t;else{if(t===null){if(D.alternate===null)throw Error(v(467));throw Error(v(310))}L=t,t={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},I===null?D.memoizedState=I=t:I=I.next=t}return I}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ol(t){var e=hl;return hl+=1,Pn===null&&(Pn=[]),t=ah(Pn,t,e),e=D,(I===null?e.memoizedState:I.next)===null&&(e=e.alternate,T.H=e===null||e.memoizedState===null?Lh:fr),t}function ms(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Ol(t);if(t.$$typeof===fe)return ct(t)}throw Error(v(438,String(t)))}function lr(t){var e=null,n=D.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=D.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=ps(),D.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=w0;return e.index++,n}function be(t,e){return typeof e==="function"?e(t):e}function wi(t){var e=W();return ir(e,L,t)}function ir(t,e,n){var a=t.queue;if(a===null)throw Error(v(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var s=l.next;l.next=i.next,i.next=s}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var o=s=null,u=null,c=e,m=!1;do{var g=c.lane&-536870913;if(g!==c.lane?(z&g)===g:(ve&g)===g){var d=c.revertLane;if(d===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),g===aa&&(m=!0);else if((ve&d)===d){c=c.next,d===aa&&(m=!0);continue}else g={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(o=u=g,s=i):u=u.next=g,D.lanes|=d,Je|=d;g=c.action,gn&&n(i,g),i=c.hasEagerState?c.eagerState:n(i,g)}else d={lane:g,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(o=u=d,s=i):u=u.next=d,D.lanes|=g,Je|=g;c=c.next}while(c!==null&&c!==e);if(u===null?s=i:u.next=o,!Rt(i,t.memoizedState)&&(et=!0,m&&(n=Fn,n!==null)))throw n;t.memoizedState=i,t.baseState=s,t.baseQueue=u,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function go(t){var e=W(),n=e.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=t;var{dispatch:a,pending:l}=n,i=e.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do i=t(i,s.action),s=s.next;while(s!==l);Rt(i,e.memoizedState)||(et=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function fh(t,e,n){var a=D,l=W(),i=_;if(i){if(n===void 0)throw Error(v(407));n=n()}else n=e();var s=!Rt((L||l).memoizedState,n);if(s&&(l.memoizedState=n,et=!0),l=l.queue,sr(ph.bind(null,a,l,t),[t]),l.getSnapshot!==e||s||I!==null&&I.memoizedState.tag&1){if(a.flags|=2048,ia(9,{destroy:void 0},hh.bind(null,a,l,n,e),null),q===null)throw Error(v(349));i||(ve&127)!==0||dh(a,e,n)}return n}function dh(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=D.updateQueue,e===null?(e=ps(),D.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function hh(t,e,n,a){e.value=n,e.getSnapshot=a,mh(e)&&yh(t)}function ph(t,e,n){return n(function(){mh(e)&&yh(t)})}function mh(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Rt(t,n)}catch(a){return!0}}function yh(t){var e=wn(t,2);e!==null&&xt(e,t,2)}function ou(t){var e=pt();if(typeof t==="function"){var n=t;if(t=n(),gn){_e(!0);try{n()}finally{_e(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:t},e}function gh(t,e,n,a){return t.baseState=n,ir(t,L,typeof a==="function"?a:be)}function By(t,e,n,a,l){if(gs(t))throw Error(v(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};T.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,vh(e,i)):(i.next=n.next,e.pending=n.next=i)}}function vh(t,e){var{action:n,payload:a}=e,l=t.state;if(e.isTransition){var i=T.T,s={};T.T=s;try{var o=n(l,a),u=T.S;u!==null&&u(s,o),xf(t,e,o)}catch(c){uu(t,e,c)}finally{i!==null&&s.types!==null&&(i.types=s.types),T.T=i}}else try{i=n(l,a),xf(t,e,i)}catch(c){uu(t,e,c)}}function xf(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(a){Sf(t,e,a)},function(a){return uu(t,e,a)}):Sf(t,e,n)}function Sf(t,e,n){e.status="fulfilled",e.value=n,bh(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,vh(t,n)))}function uu(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,bh(e),e=e.next;while(e!==a)}t.action=null}function bh(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function xh(t,e){return e}function wf(t,e){if(_){var n=q.formState;if(n!==null){t:{var a=D;if(_){if(Y){e:{var l=Y;for(var i=Lt;l.nodeType!==8;){if(!i){l=null;break e}if(l=jt(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Y=jt(l.nextSibling),a=l.data==="F!";break t}}Xe(a)}a=!1}a&&(e=n[0])}}return n=pt(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xh,lastRenderedState:e},n.queue=a,n=Uh.bind(null,D,a),a.dispatch=n,a=ou(!1),i=cr.bind(null,D,!1,a.queue),a=pt(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=By.bind(null,D,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function Tf(t){var e=W();return Sh(e,L,t)}function Sh(t,e,n){if(e=ir(t,e,xh)[0],t=wi(be)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var a=Ol(e)}catch(s){if(s===ha)throw hs;throw s}else a=e;e=W();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(D.flags|=2048,ia(9,{destroy:void 0},Ly.bind(null,l,n),null)),[a,i,t]}function Ly(t,e){t.action=e}function Ef(t){var e=W(),n=L;if(n!==null)return Sh(e,n,t);W(),e=e.memoizedState,n=W();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function ia(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=D.updateQueue,e===null&&(e=ps(),D.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function wh(){return W().memoizedState}function Ti(t,e,n,a){var l=pt();D.flags|=t,l.memoizedState=ia(1|e,{destroy:void 0},n,a===void 0?null:a)}function ys(t,e,n,a){var l=W();a=a===void 0?null:a;var i=l.memoizedState.inst;L!==null&&a!==null&&Pu(a,L.memoizedState.deps)?l.memoizedState=ia(e,i,n,a):(D.flags|=t,l.memoizedState=ia(1|e,i,n,a))}function Af(t,e){Ti(8390656,8,t,e)}function sr(t,e){ys(2048,8,t,e)}function qy(t){D.flags|=4;var e=D.updateQueue;if(e===null)e=ps(),D.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Th(t){var e=W().memoizedState;return qy({ref:e,nextImpl:t}),function(){if((G&2)!==0)throw Error(v(440));return e.impl.apply(void 0,arguments)}}function Eh(t,e){return ys(4,2,t,e)}function Ah(t,e){return ys(4,4,t,e)}function Mh(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function Oh(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,ys(4,4,Mh.bind(null,e,t),n)}function or(){}function Dh(t,e){var n=W();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Pu(e,a[1]))return a[0];return n.memoizedState=[t,e],t}function Ch(t,e){var n=W();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Pu(e,a[1]))return a[0];if(a=t(),gn){_e(!0);try{t()}finally{_e(!1)}}return n.memoizedState=[a,e],a}function ur(t,e,n){if(n===void 0||(ve&1073741824)!==0&&(z&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=pp(),D.lanes|=t,Je|=t,n}function Rh(t,e,n,a){if(Rt(n,e))return n;if(la.current!==null)return t=ur(t,n,a),Rt(t,e)||(et=!0),t;if((ve&42)===0||(ve&1073741824)!==0&&(z&261930)===0)return et=!0,t.memoizedState=n;return t=pp(),D.lanes|=t,Je|=t,e}function zh(t,e,n,a,l){var i=N.p;N.p=i!==0&&8>i?i:8;var s=T.T,o={};T.T=o,cr(t,!1,e,n);try{var u=l(),c=T.S;if(c!==null&&c(o,u),u!==null&&typeof u==="object"&&typeof u.then==="function"){var m=Ny(u,a);tl(t,e,m,Qt(t))}else tl(t,e,a,Qt(t))}catch(g){tl(t,e,{then:function(){},status:"rejected",reason:g},Qt())}finally{N.p=i,s!==null&&o.types!==null&&(s.types=o.types),T.T=s}}function Qy(){}function ru(t,e,n,a){if(t.tag!==5)throw Error(v(476));var l=kh(t).queue;zh(t,l,e,on,n===null?Qy:function(){return _h(t),n(a)})}function kh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:on,baseState:on,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:on},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function _h(t){var e=kh(t);e.next===null&&(e=t.alternate.memoizedState),tl(t,e.next.queue,{},Qt())}function rr(){return ct(gl)}function Gh(){return W().memoizedState}function Nh(){return W().memoizedState}function jy(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Qt();t=fn(n);var a=dn(e,t,n);a!==null&&(xt(a,e,n),$a(a,e,n)),e={cache:Ju()},t.payload=e;return}e=e.return}}function Yy(t,e,n){var a=Qt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},gs(t)?Hh(e,n):(n=Ku(t,e,n,a),n!==null&&(xt(n,t,a),Bh(n,e,a)))}function Uh(t,e,n){var a=Qt();tl(t,e,n,a)}function tl(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(gs(t))Hh(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var s=e.lastRenderedState,o=i(s,n);if(l.hasEagerState=!0,l.eagerState=o,Rt(o,s))return ds(t,e,l,0),q===null&&fs(),!1}catch(u){}finally{}if(n=Ku(t,e,l,a),n!==null)return xt(n,t,a),Bh(n,e,a),!0}return!1}function cr(t,e,n,a){if(a={lane:2,revertLane:br(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gs(t)){if(e)throw Error(v(479))}else e=Ku(t,n,a,2),e!==null&&xt(e,t,2)}function gs(t){var e=t.alternate;return t===D||e!==null&&e===D}function Hh(t,e){In=Yi=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Bh(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}var pl={readContext:ct,use:ms,useCallback:X,useContext:X,useEffect:X,useImperativeHandle:X,useLayoutEffect:X,useInsertionEffect:X,useMemo:X,useReducer:X,useRef:X,useState:X,useDebugValue:X,useDeferredValue:X,useTransition:X,useSyncExternalStore:X,useId:X,useHostTransitionStatus:X,useFormState:X,useActionState:X,useOptimistic:X,useMemoCache:X,useCacheRefresh:X};pl.useEffectEvent=X;var Lh={readContext:ct,use:ms,useCallback:function(t,e){return pt().memoizedState=[t,e===void 0?null:e],t},useContext:ct,useEffect:Af,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Ti(4194308,4,Mh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ti(4194308,4,t,e)},useInsertionEffect:function(t,e){Ti(4,2,t,e)},useMemo:function(t,e){var n=pt();e=e===void 0?null:e;var a=t();if(gn){_e(!0);try{t()}finally{_e(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=pt();if(n!==void 0){var l=n(e);if(gn){_e(!0);try{n(e)}finally{_e(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=Yy.bind(null,D,t),[a.memoizedState,t]},useRef:function(t){var e=pt();return t={current:t},e.memoizedState=t},useState:function(t){t=ou(t);var e=t.queue,n=Uh.bind(null,D,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:or,useDeferredValue:function(t,e){var n=pt();return ur(n,t,e)},useTransition:function(){var t=ou(!1);return t=zh.bind(null,D,t.queue,!0,!1),pt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=D,l=pt();if(_){if(n===void 0)throw Error(v(407));n=n()}else{if(n=e(),q===null)throw Error(v(349));(z&127)!==0||dh(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,Af(ph.bind(null,a,i,t),[t]),a.flags|=2048,ia(9,{destroy:void 0},hh.bind(null,a,i,n,e),null),n},useId:function(){var t=pt(),e=q.identifierPrefix;if(_){var n=It,a=$t;n=(a&~(1<<32-Ct(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Ki++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Uy++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:rr,useFormState:wf,useActionState:wf,useOptimistic:function(t){var e=pt();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=cr.bind(null,D,!0,n),n.dispatch=e,[t,e]},useMemoCache:lr,useCacheRefresh:function(){return pt().memoizedState=jy.bind(null,D)},useEffectEvent:function(t){var e=pt(),n={impl:t};return e.memoizedState=n,function(){if((G&2)!==0)throw Error(v(440));return n.impl.apply(void 0,arguments)}}},fr={readContext:ct,use:ms,useCallback:Dh,useContext:ct,useEffect:sr,useImperativeHandle:Oh,useInsertionEffect:Eh,useLayoutEffect:Ah,useMemo:Ch,useReducer:wi,useRef:wh,useState:function(){return wi(be)},useDebugValue:or,useDeferredValue:function(t,e){var n=W();return Rh(n,L.memoizedState,t,e)},useTransition:function(){var t=wi(be)[0],e=W().memoizedState;return[typeof t==="boolean"?t:Ol(t),e]},useSyncExternalStore:fh,useId:Gh,useHostTransitionStatus:rr,useFormState:Tf,useActionState:Tf,useOptimistic:function(t,e){var n=W();return gh(n,L,t,e)},useMemoCache:lr,useCacheRefresh:Nh};fr.useEffectEvent=Th;var qh={readContext:ct,use:ms,useCallback:Dh,useContext:ct,useEffect:sr,useImperativeHandle:Oh,useInsertionEffect:Eh,useLayoutEffect:Ah,useMemo:Ch,useReducer:go,useRef:wh,useState:function(){return go(be)},useDebugValue:or,useDeferredValue:function(t,e){var n=W();return L===null?ur(n,t,e):Rh(n,L.memoizedState,t,e)},useTransition:function(){var t=go(be)[0],e=W().memoizedState;return[typeof t==="boolean"?t:Ol(t),e]},useSyncExternalStore:fh,useId:Gh,useHostTransitionStatus:rr,useFormState:Ef,useActionState:Ef,useOptimistic:function(t,e){var n=W();if(L!==null)return gh(n,L,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:lr,useCacheRefresh:Nh};qh.useEffectEvent=Th;function vo(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n===null||n===void 0?e:K({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var cu={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=Qt(),l=fn(a);l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=dn(t,l,a),e!==null&&(xt(e,t,a),$a(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=Qt(),l=fn(a);l.tag=1,l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=dn(t,l,a),e!==null&&(xt(e,t,a),$a(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Qt(),a=fn(n);a.tag=2,e!==void 0&&e!==null&&(a.callback=e),e=dn(t,a,n),e!==null&&(xt(e,t,n),$a(e,t,n))}};function Mf(t,e,n,a,l,i,s){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(a,i,s):e.prototype&&e.prototype.isPureReactComponent?!rl(n,a)||!rl(l,i):!0}function Of(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&cu.enqueueReplaceState(e,e.state,null)}function vn(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=K({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function Ky(t){Ui(t)}function Vy(t){console.error(t)}function Xy(t){Ui(t)}function Vi(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Df(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function fu(t,e,n){return n=fn(n),n.tag=3,n.payload={element:null},n.callback=function(){Vi(t,e)},n}function Qh(t){return t=fn(t),t.tag=3,t}function jh(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l==="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){Df(e,n,a)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch==="function"&&(t.callback=function(){Df(e,n,a),typeof l!=="function"&&(qe===null?qe=new Set([this]):qe.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function Zy(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a==="object"&&typeof a.then==="function"){if(e=n.alternate,e!==null&&da(e,n,l,!0),n=zt.current,n!==null){switch(n.tag){case 31:case 13:return qt===null?Fi():n.alternate===null&&Z===0&&(Z=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===qi?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),Co(t,a,l)),!1;case 22:return n.flags|=65536,a===qi?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),Co(t,a,l)),!1}throw Error(v(435,n.tag))}return Co(t,a,l),Fi(),!1}if(_)return e=zt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Io&&(t=Error(v(422),{cause:a}),fl(Bt(t,n)))):(a!==Io&&(e=Error(v(423),{cause:a}),fl(Bt(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=Bt(a,n),l=fu(t.stateNode,a,l),yo(t,l),Z!==4&&(Z=2)),!1;var i=Error(v(520),{cause:a});if(i=Bt(i,n),al===null?al=[i]:al.push(i),Z!==4&&(Z=2),e===null)return!0;a=Bt(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=fu(n.stateNode,a,t),yo(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||i!==null&&typeof i.componentDidCatch==="function"&&(qe===null||!qe.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Qh(l),jh(l,t,n,a),yo(n,l),!1}n=n.return}while(n!==null);return!1}var dr=Error(v(461)),et=!1;function ot(t,e,n,a){e.child=t===null?ih(e,null,n,a):yn(e,t.child,n,a)}function Cf(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var s={};for(var o in a)o!=="ref"&&(s[o]=a[o])}else s=a;if(mn(e),a=tr(t,e,n,s,i,l),o=er(),t!==null&&!et)return nr(t,e,l),xe(t,e,l);return _&&o&&Xu(e),e.flags|=1,ot(t,e,a,l),e.child}function Rf(t,e,n,a,l){if(t===null){var i=n.type;if(typeof i==="function"&&!Vu(i)&&i.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=i,Yh(t,e,i,a,l);return t=xi(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t}if(i=t.child,!hr(t,l)){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:rl,n(s,a)&&t.ref===e.ref)return xe(t,e,l)}return e.flags|=1,t=pe(i,a),t.ref=e.ref,t.return=e,e.child=t}function Yh(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(rl(i,a)&&t.ref===e.ref)if(et=!1,e.pendingProps=a=i,hr(t,l))(t.flags&131072)!==0&&(et=!0);else return e.lanes=t.lanes,xe(t,e,l)}return du(t,e,n,a,l)}function Kh(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){a=e.child=t.child;for(l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return zf(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Si(e,i!==null?i.cachePool:null),i!==null?bf(e,i):iu(),uh(e);else return a=e.lanes=536870912,zf(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Si(e,i.cachePool),bf(e,i),ze(e),e.memoizedState=null):(t!==null&&Si(e,null),iu(),ze(e));return ot(t,e,l,n),e.child}function Ya(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function zf(t,e,n,a,l){var i=Wu();return i=i===null?null:{parent:tt._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&Si(e,null),iu(),uh(e),t!==null&&da(t,e,a,!0),e.childLanes=l,null}function Ei(t,e){return e=Xi({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function kf(t,e,n){return yn(e,t.child,null,n),t=Ei(e,e.pendingProps),t.flags|=2,Et(e),e.memoizedState=null,t}function Jy(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(_){if(a.mode==="hidden")return t=Ei(e,a),e.lanes=536870912,Ya(null,t);if(su(e),(t=Y)?(t=Hp(t,Lt),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ve!==null?{id:$t,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=Id(t),n.return=e,e.child=n,rt=e,Y=null)):t=null,t===null)throw Xe(e);return e.lanes=536870912,null}return Ei(e,a)}var i=t.memoizedState;if(i!==null){var s=i.dehydrated;if(su(e),l)if(e.flags&256)e.flags&=-257,e=kf(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(v(558));else if(et||da(t,e,n,!1),l=(n&t.childLanes)!==0,et||l){if(a=q,a!==null&&(s=Td(a,n),s!==0&&s!==i.retryLane))throw i.retryLane=s,wn(t,s),xt(a,t,s),dr;Fi(),e=kf(t,e,n)}else t=i.treeContext,Y=jt(s.nextSibling),rt=e,_=!0,Le=null,Lt=!1,t!==null&&th(e,t),e=Ei(e,a),e.flags|=4096;return e}return t=pe(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ai(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(v(284));if(t===null||t.ref!==n)e.flags|=4194816}}function du(t,e,n,a,l){if(mn(e),n=tr(t,e,n,a,void 0,l),a=er(),t!==null&&!et)return nr(t,e,l),xe(t,e,l);return _&&a&&Xu(e),e.flags|=1,ot(t,e,n,l),e.child}function _f(t,e,n,a,l,i){if(mn(e),e.updateQueue=null,n=ch(e,a,n,l),rh(t),a=er(),t!==null&&!et)return nr(t,e,i),xe(t,e,i);return _&&a&&Xu(e),e.flags|=1,ot(t,e,n,i),e.child}function Gf(t,e,n,a,l){if(mn(e),e.stateNode===null){var i=Yn,s=n.contextType;typeof s==="object"&&s!==null&&(i=ct(s)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=cu,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},$u(e),s=n.contextType,i.context=typeof s==="object"&&s!==null?ct(s):Yn,i.state=e.memoizedState,s=n.getDerivedStateFromProps,typeof s==="function"&&(vo(e,n,s,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof i.getSnapshotBeforeUpdate==="function"||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(s=i.state,typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&cu.enqueueReplaceState(i,i.state,null),Pa(e,a,i,l),Ia(),i.state=e.memoizedState),typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var o=e.memoizedProps,u=vn(n,o);i.props=u;var c=i.context,m=n.contextType;s=Yn,typeof m==="object"&&m!==null&&(s=ct(m));var g=n.getDerivedStateFromProps;m=typeof g==="function"||typeof i.getSnapshotBeforeUpdate==="function",o=e.pendingProps!==o,m||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(o||c!==s)&&Of(e,i,a,s),De=!1;var d=e.memoizedState;i.state=d,Pa(e,a,i,l),Ia(),c=e.memoizedState,o||d!==c||De?(typeof g==="function"&&(vo(e,n,g,a),c=e.memoizedState),(u=De||Mf(e,n,u,a,d,c,s))?(m||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==="function"&&(e.flags|=4194308)):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=c),i.props=a,i.state=c,i.context=s,a=u):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,au(t,e),s=e.memoizedProps,m=vn(n,s),i.props=m,g=e.pendingProps,d=i.context,c=n.contextType,u=Yn,typeof c==="object"&&c!==null&&(u=ct(c)),o=n.getDerivedStateFromProps,(c=typeof o==="function"||typeof i.getSnapshotBeforeUpdate==="function")||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(s!==g||d!==u)&&Of(e,i,a,u),De=!1,d=e.memoizedState,i.state=d,Pa(e,a,i,l),Ia();var p=e.memoizedState;s!==g||d!==p||De||t!==null&&t.dependencies!==null&&Li(t.dependencies)?(typeof o==="function"&&(vo(e,n,o,a),p=e.memoizedState),(m=De||Mf(e,n,m,a,d,p,u)||t!==null&&t.dependencies!==null&&Li(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!=="function"&&typeof i.componentWillUpdate!=="function"||(typeof i.componentWillUpdate==="function"&&i.componentWillUpdate(a,p,u),typeof i.UNSAFE_componentWillUpdate==="function"&&i.UNSAFE_componentWillUpdate(a,p,u)),typeof i.componentDidUpdate==="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!=="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=p),i.props=a,i.state=p,i.context=u,a=m):(typeof i.componentDidUpdate!=="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||s===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,Ai(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!=="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=yn(e,t.child,null,l),e.child=yn(e,null,n,l)):ot(t,e,n,l),e.memoizedState=i.state,t=e.child):t=xe(t,e,l),t}function Nf(t,e,n,a){return pn(),e.flags|=256,ot(t,e,n,a),e.child}var bo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xo(t){return{baseLanes:t,cachePool:nh()}}function So(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Mt),t}function Vh(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,s;if((s=i)||(s=t!==null&&t.memoizedState===null?!1:(J.current&2)!==0),s&&(l=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,t===null){if(_){if(l?Re(e):ze(e),(t=Y)?(t=Hp(t,Lt),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ve!==null?{id:$t,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=Id(t),n.return=e,e.child=n,rt=e,Y=null)):t=null,t===null)throw Xe(e);return Du(t)?e.lanes=32:e.lanes=536870912,null}var o=a.children;if(a=a.fallback,l)return ze(e),l=e.mode,o=Xi({mode:"hidden",children:o},l),a=un(a,l,n,null),o.return=e,a.return=e,o.sibling=a,e.child=o,a=e.child,a.memoizedState=xo(n),a.childLanes=So(t,s,n),e.memoizedState=bo,Ya(null,a);return Re(e),hu(e,o)}var u=t.memoizedState;if(u!==null&&(o=u.dehydrated,o!==null)){if(i)e.flags&256?(Re(e),e.flags&=-257,e=wo(t,e,n)):e.memoizedState!==null?(ze(e),e.child=t.child,e.flags|=128,e=null):(ze(e),o=a.fallback,l=e.mode,a=Xi({mode:"visible",children:a.children},l),o=un(o,l,n,null),o.flags|=2,a.return=e,o.return=e,a.sibling=o,e.child=a,yn(e,t.child,null,n),a=e.child,a.memoizedState=xo(n),a.childLanes=So(t,s,n),e.memoizedState=bo,e=Ya(null,a));else if(Re(e),Du(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var c=s.dgst;s=c,a=Error(v(419)),a.stack="",a.digest=s,fl({value:a,source:null,stack:null}),e=wo(t,e,n)}else if(et||da(t,e,n,!1),s=(n&t.childLanes)!==0,et||s){if(s=q,s!==null&&(a=Td(s,n),a!==0&&a!==u.retryLane))throw u.retryLane=a,wn(t,a),xt(s,t,a),dr;Ou(o)||Fi(),e=wo(t,e,n)}else Ou(o)?(e.flags|=192,e.child=t.child,e=null):(t=u.treeContext,Y=jt(o.nextSibling),rt=e,_=!0,Le=null,Lt=!1,t!==null&&th(e,t),e=hu(e,a.children),e.flags|=4096);return e}if(l)return ze(e),o=a.fallback,l=e.mode,u=t.child,c=u.sibling,a=pe(u,{mode:"hidden",children:a.children}),a.subtreeFlags=u.subtreeFlags&65011712,c!==null?o=pe(c,o):(o=un(o,l,n,null),o.flags|=2),o.return=e,a.return=e,a.sibling=o,e.child=a,Ya(null,a),a=e.child,o=t.child.memoizedState,o===null?o=xo(n):(l=o.cachePool,l!==null?(u=tt._currentValue,l=l.parent!==u?{parent:u,pool:u}:l):l=nh(),o={baseLanes:o.baseLanes|n,cachePool:l}),a.memoizedState=o,a.childLanes=So(t,s,n),e.memoizedState=bo,Ya(t.child,a);return Re(e),n=t.child,t=n.sibling,n=pe(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(s=e.deletions,s===null?(e.deletions=[t],e.flags|=16):s.push(t)),e.child=n,e.memoizedState=null,n}function hu(t,e){return e=Xi({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Xi(t,e){return t=At(22,t,null,e),t.lanes=0,t}function wo(t,e,n){return yn(e,t.child,null,n),t=hu(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Uf(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),tu(t.return,e,n)}function To(t,e,n,a,l,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=n,s.tailMode=l,s.treeForkCount=i)}function Xh(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var s=J.current,o=(s&2)!==0;if(o?(s=s&1|2,e.flags|=128):s&=1,Q(J,s),ot(t,e,a,n),a=_?cl:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Uf(t,n,e);else if(t.tag===19)Uf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":n=e.child;for(l=null;n!==null;)t=n.alternate,t!==null&&ji(t)===null&&(l=n),n=n.sibling;n=l,n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),To(e,!1,l,n,i,a);break;case"backwards":case"unstable_legacy-backwards":n=null,l=e.child;for(e.child=null;l!==null;){if(t=l.alternate,t!==null&&ji(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}To(e,!0,n,null,i,a);break;case"together":To(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function xe(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Je|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(da(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(v(153));if(e.child!==null){t=e.child,n=pe(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=pe(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function hr(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Li(t)?!0:!1}function Wy(t,e,n){switch(e.tag){case 3:ki(e,e.stateNode.containerInfo),Ce(e,tt,t.memoizedState.cache),pn();break;case 27:case 5:Qo(e);break;case 4:ki(e,e.stateNode.containerInfo);break;case 10:Ce(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,su(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Re(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return Vh(t,e,n);return Re(e),t=xe(t,e,n),t!==null?t.sibling:null}Re(e);break;case 19:var l=(t.flags&128)!==0;if(a=(n&e.childLanes)!==0,a||(da(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return Xh(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Q(J,J.current),a)break;else return null;case 22:return e.lanes=0,Kh(t,e,n,e.pendingProps);case 24:Ce(e,tt,t.memoizedState.cache)}return xe(t,e,n)}function Zh(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)et=!0;else{if(!hr(t,n)&&(e.flags&128)===0)return et=!1,Wy(t,e,n);et=(t.flags&131072)!==0?!0:!1}else et=!1,_&&(e.flags&1048576)!==0&&Pd(e,cl,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=ln(e.elementType),e.type=t,typeof t==="function")Vu(t)?(a=vn(t,a),e.tag=1,e=Gf(null,e,t,a,n)):(e.tag=0,e=du(null,e,t,a,n));else{if(t!==void 0&&t!==null){var l=t.$$typeof;if(l===ku){e.tag=11,e=Cf(null,e,t,a,n);break t}else if(l===_u){e.tag=14,e=Rf(null,e,t,a,n);break t}}throw e=Lo(t)||t,Error(v(306,e,""))}}return e;case 0:return du(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=vn(a,e.pendingProps),Gf(t,e,a,l,n);case 3:t:{if(ki(e,e.stateNode.containerInfo),t===null)throw Error(v(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,au(t,e),Pa(e,a,null,n);var s=e.memoizedState;if(a=s.cache,Ce(e,tt,a),a!==i.cache&&eu(e,[tt],n,!0),Ia(),a=s.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Nf(t,e,a,n);break t}else if(a!==l){l=Bt(Error(v(424)),e),fl(l),e=Nf(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}Y=jt(t.firstChild),rt=e,_=!0,Le=null,Lt=!0,n=ih(e,null,a,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(pn(),a===l){e=xe(t,e,n);break t}ot(t,e,a,n)}e=e.child}return e;case 26:return Ai(t,e),t===null?(n=nd(e.type,null,e.pendingProps,null))?e.memoizedState=n:_||(n=e.type,t=e.pendingProps,a=ts(Be.current).createElement(n),a[ut]=e,a[St]=t,ft(a,n,t),it(a),e.stateNode=a):e.memoizedState=nd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Qo(e),t===null&&_&&(a=e.stateNode=Bp(e.type,e.pendingProps,Be.current),rt=e,Lt=!0,l=Y,Fe(e.type)?(Cu=l,Y=jt(a.firstChild)):Y=l),ot(t,e,e.pendingProps.children,n),Ai(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&_){if(l=a=Y)a=Tg(a,e.type,e.pendingProps,Lt),a!==null?(e.stateNode=a,rt=e,Y=jt(a.firstChild),Lt=!1,l=!0):l=!1;l||Xe(e)}return Qo(e),l=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,a=i.children,Au(l,i)?a=null:s!==null&&Au(l,s)&&(e.flags|=32),e.memoizedState!==null&&(l=tr(t,e,Hy,null,null,n),gl._currentValue=l),Ai(t,e),ot(t,e,a,n),e.child;case 6:if(t===null&&_){if(t=n=Y)n=Eg(n,e.pendingProps,Lt),n!==null?(e.stateNode=n,rt=e,Y=null,t=!0):t=!1;t||Xe(e)}return null;case 13:return Vh(t,e,n);case 4:return ki(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=yn(e,null,a,n):ot(t,e,a,n),e.child;case 11:return Cf(t,e,e.type,e.pendingProps,n);case 7:return ot(t,e,e.pendingProps,n),e.child;case 8:return ot(t,e,e.pendingProps.children,n),e.child;case 12:return ot(t,e,e.pendingProps.children,n),e.child;case 10:return a=e.pendingProps,Ce(e,e.type,a.value),ot(t,e,a.children,n),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,mn(e),l=ct(l),a=a(l),e.flags|=1,ot(t,e,a,n),e.child;case 14:return Rf(t,e,e.type,e.pendingProps,n);case 15:return Yh(t,e,e.type,e.pendingProps,n);case 19:return Xh(t,e,n);case 31:return Jy(t,e,n);case 22:return Kh(t,e,n,e.pendingProps);case 24:return mn(e),a=ct(tt),t===null?(l=Wu(),l===null&&(l=q,i=Ju(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},$u(e),Ce(e,tt,l)):((t.lanes&n)!==0&&(au(t,e),Pa(e,null,null,n),Ia()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ce(e,tt,a)):(a=i.cache,Ce(e,tt,a),a!==l.cache&&eu(e,[tt],n,!0))),ot(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(v(156,e.tag))}function ie(t){t.flags|=4}function Eo(t,e,n,a,l){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(gp())t.flags|=8192;else throw cn=qi,Fu}else t.flags&=-16777217}function Hf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qp(e))if(gp())t.flags|=8192;else throw cn=qi,Fu}function ci(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xd():536870912,t.lanes|=e,sa|=e)}function Na(t,e){if(!_)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function j(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function Fy(t,e,n){var a=e.pendingProps;switch(Zu(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return j(e),null;case 1:return j(e),null;case 3:if(n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),me(tt),ta(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)Rn(e)?ie(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,mo());return j(e),null;case 26:var{type:l,memoizedState:i}=e;return t===null?(ie(e),i!==null?(j(e),Hf(e,i)):(j(e),Eo(e,l,null,a,n))):i?i!==t.memoizedState?(ie(e),j(e),Hf(e,i)):(j(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&ie(e),j(e),Eo(e,l,t,a,n)),null;case 27:if(_i(e),n=Be.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(!a){if(e.stateNode===null)throw Error(v(166));return j(e),null}t=te.current,Rn(e)?df(e,t):(t=Bp(l,a,n),e.stateNode=t,ie(e))}return j(e),null;case 5:if(_i(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(!a){if(e.stateNode===null)throw Error(v(166));return j(e),null}if(i=te.current,Rn(e))df(e,i);else{var s=ts(Be.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=s.createElement("div"),i.innerHTML="<script></script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is==="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is==="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}i[ut]=e,i[St]=a;t:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break t;for(;s.sibling===null;){if(s.return===null||s.return===e)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=i;t:switch(ft(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&ie(e)}}return j(e),Eo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(typeof a!=="string"&&e.stateNode===null)throw Error(v(166));if(t=Be.current,Rn(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=rt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[ut]=e,t=t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Gp(t.nodeValue,n)?!0:!1,t||Xe(e,!0)}else t=ts(t).createTextNode(a),t[ut]=e,e.stateNode=t}return j(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Rn(e),n!==null){if(t===null){if(!a)throw Error(v(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(557));t[ut]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),t=!1}else n=mo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return Et(e),e;return Et(e),null}if((e.flags&128)!==0)throw Error(v(558))}return j(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Rn(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(v(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[ut]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),l=!1}else l=mo(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l){if(e.flags&256)return Et(e),e;return Et(e),null}}if(Et(e),(e.flags&128)!==0)return e.lanes=n,e;return n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),ci(e,e.updateQueue),j(e),null;case 4:return ta(),t===null&&kp(e.stateNode.containerInfo),j(e),null;case 10:return me(e.type),j(e),null;case 19:if(st(J),a=e.memoizedState,a===null)return j(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)Na(a,!1);else{if(Z!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=ji(t),i!==null){e.flags|=128,Na(a,!1),t=i.updateQueue,e.updateQueue=t,ci(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)$d(n,t),n=n.sibling;return Q(J,J.current&1|2),_&&re(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&Ot()>Ji&&(e.flags|=128,l=!0,Na(a,!1),e.lanes=4194304)}else{if(!l)if(t=ji(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,ci(e,t),Na(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!_)return j(e),null}else 2*Ot()-a.renderingStartTime>Ji&&n!==536870912&&(e.flags|=128,l=!0,Na(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null)return t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ot(),t.sibling=null,n=J.current,Q(J,l?n&1|2:n&1),_&&re(e,a.treeForkCount),t;return j(e),null;case 22:case 23:return Et(e),Iu(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(j(e),e.subtreeFlags&6&&(e.flags|=8192)):j(e),n=e.updateQueue,n!==null&&ci(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&st(rn),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),me(tt),j(e),null;case 25:return null;case 30:return null}throw Error(v(156,e.tag))}function $y(t,e){switch(Zu(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return me(tt),ta(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return _i(e),null;case 31:if(e.memoizedState!==null){if(Et(e),e.alternate===null)throw Error(v(340));pn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Et(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(v(340));pn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return st(J),null;case 4:return ta(),null;case 10:return me(e.type),null;case 22:case 23:return Et(e),Iu(),t!==null&&st(rn),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return me(tt),null;case 25:return null;default:return null}}function Jh(t,e){switch(Zu(e),e.tag){case 3:me(tt),ta();break;case 26:case 27:case 5:_i(e);break;case 4:ta();break;case 31:e.memoizedState!==null&&Et(e);break;case 13:Et(e);break;case 19:st(J);break;case 10:me(e.type);break;case 22:case 23:Et(e),Iu(),t!==null&&st(rn);break;case 24:me(tt)}}function Dl(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,s=n.inst;a=i(),s.destroy=a}n=n.next}while(n!==l)}}catch(o){H(e,e.return,o)}}function Ze(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var s=a.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,l=e;var u=n,c=o;try{c()}catch(m){H(l,u,m)}}}a=a.next}while(a!==i)}}catch(m){H(e,e.return,m)}}function Wh(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{oh(e,n)}catch(a){H(t,t.return,a)}}}function Fh(t,e,n){n.props=vn(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){H(t,e,a)}}function el(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof n==="function"?t.refCleanup=n(a):n.current=a}}catch(l){H(t,e,l)}}function Pt(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a==="function")try{a()}catch(l){H(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(l){H(t,e,l)}else n.current=null}function $h(t){var{type:e,memoizedProps:n,stateNode:a}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){H(t,t.return,l)}}function Ao(t,e,n){try{var a=t.stateNode;gg(a,t.type,n,e),a[St]=e}catch(l){H(t,t.return,l)}}function Ih(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Fe(t.type)||t.tag===4}function Mo(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ih(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Fe(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function pu(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=de));else if(a!==4&&(a===27&&Fe(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(pu(t,e,n),t=t.sibling;t!==null;)pu(t,e,n),t=t.sibling}function Zi(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(a!==4&&(a===27&&Fe(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Zi(t,e,n),t=t.sibling;t!==null;)Zi(t,e,n),t=t.sibling}function Ph(t){var{stateNode:e,memoizedProps:n}=t;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ft(e,a,n),e[ut]=t,e[St]=n}catch(i){H(t,t.return,i)}}var ce=!1,P=!1,Oo=!1,Bf=typeof WeakSet==="function"?WeakSet:Set,lt=null;function Iy(t,e){if(t=t.containerInfo,Tu=ls,t=Yd(t),ju(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch(x){n=null;break t}var s=0,o=-1,u=-1,c=0,m=0,g=t,d=null;e:for(;;){for(var p;;){if(g!==n||l!==0&&g.nodeType!==3||(o=s+l),g!==i||a!==0&&g.nodeType!==3||(u=s+a),g.nodeType===3&&(s+=g.nodeValue.length),(p=g.firstChild)===null)break;d=g,g=p}for(;;){if(g===t)break e;if(d===n&&++c===l&&(o=s),d===i&&++m===a&&(u=s),(p=g.nextSibling)!==null)break;g=d,d=g.parentNode}g=p}n=o===-1||u===-1?null:{start:o,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;Eu={focusedElem:t,selectionRange:n},ls=!1;for(lt=e;lt!==null;)if(e=lt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,lt=t;else for(;lt!==null;){switch(e=lt,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)l=t[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,n=e,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var b=vn(n.type,l);t=a.getSnapshotBeforeUpdate(b,i),a.__reactInternalSnapshotBeforeUpdate=t}catch(x){H(n,n.return,x)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Mu(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Mu(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(v(163))}if(t=e.sibling,t!==null){t.return=e.return,lt=t;break}lt=e.return}}function tp(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:oe(t,n),a&4&&Dl(5,n);break;case 1:if(oe(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(s){H(n,n.return,s)}else{var l=vn(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(s){H(n,n.return,s)}}a&64&&Wh(n),a&512&&el(n,n.return);break;case 3:if(oe(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{oh(t,e)}catch(s){H(n,n.return,s)}}break;case 27:e===null&&a&4&&Ph(n);case 26:case 5:oe(t,n),e===null&&a&4&&$h(n),a&512&&el(n,n.return);break;case 12:oe(t,n);break;case 31:oe(t,n),a&4&&ap(t,n);break;case 13:oe(t,n),a&4&&lp(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=og.bind(null,n),Ag(t,n))));break;case 22:if(a=n.memoizedState!==null||ce,!a){e=e!==null&&e.memoizedState!==null||P,l=ce;var i=P;ce=a,(P=e)&&!i?ue(t,n,(n.subtreeFlags&8772)!==0):oe(t,n),ce=l,P=i}break;case 30:break;default:oe(t,n)}}function ep(t){var e=t.alternate;e!==null&&(t.alternate=null,ep(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Uu(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var V=null,vt=!1;function se(t,e,n){for(n=n.child;n!==null;)np(t,e,n),n=n.sibling}function np(t,e,n){if(Dt&&typeof Dt.onCommitFiberUnmount==="function")try{Dt.onCommitFiberUnmount(Sl,n)}catch(i){}switch(n.tag){case 26:P||Pt(n,e),se(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:P||Pt(n,e);var a=V,l=vt;Fe(n.type)&&(V=n.stateNode,vt=!1),se(t,e,n),il(n.stateNode),V=a,vt=l;break;case 5:P||Pt(n,e);case 6:if(a=V,l=vt,V=null,se(t,e,n),V=a,vt=l,V!==null)if(vt)try{(V.nodeType===9?V.body:V.nodeName==="HTML"?V.ownerDocument.body:V).removeChild(n.stateNode)}catch(i){H(n,e,i)}else try{V.removeChild(n.stateNode)}catch(i){H(n,e,i)}break;case 18:V!==null&&(vt?(t=V,$f(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),ca(t)):$f(V,n.stateNode));break;case 4:a=V,l=vt,V=n.stateNode.containerInfo,vt=!0,se(t,e,n),V=a,vt=l;break;case 0:case 11:case 14:case 15:Ze(2,n,e),P||Ze(4,n,e),se(t,e,n);break;case 1:P||(Pt(n,e),a=n.stateNode,typeof a.componentWillUnmount==="function"&&Fh(n,e,a)),se(t,e,n);break;case 21:se(t,e,n);break;case 22:P=(a=P)||n.memoizedState!==null,se(t,e,n),P=a;break;default:se(t,e,n)}}function ap(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ca(t)}catch(n){H(e,e.return,n)}}}function lp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ca(t)}catch(n){H(e,e.return,n)}}function Py(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Bf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Bf),e;default:throw Error(v(435,t.tag))}}function fi(t,e){var n=Py(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=ug.bind(null,t,a);a.then(l,l)}})}function yt(t,e){var n=e.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=t,s=e,o=s;t:for(;o!==null;){switch(o.tag){case 27:if(Fe(o.type)){V=o.stateNode,vt=!1;break t}break;case 5:V=o.stateNode,vt=!1;break t;case 3:case 4:V=o.stateNode.containerInfo,vt=!0;break t}o=o.return}if(V===null)throw Error(v(160));np(i,s,l),V=null,vt=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ip(e,t),e=e.sibling}var Zt=null;function ip(t,e){var n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:yt(e,t),gt(t),a&4&&(Ze(3,t,t.return),Dl(3,t),Ze(5,t,t.return));break;case 1:yt(e,t),gt(t),a&512&&(P||n===null||Pt(n,n.return)),a&64&&ce&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Zt;if(yt(e,t),gt(t),a&512&&(P||n===null||Pt(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null){t:{a=t.type,n=t.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":if(i=l.getElementsByTagName("title")[0],!i||i[El]||i[ut]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"));ft(i,a,n),i[ut]=t,it(i),a=i;break t;case"link":var s=ld("link","href",l).get(a+(n.href||""));if(s){for(var o=0;o<s.length;o++)if(i=s[o],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(o,1);break e}}i=l.createElement(a),ft(i,a,n),l.head.appendChild(i);break;case"meta":if(s=ld("meta","content",l).get(a+(n.content||""))){for(o=0;o<s.length;o++)if(i=s[o],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(o,1);break e}}i=l.createElement(a),ft(i,a,n),l.head.appendChild(i);break;default:throw Error(v(468,a))}i[ut]=t,it(i),a=i}t.stateNode=a}else id(l,t.type,t.stateNode);else t.stateNode=ad(l,a,t.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?id(l,t.type,t.stateNode):ad(l,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ao(t,t.memoizedProps,n.memoizedProps)}break;case 27:yt(e,t),gt(t),a&512&&(P||n===null||Pt(n,n.return)),n!==null&&a&4&&Ao(t,t.memoizedProps,n.memoizedProps);break;case 5:if(yt(e,t),gt(t),a&512&&(P||n===null||Pt(n,n.return)),t.flags&32){l=t.stateNode;try{na(l,"")}catch(b){H(t,t.return,b)}}a&4&&t.stateNode!=null&&(l=t.memoizedProps,Ao(t,l,n!==null?n.memoizedProps:l)),a&1024&&(Oo=!0);break;case 6:if(yt(e,t),gt(t),a&4){if(t.stateNode===null)throw Error(v(162));a=t.memoizedProps,n=t.stateNode;try{n.nodeValue=a}catch(b){H(t,t.return,b)}}break;case 3:if(Di=null,l=Zt,Zt=es(e.containerInfo),yt(e,t),Zt=l,gt(t),a&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(b){H(t,t.return,b)}Oo&&(Oo=!1,sp(t));break;case 4:a=Zt,Zt=es(t.stateNode.containerInfo),yt(e,t),gt(t),Zt=a;break;case 12:yt(e,t),gt(t);break;case 31:yt(e,t),gt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 13:yt(e,t),gt(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(vs=Ot()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 22:l=t.memoizedState!==null;var u=n!==null&&n.memoizedState!==null,c=ce,m=P;if(ce=c||l,P=m||u,yt(e,t),P=m,ce=c,gt(t),a&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(n===null||u||ce||P||sn(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){u=n=e;try{if(i=u.stateNode,l)s=i.style,typeof s.setProperty==="function"?s.setProperty("display","none","important"):s.display="none";else{o=u.stateNode;var g=u.memoizedProps.style,d=g!==void 0&&g!==null&&g.hasOwnProperty("display")?g.display:null;o.style.display=d==null||typeof d==="boolean"?"":(""+d).trim()}}catch(b){H(u,u.return,b)}}}else if(e.tag===6){if(n===null){u=e;try{u.stateNode.nodeValue=l?"":u.memoizedProps}catch(b){H(u,u.return,b)}}}else if(e.tag===18){if(n===null){u=e;try{var p=u.stateNode;l?If(p,!0):If(u.stateNode,!1)}catch(b){H(u,u.return,b)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,fi(t,n))));break;case 19:yt(e,t),gt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 30:break;case 21:break;default:yt(e,t),gt(t)}}function gt(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(Ih(a)){n=a;break}a=a.return}if(n==null)throw Error(v(160));switch(n.tag){case 27:var l=n.stateNode,i=Mo(t);Zi(t,i,l);break;case 5:var s=n.stateNode;n.flags&32&&(na(s,""),n.flags&=-33);var o=Mo(t);Zi(t,o,s);break;case 3:case 4:var u=n.stateNode.containerInfo,c=Mo(t);pu(t,c,u);break;default:throw Error(v(161))}}catch(m){H(t,t.return,m)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function sp(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;sp(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function oe(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)tp(t,e.alternate,e),e=e.sibling}function sn(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ze(4,e,e.return),sn(e);break;case 1:Pt(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&Fh(e,e.return,n),sn(e);break;case 27:il(e.stateNode);case 26:case 5:Pt(e,e.return),sn(e);break;case 22:e.memoizedState===null&&sn(e);break;case 30:sn(e);break;default:sn(e)}t=t.sibling}}function ue(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var a=e.alternate,l=t,i=e,s=i.flags;switch(i.tag){case 0:case 11:case 15:ue(l,i,n),Dl(4,i);break;case 1:if(ue(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount==="function")try{l.componentDidMount()}catch(c){H(a,a.return,c)}if(a=i,l=a.updateQueue,l!==null){var o=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)sh(u[l],o)}catch(c){H(a,a.return,c)}}n&&s&64&&Wh(i),el(i,i.return);break;case 27:Ph(i);case 26:case 5:ue(l,i,n),n&&a===null&&s&4&&$h(i),el(i,i.return);break;case 12:ue(l,i,n);break;case 31:ue(l,i,n),n&&s&4&&ap(l,i);break;case 13:ue(l,i,n),n&&s&4&&lp(l,i);break;case 22:i.memoizedState===null&&ue(l,i,n),el(i,i.return);break;case 30:break;default:ue(l,i,n)}e=e.sibling}}function pr(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Ml(n))}function mr(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ml(t))}function Xt(t,e,n,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)op(t,e,n,a),e=e.sibling}function op(t,e,n,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Xt(t,e,n,a),l&2048&&Dl(9,e);break;case 1:Xt(t,e,n,a);break;case 3:Xt(t,e,n,a),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ml(t)));break;case 12:if(l&2048){Xt(t,e,n,a),t=e.stateNode;try{var i=e.memoizedProps,s=i.id,o=i.onPostCommit;typeof o==="function"&&o(s,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(u){H(e,e.return,u)}}else Xt(t,e,n,a);break;case 31:Xt(t,e,n,a);break;case 13:Xt(t,e,n,a);break;case 23:break;case 22:i=e.stateNode,s=e.alternate,e.memoizedState!==null?i._visibility&2?Xt(t,e,n,a):nl(t,e):i._visibility&2?Xt(t,e,n,a):(i._visibility|=2,kn(t,e,n,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&pr(s,e);break;case 24:Xt(t,e,n,a),l&2048&&mr(e.alternate,e);break;default:Xt(t,e,n,a)}}function kn(t,e,n,a,l){l=l&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var i=t,s=e,o=n,u=a,c=s.flags;switch(s.tag){case 0:case 11:case 15:kn(i,s,o,u,l),Dl(8,s);break;case 23:break;case 22:var m=s.stateNode;s.memoizedState!==null?m._visibility&2?kn(i,s,o,u,l):nl(i,s):(m._visibility|=2,kn(i,s,o,u,l)),l&&c&2048&&pr(s.alternate,s);break;case 24:kn(i,s,o,u,l),l&&c&2048&&mr(s.alternate,s);break;default:kn(i,s,o,u,l)}e=e.sibling}}function nl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:nl(n,a),l&2048&&pr(a.alternate,a);break;case 24:nl(n,a),l&2048&&mr(a.alternate,a);break;default:nl(n,a)}e=e.sibling}}var Ka=8192;function zn(t,e,n){if(t.subtreeFlags&Ka)for(t=t.child;t!==null;)up(t,e,n),t=t.sibling}function up(t,e,n){switch(t.tag){case 26:zn(t,e,n),t.flags&Ka&&t.memoizedState!==null&&Hg(n,Zt,t.memoizedState,t.memoizedProps);break;case 5:zn(t,e,n);break;case 3:case 4:var a=Zt;Zt=es(t.stateNode.containerInfo),zn(t,e,n),Zt=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Ka,Ka=16777216,zn(t,e,n),Ka=a):zn(t,e,n));break;default:zn(t,e,n)}}function rp(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ua(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];lt=a,fp(a,t)}rp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)cp(t),t=t.sibling}function cp(t){switch(t.tag){case 0:case 11:case 15:Ua(t),t.flags&2048&&Ze(9,t,t.return);break;case 3:Ua(t);break;case 12:Ua(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Mi(t)):Ua(t);break;default:Ua(t)}}function Mi(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];lt=a,fp(a,t)}rp(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ze(8,e,e.return),Mi(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Mi(e));break;default:Mi(e)}t=t.sibling}}function fp(t,e){for(;lt!==null;){var n=lt;switch(n.tag){case 0:case 11:case 15:Ze(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ml(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,lt=a;else t:for(n=t;lt!==null;){a=lt;var l=a.sibling,i=a.return;if(ep(a),a===n){lt=null;break t}if(l!==null){l.return=i,lt=l;break t}lt=i}}}var tg={getCacheForType:function(t){var e=ct(tt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ct(tt).controller.signal}},eg=typeof WeakMap==="function"?WeakMap:Map,G=0,q=null,R=null,z=0,U=0,Tt=null,Ne=!1,pa=!1,yr=!1,Se=0,Z=0,Je=0,hn=0,gr=0,Mt=0,sa=0,al=null,bt=null,mu=!1,vs=0,dp=0,Ji=1/0,Wi=null,qe=null,at=0,Qe=null,oa=null,ye=0,yu=0,gu=null,hp=null,ll=0,vu=null;function Qt(){return(G&2)!==0&&z!==0?z&-z:T.T!==null?br():Ad()}function pp(){if(Mt===0)if((z&536870912)===0||_){var t=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),Mt=t}else Mt=536870912;return t=zt.current,t!==null&&(t.flags|=32),Mt}function xt(t,e,n){if(t===q&&(U===2||U===9)||t.cancelPendingCommit!==null)ua(t,0),Ue(t,z,Mt,!1);if(os(t,n),(G&2)===0||t!==q)t===q&&((G&2)===0&&(hn|=n),Z===4&&Ue(t,z,Mt,!1)),we(t)}function mp(t,e,n){if((G&6)!==0)throw Error(v(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||wl(t,e),l=a?lg(t,e):Do(t,e,!0),i=a;do{if(l===0){pa&&!a&&Ue(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!ng(n)){l=Do(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var s=0;else s=t.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;t:{var o=t;l=al;var u=o.current.memoizedState.isDehydrated;if(u&&(ua(o,s).flags|=256),s=Do(o,s,!1),s!==2){if(yr&&!u){o.errorRecoveryDisabledLanes|=i,hn|=i,l=4;break t}i=bt,bt=l,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}l=s}if(i=!1,l!==2)continue}}if(l===1){ua(t,0),Ue(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(v(345));case 4:if((e&4194048)!==e)break;case 6:Ue(a,e,Mt,!Ne);break t;case 2:bt=null;break;case 3:case 5:break;default:throw Error(v(329))}if((e&62914560)===e&&(l=vs+300-Ot(),10<l)){if(Ue(a,e,Mt,!Ne),ss(a,0,!0)!==0)break t;ye=e,a.timeoutHandle=Up(Lf.bind(null,a,n,bt,Wi,mu,e,Mt,hn,sa,Ne,i,"Throttled",-0,0),l);break t}Lf(a,n,bt,Wi,mu,e,Mt,hn,sa,Ne,i,null,-0,0)}}break}while(1);we(t)}function Lf(t,e,n,a,l,i,s,o,u,c,m,g,d,p){if(t.timeoutHandle=-1,g=e.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:de},up(e,i,g);var b=(i&62914560)===i?vs-Ot():(i&4194048)===i?dp-Ot():0;if(b=Bg(g,b),b!==null){ye=i,t.cancelPendingCommit=b(Qf.bind(null,t,e,i,n,a,l,s,o,u,m,g,null,d,p)),Ue(t,i,s,!c);return}}Qf(t,e,i,n,a,l,s,o,u)}function ng(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!Rt(i(),l))return!1}catch(s){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ue(t,e,n,a){e&=~gr,e&=~hn,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-Ct(l),s=1<<i;a[i]=-1,l&=~s}n!==0&&Sd(t,n,e)}function bs(){return(G&6)===0?(Cl(0,!1),!1):!0}function vr(){if(R!==null){if(U===0)var t=R.return;else t=R,he=Tn=null,ar(t),$n=null,dl=0,t=R;for(;t!==null;)Jh(t.alternate,t),t=t.return;R=null}}function ua(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,xg(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ye=0,vr(),q=t,R=n=pe(t.current,null),z=e,U=0,Tt=null,Ne=!1,pa=wl(t,e),yr=!1,sa=Mt=gr=hn=Je=Z=0,bt=al=null,mu=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-Ct(a),i=1<<l;e|=t[l],a&=~i}return Se=e,fs(),n}function yp(t,e){D=null,T.H=pl,e===ha||e===hs?(e=gf(),U=3):e===Fu?(e=gf(),U=4):U=e===dr?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,Tt=e,R===null&&(Z=1,Vi(t,Bt(e,t.current)))}function gp(){var t=zt.current;return t===null?!0:(z&4194048)===z?qt===null?!0:!1:(z&62914560)===z||(z&536870912)!==0?t===qt:!1}function vp(){var t=T.H;return T.H=pl,t===null?pl:t}function bp(){var t=T.A;return T.A=tg,t}function Fi(){Z=4,Ne||(z&4194048)!==z&&zt.current!==null||(pa=!0),(Je&134217727)===0&&(hn&134217727)===0||q===null||Ue(q,z,Mt,!1)}function Do(t,e,n){var a=G;G|=2;var l=vp(),i=bp();if(q!==t||z!==e)Wi=null,ua(t,e);e=!1;var s=Z;t:do try{if(U!==0&&R!==null){var o=R,u=Tt;switch(U){case 8:vr(),s=6;break t;case 3:case 2:case 9:case 6:zt.current===null&&(e=!0);var c=U;if(U=0,Tt=null,Xn(t,o,u,c),n&&pa){s=0;break t}break;default:c=U,U=0,Tt=null,Xn(t,o,u,c)}}ag(),s=Z;break}catch(m){yp(t,m)}while(1);return e&&t.shellSuspendCounter++,he=Tn=null,G=a,T.H=l,T.A=i,R===null&&(q=null,z=0,fs()),s}function ag(){for(;R!==null;)xp(R)}function lg(t,e){var n=G;G|=2;var a=vp(),l=bp();q!==t||z!==e?(Wi=null,Ji=Ot()+500,ua(t,e)):pa=wl(t,e);t:do try{if(U!==0&&R!==null){e=R;var i=Tt;e:switch(U){case 1:U=0,Tt=null,Xn(t,e,i,1);break;case 2:case 9:if(yf(i)){U=0,Tt=null,qf(e);break}e=function(){U!==2&&U!==9||q!==t||(U=7),we(t)},i.then(e,e);break t;case 3:U=7;break t;case 4:U=5;break t;case 7:yf(i)?(U=0,Tt=null,qf(e)):(U=0,Tt=null,Xn(t,e,i,7));break;case 5:var s=null;switch(R.tag){case 26:s=R.memoizedState;case 5:case 27:var o=R;if(s?Qp(s):o.stateNode.complete){U=0,Tt=null;var u=o.sibling;if(u!==null)R=u;else{var c=o.return;c!==null?(R=c,xs(c)):R=null}break e}}U=0,Tt=null,Xn(t,e,i,5);break;case 6:U=0,Tt=null,Xn(t,e,i,6);break;case 8:vr(),Z=6;break t;default:throw Error(v(462))}}ig();break}catch(m){yp(t,m)}while(1);if(he=Tn=null,T.H=a,T.A=l,G=n,R!==null)return 0;return q=null,z=0,fs(),Z}function ig(){for(;R!==null&&!A0();)xp(R)}function xp(t){var e=Zh(t.alternate,t,Se);t.memoizedProps=t.pendingProps,e===null?xs(t):R=e}function qf(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=_f(n,e,e.pendingProps,e.type,void 0,z);break;case 11:e=_f(n,e,e.pendingProps,e.type.render,e.ref,z);break;case 5:ar(e);default:Jh(n,e),e=R=$d(e,Se),e=Zh(n,e,Se)}t.memoizedProps=t.pendingProps,e===null?xs(t):R=e}function Xn(t,e,n,a){he=Tn=null,ar(e),$n=null,dl=0;var l=e.return;try{if(Zy(t,l,e,n,z)){Z=1,Vi(t,Bt(n,t.current)),R=null;return}}catch(i){if(l!==null)throw R=l,i;Z=1,Vi(t,Bt(n,t.current)),R=null;return}if(e.flags&32768){if(_||a===1)t=!0;else if(pa||(z&536870912)!==0)t=!1;else if(Ne=t=!0,a===2||a===9||a===3||a===6)a=zt.current,a!==null&&a.tag===13&&(a.flags|=16384);Sp(e,t)}else xs(e)}function xs(t){var e=t;do{if((e.flags&32768)!==0){Sp(e,Ne);return}t=e.return;var n=Fy(e.alternate,e,Se);if(n!==null){R=n;return}if(e=e.sibling,e!==null){R=e;return}R=e=t}while(e!==null);Z===0&&(Z=5)}function Sp(t,e){do{var n=$y(t.alternate,t);if(n!==null){n.flags&=32767,R=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){R=t;return}R=t=n}while(t!==null);Z=6,R=null}function Qf(t,e,n,a,l,i,s,o,u){t.cancelPendingCommit=null;do Ss();while(at!==0);if((G&6)!==0)throw Error(v(327));if(e!==null){if(e===t.current)throw Error(v(177));if(i=e.lanes|e.childLanes,i|=Yu,N0(t,n,i,s,o,u),t===q&&(R=q=null,z=0),oa=e,Qe=t,ye=n,yu=i,gu=l,hp=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,rg(Gi,function(){return Mp(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=T.T,T.T=null,l=N.p,N.p=2,s=G,G|=4;try{Iy(t,e,n)}finally{G=s,N.p=l,T.T=a}}at=1,wp(),Tp(),Ep()}}function wp(){if(at===1){at=0;var t=Qe,e=oa,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=T.T,T.T=null;var a=N.p;N.p=2;var l=G;G|=4;try{ip(e,t);var i=Eu,s=Yd(t.containerInfo),{focusedElem:o,selectionRange:u}=i;if(s!==o&&o&&o.ownerDocument&&jd(o.ownerDocument.documentElement,o)){if(u!==null&&ju(o)){var{start:c,end:m}=u;if(m===void 0&&(m=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(m,o.value.length);else{var g=o.ownerDocument||document,d=g&&g.defaultView||window;if(d.getSelection){var p=d.getSelection(),b=o.textContent.length,x=Math.min(u.start,b),M=u.end===void 0?x:Math.min(u.end,b);!p.extend&&x>M&&(s=M,M=x,x=s);var f=rf(o,x),r=rf(o,M);if(f&&r&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==r.node||p.focusOffset!==r.offset)){var h=g.createRange();h.setStart(f.node,f.offset),p.removeAllRanges(),x>M?(p.addRange(h),p.extend(r.node,r.offset)):(h.setEnd(r.node,r.offset),p.addRange(h))}}}}g=[];for(p=o;p=p.parentNode;)p.nodeType===1&&g.push({element:p,left:p.scrollLeft,top:p.scrollTop});typeof o.focus==="function"&&o.focus();for(o=0;o<g.length;o++){var y=g[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ls=!!Tu,Eu=Tu=null}finally{G=l,N.p=a,T.T=n}}t.current=e,at=2}}function Tp(){if(at===2){at=0;var t=Qe,e=oa,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=T.T,T.T=null;var a=N.p;N.p=2;var l=G;G|=4;try{tp(t,e.alternate,e)}finally{G=l,N.p=a,T.T=n}}at=3}}function Ep(){if(at===4||at===3){at=0,M0();var t=Qe,e=oa,n=ye,a=hp;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?at=5:(at=0,oa=Qe=null,Ap(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(qe=null),Nu(n),e=e.stateNode,Dt&&typeof Dt.onCommitFiberRoot==="function")try{Dt.onCommitFiberRoot(Sl,e,void 0,(e.current.flags&128)===128)}catch(u){}if(a!==null){e=T.T,l=N.p,N.p=2,T.T=null;try{for(var i=t.onRecoverableError,s=0;s<a.length;s++){var o=a[s];i(o.value,{componentStack:o.stack})}}finally{T.T=e,N.p=l}}(ye&3)!==0&&Ss(),we(t),l=t.pendingLanes,(n&261930)!==0&&(l&42)!==0?t===vu?ll++:(ll=0,vu=t):ll=0,Cl(0,!1)}}function Ap(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ml(e)))}function Ss(){return wp(),Tp(),Ep(),Mp()}function Mp(){if(at!==5)return!1;var t=Qe,e=yu;yu=0;var n=Nu(ye),a=T.T,l=N.p;try{N.p=32>n?32:n,T.T=null,n=gu,gu=null;var i=Qe,s=ye;if(at=0,oa=Qe=null,ye=0,(G&6)!==0)throw Error(v(331));var o=G;if(G|=4,cp(i.current),op(i,i.current,s,n),G=o,Cl(0,!1),Dt&&typeof Dt.onPostCommitFiberRoot==="function")try{Dt.onPostCommitFiberRoot(Sl,i)}catch(u){}return!0}finally{N.p=l,T.T=a,Ap(t,e)}}function jf(t,e,n){e=Bt(n,e),e=fu(t.stateNode,e,2),t=dn(t,e,2),t!==null&&(os(t,2),we(t))}function H(t,e,n){if(t.tag===3)jf(t,t,n);else for(;e!==null;){if(e.tag===3){jf(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof a.componentDidCatch==="function"&&(qe===null||!qe.has(a))){t=Bt(n,t),n=Qh(2),a=dn(e,n,2),a!==null&&(jh(n,a,e,t),os(a,2),we(a));break}}e=e.return}}function Co(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new eg;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(yr=!0,l.add(n),t=sg.bind(null,t,e,n),e.then(t,t))}function sg(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,q===t&&(z&n)===n&&(Z===4||Z===3&&(z&62914560)===z&&300>Ot()-vs?(G&2)===0&&ua(t,0):gr|=n,sa===z&&(sa=0)),we(t)}function Op(t,e){e===0&&(e=xd()),t=wn(t,e),t!==null&&(os(t,e),we(t))}function og(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Op(t,n)}function ug(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:a,memoizedState:l}=t;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(v(314))}a!==null&&a.delete(e),Op(t,n)}function rg(t,e){return Gu(t,e)}var $i=null,_n=null,bu=!1,Ii=!1,Ro=!1,He=0;function we(t){t!==_n&&t.next===null&&(_n===null?$i=_n=t:_n=_n.next=t),Ii=!0,bu||(bu=!0,fg())}function Cl(t,e){if(!Ro&&Ii){Ro=!0;do{var n=!1;for(var a=$i;a!==null;){if(!e)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var s=a.suspendedLanes,o=a.pingedLanes;i=(1<<31-Ct(42|t)+1)-1,i&=l&~(s&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Yf(a,i))}else i=z,i=ss(a,a===q?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||wl(a,i)||(n=!0,Yf(a,i));a=a.next}}while(n);Ro=!1}}function cg(){Dp()}function Dp(){Ii=bu=!1;var t=0;He!==0&&bg()&&(t=He);for(var e=Ot(),n=null,a=$i;a!==null;){var l=a.next,i=Cp(a,e);if(i===0)a.next=null,n===null?$i=l:n.next=l,l===null&&(_n=n);else if(n=a,t!==0||(i&3)!==0)Ii=!0;a=l}at!==0&&at!==5||Cl(t,!1),He!==0&&(He=0)}function Cp(t,e){for(var{suspendedLanes:n,pingedLanes:a,expirationTimes:l}=t,i=t.pendingLanes&-62914561;0<i;){var s=31-Ct(i),o=1<<s,u=l[s];if(u===-1){if((o&n)===0||(o&a)!==0)l[s]=G0(o,e)}else u<=e&&(t.expiredLanes|=o);i&=~o}if(e=q,n=z,n=ss(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(U===2||U===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&io(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||wl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&io(a),Nu(n)){case 2:case 8:n=vd;break;case 32:n=Gi;break;case 268435456:n=bd;break;default:n=Gi}return a=Rp.bind(null,t),n=Gu(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&io(a),t.callbackPriority=2,t.callbackNode=null,2}function Rp(t,e){if(at!==0&&at!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Ss()&&t.callbackNode!==n)return null;var a=z;if(a=ss(t,t===q?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0)return null;return mp(t,a,e),Cp(t,Ot()),t.callbackNode!=null&&t.callbackNode===n?Rp.bind(null,t):null}function Yf(t,e){if(Ss())return null;mp(t,e,!0)}function fg(){Sg(function(){(G&6)!==0?Gu(gd,cg):Dp()})}function br(){if(He===0){var t=aa;t===0&&(t=ni,ni<<=1,(ni&261888)===0&&(ni=256)),He=t}return He}function Kf(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:yi(""+t)}function Vf(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function dg(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=Kf((l[St]||null).action),s=a.submitter;s&&(e=(e=s[St]||null)?Kf(e.formAction):s.getAttribute("formAction"),e!==null&&(i=e,s=null));var o=new us("action","action",null,a,l);t.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(He!==0){var u=s?Vf(l,s):new FormData(l);ru(n,{pending:!0,data:u,method:l.method,action:i},null,u)}}else typeof i==="function"&&(o.preventDefault(),u=s?Vf(l,s):new FormData(l),ru(n,{pending:!0,data:u,method:l.method,action:i},i,u))},currentTarget:l}]})}}for(Va=0;Va<$o.length;Va++)Xa=$o[Va],xu=Xa.toLowerCase(),Su=Xa[0].toUpperCase()+Xa.slice(1),Jt(xu,"on"+Su);var Xa,xu,Su,Va;Jt(Vd,"onAnimationEnd");Jt(Xd,"onAnimationIteration");Jt(Zd,"onAnimationStart");Jt("dblclick","onDoubleClick");Jt("focusin","onFocus");Jt("focusout","onBlur");Jt(Oy,"onTransitionRun");Jt(Dy,"onTransitionStart");Jt(Cy,"onTransitionCancel");Jt(Jd,"onTransitionEnd");ea("onMouseEnter",["mouseout","mouseover"]);ea("onMouseLeave",["mouseout","mouseover"]);ea("onPointerEnter",["pointerout","pointerover"]);ea("onPointerLeave",["pointerout","pointerover"]);bn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bn("onBeforeInput",["compositionend","keypress","textInput","paste"]);bn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ml));function zp(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var s=a.length-1;0<=s;s--){var o=a[s],u=o.instance,c=o.currentTarget;if(o=o.listener,u!==i&&l.isPropagationStopped())break t;i=o,l.currentTarget=c;try{i(l)}catch(m){Ui(m)}l.currentTarget=null,i=u}else for(s=0;s<a.length;s++){if(o=a[s],u=o.instance,c=o.currentTarget,o=o.listener,u!==i&&l.isPropagationStopped())break t;i=o,l.currentTarget=c;try{i(l)}catch(m){Ui(m)}l.currentTarget=null,i=u}}}}function C(t,e){var n=e[Yo];n===void 0&&(n=e[Yo]=new Set);var a=t+"__bubble";n.has(a)||(_p(e,t,2,!1),n.add(a))}function zo(t,e,n){var a=0;e&&(a|=4),_p(n,t,a,e)}var di="_reactListening"+Math.random().toString(36).slice(2);function kp(t){if(!t[di]){t[di]=!0,Md.forEach(function(n){n!=="selectionchange"&&(hg.has(n)||zo(n,!1,t),zo(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[di]||(e[di]=!0,zo("selectionchange",!1,e))}}function _p(t,e,n,a){switch(Kp(e)){case 2:var l=Yg;break;case 8:l=Kg;break;default:l=Tr}n=l.bind(null,e,n,t),l=void 0,!Jo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function ko(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var o=a.stateNode.containerInfo;if(o===l)break;if(s===4)for(s=a.return;s!==null;){var u=s.tag;if((u===3||u===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;o!==null;){if(s=Hn(o),s===null)return;if(u=s.tag,u===5||u===6||u===26||u===27){a=i=s;continue t}o=o.parentNode}}a=a.return}Gd(function(){var c=i,m=Bu(n),g=[];t:{var d=Wd.get(t);if(d!==void 0){var p=us,b=t;switch(t){case"keypress":if(vi(n)===0)break t;case"keydown":case"keyup":p=iy;break;case"focusin":b="focus",p=co;break;case"focusout":b="blur",p=co;break;case"beforeblur":case"afterblur":p=co;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Pc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Z0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=uy;break;case Vd:case Xd:case Zd:p=F0;break;case Jd:p=cy;break;case"scroll":case"scrollend":p=V0;break;case"wheel":p=dy;break;case"copy":case"cut":case"paste":p=I0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=ef;break;case"toggle":case"beforetoggle":p=py}var x=(e&4)!==0,M=!x&&(t==="scroll"||t==="scrollend"),f=x?d!==null?d+"Capture":null:d;x=[];for(var r=c,h;r!==null;){var y=r;if(h=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||h===null||f===null||(y=ol(r,f),y!=null&&x.push(yl(r,y,h))),M)break;r=r.return}0<x.length&&(d=new p(d,b,null,n,m),g.push({event:d,listeners:x}))}}if((e&7)===0){t:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Zo&&(b=n.relatedTarget||n.fromElement)&&(Hn(b)||b[Tl]))break t;if(p||d){if(d=m.window===m?m:(d=m.ownerDocument)?d.defaultView||d.parentWindow:window,p){if(b=n.relatedTarget||n.toElement,p=c,b=b?Hn(b):null,b!==null&&(M=xl(b),x=b.tag,b!==M||x!==5&&x!==27&&x!==6))b=null}else p=null,b=c;if(p!==b){if(x=Pc,y="onMouseLeave",f="onMouseEnter",r="mouse",t==="pointerout"||t==="pointerover")x=ef,y="onPointerLeave",f="onPointerEnter",r="pointer";if(M=p==null?d:qa(p),h=b==null?d:qa(b),d=new x(y,r+"leave",p,n,m),d.target=M,d.relatedTarget=h,y=null,Hn(m)===c&&(x=new x(f,r+"enter",b,n,m),x.target=h,x.relatedTarget=M,y=x),M=y,p&&b)e:{x=pg,f=p,r=b,h=0;for(y=f;y;y=x(y))h++;y=0;for(var w=r;w;w=x(w))y++;for(;0<h-y;)f=x(f),h--;for(;0<y-h;)r=x(r),y--;for(;h--;){if(f===r||r!==null&&f===r.alternate){x=f;break e}f=x(f),r=x(r)}x=null}else x=null;p!==null&&Xf(g,d,p,x,!1),b!==null&&M!==null&&Xf(g,M,b,x,!0)}}}t:{if(d=c?qa(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=sf;else if(lf(d))if(qd)E=Ey;else{E=wy;var S=Sy}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&Hu(c.elementType)&&(E=sf):E=Ty;if(E&&(E=E(t,c))){Ld(g,E,n,m);break t}S&&S(t,d,c),t==="focusout"&&c&&d.type==="number"&&c.memoizedProps.value!=null&&Xo(d,"number",d.value)}switch(S=c?qa(c):window,t){case"focusin":if(lf(S)||S.contentEditable==="true")qn=S,Wo=c,Wa=null;break;case"focusout":Wa=Wo=qn=null;break;case"mousedown":Fo=!0;break;case"contextmenu":case"mouseup":case"dragend":Fo=!1,cf(g,n,m);break;case"selectionchange":if(My)break;case"keydown":case"keyup":cf(g,n,m)}var A;if(Qu)t:{switch(t){case"compositionstart":var O="onCompositionStart";break t;case"compositionend":O="onCompositionEnd";break t;case"compositionupdate":O="onCompositionUpdate";break t}O=void 0}else Ln?Hd(t,n)&&(O="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(O="onCompositionStart");if(O&&(Ud&&n.locale!=="ko"&&(Ln||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ln&&(A=Nd()):(Ge=m,Lu=("value"in Ge)?Ge.value:Ge.textContent,Ln=!0)),S=Pi(c,O),0<S.length&&(O=new tf(O,t,null,n,m),g.push({event:O,listeners:S}),A?O.data=A:(A=Bd(n),A!==null&&(O.data=A)))),A=yy?gy(t,n):vy(t,n))O=Pi(c,"onBeforeInput"),0<O.length&&(S=new tf("onBeforeInput","beforeinput",null,n,m),g.push({event:S,listeners:O}),S.data=A);dg(g,t,c,n,m)}zp(g,e)})}function yl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Pi(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=ol(t,n),l!=null&&a.unshift(yl(t,l,i)),l=ol(t,e),l!=null&&a.push(yl(t,l,i))),t.tag===3)return a;t=t.return}return[]}function pg(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Xf(t,e,n,a,l){for(var i=e._reactName,s=[];n!==null&&n!==a;){var o=n,u=o.alternate,c=o.stateNode;if(o=o.tag,u!==null&&u===a)break;o!==5&&o!==26&&o!==27||c===null||(u=c,l?(c=ol(n,i),c!=null&&s.unshift(yl(n,c,u))):l||(c=ol(n,i),c!=null&&s.push(yl(n,c,u)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var mg=/\r\n?/g,yg=/\u0000|\uFFFD/g;function Zf(t){return(typeof t==="string"?t:""+t).replace(mg,`
`).replace(yg,"")}function Gp(t,e){return e=Zf(e),Zf(t)===e?!0:!1}function B(t,e,n,a,l,i){switch(n){case"children":typeof a==="string"?e==="body"||e==="textarea"&&a===""||na(t,a):(typeof a==="number"||typeof a==="bigint")&&e!=="body"&&na(t,""+a);break;case"className":ii(t,"class",a);break;case"tabIndex":ii(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ii(t,n,a);break;case"style":_d(t,a,i);break;case"data":if(e!=="object"){ii(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a==="function"||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=yi(""+a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i==="function"&&(n==="formAction"?(e!=="input"&&B(t,e,"name",l.name,l,null),B(t,e,"formEncType",l.formEncType,l,null),B(t,e,"formMethod",l.formMethod,l,null),B(t,e,"formTarget",l.formTarget,l,null)):(B(t,e,"encType",l.encType,l,null),B(t,e,"method",l.method,l,null),B(t,e,"target",l.target,l,null)));if(a==null||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=yi(""+a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=de);break;case"onScroll":a!=null&&C("scroll",t);break;case"onScrollEnd":a!=null&&C("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(v(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(v(60));t.innerHTML=n}}break;case"multiple":t.multiple=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"muted":t.muted=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a==="function"||typeof a==="boolean"||typeof a==="symbol"){t.removeAttribute("xlink:href");break}n=yi(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""+a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a==="function"||typeof a==="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":C("beforetoggle",t),C("toggle",t),mi(t,"popover",a);break;case"xlinkActuate":le(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":le(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":le(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":le(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":le(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":le(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":le(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":le(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":le(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":mi(t,"is",a);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Y0.get(n)||n,mi(t,n,a)}}function wu(t,e,n,a,l,i){switch(n){case"style":_d(t,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(v(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(v(60));t.innerHTML=n}}break;case"children":typeof a==="string"?na(t,a):(typeof a==="number"||typeof a==="bigint")&&na(t,""+a);break;case"onScroll":a!=null&&C("scroll",t);break;case"onScrollEnd":a!=null&&C("scrollend",t);break;case"onClick":a!=null&&(t.onclick=de);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Od.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),e=n.slice(2,l?n.length-7:void 0),i=t[St]||null,i=i!=null?i[n]:null,typeof i==="function"&&t.removeEventListener(e,i,l),typeof a==="function")){typeof i!=="function"&&i!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,a,l);break t}n in t?t[n]=a:a===!0?t.setAttribute(n,""):mi(t,n,a)}}}function ft(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":C("error",t),C("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var s=n[i];if(s!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(v(137,e));default:B(t,e,i,s,n,null)}}l&&B(t,e,"srcSet",n.srcSet,n,null),a&&B(t,e,"src",n.src,n,null);return;case"input":C("invalid",t);var o=i=s=l=null,u=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var m=n[a];if(m!=null)switch(a){case"name":l=m;break;case"type":s=m;break;case"checked":u=m;break;case"defaultChecked":c=m;break;case"value":i=m;break;case"defaultValue":o=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(v(137,e));break;default:B(t,e,a,m,n,null)}}Rd(t,i,o,u,c,s,l,!1);return;case"select":C("invalid",t),a=s=i=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":i=o;break;case"defaultValue":s=o;break;case"multiple":a=o;default:B(t,e,l,o,n,null)}e=i,n=s,t.multiple=!!a,e!=null?Jn(t,!!a,e,!1):n!=null&&Jn(t,!!a,n,!0);return;case"textarea":C("invalid",t),i=l=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":l=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(v(91));break;default:B(t,e,s,o,n,null)}kd(t,a,l,i);return;case"option":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"selected":t.selected=a&&typeof a!=="function"&&typeof a!=="symbol";break;default:B(t,e,u,a,n,null)}return;case"dialog":C("beforetoggle",t),C("toggle",t),C("cancel",t),C("close",t);break;case"iframe":case"object":C("load",t);break;case"video":case"audio":for(a=0;a<ml.length;a++)C(ml[a],t);break;case"image":C("error",t),C("load",t);break;case"details":C("toggle",t);break;case"embed":case"source":case"link":C("error",t),C("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(v(137,e));default:B(t,e,c,a,n,null)}return;default:if(Hu(e)){for(m in n)n.hasOwnProperty(m)&&(a=n[m],a!==void 0&&wu(t,e,m,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&B(t,e,o,a,n,null))}function gg(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,s=null,o=null,u=null,c=null,m=null;for(p in n){var g=n[p];if(n.hasOwnProperty(p)&&g!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":u=g;default:a.hasOwnProperty(p)||B(t,e,p,null,a,g)}}for(var d in a){var p=a[d];if(g=n[d],a.hasOwnProperty(d)&&(p!=null||g!=null))switch(d){case"type":i=p;break;case"name":l=p;break;case"checked":c=p;break;case"defaultChecked":m=p;break;case"value":s=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(v(137,e));break;default:p!==g&&B(t,e,d,p,a,g)}}Vo(t,s,o,u,c,m,i,l);return;case"select":p=s=o=d=null;for(i in n)if(u=n[i],n.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":p=u;default:a.hasOwnProperty(i)||B(t,e,i,null,a,u)}for(l in a)if(i=a[l],u=n[l],a.hasOwnProperty(l)&&(i!=null||u!=null))switch(l){case"value":d=i;break;case"defaultValue":o=i;break;case"multiple":s=i;default:i!==u&&B(t,e,l,i,a,u)}e=o,n=s,a=p,d!=null?Jn(t,!!n,d,!1):!!a!==!!n&&(e!=null?Jn(t,!!n,e,!0):Jn(t,!!n,n?[]:"",!1));return;case"textarea":p=d=null;for(o in n)if(l=n[o],n.hasOwnProperty(o)&&l!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:B(t,e,o,null,a,l)}for(s in a)if(l=a[s],i=n[s],a.hasOwnProperty(s)&&(l!=null||i!=null))switch(s){case"value":d=l;break;case"defaultValue":p=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(v(91));break;default:l!==i&&B(t,e,s,l,a,i)}zd(t,d,p);return;case"option":for(var b in n)if(d=n[b],n.hasOwnProperty(b)&&d!=null&&!a.hasOwnProperty(b))switch(b){case"selected":t.selected=!1;break;default:B(t,e,b,null,a,d)}for(u in a)if(d=a[u],p=n[u],a.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"selected":t.selected=d&&typeof d!=="function"&&typeof d!=="symbol";break;default:B(t,e,u,d,a,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x)&&B(t,e,x,null,a,d);for(c in a)if(d=a[c],p=n[c],a.hasOwnProperty(c)&&d!==p&&(d!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(v(137,e));break;default:B(t,e,c,d,a,p)}return;default:if(Hu(e)){for(var M in n)d=n[M],n.hasOwnProperty(M)&&d!==void 0&&!a.hasOwnProperty(M)&&wu(t,e,M,void 0,a,d);for(m in a)d=a[m],p=n[m],!a.hasOwnProperty(m)||d===p||d===void 0&&p===void 0||wu(t,e,m,d,a,p);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&B(t,e,f,null,a,d);for(g in a)d=a[g],p=n[g],!a.hasOwnProperty(g)||d===p||d==null&&p==null||B(t,e,g,d,a,p)}function Jf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vg(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],{transferSize:i,initiatorType:s,duration:o}=l;if(i&&o&&Jf(s)){s=0,o=l.responseEnd;for(a+=1;a<n.length;a++){var u=n[a],c=u.startTime;if(c>o)break;var m=u.transferSize,g=u.initiatorType;m&&Jf(g)&&(u=u.responseEnd,s+=m*(u<o?1:(o-c)/(u-c)))}if(--a,e+=8*(i+s)/(l.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var Tu=null,Eu=null;function ts(t){return t.nodeType===9?t:t.ownerDocument}function Wf(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Np(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Au(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var _o=null;function bg(){var t=window.event;if(t&&t.type==="popstate"){if(t===_o)return!1;return _o=t,!0}return _o=null,!1}var Up=typeof setTimeout==="function"?setTimeout:void 0,xg=typeof clearTimeout==="function"?clearTimeout:void 0,Ff=typeof Promise==="function"?Promise:void 0,Sg=typeof queueMicrotask==="function"?queueMicrotask:typeof Ff<"u"?function(t){return Ff.resolve(null).then(t).catch(wg)}:Up;function wg(t){setTimeout(function(){throw t})}function Fe(t){return t==="head"}function $f(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),ca(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")il(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,il(n);for(var i=n.firstChild;i;){var s=i.nextSibling,o=i.nodeName;i[El]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=s}}else n==="body"&&il(t.ownerDocument.body);n=l}while(n);ca(e)}function If(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Mu(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Mu(n),Uu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function Tg(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!a)if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;else if(!t[El])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=jt(t.nextSibling),t===null)break}return null}function Eg(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=jt(t.nextSibling),t===null)return null}return t}function Hp(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=jt(t.nextSibling),t===null)return null}return t}function Ou(t){return t.data==="$?"||t.data==="$~"}function Du(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ag(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function jt(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Cu=null;function Pf(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return jt(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function td(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Bp(t,e,n){switch(e=ts(n),t){case"html":if(t=e.documentElement,!t)throw Error(v(452));return t;case"head":if(t=e.head,!t)throw Error(v(453));return t;case"body":if(t=e.body,!t)throw Error(v(454));return t;default:throw Error(v(451))}}function il(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Uu(t)}var Yt=new Map,ed=new Set;function es(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Te=N.d;N.d={f:Mg,r:Og,D:Dg,C:Cg,L:Rg,m:zg,X:_g,S:kg,M:Gg};function Mg(){var t=Te.f(),e=bs();return t||e}function Og(t){var e=fa(t);e!==null&&e.tag===5&&e.type==="form"?_h(e):Te.r(t)}var ma=typeof document>"u"?null:document;function Lp(t,e,n){var a=ma;if(a&&typeof e==="string"&&e){var l=Ht(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n==="string"&&(l+='[crossorigin="'+n+'"]'),ed.has(l)||(ed.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),ft(e,"link",t),it(e),a.head.appendChild(e)))}}function Dg(t){Te.D(t),Lp("dns-prefetch",t,null)}function Cg(t,e){Te.C(t,e),Lp("preconnect",t,e)}function Rg(t,e,n){Te.L(t,e,n);var a=ma;if(a&&t&&e){var l='link[rel="preload"][as="'+Ht(e)+'"]';e==="image"?n&&n.imageSrcSet?(l+='[imagesrcset="'+Ht(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(l+='[imagesizes="'+Ht(n.imageSizes)+'"]')):l+='[href="'+Ht(t)+'"]':l+='[href="'+Ht(t)+'"]';var i=l;switch(e){case"style":i=ra(t);break;case"script":i=ya(t)}Yt.has(i)||(t=K({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Yt.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(Rl(i))||e==="script"&&a.querySelector(zl(i))||(e=a.createElement("link"),ft(e,"link",t),it(e),a.head.appendChild(e)))}}function zg(t,e){Te.m(t,e);var n=ma;if(n&&t){var a=e&&typeof e.as==="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Ht(a)+'"][href="'+Ht(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ya(t)}if(!Yt.has(i)&&(t=K({rel:"modulepreload",href:t},e),Yt.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(zl(i)))return}a=n.createElement("link"),ft(a,"link",t),it(a),n.head.appendChild(a)}}}function kg(t,e,n){Te.S(t,e,n);var a=ma;if(a&&t){var l=Zn(a).hoistableStyles,i=ra(t);e=e||"default";var s=l.get(i);if(!s){var o={loading:0,preload:null};if(s=a.querySelector(Rl(i)))o.loading=5;else{t=K({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Yt.get(i))&&xr(t,n);var u=s=a.createElement("link");it(u),ft(u,"link",t),u._p=new Promise(function(c,m){u.onload=c,u.onerror=m}),u.addEventListener("load",function(){o.loading|=1}),u.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Oi(s,e,a)}s={type:"stylesheet",instance:s,count:1,state:o},l.set(i,s)}}}function _g(t,e){Te.X(t,e);var n=ma;if(n&&t){var a=Zn(n).hoistableScripts,l=ya(t),i=a.get(l);i||(i=n.querySelector(zl(l)),i||(t=K({src:t,async:!0},e),(e=Yt.get(l))&&Sr(t,e),i=n.createElement("script"),it(i),ft(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Gg(t,e){Te.M(t,e);var n=ma;if(n&&t){var a=Zn(n).hoistableScripts,l=ya(t),i=a.get(l);i||(i=n.querySelector(zl(l)),i||(t=K({src:t,async:!0,type:"module"},e),(e=Yt.get(l))&&Sr(t,e),i=n.createElement("script"),it(i),ft(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function nd(t,e,n,a){var l=(l=Be.current)?es(l):null;if(!l)throw Error(v(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=ra(n.href),n=Zn(l).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=ra(n.href);var i=Zn(l).hoistableStyles,s=i.get(t);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,s),(i=l.querySelector(Rl(t)))&&!i._p&&(s.instance=i,s.state.loading=5),Yt.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yt.set(t,n),i||Ng(l,t,n,s.state))),e&&a===null)throw Error(v(528,""));return s}if(e&&a!==null)throw Error(v(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=ya(n),n=Zn(l).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(v(444,t))}}function ra(t){return'href="'+Ht(t)+'"'}function Rl(t){return'link[rel="stylesheet"]['+t+"]"}function qp(t){return K({},t,{"data-precedence":t.precedence,precedence:null})}function Ng(t,e,n,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),ft(e,"link",n),it(e),t.head.appendChild(e))}function ya(t){return'[src="'+Ht(t)+'"]'}function zl(t){return"script[async]"+t}function ad(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Ht(n.href)+'"]');if(a)return e.instance=a,it(a),a;var l=K({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),it(a),ft(a,"style",l),Oi(a,n.precedence,t),e.instance=a;case"stylesheet":l=ra(n.href);var i=t.querySelector(Rl(l));if(i)return e.state.loading|=4,e.instance=i,it(i),i;a=qp(n),(l=Yt.get(l))&&xr(a,l),i=(t.ownerDocument||t).createElement("link"),it(i);var s=i;return s._p=new Promise(function(o,u){s.onload=o,s.onerror=u}),ft(i,"link",a),e.state.loading|=4,Oi(i,n.precedence,t),e.instance=i;case"script":if(i=ya(n.src),l=t.querySelector(zl(i)))return e.instance=l,it(l),l;if(a=n,l=Yt.get(i))a=K({},n),Sr(a,l);return t=t.ownerDocument||t,l=t.createElement("script"),it(l),ft(l,"link",a),t.head.appendChild(l),e.instance=l;case"void":return null;default:throw Error(v(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Oi(a,n.precedence,t));return e.instance}function Oi(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,s=0;s<a.length;s++){var o=a[s];if(o.dataset.precedence===e)i=o;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function xr(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Sr(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Di=null;function ld(t,e,n){if(Di===null){var a=new Map,l=Di=new Map;l.set(n,a)}else l=Di,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;a.set(t,null),n=n.getElementsByTagName(t);for(l=0;l<n.length;l++){var i=n[l];if(!(i[El]||i[ut]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(e)||"";s=t+s;var o=a.get(s);o?o.push(i):a.set(s,[i])}}return a}function id(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function Ug(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function Qp(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function Hg(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!=="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=ra(a.href),i=e.querySelector(Rl(l));if(i){e=i._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=ns.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,it(i);return}i=e.ownerDocument||e,a=qp(a),(l=Yt.get(l))&&xr(a,l),i=i.createElement("link"),it(i);var s=i;s._p=new Promise(function(o,u){s.onload=o,s.onerror=u}),ft(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=ns.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Go=0;function Bg(t,e){return t.stylesheets&&t.count===0&&Ci(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Ci(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},60000+e);0<t.imgBytes&&Go===0&&(Go=62500*vg());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ci(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Go?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function ns(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ci(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var as=null;function Ci(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,as=new Map,e.forEach(Lg,t),as=null,ns.call(t))}function Lg(t,e){if(!(e.state.loading&4)){var n=as.get(t);if(n)var a=n.get(null);else{n=new Map,as.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var s=l[i];if(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")n.set(s.dataset.precedence,s),a=s}a&&n.set(null,a)}l=e.instance,s=l.getAttribute("data-precedence"),i=n.get(s)||a,i===a&&n.set(null,l),n.set(s,l),this.count++,a=ns.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var gl={$$typeof:fe,Provider:null,Consumer:null,_currentValue:on,_currentValue2:on,_threadCount:0};function qg(t,e,n,a,l,i,s,o,u){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=so(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=so(0),this.hiddenUpdates=so(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function Qg(t,e,n,a,l,i,s,o,u,c,m,g){return t=new qg(t,e,n,s,u,c,m,g,o),e=1,i===!0&&(e|=24),i=At(3,null,null,e),t.current=i,i.stateNode=t,e=Ju(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},$u(i),t}function jg(t){if(!t)return Yn;return t=Yn,t}function jp(t,e,n,a,l,i){l=jg(l),a.context===null?a.context=l:a.pendingContext=l,a=fn(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=dn(t,a,e),n!==null&&(xt(n,t,e),$a(n,t,e))}function sd(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function wr(t,e){sd(t,e),(t=t.alternate)&&sd(t,e)}function Yp(t){if(t.tag===13||t.tag===31){var e=wn(t,67108864);e!==null&&xt(e,t,67108864),wr(t,67108864)}}function od(t){if(t.tag===13||t.tag===31){var e=Qt();e=Ed(e);var n=wn(t,e);n!==null&&xt(n,t,e),wr(t,e)}}var ls=!0;function Yg(t,e,n,a){var l=T.T;T.T=null;var i=N.p;try{N.p=2,Tr(t,e,n,a)}finally{N.p=i,T.T=l}}function Kg(t,e,n,a){var l=T.T;T.T=null;var i=N.p;try{N.p=8,Tr(t,e,n,a)}finally{N.p=i,T.T=l}}function Tr(t,e,n,a){if(ls){var l=Ru(a);if(l===null)ko(t,e,a,is,n),ud(t,a);else if(Xg(l,t,e,n,a))a.stopPropagation();else if(ud(t,a),e&4&&-1<Vg.indexOf(t)){for(;l!==null;){var i=fa(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=nn(i.pendingLanes);if(s!==0){var o=i;o.pendingLanes|=2;for(o.entangledLanes|=2;s;){var u=1<<31-Ct(s);o.entanglements[1]|=u,s&=~u}we(i),(G&6)===0&&(Ji=Ot()+500,Cl(0,!1))}}break;case 31:case 13:o=wn(i,2),o!==null&&xt(o,i,2),bs(),wr(i,2)}if(i=Ru(a),i===null&&ko(t,e,a,is,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else ko(t,e,a,null,n)}}function Ru(t){return t=Bu(t),Er(t)}var is=null;function Er(t){if(is=null,t=Hn(t),t!==null){var e=xl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=dd(e),t!==null)return t;t=null}else if(n===31){if(t=hd(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return is=t,null}function Kp(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(O0()){case gd:return 2;case vd:return 8;case Gi:case D0:return 32;case bd:return 268435456;default:return 32}default:return 32}}var zu=!1,je=null,Ye=null,Ke=null,vl=new Map,bl=new Map,ke=[],Vg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ud(t,e){switch(t){case"focusin":case"focusout":je=null;break;case"dragenter":case"dragleave":Ye=null;break;case"mouseover":case"mouseout":Ke=null;break;case"pointerover":case"pointerout":vl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(e.pointerId)}}function Ha(t,e,n,a,l,i){if(t===null||t.nativeEvent!==i)return t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=fa(e),e!==null&&Yp(e)),t;return t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t}function Xg(t,e,n,a,l){switch(e){case"focusin":return je=Ha(je,t,e,n,a,l),!0;case"dragenter":return Ye=Ha(Ye,t,e,n,a,l),!0;case"mouseover":return Ke=Ha(Ke,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return vl.set(i,Ha(vl.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,bl.set(i,Ha(bl.get(i)||null,t,e,n,a,l)),!0}return!1}function Vp(t){var e=Hn(t.target);if(e!==null){var n=xl(e);if(n!==null){if(e=n.tag,e===13){if(e=dd(n),e!==null){t.blockedOn=e,Xc(t.priority,function(){od(n)});return}}else if(e===31){if(e=hd(n),e!==null){t.blockedOn=e,Xc(t.priority,function(){od(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ri(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ru(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);Zo=a,n.target.dispatchEvent(a),Zo=null}else return e=fa(n),e!==null&&Yp(e),t.blockedOn=n,!1;e.shift()}return!0}function rd(t,e,n){Ri(t)&&n.delete(e)}function Zg(){zu=!1,je!==null&&Ri(je)&&(je=null),Ye!==null&&Ri(Ye)&&(Ye=null),Ke!==null&&Ri(Ke)&&(Ke=null),vl.forEach(rd),bl.forEach(rd)}function hi(t,e){t.blockedOn===e&&(t.blockedOn=null,zu||(zu=!0,Pe(Ie,Zg)))}var pi=null;function cd(t){pi!==t&&(pi=t,Pe(Ie,function(){pi===t&&(pi=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!=="function")if(Er(a||n)===null)continue;else break;var i=fa(n);i!==null&&(t.splice(e,3),e-=3,ru(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function ca(t){function e(u){return hi(u,t)}je!==null&&hi(je,t),Ye!==null&&hi(Ye,t),Ke!==null&&hi(Ke,t),vl.forEach(e),bl.forEach(e);for(var n=0;n<ke.length;n++){var a=ke[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ke.length&&(n=ke[0],n.blockedOn===null);)Vp(n),n.blockedOn===null&&ke.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],s=l[St]||null;if(typeof i==="function")s||cd(n);else if(s){var o=null;if(i&&i.hasAttribute("formAction")){if(l=i,s=i[St]||null)o=s.formAction;else if(Er(l)!==null)continue}else o=s.action;typeof o==="function"?n[a+1]=o:(n.splice(a,3),a-=3),cd(n)}}}function Jg(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Ar(t){this._internalRoot=t}Mr.prototype.render=Ar.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(v(409));var n=e.current,a=Qt();jp(n,a,t,e,null,null)};Mr.prototype.unmount=Ar.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;jp(t.current,2,null,t,null,null),bs(),e[Tl]=null}};function Mr(t){this._internalRoot=t}Mr.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ad();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ke.length&&e!==0&&e<ke[n].priority;n++);ke.splice(n,0,t),n===0&&Vp(t)}};var fd=_s;if(fd!=="19.2.5")throw Error(v(527,fd,"19.2.5"));N.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(v(188));throw t=Object.keys(t).join(","),Error(v(268,t))}return t=x0(e),t=t!==null?pd(t):null,t=t===null?null:t.stateNode,t};var Wg={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(Gn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Gn.isDisabled&&Gn.supportsFiber)try{Sl=Gn.inject(Wg),Dt=Gn}catch(t){}}var Gn;var Or=function(t,e){if(!b0(t))throw Error(v(299));var n=!1,a="",l=Ky,i=Vy,s=Xy;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Qg(t,1,!1,null,null,n,a,null,l,i,s,Jg),t[Tl]=e.current,kp(t),new Ar(e)};Xp();var ga=Oc();var Zp=`

<!-- ================= MENU ================= -->
<div id="menuScreen" class="wrap">
  <div class="hero">
    <h1>Tool <span class="o">Warriors</span><sup style="font-size:.35em;letter-spacing:0">™</sup><br/>Dynasty of the <span class="g">Shop</span></h1>
    <p>One warrior against a thousand rust-bots — now a true grand campaign in the spirit of the originals: 6 battlefields on colossal maps, 12 bases, up to 165+ enemies on screen at once, 7 playable legends, 8 enemy officers with escort squads, allied officers fighting beside you, a weapon forge, 6-hit combo strings with C1–C6 charge finishers, and True Musou when death closes in. Pick your legend and bring down the enemy generals.</p>
  </div>

  <div class="contract" id="contractBox">
    <h3>Today's Contract — <span id="contractDate"></span></h3>
    <p id="contractText"></p>
    <div class="row">
      <button class="btn" id="contractBtn">Set Up Contract Battle</button>
      <span id="contractStatus"></span>
    </div>
    <div class="record-line" id="recordLine"></div>
  </div>

  <div class="contract" id="weekBox" style="border-color:var(--accent)">
    <h3>Weekly Campaign — <span id="weekRange"></span></h3>
    <p id="weekText"></p>
    <div class="weekbar"><i id="weekFill" style="width:0%"></i></div>
    <div class="row"><span id="weekStatus"></span></div>
  </div>

  <div class="sec-title">Choose your warrior</div>
  <div class="char-grid" id="charGrid"></div>

  <div class="sec-title">Battlefield</div>
  <div class="row" id="stageRow"></div>

  <div class="sec-title">Weapon forge</div>
  <div class="pill-group" id="weapGroup"></div>
  <p id="weapDesc" style="color:var(--muted);font-weight:600;margin:8px 2px 0;font-size:1rem">Balanced shop-issue steel. No surprises, all business.</p>

  <div class="sec-title">Difficulty</div>
  <div class="pill-group" id="diffGroup">
    <button class="pill" data-diff="easy">Apprentice</button>
    <button class="pill sel" data-diff="normal">Journeyman</button>
    <button class="pill" data-diff="hard">Master Tech</button>
    <button class="pill" data-diff="chaos">Chaos</button>
  </div>

  <div style="height:20px"></div>
  <button class="start-btn" id="startBtn">⚔ Deploy to Battle</button>

  <div class="nav-row">
    <button class="nav-btn" id="hallBtn">\uD83C\uDFC6 Dynasty Hall — Records, Streaks &amp; Badges</button>
    <button class="nav-btn" id="famBtn">\uD83E\uDDF0 Dahle App Family™ — All My Apps</button>
  </div>

  <div class="sec-title">How to play</div>
  <div class="howto">
    <ul>
      <li><b>Move</b> — <kbd>W A S D</kbd> / arrow keys, or the left stick on touch screens.</li>
      <li><b>Light attack</b> — <kbd>J</kbd> or tap <b>ATK</b>. Chain up to 6 hits — hits 4, 5 and 6 are the Finisher, Rising Arc and Grand Finisher. Every hit builds your combo and Musou gauge.</li>
      <li><b>Charge attack</b> — <kbd>K</kbd> or <b>HVY</b>. Press it mid-combo for a different finisher: C2 Launcher, C3 Spin Sweep, C4 Ground Slam, C5 Tornado Dash, and the screen-clearing C6 Cataclysm.</li>
      <li><b>Musou attack</b> — <kbd>L</kbd> or <b>MSO</b> when the purple gauge is full: an unstoppable whirlwind of tool fury. Below 30% HP it becomes <b>TRUE MUSOU</b> — longer, wider and far deadlier.</li>
      <li><b>Weapon forge</b> — pick your steel before battle: Titanium for damage, Carbon for speed, Extended Reach for crowd control, or the legendary War Forge Mk. IV.</li>
      <li><b>Allied officers</b> — Captain Chrome and Sergeant Sparkplug take the field beside you. Enemy officers arrive with escort squads — cut them down for huge XP and Musou.</li>
      <li><b>Dash</b> — <kbd>Shift</kbd> / <kbd>Space</kbd> or <b>DSH</b> to dodge through danger.</li>
      <li><b>Capture bases</b> — stand in a base zone and clear out enemies to flip it. Your bases spawn allied techs; enemy bases keep feeding rust-bots.</li>
      <li><b>Win</b> — defeat the enemy commander. <b>Lose</b> — your HP hits zero. Grab dropped <b>wrenches</b> to heal and <b>oil cans</b> to refill Musou.</li>
    </ul>
  </div>
  <div class="sec-title">Tools &amp; gear I use</div>
  <div class="gear">
    <p>The wrenches, sockets and shop gear I reach for on real jobs — the same kit behind Dahle Mechanics™. Browse it on Amazon:</p>
    <a class="gear-link" href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="sponsored noopener">Shop my tools on Amazon</a>
    <p class="gear-note">Affiliate link — I may earn a commission on purchases made through this link, at no extra cost to you.</p>
  </div>

  <section class="housead" id="houseAd" aria-label="More games from the Dahle App Family">
    <div class="housead-top"><span class="adtag">AD · Dahle App Family™</span></div>
    <div class="housead-body">
      <div class="housead-text">
        <div class="housead-name" id="houseAdName">Grand Tool Auto: Houston™</div>
        <p class="housead-hook" id="houseAdHook">Open-world Houston</p>
      </div>
      <a class="housead-play" id="houseAdPlay" href="../grand-tool-auto-houston/">▶ Play</a>
    </div>
    <div class="housead-dots" id="houseAdDots"></div>
  </section>
  <div class="sec-title" id="familySection">Dahle App Family™</div>
  <a class="fam-hub" href="../dahle-promo-hub/">See all apps in one place — Dahle Promo Hub</a>
  <div id="familyGroups"></div>
  <p class="brand-line">Tool Warriors™ · A Dahle Mechanics™ production · <a href="#familySection" style="color:var(--accent2);text-decoration:none">Dahle App Family™</a></p>
</div>

<!-- ================= DYNASTY HALL ================= -->
<div id="hallScreen" class="wrap hidden">
  <div class="hero">
    <h1>Dynasty <span class="g">Hall</span></h1>
    <p>Every record, streak and stage badge of your Tool Warriors™ campaign — all in one view.</p>
  </div>

  <div class="sec-title">War Record</div>
  <div class="hall-grid" id="hallStats"></div>

  <div class="sec-title">Weekly Campaign</div>
  <div class="howto" id="hallWeek"></div>

  <div class="sec-title">Stage Badges</div>
  <div class="badge-grid" id="hallStages"></div>

  <div class="sec-title">Warrior Badges</div>
  <div class="badge-grid" id="hallWarriors"></div>

  <div style="height:22px"></div>
  <div class="row">
    <button class="btn" id="shareDynastyBtn">Share My Dynasty</button>
    <button class="nav-btn" id="hallFamBtn" style="flex:0 1 auto">\uD83E\uDDF0 Dahle App Family™</button>
    <button class="nav-btn" id="hallBackBtn" style="flex:0 1 auto">Back to Warrior Select</button>
  </div>
  <p class="brand-line">Tool Warriors™ · A Dahle Mechanics™ production</p>
</div>

<!-- ================= GAME ================= -->
<div id="gameScreen" class="hidden">
  <div class="hud-top">
    <div class="hud-id">
      <div class="hud-face" id="hudFace">\uD83D\uDD27</div>
      <div class="who">
        <div class="hud-name" id="hudName">Wanda Wrench</div>
        <div class="hud-lvl" id="hudLvl">LV 1 · SHOP LEGEND</div>
      </div>
    </div>
    <div class="bars">
      <div class="bar-row"><span class="tag">HP</span><div class="meter"><i id="hpFill"></i></div></div>
      <div class="bar-row"><span class="tag">MUSOU</span><div class="meter"><i id="msFill"></i></div></div>
    </div>
    <div class="hud-stats">
      <div><div class="n" id="koCount">0</div><div class="l">K.O.s</div></div>
      <div class="hidemb"><div class="n" id="timeDisp">0:00</div><div class="l">TIME</div></div>
      <div id="comboBox"><div class="n"><span id="comboCount">0</span></div><div class="l">HITS CHAIN</div></div>
    </div>
    <button class="icon-btn" id="pauseBtn">❚❚ Pause</button>
    <button class="icon-btn" id="quitBtn">✕ Quit</button>
  </div>
  <div class="stage-wrap" id="stageWrap">
    <canvas id="cv"></canvas>
    <div id="objective">Defeat the enemy commander!</div>
    <canvas id="minimap" width="304" height="200"></canvas>
    <div id="banner"><div class="big" id="bannerBig"></div><div class="sub" id="bannerSub"></div></div>
    <div id="bossBar"><div class="bn" id="bossName">GENERAL</div><div class="meter"><i id="bossFill"></i></div></div>
    <div id="touch">
      <div id="stick"><div id="stickKnob"></div></div>
      <div class="tbtns">
        <button class="tbtn" id="tDash">DSH</button>
        <button class="tbtn musou" id="tMusou">MSO</button>
        <button class="tbtn" id="tHeavy">HVY</button>
        <button class="tbtn big" id="tAtk">ATK</button>
      </div>
    </div>
    <div class="overlay hidden" id="endOverlay">
      <div class="panel">
        <h2 id="endTitle">Victory!</h2>
        <div class="rank" id="endRank">S</div>
        <div id="endMsg" style="color:#9fb0c3;font-weight:700"></div>
        <div id="endBonus"></div>
        <table>
          <tr><td>K.O.s</td><td id="stKO">0</td></tr>
          <tr><td>Max combo</td><td id="stCombo">0</td></tr>
          <tr><td>Officers defeated</td><td id="stOff">0</td></tr>
          <tr><td>Bases captured</td><td id="stBase">0</td></tr>
          <tr><td>Time</td><td id="stTime">0:00</td></tr>
        </table>
        <div class="row">
          <button class="btn" id="againBtn">Play Again</button>
          <button class="btn ghost" id="copyBtn">Copy Battle Report</button>
          <button class="btn ghost" id="menuBtn">Warrior Select</button>
        </div>
      </div>
    </div>
    <div class="overlay hidden" id="pauseOverlay">
      <div class="panel">
        <h2>Paused</h2>
        <div style="color:#9fb0c3;font-weight:700;margin-bottom:16px">The battle waits for no one… except now.</div>
        <div class="row">
          <button class="btn" id="resumeBtn">Resume</button>
          <button class="btn ghost" id="restartBtn">Restart</button>
          <button class="btn ghost" id="pauseMenuBtn">Warrior Select</button>
        </div>
      </div>
    </div>
  </div>
</div>



<!-- ============ OWNER-ONLY TRAFFIC COUNTER (hidden) ============ -->
<style>
  #ownerStatsPanel{ position:fixed; inset:0; z-index:9999; display:none; place-items:center; background:rgba(0,0,0,.62); padding:16px; }
  #ownerStatsPanel.open{ display:grid; }
  #ownerStatsPanel .os-card{ background:var(--panel,#1c232e); color:var(--ink,#eef2f7); border:2px solid var(--accent,#ff7a1a); border-radius:16px; padding:22px 22px 18px; width:100%; max-width:420px; box-shadow:0 24px 60px rgba(0,0,0,.5); font-family:"Rajdhani",system-ui,sans-serif; }
  #ownerStatsPanel .os-card h2{ font-family:"Chakra Petch","Rajdhani",sans-serif; margin:0 0 2px; font-size:1.35rem; line-height:1.15; }
  #ownerStatsPanel .os-sub{ color:var(--muted,#9fb0c3); font-weight:700; font-size:.9rem; margin:0 0 14px; }
  #ownerStatsPanel table{ width:100%; border-collapse:collapse; font-weight:700; margin:0 0 16px; }
  #ownerStatsPanel td{ padding:8px 4px; border-bottom:1px solid var(--line,#33405299); text-align:left; font-size:1rem; }
  #ownerStatsPanel td:last-child{ text-align:right; font-family:"Chakra Petch",sans-serif; color:var(--accent2,#ffc21a); white-space:nowrap; }
  #ownerStatsPanel .os-row{ display:flex; gap:10px; flex-wrap:wrap; }
  #ownerStatsPanel .os-btn{ font-family:"Chakra Petch",sans-serif; font-weight:700; padding:11px 18px; border-radius:10px; border:none; cursor:pointer; font-size:.95rem; background:linear-gradient(180deg,#ffa245,#f06400); color:#fff; min-height:2.25rem; }
  #ownerStatsPanel .os-btn.ghost{ background:var(--panel2,#232c39); color:var(--ink,#eef2f7); border:1px solid var(--line,#33405299); }
</style>
<div id="ownerStatsPanel" role="dialog" aria-modal="true" aria-label="Owner stats" hidden>
  <div class="os-card">
    <h2>Tool Warriors™ — Dynasty of the Shop</h2>
    <p class="os-sub">Owner stats — only visible to you</p>
    <table>
      <tr><td>Total visits / opens</td><td id="osVisits">0</td></tr>
      <tr><td>Total clicks / taps</td><td id="osClicks">0</td></tr>
      <tr><td>Total usage time</td><td id="osTotalTime">0h 0m 0s</td></tr>
      <tr><td>Average session length</td><td id="osAvgSession">0h 0m 0s</td></tr>
      <tr><td>Sessions today</td><td id="osSessionsToday">0</td></tr>
      <tr><td>Last visit</td><td id="osLastVisit">—</td></tr>
    </table>
        <p class="os-sub" style="margin:16px 0 6px">Server audience — all visitors</p>
    <table id="srvTable">
      <tr><td></td><td>Visitors</td><td>Visits</td><td>Installs</td><td>Avg session</td></tr>
      <tr><td>Today</td><td data-srv="today.visitors">0</td><td data-srv="today.visits">0</td><td data-srv="today.installs">0</td><td data-srv="today.avg">0</td></tr>
      <tr><td>Yesterday</td><td data-srv="yesterday.visitors">0</td><td data-srv="yesterday.visits">0</td><td data-srv="yesterday.installs">0</td><td data-srv="yesterday.avg">0</td></tr>
      <tr><td>Last 7 days</td><td data-srv="last7Days.visitors">0</td><td data-srv="last7Days.visits">0</td><td data-srv="last7Days.installs">0</td><td data-srv="last7Days.avg">0</td></tr>
      <tr><td>All time</td><td data-srv="allTime.visitors">0</td><td data-srv="allTime.visits">0</td><td data-srv="allTime.installs">0</td><td data-srv="allTime.avg">0</td></tr>
    </table>
    <p style="color:var(--muted,#9fb0c3);font-weight:600;font-size:.9rem;line-height:1.4;margin:0 0 12px">Installs = people who installed this web app (PWA). Store download counts will come from Microsoft Partner Center once the app is listed there.</p>
    <div class="os-row" style="margin-bottom:14px">
      <button type="button" class="os-btn" id="srvResetBtn">Reset stats</button>
    </div>
<div class="os-row">
      <button type="button" class="os-btn" id="osResetBtn">Reset counters</button>
      <button type="button" class="os-btn ghost" id="osCloseBtn">Close</button>
    </div>
  </div>
</div>

`;var Jp=[`
"use strict";
/* ============================================================
   TOOL WARRIORS — DYNASTY OF THE SHOP
   A musou hack-and-slash: one hero vs. hundreds of rust-bots.
   ============================================================ */
const $ = id => document.getElementById(id);

/* ---------------- DATA ---------------- */
const WARRIORS = [
  { id:"wanda", name:"Wanda Wrench", title:"The Torque Queen", icon:"\uD83D\uDD27", color:"#ff7a1a", weapon:"Pipe Wrench",
    desc:"Balanced and relentless. Her wrench combos flow like a river of steel — the all-rounder every shop fears.",
    pow:7, spd:7, rng:6, hp:7, musouName:"Torque Tornado",
    musouDesc:"A spinning wrench cyclone that shreds everything around her." },
  { id:"hank", name:"Hank Hammer", title:"The Demolition Saint", icon:"\uD83D\uDD28", color:"#ffc21a", weapon:"Sledgehammer",
    desc:"Slow, enormous, unstoppable. Every swing lands like a dropped engine block. Low speed, catastrophic damage.",
    pow:10, spd:4, rng:7, hp:10, musouName:"Seismic Slamstorm",
    musouDesc:"Repeated ground-shattering slams that launch whole squads skyward." },
  { id:"dina", name:"Dina Drill", title:"The RPM Phantom", icon:"\uD83E\uDE9B", color:"#39c2ff", weapon:"Impact Drill",
    desc:"Blindingly fast. Dina dances through crowds stitching combos together faster than the eye can follow.",
    pow:5, spd:10, rng:5, hp:6, musouName:"Overdrive Barrage",
    musouDesc:"A blur of a thousand drill strikes in every direction." },
  { id:"sawyer", name:"Sawyer Saw", title:"The Blade Foreman", icon:"⚙️", color:"#3ddc84", weapon:"Circular Saw",
    desc:"Wide, sweeping arcs with the longest reach in the shop. Built to clear entire bays in a single pass.",
    pow:8, spd:6, rng:10, hp:8, musouName:"Blade Cyclone",
    musouDesc:"A huge saw-blade whirlwind with massive reach." },
  { id:"greta", name:"Greta Grinder", title:"The Sparksmith", icon:"\uD83D\uDCBF", color:"#c86bff", weapon:"Angle Grinder",
    desc:"Showers of sparks and sweeping arcs. Greta carves through crowds and leaves a glowing cut in everything she passes.",
    pow:8, spd:8, rng:8, hp:7, musouName:"Sparkstorm Halo",
    musouDesc:"A halo of grinding sparks that incinerates the whole bay." },
  { id:"waldo", name:"Waldo Welder", title:"The Arc Saint", icon:"\uD83D\uDD25", color:"#ff4757", weapon:"Welding Torch",
    desc:"Melts armor like butter. His torch combos sear whole lines of rust-bots before they can scatter.",
    pow:9, spd:5, rng:6, hp:8, musouName:"Arc Flash Judgment",
    musouDesc:"Blinding arcs of welding fire leaping from bot to bot." },
  { id:"penny", name:"Penny Pliers", title:"The Grip Assassin", icon:"\uD83D\uDDDC️", color:"#1dd1a1", weapon:"Locking Pliers",
    desc:"Small, vicious, inescapable. Penny darts in, clamps down, and never lets go until the bolts stop screaming.",
    pow:6, spd:9, rng:5, hp:6, musouName:"Death Grip Cyclone",
    musouDesc:"A whirlwind of snapping, crushing grips in every direction." },
];
const STAGES = [
  { id:"garage", name:"Battle of Grease Bay — Grand Map", sub:"COLOSSAL MAP: The Rust Horde has seized the entire Dahle Bros. mega-garage — 12 bases across a sprawling shop floor. Take back every bay and end General Torque's reign.",
    ground:"#3a4149", ground2:"#454e59", grid:"#2c333c", accent:"#ff7a1a" },
  { id:"depot", name:"Siege of the Scrap Depot — Grand Map", sub:"COLOSSAL MAP: A junkyard fortress of crushed cars and scrap towers stretching for acres. Fight across 12 bases through the depot and silence Baron Blowtorch.",
    ground:"#43403a", ground2:"#504b42", grid:"#35322c", accent:"#ffc21a", bossName:"Baron Blowtorch" },
  { id:"foundry", name:"War of the Mega Foundry", sub:"COLOSSAL MAP: A foundry-warehouse with molten pits, conveyor lines and 12 contested bases. The Rust Horde is at full strength — bring down General Torque in the heart of the plant.",
    ground:"#3d3436", ground2:"#4a3f3a", grid:"#2e2725", accent:"#ff4757" },
  { id:"highway", name:"Battle of the Highway Yard", sub:"COLOSSAL MAP: A truck-stop battlefield of diesel rigs, fuel islands and wrecked semis. Duke Diesel rules the yard with an iron turbo — 12 bases stand between you and him.",
    ground:"#3c4148", ground2:"#474e57", grid:"#2e333a", accent:"#39c2ff", bossName:"Duke Diesel" },
  { id:"hangar", name:"Siege of the Skyport Hangar", sub:"COLOSSAL MAP: A cavernous aircraft hangar of jumbo jets, scaffolding and jet-fuel drums. Madame Mig welds her air force of rust-bots across 12 bases — ground her for good.",
    ground:"#41454d", ground2:"#4d525c", grid:"#33373f", accent:"#c86bff", bossName:"Madame Mig" },
  { id:"shipyard", name:"War of the Rust Shipyard", sub:"THE FINAL FRONTIER: A drowned shipyard of container stacks, cranes and half-sunk hulls. Admiral Anchor commands the Rust Horde's last fleet across 12 bases. Sink his reign.",
    ground:"#36414a", ground2:"#414d57", grid:"#2a333b", accent:"#3ddc84", bossName:"Admiral Anchor" },
];
const DIFFS = {
  easy:  { hp:0.7, dmg:0.6, cap:64, label:"Apprentice" },
  normal:{ hp:1.0, dmg:1.0, cap:96, label:"Journeyman" },
  hard:  { hp:1.35, dmg:1.35, cap:128, label:"Master Tech" },
  chaos: { hp:1.8, dmg:1.7, cap:168, label:"Chaos" },
};
const WEAPONS = [
  { id:"standard", name:"Shop Standard", desc:"Balanced shop-issue steel. No surprises, all business.", dmg:1, rng:1, spd:1 },
  { id:"titanium", name:"Titanium Pro", desc:"+25% damage, forged light and mean.", dmg:1.25, rng:1, spd:1.02 },
  { id:"carbon", name:"Carbon Feather", desc:"+18% speed, −10% damage. For warriors who dance.", dmg:0.9, rng:1, spd:1.18 },
  { id:"longreach", name:"Extended Reach", desc:"+30% reach and wider arcs. Crowd control incarnate.", dmg:1.05, rng:1.3, spd:0.97 },
  { id:"warforge", name:"War Forge Mk. IV", desc:"+35% damage, +15% reach, −8% speed. The legendary one.", dmg:1.35, rng:1.15, spd:0.92 },
];
const OFFICERS = [
  { name:"Captain Crud", icon:"\uD83D\uDEE2️", color:"#b08968", hp:420, dmg:16, spd:88, scale:1.25, at:18 },
  { name:"Lieutenant Leak", icon:"\uD83D\uDCA7", color:"#48cae4", hp:480, dmg:17, spd:112, scale:1.28, at:42 },
  { name:"Major Muck", icon:"\uD83E\uDDF4", color:"#8d99ae", hp:560, dmg:19, spd:96, scale:1.35, at:70 },
  { name:"Sergeant Sludge", icon:"\uD83E\uDDEA", color:"#6a994e", hp:640, dmg:20, spd:100, scale:1.38, at:105 },
  { name:"Colonel Clog", icon:"\uD83E\uDEA0", color:"#a26769", hp:720, dmg:22, spd:102, scale:1.45, at:145 },
  { name:"Commander Clamp", icon:"\uD83D\uDDDC️", color:"#6c757d", hp:800, dmg:23, spd:106, scale:1.5, at:185 },
  { name:"General Greasefire", icon:"\uD83D\uDD25", color:"#e85d04", hp:900, dmg:24, spd:108, scale:1.55, at:230 },
  { name:"Warlord Rustbucket", icon:"☠️", color:"#9d0208", hp:1150, dmg:26, spd:100, scale:1.65, at:285 },
];
const ALLY_OFFICERS = [
  { name:"Captain Chrome", icon:"\uD83D\uDD29", color:"#39c2ff", hp:640, dmg:15, spd:102, scale:1.35 },
  { name:"Sergeant Sparkplug", icon:"\uD83D\uDD0C", color:"#3ddc84", hp:560, dmg:14, spd:108, scale:1.3 },
];
const BOSS = { name:"General Torque", icon:"\uD83D\uDC79", color:"#ff4757", hp:1500, dmg:26, spd:92, scale:1.8 };

/* ---------------- MENU STATE ---------------- */
let selChar = WARRIORS[0], selStage = STAGES[0], selDiff = "normal", selWeapon = WEAPONS[0];
const charGrid = $("charGrid");
WARRIORS.forEach((w,i)=>{
  const b = document.createElement("button");
  b.className = "char-card" + (i===0 ? " sel" : "");
  b.style.setProperty("--cc", w.color);
  const stat = (l,v)=>\`<div class="stat"><span>\${l}</span><span class="bar"><i style="width:\${v*10}%"></i></span><span>\${v}</span></div>\`;
  b.innerHTML = \`<div class="char-top"><div class="char-face">\${w.icon}</div>
    <div><div class="char-name">\${w.name}</div><div class="char-title">\${w.title} · \${w.weapon}</div></div></div>
    <div class="char-desc">\${w.desc}</div>
    \${stat("POWER",w.pow)}\${stat("SPEED",w.spd)}\${stat("REACH",w.rng)}\${stat("TOUGH",w.hp)}
    <div class="char-move"><b>MUSOU — \${w.musouName}:</b> \${w.musouDesc}</div>\`;
  b.addEventListener("click", ()=>{
    selChar = w;
    charGrid.querySelectorAll(".char-card").forEach(c=>c.classList.remove("sel"));
    b.classList.add("sel");
  });
  charGrid.appendChild(b);
});
const stageRow = $("stageRow");
STAGES.forEach((s,i)=>{
  const b = document.createElement("button");
  b.className = "stage-card" + (i===0 ? " sel" : "");
  b.innerHTML = \`<h3>\${s.name}<span class="clear-star"></span></h3><p>\${s.sub}</p>\`;
  b.addEventListener("click", ()=>{
    selStage = s;
    stageRow.querySelectorAll(".stage-card").forEach(c=>c.classList.remove("sel"));
    b.classList.add("sel");
  });
  stageRow.appendChild(b);
});
const weapGroup = $("weapGroup");
const weapBtns = [];
WEAPONS.forEach((wp,i)=>{
  const b = document.createElement("button");
  b.className = "pill" + (i===0 ? " sel" : "");
  b.textContent = wp.name;
  if(wp.id==="warforge"){ b.classList.add("locked"); b.textContent = "\uD83D\uDD12 " + wp.name; }
  weapBtns.push(b);
  b.addEventListener("click", ()=>{
    if(wp.id==="warforge" && !RECORD.warforge){
      $("weapDesc").textContent = "\uD83D\uDD12 Locked — win any battle to unlock the War Forge Mk. IV.";
      return;
    }
    selWeapon = wp;
    weapGroup.querySelectorAll(".pill").forEach(x=>x.classList.remove("sel"));
    b.classList.add("sel");
    $("weapDesc").textContent = wp.desc;
  });
  weapGroup.appendChild(b);
});
$("diffGroup").querySelectorAll(".pill").forEach(p=>{
  p.addEventListener("click", ()=>{
    selDiff = p.dataset.diff;
    $("diffGroup").querySelectorAll(".pill").forEach(x=>x.classList.remove("sel"));
    p.classList.add("sel");
  });
});

/* ---------------- WAR RECORD & DAILY CONTRACT ----------------
   Session campaign record: stage clears, best K.O.s, the War Forge
   unlock, and a fresh contract every day — the reason to come back. */
const RECORD_KEY = "tool-warriors-record-v1";
function freshRecord(){ return { wins:{}, totalWins:0, bestKO:0, contracts:0, contractDate:"", warforge:false, streak:0, bestStreak:0, warriorWins:{}, weekKey:"", weekWins:0, weekDone:false, weeksWon:0 }; }
function loadRecord(){
  try{
    const raw = localStorage.getItem(RECORD_KEY);
    if(!raw) return freshRecord();
    const data = JSON.parse(raw);
    if(!data || typeof data !== "object" || Array.isArray(data)) return freshRecord();
    const rec = freshRecord();
    if(data.wins && typeof data.wins === "object" && !Array.isArray(data.wins)){
      for(const k of Object.keys(data.wins)){
        const v = Number(data.wins[k]);
        if(Number.isFinite(v) && v > 0) rec.wins[k] = Math.floor(v);
      }
    }
    const num = v => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };
    rec.totalWins = num(data.totalWins);
    rec.bestKO = num(data.bestKO);
    rec.contracts = num(data.contracts);
    rec.contractDate = typeof data.contractDate === "string" ? data.contractDate : "";
    rec.warforge = data.warforge === true;
    rec.streak = num(data.streak);
    rec.bestStreak = num(data.bestStreak);
    rec.weeksWon = num(data.weeksWon);
    rec.weekWins = num(data.weekWins);
    rec.weekKey = typeof data.weekKey === "string" ? data.weekKey : "";
    rec.weekDone = data.weekDone === true;
    if(data.warriorWins && typeof data.warriorWins === "object" && !Array.isArray(data.warriorWins)){
      for(const k of Object.keys(data.warriorWins)){
        const v = Number(data.warriorWins[k]);
        if(Number.isFinite(v) && v > 0) rec.warriorWins[k] = Math.floor(v);
      }
    }
    return rec;
  }catch(e){ return freshRecord(); }
}
function saveRecord(){
  try{ localStorage.setItem(RECORD_KEY, JSON.stringify(RECORD)); }catch(e){}
}
const RECORD = loadRecord();
const DIFF_ORDER = ["easy","normal","hard","chaos"];
function dailyContract(){
  const n = new Date();
  const seed = n.getFullYear()*372 + (n.getMonth()+1)*31 + n.getDate();
  return {
    key: n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate(),
    dateStr: n.toLocaleDateString(undefined, { weekday:"short", month:"short", day:"numeric" }),
    w: seed % WARRIORS.length,
    s: (seed*7+3) % STAGES.length,
    d: DIFF_ORDER[(seed*13) % 3],
  };
}
function renderWeaponLock(){
  const i = WEAPONS.findIndex(w=>w.id==="warforge");
  const b = weapBtns[i]; if(!b) return;
  b.classList.toggle("locked", !RECORD.warforge);
  b.textContent = (RECORD.warforge ? "" : "\uD83D\uDD12 ") + WEAPONS[i].name;
}
/* ---------------- WEEKLY CAMPAIGN ----------------
   A bigger multi-day objective on top of the Daily War contract:
   win WEEK_GOAL battles in one Mon–Sun week for a unique reward —
   the Golden Wrench of the Week, kept forever in the Dynasty Hall. */
const WEEK_GOAL = 4;
function weekMonday(){
  const n = new Date();
  const d = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  d.setDate(d.getDate() - ((d.getDay()+6)%7));
  return d;
}
function weekKey(){
  const d = weekMonday();
  return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
}
function weekRangeStr(){
  const mon = weekMonday();
  const sun = new Date(mon); sun.setDate(sun.getDate()+6);
  const f = d => d.toLocaleDateString(undefined, { month:"short", day:"numeric" });
  return f(mon)+" – "+f(sun);
}
function syncWeek(){
  const k = weekKey();
  if(RECORD.weekKey !== k){ RECORD.weekKey = k; RECORD.weekWins = 0; RECORD.weekDone = false; }
}
function renderRecord(){
  const c = dailyContract();
  const done = RECORD.contractDate === c.key;
  $("contractDate").textContent = c.dateStr;
  $("contractText").innerHTML = "Win the <b>" + STAGES[c.s].name + "</b> as <b>" + WARRIORS[c.w].name + "</b> on <b>" + DIFFS[c.d].label + "</b> or harder. A fresh contract posts every day — clear it to grow your War Record and your legend.";
  $("contractBtn").style.display = done ? "none" : "";
  $("contractStatus").innerHTML = done ? '<span class="done-note">✓ Contract cleared — a new one posts tomorrow.</span>' : "";
  $("recordLine").innerHTML = "War Record — Victories: <b>" + RECORD.totalWins + "</b> · Best K.O.s: <b>" + RECORD.bestKO + "</b> · Contracts cleared: <b>" + RECORD.contracts + "</b> · War Forge Mk. IV: <b>" + (RECORD.warforge ? "UNLOCKED" : "locked — win any battle") + "</b>";
  stageRow.querySelectorAll(".stage-card").forEach((el,i)=>{
    const star = el.querySelector(".clear-star");
    if(star) star.textContent = RECORD.wins[STAGES[i].id] ? "★ CLEARED" : "";
  });
  /* weekly campaign objective */
  syncWeek();
  $("weekRange").textContent = weekRangeStr();
  $("weekText").innerHTML = "Win <b>" + WEEK_GOAL + " battles</b> anywhere in the campaign this week to earn the <b>\uD83C\uDFC5 Golden Wrench of the Week</b> in the Dynasty Hall. A fresh campaign posts every Monday — the Daily War contract above still runs every day.";
  $("weekFill").style.width = Math.min(100, RECORD.weekWins/WEEK_GOAL*100) + "%";
  $("weekStatus").innerHTML = RECORD.weekDone
    ? '<span class="done-note">\uD83C\uDFC5 Golden Wrench earned — ' + RECORD.weekWins + ' wins banked this week. New campaign Monday.</span>'
    : "<b>" + RECORD.weekWins + " / " + WEEK_GOAL + "</b>&nbsp;wins this week · current win streak: <b>" + RECORD.streak + "</b>";
}
$("contractBtn").addEventListener("click", ()=>{
  const c = dailyContract();
  charGrid.children[c.w].click();
  stageRow.children[c.s].click();
  $("diffGroup").querySelector('[data-diff="' + c.d + '"]').click();
  $("startBtn").scrollIntoView({ behavior:"smooth", block:"center" });
});
$("copyBtn").addEventListener("click", ()=>{
  const win = $("endTitle").textContent.indexOf("Victory") >= 0;
  const lines = [
    "Tool Warriors™ — Battle Report",
    selChar.name + " · " + selStage.name + " · " + DIFFS[selDiff].label + " · " + selWeapon.name,
    (win ? "VICTORY — Rank " + $("endRank").textContent : "DEFEAT") +
      " · " + $("stKO").textContent + " K.O.s · Max combo " + $("stCombo").textContent +
      " · Officers down " + $("stOff").textContent + " · Bases captured " + $("stBase").textContent +
      " · Time " + $("stTime").textContent,
    "Tool Warriors™ · Dahle Mechanics™",
  ];
  const txt = lines.join("\\n");
  const done = ()=>{ const b = $("copyBtn"); b.textContent = "Copied ✓"; setTimeout(()=>{ b.textContent = "Copy Battle Report"; }, 1600); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done, ()=>fallbackCopy(txt, done));
  } else fallbackCopy(txt, done);
});
function fallbackCopy(txt, done){
  const ta = document.createElement("textarea");
  ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand("copy"); done(); }catch(e){}
  document.body.removeChild(ta);
}
renderWeaponLock();
renderRecord();

/* ---------------- DYNASTY HALL ----------------
   Every record, streak and stage badge in one view, plus the
   "Share my dynasty" report. */
function renderHall(){
  syncWeek();
  const stats = [
    ["Victories", RECORD.totalWins],
    ["Best K.O.s", RECORD.bestKO],
    ["Contracts Cleared", RECORD.contracts],
    ["Win Streak", RECORD.streak],
    ["Best Streak", RECORD.bestStreak],
    ["Weeks Conquered", RECORD.weeksWon],
  ];
  $("hallStats").innerHTML = stats.map(s=>'<div class="hall-stat"><div class="n">'+s[1]+'</div><div class="l">'+s[0]+'</div></div>').join("");
  $("hallWeek").innerHTML = RECORD.weekDone
    ? "<b>\uD83C\uDFC5 Golden Wrench of the Week — EARNED.</b> " + RECORD.weekWins + " wins banked this week (" + weekRangeStr() + "). A fresh campaign posts Monday."
    : "Win <b>" + WEEK_GOAL + " battles</b> this week (" + weekRangeStr() + ") to earn the \uD83C\uDFC5 Golden Wrench of the Week. Progress so far: <b>" + RECORD.weekWins + " / " + WEEK_GOAL + "</b> wins.";
  $("hallStages").innerHTML = STAGES.map(s=>{
    const w = RECORD.wins[s.id]||0;
    return '<div class="badge-card'+(w ? ' earned' : '')+'"><h4>'+s.name+'</h4><p>'+
      (w ? '<span class="st">★ CLEARED</span> · '+w+' victor'+(w===1 ? 'y' : 'ies')+' on this battlefield'
         : '<span class="st no">Not yet cleared</span> — defeat the enemy commander here to earn this badge.')+'</p></div>';
  }).join("");
  $("hallWarriors").innerHTML = WARRIORS.map(w=>{
    const n = RECORD.warriorWins[w.id]||0;
    return '<div class="badge-card'+(n ? ' earned' : '')+'"><h4>'+w.icon+' '+w.name+'</h4><p>'+
      (n ? '<span class="st">'+n+' victor'+(n===1 ? 'y' : 'ies')+'</span> won with the '+w.weapon
         : '<span class="st no">No victories yet</span> — win a battle as '+w.name.split(" ")[0]+' to earn this badge.')+'</p></div>';
  }).join("") +
    '<div class="badge-card'+(RECORD.warforge ? ' earned' : '')+'"><h4>⚒️ War Forge Mk. IV</h4><p>'+
    (RECORD.warforge ? '<span class="st">UNLOCKED</span> — the legendary steel is yours in the Weapon Forge.'
                     : '<span class="st no">Locked</span> — win any battle to unlock it.')+'</p></div>';
}
function showHall(){
  renderHall();
  $("menuScreen").classList.add("hidden");
  $("hallScreen").classList.remove("hidden");
  window.scrollTo(0,0);
}
function hideHall(){
  $("hallScreen").classList.add("hidden");
  $("menuScreen").classList.remove("hidden");
  window.scrollTo(0,0);
}
$("hallBtn").addEventListener("click", showHall);
$("hallBackBtn").addEventListener("click", hideHall);
$("hallFamBtn").addEventListener("click", ()=>{ hideHall(); setTimeout(()=>$("familySection").scrollIntoView({ behavior:"smooth", block:"start" }), 60); });
$("famBtn").addEventListener("click", ()=>{ $("familySection").scrollIntoView({ behavior:"smooth", block:"start" }); });
$("shareDynastyBtn").addEventListener("click", ()=>{
  const cleared = STAGES.filter(s=>RECORD.wins[s.id]).length;
  const lines = [
    "Tool Warriors™ — My Dynasty",
    "Victories: " + RECORD.totalWins + " · Best K.O.s: " + RECORD.bestKO + " · Contracts cleared: " + RECORD.contracts,
    "Win streak: " + RECORD.streak + " (best " + RECORD.bestStreak + ") · Stages cleared: " + cleared + " / " + STAGES.length + " · Weeks conquered: " + RECORD.weeksWon,
    "War Forge Mk. IV: " + (RECORD.warforge ? "UNLOCKED" : "locked"),
    "Tool Warriors™ · Dahle Mechanics™",
  ];
  const txt = lines.join("\\n");
  const done = ()=>{ const b = $("shareDynastyBtn"); b.textContent = "Copied ✓"; setTimeout(()=>{ b.textContent = "Share My Dynasty"; }, 1600); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done, ()=>fallbackCopy(txt, done));
  } else fallbackCopy(txt, done);
});

/* ---------------- DAHLE APP FAMILY™ ----------------
   Every other app in the family, grouped, each opening its own
   space via a relative link. The Promo Hub leads the section. */
const FAMILY = [
  ["Business Tools", [
    ["Before & After Photo Maker™","before-after-trade-photo-maker"],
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
    ["Shirt Order™","shirt-order"],
    ["YouMaintain™","maintenance-app"],
  ]],
  ["Games", [
    ["A.E. Life Simulator™","a-e-artificial-emotions-life-simulator-2"],
    ["BoltPop™","boltpop"],
    ["CrateStack™","cratestack"],
    ["Creeper Kart™","creeper-kart-tool-edition"],
    ["Dahle Arcade™","dahle-arcade-all-my-games"],
    ["Dahle Valley™","dahle-valley"],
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
    ["Robot Lab™","robot-lab-build-race-bridge"],
    ["The Sims — Today's Era","the-sims-today-s-era"],
    ["The Torque Ring™","the-torque-ring"],
    ["The Wrencher™","the-wrencher"],
    ["Tool Chest Domination™","tool-chest-domination"],
    ["Tool Kombat™","tool-kombat"],
    ["Tool Snap™","tool-snap-tool-hunter-camera-game"],
    ["ToolBox Tycoon™","toolbox-tycoon"],
    ["Toolcraft™","toolcraft"],
    ["ToolCraft Evolve™","toolcraft-evolve-starcraft-tool-edition"],
    ["Toolémon™","toolemon-tool-edition"],
    ["Tooltris™","tooltris"],
    ["TorqueMerge™","torquemerge"],
    ["TowSnake™","towsnake"],
  ]],
  ["Kids & Learning", [
    ["Kids Learning Adventure™","kids-learning-adventure"],
    ["Kids Tool Learning™","kids-tool-learning-app"],
    ["Reading Adventure Game™","reading-adventure-game"],
    ["Scary Maze (Kids)™","scary-maze-tool-edition-kids"],
    ["Tool Kids Arcade™","tool-kids-arcade-top-5-tool-editions"],
    ["ToolMaster Academy™","toolmaster-academy"],
  ]],
  ["Video & Social", [
    ["BlooperTube™","bloopertube"],
    ["DahleTube™","dahletube"],
    ["Neighborhood Video Marketplace™","neighborhood-video-marketplace-houston"],
    ["ShopGram™","shopgram"],
    ["TorqueTunes™","torquetunes"],
    ["WrenchReels™","wrenchreels"],
  ]],
  ["Everyday Tools", [
    ["DahleDash™","dahledash"],
    ["Easy Trader™","easy-trader-app"],
    ["FindMyThing™","family-locator-stickers"],
    ["Free Money Finder™","free-money-finder"],
    ["NearYou™","nearyou-2"],
    ["Three Apps in One™","three-apps-in-one"],
    ["WrenchWord Daily™","wrenchword-daily"],
  ]],
];
(function renderFamily(){
  const host = $("familyGroups");
  FAMILY.forEach(([group, apps])=>{
    const h = document.createElement("div");
    h.className = "fam-group";
    h.textContent = group;
    host.appendChild(h);
    const grid = document.createElement("div");
    grid.className = "fam-grid";
    apps.forEach(([name, slug])=>{
      const a = document.createElement("a");
      a.className = "fam-card";
      a.href = "../" + slug + "/";
      a.textContent = name;
      grid.appendChild(a);
    });
    host.appendChild(grid);
  });
})();

/* ---------------- AUDIO (tiny synth) ---------------- */
let AC = null;
function audio(){ if(!AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(AC && AC.state==="suspended") AC.resume(); return AC; }
function beep(freq, dur, type, vol, slide){
  const ac = audio(); if(!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type||"square"; o.frequency.setValueAtTime(freq, ac.currentTime);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide), ac.currentTime+dur);
  g.gain.setValueAtTime(vol||0.08, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime+dur);
  o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+dur);
}
const sfx = {
  swing(){ beep(300+Math.random()*120, .08, "sawtooth", .03, 90); },
  hit(){ beep(140+Math.random()*60, .07, "square", .06, 60); },
  ko(){ beep(520, .09, "square", .05, 880); },
  hurt(){ beep(110, .15, "sawtooth", .08, 55); },
  musou(){ beep(90, .6, "sawtooth", .12, 420); },
  pickup(){ beep(660, .12, "sine", .09, 990); },
  capture(){ beep(392, .3, "triangle", .1); setTimeout(()=>beep(523,.3,"triangle",.1),110); setTimeout(()=>beep(659,.4,"triangle",.1),220); },
  officer(){ beep(196, .4, "sawtooth", .1, 98); },
};

/* ---------------- GAME STATE ---------------- */
const WORLD = { w:5200, h:3400 };
const cv = $("cv"), ctx = cv.getContext("2d");
const mm = $("minimap"), mmx = mm.getContext("2d");
let G = null; // game state
let raf = null, lastT = 0;

function makeBases(){
  return [
    { x:350,  y:3050, side:"ally",    name:"Dahle HQ",      cap:0, spawnT:0 },
    { x:350,  y:1700, side:"neutral", name:"Tire Rack",     cap:0, spawnT:0 },
    { x:350,  y:350,  side:"neutral", name:"North Gate",    cap:0, spawnT:0 },
    { x:1900, y:3050, side:"neutral", name:"Dyno Cell",     cap:0, spawnT:0 },
    { x:2600, y:1700, side:"neutral", name:"Central Lift",  cap:0, spawnT:0 },
    { x:1900, y:350,  side:"enemy",   name:"Oil Pit",       cap:0, spawnT:0 },
    { x:3300, y:3050, side:"neutral", name:"Parts Depot",   cap:0, spawnT:0 },
    { x:3300, y:1700, side:"enemy",   name:"Smelter Row",   cap:0, spawnT:0 },
    { x:3300, y:350,  side:"enemy",   name:"Scrap Yard",    cap:0, spawnT:0 },
    { x:4850, y:3050, side:"enemy",   name:"South Foundry", cap:0, spawnT:0 },
    { x:4850, y:1700, side:"enemy",   name:"Foundry Gate",  cap:0, spawnT:0 },
    { x:4850, y:350,  side:"enemy",   name:"Rust HQ",       cap:0, spawnT:0 },
  ];
}
function newGame(){
  const d = DIFFS[selDiff];
  const bossDef = Object.assign({}, BOSS);
  if(selStage.bossName) bossDef.name = selStage.bossName;
  G = {
    t:0, over:false, paused:false, diff:d,
    ko:0, combo:0, comboT:0, maxCombo:0, officersDown:0, basesTaken:0,
    cam:{x:0,y:0}, shake:0, bannerT:0, slowmo:1,
    units:[], parts:[], texts:[], items:[], slashes:[],
    bases: makeBases(),
    spawnedOfficers:0, bossSpawned:false, bossRef:null, endT:0,
    player:null, msgQ:[], announceCd:0,
  };
  const w = selChar;
  G.player = {
    kind:"player", x:420, y:2960, vx:0, vy:0, face:1, angle:-Math.PI/2,
    hp: 260 + w.hp*22, maxhp: 260 + w.hp*22, musou:0, level:1, xp:0,
    atkT:0, atkMax:0.24, atkKind:"light", chain:0, chainT:0, hurtT:0, dashT:0, dashCd:0, musouT:0, rageT:0,
    r: 17, color:w.color, icon:w.icon, name:w.name, dead:false, walkPh:0, stepT:0, idleT:0, moving:false, speedSm:0, born:G?0:0,
  };
  G.player.born = 0;
  // starting allies — a bigger friendly crew for the bigger war
  for(let i=0;i<10;i++) spawnUnit("ally", 280+Math.random()*280, 2880+Math.random()*280);
  for(let i=0;i<5;i++) spawnUnit("ally", 260+Math.random()*220, 1600+Math.random()*220);
  // allied officers take the field beside you, Dynasty-style
  ALLY_OFFICERS.forEach((def,i)=> makeOfficer(def, 300+i*90, 2900+i*70, "ally"));
  // starting enemies at their bases — a true horde from minute one
  G.bases.forEach(b=>{ if(b.side==="enemy"){ for(let i=0;i<9;i++) spawnUnit("enemy", b.x+(Math.random()-0.5)*320, b.y+(Math.random()-0.5)*320); } });
  for(let i=0;i<14;i++) spawnUnit("enemy", 2600+(Math.random()-0.5)*400, 1700+(Math.random()-0.5)*400);
  for(let i=0;i<8;i++) spawnUnit("enemy", 1900+(Math.random()-0.5)*320, 1700+(Math.random()-0.5)*900);
  for(let i=0;i<8;i++) spawnUnit("enemy", 3300+(Math.random()-0.5)*320, 1700+(Math.random()-0.5)*900);
  spawnBoss();
  banner(selStage.name, "Defeat " + bossDef.name + " — capture bases to cut off reinforcements!");
  $("objective").textContent = "⚔ Defeat " + bossDef.name + "!"
  $("hudFace").textContent = w.icon;
  $("hudName").textContent = w.name;
  updateHUD();
}
function spawnBoss(){
  const def = Object.assign({}, BOSS);
  if(selStage.bossName) def.name = selStage.bossName;
  const u = makeOfficer(def, 4760, 430);
  G.bossRef = u; G.bossSpawned = true;
  $("bossName").textContent = "⚠ " + def.name.toUpperCase() + " ⚠";
}
function makeOfficer(def, x, y, side){
  const d = G.diff;
  const u = {
    kind:"officer", side: side||"enemy", x, y, vx:0, vy:0, face:-1, angle:Math.PI/2,
    hp: def.hp*d.hp, maxhp: def.hp*d.hp, dmg: def.dmg*d.dmg, spd: def.spd,
    atkT:0, atkMax:0.3, hurtT:0, stun:0, r: 16*def.scale, color:def.color, icon:def.icon,
    name:def.name, dead:false, walkPh:Math.random()*6, isBoss: (side||"enemy")==="enemy" && def.name===(selStage.bossName||BOSS.name),
    atkCd: 1+Math.random(), born: G?G.t:0, moving:false, speedSm:0, stepT:0,
  };
  G.units.push(u); return u;
}
function spawnUnit(side, x, y){
  const d = G.diff;
  const grunt = side==="enemy";
  // enemy variety: chargers are fast & light, brutes are slow & tanky, standard rust-bots in between
  const roll = Math.random();
  const variant = grunt ? (roll<0.22 ? "charger" : roll>0.82 ? "brute" : "bot") : "tech";
  const vHp = variant==="brute" ? 2.3 : variant==="charger" ? 0.65 : 1;
  const vSpd = variant==="brute" ? 0.68 : variant==="charger" ? 1.45 : 1;
  const vR = variant==="brute" ? 16 : variant==="charger" ? 10 : 12;
  G.units.push({
    kind:"grunt", side, variant, x, y, vx:0, vy:0, face: grunt?-1:1, angle:0,
    hp: (grunt? 34*d.hp : 40)*vHp, maxhp: (grunt? 34*d.hp : 40)*vHp,
    dmg: (grunt? 7*d.dmg : 6)*(variant==="brute"?1.6:1), spd: (grunt? 62+Math.random()*22 : 74+Math.random()*20)*vSpd,
    atkT:0, atkMax:0.25, hurtT:0, stun:0, r:vR, dead:false, walkPh:Math.random()*6,
    color: variant==="brute" ? "#5d2e1f" : variant==="charger" ? "#c2502e" : grunt? "#8a4b3a" : "#2e7fb8",
    icon: variant==="brute" ? "\uD83E\uDDBE" : variant==="charger" ? "⚡" : grunt? "\uD83E\uDD16" : "\uD83E\uDDD1‍\uD83D\uDD27", atkCd: Math.random()*0.8,
    born: G?G.t:0, moving:false, speedSm:0, stepT:0,
  });
}
function spawnOfficerWave(idx){
  const def = OFFICERS[idx]; if(!def) return;
  const b = G.bases[G.bases.length-1];
  const off = makeOfficer(def, b.x-160, b.y+180);
  // every officer now arrives with an escort squad
  for(let i=0;i<8;i++) spawnUnit("enemy", off.x+(Math.random()-0.5)*220, off.y+(Math.random()-0.5)*220);
  banner("Enemy officer " + def.name + " has arrived!", "A powerful foe takes the field with an escort squad");
  sfx.officer();
}

/* ---------------- FX helpers ---------------- */
function banner(big, sub){
  $("bannerBig").textContent = big; $("bannerSub").textContent = sub||"";
  $("banner").classList.add("show"); G.bannerT = 3.2;
}
function particles(x,y,n,color,spd,life,size){
  for(let i=0;i<n;i++){
    if(G.parts.length>900) return;
    const a = Math.random()*Math.PI*2, s = (0.3+Math.random()*0.7)*(spd||120);
    G.parts.push({ x, y, vx:Math.cos(a)*s, vy:Math.sin(a)*s-30, life:(life||0.5)*(0.5+Math.random()*0.8), max:life||0.5, color, size:(size||3)*(0.6+Math.random()*0.8) });
  }
}
function ftext(x,y,txt,color,size){
  if(G.texts.length>40) G.texts.shift();
  G.texts.push({ x, y, txt, color:color||"#fff", size:size||13, life:0.9 });
}
function dropItem(x,y){
  const r = Math.random();
  if(r < 0.055) G.items.push({ x, y, type:"heal", icon:"\uD83C\uDF57", t:0 });
  else if(r < 0.10) G.items.push({ x, y, type:"musou", icon:"\uD83D\uDEE2️", t:0 });
  else if(r < 0.125) G.items.push({ x, y, type:"rage", icon:"\uD83C\uDF36️", t:0 });
}

/* ---------------- INPUT ---------------- */
const keys = {};
const joy = { active:false, dx:0, dy:0, id:null };
let btnAtk=false, btnHeavy=false, btnMusou=false, btnDash=false;
addEventListener("keydown", e=>{
  if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)) e.preventDefault();
  keys[e.key.toLowerCase()] = true;
  if(!G) return;
  if((e.key==="p"||e.key==="P"||e.key==="Escape") && !G.over) togglePause();
});
addEventListener("keyup", e=>{ keys[e.key.toLowerCase()] = false; });
function pressLight(){ if(G && !G.paused && !G.over) doAttack(false); }
function pressHeavy(){ if(G && !G.paused && !G.over) doAttack(true); }
function pressMusou(){ if(G && !G.paused && !G.over) doMusou(); }
function pressDash(){ if(G && !G.paused && !G.over) doDash(); }
addEventListener("keydown", e=>{
  if(!G || G.paused || G.over) return;
  const k = e.key.toLowerCase();
  if(k==="j"||k==="z") pressLight();
  if(k==="k"||k==="x") pressHeavy();
  if(k==="l"||k==="c") pressMusou();
  if(k===" "||k==="shift") pressDash();
});
/* touch buttons */
function bindBtn(id, down){
  const el = $(id);
  el.addEventListener("pointerdown", e=>{ e.preventDefault(); audio(); down(); });
}
bindBtn("tAtk", pressLight); bindBtn("tHeavy", pressHeavy);
bindBtn("tMusou", pressMusou); bindBtn("tDash", pressDash);
if(matchMedia("(pointer: coarse)").matches) document.body.classList.add("touch");
addEventListener("touchstart", ()=>document.body.classList.add("touch"), { once:true, passive:true });
/* joystick */
const stick = $("stick"), knob = $("stickKnob");
stick.addEventListener("pointerdown", e=>{ joy.active=true; joy.id=e.pointerId; stick.setPointerCapture(e.pointerId); joyMove(e); });
stick.addEventListener("pointermove", e=>{ if(joy.active && e.pointerId===joy.id) joyMove(e); });
function joyEnd(e){ if(e.pointerId===joy.id){ joy.active=false; joy.dx=0; joy.dy=0; knob.style.left="33px"; knob.style.top="33px"; } }
stick.addEventListener("pointerup", joyEnd); stick.addEventListener("pointercancel", joyEnd);
function joyMove(e){
  const r = stick.getBoundingClientRect(), cx = r.left+r.width/2, cy = r.top+r.height/2;
  let dx = e.clientX-cx, dy = e.clientY-cy;
  const m = Math.hypot(dx,dy), max = r.width/2-6;
  if(m>max){ dx*=max/m; dy*=max/m; }
  knob.style.left = (33+dx)+"px"; knob.style.top = (33+dy)+"px";
  joy.dx = dx/max; joy.dy = dy/max;
  if(Math.hypot(joy.dx,joy.dy)<0.18){ joy.dx=0; joy.dy=0; }
}
/* canvas taps = light attack toward tap (mobile convenience) */
cv.addEventListener("pointerdown", e=>{
  if(document.body.classList.contains("touch")) return; // stick/buttons handle it
});

/* ---------------- COMBAT ---------------- */
function playerStats(){
  const w = selChar, p = G.player;
  const lvlMul = 1 + (p.level-1)*0.12;
  return {
    dmg: (9 + w.pow*2.1) * lvlMul * (p.rageT>0 ? 1.8 : 1) * selWeapon.dmg,
    range: (62 + w.rng*5.5) * selWeapon.rng,
    speed: (148 + w.spd*13) * selWeapon.spd,
  };
}
function doAttack(heavy){
  const p = G.player, st = playerStats();
  if(p.atkT > 0.06 || p.musouT>0 || p.dashT>0) return;
  const now = G.t;
  if(now - p.chainT > 0.85) p.chain = 0;
  let dmg, range, arc, kb, cd, col;
  if(heavy){
    // charge finisher depends on current chain stage (C1–C6, Dynasty-style)
    const stage = Math.min(p.chain, 5);
    if(stage===1){ dmg=st.dmg*1.7; range=st.range*1.05; arc=2.4; kb=330; col="#ffd23e"; ftext(p.x,p.y-34,"C2 LAUNCHER!","#ffd23e",15); }
    else if(stage===2){ dmg=st.dmg*1.5; range=st.range*1.35; arc=6.3; kb=380; col="#ff9f43"; ftext(p.x,p.y-34,"C3 SPIN SWEEP!","#ff9f43",15); }
    else if(stage===4){ dmg=st.dmg*2.1; range=st.range*1.45; arc=6.3; kb=500; col="#39c2ff"; ftext(p.x,p.y-34,"C5 TORNADO DASH!","#39c2ff",16); p.vx=Math.cos(p.angle)*560; p.vy=Math.sin(p.angle)*560; }
    else if(stage===5){ dmg=st.dmg*3.1; range=st.range*1.75; arc=6.3; kb=740; col="#c86bff"; ftext(p.x,p.y-34,"C6 CATACLYSM!","#c86bff",18); G.shake=Math.max(G.shake,13); }
    else if(stage>=3){ dmg=st.dmg*2.4; range=st.range*1.25; arc=6.3; kb=520; col="#ff6b81"; ftext(p.x,p.y-34,"C4 GROUND SLAM!","#ff6b81",17); G.shake=Math.max(G.shake,9); }
    else { dmg=st.dmg*1.9; range=st.range*1.1; arc=2.8; kb=420; col="#ffd23e"; ftext(p.x,p.y-34,"C1 BREAKER!","#ffd23e",15); }
    cd = stage>=4 ? 0.5 : 0.42; p.chain = 0;
    if(stage>=2) spinFx(p.x,p.y,range,col);
    if(stage===5) spinFx(p.x,p.y,range*0.7,"#ff6b81");
  } else {
    p.chain = Math.min(p.chain+1, 6);
    const stage = p.chain;
    const finisher = stage===4, rising = stage===5, grand = stage===6;
    dmg = st.dmg * (grand?2.3 : rising?1.9 : finisher?1.6 : 1);
    range = st.range * (grand?1.5 : rising?1.32 : finisher?1.2 : 1);
    arc = grand? 6.3 : rising? 5.2 : finisher? 4.4 : 2.5;
    kb = grand? 640 : rising? 520 : finisher? 460 : 190;
    col = grand? "#ff6b81" : rising? "#ff9f43" : finisher? "#ffc21a" : "#ffffff";
    cd = grand? 0.46 : (rising||finisher)? 0.4 : 0.24;
    if(finisher) ftext(p.x,p.y-34,"FINISHER!","#ffc21a",15);
    if(rising) ftext(p.x,p.y-34,"RISING ARC!","#ff9f43",15);
    if(grand){ ftext(p.x,p.y-34,"GRAND FINISHER!","#ff6b81",17); G.shake=Math.max(G.shake,8); spinFx(p.x,p.y,range,"#ff6b81"); p.chain=0; }
  }
  p.atkT = cd; p.atkMax = cd; p.atkKind = heavy ? "heavy" : "light"; p.chainT = now;
  sfx.swing();
  G.slashes.push({ x:p.x, y:p.y, angle:p.angle, range, arc, life:0.16, max:0.16, color:col });
  hitArc(p, p.angle, range, arc, dmg, kb, true);
}
function spinFx(x,y,r,color){
  for(let i=0;i<3;i++) G.slashes.push({ x, y, angle:Math.random()*6.28, range:r, arc:6.3, life:0.2, max:0.2, color });
}
function hitArc(src, angle, range, arc, dmg, kb, byPlayer){
  let hitAny = false;
  const targets = byPlayer ? G.units.filter(u=>!u.dead && u.side==="enemy") : [G.player].concat(G.units.filter(u=>!u.dead && u.side==="ally"));
  for(const u of targets){
    const dx = u.x-src.x, dy = u.y-src.y, dist = Math.hypot(dx,dy);
    if(dist > range + u.r) continue;
    let da = Math.atan2(dy,dx) - angle;
    while(da>Math.PI) da-=Math.PI*2; while(da<-Math.PI) da+=Math.PI*2;
    if(Math.abs(da) > arc/2 && dist > 26) continue;
    damage(u, dmg*(0.9+Math.random()*0.25), Math.cos(Math.atan2(dy,dx))*kb, Math.sin(Math.atan2(dy,dx))*kb, byPlayer);
    hitAny = true;
  }
  return hitAny;
}
function damage(u, dmg, kvx, kvy, byPlayer){
  if(u.dead) return;
  u.hp -= dmg; u.hurtT = 0.18;
  u.vx += kvx*0.16; u.vy += kvy*0.16;
  if(u.kind!=="player" && kvx*kvx+kvy*kvy > 200*200){ u.stun = Math.max(u.stun, 0.45); u.vy -= 60; }
  particles(u.x, u.y-6, 3, u.kind==="player" ? "#ff6b81" : "#ffd9a0", 130, 0.35, 3);
  if(byPlayer){
    const p = G.player;
    p.musou = Math.min(100, p.musou + dmg*0.14);
    G.combo++; G.comboT = 2.6; G.maxCombo = Math.max(G.maxCombo, G.combo);
    $("comboCount").textContent = G.combo;
    sfx.hit();
  }
  if(u.hp <= 0) kill(u, byPlayer);
}
function kill(u, byPlayer){
  u.dead = true;
  particles(u.x, u.y, u.kind==="officer"? 34:14, u.color, 210, 0.7, 4);
  if(u.kind==="player"){ endGame(false); return; }
  if(u.side==="enemy"){
    if(byPlayer || true){
      G.ko++; sfx.ko();
      $("koCount").textContent = G.ko;
      if([100,250,500,750,1000,1500,2000].includes(G.ko)) banner(G.ko+" K.O.s!", selChar.name+" is a true Warrior of the Shop!");
      const p = G.player;
      p.xp += u.kind==="officer" ? 60 : 6;
      p.musou = Math.min(100, p.musou + (u.kind==="officer"?30:2.5));
      const need = 40 + p.level*26;
      if(p.xp >= need){ p.xp -= need; p.level++; p.maxhp += 26; p.hp = Math.min(p.maxhp, p.hp+60); banner(selChar.name+" reached Level "+p.level+"!", "Power and health increased"); ftext(p.x,p.y-46,"LEVEL UP!","#3ddc84",18); }
    }
    dropItem(u.x, u.y);
    if(u.kind==="officer"){
      G.officersDown++;
      if(u.isBoss){ endGame(true); }
      else banner(u.name+" has been defeated!", selChar.name+" claims another officer · +30 Musou");
    }
  }
  else if(u.kind==="officer" && u.side==="ally"){
    banner(u.name+" has fallen!", "A Dahle officer is down — the crew fights on!");
    sfx.officer();
  }
  updateHUD();
}
function doMusou(){
  const p = G.player;
  if(p.musou < 100 || p.musouT>0) { if(p.musou<100) ftext(p.x,p.y-40,"MUSOU NOT READY","#c86bff",13); return; }
  p.trueMusou = p.hp < p.maxhp*0.3;
  p.musou = 0; p.musouT = p.trueMusou ? 3.6 : 2.6; G.shake = 12;
  banner(p.trueMusou ? "TRUE MUSOU — "+selChar.musouName+"!" : selChar.musouName+"!", p.trueMusou ? selChar.name+" burns with desperate fury!" : selChar.name+" unleashes the Musou attack");
  sfx.musou();
}
function doDash(){
  const p = G.player;
  if(p.dashCd>0 || p.musouT>0) return;
  p.dashT = 0.22; p.dashCd = 0.85;
  const mv = moveVec();
  const a = (mv.x||mv.y) ? Math.atan2(mv.y,mv.x) : p.angle;
  p.vx = Math.cos(a)*640; p.vy = Math.sin(a)*640;
  particles(p.x,p.y,8,"#aee6ff",90,0.3,3);
}
function moveVec(){
  let x=0,y=0;
  if(keys["w"]||keys["arrowup"]) y-=1;
  if(keys["s"]||keys["arrowdown"]) y+=1;
  if(keys["a"]||keys["arrowleft"]) x-=1;
  if(keys["d"]||keys["arrowright"]) x+=1;
  if(joy.active){ x+=joy.dx; y+=joy.dy; }
  const m = Math.hypot(x,y);
  if(m>1){ x/=m; y/=m; }
  return {x,y};
}

/* ---------------- UPDATE ---------------- */
function update(dt){
  const p = G.player, st = playerStats();
  G.t += dt;
  if(G.bannerT>0){ G.bannerT-=dt; if(G.bannerT<=0) $("banner").classList.remove("show"); }
  if(G.comboT>0){ G.comboT-=dt; if(G.comboT<=0) G.combo=0; }
  if(G.shake>0) G.shake = Math.max(0, G.shake - dt*26);

  /* officer reinforcement schedule */
  if(G.spawnedOfficers < OFFICERS.length && G.t > OFFICERS[G.spawnedOfficers].at && OFFICERS[G.spawnedOfficers].at>0){
    spawnOfficerWave(G.spawnedOfficers); G.spawnedOfficers++;
  }

  /* ---- player ---- */
  p.atkT = Math.max(0, p.atkT-dt); p.dashCd = Math.max(0, p.dashCd-dt);
  p.hurtT = Math.max(0, p.hurtT-dt); p.rageT = Math.max(0, p.rageT-dt);
  if(p.musouT>0){
    p.musouT -= dt;
    p.vx *= 0.8; p.vy *= 0.8;
    if(Math.random()<0.9) particles(p.x+(Math.random()-0.5)*90, p.y+(Math.random()-0.5)*90, 2, selChar.color, 160, 0.4, 4);
    const tm = p.trueMusou ? 1.7 : 1;
    hitArc(p, G.t*9, st.range*1.7*tm, 6.3, st.dmg*1.15*tm, 300, true);
    if(p.musouT<=0){ hitArc(p, 0, st.range*2.2*tm, 6.3, st.dmg*3.2*tm, 700, true); G.shake=14; spinFx(p.x,p.y,st.range*2.2*tm, p.trueMusou?"#ff4757":"#c86bff"); sfx.musou(); p.trueMusou=false; }
  } else if(p.dashT>0){
    p.dashT -= dt;
    p.x += p.vx*dt; p.y += p.vy*dt;
  } else {
    const mv = moveVec();
    const sp = st.speed * (p.atkT>0.1 ? 0.35 : 1);
    p.x += mv.x*sp*dt; p.y += mv.y*sp*dt;
    p.vx *= 0.7; p.vy *= 0.7; p.x += p.vx*dt; p.y += p.vy*dt;
    p.moving = !!(mv.x||mv.y);
    const targetSm = p.moving ? 1 : 0;
    p.speedSm += (targetSm - p.speedSm) * Math.min(1, dt*10);
    if(mv.x||mv.y){ p.angle = Math.atan2(mv.y,mv.x); p.face = mv.x<0?-1:1; p.walkPh += dt*(9 + p.speedSm*5); p.idleT = 0;
      // footstep dust puffs timed to the stride
      p.stepT -= dt;
      if(p.stepT<=0){ p.stepT = 0.21; particles(p.x - mv.x*12, p.y+12, 2, "#c9b896", 36, 0.45, 3); }
    } else { p.idleT += dt; }
  }
  p.x = clamp(p.x, 30, WORLD.w-30); p.y = clamp(p.y, 30, WORLD.h-30);
  /* item pickup */
  for(const it of G.items){
    it.t += dt;
    if(!it.dead && Math.hypot(it.x-p.x, it.y-p.y) < 34){
      it.dead = true; sfx.pickup();
      if(it.type==="heal"){ p.hp = Math.min(p.maxhp, p.hp+55); ftext(p.x,p.y-38,"+55 HP — Shop Stew!","#3ddc84",15); }
      if(it.type==="musou"){ p.musou = Math.min(100, p.musou+45); ftext(p.x,p.y-38,"+MUSOU — Premium Oil!","#c86bff",15); }
      if(it.type==="rage"){ p.rageT = 14; ftext(p.x,p.y-38,"RAGE! Attack up 14s","#ff6b81",15); }
      particles(p.x,p.y-8,10,"#ffe08a",120,0.4,3);
    }
  }
  G.items = G.items.filter(i=>!i.dead && i.t<25);

  /* ---- bases: spawning + capture ---- */
  for(const b of G.bases){
    b.spawnT -= dt;
    const enemyCount = G.units.filter(u=>!u.dead && u.side==="enemy").length;
    const allyCount = G.units.filter(u=>!u.dead && u.side==="ally").length;
    if(b.spawnT<=0){
      if(b.side==="enemy" && enemyCount < G.diff.cap){ spawnUnit("enemy", b.x+(Math.random()-0.5)*200, b.y+(Math.random()-0.5)*200); if(Math.random()<0.6) spawnUnit("enemy", b.x+(Math.random()-0.5)*200, b.y+(Math.random()-0.5)*200); b.spawnT = 1.25; }
      else if(b.side==="ally" && allyCount < 48){ spawnUnit("ally", b.x+(Math.random()-0.5)*200, b.y+(Math.random()-0.5)*200); b.spawnT = 2.8; }
      else b.spawnT = 0.7;
    }
    // capture check
    const R = 150;
    const pin = Math.hypot(p.x-b.x, p.y-b.y) < R;
    const alliesIn = G.units.some(u=>!u.dead && u.side==="ally" && Math.hypot(u.x-b.x,u.y-b.y)<R);
    const foesIn = G.units.some(u=>!u.dead && u.side==="enemy" && Math.hypot(u.x-b.x,u.y-b.y)<R);
    const friendsIn = pin || alliesIn;
    if(b.side!=="ally" && friendsIn && !foesIn){
      b.cap += dt/6;
      if(b.cap>=1){
        const wasEnemy = b.side==="enemy";
        b.side="ally"; b.cap=0; G.basesTaken++; sfx.capture();
        banner(b.name+" captured!", wasEnemy ? "Enemy reinforcements cut off" : "The Dahle crew holds new ground");
        particles(b.x,b.y,30,"#39c2ff",220,0.8,4);
        updateHUD();
      }
    } else if(b.side==="ally" && foesIn && !friendsIn){
      b.cap += dt/8;
      if(b.cap>=1){ b.side="enemy"; b.cap=0; banner(b.name+" has fallen!", "The Rust Horde retakes the base"); }
    } else {
      b.cap = Math.max(0, b.cap - dt/10);
    }
  }

  /* ---- units AI ---- */
  for(const u of G.units){
    if(u.dead) continue;
    u.atkT = Math.max(0, (u.atkT||0)-dt); u.hurtT = Math.max(0, u.hurtT-dt);
    u.atkCd -= dt;
    if(u.stun>0){ u.stun-=dt; u.x+=u.vx*dt; u.y+=u.vy*dt; u.vx*=0.86; u.vy*=0.86; u.x=clamp(u.x,24,WORLD.w-24); u.y=clamp(u.y,24,WORLD.h-24); continue; }
    // pick target
    let tgt = null, best = 1e9;
    if(u.side==="enemy"){
      const cands = [p].concat(G.units.filter(a=>!a.dead && a.side==="ally"));
      for(const c of cands){ const dd = Math.hypot(c.x-u.x, c.y-u.y) - (c.kind==="player" ? 260 : 0); if(dd<best){ best=dd; tgt=c; } }
      // enemy officers & the boss hunt the player from farther away
      if(u.kind==="officer" && Math.hypot(p.x-u.x,p.y-u.y) < 1150) tgt = p;
    } else {
      const cands = G.units.filter(a=>!a.dead && a.side==="enemy");
      for(const c of cands){ const dd = Math.hypot(c.x-u.x, c.y-u.y); if(dd<best){ best=dd; tgt=c; } }
      if(!tgt){ // march on nearest enemy base
        let bb=null, bd=1e9;
        for(const b of G.bases){ if(b.side==="enemy"){ const dd=Math.hypot(b.x-u.x,b.y-u.y); if(dd<bd){bd=dd;bb=b;} } }
        if(bb) tgt = { x:bb.x, y:bb.y, r:40, kind:"base" };
      }
    }
    if(!tgt) continue;
    const dx = tgt.x-u.x, dy = tgt.y-u.y, dist = Math.hypot(dx,dy);
    const reach = (u.r||12) + (tgt.r||12) + 10;
    if(dist > reach){
      const sp = u.spd;
      u.x += dx/dist*sp*dt; u.y += dy/dist*sp*dt;
      u.angle = Math.atan2(dy,dx); u.face = dx<0?-1:1; u.walkPh += dt*(6 + sp*0.055); u.moving = true; u.speedSm = Math.min(1,(u.speedSm||0)+dt*8);
      u.stepT = (u.stepT||0) - dt;
      if(u.stepT<=0 && u.kind==="officer"){ u.stepT = 0.3; particles(u.x, u.y+u.r*0.8, 1, "#b8a888", 30, 0.4, 3); }
      // separation
      for(const o of G.units){ if(o!==u && !o.dead){ const sx=u.x-o.x, sy=u.y-o.y, sd=Math.hypot(sx,sy); if(sd>0 && sd<22){ u.x += sx/sd*26*dt; u.y += sy/sd*26*dt; } } }
    } else if(tgt.kind!=="base" && u.atkCd<=0){
      u.moving = false; u.speedSm = Math.max(0,(u.speedSm||0)-dt*8);
      u.atkCd = u.kind==="officer" ? 0.9 : 1.25;
      u.atkT = 0.25; u.atkMax = 0.25;
      const dmg = (u.dmg||7) * (0.85+Math.random()*0.3);
      if(tgt.kind==="player"){
        if(p.musouT<=0 && p.dashT<=0){
          p.hp -= dmg; p.hurtT = 0.25; p.musou = Math.min(100, p.musou+3);
          p.vx += dx/dist*120; p.vy += dy/dist*120;
          sfx.hurt(); particles(p.x,p.y-8,4,"#ff6b81",120,0.3,3);
          if(p.hp<=0){ p.hp=0; kill(p,false); }
        }
      } else {
        damage(tgt, dmg, dx/dist*140, dy/dist*140, false);
      }
    } else {
      u.moving = false; u.speedSm = Math.max(0,(u.speedSm||0)-dt*8);
    }
    u.x = clamp(u.x, 24, WORLD.w-24); u.y = clamp(u.y, 24, WORLD.h-24);
  }
  G.units = G.units.filter(u=>!u.dead);

  /* particles & texts & slashes */
  for(const pt of G.parts){ pt.life-=dt; pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.vy+=160*dt; }
  G.parts = G.parts.filter(pt=>pt.life>0);
  for(const t of G.texts){ t.life-=dt; t.y-=34*dt; }
  G.texts = G.texts.filter(t=>t.life>0);
  for(const s of G.slashes){ s.life-=dt; }
  G.slashes = G.slashes.filter(s=>s.life>0);

  /* camera — smooth follow with look-ahead so movement feels weighty, not glued */
  const vw = cv.width/DPR(), vh = cv.height/DPR();
  const lookX = (p.moving ? Math.cos(p.angle)*70*p.speedSm : 0), lookY = (p.moving ? Math.sin(p.angle)*50*p.speedSm : 0);
  const camTX = clamp(p.x + lookX - vw/2, 0, Math.max(0, WORLD.w-vw));
  const camTY = clamp(p.y + lookY - vh/2, 0, Math.max(0, WORLD.h-vh));
  const camK = Math.min(1, dt*5.5);
  if(G.camInit){ G.cam.x += (camTX-G.cam.x)*camK; G.cam.y += (camTY-G.cam.y)*camK; }
  else { G.cam.x = camTX; G.cam.y = camTY; G.camInit = true; }

  /* boss bar */
  const boss = G.bossRef;
  if(boss && !boss.dead && Math.hypot(boss.x-p.x, boss.y-p.y) < 760){
    $("bossBar").style.display="block";
    $("bossFill").style.width = Math.max(0, boss.hp/boss.maxhp*100)+"%";
  } else $("bossBar").style.display="none";

  if((G.t*2|0) !== ((G.t-dt)*2|0)) updateHUD();
}
function clamp(v,a,b){ return v<a?a : v>b?b : v; }

/* ---------------- RENDER ---------------- */
function DPR(){ return Math.min(2, window.devicePixelRatio||1); }
function resize(){
  const wrap = $("stageWrap"), r = wrap.getBoundingClientRect(), d = DPR();
  cv.width = Math.max(320, r.width)*d; cv.height = Math.max(240, r.height)*d;
}
addEventListener("resize", resize);

function draw(){
  const d = DPR();
  ctx.setTransform(d,0,0,d,0,0);
  const vw = cv.width/d, vh = cv.height/d;
  const shx = G.shake ? (Math.random()-0.5)*G.shake : 0;
  const shy = G.shake ? (Math.random()-0.5)*G.shake : 0;
  const camx = G.cam.x - shx, camy = G.cam.y - shy;
  // ground
  ctx.fillStyle = selStage.ground; ctx.fillRect(0,0,vw,vh);
  const gs = 86;
  const x0 = Math.floor(camx/gs)*gs, y0 = Math.floor(camy/gs)*gs;
  ctx.fillStyle = selStage.ground2;
  for(let x=x0; x<camx+vw+gs; x+=gs) for(let y=y0; y<camy+vh+gs; y+=gs){
    if((((x/gs)|0)+((y/gs)|0))%2===0) ctx.fillRect(x-camx, y-camy, gs, gs);
  }
  ctx.strokeStyle = selStage.grid; ctx.lineWidth = 2;
  ctx.beginPath();
  for(let x=x0; x<camx+vw+gs; x+=gs){ ctx.moveTo(x-camx, 0); ctx.lineTo(x-camx, vh); }
  for(let y=y0; y<camy+vh+gs; y+=gs){ ctx.moveTo(0, y-camy); ctx.lineTo(vw, y-camy); }
  ctx.stroke();
  // world border
  ctx.strokeStyle = "#ff7a1a88"; ctx.lineWidth = 6;
  ctx.strokeRect(-camx, -camy, WORLD.w, WORLD.h);
  // scattered shop props (deterministic)
  ctx.font = "26px serif"; ctx.textAlign = "center";
  const props = ["\uD83D\uDEDE","\uD83D\uDEE2️","\uD83D\uDCE6","\uD83D\uDE97","\uD83D\uDD29","\uD83E\uDE9C","\uD83E\uDDF0","⛽","\uD83D\uDEE0️","\uD83D\uDEA7","\uD83C\uDFD7️","\uD83E\uDE91"];
  for(let i=0;i<280;i++){
    const px = ((i*613)%(WORLD.w-120))+60, py = ((i*389)%(WORLD.h-120))+60;
    if(px<camx-50||px>camx+vw+50||py<camy-50||py>camy+vh+50) continue;
    ctx.globalAlpha = 0.5; ctx.fillText(props[i%props.length], px-camx, py-camy); ctx.globalAlpha = 1;
  }
  // bases
  for(const b of G.bases) drawBase(b, camx, camy);
  // items
  for(const it of G.items){
    const bob = Math.sin(it.t*5)*4;
    ctx.font = "24px serif";
    ctx.fillText(it.icon, it.x-camx, it.y-8+bob-camy);
    ctx.fillStyle = "#00000055"; ctx.beginPath(); ctx.ellipse(it.x-camx, it.y+4-camy, 11, 4, 0, 0, 6.3); ctx.fill();
  }
  // units sorted by y
  const all = G.units.concat([G.player]).filter(u=>!u.dead).sort((a,b)=>a.y-b.y);
  for(const u of all) drawUnit(u, camx, camy);
  // slashes
  for(const s of G.slashes){
    const a = s.life/s.max;
    ctx.save(); ctx.translate(s.x-camx, s.y-camy); ctx.rotate(s.angle);
    ctx.globalAlpha = a*0.85;
    ctx.fillStyle = s.color;
    ctx.beginPath(); ctx.moveTo(6,0);
    ctx.arc(0,0, s.range, -s.arc/2, s.arc/2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  // particles
  for(const pt of G.parts){
    ctx.globalAlpha = Math.max(0, pt.life/pt.max);
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x-camx-pt.size/2, pt.y-camy-pt.size/2, pt.size, pt.size);
  }
  ctx.globalAlpha = 1;
  // floating texts
  ctx.textAlign = "center";
  for(const t of G.texts){
    ctx.globalAlpha = Math.min(1, t.life*2);
    ctx.font = "700 "+t.size+"px 'Chakra Petch', sans-serif";
    ctx.strokeStyle = "#000"; ctx.lineWidth = 3;
    ctx.strokeText(t.txt, t.x-camx, t.y-camy);
    ctx.fillStyle = t.color; ctx.fillText(t.txt, t.x-camx, t.y-camy);
  }
  ctx.globalAlpha = 1;
  // musou aura
  const p = G.player;
  if(p.musouT>0){
    ctx.strokeStyle = "#c86bff"; ctx.lineWidth = 4; ctx.globalAlpha = 0.7+Math.sin(G.t*20)*0.3;
    ctx.beginPath(); ctx.arc(p.x-camx, p.y-camy, 60+Math.sin(G.t*14)*10, 0, 6.3); ctx.stroke(); ctx.globalAlpha = 1;
  }
  if(p.rageT>0){ ctx.fillStyle="#ff475722"; ctx.fillRect(0,0,vw,vh); }
  if(p.hurtT>0.12){ ctx.fillStyle="#ff000018"; ctx.fillRect(0,0,vw,vh); }
  drawMinimap();
}
function drawBase(b, camx, camy){
  const x = b.x-camx, y = b.y-camy, R = 150;
  if(x<-R-40||y<-R-40||x>cv.width/DPR()+R+40||y>cv.height/DPR()+R+40) return;
  const col = b.side==="ally" ? "#39c2ff" : b.side==="enemy" ? "#ff4757" : "#9fb0c3";
  ctx.fillStyle = col+"2e";
  ctx.beginPath(); ctx.arc(x,y,R,0,6.3); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([10,7]);
  ctx.beginPath(); ctx.arc(x,y,R,0,6.3); ctx.stroke(); ctx.setLineDash([]);
  if(b.cap>0){
    ctx.strokeStyle = "#ffc21a"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x,y,R-8, -Math.PI/2, -Math.PI/2 + b.cap*Math.PI*2); ctx.stroke();
  }
  // structure
  ctx.font = "44px serif"; ctx.textAlign = "center";
  ctx.fillText(b.side==="ally" ? "\uD83C\uDFED" : b.side==="enemy" ? "\uD83C\uDFDA️" : "\uD83D\uDD27", x, y+8);
  ctx.font = "700 13px 'Chakra Petch', sans-serif";
  ctx.strokeStyle = "#000"; ctx.lineWidth = 3;
  ctx.strokeText(b.name.toUpperCase(), x, y-R+22);
  ctx.fillStyle = col; ctx.fillText(b.name.toUpperCase(), x, y-R+22);
  ctx.font = "20px serif";
  ctx.fillText(b.side==="ally" ? "\uD83D\uDEA9" : b.side==="enemy" ? "☠️" : "⚪", x, y+44);
}
function drawUnit(u, camx, camy){
  const x = u.x-camx, y = u.y-camy;
  if(x<-80||y<-80||x>cv.width/DPR()+80||y>cv.height/DPR()+80) return;
  const isP = u.kind==="player";
  const t = G.t;
  /* --- animation state derived from real motion --- */
  const sm = u.speedSm!=null ? u.speedSm : (u.moving?1:0);       // 0 idle → 1 full stride
  const stride = Math.sin(u.walkPh);                              // leg swing -1..1
  const stride2 = Math.sin(u.walkPh + Math.PI);                   // opposite leg
  const runBob = Math.abs(Math.sin(u.walkPh)) * 3.2 * sm;         // body rises twice per stride
  const breathe = Math.sin(t*2.2 + (u.born||0)) * 0.9 * (1-sm);   // idle breathing
  const bob = -runBob + breathe;
  const lean = sm * 3.4;                                          // lean into the run
  const leanX = Math.cos(u.angle)*lean, leanY = Math.sin(u.angle)*lean*0.55;
  // spawn-in: units scale up + drop in instead of popping
  const age = t - (u.born||0);
  const spawnK = age < 0.32 ? (0.4 + 0.6*(age/0.32)) : 1;
  const spawnDrop = age < 0.32 ? (1-age/0.32)*-14 : 0;
  // hurt: white flash + squash-and-recoil; stun: wobble
  const hurtK = u.hurtT>0 ? Math.min(1, u.hurtT/0.18) : 0;
  const squashX = 1 + hurtK*0.22, squashY = 1 - hurtK*0.18;
  const wobble = u.stun>0 ? Math.sin(t*30)*0.14 : 0;
  // attack: wind-up then fast swing-through, eased like a real swing
  const atkMax = u.atkMax||0.25;
  const atkP = u.atkT>0 ? 1 - (u.atkT/atkMax) : 0;                // 0→1 across the swing
  const swing = u.atkT>0 ? (atkP<0.3 ? -0.9*(atkP/0.3) : -0.9 + 2.1*((atkP-0.3)/0.7)) : 0;
  const dashing = isP && u.dashT>0;
  const musouSpin = isP && u.musouT>0;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(spawnK, spawnK);
  /* shadow — shrinks/lightens as the body bobs up, grounds the character */
  const shScale = 1 - runBob*0.03;
  ctx.fillStyle = "rgba(0,0,0,"+(0.5 - runBob*0.03)+")";
  ctx.beginPath(); ctx.ellipse(0, u.r*0.85, u.r*0.95*shScale, u.r*0.36*shScale, 0, 0, 6.3); ctx.fill();
  /* legs — two feet alternating with the stride, planted under the body */
  if(sm>0.04 || isP){
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    const fx = Math.cos(u.angle), fy = Math.sin(u.angle);
    const px2 = -fy, py2 = fx; // perpendicular
    const stepLen = u.r*0.85*sm + 2;
    const lift1 = Math.max(0, stride)*3*sm, lift2 = Math.max(0, stride2)*3*sm;
    ctx.beginPath(); ctx.ellipse(fx*stride*stepLen + px2*u.r*0.42, u.r*0.78 + fy*stride*stepLen*0.4 - lift1, u.r*0.3, u.r*0.17, 0, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.ellipse(fx*stride2*stepLen - px2*u.r*0.42, u.r*0.78 + fy*stride2*stepLen*0.4 - lift2, u.r*0.3, u.r*0.17, 0, 0, 6.3); ctx.fill();
  }
  ctx.translate(leanX, leanY + bob + spawnDrop);
  ctx.rotate(wobble + (dashing ? Math.cos(u.angle)*0.0 + 0.12*Math.sin(u.angle) : 0));
  ctx.scale(squashX * (dashing?1.18:1), squashY * (dashing?0.86:1));
  /* dash / musou motion trail */
  if(dashing || musouSpin){
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = u.color;
    ctx.beginPath(); ctx.arc(-Math.cos(u.angle)*14, -8 - Math.sin(u.angle)*6, u.r*0.92, 0, 6.3); ctx.fill();
    ctx.globalAlpha = 0.14;
    ctx.beginPath(); ctx.arc(-Math.cos(u.angle)*28, -8 - Math.sin(u.angle)*12, u.r*0.85, 0, 6.3); ctx.fill();
    ctx.globalAlpha = 1;
  }
  /* body */
  ctx.fillStyle = u.hurtT>0 ? "#ffffff" : u.color;
  ctx.beginPath(); ctx.arc(0, -8, u.r, 0, 6.3); ctx.fill();
  /* subtle rim light on the lit side so bodies read round, not flat */
  ctx.save(); ctx.beginPath(); ctx.arc(0, -8, u.r, 0, 6.3); ctx.clip();
  const grad = ctx.createRadialGradient(-u.r*0.4, -8-u.r*0.5, u.r*0.2, 0, -8, u.r*1.25);
  grad.addColorStop(0, "rgba(255,255,255,0.28)"); grad.addColorStop(0.55, "rgba(255,255,255,0)"); grad.addColorStop(1, "rgba(0,0,0,0.30)");
  ctx.fillStyle = grad; ctx.fillRect(-u.r, -8-u.r, u.r*2, u.r*2);
  ctx.restore();
  ctx.lineWidth = isP?3:2; ctx.strokeStyle = isP ? "#fff" : "#00000066";
  ctx.beginPath(); ctx.arc(0, -8, u.r, 0, 6.3); ctx.stroke();
  /* weapon arm — rotates through the swing arc; at rest it bobs with the stride */
  const armBase = musouSpin ? t*16 : u.angle + swing*1.5 + Math.sin(u.walkPh)*0.12*sm;
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(Math.cos(armBase)*u.r*1.5, -8 + Math.sin(armBase)*u.r*1.5);
  ctx.stroke();
  ctx.lineCap = "butt";
  /* attack swoosh for AI too (uses the same eased swing) */
  if(u.atkT>0 && !isP && atkP>0.25){
    ctx.save(); ctx.translate(0,-8); ctx.rotate(u.angle);
    ctx.globalAlpha = 0.45*(1-atkP*0.5); ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.moveTo(4,0); ctx.arc(0,0,u.r+26,-1+swing,0.6+swing); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.globalAlpha=1;
  }
  /* icon — counter-bobs slightly against the body for a hand-animated feel */
  ctx.font = (u.r*1.15)+"px serif"; ctx.textAlign = "center";
  ctx.fillText(u.icon, 0, -8 - bob*0.4 + u.r*0.42);
  ctx.restore();

  /* --- labels & bars (unscaled, screen space) --- */
  if(u.hp < u.maxhp){
    const w = u.kind==="officer" ? 64 : 30, pct = Math.max(0, u.hp/u.maxhp);
    ctx.fillStyle = "#000000aa"; ctx.fillRect(x-w/2, y-u.r-24+bob, w, 5);
    ctx.fillStyle = u.kind==="officer" ? (u.side==="ally" ? "#39c2ff" : "#ff4757") : (u.side==="ally" ? "#39c2ff" : "#ff8a5c");
    ctx.fillRect(x-w/2, y-u.r-24+bob, w*pct, 5);
  }
  if(u.kind==="officer"){
    ctx.font = "700 12px 'Chakra Petch', sans-serif"; ctx.textAlign = "center";
    ctx.strokeStyle = "#000"; ctx.lineWidth = 3;
    ctx.strokeText(u.name, x, y-u.r-30+bob);
    ctx.fillStyle = u.side==="ally" ? "#aee6ff" : "#ffb3ba"; ctx.fillText(u.name, x, y-u.r-30+bob);
  }
  if(isP){
    ctx.font = "700 12px 'Chakra Petch', sans-serif"; ctx.textAlign = "center";
    ctx.strokeStyle = "#000"; ctx.lineWidth = 3;
    const label = u.name + " · Lv" + u.level;
    ctx.strokeText(label, x, y-u.r-26+bob);
    ctx.fillStyle = "#ffc21a"; ctx.fillText(label, x, y-u.r-26+bob);
    const boss = G.bossRef;
    if(boss && !boss.dead){
      const ba = Math.atan2(boss.y-u.y, boss.x-u.x);
      ctx.save(); ctx.translate(x, y-52+bob); ctx.rotate(ba);
      ctx.fillStyle = "#ff4757"; ctx.beginPath(); ctx.moveTo(10,0); ctx.lineTo(-5,-5); ctx.lineTo(-5,5); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
}
function drawMinimap(){
  const w = mm.width, h = mm.height, sx = w/WORLD.w, sy = h/WORLD.h;
  mmx.fillStyle = "#10151d"; mmx.fillRect(0,0,w,h);
  for(const b of G.bases){
    mmx.fillStyle = b.side==="ally" ? "#39c2ff" : b.side==="enemy" ? "#ff4757" : "#9fb0c3";
    mmx.fillRect(b.x*sx-5, b.y*sy-5, 10, 10);
  }
  for(const u of G.units){
    if(u.dead) continue;
    mmx.fillStyle = u.kind==="officer" ? (u.side==="ally" ? "#39c2ff" : "#ff2d55") : (u.side==="ally" ? "#2e7fb8" : "#8a4b3a");
    mmx.fillRect(u.x*sx-1.5, u.y*sy-1.5, 3, 3);
  }
  const p = G.player;
  mmx.fillStyle = "#ffc21a"; mmx.beginPath(); mmx.arc(p.x*sx, p.y*sy, 4, 0, 6.3); mmx.fill();
  mmx.strokeStyle = "#fff"; mmx.lineWidth = 1; mmx.stroke();
}

/* ---------------- HUD / FLOW ---------------- */
function fmtT(s){ s=Math.floor(s); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function updateHUD(){
  if(!G) return;
  const p = G.player;
  $("hpFill").style.width = Math.max(0, p.hp/p.maxhp*100)+"%";
  $("hpFill").classList.toggle("low", p.hp/p.maxhp<0.3);
  $("msFill").style.width = p.musou+"%";
  $("msFill").classList.toggle("full", p.musou>=100);
  $("tMusou").classList.toggle("ready", p.musou>=100);
  $("koCount").textContent = G.ko;
  $("comboCount").textContent = G.combo;
  $("timeDisp").textContent = fmtT(G.t);
  $("hudLvl").textContent = "LV " + p.level + " · " + DIFFS[selDiff].label.toUpperCase() + " · " + selWeapon.name.toUpperCase();
}
function loop(ts){
  if(!G) return;
  const dt = Math.min(0.033, (ts-lastT)/1000 || 0.016);
  lastT = ts;
  if(!G.paused && !G.over) update(dt);
  draw();
  raf = requestAnimationFrame(loop);
}
function endGame(win){
  if(G.over) return;
  G.over = true;
  const p = G.player;
  if(win){ banner("VICTORY!", ""); sfx.capture(); particles(p.x,p.y,60,"#ffc21a",300,1,5); }
  let score = G.ko*10 + G.maxCombo*4 + G.officersDown*160 + G.basesTaken*120 + Math.max(0, 900-G.t) + (win?600:0);
  const rank = !win ? "—" : score>2600 ? "S" : score>2000 ? "A" : score>1450 ? "B" : score>900 ? "C" : "D";
  $("endTitle").textContent = win ? "\uD83C\uDFC6 Victory!" : "\uD83D\uDC80 Defeated";
  $("endTitle").style.color = win ? "#ffc21a" : "#ff4757";
  $("endRank").textContent = win ? rank : "✖";
  $("endMsg").textContent = win
    ? (selStage.bossName||BOSS.name) + " is scrap metal. The shop belongs to the Dahle crew once more!"
    : selChar.name + " was overwhelmed by the Rust Horde after " + G.ko + " K.O.s. The shop still needs a hero…";
  $("stKO").textContent = G.ko;
  $("stCombo").textContent = G.maxCombo + " hits";
  $("stOff").textContent = G.officersDown;
  $("stBase").textContent = G.basesTaken;
  $("stTime").textContent = fmtT(G.t);
  /* --- War Record: progression, unlocks, daily contract --- */
  const bonusNotes = [];
  RECORD.bestKO = Math.max(RECORD.bestKO, G.ko);
  if(!win) RECORD.streak = 0;
  if(win){
    RECORD.totalWins++;
    RECORD.streak++;
    RECORD.bestStreak = Math.max(RECORD.bestStreak, RECORD.streak);
    RECORD.warriorWins[selChar.id] = (RECORD.warriorWins[selChar.id]||0) + 1;
    RECORD.wins[selStage.id] = (RECORD.wins[selStage.id]||0) + 1;
    /* weekly campaign progress */
    syncWeek();
    if(!RECORD.weekDone){
      RECORD.weekWins++;
      if(RECORD.weekWins >= WEEK_GOAL){
        RECORD.weekDone = true;
        RECORD.weeksWon++;
        bonusNotes.push("\uD83C\uDFC5 Weekly Campaign cleared — Golden Wrench of the Week earned! See it in the Dynasty Hall.");
      }
    }
    if(!RECORD.warforge){
      RECORD.warforge = true;
      bonusNotes.push("\uD83D\uDD13 War Forge Mk. IV unlocked in the Weapon Forge!");
      renderWeaponLock();
    }
    const c = dailyContract();
    if(RECORD.contractDate !== c.key && selChar === WARRIORS[c.w] && selStage === STAGES[c.s] && DIFF_ORDER.indexOf(selDiff) >= DIFF_ORDER.indexOf(c.d)){
      RECORD.contractDate = c.key;
      RECORD.contracts++;
      bonusNotes.push("\uD83D\uDCCB Daily Contract cleared! A new contract posts tomorrow.");
    }
  }
  $("endBonus").textContent = bonusNotes.join(" ");
  saveRecord();
  renderRecord();
  setTimeout(()=>{ if(G && G.over) $("endOverlay").classList.remove("hidden"); }, win?900:600);
}
function togglePause(){
  if(!G || G.over) return;
  G.paused = !G.paused;
  $("pauseOverlay").classList.toggle("hidden", !G.paused);
}
function startGame(){
  audio();
  $("menuScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  $("endOverlay").classList.add("hidden");
  $("pauseOverlay").classList.add("hidden");
  newGame();
  resize();
  if(raf) cancelAnimationFrame(raf);
  lastT = performance.now();
  raf = requestAnimationFrame(loop);
}
function toMenu(){
  if(raf) cancelAnimationFrame(raf);
  G = null;
  $("gameScreen").classList.add("hidden");
  $("menuScreen").classList.remove("hidden");
}
$("startBtn").addEventListener("click", startGame);
$("againBtn").addEventListener("click", startGame);
$("restartBtn").addEventListener("click", startGame);
$("menuBtn").addEventListener("click", toMenu);
$("pauseMenuBtn").addEventListener("click", toMenu);
$("quitBtn").addEventListener("click", toMenu);
$("pauseBtn").addEventListener("click", togglePause);
$("resumeBtn").addEventListener("click", togglePause);
`,`
(function(){
  "use strict";
  var KEY = "tool-warriors-owner-stats-v1";
  var APP_NAME = "Tool Warriors\\u2122 \\u2014 Dynasty of the Shop";
  function todayStr(){
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  }
  function fresh(){ return { visits:0, clicks:0, totalMs:0, sessionsToday:0, today:todayStr(), lastVisit:null }; }
  function load(){
    try{
      var raw = localStorage.getItem(KEY);
      if(!raw) return fresh();
      var d = JSON.parse(raw);
      if(!d || typeof d !== "object" || Array.isArray(d)) return fresh();
      var s = fresh();
      var num = function(v){ var n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
      s.visits = Math.floor(num(d.visits));
      s.clicks = Math.floor(num(d.clicks));
      s.totalMs = num(d.totalMs);
      s.sessionsToday = Math.floor(num(d.sessionsToday));
      s.today = typeof d.today === "string" && d.today ? d.today : todayStr();
      s.lastVisit = (typeof d.lastVisit === "number" && Number.isFinite(d.lastVisit) && d.lastVisit > 0) ? d.lastVisit : (typeof d.lastVisit === "string" && d.lastVisit ? d.lastVisit : null);
      return s;
    }catch(e){ return fresh(); }
  }
  function save(){
    try{ localStorage.setItem(KEY, JSON.stringify(stats)); }catch(e){}
  }
  var stats = load();
  /* --- record this visit / session --- */
  var t = todayStr();
  if(stats.today !== t){ stats.today = t; stats.sessionsToday = 0; }
  stats.visits += 1;
  stats.sessionsToday += 1;
  stats.lastVisit = Date.now();
  save();

  /* --- usage time: count only while the page is visible --- */
  var lastTick = (document.visibilityState === "visible") ? Date.now() : null;
  function accrue(){
    if(lastTick === null) return;
    var now = Date.now();
    var delta = now - lastTick;
    if(delta > 0 && delta < 10000) stats.totalMs += delta;
    lastTick = now;
  }
  setInterval(function(){
    if(document.visibilityState === "visible"){
      if(lastTick === null) lastTick = Date.now();
      else { accrue(); save(); if(panelOpen) render(); }
    }
  }, 1000);
  document.addEventListener("visibilitychange", function(){
    if(document.visibilityState === "hidden"){ accrue(); lastTick = null; save(); }
    else { lastTick = Date.now(); }
  });
  window.addEventListener("beforeunload", function(){ accrue(); save(); });
  window.addEventListener("pagehide", function(){ accrue(); save(); });

  /* --- clicks / taps anywhere in the app (clicks inside the owner panel itself don't count) --- */
  document.addEventListener("click", function(e){
    var panelEl = document.getElementById("ownerStatsPanel");
    if(panelEl && e.target && panelEl.contains(e.target)) return;
    stats.clicks += 1;
    save();
    if(panelOpen) render();
  }, true);

  /* --- formatting --- */
  function fmtDuration(ms){
    var totalSec = Math.floor((Number(ms) || 0) / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    return h + "h " + m + "m " + s + "s";
  }
  function fmtLastVisit(v){
    if(!v) return "\\u2014";
    var d = new Date(v);
    if(isNaN(d.getTime())) return "\\u2014";
    return d.toLocaleString();
  }

  /* --- panel --- */
  var panel = document.getElementById("ownerStatsPanel");
  var panelOpen = false;
  function render(){
    // fold in any visible time accrued since the last tick so the numbers are current
    if(document.visibilityState === "visible" && lastTick !== null){
      var now = Date.now();
      var delta = now - lastTick;
      if(delta > 0 && delta < 10000){
        // show the live total without double-counting: render uses totalMs + pending delta
        document.getElementById("osTotalTime").textContent = fmtDuration(stats.totalMs + delta);
        var avg = stats.visits > 0 ? (stats.totalMs + delta) / stats.visits : 0;
        document.getElementById("osAvgSession").textContent = fmtDuration(avg);
      } else {
        document.getElementById("osTotalTime").textContent = fmtDuration(stats.totalMs);
        document.getElementById("osAvgSession").textContent = fmtDuration(stats.visits > 0 ? stats.totalMs / stats.visits : 0);
      }
    } else {
      document.getElementById("osTotalTime").textContent = fmtDuration(stats.totalMs);
      document.getElementById("osAvgSession").textContent = fmtDuration(stats.visits > 0 ? stats.totalMs / stats.visits : 0);
    }
    document.getElementById("osVisits").textContent = stats.visits;
    document.getElementById("osClicks").textContent = stats.clicks;
    document.getElementById("osSessionsToday").textContent = stats.sessionsToday;
    document.getElementById("osLastVisit").textContent = fmtLastVisit(stats.lastVisit);
  }
  function openPanel(){
    panelOpen = true;
    render();
    panel.hidden = false;
    panel.classList.add("open");
  }
  function closePanel(){
    panelOpen = false;
    panel.classList.remove("open");
    panel.hidden = true;
    if(window.location.hash === "#owner-stats"){
      try{ history.replaceState(null, "", window.location.pathname + window.location.search); }catch(e){}
    }
  }
  document.getElementById("osCloseBtn").addEventListener("click", function(){ closePanel(); });
  panel.addEventListener("click", function(e){ if(e.target === panel) closePanel(); });
  document.getElementById("osResetBtn").addEventListener("click", function(){
    stats.visits = 0;
    stats.clicks = 0;
    stats.totalMs = 0;
    stats.sessionsToday = 0;
    stats.today = todayStr();
    stats.lastVisit = null;
    lastTick = (document.visibilityState === "visible") ? Date.now() : null;
    save();
    render();
  });

  /* open via #owner-stats */
  function checkHash(){ if(window.location.hash === "#owner-stats") openPanel(); }
  window.addEventListener("hashchange", checkHash);
  checkHash();

  /* open via triple-tap / triple-click on the app title/logo */
  var tapCount = 0, tapTimer = null;
  function noteTitleTap(){
    tapCount += 1;
    if(tapTimer) clearTimeout(tapTimer);
    tapTimer = setTimeout(function(){ tapCount = 0; }, 700);
    if(tapCount >= 3){ tapCount = 0; if(tapTimer) clearTimeout(tapTimer); openPanel(); }
  }
  var titles = document.querySelectorAll(".hero h1");
  for(var i = 0; i < titles.length; i++){
    titles[i].addEventListener("click", noteTitleTap);
  }
})();
`];var Wp=`
(function(){
  "use strict";
  var ADS = [
    { name: "Grand Tool Auto: Houston™", hook: "Open-world Houston", href: "../grand-tool-auto-houston/" },
    { name: "Tool Kombat™", hook: "Tool-vs-tool arena fighting", href: "../tool-kombat/" },
    { name: "Legend of the Master Wrench™", hook: "Quest for the one true wrench", href: "../legend-of-the-master-wrench/" },
    { name: "Dahle Arcade™", hook: "Every Dahle game in one arcade", href: "../dahle-arcade-all-my-games/" },
    { name: "Toolcraft™", hook: "Build, craft and battle — tool edition", href: "../toolcraft/" }
  ];
  var nameEl = document.getElementById("houseAdName");
  var hookEl = document.getElementById("houseAdHook");
  var playEl = document.getElementById("houseAdPlay");
  var dotsEl = document.getElementById("houseAdDots");
  if (!nameEl || !hookEl || !playEl || !dotsEl) return;
  var idx = 0, timer = null;
  function render(){
    var ad = ADS[idx];
    if (!ad) return;
    nameEl.textContent = ad.name;
    hookEl.textContent = ad.hook;
    playEl.setAttribute("href", ad.href);
    for (var i = 0; i < dotsEl.children.length; i++) {
      var dot = dotsEl.children[i];
      if (dot) dot.classList.toggle("on", i === idx);
    }
  }
  function go(n){ idx = ((n % ADS.length) + ADS.length) % ADS.length; render(); }
  function restart(){
    if (timer) clearInterval(timer);
    timer = setInterval(function(){ go(idx + 1); }, 5000);
  }
  ADS.forEach(function(ad, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "housead-dot" + (i === 0 ? " on" : "");
    b.setAttribute("aria-label", "Show house ad " + (i + 1) + ": " + ad.name);
    b.addEventListener("click", function(){ go(i); restart(); });
    dotsEl.appendChild(b);
  });
  render();
  restart();
})();
`;var Fp="tool-warriors-dynasty-of-the-shop-visitor-id",$p="tool-warriors-dynasty-of-the-shop-install-counted",Ip=!1;function Pp(){let t=ks(null);return Aa(()=>{if(Ip)return;Ip=!0;let e=t.current;if(!e)return;e.innerHTML=Zp;for(let n of[...Jp,Wp]){let a=document.createElement("script");a.textContent=n,e.appendChild(a)}Pg(),ev()},[]),Wt("div",{ref:t})}function Ig(){try{let t=localStorage.getItem(Fp);if(t)return t;let e=crypto.randomUUID();return localStorage.setItem(Fp,e),e}catch{return crypto.randomUUID()}}function Pg(){let t=Ig(),e=null,n=0,a=document.visibilityState==="visible"?Date.now():null,l=()=>Math.floor(n+(a!==null?(Date.now()-a)/1000:0)),i=()=>{if(a!==null)n+=(Date.now()-a)/1000,a=null},s=()=>{if(!e)return;ga.audienceHeartbeat({sessionId:e,seconds:l()}).catch(()=>{})};ga.startAudienceSession({visitorId:t}).then((c)=>{e=c.sessionId,s()}).catch(()=>{}),window.setInterval(s,15000),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")i(),s();else if(a===null)a=Date.now()}),window.addEventListener("pagehide",()=>{i(),s()});let o=()=>{try{if(localStorage.getItem($p))return;localStorage.setItem($p,"1")}catch{return}ga.recordInstall({}).catch(()=>{})};window.addEventListener("appinstalled",o);let u=window.navigator;if(window.matchMedia("(display-mode: standalone)").matches||u.standalone===!0)o()}function tv(t){let e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),a=Math.floor(e%3600/60),l=e%60;return n>0?`${n}h ${a}m ${l}s`:a>0?`${a}m ${l}s`:`${l}s`}async function Dr(){try{let t=await ga.getAudienceStats({}),e=["today","yesterday","last7Days","allTime"];for(let n of e){let a=t[n],l={visitors:String(a.visitors),visits:String(a.visits),installs:String(a.installs),avg:tv(a.avgSessionSeconds)};for(let[i,s]of Object.entries(l)){let o=document.querySelector(`[data-srv="${n}.${i}"]`);if(o)o.textContent=s}}}catch{}}function ev(){let t=document.getElementById("ownerStatsPanel");if(t){if(new MutationObserver(()=>{if(t.classList.contains("open"))Dr()}).observe(t,{attributes:!0,attributeFilter:["class","hidden"]}),t.classList.contains("open"))Dr()}let e=document.getElementById("srvResetBtn");if(e){let n=!1,a;e.addEventListener("click",()=>{if(!n){n=!0,e.textContent="Tap again to confirm reset",a=window.setTimeout(()=>{n=!1,e.textContent="Reset stats"},4000);return}window.clearTimeout(a),n=!1,e.textContent="Reset stats",ga.resetAudienceStats({}).catch(()=>{}).then(()=>Dr())})}}var tm=document.querySelector("[data-generated-space-root]");if(!tm)throw Error("missing generated space root element");Or(tm).render(Wt(Rs,{children:Wt(Gs,{client:ht,children:Wt("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Wt(Pp,{})})})}));
