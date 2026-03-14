(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function r(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=r(n);fetch(n.href,a)}})();const vt=globalThis,Xr=vt.ShadowRoot&&(vt.ShadyCSS===void 0||vt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Zr=Symbol(),gs=new WeakMap;let On=class{constructor(e,r,s){if(this._$cssResult$=!0,s!==Zr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o;const r=this.t;if(Xr&&e===void 0){const s=r!==void 0&&r.length===1;s&&(e=gs.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&gs.set(r,e))}return e}toString(){return this.cssText}};const An=t=>new On(typeof t=="string"?t:t+"",void 0,Zr),M=(t,...e)=>{const r=t.length===1?t[0]:e.reduce((s,n,a)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[a+1],t[0]);return new On(r,t,Zr)},wa=(t,e)=>{if(Xr)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of e){const s=document.createElement("style"),n=vt.litNonce;n!==void 0&&s.setAttribute("nonce",n),s.textContent=r.cssText,t.appendChild(s)}},ms=Xr?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(const s of e.cssRules)r+=s.cssText;return An(r)})(t):t;const{is:_a,defineProperty:$a,getOwnPropertyDescriptor:xa,getOwnPropertyNames:Ma,getOwnPropertySymbols:Ca,getPrototypeOf:Sa}=Object,Pt=globalThis,bs=Pt.trustedTypes,Oa=bs?bs.emptyScript:"",Aa=Pt.reactiveElementPolyfillSupport,qe=(t,e)=>t,_t={toAttribute(t,e){switch(e){case Boolean:t=t?Oa:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},Jr=(t,e)=>!_a(t,e),vs={attribute:!0,type:String,converter:_t,reflect:!1,useDefault:!1,hasChanged:Jr};Symbol.metadata??=Symbol("metadata"),Pt.litPropertyMetadata??=new WeakMap;let Oe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=vs){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){const s=Symbol(),n=this.getPropertyDescriptor(e,s,r);n!==void 0&&$a(this.prototype,e,n)}}static getPropertyDescriptor(e,r,s){const{get:n,set:a}=xa(this.prototype,e)??{get(){return this[r]},set(o){this[r]=o}};return{get:n,set(o){const l=n?.call(this);a?.call(this,o),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??vs}static _$Ei(){if(this.hasOwnProperty(qe("elementProperties")))return;const e=Sa(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(qe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(qe("properties"))){const r=this.properties,s=[...Ma(r),...Ca(r)];for(const n of s)this.createProperty(n,r[n])}const e=this[Symbol.metadata];if(e!==null){const r=litPropertyMetadata.get(e);if(r!==void 0)for(const[s,n]of r)this.elementProperties.set(s,n)}this._$Eh=new Map;for(const[r,s]of this.elementProperties){const n=this._$Eu(r,s);n!==void 0&&this._$Eh.set(n,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const r=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const n of s)r.unshift(ms(n))}else e!==void 0&&r.push(ms(e));return r}static _$Eu(e,r){const s=r.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,r=this.constructor.elementProperties;for(const s of r.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return wa(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,s){this._$AK(e,s)}_$ET(e,r){const s=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,s);if(n!==void 0&&s.reflect===!0){const a=(s.converter?.toAttribute!==void 0?s.converter:_t).toAttribute(r,s.type);this._$Em=e,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,r){const s=this.constructor,n=s._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const a=s.getPropertyOptions(n),o=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:_t;this._$Em=n;const l=o.fromAttribute(r,a.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(e,r,s,n=!1,a){if(e!==void 0){const o=this.constructor;if(n===!1&&(a=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??Jr)(a,r)||s.useDefault&&s.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,r,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:s,reflect:n,wrapped:a},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??r??this[e]),a!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(r=void 0),this._$AL.set(e,r)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}const s=this.constructor.elementProperties;if(s.size>0)for(const[n,a]of s){const{wrapped:o}=a,l=this[n];o!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,a,l)}}let e=!1;const r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(r)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(e){}firstUpdated(e){}};Oe.elementStyles=[],Oe.shadowRootOptions={mode:"open"},Oe[qe("elementProperties")]=new Map,Oe[qe("finalized")]=new Map,Aa?.({ReactiveElement:Oe}),(Pt.reactiveElementVersions??=[]).push("2.1.2");const Vr=globalThis,ys=t=>t,$t=Vr.trustedTypes,ws=$t?$t.createPolicy("lit-html",{createHTML:t=>t}):void 0,kn="$lit$",ie=`lit$${Math.random().toFixed(9).slice(2)}$`,En="?"+ie,ka=`<${En}>`,ve=document,Je=()=>ve.createComment(""),Ve=t=>t===null||typeof t!="object"&&typeof t!="function",Kr=Array.isArray,Ea=t=>Kr(t)||typeof t?.[Symbol.iterator]=="function",Ut=`[
\f\r]`,Ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_s=/-->/g,$s=/>/g,fe=RegExp(`>|${Ut}(?:([^\\s"'>=/]+)(${Ut}*=${Ut}*(?:[^
\f\r"'\`<>=]|("|')|))|$)`,"g"),xs=/'/g,Ms=/"/g,Pn=/^(?:script|style|textarea|title)$/i,Pa=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),$=Pa(1),ke=Symbol.for("lit-noChange"),D=Symbol.for("lit-nothing"),Cs=new WeakMap,me=ve.createTreeWalker(ve,129);function Ln(t,e){if(!Kr(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ws!==void 0?ws.createHTML(e):e}const La=(t,e)=>{const r=t.length-1,s=[];let n,a=e===2?"<svg>":e===3?"<math>":"",o=Ne;for(let l=0;l<r;l++){const i=t[l];let c,h,u=-1,d=0;for(;d<i.length&&(o.lastIndex=d,h=o.exec(i),h!==null);)d=o.lastIndex,o===Ne?h[1]==="!--"?o=_s:h[1]!==void 0?o=$s:h[2]!==void 0?(Pn.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=fe):h[3]!==void 0&&(o=fe):o===fe?h[0]===">"?(o=n??Ne,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,c=h[1],o=h[3]===void 0?fe:h[3]==='"'?Ms:xs):o===Ms||o===xs?o=fe:o===_s||o===$s?o=Ne:(o=fe,n=void 0);const p=o===fe&&t[l+1].startsWith("/>")?" ":"";a+=o===Ne?i+ka:u>=0?(s.push(c),i.slice(0,u)+kn+i.slice(u)+ie+p):i+ie+(u===-2?l:p)}return[Ln(t,a+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]};class Ke{constructor({strings:e,_$litType$:r},s){let n;this.parts=[];let a=0,o=0;const l=e.length-1,i=this.parts,[c,h]=La(e,r);if(this.el=Ke.createElement(c,s),me.currentNode=this.el.content,r===2||r===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=me.nextNode())!==null&&i.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(const u of n.getAttributeNames())if(u.endsWith(kn)){const d=h[o++],p=n.getAttribute(u).split(ie),f=/([.?@])?(.*)/.exec(d);i.push({type:1,index:a,name:f[2],strings:p,ctor:f[1]==="."?Ra:f[1]==="?"?za:f[1]==="@"?Ba:Lt}),n.removeAttribute(u)}else u.startsWith(ie)&&(i.push({type:6,index:a}),n.removeAttribute(u));if(Pn.test(n.tagName)){const u=n.textContent.split(ie),d=u.length-1;if(d>0){n.textContent=$t?$t.emptyScript:"";for(let p=0;p<d;p++)n.append(u[p],Je()),me.nextNode(),i.push({type:2,index:++a});n.append(u[d],Je())}}}else if(n.nodeType===8)if(n.data===En)i.push({type:2,index:a});else{let u=-1;for(;(u=n.data.indexOf(ie,u+1))!==-1;)i.push({type:7,index:a}),u+=ie.length-1}a++}}static createElement(e,r){const s=ve.createElement("template");return s.innerHTML=e,s}}function Ee(t,e,r=t,s){if(e===ke)return e;let n=s!==void 0?r._$Co?.[s]:r._$Cl;const a=Ve(e)?void 0:e._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(t),n._$AT(t,r,s)),s!==void 0?(r._$Co??=[])[s]=n:r._$Cl=n),n!==void 0&&(e=Ee(t,n._$AS(t,e.values),n,s)),e}class Da{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:r},parts:s}=this._$AD,n=(e?.creationScope??ve).importNode(r,!0);me.currentNode=n;let a=me.nextNode(),o=0,l=0,i=s[0];for(;i!==void 0;){if(o===i.index){let c;i.type===2?c=new st(a,a.nextSibling,this,e):i.type===1?c=new i.ctor(a,i.name,i.strings,this,e):i.type===6&&(c=new ja(a,this,e)),this._$AV.push(c),i=s[++l]}o!==i?.index&&(a=me.nextNode(),o++)}return me.currentNode=ve,n}p(e){let r=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,r),r+=s.strings.length-2):s._$AI(e[r])),r++}}class st{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,s,n){this.type=2,this._$AH=D,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=s,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=Ee(this,e,r),Ve(e)?e===D||e==null||e===""?(this._$AH!==D&&this._$AR(),this._$AH=D):e!==this._$AH&&e!==ke&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ea(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==D&&Ve(this._$AH)?this._$AA.nextSibling.data=e:this.T(ve.createTextNode(e)),this._$AH=e}$(e){const{values:r,_$litType$:s}=e,n=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=Ke.createElement(Ln(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===n)this._$AH.p(r);else{const a=new Da(n,this),o=a.u(this.options);a.p(r),this.T(o),this._$AH=a}}_$AC(e){let r=Cs.get(e.strings);return r===void 0&&Cs.set(e.strings,r=new Ke(e)),r}k(e){Kr(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let s,n=0;for(const a of e)n===r.length?r.push(s=new st(this.O(Je()),this.O(Je()),this,this.options)):s=r[n],s._$AI(a),n++;n<r.length&&(this._$AR(s&&s._$AB.nextSibling,n),r.length=n)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){const s=ys(e).nextSibling;ys(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Lt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,s,n,a){this.type=1,this._$AH=D,this._$AN=void 0,this.element=e,this.name=r,this._$AM=n,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=D}_$AI(e,r=this,s,n){const a=this.strings;let o=!1;if(a===void 0)e=Ee(this,e,r,0),o=!Ve(e)||e!==this._$AH&&e!==ke,o&&(this._$AH=e);else{const l=e;let i,c;for(e=a[0],i=0;i<a.length-1;i++)c=Ee(this,l[s+i],r,i),c===ke&&(c=this._$AH[i]),o||=!Ve(c)||c!==this._$AH[i],c===D?e=D:e!==D&&(e+=(c??"")+a[i+1]),this._$AH[i]=c}o&&!n&&this.j(e)}j(e){e===D?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Ra extends Lt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===D?void 0:e}}class za extends Lt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==D)}}class Ba extends Lt{constructor(e,r,s,n,a){super(e,r,s,n,a),this.type=5}_$AI(e,r=this){if((e=Ee(this,e,r,0)??D)===ke)return;const s=this._$AH,n=e===D&&s!==D||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,a=e!==D&&(s===D||n);n&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ja{constructor(e,r,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){Ee(this,e)}}const Ta=Vr.litHtmlPolyfillSupport;Ta?.(Ke,st),(Vr.litHtmlVersions??=[]).push("3.3.2");const Ha=(t,e,r)=>{const s=r?.renderBefore??e;let n=s._$litPart$;if(n===void 0){const a=r?.renderBefore??null;s._$litPart$=n=new st(e.insertBefore(Je(),a),a,void 0,r??{})}return n._$AI(t),n};const Qr=globalThis;let x=class extends Oe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ha(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ke}};x._$litElement$=!0,x.finalized=!0,Qr.litElementHydrateSupport?.({LitElement:x});const Ia=Qr.litElementPolyfillSupport;Ia?.({LitElement:x});(Qr.litElementVersions??=[]).push("4.2.2");const C=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};const Na={attribute:!0,type:String,converter:_t,reflect:!1,hasChanged:Jr},Ga=(t=Na,e,r)=>{const{kind:s,metadata:n}=r;let a=globalThis.litPropertyMetadata.get(n);if(a===void 0&&globalThis.litPropertyMetadata.set(n,a=new Map),s==="setter"&&((t=Object.create(t)).wrapped=!0),a.set(r.name,t),s==="accessor"){const{name:o}=r;return{set(l){const i=e.get.call(this);e.set.call(this,l),this.requestUpdate(o,i,t,!0,l)},init(l){return l!==void 0&&this.C(o,void 0,t,l),l}}}if(s==="setter"){const{name:o}=r;return function(l){const i=this[o];e.call(this,l),this.requestUpdate(o,i,t,!0,l)}}throw Error("Unsupported decorator location: "+s)};function Q(t){return(e,r)=>typeof r=="object"?Ga(t,e,r):((s,n,a)=>{const o=n.hasOwnProperty(a);return n.constructor.createProperty(a,s),o?Object.getOwnPropertyDescriptor(n,a):void 0})(t,e,r)}function Dt(t){return Q({...t,state:!0,attribute:!1})}const Pe=.618,Ss="wise-widgets-color-scales",Os="wise-widgets-global-settings",Wa=["oklch","hex"],Ua={swatchCount:11,distributionType:"manual",gamma:Pe,autoChromaScaling:!0,swatchSteps:[4,10,20,30,40,50,60,70,80,90,96]},qt=[{id:"1",scaleName:"major",sourceFormat:"hex",sourceColor:"#8854D0",swatchCount:11,distributionType:"manual",swatchSteps:[4,10,20,30,40,50,60,70,80,90,96],rangeMin:0,rangeMax:100,gamma:Pe,autoChromaScaling:!0,useGlobalConfig:!0},{id:"2",scaleName:"minor",sourceFormat:"hex",sourceColor:"#778CA3",swatchCount:11,distributionType:"manual",swatchSteps:[4,10,20,30,40,50,60,70,80,90,96],rangeMin:0,rangeMax:100,gamma:Pe,autoChromaScaling:!0,useGlobalConfig:!0}];function Ge(t,e){let r=t.length,s,n,a=!1,o=!1;Array.isArray(t[0])?s=t:(s=[t],r=s.length,a=!0),Array.isArray(e[0])?n=e:(n=e.length>0?e.map(h=>[h]):[[]],o=!0);let l=n[0].length,i=n[0].map((h,u)=>n.map(d=>d[u])),c=s.map(h=>i.map(u=>{let d=0;if(!Array.isArray(h)){for(let p of u)d+=h*p;return d}for(let p=0;p<h.length;p++)d+=h[p]*(u[p]||0);return d}));return r===1&&a&&(c=c[0]),l===1&&o?r===1&&a?c[0]:c.map(h=>h[0]):c}function Ft(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function P(t,e,r=[0,0,0]){const s=Ft(t,e[0]),n=Ft(t,e[1]),a=Ft(t,e[2]);return r[0]=s,r[1]=n,r[2]=a,r}function Te(t){return le(t)==="string"}function le(t){return(Object.prototype.toString.call(t).match(/^\[object\s+(.*?)\]$/)[1]||"").toLowerCase()}function es(t,{precision:e=16,unit:r}){return O(t)?"none":(t=+ts(t,e),t+(r??""))}function O(t){return t===null}function R(t){return O(t)?0:t}function ts(t,e){if(t===0)return 0;let r=~~t,s=0;r&&e&&(s=~~Math.log10(Math.abs(r))+1);const n=10**(e-s);return Math.floor(t*n+.5)/n}function Qe(t,e,r){return isNaN(t)?e:isNaN(e)?t:t+(e-t)*r}function Dn(t,e,r){return(r-t)/(e-t)}function or(t,e,r){return!t||!e||t===e||t[0]===e[0]&&t[1]===e[1]||isNaN(r)||r===null?r:Qe(e[0],e[1],Dn(t[0],t[1],r))}function Rt(t,e,r){return Math.max(Math.min(r,e),t)}function zt(t,e){return Math.sign(t)===Math.sign(e)?t:-t}function z(t,e){return zt(Math.abs(t)**e,t)}function rs(t,e){return e===0?0:t/e}function Rn(t,e,r=0,s=t.length){for(;r<s;){const n=r+s>>1;t[n]<e?r=n+1:s=n}return r}function Le(t,e){if(t instanceof e)return!0;const r=e.name;for(;t;){const s=Object.getPrototypeOf(t),n=s?.constructor?.name;if(n===r)return!0;if(!n||n==="Object")return!1;t=s}return!1}var qa=Object.freeze({__proto__:null,bisectLeft:Rn,clamp:Rt,copySign:zt,interpolate:Qe,interpolateInv:Dn,isInstance:Le,isNone:O,isString:Te,mapRange:or,multiplyMatrices:Ge,multiply_v3_m3x3:P,serializeNumber:es,skipNone:R,spow:z,toPrecision:ts,type:le,zdiv:rs});class Fa{add(e,r,s){if(typeof arguments[0]!="string"){for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1]);return}(Array.isArray(e)?e:[e]).forEach(function(n){this[n]=this[n]||[],r&&this[n][s?"unshift":"push"](r)},this)}run(e,r){this[e]=this[e]||[],this[e].forEach(function(s){s.call(r&&r.context?r.context:r,r)})}}const ue=new Fa;var X={gamut_mapping:"css",precision:5,deltaE:"76",verbose:"production".toLowerCase()!=="test",warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}};class As{type;coordMeta;coordRange;range;constructor(e,r){if(typeof e=="object"&&(this.coordMeta=e),r&&(this.coordMeta=r,this.coordRange=r.range??r.refRange),typeof e=="string"){let s=e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!s)throw new TypeError(`Cannot parse ${e} as a type definition.`);this.type=s.groups.type;let{min:n,max:a}=s.groups;(n||a)&&(this.range=[+n,+a])}}get computedRange(){return this.range?this.range:this.type==="<percentage>"?this.percentageRange():this.type==="<angle>"?[0,360]:null}get unit(){return this.type==="<percentage>"?"%":this.type==="<angle>"?"deg":""}resolve(e){if(this.type==="<angle>")return e;let r=this.computedRange,s=this.coordRange;return this.type==="<percentage>"&&(s??=this.percentageRange()),or(r,s,e)}serialize(e,r){let s=this.type==="<percentage>"?this.percentageRange(100):this.computedRange,n=this.unit;return e=or(this.coordRange,s,e),es(e,{unit:n,precision:r})}toString(){let e=this.type;if(this.range){let[r="",s=""]=this.range;e+=`[${r},${s}]`}return e}percentageRange(e=1){let r;return this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?r=[0,1]:r=[-1,1],[r[0]*e,r[1]*e]}static get(e,r){return Le(e,this)?e:new this(e,r)}}const Yt=Symbol("instance");class xt{type;name;spaceCoords;coords;id;alpha;constructor(e,r=e.space){e[Yt]=this,this.type="function",this.name="color",Object.assign(this,e),this.space=r,this.type!=="custom"&&(this.spaceCoords=Object.values(r.coords),this.coords||(this.coords=this.spaceCoords.map(s=>{let n=["<number>","<percentage>"];return s.type==="angle"&&n.push("<angle>"),n})),this.coords=this.coords.map((s,n)=>{let a=this.spaceCoords[n];return typeof s=="string"&&(s=s.trim().split(/\s*\|\s*/)),s.map(o=>As.get(o,a))}))}serializeCoords(e,r,s){return s=e.map((n,a)=>As.get(s?.[a]??this.coords[a][0],this.spaceCoords[a])),e.map((n,a)=>s[a].serialize(n,r))}coerceCoords(e,r){return Object.entries(this.space.coords).map(([s,n],a)=>{let o=e[a];if(O(o)||isNaN(o))return o;let l=r[a],i=this.coords[a].find(c=>c.type==l);if(!i){let c=n.name||s;throw new TypeError(`${l??o?.raw??o} not allowed for ${c} in ${this.name}()`)}return o=i.resolve(o),i.range&&(r[a]=i.toString()),o})}canSerialize(){return this.type==="function"||this.serialize}parse(e){return null}static get(e,...r){return!e||Le(e,this)?e:e[Yt]?e[Yt]:new xt(e,...r)}}const N={D50:[.3457/.3585,1,(1-.3457-.3585)/.3585],D65:[.3127/.329,1,(1-.3127-.329)/.329]};function ir(t){return Array.isArray(t)?t:N[t]}function Mt(t,e,r,s={}){if(t=ir(t),e=ir(e),!t||!e)throw new TypeError(`Missing white point to convert ${t?"":"from"}${!t&&!e?"/":""}${e?"":"to"}`);if(t===e)return r;let n={W1:t,W2:e,XYZ:r,options:s};if(ue.run("chromatic-adaptation-start",n),n.M||(n.W1===N.D65&&n.W2===N.D50?n.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:n.W1===N.D50&&n.W2===N.D65&&(n.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),ue.run("chromatic-adaptation-end",n),n.M)return P(n.XYZ,n.M);throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.")}function zn(t,e){let r={str:String(t)?.trim(),options:e};if(ue.run("parse-start",r),r.color)return r.color;r.parsed=Xa(r.str);let s,n=r.options?r.options.parseMeta??r.options.meta:null;if(r.parsed){let a=r.parsed.name,o,l,i=r.parsed.args,c=i.map((d,p)=>r.parsed.argMeta[p]?.type);if(a==="color"){let d=i.shift();c.shift();let p=d.startsWith("--")?d.substring(2):`--${d}`,f=[d,p];if(o=g.findFormat({name:a,id:f,type:"function"}),!o){let b,m=d in g.registry?d:p;if(m in g.registry){let w=g.registry[m].formats?.color?.id;w&&(b=`Did you mean ${t.replace("color("+d,"color("+w)}?`)}throw new TypeError(`Cannot parse ${r.str}. `+(b??"Missing a plugin?"))}l=o.space,o.id.startsWith("--")&&!d.startsWith("--")&&X.warn(`${l.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${o.id}) instead of color(${d}).`),d.startsWith("--")&&!o.id.startsWith("--")&&X.warn(`${l.name} is a standard space and supported in the CSS spec. Use color(${o.id}) instead of prefixed color(${d}).`)}else o=g.findFormat({name:a,type:"function"}),l=o.space;n&&Object.assign(n,{format:o,formatId:o.name,types:c,commas:r.parsed.commas});let h=1;r.parsed.lastAlpha&&(h=r.parsed.args.pop(),n&&(n.alphaType=c.pop()));let u=o.coords.length;if(i.length!==u)throw new TypeError(`Expected ${u} coordinates for ${l.id} in ${r.str}), got ${i.length}`);i=o.coerceCoords(i,c),s={spaceId:l.id,coords:i,alpha:h}}else e:for(let a of g.all)for(let o in a.formats){let l=a.formats[o];if(l.type!=="custom"||l.test&&!l.test(r.str))continue;let i=a.getFormat(l),c=i.parse(r.str);if(c){n&&Object.assign(n,{format:i,formatId:o}),s=c;break e}}if(!s)throw new TypeError(`Could not parse ${t} as a color. Missing a plugin?`);return s.alpha=O(s.alpha)?s.alpha:s.alpha===void 0?1:Rt(0,s.alpha,1),s}const Bn={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},Ct={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(Bn).join("|")})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function Ya(t){let e={},r=t.match(Ct.unitValue)?.[0],s=e.raw=t;return r?(e.type=r==="%"?"<percentage>":"<angle>",e.unit=r,e.unitless=Number(s.slice(0,-r.length)),s=e.unitless*Bn[r]):Ct.number.test(s)?(s=Number(s),e.type="<number>"):s==="none"?s=null:s==="NaN"||s==="calc(NaN)"?(s=NaN,e.type="<number>"):e.type="<ident>",{value:s,meta:e}}function Xa(t){if(!t)return;t=t.trim();let e=t.match(Ct.function);if(e){let r=[],s=[],n=!1,a=e[1].toLowerCase(),o=e[2].replace(Ct.singleArgument,(l,i)=>{let{value:c,meta:h}=Ya(i);return(l.startsWith("/")||a!=="color"&&r.length===3)&&(n=!0),r.push(c),s.push(h),""});return{name:a,args:r,argMeta:s,lastAlpha:n,commas:o.includes(","),rawName:e[1],rawArgs:e[2]}}}function _(t,e){if(Array.isArray(t))return t.map(s=>_(s,e));if(!t)throw new TypeError("Empty color reference");Te(t)&&(t=zn(t,e));let r=t.space||t.spaceId;return typeof r=="string"&&(t.space=g.get(r)),t.alpha===void 0&&(t.alpha=1),t}const Za=75e-6;class g{constructor(e){this.id=e.id,this.name=e.name,this.base=e.base?g.get(e.base):null,this.aliases=e.aliases,this.base&&(this.fromBase=e.fromBase,this.toBase=e.toBase);let r=e.coords??this.base.coords;for(let n in r)"name"in r[n]||(r[n].name=n);this.coords=r;let s=e.white??this.base.white??"D65";this.white=ir(s),this.formats=e.formats??{};for(let n in this.formats){let a=this.formats[n];a.type||="function",a.name||=n}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:e.cssId||this.id}),e.gamutSpace?this.gamutSpace=e.gamutSpace==="self"?this:g.get(e.gamutSpace):this.isPolar?this.gamutSpace=this.base:this.gamutSpace=this,this.gamutSpace.isUnbounded&&(this.inGamut=(n,a)=>!0),this.referred=e.referred,Object.defineProperty(this,"path",{value:Ja(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),ue.run("colorspace-init-end",this)}inGamut(e,{epsilon:r=Za}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:r});let s=Object.values(this.coords);return e.every((n,a)=>{let o=s[a];if(o.type!=="angle"&&o.range){if(O(n))return!0;let[l,i]=o.range;return(l===void 0||n>=l-r)&&(i===void 0||n<=i+r)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!("range"in e))}get cssId(){return this.formats?.color?.id||this.id}get isPolar(){for(let e in this.coords)if(this.coords[e].type==="angle")return!0;return!1}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e=="string"&&(e=this.formats[e]);let r=xt.get(e,this);return r!==e&&e.name in this.formats&&(this.formats[e.name]=r),r}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(e,r){if(arguments.length===1){const l=_(e);[e,r]=[l.space,l.coords]}if(e=g.get(e),this.equals(e))return r;r=r.map(l=>O(l)?0:l);let s=this.path,n=e.path,a,o;for(let l=0;l<s.length&&s[l].equals(n[l]);l++)a=s[l],o=l;if(!a)throw new Error(`Cannot convert between color spaces ${this} and ${e}: no connection space was found`);for(let l=s.length-1;l>o;l--)r=s[l].toBase(r);for(let l=o+1;l<n.length;l++)r=n[l].fromBase(r);return r}from(e,r){if(arguments.length===1){const s=_(e);[e,r]=[s.space,s.coords]}return e=g.get(e),e.to(this,r)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let r in this.coords){let s=this.coords[r],n=s.range||s.refRange;e.push(n?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(g.registry))]}static register(e,r){if(arguments.length===1&&(r=arguments[0],e=r.id),r=this.get(r),this.registry[e]&&this.registry[e]!==r)throw new Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=r,arguments.length===1&&r.aliases)for(let s of r.aliases)this.register(s,r);return r}static get(e,...r){if(!e||Le(e,this))return e;if(le(e)==="string"){let n=g.registry[e.toLowerCase()];if(!n)throw new TypeError(`No color space found with id = "${e}"`);return n}if(r.length)return g.get(...r);throw new TypeError(`${e} is not a valid color space`)}static findFormat(e,r=g.all){if(!e)return null;typeof e=="string"&&(e={name:e});for(let s of r)for(let[n,a]of Object.entries(s.formats)){a.name??=n,a.type??="function";let o=(!e.name||a.name===e.name)&&(!e.type||a.type===e.type);if(e.id){let l=a.ids||[a.id],i=Array.isArray(e.id)?e.id:[e.id];o&&=i.some(c=>l.includes(c))}if(o){let l=xt.get(a,s);return l!==a&&(s.formats[a.name]=l),l}}return null}static resolveCoord(e,r){let s=le(e),n,a;if(s==="string"?e.includes(".")?[n,a]=e.split("."):[n,a]=[,e]:Array.isArray(e)?[n,a]=e:(n=e.space,a=e.coordId),n=g.get(n),n||(n=r),!n)throw new TypeError(`Cannot resolve coordinate reference ${e}: No color space specified and relative references are not allowed here`);if(s=le(a),s==="number"||s==="string"&&a>=0){let i=Object.entries(n.coords)[a];if(i)return{space:n,id:i[0],index:a,...i[1]}}n=g.get(n);let o=a.toLowerCase(),l=0;for(let i in n.coords){let c=n.coords[i];if(i.toLowerCase()===o||c.name?.toLowerCase()===o)return{space:n,id:i,index:l,...c};l++}throw new TypeError(`No "${a}" coordinate found in ${n.name}. Its coordinates are: ${Object.keys(n.coords).join(", ")}`)}static DEFAULT_FORMAT={type:"functions",name:"color"}}function Ja(t){let e=[t];for(let r=t;r=r.base;)e.push(r);return e}var H=new g({id:"xyz-d65",name:"XYZ D65",coords:{x:{refRange:[0,1],name:"X"},y:{refRange:[0,1],name:"Y"},z:{refRange:[0,1],name:"Z"}},white:"D65",formats:{color:{ids:["xyz-d65","xyz"]}},aliases:["xyz"]});class I extends g{constructor(e){e.coords||(e.coords={r:{range:[0,1],name:"Red"},g:{range:[0,1],name:"Green"},b:{range:[0,1],name:"Blue"}}),e.base||(e.base=H),e.toXYZ_M&&e.fromXYZ_M&&(e.toBase??=r=>{let s=P(r,e.toXYZ_M);return this.white!==this.base.white&&(s=Mt(this.white,this.base.white,s)),s},e.fromBase??=r=>(r=Mt(this.base.white,this.white,r),P(r,e.fromXYZ_M))),e.referred??="display",super(e)}}function jn(t,e={}){if(Array.isArray(t))return t.map(i=>jn(i,e));let{cssProperty:r="background-color",element:s,...n}=e,a=null;try{return _(t,n)}catch(i){a=i}let{CSS:o,getComputedStyle:l}=globalThis;if(Te(t)&&s&&o&&l&&o.supports(r,t)){let i=s.style[r];t!==i&&(s.style[r]=t);let c=l(s).getPropertyValue(r);if(t!==i&&(s.style[r]=i),c!==t)try{return _(c,n)}catch(h){a=h}else a={message:"Color value is a valid CSS color, but it could not be resolved :("}}return e.errorMeta&&(e.errorMeta.error=a),null}function nt(t,e){t=_(t);let r=g.get(e,e?.space),s=e?.precision,n;return!r||t.space.equals(r)?n=t.coords.slice():n=r.from(t),s===void 0?n:n.map(a=>ts(a,s))}function F(t,e){if(t=_(t),e==="alpha")return t.alpha??1;let{space:r,index:s}=g.resolveCoord(e,t.space);return nt(t,r)[s]}function ss(t,e,r,s){return t=_(t),Array.isArray(e)&&([e,r,s]=[t.space,e,r]),e=g.get(e),t.coords=e===t.space?r.slice():e.to(t.space,r),s!==void 0&&(t.alpha=s),t}ss.returns="color";function re(t,e,r){if(t=_(t),arguments.length===2&&le(arguments[1])==="object"){let s=arguments[1];for(let n in s)re(t,n,s[n])}else if(typeof r=="function"&&(r=r(F(t,e))),e==="alpha")t.alpha=r;else{let{space:s,index:n}=g.resolveCoord(e,t.space),a=nt(t,s);a[n]=r,ss(t,s,a)}return t}re.returns="color";var ns=new g({id:"xyz-d50",name:"XYZ D50",white:"D50",base:H,fromBase:t=>Mt(H.white,"D50",t),toBase:t=>Mt("D50",H.white,t)});const Va=216/24389,ks=24/116,ct=24389/27;let Xt=N.D50;var Y=new g({id:"lab",name:"Lab",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Xt,base:ns,fromBase(t){let r=t.map((o,l)=>o/Xt[l]).map(o=>o>Va?Math.cbrt(o):(ct*o+16)/116),s=116*r[1]-16,n=500*(r[0]-r[1]),a=200*(r[1]-r[2]);return[s,n,a]},toBase(t){let[e,r,s]=t,n=[];return n[1]=(e+16)/116,n[0]=r/500+n[1],n[2]=n[1]-s/200,[n[0]>ks?Math.pow(n[0],3):(116*n[0]-16)/ct,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/ct,n[2]>ks?Math.pow(n[2],3):(116*n[2]-16)/ct].map((o,l)=>o*Xt[l])},formats:{lab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function J(t){return typeof t!="number"?t:(t%360+360)%360}function Tn(t,e){let[r,s]=e,n=O(r),a=O(s);if(n&&a)return[r,s];if(n?r=s:a&&(s=r),t==="raw")return e;r=J(r),s=J(s);let o=s-r;return t==="increasing"?o<0&&(s+=360):t==="decreasing"?o>0&&(r+=360):t==="longer"?-180<o&&o<180&&(o>0?r+=360:s+=360):t==="shorter"&&(o>180?r+=360:o<-180&&(s+=360)),[r,s]}var Z=new g({id:"lch",name:"LCH",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,150],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:Y,fromBase(t){if(this.ε===void 0){let l=Object.values(this.base.coords)[1].refRange,i=l[1]-l[0];this.ε=i/1e5}let[e,r,s]=t,n=Math.abs(r)<this.ε&&Math.abs(s)<this.ε,a=n?null:J(Math.atan2(s,r)*180/Math.PI),o=n?0:Math.sqrt(r**2+s**2);return[e,o,a]},toBase(t){let[e,r,s]=t,n=null,a=null;return O(s)||(r=r<0?0:r,n=r*Math.cos(s*Math.PI/180),a=r*Math.sin(s*Math.PI/180)),[e,n,a]},formats:{lch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});const Es=25**7,St=Math.PI,Ps=180/St,xe=St/180;function Ls(t){const e=t*t;return e*e*e*t}function Hn(t,e,{kL:r=1,kC:s=1,kH:n=1}={}){[t,e]=_([t,e]);let[a,o,l]=Y.from(t),i=Z.from(Y,[a,o,l])[1],[c,h,u]=Y.from(e),d=Z.from(Y,[c,h,u])[1];i<0&&(i=0),d<0&&(d=0);let p=(i+d)/2,f=Ls(p),b=.5*(1-Math.sqrt(f/(f+Es))),m=(1+b)*o,w=(1+b)*h,v=Math.sqrt(m**2+l**2),y=Math.sqrt(w**2+u**2),S=m===0&&l===0?0:Math.atan2(l,m),E=w===0&&u===0?0:Math.atan2(u,w);S<0&&(S+=2*St),E<0&&(E+=2*St),S*=Ps,E*=Ps;let G=c-a,W=y-v,L=E-S,U=S+E,ne=Math.abs(L),V;v*y===0?V=0:ne<=180?V=L:L>180?V=L-360:L<-180?V=L+360:X.warn("the unthinkable has happened");let ee=2*Math.sqrt(y*v)*Math.sin(V*xe/2),ae=(a+c)/2,te=(v+y)/2,He=Ls(te),q;v*y===0?q=U:ne<=180?q=U/2:U<360?q=(U+360)/2:q=(U-360)/2;let ot=(ae-50)**2,it=1+.015*ot/Math.sqrt(20+ot),_e=1+.045*te,oe=1;oe-=.17*Math.cos((q-30)*xe),oe+=.24*Math.cos(2*q*xe),oe+=.32*Math.cos((3*q+6)*xe),oe-=.2*Math.cos((4*q-63)*xe);let $e=1+.015*te*oe,Nt=30*Math.exp(-1*((q-275)/25)**2),lt=2*Math.sqrt(He/(He+Es)),Ie=-1*Math.sin(2*Nt*xe)*lt,pe=(G/(r*it))**2;return pe+=(W/(s*_e))**2,pe+=(ee/(n*$e))**2,pe+=Ie*(W/(s*_e))*(ee/(n*$e)),Math.sqrt(pe)}const Ka=[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],Qa=[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],eo=[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],ce=[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]];var K=new g({id:"oklab",name:"Oklab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:H,fromBase(t){let e=P(t,Ka);return e[0]=Math.cbrt(e[0]),e[1]=Math.cbrt(e[1]),e[2]=Math.cbrt(e[2]),P(e,eo,e)},toBase(t){let e=P(t,ce);return e[0]=e[0]**3,e[1]=e[1]**3,e[2]=e[2]**3,P(e,Qa,e)},formats:{oklab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function lr(t,e){[t,e]=_([t,e]);let[r,s,n]=K.from(t),[a,o,l]=K.from(e),i=r-a,c=s-o,h=n-l;return Math.sqrt(i**2+c**2+h**2)}const to=75e-6;function be(t,e,{epsilon:r=to}={}){t=_(t),e||(e=t.space),e=g.get(e);let s=t.coords;return e!==t.space&&(s=e.from(t)),e.inGamut(s,{epsilon:r})}function De(t){return{space:t.space,coords:t.coords.slice(),alpha:t.alpha}}function In(t,e,r="lab"){r=g.get(r);let s=r.from(t),n=r.from(e);return Math.sqrt(s.reduce((a,o,l)=>{let i=n[l];return O(o)||O(i)?a:a+(i-o)**2},0))}function ro(t,e){return In(t,e,"lab")}const so=Math.PI,Ds=so/180;function no(t,e,{l:r=2,c:s=1}={}){[t,e]=_([t,e]);let[n,a,o]=Y.from(t),[,l,i]=Z.from(Y,[n,a,o]),[c,h,u]=Y.from(e),d=Z.from(Y,[c,h,u])[1];l<0&&(l=0),d<0&&(d=0);let p=n-c,f=l-d,b=a-h,m=o-u,w=b**2+m**2-f**2,v=.511;n>=16&&(v=.040975*n/(1+.01765*n));let y=.0638*l/(1+.0131*l)+.638,S;O(i)&&(i=0),i>=164&&i<=345?S=.56+Math.abs(.2*Math.cos((i+168)*Ds)):S=.36+Math.abs(.4*Math.cos((i+35)*Ds));let E=Math.pow(l,4),G=Math.sqrt(E/(E+1900)),W=y*(G*S+1-G),L=(p/(r*v))**2;return L+=(f/(s*y))**2,L+=w/W**2,Math.sqrt(L)}const Rs=203;var as=new g({id:"xyz-abs-d65",cssId:"--xyz-abs-d65",name:"Absolute XYZ D65",coords:{x:{refRange:[0,9504.7],name:"Xa"},y:{refRange:[0,1e4],name:"Ya"},z:{refRange:[0,10888.3],name:"Za"}},base:H,fromBase(t){return t.map(e=>e*Rs)},toBase(t){return t.map(e=>e/Rs)}});const ut=1.15,ht=.66,zs=2610/2**14,ao=2**14/2610,Bs=3424/2**12,js=2413/2**7,Ts=2392/2**7,oo=1.7*2523/2**5,Hs=2**5/(1.7*2523),dt=-.56,Zt=16295499532821565e-27,io=[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],lo=[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],co=[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],uo=[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]];var Nn=new g({id:"jzazbz",name:"Jzazbz",coords:{jz:{refRange:[0,1],name:"Jz"},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:as,fromBase(t){let[e,r,s]=t,n=ut*e-(ut-1)*s,a=ht*r-(ht-1)*e,l=P([n,a,s],io).map(function(d){let p=Bs+js*z(d/1e4,zs),f=1+Ts*z(d/1e4,zs);return z(p/f,oo)}),[i,c,h]=P(l,co);return[(1+dt)*i/(1+dt*i)-Zt,c,h]},toBase(t){let[e,r,s]=t,n=(e+Zt)/(1+dt-dt*(e+Zt)),o=P([n,r,s],uo).map(function(d){let p=Bs-z(d,Hs),f=Ts*z(d,Hs)-js;return 1e4*z(p/f,ao)}),[l,i,c]=P(o,lo),h=(l+(ut-1)*c)/ut,u=(i+(ht-1)*h)/ht;return[h,u,c]},formats:{jzazbz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),cr=new g({id:"jzczhz",name:"JzCzHz",coords:{jz:{refRange:[0,1],name:"Jz"},cz:{refRange:[0,.26],name:"Chroma"},hz:{refRange:[0,360],type:"angle",name:"Hue"}},base:Nn,fromBase:Z.fromBase,toBase:Z.toBase,formats:{jzczhz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function ho(t,e){[t,e]=_([t,e]);let[r,s,n]=cr.from(t),[a,o,l]=cr.from(e),i=r-a,c=s-o;O(n)&&O(l)?(n=0,l=0):O(n)?n=l:O(l)&&(l=n);let h=n-l,u=2*Math.sqrt(s*o)*Math.sin(h/2*(Math.PI/180));return Math.sqrt(i**2+c**2+u**2)}const Gn=3424/4096,Wn=2413/128,Un=2392/128,Is=2610/16384,po=2523/32,fo=16384/2610,Ns=32/2523,go=[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],mo=[[2048/4096,2048/4096,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],bo=[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],vo=[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]];var ur=new g({id:"ictcp",name:"ICTCP",coords:{i:{refRange:[0,1],name:"I"},ct:{refRange:[-.5,.5],name:"CT"},cp:{refRange:[-.5,.5],name:"CP"}},base:as,fromBase(t){let e=P(t,go);return yo(e)},toBase(t){let e=wo(t);return P(e,vo)},formats:{ictcp:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function yo(t){let e=t.map(function(r){let s=Gn+Wn*(r/1e4)**Is,n=1+Un*(r/1e4)**Is;return(s/n)**po});return P(e,mo)}function wo(t){return P(t,bo).map(function(s){let n=Math.max(s**Ns-Gn,0),a=Wn-Un*s**Ns;return 1e4*(n/a)**fo})}function _o(t,e){[t,e]=_([t,e]);let[r,s,n]=ur.from(t),[a,o,l]=ur.from(e);return 720*Math.sqrt((r-a)**2+.25*(s-o)**2+(n-l)**2)}function $o(t,e){[t,e]=_([t,e]);let r=2,[s,n,a]=K.from(t),[o,l,i]=K.from(e),c=s-o,h=r*(n-l),u=r*(a-i);return Math.sqrt(c**2+h**2+u**2)}const xo=N.D65,qn=.42,Gs=1/qn,Jt=2*Math.PI,Fn=[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],Mo=[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],Co=[[460,451,288],[460,-891,-261],[460,-220,-6300]],So={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},ge={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},Oo=180/Math.PI,Ws=Math.PI/180;function Yn(t,e){return t.map(s=>{const n=z(e*Math.abs(s)*.01,qn);return 400*zt(n,s)/(n+27.13)})}function Ao(t,e){const r=100/e*27.13**Gs;return t.map(s=>{const n=Math.abs(s);return zt(r*z(n/(400-n),Gs),s)})}function ko(t){let e=J(t);e<=ge.h[0]&&(e+=360);const r=Rn(ge.h,e)-1,[s,n]=ge.h.slice(r,r+2),[a,o]=ge.e.slice(r,r+2),l=ge.H[r],i=(e-s)/a;return l+100*i/(i+(n-e)/o)}function Eo(t){let e=(t%400+400)%400;const r=Math.floor(.01*e);e=e%100;const[s,n]=ge.h.slice(r,r+2),[a,o]=ge.e.slice(r,r+2);return J((e*(o*s-a*n)-100*s*o)/(e*(o-a)-100*o))}function Xn(t,e,r,s,n){const a={};a.discounting=n,a.refWhite=t,a.surround=s;const o=t.map(m=>m*100);a.la=e,a.yb=r;const l=o[1],i=P(o,Fn);let c=So[a.surround];const h=c[0];a.c=c[1],a.nc=c[2];const d=(1/(5*a.la+1))**4;a.fl=d*a.la+.1*(1-d)*(1-d)*Math.cbrt(5*a.la),a.flRoot=a.fl**.25,a.n=a.yb/l,a.z=1.48+Math.sqrt(a.n),a.nbb=.725*a.n**-.2,a.ncb=a.nbb;const p=Math.max(Math.min(h*(1-1/3.6*Math.exp((-a.la-42)/92)),1),0);a.dRgb=i.map(m=>Qe(1,l/m,p)),a.dRgbInv=a.dRgb.map(m=>1/m);const f=i.map((m,w)=>m*a.dRgb[w]),b=Yn(f,a.fl);return a.aW=a.nbb*(2*b[0]+b[1]+.05*b[2]),a}const Us=Xn(xo,64/Math.PI*.2,20,"average",!1);function hr(t,e){if(!(t.J!==void 0^t.Q!==void 0))throw new Error("Conversion requires one and only one: 'J' or 'Q'");if(!(t.C!==void 0^t.M!==void 0^t.s!==void 0))throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");if(!(t.h!==void 0^t.H!==void 0))throw new Error("Conversion requires one and only one: 'h' or 'H'");if(t.J===0||t.Q===0)return[0,0,0];let r=0;t.h!==void 0?r=J(t.h)*Ws:r=Eo(t.H)*Ws;const s=Math.cos(r),n=Math.sin(r);let a=0;t.J!==void 0?a=z(t.J,1/2)*.1:t.Q!==void 0&&(a=.25*e.c*t.Q/((e.aW+4)*e.flRoot));let o=0;t.C!==void 0?o=t.C/a:t.M!==void 0?o=t.M/e.flRoot/a:t.s!==void 0&&(o=4e-4*t.s**2*(e.aW+4)/e.c);const l=z(o*Math.pow(1.64-Math.pow(.29,e.n),-.73),10/9),i=.25*(Math.cos(r+2)+3.8),c=e.aW*z(a,2/e.c/e.z),h=5e4/13*e.nc*e.ncb*i,u=c/e.nbb,d=23*(u+.305)*rs(l,23*h+l*(11*s+108*n)),p=d*s,f=d*n,b=Ao(P([u,p,f],Co).map(m=>m*1/1403),e.fl);return P(b.map((m,w)=>m*e.dRgbInv[w]),Mo).map(m=>m/100)}function Zn(t,e){const r=t.map(y=>y*100),s=Yn(P(r,Fn).map((y,S)=>y*e.dRgb[S]),e.fl),n=s[0]+(-12*s[1]+s[2])/11,a=(s[0]+s[1]-2*s[2])/9,o=(Math.atan2(a,n)%Jt+Jt)%Jt,l=.25*(Math.cos(o+2)+3.8),i=5e4/13*e.nc*e.ncb*rs(l*Math.sqrt(n**2+a**2),s[0]+s[1]+1.05*s[2]+.305),c=z(i,.9)*Math.pow(1.64-Math.pow(.29,e.n),.73),h=e.nbb*(2*s[0]+s[1]+.05*s[2]),u=z(h/e.aW,.5*e.c*e.z),d=100*z(u,2),p=4/e.c*u*(e.aW+4)*e.flRoot,f=c*u,b=f*e.flRoot,m=J(o*Oo),w=ko(m),v=50*z(e.c*c/(e.aW+4),1/2);return{J:d,C:f,h:m,s:v,Q:p,M:b,H:w}}var Po=new g({id:"cam16-jmh",cssId:"--cam16-jmh",name:"CAM16-JMh",coords:{j:{refRange:[0,100],name:"J"},m:{refRange:[0,105],name:"Colorfulness"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:H,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);const e=Zn(t,Us),r=Math.abs(e.M)<this.ε;return[e.J,r?0:e.M,r?null:e.h]},toBase(t){return hr({J:t[0],M:t[1],h:t[2]},Us)}});const Lo=N.D65,Do=216/24389,Jn=24389/27;function Ro(t){return 116*(t>Do?Math.cbrt(t):(Jn*t+16)/116)-16}function dr(t){return t>8?Math.pow((t+16)/116,3):t/Jn}function zo(t,e){let[r,s,n]=t,a=[],o=0;if(n===0)return[0,0,0];let l=dr(n);n>0?o=.00379058511492914*n**2+.608983189401032*n+.9155088574762233:o=9514440756550361e-21*n**2+.08693057439788597*n-21.928975842194614;const i=2e-12,c=15;let h=0,u=1/0;for(;h<=c;){a=hr({J:o,C:s,h:r},e);const d=Math.abs(a[1]-l);if(d<u){if(d<=i)return a;u=d}o=o-(a[1]-l)*o/(2*a[1]),h+=1}return hr({J:o,C:s,h:r},e)}function Bo(t,e){const r=Ro(t[1]);if(r===0)return[0,0,0];const s=Zn(t,os);return[J(s.h),s.C,r]}const os=Xn(Lo,200/Math.PI*dr(50),dr(50)*100,"average",!1);var et=new g({id:"hct",name:"HCT",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},c:{refRange:[0,145],name:"Colorfulness"},t:{refRange:[0,100],name:"Tone"}},base:H,fromBase(t){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let e=Bo(t);return e[1]<this.ε&&(e[1]=0,e[0]=null),e},toBase(t){return zo(t,os)},formats:{color:{id:"--hct",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});const jo=Math.PI/180,qs=[1,.007,.0228];function Fs(t){t[1]<0&&(t=et.fromBase(et.toBase(t)));const e=Math.log(Math.max(1+qs[2]*t[1]*os.flRoot,1))/qs[2],r=t[0]*jo,s=e*Math.cos(r),n=e*Math.sin(r);return[t[2],s,n]}function To(t,e){[t,e]=_([t,e]);let[r,s,n]=Fs(et.from(t)),[a,o,l]=Fs(et.from(e));return Math.sqrt((r-a)**2+(s-o)**2+(n-l)**2)}var Re={deltaE76:ro,deltaECMC:no,deltaE2000:Hn,deltaEJz:ho,deltaEITP:_o,deltaEOK:lr,deltaEOK2:$o,deltaEHCT:To};function Ho(t){const e=t?Math.floor(Math.log10(Math.abs(t))):0;return Math.max(parseFloat(`1e${e-2}`),1e-6)}const Ys={hct:{method:"hct.c",jnd:2,deltaEMethod:"hct",blackWhiteClamp:{}},"hct-tonal":{method:"hct.c",jnd:0,deltaEMethod:"hct",blackWhiteClamp:{channel:"hct.t",min:0,max:100}}};function he(t,{method:e=X.gamut_mapping,space:r=void 0,deltaEMethod:s="",jnd:n=2,blackWhiteClamp:a=void 0}={}){if(t=_(t),Te(arguments[1])?r=arguments[1]:r||(r=t.space),r=g.get(r),be(t,r,{epsilon:0}))return t;let o;if(e==="css")o=Io(t,{space:r});else{if(e!=="clip"&&!be(t,r)){Object.prototype.hasOwnProperty.call(Ys,e)&&({method:e,jnd:n,deltaEMethod:s,blackWhiteClamp:a}=Ys[e]);let l=Hn;if(s!==""){for(let c in Re)if("deltae"+s.toLowerCase()===c.toLowerCase()){l=Re[c];break}}n===0&&(n=1e-16);let i=he(k(t,r),{method:"clip",space:r});if(l(t,i)>n){if(a&&Object.keys(a).length===3){let v=g.resolveCoord(a.channel),y=F(k(t,v.space),v.id);if(O(y)&&(y=0),y>=a.max)return k({space:"xyz-d65",coords:N.D65},t.space);if(y<=a.min)return k({space:"xyz-d65",coords:[0,0,0]},t.space)}let c=g.resolveCoord(e),h=c.space,u=c.id,d=k(t,h);d.coords.forEach((v,y)=>{O(v)&&(d.coords[y]=0)});let f=(c.range||c.refRange)[0],b=Ho(n),m=f,w=F(d,u);for(;w-m>b;){let v=De(d);v=he(v,{space:r,method:"clip"}),l(d,v)-n<b?m=F(d,u):w=F(d,u),re(d,u,(m+w)/2)}o=k(d,r)}else o=i}else o=k(t,r);if(e==="clip"||!be(o,r,{epsilon:0})){let l=Object.values(r.coords).map(i=>i.range||[]);o.coords=o.coords.map((i,c)=>{let[h,u]=l[c];return h!==void 0&&(i=Math.max(h,i)),u!==void 0&&(i=Math.min(i,u)),i})}}return r!==t.space&&(o=k(o,t.space)),t.coords=o.coords,t}he.returns="color";const Xs={WHITE:{space:K,coords:[1,0,0],alpha:1},BLACK:{space:K,coords:[0,0,0],alpha:1}};function Io(t,{space:e}={}){t=_(t),e||(e=t.space),e=g.get(e);const n=g.get("oklch");if(e.isUnbounded)return k(t,e);const a=k(t,n);let o=a.coords[0];if(o>=1){const f=k(Xs.WHITE,e);return f.alpha=t.alpha,k(f,e)}if(o<=0){const f=k(Xs.BLACK,e);return f.alpha=t.alpha,k(f,e)}if(be(a,e,{epsilon:0}))return k(a,e);function l(f){const b=k(f,e),m=Object.values(e.coords);return b.coords=b.coords.map((w,v)=>{if("range"in m[v]){const[y,S]=m[v].range;return Rt(y,w,S)}return w}),b}let i=0,c=a.coords[1],h=!0,u=De(a),d=l(u),p=lr(d,u);if(p<.02)return d;for(;c-i>1e-4;){const f=(i+c)/2;if(u.coords[1]=f,h&&be(u,e,{epsilon:0}))i=f;else if(d=l(u),p=lr(d,u),p<.02){if(.02-p<1e-4)break;h=!1,i=f}else c=f}return d}function k(t,e,{inGamut:r}={}){t=_(t),e=g.get(e);let s=e.from(t),n={space:e,coords:s,alpha:t.alpha};return r&&(n=he(n,r===!0?void 0:r)),n}k.returns="color";function Fe(t,e={}){let{precision:r=X.precision,format:s,inGamut:n=!0,coords:a,alpha:o,commas:l}=e,i,c=_(t),h=s,u=c.parseMeta;u&&!s&&(u.format.canSerialize()&&(s=u.format,h=u.formatId),a??=u.types,o??=u.alphaType,l??=u.commas),h&&(s=c.space.getFormat(s)??g.findFormat(h)),s||(s=c.space.getFormat("default")??g.DEFAULT_FORMAT,h=s.name),s&&s.space&&s.space!==c.space&&(c=k(c,s.space));let d=c.coords.slice();if(n||=s.toGamut,n&&!be(c)&&(d=he(De(c),n===!0?void 0:n).coords),s.type==="custom")if(s.serialize)i=s.serialize(d,c.alpha,e);else throw new TypeError(`format ${h} can only be used to parse colors, not for serialization`);else{let p=s.name||"color",f=s.serializeCoords(d,r,a);if(p==="color"){let y=s.id||s.ids?.[0]||c.space.cssId||c.space.id;f.unshift(y)}let b=c.alpha;o!==void 0&&typeof o!="object"&&(o=typeof o=="string"?{type:o}:{include:o});let m=o?.type??"<number>",w=o?.include===!0||s.alpha===!0||o?.include!==!1&&s.alpha!==!1&&b<1,v="";if(l??=s.commas,w){if(r!==null){let y;m==="<percentage>"&&(y="%",b*=100),b=es(b,{precision:r,unit:y})}v=`${l?",":" /"} ${b}`}i=`${p}(${f.join(l?", ":" ")}${v})`}return i}const No=[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],Go=[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]];var tt=new I({id:"rec2020-linear",cssId:"--rec2020-linear",name:"Linear REC.2020",white:"D65",toXYZ_M:No,fromXYZ_M:Go}),Vn=new I({id:"rec2020",name:"REC.2020",base:tt,toBase(t){return t.map(function(e){let r=e<0?-1:1,s=e*r;return r*Math.pow(s,2.4)})},fromBase(t){return t.map(function(e){let r=e<0?-1:1,s=e*r;return r*Math.pow(s,1/2.4)})}});const Wo=[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],Uo=[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]];var Kn=new I({id:"p3-linear",cssId:"display-p3-linear",name:"Linear P3",white:"D65",toXYZ_M:Wo,fromXYZ_M:Uo});const qo=[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],j=[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]];var Qn=new I({id:"srgb-linear",name:"Linear sRGB",white:"D65",toXYZ_M:qo,fromXYZ_M:j}),Zs={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[153/255,50/255,204/255],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,153/255],lightslategrey:[119/255,136/255,153/255],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[102/255,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,204/255],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[102/255,51/255,153/255],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]};let Js=Array(3).fill("<percentage> | <number>[0, 255]"),Vs=Array(3).fill("<number>[0, 255]");var ye=new I({id:"srgb",name:"sRGB",base:Qn,fromBase:t=>t.map(e=>{let r=e<0?-1:1,s=e*r;return s>.0031308?r*(1.055*s**(1/2.4)-.055):12.92*e}),toBase:t=>t.map(e=>{let r=e<0?-1:1,s=e*r;return s<=.04045?e/12.92:r*((s+.055)/1.055)**2.4}),formats:{rgb:{coords:Js},rgb_number:{name:"rgb",commas:!0,coords:Vs,alpha:!1},color:{},rgba:{coords:Js,commas:!0,alpha:!0},rgba_number:{name:"rgba",commas:!0,coords:Vs},hex:{type:"custom",toGamut:!0,test:t=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(t),parse(t){t.length<=5&&(t=t.replace(/[a-f0-9]/gi,"$&$&"));let e=[];return t.replace(/[a-f0-9]{2}/gi,r=>{e.push(parseInt(r,16)/255)}),{spaceId:"srgb",coords:e.slice(0,3),alpha:e.slice(3)[0]}},serialize:(t,e,{collapse:r=!0,alpha:s}={})=>{(s!==!1&&e<1||s===!0)&&t.push(e),t=t.map(o=>Math.round(o*255));let n=r&&t.every(o=>o%17===0);return"#"+t.map(o=>n?(o/17).toString(16):o.toString(16).padStart(2,"0")).join("")}},keyword:{type:"custom",test:t=>/^[a-z]+$/i.test(t),parse(t){t=t.toLowerCase();let e={spaceId:"srgb",coords:null,alpha:1};if(t==="transparent"?(e.coords=Zs.black,e.alpha=0):e.coords=Zs[t],e.coords)return e}}}}),ea=new I({id:"p3",cssId:"display-p3",name:"P3",base:Kn,fromBase:ye.fromBase,toBase:ye.toBase});X.display_space=ye;let Fo;if(typeof CSS<"u"&&CSS.supports)for(let t of[Y,Vn,ea]){let e=t.getMinCoords(),s=Fe({space:t,coords:e,alpha:1});if(CSS.supports("color",s)){X.display_space=t;break}}function Yo(t,{space:e=X.display_space,...r}={}){t=_(t);let s=Fe(t,r);if(typeof CSS>"u"||CSS.supports("color",s)||!X.display_space)s=new String(s),s.color=t;else{let n=t;if((t.coords.some(O)||O(t.alpha))&&!(Fo??=CSS.supports("color","hsl(none 50% 50%)"))&&(n=De(t),n.coords=n.coords.map(R),n.alpha=R(n.alpha),s=Fe(n,r),CSS.supports("color",s)))return s=new String(s),s.color=n,s;n=k(n,e),s=new String(Fe(n,r)),s.color=n}return s}function Xo(t,e,{space:r,hue:s="shorter"}={}){t=_(t),r||=t.space,r=g.get(r);let n=Object.values(r.coords);[t,e]=[t,e].map(c=>k(c,r));let[a,o]=[t,e].map(c=>c.coords),l=a.map((c,h)=>{let u=n[h],d=o[h];return u.type==="angle"&&([c,d]=Tn(s,[c,d])),Ks(c,d)}),i=Ks(t.alpha,e.alpha);return{space:r,coords:l,alpha:i}}function Ks(t,e){return O(t)||O(e)?t===e?null:0:t-e}function Zo(t,e){return t=_(t),e=_(e),t.space===e.space&&t.alpha===e.alpha&&t.coords.every((r,s)=>r===e.coords[s])}function de(t){return F(t,[H,"y"])}function ta(t,e){re(t,[H,"y"],e)}function Jo(t){Object.defineProperty(t.prototype,"luminance",{get(){return de(this)},set(e){ta(this,e)}})}var Vo=Object.freeze({__proto__:null,getLuminance:de,register:Jo,setLuminance:ta});function Ko(t,e){t=_(t),e=_(e);let r=Math.max(de(t),0),s=Math.max(de(e),0);return s>r&&([r,s]=[s,r]),(r+.05)/(s+.05)}const Qo=.56,ei=.57,ti=.62,ri=.65,Qs=.022,si=1.414,ni=.1,ai=5e-4,oi=1.14,en=.027,ii=1.14;function tn(t){return t>=Qs?t:t+(Qs-t)**si}function Me(t){let e=t<0?-1:1,r=Math.abs(t);return e*Math.pow(r,2.4)}function li(t,e){e=_(e),t=_(t);let r,s,n,a,o,l;e=k(e,"srgb"),[a,o,l]=e.coords.map(p=>O(p)?0:p);let i=Me(a)*.2126729+Me(o)*.7151522+Me(l)*.072175;t=k(t,"srgb"),[a,o,l]=t.coords.map(p=>O(p)?0:p);let c=Me(a)*.2126729+Me(o)*.7151522+Me(l)*.072175,h=tn(i),u=tn(c),d=u>h;return Math.abs(u-h)<ai?s=0:d?(r=u**Qo-h**ei,s=r*oi):(r=u**ri-h**ti,s=r*ii),Math.abs(s)<ni?n=0:s>0?n=s-en:n=s+en,n*100}function ci(t,e){t=_(t),e=_(e);let r=Math.max(de(t),0),s=Math.max(de(e),0);s>r&&([r,s]=[s,r]);let n=r+s;return n===0?0:(r-s)/n}const ui=5e4;function hi(t,e){t=_(t),e=_(e);let r=Math.max(de(t),0),s=Math.max(de(e),0);return s>r&&([r,s]=[s,r]),s===0?ui:(r-s)/s}function di(t,e){t=_(t),e=_(e);let r=F(t,[Y,"l"]),s=F(e,[Y,"l"]);return Math.abs(r-s)}const pi=216/24389,rn=24/116,pt=24389/27;let Vt=N.D65;var pr=new g({id:"lab-d65",name:"Lab D65",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Vt,base:H,fromBase(t){let r=t.map((s,n)=>s/Vt[n]).map(s=>s>pi?Math.cbrt(s):(pt*s+16)/116);return[116*r[1]-16,500*(r[0]-r[1]),200*(r[1]-r[2])]},toBase(t){let e=[];return e[1]=(t[0]+16)/116,e[0]=t[1]/500+e[1],e[2]=e[1]-t[2]/200,[e[0]>rn?Math.pow(e[0],3):(116*e[0]-16)/pt,t[0]>8?Math.pow((t[0]+16)/116,3):t[0]/pt,e[2]>rn?Math.pow(e[2],3):(116*e[2]-16)/pt].map((s,n)=>s*Vt[n])},formats:{"lab-d65":{coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}});const Kt=Math.pow(5,.5)*.5+.5;function fi(t,e){t=_(t),e=_(e);let r=F(t,[pr,"l"]),s=F(e,[pr,"l"]),n=Math.abs(Math.pow(r,Kt)-Math.pow(s,Kt)),a=Math.pow(n,1/Kt)*Math.SQRT2-40;return a<7.5?0:a}var yt=Object.freeze({__proto__:null,contrastAPCA:li,contrastDeltaPhi:fi,contrastLstar:di,contrastMichelson:ci,contrastWCAG21:Ko,contrastWeber:hi});function gi(t,e,r){Te(r)&&(r={algorithm:r});let{algorithm:s,...n}=r||{};if(!s){let a=Object.keys(yt).map(o=>o.replace(/^contrast/,"")).join(", ");throw new TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${a}`)}t=_(t),e=_(e);for(let a in yt)if("contrast"+s.toLowerCase()===a.toLowerCase())return yt[a](t,e,n);throw new TypeError(`Unknown contrast algorithm: ${s}`)}function Bt(t){let[e,r,s]=nt(t,H),n=e+15*r+3*s;return[4*e/n,9*r/n]}function ra(t){let[e,r,s]=nt(t,H),n=e+r+s;return[e/n,r/n]}function mi(t){Object.defineProperty(t.prototype,"uv",{get(){return Bt(this)}}),Object.defineProperty(t.prototype,"xy",{get(){return ra(this)}})}var bi=Object.freeze({__proto__:null,register:mi,uv:Bt,xy:ra});function We(t,e,r={}){Te(r)&&(r={method:r});let{method:s=X.deltaE,...n}=r;for(let a in Re)if("deltae"+s.toLowerCase()===a.toLowerCase())return Re[a](t,e,n);throw new TypeError(`Unknown deltaE method: ${s}`)}function sa(t,e=.25){let s=[g.get("oklch","lch"),"l"];return re(t,s,n=>n*(1+e))}function na(t,e=.25){let s=[g.get("oklch","lch"),"l"];return re(t,s,n=>n*(1-e))}sa.returns="color";na.returns="color";var vi=Object.freeze({__proto__:null,darken:na,lighten:sa});function aa(t,e,r,s={}){return[t,e]=[_(t),_(e)],le(r)==="object"&&([r,s]=[.5,r]),at(t,e,s)(r??.5)}function oa(t,e,r={}){let s;is(t)&&([s,r]=[t,e],[t,e]=s.rangeArgs.colors);let{maxDeltaE:n,deltaEMethod:a,steps:o=2,maxSteps:l=1e3,...i}=r;s||([t,e]=[_(t),_(e)],s=at(t,e,i));let c=We(t,e),h=n>0?Math.max(o,Math.ceil(c/n)+1):o,u=[];if(l!==void 0&&(h=Math.min(h,l)),h===1)u=[{p:.5,color:s(.5)}];else{let d=1/(h-1);u=Array.from({length:h},(p,f)=>{let b=f*d;return{p:b,color:s(b)}})}if(n>0){let d=u.reduce((p,f,b)=>{if(b===0)return 0;let m=We(f.color,u[b-1].color,a);return Math.max(p,m)},0);for(;d>n;){d=0;for(let p=1;p<u.length&&u.length<l;p++){let f=u[p-1],b=u[p],m=(b.p+f.p)/2,w=s(m);d=Math.max(d,We(w,f.color),We(w,b.color)),u.splice(p,0,{p:m,color:s(m)}),p++}}}return u=u.map(d=>d.color),u}function at(t,e,r={}){if(is(t)){let[i,c]=[t,e];return at(...i.rangeArgs.colors,{...i.rangeArgs.options,...c})}let{space:s,outputSpace:n,progression:a,premultiplied:o}=r;t=_(t),e=_(e),t=De(t),e=De(e);let l={colors:[t,e],options:r};if(s?s=g.get(s):s=g.registry[X.interpolationSpace]||t.space,n=n?g.get(n):s,t=k(t,s),e=k(e,s),t=he(t),e=he(e),s.coords.h&&s.coords.h.type==="angle"){let i=r.hue=r.hue||"shorter",c=[s,"h"],[h,u]=[F(t,c),F(e,c)];O(h)&&!O(u)?h=u:O(u)&&!O(h)&&(u=h),[h,u]=Tn(i,[h,u]),re(t,c,h),re(e,c,u)}return o&&(t.coords=t.coords.map(i=>i*t.alpha),e.coords=e.coords.map(i=>i*e.alpha)),Object.assign(i=>{i=a?a(i):i;let c=t.coords.map((d,p)=>{let f=e.coords[p];return Qe(d,f,i)}),h=Qe(t.alpha,e.alpha,i),u={space:s,coords:c,alpha:h};return o&&(u.coords=u.coords.map(d=>d/h)),n!==s&&(u=k(u,n)),u},{rangeArgs:l})}function is(t){return le(t)==="function"&&!!t.rangeArgs}X.interpolationSpace="lab";function yi(t){t.defineFunction("mix",aa,{returns:"color"}),t.defineFunction("range",at,{returns:"function<color>"}),t.defineFunction("steps",oa,{returns:"array<color>"})}var wi=Object.freeze({__proto__:null,isRange:is,mix:aa,range:at,register:yi,steps:oa}),_i=new g({id:"hsl",name:"HSL",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:ye,fromBase:t=>{let e=Math.max(...t),r=Math.min(...t),[s,n,a]=t,[o,l,i]=[null,0,(r+e)/2],c=e-r;if(c!==0){switch(l=i===0||i===1?0:(e-i)/Math.min(i,1-i),e){case s:o=(n-a)/c+(n<a?6:0);break;case n:o=(a-s)/c+2;break;case a:o=(s-n)/c+4}o=o*60}return l<0&&(o+=180,l=Math.abs(l)),o>=360&&(o-=360),[o,l*100,i*100]},toBase:t=>{let[e,r,s]=t;e=e%360,e<0&&(e+=360),r/=100,s/=100;function n(a){let o=(a+e/30)%12,l=r*Math.min(s,1-s);return s-l*Math.max(-1,Math.min(o-3,9-o,1))}return[n(0),n(8),n(4)]},formats:{hsl:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]},hsla:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"],commas:!0,alpha:!0}}}),ia=new g({id:"hsv",name:"HSV",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},v:{range:[0,100],name:"Value"}},base:ye,fromBase(t){let e=Math.max(...t),r=Math.min(...t),[s,n,a]=t,[o,l,i]=[null,0,e],c=e-r;if(c!==0){switch(e){case s:o=(n-a)/c+(n<a?6:0);break;case n:o=(a-s)/c+2;break;case a:o=(s-n)/c+4}o=o*60}return i&&(l=c/i),o>=360&&(o-=360),[o,l*100,i*100]},toBase(t){let[e,r,s]=t;e=e%360,e<0&&(e+=360),r/=100,s/=100;function n(a){let o=(a+e/60)%6;return s-s*r*Math.max(0,Math.min(o,4-o,1))}return[n(5),n(3),n(1)]},formats:{color:{id:"--hsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),$i=new g({id:"hwb",name:"HWB",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},w:{range:[0,100],name:"Whiteness"},b:{range:[0,100],name:"Blackness"}},base:ia,fromBase(t){let[e,r,s]=t;return[e,s*(100-r)/100,100-s]},toBase(t){let[e,r,s]=t;r/=100,s/=100;let n=r+s;if(n>=1){let l=r/n;return[e,0,l*100]}let a=1-s,o=a===0?0:1-r/a;return[e,o*100,a*100]},formats:{hwb:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});const xi=[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],Mi=[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]];var la=new I({id:"a98rgb-linear",cssId:"--a98-rgb-linear",name:"Linear Adobe® 98 RGB compatible",white:"D65",toXYZ_M:xi,fromXYZ_M:Mi}),Ci=new I({id:"a98rgb",cssId:"a98-rgb",name:"Adobe® 98 RGB compatible",base:la,toBase:t=>t.map(e=>Math.pow(Math.abs(e),563/256)*Math.sign(e)),fromBase:t=>t.map(e=>Math.pow(Math.abs(e),256/563)*Math.sign(e))});const Si=[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],Oi=[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]];var ca=new I({id:"prophoto-linear",cssId:"--prophoto-rgb-linear",name:"Linear ProPhoto",white:"D50",base:ns,toXYZ_M:Si,fromXYZ_M:Oi});const Ai=1/512,ki=16/512;var Ei=new I({id:"prophoto",cssId:"prophoto-rgb",name:"ProPhoto",base:ca,toBase(t){return t.map(e=>{let r=e<0?-1:1,s=e*r;return s<ki?e/16:r*s**1.8})},fromBase(t){return t.map(e=>{let r=e<0?-1:1,s=e*r;return s>=Ai?r*s**(1/1.8):16*e})}});const ft=1.09929682680944,sn=.018053968510807;var Pi=new I({id:"--rec2020-oetf",name:"REC.2020_Scene_Referred",base:tt,referred:"scene",toBase(t){return t.map(function(e){let r=e<0?-1:1,s=e*r;return s<sn*4.5?e/4.5:r*Math.pow((s+ft-1)/ft,1/.45)})},fromBase(t){return t.map(function(e){let r=e<0?-1:1,s=e*r;return s>=sn?r*(ft*Math.pow(s,.45)-(ft-1)):4.5*e})}}),Li=new g({id:"oklch",name:"OkLCh",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:K,fromBase:Z.fromBase,toBase:Z.toBase,formats:{oklch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});const ze=2*Math.PI,Ot=[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]],At=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],Qt=Number.MAX_VALUE,Ye=.206,ls=.03,Ue=(1+Ye)/(1+ls);function T(t,e){let r=t.length;if(r!==e.length)throw new Error(`Vectors of size ${r} and ${e.length} are not aligned`);let s=0;return t.forEach((n,a)=>{s+=n*e[a]}),s}function Xe(t){return .5*(Ue*t-Ye+Math.sqrt((Ue*t-Ye)*(Ue*t-Ye)+4*ls*Ue*t))}function Ae(t){return(t**2+Ye*t)/(Ue*(t+ls))}function cs(t){let[e,r]=t;return[r/e,r/(1-e)]}function Di(t,e){let r=.11516993+1/(7.4477897+4.1590124*e+t*(-2.19557347+1.75198401*e+t*(-2.13704948-10.02301043*e+t*(-4.24894561+5.38770819*e+4.69891013*t)))),s=.11239642+1/(1.6132032-.68124379*e+t*(.40370612+.90148123*e+t*(-.27087943+.6122399*e+t*(.00299215-.45399568*e-.14661872*t))));return[r,s]}function us(t,e){let r=P(t,ce);return r[0]=r[0]**3,r[1]=r[1]**3,r[2]=r[2]**3,P(r,e,r)}function jt(t,e,r,s){let n=zi(t,e,r,s),a=us([1,n*t,n*e],r),o=z(1/Math.max(...a),1/3),l=o*n;return[o,l]}function Ri(t,e,r,s,n,a,o,l){let i;if(l===void 0&&(l=jt(t,e,a,o)),(r-n)*l[1]-(l[0]-n)*s<=0)i=l[1]*n/(s*l[0]+l[1]*(n-r));else{i=l[1]*(n-1)/(s*(l[0]-1)+l[1]*(n-r));let c=r-n,h=s,u=T(ce[0].slice(1),[t,e]),d=T(ce[1].slice(1),[t,e]),p=T(ce[2].slice(1),[t,e]),f=c+h*u,b=c+h*d,m=c+h*p,w=n*(1-i)+i*r,v=i*s,y=w+v*u,S=w+v*d,E=w+v*p,G=y**3,W=S**3,L=E**3,U=3*f*y**2,ne=3*b*S**2,V=3*m*E**2,ee=6*f**2*y,ae=6*b**2*S,te=6*m**2*E,He=T(a[0],[G,W,L])-1,q=T(a[0],[U,ne,V]),ot=T(a[0],[ee,ae,te]),it=q/(q*q-.5*He*ot),_e=-He*it,oe=T(a[1],[G,W,L])-1,$e=T(a[1],[U,ne,V]),Nt=T(a[1],[ee,ae,te]),lt=$e/($e*$e-.5*oe*Nt),Ie=-oe*lt,pe=T(a[2],[G,W,L])-1,Gt=T(a[2],[U,ne,V]),ya=T(a[2],[ee,ae,te]),fs=Gt/(Gt*Gt-.5*pe*ya),Wt=-pe*fs;_e=it>=0?_e:Qt,Ie=lt>=0?Ie:Qt,Wt=fs>=0?Wt:Qt,i+=Math.min(_e,Math.min(Ie,Wt))}return i}function ua(t,e,r){let[s,n,a]=t,o=jt(n,a,e,r),l=Ri(n,a,s,1,s,e,r,o),i=cs(o),c=l/Math.min(s*i[0],(1-s)*i[1]),h=Di(n,a),u=s*h[0],d=(1-s)*h[1],p=.9*c*Math.sqrt(Math.sqrt(1/(1/u**4+1/d**4)));return u=s*.4,d=(1-s)*.8,[Math.sqrt(1/(1/u**2+1/d**2)),p,l]}function zi(t,e,r,s){let n,a,o,l,i,c,h,u;T(s[0][0],[t,e])>1?([n,a,o,l,i]=s[0][1],[c,h,u]=r[0]):T(s[1][0],[t,e])>1?([n,a,o,l,i]=s[1][1],[c,h,u]=r[1]):([n,a,o,l,i]=s[2][1],[c,h,u]=r[2]);let d=n+a*t+o*e+l*t**2+i*t*e,p=T(ce[0].slice(1),[t,e]),f=T(ce[1].slice(1),[t,e]),b=T(ce[2].slice(1),[t,e]),m=1+d*p,w=1+d*f,v=1+d*b,y=m**3,S=w**3,E=v**3,G=3*p*m**2,W=3*f*w**2,L=3*b*v**2,U=6*p**2*m,ne=6*f**2*w,V=6*b**2*v,ee=c*y+h*S+u*E,ae=c*G+h*W+u*L,te=c*U+h*ne+u*V;return d=d-ee*ae/(ae**2-.5*ee*te),d}function Bi(t,e,r){let[s,n,a]=t,o=Ae(a),l=null,i=null;if(s=J(s)/360,o!==0&&o!==1&&n!==0){let c=Math.cos(ze*s),h=Math.sin(ze*s),[u,d,p]=ua([o,c,h],e,r),f=.8,b=1.25,m,w,v,y;n<f?(m=b*n,w=0,v=f*u,y=1-v/d):(m=5*(n-.8),w=d,v=.2*d**2*1.25**2/u,y=1-v/(p-d));let S=w+m*v/(1-y*m);l=S*c,i=S*h}return[o,l,i]}function ji(t,e,r){let s=1e-7,n=1e-4,a=t[0],o=0,l=Xe(a),i=Math.sqrt(t[1]**2+t[2]**2),c=.5+Math.atan2(-t[2],-t[1])/ze;if(l!==0&&l!==1&&i!==0){let u=t[1]/i,d=t[2]/i,[p,f,b]=ua([a,u,d],e,r),m=.8,w=1.25,v,y,S,E;i<f?(y=m*p,S=1-y/f,E=i/(y+S*i),o=E*m):(v=f,y=.2*f**2*w**2/p,S=1-y/(b-f),E=(i-v)/(y+S*(i-v)),o=m+.2*E)}const h=Math.abs(o)<n;return h||l===0||Math.abs(1-l)<s?(c=null,h||(o=0)):c=J(c*360),[c,o,l]}var Ti=new g({id:"okhsl",name:"Okhsl",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},l:{range:[0,1],name:"Lightness"}},base:K,gamutSpace:"self",fromBase(t){return ji(t,Ot,At)},toBase(t){return Bi(t,Ot,At)},formats:{color:{id:"--okhsl",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),ha=new g({id:"oklrab",name:"Oklrab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:K,fromBase(t){return[Xe(t[0]),t[1],t[2]]},toBase(t){return[Ae(t[0]),t[1],t[2]]},formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[-1,1]","<number> | <percentage>[-1,1]"]}}}),Hi=new g({id:"oklrch",name:"Oklrch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:ha,fromBase:Z.fromBase,toBase:Z.toBase,formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[0,1]","<number> | <angle>"]}}});function Ii(t,e,r){let[s,n,a]=t;s=J(s)/360;let o=Ae(a),l=null,i=null;if(o!==0&&n!==0){let c=Math.cos(ze*s),h=Math.sin(ze*s),u=jt(c,h,e,r),[d,p]=cs(u),f=.5,b=1-f/d,m=1-n*f/(f+p-p*b*n),w=n*p*f/(f+p-p*b*n);o=a*m;let v=a*w,y=Ae(m),S=w*y/m,E=Ae(o);v=v*E/o,o=E;let[G,W,L]=us([y,c*S,h*S],e),U=z(1/Math.max(Math.max(G,W),Math.max(L,0)),1/3);o=o*U,v=v*U,l=v*c,i=v*h}return[o,l,i]}function Ni(t,e,r){let s=1e-4,n=t[0],a=0,o=Xe(n),l=Math.sqrt(t[1]**2+t[2]**2),i=.5+Math.atan2(-t[2],-t[1])/ze;if(n!==0&&n!==1&&l!==0){let c=t[1]/l,h=t[2]/l,u=jt(c,h,e,r),[d,p]=cs(u),f=.5,b=1-f/d,m=p/(l+n*p),w=m*n,v=m*l,y=Ae(w),S=v*y/w,[E,G,W]=us([y,c*S,h*S],e),L=z(1/Math.max(Math.max(E,G),Math.max(W,0)),1/3);n=n/L,l=l/L,l=l*Xe(n)/n,n=Xe(n),o=n/w,a=(f+p)*v/(p*f+p*b*v)}return Math.abs(a)<s||o===0?i=null:i=J(i*360),[i,a,o]}var Gi=new g({id:"okhsv",name:"Okhsv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},v:{range:[0,1],name:"Value"}},base:K,gamutSpace:"self",fromBase(t){return Ni(t,Ot,At)},toBase(t){return Ii(t,Ot,At)},formats:{color:{id:"--okhsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});let da=N.D65;const Wi=216/24389,nn=24389/27,[an,on]=Bt({space:H,coords:da});var pa=new g({id:"luv",name:"Luv",coords:{l:{refRange:[0,100],name:"Lightness"},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:da,base:H,fromBase(t){let e=[R(t[0]),R(t[1]),R(t[2])],r=e[1],[s,n]=Bt({space:H,coords:e});if(!Number.isFinite(s)||!Number.isFinite(n))return[0,0,0];let a=r<=Wi?nn*r:116*Math.cbrt(r)-16;return[a,13*a*(s-an),13*a*(n-on)]},toBase(t){let[e,r,s]=t;if(e===0||O(e))return[0,0,0];r=R(r),s=R(s);let n=r/(13*e)+an,a=s/(13*e)+on,o=e<=8?e/nn:Math.pow((e+16)/116,3);return[o*(9*n/(4*a)),o,o*((12-3*n-20*a)/(4*a))]},formats:{color:{id:"--luv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),hs=new g({id:"lchuv",name:"LChuv",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,220],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:pa,fromBase:Z.fromBase,toBase:Z.toBase,formats:{color:{id:"--lchuv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <angle>"]}}});const Ui=216/24389,qi=24389/27,ln=j[0][0],cn=j[0][1],er=j[0][2],un=j[1][0],hn=j[1][1],tr=j[1][2],dn=j[2][0],pn=j[2][1],rr=j[2][2];function Ce(t,e,r){const s=e/(Math.sin(r)-t*Math.cos(r));return s<0?1/0:s}function kt(t){const e=Math.pow(t+16,3)/1560896,r=e>Ui?e:t/qi,s=r*(284517*ln-94839*er),n=r*(838422*er+769860*cn+731718*ln),a=r*(632260*er-126452*cn),o=r*(284517*un-94839*tr),l=r*(838422*tr+769860*hn+731718*un),i=r*(632260*tr-126452*hn),c=r*(284517*dn-94839*rr),h=r*(838422*rr+769860*pn+731718*dn),u=r*(632260*rr-126452*pn);return{r0s:s/a,r0i:n*t/a,r1s:s/(a+126452),r1i:(n-769860)*t/(a+126452),g0s:o/i,g0i:l*t/i,g1s:o/(i+126452),g1i:(l-769860)*t/(i+126452),b0s:c/u,b0i:h*t/u,b1s:c/(u+126452),b1i:(h-769860)*t/(u+126452)}}function fn(t,e){const r=e/360*Math.PI*2,s=Ce(t.r0s,t.r0i,r),n=Ce(t.r1s,t.r1i,r),a=Ce(t.g0s,t.g0i,r),o=Ce(t.g1s,t.g1i,r),l=Ce(t.b0s,t.b0i,r),i=Ce(t.b1s,t.b1i,r);return Math.min(s,n,a,o,l,i)}var Fi=new g({id:"hsluv",name:"HSLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:hs,gamutSpace:ye,fromBase(t){let[e,r,s]=[R(t[0]),R(t[1]),R(t[2])],n;if(e>99.9999999)n=0,e=100;else if(e<1e-8)n=0,e=0;else{let a=kt(e),o=fn(a,s);n=r/o*100}return[s,n,e]},toBase(t){let[e,r,s]=[R(t[0]),R(t[1]),R(t[2])],n;if(s>99.9999999)s=100,n=0;else if(s<1e-8)s=0,n=0;else{let a=kt(s);n=fn(a,e)/100*r}return[s,n,e]},formats:{color:{id:"--hsluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});j[0][0];j[0][1];j[0][2];j[1][0];j[1][1];j[1][2];j[2][0];j[2][1];j[2][2];function Se(t,e){return Math.abs(e)/Math.sqrt(Math.pow(t,2)+1)}function gn(t){let e=Se(t.r0s,t.r0i),r=Se(t.r1s,t.r1i),s=Se(t.g0s,t.g0i),n=Se(t.g1s,t.g1i),a=Se(t.b0s,t.b0i),o=Se(t.b1s,t.b1i);return Math.min(e,r,s,n,a,o)}var Yi=new g({id:"hpluv",name:"HPLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:hs,gamutSpace:"self",fromBase(t){let[e,r,s]=[R(t[0]),R(t[1]),R(t[2])],n;if(e>99.9999999)n=0,e=100;else if(e<1e-8)n=0,e=0;else{let a=kt(e),o=gn(a);n=r/o*100}return[s,n,e]},toBase(t){let[e,r,s]=[R(t[0]),R(t[1]),R(t[2])],n;if(s>99.9999999)s=100,n=0;else if(s<1e-8)s=0,n=0;else{let a=kt(s);n=gn(a)/100*r}return[s,n,e]},formats:{color:{id:"--hpluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),ds=new I({id:"rec2100-linear",name:"Linear REC.2100",white:"D65",toBase:tt.toBase,fromBase:tt.fromBase});const mn=203,bn=2610/2**14,Xi=2**14/2610,Zi=2523/2**5,vn=2**5/2523,yn=3424/2**12,wn=2413/2**7,_n=2392/2**7;var Ji=new I({id:"rec2100pq",cssId:"rec2100-pq",name:"REC.2100-PQ",base:ds,toBase(t){return t.map(function(e){return(Math.max(e**vn-yn,0)/(wn-_n*e**vn))**Xi*1e4/mn})},fromBase(t){return t.map(function(e){let r=Math.max(e*mn/1e4,0),s=yn+wn*r**bn,n=1+_n*r**bn;return(s/n)**Zi})}});const $n=.17883277,xn=.28466892,Mn=.55991073,sr=3.7743;var Vi=new I({id:"rec2100hlg",cssId:"rec2100-hlg",name:"REC.2100-HLG",referred:"scene",base:ds,toBase(t){return t.map(function(e){return e<=.5?e**2/3*sr:(Math.exp((e-Mn)/$n)+xn)/12*sr})},fromBase(t){return t.map(function(e){return e/=sr,e<=1/12?z(3*e,.5):$n*Math.log(12*e-xn)+Mn})}});const fa={};ue.add("chromatic-adaptation-start",t=>{t.options.method&&(t.M=ga(t.W1,t.W2,t.options.method))});ue.add("chromatic-adaptation-end",t=>{t.M||(t.M=ga(t.W1,t.W2,t.options.method))});function Tt({id:t,toCone_M:e,fromCone_M:r}){fa[t]=arguments[0]}function ga(t,e,r="Bradford"){let s=fa[r],[n,a,o]=Ge(s.toCone_M,t),[l,i,c]=Ge(s.toCone_M,e),h=[[l/n,0,0],[0,i/a,0],[0,0,c/o]],u=Ge(h,s.toCone_M);return Ge(s.fromCone_M,u)}Tt({id:"von Kries",toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]});Tt({id:"Bradford",toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]});Tt({id:"CAT02",toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]});Tt({id:"CAT16",toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]});Object.assign(N,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]});N.ACES=[.32168/.33767,1,(1-.32168-.33767)/.33767];const Ki=[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],Qi=[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]];var ma=new I({id:"acescg",cssId:"--acescg",name:"ACEScg",coords:{r:{range:[0,65504],name:"Red"},g:{range:[0,65504],name:"Green"},b:{range:[0,65504],name:"Blue"}},referred:"scene",white:N.ACES,toXYZ_M:Ki,fromXYZ_M:Qi});const gt=2**-16,nr=-.35828683,mt=(Math.log2(65504)+9.72)/17.52;var el=new I({id:"acescc",cssId:"--acescc",name:"ACEScc",coords:{r:{range:[nr,mt],name:"Red"},g:{range:[nr,mt],name:"Green"},b:{range:[nr,mt],name:"Blue"}},referred:"scene",base:ma,toBase(t){const e=-.3013698630136986;return t.map(function(r){return r<=e?(2**(r*17.52-9.72)-gt)*2:r<mt?2**(r*17.52-9.72):65504})},fromBase(t){return t.map(function(e){return e<=0?(Math.log2(gt)+9.72)/17.52:e<gt?(Math.log2(gt+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),Cn=Object.freeze({__proto__:null,A98RGB:Ci,A98RGB_Linear:la,ACEScc:el,ACEScg:ma,CAM16_JMh:Po,HCT:et,HPLuv:Yi,HSL:_i,HSLuv:Fi,HSV:ia,HWB:$i,ICTCP:ur,JzCzHz:cr,Jzazbz:Nn,LCH:Z,LCHuv:hs,Lab:Y,Lab_D65:pr,Luv:pa,OKLCH:Li,OKLab:K,OKLrCH:Hi,OKLrab:ha,Okhsl:Ti,Okhsv:Gi,P3:ea,P3_Linear:Kn,ProPhoto:Ei,ProPhoto_Linear:ca,REC_2020:Vn,REC_2020_Linear:tt,REC_2020_Scene_Referred:Pi,REC_2100_HLG:Vi,REC_2100_Linear:ds,REC_2100_PQ:Ji,XYZ_ABS_D65:as,XYZ_D50:ns,XYZ_D65:H,sRGB:ye,sRGB_Linear:Qn});class A{constructor(...e){let r;if(e.length===1){let o={};typeof e[0]=="object"&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),r=_(e[0],{parseMeta:o}),o.format&&(this.parseMeta=o)}let s,n,a;r?(s=r.space||r.spaceId,n=r.coords,a=r.alpha):[s,n,a]=e,Object.defineProperty(this,"space",{value:g.get(s),writable:!1,enumerable:!0,configurable:!0}),this.coords=n?n.slice():[0,0,0],this.alpha=O(a)?a:a===void 0?1:Rt(0,a,1);for(let o in this.space.coords)Object.defineProperty(this,o,{get:()=>this.get(o),set:l=>this.set(o,l)})}get spaceId(){return this.space.id}clone(){return new A(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...e){let r=Yo(this,...e);return r.color=new A(r.color),r}static get(e,...r){return Le(e,this)?e:new A(e,...r)}static try(e,r){if(Le(e,this))return e;let s=jn(e,r);return s?new A(s):null}static defineFunction(e,r,s=r){let{instance:n=!0,returns:a}=s,o=function(...l){let i=r(...l);if(a==="color")i=A.get(i);else if(a==="function<color>"){let c=i;i=function(...h){let u=c(...h);return A.get(u)},Object.assign(i,c)}else a==="array<color>"&&(i=i.map(c=>A.get(c)));return i};e in A||(A[e]=o),n&&(A.prototype[e]=function(...l){return o(this,...l)})}static defineFunctions(e){for(let r in e)A.defineFunction(r,e[r],e[r])}static extend(e){if(e.register)e.register(A);else for(let r in e)A.defineFunction(r,e[r])}}A.defineFunctions({get:F,getAll:nt,set:re,setAll:ss,to:k,equals:Zo,inGamut:be,toGamut:he,distance:In,deltas:Xo,toString:Fe});Object.assign(A,{util:qa,hooks:ue,WHITES:N,Space:g,spaces:g.registry,parse:zn,defaults:X});for(let t of Object.keys(Cn))g.register(Cn[t]);for(let t in g.registry)fr(t,g.registry[t]);ue.add("colorspace-init-end",t=>{fr(t.id,t),t.aliases?.forEach(e=>{fr(e,t)})});function fr(t,e){let r=t.replace(/-/g,"_");Object.defineProperty(A.prototype,r,{get(){let s=this.getAll(t);if(typeof Proxy>"u")return s;let n=new Proxy(s,{has:((a,o)=>{try{return g.resolveCoord([e,o]),!0}catch{}return Reflect.has(a,o)}),get:(a,o,l)=>{if(o&&typeof o!="symbol"&&!(o in a)&&o in n){let{index:i}=g.resolveCoord([e,o]);if(i>=0)return a[i]}return Reflect.get(a,o,l)},set:(a,o,l,i)=>{if(o&&typeof o!="symbol"&&!(o in a)||Number(o)>=0){let{index:c}=g.resolveCoord([e,o]);if(c>=0)return a[c]=l,this.setAll(t,a),!0}return Reflect.set(a,o,l,i)}});return n},set(s){this.setAll(t,s)},configurable:!0,enumerable:!0})}A.extend(Re);A.extend({deltaE:We});Object.assign(A,{deltaEMethods:Re});A.extend(vi);A.extend({contrast:gi});A.extend(bi);A.extend(Vo);A.extend(wi);A.extend(yt);function B(t,e=0){return Math.round(t*10**e)/10**e}function wt(t=0,e=100,r=11){return r<2?[t]:Array.from({length:r},(s,n)=>Math.round((t+(e-t)*(n/(r-1)))*1e4)/1e4)}function tl(t,e){if(e.length===0)return{nearest:NaN,offset:NaN,index:-1};let r=0,s=e.length;for(;r<s;){const i=r+s>>>1;e[i]<t?r=i+1:s=i}const n=r-1,a=r,o=n>=0&&(a>=e.length||Math.abs(e[n]-t)<=Math.abs(e[a]-t))?n:a,l=e[o];return{nearest:l,offset:t-l,index:o}}function Sn(t,e,r="srgb",s=0,n=1,a=5e-4){for(;n-s>a;){const o=(s+n)/2;new A("oklch",[t,o,e]).inGamut(r)?s=o:n=o}return s}function rl(t,e=Pe,{min:r=0,max:s=100}={min:0,max:100}){const o=((Math.max(r,Math.min(s,t))-r)/(s-r))**e;return r+(s-r)*o}function sl(t,e=Pe,{min:r=0,max:s=100}={min:0,max:100}){const o=((Math.max(r,Math.min(s,t))-r)/(s-r))**(1/e);return r+(s-r)*o}var nl=Object.defineProperty,al=Object.getOwnPropertyDescriptor,we=(t,e,r,s)=>{for(var n=s>1?void 0:s?al(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=(s?o(e,r,n):o(n))||n);return s&&n&&nl(e,r,n),n};let se=class extends x{constructor(){super(...arguments),this.tokenID="",this.oklchL=0,this.oklchC=0,this.oklchH=0,this.hex="",this.isSeed=!1}_copyToClipboard(t,e){navigator.clipboard.writeText(t)}render(){const t=this.oklchL>60||this.oklchL>.6&&this.oklchL<=1?"black":"white",e=this.hex||`oklch(${this.oklchL}% ${this.oklchC} ${this.oklchH})`,r=B(this.oklchL*(this.oklchL<=1?100:1),2),s=`oklch(${r}% ${B(this.oklchC,4)} ${B(this.oklchH,2)})`;return $`
      <div
        class="swatch ${this.isSeed?"is-seed":""}"
        style="background-color: ${e}; color: ${t}"
      >
        <button class="token" title="Click to copy CSS variable" @click="${()=>this._copyToClipboard(`--${this.tokenID}`,"CSS variable")}">
          --${this.tokenID}
        </button>
        <button class="oklch" title="Click to copy OKLCH" @click="${()=>this._copyToClipboard(s,"OKLCH")}">
          <div>L: ${r}%</div>
          <div>C: ${B(this.oklchC,4)}</div>
          <div>H: ${B(this.oklchH,2)}</div>
        </button>
        <button class="hex" title="Click to copy HEX" @click="${()=>this._copyToClipboard(this.hex,"HEX")}">
          ${this.hex}
        </button>
      </div>
    `}};se.styles=M`
    :host {
      display: block;
      flex: 1;
      min-width: var(--color-palette-min-width, 80px);
      --color-palette-height: 120px;
      --color-palette-padding: 16px;
      --color-palette-gap: 4px;
      --color-palette-font-family: var(--wi-font-sans, sans-serif);

      --color-palette-token-font-size: 12px;
      --color-palette-oklch-font-size: 11px;
      --color-palette-hex-font-size: 11px;
    }
    .swatch {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: var(--color-palette-height);
      padding: var(--color-palette-padding);
      gap: var(--color-palette-gap);
      font-family: var(--color-palette-font-family);
      text-align: center;
      transition: transform 0.2s;
    }
    .swatch.is-seed {
      outline: 4px solid rgba(255, 255, 255, 0.4);
      outline-offset: -12px;
      z-index: 1;
    }
    .token, .oklch, .hex {
      background: none;
      border: none;
      padding: 0;
      color: inherit;
      font: inherit;
      cursor: pointer;
      transition: opacity 0.2s;
      outline: none;

      &:hover, &:focus-visible {
        opacity: 0.8;
        text-decoration: underline;
      }
      &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
        border-radius: 2px;
      }
      &:active {
        opacity: 0.4;
        text-decoration: none;
      }
    }
    .token {
      font-size: var(--color-palette-token-font-size);
      font-weight: bold;
      margin-bottom: 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .oklch {
      font-size: var(--color-palette-oklch-font-size);
      opacity: 0.9;
      margin-bottom: 12px;
      word-break: break-all;
    }
    .hex {
      font-size: var(--color-palette-hex-font-size);
      font-weight: bold;
      white-space: nowrap;
    }
  `;we([Q({type:String})],se.prototype,"tokenID",2);we([Q({type:Number})],se.prototype,"oklchL",2);we([Q({type:Number})],se.prototype,"oklchC",2);we([Q({type:Number})],se.prototype,"oklchH",2);we([Q({type:String})],se.prototype,"hex",2);we([Q({type:Boolean})],se.prototype,"isSeed",2);se=we([C("color-palette")],se);var ol=Object.defineProperty,il=Object.getOwnPropertyDescriptor,Ht=(t,e,r,s)=>{for(var n=s>1?void 0:s?il(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=(s?o(e,r,n):o(n))||n);return s&&n&&ol(e,r,n),n};let Be=class extends x{constructor(){super(...arguments),this._containerWidth=0,this._resizeObserver=null}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(t=>{for(const e of t)this._containerWidth=e.contentRect.width}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver?.disconnect(),super.disconnectedCallback()}_copyCSSVars(t){const e=t.items.map(r=>{const s=`oklch(${B(r.oklchL*100,1)}% ${B(r.oklchC,4)} ${B(r.oklchH,2)})`;return`--${this.scaleData.scaleName}-${B(r.step,0)}: ${s}; /* ${r.hex} */;`}).join(`
`);navigator.clipboard.writeText(e)}_copyJSONToken(t){const e=this.scaleData.useGlobalConfig?this.globalSettings:this.scaleData,r={$extensions:{"wise-color-settings":{sourceColor:this.scaleData.sourceColor,sourceFormat:this.scaleData.sourceFormat,useGlobalConfig:this.scaleData.useGlobalConfig,swatchCount:e.swatchCount,distributionType:e.distributionType,gamma:e.gamma,autoChromaScaling:e.autoChromaScaling}}};t.items.forEach(n=>{r[`${B(n.step,0)}`]={$type:"color",$value:`oklch(${B(n.oklchL*100,1)}% ${B(n.oklchC,4)} ${B(n.oklchH,2)})`,$extensions:{hex:n.hex,isSeed:!!n.isSeed}}});const s=JSON.stringify({[this.scaleData.scaleName]:r},null,2);navigator.clipboard.writeText(s)}_updateData(t,e){const r={...this.scaleData,[t]:e};t==="swatchCount"&&(r.distributionType="even"),(t==="swatchCount"||t==="rangeMin"||t==="rangeMax"||t==="distributionType")&&r.distributionType==="even"&&(r.swatchSteps=wt(r.rangeMin,r.rangeMax,r.swatchCount)),this.scaleData=r,this.dispatchEvent(new CustomEvent("change",{detail:this.scaleData,bubbles:!0,composed:!0}))}_updateStep(t,e){const r=[...this.scaleData.swatchSteps];r[t]=e,this._updateData("swatchSteps",r)}_getCalculatedColors(){try{let t,e,r,s;if(this.scaleData.sourceFormat==="hex"){const d=new A(this.scaleData.sourceColor).to("oklch").coords;t=d[0]??0,e=d[1]??0,r=d[2]??0,s=this.scaleData.sourceColor.toUpperCase()}else{const u=this.scaleData.sourceColor.trim().split(/\s+/);t=parseFloat(u[0])/(u[0].includes("%")?100:1),e=parseFloat(u[1])||0,r=parseFloat(u[2])||0,s=new A("oklch",[t,e,r]).to("srgb").toString({format:"hex"}).toUpperCase()}const n=this.scaleData.useGlobalConfig?this.globalSettings:this.scaleData,a=t*100,o=sl(a,n.gamma),{offset:l,index:i}=tl(o,n.swatchSteps),c=Sn(t,r);return{items:n.swatchSteps.map((u,d)=>{const p=rl(u+l,n.gamma),f=Sn(p/100,r),b=n.autoChromaScaling?e*(f/c):e,w=new A("oklch",[p/100,b,r]).to("srgb",{inGamut:!0}).toString({format:"hex"}).toUpperCase();return{step:u,oklchL:p/100,oklchC:b,oklchH:r,hex:w,isSeed:d===i}}),sourceHex:s,sourceOklch:{L:t,C:e,H:r}}}catch(t){return console.error("Color calculation error:",t),null}}render(){const t=this._getCalculatedColors();if(!t)return $`<div class="error">Invalid Color Data</div>`;const e=t.items.length,a=`grid-template-columns: repeat(${this._containerWidth>=e*80?e:Math.ceil(e/2)}, 1fr)`,o=this.scaleData.useGlobalConfig,l=o?this.globalSettings:this.scaleData;return $`
      <div class="color-scale-set">
        <div class="header">
          ${this.scaleData.scaleName} from tokens
          <span class="meta">( source: <div class="color-chip" style="background-color: ${t.sourceHex}"></div> <span class="hex-val">${t.sourceHex}</span> )</span>
          <div class="header-actions">
            <button class="clone-btn dark" @click="${()=>this._copyCSSVars(t)}">Copy CSS</button>
            <button class="clone-btn dark" @click="${()=>this._copyJSONToken(t)}">Copy JSON</button>
            <button class="clone-btn" @click="${()=>this.dispatchEvent(new CustomEvent("clone",{bubbles:!0,composed:!0}))}">Clone</button>
            <button class="remove-btn" @click="${()=>{window.confirm("Are you sure you want to remove this color scale?")&&this.dispatchEvent(new CustomEvent("remove",{bubbles:!0,composed:!0}))}}">Remove</button>
          </div>
        </div>

        <div class="settings-bar">
          <details class="settings-details">
            <summary class="settings-summary">Edit Settings</summary>
            <div class="controls">
              <div class="controls-row">
                <label class="compact">Name: <input type="text" class="w-200" .value="${this.scaleData.scaleName}" @input="${i=>this._updateData("scaleName",i.target.value)}" /></label>
                <label class="compact">Format:
                  <select class="w-100" @change="${i=>this._updateData("sourceFormat",i.target.value)}">
                    ${Wa.map(i=>$`<option value="${i}" ?selected="${this.scaleData.sourceFormat===i}">${i}</option>`)}
                  </select>
                </label>
                <label class="grow">Source Color:
                  <div class="color-inputs">
                    <input type="text" class="input-source" .value="${this.scaleData.sourceColor}" @input="${i=>this._updateData("sourceColor",i.target.value)}" />
                    <input type="text" class="w-80" readonly .value="L:${B(t.sourceOklch.L*100,0)}" />
                    <input type="text" class="w-80" readonly .value="C:${B(t.sourceOklch.C,3)}" />
                    <input type="text" class="w-80" readonly .value="H:${B(t.sourceOklch.H,0)}" />
                  </div>
                </label>
              </div>

              <div class="controls-row">
                <label class="compact row-layout auto-flex">
                  <span class="nowrap">Use Global Config:</span>
                  <input type="checkbox" ?checked="${o}" @change="${i=>this._updateData("useGlobalConfig",i.target.checked)}" />
                </label>
                <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" ?readonly="${o}" .value="${l.swatchCount}" @input="${i=>this._updateData("swatchCount",parseInt(i.target.value,10))}" /></label>
                <label class="min-w-100">Dist:
                  <select class="w-full" ?disabled="${o}" .value="${l.distributionType}" @change="${i=>this._updateData("distributionType",i.target.value)}">
                    <option value="even">Even</option>
                    <option value="manual">Manual</option>
                  </select>
                </label>
                <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" ?readonly="${o}" .value="${l.gamma}" @input="${i=>this._updateData("gamma",parseFloat(i.target.value))}" /></label>
                <label class="compact row-layout flex-1">
                  <span class="nowrap">Relative Chroma (C):</span>
                  <input type="checkbox" ?disabled="${o}" ?checked="${l.autoChromaScaling}" @change="${i=>this._updateData("autoChromaScaling",i.target.checked)}" />
                </label>
              </div>

              <div class="steps-manual">
                <span class="steps-manual-title">Swatch Steps (L%): </span>
                <div class="steps-list">
                  ${l.swatchSteps.map((i,c)=>$`
                    <input type="number" class="step-input" ?readonly="${o||l.distributionType==="even"}" .value="${B(i,1)}" @input="${h=>this._updateStep(c,parseFloat(h.target.value))}" />
                  `)}
                </div>
              </div>
            </div>
          </details>
        </div>

        <div class="palette-container" style="${a}">
          ${t.items.map(i=>$`
            <color-palette
              tokenID="${this.scaleData.scaleName}-${B(i.step,0)}"
              .oklchL="${i.oklchL}"
              .oklchC="${i.oklchC}"
              .oklchH="${i.oklchH}"
              .hex="${i.hex}"
              .isSeed="${!!i.isSeed}"
            />
          `)}
        </div>
      </div>`}};Be.styles=M`
    :host {
      display: block;
      margin-bottom: var(--color-scale-set-margin-bottom, 48px);

      --color-scale-set-header-gap: 12px;
      --color-scale-set-header-margin-bottom: 16px;
      --color-scale-set-header-font-size: 20px;
      --color-scale-set-header-meta-font-size: 16px;
      --color-scale-set-controls-padding: 16px;
      --color-scale-set-controls-border-radius: 8px;
      --color-scale-set-controls-margin-bottom: 12px;
      --color-scale-set-controls-gap: 16px;
      --color-scale-set-controls-font-size: 13px;
    }
    .header {
      display: flex;
      align-items: center;
      gap: var(--color-scale-set-header-gap);
      margin-bottom: var(--color-scale-set-header-margin-bottom);
      font-size: var(--color-scale-set-header-font-size);
      font-family: var(--wi-font-serif, serif);
      color: #333;
    }
    .header span.meta {
       font-style: italic;
       font-size: var(--color-scale-set-header-meta-font-size);
       color: #666;
    }
    .header-actions {
      display: flex;
      gap: 8px;
    }
    .color-chip {
      display: inline-block;
      width: 16px;
      height: 16px;
      margin: 0 4px 4px;
      vertical-align: middle;
      border-radius: 2px;
    }
    .hex-val {
       font-weight: bold;
       font-family: monospace;
       font-style: italic;
    }
    .palette-container {
      display: grid;
      gap: 0;
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      width: 100%;
      border-radius: 4px;
      overflow: hidden;
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--color-scale-set-controls-gap);
      background: #f8f8f8;
      padding: var(--color-scale-set-controls-padding);
      border-radius: var(--color-scale-set-controls-border-radius);
      margin-bottom: var(--color-scale-set-controls-margin-bottom);
      font-size: var(--color-scale-set-controls-font-size);
    }
    .controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: flex-end;
    }
    .controls label {
       display: flex;
       flex-direction: column;
       gap: 4px;
       flex: 1;
       min-width: 120px;
    }
    .controls label.compact {
       flex: 0 0 auto;
       min-width: 80px;
    }
    .controls label.grow {
       flex: 2;
    }
    .controls input, .controls select {
       padding: 4px 8px;
       border: 1px solid #ddd;
       border-radius: 4px;
       height: 28px;
       box-sizing: border-box;
    }
    .controls input[readonly], .controls select:disabled, .controls input:disabled {
      background-color: #eee;
    }
    .controls label.row-layout {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    .controls label.auto-flex {
      flex: 0 0 auto;
    }
    .controls label.min-w-100 {
      min-width: 100px;
    }
    .controls label.min-w-60 {
      min-width: 60px;
    }
    .controls .flex-1 {
      flex: 1;
    }
    .controls .w-full {
      width: 100%;
    }
    .controls .w-200 {
      width: 200px;
    }
    .controls .w-100 {
      width: 100px;
    }
    .controls .w-80 {
      width: 80px;
    }
    .controls .nowrap {
      white-space: nowrap;
    }
    .controls .color-inputs {
      display: flex;
      gap: 4px;
    }
    .controls .input-source {
      flex: 2;
    }
    .steps-manual {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid #eee;
      line-height: 28px;
    }
    .steps-manual-title {
      font-weight: bold;
    }
    .steps-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .step-input {
      width: 60px;
    }
    .remove-btn, .clone-btn {
      padding: 4px 12px;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }
    .remove-btn {
      background: #ff4d4f;
    }
    .remove-btn:hover {
      background: #ff7875;
    }
    .clone-btn {
      background: #1890ff;
    }
    .clone-btn:hover {
      background: #40a9ff;
    }
    .clone-btn.dark {
      background: #333;
    }
    .clone-btn.dark:hover {
      background: #555;
    }
    .settings-bar {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }
    .settings-details {
      flex: 1;
    }
    .settings-summary {
      font-size: 12px;
      color: #666;
      cursor: pointer;
      padding: 8px 0;
    }
  `;Ht([Q({type:Object})],Be.prototype,"scaleData",2);Ht([Q({type:Object})],Be.prototype,"globalSettings",2);Ht([Dt()],Be.prototype,"_containerWidth",2);Be=Ht([C("color-scale-set")],Be);var ll=Object.defineProperty,cl=Object.getOwnPropertyDescriptor,It=(t,e,r,s)=>{for(var n=s>1?void 0:s?cl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=(s?o(e,r,n):o(n))||n);return s&&n&&ll(e,r,n),n};let je=class extends x{constructor(){super(),this.scales=[],this.globalSettings=Ua,this._showGlobalConfig=!1,this._loadScales()}_loadScales(){const t=localStorage.getItem(Ss),e=localStorage.getItem(Os);if(e)try{this.globalSettings=JSON.parse(e)}catch(r){console.error("Failed to parse global settings",r)}if(t)try{this.scales=JSON.parse(t)}catch(r){console.error("Failed to parse scales from localStorage",r),this.scales=[...qt]}else this.scales=[...qt];this.scales.length===0&&(this.scales=[...qt])}_saveScales(){localStorage.setItem(Ss,JSON.stringify(this.scales)),localStorage.setItem(Os,JSON.stringify(this.globalSettings))}_updateGlobalSetting(t,e){const r={...this.globalSettings,[t]:e};t==="swatchCount"&&r.distributionType==="even"&&(r.swatchSteps=wt(0,100,r.swatchCount)),t==="distributionType"&&e==="even"&&(r.swatchSteps=wt(0,100,r.swatchCount)),this.globalSettings=r,this._saveScales()}_updateGlobalStep(t,e){const r=[...this.globalSettings.swatchSteps];r[t]=e,this._updateGlobalSetting("swatchSteps",r)}_addScale(){this.scales=[...this.scales,{id:Math.random().toString(36).substr(2,9),scaleName:"new-scale",sourceFormat:"hex",sourceColor:"#000000",swatchCount:11,distributionType:"even",swatchSteps:wt(0,100,11),rangeMin:0,rangeMax:100,gamma:Pe,autoChromaScaling:!1,useGlobalConfig:!0}],this._saveScales()}_handleScaleChange(t,e){const r=[...this.scales];r[t]=e,this.scales=r,this._saveScales()}_cloneScale(t){const e=this.scales[t],r={...JSON.parse(JSON.stringify(e)),id:Math.random().toString(36).substr(2,9),scaleName:`${e.scaleName} (cloned)`},s=[...this.scales];s.splice(t+1,0,r),this.scales=s,this._saveScales()}_removeScale(t){this.scales=this.scales.filter((e,r)=>r!==t),this._saveScales()}render(){return $`
      <div class="main-title">Colors</div>

      <div class="header-bar flex-row justify-between">
        <!-- space-between keeps header alignment clean if other items are added later -->
        <div></div>
        <div class="flex-row">
          <button class="btn btn-dark" @click="${()=>{this._showGlobalConfig=!this._showGlobalConfig}}">
            ${this._showGlobalConfig?"Hide":"Show"} Global Settings
          </button>
          <button class="btn btn-primary" @click="${this._addScale}">+ Add Color Scale</button>
        </div>
      </div>

      ${this._showGlobalConfig?$`
            <div class="global-settings">
              <h3>Global Settings</h3>
              <div class="controls">
                <div class="controls-row">
                  <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" .value="${this.globalSettings.swatchCount}" @input="${t=>this._updateGlobalSetting("swatchCount",parseInt(t.target.value,10))}" /></label>
                  <label class="min-w-100">Dist:
                    <select class="w-full" .value="${this.globalSettings.distributionType}" @change="${t=>this._updateGlobalSetting("distributionType",t.target.value)}">
                      <option value="even">Even</option>
                      <option value="manual">Manual</option>
                    </select>
                  </label>
                  <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" .value="${this.globalSettings.gamma}" @input="${t=>this._updateGlobalSetting("gamma",parseFloat(t.target.value))}" /></label>
                  <label class="compact row-layout flex-1">
                    <span class="nowrap">Relative Chroma (C):</span>
                    <input type="checkbox" ?checked="${this.globalSettings.autoChromaScaling}" @change="${t=>this._updateGlobalSetting("autoChromaScaling",t.target.checked)}" />
                  </label>
                </div>
                <div class="steps-manual flex-wrap">
                  <span class="steps-manual-title">Swatch Steps (L%): </span>
                  <div class="flex-wrap">
                    ${this.globalSettings.swatchSteps.map((t,e)=>$`
                      <input type="number" class="step-input" ?readonly="${this.globalSettings.distributionType==="even"}" .value="${B(t,1)}" @input="${r=>this._updateGlobalStep(e,parseFloat(r.target.value))}" />
                    `)}
                  </div>
                </div>
              </div>
            </div>
          `:""}

      <div class="sets">
        ${this.scales.map((t,e)=>$`
          <color-scale-set
            .scaleData="${t}"
            .globalSettings="${this.globalSettings}"
            @change="${r=>this._handleScaleChange(e,r.detail)}"
            @clone="${()=>this._cloneScale(e)}"
            @remove="${()=>this._removeScale(e)}" />
        `)}
      </div>
    `}};je.styles=M`
    :host {
      display: block;
      max-width: var(--color-guide-max-width, 1200px);
      margin: var(--color-guide-margin, 0 auto);
      padding: var(--color-guide-padding, 40px);
      background: var(--color-guide-background, white);
      font-family: var(--wi-font-sans, sans-serif);

      --color-guide-main-title-font-size: 36px;
      --color-guide-main-title-margin-bottom: 48px;

      --color-guide-header-bar-margin-bottom: 24px;

      --color-guide-global-settings-padding: 16px;
      --color-guide-global-settings-border-radius: 8px;
      --color-guide-global-settings-margin-bottom: 32px;
      --color-guide-global-settings-title-margin-bottom: 12px;
      --color-guide-global-settings-title-font-size: 18px;

      --color-guide-controls-gap: 16px;
      --color-guide-controls-font-size: 13px;
    }
    .main-title {
      font-size: var(--color-guide-main-title-font-size);
      font-weight: bold;
      margin-bottom: var(--color-guide-main-title-margin-bottom);
      color: #333;
    }
    /* Layout Utilities */
    .flex-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .flex-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .justify-between {
      justify-content: space-between;
    }

    .header-bar {
      margin-bottom: var(--color-guide-header-bar-margin-bottom);
    }
    .global-settings {
      background: #f8f8f8;
      padding: var(--color-guide-global-settings-padding);
      border-radius: var(--color-guide-global-settings-border-radius);
      margin-bottom: var(--color-guide-global-settings-margin-bottom);
      border: 1px solid #ddd;
    }
    .global-settings h3 {
      margin-top: 0;
      margin-bottom: var(--color-guide-global-settings-title-margin-bottom);
      font-family: var(--wi-font-serif, serif);
      font-size: var(--color-guide-global-settings-title-font-size);
      color: #333;
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--color-guide-controls-gap);
      font-size: var(--color-guide-controls-font-size);
    }
    .controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: flex-end;
    }
    .controls label {
       display: flex;
       flex-direction: column;
       gap: 4px;
       flex: 1;
       min-width: 120px;
    }
    .controls label.compact {
       flex: 0 0 auto;
       min-width: 80px;
    }
    .controls input, .controls select {
       padding: 4px 8px;
       border: 1px solid #ddd;
       border-radius: 4px;
       height: 28px;
       box-sizing: border-box;
    }
    .controls input[readonly], .controls select:disabled, .controls input:disabled {
      background-color: #eee;
    }
    .controls label.row-layout {
      flex-direction: row;
      align-items: center;
      gap: 8px;
    }
    .controls label.auto-flex {
      flex: 0 0 auto;
    }
    .controls label.min-w-100 {
      min-width: 100px;
    }
    .controls label.min-w-60 {
      min-width: 60px;
    }
    .controls .flex-1 {
      flex: 1;
    }
    .controls .w-full {
      width: 100%;
    }
    .controls .nowrap {
      white-space: nowrap;
    }
    .steps-manual {
      padding-top: 8px;
      border-top: 1px solid #eee;
      line-height: 28px;
    }
    .steps-manual-title {
      font-weight: bold;
    }
    .step-input {
      width: 60px;
    }
    .btn {
      padding: 8px 16px;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: opacity 0.2s;
    }
    .btn:hover {
      opacity: 0.85;
    }
    .btn-primary {
      background: #8854d0;
    }
    .btn-dark {
      background: #333;
    }
  `;It([Dt()],je.prototype,"scales",2);It([Dt()],je.prototype,"globalSettings",2);It([Dt()],je.prototype,"_showGlobalConfig",2);je=It([C("color-guide")],je);var ul=Object.getOwnPropertyDescriptor,hl=(t,e,r,s)=>{for(var n=s>1?void 0:s?ul(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let gr=class extends x{render(){return $``}};gr.styles=M`
    :host {
      display: inline-block;
    }
  `;gr=hl([C("wi-aside")],gr);var dl=Object.getOwnPropertyDescriptor,pl=(t,e,r,s)=>{for(var n=s>1?void 0:s?dl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let mr=class extends x{render(){return $``}};mr.styles=M`
    :host {
      display: inline-block;
    }
  `;mr=pl([C("wi-breadcrumb")],mr);const fl=t=>t.strings===void 0;const gl={CHILD:2},ml=t=>(...e)=>({_$litDirective$:t,values:e});class bl{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,s){this._$Ct=e,this._$AM=r,this._$Ci=s}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}}const Ze=(t,e)=>{const r=t._$AN;if(r===void 0)return!1;for(const s of r)s._$AO?.(e,!1),Ze(s,e);return!0},Et=t=>{let e,r;do{if((e=t._$AM)===void 0)break;r=e._$AN,r.delete(t),t=e}while(r?.size===0)},ba=t=>{for(let e;e=t._$AM;t=e){let r=e._$AN;if(r===void 0)e._$AN=r=new Set;else if(r.has(t))break;r.add(t),wl(e)}};function vl(t){this._$AN!==void 0?(Et(this),this._$AM=t,ba(this)):this._$AM=t}function yl(t,e=!1,r=0){const s=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(e)if(Array.isArray(s))for(let a=r;a<s.length;a++)Ze(s[a],!1),Et(s[a]);else s!=null&&(Ze(s,!1),Et(s));else Ze(this,t)}const wl=t=>{t.type==gl.CHILD&&(t._$AP??=yl,t._$AQ??=vl)};class _l extends bl{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,r,s){super._$AT(e,r,s),ba(this),this.isConnected=e._$AU}_$AO(e,r=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),r&&(Ze(this,e),Et(this))}setValue(e){if(fl(this._$Ct))this._$Ct._$AI(e,this);else{const r=[...this._$Ct._$AH];r[this._$Ci]=e,this._$Ct._$AI(r,this,0)}}disconnected(){}reconnected(){}}const $l=()=>new xl;class xl{}const ar=new WeakMap,Ml=ml(class extends _l{render(t){return D}update(t,[e]){const r=e!==this.G;return r&&this.G!==void 0&&this.rt(void 0),(r||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),D}rt(t){if(this.isConnected||(t=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let r=ar.get(e);r===void 0&&(r=new WeakMap,ar.set(e,r)),r.get(this.G)!==void 0&&this.G.call(this.ht,void 0),r.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?ar.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),va=":host{--button-color: var(--color, var(--color-major));--button-background-color: var(--background-color, var(--color));--button-padding: var(--padding, var(--size-2));--button-border-width: var(--border-width, var(--border-base));--button-border-color: var(--border-color, var(--color-border));--button-border-radius: var(--border-radius, var(--radius-md));--button-outline: var(--outline);--button-font: var(--font, var(--font-base));--button-user-select: var(--user-select);all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}button{margin:0;padding:0 var(--button-padding);background-color:var(--button-background-color);border:solid var(--button-border-width) var(--button-border-color);border-radius:var(--button-border-radius);outline:var(--button-outline);color:var(--button-color);font:var(--button-font);transition:all .2s ease-in-out;-webkit-user-select:var(--button-user-select);user-select:var(--button-user-select)}";var Cl=Object.defineProperty,Sl=Object.getOwnPropertyDescriptor,ps=(t,e,r,s)=>{for(var n=s>1?void 0:s?Sl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=(s?o(e,r,n):o(n))||n);return s&&n&&Cl(e,r,n),n};const Ol=Object.getOwnPropertyNames(HTMLButtonElement.prototype).filter(t=>t.startsWith("on"));let rt=class extends x{constructor(){super(...arguments),this.label="Button",this.events={},this.buttonRef=$l(),this.inheritedEvents=new Map}render(){return $`<button ${Ml(this.buttonRef)}>${this.label}</button>`}connectedCallback(){super.connectedCallback(),console.log("WiButton Styles:",va),this.captureEventAttributes()}captureEventAttributes(){Array.from(this.attributes).forEach(e=>{if(Ol.includes(e.name))try{const r=new Function("event",e.value);this.inheritedEvents.set(e.name,r)}catch(r){console.warn(`Failed to parse event handler for ${e.name}:`,r)}})}updated(t){super.updated(t),t.has("events")&&this.applyEvents()}firstUpdated(){this.applyEvents()}applyEvents(){const t=this.buttonRef.value;t&&(this.inheritedEvents.forEach((e,r)=>{t.addEventListener(r,e)}),Object.entries(this.events).forEach(([e,r])=>{const s=e.startsWith("on")?e.slice(2).toLowerCase():e.toLowerCase();t.addEventListener(s,r)}))}disconnectedCallback(){super.disconnectedCallback();const t=this.buttonRef.value;t&&(this.inheritedEvents.forEach((e,r)=>{t.removeEventListener(r,e)}),Object.entries(this.events).forEach(([e,r])=>{const s=e.startsWith("on")?e.slice(2).toLowerCase():e.toLowerCase();t.removeEventListener(s,r)}))}};rt.styles=M`
    ${An(va)}
  `;ps([Q({type:String})],rt.prototype,"label",2);ps([Q({type:Object})],rt.prototype,"events",2);rt=ps([C("wi-button")],rt);var Al=Object.getOwnPropertyDescriptor,kl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Al(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let br=class extends x{render(){return $``}};br.styles=M`
    :host {
      display: inline-block;
    }
  `;br=kl([C("wi-button-group")],br);var El=Object.getOwnPropertyDescriptor,Pl=(t,e,r,s)=>{for(var n=s>1?void 0:s?El(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let vr=class extends x{render(){return $``}};vr.styles=M`
    :host {
      display: inline-block;
    }
  `;vr=Pl([C("wi-card")],vr);var Ll=Object.getOwnPropertyDescriptor,Dl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Ll(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let yr=class extends x{render(){return $``}};yr.styles=M`
    :host {
      display: inline-block;
    }
  `;yr=Dl([C("wi-checkbox")],yr);var Rl=Object.getOwnPropertyDescriptor,zl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Rl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let wr=class extends x{render(){return $``}};wr.styles=M`
    :host {
      display: inline-block;
    }
  `;wr=zl([C("wi-checkbox-group")],wr);var Bl=Object.getOwnPropertyDescriptor,jl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Bl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let _r=class extends x{render(){return $``}};_r.styles=M`
    :host {
      display: inline-block;
    }
  `;_r=jl([C("wi-code")],_r);var Tl=Object.getOwnPropertyDescriptor,Hl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Tl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let $r=class extends x{render(){return $``}};$r.styles=M`
    :host {
      display: inline-block;
    }
  `;$r=Hl([C("wi-column")],$r);var Il=Object.getOwnPropertyDescriptor,Nl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Il(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let xr=class extends x{render(){return $``}};xr.styles=M`
    :host {
      display: inline-block;
    }
  `;xr=Nl([C("wi-dialog")],xr);var Gl=Object.getOwnPropertyDescriptor,Wl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Gl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Mr=class extends x{render(){return $``}};Mr.styles=M`
    :host {
      display: inline-block;
    }
  `;Mr=Wl([C("wi-divider")],Mr);var Ul=Object.getOwnPropertyDescriptor,ql=(t,e,r,s)=>{for(var n=s>1?void 0:s?Ul(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Cr=class extends x{render(){return $``}};Cr.styles=M`
    :host {
      display: inline-block;
    }
  `;Cr=ql([C("wi-flex")],Cr);var Fl=Object.getOwnPropertyDescriptor,Yl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Fl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Sr=class extends x{render(){return $``}};Sr.styles=M`
    :host {
      display: inline-block;
    }
  `;Sr=Yl([C("wi-grid")],Sr);var Xl=Object.getOwnPropertyDescriptor,Zl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Xl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Or=class extends x{render(){return $``}};Or.styles=M`
    :host {
      display: inline-block;
    }
  `;Or=Zl([C("wi-group")],Or);var Jl=Object.getOwnPropertyDescriptor,Vl=(t,e,r,s)=>{for(var n=s>1?void 0:s?Jl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Ar=class extends x{render(){return $``}};Ar.styles=M`
    :host {
      display: inline-block;
    }
  `;Ar=Vl([C("wi-header")],Ar);var Kl=Object.getOwnPropertyDescriptor,Ql=(t,e,r,s)=>{for(var n=s>1?void 0:s?Kl(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let kr=class extends x{render(){return $``}};kr.styles=M`
    :host {
      display: inline-block;
    }
  `;kr=Ql([C("wi-heading")],kr);var ec=Object.getOwnPropertyDescriptor,tc=(t,e,r,s)=>{for(var n=s>1?void 0:s?ec(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Er=class extends x{render(){return $``}};Er.styles=M`
    :host {
      display: inline-block;
    }
  `;Er=tc([C("wi-icon")],Er);var rc=Object.getOwnPropertyDescriptor,sc=(t,e,r,s)=>{for(var n=s>1?void 0:s?rc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Pr=class extends x{render(){return $``}};Pr.styles=M`
    :host {
      display: inline-block;
    }
  `;Pr=sc([C("wi-input")],Pr);var nc=Object.getOwnPropertyDescriptor,ac=(t,e,r,s)=>{for(var n=s>1?void 0:s?nc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Lr=class extends x{render(){return $``}};Lr.styles=M`
    :host {
      display: inline-block;
    }
  `;Lr=ac([C("wi-key-value")],Lr);var oc=Object.getOwnPropertyDescriptor,ic=(t,e,r,s)=>{for(var n=s>1?void 0:s?oc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Dr=class extends x{render(){return $``}};Dr.styles=M`
    :host {
      display: inline-block;
    }
  `;Dr=ic([C("wi-list")],Dr);var lc=Object.getOwnPropertyDescriptor,cc=(t,e,r,s)=>{for(var n=s>1?void 0:s?lc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Rr=class extends x{render(){return $``}};Rr.styles=M`
    :host {
      display: inline-block;
    }
  `;Rr=cc([C("wi-modal")],Rr);var uc=Object.getOwnPropertyDescriptor,hc=(t,e,r,s)=>{for(var n=s>1?void 0:s?uc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let zr=class extends x{render(){return $``}};zr.styles=M`
    :host {
      display: inline-block;
    }
  `;zr=hc([C("wi-notification")],zr);var dc=Object.getOwnPropertyDescriptor,pc=(t,e,r,s)=>{for(var n=s>1?void 0:s?dc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Br=class extends x{render(){return $``}};Br.styles=M`
    :host {
      display: inline-block;
    }
  `;Br=pc([C("wi-pagination")],Br);var fc=Object.getOwnPropertyDescriptor,gc=(t,e,r,s)=>{for(var n=s>1?void 0:s?fc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let jr=class extends x{render(){return $``}};jr.styles=M`
    :host {
      display: inline-block;
    }
  `;jr=gc([C("wi-panel")],jr);var mc=Object.getOwnPropertyDescriptor,bc=(t,e,r,s)=>{for(var n=s>1?void 0:s?mc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Tr=class extends x{render(){return $``}};Tr.styles=M`
    :host {
      display: inline-block;
    }
  `;Tr=bc([C("wi-paragraph")],Tr);var vc=Object.getOwnPropertyDescriptor,yc=(t,e,r,s)=>{for(var n=s>1?void 0:s?vc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Hr=class extends x{render(){return $``}};Hr.styles=M`
    :host {
      display: inline-block;
    }
  `;Hr=yc([C("wi-radio")],Hr);var wc=Object.getOwnPropertyDescriptor,_c=(t,e,r,s)=>{for(var n=s>1?void 0:s?wc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Ir=class extends x{render(){return $``}};Ir.styles=M`
    :host {
      display: inline-block;
    }
  `;Ir=_c([C("wi-radio-group")],Ir);var $c=Object.getOwnPropertyDescriptor,xc=(t,e,r,s)=>{for(var n=s>1?void 0:s?$c(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Nr=class extends x{render(){return $``}};Nr.styles=M`
    :host {
      display: inline-block;
    }
  `;Nr=xc([C("wi-router")],Nr);var Mc=Object.getOwnPropertyDescriptor,Cc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Mc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Gr=class extends x{render(){return $``}};Gr.styles=M`
    :host {
      display: inline-block;
    }
  `;Gr=Cc([C("wi-switch")],Gr);var Sc=Object.getOwnPropertyDescriptor,Oc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Sc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Wr=class extends x{render(){return $``}};Wr.styles=M`
    :host {
      display: inline-block;
    }
  `;Wr=Oc([C("wi-table")],Wr);var Ac=Object.getOwnPropertyDescriptor,kc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Ac(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Ur=class extends x{render(){return $``}};Ur.styles=M`
    :host {
      display: inline-block;
    }
  `;Ur=kc([C("wi-tabs")],Ur);var Ec=Object.getOwnPropertyDescriptor,Pc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Ec(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let qr=class extends x{render(){return $``}};qr.styles=M`
    :host {
      display: inline-block;
    }
  `;qr=Pc([C("wi-tag")],qr);var Lc=Object.getOwnPropertyDescriptor,Dc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Lc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Fr=class extends x{render(){return $``}};Fr.styles=M`
    :host {
      display: inline-block;
    }
  `;Fr=Dc([C("wi-tag-group")],Fr);var Rc=Object.getOwnPropertyDescriptor,zc=(t,e,r,s)=>{for(var n=s>1?void 0:s?Rc(e,r):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(n=o(n)||n);return n};let Yr=class extends x{render(){return $``}};Yr.styles=M`
    :host {
      display: inline-block;
    }
  `;Yr=zc([C("wi-textarea")],Yr);const bt=document.querySelector("#app");if(bt){bt.innerHTML=`
    <div style="padding: 20px; font-family: sans-serif; background: #f0f2f5; min-height: 100vh;">
      <section style="margin-bottom: 40px;">
        <color-guide></color-guide>
      </section>

      <section style="background: white; padding: 24px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
        <h1>WiButton Demo</h1>

        <section style="margin-bottom: 20px;">
          <h2>Basic Usage</h2>
          <wi-button label="Click Me"></wi-button>
        </section>

        <section style="margin-bottom: 20px;">
          <h2>With Events</h2>
          <wi-button label="Click for Alert" onclick="alert('Button Clicked!')"></wi-button>
          <wi-button label="Log to Console" id="console-btn"></wi-button>
        </section>

        <section>
          <h2>Dynamic Label</h2>
          <wi-button label="Initial Label" id="dynamic-btn"></wi-button>
        </section>
      </section>
    </div>
  `;const t=bt.querySelector("#console-btn");t&&t.addEventListener("click",()=>{console.debug(`Console button clicked at ${new Date().toLocaleTimeString()}`)});const e=bt.querySelector("#dynamic-btn");if(e){let r=0;e.addEventListener("click",()=>{r++,e.label=`Clicked ${r} times`})}}
//# sourceMappingURL=docs-DPrb4KT8.js.map
