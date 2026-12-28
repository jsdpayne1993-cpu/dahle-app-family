var ap=Object.defineProperty;var lp=(t,e,n)=>{for(var a in e)ap(t,a,{get:e[a],set:n[a],enumerable:!0,configurable:!0})};var We={};lp(We,{unstable_now:()=>Kt,unstable_IdlePriority:()=>Vl,unstable_ImmediatePriority:()=>Zl,unstable_LowPriority:()=>Fl,unstable_NormalPriority:()=>Ie,unstable_Profiling:()=>Uu,unstable_UserBlockingPriority:()=>Jl,unstable_cancelCallback:()=>Wl,unstable_forceFrameRate:()=>Nu,unstable_getCurrentPriorityLevel:()=>Il,unstable_next:()=>Hu,unstable_requestPaint:()=>$l,unstable_runWithPriority:()=>Lu,unstable_scheduleCallback:()=>$e,unstable_shouldYield:()=>ti,unstable_wrapCallback:()=>qu},{unstable_now:(Bx)=>Kt=Bx,unstable_IdlePriority:(Bx)=>Vl=Bx,unstable_ImmediatePriority:(Bx)=>Zl=Bx,unstable_LowPriority:(Bx)=>Fl=Bx,unstable_NormalPriority:(Bx)=>Ie=Bx,unstable_Profiling:(Bx)=>Uu=Bx,unstable_UserBlockingPriority:(Bx)=>Jl=Bx,unstable_cancelCallback:(Bx)=>Wl=Bx,unstable_forceFrameRate:(Bx)=>Nu=Bx,unstable_getCurrentPriorityLevel:(Bx)=>Il=Bx,unstable_next:(Bx)=>Hu=Bx,unstable_requestPaint:(Bx)=>$l=Bx,unstable_runWithPriority:(Bx)=>Lu=Bx,unstable_scheduleCallback:(Bx)=>$e=Bx,unstable_shouldYield:(Bx)=>ti=Bx,unstable_wrapCallback:(Bx)=>qu=Bx});var Te=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}};var ip=class extends Te{#t;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t();return window.addEventListener("visibilitychange",e,!1),()=>{window.removeEventListener("visibilitychange",e)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t((e)=>{if(typeof e==="boolean")this.setFocused(e);else this.onFocus()})}setFocused(t){if(this.#t!==t)this.#t=t,this.onFocus()}onFocus(){let t=this.isFocused();this.listeners.forEach((e)=>{e(t)})}isFocused(){if(typeof this.#t==="boolean")return this.#t;return globalThis.document?.visibilityState!=="hidden"}},zl=new ip;var rp={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:(t)=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:(t)=>clearInterval(t)},sp=class{#t=rp;#e=!1;setTimeoutProvider(t){this.#t=t}setTimeout(t,e){return this.#t.setTimeout(t,e)}clearTimeout(t){this.#t.clearTimeout(t)}setInterval(t,e){return this.#t.setInterval(t,e)}clearInterval(t){this.#t.clearInterval(t)}},ba=new sp;function Oo(t){setTimeout(t,0)}var zo=typeof window>"u"||"Deno"in globalThis;function mt(){}function ko(t,e){return typeof t==="function"?t(e):t}function Go(t){return typeof t==="number"&&t>=0&&t!==1/0}function _o(t,e){return Math.max(t+(e||0)-Date.now(),0)}function xa(t,e){return typeof t==="function"?t(e):t}function Uo(t,e){return typeof t==="function"?t(e):t}function Er(t,e){let{type:n="all",exact:a,fetchStatus:l,predicate:i,queryKey:r,stale:s}=t;if(r){if(a){if(e.queryHash!==Sa(r,e.options))return!1}else if(!Bn(e.queryKey,r))return!1}if(n!=="all"){let c=e.isActive();if(n==="active"&&!c)return!1;if(n==="inactive"&&c)return!1}if(typeof s==="boolean"&&e.isStale()!==s)return!1;if(l&&l!==e.state.fetchStatus)return!1;if(i&&!i(e))return!1;return!0}function Tr(t,e){let{exact:n,status:a,predicate:l,mutationKey:i}=t;if(i){if(!e.options.mutationKey)return!1;if(n){if(An(e.options.mutationKey)!==An(i))return!1}else if(!Bn(e.options.mutationKey,i))return!1}if(a&&e.state.status!==a)return!1;if(l&&!l(e))return!1;return!0}function Sa(t,e){return(e?.queryKeyHashFn||An)(t)}function An(t){return JSON.stringify(t,(e,n)=>wr(n)?Object.keys(n).sort().reduce((a,l)=>(a[l]=n[l],a),{}):n)}function Bn(t,e){if(t===e)return!0;if(typeof t!==typeof e)return!1;if(t&&e&&typeof t==="object"&&typeof e==="object")return Object.keys(e).every((n)=>Bn(t[n],e[n]));return!1}var cp=Object.prototype.hasOwnProperty;function No(t,e,n=0){if(t===e)return t;if(n>500)return e;let a=Co(t)&&Co(e);if(!a&&!(wr(t)&&wr(e)))return e;let i=(a?t:Object.keys(t)).length,r=a?e:Object.keys(e),s=r.length,c=a?Array(s):{},u=0;for(let m=0;m<s;m++){let y=a?m:r[m],d=t[y],h=e[y];if(d===h){if(c[y]=d,a?m<i:cp.call(t,y))u++;continue}if(d===null||h===null||typeof d!=="object"||typeof h!=="object"){c[y]=h;continue}let b=No(d,h,n+1);if(c[y]=b,b===d)u++}return i===s&&u===i?t:c}function Co(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function wr(t){if(!Do(t))return!1;let e=t.constructor;if(e===void 0)return!0;let n=e.prototype;if(!Do(n))return!1;if(!n.hasOwnProperty("isPrototypeOf"))return!1;if(Object.getPrototypeOf(t)!==Object.prototype)return!1;return!0}function Do(t){return Object.prototype.toString.call(t)==="[object Object]"}function Ho(t){return new Promise((e)=>{ba.setTimeout(e,t)})}function Lo(t,e,n){if(typeof n.structuralSharing==="function")return n.structuralSharing(t,e);else if(n.structuralSharing!==!1)return No(t,e);return e}function qo(t,e,n=0){let a=[...t,e];return n&&a.length>n?a.slice(1):a}function Po(t,e,n=0){let a=[e,...t];return n&&a.length>n?a.slice(0,-1):a}var wa=Symbol();function kl(t,e){if(!t.queryFn&&e?.initialPromise)return()=>e.initialPromise;if(!t.queryFn||t.queryFn===wa)return()=>Promise.reject(Error(`Missing queryFn: '${t.queryHash}'`));return t.queryFn}function jo(t,e,n){let a=!1,l;return Object.defineProperty(t,"signal",{enumerable:!0,get:()=>{if(l??=e(),a)return l;if(a=!0,l.aborted)n();else l.addEventListener("abort",n,{once:!0});return l}}),t}var Gl=(()=>{let t=()=>zo;return{isServer(){return t()},setIsServer(e){t=e}}})();function Qo(){let t,e,n=new Promise((l,i)=>{t=l,e=i});n.status="pending",n.catch(()=>{});function a(l){Object.assign(n,l),delete n.resolve,delete n.reject}return n.resolve=(l)=>{a({status:"fulfilled",value:l}),t(l)},n.reject=(l)=>{a({status:"rejected",reason:l}),e(l)},n}var op=Oo;function up(){let t=[],e=0,n=(s)=>{s()},a=(s)=>{s()},l=op,i=(s)=>{if(e)t.push(s);else l(()=>{n(s)})},r=()=>{let s=t;if(t=[],s.length)l(()=>{a(()=>{s.forEach((c)=>{n(c)})})})};return{batch:(s)=>{let c;e++;try{c=s()}finally{if(e--,!e)r()}return c},batchCalls:(s)=>(...c)=>{i(()=>{s(...c)})},schedule:i,setNotifyFunction:(s)=>{n=s},setBatchNotifyFunction:(s)=>{a=s},setScheduler:(s)=>{l=s}}}var J=up();var fp=class extends Te{#t=!0;#e;#n;constructor(){super();this.#n=(t)=>{if(typeof window<"u"&&window.addEventListener){let e=()=>t(!0),n=()=>t(!1);return window.addEventListener("online",e,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",e),window.removeEventListener("offline",n)}}return}}onSubscribe(){if(!this.#e)this.setEventListener(this.#n)}onUnsubscribe(){if(!this.hasListeners())this.#e?.(),this.#e=void 0}setEventListener(t){this.#n=t,this.#e?.(),this.#e=t(this.setOnline.bind(this))}setOnline(t){if(this.#t!==t)this.#t=t,this.listeners.forEach((n)=>{n(t)})}isOnline(){return this.#t}},Rn=new fp;function dp(t){return Math.min(1000*2**t,30000)}function Ar(t){return(t??"online")==="online"?Rn.isOnline():!0}var _l=class extends Error{constructor(t){super("CancelledError");this.revert=t?.revert,this.silent=t?.silent}};function Ul(t){let e=!1,n=0,a,l=Qo(),i=()=>l.status!=="pending",r=(x)=>{if(!i()){let B=new _l(x);d(B),t.onCancel?.(B)}},s=()=>{e=!0},c=()=>{e=!1},u=()=>zl.isFocused()&&(t.networkMode==="always"||Rn.isOnline())&&t.canRun(),m=()=>Ar(t.networkMode)&&t.canRun(),y=(x)=>{if(!i())a?.(),l.resolve(x)},d=(x)=>{if(!i())a?.(),l.reject(x)},h=()=>new Promise((x)=>{a=(B)=>{if(i()||u())x(B)},t.onPause?.()}).then(()=>{if(a=void 0,!i())t.onContinue?.()}),b=()=>{if(i())return;let x,B=n===0?t.initialPromise:void 0;try{x=B??t.fn()}catch(f){x=Promise.reject(f)}Promise.resolve(x).then(y).catch((f)=>{if(i())return;let o=t.retry??(Gl.isServer()?0:3),p=t.retryDelay??dp,g=typeof p==="function"?p(n,f):p,w=o===!0||typeof o==="number"&&n<o||typeof o==="function"&&o(n,f);if(e||!w){d(f);return}n++,t.onFail?.(n,f),Ho(g).then(()=>u()?void 0:h()).then(()=>{if(e)d(f);else b()})})};return{promise:l,status:()=>l.status,cancel:r,continue:()=>(a?.(),l),cancelRetry:s,continueRetry:c,canStart:m,start:()=>{if(m())b();else h().then(b);return l}}}var Nl=class{#t;destroy(){this.clearGcTimeout()}scheduleGc(){if(this.clearGcTimeout(),Go(this.gcTime))this.#t=ba.setTimeout(()=>{this.optionalRemove()},this.gcTime)}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(Gl.isServer()?1/0:300000))}clearGcTimeout(){if(this.#t!==void 0)ba.clearTimeout(this.#t),this.#t=void 0}};function Xo(t){return{onFetch:(e,n)=>{let a=e.options,l=e.fetchOptions?.meta?.fetchMore?.direction,i=e.state.data?.pages||[],r=e.state.data?.pageParams||[],s={pages:[],pageParams:[]},c=0,u=async()=>{let m=!1,y=(b)=>{jo(b,()=>e.signal,()=>m=!0)},d=kl(e.options,e.fetchOptions),h=async(b,x,B)=>{if(m)return Promise.reject(e.signal.reason);if(x==null&&b.pages.length)return Promise.resolve(b);let o=(()=>{let T={client:e.client,queryKey:e.queryKey,pageParam:x,direction:B?"backward":"forward",meta:e.options.meta};return y(T),T})(),p=await d(o),{maxPages:g}=e.options,w=B?Po:qo;return{pages:w(b.pages,p,g),pageParams:w(b.pageParams,x,g)}};if(l&&i.length){let b=l==="backward",x=b?hp:Yo,B={pages:i,pageParams:r},f=x(a,B);s=await h(B,f,b)}else{let b=t??i.length;do{let x=c===0?r[0]??a.initialPageParam:Yo(a,s);if(c>0&&x==null)break;s=await h(s,x),c++}while(c<b)}return s};if(e.options.persister)e.fetchFn=()=>e.options.persister?.(u,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n);else e.fetchFn=u}}}function Yo(t,{pages:e,pageParams:n}){let a=e.length-1;return e.length>0?t.getNextPageParam(e[a],e,n[a],n):void 0}function hp(t,{pages:e,pageParams:n}){return e.length>0?t.getPreviousPageParam?.(e[0],e,n[0],n):void 0}var Zo=class extends Nl{#t;#e;#n;#l;#i;#a;#c;#r;constructor(t){super();this.#r=!1,this.#c=t.defaultOptions,this.setOptions(t.options),this.observers=[],this.#i=t.client,this.#l=this.#i.getQueryCache(),this.queryKey=t.queryKey,this.queryHash=t.queryHash,this.#e=Vo(this.options),this.state=t.state??this.#e,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#t}get promise(){return this.#a?.promise}setOptions(t){if(this.options={...this.#c,...t},t?._type)this.#t=t._type;if(this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=Vo(this.options);if(e.data!==void 0)this.setState(Ko(e.data,e.dataUpdatedAt)),this.#e=e}}optionalRemove(){if(!this.observers.length&&this.state.fetchStatus==="idle")this.#l.remove(this)}setData(t,e){let n=Lo(this.state.data,t,this.options);return this.#s({data:n,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),n}setState(t){this.#s({type:"setState",state:t})}cancel(t){let e=this.#a?.promise;return this.#a?.cancel(t),e?e.then(mt).catch(mt):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return this.#e}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some((t)=>Uo(t.options.enabled,this)!==!1)}isDisabled(){if(this.getObserversCount()>0)return!this.isActive();return this.options.queryFn===wa||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){if(this.getObserversCount()>0)return this.observers.some((t)=>xa(t.options.staleTime,this)==="static");return!1}isStale(){if(this.getObserversCount()>0)return this.observers.some((t)=>t.getCurrentResult().isStale);return this.state.data===void 0||this.state.isInvalidated}isStaleByTime(t=0){if(this.state.data===void 0)return!0;if(t==="static")return!1;if(this.state.isInvalidated)return!0;return!_o(this.state.dataUpdatedAt,t)}onFocus(){this.observers.find((e)=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find((e)=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(t){if(!this.observers.includes(t))this.observers.push(t),this.clearGcTimeout(),this.#l.notify({type:"observerAdded",query:this,observer:t})}removeObserver(t){if(this.observers.includes(t)){if(this.observers=this.observers.filter((e)=>e!==t),!this.observers.length){if(this.#a)if(this.#r||this.#o())this.#a.cancel({revert:!0});else this.#a.cancelRetry();this.scheduleGc()}this.#l.notify({type:"observerRemoved",query:this,observer:t})}}getObserversCount(){return this.observers.length}#o(){return this.state.fetchStatus==="paused"&&this.state.status==="pending"}invalidate(){if(!this.state.isInvalidated)this.#s({type:"invalidate"})}async fetch(t,e){if(this.state.fetchStatus!=="idle"&&this.#a?.status()!=="rejected"){if(this.state.data!==void 0&&e?.cancelRefetch)this.cancel({silent:!0});else if(this.#a)return this.#a.continueRetry(),this.#a.promise}if(t)this.setOptions(t);if(!this.options.queryFn){let c=this.observers.find((u)=>u.options.queryFn);if(c)this.setOptions(c.options)}let n=new AbortController,a=(c)=>{Object.defineProperty(c,"signal",{enumerable:!0,get:()=>(this.#r=!0,n.signal)})},l=()=>{let c=kl(this.options,e),m=(()=>{let y={client:this.#i,queryKey:this.queryKey,meta:this.meta};return a(y),y})();if(this.#r=!1,this.options.persister)return this.options.persister(c,m,this);return c(m)},r=(()=>{let c={fetchOptions:e,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:l};return a(c),c})();if((this.#t==="infinite"?Xo(this.options.pages):this.options.behavior)?.onFetch(r,this),this.#n=this.state,this.state.fetchStatus==="idle"||this.state.fetchMeta!==r.fetchOptions?.meta)this.#s({type:"fetch",meta:r.fetchOptions?.meta});this.#a=Ul({initialPromise:e?.initialPromise,fn:r.fetchFn,onCancel:(c)=>{if(c instanceof _l&&c.revert)this.setState({...this.#n,fetchStatus:"idle"});n.abort()},onFail:(c,u)=>{this.#s({type:"failed",failureCount:c,error:u})},onPause:()=>{this.#s({type:"pause"})},onContinue:()=>{this.#s({type:"continue"})},retry:r.options.retry,retryDelay:r.options.retryDelay,networkMode:r.options.networkMode,canRun:()=>!0});try{let c=await this.#a.start();if(c===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(c),this.#l.config.onSuccess?.(c,this),this.#l.config.onSettled?.(c,this.state.error,this),c}catch(c){if(c instanceof _l){if(c.silent)return this.#a.promise;else if(c.revert){if(this.state.data===void 0)throw c;return this.state.data}}throw this.#s({type:"error",error:c}),this.#l.config.onError?.(c,this),this.#l.config.onSettled?.(this.state.data,c,this),c}finally{this.scheduleGc()}}#s(t){let e=(n)=>{switch(t.type){case"failed":return{...n,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...pp(n.data,this.options),fetchMeta:t.meta??null};case"success":let a={...n,...Ko(t.data,t.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return this.#n=t.manual?a:void 0,a;case"error":let l=t.error;return{...n,error:l,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:l,fetchStatus:"idle",status:"error",isInvalidated:!0};case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...t.state}}};this.state=e(this.state),J.batch(()=>{this.observers.forEach((n)=>{n.onQueryUpdate()}),this.#l.notify({query:this,type:"updated",action:t})})}};function pp(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:Ar(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Ko(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Vo(t){let e=typeof t.initialData==="function"?t.initialData():t.initialData,n=e!==void 0,a=n?typeof t.initialDataUpdatedAt==="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?a??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var Fo=class extends Nl{#t;#e;#n;#l;constructor(t){super();this.#t=t.client,this.mutationId=t.mutationId,this.#n=t.mutationCache,this.#e=[],this.state=t.state||mp(),this.setOptions(t.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){if(!this.#e.includes(t))this.#e.push(t),this.clearGcTimeout(),this.#n.notify({type:"observerAdded",mutation:this,observer:t})}removeObserver(t){this.#e=this.#e.filter((e)=>e!==t),this.scheduleGc(),this.#n.notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){if(!this.#e.length)if(this.state.status==="pending")this.scheduleGc();else this.#n.remove(this)}continue(){return this.#l?.continue()??this.execute(this.state.variables)}async execute(t){let e=()=>{this.#i({type:"continue"})},n={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};this.#l=Ul({fn:()=>{if(!this.options.mutationFn)return Promise.reject(Error("No mutationFn found"));return this.options.mutationFn(t,n)},onFail:(i,r)=>{this.#i({type:"failed",failureCount:i,error:r})},onPause:()=>{this.#i({type:"pause"})},onContinue:e,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)});let a=this.state.status==="pending",l=!this.#l.canStart();try{if(a)e();else{if(this.#i({type:"pending",variables:t,isPaused:l}),this.#n.config.onMutate)await this.#n.config.onMutate(t,this,n);let r=await this.options.onMutate?.(t,n);if(r!==this.state.context)this.#i({type:"pending",context:r,variables:t,isPaused:l})}let i=await this.#l.start();return await this.#n.config.onSuccess?.(i,t,this.state.context,this,n),await this.options.onSuccess?.(i,t,this.state.context,n),await this.#n.config.onSettled?.(i,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(i,null,t,this.state.context,n),this.#i({type:"success",data:i}),i}catch(i){try{await this.#n.config.onError?.(i,t,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onError?.(i,t,this.state.context,n)}catch(r){Promise.reject(r)}try{await this.#n.config.onSettled?.(void 0,i,this.state.variables,this.state.context,this,n)}catch(r){Promise.reject(r)}try{await this.options.onSettled?.(void 0,i,t,this.state.context,n)}catch(r){Promise.reject(r)}throw this.#i({type:"error",error:i}),i}finally{this.#n.runNext(this)}}#i(t){let e=(n)=>{switch(t.type){case"failed":return{...n,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...n,isPaused:!0};case"continue":return{...n,isPaused:!1};case"pending":return{...n,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...n,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...n,data:void 0,error:t.error,failureCount:n.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}};this.state=e(this.state),J.batch(()=>{this.#e.forEach((n)=>{n.onMutationUpdate(t)}),this.#n.notify({mutation:this,type:"updated",action:t})})}};function mp(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}var Ea=class extends Te{constructor(t={}){super();this.config=t,this.#t=new Set,this.#e=new Map,this.#n=0}#t;#e;#n;build(t,e,n){let a=new Fo({client:t,mutationCache:this,mutationId:++this.#n,options:t.defaultMutationOptions(e),state:n});return this.add(a),a}add(t){this.#t.add(t);let e=Hl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n)n.push(t);else this.#e.set(e,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){let e=Hl(t);if(typeof e==="string"){let n=this.#e.get(e);if(n){if(n.length>1){let a=n.indexOf(t);if(a!==-1)n.splice(a,1)}else if(n[0]===t)this.#e.delete(e)}}}this.notify({type:"removed",mutation:t})}canRun(t){let e=Hl(t);if(typeof e==="string"){let a=this.#e.get(e)?.find((l)=>l.state.status==="pending");return!a||a===t}else return!0}runNext(t){let e=Hl(t);if(typeof e==="string")return this.#e.get(e)?.find((a)=>a!==t&&a.state.isPaused)?.continue()??Promise.resolve();else return Promise.resolve()}clear(){J.batch(()=>{this.#t.forEach((t)=>{this.notify({type:"removed",mutation:t})}),this.#t.clear(),this.#e.clear()})}getAll(){return Array.from(this.#t)}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Tr(e,n))}findAll(t={}){return this.getAll().filter((e)=>Tr(t,e))}notify(t){J.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}resumePausedMutations(){let t=this.getAll().filter((e)=>e.state.isPaused);return J.batch(()=>Promise.all(t.map((e)=>e.continue().catch(mt))))}};function Hl(t){return t.options.scope?.id}var Jo=class extends Te{constructor(t={}){super();this.config=t,this.#t=new Map}#t;build(t,e,n){let a=e.queryKey,l=e.queryHash??Sa(a,e),i=this.get(l);if(!i)i=new Zo({client:t,queryKey:a,queryHash:l,options:t.defaultQueryOptions(e),state:n,defaultOptions:t.getQueryDefaults(a)}),this.add(i);return i}add(t){if(!this.#t.has(t.queryHash))this.#t.set(t.queryHash,t),this.notify({type:"added",query:t})}remove(t){let e=this.#t.get(t.queryHash);if(e){if(t.destroy(),e===t)this.#t.delete(t.queryHash);this.notify({type:"removed",query:t})}}clear(){J.batch(()=>{this.getAll().forEach((t)=>{this.remove(t)})})}get(t){return this.#t.get(t)}getAll(){return[...this.#t.values()]}find(t){let e={exact:!0,...t};return this.getAll().find((n)=>Er(e,n))}findAll(t={}){let e=this.getAll();return Object.keys(t).length>0?e.filter((n)=>Er(t,n)):e}notify(t){J.batch(()=>{this.listeners.forEach((e)=>{e(t)})})}onFocus(){J.batch(()=>{this.getAll().forEach((t)=>{t.onFocus()})})}onOnline(){J.batch(()=>{this.getAll().forEach((t)=>{t.onOnline()})})}};var Br=class{#t;#e;#n;#l;#i;#a;#c;#r;constructor(t={}){this.#t=t.queryCache||new Jo,this.#e=t.mutationCache||new Ea,this.#n=t.defaultOptions||{},this.#l=new Map,this.#i=new Map,this.#a=0}mount(){if(this.#a++,this.#a!==1)return;this.#c=zl.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onFocus()}),this.#r=Rn.subscribe(async(t)=>{if(t)await this.resumePausedMutations(),this.#t.onOnline()})}unmount(){if(this.#a--,this.#a!==0)return;this.#c?.(),this.#c=void 0,this.#r?.(),this.#r=void 0}isFetching(t){return this.#t.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#e.findAll({...t,status:"pending"}).length}getQueryData(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state.data}ensureQueryData(t){let e=this.defaultQueryOptions(t),n=this.#t.build(this,e),a=n.state.data;if(a===void 0)return this.fetchQuery(t);if(t.revalidateIfStale&&n.isStaleByTime(xa(e.staleTime,n)))this.prefetchQuery(e);return Promise.resolve(a)}getQueriesData(t){return this.#t.findAll(t).map(({queryKey:e,state:n})=>{let a=n.data;return[e,a]})}setQueryData(t,e,n){let a=this.defaultQueryOptions({queryKey:t}),i=this.#t.get(a.queryHash)?.state.data,r=ko(e,i);if(r===void 0)return;return this.#t.build(this,a).setData(r,{...n,manual:!0})}setQueriesData(t,e,n){return J.batch(()=>this.#t.findAll(t).map(({queryKey:a})=>[a,this.setQueryData(a,e,n)]))}getQueryState(t){let e=this.defaultQueryOptions({queryKey:t});return this.#t.get(e.queryHash)?.state}removeQueries(t){let e=this.#t;J.batch(()=>{e.findAll(t).forEach((n)=>{e.remove(n)})})}resetQueries(t,e){let n=this.#t;return J.batch(()=>(n.findAll(t).forEach((a)=>{a.reset()}),this.refetchQueries({type:"active",...t},e)))}cancelQueries(t,e={}){let n={revert:!0,...e},a=J.batch(()=>this.#t.findAll(t).map((l)=>l.cancel(n)));return Promise.all(a).then(mt).catch(mt)}invalidateQueries(t,e={}){return J.batch(()=>{if(this.#t.findAll(t).forEach((n)=>{n.invalidate()}),t?.refetchType==="none")return Promise.resolve();return this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},e)})}refetchQueries(t,e={}){let n={...e,cancelRefetch:e.cancelRefetch??!0},a=J.batch(()=>this.#t.findAll(t).filter((l)=>!l.isDisabled()&&!l.isStatic()).map((l)=>{let i=l.fetch(void 0,n);if(!n.throwOnError)i=i.catch(mt);return l.state.fetchStatus==="paused"?Promise.resolve():i}));return Promise.all(a).then(mt)}fetchQuery(t){let e=this.defaultQueryOptions(t);if(e.retry===void 0)e.retry=!1;let n=this.#t.build(this,e);return n.isStaleByTime(xa(e.staleTime,n))?n.fetch(e):Promise.resolve(n.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(mt).catch(mt)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(mt).catch(mt)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){if(Rn.isOnline())return this.#e.resumePausedMutations();return Promise.resolve()}getQueryCache(){return this.#t}getMutationCache(){return this.#e}getDefaultOptions(){return this.#n}setDefaultOptions(t){this.#n=t}setQueryDefaults(t,e){this.#l.set(An(t),{queryKey:t,defaultOptions:e})}getQueryDefaults(t){let e=[...this.#l.values()],n={};return e.forEach((a)=>{if(Bn(t,a.queryKey))Object.assign(n,a.defaultOptions)}),n}setMutationDefaults(t,e){this.#i.set(An(t),{mutationKey:t,defaultOptions:e})}getMutationDefaults(t){let e=[...this.#i.values()],n={};return e.forEach((a)=>{if(Bn(t,a.mutationKey))Object.assign(n,a.defaultOptions)}),n}defaultQueryOptions(t){if(t._defaulted)return t;let e={...this.#n.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};if(!e.queryHash)e.queryHash=Sa(e.queryKey,e);if(e.refetchOnReconnect===void 0)e.refetchOnReconnect=e.networkMode!=="always";if(e.throwOnError===void 0)e.throwOnError=!!e.suspense;if(!e.networkMode&&e.persister)e.networkMode="offlineFirst";if(e.queryFn===wa)e.enabled=!1;return e}defaultMutationOptions(t){if(t?._defaulted)return t;return{...this.#n.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#t.clear(),this.#e.clear()}};var yp=Symbol.for("react.strict_mode");var gp=Symbol.for("react.consumer"),vp=Symbol.for("react.context");var Wo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bp=Object.assign,Io={};function Ta(t,e,n){this.props=t,this.context=e,this.refs=Io,this.updater=n||Wo}Ta.prototype.isReactComponent={};Ta.prototype.setState=function(t,e){if(typeof t!=="object"&&typeof t!=="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ta.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function $o(){}$o.prototype=Ta.prototype;function tu(t,e,n){this.props=t,this.context=e,this.refs=Io,this.updater=n||Wo}var Rr=tu.prototype=new $o;Rr.constructor=tu;bp(Rr,Ta.prototype);Rr.isPureReactComponent=!0;var Mr={H:null,A:null,T:null,S:null};var Cr=yp;var Ll=Mr;var Dr=function(t){return t={$$typeof:vp,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:gp,_context:t},t};var Aa=function(t,e){return Mr.H.useEffect(t,e)};var zr=function(t){return Mr.H.useRef(t)};var kr="19.2.5";var xp=Symbol.for("react.transitional.element");function Sp(t,e,n){var a=null;if(n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:xp,type:t,key:a,ref:e!==void 0?e:null,props:n}}var Xt=Sp;var eu=Dr(void 0);var Gr=({client:t,children:e})=>(Aa(()=>(t.mount(),()=>{t.unmount()}),[t]),Xt(eu.Provider,{value:t,children:e}));var nu,wp;function Ep(t){if(t!==null&&typeof t==="object"&&t.name==="SpaceActionError"){let e=t.message;if(typeof e==="string"&&e.length>0)return e}return"Something went wrong. Please try again."}function au(t){if(typeof document>"u"||document.body===null)return;let e=Ep(t),n;try{n=wp?.(t,e)}catch{n=void 0}if(n===null||n==="")return;let a=document.getElementById("hatch-space-failure-notice");if(a===null)a=document.createElement("div"),a.id="hatch-space-failure-notice",a.setAttribute("role","alert"),Object.assign(a.style,{position:"fixed",left:"16px",right:"16px",bottom:"calc(16px + var(--bottom-padding, 0px) + env(safe-area-inset-bottom, 0px))",width:"fit-content",maxWidth:"480px",marginInline:"auto",pointerEvents:"none",padding:"12px 16px",borderRadius:"12px",background:"var(--text, #1c1c1e)",color:"var(--bg, #ffffff)",font:"500 15px/1.4 system-ui, -apple-system, sans-serif",whiteSpace:"pre-line",boxShadow:"0 6px 24px rgba(0, 0, 0, 0.2)",zIndex:"2147483647"}),document.body.appendChild(a);a.textContent=n??e,a.hidden=!1,clearTimeout(nu),nu=setTimeout(()=>{if(a!==null)a.hidden=!0},6000)}var iu=["light","dark"],Tp=["blue","green","red","purple","pink","orange","monochrome"];function _r(t,e){return typeof e==="string"&&t.includes(e)}function Ap(t){if(t==null||typeof t!=="object")return null;let e=t;if(e.type!=="hatch:space:theme"||e.version!==1)return null;if(!_r(iu,e.colorScheme)||!_r(Tp,e.accentColor))return null;return{colorScheme:e.colorScheme,accentColor:e.accentColor}}function Ur(t){let e=t.dataset.hatchColorScheme,n=_r(iu,e)?e==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;t.classList.toggle("dark",n)}function Bp(t,e){e.dataset.hatchColorScheme=t.colorScheme,e.dataset.hatchAccent=t.accentColor,Ur(e)}var lu=!1;function ru(){if(lu||typeof window>"u")return;let t=document.documentElement;if(!t.hasAttribute("data-hatch-host-theme"))return;if(lu=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>Ur(t)),window.parent!==window)window.addEventListener("message",(e)=>{if(e.source!==window.parent)return;let n=Ap(e.data);if(n==null)return;Bp(n,t)});Ur(t)}function su(t){if(t===null||typeof t!=="object")return[];let e="issues"in t?t.issues:void 0,n="error"in t?t.error:void 0;if(e===void 0&&typeof n==="string"&&n.startsWith("invalid args: "))try{e=JSON.parse(n.slice(14))}catch{return[]}if(!Array.isArray(e))return[];return e.filter((a)=>a!==null&&typeof a==="object").map((a)=>({path:Array.isArray(a.path)?a.path.map(String):[],message:Rp(a)}))}function cu(t){return[...new Set(t.map((e)=>e.message))].join(`
`)}function Rp(t){let e=typeof t.message==="string"?t.message.trim():"";return e.length===0?"This value is invalid.":e}var Nr=15000,ou=300000,Mp=2000,Op=new Set([401,403,404]);function uu(t){let e=null,n=!1,a=null,l=null,i=!1,r=!1,s=null,c=0,u=null,m=new Set,y=(g)=>{for(let w of[...m])w(g)},d=()=>typeof document>"u"||document.visibilityState!=="hidden",h=()=>{if(u!=null)clearTimeout(u),u=null;if(n||m.size===0||!d())return;u=setTimeout(()=>{u=null,p().finally(h)},a??Nr)},b=(g)=>{a=null,i=!0;let w=g.present.map(({since_ms:nt,...va})=>({...va,sinceMs:nt})),T={you:g.you,host:g.host,present:w},S=e,A=S!=null&&JSON.stringify(S)===JSON.stringify(T);if(!A)e=T;l=g.cursor;let R=[];if(S!=null){let nt=new Map(S.present.map((Yt)=>[Yt.id,Yt])),va=new Map(w.map((Yt)=>[Yt.id,Yt]));for(let Yt of w)if(!nt.has(Yt.id))R.push({type:"join",person:Yt});for(let Yt of S.present)if(!va.has(Yt.id))R.push({type:"leave",person:Yt})}let z=g.resync===!0||r;r=!1;for(let nt of g.changes){if(nt.call_id!=null&&t.isKnownCall(nt.call_id))continue;z=!0,R.push({type:"change",by:nt.by,atMs:nt.at_ms})}if(z)t.refresh();if(R.length===0&&!A)y();for(let nt of R)y(nt)},x=()=>(n=!0,e=null,y(),null),B=()=>{if(a=Math.min((a??Nr)*2,ou),c=Date.now()+a,l=null,r=i,e!=null)e=null,y();return null},f=(g)=>(a=Math.min(Math.max((a??Nr)*2,g??0),ou),c=Date.now()+a,e),o=async()=>{let g=new URL(globalThis.location?.href??"https://hatch.invalid/");g.hash="",g.search="";let w=new URL(l==null?"./_viewer":`./_viewer/${encodeURIComponent(l)}`,g),T;try{T=await globalThis.fetch(w.toString(),{headers:{accept:"application/json"}})}catch{return e}let S=await T.json().catch(()=>null);if(T.ok&&S?.ok!==!0)return x();if(!T.ok){let A=S?.error?.code;if(A==="peer_operation_unavailable")return B();if(T.status===429||T.status>=500)return f(Hr(T));if(typeof A!=="string")return e;if(Op.has(T.status))return i?B():x();return e}return b(S?.result),e},p=()=>{if(n)return Promise.resolve(null);if(s==null&&Date.now()<c)return Promise.resolve(e);return s??=o().catch(()=>e).finally(()=>{s=null,c=Math.max(c,Date.now()+Mp)}),s};if(typeof document<"u")document.addEventListener("visibilitychange",()=>{if(m.size>0&&d())p().finally(h);else h()});return{get:p,current:()=>e,subscribe(g){if(m.add(g),m.size===1)p().finally(h);return()=>{m.delete(g),h()}}}}function Hr(t){let e=t.headers.get("retry-after");if(e==null)return;let n=Number(e);if(Number.isFinite(n))return Math.max(0,n*1000);let a=Date.parse(e);if(Number.isFinite(a))return Math.max(0,a-Date.now());return}class ne extends Error{status;retryAfterMs;retrySafe;code;issues;detail;constructor(t,e,n,a=!1,l,i=[],r=t){super(t);this.status=e,this.retryAfterMs=n,this.retrySafe=a,this.code=l,this.issues=i,this.detail=r,this.name="SpaceActionError"}}var Cp=new Set([400,401,403,404,409,413,415,422]),Dp=3,zp=1000,fu=30000,jr=!0;function kp(t,e){if(e instanceof ne&&Cp.has(e.status))return!1;return e instanceof ne&&e.retrySafe&&t<Dp}function Gp(t,e){let n=Math.min(fu,zp*2**t);return(e instanceof ne&&e.retryAfterMs!=null?Math.min(fu,Math.max(0,e.retryAfterMs)):0)+Math.random()*n}var ht=new Br({mutationCache:new Ea({onSuccess:(t,e,n,a)=>{if(a.meta?.skipAutoInvalidate===!0)return;if(a.options.onSuccess===void 0&&a.options.onSettled===void 0)Bu("all"),Ra();else Ra({refetchType:"none"})},onError:(t,e,n,a)=>{if(jr&&a.options.onError===void 0&&a.options.onSettled===void 0)au(t)}}),defaultOptions:{queries:{retry:kp,retryDelay:Gp,staleTime:30000,refetchOnWindowFocus:!1}}});ht.getMutationCache().subscribe((t)=>{if(t.type==="updated"&&t.action.type==="success"&&t.mutation.meta?.skipAutoInvalidate!==!0)ht.removeQueries({type:"inactive",predicate:(e)=>e.state.isInvalidated})});ht.getQueryCache().subscribe((t)=>{if(t.type==="observerRemoved"&&t.query.getObserversCount()===0&&t.query.state.isInvalidated)ht.getQueryCache().remove(t.query)});var du="__hatchAuditSettle";function _p(t=ht){if(typeof window>"u")return;let e=window;if(typeof e[du]==="function")return;e[du]=()=>t.isFetching()+t.isMutating()}_p();ru();var Up="hatch:space:query-invalidated",Np="hatch:space-action-auth-refresh-required",Hp="hatch:space-action-auth-refresh-result",Lp="hatch:space-unavailable",Eu="space_unavailable",qp=["notary_missing","notary_expired","notary_invalid","credential_stale"],Pp=1e4,Tu=1000,Au=30000,jp=30000;function Qp(t){return typeof t==="object"&&t!=null&&t.type===Up}function Yp(t){return qp.includes(t)}function Xp(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return Yp(e.code)}function hu(t){if(typeof t!=="object"||t==null)return!1;let e=t.error;if(typeof e!=="object"||e==null)return!1;return e.code===Eu}function pu(t,e){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Np,reason:t,requestId:e},"*"),!0}function Kp(t){if(typeof window>"u"||window.parent===window)return!1;return window.parent.postMessage({type:Lp,reason:Eu,actionCallId:t},"*"),!0}function Vp(t,e){return typeof t==="object"&&t!=null&&t.type===Hp&&t.requestId===e}function Zp(){return`refresh-${Ou()}`}function Fp(t){let e=Zp(),n=typeof window>"u"?null:window;if(n==null||n.parent===n||typeof n.addEventListener!=="function"||typeof n.removeEventListener!=="function")return pu(t,e),Promise.reject(Error("space action auth refresh is unavailable"));return new Promise((a,l)=>{let i=n.setTimeout(()=>{r(),l(Error("space action auth refresh timed out"))},Pp),r=()=>{n.clearTimeout(i),n.removeEventListener("message",s)},s=(c)=>{if(c.source!==n.parent)return;if(!Vp(c.data,e))return;if(r(),c.data.ok===!0){a(c.data);return}let u=typeof c.data.error==="string"&&c.data.error.length>0?c.data.error:"space action auth refresh failed";l(Error(u))};if(n.addEventListener("message",s),!pu(t,e))r(),l(Error("space action auth refresh is unavailable"))})}function Jp(t,e){if(typeof e!=="string"||e.length===0)return null;let n=globalThis.location?.href??"https://hatch.invalid/",a=null;try{a=new URL(e,n).searchParams.get("viewer_assertion")}catch{return null}if(a==null||a.length===0)return null;try{let l=new URL(t,n);return l.searchParams.set("viewer_assertion",a),l.toString()}catch{return null}}function Wp(t){let e=t.payload?.queryKeys;if(!Array.isArray(e))return null;return e.filter((n)=>Array.isArray(n))}var Mn=new Map,Pl=new Map,Lr=!1,Ba=[];function Ma(){return Date.now()}function Qr(t){let e=t-jp;while(!0){let n=Ba[0];if(n==null||n.tsMs>=e)break;Ba.shift()}}function Ip(t,e){if(Object.is(t,e))return!0;try{return JSON.stringify(t)===JSON.stringify(e)}catch{return!1}}function mu(t,e){if(e.length>t.length)return!1;return e.every((n,a)=>Ip(n,t[a]))}function $p(t,e){return mu(t,e)||mu(e,t)}function tm(t){let[e]=t;if(e==null)return"all";if(Array.isArray(e))return e;if(typeof e==="object"&&e!=null&&"queryKey"in e&&Array.isArray(e.queryKey))return e.queryKey;return"all"}function Bu(t){let e=Ma();Qr(e),Ba.push({target:t,tsMs:e})}function yu(t,e){let n=Ma();return Qr(n),Ba.some((a)=>a.tsMs>=e&&(a.target==="all"||$p(t,a.target)))}function gu(t){let e=Ma();return Qr(e),Ba.some((n)=>n.tsMs>=t)}function em(t){let e=Ma();if(Mn.set(t,e),typeof window>"u")return;window.setTimeout(()=>{if(Mn.get(t)===e)Mn.delete(t)},Au)}function nm(t){let e=Ma();for(let[n,a]of Pl)if(e-a>Au*2)Pl.delete(n);Pl.set(t,e)}function vu(t){if(Lr)return;Lr=!0,ht.cancelQueries(),Kp(t)}function ql(){if(!Lr)return;throw new ne("Space is no longer available",404)}function am(t){let e=t.payload?.originActionCallId;return typeof e==="string"&&e.length>0?e:null}function lm(t,e,n){let a=n==null?void 0:Mn.get(n);if(a==null){bu(t,e);return}if(yu(e,a))return;window.setTimeout(()=>{if(yu(e,a))return;bu(t,e)},Tu)}function im(t,e){let n=e==null?void 0:Mn.get(e);if(n==null){qr(t);return}if(gu(n))return;window.setTimeout(()=>{if(gu(n))return;qr(t)},Tu)}var Ra=ht.invalidateQueries.bind(ht);ht.invalidateQueries=(...t)=>{let e=tm(t);if(e!=null)Bu(e);return Ra(...t)};function bu(t,e){if(t===ht)return Ra({queryKey:e});return t.invalidateQueries({queryKey:e})}function qr(t){if(t===ht)return Ra();return t.invalidateQueries()}var xu=!1;function rm(t=ht){if(xu||typeof window>"u")return;xu=!0,window.addEventListener("message",(e)=>{if(window.parent!==window){if(e.source!==window.parent)return}else if(e.origin!==window.location.origin)return;if(!Qp(e.data))return;let n=am(e.data);if(n!=null)nm(n);let a=Wp(e.data);if(a==null)return;if(a.length===0){im(t,n);return}for(let l of a)lm(t,l,n)})}rm();var sm="./actions";function cm(t){let e=globalThis.location?.href;if(typeof e!=="string"||e.length===0)return t;let n=new URL(e);return n.hash="",n.search="",new URL(t,n).toString()}function Ru(t={}){let e=t.endpoint??cm(sm),n=t.fetch??globalThis.fetch,a=(i,r,s,c)=>n(s,{method:"POST",headers:{"content-type":"application/json","x-request-id":c},body:JSON.stringify({action:i,args:r??{},actionCallId:c})}),l=async(i,r)=>{let s=await i.json();if(s&&typeof s==="object"&&"error"in s&&s.error)throw Error(`action ${r} error: ${String(s.error)}`);return s.data};return new Proxy({},{get(i,r){if(typeof r!=="string")return;if(r==="then"||r==="catch"||r==="finally")return;let s=async(c)=>{ql();let u=Ou();em(u);let m=await a(r,c,e,u);if(!m.ok){let y=await wu(m);if(m.status===404&&hu(y))vu(u),ql();if(Xp(y)){let d=await Fp(y.error.code);if(!("retrySafe"in y)||y.retrySafe!==!0)throw new ne("Your session has been refreshed. Reload the app to check whether your changes were saved before trying again.",409);let h=Jp(e,d.iframeSrc);if(h==null)throw Error(`action ${r} auth refresh did not return a fresh viewer_assertion`);ql();let b=await a(r,c,h,u);if(!b.ok){let x=await wu(b);if(b.status===404&&hu(x))vu(u),ql();throw Su(r,"failed after auth refresh",b,x)}return l(b,r)}throw Su(r,"failed",m,y)}return l(m,r)};return(c)=>s(c).catch((u)=>{if(!jr||u instanceof ne)throw u;throw new ne(Pr,0,void 0,!1,void 0,[],String(u))})}})}function Su(t,e,n,a){let l=su(a),i=pm(t,e,n.status,a);return new ne(!jr?dm(a,i):l.length>0?cu(l):hm(n.status,a),n.status,Hr(n),om(a),Xr(a),l,i)}function om(t){return t!==null&&typeof t==="object"&&"retrySafe"in t&&t.retrySafe===!0}var um="Something went wrong. Please try again.",fm="The app is busy right now. Please try again in a moment.",Pr="The app could not confirm the result. Reload to check your changes before trying again.",Yr=new Set(["view_only","peer_artifact_view_only","storage_quota_exceeded"]);function dm(t,e){let n=Mu(t),a=Xr(t);return a!==void 0&&Yr.has(a)&&n!==void 0&&n.length>0?n:e}function hm(t,e){let n=Mu(e),a=Xr(e);if(a!==void 0&&Yr.has(a)&&n!==void 0&&n.length>0)return n;if(a==="shared_artifact_vm_capability_unavailable")return"This isn't available while the app is shared.";if(a==="action_outcome_unknown")return Pr;if(n!==void 0&&/^response validation failed\b/.test(n))return Pr;if(t<502&&n!==void 0&&ym(n))return n;return t===429||t>=502?fm:um}function pm(t,e,n,a){let l=typeof a==="string"?a:JSON.stringify(a??null);return`action ${t} ${e}: ${n} ${l}`}function Mu(t){let e=t!==null&&typeof t==="object"&&"error"in t?t.error:void 0,n=typeof e==="string"?e:e?.message;return typeof n==="string"?n.replace(/^Error: /,"").trim():void 0}var mm=/^[A-Za-z]*(?:Error|Exception)\b|^invalid args\b|^Failed query\b|^\s*[{[]|\bat \S+:\d+:\d+/;function ym(t){return t.length>0&&t.length<=500&&!t.includes(`
`)&&!mm.test(t)}function Xr(t){if(t===null||typeof t!=="object")return;if("code"in t&&typeof t.code==="string")return t.code;let e="error"in t?t.error:void 0,n=e!==null&&typeof e==="object"&&"code"in e?e.code:void 0;return typeof n==="string"&&Yr.has(n)?n:void 0}async function wu(t){let e=await t.text();if(e.length===0)return"";try{return JSON.parse(e)}catch{return e}}function Ou(){if(typeof globalThis.crypto?.randomUUID==="function")return globalThis.crypto.randomUUID();return`space-action-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}var Tx=uu({isKnownCall:(t)=>Mn.has(t)||Pl.has(t),refresh:()=>{qr(ht)}});function K0(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(K0)}catch(t){console.error(t)}}function Vr(t,e){var n=t.length;t.push(e);t:for(;0<n;){var a=n-1>>>1,l=t[a];if(0<jl(l,e))t[a]=e,t[n]=l,n=a;else break t}}function Jt(t){return t.length===0?null:t[0]}function Kl(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;t:for(var a=0,l=t.length,i=l>>>1;a<i;){var r=2*(a+1)-1,s=t[r],c=r+1,u=t[c];if(0>jl(s,n))c<l&&0>jl(u,s)?(t[a]=u,t[c]=n,a=c):(t[a]=s,t[r]=n,a=r);else if(c<l&&0>jl(u,n))t[a]=u,t[c]=n,a=c;else break t}}return e}function jl(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}var Kt=void 0;if(typeof performance==="object"&&typeof performance.now==="function")Zr=performance,Kt=function(){return Zr.now()};else Ql=Date,Fr=Ql.now(),Kt=function(){return Ql.now()-Fr};var Zr,Ql,Fr,ae=[],Ae=[],gm=1,zt=null,dt=3,Jr=!1,Oa=!1,Ca=!1,Ir=!1,Du=typeof setTimeout==="function"?setTimeout:null,zu=typeof clearTimeout==="function"?clearTimeout:null,Cu=typeof setImmediate<"u"?setImmediate:null;function Yl(t){for(var e=Jt(Ae);e!==null;){if(e.callback===null)Kl(Ae);else if(e.startTime<=t)Kl(Ae),e.sortIndex=e.expirationTime,Vr(ae,e);else break;e=Jt(Ae)}}function $r(t){if(Ca=!1,Yl(t),!Oa)if(Jt(ae)!==null)Oa=!0,Cn||(Cn=!0,On());else{var e=Jt(Ae);e!==null&&ts($r,e.startTime-t)}}var Cn=!1,Da=-1,ku=5,Gu=-1;function _u(){return Ir?!0:We.unstable_now()-Gu<ku?!1:!0}function Kr(){if(Ir=!1,Cn){var t=We.unstable_now();Gu=t;var e=!0;try{t:{Oa=!1,Ca&&(Ca=!1,zu(Da),Da=-1),Jr=!0;var n=dt;try{e:{Yl(t);for(zt=Jt(ae);zt!==null&&!(zt.expirationTime>t&&_u());){var a=zt.callback;if(typeof a==="function"){zt.callback=null,dt=zt.priorityLevel;var l=a(zt.expirationTime<=t);if(t=We.unstable_now(),typeof l==="function"){zt.callback=l,Yl(t),e=!0;break e}zt===Jt(ae)&&Kl(ae),Yl(t)}else Kl(ae);zt=Jt(ae)}if(zt!==null)e=!0;else{var i=Jt(Ae);i!==null&&ts($r,i.startTime-t),e=!1}}break t}finally{zt=null,dt=n,Jr=!1}e=void 0}}finally{e?On():Cn=!1}}}var On;if(typeof Cu==="function")On=function(){Cu(Kr)};else if(typeof MessageChannel<"u")Xl=new MessageChannel,Wr=Xl.port2,Xl.port1.onmessage=Kr,On=function(){Wr.postMessage(null)};else On=function(){Du(Kr,0)};var Xl,Wr;function ts(t,e){Da=Du(function(){t(We.unstable_now())},e)}var Vl=5,Zl=1,Fl=4,Ie=3,Uu=null,Jl=2,Wl=function(t){t.callback=null},Nu=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ku=0<t?Math.floor(1000/t):5},Il=function(){return dt},Hu=function(t){switch(dt){case 1:case 2:case 3:var e=3;break;default:e=dt}var n=dt;dt=e;try{return t()}finally{dt=n}},$l=function(){Ir=!0},Lu=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=dt;dt=t;try{return e()}finally{dt=n}},$e=function(t,e,n){var a=We.unstable_now();switch(typeof n==="object"&&n!==null?(n=n.delay,n=typeof n==="number"&&0<n?a+n:a):n=a,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5000}return l=n+l,t={id:gm++,callback:e,priorityLevel:t,startTime:n,expirationTime:l,sortIndex:-1},n>a?(t.sortIndex=n,Vr(Ae,t),Jt(ae)===null&&t===Jt(Ae)&&(Ca?(zu(Da),Da=-1):Ca=!0,ts($r,n-a))):(t.sortIndex=l,Vr(ae,t),Oa||Jr||(Oa=!0,Cn||(Cn=!0,On()))),t},ti=_u,qu=function(t){var e=dt;return function(){var n=dt;dt=e;try{return t.apply(this,arguments)}finally{dt=n}}};function Pu(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pu)}catch(t){console.error(t)}}function vm(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Be(){}var bm={d:{f:Be,r:function(){throw Error(vm(522))},D:Be,C:Be,L:Be,m:Be,X:Be,S:Be,M:Be},p:0,findDOMNode:null};var es=bm;Pu();function v(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sm(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function xl(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function dd(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function hd(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ju(t){if(xl(t)!==t)throw Error(v(188))}function wm(t){var e=t.alternate;if(!e){if(e=xl(t),e===null)throw Error(v(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return ju(l),t;if(i===a)return ju(l),e;i=i.sibling}throw Error(v(188))}if(n.return!==a.return)n=l,a=i;else{for(var r=!1,s=l.child;s;){if(s===n){r=!0,n=l,a=i;break}if(s===a){r=!0,a=l,n=i;break}s=s.sibling}if(!r){for(s=i.child;s;){if(s===n){r=!0,n=i,a=l;break}if(s===a){r=!0,a=i,n=l;break}s=s.sibling}if(!r)throw Error(v(189))}}if(n.alternate!==a)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?t:e}function pd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=pd(t),e!==null)return e;t=t.sibling}return null}var Y=Object.assign,Em=Symbol.for("react.element"),ei=Symbol.for("react.transitional.element"),Ha=Symbol.for("react.portal"),Un=Symbol.for("react.fragment"),md=Symbol.for("react.strict_mode"),Gs=Symbol.for("react.profiler"),yd=Symbol.for("react.consumer"),fe=Symbol.for("react.context"),Dc=Symbol.for("react.forward_ref"),_s=Symbol.for("react.suspense"),Us=Symbol.for("react.suspense_list"),zc=Symbol.for("react.memo"),Re=Symbol.for("react.lazy"),Ns=Symbol.for("react.activity"),Tm=Symbol.for("react.memo_cache_sentinel"),Qu=Symbol.iterator;function za(t){if(t===null||typeof t!=="object")return null;return t=Qu&&t[Qu]||t["@@iterator"],typeof t==="function"?t:null}var Am=Symbol.for("react.client.reference");function Hs(t){if(t==null)return null;if(typeof t==="function")return t.$$typeof===Am?null:t.displayName||t.name||null;if(typeof t==="string")return t;switch(t){case Un:return"Fragment";case Gs:return"Profiler";case md:return"StrictMode";case _s:return"Suspense";case Us:return"SuspenseList";case Ns:return"Activity"}if(typeof t==="object")switch(t.$$typeof){case Ha:return"Portal";case fe:return t.displayName||"Context";case yd:return(t._context.displayName||"Context")+".Consumer";case Dc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zc:return e=t.displayName||null,e!==null?e:Hs(t.type)||"Memo";case Re:e=t._payload,t=t._init;try{return Hs(t(e))}catch(n){}}return null}var La=Array.isArray,E=Ll,_=es,sn={pending:!1,data:null,method:null,action:null},Ls=[],Nn=-1;function ee(t){return{current:t}}function rt(t){0>Nn||(t.current=Ls[Nn],Ls[Nn]=null,Nn--)}function P(t,e){Nn++,Ls[Nn]=t.current,t.current=e}var te=ee(null),rl=ee(null),He=ee(null),Di=ee(null);function zi(t,e){switch(P(He,e),P(rl,t),P(te,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)?(t=t.namespaceURI)?Ff(t):0:0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Ff(e),t=_0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}rt(te),P(te,t)}function ea(){rt(te),rt(rl),rt(He)}function qs(t){t.memoizedState!==null&&P(Di,t);var e=te.current,n=_0(e,t.type);e!==n&&(P(rl,t),P(te,n))}function ki(t){rl.current===t&&(rt(te),rt(rl)),Di.current===t&&(rt(Di),gl._currentValue=sn)}var ns,Yu;function en(t){if(ns===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ns=e&&e[1]||"",Yu=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ns+t+Yu}var as=!1;function ls(t,e){if(!t||as)return"";as=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(h){var d=h}Reflect.construct(t,[],y)}else{try{y.call()}catch(h){d=h}t.call(y.prototype)}}else{try{throw Error()}catch(h){d=h}(y=t())&&typeof y.catch==="function"&&y.catch(function(){})}}catch(h){if(h&&d&&typeof h.stack==="string")return[h.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],s=i[1];if(r&&s){var c=r.split(`
`),u=s.split(`
`);for(l=a=0;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===c.length||l===u.length)for(a=c.length-1,l=u.length-1;1<=a&&0<=l&&c[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(c[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||c[a]!==u[l]){var m=`
`+c[a].replace(" at new "," at ");return t.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",t.displayName)),m}while(1<=a&&0<=l);break}}}finally{as=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?en(n):""}function Bm(t,e){switch(t.tag){case 26:case 27:case 5:return en(t.type);case 16:return en("Lazy");case 13:return t.child!==e&&e!==null?en("Suspense Fallback"):en("Suspense");case 19:return en("SuspenseList");case 0:case 15:return ls(t.type,!1);case 11:return ls(t.type.render,!1);case 1:return ls(t.type,!0);case 31:return en("Activity");default:return""}}function Xu(t){try{var e="",n=null;do e+=Bm(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ps=Object.prototype.hasOwnProperty,kc=$e,is=Wl,Rm=ti,Mm=$l,Rt=Kt,Om=Il,gd=Zl,vd=Jl,Gi=Ie,Cm=Fl,bd=Vl,Dm=void 0,zm=void 0,Sl=null,Mt=null;function ke(t){if(typeof Dm==="function"&&zm(t),Mt&&typeof Mt.setStrictMode==="function")try{Mt.setStrictMode(Sl,t)}catch(e){}}var Ot=Math.clz32?Math.clz32:_m,{log:km,LN2:Gm}=Math;function _m(t){return t>>>=0,t===0?32:31-(km(t)/Gm|0)|0}var ni=256,ai=262144,li=4194304;function nn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function rr(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var s=a&134217727;return s!==0?(a=s&~i,a!==0?l=nn(a):(r&=s,r!==0?l=nn(r):n||(n=s&~t,n!==0&&(l=nn(n))))):(s=a&~i,s!==0?l=nn(s):r!==0?l=nn(r):n||(n=a&~t,n!==0&&(l=nn(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function wl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Um(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xd(){var t=li;return li<<=1,(li&62914560)===0&&(li=4194304),t}function rs(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function sr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Nm(t,e,n,a,l,i){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var{entanglements:s,expirationTimes:c,hiddenUpdates:u}=t;for(n=r&~n;0<n;){var m=31-Ot(n),y=1<<m;s[m]=0,c[m]=-1;var d=u[m];if(d!==null)for(u[m]=null,m=0;m<d.length;m++){var h=d[m];h!==null&&(h.lane&=-536870913)}n&=~y}a!==0&&Sd(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(r&~e))}function Sd(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-Ot(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function wd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-Ot(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function Ed(t,e){var n=e&-e;return n=(n&42)!==0?1:Td(n),(n&(t.suspendedLanes|e))!==0?0:n}function Td(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Gc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ad(){var t=_.p;if(t!==0)return t;return t=window.event,t===void 0?32:Y0(t.type)}function Ku(t,e){var n=_.p;try{return _.p=t,e()}finally{_.p=n}}var Fe=Math.random().toString(36).slice(2),ct="__reactFiber$"+Fe,St="__reactProps$"+Fe,El="__reactContainer$"+Fe,js="__reactEvents$"+Fe,Hm="__reactListeners$"+Fe,Lm="__reactHandles$"+Fe,Vu="__reactResources$"+Fe,Tl="__reactMarker$"+Fe;function _c(t){delete t[ct],delete t[St],delete t[js],delete t[Hm],delete t[Lm]}function Hn(t){var e=t[ct];if(e)return e;for(var n=t.parentNode;n;){if(e=n[El]||n[ct]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=td(t);t!==null;){if(n=t[ct])return n;t=td(t)}return e}t=n,n=t.parentNode}return null}function da(t){if(t=t[ct]||t[El]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function qa(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(v(33))}function Zn(t){var e=t[Vu];return e||(e=t[Vu]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function it(t){t[Tl]=!0}var Bd=new Set,Rd={};function bn(t,e){na(t,e),na(t+"Capture",e)}function na(t,e){Rd[t]=e;for(t=0;t<e.length;t++)Bd.add(e[t])}var qm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zu={},Fu={};function Pm(t){if(Ps.call(Fu,t))return!0;if(Ps.call(Zu,t))return!1;if(qm.test(t))return Fu[t]=!0;return Zu[t]=!0,!1}function mi(t,e,n){if(Pm(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function ii(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function le(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}function Gt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Md(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jm(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get==="function"&&typeof a.set==="function"){var{get:l,set:i}=a;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(r){n=""+r,i.call(this,r)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Qs(t){if(!t._valueTracker){var e=Md(t)?"checked":"value";t._valueTracker=jm(t,e,""+t[e])}}function Od(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Md(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function _i(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch(e){return t.body}}var Qm=/[\n"\\]/g;function Nt(t){return t.replace(Qm,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ys(t,e,n,a,l,i,r,s){if(t.name="",r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"?t.type=r:t.removeAttribute("type"),e!=null)if(r==="number"){if(e===0&&t.value===""||t.value!=e)t.value=""+Gt(e)}else t.value!==""+Gt(e)&&(t.value=""+Gt(e));else r!=="submit"&&r!=="reset"||t.removeAttribute("value");e!=null?Xs(t,r,Gt(e)):n!=null?Xs(t,r,Gt(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!=="function"&&typeof l!=="symbol"),s!=null&&typeof s!=="function"&&typeof s!=="symbol"&&typeof s!=="boolean"?t.name=""+Gt(s):t.removeAttribute("name")}function Cd(t,e,n,a,l,i,r,s){if(i!=null&&typeof i!=="function"&&typeof i!=="symbol"&&typeof i!=="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!==void 0&&e!==null)){Qs(t);return}n=n!=null?""+Gt(n):"",e=e!=null?""+Gt(e):n,s||e===t.value||(t.value=e),t.defaultValue=e}a=a!=null?a:l,a=typeof a!=="function"&&typeof a!=="symbol"&&!!a,t.checked=s?t.checked:!!a,t.defaultChecked=!!a,r!=null&&typeof r!=="function"&&typeof r!=="symbol"&&typeof r!=="boolean"&&(t.name=r),Qs(t)}function Xs(t,e,n){e==="number"&&_i(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Fn(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{n=""+Gt(n),e=null;for(l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Dd(t,e,n){if(e!=null&&(e=""+Gt(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Gt(n):""}function zd(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(v(92));if(La(a)){if(1<a.length)throw Error(v(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=Gt(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),Qs(t)}function aa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ym=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ju(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n==="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!=="number"||n===0||Ym.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function kd(t,e,n){if(e!=null&&typeof e!=="object")throw Error(v(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&Ju(t,l,a)}else for(var i in e)e.hasOwnProperty(i)&&Ju(t,i,e[i])}function Uc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Km=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(t){return Km.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function de(){}var Ks=null;function Nc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ln=null,Jn=null;function Wu(t){var e=da(t);if(e&&(t=e.stateNode)){var n=t[St]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ys(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;n=n.querySelectorAll('input[name="'+Nt(""+e)+'"][type="radio"]');for(e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[St]||null;if(!l)throw Error(v(90));Ys(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&Od(a)}break t;case"textarea":Dd(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Fn(t,!!n.multiple,e,!1)}}}var ss=!1;function Gd(t,e,n){if(ss)return t(e,n);ss=!0;try{var a=t(e);return a}finally{if(ss=!1,Ln!==null||Jn!==null){if(br(),Ln&&(e=Ln,t=Jn,Jn=Ln=null,Wu(e),t))for(e=0;e<t.length;e++)Wu(t[e])}}}function sl(t,e){var n=t.stateNode;if(n===null)return null;var a=n[St]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!=="function")throw Error(v(231,e,typeof n));return n}var ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vs=!1;if(ge)try{an={},Object.defineProperty(an,"passive",{get:function(){Vs=!0}}),window.addEventListener("test",an,an),window.removeEventListener("test",an,an)}catch(t){Vs=!1}var an,Ge=null,Hc=null,gi=null;function _d(){if(gi)return gi;var t,e=Hc,n=e.length,a,l="value"in Ge?Ge.value:Ge.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var r=n-t;for(a=1;a<=r&&e[n-a]===l[i-a];a++);return gi=l.slice(t,1<a?1-a:void 0)}function vi(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ri(){return!0}function Iu(){return!1}function wt(t){function e(n,a,l,i,r){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var s in t)t.hasOwnProperty(s)&&(n=t[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ri:Iu,this.isPropagationStopped=Iu,this}return Y(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!=="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ri)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!=="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ri)},persist:function(){},isPersistent:ri}),e}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cr=wt(xn),Al=Y({},xn,{view:0,detail:0}),Vm=wt(Al),cs,os,ka,or=Y({},Al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){if("movementX"in t)return t.movementX;return t!==ka&&(ka&&t.type==="mousemove"?(cs=t.screenX-ka.screenX,os=t.screenY-ka.screenY):os=cs=0,ka=t),cs},movementY:function(t){return"movementY"in t?t.movementY:os}}),$u=wt(or),Zm=Y({},or,{dataTransfer:0}),Fm=wt(Zm),Jm=Y({},Al,{relatedTarget:0}),us=wt(Jm),Wm=Y({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),Im=wt(Wm),$m=Y({},xn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ty=wt($m),ey=Y({},xn,{data:0}),tf=wt(ey),ny={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ay={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ly={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ly[t])?!!e[t]:!1}function Lc(){return iy}var ry=Y({},Al,{key:function(t){if(t.key){var e=ny[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=vi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ay[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lc,charCode:function(t){return t.type==="keypress"?vi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sy=wt(ry),cy=Y({},or,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ef=wt(cy),oy=Y({},Al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lc}),uy=wt(oy),fy=Y({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),dy=wt(fy),hy=Y({},or,{deltaX:function(t){return"deltaX"in t?t.deltaX:("wheelDeltaX"in t)?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:("wheelDeltaY"in t)?-t.wheelDeltaY:("wheelDelta"in t)?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),py=wt(hy),my=Y({},xn,{newState:0,oldState:0}),yy=wt(my),gy=[9,13,27,32],qc=ge&&"CompositionEvent"in window,Va=null;ge&&"documentMode"in document&&(Va=document.documentMode);var vy=ge&&"TextEvent"in window&&!Va,Ud=ge&&(!qc||Va&&8<Va&&11>=Va),nf=String.fromCharCode(32),af=!1;function Nd(t,e){switch(t){case"keyup":return gy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hd(t){return t=t.detail,typeof t==="object"&&"data"in t?t.data:null}var qn=!1;function by(t,e){switch(t){case"compositionend":return Hd(e);case"keypress":if(e.which!==32)return null;return af=!0,nf;case"textInput":return t=e.data,t===nf&&af?null:t;default:return null}}function xy(t,e){if(qn)return t==="compositionend"||!qc&&Nd(t,e)?(t=_d(),gi=Hc=Ge=null,qn=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ud&&e.locale!=="ko"?null:e.data;default:return null}}var Sy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Sy[t.type]:e==="textarea"?!0:!1}function Ld(t,e,n,a){Ln?Jn?Jn.push(a):Jn=[a]:Ln=a,e=$i(e,"onChange"),0<e.length&&(n=new cr("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Za=null,cl=null;function wy(t){D0(t,0)}function ur(t){var e=qa(t);if(Od(e))return t}function rf(t,e){if(t==="change")return e}var qd=!1;if(ge){if(ge){if(ja="oninput"in document,!ja)bi=document.createElement("div"),bi.setAttribute("oninput","return;"),ja=typeof bi.oninput==="function";Pa=ja}else Pa=!1;qd=Pa&&(!document.documentMode||9<document.documentMode)}var Pa,ja,bi;function sf(){Za&&(Za.detachEvent("onpropertychange",Pd),cl=Za=null)}function Pd(t){if(t.propertyName==="value"&&ur(cl)){var e=[];Ld(e,cl,t,Nc(t)),Gd(wy,e)}}function Ey(t,e,n){t==="focusin"?(sf(),Za=e,cl=n,Za.attachEvent("onpropertychange",Pd)):t==="focusout"&&sf()}function Ty(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ur(cl)}function Ay(t,e){if(t==="click")return ur(e)}function By(t,e){if(t==="input"||t==="change")return ur(e)}function Ry(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ct=typeof Object.is==="function"?Object.is:Ry;function ol(t,e){if(Ct(t,e))return!0;if(typeof t!=="object"||t===null||typeof e!=="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Ps.call(e,l)||!Ct(t[l],e[l]))return!1}return!0}function cf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function of(t,e){var n=cf(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=cf(n)}}function jd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?jd(t,e.parentNode):("contains"in t)?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Qd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=_i(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href==="string"}catch(a){n=!1}if(n)t=e.contentWindow;else break;e=_i(t.document)}return e}function Pc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var My=ge&&"documentMode"in document&&11>=document.documentMode,Pn=null,Zs=null,Fa=null,Fs=!1;function uf(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fs||Pn==null||Pn!==_i(a)||(a=Pn,("selectionStart"in a)&&Pc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Fa&&ol(Fa,a)||(Fa=a,a=$i(Zs,"onSelect"),0<a.length&&(e=new cr("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=Pn)))}function tn(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var jn={animationend:tn("Animation","AnimationEnd"),animationiteration:tn("Animation","AnimationIteration"),animationstart:tn("Animation","AnimationStart"),transitionrun:tn("Transition","TransitionRun"),transitionstart:tn("Transition","TransitionStart"),transitioncancel:tn("Transition","TransitionCancel"),transitionend:tn("Transition","TransitionEnd")},fs={},Yd={};ge&&(Yd=document.createElement("div").style,("AnimationEvent"in window)||(delete jn.animationend.animation,delete jn.animationiteration.animation,delete jn.animationstart.animation),("TransitionEvent"in window)||delete jn.transitionend.transition);function Sn(t){if(fs[t])return fs[t];if(!jn[t])return t;var e=jn[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Yd)return fs[t]=e[n];return t}var Xd=Sn("animationend"),Kd=Sn("animationiteration"),Vd=Sn("animationstart"),Oy=Sn("transitionrun"),Cy=Sn("transitionstart"),Dy=Sn("transitioncancel"),Zd=Sn("transitionend"),Fd=new Map,Js="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Js.push("scrollEnd");function Ft(t,e){Fd.set(t,e),bn(e,[t])}var Ui=typeof reportError==="function"?reportError:function(t){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t==="object"&&t!==null&&typeof t.message==="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",t);return}console.error(t)},kt=[],Qn=0,jc=0;function fr(){for(var t=Qn,e=jc=Qn=0;e<t;){var n=kt[e];kt[e++]=null;var a=kt[e];kt[e++]=null;var l=kt[e];kt[e++]=null;var i=kt[e];if(kt[e++]=null,a!==null&&l!==null){var r=a.pending;r===null?l.next=l:(l.next=r.next,r.next=l),a.pending=l}i!==0&&Jd(n,l,i)}}function dr(t,e,n,a){kt[Qn++]=t,kt[Qn++]=e,kt[Qn++]=n,kt[Qn++]=a,jc|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Qc(t,e,n,a){return dr(t,e,n,a),Ni(t)}function wn(t,e){return dr(t,null,null,e),Ni(t)}function Jd(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-Ot(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function Ni(t){if(50<ll)throw ll=0,gc=null,Error(v(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Yn={};function zy(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function At(t,e,n,a){return new zy(t,e,n,a)}function Yc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pe(t,e){var n=t.alternate;return n===null?(n=At(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Wd(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function xi(t,e,n,a,l,i){var r=0;if(a=t,typeof t==="function")Yc(t)&&(r=1);else if(typeof t==="string")r=Hg(t,n,te.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Ns:return t=At(31,n,e,l),t.elementType=Ns,t.lanes=i,t;case Un:return cn(n.children,l,i,e);case md:r=8,l|=24;break;case Gs:return t=At(12,n,e,l|2),t.elementType=Gs,t.lanes=i,t;case _s:return t=At(13,n,e,l),t.elementType=_s,t.lanes=i,t;case Us:return t=At(19,n,e,l),t.elementType=Us,t.lanes=i,t;default:if(typeof t==="object"&&t!==null)switch(t.$$typeof){case fe:r=10;break t;case yd:r=9;break t;case Dc:r=11;break t;case zc:r=14;break t;case Re:r=16,a=null;break t}r=29,n=Error(v(130,t===null?"null":typeof t,"")),a=null}return e=At(r,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function cn(t,e,n,a){return t=At(7,t,a,e),t.lanes=n,t}function ds(t,e,n){return t=At(6,t,null,e),t.lanes=n,t}function Id(t){var e=At(18,null,null,0);return e.stateNode=t,e}function hs(t,e,n){return e=At(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ff=new WeakMap;function Ht(t,e){if(typeof t==="object"&&t!==null){var n=ff.get(t);if(n!==void 0)return n;return e={value:t,source:e,stack:Xu(e)},ff.set(t,e),e}return{value:t,source:e,stack:Xu(e)}}var Xn=[],Kn=0,Hi=null,ul=0,_t=[],Ut=0,Xe=null,Wt=1,It="";function oe(t,e){Xn[Kn++]=ul,Xn[Kn++]=Hi,Hi=t,ul=e}function $d(t,e,n){_t[Ut++]=Wt,_t[Ut++]=It,_t[Ut++]=Xe,Xe=t;var a=Wt;t=It;var l=32-Ot(a)-1;a&=~(1<<l),n+=1;var i=32-Ot(e)+l;if(30<i){var r=l-l%5;i=(a&(1<<r)-1).toString(32),a>>=r,l-=r,Wt=1<<32-Ot(e)+l|n<<l|a,It=i+t}else Wt=1<<i|n<<l|a,It=t}function Xc(t){t.return!==null&&(oe(t,1),$d(t,1,0))}function Kc(t){for(;t===Hi;)Hi=Xn[--Kn],Xn[Kn]=null,ul=Xn[--Kn],Xn[Kn]=null;for(;t===Xe;)Xe=_t[--Ut],_t[Ut]=null,It=_t[--Ut],_t[Ut]=null,Wt=_t[--Ut],_t[Ut]=null}function th(t,e){_t[Ut++]=Wt,_t[Ut++]=It,_t[Ut++]=Xe,Wt=e.id,It=e.overflow,Xe=t}var ot=null,Q=null,k=!1,Le=null,Lt=!1,Ws=Error(v(519));function Ke(t){var e=Error(v(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fl(Ht(e,t)),Ws}function df(t){var{stateNode:e,type:n,memoizedProps:a}=t;switch(e[ct]=t,e[St]=a,n){case"dialog":O("cancel",e),O("close",e);break;case"iframe":case"object":case"embed":O("load",e);break;case"video":case"audio":for(n=0;n<ml.length;n++)O(ml[n],e);break;case"source":O("error",e);break;case"img":case"image":case"link":O("error",e),O("load",e);break;case"details":O("toggle",e);break;case"input":O("invalid",e),Cd(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":O("invalid",e);break;case"textarea":O("invalid",e),zd(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!=="string"&&typeof n!=="number"&&typeof n!=="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||G0(e.textContent,n)?(a.popover!=null&&(O("beforetoggle",e),O("toggle",e)),a.onScroll!=null&&O("scroll",e),a.onScrollEnd!=null&&O("scrollend",e),a.onClick!=null&&(e.onclick=de),e=!0):e=!1,e||Ke(t,!0)}function hf(t){for(ot=t.return;ot;)switch(ot.tag){case 5:case 31:case 13:Lt=!1;return;case 27:case 3:Lt=!0;return;default:ot=ot.return}}function Dn(t){if(t!==ot)return!1;if(!k)return hf(t),k=!0,!1;var e=t.tag,n;if(n=e!==3&&e!==27){if(n=e===5)n=t.type,n=!(n!=="form"&&n!=="button")||Tc(t.type,t.memoizedProps);n=!n}if(n&&Q&&Ke(t),hf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(317));Q=$f(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(317));Q=$f(t)}else e===27?(e=Q,Je(t.type)?(t=Mc,Mc=null,Q=t):Q=e):Q=ot?jt(t.stateNode.nextSibling):null;return!0}function pn(){Q=ot=null,k=!1}function ps(){var t=Le;return t!==null&&(bt===null?bt=t:bt.push.apply(bt,t),Le=null),t}function fl(t){Le===null?Le=[t]:Le.push(t)}var Is=ee(null),En=null,he=null;function Oe(t,e,n){P(Is,e._currentValue),e._currentValue=n}function me(t){t._currentValue=Is.current,rt(Is)}function $s(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function tc(t,e,n,a){var l=t.child;l!==null&&(l.return=t);for(;l!==null;){var i=l.dependencies;if(i!==null){var r=l.child;i=i.firstContext;t:for(;i!==null;){var s=i;i=l;for(var c=0;c<e.length;c++)if(s.context===e[c]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),$s(i.return,n,t),a||(r=null);break t}i=s.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(v(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),$s(r,n,t),r=null}else r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===t){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function ha(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(v(387));if(r=r.memoizedProps,r!==null){var s=l.type;Ct(l.pendingProps.value,r.value)||(t!==null?t.push(s):t=[s])}}else if(l===Di.current){if(r=l.alternate,r===null)throw Error(v(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(gl):t=[gl])}l=l.return}t!==null&&tc(e,t,n,a),e.flags|=262144}function Li(t){for(t=t.firstContext;t!==null;){if(!Ct(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function mn(t){En=t,he=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ut(t){return eh(En,t)}function si(t,e){return En===null&&mn(t),eh(t,e)}function eh(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},he===null){if(t===null)throw Error(v(308));he=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else he=he.next=e;return n}var ky=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},Gy=$e,_y=Ie,tt={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vc(){return{controller:new ky,data:new Map,refCount:0}}function Bl(t){t.refCount--,t.refCount===0&&Gy(_y,function(){t.controller.abort()})}var Ja=null,ec=0,la=0,Wn=null;function Uy(t,e){if(Ja===null){var n=Ja=[];ec=0,la=bo(),Wn={status:"pending",value:void 0,then:function(a){n.push(a)}}}return ec++,e.then(pf,pf),e}function pf(){if(--ec===0&&Ja!==null){Wn!==null&&(Wn.status="fulfilled");var t=Ja;Ja=null,la=0,Wn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Ny(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){a.status="rejected",a.reason=l;for(l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var mf=E.S;E.S=function(t,e){d0=Rt(),typeof e==="object"&&e!==null&&typeof e.then==="function"&&Uy(t,e),mf!==null&&mf(t,e)};var on=ee(null);function Zc(){var t=on.current;return t!==null?t:q.pooledCache}function Si(t,e){e===null?P(on,on.current):P(on,e.pool)}function nh(){var t=Zc();return t===null?null:{parent:tt._currentValue,pool:t}}var pa=Error(v(460)),Fc=Error(v(474)),hr=Error(v(542)),qi={then:function(){}};function yf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ah(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(de,de),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vf(t),t;default:if(typeof e.status==="string")e.then(de,de);else{if(t=q,t!==null&&100<t.shellSuspendCounter)throw Error(v(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,vf(t),t}throw un=e,pa}}function ln(t){try{var e=t._init;return e(t._payload)}catch(n){if(n!==null&&typeof n==="object"&&typeof n.then==="function")throw un=n,pa;throw n}}var un=null;function gf(){if(un===null)throw Error(v(459));var t=un;return un=null,t}function vf(t){if(t===pa||t===hr)throw Error(v(483))}var In=null,dl=0;function ci(t){var e=dl;return dl+=1,In===null&&(In=[]),ah(In,t,e)}function Ga(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function oi(t,e){if(e.$$typeof===Em)throw Error(v(525));throw t=Object.prototype.toString.call(e),Error(v(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function lh(t){function e(f,o){if(t){var p=f.deletions;p===null?(f.deletions=[o],f.flags|=16):p.push(o)}}function n(f,o){if(!t)return null;for(;o!==null;)e(f,o),o=o.sibling;return null}function a(f){for(var o=new Map;f!==null;)f.key!==null?o.set(f.key,f):o.set(f.index,f),f=f.sibling;return o}function l(f,o){return f=pe(f,o),f.index=0,f.sibling=null,f}function i(f,o,p){if(f.index=p,!t)return f.flags|=1048576,o;if(p=f.alternate,p!==null)return p=p.index,p<o?(f.flags|=67108866,o):p;return f.flags|=67108866,o}function r(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function s(f,o,p,g){if(o===null||o.tag!==6)return o=ds(p,f.mode,g),o.return=f,o;return o=l(o,p),o.return=f,o}function c(f,o,p,g){var w=p.type;if(w===Un)return m(f,o,p.props.children,g,p.key);if(o!==null&&(o.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Re&&ln(w)===o.type))return o=l(o,p.props),Ga(o,p),o.return=f,o;return o=xi(p.type,p.key,p.props,null,f.mode,g),Ga(o,p),o.return=f,o}function u(f,o,p,g){if(o===null||o.tag!==4||o.stateNode.containerInfo!==p.containerInfo||o.stateNode.implementation!==p.implementation)return o=hs(p,f.mode,g),o.return=f,o;return o=l(o,p.children||[]),o.return=f,o}function m(f,o,p,g,w){if(o===null||o.tag!==7)return o=cn(p,f.mode,g,w),o.return=f,o;return o=l(o,p),o.return=f,o}function y(f,o,p){if(typeof o==="string"&&o!==""||typeof o==="number"||typeof o==="bigint")return o=ds(""+o,f.mode,p),o.return=f,o;if(typeof o==="object"&&o!==null){switch(o.$$typeof){case ei:return p=xi(o.type,o.key,o.props,null,f.mode,p),Ga(p,o),p.return=f,p;case Ha:return o=hs(o,f.mode,p),o.return=f,o;case Re:return o=ln(o),y(f,o,p)}if(La(o)||za(o))return o=cn(o,f.mode,p,null),o.return=f,o;if(typeof o.then==="function")return y(f,ci(o),p);if(o.$$typeof===fe)return y(f,si(f,o),p);oi(f,o)}return null}function d(f,o,p,g){var w=o!==null?o.key:null;if(typeof p==="string"&&p!==""||typeof p==="number"||typeof p==="bigint")return w!==null?null:s(f,o,""+p,g);if(typeof p==="object"&&p!==null){switch(p.$$typeof){case ei:return p.key===w?c(f,o,p,g):null;case Ha:return p.key===w?u(f,o,p,g):null;case Re:return p=ln(p),d(f,o,p,g)}if(La(p)||za(p))return w!==null?null:m(f,o,p,g,null);if(typeof p.then==="function")return d(f,o,ci(p),g);if(p.$$typeof===fe)return d(f,o,si(f,p),g);oi(f,p)}return null}function h(f,o,p,g,w){if(typeof g==="string"&&g!==""||typeof g==="number"||typeof g==="bigint")return f=f.get(p)||null,s(o,f,""+g,w);if(typeof g==="object"&&g!==null){switch(g.$$typeof){case ei:return f=f.get(g.key===null?p:g.key)||null,c(o,f,g,w);case Ha:return f=f.get(g.key===null?p:g.key)||null,u(o,f,g,w);case Re:return g=ln(g),h(f,o,p,g,w)}if(La(g)||za(g))return f=f.get(p)||null,m(o,f,g,w,null);if(typeof g.then==="function")return h(f,o,p,ci(g),w);if(g.$$typeof===fe)return h(f,o,p,si(o,g),w);oi(o,g)}return null}function b(f,o,p,g){for(var w=null,T=null,S=o,A=o=0,R=null;S!==null&&A<p.length;A++){S.index>A?(R=S,S=null):R=S.sibling;var z=d(f,S,p[A],g);if(z===null){S===null&&(S=R);break}t&&S&&z.alternate===null&&e(f,S),o=i(z,o,A),T===null?w=z:T.sibling=z,T=z,S=R}if(A===p.length)return n(f,S),k&&oe(f,A),w;if(S===null){for(;A<p.length;A++)S=y(f,p[A],g),S!==null&&(o=i(S,o,A),T===null?w=S:T.sibling=S,T=S);return k&&oe(f,A),w}for(S=a(S);A<p.length;A++)R=h(S,f,A,p[A],g),R!==null&&(t&&R.alternate!==null&&S.delete(R.key===null?A:R.key),o=i(R,o,A),T===null?w=R:T.sibling=R,T=R);return t&&S.forEach(function(nt){return e(f,nt)}),k&&oe(f,A),w}function x(f,o,p,g){if(p==null)throw Error(v(151));for(var w=null,T=null,S=o,A=o=0,R=null,z=p.next();S!==null&&!z.done;A++,z=p.next()){S.index>A?(R=S,S=null):R=S.sibling;var nt=d(f,S,z.value,g);if(nt===null){S===null&&(S=R);break}t&&S&&nt.alternate===null&&e(f,S),o=i(nt,o,A),T===null?w=nt:T.sibling=nt,T=nt,S=R}if(z.done)return n(f,S),k&&oe(f,A),w;if(S===null){for(;!z.done;A++,z=p.next())z=y(f,z.value,g),z!==null&&(o=i(z,o,A),T===null?w=z:T.sibling=z,T=z);return k&&oe(f,A),w}for(S=a(S);!z.done;A++,z=p.next())z=h(S,f,A,z.value,g),z!==null&&(t&&z.alternate!==null&&S.delete(z.key===null?A:z.key),o=i(z,o,A),T===null?w=z:T.sibling=z,T=z);return t&&S.forEach(function(va){return e(f,va)}),k&&oe(f,A),w}function B(f,o,p,g){if(typeof p==="object"&&p!==null&&p.type===Un&&p.key===null&&(p=p.props.children),typeof p==="object"&&p!==null){switch(p.$$typeof){case ei:t:{for(var w=p.key;o!==null;){if(o.key===w){if(w=p.type,w===Un){if(o.tag===7){n(f,o.sibling),g=l(o,p.props.children),g.return=f,f=g;break t}}else if(o.elementType===w||typeof w==="object"&&w!==null&&w.$$typeof===Re&&ln(w)===o.type){n(f,o.sibling),g=l(o,p.props),Ga(g,p),g.return=f,f=g;break t}n(f,o);break}else e(f,o);o=o.sibling}p.type===Un?(g=cn(p.props.children,f.mode,g,p.key),g.return=f,f=g):(g=xi(p.type,p.key,p.props,null,f.mode,g),Ga(g,p),g.return=f,f=g)}return r(f);case Ha:t:{for(w=p.key;o!==null;){if(o.key===w)if(o.tag===4&&o.stateNode.containerInfo===p.containerInfo&&o.stateNode.implementation===p.implementation){n(f,o.sibling),g=l(o,p.children||[]),g.return=f,f=g;break t}else{n(f,o);break}else e(f,o);o=o.sibling}g=hs(p,f.mode,g),g.return=f,f=g}return r(f);case Re:return p=ln(p),B(f,o,p,g)}if(La(p))return b(f,o,p,g);if(za(p)){if(w=za(p),typeof w!=="function")throw Error(v(150));return p=w.call(p),x(f,o,p,g)}if(typeof p.then==="function")return B(f,o,ci(p),g);if(p.$$typeof===fe)return B(f,o,si(f,p),g);oi(f,p)}return typeof p==="string"&&p!==""||typeof p==="number"||typeof p==="bigint"?(p=""+p,o!==null&&o.tag===6?(n(f,o.sibling),g=l(o,p),g.return=f,f=g):(n(f,o),g=ds(p,f.mode,g),g.return=f,f=g),r(f)):n(f,o)}return function(f,o,p,g){try{dl=0;var w=B(f,o,p,g);return In=null,w}catch(S){if(S===pa||S===hr)throw S;var T=At(29,S,null,f.mode);return T.lanes=g,T.return=f,T}finally{}}}var yn=lh(!0),ih=lh(!1),Me=!1;function Jc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function fn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function dn(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(G&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Ni(t),Jd(t,null,n),e}return dr(t,a,e,n),Ni(t)}function Wa(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}function ms(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var ac=!1;function Ia(){if(ac){var t=Wn;if(t!==null)throw t}}function $a(t,e,n,a){ac=!1;var l=t.updateQueue;Me=!1;var{firstBaseUpdate:i,lastBaseUpdate:r}=l,s=l.shared.pending;if(s!==null){l.shared.pending=null;var c=s,u=c.next;c.next=null,r===null?i=u:r.next=u,r=c;var m=t.alternate;m!==null&&(m=m.updateQueue,s=m.lastBaseUpdate,s!==r&&(s===null?m.firstBaseUpdate=u:s.next=u,m.lastBaseUpdate=c))}if(i!==null){var y=l.baseState;r=0,m=u=c=null,s=i;do{var d=s.lane&-536870913,h=d!==s.lane;if(h?(D&d)===d:(a&d)===d){d!==0&&d===la&&(ac=!0),m!==null&&(m=m.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});t:{var b=t,x=s;d=e;var B=n;switch(x.tag){case 1:if(b=x.payload,typeof b==="function"){y=b.call(B,y,d);break t}y=b;break t;case 3:b.flags=b.flags&-65537|128;case 0:if(b=x.payload,d=typeof b==="function"?b.call(B,y,d):b,d===null||d===void 0)break t;y=Y({},y,d);break t;case 2:Me=!0}}d=s.callback,d!==null&&(t.flags|=64,h&&(t.flags|=8192),h=l.callbacks,h===null?l.callbacks=[d]:h.push(d))}else h={lane:d,tag:s.tag,payload:s.payload,callback:s.callback,next:null},m===null?(u=m=h,c=y):m=m.next=h,r|=d;if(s=s.next,s===null)if(s=l.shared.pending,s===null)break;else h=s,s=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}while(1);m===null&&(c=y),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=m,i===null&&(l.shared.lanes=0),Ze|=r,t.lanes=r,t.memoizedState=y}}function rh(t,e){if(typeof t!=="function")throw Error(v(191,t));t.call(e)}function sh(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)rh(n[t],e)}var ia=ee(null),Pi=ee(0);function bf(t,e){t=Se,P(Pi,t),P(ia,e),Se=t|e.baseLanes}function lc(){P(Pi,Se),P(ia,ia.current)}function Wc(){Se=Pi.current,rt(ia),rt(Pi)}var Dt=ee(null),qt=null;function Ce(t){var e=t.alternate;P(Z,Z.current&1),P(Dt,t),qt===null&&(e===null||ia.current!==null?qt=t:e.memoizedState!==null&&(qt=t))}function ic(t){P(Z,Z.current),P(Dt,t),qt===null&&(qt=t)}function ch(t){t.tag===22?(P(Z,Z.current),P(Dt,t),qt===null&&(qt=t)):De(t)}function De(){P(Z,Z.current),P(Dt,Dt.current)}function Tt(t){rt(Dt),qt===t&&(qt=null),rt(Z)}var Z=ee(0);function ji(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Bc(n)||Rc(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ve=0,M=null,L=null,W=null,Qi=!1,$n=!1,gn=!1,Yi=0,hl=0,ta=null,Hy=0;function K(){throw Error(v(321))}function Ic(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ct(t[n],e[n]))return!1;return!0}function $c(t,e,n,a,l,i){return ve=i,M=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,E.H=t===null||t.memoizedState===null?Lh:uo,gn=!1,i=n(a,l),gn=!1,$n&&(i=uh(e,n,a,l)),oh(t),i}function oh(t){E.H=pl;var e=L!==null&&L.next!==null;if(ve=0,W=L=M=null,Qi=!1,hl=0,ta=null,e)throw Error(v(300));t===null||et||(t=t.dependencies,t!==null&&Li(t)&&(et=!0))}function uh(t,e,n,a){M=t;var l=0;do{if($n&&(ta=null),hl=0,$n=!1,25<=l)throw Error(v(301));if(l+=1,W=L=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}E.H=qh,i=e(n,a)}while($n);return i}function Ly(){var t=E.H,e=t.useState()[0];return e=typeof e.then==="function"?Rl(e):e,t=t.useState()[0],(L!==null?L.memoizedState:null)!==t&&(M.flags|=1024),e}function to(){var t=Yi!==0;return Yi=0,t}function eo(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function no(t){if(Qi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Qi=!1}ve=0,W=L=M=null,$n=!1,hl=Yi=0,ta=null}function pt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return W===null?M.memoizedState=W=t:W=W.next=t,W}function F(){if(L===null){var t=M.alternate;t=t!==null?t.memoizedState:null}else t=L.next;var e=W===null?M.memoizedState:W.next;if(e!==null)W=e,L=t;else{if(t===null){if(M.alternate===null)throw Error(v(467));throw Error(v(310))}L=t,t={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},W===null?M.memoizedState=W=t:W=W.next=t}return W}function pr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rl(t){var e=hl;return hl+=1,ta===null&&(ta=[]),t=ah(ta,t,e),e=M,(W===null?e.memoizedState:W.next)===null&&(e=e.alternate,E.H=e===null||e.memoizedState===null?Lh:uo),t}function mr(t){if(t!==null&&typeof t==="object"){if(typeof t.then==="function")return Rl(t);if(t.$$typeof===fe)return ut(t)}throw Error(v(438,String(t)))}function ao(t){var e=null,n=M.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=M.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=pr(),M.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=Tm;return e.index++,n}function be(t,e){return typeof e==="function"?e(t):e}function wi(t){var e=F();return lo(e,L,t)}function lo(t,e,n){var a=t.queue;if(a===null)throw Error(v(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var r=l.next;l.next=i.next,i.next=r}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var s=r=null,c=null,u=e,m=!1;do{var y=u.lane&-536870913;if(y!==u.lane?(D&y)===y:(ve&y)===y){var d=u.revertLane;if(d===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),y===la&&(m=!0);else if((ve&d)===d){u=u.next,d===la&&(m=!0);continue}else y={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},c===null?(s=c=y,r=i):c=c.next=y,M.lanes|=d,Ze|=d;y=u.action,gn&&n(i,y),i=u.hasEagerState?u.eagerState:n(i,y)}else d={lane:y,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},c===null?(s=c=d,r=i):c=c.next=d,M.lanes|=y,Ze|=y;u=u.next}while(u!==null&&u!==e);if(c===null?r=i:c.next=s,!Ct(i,t.memoizedState)&&(et=!0,m&&(n=Wn,n!==null)))throw n;t.memoizedState=i,t.baseState=r,t.baseQueue=c,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function ys(t){var e=F(),n=e.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=t;var{dispatch:a,pending:l}=n,i=e.memoizedState;if(l!==null){n.pending=null;var r=l=l.next;do i=t(i,r.action),r=r.next;while(r!==l);Ct(i,e.memoizedState)||(et=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function fh(t,e,n){var a=M,l=F(),i=k;if(i){if(n===void 0)throw Error(v(407));n=n()}else n=e();var r=!Ct((L||l).memoizedState,n);if(r&&(l.memoizedState=n,et=!0),l=l.queue,io(ph.bind(null,a,l,t),[t]),l.getSnapshot!==e||r||W!==null&&W.memoizedState.tag&1){if(a.flags|=2048,ra(9,{destroy:void 0},hh.bind(null,a,l,n,e),null),q===null)throw Error(v(349));i||(ve&127)!==0||dh(a,e,n)}return n}function dh(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=M.updateQueue,e===null?(e=pr(),M.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function hh(t,e,n,a){e.value=n,e.getSnapshot=a,mh(e)&&yh(t)}function ph(t,e,n){return n(function(){mh(e)&&yh(t)})}function mh(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ct(t,n)}catch(a){return!0}}function yh(t){var e=wn(t,2);e!==null&&xt(e,t,2)}function rc(t){var e=pt();if(typeof t==="function"){var n=t;if(t=n(),gn){ke(!0);try{n()}finally{ke(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:t},e}function gh(t,e,n,a){return t.baseState=n,lo(t,L,typeof a==="function"?a:be)}function qy(t,e,n,a,l){if(gr(t))throw Error(v(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};E.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,vh(e,i)):(i.next=n.next,e.pending=n.next=i)}}function vh(t,e){var{action:n,payload:a}=e,l=t.state;if(e.isTransition){var i=E.T,r={};E.T=r;try{var s=n(l,a),c=E.S;c!==null&&c(r,s),xf(t,e,s)}catch(u){sc(t,e,u)}finally{i!==null&&r.types!==null&&(i.types=r.types),E.T=i}}else try{i=n(l,a),xf(t,e,i)}catch(u){sc(t,e,u)}}function xf(t,e,n){n!==null&&typeof n==="object"&&typeof n.then==="function"?n.then(function(a){Sf(t,e,a)},function(a){return sc(t,e,a)}):Sf(t,e,n)}function Sf(t,e,n){e.status="fulfilled",e.value=n,bh(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,vh(t,n)))}function sc(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,bh(e),e=e.next;while(e!==a)}t.action=null}function bh(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function xh(t,e){return e}function wf(t,e){if(k){var n=q.formState;if(n!==null){t:{var a=M;if(k){if(Q){e:{var l=Q;for(var i=Lt;l.nodeType!==8;){if(!i){l=null;break e}if(l=jt(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Q=jt(l.nextSibling),a=l.data==="F!";break t}}Ke(a)}a=!1}a&&(e=n[0])}}return n=pt(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xh,lastRenderedState:e},n.queue=a,n=Uh.bind(null,M,a),a.dispatch=n,a=rc(!1),i=oo.bind(null,M,!1,a.queue),a=pt(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=qy.bind(null,M,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function Ef(t){var e=F();return Sh(e,L,t)}function Sh(t,e,n){if(e=lo(t,e,xh)[0],t=wi(be)[0],typeof e==="object"&&e!==null&&typeof e.then==="function")try{var a=Rl(e)}catch(r){if(r===pa)throw hr;throw r}else a=e;e=F();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(M.flags|=2048,ra(9,{destroy:void 0},Py.bind(null,l,n),null)),[a,i,t]}function Py(t,e){t.action=e}function Tf(t){var e=F(),n=L;if(n!==null)return Sh(e,n,t);F(),e=e.memoizedState,n=F();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function ra(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=M.updateQueue,e===null&&(e=pr(),M.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function wh(){return F().memoizedState}function Ei(t,e,n,a){var l=pt();M.flags|=t,l.memoizedState=ra(1|e,{destroy:void 0},n,a===void 0?null:a)}function yr(t,e,n,a){var l=F();a=a===void 0?null:a;var i=l.memoizedState.inst;L!==null&&a!==null&&Ic(a,L.memoizedState.deps)?l.memoizedState=ra(e,i,n,a):(M.flags|=t,l.memoizedState=ra(1|e,i,n,a))}function Af(t,e){Ei(8390656,8,t,e)}function io(t,e){yr(2048,8,t,e)}function jy(t){M.flags|=4;var e=M.updateQueue;if(e===null)e=pr(),M.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Eh(t){var e=F().memoizedState;return jy({ref:e,nextImpl:t}),function(){if((G&2)!==0)throw Error(v(440));return e.impl.apply(void 0,arguments)}}function Th(t,e){return yr(4,2,t,e)}function Ah(t,e){return yr(4,4,t,e)}function Bh(t,e){if(typeof e==="function"){t=t();var n=e(t);return function(){typeof n==="function"?n():e(null)}}if(e!==null&&e!==void 0)return t=t(),e.current=t,function(){e.current=null}}function Rh(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,yr(4,4,Bh.bind(null,e,t),n)}function ro(){}function Mh(t,e){var n=F();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Ic(e,a[1]))return a[0];return n.memoizedState=[t,e],t}function Oh(t,e){var n=F();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Ic(e,a[1]))return a[0];if(a=t(),gn){ke(!0);try{t()}finally{ke(!1)}}return n.memoizedState=[a,e],a}function so(t,e,n){if(n===void 0||(ve&1073741824)!==0&&(D&261930)===0)return t.memoizedState=e;return t.memoizedState=n,t=p0(),M.lanes|=t,Ze|=t,n}function Ch(t,e,n,a){if(Ct(n,e))return n;if(ia.current!==null)return t=so(t,n,a),Ct(t,e)||(et=!0),t;if((ve&42)===0||(ve&1073741824)!==0&&(D&261930)===0)return et=!0,t.memoizedState=n;return t=p0(),M.lanes|=t,Ze|=t,e}function Dh(t,e,n,a,l){var i=_.p;_.p=i!==0&&8>i?i:8;var r=E.T,s={};E.T=s,oo(t,!1,e,n);try{var c=l(),u=E.S;if(u!==null&&u(s,c),c!==null&&typeof c==="object"&&typeof c.then==="function"){var m=Ny(c,a);tl(t,e,m,Pt(t))}else tl(t,e,a,Pt(t))}catch(y){tl(t,e,{then:function(){},status:"rejected",reason:y},Pt())}finally{_.p=i,r!==null&&s.types!==null&&(r.types=s.types),E.T=r}}function Qy(){}function cc(t,e,n,a){if(t.tag!==5)throw Error(v(476));var l=zh(t).queue;Dh(t,l,e,sn,n===null?Qy:function(){return kh(t),n(a)})}function zh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:sn,baseState:sn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:sn},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:be,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function kh(t){var e=zh(t);e.next===null&&(e=t.alternate.memoizedState),tl(t,e.next.queue,{},Pt())}function co(){return ut(gl)}function Gh(){return F().memoizedState}function _h(){return F().memoizedState}function Yy(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Pt();t=fn(n);var a=dn(e,t,n);a!==null&&(xt(a,e,n),Wa(a,e,n)),e={cache:Vc()},t.payload=e;return}e=e.return}}function Xy(t,e,n){var a=Pt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},gr(t)?Nh(e,n):(n=Qc(t,e,n,a),n!==null&&(xt(n,t,a),Hh(n,e,a)))}function Uh(t,e,n){var a=Pt();tl(t,e,n,a)}function tl(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(gr(t))Nh(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var r=e.lastRenderedState,s=i(r,n);if(l.hasEagerState=!0,l.eagerState=s,Ct(s,r))return dr(t,e,l,0),q===null&&fr(),!1}catch(c){}finally{}if(n=Qc(t,e,l,a),n!==null)return xt(n,t,a),Hh(n,e,a),!0}return!1}function oo(t,e,n,a){if(a={lane:2,revertLane:bo(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gr(t)){if(e)throw Error(v(479))}else e=Qc(t,n,a,2),e!==null&&xt(e,t,2)}function gr(t){var e=t.alternate;return t===M||e!==null&&e===M}function Nh(t,e){$n=Qi=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Hh(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,wd(t,n)}}var pl={readContext:ut,use:mr,useCallback:K,useContext:K,useEffect:K,useImperativeHandle:K,useLayoutEffect:K,useInsertionEffect:K,useMemo:K,useReducer:K,useRef:K,useState:K,useDebugValue:K,useDeferredValue:K,useTransition:K,useSyncExternalStore:K,useId:K,useHostTransitionStatus:K,useFormState:K,useActionState:K,useOptimistic:K,useMemoCache:K,useCacheRefresh:K};pl.useEffectEvent=K;var Lh={readContext:ut,use:mr,useCallback:function(t,e){return pt().memoizedState=[t,e===void 0?null:e],t},useContext:ut,useEffect:Af,useImperativeHandle:function(t,e,n){n=n!==null&&n!==void 0?n.concat([t]):null,Ei(4194308,4,Bh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ei(4194308,4,t,e)},useInsertionEffect:function(t,e){Ei(4,2,t,e)},useMemo:function(t,e){var n=pt();e=e===void 0?null:e;var a=t();if(gn){ke(!0);try{t()}finally{ke(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=pt();if(n!==void 0){var l=n(e);if(gn){ke(!0);try{n(e)}finally{ke(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=Xy.bind(null,M,t),[a.memoizedState,t]},useRef:function(t){var e=pt();return t={current:t},e.memoizedState=t},useState:function(t){t=rc(t);var e=t.queue,n=Uh.bind(null,M,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:ro,useDeferredValue:function(t,e){var n=pt();return so(n,t,e)},useTransition:function(){var t=rc(!1);return t=Dh.bind(null,M,t.queue,!0,!1),pt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=M,l=pt();if(k){if(n===void 0)throw Error(v(407));n=n()}else{if(n=e(),q===null)throw Error(v(349));(D&127)!==0||dh(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,Af(ph.bind(null,a,i,t),[t]),a.flags|=2048,ra(9,{destroy:void 0},hh.bind(null,a,i,n,e),null),n},useId:function(){var t=pt(),e=q.identifierPrefix;if(k){var n=It,a=Wt;n=(a&~(1<<32-Ot(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Yi++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Hy++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:co,useFormState:wf,useActionState:wf,useOptimistic:function(t){var e=pt();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=oo.bind(null,M,!0,n),n.dispatch=e,[t,e]},useMemoCache:ao,useCacheRefresh:function(){return pt().memoizedState=Yy.bind(null,M)},useEffectEvent:function(t){var e=pt(),n={impl:t};return e.memoizedState=n,function(){if((G&2)!==0)throw Error(v(440));return n.impl.apply(void 0,arguments)}}},uo={readContext:ut,use:mr,useCallback:Mh,useContext:ut,useEffect:io,useImperativeHandle:Rh,useInsertionEffect:Th,useLayoutEffect:Ah,useMemo:Oh,useReducer:wi,useRef:wh,useState:function(){return wi(be)},useDebugValue:ro,useDeferredValue:function(t,e){var n=F();return Ch(n,L.memoizedState,t,e)},useTransition:function(){var t=wi(be)[0],e=F().memoizedState;return[typeof t==="boolean"?t:Rl(t),e]},useSyncExternalStore:fh,useId:Gh,useHostTransitionStatus:co,useFormState:Ef,useActionState:Ef,useOptimistic:function(t,e){var n=F();return gh(n,L,t,e)},useMemoCache:ao,useCacheRefresh:_h};uo.useEffectEvent=Eh;var qh={readContext:ut,use:mr,useCallback:Mh,useContext:ut,useEffect:io,useImperativeHandle:Rh,useInsertionEffect:Th,useLayoutEffect:Ah,useMemo:Oh,useReducer:ys,useRef:wh,useState:function(){return ys(be)},useDebugValue:ro,useDeferredValue:function(t,e){var n=F();return L===null?so(n,t,e):Ch(n,L.memoizedState,t,e)},useTransition:function(){var t=ys(be)[0],e=F().memoizedState;return[typeof t==="boolean"?t:Rl(t),e]},useSyncExternalStore:fh,useId:Gh,useHostTransitionStatus:co,useFormState:Tf,useActionState:Tf,useOptimistic:function(t,e){var n=F();if(L!==null)return gh(n,L,t,e);return n.baseState=t,[t,n.queue.dispatch]},useMemoCache:ao,useCacheRefresh:_h};qh.useEffectEvent=Eh;function gs(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n===null||n===void 0?e:Y({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var oc={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=Pt(),l=fn(a);l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=dn(t,l,a),e!==null&&(xt(e,t,a),Wa(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=Pt(),l=fn(a);l.tag=1,l.payload=e,n!==void 0&&n!==null&&(l.callback=n),e=dn(t,l,a),e!==null&&(xt(e,t,a),Wa(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Pt(),a=fn(n);a.tag=2,e!==void 0&&e!==null&&(a.callback=e),e=dn(t,a,n),e!==null&&(xt(e,t,n),Wa(e,t,n))}};function Bf(t,e,n,a,l,i,r){return t=t.stateNode,typeof t.shouldComponentUpdate==="function"?t.shouldComponentUpdate(a,i,r):e.prototype&&e.prototype.isPureReactComponent?!ol(n,a)||!ol(l,i):!0}function Rf(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&oc.enqueueReplaceState(e,e.state,null)}function vn(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=Y({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function Ky(t){Ui(t)}function Vy(t){console.error(t)}function Zy(t){Ui(t)}function Xi(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Mf(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function uc(t,e,n){return n=fn(n),n.tag=3,n.payload={element:null},n.callback=function(){Xi(t,e)},n}function Ph(t){return t=fn(t),t.tag=3,t}function jh(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l==="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){Mf(e,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch==="function"&&(t.callback=function(){Mf(e,n,a),typeof l!=="function"&&(qe===null?qe=new Set([this]):qe.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function Fy(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a==="object"&&typeof a.then==="function"){if(e=n.alternate,e!==null&&ha(e,n,l,!0),n=Dt.current,n!==null){switch(n.tag){case 31:case 13:return qt===null?Ji():n.alternate===null&&V===0&&(V=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===qi?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),Ms(t,a,l)),!1;case 22:return n.flags|=65536,a===qi?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),Ms(t,a,l)),!1}throw Error(v(435,n.tag))}return Ms(t,a,l),Ji(),!1}if(k)return e=Dt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Ws&&(t=Error(v(422),{cause:a}),fl(Ht(t,n)))):(a!==Ws&&(e=Error(v(423),{cause:a}),fl(Ht(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=Ht(a,n),l=uc(t.stateNode,a,l),ms(t,l),V!==4&&(V=2)),!1;var i=Error(v(520),{cause:a});if(i=Ht(i,n),al===null?al=[i]:al.push(i),V!==4&&(V=2),e===null)return!0;a=Ht(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=uc(n.stateNode,a,t),ms(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError==="function"||i!==null&&typeof i.componentDidCatch==="function"&&(qe===null||!qe.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Ph(l),jh(l,t,n,a),ms(n,l),!1}n=n.return}while(n!==null);return!1}var fo=Error(v(461)),et=!1;function st(t,e,n,a){e.child=t===null?ih(e,null,n,a):yn(e,t.child,n,a)}function Of(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var r={};for(var s in a)s!=="ref"&&(r[s]=a[s])}else r=a;if(mn(e),a=$c(t,e,n,r,i,l),s=to(),t!==null&&!et)return eo(t,e,l),xe(t,e,l);return k&&s&&Xc(e),e.flags|=1,st(t,e,a,l),e.child}function Cf(t,e,n,a,l){if(t===null){var i=n.type;if(typeof i==="function"&&!Yc(i)&&i.defaultProps===void 0&&n.compare===null)return e.tag=15,e.type=i,Qh(t,e,i,a,l);return t=xi(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t}if(i=t.child,!ho(t,l)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:ol,n(r,a)&&t.ref===e.ref)return xe(t,e,l)}return e.flags|=1,t=pe(i,a),t.ref=e.ref,t.return=e,e.child=t}function Qh(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(ol(i,a)&&t.ref===e.ref)if(et=!1,e.pendingProps=a=i,ho(t,l))(t.flags&131072)!==0&&(et=!0);else return e.lanes=t.lanes,xe(t,e,l)}return fc(t,e,n,a,l)}function Yh(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){a=e.child=t.child;for(l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return Df(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Si(e,i!==null?i.cachePool:null),i!==null?bf(e,i):lc(),ch(e);else return a=e.lanes=536870912,Df(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Si(e,i.cachePool),bf(e,i),De(e),e.memoizedState=null):(t!==null&&Si(e,null),lc(),De(e));return st(t,e,l,n),e.child}function Qa(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Df(t,e,n,a,l){var i=Zc();return i=i===null?null:{parent:tt._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&Si(e,null),lc(),ch(e),t!==null&&ha(t,e,a,!0),e.childLanes=l,null}function Ti(t,e){return e=Ki({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function zf(t,e,n){return yn(e,t.child,null,n),t=Ti(e,e.pendingProps),t.flags|=2,Tt(e),e.memoizedState=null,t}function Jy(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(k){if(a.mode==="hidden")return t=Ti(e,a),e.lanes=536870912,Qa(null,t);if(ic(e),(t=Q)?(t=N0(t,Lt),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xe!==null?{id:Wt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=Id(t),n.return=e,e.child=n,ot=e,Q=null)):t=null,t===null)throw Ke(e);return e.lanes=536870912,null}return Ti(e,a)}var i=t.memoizedState;if(i!==null){var r=i.dehydrated;if(ic(e),l)if(e.flags&256)e.flags&=-257,e=zf(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(v(558));else if(et||ha(t,e,n,!1),l=(n&t.childLanes)!==0,et||l){if(a=q,a!==null&&(r=Ed(a,n),r!==0&&r!==i.retryLane))throw i.retryLane=r,wn(t,r),xt(a,t,r),fo;Ji(),e=zf(t,e,n)}else t=i.treeContext,Q=jt(r.nextSibling),ot=e,k=!0,Le=null,Lt=!1,t!==null&&th(e,t),e=Ti(e,a),e.flags|=4096;return e}return t=pe(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ai(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!=="function"&&typeof n!=="object")throw Error(v(284));if(t===null||t.ref!==n)e.flags|=4194816}}function fc(t,e,n,a,l){if(mn(e),n=$c(t,e,n,a,void 0,l),a=to(),t!==null&&!et)return eo(t,e,l),xe(t,e,l);return k&&a&&Xc(e),e.flags|=1,st(t,e,n,l),e.child}function kf(t,e,n,a,l,i){if(mn(e),e.updateQueue=null,n=uh(e,a,n,l),oh(t),a=to(),t!==null&&!et)return eo(t,e,i),xe(t,e,i);return k&&a&&Xc(e),e.flags|=1,st(t,e,n,i),e.child}function Gf(t,e,n,a,l){if(mn(e),e.stateNode===null){var i=Yn,r=n.contextType;typeof r==="object"&&r!==null&&(i=ut(r)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=oc,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},Jc(e),r=n.contextType,i.context=typeof r==="object"&&r!==null?ut(r):Yn,i.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r==="function"&&(gs(e,n,r,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps==="function"||typeof i.getSnapshotBeforeUpdate==="function"||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(r=i.state,typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&oc.enqueueReplaceState(i,i.state,null),$a(e,a,i,l),Ia(),i.state=e.memoizedState),typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var s=e.memoizedProps,c=vn(n,s);i.props=c;var u=i.context,m=n.contextType;r=Yn,typeof m==="object"&&m!==null&&(r=ut(m));var y=n.getDerivedStateFromProps;m=typeof y==="function"||typeof i.getSnapshotBeforeUpdate==="function",s=e.pendingProps!==s,m||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(s||u!==r)&&Rf(e,i,a,r),Me=!1;var d=e.memoizedState;i.state=d,$a(e,a,i,l),Ia(),u=e.memoizedState,s||d!==u||Me?(typeof y==="function"&&(gs(e,n,y,a),u=e.memoizedState),(c=Me||Bf(e,n,c,a,d,u,r))?(m||typeof i.UNSAFE_componentWillMount!=="function"&&typeof i.componentWillMount!=="function"||(typeof i.componentWillMount==="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==="function"&&(e.flags|=4194308)):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=u),i.props=a,i.state=u,i.context=r,a=c):(typeof i.componentDidMount==="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,nc(t,e),r=e.memoizedProps,m=vn(n,r),i.props=m,y=e.pendingProps,d=i.context,u=n.contextType,c=Yn,typeof u==="object"&&u!==null&&(c=ut(u)),s=n.getDerivedStateFromProps,(u=typeof s==="function"||typeof i.getSnapshotBeforeUpdate==="function")||typeof i.UNSAFE_componentWillReceiveProps!=="function"&&typeof i.componentWillReceiveProps!=="function"||(r!==y||d!==c)&&Rf(e,i,a,c),Me=!1,d=e.memoizedState,i.state=d,$a(e,a,i,l),Ia();var h=e.memoizedState;r!==y||d!==h||Me||t!==null&&t.dependencies!==null&&Li(t.dependencies)?(typeof s==="function"&&(gs(e,n,s,a),h=e.memoizedState),(m=Me||Bf(e,n,m,a,d,h,c)||t!==null&&t.dependencies!==null&&Li(t.dependencies))?(u||typeof i.UNSAFE_componentWillUpdate!=="function"&&typeof i.componentWillUpdate!=="function"||(typeof i.componentWillUpdate==="function"&&i.componentWillUpdate(a,h,c),typeof i.UNSAFE_componentWillUpdate==="function"&&i.UNSAFE_componentWillUpdate(a,h,c)),typeof i.componentDidUpdate==="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!=="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=h),i.props=a,i.state=h,i.context=c,a=m):(typeof i.componentDidUpdate!=="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!=="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,Ai(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!=="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=yn(e,t.child,null,l),e.child=yn(e,null,n,l)):st(t,e,n,l),e.memoizedState=i.state,t=e.child):t=xe(t,e,l),t}function _f(t,e,n,a){return pn(),e.flags|=256,st(t,e,n,a),e.child}var vs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bs(t){return{baseLanes:t,cachePool:nh()}}function xs(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Bt),t}function Xh(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,r;if((r=i)||(r=t!==null&&t.memoizedState===null?!1:(Z.current&2)!==0),r&&(l=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(k){if(l?Ce(e):De(e),(t=Q)?(t=N0(t,Lt),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xe!==null?{id:Wt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},n=Id(t),n.return=e,e.child=n,ot=e,Q=null)):t=null,t===null)throw Ke(e);return Rc(t)?e.lanes=32:e.lanes=536870912,null}var s=a.children;if(a=a.fallback,l)return De(e),l=e.mode,s=Ki({mode:"hidden",children:s},l),a=cn(a,l,n,null),s.return=e,a.return=e,s.sibling=a,e.child=s,a=e.child,a.memoizedState=bs(n),a.childLanes=xs(t,r,n),e.memoizedState=vs,Qa(null,a);return Ce(e),dc(e,s)}var c=t.memoizedState;if(c!==null&&(s=c.dehydrated,s!==null)){if(i)e.flags&256?(Ce(e),e.flags&=-257,e=Ss(t,e,n)):e.memoizedState!==null?(De(e),e.child=t.child,e.flags|=128,e=null):(De(e),s=a.fallback,l=e.mode,a=Ki({mode:"visible",children:a.children},l),s=cn(s,l,n,null),s.flags|=2,a.return=e,s.return=e,a.sibling=s,e.child=a,yn(e,t.child,null,n),a=e.child,a.memoizedState=bs(n),a.childLanes=xs(t,r,n),e.memoizedState=vs,e=Qa(null,a));else if(Ce(e),Rc(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var u=r.dgst;r=u,a=Error(v(419)),a.stack="",a.digest=r,fl({value:a,source:null,stack:null}),e=Ss(t,e,n)}else if(et||ha(t,e,n,!1),r=(n&t.childLanes)!==0,et||r){if(r=q,r!==null&&(a=Ed(r,n),a!==0&&a!==c.retryLane))throw c.retryLane=a,wn(t,a),xt(r,t,a),fo;Bc(s)||Ji(),e=Ss(t,e,n)}else Bc(s)?(e.flags|=192,e.child=t.child,e=null):(t=c.treeContext,Q=jt(s.nextSibling),ot=e,k=!0,Le=null,Lt=!1,t!==null&&th(e,t),e=dc(e,a.children),e.flags|=4096);return e}if(l)return De(e),s=a.fallback,l=e.mode,c=t.child,u=c.sibling,a=pe(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&65011712,u!==null?s=pe(u,s):(s=cn(s,l,n,null),s.flags|=2),s.return=e,a.return=e,a.sibling=s,e.child=a,Qa(null,a),a=e.child,s=t.child.memoizedState,s===null?s=bs(n):(l=s.cachePool,l!==null?(c=tt._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=nh(),s={baseLanes:s.baseLanes|n,cachePool:l}),a.memoizedState=s,a.childLanes=xs(t,r,n),e.memoizedState=vs,Qa(t.child,a);return Ce(e),n=t.child,t=n.sibling,n=pe(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function dc(t,e){return e=Ki({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ki(t,e){return t=At(22,t,null,e),t.lanes=0,t}function Ss(t,e,n){return yn(e,t.child,null,n),t=dc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Uf(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),$s(t.return,e,n)}function ws(t,e,n,a,l,i){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=l,r.treeForkCount=i)}function Kh(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var r=Z.current,s=(r&2)!==0;if(s?(r=r&1|2,e.flags|=128):r&=1,P(Z,r),st(t,e,a,n),a=k?ul:0,!s&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Uf(t,n,e);else if(t.tag===19)Uf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":n=e.child;for(l=null;n!==null;)t=n.alternate,t!==null&&ji(t)===null&&(l=n),n=n.sibling;n=l,n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),ws(e,!1,l,n,i,a);break;case"backwards":case"unstable_legacy-backwards":n=null,l=e.child;for(e.child=null;l!==null;){if(t=l.alternate,t!==null&&ji(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}ws(e,!0,n,null,i,a);break;case"together":ws(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function xe(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ze|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(ha(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(v(153));if(e.child!==null){t=e.child,n=pe(t,t.pendingProps),e.child=n;for(n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=pe(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function ho(t,e){if((t.lanes&e)!==0)return!0;return t=t.dependencies,t!==null&&Li(t)?!0:!1}function Wy(t,e,n){switch(e.tag){case 3:zi(e,e.stateNode.containerInfo),Oe(e,tt,t.memoizedState.cache),pn();break;case 27:case 5:qs(e);break;case 4:zi(e,e.stateNode.containerInfo);break;case 10:Oe(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,ic(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ce(e),e.flags|=128,null;if((n&e.child.childLanes)!==0)return Xh(t,e,n);return Ce(e),t=xe(t,e,n),t!==null?t.sibling:null}Ce(e);break;case 19:var l=(t.flags&128)!==0;if(a=(n&e.childLanes)!==0,a||(ha(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return Kh(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),P(Z,Z.current),a)break;else return null;case 22:return e.lanes=0,Yh(t,e,n,e.pendingProps);case 24:Oe(e,tt,t.memoizedState.cache)}return xe(t,e,n)}function Vh(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)et=!0;else{if(!ho(t,n)&&(e.flags&128)===0)return et=!1,Wy(t,e,n);et=(t.flags&131072)!==0?!0:!1}else et=!1,k&&(e.flags&1048576)!==0&&$d(e,ul,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=ln(e.elementType),e.type=t,typeof t==="function")Yc(t)?(a=vn(t,a),e.tag=1,e=Gf(null,e,t,a,n)):(e.tag=0,e=fc(null,e,t,a,n));else{if(t!==void 0&&t!==null){var l=t.$$typeof;if(l===Dc){e.tag=11,e=Of(null,e,t,a,n);break t}else if(l===zc){e.tag=14,e=Cf(null,e,t,a,n);break t}}throw e=Hs(t)||t,Error(v(306,e,""))}}return e;case 0:return fc(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=vn(a,e.pendingProps),Gf(t,e,a,l,n);case 3:t:{if(zi(e,e.stateNode.containerInfo),t===null)throw Error(v(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,nc(t,e),$a(e,a,null,n);var r=e.memoizedState;if(a=r.cache,Oe(e,tt,a),a!==i.cache&&tc(e,[tt],n,!0),Ia(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=_f(t,e,a,n);break t}else if(a!==l){l=Ht(Error(v(424)),e),fl(l),e=_f(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}Q=jt(t.firstChild),ot=e,k=!0,Le=null,Lt=!0,n=ih(e,null,a,n);for(e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(pn(),a===l){e=xe(t,e,n);break t}st(t,e,a,n)}e=e.child}return e;case 26:return Ai(t,e),t===null?(n=nd(e.type,null,e.pendingProps,null))?e.memoizedState=n:k||(n=e.type,t=e.pendingProps,a=tr(He.current).createElement(n),a[ct]=e,a[St]=t,ft(a,n,t),it(a),e.stateNode=a):e.memoizedState=nd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return qs(e),t===null&&k&&(a=e.stateNode=H0(e.type,e.pendingProps,He.current),ot=e,Lt=!0,l=Q,Je(e.type)?(Mc=l,Q=jt(a.firstChild)):Q=l),st(t,e,e.pendingProps.children,n),Ai(t,e),t===null&&(e.flags|=4194304),e.child;case 5:if(t===null&&k){if(l=a=Q)a=Ag(a,e.type,e.pendingProps,Lt),a!==null?(e.stateNode=a,ot=e,Q=jt(a.firstChild),Lt=!1,l=!0):l=!1;l||Ke(e)}return qs(e),l=e.type,i=e.pendingProps,r=t!==null?t.memoizedProps:null,a=i.children,Tc(l,i)?a=null:r!==null&&Tc(l,r)&&(e.flags|=32),e.memoizedState!==null&&(l=$c(t,e,Ly,null,null,n),gl._currentValue=l),Ai(t,e),st(t,e,a,n),e.child;case 6:if(t===null&&k){if(t=n=Q)n=Bg(n,e.pendingProps,Lt),n!==null?(e.stateNode=n,ot=e,Q=null,t=!0):t=!1;t||Ke(e)}return null;case 13:return Xh(t,e,n);case 4:return zi(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=yn(e,null,a,n):st(t,e,a,n),e.child;case 11:return Of(t,e,e.type,e.pendingProps,n);case 7:return st(t,e,e.pendingProps,n),e.child;case 8:return st(t,e,e.pendingProps.children,n),e.child;case 12:return st(t,e,e.pendingProps.children,n),e.child;case 10:return a=e.pendingProps,Oe(e,e.type,a.value),st(t,e,a.children,n),e.child;case 9:return l=e.type._context,a=e.pendingProps.children,mn(e),l=ut(l),a=a(l),e.flags|=1,st(t,e,a,n),e.child;case 14:return Cf(t,e,e.type,e.pendingProps,n);case 15:return Qh(t,e,e.type,e.pendingProps,n);case 19:return Kh(t,e,n);case 31:return Jy(t,e,n);case 22:return Yh(t,e,n,e.pendingProps);case 24:return mn(e),a=ut(tt),t===null?(l=Zc(),l===null&&(l=q,i=Vc(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},Jc(e),Oe(e,tt,l)):((t.lanes&n)!==0&&(nc(t,e),$a(e,null,null,n),Ia()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Oe(e,tt,a)):(a=i.cache,Oe(e,tt,a),a!==l.cache&&tc(e,[tt],n,!0))),st(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(v(156,e.tag))}function ie(t){t.flags|=4}function Es(t,e,n,a,l){if(e=(t.mode&32)!==0)e=!1;if(e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(g0())t.flags|=8192;else throw un=qi,Fc}else t.flags&=-16777217}function Nf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!P0(e))if(g0())t.flags|=8192;else throw un=qi,Fc}function ui(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xd():536870912,t.lanes|=e,sa|=e)}function _a(t,e){if(!k)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function j(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function Iy(t,e,n){var a=e.pendingProps;switch(Kc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return j(e),null;case 1:return j(e),null;case 3:if(n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),me(tt),ea(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),t===null||t.child===null)Dn(e)?ie(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ps());return j(e),null;case 26:var{type:l,memoizedState:i}=e;return t===null?(ie(e),i!==null?(j(e),Nf(e,i)):(j(e),Es(e,l,null,a,n))):i?i!==t.memoizedState?(ie(e),j(e),Nf(e,i)):(j(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&ie(e),j(e),Es(e,l,t,a,n)),null;case 27:if(ki(e),n=He.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(!a){if(e.stateNode===null)throw Error(v(166));return j(e),null}t=te.current,Dn(e)?df(e,t):(t=H0(l,a,n),e.stateNode=t,ie(e))}return j(e),null;case 5:if(ki(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(!a){if(e.stateNode===null)throw Error(v(166));return j(e),null}if(i=te.current,Dn(e))df(e,i);else{var r=tr(He.current);switch(i){case 1:i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=r.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=r.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=r.createElement("div"),i.innerHTML="<script></script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is==="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is==="string"?r.createElement(l,{is:a.is}):r.createElement(l)}}i[ct]=e,i[St]=a;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)i.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=i;t:switch(ft(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&ie(e)}}return j(e),Es(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&ie(e);else{if(typeof a!=="string"&&e.stateNode===null)throw Error(v(166));if(t=He.current,Dn(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=ot,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[ct]=e,t=t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||G0(t.nodeValue,n)?!0:!1,t||Ke(e,!0)}else t=tr(t).createTextNode(a),t[ct]=e,e.stateNode=t}return j(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Dn(e),n!==null){if(t===null){if(!a)throw Error(v(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(v(557));t[ct]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),t=!1}else n=ps(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t){if(e.flags&256)return Tt(e),e;return Tt(e),null}if((e.flags&128)!==0)throw Error(v(558))}return j(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Dn(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(v(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[ct]=e}else pn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),l=!1}else l=ps(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l){if(e.flags&256)return Tt(e),e;return Tt(e),null}}if(Tt(e),(e.flags&128)!==0)return e.lanes=n,e;return n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),ui(e,e.updateQueue),j(e),null;case 4:return ea(),t===null&&z0(e.stateNode.containerInfo),j(e),null;case 10:return me(e.type),j(e),null;case 19:if(rt(Z),a=e.memoizedState,a===null)return j(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)_a(a,!1);else{if(V!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=ji(t),i!==null){e.flags|=128,_a(a,!1),t=i.updateQueue,e.updateQueue=t,ui(e,t),e.subtreeFlags=0,t=n;for(n=e.child;n!==null;)Wd(n,t),n=n.sibling;return P(Z,Z.current&1|2),k&&oe(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&Rt()>Zi&&(e.flags|=128,l=!0,_a(a,!1),e.lanes=4194304)}else{if(!l)if(t=ji(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,ui(e,t),_a(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!k)return j(e),null}else 2*Rt()-a.renderingStartTime>Zi&&n!==536870912&&(e.flags|=128,l=!0,_a(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null)return t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Rt(),t.sibling=null,n=Z.current,P(Z,l?n&1|2:n&1),k&&oe(e,a.treeForkCount),t;return j(e),null;case 22:case 23:return Tt(e),Wc(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(j(e),e.subtreeFlags&6&&(e.flags|=8192)):j(e),n=e.updateQueue,n!==null&&ui(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&rt(on),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),me(tt),j(e),null;case 25:return null;case 30:return null}throw Error(v(156,e.tag))}function $y(t,e){switch(Kc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return me(tt),ea(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ki(e),null;case 31:if(e.memoizedState!==null){if(Tt(e),e.alternate===null)throw Error(v(340));pn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Tt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(v(340));pn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return rt(Z),null;case 4:return ea(),null;case 10:return me(e.type),null;case 22:case 23:return Tt(e),Wc(),t!==null&&rt(on),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return me(tt),null;case 25:return null;default:return null}}function Zh(t,e){switch(Kc(e),e.tag){case 3:me(tt),ea();break;case 26:case 27:case 5:ki(e);break;case 4:ea();break;case 31:e.memoizedState!==null&&Tt(e);break;case 13:Tt(e);break;case 19:rt(Z);break;case 10:me(e.type);break;case 22:case 23:Tt(e),Wc(),t!==null&&rt(on);break;case 24:me(tt)}}function Ml(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==l)}}catch(s){N(e,e.return,s)}}function Ve(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var r=a.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,l=e;var c=n,u=s;try{u()}catch(m){N(l,c,m)}}}a=a.next}while(a!==i)}}catch(m){N(e,e.return,m)}}function Fh(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{sh(e,n)}catch(a){N(t,t.return,a)}}}function Jh(t,e,n){n.props=vn(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){N(t,e,a)}}function el(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof n==="function"?t.refCleanup=n(a):n.current=a}}catch(l){N(t,e,l)}}function $t(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a==="function")try{a()}catch(l){N(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n==="function")try{n(null)}catch(l){N(t,e,l)}else n.current=null}function Wh(t){var{type:e,memoizedProps:n,stateNode:a}=t;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){N(t,t.return,l)}}function Ts(t,e,n){try{var a=t.stateNode;bg(a,t.type,n,e),a[St]=e}catch(l){N(t,t.return,l)}}function Ih(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Je(t.type)||t.tag===4}function As(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ih(t.return))return null;t=t.return}t.sibling.return=t.return;for(t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Je(t.type))continue t;if(t.flags&2)continue t;if(t.child===null||t.tag===4)continue t;else t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hc(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!==null&&n!==void 0||e.onclick!==null||(e.onclick=de));else if(a!==4&&(a===27&&Je(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(hc(t,e,n),t=t.sibling;t!==null;)hc(t,e,n),t=t.sibling}function Vi(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(a!==4&&(a===27&&Je(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Vi(t,e,n),t=t.sibling;t!==null;)Vi(t,e,n),t=t.sibling}function $h(t){var{stateNode:e,memoizedProps:n}=t;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ft(e,a,n),e[ct]=t,e[St]=n}catch(i){N(t,t.return,i)}}var ue=!1,I=!1,Bs=!1,Hf=typeof WeakSet==="function"?WeakSet:Set,lt=null;function tg(t,e){if(t=t.containerInfo,wc=lr,t=Qd(t),Pc(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch(x){n=null;break t}var r=0,s=-1,c=-1,u=0,m=0,y=t,d=null;e:for(;;){for(var h;;){if(y!==n||l!==0&&y.nodeType!==3||(s=r+l),y!==i||a!==0&&y.nodeType!==3||(c=r+a),y.nodeType===3&&(r+=y.nodeValue.length),(h=y.firstChild)===null)break;d=y,y=h}for(;;){if(y===t)break e;if(d===n&&++u===l&&(s=r),d===i&&++m===a&&(c=r),(h=y.nextSibling)!==null)break;y=d,d=y.parentNode}y=h}n=s===-1||c===-1?null:{start:s,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;Ec={focusedElem:t,selectionRange:n},lr=!1;for(lt=e;lt!==null;)if(e=lt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,lt=t;else for(;lt!==null;){switch(e=lt,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)l=t[n],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,n=e,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var b=vn(n.type,l);t=a.getSnapshotBeforeUpdate(b,i),a.__reactInternalSnapshotBeforeUpdate=t}catch(x){N(n,n.return,x)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Ac(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ac(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(v(163))}if(t=e.sibling,t!==null){t.return=e.return,lt=t;break}lt=e.return}}function t0(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:se(t,n),a&4&&Ml(5,n);break;case 1:if(se(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){N(n,n.return,r)}else{var l=vn(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){N(n,n.return,r)}}a&64&&Fh(n),a&512&&el(n,n.return);break;case 3:if(se(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{sh(t,e)}catch(r){N(n,n.return,r)}}break;case 27:e===null&&a&4&&$h(n);case 26:case 5:se(t,n),e===null&&a&4&&Wh(n),a&512&&el(n,n.return);break;case 12:se(t,n);break;case 31:se(t,n),a&4&&a0(t,n);break;case 13:se(t,n),a&4&&l0(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=og.bind(null,n),Rg(t,n))));break;case 22:if(a=n.memoizedState!==null||ue,!a){e=e!==null&&e.memoizedState!==null||I,l=ue;var i=I;ue=a,(I=e)&&!i?ce(t,n,(n.subtreeFlags&8772)!==0):se(t,n),ue=l,I=i}break;case 30:break;default:se(t,n)}}function e0(t){var e=t.alternate;e!==null&&(t.alternate=null,e0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&_c(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var X=null,vt=!1;function re(t,e,n){for(n=n.child;n!==null;)n0(t,e,n),n=n.sibling}function n0(t,e,n){if(Mt&&typeof Mt.onCommitFiberUnmount==="function")try{Mt.onCommitFiberUnmount(Sl,n)}catch(i){}switch(n.tag){case 26:I||$t(n,e),re(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:I||$t(n,e);var a=X,l=vt;Je(n.type)&&(X=n.stateNode,vt=!1),re(t,e,n),il(n.stateNode),X=a,vt=l;break;case 5:I||$t(n,e);case 6:if(a=X,l=vt,X=null,re(t,e,n),X=a,vt=l,X!==null)if(vt)try{(X.nodeType===9?X.body:X.nodeName==="HTML"?X.ownerDocument.body:X).removeChild(n.stateNode)}catch(i){N(n,e,i)}else try{X.removeChild(n.stateNode)}catch(i){N(n,e,i)}break;case 18:X!==null&&(vt?(t=X,Wf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),fa(t)):Wf(X,n.stateNode));break;case 4:a=X,l=vt,X=n.stateNode.containerInfo,vt=!0,re(t,e,n),X=a,vt=l;break;case 0:case 11:case 14:case 15:Ve(2,n,e),I||Ve(4,n,e),re(t,e,n);break;case 1:I||($t(n,e),a=n.stateNode,typeof a.componentWillUnmount==="function"&&Jh(n,e,a)),re(t,e,n);break;case 21:re(t,e,n);break;case 22:I=(a=I)||n.memoizedState!==null,re(t,e,n),I=a;break;default:re(t,e,n)}}function a0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{fa(t)}catch(n){N(e,e.return,n)}}}function l0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{fa(t)}catch(n){N(e,e.return,n)}}function eg(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Hf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Hf),e;default:throw Error(v(435,t.tag))}}function fi(t,e){var n=eg(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=ug.bind(null,t,a);a.then(l,l)}})}function yt(t,e){var n=e.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=t,r=e,s=r;t:for(;s!==null;){switch(s.tag){case 27:if(Je(s.type)){X=s.stateNode,vt=!1;break t}break;case 5:X=s.stateNode,vt=!1;break t;case 3:case 4:X=s.stateNode.containerInfo,vt=!0;break t}s=s.return}if(X===null)throw Error(v(160));n0(i,r,l),X=null,vt=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)i0(e,t),e=e.sibling}var Zt=null;function i0(t,e){var n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:yt(e,t),gt(t),a&4&&(Ve(3,t,t.return),Ml(3,t),Ve(5,t,t.return));break;case 1:yt(e,t),gt(t),a&512&&(I||n===null||$t(n,n.return)),a&64&&ue&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Zt;if(yt(e,t),gt(t),a&512&&(I||n===null||$t(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null){t:{a=t.type,n=t.memoizedProps,l=l.ownerDocument||l;e:switch(a){case"title":if(i=l.getElementsByTagName("title")[0],!i||i[Tl]||i[ct]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"));ft(i,a,n),i[ct]=t,it(i),a=i;break t;case"link":var r=ld("link","href",l).get(a+(n.href||""));if(r){for(var s=0;s<r.length;s++)if(i=r[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(s,1);break e}}i=l.createElement(a),ft(i,a,n),l.head.appendChild(i);break;case"meta":if(r=ld("meta","content",l).get(a+(n.content||""))){for(s=0;s<r.length;s++)if(i=r[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(s,1);break e}}i=l.createElement(a),ft(i,a,n),l.head.appendChild(i);break;default:throw Error(v(468,a))}i[ct]=t,it(i),a=i}t.stateNode=a}else id(l,t.type,t.stateNode);else t.stateNode=ad(l,a,t.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?id(l,t.type,t.stateNode):ad(l,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ts(t,t.memoizedProps,n.memoizedProps)}break;case 27:yt(e,t),gt(t),a&512&&(I||n===null||$t(n,n.return)),n!==null&&a&4&&Ts(t,t.memoizedProps,n.memoizedProps);break;case 5:if(yt(e,t),gt(t),a&512&&(I||n===null||$t(n,n.return)),t.flags&32){l=t.stateNode;try{aa(l,"")}catch(b){N(t,t.return,b)}}a&4&&t.stateNode!=null&&(l=t.memoizedProps,Ts(t,l,n!==null?n.memoizedProps:l)),a&1024&&(Bs=!0);break;case 6:if(yt(e,t),gt(t),a&4){if(t.stateNode===null)throw Error(v(162));a=t.memoizedProps,n=t.stateNode;try{n.nodeValue=a}catch(b){N(t,t.return,b)}}break;case 3:if(Mi=null,l=Zt,Zt=er(e.containerInfo),yt(e,t),Zt=l,gt(t),a&4&&n!==null&&n.memoizedState.isDehydrated)try{fa(e.containerInfo)}catch(b){N(t,t.return,b)}Bs&&(Bs=!1,r0(t));break;case 4:a=Zt,Zt=er(t.stateNode.containerInfo),yt(e,t),gt(t),Zt=a;break;case 12:yt(e,t),gt(t);break;case 31:yt(e,t),gt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 13:yt(e,t),gt(t),t.child.flags&8192&&t.memoizedState!==null!==(n!==null&&n.memoizedState!==null)&&(vr=Rt()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 22:l=t.memoizedState!==null;var c=n!==null&&n.memoizedState!==null,u=ue,m=I;if(ue=u||l,I=m||c,yt(e,t),I=m,ue=u,gt(t),a&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(n===null||c||ue||I||rn(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){c=n=e;try{if(i=c.stateNode,l)r=i.style,typeof r.setProperty==="function"?r.setProperty("display","none","important"):r.display="none";else{s=c.stateNode;var y=c.memoizedProps.style,d=y!==void 0&&y!==null&&y.hasOwnProperty("display")?y.display:null;s.style.display=d==null||typeof d==="boolean"?"":(""+d).trim()}}catch(b){N(c,c.return,b)}}}else if(e.tag===6){if(n===null){c=e;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(b){N(c,c.return,b)}}}else if(e.tag===18){if(n===null){c=e;try{var h=c.stateNode;l?If(h,!0):If(c.stateNode,!1)}catch(b){N(c,c.return,b)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,fi(t,n))));break;case 19:yt(e,t),gt(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fi(t,a)));break;case 30:break;case 21:break;default:yt(e,t),gt(t)}}function gt(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(Ih(a)){n=a;break}a=a.return}if(n==null)throw Error(v(160));switch(n.tag){case 27:var l=n.stateNode,i=As(t);Vi(t,i,l);break;case 5:var r=n.stateNode;n.flags&32&&(aa(r,""),n.flags&=-33);var s=As(t);Vi(t,s,r);break;case 3:case 4:var c=n.stateNode.containerInfo,u=As(t);hc(t,u,c);break;default:throw Error(v(161))}}catch(m){N(t,t.return,m)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function r0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;r0(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function se(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)t0(t,e.alternate,e),e=e.sibling}function rn(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Ve(4,e,e.return),rn(e);break;case 1:$t(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount==="function"&&Jh(e,e.return,n),rn(e);break;case 27:il(e.stateNode);case 26:case 5:$t(e,e.return),rn(e);break;case 22:e.memoizedState===null&&rn(e);break;case 30:rn(e);break;default:rn(e)}t=t.sibling}}function ce(t,e,n){n=n&&(e.subtreeFlags&8772)!==0;for(e=e.child;e!==null;){var a=e.alternate,l=t,i=e,r=i.flags;switch(i.tag){case 0:case 11:case 15:ce(l,i,n),Ml(4,i);break;case 1:if(ce(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount==="function")try{l.componentDidMount()}catch(u){N(a,a.return,u)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var c=l.shared.hiddenCallbacks;if(c!==null)for(l.shared.hiddenCallbacks=null,l=0;l<c.length;l++)rh(c[l],s)}catch(u){N(a,a.return,u)}}n&&r&64&&Fh(i),el(i,i.return);break;case 27:$h(i);case 26:case 5:ce(l,i,n),n&&a===null&&r&4&&Wh(i),el(i,i.return);break;case 12:ce(l,i,n);break;case 31:ce(l,i,n),n&&r&4&&a0(l,i);break;case 13:ce(l,i,n),n&&r&4&&l0(l,i);break;case 22:i.memoizedState===null&&ce(l,i,n),el(i,i.return);break;case 30:break;default:ce(l,i,n)}e=e.sibling}}function po(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Bl(n))}function mo(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Bl(t))}function Vt(t,e,n,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)s0(t,e,n,a),e=e.sibling}function s0(t,e,n,a){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Vt(t,e,n,a),l&2048&&Ml(9,e);break;case 1:Vt(t,e,n,a);break;case 3:Vt(t,e,n,a),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Bl(t)));break;case 12:if(l&2048){Vt(t,e,n,a),t=e.stateNode;try{var i=e.memoizedProps,r=i.id,s=i.onPostCommit;typeof s==="function"&&s(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(c){N(e,e.return,c)}}else Vt(t,e,n,a);break;case 31:Vt(t,e,n,a);break;case 13:Vt(t,e,n,a);break;case 23:break;case 22:i=e.stateNode,r=e.alternate,e.memoizedState!==null?i._visibility&2?Vt(t,e,n,a):nl(t,e):i._visibility&2?Vt(t,e,n,a):(i._visibility|=2,kn(t,e,n,a,(e.subtreeFlags&10256)!==0||!1)),l&2048&&po(r,e);break;case 24:Vt(t,e,n,a),l&2048&&mo(e.alternate,e);break;default:Vt(t,e,n,a)}}function kn(t,e,n,a,l){l=l&&((e.subtreeFlags&10256)!==0||!1);for(e=e.child;e!==null;){var i=t,r=e,s=n,c=a,u=r.flags;switch(r.tag){case 0:case 11:case 15:kn(i,r,s,c,l),Ml(8,r);break;case 23:break;case 22:var m=r.stateNode;r.memoizedState!==null?m._visibility&2?kn(i,r,s,c,l):nl(i,r):(m._visibility|=2,kn(i,r,s,c,l)),l&&u&2048&&po(r.alternate,r);break;case 24:kn(i,r,s,c,l),l&&u&2048&&mo(r.alternate,r);break;default:kn(i,r,s,c,l)}e=e.sibling}}function nl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:nl(n,a),l&2048&&po(a.alternate,a);break;case 24:nl(n,a),l&2048&&mo(a.alternate,a);break;default:nl(n,a)}e=e.sibling}}var Ya=8192;function zn(t,e,n){if(t.subtreeFlags&Ya)for(t=t.child;t!==null;)c0(t,e,n),t=t.sibling}function c0(t,e,n){switch(t.tag){case 26:zn(t,e,n),t.flags&Ya&&t.memoizedState!==null&&Lg(n,Zt,t.memoizedState,t.memoizedProps);break;case 5:zn(t,e,n);break;case 3:case 4:var a=Zt;Zt=er(t.stateNode.containerInfo),zn(t,e,n),Zt=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Ya,Ya=16777216,zn(t,e,n),Ya=a):zn(t,e,n));break;default:zn(t,e,n)}}function o0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ua(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];lt=a,f0(a,t)}o0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)u0(t),t=t.sibling}function u0(t){switch(t.tag){case 0:case 11:case 15:Ua(t),t.flags&2048&&Ve(9,t,t.return);break;case 3:Ua(t);break;case 12:Ua(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Bi(t)):Ua(t);break;default:Ua(t)}}function Bi(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];lt=a,f0(a,t)}o0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ve(8,e,e.return),Bi(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Bi(e));break;default:Bi(e)}t=t.sibling}}function f0(t,e){for(;lt!==null;){var n=lt;switch(n.tag){case 0:case 11:case 15:Ve(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Bl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,lt=a;else t:for(n=t;lt!==null;){a=lt;var l=a.sibling,i=a.return;if(e0(a),a===n){lt=null;break t}if(l!==null){l.return=i,lt=l;break t}lt=i}}}var ng={getCacheForType:function(t){var e=ut(tt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ut(tt).controller.signal}},ag=typeof WeakMap==="function"?WeakMap:Map,G=0,q=null,C=null,D=0,U=0,Et=null,_e=!1,ma=!1,yo=!1,Se=0,V=0,Ze=0,hn=0,go=0,Bt=0,sa=0,al=null,bt=null,pc=!1,vr=0,d0=0,Zi=1/0,Fi=null,qe=null,at=0,Pe=null,ca=null,ye=0,mc=0,yc=null,h0=null,ll=0,gc=null;function Pt(){return(G&2)!==0&&D!==0?D&-D:E.T!==null?bo():Ad()}function p0(){if(Bt===0)if((D&536870912)===0||k){var t=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),Bt=t}else Bt=536870912;return t=Dt.current,t!==null&&(t.flags|=32),Bt}function xt(t,e,n){if(t===q&&(U===2||U===9)||t.cancelPendingCommit!==null)oa(t,0),Ue(t,D,Bt,!1);if(sr(t,n),(G&2)===0||t!==q)t===q&&((G&2)===0&&(hn|=n),V===4&&Ue(t,D,Bt,!1)),we(t)}function m0(t,e,n){if((G&6)!==0)throw Error(v(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||wl(t,e),l=a?rg(t,e):Rs(t,e,!0),i=a;do{if(l===0){ma&&!a&&Ue(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!lg(n)){l=Rs(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var s=t;l=al;var c=s.current.memoizedState.isDehydrated;if(c&&(oa(s,r).flags|=256),r=Rs(s,r,!1),r!==2){if(yo&&!c){s.errorRecoveryDisabledLanes|=i,hn|=i,l=4;break t}i=bt,bt=l,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}l=r}if(i=!1,l!==2)continue}}if(l===1){oa(t,0),Ue(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(v(345));case 4:if((e&4194048)!==e)break;case 6:Ue(a,e,Bt,!_e);break t;case 2:bt=null;break;case 3:case 5:break;default:throw Error(v(329))}if((e&62914560)===e&&(l=vr+300-Rt(),10<l)){if(Ue(a,e,Bt,!_e),rr(a,0,!0)!==0)break t;ye=e,a.timeoutHandle=U0(Lf.bind(null,a,n,bt,Fi,pc,e,Bt,hn,sa,_e,i,"Throttled",-0,0),l);break t}Lf(a,n,bt,Fi,pc,e,Bt,hn,sa,_e,i,null,-0,0)}}break}while(1);we(t)}function Lf(t,e,n,a,l,i,r,s,c,u,m,y,d,h){if(t.timeoutHandle=-1,y=e.subtreeFlags,y&8192||(y&16785408)===16785408){y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:de},c0(e,i,y);var b=(i&62914560)===i?vr-Rt():(i&4194048)===i?d0-Rt():0;if(b=qg(y,b),b!==null){ye=i,t.cancelPendingCommit=b(Pf.bind(null,t,e,i,n,a,l,r,s,c,m,y,null,d,h)),Ue(t,i,r,!u);return}}Pf(t,e,i,n,a,l,r,s,c)}function lg(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!Ct(i(),l))return!1}catch(r){return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ue(t,e,n,a){e&=~go,e&=~hn,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-Ot(l),r=1<<i;a[i]=-1,l&=~r}n!==0&&Sd(t,n,e)}function br(){return(G&6)===0?(Ol(0,!1),!1):!0}function vo(){if(C!==null){if(U===0)var t=C.return;else t=C,he=En=null,no(t),In=null,dl=0,t=C;for(;t!==null;)Zh(t.alternate,t),t=t.return;C=null}}function oa(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,wg(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),ye=0,vo(),q=t,C=n=pe(t.current,null),D=e,U=0,Et=null,_e=!1,ma=wl(t,e),yo=!1,sa=Bt=go=hn=Ze=V=0,bt=al=null,pc=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var l=31-Ot(a),i=1<<l;e|=t[l],a&=~i}return Se=e,fr(),n}function y0(t,e){M=null,E.H=pl,e===pa||e===hr?(e=gf(),U=3):e===Fc?(e=gf(),U=4):U=e===fo?8:e!==null&&typeof e==="object"&&typeof e.then==="function"?6:1,Et=e,C===null&&(V=1,Xi(t,Ht(e,t.current)))}function g0(){var t=Dt.current;return t===null?!0:(D&4194048)===D?qt===null?!0:!1:(D&62914560)===D||(D&536870912)!==0?t===qt:!1}function v0(){var t=E.H;return E.H=pl,t===null?pl:t}function b0(){var t=E.A;return E.A=ng,t}function Ji(){V=4,_e||(D&4194048)!==D&&Dt.current!==null||(ma=!0),(Ze&134217727)===0&&(hn&134217727)===0||q===null||Ue(q,D,Bt,!1)}function Rs(t,e,n){var a=G;G|=2;var l=v0(),i=b0();if(q!==t||D!==e)Fi=null,oa(t,e);e=!1;var r=V;t:do try{if(U!==0&&C!==null){var s=C,c=Et;switch(U){case 8:vo(),r=6;break t;case 3:case 2:case 9:case 6:Dt.current===null&&(e=!0);var u=U;if(U=0,Et=null,Vn(t,s,c,u),n&&ma){r=0;break t}break;default:u=U,U=0,Et=null,Vn(t,s,c,u)}}ig(),r=V;break}catch(m){y0(t,m)}while(1);return e&&t.shellSuspendCounter++,he=En=null,G=a,E.H=l,E.A=i,C===null&&(q=null,D=0,fr()),r}function ig(){for(;C!==null;)x0(C)}function rg(t,e){var n=G;G|=2;var a=v0(),l=b0();q!==t||D!==e?(Fi=null,Zi=Rt()+500,oa(t,e)):ma=wl(t,e);t:do try{if(U!==0&&C!==null){e=C;var i=Et;e:switch(U){case 1:U=0,Et=null,Vn(t,e,i,1);break;case 2:case 9:if(yf(i)){U=0,Et=null,qf(e);break}e=function(){U!==2&&U!==9||q!==t||(U=7),we(t)},i.then(e,e);break t;case 3:U=7;break t;case 4:U=5;break t;case 7:yf(i)?(U=0,Et=null,qf(e)):(U=0,Et=null,Vn(t,e,i,7));break;case 5:var r=null;switch(C.tag){case 26:r=C.memoizedState;case 5:case 27:var s=C;if(r?P0(r):s.stateNode.complete){U=0,Et=null;var c=s.sibling;if(c!==null)C=c;else{var u=s.return;u!==null?(C=u,xr(u)):C=null}break e}}U=0,Et=null,Vn(t,e,i,5);break;case 6:U=0,Et=null,Vn(t,e,i,6);break;case 8:vo(),V=6;break t;default:throw Error(v(462))}}sg();break}catch(m){y0(t,m)}while(1);if(he=En=null,E.H=a,E.A=l,G=n,C!==null)return 0;return q=null,D=0,fr(),V}function sg(){for(;C!==null&&!Rm();)x0(C)}function x0(t){var e=Vh(t.alternate,t,Se);t.memoizedProps=t.pendingProps,e===null?xr(t):C=e}function qf(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=kf(n,e,e.pendingProps,e.type,void 0,D);break;case 11:e=kf(n,e,e.pendingProps,e.type.render,e.ref,D);break;case 5:no(e);default:Zh(n,e),e=C=Wd(e,Se),e=Vh(n,e,Se)}t.memoizedProps=t.pendingProps,e===null?xr(t):C=e}function Vn(t,e,n,a){he=En=null,no(e),In=null,dl=0;var l=e.return;try{if(Fy(t,l,e,n,D)){V=1,Xi(t,Ht(n,t.current)),C=null;return}}catch(i){if(l!==null)throw C=l,i;V=1,Xi(t,Ht(n,t.current)),C=null;return}if(e.flags&32768){if(k||a===1)t=!0;else if(ma||(D&536870912)!==0)t=!1;else if(_e=t=!0,a===2||a===9||a===3||a===6)a=Dt.current,a!==null&&a.tag===13&&(a.flags|=16384);S0(e,t)}else xr(e)}function xr(t){var e=t;do{if((e.flags&32768)!==0){S0(e,_e);return}t=e.return;var n=Iy(e.alternate,e,Se);if(n!==null){C=n;return}if(e=e.sibling,e!==null){C=e;return}C=e=t}while(e!==null);V===0&&(V=5)}function S0(t,e){do{var n=$y(t.alternate,t);if(n!==null){n.flags&=32767,C=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){C=t;return}C=t=n}while(t!==null);V=6,C=null}function Pf(t,e,n,a,l,i,r,s,c){t.cancelPendingCommit=null;do Sr();while(at!==0);if((G&6)!==0)throw Error(v(327));if(e!==null){if(e===t.current)throw Error(v(177));if(i=e.lanes|e.childLanes,i|=jc,Nm(t,n,i,r,s,c),t===q&&(C=q=null,D=0),ca=e,Pe=t,ye=n,mc=i,yc=l,h0=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,fg(Gi,function(){return B0(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=E.T,E.T=null,l=_.p,_.p=2,r=G,G|=4;try{tg(t,e,n)}finally{G=r,_.p=l,E.T=a}}at=1,w0(),E0(),T0()}}function w0(){if(at===1){at=0;var t=Pe,e=ca,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=E.T,E.T=null;var a=_.p;_.p=2;var l=G;G|=4;try{i0(e,t);var i=Ec,r=Qd(t.containerInfo),{focusedElem:s,selectionRange:c}=i;if(r!==s&&s&&s.ownerDocument&&jd(s.ownerDocument.documentElement,s)){if(c!==null&&Pc(s)){var{start:u,end:m}=c;if(m===void 0&&(m=u),"selectionStart"in s)s.selectionStart=u,s.selectionEnd=Math.min(m,s.value.length);else{var y=s.ownerDocument||document,d=y&&y.defaultView||window;if(d.getSelection){var h=d.getSelection(),b=s.textContent.length,x=Math.min(c.start,b),B=c.end===void 0?x:Math.min(c.end,b);!h.extend&&x>B&&(r=B,B=x,x=r);var f=of(s,x),o=of(s,B);if(f&&o&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==o.node||h.focusOffset!==o.offset)){var p=y.createRange();p.setStart(f.node,f.offset),h.removeAllRanges(),x>B?(h.addRange(p),h.extend(o.node,o.offset)):(p.setEnd(o.node,o.offset),h.addRange(p))}}}}y=[];for(h=s;h=h.parentNode;)h.nodeType===1&&y.push({element:h,left:h.scrollLeft,top:h.scrollTop});typeof s.focus==="function"&&s.focus();for(s=0;s<y.length;s++){var g=y[s];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}lr=!!wc,Ec=wc=null}finally{G=l,_.p=a,E.T=n}}t.current=e,at=2}}function E0(){if(at===2){at=0;var t=Pe,e=ca,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=E.T,E.T=null;var a=_.p;_.p=2;var l=G;G|=4;try{t0(t,e.alternate,e)}finally{G=l,_.p=a,E.T=n}}at=3}}function T0(){if(at===4||at===3){at=0,Mm();var t=Pe,e=ca,n=ye,a=h0;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?at=5:(at=0,ca=Pe=null,A0(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(qe=null),Gc(n),e=e.stateNode,Mt&&typeof Mt.onCommitFiberRoot==="function")try{Mt.onCommitFiberRoot(Sl,e,void 0,(e.current.flags&128)===128)}catch(c){}if(a!==null){e=E.T,l=_.p,_.p=2,E.T=null;try{for(var i=t.onRecoverableError,r=0;r<a.length;r++){var s=a[r];i(s.value,{componentStack:s.stack})}}finally{E.T=e,_.p=l}}(ye&3)!==0&&Sr(),we(t),l=t.pendingLanes,(n&261930)!==0&&(l&42)!==0?t===gc?ll++:(ll=0,gc=t):ll=0,Ol(0,!1)}}function A0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Bl(e)))}function Sr(){return w0(),E0(),T0(),B0()}function B0(){if(at!==5)return!1;var t=Pe,e=mc;mc=0;var n=Gc(ye),a=E.T,l=_.p;try{_.p=32>n?32:n,E.T=null,n=yc,yc=null;var i=Pe,r=ye;if(at=0,ca=Pe=null,ye=0,(G&6)!==0)throw Error(v(331));var s=G;if(G|=4,u0(i.current),s0(i,i.current,r,n),G=s,Ol(0,!1),Mt&&typeof Mt.onPostCommitFiberRoot==="function")try{Mt.onPostCommitFiberRoot(Sl,i)}catch(c){}return!0}finally{_.p=l,E.T=a,A0(t,e)}}function jf(t,e,n){e=Ht(n,e),e=uc(t.stateNode,e,2),t=dn(t,e,2),t!==null&&(sr(t,2),we(t))}function N(t,e,n){if(t.tag===3)jf(t,t,n);else for(;e!==null;){if(e.tag===3){jf(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof a.componentDidCatch==="function"&&(qe===null||!qe.has(a))){t=Ht(n,t),n=Ph(2),a=dn(e,n,2),a!==null&&(jh(n,a,e,t),sr(a,2),we(a));break}}e=e.return}}function Ms(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new ag;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(yo=!0,l.add(n),t=cg.bind(null,t,e,n),e.then(t,t))}function cg(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,q===t&&(D&n)===n&&(V===4||V===3&&(D&62914560)===D&&300>Rt()-vr?(G&2)===0&&oa(t,0):go|=n,sa===D&&(sa=0)),we(t)}function R0(t,e){e===0&&(e=xd()),t=wn(t,e),t!==null&&(sr(t,e),we(t))}function og(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),R0(t,n)}function ug(t,e){var n=0;switch(t.tag){case 31:case 13:var{stateNode:a,memoizedState:l}=t;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(v(314))}a!==null&&a.delete(e),R0(t,n)}function fg(t,e){return kc(t,e)}var Wi=null,Gn=null,vc=!1,Ii=!1,Os=!1,Ne=0;function we(t){t!==Gn&&t.next===null&&(Gn===null?Wi=Gn=t:Gn=Gn.next=t),Ii=!0,vc||(vc=!0,hg())}function Ol(t,e){if(!Os&&Ii){Os=!0;do{var n=!1;for(var a=Wi;a!==null;){if(!e)if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var r=a.suspendedLanes,s=a.pingedLanes;i=(1<<31-Ot(42|t)+1)-1,i&=l&~(r&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Qf(a,i))}else i=D,i=rr(a,a===q?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||wl(a,i)||(n=!0,Qf(a,i));a=a.next}}while(n);Os=!1}}function dg(){M0()}function M0(){Ii=vc=!1;var t=0;Ne!==0&&Sg()&&(t=Ne);for(var e=Rt(),n=null,a=Wi;a!==null;){var l=a.next,i=O0(a,e);if(i===0)a.next=null,n===null?Wi=l:n.next=l,l===null&&(Gn=n);else if(n=a,t!==0||(i&3)!==0)Ii=!0;a=l}at!==0&&at!==5||Ol(t,!1),Ne!==0&&(Ne=0)}function O0(t,e){for(var{suspendedLanes:n,pingedLanes:a,expirationTimes:l}=t,i=t.pendingLanes&-62914561;0<i;){var r=31-Ot(i),s=1<<r,c=l[r];if(c===-1){if((s&n)===0||(s&a)!==0)l[r]=Um(s,e)}else c<=e&&(t.expiredLanes|=s);i&=~s}if(e=q,n=D,n=rr(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(U===2||U===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&is(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||wl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&is(a),Gc(n)){case 2:case 8:n=vd;break;case 32:n=Gi;break;case 268435456:n=bd;break;default:n=Gi}return a=C0.bind(null,t),n=kc(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&is(a),t.callbackPriority=2,t.callbackNode=null,2}function C0(t,e){if(at!==0&&at!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Sr()&&t.callbackNode!==n)return null;var a=D;if(a=rr(t,t===q?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0)return null;return m0(t,a,e),O0(t,Rt()),t.callbackNode!=null&&t.callbackNode===n?C0.bind(null,t):null}function Qf(t,e){if(Sr())return null;m0(t,e,!0)}function hg(){Eg(function(){(G&6)!==0?kc(gd,dg):M0()})}function bo(){if(Ne===0){var t=la;t===0&&(t=ni,ni<<=1,(ni&261888)===0&&(ni=256)),Ne=t}return Ne}function Yf(t){return t==null||typeof t==="symbol"||typeof t==="boolean"?null:typeof t==="function"?t:yi(""+t)}function Xf(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function pg(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=Yf((l[St]||null).action),r=a.submitter;r&&(e=(e=r[St]||null)?Yf(e.formAction):r.getAttribute("formAction"),e!==null&&(i=e,r=null));var s=new cr("action","action",null,a,l);t.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ne!==0){var c=r?Xf(l,r):new FormData(l);cc(n,{pending:!0,data:c,method:l.method,action:i},null,c)}}else typeof i==="function"&&(s.preventDefault(),c=r?Xf(l,r):new FormData(l),cc(n,{pending:!0,data:c,method:l.method,action:i},i,c))},currentTarget:l}]})}}for(Xa=0;Xa<Js.length;Xa++)Ka=Js[Xa],bc=Ka.toLowerCase(),xc=Ka[0].toUpperCase()+Ka.slice(1),Ft(bc,"on"+xc);var Ka,bc,xc,Xa;Ft(Xd,"onAnimationEnd");Ft(Kd,"onAnimationIteration");Ft(Vd,"onAnimationStart");Ft("dblclick","onDoubleClick");Ft("focusin","onFocus");Ft("focusout","onBlur");Ft(Oy,"onTransitionRun");Ft(Cy,"onTransitionStart");Ft(Dy,"onTransitionCancel");Ft(Zd,"onTransitionEnd");na("onMouseEnter",["mouseout","mouseover"]);na("onMouseLeave",["mouseout","mouseover"]);na("onPointerEnter",["pointerout","pointerover"]);na("onPointerLeave",["pointerout","pointerover"]);bn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bn("onBeforeInput",["compositionend","keypress","textInput","paste"]);bn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ml));function D0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var r=a.length-1;0<=r;r--){var s=a[r],c=s.instance,u=s.currentTarget;if(s=s.listener,c!==i&&l.isPropagationStopped())break t;i=s,l.currentTarget=u;try{i(l)}catch(m){Ui(m)}l.currentTarget=null,i=c}else for(r=0;r<a.length;r++){if(s=a[r],c=s.instance,u=s.currentTarget,s=s.listener,c!==i&&l.isPropagationStopped())break t;i=s,l.currentTarget=u;try{i(l)}catch(m){Ui(m)}l.currentTarget=null,i=c}}}}function O(t,e){var n=e[js];n===void 0&&(n=e[js]=new Set);var a=t+"__bubble";n.has(a)||(k0(e,t,2,!1),n.add(a))}function Cs(t,e,n){var a=0;e&&(a|=4),k0(n,t,a,e)}var di="_reactListening"+Math.random().toString(36).slice(2);function z0(t){if(!t[di]){t[di]=!0,Bd.forEach(function(n){n!=="selectionchange"&&(mg.has(n)||Cs(n,!1,t),Cs(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[di]||(e[di]=!0,Cs("selectionchange",!1,e))}}function k0(t,e,n,a){switch(Y0(e)){case 2:var l=Xg;break;case 8:l=Kg;break;default:l=Eo}n=l.bind(null,e,n,t),l=void 0,!Vs||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function Ds(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var s=a.stateNode.containerInfo;if(s===l)break;if(r===4)for(r=a.return;r!==null;){var c=r.tag;if((c===3||c===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;s!==null;){if(r=Hn(s),r===null)return;if(c=r.tag,c===5||c===6||c===26||c===27){a=i=r;continue t}s=s.parentNode}}a=a.return}Gd(function(){var u=i,m=Nc(n),y=[];t:{var d=Fd.get(t);if(d!==void 0){var h=cr,b=t;switch(t){case"keypress":if(vi(n)===0)break t;case"keydown":case"keyup":h=sy;break;case"focusin":b="focus",h=us;break;case"focusout":b="blur",h=us;break;case"beforeblur":case"afterblur":h=us;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=$u;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Fm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=uy;break;case Xd:case Kd:case Vd:h=Im;break;case Zd:h=dy;break;case"scroll":case"scrollend":h=Vm;break;case"wheel":h=py;break;case"copy":case"cut":case"paste":h=ty;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=ef;break;case"toggle":case"beforetoggle":h=yy}var x=(e&4)!==0,B=!x&&(t==="scroll"||t==="scrollend"),f=x?d!==null?d+"Capture":null:d;x=[];for(var o=u,p;o!==null;){var g=o;if(p=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||p===null||f===null||(g=sl(o,f),g!=null&&x.push(yl(o,g,p))),B)break;o=o.return}0<x.length&&(d=new h(d,b,null,n,m),y.push({event:d,listeners:x}))}}if((e&7)===0){t:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==Ks&&(b=n.relatedTarget||n.fromElement)&&(Hn(b)||b[El]))break t;if(h||d){if(d=m.window===m?m:(d=m.ownerDocument)?d.defaultView||d.parentWindow:window,h){if(b=n.relatedTarget||n.toElement,h=u,b=b?Hn(b):null,b!==null&&(B=xl(b),x=b.tag,b!==B||x!==5&&x!==27&&x!==6))b=null}else h=null,b=u;if(h!==b){if(x=$u,g="onMouseLeave",f="onMouseEnter",o="mouse",t==="pointerout"||t==="pointerover")x=ef,g="onPointerLeave",f="onPointerEnter",o="pointer";if(B=h==null?d:qa(h),p=b==null?d:qa(b),d=new x(g,o+"leave",h,n,m),d.target=B,d.relatedTarget=p,g=null,Hn(m)===u&&(x=new x(f,o+"enter",b,n,m),x.target=p,x.relatedTarget=B,g=x),B=g,h&&b)e:{x=yg,f=h,o=b,p=0;for(g=f;g;g=x(g))p++;g=0;for(var w=o;w;w=x(w))g++;for(;0<p-g;)f=x(f),p--;for(;0<g-p;)o=x(o),g--;for(;p--;){if(f===o||o!==null&&f===o.alternate){x=f;break e}f=x(f),o=x(o)}x=null}else x=null;h!==null&&Kf(y,d,h,x,!1),b!==null&&B!==null&&Kf(y,B,b,x,!0)}}}t:{if(d=u?qa(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var T=rf;else if(lf(d))if(qd)T=By;else{T=Ty;var S=Ey}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Uc(u.elementType)&&(T=rf):T=Ay;if(T&&(T=T(t,u))){Ld(y,T,n,m);break t}S&&S(t,d,u),t==="focusout"&&u&&d.type==="number"&&u.memoizedProps.value!=null&&Xs(d,"number",d.value)}switch(S=u?qa(u):window,t){case"focusin":if(lf(S)||S.contentEditable==="true")Pn=S,Zs=u,Fa=null;break;case"focusout":Fa=Zs=Pn=null;break;case"mousedown":Fs=!0;break;case"contextmenu":case"mouseup":case"dragend":Fs=!1,uf(y,n,m);break;case"selectionchange":if(My)break;case"keydown":case"keyup":uf(y,n,m)}var A;if(qc)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else qn?Nd(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");if(R&&(Ud&&n.locale!=="ko"&&(qn||R!=="onCompositionStart"?R==="onCompositionEnd"&&qn&&(A=_d()):(Ge=m,Hc=("value"in Ge)?Ge.value:Ge.textContent,qn=!0)),S=$i(u,R),0<S.length&&(R=new tf(R,t,null,n,m),y.push({event:R,listeners:S}),A?R.data=A:(A=Hd(n),A!==null&&(R.data=A)))),A=vy?by(t,n):xy(t,n))R=$i(u,"onBeforeInput"),0<R.length&&(S=new tf("onBeforeInput","beforeinput",null,n,m),y.push({event:S,listeners:R}),S.data=A);pg(y,t,u,n,m)}D0(y,e)})}function yl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function $i(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=sl(t,n),l!=null&&a.unshift(yl(t,l,i)),l=sl(t,e),l!=null&&a.push(yl(t,l,i))),t.tag===3)return a;t=t.return}return[]}function yg(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t?t:null}function Kf(t,e,n,a,l){for(var i=e._reactName,r=[];n!==null&&n!==a;){var s=n,c=s.alternate,u=s.stateNode;if(s=s.tag,c!==null&&c===a)break;s!==5&&s!==26&&s!==27||u===null||(c=u,l?(u=sl(n,i),u!=null&&r.unshift(yl(n,u,c))):l||(u=sl(n,i),u!=null&&r.push(yl(n,u,c)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var gg=/\r\n?/g,vg=/\u0000|\uFFFD/g;function Vf(t){return(typeof t==="string"?t:""+t).replace(gg,`
`).replace(vg,"")}function G0(t,e){return e=Vf(e),Vf(t)===e?!0:!1}function H(t,e,n,a,l,i){switch(n){case"children":typeof a==="string"?e==="body"||e==="textarea"&&a===""||aa(t,a):(typeof a==="number"||typeof a==="bigint")&&e!=="body"&&aa(t,""+a);break;case"className":ii(t,"class",a);break;case"tabIndex":ii(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ii(t,n,a);break;case"style":kd(t,a,i);break;case"data":if(e!=="object"){ii(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a==="function"||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=yi(""+a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a==="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i==="function"&&(n==="formAction"?(e!=="input"&&H(t,e,"name",l.name,l,null),H(t,e,"formEncType",l.formEncType,l,null),H(t,e,"formMethod",l.formMethod,l,null),H(t,e,"formTarget",l.formTarget,l,null)):(H(t,e,"encType",l.encType,l,null),H(t,e,"method",l.method,l,null),H(t,e,"target",l.target,l,null)));if(a==null||typeof a==="symbol"||typeof a==="boolean"){t.removeAttribute(n);break}a=yi(""+a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=de);break;case"onScroll":a!=null&&O("scroll",t);break;case"onScrollEnd":a!=null&&O("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(v(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(v(60));t.innerHTML=n}}break;case"multiple":t.multiple=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"muted":t.muted=a&&typeof a!=="function"&&typeof a!=="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a==="function"||typeof a==="boolean"||typeof a==="symbol"){t.removeAttribute("xlink:href");break}n=yi(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""+a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!=="function"&&typeof a!=="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!=="function"&&typeof a!=="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a==="function"||typeof a==="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":O("beforetoggle",t),O("toggle",t),mi(t,"popover",a);break;case"xlinkActuate":le(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":le(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":le(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":le(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":le(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":le(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":le(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":le(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":le(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":mi(t,"is",a);break;case"innerText":case"textContent":break;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Xm.get(n)||n,mi(t,n,a)}}function Sc(t,e,n,a,l,i){switch(n){case"style":kd(t,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!=="object"||!("__html"in a))throw Error(v(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(v(60));t.innerHTML=n}}break;case"children":typeof a==="string"?aa(t,a):(typeof a==="number"||typeof a==="bigint")&&aa(t,""+a);break;case"onScroll":a!=null&&O("scroll",t);break;case"onScrollEnd":a!=null&&O("scrollend",t);break;case"onClick":a!=null&&(t.onclick=de);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Rd.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),e=n.slice(2,l?n.length-7:void 0),i=t[St]||null,i=i!=null?i[n]:null,typeof i==="function"&&t.removeEventListener(e,i,l),typeof a==="function")){typeof i!=="function"&&i!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,a,l);break t}n in t?t[n]=a:a===!0?t.setAttribute(n,""):mi(t,n,a)}}}function ft(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":O("error",t),O("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(v(137,e));default:H(t,e,i,r,n,null)}}l&&H(t,e,"srcSet",n.srcSet,n,null),a&&H(t,e,"src",n.src,n,null);return;case"input":O("invalid",t);var s=i=r=l=null,c=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var m=n[a];if(m!=null)switch(a){case"name":l=m;break;case"type":r=m;break;case"checked":c=m;break;case"defaultChecked":u=m;break;case"value":i=m;break;case"defaultValue":s=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(v(137,e));break;default:H(t,e,a,m,n,null)}}Cd(t,i,s,c,u,r,l,!1);return;case"select":O("invalid",t),a=r=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":r=s;break;case"multiple":a=s;default:H(t,e,l,s,n,null)}e=i,n=r,t.multiple=!!a,e!=null?Fn(t,!!a,e,!1):n!=null&&Fn(t,!!a,n,!0);return;case"textarea":O("invalid",t),i=l=a=null;for(r in n)if(n.hasOwnProperty(r)&&(s=n[r],s!=null))switch(r){case"value":a=s;break;case"defaultValue":l=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(v(91));break;default:H(t,e,r,s,n,null)}zd(t,a,l,i);return;case"option":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"selected":t.selected=a&&typeof a!=="function"&&typeof a!=="symbol";break;default:H(t,e,c,a,n,null)}return;case"dialog":O("beforetoggle",t),O("toggle",t),O("cancel",t),O("close",t);break;case"iframe":case"object":O("load",t);break;case"video":case"audio":for(a=0;a<ml.length;a++)O(ml[a],t);break;case"image":O("error",t),O("load",t);break;case"details":O("toggle",t);break;case"embed":case"source":case"link":O("error",t),O("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(v(137,e));default:H(t,e,u,a,n,null)}return;default:if(Uc(e)){for(m in n)n.hasOwnProperty(m)&&(a=n[m],a!==void 0&&Sc(t,e,m,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&H(t,e,s,a,n,null))}function bg(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,r=null,s=null,c=null,u=null,m=null;for(h in n){var y=n[h];if(n.hasOwnProperty(h)&&y!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=y;default:a.hasOwnProperty(h)||H(t,e,h,null,a,y)}}for(var d in a){var h=a[d];if(y=n[d],a.hasOwnProperty(d)&&(h!=null||y!=null))switch(d){case"type":i=h;break;case"name":l=h;break;case"checked":u=h;break;case"defaultChecked":m=h;break;case"value":r=h;break;case"defaultValue":s=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(v(137,e));break;default:h!==y&&H(t,e,d,h,a,y)}}Ys(t,r,s,c,u,m,i,l);return;case"select":h=r=s=d=null;for(i in n)if(c=n[i],n.hasOwnProperty(i)&&c!=null)switch(i){case"value":break;case"multiple":h=c;default:a.hasOwnProperty(i)||H(t,e,i,null,a,c)}for(l in a)if(i=a[l],c=n[l],a.hasOwnProperty(l)&&(i!=null||c!=null))switch(l){case"value":d=i;break;case"defaultValue":s=i;break;case"multiple":r=i;default:i!==c&&H(t,e,l,i,a,c)}e=s,n=r,a=h,d!=null?Fn(t,!!n,d,!1):!!a!==!!n&&(e!=null?Fn(t,!!n,e,!0):Fn(t,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:H(t,e,s,null,a,l)}for(r in a)if(l=a[r],i=n[r],a.hasOwnProperty(r)&&(l!=null||i!=null))switch(r){case"value":d=l;break;case"defaultValue":h=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(v(91));break;default:l!==i&&H(t,e,r,l,a,i)}Dd(t,d,h);return;case"option":for(var b in n)if(d=n[b],n.hasOwnProperty(b)&&d!=null&&!a.hasOwnProperty(b))switch(b){case"selected":t.selected=!1;break;default:H(t,e,b,null,a,d)}for(c in a)if(d=a[c],h=n[c],a.hasOwnProperty(c)&&d!==h&&(d!=null||h!=null))switch(c){case"selected":t.selected=d&&typeof d!=="function"&&typeof d!=="symbol";break;default:H(t,e,c,d,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x)&&H(t,e,x,null,a,d);for(u in a)if(d=a[u],h=n[u],a.hasOwnProperty(u)&&d!==h&&(d!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(v(137,e));break;default:H(t,e,u,d,a,h)}return;default:if(Uc(e)){for(var B in n)d=n[B],n.hasOwnProperty(B)&&d!==void 0&&!a.hasOwnProperty(B)&&Sc(t,e,B,void 0,a,d);for(m in a)d=a[m],h=n[m],!a.hasOwnProperty(m)||d===h||d===void 0&&h===void 0||Sc(t,e,m,d,a,h);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!a.hasOwnProperty(f)&&H(t,e,f,null,a,d);for(y in a)d=a[y],h=n[y],!a.hasOwnProperty(y)||d===h||d==null&&h==null||H(t,e,y,d,a,h)}function Zf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xg(){if(typeof performance.getEntriesByType==="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],{transferSize:i,initiatorType:r,duration:s}=l;if(i&&s&&Zf(r)){r=0,s=l.responseEnd;for(a+=1;a<n.length;a++){var c=n[a],u=c.startTime;if(u>s)break;var m=c.transferSize,y=c.initiatorType;m&&Zf(y)&&(c=c.responseEnd,r+=m*(c<s?1:(s-u)/(c-u)))}if(--a,e+=8*(i+r)/(l.duration/1000),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==="number")?t:5}var wc=null,Ec=null;function tr(t){return t.nodeType===9?t:t.ownerDocument}function Ff(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Tc(t,e){return t==="textarea"||t==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.children==="bigint"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zs=null;function Sg(){var t=window.event;if(t&&t.type==="popstate"){if(t===zs)return!1;return zs=t,!0}return zs=null,!1}var U0=typeof setTimeout==="function"?setTimeout:void 0,wg=typeof clearTimeout==="function"?clearTimeout:void 0,Jf=typeof Promise==="function"?Promise:void 0,Eg=typeof queueMicrotask==="function"?queueMicrotask:typeof Jf<"u"?function(t){return Jf.resolve(null).then(t).catch(Tg)}:U0;function Tg(t){setTimeout(function(){throw t})}function Je(t){return t==="head"}function Wf(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),fa(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")il(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,il(n);for(var i=n.firstChild;i;){var r=i.nextSibling,s=i.nodeName;i[Tl]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=r}}else n==="body"&&il(t.ownerDocument.body);n=l}while(n);fa(e)}function If(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$")if(t===0)break;else t--;else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Ac(t){var e=t.firstChild;e&&e.nodeType===10&&(e=e.nextSibling);for(;e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ac(n),_c(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function Ag(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(!a)if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;else if(!t[Tl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;else if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}if(t=jt(t.nextSibling),t===null)break}return null}function Bg(t,e,n){if(e==="")return null;for(;t.nodeType!==3;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n)return null;if(t=jt(t.nextSibling),t===null)return null}return t}function N0(t,e){for(;t.nodeType!==8;){if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e)return null;if(t=jt(t.nextSibling),t===null)return null}return t}function Bc(t){return t.data==="$?"||t.data==="$~"}function Rc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Rg(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function jt(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Mc=null;function $f(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return jt(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function td(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function H0(t,e,n){switch(e=tr(n),t){case"html":if(t=e.documentElement,!t)throw Error(v(452));return t;case"head":if(t=e.head,!t)throw Error(v(453));return t;case"body":if(t=e.body,!t)throw Error(v(454));return t;default:throw Error(v(451))}}function il(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);_c(t)}var Qt=new Map,ed=new Set;function er(t){return typeof t.getRootNode==="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ee=_.d;_.d={f:Mg,r:Og,D:Cg,C:Dg,L:zg,m:kg,X:_g,S:Gg,M:Ug};function Mg(){var t=Ee.f(),e=br();return t||e}function Og(t){var e=da(t);e!==null&&e.tag===5&&e.type==="form"?kh(e):Ee.r(t)}var ya=typeof document>"u"?null:document;function L0(t,e,n){var a=ya;if(a&&typeof e==="string"&&e){var l=Nt(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n==="string"&&(l+='[crossorigin="'+n+'"]'),ed.has(l)||(ed.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),ft(e,"link",t),it(e),a.head.appendChild(e)))}}function Cg(t){Ee.D(t),L0("dns-prefetch",t,null)}function Dg(t,e){Ee.C(t,e),L0("preconnect",t,e)}function zg(t,e,n){Ee.L(t,e,n);var a=ya;if(a&&t&&e){var l='link[rel="preload"][as="'+Nt(e)+'"]';e==="image"?n&&n.imageSrcSet?(l+='[imagesrcset="'+Nt(n.imageSrcSet)+'"]',typeof n.imageSizes==="string"&&(l+='[imagesizes="'+Nt(n.imageSizes)+'"]')):l+='[href="'+Nt(t)+'"]':l+='[href="'+Nt(t)+'"]';var i=l;switch(e){case"style":i=ua(t);break;case"script":i=ga(t)}Qt.has(i)||(t=Y({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Qt.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(Cl(i))||e==="script"&&a.querySelector(Dl(i))||(e=a.createElement("link"),ft(e,"link",t),it(e),a.head.appendChild(e)))}}function kg(t,e){Ee.m(t,e);var n=ya;if(n&&t){var a=e&&typeof e.as==="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Nt(a)+'"][href="'+Nt(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ga(t)}if(!Qt.has(i)&&(t=Y({rel:"modulepreload",href:t},e),Qt.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Dl(i)))return}a=n.createElement("link"),ft(a,"link",t),it(a),n.head.appendChild(a)}}}function Gg(t,e,n){Ee.S(t,e,n);var a=ya;if(a&&t){var l=Zn(a).hoistableStyles,i=ua(t);e=e||"default";var r=l.get(i);if(!r){var s={loading:0,preload:null};if(r=a.querySelector(Cl(i)))s.loading=5;else{t=Y({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Qt.get(i))&&xo(t,n);var c=r=a.createElement("link");it(c),ft(c,"link",t),c._p=new Promise(function(u,m){c.onload=u,c.onerror=m}),c.addEventListener("load",function(){s.loading|=1}),c.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Ri(r,e,a)}r={type:"stylesheet",instance:r,count:1,state:s},l.set(i,r)}}}function _g(t,e){Ee.X(t,e);var n=ya;if(n&&t){var a=Zn(n).hoistableScripts,l=ga(t),i=a.get(l);i||(i=n.querySelector(Dl(l)),i||(t=Y({src:t,async:!0},e),(e=Qt.get(l))&&So(t,e),i=n.createElement("script"),it(i),ft(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Ug(t,e){Ee.M(t,e);var n=ya;if(n&&t){var a=Zn(n).hoistableScripts,l=ga(t),i=a.get(l);i||(i=n.querySelector(Dl(l)),i||(t=Y({src:t,async:!0,type:"module"},e),(e=Qt.get(l))&&So(t,e),i=n.createElement("script"),it(i),ft(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function nd(t,e,n,a){var l=(l=He.current)?er(l):null;if(!l)throw Error(v(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence==="string"&&typeof n.href==="string"?(e=ua(n.href),n=Zn(l).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href==="string"&&typeof n.precedence==="string"){t=ua(n.href);var i=Zn(l).hoistableStyles,r=i.get(t);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,r),(i=l.querySelector(Cl(t)))&&!i._p&&(r.instance=i,r.state.loading=5),Qt.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Qt.set(t,n),i||Ng(l,t,n,r.state))),e&&a===null)throw Error(v(528,""));return r}if(e&&a!==null)throw Error(v(529,""));return null;case"script":return e=n.async,n=n.src,typeof n==="string"&&e&&typeof e!=="function"&&typeof e!=="symbol"?(e=ga(n),n=Zn(l).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(v(444,t))}}function ua(t){return'href="'+Nt(t)+'"'}function Cl(t){return'link[rel="stylesheet"]['+t+"]"}function q0(t){return Y({},t,{"data-precedence":t.precedence,precedence:null})}function Ng(t,e,n,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),ft(e,"link",n),it(e),t.head.appendChild(e))}function ga(t){return'[src="'+Nt(t)+'"]'}function Dl(t){return"script[async]"+t}function ad(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Nt(n.href)+'"]');if(a)return e.instance=a,it(a),a;var l=Y({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),it(a),ft(a,"style",l),Ri(a,n.precedence,t),e.instance=a;case"stylesheet":l=ua(n.href);var i=t.querySelector(Cl(l));if(i)return e.state.loading|=4,e.instance=i,it(i),i;a=q0(n),(l=Qt.get(l))&&xo(a,l),i=(t.ownerDocument||t).createElement("link"),it(i);var r=i;return r._p=new Promise(function(s,c){r.onload=s,r.onerror=c}),ft(i,"link",a),e.state.loading|=4,Ri(i,n.precedence,t),e.instance=i;case"script":if(i=ga(n.src),l=t.querySelector(Dl(i)))return e.instance=l,it(l),l;if(a=n,l=Qt.get(i))a=Y({},n),So(a,l);return t=t.ownerDocument||t,l=t.createElement("script"),it(l),ft(l,"link",a),t.head.appendChild(l),e.instance=l;case"void":return null;default:throw Error(v(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Ri(a,n.precedence,t));return e.instance}function Ri(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,r=0;r<a.length;r++){var s=a[r];if(s.dataset.precedence===e)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function xo(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function So(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Mi=null;function ld(t,e,n){if(Mi===null){var a=new Map,l=Mi=new Map;l.set(n,a)}else l=Mi,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;a.set(t,null),n=n.getElementsByTagName(t);for(l=0;l<n.length;l++){var i=n[l];if(!(i[Tl]||i[ct]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(e)||"";r=t+r;var s=a.get(r);s?s.push(i):a.set(r,[i])}}return a}function id(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function Hg(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!=="string"||typeof e.href!=="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!=="string"||typeof e.href!=="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence==="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!=="function"&&typeof e.async!=="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src==="string")return!0}return!1}function P0(t){return t.type==="stylesheet"&&(t.state.loading&3)===0?!1:!0}function Lg(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!=="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=ua(a.href),i=e.querySelector(Cl(l));if(i){e=i._p,e!==null&&typeof e==="object"&&typeof e.then==="function"&&(t.count++,t=nr.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,it(i);return}i=e.ownerDocument||e,a=q0(a),(l=Qt.get(l))&&xo(a,l),i=i.createElement("link"),it(i);var r=i;r._p=new Promise(function(s,c){r.onload=s,r.onerror=c}),ft(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=nr.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var ks=0;function qg(t,e){return t.stylesheets&&t.count===0&&Oi(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Oi(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},60000+e);0<t.imgBytes&&ks===0&&(ks=62500*xg());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Oi(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>ks?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function nr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Oi(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ar=null;function Oi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ar=new Map,e.forEach(Pg,t),ar=null,nr.call(t))}function Pg(t,e){if(!(e.state.loading&4)){var n=ar.get(t);if(n)var a=n.get(null);else{n=new Map,ar.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var r=l[i];if(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")n.set(r.dataset.precedence,r),a=r}a&&n.set(null,a)}l=e.instance,r=l.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,l),n.set(r,l),this.count++,a=nr.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var gl={$$typeof:fe,Provider:null,Consumer:null,_currentValue:sn,_currentValue2:sn,_threadCount:0};function jg(t,e,n,a,l,i,r,s,c){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rs(0),this.hiddenUpdates=rs(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Qg(t,e,n,a,l,i,r,s,c,u,m,y){return t=new jg(t,e,n,r,c,u,m,y,s),e=1,i===!0&&(e|=24),i=At(3,null,null,e),t.current=i,i.stateNode=t,e=Vc(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},Jc(i),t}function Yg(t){if(!t)return Yn;return t=Yn,t}function j0(t,e,n,a,l,i){l=Yg(l),a.context===null?a.context=l:a.pendingContext=l,a=fn(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=dn(t,a,e),n!==null&&(xt(n,t,e),Wa(n,t,e))}function rd(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function wo(t,e){rd(t,e),(t=t.alternate)&&rd(t,e)}function Q0(t){if(t.tag===13||t.tag===31){var e=wn(t,67108864);e!==null&&xt(e,t,67108864),wo(t,67108864)}}function sd(t){if(t.tag===13||t.tag===31){var e=Pt();e=Td(e);var n=wn(t,e);n!==null&&xt(n,t,e),wo(t,e)}}var lr=!0;function Xg(t,e,n,a){var l=E.T;E.T=null;var i=_.p;try{_.p=2,Eo(t,e,n,a)}finally{_.p=i,E.T=l}}function Kg(t,e,n,a){var l=E.T;E.T=null;var i=_.p;try{_.p=8,Eo(t,e,n,a)}finally{_.p=i,E.T=l}}function Eo(t,e,n,a){if(lr){var l=Oc(a);if(l===null)Ds(t,e,a,ir,n),cd(t,a);else if(Zg(l,t,e,n,a))a.stopPropagation();else if(cd(t,a),e&4&&-1<Vg.indexOf(t)){for(;l!==null;){var i=da(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=nn(i.pendingLanes);if(r!==0){var s=i;s.pendingLanes|=2;for(s.entangledLanes|=2;r;){var c=1<<31-Ot(r);s.entanglements[1]|=c,r&=~c}we(i),(G&6)===0&&(Zi=Rt()+500,Ol(0,!1))}}break;case 31:case 13:s=wn(i,2),s!==null&&xt(s,i,2),br(),wo(i,2)}if(i=Oc(a),i===null&&Ds(t,e,a,ir,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else Ds(t,e,a,null,n)}}function Oc(t){return t=Nc(t),To(t)}var ir=null;function To(t){if(ir=null,t=Hn(t),t!==null){var e=xl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=dd(e),t!==null)return t;t=null}else if(n===31){if(t=hd(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ir=t,null}function Y0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Om()){case gd:return 2;case vd:return 8;case Gi:case Cm:return 32;case bd:return 268435456;default:return 32}default:return 32}}var Cc=!1,je=null,Qe=null,Ye=null,vl=new Map,bl=new Map,ze=[],Vg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cd(t,e){switch(t){case"focusin":case"focusout":je=null;break;case"dragenter":case"dragleave":Qe=null;break;case"mouseover":case"mouseout":Ye=null;break;case"pointerover":case"pointerout":vl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(e.pointerId)}}function Na(t,e,n,a,l,i){if(t===null||t.nativeEvent!==i)return t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=da(e),e!==null&&Q0(e)),t;return t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t}function Zg(t,e,n,a,l){switch(e){case"focusin":return je=Na(je,t,e,n,a,l),!0;case"dragenter":return Qe=Na(Qe,t,e,n,a,l),!0;case"mouseover":return Ye=Na(Ye,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return vl.set(i,Na(vl.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,bl.set(i,Na(bl.get(i)||null,t,e,n,a,l)),!0}return!1}function X0(t){var e=Hn(t.target);if(e!==null){var n=xl(e);if(n!==null){if(e=n.tag,e===13){if(e=dd(n),e!==null){t.blockedOn=e,Ku(t.priority,function(){sd(n)});return}}else if(e===31){if(e=hd(n),e!==null){t.blockedOn=e,Ku(t.priority,function(){sd(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ci(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Oc(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);Ks=a,n.target.dispatchEvent(a),Ks=null}else return e=da(n),e!==null&&Q0(e),t.blockedOn=n,!1;e.shift()}return!0}function od(t,e,n){Ci(t)&&n.delete(e)}function Fg(){Cc=!1,je!==null&&Ci(je)&&(je=null),Qe!==null&&Ci(Qe)&&(Qe=null),Ye!==null&&Ci(Ye)&&(Ye=null),vl.forEach(od),bl.forEach(od)}function hi(t,e){t.blockedOn===e&&(t.blockedOn=null,Cc||(Cc=!0,$e(Ie,Fg)))}var pi=null;function ud(t){pi!==t&&(pi=t,$e(Ie,function(){pi===t&&(pi=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!=="function")if(To(a||n)===null)continue;else break;var i=da(n);i!==null&&(t.splice(e,3),e-=3,cc(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function fa(t){function e(c){return hi(c,t)}je!==null&&hi(je,t),Qe!==null&&hi(Qe,t),Ye!==null&&hi(Ye,t),vl.forEach(e),bl.forEach(e);for(var n=0;n<ze.length;n++){var a=ze[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ze.length&&(n=ze[0],n.blockedOn===null);)X0(n),n.blockedOn===null&&ze.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],r=l[St]||null;if(typeof i==="function")r||ud(n);else if(r){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,r=i[St]||null)s=r.formAction;else if(To(l)!==null)continue}else s=r.action;typeof s==="function"?n[a+1]=s:(n.splice(a,3),a-=3),ud(n)}}}function Jg(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(r){return l=r})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation==="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Ao(t){this._internalRoot=t}Bo.prototype.render=Ao.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(v(409));var n=e.current,a=Pt();j0(n,a,t,e,null,null)};Bo.prototype.unmount=Ao.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;j0(t.current,2,null,t,null,null),br(),e[El]=null}};function Bo(t){this._internalRoot=t}Bo.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ad();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ze.length&&e!==0&&e<ze[n].priority;n++);ze.splice(n,0,t),n===0&&X0(t)}};var fd=kr;if(fd!=="19.2.5")throw Error(v(527,fd,"19.2.5"));_.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0){if(typeof t.render==="function")throw Error(v(188));throw t=Object.keys(t).join(","),Error(v(268,t))}return t=wm(e),t=t!==null?pd(t):null,t=t===null?null:t.stateNode,t};var Wg={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:E,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(_n=__REACT_DEVTOOLS_GLOBAL_HOOK__,!_n.isDisabled&&_n.supportsFiber)try{Sl=_n.inject(Wg),Mt=_n}catch(t){}}var _n;var Ro=function(t,e){if(!Sm(t))throw Error(v(299));var n=!1,a="",l=Ky,i=Vy,r=Zy;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Qg(t,1,!1,null,null,n,a,null,l,i,r,Jg),t[El]=e.current,z0(t),new Ao(e)};K0();var V0=`
<div id="wrap">
  <div class="stage" id="stage">
    <canvas id="game" width="960" height="600"></canvas>

    <div id="hud">
      <div class="p-bars">
        <div class="bar hp"><div class="ghost" id="hp-ghost"></div><div class="fill" id="hp-fill"></div></div>
        <div class="bar stam"><div class="fill" id="stam-fill"></div></div>
        <div class="hud-row">
          <div class="flask-pips" id="flask-pips" title="Oil flasks"></div>
          <div class="scrap-count" id="scrap-count">0</div>
          <div class="wpn-name" id="wpn-name"></div>
        </div>
      </div>
      <div id="objective"></div>
      <div id="combo"></div>
      <div id="interact"></div>
      <div id="boss-wrap" style="display:none">
        <div id="boss-name"></div>
        <div id="boss-bar"><div id="boss-fill"></div></div>
        <div id="boss-poise"><div id="boss-poise-fill"></div></div>
      </div>
    </div>

    <div id="region-splash"><div class="r-name" id="region-name"></div><div class="r-rule"></div></div>
    <div id="hurt-flash"></div>

    <div id="touch">
      <div class="stick-zone" id="stick-zone"><div id="stick-base"></div><div id="stick-knob"></div></div>
      <div class="tbtns">
        <button class="tbtn" id="tb-heavy">HVY</button>
        <button class="tbtn" id="tb-light">ATK</button>
        <button class="tbtn use" id="tb-use">USE</button>
        <button class="tbtn flask" id="tb-flask">OIL</button>
        <button class="tbtn" id="tb-roll">ROLL</button>
        <button class="tbtn" id="tb-wpn">WPN</button>
      </div>
    </div>

    <div class="banner" id="banner-intro"><div class="big" id="intro-name"></div><div class="rule"></div><div class="sub" id="intro-title"></div></div>
    <div class="banner" id="banner-death"><div class="big">YOU WERE SCRAPPED</div><div class="sub" id="death-sub">The machine endures</div></div>
    <div class="banner" id="banner-felled"><div class="big" id="felled-big">GREAT MACHINE FELLED</div><div class="sub" id="felled-sub"></div></div>

    <div class="screen on" id="title-screen">
      <h1 class="game-title">THE TORQUE<br><span class="ring">RING</span><span class="tm-mark">™</span></h1>
      <p class="hook-line">Nine great machines. Five weapons. One wrench.<br>How few deaths will your legend take?</p>
      <p class="lore">The great workshop-lands have gone silent, and their legendary machines have turned —
        possessed, over-torqued, and hungry. Cross the Dahle Fields, the Scrapyard, the Rail Yard,
        the Oil Flats and the Foundry. Fell the four field tyrants, then walk the fog gates of the
        Grand Workshop and face the five legends. <em>Death is not failure here. Death is a diagnostic.</em></p>
      <button class="btn" id="btn-start">Take Up the Wrench</button>
      <div class="title-stats" id="title-stats"></div>
      <div class="daily-line" id="daily-line"></div>
      <div class="daily-line" id="trial-line" style="color:var(--gold-bright)"></div>
      <div class="rest-foot" style="margin-top:12px">
        <button class="btn small" id="btn-trial">Daily Trial</button>
        <button class="btn ghost small" id="btn-record">Champion's Record</button>
        <a class="btn ghost small" href="#dahle-family">Dahle App Family™</a>
      </div>
      <div class="rest-foot" id="title-newrow" style="display:none">
        <button class="btn ghost small" id="btn-copy-title">Copy My Legend</button>
        <button class="btn ghost small" id="btn-titlenew">New Game (Erase Saved Run)</button>
      </div>
      <p class="forge-credit">Forged by Dahle Mechanics™ · Houston, TX · <a href="tel:+13465465070">346-546-5070</a></p>
      <p class="kbd-hint"><kbd>W A S D</kbd> move &nbsp; <kbd>J</kbd> light &nbsp; <kbd>K</kbd> heavy &nbsp;
        <kbd>Space</kbd> roll &nbsp; <kbd>F</kbd> flask &nbsp; <kbd>E</kbd> rest / use &nbsp; <kbd>Q</kbd> weapon &nbsp;
        <kbd>Shift</kbd> sprint &nbsp; <kbd>P</kbd> pause &nbsp; <kbd>M</kbd> sound</p>
    </div>

    <div class="screen" id="rest">
      <div class="rest-head">
        <h2 id="rest-title">SITE OF REST</h2>
        <div class="rest-sub">The world resets. The machines return. So do you — stronger.</div>
        <div class="daily-line" id="daily-rest"></div>
      </div>
      <div class="bench-scrap">Scrap on hand: <span class="scrap-count" id="bench-scrap">0</span> &nbsp;·&nbsp; Bearer Level <span id="stat-level">1</span> &nbsp;·&nbsp; Oil Flasks <span id="stat-flasks">3</span></div>
      <div class="rest-grid">
        <div class="panel">
          <h3>Level Up</h3>
          <div id="stat-rows"></div>
        </div>
        <div class="panel">
          <h3>The Blacksmith's Rack</h3>
          <div id="weapon-list"></div>
        </div>
        <div class="panel">
          <h3>Charms · Travel</h3>
          <div id="charm-list"></div>
          <h3 style="margin-top:16px">Journey to a Site</h3>
          <div id="travel-list"></div>
        </div>
      </div>
      <div class="run-stats" id="run-stats"></div>
      <div class="rest-foot">
        <button class="btn" id="btn-leave">Rise and Return</button>
        <button class="btn small" id="btn-trial-rest">Daily Trial</button>
        <button class="btn ghost small" id="btn-record-rest">Champion's Record</button>
        <a class="btn ghost small" href="#dahle-family">Dahle App Family™</a>
        <button class="btn ghost small" id="btn-copy-rest">Copy My Legend</button>
        <button class="btn ghost small" id="btn-sound">Sound: On</button>
        <button class="btn ghost small" id="btn-newrun">Abandon Run (New Game)</button>
      </div>
    </div>

    <div class="screen" id="end-screen">
      <h1 class="game-title" style="font-size:clamp(26px,6vw,50px)">TORQUE <span class="ring">RESTORED</span></h1>
      <p class="lore">The last machine shudders, sighs, and settles into an honest idle.
        The workshop-lands breathe again. Somewhere in the quiet, a single bolt rolls to a stop —
        and the Ring is whole.</p>
      <p class="lore" id="end-stats" style="color:var(--parch)"></p>
      <button class="btn" id="btn-again">New Game + (Harder Machines)</button>
      <div class="rest-foot"><button class="btn ghost small" id="btn-copy-end">Copy My Legend</button><button class="btn ghost small" id="btn-tobench">Return to the World</button></div>
    </div>

    <div class="screen" id="pause-screen">
      <h1 class="game-title" style="font-size:clamp(24px,5vw,40px)">PAUSED</h1>
      <p class="lore">The machines wait. They are patient. Be more patient.</p>
      <button class="btn" id="btn-resume">Back to the Fight</button>
      <div class="rest-foot"><button class="btn ghost small" id="btn-quit">Flee to Last Site of Rest</button></div>
    </div>

    <div class="screen" id="record-screen">
      <h1 class="game-title" style="font-size:clamp(24px,5vw,40px)">CHAMPION'S <span class="ring">RECORD</span></h1>
      <div class="rec-stats" id="rec-stats"></div>
      <div class="rec-beaten" id="rec-beaten"></div>
      <div class="rest-foot">
        <button class="btn" id="btn-share-record">Share My Record</button>
        <button class="btn ghost small" id="btn-record-back">Back</button>
      </div>
    </div>
  </div>

  <div class="below">
    <div class="panel">
      <h3>How a Wrench-Bearer Fights</h3>
      <ul class="controls-list">
        <li><kbd>W A S D</kbd> / stick — move &nbsp;·&nbsp; <kbd>Shift</kbd> — sprint (drains stamina)</li>
        <li><kbd>J</kbd> — light swing &nbsp;·&nbsp; <kbd>K</kbd> — heavy swing, breaks poise &nbsp;·&nbsp; <kbd>Q</kbd> — swap weapon</li>
        <li><kbd>Space</kbd> — roll. You cannot be hit mid-roll. Roll <em>through</em> attacks, not away.</li>
        <li><kbd>F</kbd> — oil flask (a full second — pick your moment) &nbsp;·&nbsp; <kbd>E</kbd> — rest at Sites, traverse fog gates</li>
        <li>Every action spends <b>stamina</b>. Break a foe's <b>poise</b> and it staggers — hits deal double while it's down.</li>
        <li>Resting refills flasks and levels you up — but every lesser machine in the world crawls back.</li>
        <li>Die, and your scrap drops <b>where you fell</b>. Reach the glowing pile before your next death, or it's gone.</li>
        <li>Deep sludge in the Oil Flats drains health and slows your boots. Cross it fast, or not at all.</li>
      </ul>
    </div>
    <div class="panel">
      <h3>The Nine Great Machines</h3>
      <ul class="boss-roster">
        <li><b>FIELD — THE WEEPING PRESS</b> (Scrapyard) · <b>NIGHT MAIL</b> (Rail Yard) · <b>VERDIGRIS</b> (Oil Flats) · <b>BROTHER ANVIL</b> (The Foundry) — each guards a charm.</li>
        <li><b>I. THE RUSTED REAPER</b> — haunted combine harvester; charges header-first, scatters seed like shrapnel.</li>
        <li><b>II. OLD IRON, THE DIESEL GOLEM</b> — piston fists, overhead slams, ground-splitting stomps.</li>
        <li><b>III. THE PRESS THAT NEVER LIFTS</b> — one idea, executed perfectly: come down. Shockwaves follow.</li>
        <li><b>IV. THE MIDNIGHT FREIGHT</b> — a possessed locomotive. Never stand on its line.</li>
        <li><b>V. TORQUE, THE EVER-TURNING</b> — the first engine, wearing the Ring. Everything the others do, faster — and in phase two, all at once.</li>
      </ul>
    </div>
  </div>

  <div class="panel forge-foot">
    <p><b>Dahle Mechanics™</b> forged this game in <b>Houston, Texas</b> — the same shop that keeps Houston rolling around the clock: gas, diesel &amp; hydraulic work, DOT brakes, lift-gates, trailer work and semi-trucks.</p>
    <p>Machine down for real? Call Dahle Mechanics™ at <a href="tel:+13465465070">346-546-5070</a> — Houston, TX · 24/7 mobile mechanic.</p>
  </div>

  <div class="panel house-ad">
    <div class="ad-tag">AD · Dahle App Family™</div>
    <p class="ad-copy"><b>One family, every tool for the road.</b> Games, shop tools, and everyday apps from Dahle Mechanics™ — all in one place.</p>
    <a class="fam-hub" href="../dahle-promo-hub/">Explore the Dahle App Family™</a>
    <p class="ad-amz">Need parts or tools for the job? <a href="https://www.amazon.com/?tag=dahlemechanic-20" target="_blank" rel="sponsored noopener">Shop on Amazon</a> — as an Amazon Associate, Dahle Mechanics™ earns from qualifying purchases made through this link.</p>
  </div>

  <div class="panel" id="dahle-family" style="margin-top:14px">
    <h3>Dahle App Family™</h3>
    <p>The Torque Ring™ is one of the family. Every other Dahle app is one tap away — tools for the shop, games for the road, and apps for the whole crew.</p>
    <a class="fam-hub" href="../dahle-promo-hub/">See all apps in one place — Dahle Promo Hub</a>

    <div class="fam-group">
      <h4>Business Tools</h4>
      <div class="fam-grid">
        <a href="../bidboard/">BidBoard™</a>
        <a href="../booked-solid-booking-reminders/">Booked Solid™</a>
        <a href="../contractor-job-board-houston/">Contractor Job Board — Houston</a>
        <a href="../crewchat/">CrewChat™</a>
        <a href="../dahle-job-cam/">Dahle Job Cam™</a>
        <a href="../instant-quote-contractor-quotes-invoices/">Instant Quote™</a>
        <a href="../lead-generator/">Lead Generator™</a>
        <a href="../poolpro-manager/">PoolPro Manager™</a>
        <a href="../price-book-pro-what-should-i-charge/">Price Book Pro™</a>
        <a href="../quotecam/">QuoteCam™</a>
        <a href="../review-rocket-automatic-review-requests/">Review Rocket™</a>
        <a href="../shirt-order/">Shirt Order™</a>
      </div>
    </div>

    <div class="fam-group">
      <h4>Games</h4>
      <div class="fam-grid">
        <a href="../a-e-artificial-emotions-life-simulator-2/">A.E. Life Simulator™</a>
        <a href="../boltpop/">BoltPop™</a>
        <a href="../cratestack/">CrateStack™</a>
        <a href="../creeper-kart-tool-edition/">Creeper Kart™</a>
        <a href="../dahle-arcade-all-my-games/">Dahle Arcade™</a>
        <a href="../dahle-valley/">Dahle Valley™</a>
        <a href="../dragon-ball-z-vs-sonic-clash-of-speed-power/">Dragon Ball Z vs Sonic</a>
        <a href="../dynorun/">DynoRun™</a>
        <a href="../engine-removal-step-by-step-mechanic-game/">Engine Removal™</a>
        <a href="../five-nights-at-the-shop/">Five Nights at the Shop™</a>
        <a href="../gearmatch/">GearMatch™</a>
        <a href="../god-of-torque/">God of Torque™</a>
        <a href="../grand-tool-auto-houston/">Grand Tool Auto: Houston™</a>
        <a href="../highwayhaul/">HighwayHaul™</a>
        <a href="../legend-of-the-master-wrench/">Legend of the Master Wrench™</a>
        <a href="../mall-tycoon/">Mall Tycoon™</a>
        <a href="../puff-puff-pass-the-rotation-game/">Puff Puff Pass™</a>
        <a href="../red-wrench-redemption/">Red Wrench Redemption™</a>
        <a href="../robot-lab-build-race-bridge/">Robot Lab™</a>
        <a href="../the-sims-today-s-era/">The Sims — Today's Era</a>
        <a href="../the-wrencher/">The Wrencher™</a>
        <a href="../tool-chest-domination/">Tool Chest Domination™</a>
        <a href="../tool-kombat/">Tool Kombat™</a>
        <a href="../tool-warriors-dynasty-of-the-shop/">Tool Warriors™</a>
        <a href="../toolbox-tycoon/">ToolBox Tycoon™</a>
        <a href="../toolcraft/">Toolcraft™</a>
        <a href="../toolcraft-evolve-starcraft-tool-edition/">ToolCraft Evolve™</a>
        <a href="../toolemon-tool-edition/">Toolémon™</a>
        <a href="../tooltris/">Tooltris™</a>
        <a href="../torquemerge/">TorqueMerge™</a>
        <a href="../towsnake/">TowSnake™</a>
      </div>
    </div>

    <div class="fam-group">
      <h4>Kids &amp; Learning</h4>
      <div class="fam-grid">
        <a href="../kids-learning-adventure/">Kids Learning Adventure™</a>
        <a href="../kids-tool-learning-app/">Kids Tool Learning™</a>
        <a href="../reading-adventure-game/">Reading Adventure Game™</a>
        <a href="../scary-maze-tool-edition-kids/">Scary Maze (Kids)™</a>
        <a href="../tool-kids-arcade-top-5-tool-editions/">Tool Kids Arcade™</a>
        <a href="../toolmaster-academy/">ToolMaster Academy™</a>
      </div>
    </div>

    <div class="fam-group">
      <h4>Video &amp; Social</h4>
      <div class="fam-grid">
        <a href="../bloopertube/">BlooperTube™</a>
        <a href="../dahletube/">DahleTube™</a>
        <a href="../neighborhood-video-marketplace-houston/">Neighborhood Video Marketplace™</a>
        <a href="../shopgram/">ShopGram™</a>
        <a href="../wrenchreels/">WrenchReels™</a>
      </div>
    </div>

    <div class="fam-group">
      <h4>Everyday Tools</h4>
      <div class="fam-grid">
        <a href="../before-after-trade-photo-maker/">Before &amp; After Photo Maker™</a>
        <a href="../dahledash/">DahleDash™</a>
        <a href="../easy-trader-app/">Easy Trader™</a>
        <a href="../family-locator-stickers/">FindMyThing™</a>
        <a href="../free-money-finder/">Free Money Finder™</a>
        <a href="../nearyou-2/">NearYou™</a>
        <a href="../partshunt/">PartsHunt™</a>
        <a href="../three-apps-in-one/">Three Apps in One™</a>
        <a href="../tool-snap-tool-hunter-camera-game/">Tool Snap™</a>
        <a href="../torquetunes/">TorqueTunes™</a>
        <a href="../wrenchword-daily/">WrenchWord Daily™</a>
        <a href="../maintenance-app/">YouMaintain™</a>
      </div>
    </div>
  </div>
</div>

`;var Z0=`
"use strict";
/* ============================================================
   THE TORQUE RING — an open-world souls-like of legendary machines
   ============================================================ */
var W = 960, H = 600;
var WORLD_W = 3400, WORLD_H = 2600;
var ARENA = { x: 56, y: 52, w: 848, h: 492 };
var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');

function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
function dist(x1,y1,x2,y2){ var dx=x2-x1, dy=y2-y1; return Math.sqrt(dx*dx+dy*dy); }
function angTo(x1,y1,x2,y2){ return Math.atan2(y2-y1, x2-x1); }
function rand(a,b){ return a + Math.random()*(b-a); }

/* ---------------- Audio (tiny synth) ---------------- */
var AC = null, soundOn = true;
function ac(){ if(!AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ AC=null; } }
  if(AC && AC.state==='suspended') AC.resume(); return AC; }
function beep(freq, dur, type, vol, slide){
  if(!soundOn) return; var c = ac(); if(!c) return;
  var o = c.createOscillator(), g = c.createGain();
  o.type = type||'square'; o.frequency.setValueAtTime(freq, c.currentTime);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(20,slide), c.currentTime+dur);
  g.gain.setValueAtTime(vol||0.08, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+dur);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime+dur);
}
function noiseBurst(dur, vol, freq){
  if(!soundOn) return; var c = ac(); if(!c) return;
  var n = Math.floor(c.sampleRate*dur), buf = c.createBuffer(1,n,c.sampleRate), d = buf.getChannelData(0);
  for(var i=0;i<n;i++) d[i] = (Math.random()*2-1)*(1-i/n);
  var src = c.createBufferSource(); src.buffer = buf;
  var f = c.createBiquadFilter(); f.type='lowpass'; f.frequency.value = freq||1200;
  var g = c.createGain(); g.gain.value = vol||0.15;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start();
}
var SFX = {
  swing: function(){ noiseBurst(0.09, 0.06, 2600); },  heavy: function(){ noiseBurst(0.14, 0.09, 1500); },
  hit:   function(){ beep(180,0.08,'square',0.10,70); noiseBurst(0.07,0.12,900); },
  crit:  function(){ beep(90,0.22,'sawtooth',0.14,40); noiseBurst(0.2,0.16,600); },
  hurt:  function(){ beep(140,0.16,'sawtooth',0.12,60); },
  roll:  function(){ noiseBurst(0.12,0.05,700); },
  flask: function(){ beep(520,0.12,'sine',0.08,760); setTimeout(function(){ beep(660,0.14,'sine',0.07,900); },110); },
  die:   function(){ beep(196,1.4,'sine',0.12,49); beep(98,1.6,'triangle',0.10,33); },
  felled:function(){ beep(392,0.5,'sine',0.10); setTimeout(function(){ beep(523,0.6,'sine',0.10); },160); setTimeout(function(){ beep(784,1.1,'sine',0.10); },340); },
  stagger:function(){ beep(1200,0.1,'square',0.06,300); noiseBurst(0.25,0.10,500); },
  whistle:function(){ beep(880,0.5,'sine',0.07,1174); },
  level: function(){ beep(523,0.15,'sine',0.09); setTimeout(function(){ beep(784,0.25,'sine',0.09); },120); },
  rest:  function(){ beep(330,0.4,'sine',0.08,262); setTimeout(function(){ beep(262,0.7,'sine',0.07,196); },200); },
  pickup:function(){ beep(740,0.1,'sine',0.07,990); }
};

/* ---------------- Ambient music: a slow, dark workshop drone ---------------- */
var MUSIC = { started:false, master:null, bellTimer:null,
  start: function(){
    if(this.started || !soundOn) return;
    var c = ac(); if(!c) return;
    this.started = true;
    var g = c.createGain(); g.gain.value = 0.0;
    g.gain.linearRampToValueAtTime(0.045, c.currentTime + 4);
    var f = c.createBiquadFilter(); f.type='lowpass'; f.frequency.value = 320;
    f.connect(g); g.connect(c.destination);
    this.master = g;
    [55, 82.41, 110.2].forEach(function(fr, i){
      var o = c.createOscillator(); o.type = i===2?'sine':'triangle';
      o.frequency.value = fr; o.detune.value = (i-1)*4;
      var og = c.createGain(); og.gain.value = i===2?0.25:0.5;
      o.connect(og); og.connect(f); o.start();
    });
    var lfo = c.createOscillator(); lfo.frequency.value = 0.07;
    var lg = c.createGain(); lg.gain.value = 90;
    lfo.connect(lg); lg.connect(f.frequency); lfo.start();
    var notes = [220, 261.63, 196, 164.81, 246.94, 293.66];
    var self = this;
    function bell(){
      if(!soundOn) { self.bellTimer = setTimeout(bell, 5000); return; }
      var n = notes[Math.floor(Math.random()*notes.length)];
      beep(n, 2.6, 'sine', 0.028);
      beep(n*2.01, 1.8, 'sine', 0.012);
      self.bellTimer = setTimeout(bell, 6000 + Math.random()*6000);
    }
    this.bellTimer = setTimeout(bell, 3500);
  },
  setOn: function(on){
    if(!this.master || !AC) return;
    this.master.gain.linearRampToValueAtTime(on?0.045:0.0, AC.currentTime + 0.8);
  }
};

/* ---------------- World data ---------------- */
var REGIONS = [
  { name:'The Scrapyard',     x:0,    y:0,    w:1200, h:1400, col:'#2a2318' },
  { name:'The Rail Yard',     x:1200, y:0,    w:2200, h:900,  col:'#221f28' },
  { name:'The Grand Workshop',x:1200, y:900,  w:1000, h:500,  col:'#33291a' },
  { name:'The Foundry',       x:2200, y:900,  w:1200, h:1700, col:'#2e1c12' },
  { name:'Dahle Fields',      x:0,    y:1400, w:1200, h:1200, col:'#2c2a15' },
  { name:'The Oil Flats',     x:1200, y:1400, w:1000, h:1200, col:'#1b1913' }
];
function regionAt(x,y){
  for(var i=0;i<REGIONS.length;i++){ var r=REGIONS[i];
    if(x>=r.x && x<r.x+r.w && y>=r.y && y<r.y+r.h) return r; }
  return REGIONS[4];
}
var SITES = [
  { id:'home',    name:'Home Workbench',    region:'Dahle Fields',      x:300,  y:2250 },
  { id:'lantern', name:'Scrapyard Lantern', region:'The Scrapyard',     x:300,  y:320 },
  { id:'depot',   name:'Rail Depot Rest',   region:'The Rail Yard',     x:3050, y:330 },
  { id:'grace',   name:'Workshop Grace',    region:'The Grand Workshop',x:1700, y:1240 },
  { id:'pump',    name:'Oil Pump Rest',     region:'The Oil Flats',     x:1700, y:2280 },
  { id:'hearth',  name:'Foundry Hearth',    region:'The Foundry',       x:3050, y:2180 }
];
var GATES = [0,1,2,3,4].map(function(i){ return { boss:i, x:1330 + i*185, y:975 }; });
var POOLS = [
  { x:1520, y:1650, r:120, deep:true }, { x:1950, y:1900, r:150, deep:true },
  { x:1620, y:2100, r:90, deep:false }, { x:2050, y:2350, r:110, deep:true },
  { x:1400, y:1900, r:70, deep:false }, { x:1850, y:1520, r:80, deep:false }
];
var PROPS = [];
(function(){
  var kinds = ['crate','barrel','wreck','rock','anvil','pillar'];
  for(var i=0;i<150;i++){
    var x = rand(70, WORLD_W-70), y = rand(70, WORLD_H-70), ok = true;
    for(var s=0;s<SITES.length;s++) if(dist(x,y,SITES[s].x,SITES[s].y)<120) ok=false;
    for(var g=0;g<GATES.length;g++) if(dist(x,y,GATES[g].x,GATES[g].y)<110) ok=false;
    if(dist(x,y,1700,1750)<190 || dist(x,y,650,750)<190 || dist(x,y,2100,380)<190 || dist(x,y,2750,1500)<190) ok=false;
    if(!ok) continue;
    PROPS.push({ x:x, y:y, r:rand(15,30), kind:kinds[Math.floor(Math.random()*kinds.length)], rot:rand(0,6.3) });
  }
})();

/* ---------------- Weapons & charms ---------------- */
var WEAPONS = [
  { id:'wrench', name:'Trusty Wrench',     dmg:1.00, spd:1.00, poise:1.0, crit:0.08, cost:0,    size:1.0, desc:'Balanced. The wrench that started the line.' },
  { id:'dagger', name:'Spark Dagger',      dmg:0.60, spd:1.60, poise:0.5, crit:0.24, cost:400,  size:0.7, desc:'Fast as gossip. Crits often, staggers rarely.' },
  { id:'pipe',   name:'Pipe Wrench',       dmg:1.50, spd:0.78, poise:2.1, crit:0.08, cost:750,  size:1.2, desc:'Slow, heavy, and deeply persuasive.' },
  { id:'chain',  name:'Chainblade Wrench', dmg:1.18, spd:1.10, poise:1.3, crit:0.14, cost:1600, size:1.05, desc:'A wrench that went to finishing school. Abroad.' },
  { id:'maul',   name:'Torque Maul',       dmg:1.95, spd:0.60, poise:3.4, crit:0.10, cost:2800, size:1.5, desc:'For when the conversation is over.' }
];
var CHARMS = [
  { id:'press',  name:'Press Charm',  desc:'+12% damage on every swing.',        from:'The Weeping Press' },
  { id:'boiler', name:'Boiler Charm', desc:'Stamina returns 25% faster.',        from:'Night Mail' },
  { id:'sump',   name:'Sump Charm',   desc:'Oil flasks restore 20% more.',       from:'Verdigris' },
  { id:'anvil',  name:'Anvil Charm',  desc:'+30 maximum health.',                from:'Brother Anvil' }
];
function weaponById(id){ for(var i=0;i<WEAPONS.length;i++) if(WEAPONS[i].id===id) return WEAPONS[i]; return WEAPONS[0]; }
function charmById(id){ for(var i=0;i<CHARMS.length;i++) if(CHARMS[i].id===id) return CHARMS[i]; return null; }

/* ---------------- Game state ---------------- */
var G = {
  mode: 'title',           // title | world | arena-intro | arena | rest | dead | felled | end | pause
  pausedFrom: null,
  ngPlus: 0,
  scrap: 0, deaths: 0, kills: 0, fieldKills: 0,
  elapsed: 0,
  bossIdx: -1,
  felledFlags: [false,false,false,false,false],
  fieldFelled: { press:false, mail:false, verdigris:false, anvil:false },
  pile: null,              // { where:'world'|'arena', idx, x, y, amt }
  lastSite: 'home',
  discovered: { home:true },
  shake: 0, hitstop: 0,
  combo: 0, comboT: 0, trialActive: false,
  region: null,
  nearSite: null, nearGate: -1,
  cam: { x:0, y:0 },
  arenaReturn: { x:1700, y:1080 }
};
var CUR = { kind:'world', bounds:{ x:30, y:30, w:WORLD_W-60, h:WORLD_H-60 } };
var P = null, B = null;
var enemies = [];
var parts = [], projs = [], rings = [], floats = [], decals = [];

function newPlayer(){
  return {
    x: 300, y: 2140, r: 15,
    vig: 5, end: 5, str: 5, dex: 5,
    hp: 0, maxhp: 0, stam: 0, maxstam: 0,
    flasks: 3, maxFlasks: 3,
    weapons: { wrench:0 }, equipped: 'wrench',
    charmsOwned: {}, charmsEquipped: [],
    face: -Math.PI/2, moveAng: 0, moving: false,
    atkT: 0, atkDur: 0.3, atkKind: null, atkHitDone: false, heavyWindup: 0,
    rollT: 0, rollAng: 0, hurtT: 0, drinkT: 0,
    stamDelay: 0, dead: false, walkPh: 0, inSludge: false
  };
}
function hasCharm(id){ return P.charmsEquipped.indexOf(id)>=0; }
function recalcStats(keepFrac){
  var ohp = P.maxhp ? P.hp/P.maxhp : 1, ost = P.maxstam ? P.stam/P.maxstam : 1;
  P.maxhp = 120 + P.vig*22 + (hasCharm('anvil')?30:0);
  P.maxstam = 70 + P.end*9;
  P.hp = keepFrac ? Math.round(P.maxhp*ohp) : P.maxhp;
  P.stam = keepFrac ? Math.round(P.maxstam*ost) : P.maxstam;
  P.maxFlasks = 3 + Math.floor((G.kills + G.fieldKills)/2);
}
function curWeapon(){ return weaponById(P.equipped); }
function wpnMult(){ var w = curWeapon(); return w.dmg * (1 + 0.12*(P.weapons[w.id]||0)) * (hasCharm('press')?1.12:1); }
function lightDmg(){ return Math.round((20 + P.str*4) * wpnMult()); }
function heavyDmg(){ return Math.round((44 + P.str*9) * wpnMult()); }
function critChance(){ return curWeapon().crit + P.dex*0.004; }
function levelCost(stat){ var lvl = P[stat]; return 90 + lvl*55; }
function totalLevel(){ return P.vig + P.end + P.str + P.dex - 19; }
function upgradeCost(){ var w = curWeapon(); var lv = P.weapons[w.id]||0; return lv>=5 ? -1 : 250 + lv*220; }

/* ---------------- Boss definitions ---------------- */
var BOSSES = [
  { name:"The Rusted Reaper", title:"Haunted Combine Harvester", sigil:"\uD83C\uDF3E",
    hp: 620, speed: 1.05, r: 46, contact: 14, reward: 500,
    color:"#8a6d1f", dark:"#4d3d10", accent:"#d8b13a",
    moves:["charge","barrage","combo"], phaseMoves:["charge","barrage","combo","shock"],
    draw: drawReaper, intro:"It still harvests. Now it harvests mechanics." },
  { name:"Old Iron", title:"The Diesel Golem", sigil:"⛽",
    hp: 880, speed: 0.82, r: 42, contact: 18, reward: 800,
    color:"#5d6672", dark:"#31363d", accent:"#e07b2a",
    moves:["slam","combo","barrage"], phaseMoves:["slam","combo","barrage","shock"],
    draw: drawGolem, intro:"Built to lift worlds. It would like to put one down. On you." },
  { name:"The Press That Never Lifts", title:"Hydraulic God of the Flat World", sigil:"\uD83D\uDD29",
    hp: 1150, speed: 0.55, r: 50, contact: 20, reward: 1200,
    color:"#746a58", dark:"#403a2e", accent:"#b3242f",
    moves:["slam","shock","barrage"], phaseMoves:["slam","shock","barrage","shock"],
    draw: drawPress, intro:"One idea, executed perfectly, forever: come down." },
  { name:"The Midnight Freight", title:"Possessed Locomotive of the Last Line", sigil:"\uD83D\uDE82",
    hp: 1450, speed: 1.25, r: 44, contact: 22, reward: 1800,
    color:"#3d4756", dark:"#1f242e", accent:"#c9a227",
    moves:["charge","charge","barrage"], phaseMoves:["charge","barrage","shock","combo"],
    draw: drawFreight, intro:"It runs on no coal and no schedule. It runs on spite, and it is never late." },
  { name:"Torque, the Ever-Turning", title:"First Engine · Bearer of the Ring", sigil:"\uD83D\uDC51",
    hp: 2100, speed: 1.35, r: 40, contact: 24, reward: 3000,
    color:"#7a6430", dark:"#3d3010", accent:"#f0cd55",
    moves:["combo","charge","barrage","slam"], phaseMoves:["combo","charge","barrage","slam","shock"],
    draw: drawTorque, intro:"Every machine you felled was one of its teeth. Now meet the gear itself." }
];
var FIELD_BOSSES = [
  { key:'press', name:"The Weeping Press", title:"Sorrow of the Scrapyard", x:650, y:750, charm:'press',
    hp: 980, speed: 0.55, r: 48, contact: 18, reward: 1000,
    color:"#6d6250", dark:"#38332a", accent:"#7fb2d9",
    moves:["slam","shock","barrage"], phaseMoves:["slam","shock","barrage","shock"],
    draw: drawPress, intro:"It weeps hydraulic fluid for every car it ever flattened. It will flatten you dry-eyed." },
  { key:'mail', name:"Night Mail", title:"The 3AM Express to Nowhere", x:2100, y:380, charm:'boiler',
    hp: 1250, speed: 1.2, r: 43, contact: 20, reward: 1400,
    color:"#4a4458", dark:"#262232", accent:"#b48fd9",
    moves:["charge","charge","barrage"], phaseMoves:["charge","barrage","shock","combo"],
    draw: drawFreight, intro:"It delivers one thing, nightly, to one address: yours." },
  { key:'verdigris', name:"Verdigris", title:"The Sunken Reaper of the Oil Flats", x:1700, y:1750, charm:'sump',
    hp: 900, speed: 1.0, r: 45, contact: 16, reward: 1100,
    color:"#4f7a52", dark:"#27402a", accent:"#9fe08a",
    moves:["charge","barrage","combo"], phaseMoves:["charge","barrage","combo","shock"],
    draw: drawReaper, intro:"It drowned in the flats a decade ago. It harvests still, knee-deep in black water." },
  { key:'anvil', name:"Brother Anvil", title:"The Foundry's Sorrowful Saint", x:2750, y:1500, charm:'anvil',
    hp: 1350, speed: 0.8, r: 43, contact: 20, reward: 1500,
    color:"#7a4a30", dark:"#40281a", accent:"#ffb84d",
    moves:["slam","combo","barrage"], phaseMoves:["slam","combo","barrage","shock"],
    draw: drawGolem, intro:"He forged a thousand tools, then refused to set down the hammer." }
];
function bossScale(){ return 1 + G.ngPlus*0.45; }
function spawnBossFromDef(def, x, y, fieldKey){
  B = {
    def: def, fieldKey: fieldKey||null,
    x: x, y: y, r: def.r,
    hp: Math.round(def.hp*bossScale()), maxhp: Math.round(def.hp*bossScale()),
    poise: 100, maxPoise: 100, poiseRegenT: 0,
    state: 'chase', t: 0, face: Math.PI/2,
    atk: null, chargeAng: 0, comboLeft: 0,
    phase2: false, staggered: false, dying: 0,
    animPh: Math.random()*10, hurtFlash: 0, wheelPh: 0,
    slamX: 0, slamY: 0, shotsLeft: 0, shotT: 0, engaged: false
  };
  return B;
}
function spawnBoss(idx){
  projs = []; rings = []; floats = [];
  return spawnBossFromDef(BOSSES[idx], W/2, 170, null);
}

/* ---------------- Minor enemies ---------------- */
var ENEMY_DEFS = {
  mite:   { hp:40,  dmg:10, spd:2.3, r:13, scrap:25, range:34,  windup:0.35, draw:drawMite },
  hound:  { hp:65,  dmg:14, spd:3.0, r:14, scrap:40, range:40,  windup:0.3,  draw:drawHound },
  jack:   { hp:115, dmg:20, spd:1.1, r:17, scrap:60, range:44,  windup:0.55, draw:drawJack },
  saw:    { hp:85,  dmg:18, spd:1.8, r:15, scrap:55, range:38,  windup:0.4,  draw:drawSaw },
  turret: { hp:70,  dmg:12, spd:0,   r:15, scrap:50, range:430, windup:0,    draw:drawTurret }
};
var SPAWNS = [
  /* Dahle Fields */
  ['mite',420,2050],['mite',520,2180],['hound',650,2350],['mite',800,2000],['saw',950,2250],['mite',200,1900],['hound',1050,1750],
  /* Scrapyard */
  ['mite',480,520],['jack',820,420],['saw',350,900],['mite',900,1000],['jack',200,1150],['turret',1000,650],['hound',550,1250],
  /* Rail Yard */
  ['saw',1500,300],['mite',1750,600],['turret',2400,250],['hound',2650,600],['saw',1450,700],['jack',2950,650],['mite',2250,650],
  /* Grand Workshop approaches */
  ['jack',1450,1150],['saw',1950,1150],['turret',1700,1080],
  /* Oil Flats */
  ['mite',1400,1600],['hound',2000,1650],['mite',1500,2400],['saw',2050,2150],['jack',1350,2050],['mite',1950,2500],
  /* Foundry */
  ['jack',2450,1200],['saw',2650,1900],['hound',2950,1150],['turret',2500,2300],['jack',3150,1750],['mite',2350,1600],['saw',3100,2500]
];
function spawnEnemies(){
  enemies = [];
  SPAWNS.forEach(function(s){
    var d = ENEMY_DEFS[s[0]];
    enemies.push({ type:s[0], def:d, x:s[1]+rand(-25,25), y:s[2]+rand(-25,25), homeX:s[1], homeY:s[2],
      hp:Math.round(d.hp*bossScale()), maxhp:Math.round(d.hp*bossScale()),
      state:'idle', t:rand(0,1), face:rand(0,6.3), animPh:rand(0,9), hurtFlash:0, shotT:rand(1,2.4), dead:false });
  });
  /* field bosses re-enter the world unless felled */
  FIELD_BOSSES.forEach(function(fb){
    if(!G.fieldFelled[fb.key]){
      var b = spawnBossFromDef(fb, fb.x, fb.y, fb.key);
      b.state = 'dormant';
      enemies.push({ fieldBoss:true, boss:b, x:fb.x, y:fb.y, dead:false });
    }
  });
  B = null;
}

/* ---------------- Particles / effects ---------------- */
function sparks(x,y,n,col,spd){
  for(var i=0;i<n;i++){ var a = Math.random()*Math.PI*2, s = rand(0.5,spd||3.4);
    parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-0.4,life:rand(14,34),max:34,col:col||'#f5c542',sz:rand(1.5,3.2),grav:0.05,type:'spark'}); }
}
function smoke(x,y,n,big){
  for(var i=0;i<n;i++) parts.push({x:x+rand(-8,8),y:y+rand(-8,8),vx:rand(-0.3,0.3),vy:rand(-0.9,-0.35),
    life:rand(30,big?90:55),max:90,col:'smoke',sz:rand(5,big?15:10),grav:-0.004,type:'smoke'});
}
function oilSplat(x,y,n){
  for(var i=0;i<n;i++) decals.push({x:x+rand(-26,26),y:y+rand(-18,18),r:rand(4,13),a:rand(0.10,0.26)});
  if(decals.length>110) decals.splice(0, decals.length-110);
  for(var j=0;j<(n||8);j++){ var a=Math.random()*Math.PI*2, s=rand(0.6,2.6);
    parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(12,26),max:26,col:'#151312',sz:rand(2,4.5),grav:0.09,type:'oil'}); }
}
function floatText(x,y,txt,col,big){
  floats.push({x:x,y:y,txt:txt,col:col||'#fff',life:46,vy:-0.9,big:!!big});
}
function shake(n){ G.shake = Math.max(G.shake, n); }

/* ---------------- Input ---------------- */
var keys = {};
var joy = { active:false, dx:0, dy:0, id:null };
document.addEventListener('keydown', function(e){
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.key)>=0) e.preventDefault();
  keys[e.code] = true;
  if(e.code==='KeyM'){ toggleSound(); }
  if(e.code==='KeyP' || e.code==='Escape'){ togglePause(); }
});
document.addEventListener('keyup', function(e){ keys[e.code] = false; });
function inCombat(){ return G.mode==='world' || G.mode==='arena'; }
function pressLight(){ if(inCombat()) startAttack('light'); }
function pressHeavy(){ if(inCombat()) startAttack('heavy'); }
function pressRoll(){ if(inCombat()) startRoll(); }
function pressFlask(){ if(inCombat()) startDrink(); }
function pressUse(){ if(G.mode==='world') tryInteract(); }
function pressWeapon(){ if(inCombat()) cycleWeapon(); }
document.addEventListener('keydown', function(e){
  if(e.repeat) return;
  if(e.code==='KeyJ'||e.code==='KeyZ') pressLight();
  if(e.code==='KeyK'||e.code==='KeyX') pressHeavy();
  if(e.code==='Space'||e.code==='KeyL') pressRoll();
  if(e.code==='KeyF'||e.code==='KeyC') pressFlask();
  if(e.code==='KeyE') pressUse();
  if(e.code==='KeyQ') pressWeapon();
});
canvas.addEventListener('mousedown', function(){ ac(); pressLight(); });
canvas.addEventListener('contextmenu', function(e){ e.preventDefault(); pressHeavy(); });

if('ontouchstart' in window) document.body.classList.add('touch');
var stickZone = document.getElementById('stick-zone'), knob = document.getElementById('stick-knob');
function stickPos(t){ var r = stickZone.getBoundingClientRect(); return { cx:r.left+r.width/2, cy:r.top+r.height/2, x:t.clientX, y:t.clientY }; }
stickZone.addEventListener('touchstart', function(e){ e.preventDefault(); var t=e.changedTouches[0]; joy.id=t.identifier; joy.active=true; moveStick(t); }, {passive:false});
document.addEventListener('touchmove', function(e){ if(!joy.active) return;
  for(var i=0;i<e.changedTouches.length;i++){ var t=e.changedTouches[i]; if(t.identifier===joy.id) moveStick(t); } }, {passive:true});
document.addEventListener('touchend', function(e){ for(var i=0;i<e.changedTouches.length;i++){ if(e.changedTouches[i].identifier===joy.id){ joy.active=false; joy.dx=0; joy.dy=0; knob.style.left='33px'; knob.style.top='33px'; } } });
function moveStick(t){ var p=stickPos(t); var dx=p.x-p.cx, dy=p.y-p.cy; var d=Math.sqrt(dx*dx+dy*dy)||1; var cl=Math.min(d,36);
  var nx=dx/d*cl, ny=dy/d*cl; knob.style.left=(33+nx)+'px'; knob.style.top=(33+ny)+'px';
  joy.dx = dx/d*Math.min(1,d/30); joy.dy = dy/d*Math.min(1,d/30); }
function bindBtn(id, fn){ var el=document.getElementById(id);
  el.addEventListener('touchstart', function(e){ e.preventDefault(); ac(); fn(); }, {passive:false});
  el.addEventListener('mousedown', function(e){ e.preventDefault(); fn(); }); }
bindBtn('tb-light', pressLight); bindBtn('tb-heavy', pressHeavy);
bindBtn('tb-roll', pressRoll); bindBtn('tb-flask', pressFlask);
bindBtn('tb-use', pressUse); bindBtn('tb-wpn', pressWeapon);
function cycleWeapon(){
  var owned = WEAPONS.filter(function(w){ return P.weapons[w.id]!==undefined; });
  if(owned.length<2) return;
  var i = 0; owned.forEach(function(w,j){ if(w.id===P.equipped) i=j; });
  P.equipped = owned[(i+1)%owned.length].id;
  floatText(P.x, P.y-34, curWeapon().name.toUpperCase(), '#e9dec3', false);
  SFX.pickup(); updateHUD();
}

/* ---------------- Combat: player ---------------- */
function canAct(){ return P && !P.dead && P.atkT<=0 && P.rollT<=0 && P.drinkT<=0 && P.hurtT<=0.05; }
function spendStam(n){ if(P.stam < n) return false; P.stam -= n; P.stamDelay = 0.55; return true; }
function nearestFoe(maxD){
  var best = null, bd = maxD;
  if(B && B.dying<=0){ var d0 = dist(P.x,P.y,B.x,B.y) - B.r; if(d0<bd){ bd=d0; best={kind:'boss', o:B, x:B.x, y:B.y}; } }
  for(var i=0;i<enemies.length;i++){ var e = enemies[i]; if(e.dead) continue;
    var ex = e.fieldBoss ? e.boss.x : e.x, ey = e.fieldBoss ? e.boss.y : e.y;
    var er = e.fieldBoss ? e.boss.r : e.def.r;
    if(e.fieldBoss && e.boss.state==='dormant') continue;
    var d = dist(P.x,P.y,ex,ey) - er;
    if(d<bd){ bd=d; best={kind: e.fieldBoss?'boss':'enemy', o: e.fieldBoss?e.boss:e, x:ex, y:ey}; }
  }
  return best;
}
function startAttack(kind){
  if(!canAct()) return;
  var w = curWeapon();
  var foe = nearestFoe(150);
  if(foe) P.face = angTo(P.x,P.y,foe.x,foe.y);
  if(kind==='light'){
    if(!spendStam(16)) { SFX.hurt(); return; }
    P.atkDur = 0.30/w.spd; P.atkT = P.atkDur;
  } else {
    if(!spendStam(30)) { SFX.hurt(); return; }
    P.atkDur = 0.55/w.spd; P.atkT = P.atkDur; P.heavyWindup = 0.22/w.spd;
  }
  P.atkKind = kind; P.atkHitDone = false;
  if(kind==='light') SFX.swing(); else SFX.heavy();
}
function startRoll(){
  if(!P || P.dead || P.rollT>0 || P.drinkT>0) return;
  if(!spendStam(24)) { SFX.hurt(); return; }
  P.rollAng = P.moving ? P.moveAng : P.face;
  P.rollT = 0.42; P.atkT = 0; SFX.roll();
}
function startDrink(){
  if(!canAct() || P.flasks<=0) return;
  P.flasks--; P.drinkT = 0.95; SFX.flask(); updateHUD();
}
function playerHitTest(){
  if(P.atkHitDone) return;
  var kind = P.atkKind, w = curWeapon();
  var range = (kind==='heavy' ? 96 : 78) * (0.8 + w.size*0.25);
  var foe = nearestFoe(range + 30);
  if(!foe) return;
  var a = angTo(P.x,P.y,foe.x,foe.y);
  var diff = Math.atan2(Math.sin(a-P.face), Math.cos(a-P.face));
  var rr = foe.kind==='boss' ? foe.o.r : foe.o.def.r;
  if(Math.abs(diff) < 1.4 || dist(P.x,P.y,foe.x,foe.y) < rr + 20){
    P.atkHitDone = true;
    var dmg = kind==='heavy' ? heavyDmg() : lightDmg();
    var poise = (kind==='heavy' ? 46 : 15) * w.poise;
    if(foe.kind==='boss') damageBoss(dmg, kind, poise);
    else damageEnemy(foe.o, dmg, kind);
  }
}
function damageEnemy(e, dmg, kind){
  var crit = Math.random() < critChance();
  var total = Math.round(dmg*(crit?1.6:1)*rand(0.92,1.08));
  e.hp -= total; e.hurtFlash = 0.12; bumpCombo();
  sparks(e.x+rand(-8,8), e.y+rand(-8,8), kind==='heavy'?12:7, crit?'#ffe27a':'#f5c542', 3.2);
  floatText(e.x, e.y-e.def.r-10, total, crit?'#ffe27a':'#ffffff', crit);
  if(kind==='heavy') SFX.crit(); else SFX.hit();
  shake(kind==='heavy'?4:2);
  if(e.state==='idle' || e.state==='return') e.state='chase';
  if(e.hp<=0 && !e.dead){
    e.dead = true;
    G.scrap += e.def.scrap;
    floatText(e.x, e.y-26, '+'+e.def.scrap+' scrap', '#8fd0ff', false);
    oilSplat(e.x, e.y, 8); smoke(e.x, e.y, 4, false); SFX.crit();
    updateHUD();
  }
  updateHUD();
}
function damageBoss(dmg, kind, poiseDmg){
  if(!B || B.dying>0) return;
  var mult = B.staggered ? 2 : 1;
  var crit = Math.random() < critChance();
  var total = Math.round(dmg*mult*(crit?1.6:1)*rand(0.92,1.08));
  B.hp -= total; B.hurtFlash = 0.12; B.engaged = true; bumpCombo();
  sparks(B.x + rand(-B.r,B.r)*0.5, B.y + rand(-B.r,B.r)*0.4, kind==='heavy'?16:9, crit?'#ffe27a':'#f5c542', 3.6);
  floatText(B.x+rand(-16,16), B.y-B.r-8, total, crit?'#ffe27a':'#ffffff', crit||kind==='heavy');
  if(kind==='heavy') SFX.crit(); else SFX.hit();
  shake(kind==='heavy'?6:3); G.hitstop = kind==='heavy'?0.05:0.025;
  if(!B.staggered){
    B.poise -= poiseDmg; B.poiseRegenT = 2.2;
    if(B.poise<=0){ B.staggered = true; B.state='stagger'; B.t = 3.0; B.atk=null; SFX.stagger();
      floatText(B.x, B.y-B.r-30, 'POISE BROKEN', '#d8c98a', true); oilSplat(B.x,B.y,10); }
  }
  if(B.hp<=0 && B.dying<=0){ B.dying = 1.6; B.hp = 0; SFX.crit(); shake(12); smoke(B.x,B.y,16,true); }
  if(!B.phase2 && B.hp <= B.maxhp*0.5 && B.dying<=0){
    B.phase2 = true; B.poise = B.maxPoise;
    floatText(B.x, B.y-B.r-34, B.def.name.toUpperCase()+' OVERHEATS', '#ff9a3c', true);
    smoke(B.x,B.y,12,true); sparks(B.x,B.y,22,'#ff9a3c',4); shake(7); SFX.whistle();
  }
  showBossBar();
  updateHUD();
}
function hurtPlayer(dmg, kx, ky){
  if(!P || P.dead || P.rollT>0.14) return;
  if(P.hurtT>0) return;
  P.hp -= dmg; P.hurtT = 0.5; P.drinkT = 0; P.atkT = 0;
  G.combo = 0; G.comboT = 0; updateComboHUD();
  P.x += kx||0; P.y += ky||0;
  var hf = document.getElementById('hurt-flash');
  hf.style.transition = 'none'; hf.style.opacity = '1';
  setTimeout(function(){ hf.style.transition = 'opacity .5s ease'; hf.style.opacity = '0'; }, 40);
  sparks(P.x,P.y,8,'#c22430',3); SFX.hurt(); shake(6);
  floatText(P.x, P.y-30, '-'+Math.round(dmg), '#ff6b74', false);
  if(P.hp<=0){ P.hp = 0; playerDie(); }
  updateHUD();
}
function playerDie(){
  P.dead = true; G.deaths++;
  var wasArena = (CUR.kind==='arena');
  if(G.scrap>0){
    if(G.trialActive){
      /* a trial death drops the scrap back at the Home Workbench, not in the arena */
      G.pile = { where:'world', idx:-1, x: G.arenaReturn.x, y: G.arenaReturn.y, amt: G.scrap };
    } else {
      G.pile = { where: wasArena?'arena':'world', idx: G.bossIdx, x: P.x, y: P.y, amt: G.scrap };
    }
  }
  G.trialActive = false;
  var lost = G.scrap; G.scrap = 0;
  saveGame();
  SFX.die(); shake(10); oilSplat(P.x,P.y,14);
  setTimeout(function(){
    if(G.mode!=='world' && G.mode!=='arena') return;
    G.mode = 'dead';
    document.getElementById('death-sub').textContent =
      lost>0 ? ('You dropped '+lost+' scrap where you fell') : 'The machines endure';
    showBanner('banner-death');
    setTimeout(function(){ respawn(); }, 2500);
  }, 900);
}
function respawn(){
  B = null; projs = []; rings = [];
  document.getElementById('boss-wrap').style.display = 'none';
  var site = SITES.filter(function(s){ return s.id===G.lastSite; })[0] || SITES[0];
  CUR = { kind:'world', bounds:{ x:30, y:30, w:WORLD_W-60, h:WORLD_H-60 } };
  P.x = site.x; P.y = site.y + 46; P.dead = false;
  recalcStats(false); P.hp = P.maxhp; P.stam = P.maxstam; P.flasks = P.maxFlasks;
  spawnEnemies();
  G.mode = 'world';
  document.getElementById('stage').classList.add('in-fight');
  document.getElementById('hud').classList.add('on');
  hideScreens(); updateHUD(); updateObjective(); saveGame();
}

/* ---------------- Boss AI ---------------- */
function bossThink(dt){
  if(!B || B.dying>0) return;
  B.t -= dt;
  B.hurtFlash = Math.max(0, B.hurtFlash - dt);
  if(B.poiseRegenT>0){ B.poiseRegenT -= dt; } else if(!B.staggered){ B.poise = Math.min(B.maxPoise, B.poise + dt*7); }
  var d = dist(B.x,B.y,P.x,P.y);
  var spd = B.def.speed * (B.spdMult||1) * (B.phase2?1.3:1);
  B.face = angTo(B.x,B.y,P.x,P.y);

  if(B.state==='dormant'){
    if(d < 330){ B.state='chase'; B.t = 1.0; B.engaged = true;
      document.getElementById('intro-name').textContent = B.def.name;
      document.getElementById('intro-title').textContent = B.def.title;
      showBanner('banner-intro'); SFX.whistle(); showBossBar(); }
    return;
  }
  if(B.state==='stagger'){ if(B.t<=0){ B.staggered=false; B.poise=B.maxPoise; B.state='chase'; } return; }
  if(B.state==='chase'){
    if(d > B.r + 44){ B.x += Math.cos(B.face)*spd; B.y += Math.sin(B.face)*spd; B.wheelPh += dt*spd*2; }
    else if(d < B.r + 20){ B.x -= Math.cos(B.face)*spd*0.5; B.y -= Math.sin(B.face)*spd*0.5; }
    if(B.t<=0 && !P.dead){
      var moves = B.phase2 ? B.def.phaseMoves : B.def.moves;
      var mv = moves[Math.floor(Math.random()*moves.length)];
      if((mv==='slam'||mv==='combo') && d > 210) mv = (Math.random()<0.5?'charge':'barrage');
      if(mv==='charge' && d < 130) mv = 'combo';
      startBossAttack(mv);
    }
    if(d < B.r + P.r - 2 && P.rollT<=0.14 && P.hurtT<=0){
      var push = angTo(B.x,B.y,P.x,P.y);
      hurtPlayer(B.def.contact*bossScale(), Math.cos(push)*14, Math.sin(push)*14);
    }
    return;
  }
  if(B.state==='windup'){ if(B.t<=0) executeAttack(); return; }
  if(B.state==='attack'){ updateAttack(dt); return; }
  if(B.state==='recover'){ if(B.t<=0){ B.state='chase'; B.t = rand(0.25, B.phase2?0.55:0.8); } return; }
}
function startBossAttack(mv){
  B.atk = mv; B.state = 'windup';
  if(mv==='charge'){ B.t = 0.65; B.chargeAng = angTo(B.x,B.y,P.x,P.y); }
  else if(mv==='slam'){ B.t = 0.8; B.slamX = P.x; B.slamY = P.y; }
  else if(mv==='combo'){ B.t = 0.55; B.comboLeft = B.phase2?3:2; }
  else if(mv==='barrage'){ B.t = 0.6; B.shotsLeft = B.phase2?7:5; B.shotT = 0; }
  else if(mv==='shock'){ B.t = 0.85; }
}
function executeAttack(){
  var mv = B.atk;
  if(mv==='charge'){ B.state='attack'; B.t = 0.62; SFX.heavy(); }
  else if(mv==='slam'){ B.state='recover'; B.t = B.phase2?0.7:0.95; doSlam(B.slamX, B.slamY, 92); }
  else if(mv==='shock'){
    B.state='recover'; B.t = B.phase2?0.8:1.1;
    doSlam(B.x, B.y, 70);
    rings.push({x:B.x, y:B.y, r:20, max:250, spd:330, hit:false});
    if(B.phase2) setTimeout(function(){ if(B && (G.mode==='world'||G.mode==='arena') && B.dying<=0) rings.push({x:B.x,y:B.y,r:20,max:250,spd:330,hit:false}); }, 260);
  }
  else if(mv==='combo'){ B.state='attack'; B.t = 0.34; swingBoss(); }
  else if(mv==='barrage'){ B.state='attack'; B.t = 1.0; }
}
function doSlam(x,y,rad){
  shake(9); SFX.crit(); smoke(x,y,10,false); sparks(x,y,14,'#d8b13a',3.4);
  decals.push({x:x,y:y,r:rad*0.5,a:0.14});
  if(dist(P.x,P.y,x,y) < rad + P.r*0.4 && P.rollT<=0.14) hurtPlayer(30*bossScale(), 0, 0);
}
function swingBoss(){
  SFX.heavy();
  var d = dist(B.x,B.y,P.x,P.y);
  if(d < B.r + 74){
    var a = angTo(B.x,B.y,P.x,P.y);
    var diff = Math.atan2(Math.sin(a-B.face), Math.cos(a-B.face));
    if(Math.abs(diff) < 1.1 && P.rollT<=0.14){
      var push = angTo(B.x,B.y,P.x,P.y);
      hurtPlayer(26*bossScale(), Math.cos(push)*18, Math.sin(push)*18);
    }
  }
  sparks(B.x+Math.cos(B.face)*B.r, B.y+Math.sin(B.face)*B.r, 6, '#cccccc', 2.4);
}
function updateAttack(dt){
  var mv = B.atk, bd = CUR.bounds;
  if(mv==='charge'){
    var sp = 7.4*(B.phase2?1.25:1);
    B.x += Math.cos(B.chargeAng)*sp; B.y += Math.sin(B.chargeAng)*sp; B.wheelPh += dt*22;
    smoke(B.x, B.y+B.r*0.4, 1, false);
    if(B.x<bd.x+B.r||B.x>bd.x+bd.w-B.r||B.y<bd.y+B.r||B.y>bd.y+bd.h-B.r){
      B.state='recover'; B.t=1.0; shake(8); SFX.crit(); sparks(B.x,B.y,16,'#f5c542',3.6); return;
    }
    var d = dist(B.x,B.y,P.x,P.y);
    if(d < B.r + P.r + 4 && P.rollT<=0.14){
      hurtPlayer(32*bossScale(), Math.cos(B.chargeAng)*26, Math.sin(B.chargeAng)*26);
      B.state='recover'; B.t=0.9; return;
    }
    if(B.t<=0){ B.state='recover'; B.t=0.7; }
  }
  else if(mv==='combo'){
    if(B.t<=0){
      B.comboLeft--;
      if(B.comboLeft>0){ B.t = 0.36; B.face = angTo(B.x,B.y,P.x,P.y); swingBoss(); }
      else { B.state='recover'; B.t = B.phase2?0.6:0.85; }
    }
  }
  else if(mv==='barrage'){
    B.shotT -= dt;
    if(B.shotsLeft>0 && B.shotT<=0){
      B.shotT = 0.16; B.shotsLeft--;
      var base = angTo(B.x,B.y,P.x,P.y);
      var n = (B.def.name.indexOf('Reaper')>=0 || B.def.name==='Verdigris') ? 3 : 1;
      for(var i=0;i<n;i++){
        var a = base + (n>1 ? (i-1)*0.24 : rand(-0.09,0.09));
        projs.push({x:B.x+Math.cos(a)*B.r*0.7, y:B.y+Math.sin(a)*B.r*0.7, vx:Math.cos(a)*4.6, vy:Math.sin(a)*4.6, r:6, life:150, col: B.def.accent});
      }
      SFX.swing();
    }
    if(B.t<=0){ B.state='recover'; B.t = 0.6; }
  }
}

/* ---------------- Minor enemy AI ---------------- */
function enemyThink(e, dt){
  if(e.dead || e.fieldBoss) return;
  var d = ENEMY_DEFS[e.type];
  e.hurtFlash = Math.max(0, e.hurtFlash - dt);
  e.animPh += dt*4;
  var dp = dist(e.x,e.y,P.x,P.y);
  var dh = dist(e.x,e.y,e.homeX,e.homeY);
  /* Sites of Rest are sanctuary — lesser machines will not hunt there */
  var safe = false;
  for(var si=0; si<SITES.length; si++) if(dist(P.x,P.y,SITES[si].x,SITES[si].y) < 135){ safe = true; break; }
  if(safe && e.state!=='idle' && e.state!=='return') e.state = 'return';
  if(e.type==='turret'){
    e.face = angTo(e.x,e.y,P.x,P.y);
    e.shotT -= dt;
    if(dp < d.range && !P.dead && !safe && e.shotT<=0){
      e.shotT = 2.3;
      projs.push({x:e.x+Math.cos(e.face)*16, y:e.y+Math.sin(e.face)*16, vx:Math.cos(e.face)*4.2, vy:Math.sin(e.face)*4.2, r:5, life:120, col:'#ffb84d'});
      SFX.swing();
    }
    return;
  }
  if(e.state==='idle'){
    e.t -= dt;
    if(e.t<=0){ e.t = rand(1,2.4); e.face = rand(0,6.3); }
    if(Math.random()<0.3){ e.x += Math.cos(e.face)*0.4; e.y += Math.sin(e.face)*0.4; }
    if(dp < 250 && !P.dead) e.state='chase';
  }
  else if(e.state==='chase'){
    e.face = angTo(e.x,e.y,P.x,P.y);
    if(dp > d.range + e.def.r){ e.x += Math.cos(e.face)*d.spd; e.y += Math.sin(e.face)*d.spd; }
    else if(!P.dead){ e.state='windup'; e.t = d.windup; }
    if(dh > 620 || P.dead) e.state='return';
  }
  else if(e.state==='windup'){
    e.face = angTo(e.x,e.y,P.x,P.y);
    e.t -= dt;
    if(e.t<=0){
      e.state='recover'; e.t = 0.8;
      SFX.swing();
      if(dp < d.range + e.def.r + 16 && P.rollT<=0.14){
        var push = angTo(e.x,e.y,P.x,P.y);
        hurtPlayer(d.dmg*bossScale(), Math.cos(push)*10, Math.sin(push)*10);
      }
      sparks(e.x+Math.cos(e.face)*e.def.r, e.y+Math.sin(e.face)*e.def.r, 4, '#cccccc', 2);
    }
  }
  else if(e.state==='recover'){ e.t -= dt; if(e.t<=0) e.state = P.dead ? 'return' : 'chase'; }
  else if(e.state==='return'){
    var a = angTo(e.x,e.y,e.homeX,e.homeY);
    e.x += Math.cos(a)*d.spd*0.9; e.y += Math.sin(a)*d.spd*0.9; e.face = a;
    e.hp = Math.min(e.maxhp, e.hp + dt*8);
    if(dh < 14) e.state='idle';
  }
  /* prop collision */
  for(var i=0;i<PROPS.length;i++){ var pr = PROPS[i];
    var dd = dist(e.x,e.y,pr.x,pr.y);
    if(dd < pr.r + e.def.r - 2 && dd>0){ var pa = angTo(pr.x,pr.y,e.x,e.y); e.x = pr.x + Math.cos(pa)*(pr.r+e.def.r-2); e.y = pr.y + Math.sin(pa)*(pr.r+e.def.r-2); }
  }
  e.x = clamp(e.x, CUR.bounds.x+e.def.r, CUR.bounds.x+CUR.bounds.w-e.def.r);
  e.y = clamp(e.y, CUR.bounds.y+e.def.r, CUR.bounds.y+CUR.bounds.h-e.def.r);
}

/* ---------------- Interact: sites & gates ---------------- */
function tryInteract(){
  if(G.nearSite){ openRest(G.nearSite); return; }
  if(G.nearGate>=0){
    var idx = G.nearGate;
    if(idx===0 || G.felledFlags[idx-1]) startFight(idx);
  }
}
function gateUnlocked(i){ return i===0 || G.felledFlags[i-1]; }
function updateInteract(){
  G.nearSite = null; G.nearGate = -1;
  var label = '';
  if(CUR.kind==='world' && !P.dead){
    for(var i=0;i<SITES.length;i++){ if(dist(P.x,P.y,SITES[i].x,SITES[i].y)<76){ G.nearSite = SITES[i]; break; } }
    if(G.nearSite){
      label = 'E — Rest at ' + G.nearSite.name;
      if(!G.discovered[G.nearSite.id]){
        G.discovered[G.nearSite.id] = true;
        floatText(P.x, P.y-44, 'SITE DISCOVERED — '+G.nearSite.name.toUpperCase(), '#f0cd55', true);
        SFX.rest();
      }
    }
    else {
      for(var g=0;g<GATES.length;g++){
        if(dist(P.x,P.y,GATES[g].x,GATES[g].y)<68){
          G.nearGate = g;
          label = gateUnlocked(g) ? ('E — Traverse the Fog · ' + BOSSES[g].name) : ('Sealed — fell ' + BOSSES[g-1].name + ' first');
          break;
        }
      }
    }
  }
  var el = document.getElementById('interact');
  if(label){ el.textContent = label; el.classList.add('show'); } else el.classList.remove('show');
}

/* ---------------- Update loop ---------------- */
var lastTs = 0;
function loop(ts){
  requestAnimationFrame(loop);
  var dt = Math.min(0.033, (ts-lastTs)/1000 || 0.016); lastTs = ts;
  if((G.mode==='world'||G.mode==='arena') && G.hitstop>0){ G.hitstop -= dt; draw(); return; }
  if(G.mode==='world'||G.mode==='arena') update(dt);
  draw();
}
function update(dt){
  G.elapsed += dt;
  /* --- movement --- */
  var mx = 0, my = 0;
  if(keys['KeyA']||keys['ArrowLeft']) mx -= 1;
  if(keys['KeyD']||keys['ArrowRight']) mx += 1;
  if(keys['KeyW']||keys['ArrowUp']) my -= 1;
  if(keys['KeyS']||keys['ArrowDown']) my += 1;
  if(joy.active && (Math.abs(joy.dx)>0.12||Math.abs(joy.dy)>0.12)){ mx = joy.dx; my = joy.dy; }
  var ml = Math.sqrt(mx*mx+my*my);
  P.moving = ml > 0.1 && !P.dead;
  if(P.moving){ P.moveAng = Math.atan2(my,mx); if(P.atkT<=0 && P.rollT<=0) P.face = P.moveAng; }
  /* sludge */
  P.inSludge = false;
  if(CUR.kind==='world'){
    for(var pi=0; pi<POOLS.length; pi++){ var pl = POOLS[pi];
      if(dist(P.x,P.y,pl.x,pl.y) < pl.r){
        if(pl.deep){ P.inSludge = true; if(!P.dead && P.rollT<=0){ P.hp -= dt*7; if(P.hp<=0){ P.hp=0; playerDie(); } } }
        else P.inSludge = 'shallow';
      }
    }
  }
  var sprint = (keys['ShiftLeft']||keys['ShiftRight']) && P.moving && P.stam>1 && P.rollT<=0;
  if(sprint){ P.stam = Math.max(0, P.stam - dt*20); P.stamDelay = 0.3; }
  var spd = (sprint ? 4.3 : 2.75) * (1 + P.dex*0.006) * (P.inSludge===true ? 0.55 : (P.inSludge==='shallow' ? 0.8 : 1));
  if(P.rollT>0){
    var rp = P.rollT/0.42;
    P.x += Math.cos(P.rollAng)*5.6*(0.4+rp); P.y += Math.sin(P.rollAng)*5.6*(0.4+rp);
    P.rollT -= dt;
  } else if(P.moving && P.atkT<=0 && P.drinkT<=0 && !P.dead){
    P.x += (mx/(ml||1))*spd*(ml>1?1:ml); P.y += (my/(ml||1))*spd*(ml>1?1:ml);
    P.walkPh += dt*(sprint?13:9);
    var stepIdx = Math.floor(P.walkPh/3.4);
    if(stepIdx !== P.lastStep){ P.lastStep = stepIdx; noiseBurst(0.035, 0.018, 480); }
    if(Math.random()<0.10) parts.push({x:P.x+rand(-6,6),y:P.y+12,vx:0,vy:-0.2,life:16,max:16,col:'dust',sz:rand(2,4),grav:0,type:'dust'});
  }
  /* prop collision */
  if(CUR.kind==='world'){
    for(var ci=0;ci<PROPS.length;ci++){ var cp = PROPS[ci];
      var cd = dist(P.x,P.y,cp.x,cp.y);
      if(cd < cp.r + P.r - 2 && cd>0){ var ca = angTo(cp.x,cp.y,P.x,P.y); P.x = cp.x + Math.cos(ca)*(cp.r+P.r-2); P.y = cp.y + Math.sin(ca)*(cp.r+P.r-2); }
    }
  }
  P.x = clamp(P.x, CUR.bounds.x+P.r, CUR.bounds.x+CUR.bounds.w-P.r);
  P.y = clamp(P.y, CUR.bounds.y+P.r, CUR.bounds.y+CUR.bounds.h-P.r);

  /* --- timers --- */
  if(P.atkT>0){ P.atkT -= dt;
    if(P.atkKind==='heavy'){ if(P.heavyWindup>0){ P.heavyWindup -= dt; if(P.heavyWindup<=0) playerHitTest(); } }
    else if(!P.atkHitDone && P.atkT < P.atkDur*0.62) playerHitTest();
    if(P.atkT<=0) P.atkKind = null;
  }
  if(P.hurtT>0) P.hurtT -= dt;
  if(P.drinkT>0){ P.drinkT -= dt;
    if(P.drinkT<=0 && !P.dead){
      var heal = Math.round(P.maxhp*0.45*(hasCharm('sump')?1.2:1));
      P.hp = Math.min(P.maxhp, P.hp + heal);
      floatText(P.x,P.y-30,'+'+heal,'#7fae54',false); updateHUD();
    }
  }
  if(G.comboT>0){ G.comboT -= dt; if(G.comboT<=0){ G.combo = 0; updateComboHUD(); } }
  if(P.stamDelay>0) P.stamDelay -= dt;
  else P.stam = Math.min(P.maxstam, P.stam + dt*30*(hasCharm('boiler')?1.25:1));

  /* --- foes --- */
  var activeBoss = null;
  if(CUR.kind==='world')
  for(var ei=0; ei<enemies.length; ei++){ var e = enemies[ei];
    if(e.fieldBoss){
      if(e.dead) continue;
      var fb = e.boss;
      if(fb.state!=='dormant' && fb.dying<=0){ activeBoss = fb; }
      if(dist(P.x,P.y,fb.x,fb.y) < 700 || fb.state!=='dormant'){
        if(B!==fb && fb.state!=='dormant' && fb.dying<=0){ B = fb; showBossBar(); }
        if(B===fb) bossUpdate(fb, dt);
        e.x = fb.x; e.y = fb.y;
      }
    } else {
      if(dist(P.x,P.y,e.x,e.y) < 760) enemyThink(e, dt);
    }
  }
  if(CUR.kind==='arena' && B) bossUpdate(B, dt);
  if(B && B.fieldKey && B.dying<=0 && dist(P.x,P.y,B.x,B.y)>760 && B.state!=='dormant'){ /* keep bar */ }
  if(B && !B.fieldKey && CUR.kind==='world'){ B = null; }
  if(B && B.fieldKey){
    var holder = null;
    for(var hi=0;hi<enemies.length;hi++) if(enemies[hi].fieldBoss && enemies[hi].boss===B) holder = enemies[hi];
    if(holder && holder.dead){ B = null; document.getElementById('boss-wrap').style.display='none'; }
  }

  /* --- projectiles --- */
  for(var i=projs.length-1;i>=0;i--){ var pr = projs[i];
    pr.x += pr.vx; pr.y += pr.vy; pr.life--;
    if(pr.life<=0 || pr.x<CUR.bounds.x-30||pr.x>CUR.bounds.x+CUR.bounds.w+30||pr.y<CUR.bounds.y-30||pr.y>CUR.bounds.y+CUR.bounds.h+30){ projs.splice(i,1); continue; }
    if(!P.dead && dist(pr.x,pr.y,P.x,P.y) < pr.r + P.r - 2){
      if(P.rollT<=0.14) hurtPlayer(18*bossScale(), pr.vx*3, pr.vy*3);
      projs.splice(i,1);
    }
  }
  /* --- rings --- */
  for(var j=rings.length-1;j>=0;j--){ var rg = rings[j];
    rg.r += rg.spd*dt;
    if(!rg.hit && !P.dead && P.rollT<=0.14 && Math.abs(dist(P.x,P.y,rg.x,rg.y)-rg.r) < 15){ rg.hit = true; hurtPlayer(24*bossScale(),0,0); }
    if(rg.r>rg.max) rings.splice(j,1);
  }
  /* --- scrap pile --- */
  if(G.pile && !P.dead){
    var inPilePlace = (CUR.kind==='world' && G.pile.where==='world') || (CUR.kind==='arena' && G.pile.where==='arena' && G.pile.idx===G.bossIdx);
    if(inPilePlace && dist(P.x,P.y,G.pile.x,G.pile.y) < 32){
      var got = G.pile.amt; G.pile = null; G.scrap += got;
      floatText(P.x,P.y-36, '+'+got+' SCRAP RECLAIMED', '#8fd0ff', true);
      SFX.level(); sparks(P.x,P.y,14,'#8fd0ff',2.6); updateHUD();
    }
  }
  /* --- region splash & ambience --- */
  if(CUR.kind==='world'){
    if(Math.random()<0.35){
      parts.push({ x: G.cam.x + rand(-20, W+20), y: G.cam.y + rand(-10, H+10),
        vx: rand(-0.22,0.1), vy: rand(-0.34,-0.1), life: rand(70,150), max:150,
        col:'#ff9a3c', sz: rand(1.2,2.4), grav:-0.001, type:'ember' });
      if(parts.length>420) parts.splice(0, parts.length-420);
    }
    var rg2 = regionAt(P.x,P.y);
    if(rg2 !== G.region){
      var first = !G.region;
      G.region = rg2;
      if(!first){
        document.getElementById('region-name').textContent = rg2.name;
        var rs = document.getElementById('region-splash');
        rs.classList.remove('show'); void rs.offsetWidth; rs.classList.add('show');
      }
    }
    /* camera */
    G.cam.x = clamp(P.x - W/2, 0, Math.max(0, WORLD_W - W));
    G.cam.y = clamp(P.y - H/2, 0, Math.max(0, WORLD_H - H));
    updateInteract();
  } else {
    G.cam.x = 0; G.cam.y = 0;
  }
  stepFx(dt);
  if(Math.random()<0.3) updateHUDStam();
}
function bossUpdate(b, dt){
  if(b.dying>0){
    b.dying -= dt; b.animPh += dt*2;
    if(Math.random()<0.4) sparks(b.x+rand(-b.r,b.r), b.y+rand(-b.r,b.r), 3, '#ff9a3c', 2.6);
    if(Math.random()<0.3) smoke(b.x, b.y-10, 1, true);
    if(b.dying<=0) bossFelled(b);
    return;
  }
  var savedB = B; B = b;
  bossThink(dt);
  B = savedB === b ? b : savedB;
  b.animPh += dt*(b.state==='chase'?3:1.4);
  b.x = clamp(b.x, CUR.bounds.x+b.r*0.6, CUR.bounds.x+CUR.bounds.w-b.r*0.6);
  b.y = clamp(b.y, CUR.bounds.y+b.r*0.6, CUR.bounds.y+CUR.bounds.h-b.r*0.6);
  if(B===b) updateBossBarOnly();
}
function stepFx(dt){
  for(var i=parts.length-1;i>=0;i--){ var p=parts[i];
    p.x+=p.vx; p.y+=p.vy; p.vy += (p.grav||0); p.life--;
    if(p.life<=0) parts.splice(i,1);
  }
  for(var j=floats.length-1;j>=0;j--){ var f=floats[j]; f.y += f.vy; f.life--; if(f.life<=0) floats.splice(j,1); }
  G.shake = Math.max(0, G.shake - dt*26);
}
function bossFelled(b){
  var d = b.def;
  if(G.trialActive){ trialFelled(b); return; }
  var reward = Math.round(d.reward*bossScale());
  var dc = todaysContract();
  var contractHit = !dc.done && dc.target === d.name;
  if(contractHit){ dc.done = true; reward += 600; }
  var contractNote = contractHit ? ' · Daily contract complete (+600)' : '';
  G.scrap += reward;
  oilSplat(b.x,b.y,16); smoke(b.x,b.y,20,true); sparks(b.x,b.y,30,'#f0cd55',4.4);
  SFX.felled(); shake(12);
  document.getElementById('boss-wrap').style.display = 'none';
  if(b.fieldKey){
    G.fieldFelled[b.fieldKey] = true; G.fieldKills++;
    RECORD.wins++; RECORD.beaten[d.name] = (RECORD.beaten[d.name]||0)+1;
    for(var i=0;i<enemies.length;i++) if(enemies[i].fieldBoss && enemies[i].boss===b) enemies[i].dead = true;
    var ch = charmById(d.charm);
    if(ch){ P.charmsOwned[ch.id] = true;
      document.getElementById('felled-big').textContent = 'GREAT MACHINE FELLED';
      document.getElementById('felled-sub').textContent = '+'+reward+' scrap · Charm won: '+ch.name+contractNote;
    }
    if(B===b) B = null;
    showBanner('banner-felled');
    recalcStats(true);
  } else {
    G.kills++;
    RECORD.wins++; RECORD.beaten[d.name] = (RECORD.beaten[d.name]||0)+1;
    G.felledFlags[G.bossIdx] = true;
    if(G.pile && G.pile.where==='arena') G.pile = null;
    document.getElementById('felled-big').textContent = 'GREAT MACHINE FELLED';
    document.getElementById('felled-sub').textContent = '+'+reward+' scrap · '+d.name+' returns to the earth'+contractNote;
    if(B===b) B = null;
    G.mode = 'felled';
    showBanner('banner-felled');
    var wasFinal = (G.bossIdx===4);
    setTimeout(function(){ if(wasFinal){ showEnd(); } else { exitArena(); } }, 2600);
  }
  updateHUD(); updateObjective(); saveGame();
}
function exitArena(){
  CUR = { kind:'world', bounds:{ x:30, y:30, w:WORLD_W-60, h:WORLD_H-60 } };
  P.x = G.arenaReturn.x; P.y = G.arenaReturn.y;
  recalcStats(false); P.hp = P.maxhp; P.stam = P.maxstam; P.flasks = P.maxFlasks;
  spawnEnemies();
  G.mode = 'world';
  document.getElementById('hud').classList.add('on');
  document.getElementById('stage').classList.add('in-fight');
  updateHUD(); updateObjective();
}

/* ---------------- Flow / screens ---------------- */
function showBanner(id){
  var el = document.getElementById(id);
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
}
function hideScreens(){
  ['title-screen','rest','end-screen','pause-screen','record-screen'].forEach(function(id){
    document.getElementById(id).classList.remove('on'); });
}
function showBossBar(){
  if(!B) return;
  document.getElementById('boss-wrap').style.display = 'block';
  document.getElementById('boss-name').textContent = B.def.name + ' — ' + B.def.title;
  updateBossBarOnly();
}
function updateBossBarOnly(){
  if(!B) return;
  document.getElementById('boss-fill').style.transform = 'scaleX('+clamp(B.hp/B.maxhp,0,1)+')';
  document.getElementById('boss-poise-fill').style.transform = 'scaleX('+clamp(B.poise/B.maxPoise,0,1)+')';
}
function updateObjective(){
  var el = document.getElementById('objective');
  if(G.kills>=5){ el.textContent = 'THE RING IS WHOLE'; return; }
  var next = BOSSES[G.kills] ? BOSSES[G.kills].name : '';
  el.textContent = 'TYRANTS ' + G.fieldKills + ' / 4 · LEGENDS ' + G.kills + ' / 5' + (next ? ' · NEXT: ' + next.toUpperCase() : '');
}
function startFight(idx){
  ac();
  G.trialActive = false;
  G.bossIdx = idx;
  var gate = GATES[idx];
  G.arenaReturn = { x: gate.x, y: gate.y + 105 };
  recalcStats(false); P.hp=P.maxhp; P.stam=P.maxstam; P.flasks=P.maxFlasks; P.dead=false;
  CUR = { kind:'arena', bounds:{ x:ARENA.x, y:ARENA.y, w:ARENA.w, h:ARENA.h } };
  P.x = W/2; P.y = H-130; P.face = -Math.PI/2; P.atkT=0; P.rollT=0; P.drinkT=0; P.hurtT=0;
  parts=[]; decals=[];
  spawnBoss(idx);
  hideScreens();
  document.getElementById('stage').classList.add('in-fight');
  document.getElementById('hud').classList.add('on');
  showBossBar();
  G.mode = 'arena-intro';
  document.getElementById('intro-name').textContent = B.def.name;
  document.getElementById('intro-title').textContent = B.def.title;
  showBanner('banner-intro');
  SFX.whistle();
  setTimeout(function(){ if(G.mode==='arena-intro'){ G.mode='arena'; B.t = 0.6; } }, 2100);
  updateHUD(); saveGame();
}
function showEnd(){
  G.mode = 'end';
  document.getElementById('stage').classList.remove('in-fight');
  document.getElementById('hud').classList.remove('on');
  hideScreens(); document.getElementById('end-screen').classList.add('on');
  var mins = Math.floor(G.elapsed/60), secs = Math.floor(G.elapsed%60);
  document.getElementById('end-stats').textContent =
    'All five legends and '+G.fieldKills+' field tyrants felled · '+G.deaths+' deaths (diagnostics) · '+mins+'m '+(secs<10?'0':'')+secs+'s · Bearer level '+totalLevel();
}
function togglePause(){
  if(G.mode==='world'||G.mode==='arena'){ G.pausedFrom = G.mode; G.mode='pause'; document.getElementById('pause-screen').classList.add('on'); }
  else if(G.mode==='pause'){ G.mode = G.pausedFrom||'world'; document.getElementById('pause-screen').classList.remove('on'); }
}
function toggleSound(){
  soundOn = !soundOn;
  MUSIC.setOn(soundOn);
  document.getElementById('btn-sound').textContent = 'Sound: '+(soundOn?'On':'Off');
  if(soundOn) SFX.level();
}

/* ---------------- Rest menu ---------------- */
function openRest(site){
  G.mode = 'rest';
  G.lastSite = site.id; G.discovered[site.id] = true;
  B = null; document.getElementById('boss-wrap').style.display = 'none';
  recalcStats(false); P.hp = P.maxhp; P.stam = P.maxstam; P.flasks = P.maxFlasks;
  spawnEnemies();
  SFX.rest();
  document.getElementById('rest-title').textContent = site.name.toUpperCase();
  hideScreens(); document.getElementById('rest').classList.add('on');
  document.getElementById('hud').classList.remove('on');
  document.getElementById('stage').classList.remove('in-fight');
  renderRest();
}
function closeRest(){
  document.getElementById('rest').classList.remove('on');
  G.mode = 'world';
  document.getElementById('hud').classList.add('on');
  document.getElementById('stage').classList.add('in-fight');
  updateHUD(); updateObjective();
}
function renderRest(){
  document.getElementById('bench-scrap').textContent = G.scrap;
  document.getElementById('stat-level').textContent = totalLevel();
  document.getElementById('stat-flasks').textContent = P.maxFlasks;
  document.getElementById('daily-rest').textContent = dailyText();
  todaysTrial();
  var tb = document.getElementById('btn-trial-rest');
  if(tb) tb.textContent = TRIAL.done ? 'Daily Trial ✓ Done (Practice)' : 'Daily Trial · +750 Scrap';
  var rows = [
    {k:'vig', nm:'Vigor', ds:'Health — survive one more mistake'},
    {k:'end', nm:'Endurance', ds:'Stamina — swing, roll and run more'},
    {k:'str', nm:'Strength', ds:'Damage — every swing lands harder'},
    {k:'dex', nm:'Dexterity', ds:'Speed and critical chance'}
  ];
  var html = '';
  rows.forEach(function(r){
    var cost = levelCost(r.k);
    html += '<div class="stat-line"><span class="nm">'+r.nm+'<span class="ds">'+r.ds+' · next: '+cost+' scrap</span></span>'+
      '<span class="vl">'+P[r.k]+'</span>'+
      '<button class="btn lvl-btn" data-stat="'+r.k+'" '+(G.scrap<cost?'disabled':'')+'>Level +</button></div>';
  });
  document.getElementById('stat-rows').innerHTML = html;
  var btns = document.querySelectorAll('#stat-rows .lvl-btn');
  for(var i=0;i<btns.length;i++){ btns[i].addEventListener('click', function(){
    var s = this.getAttribute('data-stat'); var c = levelCost(s);
    if(G.scrap < c) return;
    G.scrap -= c; P[s]++; recalcStats(true); P.hp = P.maxhp; SFX.level(); renderRest(); updateHUD();
  });}
  /* weapons */
  var wh = '';
  WEAPONS.forEach(function(w){
    var owned = P.weapons[w.id]!==undefined;
    var lv = owned ? P.weapons[w.id] : 0;
    var equipped = P.equipped===w.id;
    var upCost = (owned && equipped) ? upgradeCost() : -2;
    wh += '<div class="item-row"><div class="i-main"><div class="i-name">'+w.name+(owned?' +'+lv:'')+(equipped?'<span class="tag">EQUIPPED</span>':'')+'</div>'+
      '<div class="i-desc">'+w.desc+' · DMG ×'+w.dmg.toFixed(2)+' · SPD ×'+w.spd.toFixed(2)+' · POISE ×'+w.poise.toFixed(1)+'</div></div>';
    if(!owned) wh += '<button class="btn small" data-buy="'+w.id+'" '+(G.scrap<w.cost?'disabled':'')+'>Buy '+w.cost+'</button>';
    else if(!equipped) wh += '<button class="btn small" data-equip="'+w.id+'">Equip</button>';
    else if(upCost===-1) wh += '<span style="color:var(--dim);font-size:12.5px">MAX +5</span>';
    else wh += '<button class="btn small" data-upgrade="1" '+(G.scrap<upCost?'disabled':'')+'>Forge +1 · '+upCost+'</button>';
    wh += '</div>';
  });
  document.getElementById('weapon-list').innerHTML = wh;
  var buys = document.querySelectorAll('#weapon-list [data-buy]');
  for(var b2=0;b2<buys.length;b2++) buys[b2].addEventListener('click', function(){
    var w = weaponById(this.getAttribute('data-buy'));
    if(G.scrap < w.cost) return;
    G.scrap -= w.cost; P.weapons[w.id] = 0; P.equipped = w.id; SFX.level(); renderRest(); updateHUD();
  });
  var eqs = document.querySelectorAll('#weapon-list [data-equip]');
  for(var e2=0;e2<eqs.length;e2++) eqs[e2].addEventListener('click', function(){
    P.equipped = this.getAttribute('data-equip'); SFX.pickup(); renderRest(); updateHUD();
  });
  var ups = document.querySelectorAll('#weapon-list [data-upgrade]');
  for(var u2=0;u2<ups.length;u2++) ups[u2].addEventListener('click', function(){
    var c = upgradeCost(); if(c<0 || G.scrap<c) return;
    G.scrap -= c; P.weapons[P.equipped]++; SFX.crit(); renderRest(); updateHUD();
  });
  /* charms */
  var ch2 = '';
  CHARMS.forEach(function(c){
    var ownedC = !!P.charmsOwned[c.id];
    var eqC = P.charmsEquipped.indexOf(c.id)>=0;
    ch2 += '<div class="item-row"><div class="i-main"><div class="i-name">'+c.name+(eqC?'<span class="tag">WORN</span>':'')+'</div>'+
      '<div class="i-desc">'+(ownedC ? c.desc : 'Won from '+c.from+' — not yet claimed.')+'</div></div>';
    if(ownedC) ch2 += '<button class="btn small" data-charm="'+c.id+'">'+(eqC?'Remove':'Wear')+'</button>';
    ch2 += '</div>';
  });
  ch2 += '<div style="color:var(--dim);font-size:12.5px;margin-top:4px">Two charm slots. Field tyrants carry them.</div>';
  document.getElementById('charm-list').innerHTML = ch2;
  var chb = document.querySelectorAll('#charm-list [data-charm]');
  for(var c2=0;c2<chb.length;c2++) chb[c2].addEventListener('click', function(){
    var id = this.getAttribute('data-charm');
    var ix = P.charmsEquipped.indexOf(id);
    if(ix>=0) P.charmsEquipped.splice(ix,1);
    else { if(P.charmsEquipped.length>=2) P.charmsEquipped.shift(); P.charmsEquipped.push(id); }
    recalcStats(true); SFX.pickup(); renderRest(); updateHUD();
  });
  /* travel */
  var th = '';
  SITES.forEach(function(s){
    if(!G.discovered[s.id]) return;
    var here = G.lastSite===s.id;
    th += '<button class="btn travel-btn" data-travel="'+s.id+'" '+(here?'disabled':'')+'>'+s.name+
      '<span class="t-sub">'+s.region+(here?' · you are here':'')+'</span></button>';
  });
  document.getElementById('travel-list').innerHTML = th;
  var tvs = document.querySelectorAll('#travel-list [data-travel]');
  for(var t2=0;t2<tvs.length;t2++) tvs[t2].addEventListener('click', function(){
    var s = SITES.filter(function(x){ return x.id===this.getAttribute('data-travel'); }.bind(this))[0];
    if(!s) return;
    G.lastSite = s.id; P.x = s.x; P.y = s.y + 46; G.region = null;
    SFX.rest(); closeRest();
  });
  var mins = Math.floor(G.elapsed/60), secs = Math.floor(G.elapsed%60);
  document.getElementById('run-stats').textContent =
    'Legends felled: '+G.kills+'/5 · Field tyrants: '+G.fieldKills+'/4 · Deaths: '+G.deaths+' · Time: '+mins+'m '+(secs<10?'0':'')+secs+'s'+(G.ngPlus>0?' · New Game +'+G.ngPlus:'');
  saveGame();
}

/* ---------------- HUD ---------------- */
function updateHUD(){
  if(!P) return;
  document.getElementById('hp-fill').style.transform = 'scaleX('+clamp(P.hp/P.maxhp,0,1)+')';
  document.getElementById('hp-ghost').style.transform = 'scaleX('+clamp(P.hp/P.maxhp,0,1)+')';
  document.querySelector('.bar.hp').classList.toggle('low', P.hp/P.maxhp < 0.28 && P.hp>0);
  updateHUDStam();
  document.getElementById('scrap-count').textContent = G.scrap;
  var w = curWeapon();
  document.getElementById('wpn-name').textContent = w.name + ' +' + (P.weapons[w.id]||0);
  var fp = '';
  for(var i=0;i<P.maxFlasks;i++) fp += '<span class="pip'+(i<P.flasks?'':' empty')+'"></span>';
  document.getElementById('flask-pips').innerHTML = fp;
  if(B) updateBossBarOnly();
}
function updateHUDStam(){
  if(!P) return;
  document.getElementById('stam-fill').style.transform = 'scaleX('+clamp(P.stam/P.maxstam,0,1)+')';
  if(B) document.getElementById('boss-poise-fill').style.transform = 'scaleX('+clamp(B.poise/B.maxPoise,0,1)+')';
}

/* ---------------- Drawing ---------------- */
function draw(){
  ctx.save();
  ctx.clearRect(0,0,W,H);
  var shx = G.shake? rand(-G.shake,G.shake)*0.5 : 0, shy = G.shake? rand(-G.shake,G.shake)*0.5 : 0;
  ctx.translate(shx, shy);
  if(CUR.kind==='arena'){ drawArenaFloor(); }
  else { drawWorldBase(); }
  ctx.save();
  ctx.translate(-G.cam.x, -G.cam.y);
  if(CUR.kind==='world'){ drawWorldEntities(); }
  else {
    drawPile();
    drawTelegraphs();
    drawRings();
    if(B) B.def.draw(B);
    if(P && G.mode!=='title') drawPlayer();
  }
  drawProjectiles();
  drawParticles();
  drawFloats();
  ctx.restore();
  /* vignette */
  var vg = ctx.createRadialGradient(W/2,H/2,H*0.36,W/2,H/2,H*0.78);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg; ctx.fillRect(0,0,W,H);
  if(CUR.kind==='world' && P && G.mode!=='title') drawMinimap();
  ctx.restore();
}
function drawPile(){
  if(!G.pile) return;
  var inPlace = (CUR.kind==='world' && G.pile.where==='world') || (CUR.kind==='arena' && G.pile.where==='arena' && G.pile.idx===G.bossIdx);
  if(!inPlace) return;
  var px = G.pile.x, py = G.pile.y, pulse = 0.6+0.4*Math.sin(performance.now()/280);
  ctx.save(); ctx.globalAlpha = pulse;
  ctx.fillStyle = '#8fd0ff'; ctx.shadowColor = '#8fd0ff'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.arc(px,py,9,0,7); ctx.fill();
  ctx.fillStyle = '#dff3ff'; ctx.beginPath(); ctx.arc(px,py,4,0,7); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(200,235,255,.85)'; ctx.font = '12px "Alegreya Sans"'; ctx.textAlign='center';
  ctx.fillText(G.pile.amt+' scrap', px, py-16);
}
function drawTelegraphs(){
  if(!B || B.state!=='windup') return;
  if(B.atk==='slam'){
    ctx.save(); ctx.strokeStyle='rgba(255,70,60,.85)'; ctx.fillStyle='rgba(255,70,60,.13)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(B.slamX,B.slamY,92,0,7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(B.slamX,B.slamY,Math.max(4,92*(1-B.t/0.8)),0,7); ctx.stroke(); ctx.restore();
  }
  if(B.atk==='charge'){
    ctx.save(); ctx.strokeStyle='rgba(255,70,60,.5)'; ctx.setLineDash([10,8]); ctx.lineWidth=B.r*1.5;
    ctx.beginPath(); ctx.moveTo(B.x,B.y);
    ctx.lineTo(B.x+Math.cos(B.chargeAng)*760, B.y+Math.sin(B.chargeAng)*760); ctx.stroke(); ctx.restore();
  }
  if(B.atk==='shock'){
    ctx.save(); ctx.strokeStyle='rgba(255,150,60,.55)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(B.x,B.y, 70 + Math.max(0,(0.85-B.t))*120, 0, 7); ctx.stroke(); ctx.restore();
  }
}
function drawRings(){
  rings.forEach(function(rg){
    ctx.save(); ctx.strokeStyle='rgba(255,190,90,'+clamp(1-rg.r/rg.max,0,1)+')'; ctx.lineWidth=13;
    ctx.beginPath(); ctx.arc(rg.x,rg.y,rg.r,0,7); ctx.stroke(); ctx.restore();
  });
}
function drawProjectiles(){
  projs.forEach(function(pr){
    ctx.save(); ctx.fillStyle=pr.col; ctx.shadowColor=pr.col; ctx.shadowBlur=10;
    ctx.beginPath(); ctx.arc(pr.x,pr.y,pr.r,0,7); ctx.fill(); ctx.restore();
  });
}
function drawParticles(){
  parts.forEach(function(p){
    var a = clamp(p.life/p.max,0,1);
    if(p.type==='smoke'){ ctx.fillStyle='rgba(90,84,74,'+(a*0.35)+')'; ctx.beginPath(); ctx.arc(p.x,p.y,p.sz*(1.6-a*0.6),0,7); ctx.fill(); }
    else if(p.type==='ember'){ ctx.save(); ctx.globalAlpha = a*(0.5+0.4*Math.sin(performance.now()/130 + p.x)); ctx.fillStyle=p.col; ctx.shadowColor='#ff7a2a'; ctx.shadowBlur=7; ctx.beginPath(); ctx.arc(p.x,p.y,p.sz,0,7); ctx.fill(); ctx.restore(); }
    else if(p.type==='dust'){ ctx.fillStyle='rgba(160,140,100,'+(a*0.3)+')'; ctx.beginPath(); ctx.arc(p.x,p.y,p.sz,0,7); ctx.fill(); }
    else { ctx.globalAlpha=a; ctx.fillStyle=p.col; ctx.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz); ctx.globalAlpha=1; }
  });
}
function drawFloats(){
  ctx.textAlign='center';
  floats.forEach(function(f){
    ctx.save(); ctx.globalAlpha = clamp(f.life/30,0,1);
    ctx.font = (f.big?'700 21px':'700 15px')+' Cinzel, serif'; ctx.fillStyle=f.col;
    ctx.shadowColor='#000'; ctx.shadowBlur=4;
    ctx.fillText(f.txt, f.x, f.y); ctx.restore();
  });
}
function shadow(x,y,r){ ctx.fillStyle='rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x,y+r*0.75,r,r*0.36,0,0,7); ctx.fill(); }

/* ---------- Arena floor ---------- */
var arenaProps = [];
(function(){ for(var i=0;i<26;i++) arenaProps.push({x:rand(ARENA.x+20,ARENA.x+ARENA.w-20), y:rand(ARENA.y+20,ARENA.y+ARENA.h-20), r:rand(3,9), a:rand(0.05,0.14)}); })();
function drawArenaFloor(){
  ctx.fillStyle = '#0a0806'; ctx.fillRect(0,0,W,H);
  var g = ctx.createLinearGradient(0,ARENA.y,0,ARENA.y+ARENA.h);
  g.addColorStop(0,'#2b2417'); g.addColorStop(0.5,'#33291a'); g.addColorStop(1,'#28200f');
  ctx.fillStyle = g; ctx.fillRect(ARENA.x,ARENA.y,ARENA.w,ARENA.h);
  ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 2;
  for(var x=ARENA.x+106; x<ARENA.x+ARENA.w; x+=106){ ctx.beginPath(); ctx.moveTo(x,ARENA.y); ctx.lineTo(x,ARENA.y+ARENA.h); ctx.stroke(); }
  for(var y=ARENA.y+98; y<ARENA.y+ARENA.h; y+=98){ ctx.beginPath(); ctx.moveTo(ARENA.x,y); ctx.lineTo(ARENA.x+ARENA.w,y); ctx.stroke(); }
  arenaProps.forEach(function(p){ ctx.fillStyle='rgba(0,0,0,'+p.a+')'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill(); });
  decals.forEach(function(d){ if(d.x<W && d.y<H){ ctx.fillStyle='rgba(8,8,8,'+d.a+')'; ctx.beginPath(); ctx.ellipse(d.x,d.y,d.r,d.r*0.6,0,0,7); ctx.fill(); } });
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3; ctx.globalAlpha = 0.5;
  ctx.strokeRect(ARENA.x,ARENA.y,ARENA.w,ARENA.h); ctx.globalAlpha = 1;
  var fog = ctx.createLinearGradient(0,ARENA.y-26,0,ARENA.y+16);
  fog.addColorStop(0,'rgba(210,220,235,0)'); fog.addColorStop(1,'rgba(210,220,235,.30)');
  ctx.fillStyle = fog; ctx.fillRect(ARENA.x, ARENA.y-26, ARENA.w, 42);
}

/* ---------- World rendering ---------- */
function drawWorldBase(){
  ctx.fillStyle = '#070604'; ctx.fillRect(0,0,W,H);
  ctx.save(); ctx.translate(-G.cam.x, -G.cam.y);
  var vx0 = G.cam.x-40, vy0 = G.cam.y-40, vx1 = G.cam.x+W+40, vy1 = G.cam.y+H+40;
  REGIONS.forEach(function(r){
    if(r.x>vx1||r.y>vy1||r.x+r.w<vx0||r.y+r.h<vy0) return;
    ctx.fillStyle = r.col; ctx.fillRect(r.x,r.y,r.w,r.h);
    ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 2;
    for(var x=r.x+130; x<r.x+r.w; x+=130){ ctx.beginPath(); ctx.moveTo(x,r.y); ctx.lineTo(x,r.y+r.h); ctx.stroke(); }
    for(var y=r.y+130; y<r.y+r.h; y+=130){ ctx.beginPath(); ctx.moveTo(r.x,y); ctx.lineTo(r.x+r.w,y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(201,162,39,.28)'; ctx.lineWidth = 3; ctx.strokeRect(r.x+2,r.y+2,r.w-4,r.h-4);
  });
  /* rail tracks */
  ctx.strokeStyle = '#3d3a44'; ctx.lineWidth = 5;
  [210,430,650].forEach(function(ty){
    ctx.beginPath(); ctx.moveTo(1200,ty-14); ctx.lineTo(3400,ty-14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1200,ty+14); ctx.lineTo(3400,ty+14); ctx.stroke();
    ctx.strokeStyle = '#241d16'; ctx.lineWidth = 4;
    for(var tx=1220; tx<3400; tx+=44){ ctx.beginPath(); ctx.moveTo(tx,ty-20); ctx.lineTo(tx,ty+20); ctx.stroke(); }
    ctx.strokeStyle = '#3d3a44'; ctx.lineWidth = 5;
  });
  /* foundry lava cracks */
  ctx.strokeStyle = 'rgba(255,110,30,.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(2300,1100); ctx.lineTo(2500,1350); ctx.lineTo(2480,1650); ctx.lineTo(2700,1900); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(3250,1000); ctx.lineTo(3050,1300); ctx.lineTo(3120,1700); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2350,2350); ctx.lineTo(2650,2250); ctx.lineTo(2900,2400); ctx.stroke();
  /* oil pools */
  POOLS.forEach(function(pl){
    ctx.fillStyle = pl.deep ? 'rgba(5,5,8,.92)' : 'rgba(10,10,12,.75)';
    ctx.beginPath(); ctx.ellipse(pl.x,pl.y,pl.r,pl.r*0.72,0,0,7); ctx.fill();
    ctx.strokeStyle = pl.deep ? 'rgba(140,60,60,.5)' : 'rgba(120,120,130,.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(pl.x,pl.y,pl.r,pl.r*0.72,0,0,7); ctx.stroke();
    ctx.fillStyle = 'rgba(200,220,255,.10)';
    ctx.beginPath(); ctx.ellipse(pl.x-pl.r*0.3,pl.y-pl.r*0.2,pl.r*0.34,pl.r*0.14,-0.4,0,7); ctx.fill();
  });
  /* oil decals */
  decals.forEach(function(d){ ctx.fillStyle='rgba(8,8,8,'+d.a+')'; ctx.beginPath(); ctx.ellipse(d.x,d.y,d.r,d.r*0.6,0,0,7); ctx.fill(); });
  /* props */
  PROPS.forEach(function(pr){
    if(pr.x<vx0||pr.y<vy0||pr.x>vx1||pr.y>vy1) return;
    drawProp(pr);
  });
  /* sites */
  SITES.forEach(function(s){ drawSite(s); });
  /* fog gates */
  GATES.forEach(function(gt, i){ drawGate(gt, i); });
  ctx.restore();
}
function drawProp(pr){
  shadow(pr.x, pr.y, pr.r);
  ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.rot);
  if(pr.kind==='crate'){ ctx.fillStyle='#5a4622'; ctx.fillRect(-pr.r,-pr.r*0.8,pr.r*2,pr.r*1.6);
    ctx.strokeStyle='#33270f'; ctx.lineWidth=3; ctx.strokeRect(-pr.r,-pr.r*0.8,pr.r*2,pr.r*1.6);
    ctx.beginPath(); ctx.moveTo(-pr.r,-pr.r*0.8); ctx.lineTo(pr.r,pr.r*0.8); ctx.moveTo(pr.r,-pr.r*0.8); ctx.lineTo(-pr.r,pr.r*0.8); ctx.stroke(); }
  else if(pr.kind==='barrel'){ ctx.fillStyle='#6e3a1c'; ctx.beginPath(); ctx.arc(0,0,pr.r*0.8,0,7); ctx.fill();
    ctx.strokeStyle='#3d2010'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,0,pr.r*0.55,0,7); ctx.stroke();
    ctx.fillStyle='#ffb84d'; ctx.font='700 11px Cinzel'; ctx.textAlign='center'; ctx.fillText('OIL',0,4); }
  else if(pr.kind==='wreck'){ ctx.fillStyle='#3a3f47'; ctx.fillRect(-pr.r,-pr.r*0.55,pr.r*2,pr.r*1.1);
    ctx.fillStyle='#24282e'; ctx.fillRect(-pr.r*0.4,-pr.r*0.9,pr.r*0.9,pr.r*0.5);
    ctx.fillStyle='#0c0c0e'; ctx.beginPath(); ctx.arc(-pr.r*0.6,pr.r*0.5,pr.r*0.28,0,7); ctx.arc(pr.r*0.6,pr.r*0.5,pr.r*0.28,0,7); ctx.fill(); }
  else if(pr.kind==='rock'){ ctx.fillStyle='#4c463c'; ctx.beginPath();
    ctx.moveTo(-pr.r,pr.r*0.6); ctx.lineTo(-pr.r*0.4,-pr.r*0.7); ctx.lineTo(pr.r*0.5,-pr.r*0.4); ctx.lineTo(pr.r,pr.r*0.5); ctx.closePath(); ctx.fill(); }
  else if(pr.kind==='anvil'){ ctx.fillStyle='#2e3238'; ctx.fillRect(-pr.r*0.9,-pr.r*0.25,pr.r*1.8,pr.r*0.4);
    ctx.fillRect(-pr.r*0.3,pr.r*0.15,pr.r*0.6,pr.r*0.5); ctx.fillRect(-pr.r*0.5,pr.r*0.6,pr.r,pr.r*0.25); }
  else { ctx.fillStyle='#54492f'; ctx.fillRect(-pr.r*0.4,-pr.r,pr.r*0.8,pr.r*2);
    ctx.fillStyle='#c9a227'; ctx.fillRect(-pr.r*0.4,-pr.r,pr.r*0.8,4); }
  ctx.restore();
}
function drawSite(s){
  var pulse = 0.55+0.3*Math.sin(performance.now()/420);
  var gl = ctx.createRadialGradient(s.x,s.y,4,s.x,s.y,74);
  gl.addColorStop(0,'rgba(240,205,85,'+(0.35*pulse+0.15)+')'); gl.addColorStop(1,'rgba(240,205,85,0)');
  ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(s.x,s.y,74,0,7); ctx.fill();
  shadow(s.x, s.y, 22);
  /* workbench */
  ctx.fillStyle = '#4a3418'; ctx.fillRect(s.x-24, s.y-10, 48, 18);
  ctx.fillStyle = '#6b4c22'; ctx.fillRect(s.x-24, s.y-14, 48, 6);
  ctx.fillStyle = '#2c1e0c'; ctx.fillRect(s.x-20, s.y+8, 7, 10); ctx.fillRect(s.x+13, s.y+8, 7, 10);
  /* lantern on top */
  ctx.fillStyle = '#171106'; ctx.fillRect(s.x-3, s.y-30, 6, 14);
  ctx.fillStyle = 'rgba(255,196,64,'+pulse+')'; ctx.shadowColor='#ffc440'; ctx.shadowBlur=14;
  ctx.beginPath(); ctx.arc(s.x, s.y-34, 5.5, 0, 7); ctx.fill(); ctx.shadowBlur=0;
  /* tools on bench */
  ctx.strokeStyle = '#b9c0c7'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(s.x-16, s.y-12); ctx.lineTo(s.x-6, s.y-12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(s.x+8, s.y-12); ctx.lineTo(s.x+17, s.y-12); ctx.stroke();
  if(G.discovered[s.id]){
    ctx.fillStyle = 'rgba(233,222,195,.8)'; ctx.font = '11.5px "Alegreya Sans"'; ctx.textAlign='center';
    ctx.fillText(s.name, s.x, s.y+34);
  }
}
function drawGate(gt, i){
  var unlocked = gateUnlocked(i), felled = G.felledFlags[i];
  /* posts */
  ctx.fillStyle = '#3a3f47'; ctx.fillRect(gt.x-34, gt.y-46, 10, 62); ctx.fillRect(gt.x+24, gt.y-46, 10, 62);
  ctx.fillStyle = '#57606c'; ctx.fillRect(gt.x-40, gt.y-52, 80, 9);
  /* fog */
  var sw = Math.sin(performance.now()/600 + i)*0.05;
  ctx.fillStyle = felled ? 'rgba(140,160,140,.16)' : (unlocked ? 'rgba(215,228,245,'+(0.30+sw)+')' : 'rgba(120,110,95,.20)');
  ctx.fillRect(gt.x-24, gt.y-44, 48, 60);
  ctx.fillStyle = 'rgba(255,255,255,.10)';
  ctx.fillRect(gt.x-24, gt.y-44+((performance.now()/40+i*37)%54), 48, 5);
  /* name */
  ctx.font = '700 12px Cinzel, serif'; ctx.textAlign='center';
  ctx.fillStyle = felled ? '#7fae54' : (unlocked ? '#e9dec3' : '#8a7c5c');
  ctx.fillText(felled ? '✓ '+BOSSES[i].name : BOSSES[i].name, gt.x, gt.y-62);
  if(!unlocked && !felled){ ctx.font='11px "Alegreya Sans"'; ctx.fillStyle='#8a7c5c'; ctx.fillText('SEALED', gt.x, gt.y+30); }
}
function drawWorldEntities(){
  drawPile();
  drawTelegraphs();
  drawRings();
  /* y-sorted: enemies, field bosses, player */
  var items = [];
  enemies.forEach(function(e){
    if(e.dead) return;
    if(e.fieldBoss){ items.push({ y:e.boss.y, fn:function(){ e.boss.def.draw(e.boss); } }); }
    else items.push({ y:e.y, fn:function(){ e.def.draw(e); } });
  });
  if(P) items.push({ y:P.y, fn:function(){ drawPlayer(); } });
  items.sort(function(a,b){ return a.y-b.y; });
  items.forEach(function(it){ it.fn(); });
  /* enemy hp bars */
  enemies.forEach(function(e){
    if(e.dead || e.fieldBoss) return;
    if(e.hp<e.maxhp && dist(P.x,P.y,e.x,e.y)<420){
      ctx.fillStyle='rgba(0,0,0,.6)'; ctx.fillRect(e.x-18, e.y-e.def.r-14, 36, 4.5);
      ctx.fillStyle='#c23030'; ctx.fillRect(e.x-18, e.y-e.def.r-14, 36*clamp(e.hp/e.maxhp,0,1), 4.5);
    }
    if(!e.fieldBoss && e.state==='windup'){
      ctx.fillStyle='#ffd873'; ctx.font='900 15px Cinzel'; ctx.textAlign='center';
      ctx.fillText('!', e.x, e.y-e.def.r-18);
    }
  });
}
function drawMinimap(){
  var mw = 168, mh = 128, mx0 = W-mw-14, my0 = 14;
  ctx.save();
  ctx.fillStyle = 'rgba(8,6,3,.78)'; ctx.fillRect(mx0,my0,mw,mh);
  ctx.strokeStyle = 'rgba(201,162,39,.55)'; ctx.lineWidth = 1; ctx.strokeRect(mx0,my0,mw,mh);
  function mmx(x){ return mx0 + (x/WORLD_W)*mw; }
  function mmy(y){ return my0 + (y/WORLD_H)*mh; }
  REGIONS.forEach(function(r){ ctx.fillStyle='rgba(233,222,195,.07)'; ctx.fillRect(mmx(r.x),mmy(r.y),(r.w/WORLD_W)*mw,(r.h/WORLD_H)*mh); });
  SITES.forEach(function(s){ if(!G.discovered[s.id]) return;
    ctx.fillStyle='#f0cd55'; ctx.beginPath(); ctx.arc(mmx(s.x),mmy(s.y),2.6,0,7); ctx.fill(); });
  GATES.forEach(function(gt,i){ ctx.fillStyle = G.felledFlags[i] ? '#5d8a3c' : (gateUnlocked(i)?'#e9dec3':'#5a4a26');
    ctx.fillRect(mmx(gt.x)-2, mmy(gt.y)-2, 4, 4); });
  FIELD_BOSSES.forEach(function(fb){ if(G.fieldFelled[fb.key]) return;
    ctx.fillStyle='#e0483f'; ctx.beginPath(); ctx.arc(mmx(fb.x),mmy(fb.y),3,0,7); ctx.fill(); });
  if(G.pile && G.pile.where==='world'){ ctx.fillStyle='#8fd0ff'; ctx.beginPath(); ctx.arc(mmx(G.pile.x),mmy(G.pile.y),3,0,7); ctx.fill(); }
  var pulse = 2.4+Math.sin(performance.now()/240)*0.8;
  ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(mmx(P.x),mmy(P.y),pulse,0,7); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.strokeRect(mmx(G.cam.x),mmy(G.cam.y),(W/WORLD_W)*mw,(H/WORLD_H)*mh);
  ctx.restore();
}

/* ---------- Player drawing ---------- */
function drawPlayer(){
  var p = P;
  shadow(p.x,p.y,p.r+3);
  ctx.save(); ctx.translate(p.x,p.y);
  if(p.rollT>0){ ctx.rotate(p.rollAng + Math.PI/2 + (0.42-p.rollT)*14); }
  else ctx.rotate(p.face + Math.PI/2);
  var bob = p.moving && p.rollT<=0 ? Math.sin(p.walkPh)*1.6 : Math.sin(performance.now()/500)*0.7;
  ctx.translate(0,bob*0.4);
  if(p.hurtT>0 && Math.floor(performance.now()/60)%2===0) ctx.globalAlpha = 0.45;
  if(p.dead) ctx.globalAlpha = 0.35;
  var lp = p.moving ? Math.sin(p.walkPh)*5 : 0;
  ctx.fillStyle = '#2e2a33';
  ctx.fillRect(-8+lp*0.4, 6, 6, 9); ctx.fillRect(2-lp*0.4, 6, 6, 9);
  ctx.fillStyle = '#8a5a18'; ctx.fillRect(-10,-8,20,17);
  ctx.fillStyle = '#d98a2b'; ctx.fillRect(-10,-8,20,6);
  ctx.fillStyle = '#cfd4d8'; ctx.fillRect(-10,-2,20,2.4);
  ctx.fillStyle = '#caa07a'; ctx.beginPath(); ctx.arc(0,-13,6.4,0,7); ctx.fill();
  ctx.fillStyle = '#f0cd55'; ctx.beginPath(); ctx.arc(0,-14.5,7,Math.PI,0); ctx.fill(); ctx.fillRect(-8.4,-14.5,16.8,2.4);
  var swing = 0, w = curWeapon();
  if(p.atkT>0){
    var pr = 1 - p.atkT/p.atkDur;
    if(p.atkKind==='heavy'){ swing = pr<0.4 ? -1.9*(pr/0.4) : -1.9 + 3.1*((pr-0.4)/0.6); }
    else swing = -1.4 + 2.6*pr;
  }
  ctx.save(); ctx.translate(9,-3); ctx.rotate(0.5 + swing);
  ctx.fillStyle = '#caa07a'; ctx.fillRect(-2.4,0,5,9);
  ctx.fillStyle = '#b9c0c7'; ctx.fillRect(-2,-9*w.size,4.4,11*w.size);
  ctx.beginPath(); ctx.arc(0,-11*w.size,4.6*w.size,0.7,5.6); ctx.lineTo(0,-11*w.size); ctx.fill();
  if(w.id==='dagger'){ ctx.fillStyle='#7fd4ff'; ctx.beginPath(); ctx.arc(0,-11*w.size,2,0,7); ctx.fill(); }
  ctx.restore();
  if(p.drinkT>0){ ctx.fillStyle='#d98a2b'; ctx.fillRect(-13,-16,5,8); }
  ctx.restore();
  if(p.atkT>0 && p.atkKind){
    var prA = 1 - p.atkT/p.atkDur;
    if(prA>0.25 && prA<0.85){
      ctx.save(); ctx.globalAlpha = 0.35*(1-Math.abs(prA-0.55));
      ctx.strokeStyle = p.atkKind==='heavy' ? '#ffd873' : '#e8ecf0'; ctx.lineWidth = p.atkKind==='heavy'?7:4;
      ctx.beginPath(); ctx.arc(p.x,p.y, p.atkKind==='heavy'?58:48, p.face-1.1+prA*1.6, p.face-0.5+prA*1.6); ctx.stroke(); ctx.restore();
    }
  }
  if(p.inSludge===true){
    ctx.fillStyle='rgba(10,10,12,.55)'; ctx.beginPath(); ctx.ellipse(p.x,p.y+10,15,6,0,0,7); ctx.fill();
  }
}

/* ---------- Minor enemy drawing ---------- */
function foeBase(e){
  shadow(e.x,e.y,e.def.r+2);
  ctx.save(); ctx.translate(e.x,e.y);
  if(e.hurtFlash>0){ ctx.shadowColor='#fff'; ctx.shadowBlur=14; }
}
function drawMite(e){
  foeBase(e); ctx.rotate(e.face+Math.PI/2);
  ctx.strokeStyle='#3a2c14'; ctx.lineWidth=2.4;
  var lp = Math.sin(e.animPh*3)*4;
  [-1,1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(s*8,-4); ctx.lineTo(s*13,-4+lp*s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*8,3); ctx.lineTo(s*13,3-lp*s); ctx.stroke(); });
  ctx.fillStyle='#6e4f16'; ctx.beginPath(); ctx.arc(0,0,11,0,7); ctx.fill();
  ctx.fillStyle='#8a6d1f'; ctx.beginPath(); ctx.arc(0,-3,7.5,0,7); ctx.fill();
  ctx.fillStyle= e.state==='windup' ? '#ff3b30' : '#ffb84d';
  ctx.beginPath(); ctx.arc(-3,-7,2,0,7); ctx.arc(3,-7,2,0,7); ctx.fill();
  ctx.fillStyle='#d8d8d8'; ctx.beginPath(); ctx.moveTo(-4,-11); ctx.lineTo(-1.6,-6); ctx.lineTo(-4.6,-5.4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4,-11); ctx.lineTo(1.6,-6); ctx.lineTo(4.6,-5.4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawHound(e){
  foeBase(e); ctx.rotate(e.face+Math.PI/2);
  var lp = Math.sin(e.animPh*3.4)*4;
  ctx.fillStyle='#22262c';
  ctx.fillRect(-9+lp*0.3,6,5,9); ctx.fillRect(4-lp*0.3,6,5,9); ctx.fillRect(-9-lp*0.3,-12,5,9); ctx.fillRect(4+lp*0.3,-12,5,9);
  ctx.fillStyle='#4d4436'; ctx.fillRect(-8,-14,16,26);
  ctx.fillStyle='#6e5a17'; ctx.fillRect(-8,-14,16,6);
  ctx.fillStyle='#3a3f47'; ctx.fillRect(-6,-24,12,11);
  ctx.fillStyle= e.state==='windup' ? '#ff3b30' : '#ffd873';
  ctx.beginPath(); ctx.arc(-3.4,-19,1.9,0,7); ctx.arc(3.4,-19,1.9,0,7); ctx.fill();
  ctx.strokeStyle='#4d4436'; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(0,12); ctx.quadraticCurveTo(4,19,Math.sin(e.animPh*2)*4,22); ctx.stroke();
  ctx.restore();
}
function drawJack(e){
  foeBase(e); ctx.rotate(e.face+Math.PI/2);
  var lift = e.state==='windup' ? -7 : Math.sin(e.animPh)*1.4;
  ctx.fillStyle='#31363d'; ctx.fillRect(-13,4,26,12);
  ctx.fillStyle='#17130a'; ctx.beginPath(); ctx.arc(-10,17,5.5,0,7); ctx.arc(10,17,5.5,0,7); ctx.fill();
  ctx.fillStyle='#79828e'; ctx.fillRect(-3.4,-8+lift,6.8,14);
  ctx.fillStyle='#8a6d1f'; ctx.fillRect(-13,-16+lift,26,10);
  ctx.fillStyle= e.state==='windup' ? '#ff3b30' : '#e07b2a';
  ctx.beginPath(); ctx.arc(0,-11+lift,3,0,7); ctx.fill();
  ctx.restore();
}
function drawSaw(e){
  foeBase(e); ctx.rotate(e.face+Math.PI/2);
  ctx.fillStyle='#31363d'; ctx.fillRect(-10,2,20,13);
  ctx.fillStyle='#17130a'; ctx.beginPath(); ctx.arc(-8,15,5,0,7); ctx.arc(8,15,5,0,7); ctx.fill();
  ctx.save(); ctx.translate(0,-9); ctx.rotate(e.animPh*(e.state==='chase'?2.4:0.7));
  ctx.fillStyle='#b9c0c7'; ctx.beginPath(); ctx.arc(0,0,12.5,0,7); ctx.fill();
  ctx.fillStyle='#31363d';
  for(var i=0;i<8;i++){ ctx.save(); ctx.rotate(i*Math.PI/4); ctx.fillRect(-1.8,-14.5,3.6,4.5); ctx.restore(); }
  ctx.fillStyle='#8c1d18'; ctx.beginPath(); ctx.arc(0,0,4,0,7); ctx.fill();
  ctx.restore();
  ctx.fillStyle= e.state==='windup' ? '#ff3b30' : '#ffd873';
  ctx.beginPath(); ctx.arc(0,7,2.2,0,7); ctx.fill();
  ctx.restore();
}
function drawTurret(e){
  foeBase(e);
  ctx.fillStyle='#31363d'; ctx.fillRect(-14,6,28,9);
  ctx.fillStyle='#4d4436'; ctx.beginPath(); ctx.arc(0,2,12,0,7); ctx.fill();
  ctx.save(); ctx.rotate(e.face+Math.PI/2);
  ctx.fillStyle='#171a1f'; ctx.fillRect(-3.4,-20,6.8,15);
  ctx.fillStyle='#e07b2a'; ctx.fillRect(-3.4,-21,6.8,3.4);
  ctx.restore();
  var pulse = 0.5+0.5*Math.sin(performance.now()/200);
  ctx.fillStyle='rgba(255,60,40,'+pulse+')'; ctx.beginPath(); ctx.arc(0,0,3.2,0,7); ctx.fill();
  ctx.restore();
}

/* ---------- Boss drawing (shared helpers) ---------- */
function bossBase(b){
  shadow(b.x,b.y,b.r+6);
  ctx.save(); ctx.translate(b.x,b.y);
  if(b.hurtFlash>0){ ctx.shadowColor='#fff'; ctx.shadowBlur=22; }
  if(b.staggered){ ctx.rotate(Math.sin(performance.now()/90)*0.05); }
  if(b.dying>0){ ctx.globalAlpha = clamp(b.dying/1.6,0,1); ctx.rotate((1.6-b.dying)*0.12); }
  if(b.state==='dormant'){ ctx.globalAlpha = 0.92; }
}
function bossEnd(){ ctx.restore(); }
function phaseAura(b){
  if(b.phase2){ ctx.save(); ctx.globalAlpha=0.5+0.2*Math.sin(performance.now()/120);
    ctx.strokeStyle='#ff7a2a'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,0,b.r+8+Math.sin(performance.now()/150)*3,0,7); ctx.stroke(); ctx.restore(); }
}
function windupShake(b){ if(b.state==='windup') ctx.translate(rand(-2,2), rand(-2,2)); }

function drawReaper(b){
  bossBase(b); windupShake(b); ctx.rotate(b.face + Math.PI/2); phaseAura(b);
  var spin = b.animPh*6;
  ctx.save(); ctx.translate(0,-b.r-8); ctx.rotate(spin);
  ctx.fillStyle='#6e5a17'; ctx.fillRect(-b.r-8,-5,b.r*2+16,10);
  ctx.fillStyle='#d8d8d8'; for(var i=0;i<6;i++){ ctx.save(); ctx.rotate(i*Math.PI/3); ctx.fillRect(b.r-4,-2,12,4); ctx.restore(); }
  ctx.restore();
  ctx.fillStyle=b.def.dark; ctx.fillRect(-b.r,-b.r+6,b.r*2,b.r*1.7);
  ctx.fillStyle=b.def.color; ctx.fillRect(-b.r,-b.r+6,b.r*2,16);
  ctx.fillStyle='#241d08'; ctx.fillRect(-14,-b.r+22,28,20);
  ctx.fillStyle='#bfe3ef'; ctx.fillRect(-11,-b.r+25,22,11);
  ctx.fillStyle= b.state==='dormant' ? '#3a3a3a' : '#ff3b30';
  ctx.beginPath(); ctx.arc(-5,-b.r+31,2.4,0,7); ctx.arc(5,-b.r+31,2.4,0,7); ctx.fill();
  ctx.fillStyle=b.def.dark; ctx.fillRect(-b.r+4,6,b.r*2-8,20);
  ctx.fillStyle='#120e04'; ctx.fillRect(b.r-13,-4,7,16);
  if(Math.random()<0.3 && b.state!=='dormant') smoke(b.x+b.r-9, b.y-14, 1, false);
  ctx.fillStyle='#17130a';
  ctx.beginPath(); ctx.arc(-b.r+6,b.r-2,13,0,7); ctx.arc(b.r-6,b.r-2,13,0,7); ctx.fill();
  ctx.beginPath(); ctx.arc(-b.r+8,-b.r+16,9,0,7); ctx.arc(b.r-8,-b.r+16,9,0,7); ctx.fill();
  ctx.fillStyle='#3a3a3a';
  ctx.beginPath(); ctx.arc(-b.r+6,b.r-2,5,0,7); ctx.arc(b.r-6,b.r-2,5,0,7); ctx.fill();
  bossEnd();
}
function drawGolem(b){
  bossBase(b); windupShake(b); ctx.rotate(b.face + Math.PI/2); phaseAura(b);
  var raise = (b.state==='windup' && (b.atk==='slam'||b.atk==='combo')) ? -16 : Math.sin(b.animPh)*2;
  ctx.fillStyle='#22262c'; ctx.fillRect(-22,14,15,26); ctx.fillRect(8,14,15,26);
  ctx.fillStyle='#79828e'; ctx.fillRect(-19,20,9,12); ctx.fillRect(11,20,9,12);
  ctx.fillStyle=b.def.dark; ctx.fillRect(-34,-26,68,46);
  ctx.fillStyle=b.def.color; ctx.fillRect(-34,-26,68,12);
  ctx.strokeStyle='#171a1f'; ctx.lineWidth=2;
  for(var i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(-28+i*15,-10); ctx.lineTo(-28+i*15,16); ctx.stroke(); }
  var pulse = 0.6+0.4*Math.sin(performance.now()/200);
  ctx.fillStyle='rgba(224,123,42,'+(b.state==='dormant'?0.25:pulse)+')'; ctx.beginPath(); ctx.arc(0,2,8,0,7); ctx.fill();
  ctx.fillStyle='#171a1f'; ctx.fillRect(-30,-38,8,14); ctx.fillRect(22,-38,8,14);
  ctx.fillStyle='#2b3038'; ctx.fillRect(-11,-40,22,15);
  ctx.fillStyle= b.staggered ? '#666' : (b.state==='dormant' ? '#3a3a3a' : '#ffd873');
  ctx.beginPath(); ctx.arc(0,-32,5,0,7); ctx.fill();
  ctx.save(); ctx.translate(-40,-8+raise); ctx.fillStyle='#39404a'; ctx.fillRect(-9,-6,18,34);
  ctx.fillStyle='#57606c'; ctx.fillRect(-12,24,24,17); ctx.restore();
  ctx.save(); ctx.translate(40,-8-raise); ctx.fillStyle='#39404a'; ctx.fillRect(-9,-6,18,34);
  ctx.fillStyle='#57606c'; ctx.fillRect(-12,24,24,17); ctx.restore();
  bossEnd();
}
function drawPress(b){
  bossBase(b); windupShake(b); phaseAura(b);
  ctx.fillStyle=b.def.dark; ctx.fillRect(-b.r,-b.r,13,b.r*2); ctx.fillRect(b.r-13,-b.r,13,b.r*2);
  ctx.fillStyle=b.def.color; ctx.fillRect(-b.r,-b.r,b.r*2,13);
  ctx.fillStyle='#9aa2ab'; ctx.fillRect(-6,-b.r+13,12,20);
  var lift = 0;
  if(b.state==='windup') lift = -26*(1-b.t/0.85);
  else if(b.state==='recover') lift = -8;
  else lift = Math.sin(b.animPh)*2;
  ctx.save(); ctx.translate(0,lift);
  ctx.fillStyle='#57503f'; ctx.fillRect(-b.r+8,-6,b.r*2-16,30);
  ctx.fillStyle='#847a5e'; ctx.fillRect(-b.r+8,18,b.r*2-16,7);
  ctx.fillStyle=b.def.accent; ctx.font='900 17px Cinzel,serif'; ctx.textAlign='center';
  ctx.fillText('100 TONS', 0, 15);
  ctx.restore();
  ctx.fillStyle='#c9a227';
  for(var i=0;i<5;i++){ ctx.save(); ctx.translate(-b.r+6+i*19, b.r-9); ctx.rotate(0.6); ctx.fillRect(-3,-6,6,12); ctx.restore(); }
  ctx.fillStyle='#e9dec3'; ctx.beginPath(); ctx.arc(0,-b.r+22,8,0,7); ctx.fill();
  ctx.strokeStyle='#b3242f'; ctx.lineWidth=2; ctx.beginPath();
  var ga = -2.2 + (b.hp/b.maxhp)*0.6 + Math.sin(performance.now()/300)*0.15;
  ctx.moveTo(0,-b.r+22); ctx.lineTo(Math.cos(ga)*6, -b.r+22+Math.sin(ga)*6); ctx.stroke();
  bossEnd();
}
function drawFreight(b){
  bossBase(b); windupShake(b); ctx.rotate(b.face + Math.PI/2); phaseAura(b);
  ctx.fillStyle=b.def.dark; ctx.fillRect(-24,-b.r-6,48,b.r*1.9);
  ctx.fillStyle=b.def.color; ctx.fillRect(-24,-b.r-6,48,20);
  ctx.fillStyle='#8c1d18'; ctx.beginPath();
  ctx.moveTo(-24,-b.r-6); ctx.lineTo(24,-b.r-6); ctx.lineTo(0,-b.r-26); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#120d06'; ctx.fillRect(-17,-b.r+16,34,24);
  ctx.fillStyle='#ff7a2a'; ctx.fillRect(-13,-b.r+30,26,6);
  ctx.fillStyle= b.state==='dormant' ? '#4a4436' : '#ffd873';
  ctx.beginPath(); ctx.arc(-8,-b.r+24,3.4,0,7); ctx.arc(8,-b.r+24,3.4,0,7); ctx.fill();
  ctx.fillStyle='#171a1f'; ctx.fillRect(-8,-b.r+44,16,14);
  if(Math.random()<0.6 && b.state!=='dormant') smoke(b.x, b.y - 20, 1, true);
  ctx.fillStyle=b.def.accent; ctx.beginPath(); ctx.arc(0,2,10,Math.PI,0); ctx.fill();
  ctx.fillStyle='#0f0d0a';
  [-30,-4,22].forEach(function(yy){ ctx.beginPath(); ctx.arc(-25,yy,8,0,7); ctx.arc(25,yy,8,0,7); ctx.fill(); });
  ctx.strokeStyle='#57606c'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(-25,-4); ctx.lineTo(25,22); ctx.moveTo(25,-4); ctx.lineTo(-25,22); ctx.stroke();
  bossEnd();
}
function drawTorque(b){
  bossBase(b); windupShake(b); ctx.rotate(b.face + Math.PI/2); phaseAura(b);
  var spin = performance.now()/ (b.phase2?90:180);
  ctx.save(); ctx.rotate(spin);
  ctx.strokeStyle=b.def.accent; ctx.lineWidth=6;
  ctx.beginPath(); ctx.arc(0,0,b.r+13,0,7); ctx.stroke();
  ctx.fillStyle=b.def.accent;
  for(var i=0;i<8;i++){ ctx.save(); ctx.rotate(i*Math.PI/4); ctx.fillRect(b.r+6,-5,13,10); ctx.restore(); }
  ctx.restore();
  ctx.fillStyle=b.def.dark; ctx.fillRect(-26,8,52,30);
  ctx.fillStyle=b.def.color; ctx.fillRect(-24,-22,48,34);
  ctx.fillStyle='#241a06'; ctx.fillRect(-24,-22,48,9);
  var pulse=0.6+0.4*Math.sin(performance.now()/160);
  ctx.fillStyle='rgba(240,205,85,'+pulse+')'; ctx.beginPath(); ctx.arc(0,-4,8.5,0,7); ctx.fill();
  ctx.strokeStyle='#fff2c0'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,-4,11,0,7); ctx.stroke();
  ctx.fillStyle='#2c2210'; ctx.fillRect(-10,-38,20,17);
  ctx.fillStyle='#ffd873'; ctx.beginPath(); ctx.arc(-4.5,-29,2.8,0,7); ctx.arc(4.5,-29,2.8,0,7); ctx.fill();
  ctx.fillStyle=b.def.accent;
  [-9,0,9].forEach(function(xx){ ctx.beginPath(); ctx.moveTo(xx-3.4,-38); ctx.lineTo(xx,-47); ctx.lineTo(xx+3.4,-38); ctx.closePath(); ctx.fill(); });
  var sw = (b.state==='windup'&&b.atk==='combo') ? -0.9 : (b.state==='attack'&&b.atk==='combo' ? 1.1 : Math.sin(b.animPh)*0.08);
  ctx.save(); ctx.translate(30,-10); ctx.rotate(sw);
  ctx.fillStyle='#4a3a14'; ctx.fillRect(-5,-4,10,26);
  ctx.fillStyle='#cfd4d8'; ctx.fillRect(-3.4,16,6.8,26);
  ctx.beginPath(); ctx.arc(0,46,8,0.8,5.5); ctx.lineTo(0,46); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.translate(-30,-10); ctx.rotate(-sw*0.6);
  ctx.fillStyle='#4a3a14'; ctx.fillRect(-5,-4,10,22);
  ctx.fillStyle='#8f979f'; ctx.beginPath(); ctx.arc(0,26,10,0,7); ctx.fill();
  ctx.fillStyle='#241a06'; ctx.beginPath(); ctx.arc(0,26,5,0,7); ctx.fill();
  ctx.restore();
  bossEnd();
}

/* ---------------- Persistence, daily contract & legend ---------------- */
var SAVE_KEY = 'torque-ring-save-v1';
var SAVE_EXISTS = false;
var DAILY = { date:'', target:'', done:false };
var TRIAL = { date:'', done:false };
var RECORD = { wins:0, bestCombo:0, trialWins:0, beaten:{} };
function saveGame(){
  try{
    if(!P) return;
    if(G.mode==='title' && !SAVE_EXISTS && G.deaths===0 && G.kills===0 && G.fieldKills===0 && G.scrap===0) return;
    var data = {
      v:1, scrap:G.scrap, deaths:G.deaths, kills:G.kills, fieldKills:G.fieldKills,
      elapsed:G.elapsed, ngPlus:G.ngPlus, felledFlags:G.felledFlags, fieldFelled:G.fieldFelled,
      pile:G.pile, lastSite:G.lastSite, discovered:G.discovered,
      p:{ vig:P.vig, end:P.end, str:P.str, dex:P.dex, weapons:P.weapons, equipped:P.equipped,
          charmsOwned:P.charmsOwned, charmsEquipped:P.charmsEquipped },
      soundOn:soundOn, daily:DAILY, trial:TRIAL, record:RECORD
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    SAVE_EXISTS = true;
  }catch(e){}
}
function loadGame(){
  try{
    var raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return false;
    var d = JSON.parse(raw);
    if(!d || !d.p) return false;
    G.scrap = d.scrap||0; G.deaths = d.deaths||0; G.kills = d.kills||0; G.fieldKills = d.fieldKills||0;
    G.elapsed = d.elapsed||0; G.ngPlus = d.ngPlus||0;
    if(d.felledFlags && d.felledFlags.length===5) G.felledFlags = d.felledFlags;
    if(d.fieldFelled) G.fieldFelled = d.fieldFelled;
    G.pile = d.pile||null;
    G.lastSite = d.lastSite||'home';
    G.discovered = d.discovered||{ home:true };
    if(!G.discovered[G.lastSite]) G.discovered[G.lastSite] = true;
    P.vig = d.p.vig||5; P.end = d.p.end||5; P.str = d.p.str||5; P.dex = d.p.dex||5;
    P.weapons = d.p.weapons||{ wrench:0 };
    if(P.weapons.wrench===undefined) P.weapons.wrench = 0;
    P.equipped = d.p.equipped||'wrench';
    if(P.weapons[P.equipped]===undefined) P.equipped = 'wrench';
    P.charmsOwned = d.p.charmsOwned||{};
    P.charmsEquipped = d.p.charmsEquipped||[];
    if(typeof d.soundOn==='boolean'){
      soundOn = d.soundOn;
      document.getElementById('btn-sound').textContent = 'Sound: '+(soundOn?'On':'Off');
    }
    if(d.daily && d.daily.date) DAILY = d.daily;
    if(d.trial && d.trial.date) TRIAL = d.trial;
    if(d.record){ RECORD.wins = d.record.wins||0; RECORD.bestCombo = d.record.bestCombo||0;
      RECORD.trialWins = d.record.trialWins||0; RECORD.beaten = d.record.beaten||{}; }
    recalcStats(false);
    var site = null;
    for(var i=0;i<SITES.length;i++) if(SITES[i].id===G.lastSite) site = SITES[i];
    if(!site) site = SITES[0];
    P.x = site.x; P.y = site.y + 46;
    SAVE_EXISTS = true;
    return true;
  }catch(e){ return false; }
}
function resetRun(){
  try{ localStorage.removeItem(SAVE_KEY); }catch(e){}
  SAVE_EXISTS = false;
  G.scrap=0; G.deaths=0; G.kills=0; G.fieldKills=0; G.elapsed=0; G.pile=null;
  G.felledFlags=[false,false,false,false,false];
  G.fieldFelled={ press:false, mail:false, verdigris:false, anvil:false };
  G.lastSite='home'; G.discovered={ home:true };
  DAILY = { date:'', target:'', done:false };
  TRIAL = { date:'', done:false };
  RECORD = { wins:0, bestCombo:0, trialWins:0, beaten:{} };
  G.combo = 0; G.comboT = 0; G.trialActive = false; updateComboHUD();
  P = newPlayer(); recalcStats(false);
  var home = SITES[0]; P.x = home.x; P.y = home.y+46;
  spawnEnemies();
  todaysContract();
}
function todayStr(){
  var d = new Date();
  return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
}
function todaysContract(){
  var t = todayStr();
  if(DAILY.date !== t){
    var cands = [];
    FIELD_BOSSES.forEach(function(f){ if(!G.fieldFelled[f.key]) cands.push(f.name); });
    BOSSES.forEach(function(b,i){ if(!G.felledFlags[i]) cands.push(b.name); });
    if(!cands.length) cands = ['Torque, the Ever-Turning'];
    var seed = 0;
    for(var i=0;i<t.length;i++) seed += t.charCodeAt(i)*(i+3);
    DAILY = { date:t, target: cands[seed % cands.length], done:false };
  }
  return DAILY;
}
function dailyText(){
  var dc = todaysContract();
  return dc.done
    ? ('✓ TODAY\\'S CONTRACT COMPLETE — '+dc.target+' felled · +600 scrap claimed · a new contract posts tomorrow')
    : ('TODAY\\'S CONTRACT — fell '+dc.target+' · bonus +600 scrap · a new contract posts daily');
}
/* ---------------- Daily Trial & Champion's Record ---------------- */
function todaysTrial(){
  var t = todayStr();
  if(TRIAL.date !== t){ TRIAL = { date:t, done:false }; }
  var all = BOSSES.concat(FIELD_BOSSES);
  var seed = 7;
  for(var i=0;i<t.length;i++) seed += t.charCodeAt(i)*(i+5);
  var mods = [
    { name:'Over-Torqued', desc:'+35% health', hp:1.35, spd:1 },
    { name:'High-Rev', desc:'+20% speed', hp:1, spd:1.2 },
    { name:'Twin-Charged', desc:'overheated from the first bell — phase two throughout', hp:1.1, spd:1.08 }
  ];
  return { def: all[seed % all.length], mod: mods[Math.floor(seed/3) % mods.length], reward: 750 };
}
function trialText(){
  var tr = todaysTrial();
  return TRIAL.done
    ? ('✓ TODAY\\'S TRIAL COMPLETE — '+tr.def.name+' ('+tr.mod.name+') beaten · +'+tr.reward+' scrap claimed · replay any time for practice · a new trial posts tomorrow')
    : ('TODAY\\'S TRIAL — '+tr.def.name+' · '+tr.mod.name+' ('+tr.mod.desc+') · bonus +'+tr.reward+' scrap · a new trial posts daily');
}
function startTrial(){
  ac(); MUSIC.start();
  var tr = todaysTrial();
  G.trialActive = true;
  G.arenaReturn = { x:300, y:2296 };
  recalcStats(false); P.hp=P.maxhp; P.stam=P.maxstam; P.flasks=P.maxFlasks; P.dead=false;
  CUR = { kind:'arena', bounds:{ x:ARENA.x, y:ARENA.y, w:ARENA.w, h:ARENA.h } };
  P.x = W/2; P.y = H-130; P.face = -Math.PI/2; P.atkT=0; P.rollT=0; P.drinkT=0; P.hurtT=0;
  parts=[]; decals=[];
  var def = {};
  for(var k in tr.def) def[k] = tr.def[k];
  def.title = tr.mod.name + ' · Daily Trial';
  spawnBossFromDef(def, W/2, 170, null);
  B.hp = Math.round(B.hp * tr.mod.hp); B.maxhp = B.hp;
  B.spdMult = tr.mod.spd;
  if(tr.mod.name==='Twin-Charged') B.phase2 = true;
  hideScreens();
  document.getElementById('stage').classList.add('in-fight');
  document.getElementById('hud').classList.add('on');
  showBossBar();
  G.mode = 'arena-intro';
  document.getElementById('intro-name').textContent = B.def.name;
  document.getElementById('intro-title').textContent = B.def.title;
  showBanner('banner-intro');
  SFX.whistle();
  setTimeout(function(){ if(G.mode==='arena-intro'){ G.mode='arena'; B.t = 0.6; } }, 2100);
  updateHUD();
}
function trialFelled(b){
  var d = b.def;
  var tr = todaysTrial();
  var firstToday = !TRIAL.done;
  var reward = firstToday ? tr.reward : 0;
  TRIAL.done = true;
  RECORD.wins++; RECORD.trialWins++;
  RECORD.beaten[d.name] = (RECORD.beaten[d.name]||0)+1;
  G.scrap += reward;
  G.trialActive = false;
  oilSplat(b.x,b.y,16); smoke(b.x,b.y,20,true); sparks(b.x,b.y,30,'#f0cd55',4.4);
  SFX.felled(); shake(12);
  document.getElementById('boss-wrap').style.display = 'none';
  if(B===b) B = null;
  document.getElementById('felled-big').textContent = 'DAILY TRIAL COMPLETE';
  document.getElementById('felled-sub').textContent = firstToday
    ? ('+'+reward+' scrap · '+d.name+' ('+tr.mod.name+') beaten · a new trial posts tomorrow')
    : (d.name+' ('+tr.mod.name+') beaten again — practice makes the legend · today\\'s bonus already claimed');
  G.mode = 'felled';
  showBanner('banner-felled');
  setTimeout(function(){ exitArena(); }, 2600);
  updateHUD(); updateObjective(); saveGame();
}
function bumpCombo(){
  G.combo++; G.comboT = 4;
  if(G.combo > RECORD.bestCombo) RECORD.bestCombo = G.combo;
  updateComboHUD();
}
function updateComboHUD(){
  var el = document.getElementById('combo');
  if(!el) return;
  if(G.combo >= 2){ el.innerHTML = '×'+G.combo+'<span class="c-sub">COMBO</span>'; el.classList.add('on'); }
  else el.classList.remove('on');
}
function recordText(){
  var beaten = Object.keys(RECORD.beaten);
  var list = beaten.length ? beaten.map(function(n){ return n+' ×'+RECORD.beaten[n]; }).join(', ') : 'none yet';
  return 'THE TORQUE RING™ — my champion\\'s record: '+RECORD.wins+' boss wins · best combo ×'+RECORD.bestCombo+
    ' · Daily Trial wins: '+RECORD.trialWins+
    ' · Legends '+G.kills+'/5 · Field tyrants '+G.fieldKills+'/4 · Deaths (diagnostics): '+G.deaths+
    ' · Bosses beaten: '+list+
    '. Forged by Dahle Mechanics™ in Houston, TX. Think you can beat my record?';
}
function renderRecord(){
  var mins = Math.floor(G.elapsed/60), secs = Math.floor(G.elapsed%60);
  var rows = [
    ['Boss wins', RECORD.wins],
    ['Best combo', '×'+RECORD.bestCombo],
    ['Daily Trial wins', RECORD.trialWins],
    ['Legends felled', G.kills+' / 5'],
    ['Field tyrants felled', G.fieldKills+' / 4'],
    ['Bearer level', totalLevel()],
    ['Deaths (diagnostics)', G.deaths],
    ['Time in the Ring', mins+'m '+(secs<10?'0':'')+secs+'s']
  ];
  if(G.ngPlus>0) rows.push(['New Game +', G.ngPlus]);
  var html = '';
  rows.forEach(function(r){ html += '<div class="rec-line"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'; });
  document.getElementById('rec-stats').innerHTML = html;
  var beaten = Object.keys(RECORD.beaten);
  document.getElementById('rec-beaten').textContent = beaten.length
    ? ('Machines beaten: ' + beaten.map(function(n){ return n+' ×'+RECORD.beaten[n]; }).join(' · '))
    : 'No great machine has fallen to your wrench yet. The Ring is waiting.';
}
function openRecord(){ renderRecord(); document.getElementById('record-screen').classList.add('on'); }
function closeRecord(){ document.getElementById('record-screen').classList.remove('on'); }
function copyTextFallback(txt, btn, msg){
  function done(){ if(!btn) return; var old = btn.textContent; btn.textContent = msg;
    setTimeout(function(){ btn.textContent = old; }, 2200); }
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); }catch(e){}
    document.body.removeChild(ta); done();
  }
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback);
  else fallback();
}
function shareRecord(btn){
  var txt = recordText();
  if(navigator.share){
    navigator.share({ title:'The Torque Ring™ — Champion\\'s Record', text:txt }).catch(function(){});
    return;
  }
  copyTextFallback(txt, btn, 'Copied — Share It Anywhere!');
}
function legendText(){
  var mins = Math.floor(G.elapsed/60), secs = Math.floor(G.elapsed%60);
  return 'THE TORQUE RING — my legend so far: Bearer level '+totalLevel()+
    ' · Legends '+G.kills+'/5 · Field tyrants '+G.fieldKills+'/4'+
    ' · Deaths (diagnostics): '+G.deaths+
    ' · Time '+mins+'m '+(secs<10?'0':'')+secs+'s'+(G.ngPlus>0?' · New Game +'+G.ngPlus:'')+
    '. Forged by Dahle Mechanics™ in Houston, TX. Think you can fell Torque with fewer deaths?';
}
function copyLegend(btn){
  var txt = legendText();
  function done(){
    if(!btn) return;
    var old = btn.textContent;
    btn.textContent = 'Copied — Challenge a Friend!';
    setTimeout(function(){ btn.textContent = old; }, 2200);
  }
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); }catch(e){}
    document.body.removeChild(ta); done();
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done, fallback);
  } else fallback();
}
function renderTitle(){
  todaysContract();
  var dl = document.getElementById('daily-line');
  if(dl) dl.textContent = dailyText();
  var tl = document.getElementById('trial-line');
  if(tl) tl.textContent = trialText();
  var ts = document.getElementById('title-stats');
  if(!ts) return;
  var progressed = SAVE_EXISTS && (G.kills>0 || G.fieldKills>0 || G.deaths>0 || G.scrap>0 || totalLevel()>1);
  if(progressed){
    ts.textContent = 'Saved run — Bearer level '+totalLevel()+' · Legends '+G.kills+'/5 · Tyrants '+G.fieldKills+'/4 · Deaths '+G.deaths+(G.ngPlus>0?' · New Game +'+G.ngPlus:'');
    document.getElementById('btn-start').textContent = 'Continue the Hunt';
    document.getElementById('title-newrow').style.display = 'flex';
  } else {
    ts.textContent = 'No legend yet — the machines are waiting.';
    document.getElementById('btn-start').textContent = 'Take Up the Wrench';
    document.getElementById('title-newrow').style.display = 'none';
  }
}

/* ---------------- Wiring ---------------- */
P = newPlayer(); recalcStats(false);
loadGame();
spawnEnemies();
function startWorld(){
  ac(); MUSIC.start();
  hideScreens();
  CUR = { kind:'world', bounds:{ x:30, y:30, w:WORLD_W-60, h:WORLD_H-60 } };
  G.mode = 'world'; G.region = null;
  document.getElementById('stage').classList.add('in-fight');
  document.getElementById('hud').classList.add('on');
  updateHUD(); updateObjective();
}
document.getElementById('btn-start').addEventListener('click', startWorld);
document.getElementById('btn-trial').addEventListener('click', startTrial);
document.getElementById('btn-trial-rest').addEventListener('click', startTrial);
document.getElementById('btn-record').addEventListener('click', openRecord);
document.getElementById('btn-record-rest').addEventListener('click', openRecord);
document.getElementById('btn-record-back').addEventListener('click', closeRecord);
document.getElementById('btn-share-record').addEventListener('click', function(){ shareRecord(this); });
document.getElementById('btn-copy-title').addEventListener('click', function(){ copyLegend(this); });
document.getElementById('btn-copy-rest').addEventListener('click', function(){ copyLegend(this); });
document.getElementById('btn-copy-end').addEventListener('click', function(){ copyLegend(this); });
var titleArm = false;
document.getElementById('btn-titlenew').addEventListener('click', function(){
  var btn = this;
  if(!titleArm){ titleArm = true; btn.textContent = 'Tap Again to Confirm — Saved Run Will Be Erased';
    setTimeout(function(){ titleArm=false; btn.textContent='New Game (Erase Saved Run)'; }, 3000); return; }
  titleArm = false; btn.textContent = 'New Game (Erase Saved Run)';
  resetRun(); renderTitle(); startWorld();
});
window.addEventListener('beforeunload', function(){ saveGame(); });
document.addEventListener('visibilitychange', function(){ if(document.hidden) saveGame(); });
document.getElementById('btn-sound').addEventListener('click', toggleSound);
document.getElementById('btn-leave').addEventListener('click', closeRest);
document.getElementById('btn-resume').addEventListener('click', togglePause);
document.getElementById('btn-quit').addEventListener('click', function(){
  document.getElementById('pause-screen').classList.remove('on');
  respawn();
});
var confirmArm = false;
document.getElementById('btn-newrun').addEventListener('click', function(){
  var btn = this;
  if(!confirmArm){ confirmArm = true; btn.textContent = 'Tap Again to Confirm — Run Will Reset';
    setTimeout(function(){ confirmArm=false; btn.textContent='Abandon Run (New Game)'; }, 3000); return; }
  confirmArm = false; btn.textContent = 'Abandon Run (New Game)';
  resetRun();
  renderRest(); updateHUD(); updateObjective();
});
document.getElementById('btn-again').addEventListener('click', function(){
  G.ngPlus++; G.felledFlags=[false,false,false,false,false];
  G.fieldFelled={ press:false, mail:false, verdigris:false, anvil:false };
  G.kills=0; G.fieldKills=0;
  respawn();
});
document.getElementById('btn-tobench').addEventListener('click', function(){ respawn(); });
updateHUD(); renderTitle();
requestAnimationFrame(loop);
`;var Tn=Ru();var F0="the-torque-ring-visitor-id",J0="the-torque-ring-install-counted";function W0(){try{return crypto.randomUUID()}catch{return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(t)=>{let e=Math.random()*16|0;return(t==="x"?e:e&3|8).toString(16)})}}function tv(){try{let t=localStorage.getItem(F0);if(t)return t;let e=W0();return localStorage.setItem(F0,e),e}catch{return W0()}}function I0(){let t=()=>{try{if(localStorage.getItem(J0))return;localStorage.setItem(J0,"1")}catch{return}Tn.recordInstall({}).catch(()=>{})};window.addEventListener("appinstalled",t);let e=window.navigator;if(window.matchMedia("(display-mode: standalone)").matches||e.standalone===!0)t();let a=null,l=0,i=document.visibilityState==="visible"?Date.now():null,r=()=>Math.floor((l+(i!==null?Date.now()-i:0))/1000),s=()=>{if(!a)return;Tn.audienceHeartbeat({sessionId:a,seconds:r()}).catch(()=>{})};Tn.startAudienceSession({visitorId:tv()}).then((c)=>{a=c.sessionId}).catch(()=>{}),window.setInterval(s,15000),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){if(i!==null)l+=Date.now()-i,i=null;s()}else if(i===null)i=Date.now()}),window.addEventListener("pagehide",s)}var ev="Installs = people who installed this web app (PWA). Store download counts will come from Microsoft Partner Center once the app is listed there.",Mo=[{key:"today",label:"Today"},{key:"yesterday",label:"Yesterday"},{key:"last7Days",label:"Last 7 days"},{key:"allTime",label:"All time"}];function nv(t){let e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),a=Math.floor(e%3600/60),l=e%60,i=[];if(n)i.push(n+"h");if(n||a)i.push(a+"m");return i.push(l+"s"),i.join(" ")}function $0(){if(document.getElementById("ownerStatsPanel"))return;let t=document.createElement("div");t.id="ownerStatsPanel",t.style.display="none",t.setAttribute("role","dialog"),t.setAttribute("aria-label","Owner stats"),t.innerHTML='<h2>Owner Stats</h2><div class="osApp">The Torque Ring</div>'+Mo.map((d)=>`<div class="osPeriod"><h3>${d.label}</h3><dl><dt>Visitors</dt><dd id="osSrv-${d.key}-visitors">—</dd>`+`<dt>Visits</dt><dd id="osSrv-${d.key}-visits">—</dd>`+`<dt>Installs</dt><dd id="osSrv-${d.key}-installs">—</dd>`+`<dt>Avg session</dt><dd id="osSrv-${d.key}-avg">—</dd>`+"</dl></div>").join("")+`<p class="osNote">${ev}</p><div class="osBtns"><button type="button" class="osReset" id="osResetBtn" aria-label="Reset stats">Reset stats</button><button type="button" id="osCloseBtn" aria-label="Close owner stats">Close</button></div>`,document.body.appendChild(t);let e=(d,h)=>{let b=(x,B)=>{let f=document.getElementById(`osSrv-${d}-${x}`);if(f)f.textContent=B};b("visitors",h?String(h.visitors):"—"),b("visits",h?String(h.visits):"—"),b("installs",h?String(h.installs):"—"),b("avg",h?nv(h.avgSessionSeconds):"—")},n=async()=>{try{let d=await Tn.getAudienceStats({});for(let h of Mo)e(h.key,d[h.key])}catch{for(let d of Mo)e(d.key,null)}},a=()=>{t.style.display="block",n()},l=()=>{t.style.display="none"},i=document.getElementById("osResetBtn"),r=!1,s,c=()=>{if(r=!1,i)i.textContent="Reset stats";if(s!==void 0)window.clearTimeout(s);s=void 0};if(i?.addEventListener("click",()=>{if(!r){r=!0,i.textContent="Tap again to confirm reset",s=window.setTimeout(c,3000);return}c(),i.disabled=!0,Tn.resetAudienceStats({}).catch(()=>{}).then(n).then(()=>{i.disabled=!1})}),document.getElementById("osCloseBtn")?.addEventListener("click",l),window.location.hash==="#owner-stats")a();window.addEventListener("hashchange",()=>{if(window.location.hash==="#owner-stats")a()});let u=0,m,y=()=>{if(u++,m!==void 0)window.clearTimeout(m);if(u>=3){u=0,a();return}m=window.setTimeout(()=>{u=0},700)};document.querySelectorAll(".game-title").forEach((d)=>{d.addEventListener("click",y)})}var tp=!1;function ep(){let t=zr(null);return Aa(()=>{if(tp)return;tp=!0;let e=t.current;if(e){let n=document.createElement("script");n.textContent=Z0,e.appendChild(n)}$0(),I0()},[]),Xt("div",{ref:t,style:{background:"#0a0806",minHeight:"100vh"},children:Xt("div",{dangerouslySetInnerHTML:{__html:V0}})})}var np=document.querySelector("[data-generated-space-root]");if(!np)throw Error("missing generated space root element");Ro(np).render(Xt(Cr,{children:Xt(Gr,{client:ht,children:Xt("div",{className:"hatch-space-root","data-hatch-space-root":!0,children:Xt(ep,{})})})}));
