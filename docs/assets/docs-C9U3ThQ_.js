var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=globalThis,d=u.ShadowRoot&&(u.ShadyCSS===void 0||u.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,f=Symbol(),p=new WeakMap,m=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==f)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(d&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=p.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&p.set(t,e))}return e}toString(){return this.cssText}},h=e=>new m(typeof e==`string`?e:e+``,void 0,f),g=(e,...t)=>new m(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,f),_=(e,t)=>{if(d)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=u.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},v=d?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return h(t)})(e):e,{is:ee,defineProperty:te,getOwnPropertyDescriptor:ne,getOwnPropertyNames:re,getOwnPropertySymbols:ie,getPrototypeOf:ae}=Object,oe=globalThis,se=oe.trustedTypes,ce=se?se.emptyScript:``,le=oe.reactiveElementPolyfillSupport,ue=(e,t)=>e,de={toAttribute(e,t){switch(t){case Boolean:e=e?ce:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},fe=(e,t)=>!ee(e,t),pe={attribute:!0,type:String,converter:de,reflect:!1,useDefault:!1,hasChanged:fe};Symbol.metadata??=Symbol(`metadata`),oe.litPropertyMetadata??=new WeakMap;var me=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=pe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&te(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ne(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??pe}static _$Ei(){if(this.hasOwnProperty(ue(`elementProperties`)))return;let e=ae(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ue(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ue(`properties`))){let e=this.properties,t=[...re(e),...ie(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(v(e))}else e!==void 0&&t.push(v(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?de:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?de:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??fe)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};me.elementStyles=[],me.shadowRootOptions={mode:`open`},me[ue(`elementProperties`)]=new Map,me[ue(`finalized`)]=new Map,le?.({ReactiveElement:me}),(oe.reactiveElementVersions??=[]).push(`2.1.2`);var he=globalThis,ge=e=>e,_e=he.trustedTypes,ve=_e?_e.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ye=`$lit$`,be=`lit$${Math.random().toFixed(9).slice(2)}$`,xe=`?`+be,Se=`<${xe}>`,Ce=document,we=()=>Ce.createComment(``),Te=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ee=Array.isArray,De=e=>Ee(e)||typeof e?.[Symbol.iterator]==`function`,Oe=`[ 	
\f\r]`,ke=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ae=/-->/g,je=/>/g,Me=RegExp(`>|${Oe}(?:([^\\s"'>=/]+)(${Oe}*=${Oe}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Ne=/'/g,Pe=/"/g,Fe=/^(?:script|style|textarea|title)$/i,y=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Ie=Symbol.for(`lit-noChange`),b=Symbol.for(`lit-nothing`),Le=new WeakMap,Re=Ce.createTreeWalker(Ce,129);function ze(e,t){if(!Ee(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ve===void 0?t:ve.createHTML(t)}var Be=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=ke;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===ke?c[1]===`!--`?o=Ae:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Me):(Fe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Me):o=je:o===Me?c[0]===`>`?(o=i??ke,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Me:c[3]===`"`?Pe:Ne):o===Pe||o===Ne?o=Me:o===Ae||o===je?o=ke:(o=Me,i=void 0);let d=o===Me&&e[t+1].startsWith(`/>`)?` `:``;a+=o===ke?n+Se:l>=0?(r.push(s),n.slice(0,l)+ye+n.slice(l)+be+d):n+be+(l===-2?t:d)}return[ze(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Ve=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Be(t,n);if(this.el=e.createElement(l,r),Re.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Re.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ye)){let t=u[o++],n=i.getAttribute(e).split(be),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Ke:r[1]===`?`?qe:r[1]===`@`?Je:Ge}),i.removeAttribute(e)}else e.startsWith(be)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Fe.test(i.tagName)){let e=i.textContent.split(be),t=e.length-1;if(t>0){i.textContent=_e?_e.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],we()),Re.nextNode(),c.push({type:2,index:++a});i.append(e[t],we())}}}else if(i.nodeType===8){if(i.data===xe)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(be,e+1))!==-1;)c.push({type:7,index:a}),e+=be.length-1}}a++}}static createElement(e,t){let n=Ce.createElement(`template`);return n.innerHTML=e,n}};function He(e,t,n=e,r){if(t===Ie)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Te(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=He(e,i._$AS(e,t.values),i,r)),t}var Ue=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Ce).importNode(t,!0);Re.currentNode=r;let i=Re.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new We(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ye(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Re.nextNode(),a++)}return Re.currentNode=Ce,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},We=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=He(this,e,t),Te(e)?e===b||e==null||e===``?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==Ie&&this._(e):e._$litType$===void 0?e.nodeType===void 0?De(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&Te(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ce.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Ve.createElement(ze(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Ue(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Le.get(e.strings);return t===void 0&&Le.set(e.strings,t=new Ve(e)),t}k(t){Ee(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(we()),this.O(we()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ge(e).nextSibling;ge(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ge=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=b}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=He(this,e,t,0),a=!Te(e)||e!==this._$AH&&e!==Ie,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=He(this,r[n+o],t,o),s===Ie&&(s=this._$AH[o]),a||=!Te(s)||s!==this._$AH[o],s===b?e=b:e!==b&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Ke=class extends Ge{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},qe=class extends Ge{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},Je=class extends Ge{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=He(this,e,t,0)??b)===Ie)return;let n=this._$AH,r=e===b&&n!==b||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==b&&(n===b||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ye=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){He(this,e)}},Xe={M:ye,P:be,A:xe,C:1,L:Be,R:Ue,D:De,V:He,I:We,H:Ge,N:qe,U:Je,B:Ke,F:Ye};(0,he.litHtmlPolyfillSupport)?.(Ve,We),(he.litHtmlVersions??=[]).push(`3.3.3`);var Ze=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new We(t.insertBefore(we(),e),e,void 0,n??{})}return i._$AI(e),i},Qe=globalThis,x=class extends me{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ze(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ie}};x._$litElement$=!0,x.finalized=!0,Qe.litElementHydrateSupport?.({LitElement:x}),(0,Qe.litElementPolyfillSupport)?.({LitElement:x}),(Qe.litElementVersions??=[]).push(`4.2.2`);var S=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},$e={attribute:!0,type:String,converter:de,reflect:!1,hasChanged:fe},et=(e=$e,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function C(e){return(t,n)=>typeof n==`object`?et(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function w(e){return C({...e,state:!0,attribute:!1})}var tt=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function nt(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return tt(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return tt(n,r,{get(){return a(this)}})}}function T(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var rt=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};rt=T([S(`wi-aside`)],rt);var it=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};it=T([S(`wi-breadcrumb`)],it);function at(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function ot(e,t){return typeof t==`bigint`?t.toString():t}var st=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function ct(e){return new st(e)}function lt(e){return e==null}function ut(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function dt(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function ft(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function pt(e){return ft(e._zod.def)??e._zod.def.shape}function mt(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return dt(this,t,e),e},enumerable:!0,configurable:!0})}function ht(e,t,n){t in e?dt(e,t,n):e[t]=n}function gt(e,t,n,r){let i=pt(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?mt(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):ht(e,a,r?r(n.value,a):n.value))}}function _t(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}var vt=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function yt(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function bt(e){if(yt(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return yt(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function xt(e){return bt(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var St=new Set([`string`,`number`,`symbol`]);function Ct(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function wt(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function Tt(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function Et(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}var Dt={safeint:[-(2**53-1),2**53-1],int32:[-0x80000000,0x7fffffff],uint32:[0,0xffffffff],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Ot={int64:[BigInt(`-9223372036854775808`),BigInt(`9223372036854775807`)],uint64:[BigInt(0),BigInt(`18446744073709551615`)]};function kt(e,t){let n=pt(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function At(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(kt(t,n)):void 0,o={};return gt(o,t,Reflect.ownKeys(pt(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),wt(t,_t(t._zod.def,{shape:o,checks:[]}))}function jt(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function Mt(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function Nt(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function Pt(e){return typeof e==`string`?e:e?.message}function Ft(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function It(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function Lt(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:Pt(e.inst?._zod.def?.error?.(e))??Pt(a?.(e))??Pt(t?.error?.(e))??Pt(n.customError?.(e))??Pt(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}var Rt=/[\uD800-\uDBFF]/;function zt(e){let t=e.length;if(!Rt.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function Bt(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function Vt(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function Ht(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):Gt(e,n,r.value)}}function Ut(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function Wt(e,t,n){return Ut(e,t,n,!1)}function Gt(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:Ut(this,t,n.bind(this))},set(e){Ut(this,t,e)}})}function Kt(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}var qt,Jt=!1,Yt={configurable:!0,get(){Jt=!0}};function Xt(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&qt!==e._zod?qt=void 0:(qt=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,Yt);let e=Jt;Jt=!1;try{let r=n(this);return Jt?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),Jt||=e,r}catch(n){throw delete this[t],Jt||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}function Zt(e,t,n,r){let i=Kt(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}var Qt,$t={value:void 0,enumerable:!1},en=`captureStackTrace`in Error?Error:null;function tn(e){let t=en;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return en=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}function E(e,t,n,r){let i={};function a(e){this.def=e,this.constr=d,this.traits=new Set}a.prototype=i;let o=n,s=o&&new WeakSet;function c(n,r){if(!n._zod){$t.value=new a(r);try{Object.defineProperty(n,"_zod",$t)}finally{$t.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),s){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;s.has(i)||(s.add(i),Ht(i,o))}let i=d.prototype;for(let e in i)Object.prototype.hasOwnProperty.call(i,e)&&(e in n||(n[e]=i[e].bind(n)))}let l=r?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:e});function d(e){let t=r?.Parent?tn(u):this;c(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}var nn=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}};(Qt=globalThis).__zod_globalConfig??(Qt.__zod_globalConfig={});var rn=globalThis.__zod_globalConfig;function an(e){return e&&Object.assign(rn,e),rn}function on(){let e=this._zod;return e.message??=JSON.stringify(e.def,ot,2),e.message}function sn(e){this._zod.message=e}var cn={get:on,set:sn,enumerable:!0,configurable:!0},ln={value:void 0,enumerable:!1},un=new WeakSet([Object.prototype,Error.prototype]),dn=E(`$ZodError`,(e,t)=>{e.name=`$ZodError`,ln.value=t,Object.defineProperty(e,"issues",ln),ln.value=void 0,Object.defineProperty(e,"message",cn);let n=Object.getPrototypeOf(e);un.has(n)||(un.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))},void 0,{Parent:Error}),fn=(e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new nn;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>Lt(e,o,an())));throw vt(n,a?.callee??t),n}return s.value};return t})(dn),pn=(e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>Lt(e,o,an())));throw vt(n,a?.callee??t),n}return s.value};return t})(dn),mn=(e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new nn;return a.issues.length?hn(e,a.issues,i):{success:!0,data:a.value}})(dn);function hn(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>Lt(e,n,an()))),t=void 0,n=void 0),r},set error(e){r=e,t=void 0,n=void 0}}}var gn=(e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?hn(e,a.issues,i):{success:!0,data:a.value}})(dn),_n=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,vn=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,yn=/^[\s\S]{0,}$/,bn=/^-?\d+$/,xn=/^-?\d+(?:\.\d+)?$/,Sn=/^(?:true|false)$/i,Cn=E(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),wn=e=>{let t=e.value;return!lt(t)&&t.length!==void 0},Tn={number:`number`,bigint:`bigint`,object:`date`},En=E(`$ZodCheckLessThan`,(e,t)=>{Cn.init(e,t);let n=Tn[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:Tn[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Dn=E(`$ZodCheckGreaterThan`,(e,t)=>{Cn.init(e,t);let n=Tn[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:Tn[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),On=E(`$ZodCheckNumberFormat`,(e,t)=>{Cn.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=Dt[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),kn=E(`$ZodCheckMinLength`,(e,t)=>{var n;Cn.init(e,t),(n=e._zod.def).when??(n.when=wn),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?zt(r):i)>=t.minimum)return;let a=Bt(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),An=E(`$ZodCheckOverwrite`,(e,t)=>{Cn.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}}),jn={major:4,minor:6,patch:7},Mn=E(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=jn;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=jt(t),a;for(let o of n){if(o._zod.def.when){if(Mt(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new nn;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(It(t.issues,n,e),i||=jt(t,n))});else{if(t.issues.length===n)continue;It(t.issues,n,e),i||=jt(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(jt(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new nn;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new nn;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return Wt(this,`~standard`,Fn(this))},set"~standard"(e){Ut(this,`~standard`,e)}}),Nn=(e,t)=>e.issues.length?{issues:e.issues.map(e=>Lt(e,t,an()))}:{value:e.value};async function Pn(e,t){let n={async:!0};return Nn(await e._zod.run({value:t,issues:[]},n),n)}function Fn(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return Nn(r,n)}catch{}return Pn(e,t)},vendor:`zod`,version:1}}var In=E(`$ZodString`,(e,t)=>{Mn.init(e,t),e._zod.pattern=t.pattern??yn,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),Ln=/^[0-9a-zA-Z+/]*={0,2}$/,Rn=/^[A-Za-z0-9_-]*$/,zn=E(`$ZodNumber`,(e,t)=>{Mn.init(e,t),e._zod.pattern=xn,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),Bn=E(`$ZodNumberFormat`,(e,t)=>{On.init(e,t),zn.init(e,t)}),Vn=E(`$ZodBoolean`,(e,t)=>{Mn.init(e,t),e._zod.pattern=Sn,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),Hn=E(`$ZodNever`,(e,t)=>{Mn.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)});function Un(e,t){let n=Ft(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of Ft(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,It(n.issues,t,e),n}}return i(n,a)}}var Wn=e=>Array.isArray(e)?e.length:-1;function Gn(e,t,n){e.issues.length&&t.issues.push(...Nt(n,e.issues)),t.value[n]=e.value}var Kn=E(`$ZodArray`,(e,t)=>{Mn.init(e,t);let n=rn.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>Gn(t,r,e)));else if(Gn(c,r,e),s&&c.issues.length!==0&&jt(c))break}return o.length?Promise.all(o).then(()=>r):r},Un(e,Wn)});function qn(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...Nt(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}var Jn=[];function Yn(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:Jn,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=Et(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function Xn(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(jt(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>qn(e,n,i,t,d,f))):qn(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var Zn=E(`$ZodObject`,(e,t)=>{Mn.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let i=ct(()=>Yn(t));Xt(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||dt(n,e,new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let a=yt,o=t.catchall,s,c=rn.memoizer;c?.attach(e),e._zod.parse=(t,n)=>{s??=i.value;let r=t.value;if(!a(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=c?c.alloc(e,t,{},n):{};let l=[],u=s.shape,d=n?.abortEarly,f=t.issues.length;for(let e of s.allKeys){if(d&&t.issues.length!==f){if(jt(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let i=u[e],a=i._zod.optin,o=i._zod.optout,s=i._zod.run({value:r[e],issues:[]},n);s instanceof Promise?l.push(s.then(n=>qn(n,t,e,r,a,o))):qn(s,t,e,r,a,o)}return o?Xn(l,r,t,n,i.value,e,d===!0):l.length?Promise.all(l).then(()=>t):t}});function Qn(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!jt(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>Lt(e,r,an())))}),t)}var $n=E(`$ZodUnion`,(e,t)=>{Mn.init(e,t),Xt(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),Xt(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),Xt(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),Xt(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>ut(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>Qn(t,r,e,i)):Qn(o,r,e,i)}}),er=E(`$ZodTuple`,(e,t)=>{Mn.init(e,t);let n=t.items,r=rn.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=tr(n,`optin`),l=tr(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=jt(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(jt(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>nr(t,i,e))):nr(r,i,e)}}return s.length?Promise.all(s).then(()=>rr(u,i,n,o,l)):rr(u,i,n,o,l)}});function tr(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function nr(e,t,n){e.issues.length&&t.issues.push(...Nt(n,e.issues)),t.value[n]=e.value}function rr(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...Nt(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}var ir=E(`$ZodEnum`,(e,t)=>{Mn.init(e,t);let n=at(t.entries),r=new Set(n);e._zod.values=r,Xt(e,`pattern`,e=>{let t=at(e.def.entries).filter(e=>St.has(typeof e));return RegExp(t.length?`^(${t.map(e=>Ct(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}});function ar(e,t){return e.value=t.issues.length?void 0:t.value,e}var or=E(`$ZodOptional`,(e,t)=>{Mn.init(e,t),Xt(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,Xt(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t,void 0]):void 0}),Xt(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${ut(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>ar(e,t)):ar(e,r)}return t.innerType._zod.run(e,n)}}),sr=E(`$ZodDefault`,(e,t)=>{Mn.init(e,t),e._zod.optin=`defaulted`,Xt(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>cr(e,t)):cr(r,t)}});function cr(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var lr=E(`$ZodCustom`,(e,t)=>{Cn.init(e,t),Mn.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>ur(t,n,r,e));ur(i,n,r,e)}});function ur(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(Vt(e))}}var dr,fr=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};function pr(){return new fr}(dr=globalThis).__zod_globalRegistry??(dr.__zod_globalRegistry=pr());var mr=globalThis.__zod_globalRegistry;function hr(e){return e.checks&&=[...e.checks],e}function gr(e,t){return new e(hr({type:`string`,...Tt(t)}))}function _r(e,t){return new e(hr({type:`number`,checks:[],...Tt(t)}))}function vr(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...Tt(t)})}function yr(e,t){return new e({type:`boolean`,...Tt(t)})}function br(e,t){return new e({type:`never`,...Tt(t)})}function xr(e,t){return new En({check:`less_than`,...Tt(t),value:e,inclusive:!0})}function Sr(e,t){return new Dn({check:`greater_than`,...Tt(t),value:e,inclusive:!0})}function Cr(e,t){return new kn({check:`min_length`,...Tt(t),minimum:e})}function wr(e){return new An({check:`overwrite`,tx:e})}function Tr(){return wr(e=>e.trim())}function Er(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...Tt(n)})}function Dr(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&dt(e,t,n[t]);return e}function Or(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??mr,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function kr(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function D(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,D(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&Dr(o.schema,c),t.io===`input`&&zr(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function Ar(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function jr(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${Ar(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+Ar(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function Mr(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;Mr(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var Nr=new Set([`type`,`properties`,`required`,`additionalProperties`]),Pr=[`oneOf`,`anyOf`];function Fr(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function Ir(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!Nr.has(e))return null;t.push(n)}let n={},r=new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??Fr(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}dt(n,r,e.length===1?e[0]:Ir(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=Fr(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function Lr(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of Nr)if(t in e)return;let n=t.filter(e=>Pr.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=Ir(t);else{let e=n[0],i=Pr.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>Ir([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,Dr(e,r))}function Rr(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):Dr(i,s),Dr(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())Mr(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])Lr(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}Dr(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,dt(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:Br(t,`input`,e.processors),output:Br(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function zr(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return zr(r.element,n);if(r.type===`set`)return zr(r.valueType,n);if(r.type===`lazy`)return zr(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return zr(r.innerType,n);if(r.type===`intersection`)return zr(r.left,n)||zr(r.right,n);if(r.type===`record`||r.type===`map`)return zr(r.keyType,n)||zr(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:zr(r.in,n)||zr(r.out,n);if(r.type===`object`){for(let e in r.shape)if(zr(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(zr(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(zr(e,n))return!0;return!!(r.rest&&zr(r.rest,n))}return!1}var Br=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=Or({...i??{},target:a,io:t,processors:n});return D(e,o),jr(o,e),Rr(o,e)},Vr=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},Hr=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},Ur=(e,t)=>{Vr(e,`minimum`,t),Hr(e,`maximum`,t)},Wr=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},Gr=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},Kr=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},qr=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},Jr=(e,t)=>Vr(e,`minimum`,t.minimum),Yr=(e,t)=>Hr(e,`maximum`,t.maximum),Xr=e=>(t,n)=>{qr(t,n.format);let[r,i]=e[n.format];Vr(t,`minimum`,r),Hr(t,`maximum`,i)},Zr={greater_than:(e,t)=>Vr(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>Hr(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>Wr(e,t.value),number_format:Xr(Dt),bigint_format:Xr(Ot),min_length:Jr,max_length:Yr,length_equals:(e,t)=>Ur(e,t.length),min_size:Jr,max_size:Yr,size_equals:(e,t)=>Ur(e,t.size),string_format:(e,t)=>{qr(e,t.format),t.pattern&&Gr(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Kr(e,t.mime)};function Qr(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)Zr[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&Vr(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&Vr(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&Hr(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&Hr(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&Wr(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&Kr(t,i.mime);for(let e of i.patterns??[])Gr(t,e);return t}var $r={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},ei=new Map([[Ln,_n],[Rn,vn]]),ti=e=>ei.get(e)??e,ni=(e,t,n,r)=>{let i=n;i.type=`string`;let{minimum:a,maximum:o,format:s,patterns:c,contentEncoding:l,laxFormat:u}=Qr(e);if(typeof a==`number`&&(i.minLength=a),typeof o==`number`&&(i.maxLength=o),s&&(i.format=$r[s]??s,i.format===``&&delete i.format,(s===`time`||u)&&delete i.format),l&&(i.contentEncoding=l),c&&c.size>0){let e=[...c].map(ti);e.length===1?i.pattern=e[0].source:e.length>1&&(i.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},ri=(e,t,n,r)=>{let i=n,{minimum:a,maximum:o,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=Qr(e);i.type=u?`integer`:`number`;let d=typeof l==`number`&&l>=(a??-1/0),f=typeof c==`number`&&c<=(o??1/0),p=t.target===`draft-04`||t.target===`openapi-3.0`;if(d?p?(i.minimum=l,i.exclusiveMinimum=!0):i.exclusiveMinimum=l:typeof a==`number`&&(i.minimum=a),f?p?(i.maximum=c,i.exclusiveMaximum=!0):i.exclusiveMaximum=c:typeof o==`number`&&(i.maximum=o),s){let n=new Set;for(let a of s)Number.isFinite(a)&&a!==0?n.add(Math.abs(a)):kr(e,t,i,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...o]=n;a!==void 0&&(i.multipleOf=a),o.length&&(i.allOf=[...i.allOf??[],...o.map(e=>({multipleOf:e}))])}},ii=(e,t,n,r)=>{n.type=`boolean`},ai=(e,t,n,r)=>{kr(e,t,n,r,`BigInt cannot be represented in JSON Schema`)},oi=(e,t,n,r)=>{kr(e,t,n,r,`Symbols cannot be represented in JSON Schema`)},si=(e,t,n,r)=>{t.target===`openapi-3.0`?(n.type=`string`,n.nullable=!0,n.enum=[null]):n.type=`null`},ci=(e,t,n,r)=>{kr(e,t,n,r,`Undefined cannot be represented in JSON Schema`)},li=(e,t,n,r)=>{kr(e,t,n,r,`Void cannot be represented in JSON Schema`)},ui=(e,t,n,r)=>{n.not={}},di=(e,t,n,r)=>{},fi=(e,t,n,r)=>{},pi=(e,t,n,r)=>{kr(e,t,n,r,`Date cannot be represented in JSON Schema`)},mi=(e,t,n,r)=>{let i=at(e._zod.def.entries);i.length===0?n.not={}:(i.every(e=>typeof e==`number`)&&(n.type=`number`),i.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=i)},hi=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(kr(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(kr(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},gi=(e,t,n,r)=>{kr(e,t,n,r,`NaN cannot be represented in JSON Schema`)},_i=(e,t,n,r)=>{let i=n,a=e._zod.pattern;if(!a)throw Error(`Pattern not found in template literal`);i.type=`string`,i.pattern=a.source},vi=(e,t,n,r)=>{let i=n;i.type=`string`,i.format=`binary`,i.contentEncoding=`binary`;let{minimum:a,maximum:o,mime:s}=Qr(e);a!==void 0&&(i.minLength=a),o!==void 0&&(i.maxLength=o),s&&(s.length===0?i.not={}:s.length===1?i.contentMediaType=s[0]:i.anyOf=s.map(e=>({contentMediaType:e})))},yi=(e,t,n,r)=>{n.type=`boolean`},bi=(e,t,n,r)=>{kr(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},xi=(e,t,n,r)=>{kr(e,t,n,r,`Function types cannot be represented in JSON Schema`)},Si=(e,t,n,r)=>{kr(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},Ci=(e,t,n,r)=>{kr(e,t,n,r,`Map cannot be represented in JSON Schema`)},wi=(e,t,n,r)=>{kr(e,t,n,r,`Set cannot be represented in JSON Schema`)},Ti=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=Qr(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=D(a.element,t,{...r,path:[...r.path,`items`]})};function Ei(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?Ei(t.out):t.type===`catch`?Ei(t.innerType):e._zod.optin}var Di=(e,t,n,r)=>{let i=n,a=e._zod.def,o=a.shape;if(Object.getOwnPropertySymbols(o).length&&kr(e,t,i,r,`Symbol keys cannot be represented in JSON Schema`))return;i.type=`object`,i.properties={};for(let e in o)dt(i.properties,e,D(o[e],t,{...r,path:[...r.path,`properties`,e]}));let s=[];for(let e of Object.keys(o)){let n=a.shape[e];(t.io===`input`?Ei(n)===void 0:n._zod.optout===void 0)&&s.push(e)}s.length>0&&(i.required=s),a.catchall?._zod.def.type===`never`?i.additionalProperties=!1:a.catchall?a.catchall&&(i.additionalProperties=D(a.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(i.additionalProperties=!1)},Oi=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>D(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},ki=(e,t,n,r)=>{let i=e._zod.def,a=D(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=D(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},Ai=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`array`;let o=t.target===`draft-2020-12`?`prefixItems`:`items`,s=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,c=a.items.map((e,n)=>D(e,t,{...r,path:[...r.path,o,n]})),l=a.rest?D(a.rest,t,{...r,path:[...r.path,s,...t.target===`openapi-3.0`?[a.items.length]:[]]}):null,u=a.items.length;for(;u>0;){let e=a.items[u-1];if(!(t.io===`input`?Ei(e)!==void 0:e._zod.optout===`optional`))break;u--}let d=a.items.length,f=!a.rest;t.target===`draft-2020-12`?(i.prefixItems=c,f?i.items=!1:l&&(i.items=l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):t.target===`openapi-3.0`?(i.items={anyOf:c},l&&i.items.anyOf.push(l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):(i.items=c,f?i.additionalItems=!1:l&&(i.additionalItems=l),u>0&&(i.minItems=u),f&&(i.maxItems=d));let{minimum:p,maximum:m}=Qr(e);typeof p==`number`&&(i.minItems=p),typeof m==`number`&&(i.maxItems=m)};function ji(e,t,n){if(t.$ref){if(n.has(t))return t;n.add(t);let r=e.get(t)?.def;if(!r)return t;let i=ji(e,r,n);return i===r?t:i}for(let r of[`anyOf`,`oneOf`]){let i=t[r];if(!Array.isArray(i))continue;let a=i.map(t=>ji(e,t,n));a.some((e,t)=>e!==i[t])&&(t={...t,[r]:a})}let r=Array.isArray(t.type)?t.type:[t.type],i=!r.includes(`string`)&&r.some(e=>e===`number`||e===`integer`),a=t.enum??(t.const===void 0?void 0:[t.const]);if(!i&&!a?.some(e=>typeof e==`number`))return t;let{minimum:o,maximum:s,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:f,...p}=t;return p.enum?p.enum=p.enum.map(e=>typeof e==`number`?String(e):e):typeof p.const==`number`&&(p.const=String(p.const)),i&&(p.type=`string`,a||(p.pattern=(r.includes(`number`)?xn:bn).source)),p}var Mi=new WeakMap;function Ni(e){let t=new Map;for(let n of e.seen.values())n.def&&!t.has(n.schema)&&t.set(n.schema,n);let n=new Map;for(let r of Mi.get(e)??[]){let i=e.seen.get(r),a=(i?.def??i?.schema)?.propertyNames;if(!a||a===!0||n.has(a))continue;let o=ji(t,a,new Set);o!==a&&n.set(a,o)}if(n.size)for(let t of e.seen.values())for(let e of[t.schema,t.def]){let t=e&&n.get(e.propertyNames);t&&(e.propertyNames=t)}}var Pi=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`object`;let o=a.keyType,s=Qr(o).patterns;if(a.mode===`loose`&&s&&s.size>0){let e=D(a.valueType,t,{...r,path:[...r.path,`patternProperties`,`*`]});i.patternProperties={};for(let t of s)dt(i.patternProperties,ti(t).source,e)}else{if(t.target===`draft-07`||t.target===`draft-2020-12`){i.propertyNames=D(a.keyType,t,{...r,path:[...r.path,`propertyNames`]});let n=Mi.get(t);n||(n=[],Mi.set(t,n),t.deferred.push(()=>Ni(t))),n.push(e)}i.additionalProperties=D(a.valueType,t,{...r,path:[...r.path,`additionalProperties`]})}let c=o._zod.values,l=t.io===`input`&&Ei(a.valueType)!==void 0;if(c&&!a.partial&&!l){let e=[...c].filter(e=>typeof e==`string`||typeof e==`number`);e.length>0&&(i.required=e.map(String))}},Fi=(e,t,n,r)=>{let i=e._zod.def,a=D(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},Ii=(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},Li=Symbol();function Ri(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(kr(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),Li):JSON.parse(o)}var zi={string:ni,number:ri,boolean:ii,bigint:ai,symbol:oi,null:si,undefined:ci,void:li,never:ui,any:di,unknown:fi,date:pi,enum:mi,literal:hi,nan:gi,template_literal:_i,file:vi,success:yi,custom:bi,function:xi,transform:Si,map:Ci,set:wi,array:Ti,object:Di,union:Oi,intersection:ki,tuple:Ai,record:Pi,nullable:Fi,nonoptional:Ii,default:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=Ri(i.defaultValue,e,t,n,r);o!==Li&&(n.default=o)},prefault:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=Ri(i.defaultValue,e,t,n,r);o!==Li&&(n._prefault=o)},catch:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o;try{o=i.catchValue(void 0)}catch{kr(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},pipe:(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;D(o,t,r);let s=t.seen.get(e);s.ref=o},readonly:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},promise:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},optional:(e,t,n,r)=>{let i=e._zod.def;D(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},lazy:(e,t,n,r)=>{let i=e._zod.innerType;D(i,t,r);let a=t.seen.get(e);a.ref=i}};function Bi(e,t){if(`_idmap`in e){let n=e,r=Or({...t,processors:zi}),i={};for(let e of n._idmap.entries()){let[t,n]=e;D(n,r)}let a={};r.external={registry:n,uri:t?.uri,defs:i};for(let e of n._idmap.entries()){let[t,n]=e;jr(r,n),dt(a,t,Rr(r,n))}return Object.keys(i).length>0&&(a.__shared={[r.target===`draft-2020-12`?`$defs`:`definitions`]:i}),{schemas:a}}let n=Or({...t,processors:zi});return D(e,n),jr(n,e),Rr(n,e)}var Vi=E(`ZodMiniType`,(e,t)=>{if(!e._zod)throw Error(`Uninitialized schema in ZodMiniType.`);Mn.init(e,t),e.def=t,e.type=t.type},{get with(){return this.check},set with(e){Ut(this,`with`,e)},parse(e,t){return fn(this,e,t,{callee:this.parse})},parseAsync(e,t){return pn(this,e,t,{callee:this.parseAsync})},safeParse(e,t){return mn(this,e,t)},safeParseAsync(e,t){return gn(this,e,t)},check(...e){let t=this.def;return this.clone({...t,checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]},{parent:!0})},clone(e,t){return wt(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},apply(e,...t){return t.length===0?e(this):e(this,...t)}}),Hi=E(`ZodMiniString`,(e,t)=>{In.init(e,t),Vi.init(e,t)});function O(e){return gr(Hi,e)}var Ui=E(`ZodMiniNumber`,(e,t)=>{zn.init(e,t),Vi.init(e,t)});function Wi(e){return _r(Ui,e)}var Gi=E(`ZodMiniNumberFormat`,(e,t)=>{Bn.init(e,t),Ui.init(e,t)});function Ki(e){return vr(Gi,e)}var qi=E(`ZodMiniBoolean`,(e,t)=>{Vn.init(e,t),Vi.init(e,t)});function k(e){return yr(qi,e)}var Ji=E(`ZodMiniNever`,(e,t)=>{Hn.init(e,t),Vi.init(e,t)});function Yi(e){return br(Ji,e)}var Xi=E(`ZodMiniArray`,(e,t)=>{Kn.init(e,t),Vi.init(e,t)});function Zi(e,t){return new Xi({type:`array`,element:e,...Tt(t)})}var Qi=E(`ZodMiniObject`,(e,t)=>{Zn.init(e,t),Vi.init(e,t),Zt(e,`shape`,e=>e._zod.def.shape,!1)});function $i(e,t){return new Qi({type:`object`,shape:e??{},...Tt(t)})}function ea(e,t){return new Qi({type:`object`,shape:e,catchall:Yi(),...Tt(t)})}function ta(e,t){let n=e._zod.def;if(n.type!==`tuple`)return At(sa,e,t);if(n.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return wt(e,{...n,items:n.items.map(e=>new sa({type:`optional`,innerType:e}))})}var na=E(`ZodMiniUnion`,(e,t)=>{$n.init(e,t),Vi.init(e,t)});function ra(e,t){return new na({type:`union`,options:e,...Tt(t)})}var ia=E(`ZodMiniTuple`,(e,t)=>{er.init(e,t),Vi.init(e,t)});function aa(e,t,n){let r=t instanceof Mn;return new ia({type:`tuple`,items:e,rest:r?t:null,...Tt(r?n:t)})}var oa=E(`ZodMiniEnum`,(e,t)=>{ir.init(e,t),Vi.init(e,t),e.options=[...e._zod.values]});function A(e,t){return new oa({type:`enum`,entries:Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e,...Tt(t)})}var sa=E(`ZodMiniOptional`,(e,t)=>{or.init(e,t),Vi.init(e,t)});function ca(e){return new sa({type:`optional`,innerType:e})}var la=E(`ZodMiniDefault`,(e,t)=>{sr.init(e,t),Vi.init(e,t)});function ua(e,t){return new la({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():xt(t)}})}var da=E(`ZodMiniCustom`,(e,t)=>{lr.init(e,t),Vi.init(e,t)});function fa(e,t={}){return Er(da,e,t)}var pa=e=>e._zod.def,ma=new Set([`optional`,`nonoptional`,`default`,`prefault`,`nullable`,`readonly`,`catch`]);function ha(e){let t=e;for(let e=0;e<16;e++){let e=pa(t);if(ma.has(e.type)&&e.innerType)t=e.innerType;else if(e.type===`pipe`&&e.in)t=e.in;else break}return t}var ga=new Set([`object`,`array`,`record`,`tuple`,`map`,`set`]);function _a(e){let t=pa(ha(e));switch(t.type){case`enum`:return`enum`;case`literal`:return t.values?.every(e=>typeof e==`string`)?`enum`:`other`;case`boolean`:return`boolean`;case`number`:case`int`:return`number`;case`string`:return`string`;case`union`:{let e=(t.options??[]).map(_a);return e.includes(`object`)?`object`:e.every(e=>e===`enum`)?`enum`:`union`}default:return ga.has(t.type)?`object`:`other`}}function va(e){let t=pa(ha(e));if(t.type===`enum`)return Object.values(t.entries??{}).filter(e=>typeof e==`string`);if(t.type===`literal`){let e=(t.values??[]).filter(e=>typeof e==`string`);return e.length?e:void 0}if(t.type===`union`){let e=(t.options??[]).flatMap(e=>va(e)??[]);return e.length?[...new Set(e)]:void 0}}function ya(e){return e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function ba(e){if(!e||typeof e!=`object`)return`any`;let t=e;if(Array.isArray(t.enum))return t.enum.map(e=>JSON.stringify(e)).join(` | `);if(`const`in t)return JSON.stringify(t.const);let n=t.anyOf??t.oneOf;if(Array.isArray(n))return n.map(ba).join(` | `);let r=t.type;if(Array.isArray(r))return r.join(` | `);switch(r){case`object`:{let e=Object.keys(t.properties??{});return e.length?`object { ${e.join(`, `)} }`:`object`}case`array`:return`array of ${ba(t.items)}`;case`integer`:case`number`:{let e=e=>typeof e==`number`&&Math.abs(e)<2**53-1?e:void 0,n=e(t.minimum??t.exclusiveMinimum),i=e(t.maximum??t.exclusiveMaximum);return n!==void 0&&i!==void 0?`${r} ${n}..${i}`:n===void 0?i===void 0?String(r):`${r} <= ${i}`:`${r} >= ${n}`}case`string`:return typeof t.pattern==`string`?`string matching /${t.pattern}/`:typeof t.minLength==`number`&&t.minLength>0?`non-empty string`:`string`;default:return typeof r==`string`?r:`any`}}function xa(e){let t=e.path?.length?e.path.join(`.`):e.prop;return`[${e.component}] Invalid prop "${t}": received ${Ca(e.received)}, expected ${e.expected}. ${e.hint}`}function Sa(e){for(let t of e)console.warn(xa(t))}function Ca(e){try{let t=JSON.stringify(e);return t===void 0?String(e):t.length>80?`${t.slice(0,77)}...`:t}catch{return String(e)}}function wa(e){if(typeof e!=`string`)return[];let t=[],n=e.trim();return(n===``||n===`true`)&&t.push(!0),n===`false`&&t.push(!1),n!==``&&Number.isFinite(Number(n))&&t.push(Number(n)),t}function Ta(e){let t=mn(e,void 0);return t.success?t.data:void 0}function Ea(e,t){let n=va(e);if(!n||typeof t!=`string`)return``;let r=t.trim().toLowerCase(),i=n.find(e=>e.toLowerCase()===r)??n.find(e=>r&&(e.startsWith(r)||r.startsWith(e)));return i?`Did you mean "${i}"? `:``}function Da(e,t,n){if(n==null)return{value:Ta(t)};let r=mn(t,n);if(r.success)return{value:r.data};for(let e of wa(n)){let n=mn(t,e);if(n.success)return{value:n.data}}let i=Ta(t);if(typeof n==`string`&&n.trim()===``)return{value:i};let a=Oa(r.error.issues),o=i===void 0?`The prop was ignored (left unset).`:`Using default ${JSON.stringify(i)}.`,s=a.length?`Invalid value at ${[e,...a].join(`.`)}. `:``;return{value:i,issue:{prop:e,...a.length?{path:[e,...a]}:{},received:n,hint:`${s}${Ea(t,n)}${o}`}}}function Oa(e){let t=[];for(let n of e){let e=(n.path??[]).filter(e=>typeof e!=`symbol`),r=[e];for(let t of n.errors??[])r.push([...e,...Oa(t)]);for(let e of r)e.length>t.length&&(t=e)}return t}var ka=class extends x{constructor(){super();let e=this.constructor.wiSpec;for(let[t,n]of Object.entries(e.defaults))this[t]=n&&typeof n==`object`?structuredClone(n):n}get spec(){return this.constructor.wiSpec}get props(){return this.__wiResolve().props}willUpdate(e){super.willUpdate(e);let{issues:t}=this.__wiResolve();this.__wiWarn(t)}emit(e,t){return this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:t}))}__wiResolve(){let e=this,t=this.spec,n={};for(let r of t.keys)n[r]=e[r];let r=this.__wiCache;if(r&&t.keys.every(e=>Object.is(r.input[e],n[e])))return r;let{props:i,issues:a}=t.resolve(n);return this.__wiCache={input:n,props:i,issues:a},this.__wiCache}__wiWarn(e){if(e.length){this.__wiWarned??=new Set;for(let t of e){let e=`${t.prop}\u0000${xa(t)}`;this.__wiWarned.has(e)||(this.__wiWarned.add(e),console.warn(xa(t)))}}}};function Aa(e){class t extends ka{static{this.wiSpec=e}static{this.properties=e.properties}}return t}var j=e=>e??b,ja=[`mini`,`small`,`middle`,`large`,`extra`],Ma=[`normal`,`safe`,`notice`,`caution`,`danger`],Na=[`safe`,`notice`,`caution`,`danger`],Pa=[`small`,`middle`,`large`,`extra`],Fa=[`0`,`1`,`2`,`3`,`4`],Ia=[`none`,`capitalize`,`uppercase`,`lowercase`],La={type:[`font`],size:[`inherit`,`micro`,`mini`,`small`,`middle`,`large`,`extra`,`macro`],weight:[`100`,`200`,`300`,`400`,`500`,`600`,`700`,`thin`,`hairline`,`extra-light`,`ultra-light`,`light`,`normal`,`regular`,`medium`,`semi-bold`,`demi-bold`,`semibold`,`demibold`,`bold`]},M={type:`font`,icon:`e88a`,decorative:!0,size:`middle`,weight:`200`},Ra=/^[0-9A-Fa-f]{4}$/,za={thin:100,hairline:100,"extra-light":200,"ultra-light":200,light:300,normal:400,regular:400,medium:500,"semi-bold":600,"demi-bold":600,semibold:600,demibold:600,bold:700},Ba=()=>O().check(Tr(),Cr(1)),Va=[`http:`,`https:`,`mailto:`,`tel:`];function Ha(e){let t=e.replace(/[\u0000-\u0020\u007f]/g,``),n=/^([a-z][a-z0-9+.-]*):/i.exec(t)?.[1];return!n||Va.includes(`${n.toLowerCase()}:`)}var Ua=()=>Ba().check(fa(Ha,{message:`URL scheme must be http, https, mailto or tel (or a relative URL)`})),Wa=ta(ea({type:A(La.type),icon:O(),label:O(),decorative:k(),size:ra([A(La.size),Wi().check(Ki(),Sr(8),xr(128))]),weight:ra([A(La.weight),Wi().check(Ki(),Sr(100),xr(700))])})),Ga=pr();function N(e,t={}){let{description:n,attribute:r,reflect:i,required:a}=t,o=`default`in t&&t.default!==void 0?ua(e,t.default):a?e:ca(e),s=o===e?e.clone():o;return n&&s.register(mr,{description:n}),(r!==void 0||i!==void 0||a)&&s.register(Ga,{attribute:r,reflect:i,required:a}),s}function Ka(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function qa(e){return{fromAttribute:t=>t===null?e:t!==`false`,toAttribute:t=>t===!0||t===`true`||t===``?``:e===!0?`false`:null}}function Ja(e,t){let{props:n}=t,r=Object.keys(n),i=new Set(r),a={},o={},s={},c={};for(let e of r){let t=n[e],r=Ga.get(t)??{},i=_a(t),l=va(t),u=Ta(t);l&&(a[e]=l),u!==void 0&&(o[e]=u);let d=r.attribute??(i!==`object`&&ya(e)),f=d!==!1&&(r.reflect??(i===`enum`||i===`boolean`));s[e]={attribute:d,reflect:f,...i===`boolean`?{converter:qa(u===!0)}:i===`number`?{type:Number}:{}},c[e]={key:e,attribute:d,reflect:f,kind:i,description:mr.get(t)?.description,default:u,options:l}}let l,u=()=>{if(l)return l;let e={};for(let t of r){let r=n[t],i=r._zod.def,a=ca((i.type==="default"||i.type===`optional`)&&i.innerType?i.innerType:r),o=mr.get(r)?.description;o&&a.register(mr,{description:o}),e[t]=a}return l=ea(e),l},d,f=()=>{if(d)return d;let i=Bi(ea(n),{target:`draft-2020-12`,io:`input`,unrepresentable:`any`}),a=r.filter(e=>Ga.get(n[e])?.required),{$schema:o,...s}=i;return d={$schema:o,title:e,description:t.description,...s,type:`object`,additionalProperties:!1,...a.length?{required:a}:{}},d},p=e=>ba(f().properties[e]),m=a=>{let o=[],s=t=>o.push({component:e,...t}),c=Ka(a)?a:{};a!=null&&!Ka(a)&&s({prop:``,received:a,expected:`object`,hint:`Props must be a plain object. Using all defaults.`});let l={};for(let e of r){let{value:t,issue:r}=Da(e,n[e],c[e]);if(l[e]=t,r){let{hint:t,...n}=r;s({...n,expected:p(e),hint:t})}}for(let t of Object.keys(c))i.has(t)||s({prop:t,received:c[t],expected:`a known prop`,hint:`Unknown prop for ${e}; it was ignored. Known props: ${r.join(`, `)}.`});return{props:t.derive?t.derive(l,s):l,issues:o}};return{tag:e,description:t.description,props:n,events:t.events??{},slots:t.slots??{},cssParts:t.cssParts??{},cssVars:t.cssVars??{},keys:r,enums:a,defaults:o,properties:s,info:e=>({...c[e],type:p(e)}),resolve:m,normalize(e,t={}){let n=m(e);return t.warn!==!1&&Sa(n.issues),n.props},jsonSchema:f,embed:u}}function Ya(){return{error:N(k(),{default:!1,description:`Marks the field invalid (sets aria-invalid, colors the prompt danger by default).`}),prompt:N(Ba(),{description:`Helper/validation text rendered below the control.`}),promptLevel:N(A(Na),{description:`Prompt color. Defaults to danger when error is set, muted otherwise.`})}}function Xa(e,t){return e.prompt?y`<div
    id=${j(t)}
    part="prompt"
    class="wi-prompt"
    title=${e.prompt}
  >${e.prompt}</div>`:b}var Za=[`_self`,`_blank`,`_parent`,`_top`],Qa=Ja(`wi-button`,{description:`A native <button> or <a> with Wise Widgets styling. Use for explicit actions and navigation links. Do not use for single selection; use wi-radio-group in button mode instead.`,props:{label:N(O(),{default:``,description:`Primary text label. Required when iconOnly (used as aria-label); becomes the tooltip when slot content is provided.`}),value:N(Ba(),{description:`Optional stable value included in wi-button-click detail.`}),element:N(A([`button`,`a`]),{default:`button`,description:`Render as a native button or anchor. href also forces anchor rendering.`}),href:N(Ua(),{reflect:!0,description:`Anchor href. When provided, wi-button renders an <a>. Relative, http(s), mailto and tel URLs only; other schemes (javascript:, data:) are rejected.`}),target:N(ra([A(Za),O()]),{default:`_self`,reflect:!0,description:`Anchor target (link mode only). A named browsing context is also allowed.`}),type:N(A([`text`,`minor`,`major`,`reset`,`button`,`submit`]),{default:`button`,description:`Visual type; submit/reset also set the native button type. Use major for the primary action.`}),shape:N(A([`rectangle`,`rounded`,`capsule`,`line`]),{default:`rounded`,description:`Tokenized corner shape.`}),size:N(A([...ja,`micro`,`macro`]),{default:`middle`,description:`Tokenized size.`}),state:N(A([`default`,`inactive`,`active`,`running`,`disabled`,`error`]),{default:`default`,description:`Visual state. running shows a spinner icon; disabled also disables interaction.`}),usage:N(A([...Ma,`muted`]),{default:`normal`,description:`Semantic intent. Use danger only for destructive or risky actions.`}),block:N(k(),{default:!1,description:`Take the full width of the container.`}),disabled:N(k(),{default:!1,description:`Disable interaction.`}),autoFocus:N(k(),{default:!1,attribute:`autofocus`,description:`Focus the native button on first render.`}),icon:N(ra([Ba(),Wa]),{attribute:`icon`,description:`Material Symbols code point (e.g. "e88a") or a wi-icon props object.`}),iconPosition:N(A([`start`,`end`]),{default:`start`,description:`Icon placement.`}),iconOnly:N(k(),{default:!1,description:`Hide the label visually. Requires label for accessibility.`}),textTransform:N(A(Ia),{description:`Text casing transform token.`})},events:{"wi-button-click":$i({label:O(),value:ca(O()),href:ca(O())})},slots:{default:`Label content. When present, label becomes the tooltip.`},cssParts:{button:`The native <button> or <a>.`},cssVars:{"--size":{description:`Shared size custom property consumed by the button height.`,syntax:`<length>`,default:`from size token`},"--button-color":{description:`Button foreground and outline color.`,syntax:`<color>`,default:`usage/type token`},"--border-radius":{description:`Shared border radius override.`,syntax:`<length>`,default:`shape token`}},derive(e,t){return e.iconOnly&&!e.label&&t({prop:`label`,received:e.label,expected:`non-empty string when iconOnly is true`,hint:`Icon-only buttons need label as their accessible name.`}),e.state===`disabled`?{...e,disabled:!0}:e}}),$a={...Qa.enums,target:Za};Qa.defaults;var eo=(()=>{let{$schema:e,...t}=Qa.jsonSchema();return t})(),to={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},no=e=>(...t)=>({_$litDirective$:e,values:t}),ro=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},io=no(class extends ro{constructor(e){if(super(e),e.type!==to.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Ie}});function ao(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function oo(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function so(e){return typeof e==`string`&&e.trim()?e:void 0}function co(e,t){if(typeof e==`boolean`)return e;if(typeof e==`string`){if(e===`true`)return!0;if(e===`false`)return!1}return t}function lo(e,t,n){if(typeof e==`string`&&La.size.includes(e))return e;let r=typeof e==`number`?e:typeof e==`string`&&e.trim()?Number(e):NaN;return Number.isInteger(r)&&r>=8&&r<=128?r:(e!==void 0&&po(`Invalid size "${String(e)}". Expected a size token or an integer from 8 to 128.`,n),t)}function uo(e){return typeof e==`number`?e:za[e]??Number(e)}function fo(e,t,n){if(typeof e==`string`&&La.weight.includes(e))return e;let r=typeof e==`number`?e:typeof e==`string`&&e.trim()?Number(e):NaN;return Number.isInteger(r)&&r>=100&&r<=700?r:(e!==void 0&&po(`Invalid weight "${String(e)}". Expected a CSS font-weight absolute keyword or an integer from 100 to 700.`,n),t)}function po(e,t){t.warn!==!1&&console.warn(`[wi-icon] ${e}`)}function mo(e,t={}){let n=ao(e)?e:{},r=oo(n.type,La.type,M.type),i=typeof n.icon==`string`?n.icon.trim():``,a=i||M.icon;Ra.test(a)||(po(`Invalid font icon "${i}". Expected a four-digit hexadecimal code point.`,t),a=M.icon);let o=so(n.label),s=co(n.decorative,M.decorative);return!s&&!o&&(po(`Semantic icons must provide label. Falling back to decorative mode.`,t),s=!0),{type:r,icon:a,label:o,decorative:s,size:lo(n.size,M.size,t),weight:fo(n.weight,M.weight,t)}}var ho=`:host{--wi-icon-size:var(--icon-size,var(--size-3,24px));--wi-icon-weight:var(--icon-weight,200);--wi-icon-color:currentColor;width:var(--wi-icon-size);height:var(--wi-icon-size);color:var(--wi-icon-color);vertical-align:calc(var(--wi-icon-size) * -.25);-webkit-user-select:none;user-select:none;display:inline-block}:host([size=inherit]){--wi-icon-size:1em}:host([size=micro]){--wi-icon-size:var(--size-3over2,12px)}:host([size=mini]){--wi-icon-size:var(--size-7over4,14px)}:host([size=small]){--wi-icon-size:var(--size-2,16px)}:host([size=middle]){--wi-icon-size:var(--size-3,24px)}:host([size=large]){--wi-icon-size:var(--size-4,32px)}:host([size=extra]){--wi-icon-size:var(--size-6,48px)}:host([size=macro]){--wi-icon-size:var(--size-8,64px)}:host([weight="100"]){--wi-icon-weight:100}:host([weight="200"]){--wi-icon-weight:200}:host([weight="300"]){--wi-icon-weight:300}:host([weight="400"]){--wi-icon-weight:400}:host([weight="500"]){--wi-icon-weight:500}:host([weight="600"]){--wi-icon-weight:600}:host([weight="700"]){--wi-icon-weight:700}:host([weight=thin]),:host([weight=hairline]){--wi-icon-weight:100}:host([weight=extra-light]),:host([weight=ultra-light]){--wi-icon-weight:200}:host([weight=light]){--wi-icon-weight:300}:host([weight=normal]),:host([weight=regular]){--wi-icon-weight:400}:host([weight=medium]){--wi-icon-weight:500}:host([weight=semi-bold]),:host([weight=demi-bold]),:host([weight=semibold]),:host([weight=demibold]){--wi-icon-weight:600}:host([weight=bold]){--wi-icon-weight:700}.wi-icon{width:var(--wi-icon-size);height:var(--wi-icon-size);font-family:var(--font-icon,"Material Symbols Outlined");font-size:var(--wi-icon-size);font-variation-settings:"FILL" 0, "wght" var(--wi-icon-weight), "GRAD" 0, "opsz" 24;font-style:normal;font-weight:400;line-height:var(--wi-icon-size);text-align:center;text-decoration:none;display:inline-block}`;function P(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)}var go={fromAttribute(e){return e===`false`?!1:e!==null||M.decorative},toAttribute(e){return e?`true`:`false`}},_o={fromAttribute(e){if(e==null)return M.size;if(La.size.includes(e))return e;let t=Number(e);return Number.isInteger(t)&&t>=8&&t<=128?t:M.size},toAttribute(e){return String(e)}},vo={fromAttribute(e){if(e==null)return M.weight;if(La.weight.includes(e))return e;let t=Number(e);return Number.isInteger(t)&&t>=100&&t<=700?t:M.weight},toAttribute(e){return String(e)}},yo=class extends x{constructor(...e){super(...e),this.type=M.type,this.icon=M.icon,this.decorative=M.decorative,this.size=M.size,this.weight=M.weight}static{this.styles=g`
    ${h(ho)}
  `}willUpdate(){let e=mo({type:this.type,icon:this.icon,label:this.label,decorative:this.decorative,size:this.size,weight:this.weight},{warn:!1});typeof e.size==`number`?this.style.setProperty(`--wi-icon-size`,`${e.size}px`):this.style.removeProperty(`--wi-icon-size`),typeof e.weight==`number`?this.style.setProperty(`--wi-icon-weight`,String(uo(e.weight))):this.style.removeProperty(`--wi-icon-weight`)}render(){let e=mo({type:this.type,icon:this.icon,label:this.label,decorative:this.decorative,size:this.size,weight:this.weight},{warn:!1}),t=String.fromCodePoint(Number.parseInt(e.icon,16)),n=e.decorative?`true`:void 0,r=e.decorative?void 0:`img`;return y`
      <span
        part="icon"
        class="wi-icon wi-icon--font"
        title=${j(e.label)}
        role=${j(r)}
        aria-label=${j(e.decorative?void 0:e.label)}
        aria-hidden=${j(n)}
      >${t}</span>
    `}};T([C({type:String,reflect:!0}),P(`design:type`,Object)],yo.prototype,`type`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,String)],yo.prototype,`icon`,void 0),T([C({type:String}),P(`design:type`,String)],yo.prototype,`label`,void 0),T([C({reflect:!0,converter:go}),P(`design:type`,Boolean)],yo.prototype,`decorative`,void 0),T([C({reflect:!0,converter:_o}),P(`design:type`,Object)],yo.prototype,`size`,void 0),T([C({reflect:!0,converter:vo}),P(`design:type`,Object)],yo.prototype,`weight`,void 0),yo=T([S(`wi-icon`)],yo);var bo=`:host{all:unset;box-sizing:border-box;--button-color:var(--color,var(--color-major));--button-hover-color:var(--hover-color,color-mix(in oklch, var(--button-color) 80%, var(--color-blackest)));--button-border-width:var(--border-width,var(--border-width-base,1px));--button-border-color:transparent;--button-border-radius:var(--border-radius,var(--border-radius-base,4px));--button-size:var(--size,var(--size-middle,var(--size-4)));--icon-size:calc(var(--button-size) * .55);--button-font-size:var(--font-size,calc(var(--button-size) * .4375));--button-label-color:var(--button-color);--button-text-transform:var(--text-transform,uppercase);--button-duration:var(--duration-base,.25s);vertical-align:middle;max-width:100%;display:inline-flex}.wi-button{box-sizing:border-box;min-width:calc(var(--button-size) * 2);max-width:100%;height:var(--button-size);padding:0 calc(var(--button-size) / 2);border:solid var(--button-border-width) var(--button-border-color);border-radius:var(--button-border-radius);cursor:pointer;color:var(--button-label-color);font-family:inherit;font-size:var(--button-font-size);line-height:calc(var(--button-size) - var(--button-border-width) * 2);text-align:center;text-transform:var(--button-text-transform);white-space:nowrap;transition:border-color var(--button-duration) ease, background-color var(--button-duration) ease, color var(--button-duration) ease;background:0 0;outline:none;flex-shrink:0;justify-content:center;align-items:center;margin:0;text-decoration:none;display:inline-flex;overflow:hidden}.wi-button:hover,.wi-button:focus-visible{--button-color:var(--button-hover-color);z-index:1}.wi-button:active{animation:rs-button-active var(--button-duration)}.wi-button__label{text-overflow:ellipsis;order:1;max-width:100%;display:inline-block;overflow:hidden}.wi-button__icon{--wi-icon-size:var(--icon-size);--button-icon-margin:calc(var(--button-size) / 4);margin-right:var(--button-icon-margin);order:0;justify-content:center;align-items:center;display:inline-flex}.wi-button__icon.running-icon{animation:1s linear infinite rotate}.wi-button.icon-at-end .wi-button__icon{margin-right:0;margin-left:var(--button-icon-margin);order:2}@keyframes rs-button-active{0%{opacity:.32}to{opacity:1}}@keyframes rotate{to{transform:rotate(360deg)}}:host([text-transform=none]){--button-text-transform:none}:host([text-transform=lowercase]){--button-text-transform:lowercase}:host([text-transform=capitalize]){--button-text-transform:capitalize}:host([text-transform=uppercase]){--button-text-transform:uppercase}:host([icon-only]) .wi-button{width:var(--button-size);text-align:center;min-width:auto;padding:0;overflow:hidden}:host([icon-only]) .wi-button__label{display:none}:host([icon-only]) .wi-button__icon{margin:0}:host([type=major]),:host([type=submit]){--button-label-color:var(--color-whitest)}:host([type=major]) .wi-button,:host([type=submit]) .wi-button{background-color:var(--button-color);border-color:var(--button-color)}:host([type=minor]),:host([type=button]){--button-border-color:var(--button-color)}:host([type=minor]) .wi-button:hover,:host([type=minor]) .wi-button:focus-visible,:host([type=button]) .wi-button:hover,:host([type=button]) .wi-button:focus-visible{--button-border-color:var(--button-hover-color);--button-label-color:var(--button-hover-color);background-color:color-mix(in oklab, var(--button-color) 8%, transparent)}:host([type=text]),:host([type=reset]){--button-border-color:transparent}:host([type=text]) .wi-button:hover,:host([type=text]) .wi-button:focus-visible,:host([type=reset]) .wi-button:hover,:host([type=reset]) .wi-button:focus-visible{--button-label-color:var(--button-hover-color)}:host([shape=capsule]){--button-border-radius:9999px}:host([shape=rectangle]){--button-border-radius:0}:host([shape=line]) .wi-button{color:var(--button-color);background-color:#0000;border-top-color:#0000;border-left:none;border-right:none;border-radius:0}:host([shape=line][type=major]) .wi-button{border-bottom-width:calc(var(--button-border-width) * 2);line-height:calc(var(--button-size) - var(--button-border-width) * 4);background-color:color-mix(in oklab, var(--button-color) 8%, transparent)}:host([shape=line][state=disabled]) .wi-button,:host([shape=line][disabled]) .wi-button{background-color:#0000}:host([size=micro]),:host([size=mini]){--button-text-transform:capitalize}:host([size=micro]) .wi-button__icon,:host([size=mini]) .wi-button__icon{display:none}:host([size=micro]) .wi-button{height:auto;color:var(--button-color);background:0 0;border:none;min-width:auto;padding:0;line-height:1em}:host([size=mini]) .wi-button,:host([size=small]) .wi-button{padding:0 calc(var(--button-size) / 4)}:host([block]){width:100%;display:block}:host([block]) .wi-button{width:100%}:host([usage=muted]){--button-color:var(--color-minor-70);--button-hover-color:var(--color-minor-90)}:host([usage=safe]){--button-color:var(--color-safe);--button-hover-color:var(--color-safe-highlight)}:host([usage=notice]){--button-color:var(--color-notice);--button-hover-color:var(--color-notice-highlight)}:host([usage=caution]){--button-color:var(--color-caution);--button-hover-color:var(--color-caution-highlight)}:host([usage=danger]){--button-color:var(--color-red);--button-hover-color:var(--color-danger-highlight)}:host([state=inactive]){--button-color:var(--color-minor-70)}:host([state=active]) .wi-button,:host([state=running]) .wi-button{cursor:default}:host([state=running]) .wi-button{cursor:wait}:host([state=active]) .wi-button:hover,:host([state=active]) .wi-button:focus-visible,:host([state=running]) .wi-button:hover,:host([state=running]) .wi-button:focus-visible{--button-color:var(--color-major)}:host([state=active]) .wi-button:active,:host([state=running]) .wi-button:active,:host([state=disabled]) .wi-button:active,:host([disabled]) .wi-button:active{animation:none}:host([state=disabled]),:host([disabled]){--button-color:var(--color-disabled,var(--color-gray-80,#dcdcdc));--button-hover-color:var(--color-disabled,var(--color-gray-80,#dcdcdc))}:host([state=disabled]) .wi-button,:host([disabled]) .wi-button,.wi-button:disabled{background-color:color-mix(in oklab, var(--button-color) 8%, transparent);cursor:not-allowed}:host([state=disabled][type=major]) .wi-button,:host([state=disabled][type=submit]) .wi-button,:host([disabled][type=major]) .wi-button,:host([disabled][type=submit]) .wi-button{background-color:color-mix(in oklab, var(--button-color) 64%, transparent)}:host([state=disabled][shape=line]) .wi-button,:host([disabled][shape=line]) .wi-button{background-color:#0000}:host([state=disabled]) .wi-button:hover,:host([state=disabled]) .wi-button:focus-visible,:host([disabled]) .wi-button:hover,:host([disabled]) .wi-button:focus-visible{--button-color:var(--color-disabled,var(--color-gray-80,#dcdcdc));background-color:color-mix(in oklab, var(--button-color) 8%, transparent)}:host([state=disabled][type=major]) .wi-button:hover,:host([state=disabled][type=major]) .wi-button:focus-visible,:host([state=disabled][type=submit]) .wi-button:hover,:host([state=disabled][type=submit]) .wi-button:focus-visible,:host([disabled][type=major]) .wi-button:hover,:host([disabled][type=major]) .wi-button:focus-visible,:host([disabled][type=submit]) .wi-button:hover,:host([disabled][type=submit]) .wi-button:focus-visible{background-color:color-mix(in oklab, var(--button-color) 64%, transparent)}`,xo=class extends Aa(Qa){constructor(...e){super(...e),this.hasSlotContent=!1}static{this.styles=g`
    ${h(bo)}
  `}handleSlotChange(e){let t=e.target.assignedNodes({flatten:!0});this.hasSlotContent=t.some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&e.textContent?.trim()!==``),this.requestUpdate()}render(){let e=this.props,t=e.element===`a`||!!e.href,n=this.hasSlotContent&&e.label?e.label:void 0,r=e.iconOnly&&e.label?e.label:n,i=io({"wi-button":!0,"has-icon":!!e.icon||e.state===`running`,"icon-at-end":e.iconPosition===`end`}),a=y`${this.renderIcon(e.icon,e.state)}${this.renderLabel(e.label,e.iconOnly)}`;return t?y`<a
        class=${i}
        href=${j(e.disabled?void 0:e.href)}
        target=${j(e.target)}
        title=${j(n)}
        aria-label=${j(r)}
        aria-disabled=${j(e.disabled?`true`:void 0)}
        part="button"
        @click=${this.handleClick}>
        ${a}
      </a>`:y`
      <button
        class=${i}
        type=${e.type===`submit`||e.type===`reset`?e.type:`button`}
        value=${j(e.value)}
        ?disabled=${e.disabled}
        ?autofocus=${e.autoFocus}
        title=${j(n)}
        aria-label=${j(r)}
        part="button"
        @click=${this.handleClick}>
        ${a}
      </button>
    `}renderLabel(e,t){return y`<span
      class="wi-button__label"
      ?hidden=${t}>
      <slot @slotchange=${this.handleSlotChange}>${e}</slot>
    </span>`}renderIcon(e,t){if(!e&&t!==`running`)return null;let n=typeof e==`object`&&e?e:{icon:typeof e==`string`?e:void 0},r=t===`running`?`e863`:n.icon;return y`<wi-icon
      class="wi-button__icon ${t===`running`?`running-icon`:``}"
      .icon=${r??`e88a`}
      .label=${n.label}
      .decorative=${!0}
      .size=${n.size??`inherit`}
      .weight=${n.weight??`200`}></wi-icon>`}handleClick(e){let t=this.props;t.disabled?(e.preventDefault(),e.stopPropagation()):this.emit(`wi-button-click`,{label:t.label,value:t.value,href:t.href})}};xo=T([S(`wi-button`)],xo);var F={gap:Fa,direction:[`row`,`row-reverse`,`column`,`column-reverse`],justify:[`start`,`end`,`center`,`space-between`,`space-around`,`space-evenly`],wrap:[`nowrap`,`wrap`,`wrap-reverse`],itemKind:[`text`,`icon`,`button`,`radio`]},I={required:!1,inline:!1,gap:`1`,direction:`row`,justify:`start`,wrap:`wrap`,items:[]};function So(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Co(e,t){t.warn!==!1&&console.warn(`[wi-group] ${e}`)}function wo(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function To(e,t){if(typeof e==`boolean`)return e;if(typeof e==`string`){if(e===`true`)return!0;if(e===`false`)return!1}return t}function Eo(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function Do(e,t){if(!So(e)){Co(`Group items must be objects.`,t);return}let n=wo(e.kind,F.itemKind,`text`),r=Eo(e.id);return n===`text`?{kind:n,id:r,label:Eo(e.label)??``}:{kind:n,id:r,props:So(e.props)?{...e.props}:{}}}function Oo(e,t={}){let n=So(e)?e:{},r=Array.isArray(n.items)?n.items:I.items;return{label:Eo(n.label),required:To(n.required,I.required),inline:To(n.inline,I.inline),gap:wo(n.gap,F.gap,I.gap),direction:wo(n.direction,F.direction,I.direction),justify:wo(n.justify,F.justify,I.justify),wrap:wo(n.wrap,F.wrap,I.wrap),items:r.map(e=>Do(e,t)).filter(e=>!!e)}}var ko={type:`object`,additionalProperties:!1,properties:{label:{type:`string`,description:`Optional group label rendered before the grouped controls.`},required:{type:`boolean`,description:`Marks the group label as required. Validation remains the host app responsibility.`,default:I.required},inline:{type:`boolean`,description:`Use inline-flex host layout.`,default:I.inline},gap:{enum:F.gap,description:`Spacing token between group items.`,default:I.gap},direction:{enum:F.direction,description:`Flex direction for grouped items.`,default:I.direction},justify:{enum:F.justify,description:`Main-axis alignment for grouped items.`,default:I.justify},wrap:{enum:F.wrap,description:`Flex wrapping behavior.`,default:I.wrap},items:{type:`array`,description:`Data-driven group items. Use specialized groups such as wi-button-group or wi-radio-group when all items share one component type.`,items:{type:`object`,additionalProperties:!1,properties:{kind:{enum:F.itemKind,default:`text`},id:{type:`string`},label:{type:`string`},props:{type:`object`}}},default:I.items}}},Ao={size:ja,usage:Ma,iconPosition:[`start`,`end`]},L={checked:!1,required:!1,readOnly:!1,disabled:!1,size:`middle`,usage:`normal`,iconPosition:`start`,iconOnly:!1};function jo(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Mo(e,t){t.warn!==!1&&console.warn(`[wi-radio] ${e}`)}function No(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function Po(e,t){if(typeof e==`boolean`)return e;if(typeof e==`string`){if(e===`true`)return!0;if(e===`false`)return!1}return t}function Fo(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function Io(e){return typeof e==`string`||typeof e==`number`?e:void 0}function Lo(e){if(typeof e==`string`||typeof e==`number`||typeof e==`boolean`)return e}function Ro(e){if(typeof e==`string`&&e.trim())return e.trim();if(jo(e))return{...e}}function zo(e,t={}){let n=jo(e)?e:{},r=Io(n.label),i=Lo(n.value)??r,a=Po(n.readOnly,L.readOnly);return i===void 0&&r===void 0&&Mo(`Radio should provide label or value.`,t),{name:Fo(n.name),label:r,value:i,checked:Po(n.checked,L.checked),required:Po(n.required,L.required),readOnly:a,disabled:Po(n.disabled,L.disabled)||a,size:No(n.size,Ao.size,L.size),usage:No(n.usage,Ao.usage,L.usage),icon:Ro(n.icon),iconPosition:No(n.iconPosition,Ao.iconPosition,L.iconPosition),iconOnly:Po(n.iconOnly,L.iconOnly)}}var Bo=`:host{--wi-radio-color:var(--color,var(--color-minor,#666));--wi-radio-toggle-color:var(--toggle-color,var(--color-major,#335cff));--wi-radio-size:var(--size,var(--size-middle,var(--size-4,32px)));--wi-radio-symbol-size:calc(var(--wi-radio-size) * .5 + 2px);--wi-radio-core-size:calc(var(--wi-radio-symbol-size) * .45);--wi-radio-icon-size:calc(var(--wi-radio-size) * .667);--wi-radio-icon-weight:100;--wi-radio-label-color:var(--color-text,var(--color-black,#333));--wi-radio-symbol-border-color:var(--wi-radio-color);--wi-radio-symbol-core-color:var(--wi-radio-color);--wi-radio-symbol-core-opacity:.2;--wi-radio-symbol-outline-color:transparent;vertical-align:middle;max-width:100%;display:inline-flex}:host([usage=safe]){--wi-radio-toggle-color:var(--color-safe,#12a150)}:host([usage=notice]){--wi-radio-toggle-color:var(--color-notice,#2f80ed)}:host([usage=caution]){--wi-radio-toggle-color:var(--color-caution,#b7791f)}:host([usage=danger]){--wi-radio-toggle-color:var(--color-danger,var(--color-red,#d92d20))}:host([disabled]){--wi-radio-color:var(--color-disabled,#aaa);--wi-radio-toggle-color:var(--color-disabled,#aaa);--wi-radio-label-color:var(--wi-radio-color);--wi-radio-symbol-border-color:var(--wi-radio-color);--wi-radio-symbol-core-color:var(--wi-radio-color);--wi-radio-symbol-outline-color:transparent}:host([readonly]){--wi-radio-color:var(--color-minor,#666);--wi-radio-label-color:var(--color-text,var(--color-black,#333));--wi-radio-symbol-border-color:var(--wi-radio-color);--wi-radio-symbol-core-color:var(--wi-radio-color);--wi-radio-symbol-outline-color:transparent}.wi-radio{z-index:2;max-width:100%;font-size:calc(var(--wi-radio-size) * .4375);line-height:var(--wi-radio-size);text-overflow:ellipsis;white-space:nowrap;cursor:pointer;align-items:center;display:inline-flex;position:relative;overflow:hidden}:host([disabled]) .wi-radio,:host([readonly]) .wi-radio{cursor:not-allowed}.wi-radio__input{opacity:0;position:absolute;top:0;left:0}.wi-radio__control{--wi-radio-symbol-border-color:var(--wi-radio-color);--wi-radio-symbol-core-color:var(--wi-radio-color);--wi-radio-symbol-outline-color:transparent;max-width:100%;min-height:var(--wi-radio-size);color:var(--wi-radio-label-color);align-items:center;display:inline-flex}.wi-radio__symbol{box-sizing:border-box;flex:0 0 var(--wi-radio-symbol-size);width:var(--wi-radio-symbol-size);height:var(--wi-radio-symbol-size);margin-left:var(--border-width-heavy,3px);border:solid var(--border-width-thin,1px) var(--wi-radio-symbol-border-color);outline:solid var(--border-width-heavy,3px) color-mix(in srgb, var(--wi-radio-symbol-outline-color) 16%, transparent);background-color:#0000;border-radius:50%;justify-content:center;align-items:center;display:inline-flex;position:relative}.wi-radio__symbol:before{content:"";width:var(--wi-radio-core-size);height:var(--wi-radio-core-size);background:var(--wi-radio-symbol-core-color);opacity:var(--wi-radio-symbol-core-opacity);border-radius:50%;display:block}.wi-radio__input:checked+.wi-radio__control{--wi-radio-label-color:var(--wi-radio-toggle-color);--wi-radio-symbol-border-color:var(--wi-radio-toggle-color);--wi-radio-symbol-core-color:var(--wi-radio-toggle-color);--wi-radio-symbol-core-opacity:1}:host([disabled]) .wi-radio__input:checked+.wi-radio__control{--wi-radio-label-color:var(--color-disabled,#aaa);--wi-radio-symbol-border-color:var(--color-disabled,#aaa);--wi-radio-symbol-core-color:var(--color-disabled,#aaa)}:host([readonly]) .wi-radio__input+.wi-radio__control{--wi-radio-label-color:var(--color-text,var(--color-black,#333));--wi-radio-symbol-border-color:var(--color-minor,#666);--wi-radio-symbol-core-color:var(--color-minor,#666);text-decoration:none}:host([readonly]) .wi-radio__input:checked+.wi-radio__control{--wi-radio-label-color:var(--color-minor,#666);--wi-radio-symbol-border-color:var(--wi-radio-toggle-color);--wi-radio-symbol-core-color:var(--wi-radio-toggle-color)}.wi-radio:focus,.wi-radio:focus-within,.wi-radio:hover{--wi-radio-label-color:var(--wi-radio-toggle-color);z-index:4}.wi-radio:focus .wi-radio__control,.wi-radio:focus-within .wi-radio__control,.wi-radio:hover .wi-radio__control{--wi-radio-symbol-border-color:var(--wi-radio-toggle-color);--wi-radio-symbol-outline-color:var(--wi-radio-toggle-color)}:host([disabled]) .wi-radio:hover .wi-radio__control,:host([readonly]) .wi-radio:hover .wi-radio__control{--wi-radio-symbol-outline-color:transparent}.wi-radio__icon{--wi-icon-size:var(--wi-radio-icon-size);--wi-icon-weight:var(--wi-radio-icon-weight);margin:0 calc(var(--wi-radio-size) / -8) 0 calc(var(--wi-radio-size) / 4)}.icon-at-end .wi-radio__icon{margin-right:0;margin-left:calc(var(--wi-radio-size) / 8);order:2}.wi-radio__label{max-width:100%;margin-left:calc(var(--wi-radio-size) / 4);text-overflow:ellipsis;overflow:hidden}.icon-only .wi-radio__label{display:none}:host([disabled]) .wi-radio__label{text-decoration:line-through}`,Vo=class extends x{constructor(...e){super(...e),this.checked=L.checked,this.required=L.required,this.readOnly=L.readOnly,this.disabled=L.disabled,this.size=L.size,this.usage=L.usage,this.iconOnly=L.iconOnly}static{this.styles=g`
    ${h(Bo)}
  `}render(){let e=zo({name:this.name,label:this.label,value:this.value,checked:this.checked,required:this.required,readOnly:this.readOnly,disabled:this.disabled,size:this.size,usage:this.usage,icon:this.icon,iconPosition:this.iconPosition,iconOnly:this.iconOnly},{warn:!1}),t=e.label??e.value??``;return y`<label
      class=${io({"wi-radio":!0,"icon-at-end":e.iconPosition===`end`,"icon-only":e.iconOnly})}
      part="radio">
      <input
        part="input"
        class="wi-radio__input"
        type="radio"
        name=${j(e.name)}
        value=${String(e.value??``)}
        .checked=${e.checked}
        ?required=${e.required}
        ?disabled=${e.disabled}
        aria-disabled=${j(e.disabled?`true`:void 0)}
        @change=${this.handleChange} />
      <span
        part="control"
        class="wi-radio__control">
        <span
          part="symbol"
          class="wi-radio__symbol"></span>
        ${this.renderIcon(e.icon)}
        <span
          part="label"
          class="wi-radio__label">
          <slot>${t}</slot>
        </span>
      </span>
    </label>`}renderIcon(e){if(!e)return null;let t=typeof e==`object`?e:{icon:e};return y`<wi-icon
      class="wi-radio__icon"
      .icon=${t.icon??`e88a`}
      .decorative=${!0}
      .size=${t.size??`inherit`}
      .weight=${t.weight??`100`}></wi-icon>`}handleChange(e){let t=e.currentTarget;this.checked=t.checked;let n=zo({name:this.name,label:this.label,value:this.value},{warn:!1});this.dispatchEvent(new CustomEvent(`wi-value-change`,{bubbles:!0,composed:!0,detail:{name:n.name,value:n.value??t.value,label:n.label}}))}};T([C({type:String,reflect:!0}),P(`design:type`,String)],Vo.prototype,`name`,void 0),T([C({attribute:!1}),P(`design:type`,Object)],Vo.prototype,`label`,void 0),T([C({attribute:!1}),P(`design:type`,Object)],Vo.prototype,`value`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Vo.prototype,`checked`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Vo.prototype,`required`,void 0),T([C({type:Boolean,reflect:!0,attribute:`readonly`}),P(`design:type`,Boolean)],Vo.prototype,`readOnly`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Vo.prototype,`disabled`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Vo.prototype,`size`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Vo.prototype,`usage`,void 0),T([C(),P(`design:type`,Object)],Vo.prototype,`icon`,void 0),T([C({type:String,attribute:`icon-position`}),P(`design:type`,Object)],Vo.prototype,`iconPosition`,void 0),T([C({type:Boolean,reflect:!0,attribute:`icon-only`}),P(`design:type`,Boolean)],Vo.prototype,`iconOnly`,void 0),Vo=T([S(`wi-radio`)],Vo);var Ho=`:host{--wi-group-gap:var(--gap,var(--gap-1,8px));--wi-group-label-gap:var(--label-gap,var(--gap-1,8px));--wi-group-label-color:var(--label-color,var(--color-minor,#666));--wi-group-label-width:var(--label-min-width);vertical-align:middle;max-width:100%;display:flex}:host([inline]){display:inline-flex}:host([gap="0"]){--wi-group-gap:0}:host([gap="1"]){--wi-group-gap:var(--gap-1,8px)}:host([gap="2"]){--wi-group-gap:var(--gap-2,16px)}:host([gap="3"]){--wi-group-gap:var(--gap-3,24px)}:host([gap="4"]){--wi-group-gap:var(--gap-4,32px)}:host([direction=row]){--wi-group-direction:row}:host([direction=row-reverse]){--wi-group-direction:row-reverse}:host([direction=column]){--wi-group-direction:column}:host([direction=column-reverse]){--wi-group-direction:column-reverse}:host([justify=start]){--wi-group-justify:flex-start}:host([justify=end]){--wi-group-justify:flex-end}:host([justify=center]){--wi-group-justify:center}:host([justify=space-between]){--wi-group-justify:space-between}:host([justify=space-around]){--wi-group-justify:space-around}:host([justify=space-evenly]){--wi-group-justify:space-evenly}:host([wrap=nowrap]){--wi-group-wrap:nowrap}:host([wrap=wrap]){--wi-group-wrap:wrap}:host([wrap=wrap-reverse]){--wi-group-wrap:wrap-reverse}.wi-group{gap:var(--wi-group-label-gap);max-width:100%;display:flex}.wi-group__label{min-width:var(--wi-group-label-width);color:var(--wi-group-label-color);font-size:var(--font-size-sm,14px);line-height:var(--size,var(--size-middle,var(--size-4,32px)));white-space:nowrap;flex-shrink:0}.wi-group--required .wi-group__label:before{content:"*";color:var(--color-danger,#d92d20);margin-right:4px}.wi-group__label:after{content:":";margin-left:2px}.wi-group__inner{flex:1;flex-direction:var(--wi-group-direction,row);flex-wrap:var(--wi-group-wrap,wrap);justify-content:var(--wi-group-justify,flex-start);align-items:center;gap:var(--wi-group-gap);min-width:0;display:flex}.wi-group__item{max-width:100%}`,Uo=class extends x{constructor(...e){super(...e),this.required=I.required,this.inline=I.inline,this.gap=I.gap,this.direction=I.direction,this.justify=I.justify,this.wrap=I.wrap,this.items=[]}static{this.styles=g`
    ${h(Ho)}
  `}render(){let e=Oo({label:this.label,required:this.required,inline:this.inline,gap:this.gap,direction:this.direction,justify:this.justify,wrap:this.wrap,items:this.items},{warn:!1});return y`
      <div
        part="group"
        class=${io({"wi-group":!0,"wi-group--required":e.required})}
        role="group"
        aria-label=${j(e.label)}
      >
        ${e.label?y`<span part="label" class="wi-group__label">${e.label}</span>`:null}
        <div part="inner" class="wi-group__inner">
          <slot>${this.renderItems(e.items)}</slot>
        </div>
      </div>
    `}renderItems(e){return e.map((e,t)=>this.renderItem(e,t))}renderItem(e,t){let n=e.id??`item-${t}`;if(e.kind===void 0||e.kind===`text`)return y`<span part="item text" class="wi-group__item" data-key=${n}>
        ${e.label}
      </span>`;if(e.kind===`icon`){let t=e.props??{};return y`<wi-icon
        part="item"
        class="wi-group__item"
        data-key=${n}
        .icon=${String(t.icon??`e88a`)}
        .label=${typeof t.label==`string`?t.label:void 0}
        .decorative=${typeof t.decorative!=`boolean`||t.decorative}
      ></wi-icon>`}if(e.kind===`radio`){let t=e.props??{};return y`<wi-radio
        part="item"
        class="wi-group__item"
        data-key=${n}
        .label=${typeof t.label==`string`||typeof t.label==`number`?t.label:``}
        .value=${t.value}
        .checked=${t.checked===!0}
        .disabled=${t.disabled===!0}
      ></wi-radio>`}let r=e.kind===`button`?e.props??{}:{};return y`<wi-button
      part="item"
      class="wi-group__item"
      data-key=${n}
      .label=${typeof r.label==`string`?r.label:``}
      .icon=${typeof r.icon==`string`?r.icon:void 0}
      .type=${typeof r.type==`string`?r.type:`button`}
      .usage=${typeof r.usage==`string`?r.usage:`normal`}
      .disabled=${r.disabled===!0}
    ></wi-button>`}};T([C({type:String}),P(`design:type`,String)],Uo.prototype,`label`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Uo.prototype,`required`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Uo.prototype,`inline`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Uo.prototype,`gap`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Uo.prototype,`direction`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Uo.prototype,`justify`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,Object)],Uo.prototype,`wrap`,void 0),T([C({attribute:!1}),P(`design:type`,Array)],Uo.prototype,`items`,void 0),Uo=T([S(`wi-group`)],Uo);var R={required:!1,inline:!1,gap:`2`,direction:`row`,justify:`start`,wrap:`wrap`,items:[],itemsProps:{},whole:!1,disabled:!1};function Wo(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Go(e,t){t.warn!==!1&&console.warn(`[wi-button-group] ${e}`)}function Ko(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function qo(e,t){if(typeof e==`boolean`)return e;if(typeof e==`string`){if(e===`true`)return!0;if(e===`false`)return!1}return t}function Jo(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function Yo(e,t){if(e===void 0)return[];if(!Array.isArray(e))return Go(`items must be an array of button prop objects.`,t),[];let n=[];return e.forEach((e,r)=>{Wo(e)?n.push({...e,id:Jo(e.id)}):Go(`items[${r}] must be an object.`,t)}),n}function Xo(e,t={}){let n=Wo(e)?e:{},r=qo(n.disabled,R.disabled),i=Wo(n.itemsProps)?{...n.itemsProps}:R.itemsProps;return{label:Jo(n.label),required:qo(n.required,R.required),inline:qo(n.inline,R.inline),gap:Ko(n.gap,F.gap,R.gap),direction:Ko(n.direction,F.direction,R.direction),justify:Ko(n.justify,F.justify,R.justify),wrap:Ko(n.wrap,F.wrap,R.wrap),items:Yo(n.items,t),itemsProps:i??{},whole:qo(n.whole,R.whole),disabled:r}}ko.properties.label,ko.properties.required,ko.properties.inline,ko.properties.gap,ko.properties.direction,ko.properties.justify,ko.properties.wrap,{...eo},{...eo.properties},R.items,{...eo},R.itemsProps,R.whole,R.disabled;var Zo=`:host{vertical-align:middle;max-width:100%;display:inline-flex}:host([inline]){display:inline-flex}:host(:not([inline])){display:flex}.wi-button-group{max-width:100%}.wi-button-group--disabled{cursor:not-allowed}.wi-button-group--whole::part(inner){gap:0}.wi-button-group--whole wi-button{--border-radius:0}.wi-button-group--whole wi-button:first-of-type{--border-radius:var(--border-radius-base,4px) 0 0 var(--border-radius-base,4px)}.wi-button-group--whole wi-button:last-of-type{--border-radius:0 var(--border-radius-base,4px) var(--border-radius-base,4px) 0}:host([direction=column]) .wi-button-group--whole wi-button:first-of-type{--border-radius:var(--border-radius-base,4px) var(--border-radius-base,4px) 0 0}:host([direction=column]) .wi-button-group--whole wi-button:last-of-type{--border-radius:0 0 var(--border-radius-base,4px) var(--border-radius-base,4px)}`,Qo=class extends x{constructor(...e){super(...e),this.required=R.required,this.inline=R.inline,this.gap=R.gap,this.direction=R.direction,this.justify=R.justify,this.wrap=R.wrap,this.items=[],this.itemsProps={},this.whole=R.whole,this.disabled=R.disabled}static{this.styles=g`
    ${h(Zo)}
  `}render(){let e=Xo({label:this.label,required:this.required,inline:this.inline,gap:this.gap,direction:this.direction,justify:this.justify,wrap:this.wrap,items:this.items,itemsProps:this.itemsProps,whole:this.whole,disabled:this.disabled},{warn:!1});return y`
      <wi-group
        class=${io({"wi-button-group":!0,"wi-button-group--whole":e.whole||e.gap===`0`,"wi-button-group--disabled":e.disabled})}
        .label=${e.label}
        .required=${e.required}
        .inline=${e.inline}
        .gap=${e.gap}
        .direction=${e.direction}
        .justify=${e.justify}
        .wrap=${e.wrap}
        part="group"
      >
        <slot>${e.items.map((t,n)=>this.renderItem(t,n,e))}</slot>
      </wi-group>
    `}renderItem(e,t,n){let r={...n.itemsProps,...e,disabled:n.disabled||n.itemsProps.disabled||e.disabled};return y`<wi-button
      part="button"
      data-index=${t}
      data-id=${e.id??`button-${t}`}
      .element=${r.element}
      .href=${r.href}
      .target=${r.target}
      .type=${r.type}
      .shape=${r.shape}
      .size=${r.size}
      .state=${r.state}
      .usage=${r.usage}
      .block=${r.block}
      .disabled=${r.disabled}
      .autoFocus=${r.autoFocus}
      .label=${r.label}
      .value=${r.value}
      .icon=${r.icon}
      .iconPosition=${r.iconPosition}
      .iconOnly=${r.iconOnly}
      .textTransform=${r.textTransform}
    ></wi-button>`}};T([C({type:String}),P(`design:type`,String)],Qo.prototype,`label`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Qo.prototype,`required`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Qo.prototype,`inline`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],Qo.prototype,`gap`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],Qo.prototype,`direction`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],Qo.prototype,`justify`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],Qo.prototype,`wrap`,void 0),T([C({attribute:!1}),P(`design:type`,Array)],Qo.prototype,`items`,void 0),T([C({attribute:!1}),P(`design:type`,typeof Partial>`u`?Object:Partial)],Qo.prototype,`itemsProps`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Qo.prototype,`whole`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],Qo.prototype,`disabled`,void 0),Qo=T([S(`wi-button-group`)],Qo);var $o=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};$o=T([S(`wi-card`)],$o);var es=Pa,ts=Ja(`wi-checkbox`,{description:`A single native <input type="checkbox"> with Wise Widgets styling. Use for a standalone boolean choice, or as one option inside wi-checkbox-group. Do not use for single-choice selection; use wi-radio-group instead.`,props:{label:N(O(),{default:``,description:`Visible label. Rendering priority is: default slot content, then label, then value.`}),value:N(ra([Ba(),Wi()]),{description:`Stable option identity, used by wi-checkbox-group and included in wi-value-change detail. Falls back to label when absent.`}),name:N(Ba(),{description:`Form field name. Shared across a wi-checkbox-group.`}),checked:N(k(),{default:!1,description:`Checked state.`}),indeterminate:N(k(),{default:!1,description:`Visual indeterminate state. Applied as a DOM property on the native input in updated() (checkboxes have no HTML "indeterminate" attribute); does not change checked.`}),required:N(k(),{default:!1,description:`Marks the native input required.`}),readOnly:N(k(),{default:!1,attribute:`readonly`,description:`Blocks changes while keeping the control focusable. Sets aria-readonly (checkboxes have no native readonly).`}),disabled:N(k(),{default:!1,description:`Disable interaction.`}),size:N(A(es),{default:`middle`,description:`Tokenized size.`}),usage:N(A(Ma),{default:`normal`,description:`Semantic intent for the checked/indeterminate color.`}),icon:N(ra([Ba(),Wa]),{attribute:`icon`,description:`Material Symbols code point (e.g. "e88a") or a wi-icon props object, shown next to the label.`}),iconPosition:N(A([`start`,`end`]),{default:`start`,description:`Icon placement.`}),iconOnly:N(k(),{default:!1,description:`Hide the label visually. Requires label for accessibility.`})},events:{"wi-value-change":$i({name:ca(O()),value:ca(ra([O(),Wi()])),checked:k()})},slots:{default:`Label content. Takes priority over label; falls back to label, then value, when empty.`},cssParts:{checkbox:`The <label> wrapping the whole control.`,input:`The native checkbox input.`,control:`The visual control wrapper (symbol + icon + label).`,symbol:`The square box.`,label:`The label text wrapper.`},cssVars:{"--size":{description:`Shared size custom property consumed by the control height.`,syntax:`<length>`,default:`from size token`},"--color":{description:`Unchecked control color.`,syntax:`<color>`,default:`token`},"--toggle-color":{description:`Checked/indeterminate control color.`,syntax:`<color>`,default:`usage token`}},derive(e,t){return e.iconOnly&&!e.label&&t({prop:`label`,received:e.label,expected:`non-empty string when iconOnly is true`,hint:`Icon-only checkboxes need label as their accessible name.`}),e}}),ns=`:host{--wi-checkbox-color:var(--color,var(--color-minor,#666));--wi-checkbox-toggle-color:var(--toggle-color,var(--color-major,#335cff));--wi-checkbox-size:var(--size,var(--size-middle,var(--size-4,32px)));--wi-checkbox-symbol-size:calc(var(--wi-checkbox-size) * .5 + 2px);--wi-checkbox-core-size:calc(var(--wi-checkbox-symbol-size) * .45);--wi-checkbox-core-height:var(--wi-checkbox-core-size);--wi-checkbox-icon-size:calc(var(--wi-checkbox-size) * .667);--wi-checkbox-icon-weight:100;--wi-checkbox-label-color:var(--color-text,var(--color-black,#333));--wi-checkbox-symbol-border-color:var(--wi-checkbox-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-color);--wi-checkbox-symbol-core-opacity:.2;--wi-checkbox-symbol-outline-color:transparent;vertical-align:middle;max-width:100%;display:inline-flex}:host([usage=safe]){--wi-checkbox-toggle-color:var(--color-safe,#12a150)}:host([usage=notice]){--wi-checkbox-toggle-color:var(--color-notice,#2f80ed)}:host([usage=caution]){--wi-checkbox-toggle-color:var(--color-caution,#b7791f)}:host([usage=danger]){--wi-checkbox-toggle-color:var(--color-danger,var(--color-red,#d92d20))}:host([disabled]){--wi-checkbox-color:var(--color-disabled,#aaa);--wi-checkbox-toggle-color:var(--color-disabled,#aaa);--wi-checkbox-label-color:var(--wi-checkbox-color);--wi-checkbox-symbol-border-color:var(--wi-checkbox-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-color);--wi-checkbox-symbol-outline-color:transparent}:host([readonly]){--wi-checkbox-color:var(--color-minor,#666);--wi-checkbox-label-color:var(--color-text,var(--color-black,#333));--wi-checkbox-symbol-border-color:var(--wi-checkbox-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-color);--wi-checkbox-symbol-outline-color:transparent}:host([indeterminate]){--wi-checkbox-symbol-border-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-core-opacity:1;--wi-checkbox-core-height:calc(var(--wi-checkbox-core-size) / 3)}:host([indeterminate][disabled]){--wi-checkbox-symbol-border-color:var(--color-disabled,#aaa);--wi-checkbox-symbol-core-color:var(--color-disabled,#aaa)}.wi-checkbox{z-index:2;max-width:100%;font-size:calc(var(--wi-checkbox-size) * .4375);line-height:var(--wi-checkbox-size);text-overflow:ellipsis;white-space:nowrap;cursor:pointer;align-items:center;display:inline-flex;position:relative;overflow:hidden}:host([disabled]) .wi-checkbox,:host([readonly]) .wi-checkbox{cursor:not-allowed}.wi-checkbox__input{opacity:0;position:absolute;top:0;left:0}.wi-checkbox__control{--wi-checkbox-symbol-border-color:var(--wi-checkbox-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-color);--wi-checkbox-symbol-outline-color:transparent;max-width:100%;min-height:var(--wi-checkbox-size);color:var(--wi-checkbox-label-color);align-items:center;display:inline-flex}.wi-checkbox__symbol{box-sizing:border-box;flex:0 0 var(--wi-checkbox-symbol-size);width:var(--wi-checkbox-symbol-size);height:var(--wi-checkbox-symbol-size);margin-left:var(--border-width-heavy,3px);border:solid var(--border-width-thin,1px) var(--wi-checkbox-symbol-border-color);border-radius:var(--border-radius-sm,3px);outline:solid var(--border-width-heavy,3px) color-mix(in srgb, var(--wi-checkbox-symbol-outline-color) 16%, transparent);background-color:#0000;justify-content:center;align-items:center;display:inline-flex;position:relative}.wi-checkbox__symbol:before{content:"";width:var(--wi-checkbox-core-size);height:var(--wi-checkbox-core-height);background:var(--wi-checkbox-symbol-core-color);opacity:var(--wi-checkbox-symbol-core-opacity);border-radius:1px;display:block}.wi-checkbox__input:checked+.wi-checkbox__control{--wi-checkbox-label-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-border-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-core-opacity:1}:host([disabled]) .wi-checkbox__input:checked+.wi-checkbox__control{--wi-checkbox-label-color:var(--color-disabled,#aaa);--wi-checkbox-symbol-border-color:var(--color-disabled,#aaa);--wi-checkbox-symbol-core-color:var(--color-disabled,#aaa)}:host([readonly]) .wi-checkbox__input+.wi-checkbox__control{--wi-checkbox-label-color:var(--color-text,var(--color-black,#333));--wi-checkbox-symbol-border-color:var(--color-minor,#666);--wi-checkbox-symbol-core-color:var(--color-minor,#666);text-decoration:none}:host([readonly]) .wi-checkbox__input:checked+.wi-checkbox__control{--wi-checkbox-label-color:var(--color-minor,#666);--wi-checkbox-symbol-border-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-core-color:var(--wi-checkbox-toggle-color)}.wi-checkbox:focus,.wi-checkbox:focus-within,.wi-checkbox:hover{--wi-checkbox-label-color:var(--wi-checkbox-toggle-color);z-index:4}.wi-checkbox:focus .wi-checkbox__control,.wi-checkbox:focus-within .wi-checkbox__control,.wi-checkbox:hover .wi-checkbox__control{--wi-checkbox-symbol-border-color:var(--wi-checkbox-toggle-color);--wi-checkbox-symbol-outline-color:var(--wi-checkbox-toggle-color)}:host([disabled]) .wi-checkbox:hover .wi-checkbox__control,:host([readonly]) .wi-checkbox:hover .wi-checkbox__control{--wi-checkbox-symbol-outline-color:transparent}.wi-checkbox__icon{--wi-icon-size:var(--wi-checkbox-icon-size);--wi-icon-weight:var(--wi-checkbox-icon-weight);margin:0 calc(var(--wi-checkbox-size) / -8) 0 calc(var(--wi-checkbox-size) / 4)}.icon-at-end .wi-checkbox__icon{margin-right:0;margin-left:calc(var(--wi-checkbox-size) / 8);order:2}.wi-checkbox__label{max-width:100%;margin-left:calc(var(--wi-checkbox-size) / 4);text-overflow:ellipsis;overflow:hidden}.icon-only .wi-checkbox__label{display:none}:host([disabled]) .wi-checkbox__label{text-decoration:line-through}`,rs=class extends Aa(ts){static{this.styles=g`
    ${h(ns)}
  `}render(){let e=this.props,t=e.label||(e.value===void 0?``:String(e.value));return y`<label
      class=${io({"wi-checkbox":!0,"icon-at-end":e.iconPosition===`end`,"icon-only":e.iconOnly})}
      part="checkbox">
      <input
        part="input"
        class="wi-checkbox__input"
        type="checkbox"
        name=${j(e.name)}
        value=${j(e.value===void 0?void 0:String(e.value))}
        .checked=${e.checked}
        ?required=${e.required}
        ?disabled=${e.disabled}
        aria-disabled=${j(e.disabled?`true`:void 0)}
        aria-readonly=${j(e.readOnly?`true`:void 0)}
        @click=${this.handleClick}
        @change=${this.handleChange} />
      <span
        part="control"
        class="wi-checkbox__control">
        <span
          part="symbol"
          class="wi-checkbox__symbol"></span>
        ${this.renderIcon(e.icon)}
        <span
          part="label"
          class="wi-checkbox__label">
          <slot>${t}</slot>
        </span>
      </span>
    </label>`}updated(e){super.updated(e),this.inputEl&&(this.inputEl.indeterminate=this.props.indeterminate)}renderIcon(e){if(!e)return null;let t=typeof e==`object`?e:{icon:e};return y`<wi-icon
      class="wi-checkbox__icon"
      .icon=${t.icon??`e88a`}
      .decorative=${!0}
      .size=${t.size??`inherit`}
      .weight=${t.weight??`100`}></wi-icon>`}handleClick(e){this.props.readOnly&&e.preventDefault()}handleChange(e){let t=this.props,n=e.target;this.checked=n.checked,this.indeterminate=!1,this.emit(`wi-value-change`,{name:t.name,value:t.value??(t.label||void 0),checked:n.checked})}};T([nt(`.wi-checkbox__input`),P(`design:type`,typeof HTMLInputElement>`u`?Object:HTMLInputElement)],rs.prototype,`inputEl`,void 0),rs=T([S(`wi-checkbox`)],rs);var is=ra([O(),Wi()]),as=ea({shape:ca(A([`rectangle`,`rounded`,`capsule`,`line`]))}),os=Ja(`wi-checkbox-group`,{description:`A multi-choice option set rendered from options, each a wi-checkbox. Use for choosing zero or more values from a known list. Do not use for a single boolean; use wi-checkbox instead.`,props:{label:N(Ba(),{description:`Group label, rendered above the options.`}),name:N(Ba(),{description:`Form field name shared by every option. Auto-generated per instance when absent.`}),value:N(Zi(is),{default:[],description:`Selected option identities (option.value, falling back to option.label).`}),options:N(Zi(ts.embed()),{default:[],description:`Checkbox options to render. Each option identity is value, falling back to label.`}),optionsProps:N(ts.embed(),{default:{},description:`Shared props merged into every option before that option's own props, and before the group-level required/readOnly/disabled cascade.`}),required:N(k(),{default:!1,description:`Marks every option required and shows the required indicator on the label.`}),readOnly:N(k(),{default:!1,attribute:`readonly`,description:`Blocks changes on every option (OR-ed with each option's own readOnly).`}),disabled:N(k(),{default:!1,description:`Disables every option (OR-ed with each option's own disabled).`}),inline:N(k(),{default:!1,description:`Render the group inline instead of as a block.`}),gap:N(A(F.gap),{default:`2`,description:`Gap token between options.`}),direction:N(A(F.direction),{default:`row`,description:`Layout direction.`}),justify:N(A(F.justify),{default:`start`,description:`Justify content along the main axis.`}),wrap:N(A(F.wrap),{default:`wrap`,description:`Wrap behaviour.`}),button:N(ra([k(),as]),{default:!1,description:`Render options as segmented wi-button toggles instead of checkboxes.`}),whole:N(k(),{default:!1,description:`Fuse button-mode options into one segmented control (forces gap to 0).`}),selectAll:N(k(),{default:!1,description:`Show a leading "select all" checkbox. Checking it selects every non-disabled option; unchecking it clears the value.`}),selectAllLabel:N(O(),{default:`Select All`,description:`Label for the select-all checkbox.`}),...Ya()},events:{"wi-value-change":$i({name:ca(O()),value:Zi(is)})},slots:{default:`Option content. Overrides the generated options list; the group still renders select-all when enabled.`},cssParts:{group:`The wi-group wrapper.`,checkbox:`Each rendered wi-checkbox option.`,button:`Each rendered wi-button option (button mode).`,"select-all":`The select-all wi-checkbox.`,prompt:`The helper/error text.`},cssVars:{"--gap":{description:`Gap between options, forwarded to wi-group.`,syntax:`<length>`,default:`from gap token`}},derive(e,t){e.options.length===0&&t({prop:`options`,received:e.options,expected:`a non-empty array of checkbox options`,hint:`wi-checkbox-group renders nothing without options.`});let n=e=>e.value??e.label,r=new Set,i=new Set;for(let t of e.options){let e=n(t);e!==void 0&&(r.has(e)&&i.add(e),r.add(e))}i.size&&t({prop:`options`,received:[...i],expected:`a unique value (or label) per option`,hint:`Duplicate option value(s): ${[...i].join(`, `)}. Selection may behave unpredictably.`});let a=e.value.filter(e=>!r.has(e));return a.length&&t({prop:`value`,received:a,expected:`values present in options`,hint:`Unknown value(s) not present in options: ${a.join(`, `)}. Kept as-is; nothing will render checked for them.`}),e}}),ss=`.wi-prompt{max-width:100%;margin-top:var(--wi-prompt-spacing,4px);color:var(--wi-prompt-color,var(--color-text-muted,#999));font-size:var(--wi-prompt-font-size,var(--font-size-sm,12px));text-overflow:ellipsis;white-space:nowrap;line-height:1.4;display:block;overflow:hidden}:host{--wi-prompt-color:var(--color-text-muted,#999);vertical-align:middle;flex-direction:column;max-width:100%;display:flex}:host([inline]){display:inline-flex}.wi-checkbox-group{max-width:100%}:host([prompt-level=safe]){--wi-prompt-color:var(--color-safe,#12a150)}:host([prompt-level=notice]){--wi-prompt-color:var(--color-notice,#2f80ed)}:host([prompt-level=caution]){--wi-prompt-color:var(--color-caution,#b7791f)}:host([prompt-level=danger]),:host([error]){--wi-prompt-color:var(--color-danger,var(--color-red,#d92d20))}.wi-checkbox-group--error{--wi-checkbox-toggle-color:var(--color-danger,var(--color-red,#d92d20));--wi-group-label-color:var(--color-danger,var(--color-red,#d92d20))}.wi-checkbox-group--disabled,.wi-checkbox-group--readonly{cursor:not-allowed}.wi-checkbox-group--button::part(inner){align-items:center}.wi-checkbox-group--whole::part(inner){gap:0}.wi-checkbox-group--whole wi-button{--border-radius:0}.wi-checkbox-group--whole wi-button:first-of-type{--border-radius:var(--border-radius-base,4px) 0 0 var(--border-radius-base,4px)}.wi-checkbox-group--whole wi-button:last-of-type{--border-radius:0 var(--border-radius-base,4px) var(--border-radius-base,4px) 0}.wi-checkbox-group__select-all{margin-right:var(--gap-2,16px)}`,cs=0,ls=class extends Aa(os){constructor(...e){super(...e),this.generatedName=`wi-checkbox-group-${++cs}`,this.promptId=`wi-checkbox-group-prompt-${cs}`}static{this.styles=g`
    ${h(ss)}
  `}render(){let e=this.props,t=e.name??this.generatedName,n=!!e.button,r=this.selectAllState(e);return y`
      <wi-group
        class=${io({"wi-checkbox-group":!0,"wi-checkbox-group--button":n,"wi-checkbox-group--whole":e.whole||e.gap===`0`,"wi-checkbox-group--error":e.error,"wi-checkbox-group--disabled":e.disabled,"wi-checkbox-group--readonly":e.readOnly})}
        part="group"
        .label=${e.label}
        .required=${e.required}
        .inline=${e.inline}
        .gap=${e.gap}
        .direction=${e.direction}
        .justify=${e.justify}
        .wrap=${e.wrap}
        aria-required=${j(e.required?`true`:void 0)}
        aria-invalid=${j(e.error?`true`:void 0)}
        aria-describedby=${j(e.prompt?this.promptId:void 0)}
      >
        ${e.selectAll&&e.options.length?this.renderSelectAll(e,r):null}
        <slot>
          ${e.options.map((n,r)=>this.renderOption(n,r,t,e))}
        </slot>
      </wi-group>
      ${Xa(e,this.promptId)}
    `}identityOf(e){return e.value??e.label}isChecked(e,t){let n=this.identityOf(e);return n!==void 0&&t.includes(n)}selectAllState(e){let t=e.options.length,n=e.options.filter(t=>this.isChecked(t,e.value)).length;return{checked:t>0&&n===t,indeterminate:n>0&&n<t}}renderSelectAll(e,t){return y`<wi-checkbox
      part="select-all"
      class="wi-checkbox-group__select-all"
      .label=${e.selectAllLabel}
      .readOnly=${e.readOnly||e.optionsProps.readOnly===!0}
      .disabled=${e.disabled||e.optionsProps.disabled===!0}
      .indeterminate=${t.indeterminate}
      .checked=${t.checked}
      @wi-value-change=${e=>{e.stopPropagation(),this.handleSelectAll(e.detail.checked)}}
    ></wi-checkbox>`}renderOption(e,t,n,r){let i={...r.optionsProps,...e,name:n,readOnly:r.readOnly||r.optionsProps.readOnly||e.readOnly,disabled:r.disabled||r.optionsProps.disabled||e.disabled},a=this.identityOf(i),o=this.isChecked(i,r.value);if(r.button){let e=typeof r.button==`object`?r.button:{};return y`<wi-button
        part="button"
        data-index=${t}
        .label=${String(i.label??a??``)}
        .value=${a===void 0?void 0:String(a)}
        .type=${o?`major`:`minor`}
        .shape=${e.shape??`rounded`}
        .size=${i.size??`middle`}
        .usage=${i.usage??`normal`}
        .icon=${i.icon}
        .iconOnly=${i.iconOnly}
        .iconPosition=${i.iconPosition}
        .disabled=${i.disabled||i.readOnly}
        @wi-button-click=${()=>this.toggleValue(a)}
      ></wi-button>`}return y`<wi-checkbox
      part="checkbox"
      data-index=${t}
      .name=${n}
      .label=${i.label}
      .value=${a}
      .checked=${o}
      .required=${i.required}
      .readOnly=${i.readOnly}
      .disabled=${i.disabled}
      .size=${i.size}
      .usage=${i.usage}
      .icon=${i.icon}
      .iconPosition=${i.iconPosition}
      .iconOnly=${i.iconOnly}
      @wi-value-change=${e=>{e.stopPropagation(),this.toggleValue(a)}}
    ></wi-checkbox>`}toggleValue(e){let t=this.props;if(t.disabled||t.readOnly||e===void 0)return;let n=t.value,r=n.indexOf(e)>-1?n.filter(t=>t!==e):[...n,e];this.value=r,this.emit(`wi-value-change`,{name:t.name??this.generatedName,value:r})}handleSelectAll(e){let t=this.props;if(t.disabled||t.readOnly)return;let n=e=>t.optionsProps.disabled===!0||e.disabled===!0,r=t.options.reduce((r,i)=>{let a=this.identityOf(i);return a===void 0||(n(i)?this.isChecked(i,t.value):e)&&r.push(a),r},[]);this.value=r,this.emit(`wi-value-change`,{name:t.name??this.generatedName,value:r})}};T([w(),P(`design:type`,Object)],ls.prototype,`generatedName`,void 0),ls=T([S(`wi-checkbox-group`)],ls);var us=class extends ro{constructor(e){if(super(e),this.it=b,e.type!==to.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===b||e==null)return this._t=void 0,this.it=e;if(e===Ie)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};us.directiveName=`unsafeHTML`,us.resultType=1;var ds=no(us),fs=`:host{--code-background:#f7f7f9;--code-text:#282c34;--code-border:#ddd;--code-muted:#737986;--code-keyword:#a626a4;--code-string:#398248;--code-number:#986801;--code-function:#4078a8;display:block}:host([theme=dark]){--code-background:#282c34;--code-text:#abb2bf;--code-border:#454b57;--code-muted:#9299a7;--code-keyword:#c678dd;--code-string:#98c379;--code-number:#d19a66;--code-function:#61afef}@media (prefers-color-scheme:dark){:host(:not([theme=light]):not([theme=dark])){--code-background:#282c34;--code-text:#abb2bf;--code-border:#454b57;--code-muted:#9299a7;--code-keyword:#c678dd;--code-string:#98c379;--code-number:#d19a66;--code-function:#61afef}}.code{background:var(--code-background);color:var(--code-text);border-radius:6px;overflow:hidden}.bordered{border:1px solid var(--code-border)}.header{border-bottom:1px solid var(--code-border);align-items:center;gap:10px;padding:8px 12px;font:12px system-ui,sans-serif;display:flex}.title{font-weight:600}.language{color:var(--code-muted)}.header button{cursor:pointer;color:inherit;border:1px solid var(--code-border);background:0 0;border-radius:4px;margin-left:auto;padding:3px 8px}.body{font:13px/1.6 monospace;overflow:auto}pre{tab-size:2;white-space:pre;counter-reset:code-line;min-width:0;margin:0;padding:12px}.code-line{min-height:1.6em;display:block;position:relative}.numbered .code-line{padding-left:calc(var(--line-digits) * 1ch + 20px);counter-increment:code-line}.numbered .code-line:before{content:counter(code-line);width:calc(var(--line-digits) * 1ch);text-align:right;color:var(--code-muted);-webkit-user-select:none;user-select:none;position:absolute;left:0}.line-break{display:none}.wrap pre{white-space:pre-wrap;overflow-wrap:anywhere}.description{border-top:1px solid var(--code-border);padding:8px 12px;font:12px system-ui,sans-serif}.token.comment,.token.prolog,.token.doctype{color:var(--code-muted)}.token.keyword,.token.atrule,.token.selector{color:var(--code-keyword)}.token.string,.token.attr-value{color:var(--code-string)}.token.number,.token.boolean,.token.constant{color:var(--code-number)}.token.function,.token.tag,.token.property{color:var(--code-function)}`,ps=`modulepreload`,ms=function(e){return`/wise-widgets/`+e},hs={},gs={},_s=function(e){return e.pathname.endsWith(`.css`)},vs=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ys=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ms(t,n);let r=s(t),i=_s(r);return vs(hs,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?gs[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ps,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete gs[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(gs[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function bs(e,t){let n=document.createElement(`div`);t===void 0?n.textContent=e:n.innerHTML=t;let r=[document.createElement(`div`)],i=[],a=e=>{if(e.nodeType===Node.TEXT_NODE)(e.textContent??``).split(`
`).forEach((e,t)=>{if(t){r.push(document.createElement(`div`));let e=i;i=[];for(let t of e){let e=t.cloneNode(!1);(i.at(-1)??r.at(-1)).append(e),i.push(e)}}(i.at(-1)??r.at(-1)).append(document.createTextNode(e))});else if(e instanceof Element){let t=e.cloneNode(!1);(i.at(-1)??r.at(-1)).append(t),i.push(t),e.childNodes.forEach(a),i.pop()}};return n.childNodes.forEach(a),r.map(e=>e.innerHTML)}var xs=class extends x{constructor(...e){super(...e),this.language=`plaintext`,this.showLanguage=!0,this.highlight=!0,this.lineNumbers=!0,this.wrap=!1,this.bordered=!0,this.copyButton=!0,this.maxHeight=``,this.heading=``,this.description=``,this.codeLabel=`Code block`,this.theme=`auto`,this.copied=!1,this.content=``,this.version=0,this.contentObserver=new MutationObserver(()=>this.readContent())}static{this.styles=g`${h(fs)}`}get source(){return this.code??this.content}readContent(){this.content=Array.from(this.childNodes).filter(e=>!(e instanceof Element&&e.hasAttribute(`slot`))).map(e=>e.textContent??``).join(``)}connectedCallback(){super.connectedCallback(),this.readContent(),this.contentObserver.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:[`slot`]})}willUpdate(e){if(e.has(`code`)||e.has(`content`)||e.has(`language`)||e.has(`highlight`)){let e=++this.version;this.highlighted=void 0;let t=this.source;this.highlight&&this.language!==`plaintext`&&t&&ys(async()=>{let{highlightCode:e}=await import(`./highlight-BHLNl_2N.js`);return{highlightCode:e}},[]).then(({highlightCode:e})=>e(t,this.language)).then(t=>{e===this.version&&(this.highlighted=t)}).catch(()=>{})}}disconnectedCallback(){super.disconnectedCallback(),this.contentObserver.disconnect(),this.copyTimer&&clearTimeout(this.copyTimer)}async copy(){try{await navigator.clipboard.writeText(this.source),this.copied=!0,clearTimeout(this.copyTimer),this.copyTimer=setTimeout(()=>{this.copied=!1},1500)}catch{this.copied=!1}}render(){return y`<div class="code ${this.bordered?`bordered`:``} ${this.wrap?`wrap`:``}">
      ${this.heading||this.showLanguage&&this.language!==`plaintext`||this.copyButton?y`<div class="header">
        ${this.heading?y`<span class="title">${this.heading}</span>`:b}
        ${this.showLanguage&&this.language!==`plaintext`?y`<span class="language">${this.language}</span>`:b}
        <slot name="actions"></slot>
        ${this.copyButton?y`<button type="button" @click=${this.copy}>${this.copied?`Copied`:`Copy`}</button>`:b}
      </div>`:b}
      <div class="body" role="region" aria-label=${this.codeLabel} style=${this.maxHeight?`max-height: ${this.maxHeight}`:``} tabindex="0">
        <pre class=${this.lineNumbers?`numbered`:``} style=${`--line-digits: ${String(this.source.split(`
`).length).length}`}><code>${bs(this.source,this.highlighted).map((e,t)=>y`${t?y`<span class="line-break" aria-hidden="true">\n</span>`:b}<span class="code-line">${ds(e)}</span>`)}</code></pre>
      </div>
      ${this.description?y`<div class="description">${this.description}</div>`:b}
    </div>`}};T([C(),P(`design:type`,String)],xs.prototype,`code`,void 0),T([C(),P(`design:type`,Object)],xs.prototype,`language`,void 0),T([C({type:Boolean,attribute:`show-language`}),P(`design:type`,Object)],xs.prototype,`showLanguage`,void 0),T([C({type:Boolean}),P(`design:type`,Object)],xs.prototype,`highlight`,void 0),T([C({type:Boolean,attribute:`line-numbers`}),P(`design:type`,Object)],xs.prototype,`lineNumbers`,void 0),T([C({type:Boolean}),P(`design:type`,Object)],xs.prototype,`wrap`,void 0),T([C({type:Boolean}),P(`design:type`,Object)],xs.prototype,`bordered`,void 0),T([C({type:Boolean,attribute:`copy-button`}),P(`design:type`,Object)],xs.prototype,`copyButton`,void 0),T([C({attribute:`max-height`}),P(`design:type`,Object)],xs.prototype,`maxHeight`,void 0),T([C(),P(`design:type`,Object)],xs.prototype,`heading`,void 0),T([C(),P(`design:type`,Object)],xs.prototype,`description`,void 0),T([C({attribute:`aria-label`}),P(`design:type`,Object)],xs.prototype,`codeLabel`,void 0),T([C({reflect:!0}),P(`design:type`,String)],xs.prototype,`theme`,void 0),T([w(),P(`design:type`,String)],xs.prototype,`highlighted`,void 0),T([w(),P(`design:type`,Object)],xs.prototype,`copied`,void 0),T([w(),P(`design:type`,Object)],xs.prototype,`content`,void 0),xs=T([S(`wi-code`)],xs);var Ss=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Ss=T([S(`wi-column`)],Ss);var Cs=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Cs=T([S(`wi-dialog`)],Cs);var ws=[`horizontal`,`vertical`],Ts=[`start`,`center`,`end`],Es=[`solid`,`dashed`,`dotted`],Ds=Fa,Os=Ja(`wi-divider`,{description:`A visual separator line with an optional label. Use to divide content sections or items. For a flex-based spacing container, use wi-flex or wi-group instead.`,props:{direction:N(A(ws),{default:`horizontal`,description:`Orientation of the divider. vertical works inline inside a flex row; horizontal stacks as a block.`}),label:N(O(),{default:``,description:`Optional text displayed on the line. Leave empty for a plain divider without text.`}),labelPosition:N(A(Ts),{default:`center`,description:`Position of the label text relative to the line. Only meaningful when label is non-empty.`}),lineStyle:N(A(Es),{default:`solid`,description:`Stroke style of the divider line.`}),spacing:N(A(Ds),{default:`2`,description:`Margin around the divider line, using --gap-N tokens.`}),usage:N(A(Ma),{default:`normal`,description:`Semantic intent. Tints the line color.`})},events:{},cssParts:{root:`The inner separator element.`},cssVars:{"--wi-divider-color":{description:`Line color.`,syntax:`<color>`,default:`usage token`},"--wi-divider-spacing":{description:`Margin around the line, from spacing prop.`,syntax:`<length>`,default:`from spacing token`},"--wi-divider-label-color":{description:`Label text color.`,syntax:`<color>`,default:`color-minor`}}}),ks=`:host{--wi-divider-color:var(--divider-color,var(--color-minor-80,#d6dde4));--wi-divider-label-color:var(--label-color,var(--color-minor,#778ca3));--wi-divider-label-font-size:var(--label-font-size,var(--font-size-sm,12px));vertical-align:middle;box-sizing:border-box;max-width:100%;display:block}:host([spacing="0"]){--wi-divider-spacing:0}:host([spacing="1"]){--wi-divider-spacing:var(--gap-1,8px)}:host([spacing="2"]){--wi-divider-spacing:var(--gap-2,16px)}:host([spacing="3"]){--wi-divider-spacing:var(--gap-3,24px)}:host([spacing="4"]){--wi-divider-spacing:var(--gap-4,32px)}:host([usage=safe]){--wi-divider-color:var(--divider-color,var(--color-safe,#20bf6b))}:host([usage=notice]){--wi-divider-color:var(--divider-color,var(--color-notice,#3867d6))}:host([usage=caution]){--wi-divider-color:var(--divider-color,var(--color-caution,#c39024))}:host([usage=danger]){--wi-divider-color:var(--divider-color,var(--color-danger,#fc5c65))}:host([direction=vertical]){height:100%;min-height:1em;display:inline-flex}.wi-divider{box-sizing:border-box;align-items:center;max-width:100%;display:flex}:host([direction=horizontal]) .wi-divider{margin:var(--wi-divider-spacing,16px) 0;width:100%}:host([direction=vertical]) .wi-divider{margin:0 var(--wi-divider-spacing,16px);flex-direction:column;width:auto;height:100%;min-height:1em}.wi-divider__line{box-sizing:border-box;border:none;flex:1}:host([direction=horizontal]) .wi-divider__line{border-top:1px var(--line-style,solid) var(--wi-divider-color)}:host([direction=vertical]) .wi-divider__line{border-left:1px var(--line-style,solid) var(--wi-divider-color);width:0;min-height:.5em}:host([line-style=solid]){--line-style:solid}:host([line-style=dashed]){--line-style:dashed}:host([line-style=dotted]){--line-style:dotted}.wi-divider__label{text-overflow:ellipsis;white-space:nowrap;max-width:100%;color:var(--wi-divider-label-color);font-size:var(--wi-divider-label-font-size);flex-shrink:0;padding:0 8px;line-height:1;overflow:hidden}.wi-divider--label-start .wi-divider__line:first-child,.wi-divider--label-end .wi-divider__line:last-child{flex:0 0 16px}`,As=class extends Aa(Os){static{this.styles=g`
    ${h(ks)}
  `}render(){let e=this.props,t=e.direction===`vertical`?`vertical`:`horizontal`;return e.label.length>0?y`
        <div
          class="wi-divider wi-divider--with-label wi-divider--label-${e.labelPosition}"
          role="separator"
          aria-orientation=${t}
          aria-label=${e.label}
          part="root"
        >
          <span class="wi-divider__line"></span>
          <span class="wi-divider__label">${e.label}</span>
          <span class="wi-divider__line"></span>
        </div>
      `:y`
      <div
        class="wi-divider"
        role="separator"
        aria-orientation=${t}
        part="root"
      >
        <span class="wi-divider__line"></span>
      </div>
    `}};As=T([S(`wi-divider`)],As);var js=Ja(`wi-flex`,{description:`A slot-based flex container. Use for arranging children with consistent spacing. Do not use for complex grid layouts; use wi-grid instead. Do not use for form field groups with labels and accessibility requirements; use wi-group instead.`,props:{direction:N(A(F.direction),{default:`row`,description:`Flex direction: row, row-reverse, column or column-reverse.`}),gap:N(A(F.gap),{default:`2`,description:`Gap between children, using --gap-N tokens.`}),align:N(A([`start`,`center`,`end`,`stretch`,`baseline`]),{default:`stretch`,description:`Align items along the cross axis.`}),justify:N(A(F.justify),{default:`start`,description:`Justify items along the main axis.`}),wrap:N(A(F.wrap),{default:`nowrap`,description:`Wrap behavior when items overflow.`}),inline:N(k(),{default:!1,description:`Use inline-flex instead of flex so the container behaves as an inline element.`}),block:N(k(),{default:!1,description:`Take the full width of the parent (width: 100%).`})},events:{},slots:{default:`Flex children. Any HTML elements or components placed here become flex items.`},cssVars:{"--wi-flex-gap":{description:`Gap between flex items.`,syntax:`<length>`,default:`from gap token`},"--wi-flex-direction":{description:`Flex direction override.`,syntax:`row | row-reverse | column | column-reverse`,default:`from direction prop`},"--wi-flex-align":{description:`Align-items override.`,syntax:`flex-start | center | flex-end | stretch | baseline`,default:`from align prop`},"--wi-flex-justify":{description:`Justify-content override.`,syntax:`flex-start | center | flex-end | space-between | space-around | space-evenly`,default:`from justify prop`}},derive(e,t){return e}}),Ms=`:host{--wi-flex-gap:var(--gap,var(--gap-2,16px));--wi-flex-direction:row;--wi-flex-align:stretch;--wi-flex-justify:flex-start;--wi-flex-wrap:nowrap;flex-direction:var(--wi-flex-direction);gap:var(--wi-flex-gap);align-items:var(--wi-flex-align);justify-content:var(--wi-flex-justify);flex-wrap:var(--wi-flex-wrap);vertical-align:middle;box-sizing:border-box;max-width:100%;display:flex}:host([inline]){display:inline-flex}:host([block]){width:100%}:host([gap="0"]){--wi-flex-gap:0}:host([gap="1"]){--wi-flex-gap:var(--gap-1,8px)}:host([gap="2"]){--wi-flex-gap:var(--gap-2,16px)}:host([gap="3"]){--wi-flex-gap:var(--gap-3,24px)}:host([gap="4"]){--wi-flex-gap:var(--gap-4,32px)}:host([direction=row]){--wi-flex-direction:row}:host([direction=row-reverse]){--wi-flex-direction:row-reverse}:host([direction=column]){--wi-flex-direction:column}:host([direction=column-reverse]){--wi-flex-direction:column-reverse}:host([align=start]){--wi-flex-align:flex-start}:host([align=end]){--wi-flex-align:flex-end}:host([align=center]){--wi-flex-align:center}:host([align=stretch]){--wi-flex-align:stretch}:host([align=baseline]){--wi-flex-align:baseline}:host([justify=start]){--wi-flex-justify:flex-start}:host([justify=end]){--wi-flex-justify:flex-end}:host([justify=center]){--wi-flex-justify:center}:host([justify=space-between]){--wi-flex-justify:space-between}:host([justify=space-around]){--wi-flex-justify:space-around}:host([justify=space-evenly]){--wi-flex-justify:space-evenly}:host([wrap=nowrap]){--wi-flex-wrap:nowrap}:host([wrap=wrap]){--wi-flex-wrap:wrap}:host([wrap=wrap-reverse]){--wi-flex-wrap:wrap-reverse}`,Ns=class extends Aa(js){static{this.styles=h(Ms)}render(){return y`<slot></slot>`}};Ns=T([S(`wi-flex`)],Ns);var Ps=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Ps=T([S(`wi-grid`)],Ps);var Fs=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Fs=T([S(`wi-header`)],Fs);var Is=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Is=T([S(`wi-heading`)],Is);var Ls={type:`object`,additionalProperties:!1,properties:{type:{enum:La.type,description:`Icon render mode. This release supports only font icons backed by Google Material Symbols code points.`,default:M.type},icon:{type:`string`,pattern:`^[0-9A-Fa-f]{4}$`,description:`Four-digit hexadecimal Google Material Symbols code point, for example "e88a". Invalid values fall back to the default icon.`,default:M.icon},label:{type:`string`,description:`Accessible name and title text. Required when decorative is false.`},decorative:{type:`boolean`,description:`Whether the icon is decorative. Decorative icons are hidden from assistive technology.`,default:M.decorative},size:{anyOf:[{enum:La.size},{type:`integer`,minimum:8,maximum:128}],description:`Tokenized icon size or integer pixel size. Use inherit to align with surrounding text.`,default:M.size},weight:{anyOf:[{enum:La.weight},{type:`integer`,minimum:100,maximum:700}],description:`CSS common font-weight name or integer font variation weight. Applies only to font icons.`,default:M.weight}},required:[`icon`]},Rs=ta(ea({icon:O(),content:O()})),zs=Ja(`wi-input`,{description:`A native <input> with Wise Widgets styling: label, prefix/suffix, clear button and password visibility toggle. Use for a single line of text/number/email/etc. Use wi-textarea for multi-line text.`,props:{label:N(O(),{default:``,description:`Text label rendered next to (or floating inside) the field.`}),labelInside:N(k(),{default:!1,attribute:`label-inside`,description:`Float the label inside the field instead of beside it.`}),placeholder:N(O(),{default:``,description:`Native placeholder text shown when the value is empty.`}),type:N(A([`text`,`password`,`search`,`email`,`tel`,`url`,`number`]),{default:`text`,description:`Native input type. password gets a visibility toggle; others map 1:1 to <input type>.`}),value:N(O(),{default:``,description:`Current value. Update from wi-value-change/wi-change to keep it controlled.`}),name:N(O(),{description:`Native name, also included in emitted event detail.`}),required:N(k(),{default:!1,description:`Native required; also renders a "*" marker next to the label.`}),readOnly:N(k(),{default:!1,attribute:`readonly`,description:`Native readonly: the value stays focusable/selectable but cannot be edited. Not the same as disabled. wi-input is not form-associated, so its value is never submitted by an enclosing <form> either way.`}),disabled:N(k(),{default:!1,description:`Native disabled. Use readOnly instead when the value should still submit.`}),shape:N(A([`rectangle`,`rounded`,`line`]),{default:`rounded`,description:`Tokenized corner/border style.`}),size:N(A(Pa),{default:`middle`,description:`Tokenized field height.`}),block:N(k(),{default:!1,description:`Take the full width of the container.`}),usage:N(A(Ma),{default:`normal`,description:`Semantic intent, tints border/label color.`}),...Ya(),prefix:N(ra([Ba(),Rs]),{attribute:`prefix`,description:`Leading adornment: a plain string, or { icon?, content? } for an icon + text.`}),suffix:N(ra([Ba(),Rs]),{attribute:`suffix`,description:`Trailing adornment: a plain string, or { icon?, content? } for an icon + text.`}),clearable:N(k(),{default:!1,description:`Show a clear button (when the value is non-empty) that resets value to "".`}),maxLength:N(Wi().check(Ki(),Sr(0)),{attribute:`maxlength`,description:`Native maxlength.`}),minLength:N(Wi().check(Ki(),Sr(0)),{attribute:`minlength`,description:`Native minlength.`}),autoComplete:N(O(),{default:`off`,attribute:`autocomplete`,description:`Native autocomplete token(s), e.g. "email" or "new-password".`})},events:{"wi-value-change":$i({name:ca(O()),value:O()}),"wi-change":$i({name:ca(O()),value:O()})},cssParts:{root:`The wrapping <div>.`,label:`The label <label>, associated with the input via for/id.`,input:`The native <input>.`,prefix:`The prefix adornment <span>.`,suffix:`The suffix adornment <span>.`,clear:`The clear <button>.`,visibility:`The password visibility toggle <button>.`,prompt:`The prompt/helper text element.`},cssVars:{"--size":{description:`Shared size custom property consumed by the field height.`,syntax:`<length>`,default:`from size token`},"--color":{description:`Field foreground/border color before usage/error/disabled overrides.`,syntax:`<color>`,default:`token`},"--border-radius":{description:`Shared border radius override.`,syntax:`<length>`,default:`shape token`}},derive(e,t){return typeof e.minLength==`number`&&typeof e.maxLength==`number`&&e.minLength>e.maxLength?(t({prop:`minLength`,received:e.minLength,expected:`integer <= maxLength (${e.maxLength})`,hint:`minLength was greater than maxLength; minLength was dropped.`}),{...e,minLength:void 0}):e}}),Bs=`.wi-prompt{max-width:100%;margin-top:var(--wi-prompt-spacing,4px);color:var(--wi-prompt-color,var(--color-text-muted,#999));font-size:var(--wi-prompt-font-size,var(--font-size-sm,12px));text-overflow:ellipsis;white-space:nowrap;line-height:1.4;display:block;overflow:hidden}:host{--wi-input-color:var(--color,var(--color-minor,#666));--wi-input-size:var(--size,var(--size-middle,var(--size-4,32px)));--wi-input-border-width:var(--border-width,var(--border-width-thin,1px));--wi-input-border-radius:var(--border-radius,var(--radius,6px));--wi-input-label-color:var(--color-text,var(--color-black,#333));--wi-input-background:var(--background-color,var(--color-background,#fff));--wi-input-adornment-background:var(--color-gray-90,#eee);--wi-input-duration:var(--duration-base,.15s);--wi-prompt-color:var(--color-text-muted,#999);vertical-align:middle;flex-direction:column;max-width:100%;display:inline-flex}:host([block]){width:100%;display:flex}:host([usage=safe]){--wi-input-color:var(--color-safe,#12a150)}:host([usage=notice]){--wi-input-color:var(--color-notice,#2f80ed)}:host([usage=caution]){--wi-input-color:var(--color-caution,#b7791f)}:host([usage=danger]){--wi-input-color:var(--color-danger,var(--color-red,#d92d20))}:host([error]){--wi-input-color:var(--color-danger,var(--color-red,#d92d20));--wi-input-label-color:var(--wi-input-color);--wi-prompt-color:var(--wi-input-color)}:host([disabled]){--wi-input-color:var(--color-disabled,#aaa);--wi-input-label-color:var(--wi-input-color)}.wi-input{flex-wrap:wrap;align-items:center;max-width:100%;display:inline-flex;position:relative}:host([block]) .wi-input{width:100%;display:flex}:host([disabled]) .wi-input,:host([readonly]) .wi-input{cursor:not-allowed}.wi-input__label{min-width:0;margin:0 var(--gap-1,8px) 0 0;color:var(--wi-input-label-color);font-size:calc(var(--wi-input-size) * .4375);line-height:var(--wi-input-size);text-overflow:ellipsis;white-space:nowrap;flex:0 auto;order:1;overflow:hidden}:host([required]) .wi-input__label:after{content:"*";margin-left:calc(var(--wi-input-size) / 8);color:var(--color-danger,#d92d20)}.wi-input__prefix,.wi-input__suffix{box-sizing:border-box;height:var(--wi-input-size);padding:0 calc(var(--wi-input-size) / 4);border:solid var(--wi-input-border-width) var(--wi-input-color);background-color:var(--wi-input-adornment-background);line-height:calc(var(--wi-input-size) - var(--wi-input-border-width) * 2);align-items:center;display:inline-flex}.wi-input__prefix{border-radius:var(--wi-input-border-radius) 0 0 var(--wi-input-border-radius);border-right:none;order:2}.wi-input__suffix{border-radius:0 var(--wi-input-border-radius) var(--wi-input-border-radius) 0;border-left:none;order:4}.wi-input__prefix-icon,.wi-input__suffix-icon{--wi-icon-size:calc(var(--wi-input-size) * .5)}:is(.wi-input__prefix-icon:has(+.wi-input__prefix-content,+.wi-input__suffix-content),.wi-input__suffix-icon:has(+.wi-input__prefix-content,+.wi-input__suffix-content)){margin-right:calc(var(--wi-input-size) / 8)}.wi-input__control{box-sizing:border-box;min-width:4em;height:var(--wi-input-size);padding:0 calc(var(--wi-input-size) / 4);border:solid var(--wi-input-border-width) var(--wi-input-color);border-radius:var(--wi-input-border-radius);color:var(--wi-input-label-color);font:inherit;font-size:calc(var(--wi-input-size) * .4375);line-height:calc(var(--wi-input-size) - var(--wi-input-border-width) * 2);background-color:var(--wi-input-background);outline:none;flex:auto;order:3}.wi-input__control:hover,.wi-input__control:focus{--wi-input-color:var(--color-major,#335cff)}.wi-input__control::placeholder{color:var(--color-text-muted,#999)}.wi-input__control:read-only{cursor:not-allowed}.wi-input__control:read-only:hover,.wi-input__control:read-only:focus{--wi-input-color:var(--color,var(--color-minor,#666))}.wi-input__control:disabled{opacity:.5}.wi-input__control:has(~.wi-input__prefix){border-left:none;border-top-left-radius:0;border-bottom-left-radius:0}.wi-input__control:has(~.wi-input__suffix){border-right:none;border-top-right-radius:0;border-bottom-right-radius:0}.wi-input__clear,.wi-input__visibility{box-sizing:border-box;width:calc(var(--wi-input-size) * .667);height:var(--wi-input-size);margin-left:calc(var(--wi-input-size) * -.667);color:var(--wi-input-color);cursor:pointer;--wi-icon-size:calc(var(--wi-input-size) * .5);background:0 0;border:none;order:5;justify-content:center;align-items:center;padding:0;display:inline-flex}.wi-input__clear:hover,.wi-input__visibility:hover{color:var(--color-major,#335cff)}.wi-input__visibility{order:6}.wi-input__clear:has(~.wi-input__visibility){margin-left:calc(var(--wi-input-size) * -1.333)}.wi-input:has(.wi-input__clear,.wi-input__visibility) .wi-input__control{padding-right:calc(var(--wi-input-size) * .667)}.wi-input:has(.wi-input__clear):has(.wi-input__visibility) .wi-input__control{padding-right:calc(var(--wi-input-size) * 1.333)}:host([prompt-level=safe]){--wi-prompt-color:var(--color-safe,#12a150)}:host([prompt-level=notice]){--wi-prompt-color:var(--color-notice,#2f80ed)}:host([prompt-level=caution]){--wi-prompt-color:var(--color-caution,#b7791f)}:host([prompt-level=danger]){--wi-prompt-color:var(--color-danger,var(--color-red,#d92d20))}:host([shape=rectangle]),:host([shape=line]){--wi-input-border-radius:0}:host([shape=line]) .wi-input__control{border-color:transparent transparent var(--wi-input-color) transparent;border-radius:0}:host([shape=line]) .wi-input__prefix,:host([shape=line]) .wi-input__suffix{border-color:transparent transparent var(--wi-input-color) transparent}:host([label-inside]) .wi-input__control{padding:0 calc(var(--wi-input-size) / 3.2)}:host([label-inside]) .wi-input__control::placeholder{opacity:0;transition:opacity var(--wi-input-duration)}:host([label-inside]) .wi-input__control:focus::placeholder{opacity:1}:host([label-inside]) .wi-input__label{top:calc(var(--wi-input-size) / 8);left:calc(var(--wi-input-size) / 4);padding:0 calc(var(--wi-input-size) / 8);background-color:var(--wi-input-background);font-size:calc(var(--wi-input-size) * .4375);line-height:calc(var(--wi-input-size) * .75);pointer-events:none;transition:top var(--wi-input-duration), transform var(--wi-input-duration), font-size var(--wi-input-duration), color var(--wi-input-duration);margin:0;position:absolute;overflow:visible}:host([label-inside]) .wi-input__control:focus+.wi-input__label,:host([label-inside]) .wi-input__control:not(:placeholder-shown)+.wi-input__label{font-size:calc(var(--wi-input-size) * .3);top:0;transform:translateY(-50%)}:host([label-inside]) .wi-input__control:focus+.wi-input__label{color:var(--wi-input-color)}:host([label-inside][shape=line]) .wi-input__label{left:0}`,Vs=0,Hs=class extends Aa(zs){constructor(...e){super(...e),this.showPassword=!1,this.instanceId=++Vs,this.inputId=`wi-input-control-${this.instanceId}`,this.promptId=`wi-input-prompt-${this.instanceId}`}static{this.styles=g`
    ${h(Bs)}
  `}render(){let e=this.props,t=e.type===`password`,n=t&&this.showPassword?`text`:e.type,r=e.clearable&&e.value!==``,i=e.placeholder||(e.labelInside?` `:void 0);return y`
      <div
        class=${io({"wi-input":!0,"wi-input--label-inside":e.labelInside})}
        part="root">
        <input
          id=${this.inputId}
          class="wi-input__control"
          part="input"
          type=${n}
          name=${j(e.name)}
          .value=${e.value}
          placeholder=${j(i)}
          ?required=${e.required}
          ?readonly=${e.readOnly}
          ?disabled=${e.disabled}
          maxlength=${j(e.maxLength)}
          minlength=${j(e.minLength)}
          autocomplete=${j(e.autoComplete||void 0)}
          aria-invalid=${j(e.error?`true`:void 0)}
          aria-describedby=${j(e.prompt?this.promptId:void 0)}
          @input=${this.handleInput}
          @change=${this.handleChange} />
        ${e.label?y`<label
              for=${this.inputId}
              class="wi-input__label"
              part="label"
              >${e.label}</label
            >`:null}
        ${this.renderAdornment(`prefix`,e.prefix)}
        ${this.renderAdornment(`suffix`,e.suffix)}
        ${r?this.renderClear():null}
        ${t?this.renderVisibilityToggle():null}
      </div>
      ${Xa(e,this.promptId)}
    `}renderAdornment(e,t){if(!t)return null;let n=typeof t==`string`?t:t.content,r=typeof t==`object`?t.icon:void 0;return!n&&!r?null:y`<span
      class="wi-input__${e}"
      part=${e}>
      ${r?y`<wi-icon
            class="wi-input__${e}-icon"
            .icon=${r}
            .decorative=${!0}
            .size=${`inherit`}></wi-icon>`:null}
      ${n?y`<span class="wi-input__${e}-content">${n}</span>`:null}
    </span>`}renderClear(){return y`<button
      type="button"
      class="wi-input__clear"
      part="clear"
      aria-label="Clear value"
      @click=${this.handleClear}>
      <wi-icon
        icon="e5cd"
        .decorative=${!0}
        .size=${`inherit`}></wi-icon>
    </button>`}renderVisibilityToggle(){return y`<button
      type="button"
      class="wi-input__visibility"
      part="visibility"
      aria-label=${this.showPassword?`Hide password`:`Show password`}
      aria-pressed=${this.showPassword?`true`:`false`}
      @click=${this.toggleVisibility}>
      <wi-icon
        icon=${this.showPassword?`e8f4`:`e8f5`}
        .decorative=${!0}
        .size=${`inherit`}></wi-icon>
    </button>`}handleInput(e){let t=e.target;this.value=t.value,this.emit(`wi-value-change`,{name:this.props.name,value:t.value})}handleChange(e){let t=e.target;this.value=t.value,this.emit(`wi-change`,{name:this.props.name,value:t.value})}handleClear(){this.value=``,this.emit(`wi-value-change`,{name:this.props.name,value:``}),this.emit(`wi-change`,{name:this.props.name,value:``}),this.renderRoot.querySelector(`.wi-input__control`)?.focus()}toggleVisibility(){this.showPassword=!this.showPassword}};T([w(),P(`design:type`,Object)],Hs.prototype,`showPassword`,void 0),Hs=T([S(`wi-input`)],Hs);var Us=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Us=T([S(`wi-key-value`)],Us);var Ws=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Ws=T([S(`wi-list`)],Ws);var Gs=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Gs=T([S(`wi-modal`)],Gs);var Ks=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Ks=T([S(`wi-notification`)],Ks);var qs=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};qs=T([S(`wi-pagination`)],qs);var Js=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Js=T([S(`wi-panel`)],Js);var Ys=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};Ys=T([S(`wi-paragraph`)],Ys);var Xs={type:`object`,additionalProperties:!1,properties:{name:{type:`string`},label:{anyOf:[{type:`string`},{type:`number`}]},value:{anyOf:[{type:`string`},{type:`number`},{type:`boolean`}]},checked:{type:`boolean`,default:L.checked},required:{type:`boolean`,default:L.required},readOnly:{type:`boolean`,default:L.readOnly},disabled:{type:`boolean`,default:L.disabled},size:{enum:Ao.size,default:L.size},usage:{enum:Ao.usage,default:L.usage},icon:{anyOf:[{type:`string`},Ls]},iconPosition:{enum:Ao.iconPosition,default:L.iconPosition},iconOnly:{type:`boolean`,default:L.iconOnly}}},z={required:!1,readOnly:!1,disabled:!1,inline:!1,gap:`2`,direction:`row`,justify:`start`,wrap:`wrap`,items:[],itemsProps:{},button:!1,whole:!1,error:!1};function Zs(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Qs(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function $s(e,t){if(typeof e==`boolean`)return e;if(typeof e==`string`){if(e===`true`)return!0;if(e===`false`)return!1}return t}function ec(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function tc(e){if(typeof e==`string`||typeof e==`number`||typeof e==`boolean`)return e}function nc(e,t){t.warn!==!1&&console.warn(`[wi-radio-group] ${e}`)}function rc(e,t){if(e===void 0)return[];if(!Array.isArray(e))return nc(`Radio group items must be an array.`,t),[];let n=new Set,r=[];return e.forEach((e,i)=>{if(!Zs(e)){nc(`items[${i}] must be an object.`,t);return}let a={id:ec(e.id),...zo(e,t)};a.value!==void 0&&(n.has(a.value)&&nc(`Duplicate radio item value "${String(a.value)}".`,t),n.add(a.value)),r.push(a)}),r}function ic(e,t={}){let n=Zs(e)?e:{},r=n.button,i=typeof r==`boolean`?r:Zs(r)?{shape:Qs(r.shape,$a.shape,`rounded`),size:Qs(r.size,$a.size,`middle`)}:z.button;return{label:ec(n.label),name:ec(n.name),value:tc(n.value),required:$s(n.required,z.required),readOnly:$s(n.readOnly,z.readOnly),disabled:$s(n.disabled,z.disabled),inline:$s(n.inline,z.inline),gap:Qs(n.gap,F.gap,z.gap),direction:Qs(n.direction,F.direction,z.direction),justify:Qs(n.justify,F.justify,z.justify),wrap:Qs(n.wrap,F.wrap,z.wrap),items:rc(n.items,t),itemsProps:Zs(n.itemsProps)?zo(n.itemsProps,t):z.itemsProps,button:i,whole:$s(n.whole,z.whole),error:$s(n.error,z.error),prompt:ec(n.prompt)}}ko.properties.label,ko.properties.required,z.readOnly,z.disabled,ko.properties.inline,ko.properties.gap,ko.properties.direction,ko.properties.justify,ko.properties.wrap,{...Xs},{...Xs.properties},z.items,{...Xs},z.itemsProps,z.button,z.whole,z.error;var ac=`:host{vertical-align:middle;flex-direction:column;max-width:100%;display:flex}:host([inline]){display:inline-flex}.wi-radio-group{max-width:100%}.wi-radio-group--error{--wi-radio-toggle-color:var(--color-danger,var(--color-red,#d92d20));--wi-group-label-color:var(--color-danger,var(--color-red,#d92d20))}.wi-radio-group--disabled,.wi-radio-group--readonly{cursor:not-allowed}.wi-radio-group--button::part(inner){align-items:center}.wi-radio-group--whole::part(inner){gap:0}.wi-radio-group--whole wi-button{--border-radius:0}.wi-radio-group--whole wi-button:first-of-type{--border-radius:var(--border-radius-base,4px) 0 0 var(--border-radius-base,4px)}.wi-radio-group--whole wi-button:last-of-type{--border-radius:0 var(--border-radius-base,4px) var(--border-radius-base,4px) 0}.wi-radio-group__prompt{max-width:100%;color:var(--color-danger,var(--color-red,#d92d20));font-size:var(--font-size-sm,12px);text-overflow:ellipsis;white-space:nowrap;margin-top:4px;overflow:hidden}`,oc=0,B=class extends x{constructor(...e){super(...e),this.required=z.required,this.readOnly=z.readOnly,this.disabled=z.disabled,this.inline=z.inline,this.gap=z.gap,this.direction=z.direction,this.justify=z.justify,this.wrap=z.wrap,this.items=[],this.itemsProps={},this.button=z.button,this.whole=z.whole,this.error=z.error,this.generatedName=`wi-radio-group-${++oc}`}static{this.styles=g`
    ${h(ac)}
  `}render(){let e=ic({label:this.label,name:this.name,value:this.value,required:this.required,readOnly:this.readOnly,disabled:this.disabled,inline:this.inline,gap:this.gap,direction:this.direction,justify:this.justify,wrap:this.wrap,items:this.items,itemsProps:this.itemsProps,button:this.button,whole:this.whole,error:this.error,prompt:this.prompt},{warn:!1}),t=e.name??this.generatedName;return y`
      <wi-group
        class=${io({"wi-radio-group":!0,"wi-radio-group--button":!!e.button,"wi-radio-group--whole":e.whole||e.gap===`0`,"wi-radio-group--error":e.error,"wi-radio-group--disabled":e.disabled,"wi-radio-group--readonly":e.readOnly})}
        .label=${e.label}
        .required=${e.required}
        .inline=${e.inline}
        .gap=${e.gap}
        .direction=${e.direction}
        .justify=${e.justify}
        .wrap=${e.wrap}
        role="radiogroup"
        aria-label=${j(e.label)}
        aria-required=${j(e.required?`true`:void 0)}
      >
        <slot>${e.items.map((n,r)=>this.renderItem(n,r,t,e))}</slot>
      </wi-group>
      ${e.prompt?y`<div part="prompt" class="wi-radio-group__prompt">${e.prompt}</div>`:null}
    `}renderItem(e,t,n,r){let i={...r.itemsProps,...e,name:n,readOnly:r.readOnly||r.itemsProps.readOnly||e.readOnly,disabled:r.disabled||r.itemsProps.disabled||e.disabled},a=i.value??i.label??t,o=r.value===void 0?i.checked:r.value===a;if(r.button){let n=typeof r.button==`object`?r.button:{};return y`<wi-button
        part="button"
        data-index=${t}
        data-id=${e.id??`radio-${t}`}
        .label=${String(i.label??a)}
        .value=${String(a)}
        .type=${o?`major`:`minor`}
        .shape=${n.shape??`rounded`}
        .size=${n.size??i.size??`middle`}
        .usage=${i.usage??`normal`}
        .icon=${i.icon}
        .iconOnly=${i.iconOnly}
        .iconPosition=${i.iconPosition}
        .disabled=${i.disabled||i.readOnly}
        @wi-button-click=${()=>this.selectValue(a,i.label)}
      ></wi-button>`}return y`<wi-radio
      part="radio"
      data-index=${t}
      data-id=${e.id??`radio-${t}`}
      .name=${n}
      .label=${i.label}
      .value=${a}
      .checked=${!!o}
      .required=${i.required}
      .readOnly=${i.readOnly}
      .disabled=${i.disabled}
      .size=${i.size}
      .usage=${i.usage}
      .icon=${i.icon}
      .iconPosition=${i.iconPosition}
      .iconOnly=${i.iconOnly}
      @wi-value-change=${e=>{e.stopPropagation(),this.selectValue(a,i.label)}}
    ></wi-radio>`}selectValue(e,t){this.disabled||this.readOnly||(this.value=e,this.dispatchEvent(new CustomEvent(`wi-value-change`,{bubbles:!0,composed:!0,detail:{name:this.name??this.generatedName,value:e,label:t}})))}};T([C({type:String}),P(`design:type`,String)],B.prototype,`label`,void 0),T([C({type:String}),P(`design:type`,String)],B.prototype,`name`,void 0),T([C({attribute:!1}),P(`design:type`,Object)],B.prototype,`value`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],B.prototype,`required`,void 0),T([C({type:Boolean,reflect:!0,attribute:`readonly`}),P(`design:type`,Boolean)],B.prototype,`readOnly`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],B.prototype,`disabled`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],B.prototype,`inline`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],B.prototype,`gap`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],B.prototype,`direction`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],B.prototype,`justify`,void 0),T([C({type:String,reflect:!0}),P(`design:type`,typeof NonNullable>`u`?Object:NonNullable)],B.prototype,`wrap`,void 0),T([C({attribute:!1}),P(`design:type`,Array)],B.prototype,`items`,void 0),T([C({attribute:!1}),P(`design:type`,typeof Partial>`u`?Object:Partial)],B.prototype,`itemsProps`,void 0),T([C({attribute:!1}),P(`design:type`,Object)],B.prototype,`button`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],B.prototype,`whole`,void 0),T([C({type:Boolean,reflect:!0}),P(`design:type`,Boolean)],B.prototype,`error`,void 0),T([C({type:String}),P(`design:type`,String)],B.prototype,`prompt`,void 0),T([w(),P(`design:type`,Object)],B.prototype,`generatedName`,void 0),B=T([S(`wi-radio-group`)],B);var sc=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};sc=T([S(`wi-router`)],sc);var cc=Pa,lc=[`start`,`end`],uc=ra([k(),O(),Wi()]),dc=ea({label:ca(ra([O(),Wi()])),icon:ca(ra([Ba(),Wa])),value:ca(uc)}),fc=Ja(`wi-switch`,{description:'A binary toggle backed by a native checkbox with role="switch". Use it for on/off settings that take effect immediately (boolean mode), or for a choice between exactly two labeled options via `options` (two-option mode). Do not use for three or more choices; use wi-radio-group instead. Do not use for "agree" style form confirmation with submission; use wi-checkbox instead.',props:{label:N(ra([Ba(),Wi()]),{description:`Text label rendered beside the track (accessible name of the switch). Default slot content overrides it.`}),labelPosition:N(A(lc),{default:`start`,description:`Render the label before (start) or after (end) the track.`}),name:N(Ba(),{description:`Name of the hidden native input; also sent in the wi-value-change detail.`}),value:N(uc,{description:`Current value. Boolean mode: truthiness decides the on state; the strings "" and "false" mean off (HTML attribute convention). Two-option mode: the value of the selected option; a value matching neither option shows the off state. Updated by the element when the user toggles it.`}),options:N(aa([dc,dc]),{description:'Exactly two options [off, on]: { label?, icon?, value? }. Presence enables two-option mode; the emitted value per option is `value ?? label` (falls back to false/true). icon is a Material Symbols code point (e.g. "e88a") or a wi-icon props object.'}),size:N(A(cc),{default:`middle`,description:`Tokenized track height; the track is twice as wide.`}),usage:N(A(Ma),{default:`normal`,description:`Semantic intent of the on state. Use danger only for risky toggles.`}),required:N(k(),{default:!1,description:`Mark the native input as required and add an asterisk to the label.`}),readOnly:N(k(),{default:!1,attribute:`readonly`,description:`Block value changes but keep the switch focusable and readable (aria-readonly). Prefer over disabled when the current state should stay visible.`}),disabled:N(k(),{default:!1,description:`Disable interaction and gray the switch out.`}),...Ya()},events:{"wi-value-change":$i({name:ca(O()),value:uc})},slots:{default:`Label content. When present, overrides the label prop.`},cssParts:{switch:`The <label> wrapping the input, track and label.`,input:`The native checkbox input carrying role="switch".`,track:`The sliding track holding the thumb and the option faces.`,thumb:`The moving knob inside the track.`,label:`The label text wrapper.`,prompt:`The prompt message below the switch.`},cssVars:{"--wi-switch-size":{description:`Track height (width is twice this value).`,syntax:`<length>`,default:`size token`},"--wi-switch-color":{description:`Track color in the on state.`,syntax:`<color>`,default:`usage token`},"--wi-switch-toggle-color":{description:`Track color in the off state.`,syntax:`<color>`,default:`--color-minor`},"--wi-switch-thumb-color":{description:`Thumb (knob) color.`,syntax:`<color>`,default:`--color-whitest`},"--wi-switch-label-color":{description:`Label text color.`,syntax:`<color>`,default:`--color-black`},"--wi-switch-prompt-color":{description:`Prompt message color.`,syntax:`<color>`,default:`--color-minor; danger when error`}},derive(e,t){if(e.options&&e.value!==void 0){let[n,r]=e.options,i=n.value??n.label??!1,a=r.value??r.label??!0;e.value!==i&&e.value!==a&&t({prop:`value`,received:e.value,expected:`${JSON.stringify(i)} | ${JSON.stringify(a)} (the option values)`,hint:`Value matches neither option; the switch shows the off state.`})}return e}}),pc=`.wi-prompt{max-width:100%;margin-top:var(--wi-prompt-spacing,4px);color:var(--wi-prompt-color,var(--color-text-muted,#999));font-size:var(--wi-prompt-font-size,var(--font-size-sm,12px));text-overflow:ellipsis;white-space:nowrap;line-height:1.4;display:block;overflow:hidden}:host{--wi-prompt-color:var(--wi-switch-prompt-color);--wi-switch-size:var(--size,var(--size-middle,var(--size-4,32px)));--wi-switch-thumb-size:calc(var(--wi-switch-size) * .75);--wi-switch-thumb-margin:calc(var(--wi-switch-size) / 8);--wi-switch-color:var(--color,var(--color-major,#6b3ea7));--wi-switch-color-hover:var(--color-hover,color-mix(in oklch, var(--wi-switch-color) 80%, var(--color-blackest,#000)));--wi-switch-toggle-color:var(--toggle-color,var(--color-minor,#778ca3));--wi-switch-toggle-color-hover:var(--toggle-color-hover,color-mix(in oklch, var(--wi-switch-toggle-color) 80%, var(--color-blackest,#000)));--wi-switch-thumb-color:var(--thumb-color,var(--color-whitest,#fff));--wi-switch-label-color:var(--color-text,var(--color-black,#333));--wi-switch-option-color:var(--option-color,var(--color-whitest,#fff));--wi-switch-prompt-color:var(--prompt-color,var(--color-minor,#778ca3));--wi-switch-icon-size:calc(var(--wi-switch-size) * .667);--wi-switch-icon-weight:200;--wi-switch-shadow-color:color-mix(in srgb, var(--color-blackest,#000) 10%, transparent);--wi-switch-duration:var(--duration-base,.25s);vertical-align:middle;flex-direction:column;align-items:flex-start;max-width:100%;display:inline-flex}:host([usage=safe]){--wi-switch-color:var(--color-safe,#12a150)}:host([usage=notice]){--wi-switch-color:var(--color-notice,#2f80ed)}:host([usage=caution]){--wi-switch-color:var(--color-caution,#b7791f)}:host([usage=danger]){--wi-switch-color:var(--color-danger,var(--color-red,#d92d20))}:host([error]){--wi-switch-color:var(--color-danger,var(--color-red,#d92d20));--wi-switch-label-color:var(--color-danger,var(--color-red,#d92d20));--wi-switch-prompt-color:var(--color-danger,var(--color-red,#d92d20))}:host([prompt-level=safe]){--wi-switch-prompt-color:var(--color-safe,#12a150)}:host([prompt-level=notice]){--wi-switch-prompt-color:var(--color-notice,#2f80ed)}:host([prompt-level=caution]){--wi-switch-prompt-color:var(--color-caution,#b7791f)}:host([prompt-level=danger]){--wi-switch-prompt-color:var(--color-danger,var(--color-red,#d92d20))}:host([disabled]){--wi-switch-color:var(--color-disabled,#aaa);--wi-switch-toggle-color:var(--color-disabled,#aaa);--wi-switch-label-color:var(--color-disabled,#aaa);--wi-switch-prompt-color:var(--color-disabled,#aaa)}.wi-switch{max-width:100%;color:var(--wi-switch-label-color);font-size:calc(var(--wi-switch-size) * .4375);white-space:nowrap;cursor:pointer;align-items:center;display:inline-flex;position:relative}:host([disabled]) .wi-switch,:host([readonly]) .wi-switch{cursor:not-allowed}.wi-switch__input{opacity:0;margin:0;position:absolute;top:0;left:0}.wi-switch__track{--wi-switch-track-color:var(--wi-switch-toggle-color);min-width:calc(var(--wi-switch-size) * 2);height:var(--wi-switch-size);border-radius:var(--border-radius-pill,999px);background-color:var(--wi-switch-track-color);box-shadow:inset 2px 2px 2px var(--wi-switch-shadow-color);transition:background-color var(--wi-switch-duration);flex:none;order:2;display:grid;position:relative;overflow:hidden}.wi-switch--checked .wi-switch__track{--wi-switch-track-color:var(--wi-switch-color)}:host(:not([disabled]):not([readonly])) .wi-switch:hover .wi-switch__track,:host(:not([disabled]):not([readonly])) .wi-switch:focus-within .wi-switch__track{--wi-switch-track-color:var(--wi-switch-toggle-color-hover)}:host(:not([disabled]):not([readonly])) .wi-switch--checked:hover .wi-switch__track,:host(:not([disabled]):not([readonly])) .wi-switch--checked:focus-within .wi-switch__track{--wi-switch-track-color:var(--wi-switch-color-hover)}.wi-switch__input:focus-visible~.wi-switch__track{outline:solid var(--border-width-heavy,3px) color-mix(in srgb, var(--wi-switch-track-color) 24%, transparent)}.wi-switch__thumb{z-index:2;top:var(--wi-switch-thumb-margin);left:var(--wi-switch-thumb-margin);width:var(--wi-switch-thumb-size);height:var(--wi-switch-thumb-size);border-radius:var(--border-radius-pill,999px);background-color:var(--wi-switch-thumb-color);box-shadow:2px 2px 2px var(--wi-switch-shadow-color);transition:left var(--wi-switch-duration);pointer-events:none;position:absolute}.wi-switch--checked .wi-switch__thumb{left:calc(100% - var(--wi-switch-thumb-size) - var(--wi-switch-thumb-margin))}.wi-switch__option{justify-content:center;align-items:center;gap:calc(var(--wi-switch-size) / 8);box-sizing:border-box;min-width:calc(var(--wi-switch-size) * 2);height:var(--wi-switch-size);color:var(--wi-switch-option-color);font-size:calc(var(--wi-switch-size) * .4375);white-space:nowrap;transition:transform var(--wi-switch-duration);pointer-events:none;grid-area:1/1;display:flex}.wi-switch__option--off{padding:0 calc(var(--wi-switch-thumb-margin) * 2) 0 calc(var(--wi-switch-thumb-size) + var(--wi-switch-thumb-margin) * 2);transform:translate(0)}.wi-switch__option--on{padding:0 calc(var(--wi-switch-thumb-size) + var(--wi-switch-thumb-margin) * 2) 0 calc(var(--wi-switch-thumb-margin) * 2);transform:translate(100%)}.wi-switch--checked .wi-switch__option--off{transform:translate(-100%)}.wi-switch--checked .wi-switch__option--on{transform:translate(0)}.wi-switch__option-icon{--wi-icon-size:var(--wi-switch-icon-size);--wi-icon-weight:var(--wi-switch-icon-weight)}.wi-switch__label{max-width:100%;margin:0 var(--gap-1,8px) 0 0;color:var(--wi-switch-label-color);line-height:var(--wi-switch-size);text-overflow:ellipsis;order:1;overflow:hidden}.wi-switch__label--empty{display:none}:host([label-position=end]) .wi-switch__track{order:1}:host([label-position=end]) .wi-switch__label{margin:0 0 0 var(--gap-2,16px);order:2}:host([required]) .wi-switch__label:after{content:"*";margin-left:calc(var(--wi-switch-size) / 16);color:var(--color-danger,var(--color-red,#d92d20))}`;function mc(e){return typeof e==`string`?e!==`false`&&e!==``:!!e}var hc=0,gc=class extends Aa(fc){constructor(...e){super(...e),this.hasSlotContent=!1,this.promptId=`wi-switch-prompt-${++hc}`}static{this.styles=g`
    ${h(pc)}
  `}handleSlotChange(e){let t=e.target.assignedNodes({flatten:!0});this.hasSlotContent=t.some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&e.textContent?.trim()!==``),this.requestUpdate()}optionValues(e){if(!e.options)return;let[t,n]=e.options;return{off:t.value??t.label??!1,on:n.value??n.label??!0}}isChecked(e){let t=this.optionValues(e);return t?e.value===t.on:mc(e.value)}render(){let e=this.props,t=this.isChecked(e),n=e.label!==void 0||this.hasSlotContent,r=io({"wi-switch":!0,"wi-switch--checked":t}),i=io({"wi-switch__label":!0,"wi-switch__label--empty":!n});return y`
      <label class=${r} part="switch">
        <input
          part="input"
          class="wi-switch__input"
          type="checkbox"
          role="switch"
          name=${j(e.name)}
          value=${String(e.value??``)}
          .checked=${t}
          ?required=${e.required}
          ?disabled=${e.disabled}
          aria-checked=${t?`true`:`false`}
          aria-readonly=${j(e.readOnly?`true`:void 0)}
          aria-invalid=${j(e.error?`true`:void 0)}
          aria-describedby=${j(e.prompt?this.promptId:void 0)}
          @click=${this.handleClick}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown} />
        <span
          part="track"
          class="wi-switch__track"
          aria-hidden="true">
          <span part="thumb" class="wi-switch__thumb"></span>
          ${this.renderTrackFaces(e.options)}
        </span>
        <span part="label" class=${i}>
          <slot @slotchange=${this.handleSlotChange}>${e.label??``}</slot>
        </span>
      </label>
      ${Xa(e,this.promptId)}
    `}renderTrackFaces(e){if(!e)return null;let[t,n]=e;return y`
      <span class="wi-switch__option wi-switch__option--on">
        ${this.renderOptionContent(n)}
      </span>
      <span class="wi-switch__option wi-switch__option--off">
        ${this.renderOptionContent(t)}
      </span>
    `}renderOptionContent(e){let t=e.label??(typeof e.value==`string`||typeof e.value==`number`?e.value:void 0);return y`${this.renderOptionIcon(e.icon)}${t!==void 0&&t!==``?y`<span class="wi-switch__option-label">${String(t)}</span>`:null}`}renderOptionIcon(e){if(!e)return null;let t=typeof e==`object`?e:{icon:e};return y`<wi-icon
      class="wi-switch__option-icon"
      .icon=${(typeof t.icon==`string`?t.icon:void 0)??`e88a`}
      .decorative=${!0}
      .size=${t.size??`inherit`}
      .weight=${t.weight??`200`}></wi-icon>`}handleClick(e){let t=this.props;(t.disabled||t.readOnly)&&(e.preventDefault(),e.stopPropagation())}handleChange(e){let t=e.currentTarget,n=this.props;n.disabled||n.readOnly?t.checked=this.isChecked(n):this.commit(t.checked)}handleKeydown(e){if(e.key!==`Enter`)return;let t=this.props;if(t.disabled||t.readOnly){e.preventDefault();return}e.preventDefault();let n=e.currentTarget;n.checked=!n.checked,this.commit(n.checked)}commit(e){let t=this.props,n=this.optionValues(t),r=n?e?n.on:n.off:e;this.value=r,this.emit(`wi-value-change`,{name:t.name,value:r})}};gc=T([S(`wi-switch`)],gc);var _c=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};_c=T([S(`wi-table`)],_c);var vc=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};vc=T([S(`wi-tabs`)],vc);var yc=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};yc=T([S(`wi-tag`)],yc);var bc=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};bc=T([S(`wi-tag-group`)],bc);var xc=class extends x{static{this.styles=g`
    :host {
      display: inline-block;
    }
  `}render(){return y``}};xc=T([S(`wi-textarea`)],xc);var Sc={surfaces:{"account-settings":{type:`wi-flex`,props:{direction:`column`,gap:`3`,align:`stretch`,block:!0},children:[{type:`wi-input`,props:{label:`Display name`,type:`text`,name:`displayName`,value:`Jane Doe`,placeholder:`How your name appears to others`,autoComplete:`name`,block:!0}},{type:`wi-input`,props:{label:`Email`,type:`email`,name:`email`,value:`jane@example.com`,required:!0,autoComplete:`email`,prompt:`We send account receipts to this address.`,block:!0}},{type:`wi-input`,props:{label:`Password`,type:`password`,name:`password`,placeholder:`New password`,autoComplete:`new-password`,prompt:`Leave blank to keep your current password.`,block:!0}},{type:`wi-switch`,props:{label:`Email notifications`,name:`emailNotifications`,value:!0}},{type:`wi-checkbox-group`,props:{label:`Interests`,name:`interests`,direction:`column`,gap:`1`,selectAll:!0,selectAllLabel:`Select all`,prompt:`Choose the topics you want to hear about.`,options:[{label:`Design`,value:`design`},{label:`Engineering`,value:`engineering`},{label:`Marketing`,value:`marketing`},{label:`Sales`,value:`sales`}]}},{type:`wi-flex`,props:{direction:`row`,gap:`2`,justify:`end`,align:`center`,block:!0},children:[{type:`wi-button`,props:{label:`Cancel`,type:`minor`,value:`cancel`}},{type:`wi-button`,props:{label:`Save`,type:`major`,usage:`safe`,value:`save`}}]}]},"editor-toolbar":{type:`wi-flex`,props:{direction:`row`,gap:`2`,align:`center`,justify:`space-between`,block:!0},children:[{type:`wi-flex`,props:{direction:`row`,gap:`1`,align:`center`,inline:!0},children:[{type:`wi-button`,props:{label:`Undo`,icon:`e166`,type:`minor`,size:`small`,value:`undo`}},{type:`wi-button`,props:{label:`Redo`,icon:`e15a`,type:`minor`,size:`small`,value:`redo`}},{type:`wi-divider`,props:{direction:`vertical`,spacing:`0`}},{type:`wi-button`,props:{label:`Bold`,icon:`e238`,iconOnly:!0,type:`minor`,size:`small`,value:`bold`}},{type:`wi-button`,props:{label:`Italic`,icon:`e23f`,iconOnly:!0,type:`minor`,size:`small`,value:`italic`}}]},{type:`wi-flex`,props:{direction:`row`,gap:`1`,align:`center`,justify:`end`,inline:!0},children:[{type:`wi-button`,props:{label:`Delete`,icon:`e872`,type:`minor`,size:`small`,usage:`danger`,value:`delete`}}]}]},newsletter:{type:`wi-flex`,props:{direction:`row`,gap:`2`,align:`end`,wrap:`wrap`,inline:!0},children:[{type:`wi-input`,props:{label:`Email`,type:`email`,name:`newsletterEmail`,value:`jane.doe@`,placeholder:`you@example.com`,autoComplete:`email`,clearable:!0,error:!0,prompt:`Enter a valid email address`,promptLevel:`danger`}},{type:`wi-checkbox`,props:{label:`I agree to the terms`,name:`terms`,required:!0}},{type:`wi-button`,props:{label:`Subscribe`,type:`major`,usage:`safe`,value:`subscribe`}}]}},friction:[`Missing components that the catalog itself refers to: wi-flex says 'Do not use for form field groups with labels and accessibility requirements; use wi-group instead' and 'use wi-grid instead', but neither wi-group nor wi-form nor wi-grid is in the catalog, so account-settings had to be a bare wi-flex column and I had to guess that per-field label/required/prompt grouping is self-contained inside wi-input.`,`No select / multi-select / dropdown component anywhere in the catalog. For 'Interests multi-select' I substituted wi-checkbox-group with selectAll:true, which is a checkbox list, not a select; I expected something like wi-select with mode='multiple', searchable, collapsed into one field.`,`wi-checkbox-group.selectAll semantics are underspecified: unclear whether the select-all checkbox renders as a leading option row inside the same flex direction (it would look like a fifth interest), whether it auto-shows indeterminate on partial selection (wi-checkbox has an indeterminate prop but nothing wires it to selectAll), and whether selectAll respects the group value=[] initial state.`,`Button intent vocabulary does not match the requested wording. wi-button.type is text|minor|major|reset|button|submit and usage is normal|safe|notice|caution|danger|muted, so 'secondary' had to be guessed as type:'minor', 'primary' as type:'major', and 'constructive' as usage:'safe' (there is no 'success'/'constructive'/'primary'/'secondary' token, and it is not documented whether major+safe or major alone is the constructive look).`,`wi-switch has no 'checked' prop while wi-checkbox does: 'switch on' can only be expressed as value:true, and the value type union (boolean|string|number) with the note that '' and 'false' mean off makes it easy to get wrong; also unclear whether value:true is treated as an initial state or a controlled prop that must be re-synced from wi-value-change.`,`Icons are required as raw Material Symbols code points (schema example 'e88a') and the catalog contains no name-to-codepoint table, so for Undo/Redo/Bold/Italic/Delete I had to supply e166/e15a/e238/e23f/e872 from memory with no way to verify; passing a symbolic name like 'format_bold' is presumably invalid.`,`No icon/color state story for the toolbar as a whole: wi-button has no toggle/pressed semantics (state enum is default|inactive|active|running|disabled|error) so Bold/Italic behave as momentary buttons rather than sticky formatting toggles, and I guessed state:'default' plus size:'small' (the enum adds undocumented micro/macro/mini tiers that may be the intended toolbar sizes).`,`No spacer, grow, or per-child alignment mechanism on wi-flex (no alignSelf/flex/'push'/'spacer' child prop), so 'Delete at the far right' cannot be expressed as one flat row; I worked around it by nesting two inline wi-flex containers under justify:'space-between'.`,`wi-divider vertical is documented as working 'inline inside a flex row' but has no height/thickness/size prop, only a margin spacing token 0-4 — how it stretches to the toolbar button height, and whether spacing:'0' is needed to avoid double gaps next to gap:'1', is guesswork.`,`There is no wi-text/wi-typography/wi-link component, so (a) 'I agree to the terms' cannot link to the terms page — wi-checkbox.label is a plain string with no slot/HTML support, and (b) the account-settings form cannot have a heading or section titles; only 'text' props on controls were available.`,`wi-checkbox lacks error/prompt/promptLevel props that wi-input, wi-switch and wi-checkbox-group all have, so a required 'I agree to the terms' checkbox cannot render its own validation message; the only apparent escape hatches are usage:'danger' on the box itself or wrapping it in a group.`,`Form semantics are unresolvable: wi-input's own doc states 'wi-input is not form-associated, so its value is never submitted by an enclosing <form>', yet wi-button.type offers 'submit'/'reset'; there is no wi-form, no submit/validation event and no aggregate error state, so Save/Subscribe were rendered as type:'major' buttons with guessed value:'save'/'subscribe' instead of real submit buttons.`,`Layout parity across one form is ambiguous: wi-input has 'block' but wi-checkbox-group and wi-switch do not, and wi-checkbox-group has label/inline/gap/direction/justify/wrap but no block/width prop — I guessed the group would stretch to match block:true inputs inside the column flex (align:'stretch').`,`Password field affordances are underdocumented: the description promises a visibility toggle but there is no prop to enable/disable or label it, no autocomplete strength guidance, and no min-length/strength prompt support beyond the free-text 'prompt' I invented ('Leave blank to keep your current password.').`,`Inline signup vertical alignment cannot express 'field with error text + sibling controls': wi-flex.align only accepts start|center|end|stretch|baseline, and an error prompt rendered below the input makes the checkbox and Subscribe button misalign; I picked align:'end' plus wrap:'wrap' as a guess.`,`No disabled/dirty-state affordance for action bars: nothing in the catalog expresses 'Save disabled while the form is invalid' or a save-in-progress state other than state:'running' on wi-button, so the Cancel/Save bar has no validation coupling and I guessed plain enabled buttons.`]},Cc={surfaces:{"account-settings":{type:`wi-flex`,props:{direction:`column`,gap:`3`,align:`stretch`,block:!0},children:[{type:`wi-input`,props:{label:`Display name`,type:`text`,name:`displayName`,autoComplete:`name`,block:!0}},{type:`wi-input`,props:{label:`Email`,type:`email`,name:`email`,required:!0,autoComplete:`email`,block:!0}},{type:`wi-input`,props:{label:`Password`,type:`password`,name:`password`,autoComplete:`new-password`,block:!0}},{type:`wi-switch`,props:{label:`Email notifications`,name:`emailNotifications`,value:!0,labelPosition:`start`,size:`middle`,usage:`safe`}},{type:`wi-checkbox-group`,props:{label:`Interests`,name:`interests`,selectAll:!0,selectAllLabel:`Select all`,direction:`column`,gap:`2`,options:[{label:`Design`,value:`design`},{label:`Engineering`,value:`engineering`},{label:`Marketing`,value:`marketing`},{label:`Sales`,value:`sales`}]}},{type:`wi-flex`,props:{direction:`row`,gap:`2`,justify:`end`,align:`center`,block:!0},children:[{type:`wi-button`,props:{label:`Cancel`,type:`minor`,shape:`rounded`,size:`middle`,usage:`normal`}},{type:`wi-button`,props:{label:`Save`,type:`major`,shape:`rounded`,size:`middle`,usage:`safe`}}]}]},"editor-toolbar":{type:`wi-flex`,props:{direction:`row`,gap:`2`,align:`center`,justify:`space-between`,block:!0},children:[{type:`wi-flex`,props:{direction:`row`,gap:`2`,align:`center`,justify:`start`},children:[{type:`wi-button`,props:{label:`Undo`,icon:`e166`,iconOnly:!0,type:`text`,shape:`rounded`,size:`middle`,usage:`normal`}},{type:`wi-button`,props:{label:`Redo`,icon:`e15a`,iconOnly:!0,type:`text`,shape:`rounded`,size:`middle`,usage:`normal`}},{type:`wi-divider`,props:{direction:`vertical`,spacing:`2`,lineStyle:`solid`,usage:`normal`}},{type:`wi-button`,props:{label:`Bold`,icon:`e238`,iconOnly:!0,type:`text`,shape:`rounded`,size:`middle`,usage:`normal`}},{type:`wi-button`,props:{label:`Italic`,icon:`e23f`,iconOnly:!0,type:`text`,shape:`rounded`,size:`middle`,usage:`normal`}}]},{type:`wi-button`,props:{label:`Delete`,icon:`e872`,iconPosition:`start`,type:`major`,shape:`rounded`,size:`middle`,usage:`danger`}}]},newsletter:{type:`wi-flex`,props:{direction:`row`,gap:`2`,align:`center`,justify:`start`,wrap:`wrap`,inline:!0},children:[{type:`wi-input`,props:{label:`Email`,type:`email`,name:`newsletterEmail`,value:`not-an-email`,clearable:!0,error:!0,prompt:`Enter a valid email address`,promptLevel:`danger`,autoComplete:`email`,block:!0}},{type:`wi-checkbox`,props:{label:`I agree to the terms`,value:`agree`,name:`terms`,required:!0,size:`middle`,usage:`normal`}},{type:`wi-button`,props:{label:`Subscribe`,type:`major`,shape:`rounded`,size:`middle`,usage:`safe`}}]}},friction:["wi-button: the request asked for a 'secondary' button, but the props expose only `type` (text|minor|major|reset|button|submit) and `usage` (normal|safe|notice|caution|danger|muted) with no `variant`/`appearance` prop — I guessed `type: \"minor\"` means secondary.",`wi-button: the request asked for a 'primary, constructive' Save button; there is no 'primary' or 'constructive' token anywhere, so I guessed \`type: "major"\` plus \`usage: "safe"\`. Nothing in the schema states that 'safe' is the constructive intent versus e.g. 'normal', so this mapping is an inference.`,"wi-button: for the icon-only toolbar buttons the schema requires `label` for accessibility and accepts a Material Symbols 'code point', but gives no code-point table; I guessed e166 (undo), e15a (redo), e238 (bold), e23f (italic), e872 (delete) and cannot verify them against the library.",`'Interests' multi-select: the catalog has no wi-select/wi-combobox/dropdown component at all, so the only multi-choice primitive is wi-checkbox-group; I treated the requested 'multi-select' as a checkbox group, which changes the interaction model from a dropdown to always-visible checkboxes.`,"wi-checkbox-group select-all: `selectAll`/`selectAllLabel` exist, but the default label is 'Select All'; the request said 'a select-all', so I supplied `selectAllLabel: \"Select all\"` — the casing/exact string was unspecified.","wi-switch: the request said the switch is 'on'; `value` is typed boolean|string|number and the description says truthiness decides, but it also mentions a two-option mode, so it is ambiguous whether the canonical 'on' is `true` or the string `\"on\"`. I used `value: true`.",'account-settings action bar: there is no dedicated action-bar/toolbar component, so I built it from wi-flex with `justify: "end"`; no schema statement confirms that wi-flex is the intended vehicle for a right-aligned form action row.',"wi-input sizing: there is no width/flex-grow/span prop; I used `block: true` to try to fill the column, but with several fields inside a wi-flex the actual per-field width is unknown and not controllable.","editor-toolbar 'far right': wi-flex has no spacer element or child `grow`/`flex` prop, so I could not push Delete right with a spacer; I had to wrap the left-hand controls in a nested wi-flex and use `justify: \"space-between\"` on the outer row, which is a structural guess about how the component handles a two-child layout.",`wi-divider vertical: the schema says vertical 'works inline inside a flex row', but gives no height/stretch control; in a \`align: "center"\` row the divider's rendered height is undefined, and I could not specify it.`,"newsletter 'inline': the request said inline signup; `wi-flex` has an `inline` prop (inline-flex) but it is unclear whether that only affects the wrapper's display model or makes the fields themselves share one line. I set `inline: true` plus `wrap: \"wrap\"` and also set the email input `block: true`, and these two may conflict (a full-width input cannot sit on one line with the checkbox and button).","newsletter validation error state: the request said the input is 'currently showing the validation error', but the only way to render it is `error: true` + `prompt`; to make that state plausible I had to invent an invalid `value` ('not-an-email') since the prompt said the error is currently showing and `clearable` only appears when the value is non-empty. The catalog does not define any validation object/message prop that carries the current invalid value.","wi-checkbox 'I agree to the terms' required: the schema has `required` (marks the native input required) but no `prompt`/`error`/helper-text props like wi-input and wi-checkbox-group have, so a required-agreement validation message cannot be displayed on the checkbox itself.",`Submit semantics: the docs explicitly state wi-input 'is not form-associated, so its value is never submitted by an enclosing <form>', and there is no form component in the catalog; Save and Subscribe therefore cannot actually submit anything, and no prop indicates how they should collect the field values.`,'password field: `type: "password"` gets a built-in visibility toggle, which is fine, but there is no prop to suppress it if a plain obscured field is desired.',"wi-button `usage` vs `type` for Cancel/Save/Delete: nothing states whether `type: \"major\"` overrides `usage`, so the exact rendering of 'Delete' (type major + usage danger) is a guess; the schema only says 'Use danger only for destructive or risky actions.'"]},wc=`.agent-eval{gap:var(--size-3,24px);flex-direction:column;display:flex}.agent-eval__intro{color:var(--docs-text,#161616);margin:0;font-size:13px;line-height:1.6}.agent-eval__controls{flex-direction:column;gap:12px;display:flex}.agent-eval__model-switcher{flex-wrap:wrap;gap:8px;display:flex}.agent-eval__btn{font:inherit;color:var(--docs-text,#161616);background:var(--docs-surface,#fff);border:1px solid var(--docs-border,#eee);cursor:pointer;border-radius:999px;padding:7px 14px;font-size:13px;font-weight:600}.agent-eval__btn:hover{border-color:color-mix(in oklch, var(--docs-accent,#6b3ea7) 40%, transparent)}.agent-eval__btn.is-active{color:var(--docs-accent-text,#4a2976);background:color-mix(in oklch, var(--docs-accent,#6b3ea7) 14%, transparent);border-color:color-mix(in oklch, var(--docs-accent,#6b3ea7) 40%, transparent)}.agent-eval__surface-switcher{border-bottom:1px solid var(--docs-border,#eee);gap:0;display:flex}.agent-eval__tab{font:inherit;color:var(--docs-text-muted,#545454);cursor:pointer;background:0 0;border:none;border-bottom:2px solid #0000;padding:8px 16px;font-size:13px;transition:color .2s,border-color .2s}.agent-eval__tab:hover{color:var(--docs-text,#161616)}.agent-eval__tab.is-active{color:var(--docs-accent-text,#4a2976);border-bottom-color:var(--docs-accent,#6b3ea7)}.agent-eval__layout{gap:var(--size-3,24px);grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start;display:grid}@media (width<=1024px){.agent-eval__layout{grid-template-columns:1fr}}.agent-eval__demo-section,.agent-eval__code-section{flex-direction:column;gap:12px;min-width:0;display:flex}.agent-eval__demo-section h3,.agent-eval__code-section h3,.agent-eval__friction-section h3{color:var(--docs-text,#161616);margin:0;font-size:14px;font-weight:600}.agent-eval__demo-container{border:1px solid var(--docs-border,#eee);padding:var(--size-2,16px);background:var(--docs-surface,#fff);border-radius:4px;align-items:flex-start;min-height:200px;display:flex;overflow-x:auto}.agent-eval__json{min-width:0;max-width:100%}.agent-eval__friction-section{flex-direction:column;gap:12px;display:flex}.agent-eval__friction-list{color:var(--docs-text,#161616);margin:0;padding-left:20px;font-size:13px;line-height:1.6}.agent-eval__friction-list li{margin-bottom:8px}.agent-eval__friction-list li:last-child{margin-bottom:0}`,Tc={qwen:{label:`Qwen 3.8-Flash`,data:Sc},deepseek:{label:`DeepSeek v4.1-Flash`,data:Cc}},Ec=[`account-settings`,`editor-toolbar`,`newsletter`],Dc=class extends x{constructor(...e){super(...e),this.activeModel=`qwen`,this.activeSurface=`account-settings`}createRenderRoot(){return this}_renderNode(e){if(!e.type.startsWith(`wi-`)){let t=document.createElement(`div`);return t.style.cssText=`
        background: #fee;
        border: 2px solid #f00;
        color: #f00;
        padding: 8px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: bold;
      `,t.textContent=`unknown component: ${e.type}`,t}let t=document.createElement(e.type);if(e.props)for(let[n,r]of Object.entries(e.props))try{t[n]=r}catch(t){console.error(`Failed to set ${e.type}.${n}:`,t)}if(e.text&&t.appendChild(document.createTextNode(e.text)),e.children)for(let n of e.children)t.appendChild(this._renderNode(n));return t}_renderDemo(){return Tc[this.activeModel].data.surfaces[this.activeSurface]?y`
      <div class="agent-eval__demo-container" id="demo-box"></div>
    `:y`<div style="color: red;">Surface not found</div>`}_renderJson(){let e=Tc[this.activeModel].data.surfaces[this.activeSurface];return JSON.stringify(e,null,2)}_renderFriction(){return y`
      <ol class="agent-eval__friction-list">
        ${Tc[this.activeModel].data.friction.map(e=>y`<li>${e}</li>`)}
      </ol>
    `}_switchModel(e){this.activeModel=e}_switchSurface(e){this.activeSurface=e}updated(e){if(e.has(`activeModel`)||e.has(`activeSurface`)){let e=this.querySelector(`#demo-box`);if(e){e.innerHTML=``;let t=Tc[this.activeModel].data.surfaces[this.activeSurface];if(t){let n=this._renderNode(t);e.appendChild(n)}}}}render(){return y`
      <style>
        ${h(wc)}
      </style>

      <div class="agent-eval">
        <p class="agent-eval__intro">
          Both models produced 0 schema violations (238 props checked with spec.resolve()), but reported the friction points below — semantic guessing, not syntax, is the remaining problem.
        </p>

        <div class="agent-eval__controls">
          <div class="agent-eval__model-switcher" role="group" aria-label="Model">
            ${Object.entries(Tc).map(([e,t])=>y`
                <button
                  type="button"
                  class="agent-eval__btn ${e===this.activeModel?`is-active`:``}"
                  aria-pressed="${e===this.activeModel}"
                  @click="${()=>this._switchModel(e)}"
                >
                  ${t.label}
                </button>
              `)}
          </div>

          <div class="agent-eval__surface-switcher" role="tablist" aria-label="Surface">
            ${Ec.map(e=>y`
                <button
                  type="button"
                  role="tab"
                  class="agent-eval__tab ${e===this.activeSurface?`is-active`:``}"
                  aria-selected="${e===this.activeSurface}"
                  @click="${()=>this._switchSurface(e)}"
                >
                  ${e.replace(/-/g,` `)}
                </button>
              `)}
          </div>
        </div>

        <div class="agent-eval__layout">
          <div class="agent-eval__demo-section">
            <h3>Rendered UI</h3>
            ${this._renderDemo()}
          </div>

          <div class="agent-eval__code-section">
            <h3>JSON</h3>
            <wi-code
              class="agent-eval__json"
              language="json"
              max-height="400px"
              aria-label="Generated UI JSON"
              .code=${this._renderJson()}
            ></wi-code>
          </div>
        </div>

        <div class="agent-eval__friction-section">
          <h3>Friction points reported by ${Tc[this.activeModel].label}</h3>
          ${this._renderFriction()}
        </div>
      </div>
    `}};T([w(),P(`design:type`,Object)],Dc.prototype,`activeModel`,void 0),T([w(),P(`design:type`,Object)],Dc.prototype,`activeSurface`,void 0),Dc=T([S(`agent-eval-view`)],Dc);var Oc=.618,kc=`wise-widgets-color-scales`,Ac=`wise-widgets-global-settings`,jc=[`oklch`,`hex`],Mc={swatchCount:11,distributionType:`manual`,gamma:Oc,autoChromaScaling:!0,swatchSteps:[4,10,20,30,40,50,60,70,80,90,96]},Nc=[{id:`1`,scaleName:`major`,sourceFormat:`hex`,sourceColor:`#8854D0`,swatchCount:11,distributionType:`manual`,swatchSteps:[4,10,20,30,40,50,60,70,80,90,96],rangeMin:0,rangeMax:100,gamma:Oc,autoChromaScaling:!0,useGlobalConfig:!0},{id:`2`,scaleName:`minor`,sourceFormat:`hex`,sourceColor:`#778CA3`,swatchCount:11,distributionType:`manual`,swatchSteps:[4,10,20,30,40,50,60,70,80,90,96],rangeMin:0,rangeMax:100,gamma:Oc,autoChromaScaling:!0,useGlobalConfig:!0}];function Pc(e,t){let n=e.length,r,i,a=!1,o=!1;Array.isArray(e[0])?r=e:(r=[e],n=r.length,a=!0),Array.isArray(t[0])?i=t:(i=t.length>0?t.map(e=>[e]):[[]],o=!0);let s=i[0].length,c=i[0].map((e,t)=>i.map(e=>e[t])),l=r.map(e=>c.map(t=>{let n=0;if(!Array.isArray(e)){for(let r of t)n+=e*r;return n}for(let r=0;r<e.length;r++)n+=e[r]*(t[r]||0);return n}));return n===1&&a&&(l=l[0]),s===1&&o?n===1&&a?l[0]:l.map(e=>e[0]):l}function Fc(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function V(e,t,n=[0,0,0]){let r=Fc(e,t[0]),i=Fc(e,t[1]),a=Fc(e,t[2]);return n[0]=r,n[1]=i,n[2]=a,n}var Ic=s({bisectLeft:()=>qc,clamp:()=>Wc,copySign:()=>Gc,diag:()=>Yc,interpolate:()=>Vc,interpolateInv:()=>Hc,inv:()=>tl,isInstance:()=>Jc,isNone:()=>H,isString:()=>Lc,lu:()=>Xc,mapRange:()=>Uc,multiplyMatrices:()=>Pc,multiply_v3_m3x3:()=>V,serializeNumber:()=>zc,skipNone:()=>U,solve:()=>nl,spow:()=>W,toPrecision:()=>Bc,type:()=>Rc,zdiv:()=>Kc});function Lc(e){return Rc(e)===`string`}function Rc(e){return(Object.prototype.toString.call(e).match(/^\[object\s+(.*?)\]$/)[1]||``).toLowerCase()}function zc(e,{precision:t=16,unit:n}){return H(e)?`none`:(e=+Bc(e,t),e+(n??``))}function H(e){return e===null}function U(e){return H(e)?0:e}function Bc(e,t){if(e===0)return 0;let n=~~e,r=0;n&&t&&(r=~~Math.log10(Math.abs(n))+1);let i=10**(t-r);return Math.floor(e*i+.5)/i}function Vc(e,t,n){return H(e)||isNaN(e)?t:H(t)||isNaN(t)?e:e+(t-e)*n}function Hc(e,t,n){return(n-e)/(t-e)}function Uc(e,t,n){return!e||!t||e===t||e[0]===t[0]&&e[1]===t[1]||isNaN(n)||n===null?n:Vc(t[0],t[1],Hc(e[0],e[1],n))}function Wc(e,t,n){return Math.max(Math.min(n,t),e)}function Gc(e,t){return Math.sign(e)===Math.sign(t)?e:-e}function W(e,t){return Gc(Math.abs(e)**t,e)}function Kc(e,t){return t===0?0:e/t}function qc(e,t,n=0,r=e.length){for(;n<r;){let i=n+r>>1;e[i]<t?n=i+1:r=i}return n}function Jc(e,t){if(e instanceof t)return!0;let n=t.name;for(;e;){let t=Object.getPrototypeOf(e),r=t?.constructor?.name;if(r===n)return!0;if(!r||r===`Object`)return!1;e=t}return!1}function Yc(e){let t=e.length,n=[];for(let r=0;r<t;r++){n[r]=[];for(let i=0;i<t;i++)n[r][i]=r===i?e[r]:0}return n}function Xc(e,{pIndices:t=!1}={}){let n,r,i,a,o=e.length;t?(n=Array.from({length:o},(e,t)=>t),i=Yc(Array(o).fill(1))):(r=Yc(Array(o).fill(1)),i=structuredClone(r)),a=structuredClone(e);for(let e=0;e<o-1;e++){let s=e,c=Math.abs(a[e][e]);for(let t=e+1;t<o;t++){let n=Math.abs(a[t][e]);n>c&&(s=t,c=n)}if(s!=e){if([a[e],a[s]]=[a[s],a[e]],t?[n[e],n[s]]=[n[s],n[e]]:[r[e],r[s]]=[r[s],r[e]],e)for(let t=0;t<e;t++)[i[e][t],i[s][t]]=[i[s][t],i[e][t]]}else if(!c)continue;for(let t=e+1;t<o;t++){let n=a[t][e]/a[e][e];for(let r=e;r<o;r++)a[t][r]+=-a[e][r]*n,i[t][r]+=i[e][r]*n}}return t?[n,i,a]:[r,i,a]}function Zc(e,t,n){for(let r=0;r<n;r++){let i=t[r];for(let a=0;a<r;a++)for(let o=0;o<n;o++)i[o]-=e[r][a]*t[a][o];for(let t=0;t<n;t++)i[t]/=e[r][r]}return t}function Qc(e,t,n){for(let i=n-1;i>-1;i--){let a=t[i];for(let o=i+1;o<n;o++)for(var r=0;r<n;r++)a[r]-=e[i][o]*t[o][r];for(let r=0;r<n;r++)t[i][r]/=e[i][i]}return t}function $c(e,t,n){for(let r=0;r<n;r++){let n=t[r];for(let i=0;i<r;i++)n-=e[r][i]*t[i];t[r]=n/e[r][r]}return t}function el(e,t,n){for(let r=n-1;r>-1;r--){let i=t[r];for(let a=r+1;a<n;a++)i-=e[r][a]*t[a];t[r]=i/e[r][r]}return t}function tl(e){let[t,n,r]=Xc(e),i=n.length;if(n.map((e,t)=>e[t]*r[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return Qc(r,Zc(n,t,i),i)}function nl(e,t){let[n,r,i]=Xc(e,{pIndices:!0}),a=r.length;if(r.map((e,t)=>e[t]*i[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return el(i,$c(r,n.map(e=>t[e]),a),a)}var rl=new class{add(e,t,n){if(typeof arguments[0]!=`string`)for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1]);else(Array.isArray(e)?e:[e]).forEach(function(e){this[e]=this[e]||[],t&&this[e][n?`unshift`:`push`](t)},this)}run(e,t){this[e]=this[e]||[],this[e].forEach(function(e){e.call(t&&t.context?t.context:t,t)})}},il={gamut_mapping:`css`,precision:5,deltaE:`76`,verbose:!0,warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}},al=class{type;coordMeta;coordRange;range;constructor(e,t){if(typeof e==`object`&&(this.coordMeta=e),t&&(this.coordMeta=t,this.coordRange=t.range??t.refRange),typeof e==`string`){let t=e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!t)throw TypeError(`Cannot parse ${e} as a type definition.`);this.type=t.groups.type;let{min:n,max:r}=t.groups;(n||r)&&(this.range=[+n,+r])}}get computedRange(){return this.range?this.range:this.type===`<percentage>`?this.percentageRange():this.type===`<angle>`?[0,360]:null}get unit(){return this.type===`<percentage>`?`%`:this.type===`<angle>`?`deg`:``}resolve(e){if(this.type===`<angle>`)return e;let t=this.computedRange,n=this.coordRange;return this.type===`<percentage>`&&(n??=this.percentageRange()),Uc(t,n,e)}serialize(e,t){let n=this.type===`<percentage>`?this.percentageRange(100):this.computedRange,r=this.unit;return e=Uc(this.coordRange,n,e),zc(e,{unit:r,precision:t})}toString(){let e=this.type;if(this.range){let[t=``,n=``]=this.range;e+=`[${t},${n}]`}return e}percentageRange(e=1){let t;return t=this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?[0,1]:[-1,1],[t[0]*e,t[1]*e]}static get(e,t){return Jc(e,this)?e:new this(e,t)}},ol=Symbol(`instance`),sl=class e{type;name;spaceCoords;coords;id;alpha;constructor(e,t=e.space){e[ol]=this,this.type=`function`,this.name=`color`,Object.assign(this,e),this.space=t,this.type!==`custom`&&(this.spaceCoords=Object.values(t.coords),this.coords||=this.spaceCoords.map(e=>{let t=[`<number>`,`<percentage>`];return e.type===`angle`&&t.push(`<angle>`),t}),this.coords=this.coords.map((e,t)=>{let n=this.spaceCoords[t];return typeof e==`string`&&(e=e.trim().split(/\s*\|\s*/)),e.map(e=>al.get(e,n))}))}serializeCoords(e,t,n){return n=e.map((e,t)=>al.get(n?.[t]??this.coords[t][0],this.spaceCoords[t])),e.map((e,r)=>n[r].serialize(e,t))}coerceCoords(e,t){return Object.entries(this.space.coords).map(([n,r],i)=>{let a=e[i];if(H(a)||isNaN(a))return a;let o=t[i],s=this.coords[i].find(e=>e.type==o);if(!s){let e=r.name||n;throw TypeError(`${o??a?.raw??a} not allowed for ${e} in ${this.name}()`)}return a=s.resolve(a),s.range&&(t[i]=s.toString()),a})}canSerialize(){return this.type===`function`||this.serialize}parse(e){return null}static get(t,...n){return!t||Jc(t,this)?t:t[ol]?t[ol]:new e(t,...n)}},cl={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function ll(e){return Array.isArray(e)?e:cl[e]}function ul(e,t,n,r={}){if(e=ll(e),t=ll(t),!e||!t)throw TypeError(`Missing white point to convert ${e?``:`from`}${!e&&!t?`/`:``}${t?``:`to`}`);if(e===t)return n;let i={W1:e,W2:t,XYZ:n,options:r};if(rl.run(`chromatic-adaptation-start`,i),i.M||(i.W1===cl.D65&&i.W2===cl.D50?i.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:i.W1===cl.D50&&i.W2===cl.D65&&(i.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),rl.run(`chromatic-adaptation-end`,i),i.M)return V(i.XYZ,i.M);throw TypeError(`Only Bradford CAT with white points D50 and D65 supported for now.`)}function dl(e,t){let n={str:String(e)?.trim(),options:t};if(rl.run(`parse-start`,n),n.color)return n.color;n.parsed=hl(n.str);let r,i=n.options?n.options.parseMeta??n.options.meta:null;if(n.parsed){let t=n.parsed.name,a,o,s=n.parsed.args,c=s.map((e,t)=>n.parsed.argMeta[t]?.type);if(t===`color`){let r=s.shift();c.shift();let i=r.startsWith(`--`)?r.substring(2):`--${r}`,l=[r,i];if(a=K.findFormat({name:t,id:l,type:`function`}),!a){let t,a=r in K.registry?r:i;if(a in K.registry){let n=K.registry[a].formats?.color?.id;n&&(t=`Did you mean ${e.replace(`color(`+r,`color(`+n)}?`)}throw TypeError(`Cannot parse ${n.str}. `+(t??`Missing a plugin?`))}o=a.space,a.id.startsWith(`--`)&&!r.startsWith(`--`)&&il.warn(`${o.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${a.id}) instead of color(${r}).`),r.startsWith(`--`)&&!a.id.startsWith(`--`)&&il.warn(`${o.name} is a standard space and supported in the CSS spec. Use color(${a.id}) instead of prefixed color(${r}).`)}else a=K.findFormat({name:t,type:`function`}),o=a.space;i&&Object.assign(i,{format:a,formatId:a.name,types:c,commas:n.parsed.commas});let l=1;n.parsed.lastAlpha&&(l=n.parsed.args.pop(),i&&(i.alphaType=c.pop()));let u=a.coords.length;if(s.length!==u)throw TypeError(`Expected ${u} coordinates for ${o.id} in ${n.str}), got ${s.length}`);s=a.coerceCoords(s,c),r={spaceId:o.id,coords:s,alpha:l}}else e:for(let e of K.all)for(let t in e.formats){let a=e.formats[t];if(a.type!==`custom`||a.test&&!a.test(n.str))continue;let o=e.getFormat(a),s=o.parse(n.str);if(s){i&&Object.assign(i,{format:o,formatId:t}),r=s;break e}}if(!r)throw TypeError(`Could not parse ${e} as a color. Missing a plugin?`);return r.alpha=H(r.alpha)?r.alpha:r.alpha===void 0?1:Wc(0,r.alpha,1),r}var fl={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},pl={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(fl).join(`|`)})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function ml(e){let t={},n=e.match(pl.unitValue)?.[0],r=t.raw=e;return n?(t.type=n===`%`?`<percentage>`:`<angle>`,t.unit=n,t.unitless=Number(r.slice(0,-n.length)),r=t.unitless*fl[n]):pl.number.test(r)?(r=Number(r),t.type=`<number>`):r===`none`?r=null:r===`NaN`||r===`calc(NaN)`?(r=NaN,t.type=`<number>`):t.type=`<ident>`,{value:r,meta:t}}function hl(e){if(!e)return;e=e.trim();let t=e.match(pl.function);if(t){let e=[],n=[],r=!1,i=t[1].toLowerCase(),a=t[2].replace(pl.singleArgument,(t,a)=>{let{value:o,meta:s}=ml(a);return(t.startsWith(`/`)||i!==`color`&&e.length===3)&&(r=!0),e.push(o),n.push(s),``});return{name:i,args:e,argMeta:n,lastAlpha:r,commas:a.includes(`,`),rawName:t[1],rawArgs:t[2]}}}function G(e,t){if(Array.isArray(e))return e.map(e=>G(e,t));if(!e)throw TypeError(`Empty color reference`);Lc(e)&&(e=dl(e,t));let n=e.space||e.spaceId;return typeof n==`string`&&(e.space=K.get(n)),e.alpha===void 0&&(e.alpha=1),e}var gl=75e-6,K=class e{constructor(t){this.id=t.id,this.name=t.name,this.base=t.base?e.get(t.base):null,this.aliases=t.aliases,this.displaySpaces=t.displaySpaces?.map(t=>e.get(t)),this.bases=[];for(let e=this.base;e;e=e.base)this.bases.push(e);t.rgbGamut&&(this.rgbGamut=t.rgbGamut),t.linearGamut&&(this.linearGamut=t.linearGamut),this.base&&(t.fromBase&&(this.fromBase=t.fromBase),t.toBase&&(this.toBase=t.toBase));let n=t.coords??this.base.coords;for(let e in n)`name`in n[e]||(n[e].name=e);this.coords=n;let r=t.white??this.base.white??`D65`;this.white=ll(r),this.formats=t.formats??{};for(let e in this.formats){let t=this.formats[e];t.type||=`function`,t.name||=e}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:t.cssId||this.id}),this.gamutSpace=t.gamutSpace?t.gamutSpace===`self`?this:e.get(t.gamutSpace):this.isPolar?this.base:this,this.gamutSpace.isUnbounded&&(this.inGamut=(e,t)=>!0),this.M=t.M??{},this.referred=t.referred,Object.defineProperty(this,"path",{value:_l(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),rl.run(`colorspace-init-end`,this)}inGamut(e,{epsilon:t=gl}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:t});let n=Object.values(this.coords);return e.every((e,r)=>{let i=n[r];if(i.type!==`angle`&&i.range){if(H(e))return!0;let[n,r]=i.range;return(n===void 0||e>=n-t)&&(r===void 0||e<=r+t)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!(`range`in e))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let e in this.coords)if(this.coords[e].type===`angle`)return e;return null}get hueIndex(){return Object.keys(this.coords).findIndex(e=>this.coords[e].type===`angle`)}get isPolar(){return this.hueId!==null}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e==`string`&&(e=this.formats[e]);let t=sl.get(e,this);return t!==e&&e.name in this.formats&&(this.formats[e.name]=t),t}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(t,n){if(arguments.length===1){let e=G(t);[t,n]=[e.space,e.coords]}if(t=e.get(t),this.equals(t))return n;n=n.map(e=>H(e)?0:e);let r=this.path,i=t.path,a,o;for(let e=0;e<r.length&&r[e].equals(i[e]);e++)a=r[e],o=e;if(!a)throw Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);for(let e=r.length-1;e>o;e--)n=r[e].toBase(n);for(let e=o+1;e<i.length;e++)n=i[e].fromBase(n);return n}from(t,n){if(arguments.length===1){let e=G(t);[t,n]=[e.space,e.coords]}return t=e.get(t),t.to(this,n)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let t in this.coords){let n=this.coords[t],r=n.range||n.refRange;e.push(r?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(e.registry))]}static register(e,t){if(arguments.length===1&&(t=arguments[0],e=t.id),t=this.get(t),this.registry[e]&&this.registry[e]!==t)throw Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=t,arguments.length===1&&t.aliases)for(let e of t.aliases)this.register(e,t);return t}static get(t,...n){if(!t||Jc(t,this))return t;if(Rc(t)===`string`){let n=e.registry[t.toLowerCase()];if(!n)throw TypeError(`No color space found with id = "${t}"`);return n}if(n.length)return e.get(...n);throw TypeError(`${t} is not a valid color space`)}static findFormat(t,n=e.all){if(!t)return null;typeof t==`string`&&(t={name:t});for(let e of n)for(let[n,r]of Object.entries(e.formats)){r.name??=n,r.type??=`function`;let i=(!t.name||r.name===t.name)&&(!t.type||r.type===t.type);if(t.id){let e=r.ids||[r.id],n=Array.isArray(t.id)?t.id:[t.id];i&&=n.some(t=>e.includes(t))}if(i){let t=sl.get(r,e);return t!==r&&(e.formats[r.name]=t),t}}return null}static resolveCoord(t,n){let r=Rc(t),i,a;if(r===`string`?t.includes(`.`)?[i,a]=t.split(`.`):[i,a]=[,t]:Array.isArray(t)?[i,a]=t:(i=t.space,a=t.coordId),i=e.get(i),i||=n,!i)throw TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);if(r=Rc(a),r===`number`||r===`string`&&a>=0){let e=Object.entries(i.coords)[a];if(e)return{space:i,id:e[0],index:a,...e[1]}}i=e.get(i);let o=a.toLowerCase(),s=0;for(let e in i.coords){let t=i.coords[e];if(e.toLowerCase()===o||t.name?.toLowerCase()===o)return{space:i,id:e,index:s,...t};s++}throw TypeError(`No "${a}" coordinate found in ${i.name}. Its coordinates are: ${Object.keys(i.coords).join(`, `)}`)}static DEFAULT_FORMAT={type:`functions`,name:`color`}};function _l(e){let t=[e];for(let n=e;n=n.base;)t.push(n);return t}var q=new K({id:`xyz-d65`,name:`XYZ D65`,coords:{x:{refRange:[0,1],name:`X`},y:{refRange:[0,1],name:`Y`},z:{refRange:[0,1],name:`Z`}},white:`D65`,formats:{color:{ids:[`xyz-d65`,`xyz`]}},aliases:[`xyz`]}),J=class extends K{constructor(e){e.coords||={r:{range:[0,1],name:`Red`},g:{range:[0,1],name:`Green`},b:{range:[0,1],name:`Blue`}},e.base||=q;let t=e.toXYZ_M??e.M?.toXYZ,n=e.fromXYZ_M??e.M?.fromXYZ;e.referred??=`display`,super(e),t&&n&&(this.M.toXYZ=t,this.M.fromXYZ=n)}toBase(e){let t=V(e,this.M.toXYZ);return this.white!==this.base.white&&(t=ul(this.white,this.base.white,t)),t}fromBase(e){return e=ul(this.base.white,this.white,e),V(e,this.M.fromXYZ)}},vl=new K({id:`xyz-d50`,name:`XYZ D50`,white:`D50`,base:q,fromBase:e=>ul(q.white,`D50`,e),toBase:e=>ul(`D50`,q.white,e)}),yl=216/24389,bl=24/116,xl=24389/27,Sl=cl.D50,Cl=new K({id:`lab`,name:`Lab`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Sl,base:vl,fromBase(e){let t=e.map((e,t)=>e/Sl[t]).map(e=>e>yl?Math.cbrt(e):(xl*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let[t,n,r]=e,i=[];return i[1]=(t+16)/116,i[0]=n/500+i[1],i[2]=i[1]-r/200,[i[0]>bl?i[0]**3:(116*i[0]-16)/xl,e[0]>8?((e[0]+16)/116)**3:e[0]/xl,i[2]>bl?i[2]**3:(116*i[2]-16)/xl].map((e,t)=>e*Sl[t])},formats:{lab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function wl(e){return typeof e==`number`?(e%360+360)%360:e}function Tl(e,t){let[n,r]=t,i=H(n),a=H(r);if(i&&a)return[n,r];if(i?n=r:a&&(r=n),e===`raw`)return t;n=wl(n),r=wl(r);let o=r-n;return e===`increasing`?o<0&&(r+=360):e===`decreasing`?o>0&&(n+=360):e===`longer`?-180<o&&o<180&&(o>0?n+=360:r+=360):e===`shorter`&&(o>180?n+=360:o<-180&&(r+=360)),[n,r]}var El=new K({id:`lch`,name:`LCH`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,150],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Cl,fromBase(e){if(this.ε===void 0){let e=Object.values(this.base.coords)[1].refRange,t=e[1]-e[0];this.ε=t/1e5}let[t,n,r]=e,i=Math.abs(n)<this.ε&&Math.abs(r)<this.ε,a=i?null:wl(Math.atan2(r,n)*180/Math.PI);return[t,i?0:Math.sqrt(n**2+r**2),a]},toBase(e){let[t,n,r]=e,i=null,a=null;return H(r)||(n=n<0?0:n,i=n*Math.cos(r*Math.PI/180),a=n*Math.sin(r*Math.PI/180)),[t,i,a]},formats:{lch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),Dl=25**7,Ol=Math.PI,kl=180/Ol,Al=Ol/180;function jl(e){let t=e*e;return t*t*t*e}function Ml(e,t,{kL:n=1,kC:r=1,kH:i=1}={}){[e,t]=G([e,t]);let[a,o,s]=Cl.from(e),c=El.from(Cl,[a,o,s])[1],[l,u,d]=Cl.from(t),f=El.from(Cl,[l,u,d])[1];c<0&&(c=0),f<0&&(f=0);let p=jl((c+f)/2),m=.5*(1-Math.sqrt(p/(p+Dl))),h=(1+m)*o,g=(1+m)*u,_=Math.sqrt(h**2+s**2),v=Math.sqrt(g**2+d**2),ee=h===0&&s===0?0:Math.atan2(s,h),te=g===0&&d===0?0:Math.atan2(d,g);ee<0&&(ee+=2*Ol),te<0&&(te+=2*Ol),ee*=kl,te*=kl;let ne=l-a,re=v-_,ie=te-ee,ae=ee+te,oe=Math.abs(ie),se;_*v===0?se=0:oe<=180?se=ie:ie>180?se=ie-360:ie<-180?se=ie+360:il.warn(`the unthinkable has happened`);let ce=2*Math.sqrt(v*_)*Math.sin(se*Al/2),le=(a+l)/2,ue=(_+v)/2,de=jl(ue),fe;fe=_*v===0?ae:oe<=180?ae/2:ae<360?(ae+360)/2:(ae-360)/2;let pe=(le-50)**2,me=1+.015*pe/Math.sqrt(20+pe),he=1+.045*ue,ge=1;ge-=.17*Math.cos((fe-30)*Al),ge+=.24*Math.cos(2*fe*Al),ge+=.32*Math.cos((3*fe+6)*Al),ge-=.2*Math.cos((4*fe-63)*Al);let _e=1+.015*ue*ge,ve=30*Math.exp(-1*((fe-275)/25)**2),ye=2*Math.sqrt(de/(de+Dl)),be=-1*Math.sin(2*ve*Al)*ye,xe=(ne/(n*me))**2;return xe+=(re/(r*he))**2,xe+=(ce/(i*_e))**2,xe+=be*(re/(r*he))*(ce/(i*_e)),Math.sqrt(xe)}var Nl={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},Pl=new K({id:`oklab`,name:`Oklab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:q,M:Nl,fromBase(e){let t=V(e,Nl.XYZtoLMS);return t[0]=Math.cbrt(t[0]),t[1]=Math.cbrt(t[1]),t[2]=Math.cbrt(t[2]),V(t,Nl.LMStoLab,t)},toBase(e){let t=V(e,Nl.LabtoLMS);return t[0]**=3,t[1]**=3,t[2]**=3,V(t,Nl.LMStoXYZ,t)},formats:{oklab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function Fl(e,t){[e,t]=G([e,t]);let[n,r,i]=Pl.from(e),[a,o,s]=Pl.from(t),c=n-a,l=r-o,u=i-s;return Math.sqrt(c**2+l**2+u**2)}var Il=75e-6;function Ll(e,t,{epsilon:n=Il}={}){e=G(e),t||=e.space,t=K.get(t);let r=e.coords;return t!==e.space&&(r=t.from(e)),t.inGamut(r,{epsilon:n})}function Y(e,t,{inGamut:n}={}){e=G(e),t=K.get(t);let r=t.from(e),i={space:t,coords:r,alpha:e.alpha};return n&&(i=Mf(i,n===!0?void 0:n)),i}Y.returns=`color`;function Rl(e,t){e=G(e);let n=K.get(t,t?.space),r=t?.precision,i;return i=!n||e.space.equals(n)?e.coords.slice():n.from(e),r===void 0?i:i.map(e=>Bc(e,r))}function zl(e,t){if(e=G(e),t===`alpha`)return e.alpha??1;let{space:n,index:r}=K.resolveCoord(t,e.space);return Rl(e,n)[r]}var Bl=new K({id:`oklch`,name:`OkLCh`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:Pl,fromBase:El.fromBase,toBase:El.toBase,formats:{oklch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}});function Vl(e,t,n,r){return e=G(e),Array.isArray(t)&&([t,n,r]=[e.space,t,n]),t=K.get(t),e.coords=t===e.space?n.slice():t.to(e.space,n),r!==void 0&&(e.alpha=r),e}Vl.returns=`color`;function Hl(e,t,n){if(e=G(e),arguments.length===2&&Rc(arguments[1])===`object`){let t=arguments[1];for(let n in t)Hl(e,n,t[n])}else if(typeof n==`function`&&(n=n(zl(e,t))),t===`alpha`)e.alpha=n;else{let{space:r,index:i}=K.resolveCoord(t,e.space),a=Rl(e,r);a[i]=n,Vl(e,r,a)}return e}Hl.returns=`color`;function Ul(e){return{space:e.space,coords:e.coords.slice(),alpha:e.alpha}}function Wl(e,t,n=`lab`){n=K.get(n);let r=n.from(e),i=n.from(t);return Math.sqrt(r.reduce((e,t,n)=>{let r=i[n];return H(t)||H(r)?e:e+(r-t)**2},0))}function Gl(e,t){return Wl(e,t,`lab`)}var Kl=Math.PI/180;function ql(e,t,{l:n=2,c:r=1}={}){[e,t]=G([e,t]);let[i,a,o]=Cl.from(e),[,s,c]=El.from(Cl,[i,a,o]),[l,u,d]=Cl.from(t),f=El.from(Cl,[l,u,d])[1];s<0&&(s=0),f<0&&(f=0);let p=i-l,m=s-f,h=a-u,g=o-d,_=h**2+g**2-m**2,v=.511;i>=16&&(v=.040975*i/(1+.01765*i));let ee=.0638*s/(1+.0131*s)+.638,te;H(c)&&(c=0),te=c>=164&&c<=345?.56+Math.abs(.2*Math.cos((c+168)*Kl)):.36+Math.abs(.4*Math.cos((c+35)*Kl));let ne=s**4,re=Math.sqrt(ne/(ne+1900)),ie=ee*(re*te+1-re),ae=(p/(n*v))**2;return ae+=(m/(r*ee))**2,ae+=_/ie**2,Math.sqrt(ae)}var Jl=203,Yl=new K({id:`xyz-abs-d65`,cssId:`--xyz-abs-d65`,name:`Absolute XYZ D65`,coords:{x:{refRange:[0,9504.7],name:`Xa`},y:{refRange:[0,1e4],name:`Ya`},z:{refRange:[0,10888.3],name:`Za`}},base:q,fromBase(e){return e.map(e=>e*Jl)},toBase(e){return e.map(e=>e/Jl)}}),Xl=1.15,Zl=.66,Ql=2610/2**14,$l=2**14/2610,eu=.8359375,tu=2413/128,nu=18.6875,ru=1.7*2523/32,iu=32/(1.7*2523),au=-.56,ou=16295499532821565e-27,su={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},cu=new K({id:`jzazbz`,name:`Jzazbz`,coords:{jz:{refRange:[0,1],name:`Jz`},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:Yl,M:su,fromBase(e){let[t,n,r]=e,[i,a,o]=V(V([Xl*t-.1499999999999999*r,Zl*n- -.33999999999999997*t,r],su.XYZtoCone).map(function(e){return W((eu+tu*W(e/1e4,Ql))/(1+nu*W(e/1e4,Ql)),ru)}),su.ConetoIab);return[.43999999999999995*i/(1+au*i)-ou,a,o]},toBase(e){let[t,n,r]=e,[i,a,o]=V(V([(t+ou)/(.43999999999999995-au*(t+ou)),n,r],su.IabtoCone).map(function(e){return 1e4*W((eu-W(e,iu))/(nu*W(e,iu)-tu),$l)}),su.ConetoXYZ),s=(i+.1499999999999999*o)/Xl;return[s,(a+-.33999999999999997*s)/Zl,o]},formats:{jzazbz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),lu=new K({id:`jzczhz`,name:`JzCzHz`,coords:{jz:{refRange:[0,1],name:`Jz`},cz:{refRange:[0,.26],name:`Chroma`},hz:{refRange:[0,360],type:`angle`,name:`Hue`}},base:cu,fromBase:El.fromBase,toBase:El.toBase,formats:{jzczhz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}});function uu(e,t){[e,t]=G([e,t]);let[n,r,i]=lu.from(e),[a,o,s]=lu.from(t),c=n-a,l=r-o;H(i)&&H(s)?(i=0,s=0):H(i)?i=s:H(s)&&(s=i);let u=i-s,d=2*Math.sqrt(r*o)*Math.sin(u/2*(Math.PI/180));return Math.sqrt(c**2+l**2+d**2)}var du=.8359375,fu=2413/128,pu=18.6875,mu=2610/16384,hu=2523/32,gu=16384/2610,_u=32/2523,vu={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},yu=new K({id:`ictcp`,name:`ICTCP`,coords:{i:{refRange:[0,1],name:`I`},ct:{refRange:[-.5,.5],name:`CT`},cp:{refRange:[-.5,.5],name:`CP`}},base:Yl,M:vu,fromBase(e){return bu(V(e,vu.XYZtoLMS))},toBase(e){return V(xu(e),vu.LMStoXYZ)},formats:{ictcp:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function bu(e){return V(e.map(function(e){return((du+fu*(e/1e4)**mu)/(1+pu*(e/1e4)**mu))**hu}),vu.LMStoIPT)}function xu(e){return V(e,vu.IPTtoLMS).map(function(e){return 1e4*(Math.max(e**_u-du,0)/(fu-pu*e**_u))**gu})}function Su(e,t){[e,t]=G([e,t]);let[n,r,i]=yu.from(e),[a,o,s]=yu.from(t);return 720*Math.sqrt((n-a)**2+.25*(r-o)**2+(i-s)**2)}function Cu(e,t){[e,t]=G([e,t]);let[n,r,i]=Pl.from(e),[a,o,s]=Pl.from(t),c=n-a,l=2*(r-o),u=2*(i-s);return Math.sqrt(c**2+l**2+u**2)}var wu=cl.D65,Tu=.42,Eu=1/Tu,Du=2*Math.PI,Ou={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},ku={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},Au={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},ju=180/Math.PI,Mu=Math.PI/180;function Nu(e,t){return e.map(e=>{let n=W(t*Math.abs(e)*.01,Tu);return 400*Gc(n,e)/(n+27.13)})}function Pu(e,t){let n=100/t*27.13**Eu;return e.map(e=>{let t=Math.abs(e);return Gc(n*W(t/(400-t),Eu),e)})}function Fu(e){let t=wl(e);t<=Au.h[0]&&(t+=360);let n=qc(Au.h,t)-1,[r,i]=Au.h.slice(n,n+2),[a,o]=Au.e.slice(n,n+2),s=Au.H[n],c=(t-r)/a;return s+100*c/(c+(i-t)/o)}function Iu(e){let t=(e%400+400)%400,n=Math.floor(.01*t);t%=100;let[r,i]=Au.h.slice(n,n+2),[a,o]=Au.e.slice(n,n+2);return wl((t*(o*r-a*i)-100*r*o)/(t*(o-a)-100*o))}function Lu(e,t,n,r,i){let a={};a.discounting=i,a.refWhite=e,a.surround=r;let o=e.map(e=>e*100);a.la=t,a.yb=n;let s=o[1],c=V(o,Ou.cat16),l=ku[a.surround],u=l[0];a.c=l[1],a.nc=l[2];let d=(1/(5*a.la+1))**4;a.fl=d*a.la+.1*(1-d)*(1-d)*Math.cbrt(5*a.la),a.flRoot=a.fl**.25,a.n=a.yb/s,a.z=1.48+Math.sqrt(a.n),a.nbb=.725*a.n**-.2,a.ncb=a.nbb;let f=i?1:Math.max(Math.min(u*(1-1/3.6*Math.exp((-a.la-42)/92)),1),0);a.dRgb=c.map(e=>Vc(1,s/e,f)),a.dRgbInv=a.dRgb.map(e=>1/e);let p=Nu(c.map((e,t)=>e*a.dRgb[t]),a.fl);return a.aW=a.nbb*(2*p[0]+p[1]+.05*p[2]),a}var Ru=Lu(wu,64/Math.PI*.2,20,`average`,!1);function zu(e,t){if(!(e.J!==void 0^e.Q!==void 0))throw Error(`Conversion requires one and only one: 'J' or 'Q'`);if(!(e.C!==void 0^e.M!==void 0^e.s!==void 0))throw Error(`Conversion requires one and only one: 'C', 'M' or 's'`);if(!(e.h!==void 0^e.H!==void 0))throw Error(`Conversion requires one and only one: 'h' or 'H'`);if(e.J===0||e.Q===0)return[0,0,0];let n=0;n=e.h===void 0?Iu(e.H)*Mu:wl(e.h)*Mu;let r=Math.cos(n),i=Math.sin(n),a=0;e.J===void 0?e.Q!==void 0&&(a=.25*t.c*e.Q/((t.aW+4)*t.flRoot)):a=W(e.J,.5)*.1;let o=0;e.C===void 0?e.M===void 0?e.s!==void 0&&(o=4e-4*e.s**2*(t.aW+4)/t.c):o=e.M/t.flRoot/a:o=e.C/a;let s=W(o*(1.64-.29**t.n)**-.73,10/9),c=.25*(Math.cos(n+2)+3.8),l=t.aW*W(a,2/t.c/t.z),u=5e4/13*t.nc*t.ncb*c,d=l/t.nbb,f=23*(d+.305)*Kc(s,23*u+s*(11*r+108*i));return V(Pu(V([d,f*r,f*i],Ou.m1).map(e=>e/1403),t.fl).map((e,n)=>e*t.dRgbInv[n]),Ou.cat16Inv).map(e=>e/100)}function Bu(e,t){let n=Nu(V(e.map(e=>e*100),Ou.cat16).map((e,n)=>e*t.dRgb[n]),t.fl),r=n[0]+(-12*n[1]+n[2])/11,i=(n[0]+n[1]-2*n[2])/9,a=(Math.atan2(i,r)%Du+Du)%Du,o=.25*(Math.cos(a+2)+3.8),s=W(5e4/13*t.nc*t.ncb*Kc(o*Math.sqrt(r**2+i**2),n[0]+n[1]+1.05*n[2]+.305),.9)*(1.64-.29**t.n)**.73,c=W(t.nbb*(2*n[0]+n[1]+.05*n[2])/t.aW,.5*t.c*t.z),l=100*W(c,2),u=4/t.c*c*(t.aW+4)*t.flRoot,d=s*c,f=d*t.flRoot,p=wl(a*ju),m=Fu(p);return{J:l,C:d,h:p,s:50*W(t.c*s/(t.aW+4),.5),Q:u,M:f,H:m}}var Vu=new K({id:`cam16-jmh`,cssId:`--cam16-jmh`,name:`CAM16-JMh`,coords:{j:{refRange:[0,100],name:`J`},m:{refRange:[0,105],name:`Colorfulness`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:q,M:Ou,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=Bu(e,Ru),n=Math.abs(t.M)<this.ε;return[t.J,n?0:t.M,n?null:t.h]},toBase(e){return zu({J:e[0],M:e[1],h:e[2]},Ru)}}),Hu=cl.D65,Uu=216/24389,Wu=24389/27;function Gu(e){return 116*(e>Uu?Math.cbrt(e):(Wu*e+16)/116)-16}function Ku(e){return e>8?((e+16)/116)**3:e/Wu}function qu(e,t){let[n,r,i]=e,a=[],o=0;if(i===0)return[0,0,0];let s=Ku(i);o=i>0?.00379058511492914*i**2+.608983189401032*i+.9155088574762233:9514440756550361e-21*i**2+.08693057439788597*i-21.928975842194614;let c=0,l=1/0,u=[0,0,0];for(;c<=15;){a=zu({J:o,C:r,h:n},t);let e=Math.abs(a[1]-s);if(e<l){if(e<=2e-12)return a;u=a,l=e}o-=(a[1]-s)*o/(2*a[1]),c+=1}return u}function Ju(e,t){let n=Gu(e[1]);if(n===0)return[0,0,0];let r=Bu(e,Yu);return[wl(r.h),r.C,n]}var Yu=Lu(Hu,200/Math.PI*Ku(50),Ku(50)*100,`average`,!1),Xu=new K({id:`hct`,name:`HCT`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},c:{refRange:[0,145],name:`Colorfulness`},t:{refRange:[0,100],name:`Tone`}},base:q,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=Ju(e,Yu);return t[1]<this.ε&&(t[1]=0,t[0]=null),t},toBase(e){return qu(e,Yu)},formats:{color:{id:`--hct`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),Zu=Math.PI/180,Qu=[1,.007,.0228];function $u(e){e[1]<0&&(e=Xu.fromBase(Xu.toBase(e)));let t=Math.log(Math.max(1+Qu[2]*e[1]*Yu.flRoot,1))/Qu[2],n=e[0]*Zu,r=t*Math.cos(n),i=t*Math.sin(n);return[e[2],r,i]}function ed(e,t){[e,t]=G([e,t]);let[n,r,i]=$u(Xu.from(e)),[a,o,s]=$u(Xu.from(t));return Math.sqrt((n-a)**2+(r-o)**2+(i-s)**2)}var{cos:X,sin:Z,sqrt:td,atan2:nd,exp:rd,abs:id,pow:ad,PI:od}=Math,sd=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],cd=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],ld=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],ud=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],dd=[.47229813098762524,.5149184096354483,.5113233386366979],fd=[2.1173067060606283,1.9420552485353544,1.9557096741686448],pd={CAT_TO_HELM:sd,CAT_FROM_HELM:cd,M1:ld,M1_INV:ud,M2:[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],M2_INV:[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]]},md=-.02833024015436984,hd=-.21131429516166544,gd=.2189784817615645,_d=-.06871898981942523,vd=.005506053349515315,yd=-.0641329861299175,bd=-.053592461436994296,xd=-.00954137464208059,Sd=.2676231133101982,Cd=.8934892185255707,wd=.7173169828841472,Td=.6915224124600773,Ed=.48647127559605596,Dd=.9853124591201782,Od=.5385456675962418,kd=.12508858146241716,Ad=.6768950256217603,jd=-.4963251525324449,Md=-.09564696283240552,Nd=-.029053748937210654,Pd=1.3346761652952872,Fd=-.1698908144723919,Id=-.195370576218515,Ld=.5330819227283227,Rd=.08863325582067766,zd=.9365540137751136,Bd=.13789738139719568,Vd=.061650260197979936,Hd=.0641970862504494,Ud=-.027401052793571013,Wd=-.09900209889026965,Gd=.059635520647228726,Kd=-.013586499967803128,qd=.2253393118474472,Jd=-1.5239477450767043,Yd=-1.751157310240011,Xd=-.43576378069144767,Zd=1.060094063845983,Qd=.47931193034584496,$d=-.2622579649434462,ef=.13610794232685908,tf=.1168702235362288,nf=-.01617739641422492,rf=.038145638815030566,af=-28.2*od/180,of=X(af),sf=Z(af);function cf(e){return md*X(e)+hd*Z(e)+gd*X(2*e)+_d*Z(2*e)+vd*X(3*e)+yd*Z(3*e)+bd*X(4*e)+xd*Z(4*e)}function lf(e){return .02833024015436984*Z(e)+hd*X(e)+-2*gd*Z(2*e)+2*_d*X(2*e)+-3*vd*Z(3*e)+3*yd*X(3*e)+-4*bd*Z(4*e)+4*xd*X(4*e)}function uf(e){return rd(Id*X(e)+Ld*Z(e)+Rd*X(2*e)+zd*Z(2*e)+Bd*X(3*e)+Vd*Z(3*e)+Hd*X(4*e)+Ud*Z(4*e))}function df(e){let t=e-.5;return rd(Wc(-30,Jd*t+Yd*t*t,30))}function ff(e,t){let n=Xd*X(e)+Zd*Z(e)+Qd*X(2*e)+$d*Z(2*e);return rd(Wc(-30,(t-.5)*n,30))}function pf(e){return rd(ef*X(e)+tf*Z(e)+nf*X(2*e)+rf*Z(2*e))}function mf(e){return 1+Wd*X(e)+Gd*Z(e)+Kd*X(2*e)+qd*Z(2*e)}function hf(e,t){let n=e*(1-e),r=e+Od*n+kd*n*(.5-e)+Ad*n*n;return r+=n*(jd*X(t)+Md*Z(t)),r}function gf(e,t){let n=jd*X(t)+Md*Z(t),r=e;for(let t=0;t<15;t++){let t=r*(1-r),i=1-2*r,a=r+(Od+n)*t+kd*t*(.5-r)+Ad*t*t-e,o=1+(Od+n)*i+kd*(i*(.5-r)-t)+Ad*2*t*i;id(o)<1e-10&&(o=1),r-=a/o}return r}function _f(e,t){let n=Nd+Pd*X(t)+Fd*Z(t),r=e<1?1-e:0;return e*rd(Wc(-30,n*e*r*r,30))}function vf(e,t){let n=Nd+Pd*X(t)+Fd*Z(t),r=e;for(let t=0;t<12;t++){let t=r<1?1-r:0,i=rd(Wc(-30,n*r*t*t,30)),a=r*i-e,o=n*t*(1-3*r),s=i*(1+r*o);id(s)<1e-10&&(s=1),r-=a/s}return r}var yf=function(e){let[t,n,r]=V(V(e,pd.CAT_TO_HELM),pd.M1),[i,a,o]=V([W(t,dd[0]),W(n,dd[1]),W(r,dd[2])],pd.M2),s=nd(o,a),c=td(a*a+o*o),l=cf(s),u=s+l;a=c*X(u),o=c*Z(u);let d=Sd*ad(td(a*a+o*o),Wc(.01,Cd,10)),f=nd(o,a),p=1+wd*X(f)+Td*Z(f)+Ed*X(2*f)+Dd*Z(2*f);i+=d*p,s=nd(o,a),i=hf(i,s),s=nd(o,a),i=_f(i,s),s=nd(o,a);let m=uf(s);a*=m,o*=m,s=nd(o,a),c=td(a*a+o*o);let h=mf(s),g=c>0?ad(c,h):0;a=g*X(s),o=g*Z(s);let _=df(i);a*=_,o*=_,s=nd(o,a);let v=ff(s,i);a*=v,o*=v,s=nd(o,a),i*=pf(s);let ee=a*of-o*sf,te=a*sf+o*of;return[i,ee,te]},bf=function(e){let[t,n,r]=e,i=n*of+r*sf,a=-n*sf+r*of;n=i,r=a;let o=nd(r,n);t/=pf(o),o=nd(r,n);let s=ff(o,t);n/=s,r/=s;let c=df(t);n/=c,r/=c,o=nd(r,n);let l=td(n*n+r*r),u=mf(o),d=l>0?ad(l,1/u):0;n=d*X(o),r=d*Z(o),o=nd(r,n);let f=uf(o);n/=f,r/=f,o=nd(r,n),t=vf(t,o),o=nd(r,n),t=gf(t,o);let p=Sd*ad(td(n*n+r*r),Wc(.01,Cd,10)),m=nd(r,n),h=1+wd*X(m)+Td*Z(m)+Ed*X(2*m)+Dd*Z(2*m);t-=p*h;let g=nd(r,n);l=td(n*n+r*r);let _=g;for(let e=0;e<8;e++){let e=_+cf(_)-g,t=1+lf(_);id(t)<1e-10&&(t=1),_-=e/t}n=l*X(_),r=l*Z(_);let[v,ee,te]=V([t,n,r],pd.M2_INV);return V(V([W(v,fd[0]),W(ee,fd[1]),W(te,fd[2])],pd.M1_INV),pd.CAT_FROM_HELM)},xf=new K({id:`helmlab-metric`,name:`Helmlab MetricSpace`,cssId:`--helmlab-metric`,coords:{l:{refRange:[0,1.6],name:`Lightness`},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:`D65`,base:q,M:pd,fromBase(e){return yf(e)},toBase(e){return bf(e)}}),Sf=-.9155125151657894,Cf=2.9268353744941558,wf=3.966003089807536,Tf=1.9737081170404969,Ef=52.473130649294724,Df=.47897301074925214;function Of(e,t){[e,t]=G([e,t]);let[n,r,i]=xf.from(e),[a,o,s]=xf.from(t),c=n-a,l=r-o,u=i-s,d=1+Sf*((n+a)*.5-.5)**2,f=1+Cf*((Math.sqrt(r**2+i**2)+Math.sqrt(o**2+s**2))*.5),p=(c**2/d**2+wf*(l**2+u**2)/f**2)**(Tf/2);return(p/(1+Ef*p))**Df}var kf={deltaE76:Gl,deltaECMC:ql,deltaE2000:Ml,deltaEJz:uu,deltaEITP:Su,deltaEOK:Fl,deltaEOK2:Cu,deltaEHCT:ed,deltaEHelmlab:Of};function Af(e){return Math.max(parseFloat(`1e${(e?Math.floor(Math.log10(Math.abs(e))):0)-2}`),1e-6)}var jf={hct:{method:`hct.c`,jnd:2,deltaEMethod:`hct`,blackWhiteClamp:{}},"hct-tonal":{method:`hct.c`,jnd:0,deltaEMethod:`hct`,blackWhiteClamp:{channel:`hct.t`,min:0,max:100}}};function Mf(e,{method:t=il.gamut_mapping,space:n=void 0,deltaEMethod:r=``,jnd:i=2,blackWhiteClamp:a=void 0}={}){if(e=G(e),Lc(arguments[1])?n=arguments[1]:n||=e.space,n=K.get(n),Ll(e,n,{epsilon:0}))return e;let o;if(t===`css`)o=Pf(e,{space:n});else if(t===`raytrace`)o=If(e,{space:n});else{if(t!==`clip`){Object.prototype.hasOwnProperty.call(jf,t)&&({method:t,jnd:i,deltaEMethod:r,blackWhiteClamp:a}=jf[t]);let s=Ml;if(r!==``){for(let e in kf)if(`deltae`+r.toLowerCase()===e.toLowerCase()){s=kf[e];break}}i===0&&(i=1e-16);let c=Mf(Y(e,n),{method:`clip`,space:n});if(s(e,c)>i){if(a&&Object.keys(a).length===3){let t=K.resolveCoord(a.channel),n=zl(Y(e,t.space),t.id);if(H(n)&&(n=0),n>=a.max)return Y({space:`xyz-d65`,coords:cl.D65},e.space);if(n<=a.min)return Y({space:`xyz-d65`,coords:[0,0,0]},e.space)}let r=K.resolveCoord(t),c=r.space,l=r.id,u=Y(e,c);u.coords.forEach((e,t)=>{H(e)&&(u.coords[t]=0)});let d=(r.range||r.refRange)[0],f=Af(i),p=d,m=zl(u,l);for(;m-p>f;){let e=Ul(u);e=Mf(e,{space:n,method:`clip`}),s(u,e)-i<f?p=zl(u,l):m=zl(u,l),Hl(u,l,(p+m)/2)}o=Y(u,n)}else o=c}else o=Y(e,n);if(t===`clip`||!Ll(o,n,{epsilon:0})){let e=Object.values(n.coords).map(e=>e.range||[]);o.coords=o.coords.map((t,n)=>{let[r,i]=e[n];return r!==void 0&&(t=Math.max(r,t)),i!==void 0&&(t=Math.min(t,i)),t})}}return n!==e.space&&(o=Y(o,e.space)),e.coords=o.coords,e}Mf.returns=`color`;var Nf={WHITE:{space:Pl,coords:[1,0,0],alpha:1},BLACK:{space:Pl,coords:[0,0,0],alpha:1}};function Pf(e,{space:t}={}){let n=.02,r=1e-4;if(e=G(e),t||=e.space,t=K.get(t),t.isUnbounded)return Y(e,t);let i=Y(e,Bl),a=i.coords[0];if(a>=1){let n=Y(Nf.WHITE,t);return n.alpha=e.alpha,Y(n,t)}if(a<=0){let n=Y(Nf.BLACK,t);return n.alpha=e.alpha,Y(n,t)}if(Ll(i,t,{epsilon:0}))return Y(i,t);function o(e){let n=Y(e,t),r=Object.values(t.coords);return n.coords=n.coords.map((e,t)=>{if(`range`in r[t]){let[n,i]=r[t].range;return Wc(n,e,i)}return e}),n}let s=0,c=i.coords[1],l=!0,u=Ul(i),d=o(u),f=Fl(d,u);if(f<n)return d;for(;c-s>r;){let e=(s+c)/2;if(u.coords[1]=e,l&&Ll(u,t,{epsilon:0}))s=e;else if(d=o(u),f=Fl(d,u),f<n){if(n-f<r)break;l=!1,s=e}else c=e}return d}function Ff(e,t,n=[0,0,0],r=[1,1,1]){let i=1/0,a=-1/0,o=[];for(let s=0;s<3;s++){let c=e[s],l=t[s]-c,u=n[s],d=r[s];if(o.push(l),Math.abs(l)>1e-12){let e=1/l,t=(u-c)*e,n=(d-c)*e;a=Math.max(Math.min(t,n),a),i=Math.min(Math.max(t,n),i)}else if(c<u||c>d)return[]}return a>i||i<0||(a<0&&(a=i),!isFinite(a))?[]:[e[0]+o[0]*a,e[1]+o[1]*a,e[2]+o[2]*a]}function If(e,{space:t}={}){if(e=G(e),t||=e.space,t=K.get(t),t.isUnbounded)return Y(e,t);let n=Y(e,Bl),[r,i,a]=n.coords;if(r>=1){let n=Y(Nf.WHITE,t);return n.alpha=e.alpha,Y(n,t)}if(r<=0){let n=Y(Nf.BLACK,t);return n.alpha=e.alpha,Y(n,t)}let o=t,s=t.rgbGamut;if(s!==void 0&&(t=s),!Jc(t,J))throw Error(`An RGB gamut is required`);let[c,l]=Object.values(t.coords)[0].range,u=[l,l,l],d=t.linearGamut;d!==void 0&&(l=Y({space:t,coords:u,alpha:e.alpha},d).coords[0],u=[l,l,l],t=d,c=Object.values(t.coords)[0].range[0]);let f=[c,c,c],p=Y(n,t);if(!p.coords.every(e=>c<=e&&e<=l)){let e=Y({space:Bl,coords:[r,0,a]},t).coords,n=c+1e-12,i=l-1e-12,o=p.coords;for(let s=0;s<4;s++){if(s){let e=Y(p,Bl);e.coords[0]=r,e.coords[2]=a,p=Y(e,t)}let c=Ff(e,p.coords,f,u);if(c.length===0){p.coords=[...o];break}s&&p.coords.every(e=>n<e&&e<i)&&(e=[...p.coords]),o=c,p.coords=[...c]}}p=Y(p,o);let m=Object.values(o.coords);return p.coords=p.coords.map((e,t)=>{if(`range`in m[t]){let[n,r]=m[t].range;return Wc(n,e,r)}return e}),p}var Lf=class extends K{constructor(e){let t=K.get(e.base),n=e.chroma??`c`,r=Object.keys(t.coords),i=r.indexOf(n);if(i===-1)throw TypeError(`GamutRelativeColorSpace needs a "${n}" coordinate, got ${t.id}`);let a=Object.fromEntries(Object.entries(t.coords).map(([e,t])=>[e,{...t}]));a[n].range=[0,1],delete a[n].refRange,e.coords??=a,e.formats??={color:{coords:r.map(e=>{if(t.coords[e].type===`angle`)return`<number> | <angle>`;let[r,i]=t.coords[e].range??t.coords[e].refRange??[];return e===n||r===0&&i===1?`<percentage> | <number>`:`<number> | <percentage>`})}},super(e),this.chromaIndex=i,this.method=`${t.id}.${n}`;let o=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...o.map(e=>t.from(this.gamutSpace,e)[this.chromaIndex]||0))}maxChroma(e){let t=[...e];return t[this.chromaIndex]=this.oogChroma,Mf({space:this.base,coords:t},{space:this.gamutSpace,method:this.method,deltaEMethod:`OK`,jnd:0}).coords[this.chromaIndex]}toBase(e){return e=[...e],e.some((e,t)=>t!==this.chromaIndex&&H(e))?e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null):H(e[this.chromaIndex])||(e[this.chromaIndex]*=this.maxChroma(e)),e}fromBase(e){if(e=[...e],e.some((e,t)=>t!==this.chromaIndex&&H(e)))e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null);else if(!H(e[this.chromaIndex])){let t=this.maxChroma(e);e[this.chromaIndex]=t?e[this.chromaIndex]/t:0}return e}};function Rf(e,t={}){if(Array.isArray(e))return e.map(e=>Rf(e,t));let{cssProperty:n=`background-color`,element:r,...i}=t,a=null;try{return G(e,i)}catch(e){a=e}let{CSS:o,getComputedStyle:s}=globalThis;if(Lc(e)&&r&&o&&s&&o.supports(n,e)){let t=r.style[n];e!==t&&(r.style[n]=e);let o=s(r).getPropertyValue(n);if(e!==t&&(r.style[n]=t),o!==e)try{return G(o,i)}catch(e){a=e}else a={message:`Color value is a valid CSS color, but it could not be resolved :(`}}return t.errorMeta&&(t.errorMeta.error=a),null}function zf(e,t={}){let{precision:n=il.precision,format:r,inGamut:i=!0,coords:a,alpha:o,commas:s}=t,c,l=G(e),u=r,d=l.parseMeta;d&&!r&&(d.format.canSerialize()&&(r=d.format,u=d.formatId),a??=d.types,o??=d.alphaType,s??=d.commas),u&&(r=l.space.getFormat(r)??K.findFormat(u)),r||(r=l.space.getFormat(`default`)??K.DEFAULT_FORMAT,u=r.name),r&&r.space&&r.space!==l.space&&(l=Y(l,r.space));let f=l.coords.slice();if(i||=r.toGamut,i&&!Ll(l)&&(f=Mf(Ul(l),i===!0?void 0:i).coords),r.type===`custom`){if(r.serialize)c=r.serialize(f,l.alpha,t);else throw TypeError(`format ${u} can only be used to parse colors, not for serialization`)}else{let e=r.name||`color`,t=r.serializeCoords(f,n,a);if(e===`color`){let e=r.id||r.ids?.[0]||l.space.cssId||l.space.id;t.unshift(e)}let i=l.alpha;o!==void 0&&typeof o!=`object`&&(o=typeof o==`string`?{type:o}:{include:o});let u=o?.type??`<number>`,d=o?.include===!0||r.alpha===!0||o?.include!==!1&&r.alpha!==!1&&i<1,p=``;if(s??=r.commas,d){if(n!==null){let e;u===`<percentage>`&&(e=`%`,i*=100),i=zc(i,{precision:n,unit:e})}p=`${s?`,`:` /`} ${i}`}c=`${e}(${t.join(s?`, `:` `)}${p})`}return c}var Bf={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},Vf=new J({id:`rec2020-linear`,cssId:`--rec2020-linear`,name:`Linear REC.2020`,white:`D65`,M:Bf}),Hf=new J({id:`rec2020`,name:`REC.2020`,base:Vf,linearGamut:Vf,toBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**2.4})},fromBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**(1/2.4)})}}),Uf=new J({id:`p3-linear`,cssId:`display-p3-linear`,name:`Linear P3`,white:`D65`,M:{toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]}}),Wf={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},Gf=new J({id:`srgb-linear`,name:`Linear sRGB`,white:`D65`,M:Wf}),Kf={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},qf=[,,,].fill(`<percentage> | <number>[0, 255]`),Jf=[,,,].fill(`<number>[0, 255]`),Yf=new J({id:`srgb`,name:`sRGB`,base:Gf,linearGamut:Gf,fromBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n>.0031308?t*(1.055*n**(1/2.4)-.055):12.92*e}),toBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n<=.04045?e/12.92:t*((n+.055)/1.055)**2.4}),formats:{rgb:{coords:qf},rgb_number:{name:`rgb`,commas:!0,coords:Jf,alpha:!1},color:{},rgba:{coords:qf,commas:!0,alpha:!0},rgba_number:{name:`rgba`,commas:!0,coords:Jf},hex:{type:`custom`,toGamut:!0,test:e=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),parse(e){e.length<=5&&(e=e.replace(/[a-f0-9]/gi,`$&$&`));let t=[];return e.replace(/[a-f0-9]{2}/gi,e=>{t.push(parseInt(e,16)/255)}),{spaceId:`srgb`,coords:t.slice(0,3),alpha:t.slice(3)[0]}},serialize:(e,t,{collapse:n=!0,alpha:r}={})=>{(r!==!1&&t<1||r===!0)&&e.push(t),e=e.map(e=>Math.round(e*255));let i=n&&e.every(e=>e%17==0);return`#`+e.map(e=>i?(e/17).toString(16):e.toString(16).padStart(2,`0`)).join(``)}},keyword:{type:`custom`,test:e=>/^[a-z]+$/i.test(e),parse(e){e=e.toLowerCase();let t={spaceId:`srgb`,coords:null,alpha:1};if(e===`transparent`?(t.coords=Kf.black,t.alpha=0):t.coords=Kf[e],t.coords)return t}}}}),Xf=new J({id:`p3`,cssId:`display-p3`,name:`P3`,base:Uf,linearGamut:Uf,fromBase:Yf.fromBase,toBase:Yf.toBase});il.display_space=Yf;var Zf;if(typeof CSS<`u`&&CSS.supports)for(let e of[Cl,Hf,Xf]){let t=zf({space:e,coords:e.getMinCoords(),alpha:1});if(CSS.supports(`color`,t)){il.display_space=e;break}}function Qf(e,{space:t,supports:n=globalThis.CSS?.supports,...r}={}){e=G(e);let i=zf(e,r);if(!n||n(`color`,i)||!il.display_space)i=new String(i),i.color=e;else{let a=e;if((e.coords.some(H)||H(e.alpha))&&!(Zf??=n(`color`,`hsl(none 50% 50%)`))&&(a=Ul(e),a.coords=a.coords.map(U),a.alpha=U(a.alpha),i=zf(a,r),n(`color`,i)))return i=new String(i),i.color=a,i;if(t===void 0){t=a.space;let e=t.displaySpaces??t.bases;!t.displaySpaces&&!t.id.startsWith(`xyz-`)&&(e=e.filter(e=>!e.id.startsWith(`xyz-`)));for(let t of e){let e=Y(a,t),o=zf(e,r);if(n(`color`,o))return i=new String(o),i.color=e,i}t=il.display_space}a=Y(a,t),i=new String(zf(a,r)),i.color=a}return i}function $f(e,t,{space:n,hue:r=`shorter`}={}){e=G(e),n||=e.space,n=K.get(n);let i=Object.values(n.coords);[e,t]=[e,t].map(e=>Y(e,n));let[a,o]=[e,t].map(e=>e.coords),s=a.map((e,t)=>{let n=i[t],a=o[t];return n.type===`angle`&&([e,a]=Tl(r,[e,a])),ep(e,a)}),c=ep(e.alpha,t.alpha);return{space:n,coords:s,alpha:c}}function ep(e,t){return H(e)||H(t)?e===t?null:0:e-t}function tp(e,t){return e=G(e),t=G(t),e.space===t.space&&e.alpha===t.alpha&&e.coords.every((e,n)=>e===t.coords[n])}var np=s({getLuminance:()=>rp,register:()=>ap,setLuminance:()=>ip});function rp(e){return zl(e,[q,`y`])}function ip(e,t){Hl(e,[q,`y`],t)}function ap(e){Object.defineProperty(e.prototype,"luminance",{get(){return rp(this)},set(e){ip(this,e)}})}function op(e,t){e=G(e),t=G(t);let n=Math.max(rp(e),0),r=Math.max(rp(t),0);return r>n&&([n,r]=[r,n]),(n+.05)/(r+.05)}var sp=.56,cp=.57,lp=.62,up=.65,dp=.022,fp=1.414,pp=.1,mp=5e-4,hp=1.14,gp=.027,_p=1.14;function vp(e){return e>=dp?e:e+(dp-e)**fp}function yp(e){return(e<0?-1:1)*Math.abs(e)**2.4}function bp(e,t){t=G(t),e=G(e);let n,r,i,a,o,s;t=Y(t,`srgb`),[a,o,s]=t.coords.map(e=>H(e)?0:e);let c=yp(a)*.2126729+yp(o)*.7151522+yp(s)*.072175;e=Y(e,`srgb`),[a,o,s]=e.coords.map(e=>H(e)?0:e);let l=yp(a)*.2126729+yp(o)*.7151522+yp(s)*.072175,u=vp(c),d=vp(l),f=d>u;return Math.abs(d-u)<mp?r=0:f?(n=d**sp-u**cp,r=n*hp):(n=d**up-u**lp,r=n*_p),i=Math.abs(r)<pp?0:r>0?r-gp:r+gp,i*100}function xp(e,t){e=G(e),t=G(t);let n=Math.max(rp(e),0),r=Math.max(rp(t),0);r>n&&([n,r]=[r,n]);let i=n+r;return i===0?0:(n-r)/i}var Sp=5e4;function Cp(e,t){e=G(e),t=G(t);let n=Math.max(rp(e),0),r=Math.max(rp(t),0);return r>n&&([n,r]=[r,n]),r===0?Sp:(n-r)/r}function wp(e,t){e=G(e),t=G(t);let n=zl(e,[Cl,`l`]),r=zl(t,[Cl,`l`]);return Math.abs(n-r)}var Tp=216/24389,Ep=24/116,Dp=24389/27,Op=cl.D65,kp=new K({id:`lab-d65`,name:`Lab D65`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Op,base:q,fromBase(e){let t=e.map((e,t)=>e/Op[t]).map(e=>e>Tp?Math.cbrt(e):(Dp*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let t=[];return t[1]=(e[0]+16)/116,t[0]=e[1]/500+t[1],t[2]=t[1]-e[2]/200,[t[0]>Ep?t[0]**3:(116*t[0]-16)/Dp,e[0]>8?((e[0]+16)/116)**3:e[0]/Dp,t[2]>Ep?t[2]**3:(116*t[2]-16)/Dp].map((e,t)=>e*Op[t])},formats:{"lab-d65":{coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),Ap=5**.5*.5+.5;function jp(e,t){e=G(e),t=G(t);let n=zl(e,[kp,`l`]),r=zl(t,[kp,`l`]),i=Math.abs(n**+Ap-r**+Ap)**(1/Ap)*Math.SQRT2-40;return i<7.5?0:i}var Mp=s({contrastAPCA:()=>bp,contrastDeltaPhi:()=>jp,contrastLstar:()=>wp,contrastMichelson:()=>xp,contrastWCAG21:()=>op,contrastWeber:()=>Cp});function Np(e,t,n){Lc(n)&&(n={algorithm:n});let{algorithm:r,...i}=n||{};if(!r){let e=Object.keys(Mp).map(e=>e.replace(/^contrast/,``)).join(`, `);throw TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${e}`)}e=G(e),t=G(t);for(let n in Mp)if(`contrast`+r.toLowerCase()===n.toLowerCase())return Mp[n](e,t,i);throw TypeError(`Unknown contrast algorithm: ${r}`)}var Pp=s({register:()=>Lp,uv:()=>Fp,xy:()=>Ip});function Fp(e){let[t,n,r]=Rl(e,q),i=t+15*n+3*r;return[4*t/i,9*n/i]}function Ip(e){let[t,n,r]=Rl(e,q),i=t+n+r;return[t/i,n/i]}function Lp(e){Object.defineProperty(e.prototype,"uv",{get(){return Fp(this)}}),Object.defineProperty(e.prototype,"xy",{get(){return Ip(this)}})}function Rp(e,t,n={}){Lc(n)&&(n={method:n});let{method:r=il.deltaE,...i}=n;for(let n in kf)if(`deltae`+r.toLowerCase()===n.toLowerCase())return kf[n](e,t,i);throw TypeError(`Unknown deltaE method: ${r}`)}var zp=s({darken:()=>Vp,lighten:()=>Bp});function Bp(e,t=.25){return Hl(e,[K.get(`oklch`,`lch`),`l`],e=>e*(1+t))}function Vp(e,t=.25){return Hl(e,[K.get(`oklch`,`lch`),`l`],e=>e*(1-t))}Bp.returns=`color`,Vp.returns=`color`;var Hp=s({isRange:()=>qp,mix:()=>Up,range:()=>Gp,register:()=>Jp,steps:()=>Wp});function Up(e,t,n,r={}){return[e,t]=[G(e),G(t)],Rc(n)===`object`&&([n,r]=[.5,n]),Gp(e,t,r)(n??.5)}function Wp(e,t,n={}){let r;qp(e)&&([r,n]=[e,t],[e,t]=r.rangeArgs.colors);let{maxDeltaE:i,deltaEMethod:a,steps:o=2,maxSteps:s=1e3,...c}=n;r||=([e,t]=[G(e),G(t)],Gp(e,t,c));let l=Rp(e,t,a),u=i>0?Math.max(o,Math.ceil(l/i)+1):o,d=[];if(s!==void 0&&(u=Math.min(u,s)),u===1)d=[{p:.5,color:r(.5)}];else{let e=1/(u-1);d=Array.from({length:u},(t,n)=>{let i=n*e;return{p:i,color:r(i)}})}if(i>0){let e=d.reduce((e,t,n)=>{if(n===0)return 0;let r=Rp(t.color,d[n-1].color,a);return Math.max(e,r)},0);for(;e>i;){e=0;for(let t=1;t<d.length&&d.length<s;t++){let n=d[t-1],i=d[t],o=(i.p+n.p)/2,s=r(o);e=Math.max(e,Rp(s,n.color,a),Rp(s,i.color,a)),d.splice(t,0,{p:o,color:r(o)}),t++}}}return d=d.map(e=>e.color),d}function Gp(e,t,n={}){if(qp(e)){let[n,r]=[e,t];return Gp(...n.rangeArgs.colors,{...n.rangeArgs.options,...r})}let{space:r,outputSpace:i,progression:a,premultiplied:o}=n;e=G(e),t=G(t),e=Ul(e),t=Ul(t);let s={colors:[e,t],options:n};r=r?K.get(r):K.registry[il.interpolationSpace]||e.space,i=i?K.get(i):r,e=Y(e,r),t=Y(t,r),e=Mf(e),t=Mf(t);let c=r.hueId,l=r.hueIndex;if(c){let i=n.hue=n.hue||`shorter`,a=[r,c],[o,s]=[zl(e,a),zl(t,a)];H(o)&&!H(s)?o=s:H(s)&&!H(o)&&(s=o),[o,s]=Tl(i,[o,s]),Hl(e,a,o),Hl(t,a,s)}return H(e.alpha)&&!H(t.alpha)?e.alpha=t.alpha:H(t.alpha)&&!H(e.alpha)&&(t.alpha=e.alpha),o&&(e.coords=Kp(e.coords,e.alpha,l),t.coords=Kp(t.coords,t.alpha,l)),Object.assign(n=>{n=a?a(n):n;let s=e.coords.map((e,r)=>Vc(e,t.coords[r],n)),c=Vc(e.alpha,t.alpha,n),u={space:r,coords:s,alpha:c};return o&&(u.coords=Kp(u.coords,c,l,!0)),i!==r&&(u=Y(u,i)),u},{rangeArgs:s})}function Kp(e,t,n,r=!1){return H(t)||r&&t===0?e:e.map((e,i)=>i===n||H(e)?e:r?e/t:e*t)}function qp(e){return Rc(e)===`function`&&!!e.rangeArgs}il.interpolationSpace=`lab`;function Jp(e){e.defineFunction(`mix`,Up,{returns:`color`}),e.defineFunction(`range`,Gp,{returns:`function<color>`}),e.defineFunction(`steps`,Wp,{returns:`array<color>`})}var Yp=new K({id:`hsl`,name:`HSL`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Yf,rgbGamut:Yf,fromBase:e=>{let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,(n+t)/2],l=t-n;if(l!==0){switch(s=c===0||c===1?0:(t-c)/Math.min(c,1-c),t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return s<0&&(o+=180,s=Math.abs(s)),o>=360&&(o-=360),[o,s*100,c*100]},toBase:e=>{let[t,n,r]=e;t%=360,t<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/30)%12,a=n*Math.min(r,1-r);return r-a*Math.max(-1,Math.min(i-3,9-i,1))}return[i(0),i(8),i(4)]},formats:{hsl:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]},hsla:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`],commas:!0,alpha:!0}}}),Xp=new K({id:`hsl-p3`,cssId:`--hsl-p3`,name:`HSL P3`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Xf,rgbGamut:Xf,fromBase:Yp.fromBase,toBase:Yp.toBase}),Zp=new K({id:`hsl-rec2020`,cssId:`--hsl-rec2020`,name:`HSL Rec.2020`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Hf,rgbGamut:Hf,fromBase:Yp.fromBase,toBase:Yp.toBase}),Qp=new K({id:`hsv`,name:`HSV`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},v:{range:[0,100],name:`Value`}},base:Yf,rgbGamut:Yf,fromBase(e){let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,t],l=t-n;if(l!==0){switch(t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return c&&(s=l/c),o>=360&&(o-=360),[o,s*100,c*100]},toBase(e){let[t,n,r]=e;t%=360,t<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/60)%6;return r-r*n*Math.max(0,Math.min(i,4-i,1))}return[i(5),i(3),i(1)]},formats:{color:{id:`--hsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),$p=new K({id:`hwb`,name:`HWB`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},w:{range:[0,100],name:`Whiteness`},b:{range:[0,100],name:`Blackness`}},base:Qp,rgbGamut:Yf,fromBase(e){let[t,n,r]=e;return[t,r*(100-n)/100,100-r]},toBase(e){let[t,n,r]=e;n/=100,r/=100;let i=n+r;if(i>=1)return[t,0,n/i*100];let a=1-r;return[t,(a===0?0:1-n/a)*100,a*100]},formats:{hwb:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),em=new J({id:`a98rgb-linear`,cssId:`--a98-rgb-linear`,name:`Linear Adobe® 98 RGB compatible`,white:`D65`,M:{toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]}}),tm=new J({id:`a98rgb`,cssId:`a98-rgb`,name:`Adobe® 98 RGB compatible`,base:em,linearGamut:em,toBase:e=>e.map(e=>Math.abs(e)**(563/256)*Math.sign(e)),fromBase:e=>e.map(e=>Math.abs(e)**(256/563)*Math.sign(e))}),nm=new J({id:`prophoto-linear`,cssId:`--prophoto-rgb-linear`,name:`Linear ProPhoto`,white:`D50`,base:vl,M:{toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]}}),rm=1/512,im=.03125,am=new J({id:`prophoto`,cssId:`prophoto-rgb`,name:`ProPhoto`,base:nm,linearGamut:nm,toBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n<im?e/16:t*n**1.8})},fromBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n>=rm?t*n**(1/1.8):16*e})}}),om=1.09929682680944,sm=.018053968510807,cm=new J({id:`--rec2020-oetf`,name:`REC.2020_Scene_Referred`,base:Vf,linearGamut:Vf,referred:`scene`,toBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n<sm*4.5?e/4.5:t*((n+om-1)/om)**(1/.45)})},fromBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n>=sm?t*(om*n**.45-.09929682680944008):4.5*e})}}),lm=new Lf({id:`oklch-p3`,cssId:`--oklch-p3`,name:`OKLCh P3`,base:Bl,gamutSpace:Xf}),um=new Lf({id:`oklch-srgb`,cssId:`--oklch-srgb`,name:`OKLCh sRGB`,base:Bl,gamutSpace:Yf}),dm=new Lf({id:`oklch-rec2020`,cssId:`--oklch-rec2020`,name:`OKLCh Rec.2020`,base:Bl,gamutSpace:Hf}),fm=new Lf({id:`lch-p3`,cssId:`--lch-p3`,name:`LCH P3`,base:El,gamutSpace:Xf}),pm=new Lf({id:`lch-srgb`,cssId:`--lch-srgb`,name:`LCH sRGB`,base:El,gamutSpace:Yf}),mm=new Lf({id:`lch-rec2020`,cssId:`--lch-rec2020`,name:`LCH Rec.2020`,base:El,gamutSpace:Hf}),hm=2*Math.PI,gm={...Pl.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},_m=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],vm=Number.MAX_VALUE,ym=.206,bm=.03,xm=1.206/1.03;function Sm(e,t){let n=e.length;if(n!==t.length)throw Error(`Vectors of size ${n} and ${t.length} are not aligned`);let r=0;return e.forEach((e,n)=>{r+=e*t[n]}),r}function Cm(e){return .5*(xm*e-ym+Math.sqrt((xm*e-ym)*(xm*e-ym)+4*bm*xm*e))}function wm(e){return(e**2+ym*e)/(xm*(e+bm))}function Tm(e){let[t,n]=e;return[n/t,n/(1-t)]}function Em(e,t){return[.11516993+1/(7.4477897+4.1590124*t+e*(-2.19557347+1.75198401*t+e*(-2.13704948-10.02301043*t+e*(-4.24894561+5.38770819*t+4.69891013*e)))),.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(-.27087943+.6122399*t+e*(.00299215-.45399568*t-.14661872*e))))]}function Dm(e,t){let n=V(e,gm.LabtoLMS);return n[0]**=3,n[1]**=3,n[2]**=3,V(n,t,n)}function Om(e,t,n,r){let i=jm(e,t,n,r),a=Dm([1,i*e,i*t],n),o=W(1/Math.max(...a),1/3);return[o,o*i]}function km(e,t,n,r,i,a,o,s){let c;if(s===void 0&&(s=Om(e,t,a,o)),(n-i)*s[1]-(s[0]-i)*r<=0)c=s[1]*i/(r*s[0]+s[1]*(i-n));else{c=s[1]*(i-1)/(r*(s[0]-1)+s[1]*(i-n));let o=n-i,l=r,u=Sm(gm.LabtoLMS[0].slice(1),[e,t]),d=Sm(gm.LabtoLMS[1].slice(1),[e,t]),f=Sm(gm.LabtoLMS[2].slice(1),[e,t]),p=o+l*u,m=o+l*d,h=o+l*f,g=i*(1-c)+c*n,_=c*r,v=g+_*u,ee=g+_*d,te=g+_*f,ne=v**3,re=ee**3,ie=te**3,ae=3*p*v**2,oe=3*m*ee**2,se=3*h*te**2,ce=6*p**2*v,le=6*m**2*ee,ue=6*h**2*te,de=Sm(a[0],[ne,re,ie])-1,fe=Sm(a[0],[ae,oe,se]),pe=Sm(a[0],[ce,le,ue]),me=fe/(fe*fe-.5*de*pe),he=-de*me,ge=Sm(a[1],[ne,re,ie])-1,_e=Sm(a[1],[ae,oe,se]),ve=Sm(a[1],[ce,le,ue]),ye=_e/(_e*_e-.5*ge*ve),be=-ge*ye,xe=Sm(a[2],[ne,re,ie])-1,Se=Sm(a[2],[ae,oe,se]),Ce=Sm(a[2],[ce,le,ue]),we=Se/(Se*Se-.5*xe*Ce),Te=-xe*we;he=me>=0?he:vm,be=ye>=0?be:vm,Te=we>=0?Te:vm,c+=Math.min(he,Math.min(be,Te))}return c}function Am(e,t,n){let[r,i,a]=e,o=Om(i,a,t,n),s=km(i,a,r,1,r,t,n,o),c=Tm(o),l=s/Math.min(r*c[0],(1-r)*c[1]),u=Em(i,a),d=r*u[0],f=(1-r)*u[1],p=.9*l*Math.sqrt(Math.sqrt(1/(1/d**4+1/f**4)));return d=r*.4,f=(1-r)*.8,[Math.sqrt(1/(1/d**2+1/f**2)),p,s]}function jm(e,t,n,r){let i,a,o,s,c,l,u,d;Sm(r[0][0],[e,t])>1?([i,a,o,s,c]=r[0][1],[l,u,d]=n[0]):Sm(r[1][0],[e,t])>1?([i,a,o,s,c]=r[1][1],[l,u,d]=n[1]):([i,a,o,s,c]=r[2][1],[l,u,d]=n[2]);let f=i+a*e+o*t+s*e**2+c*e*t,p=Sm(gm.LabtoLMS[0].slice(1),[e,t]),m=Sm(gm.LabtoLMS[1].slice(1),[e,t]),h=Sm(gm.LabtoLMS[2].slice(1),[e,t]),g=1+f*p,_=1+f*m,v=1+f*h,ee=g**3,te=_**3,ne=v**3,re=3*p*g**2,ie=3*m*_**2,ae=3*h*v**2,oe=6*p**2*g,se=6*m**2*_,ce=6*h**2*v,le=l*ee+u*te+d*ne,ue=l*re+u*ie+d*ae,de=l*oe+u*se+d*ce;return f-=le*ue/(ue**2-.5*le*de),f}function Mm(e,t,n){let[r,i,a]=e,o=wm(a),s=null,c=null;if(r=wl(r)/360,o!==0&&o!==1&&i!==0){let e=Math.cos(hm*r),a=Math.sin(hm*r),[l,u,d]=Am([o,e,a],t,n),f=.8,p,m,h,g;i<f?(p=1.25*i,m=0,h=f*l,g=1-h/u):(p=5*(i-.8),m=u,h=.2*u**2*1.25**2/l,g=1-h/(d-u));let _=m+p*h/(1-g*p);s=_*e,c=_*a}return[o,s,c]}function Nm(e,t,n){let r=e[0],i=0,a=Cm(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/hm;if(a!==0&&a!==1&&o!==0){let[a,s,c]=Am([r,e[1]/o,e[2]/o],t,n),l=.8,u,d,f,p;o<s?(d=l*a,f=1-d/s,p=o/(d+f*o),i=p*l):(u=s,d=.2*s**2*1.25**2/a,f=1-d/(c-s),p=(o-u)/(d+f*(o-u)),i=l+.2*p)}let c=Math.abs(i)<1e-4;return c||a===0||Math.abs(1-a)<1e-7?(s=null,c||(i=0)):s=wl(s*360),[s,i,a]}var Pm=new K({id:`okhsl`,name:`Okhsl`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},l:{range:[0,1],name:`Lightness`}},base:Pl,gamutSpace:`self`,M:gm,fromBase(e){return Nm(e,gm.toSRGBLinear,_m)},toBase(e){return Mm(e,gm.toSRGBLinear,_m)},formats:{color:{id:`--okhsl`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});Pm.rgbGamut=new J({id:`okhsl-prism`,cssId:`--okhsl-prism`,name:`Okhsl Prism`,base:Pm,fromBase(e){return Yp.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=Yp.fromBase(e);return t[1]/=100,t[2]/=100,t}});var Fm=new K({id:`oklrab`,name:`Oklrab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:Pl,fromBase(e){return[Cm(e[0]),e[1],e[2]]},toBase(e){return[wm(e[0]),e[1],e[2]]},formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[-1,1]`,`<number> | <percentage>[-1,1]`]}}}),Im=new K({id:`oklrch`,name:`Oklrch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:Fm,fromBase:El.fromBase,toBase:El.toBase,formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[0,1]`,`<number> | <angle>`]}}}),Lm={toSRGBLinear:Pm.M.toSRGBLinear};function Rm(e,t,n){let[r,i,a]=e;r=wl(r)/360;let o=wm(a),s=null,c=null;if(o!==0&&i!==0){let e=Math.cos(hm*r),l=Math.sin(hm*r),[u,d]=Tm(Om(e,l,t,n)),f=.5,p=1-f/u,m=1-i*f/(f+d-d*p*i),h=i*d*f/(f+d-d*p*i);o=a*m;let g=a*h,_=wm(m),v=h*_/m,ee=wm(o);g=g*ee/o,o=ee;let[te,ne,re]=Dm([_,e*v,l*v],t),ie=W(1/Math.max(Math.max(te,ne),Math.max(re,0)),1/3);o*=ie,g*=ie,s=g*e,c=g*l}return[o,s,c]}function zm(e,t,n){let r=e[0],i=0,a=Cm(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/hm;if(r!==0&&r!==1&&o!==0){let s=e[1]/o,c=e[2]/o,[l,u]=Tm(Om(s,c,t,n)),d=.5,f=1-d/l,p=u/(o+r*u),m=p*r,h=p*o,g=wm(m),_=h*g/m,[v,ee,te]=Dm([g,s*_,c*_],t),ne=W(1/Math.max(Math.max(v,ee),Math.max(te,0)),1/3);r/=ne,o/=ne,o=o*Cm(r)/r,r=Cm(r),a=r/m,i=(d+u)*h/(u*d+u*f*h)}return s=Math.abs(i)<1e-4||a===0?null:wl(s*360),[s,i,a]}var Bm=new K({id:`okhsv`,name:`Okhsv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},v:{range:[0,1],name:`Value`}},base:Pl,gamutSpace:`self`,M:Lm,fromBase(e){return zm(e,Lm.toSRGBLinear,_m)},toBase(e){return Rm(e,Lm.toSRGBLinear,_m)},formats:{color:{id:`--okhsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});Bm.rgbGamut=new J({id:`okhsv-prism`,cssId:`--okhsv-prism`,name:`Okhsv Prism`,base:Bm,fromBase(e){return Yp.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=Yp.fromBase(e);return t[1]/=100,t[2]/=100,t}});var Vm=cl.D65,Hm=216/24389,Um=24389/27,[Wm,Gm]=Fp({space:q,coords:Vm}),Km=new K({id:`luv`,name:`Luv`,coords:{l:{refRange:[0,100],name:`Lightness`},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:Vm,base:q,fromBase(e){let t=[U(e[0]),U(e[1]),U(e[2])],n=t[1],[r,i]=Fp({space:q,coords:t});if(!Number.isFinite(r)||!Number.isFinite(i))return[0,0,0];let a=n<=Hm?Um*n:116*Math.cbrt(n)-16;return[a,13*a*(r-Wm),13*a*(i-Gm)]},toBase(e){let[t,n,r]=e;if(t===0||H(t))return[0,0,0];n=U(n),r=U(r);let i=n/(13*t)+Wm,a=r/(13*t)+Gm,o=t<=8?t/Um:((t+16)/116)**3;return[o*(9*i/(4*a)),o,o*((12-3*i-20*a)/(4*a))]},formats:{color:{id:`--luv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),qm=new K({id:`lchuv`,name:`LChuv`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,220],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Km,fromBase:El.fromBase,toBase:El.toBase,formats:{color:{id:`--lchuv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),Jm=216/24389,Ym=24389/27,Xm=Wf.fromXYZ,Zm=Xm[0][0],Qm=Xm[0][1],$m=Xm[0][2],eh=Xm[1][0],th=Xm[1][1],nh=Xm[1][2],rh=Xm[2][0],ih=Xm[2][1],ah=Xm[2][2];function oh(e,t,n){let r=t/(Math.sin(n)-e*Math.cos(n));return r<0?1/0:r}function sh(e){let t=(e+16)**3/1560896,n=t>Jm?t:e/Ym,r=n*(284517*Zm-94839*$m),i=n*(838422*$m+769860*Qm+731718*Zm),a=n*(632260*$m-126452*Qm),o=n*(284517*eh-94839*nh),s=n*(838422*nh+769860*th+731718*eh),c=n*(632260*nh-126452*th),l=n*(284517*rh-94839*ah),u=n*(838422*ah+769860*ih+731718*rh),d=n*(632260*ah-126452*ih);return{r0s:r/a,r0i:i*e/a,r1s:r/(a+126452),r1i:(i-769860)*e/(a+126452),g0s:o/c,g0i:s*e/c,g1s:o/(c+126452),g1i:(s-769860)*e/(c+126452),b0s:l/d,b0i:u*e/d,b1s:l/(d+126452),b1i:(u-769860)*e/(d+126452)}}function ch(e,t){let n=t/360*Math.PI*2,r=oh(e.r0s,e.r0i,n),i=oh(e.r1s,e.r1i,n),a=oh(e.g0s,e.g0i,n),o=oh(e.g1s,e.g1i,n),s=oh(e.b0s,e.b0i,n),c=oh(e.b1s,e.b1i,n);return Math.min(r,i,a,o,s,c)}var lh=new K({id:`hsluv`,name:`HSLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:qm,gamutSpace:Yf,rgbGamut:Yf,fromBase(e){let[t,n,r]=[U(e[0]),U(e[1]),U(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?(i=0,t=0):i=n/ch(sh(t),r)*100,[r,i,t]},toBase(e){let[t,n,r]=[U(e[0]),U(e[1]),U(e[2])],i;return r>99.9999999?(r=100,i=0):r<1e-8?(r=0,i=0):i=ch(sh(r),t)/100*n,[r,i,t]},formats:{color:{id:`--hsluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),uh=Wf.fromXYZ;uh[0][0],uh[0][1],uh[0][2],uh[1][0],uh[1][1],uh[1][2],uh[2][0],uh[2][1],uh[2][2];function dh(e,t){return Math.abs(t)/Math.sqrt(e**2+1)}function fh(e){let t=dh(e.r0s,e.r0i),n=dh(e.r1s,e.r1i),r=dh(e.g0s,e.g0i),i=dh(e.g1s,e.g1i),a=dh(e.b0s,e.b0i),o=dh(e.b1s,e.b1i);return Math.min(t,n,r,i,a,o)}var ph=new K({id:`hpluv`,name:`HPLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:qm,gamutSpace:`self`,fromBase(e){let[t,n,r]=[U(e[0]),U(e[1]),U(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?(i=0,t=0):i=n/fh(sh(t))*100,[r,i,t]},toBase(e){let[t,n,r]=[U(e[0]),U(e[1]),U(e[2])],i;return r>99.9999999?(r=100,i=0):r<1e-8?(r=0,i=0):i=fh(sh(r))/100*n,[r,i,t]},formats:{color:{id:`--hpluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});ph.rgbGamut=new J({id:`hpluv-prism`,cssId:`--hpluv-prism`,name:`HPLuv Prism`,base:ph,fromBase(e){return Yp.toBase(e)},toBase(e){return Yp.fromBase(e)}});var mh=.021,hh=Math.sqrt(mh/3),gh=hh*hh*hh,_h=.978,vh=.058,yh=264.5*Math.PI/180,bh=.7,xh=.37,Sh={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},Ch=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],wh=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],Th=Ch.length;function Eh(e){let t=e/(2*gh),n=2*hh*Math.sinh(Math.asinh(t)/3),r=n*n*n+mh*n-e,i=3*n*n+mh,a=6*n,o=2*i*i-r*a;return Math.abs(o)>1e-30&&(n-=2*r*i/o),n}function Dh(e){return e*e*e+mh*e}function Oh(e){let t=Math.max(0,Math.min(1,(e-xh)/.63));return Math.sin(Math.PI*t)**2}function kh(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=Oh(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=a-yh;o-=Math.round(o/(2*Math.PI))*2*Math.PI;let s=Math.exp(-.5*(o/bh)**2),c=a+vh*i*s;return[r*Math.cos(c),r*Math.sin(c)]}function Ah(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=Oh(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=bh*bh,s=vh*i,c=a;for(let e=0;e<8;e++){let e=c-yh;e-=Math.round(e/(2*Math.PI))*2*Math.PI;let t=Math.exp(-.5*e*e/o),n=c+s*t-a,r=1+s*t*(-e/o),i=s*t*(-1/o+e*e/(o*o)),l=2*r*r-n*i;Math.abs(l)>1e-30&&(c-=2*n*r/l)}return[r*Math.cos(c),r*Math.sin(c)]}function jh(e){if(e<=0||e>=1)return e;let t=0,n=Th-1;for(;n-t>1;){let r=t+n>>1;Ch[r]<=e?t=r:n=r}let r=(e-Ch[t])/(Ch[n]-Ch[t]);return wh[t]+r*(wh[n]-wh[t])}function Mh(e){if(e<=wh[0]||e>=wh[Th-1])return e;let t=0,n=Th-1;for(;n-t>1;){let r=t+n>>1;wh[r]<=e?t=r:n=r}let r=(e-wh[t])/(wh[n]-wh[t]);return Ch[t]+r*(Ch[n]-Ch[t])}var Nh=new K({id:`helmgen`,name:`HelmGen`,cssId:`--helmgen`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:`D65`,base:q,M:Sh,fromBase(e){let t=V(e,Sh.M1),n=Eh(Math.max(t[0],0)),r=Eh(Math.max(t[1],0)),i=Eh(Math.max(t[2],0));{let e=(n+r+i)/3,t=(Math.max(n,r,i)-Math.min(n,r,i))/Math.max(Math.abs(e),1e-30),a=Math.exp(-((t/1e-5)**2));n+=a*(e-n),r+=a*(e-r),i+=a*(e-i)}let[a,o,s]=V([n,r,i],Sh.M2);{let e=Math.sqrt(o*o+s*s);if(e>1e-12){let t=e**+_h/e;o*=t,s*=t}}return a=jh(a),[o,s]=kh(a,o,s),[a,o,s]},toBase(e){let[t,n,r]=e;[n,r]=Ah(t,n,r),t=Mh(t);{let e=Math.sqrt(n*n+r*r);if(e>1e-12){let t=e**(1/_h)/e;n*=t,r*=t}}let[i,a,o]=V([t,n,r],Sh.M2_INV);{let e=(i+a+o)/3,t=(Math.max(i,a,o)-Math.min(i,a,o))/Math.max(Math.abs(e),1e-30),n=Math.exp(-((t/1e-5)**2));i+=n*(e-i),a+=n*(e-a),o+=n*(e-o)}return V([Dh(i),Dh(a),Dh(o)],Sh.M1_INV)}}),Ph=new K({id:`helmgenlch`,name:`HelmGenLCh`,cssId:`--helmgenlch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.65],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:Nh,fromBase:El.fromBase,toBase:El.toBase}),Fh=new J({id:`rec2100-linear`,name:`Linear REC.2100`,white:`D65`,M:Bf}),Ih=203,Lh=2610/2**14,Rh=2**14/2610,zh=2523/32,Bh=32/2523,Vh=.8359375,Hh=2413/128,Uh=18.6875,Wh=new J({id:`rec2100pq`,cssId:`rec2100-pq`,name:`REC.2100-PQ`,base:Fh,linearGamut:Fh,toBase(e){return e.map(function(e){return(Math.max(e**Bh-Vh,0)/(Hh-Uh*e**Bh))**Rh*1e4/Ih})},fromBase(e){return e.map(function(e){let t=Math.max(e*Ih/1e4,0);return((Vh+Hh*t**Lh)/(1+Uh*t**Lh))**zh})}}),Gh=.17883277,Kh=.28466892,qh=.55991073,Jh=3.7743,Yh=new J({id:`rec2100hlg`,cssId:`rec2100-hlg`,name:`REC.2100-HLG`,referred:`scene`,base:Fh,linearGamut:Fh,toBase(e){return e.map(function(e){return e<=.5?e**2/3*Jh:(Math.exp((e-qh)/Gh)+Kh)/12*Jh})},fromBase(e){return e.map(function(e){return e/=Jh,e<=1/12?W(3*e,.5):Gh*Math.log(12*e-Kh)+qh})}}),Xh={};rl.add(`chromatic-adaptation-start`,e=>{e.options.method&&(e.M=Qh(e.W1,e.W2,e.options.method))}),rl.add(`chromatic-adaptation-end`,e=>{e.M||=Qh(e.W1,e.W2,e.options.method)});function Zh({id:e,toCone_M:t,fromCone_M:n}){Xh[e]=arguments[0]}function Qh(e,t,n=`Bradford`){let r=Xh[n],[i,a,o]=Pc(r.toCone_M,e),[s,c,l]=Pc(r.toCone_M,t),u=Pc([[s/i,0,0],[0,c/a,0],[0,0,l/o]],r.toCone_M);return Pc(r.fromCone_M,u)}Zh({id:`von Kries`,toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),Zh({id:`Bradford`,toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),Zh({id:`CAT02`,toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),Zh({id:`CAT16`,toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(cl,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),cl.ACES=[.32168/.33767,1,.34065/.33767];var $h=new J({id:`acescg`,cssId:`--acescg`,name:`ACEScg`,coords:{r:{range:[0,65504],name:`Red`},g:{range:[0,65504],name:`Green`},b:{range:[0,65504],name:`Blue`}},referred:`scene`,white:cl.ACES,M:{toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]}}),eg=2**-16,tg=-.35828683,ng=(Math.log2(65504)+9.72)/17.52,rg=new J({id:`acescc`,cssId:`--acescc`,name:`ACEScc`,coords:{r:{range:[tg,ng],name:`Red`},g:{range:[tg,ng],name:`Green`},b:{range:[tg,ng],name:`Blue`}},referred:`scene`,base:$h,linearGamut:$h,toBase(e){return e.map(function(e){return e<=-.3013698630136986?(2**(e*17.52-9.72)-eg)*2:e<ng?2**(e*17.52-9.72):65504})},fromBase(e){return e.map(function(e){return e<=0?(Math.log2(eg)+9.72)/17.52:e<eg?(Math.log2(eg+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),ig=s({A98RGB:()=>tm,A98RGB_Linear:()=>em,ACEScc:()=>rg,ACEScg:()=>$h,CAM16_JMh:()=>Vu,HCT:()=>Xu,HPLuv:()=>ph,HSL:()=>Yp,HSL_P3:()=>Xp,HSL_REC2020:()=>Zp,HSLuv:()=>lh,HSV:()=>Qp,HWB:()=>$p,HelmGen:()=>Nh,HelmGenLCh:()=>Ph,Helmlab:()=>xf,ICTCP:()=>yu,JzCzHz:()=>lu,Jzazbz:()=>cu,LCH:()=>El,LCH_P3:()=>fm,LCH_REC_2020:()=>mm,LCH_sRGB:()=>pm,LCHuv:()=>qm,Lab:()=>Cl,Lab_D65:()=>kp,Luv:()=>Km,OKLCH:()=>Bl,OKLCH_P3:()=>lm,OKLCH_REC_2020:()=>dm,OKLCH_sRGB:()=>um,OKLab:()=>Pl,OKLrCH:()=>Im,OKLrab:()=>Fm,Okhsl:()=>Pm,Okhsv:()=>Bm,P3:()=>Xf,P3_Linear:()=>Uf,ProPhoto:()=>am,ProPhoto_Linear:()=>nm,REC_2020:()=>Hf,REC_2020_Linear:()=>Vf,REC_2020_Scene_Referred:()=>cm,REC_2100_HLG:()=>Yh,REC_2100_Linear:()=>Fh,REC_2100_PQ:()=>Wh,XYZ_ABS_D65:()=>Yl,XYZ_D50:()=>vl,XYZ_D65:()=>q,sRGB:()=>Yf,sRGB_Linear:()=>Gf}),ag=class e{constructor(...e){let t;if(e.length===1){let n={};typeof e[0]==`object`&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),t=G(e[0],{parseMeta:n}),n.format&&(this.parseMeta=n)}let n,r,i;t?(n=t.space||t.spaceId,r=t.coords,i=t.alpha):[n,r,i]=e,Object.defineProperty(this,"space",{value:K.get(n),writable:!1,enumerable:!0,configurable:!0}),this.coords=r?r.slice():[0,0,0],this.alpha=H(i)?i:i===void 0?1:Wc(0,i,1);for(let e in this.space.coords)Object.defineProperty(this,e,{get:()=>this.get(e),set:t=>this.set(e,t)})}get spaceId(){return this.space.id}clone(){return new e(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...t){let n=Qf(this,...t);return n.color=new e(n.color),n}static get(t,...n){return Jc(t,this)?t:new e(t,...n)}static try(t,n){if(Jc(t,this))return t;let r=Rf(t,n);return r?new e(r):null}static defineFunction(t,n,r=n){let{instance:i=!0,returns:a}=r,o=function(...t){let r=n(...t);if(a===`color`)r=e.get(r);else if(a===`function<color>`){let t=r;r=function(...n){let r=t(...n);return e.get(r)},Object.assign(r,t)}else a===`array<color>`&&(r=r.map(t=>e.get(t)));return r};t in e||(e[t]=o),i&&(e.prototype[t]=function(...e){return o(this,...e)})}static defineFunctions(t){for(let n in t)e.defineFunction(n,t[n],t[n])}static extend(t){if(t.register)t.register(e);else for(let n in t)e.defineFunction(n,t[n])}};ag.defineFunctions({get:zl,getAll:Rl,set:Hl,setAll:Vl,to:Y,equals:tp,inGamut:Ll,toGamut:Mf,distance:Wl,deltas:$f,toString:zf}),Object.assign(ag,{util:Ic,hooks:rl,WHITES:cl,Space:K,spaces:K.registry,parse:dl,defaults:il});for(let e of Object.keys(ig))K.register(ig[e]);for(let e in K.registry)og(e,K.registry[e]);rl.add(`colorspace-init-end`,e=>{og(e.id,e),e.aliases?.forEach(t=>{og(t,e)})});function og(e,t){let n=e.replace(/-/g,`_`);Object.defineProperty(ag.prototype,n,{get(){let n=this.getAll(e);if(typeof Proxy>`u`)return n;let r=new Proxy(n,{has:(e,n)=>{try{return K.resolveCoord([t,n]),!0}catch{}return Reflect.has(e,n)},get:(e,n,i)=>{if(n&&typeof n!=`symbol`&&!(n in e)&&n in r){let{index:r}=K.resolveCoord([t,n]);if(r>=0)return e[r]}return Reflect.get(e,n,i)},set:(n,r,i,a)=>{if(r&&typeof r!=`symbol`&&!(r in n)||Number(r)>=0){let{index:a}=K.resolveCoord([t,r]);if(a>=0)return n[a]=i,this.setAll(e,n),!0}return Reflect.set(n,r,i,a)}});return r},set(t){this.setAll(e,t)},configurable:!0,enumerable:!0})}ag.extend(kf),ag.extend({deltaE:Rp}),Object.assign(ag,{deltaEMethods:kf}),ag.extend(zp),ag.extend({contrast:Np}),ag.extend(Pp),ag.extend(np),ag.extend(Hp),ag.extend(Mp);var sg=ag;function Q(e,t=0){return Math.round(e*10**t)/10**t}function cg(e=0,t=100,n=11){return n<2?[e]:Array.from({length:n},(r,i)=>Math.round((e+(t-e)*(i/(n-1)))*1e4)/1e4)}function lg(e,t){if(t.length===0)return{nearest:NaN,offset:NaN,index:-1};let n=0,r=t.length;for(;n<r;){let i=n+r>>>1;t[i]<e?n=i+1:r=i}let i=n-1,a=n,o=i>=0&&(a>=t.length||Math.abs(t[i]-e)<=Math.abs(t[a]-e))?i:a,s=t[o];return{nearest:s,offset:e-s,index:o}}function ug(e,t,n=`srgb`,r=0,i=1,a=5e-4){for(;i-r>a;){let a=(r+i)/2;new sg(`oklch`,[e,a,t]).inGamut(n)?r=a:i=a}return r}function dg(e,t=Oc,{min:n=0,max:r=100}={min:0,max:100}){let i=((Math.max(n,Math.min(r,e))-n)/(r-n))**t;return n+(r-n)*i}function fg(e,t=Oc,{min:n=0,max:r=100}={min:0,max:100}){let i=((Math.max(n,Math.min(r,e))-n)/(r-n))**(1/t);return n+(r-n)*i}var pg=`:host{min-width:var(--color-palette-min-width,80px);--color-palette-height:120px;--color-palette-padding:16px;--color-palette-gap:4px;--color-palette-oklch-font-size:11px;flex:1;display:block}.swatch{height:var(--color-palette-height);padding:var(--color-palette-padding);justify-content:center;align-items:center;gap:var(--color-palette-gap);font-family:var(--font-mono);text-align:center;flex-direction:column;transition:transform .2s;display:flex;position:relative}.swatch.is-seed{outline-offset:-12px;z-index:1;outline:4px solid #fff6}.token,.oklch,.hex{color:inherit;font:inherit;cursor:pointer;background:0 0;border:none;outline:none;padding:0;transition:opacity .2s}.token:hover,.token:focus-visible,.oklch:hover,.oklch:focus-visible,.hex:hover,.hex:focus-visible{opacity:.8}.token:focus-visible,.oklch:focus-visible,.hex:focus-visible{outline-offset:2px;border-radius:2px;outline:2px solid}.token:active,.oklch:active,.hex:active{opacity:.4;text-decoration:none}.token{text-overflow:ellipsis;white-space:nowrap;max-width:100%;margin-bottom:8px;font-size:12px;font-weight:400;overflow:hidden}.oklch{margin-bottom:8px;font-size:11px;line-height:15px}.hex{text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:400}`,mg=class extends x{constructor(...e){super(...e),this.tokenID=``,this.oklchL=0,this.oklchC=0,this.oklchH=0,this.hex=``,this.isSeed=!1}static{this.styles=g`
    ${h(pg)}
  `}_copyToClipboard(e,t){navigator.clipboard.writeText(e)}render(){let e=this.oklchL>60||this.oklchL>.6&&this.oklchL<=1?`black`:`white`,t=this.hex||`oklch(${this.oklchL}% ${this.oklchC} ${this.oklchH})`,n=Q(this.oklchL*(this.oklchL<=1?100:1),2),r=`oklch(${n}% ${Q(this.oklchC,4)} ${Q(this.oklchH,2)}`;return this.alpha!==void 0&&this.alpha!==1&&(r=`oklch(${n}% ${Q(this.oklchC,4)} ${Q(this.oklchH,2)} / ${Q(this.alpha,4)})`),y`
      <div
        class="swatch ${this.isSeed?`is-seed`:``}"
        style="background-color: ${t}; color: ${e}"
      >
        <button class="token" title="Click to copy CSS variable" @click="${()=>this._copyToClipboard(`--${this.tokenID}`,`CSS variable`)}">
          --${this.tokenID}
        </button>
        <button class="oklch" title="Click to copy OKLCH" @click="${()=>this._copyToClipboard(r,`OKLCH`)}">
          <div>L: ${n}%</div>
          <div>C: ${Q(this.oklchC,4)}</div>
          <div>H: ${Q(this.oklchH,2)}</div>
          ${this.alpha!==void 0&&this.alpha!==1?y`<div>A: ${Q(this.alpha,4)}</div>`:``}
        </button>
        <button class="hex" title="Click to copy HEX" @click="${()=>this._copyToClipboard(this.hex,`HEX`)}">
          ${this.hex}
        </button>
      </div>
    `}};T([C({type:String}),P(`design:type`,Object)],mg.prototype,`tokenID`,void 0),T([C({type:Number}),P(`design:type`,Object)],mg.prototype,`oklchL`,void 0),T([C({type:Number}),P(`design:type`,Object)],mg.prototype,`oklchC`,void 0),T([C({type:Number}),P(`design:type`,Object)],mg.prototype,`oklchH`,void 0),T([C({type:Number}),P(`design:type`,Number)],mg.prototype,`alpha`,void 0),T([C({type:String}),P(`design:type`,Object)],mg.prototype,`hex`,void 0),T([C({type:Boolean}),P(`design:type`,Object)],mg.prototype,`isSeed`,void 0),mg=T([S(`color-palette`)],mg);var hg=class extends x{constructor(...e){super(...e),this._containerWidth=0,this._isSettingsOpen=!1,this._resizeObserver=null}connectedCallback(){super.connectedCallback(),this._resizeObserver=new ResizeObserver(e=>{for(let t of e)this._containerWidth=t.contentRect.width}),this._resizeObserver.observe(this)}disconnectedCallback(){this._resizeObserver?.disconnect(),super.disconnectedCallback()}static{this.styles=g`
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
    .clone-btn:hover:not(:disabled) {
      background: #40a9ff;
    }
    .clone-btn.dark {
      background: #333;
    }
    .clone-btn.dark:hover:not(:disabled) {
      background: #555;
    }
    .clone-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .error-msg {
      color: #ff4d4f;
      padding: 16px 0;
      font-style: italic;
    }
    .settings-bar {
      display: flex;
      align-items: flex-start;
      gap: 12px;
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
  `}_copySCSSVars(e){let t=e.items.map(e=>{let t=e.alpha!==void 0&&e.alpha!==1?` / ${Q(e.alpha,4)}`:``,n=`oklch(${Q(e.oklchL*100,1)}% ${Q(e.oklchC,4)} ${Q(e.oklchH,2)}${t})`;return`$${this.scaleData.scaleName}-${Q(e.step,0)}: ${n}; /* ${e.hex} */;`}).join(`
`);navigator.clipboard.writeText(t)}_copyCSSVars(e){let t=e.items.map(e=>{let t=e.alpha!==void 0&&e.alpha!==1?` / ${Q(e.alpha,4)}`:``,n=`oklch(${Q(e.oklchL*100,1)}% ${Q(e.oklchC,4)} ${Q(e.oklchH,2)}${t})`;return`--${this.scaleData.scaleName}-${Q(e.step,0)}: ${n}; /* ${e.hex} */;`}).join(`
`);navigator.clipboard.writeText(t)}_copyJSONToken(e){let t=this.scaleData.useGlobalConfig?this.globalSettings:this.scaleData,n={$extensions:{"wise-color-settings":{sourceColor:this.scaleData.sourceColor,sourceFormat:this.scaleData.sourceFormat,useGlobalConfig:this.scaleData.useGlobalConfig,swatchCount:t.swatchCount,distributionType:t.distributionType,gamma:t.gamma,autoChromaScaling:t.autoChromaScaling}}};e.items.forEach(e=>{let t=e.alpha!==void 0&&e.alpha!==1?` / ${Q(e.alpha,4)}`:``;n[`${Q(e.step,0)}`]={$type:`color`,$value:`oklch(${Q(e.oklchL*100,1)}% ${Q(e.oklchC,4)} ${Q(e.oklchH,2)}${t})`,$extensions:{hex:e.hex,isSeed:!!e.isSeed}}});let r=JSON.stringify({[this.scaleData.scaleName]:n},null,2);navigator.clipboard.writeText(r)}_updateFormat(e){if(this.scaleData.sourceFormat===e)return;let t=this._getCalculatedColors(),n=this.scaleData.sourceColor;if(t){if(e===`hex`)n=t.sourceHex;else if(e===`oklch`){let{L:e,C:r,H:i,alpha:a}=t.sourceOklch;n=`oklch(${Q(e*100,2)}% ${Q(r,4).toString()} ${Q(i,2).toString()}${a!==void 0&&a!==1?` / ${Q(a,4)}`:``})`}}this.scaleData={...this.scaleData,sourceFormat:e,sourceColor:n},this.dispatchEvent(new CustomEvent(`change`,{detail:this.scaleData,bubbles:!0,composed:!0}))}_updateData(e,t){let n={...this.scaleData,[e]:t};e===`swatchCount`&&(n.distributionType=`even`),(e===`swatchCount`||e===`rangeMin`||e===`rangeMax`||e===`distributionType`)&&n.distributionType===`even`&&(n.swatchSteps=cg(n.rangeMin,n.rangeMax,n.swatchCount)),this.scaleData=n,this.dispatchEvent(new CustomEvent(`change`,{detail:this.scaleData,bubbles:!0,composed:!0}))}_updateStep(e,t){let n=[...this.scaleData.swatchSteps];n[e]=t,this._updateData(`swatchSteps`,n)}_getCalculatedColors(){try{let e,t,n,r,i;if(this.scaleData.sourceFormat===`hex`){let a=new sg(this.scaleData.sourceColor),o=a.to(`oklch`).coords;e=o[0]??0,t=o[1]??0,n=o[2]??0;let s=this.scaleData.sourceColor.trim(),c=s.length===5||s.length>=9;i=c?a.alpha:void 0,r=a.to(`srgb`).toString({format:`hex`}).toUpperCase(),c&&r.length===7&&(r+=`FF`)}else{let a=this.scaleData.sourceColor.trim(),o=a.includes(`/`),s;if(a.startsWith(`oklch(`)){s=new sg(a);let r=s.to(`oklch`).coords;e=r[0]??0,t=r[1]??0,n=r[2]??0,i=o?s.alpha:void 0}else{let r=a.replace(/\//g,` `).split(/\s+/).filter(Boolean);e=parseFloat(r[0])/(r[0].includes(`%`)?100:1),t=parseFloat(r[1])||0,n=parseFloat(r[2])||0,o&&r[3]&&(i=r[3].includes(`%`)?parseFloat(r[3])/100:parseFloat(r[3])),s=new sg(`oklch`,[e,t,n],i===void 0?1:i)}r=s.to(`srgb`).toString({format:`hex`}).toUpperCase(),o&&r.length===7&&(r+=Math.round((i??1)*255).toString(16).padStart(2,`0`).toUpperCase())}let a=this.scaleData.useGlobalConfig?this.globalSettings:this.scaleData,{offset:o,index:s}=lg(fg(e*100,a.gamma),a.swatchSteps),c=ug(e,n),l=a.swatchSteps.map((e,r)=>{let l=dg(e+o,a.gamma),u=ug(l/100,n),d=a.autoChromaScaling?u/c*t:t,f=new sg(`oklch`,[l/100,d,n],i===void 0?1:i).to(`srgb`,{inGamut:!0}).toString({format:`hex`}).toUpperCase();return i!==void 0&&f.length===7&&(f+=Math.round(i*255).toString(16).padStart(2,`0`).toUpperCase()),{step:e,oklchL:l/100,oklchC:d,oklchH:n,alpha:i,hex:f,isSeed:r===s}}),{r:u,g:d,b:f}=new sg(`oklch`,[e,t,n]).to(`srgb`);return{items:l,sourceHex:r,sourceOklch:{L:e,C:t,H:n,alpha:i},sourceRgb:{R:Math.round((u??0)*255),G:Math.round((d??0)*255),B:Math.round((f??0)*255)}}}catch(e){return console.error(`Color calculation error:`,e),null}}render(){let e=this._getCalculatedColors(),t=e?e.items.length:0,n=`grid-template-columns: repeat(${this._containerWidth>=t*80?t||1:Math.ceil(t/2)}, 1fr)`,r=this.scaleData.useGlobalConfig,i=r?this.globalSettings:this.scaleData;return y`
      <div class="color-scale-set">
        <div class="header">
          ${this.scaleData.scaleName} from tokens
          <span class="meta">( source: <div class="color-chip" style="background-color: ${e?e.sourceHex:`transparent`}"></div> <span class="hex-val">${e?e.sourceHex:`Invalid`}</span> )</span>
          <div class="header-actions">
            <button class="clone-btn dark" ?disabled="${!e}" @click="${()=>e&&this._copyCSSVars(e)}">Copy CSS</button>
            <button class="clone-btn dark" ?disabled="${!e}" @click="${()=>e&&this._copySCSSVars(e)}">Copy SCSS</button>
            <button class="clone-btn dark" ?disabled="${!e}" @click="${()=>e&&this._copyJSONToken(e)}">Copy JSON</button>
            <button class="clone-btn" @click="${()=>this.dispatchEvent(new CustomEvent(`clone`,{bubbles:!0,composed:!0}))}">Clone</button>
            <button class="remove-btn" @click="${()=>{window.confirm(`Are you sure you want to remove this color scale?`)&&this.dispatchEvent(new CustomEvent(`remove`,{bubbles:!0,composed:!0}))}}">Remove</button>
          </div>
        </div>

        <div class="settings-bar">
          <details class="settings-details" ?open="${this._isSettingsOpen||!e}" @toggle="${e=>{this._isSettingsOpen=e.target.open}}">
            <summary class="settings-summary">Edit Settings</summary>
            <div class="controls">
              <div class="controls-row">
                <label class="compact">Name: <input type="text" class="w-200" .value="${this.scaleData.scaleName}" @input="${e=>this._updateData(`scaleName`,e.target.value.toLowerCase())}" /></label>
                <label class="compact">Format:
                  <select class="w-100" @change="${e=>this._updateFormat(e.target.value)}">
                    ${jc.map(e=>y`<option value="${e}" ?selected="${this.scaleData.sourceFormat===e}">${e}</option>`)}
                  </select>
                </label>
                <label class="grow">Source Color:
                  <div class="color-inputs">
                    <input type="text" class="input-source" .value="${this.scaleData.sourceColor}" @input="${e=>this._updateData(`sourceColor`,e.target.value.toUpperCase())}" />
                    ${this.scaleData.sourceFormat===`hex`?y`
                      <input type="text" class="w-100" readonly .value="L:${e?`${Q(e.sourceOklch.L*100,2)}%`:`-`}" />
                      <input type="text" class="w-100" readonly .value="C:${e?`${Q(e.sourceOklch.C,4)}`:`-`}" />
                      <input type="text" class="w-100" readonly .value="H:${e?`${Q(e.sourceOklch.H,2)}`:`-`}" />
                    `:y`
                      <input type="text" class="w-100" readonly .value="R:${e?`${e.sourceRgb?.R??`-`}`:`-`}" />
                      <input type="text" class="w-100" readonly .value="G:${e?`${e.sourceRgb?.G??`-`}`:`-`}" />
                      <input type="text" class="w-100" readonly .value="B:${e?`${e.sourceRgb?.B??`-`}`:`-`}" />
                    `}
                    ${e&&e.sourceOklch.alpha!==void 0?y`<input type="text" class="w-100" readonly .value="A:${Q(e.sourceOklch.alpha,4)}" />`:``}
                  </div>
                </label>
              </div>

              <div class="controls-row">
                <label class="compact row-layout auto-flex">
                  <span class="nowrap">Use Global Config:</span>
                  <input type="checkbox" ?checked="${r}" @change="${e=>this._updateData(`useGlobalConfig`,e.target.checked)}" />
                </label>
                <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" ?readonly="${r}" .value="${i.swatchCount}" @input="${e=>this._updateData(`swatchCount`,parseInt(e.target.value,10))}" /></label>
                <label class="min-w-100">Dist:
                  <select class="w-full" ?disabled="${r}" .value="${i.distributionType}" @change="${e=>this._updateData(`distributionType`,e.target.value)}">
                    <option value="even">Even</option>
                    <option value="manual">Manual</option>
                  </select>
                </label>
                <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" ?readonly="${r}" .value="${i.gamma}" @input="${e=>this._updateData(`gamma`,parseFloat(e.target.value))}" /></label>
                <label class="compact row-layout flex-1">
                  <span class="nowrap">Relative Chroma (C):</span>
                  <input type="checkbox" ?disabled="${r}" ?checked="${i.autoChromaScaling}" @change="${e=>this._updateData(`autoChromaScaling`,e.target.checked)}" />
                </label>
              </div>

              <div class="steps-manual">
                <span class="steps-manual-title">Swatch Steps (L%): </span>
                <div class="steps-list">
                  ${i.swatchSteps.map((e,t)=>y`
                    <input type="number" class="step-input" ?readonly="${r||i.distributionType===`even`}" .value="${Q(e,1)}" @input="${e=>this._updateStep(t,parseFloat(e.target.value))}" />
                  `)}
                </div>
              </div>
            </div>
          </details>
        </div>

        ${e&&y`<div class="palette-container" style="${n}">
          ${e.items.map(e=>y`
            <color-palette
              tokenID="${this.scaleData.scaleName}-${Q(e.step,0)}"
              .oklchL="${e.oklchL}"
              .oklchC="${e.oklchC}"
              .oklchH="${e.oklchH}"
              .alpha="${e.alpha}"
              .hex="${e.hex}"
              .isSeed="${!!e.isSeed}"
            />`)}
        </div>`}
      </div>`}};T([C({type:Object}),P(`design:type`,Object)],hg.prototype,`scaleData`,void 0),T([C({type:Object}),P(`design:type`,Object)],hg.prototype,`globalSettings`,void 0),T([w(),P(`design:type`,Object)],hg.prototype,`_containerWidth`,void 0),T([w(),P(`design:type`,Object)],hg.prototype,`_isSettingsOpen`,void 0),hg=T([S(`color-scale-set`)],hg);var gg=`:host{max-width:var(--color-guide-max-width,1200px);margin:var(--color-guide-margin,0 auto);padding:var(--color-guide-padding,40px);background:var(--color-guide-background,white);font-family:var(--font-sans,sans-serif);--color-guide-main-title-font-size:36px;--color-guide-main-title-margin-bottom:48px;--color-guide-header-bar-margin-bottom:24px;--color-guide-global-settings-padding:16px;--color-guide-global-settings-border-radius:8px;--color-guide-global-settings-margin-bottom:32px;--color-guide-global-settings-title-margin-bottom:12px;--color-guide-global-settings-title-font-size:18px;--color-guide-controls-gap:16px;--color-guide-controls-font-size:13px;display:block}.main-title{font-size:var(--color-guide-main-title-font-size);margin-bottom:var(--color-guide-main-title-margin-bottom);color:#333}.flex-row{align-items:center;gap:8px;display:flex}.flex-wrap{flex-wrap:wrap;gap:8px;display:flex}.justify-between{justify-content:space-between}.header-bar{margin-bottom:var(--color-guide-header-bar-margin-bottom)}.global-settings{padding:var(--color-guide-global-settings-padding);border-radius:var(--color-guide-global-settings-border-radius);margin-bottom:var(--color-guide-global-settings-margin-bottom);background:#f8f8f8;border:1px solid #ddd}.global-settings h3{margin-top:0;margin-bottom:var(--color-guide-global-settings-title-margin-bottom);font-family:var(--wi-font-serif,serif);font-size:var(--color-guide-global-settings-title-font-size);color:#333}.controls{gap:var(--color-guide-controls-gap);font-size:var(--color-guide-controls-font-size);flex-direction:column;display:flex}.controls-row{flex-wrap:wrap;align-items:flex-end;gap:16px;display:flex}.controls label{flex-direction:column;flex:1;gap:4px;min-width:120px;display:flex}.controls label.compact{flex:none;min-width:80px}.controls input,.controls select{box-sizing:border-box;border:1px solid #ddd;border-radius:4px;height:28px;padding:4px 8px}.controls input[readonly],.controls select:disabled,.controls input:disabled{background-color:#eee}.controls label.row-layout{flex-direction:row;align-items:center;gap:8px}.controls label.auto-flex{flex:none}.controls label.min-w-100{min-width:100px}.controls label.min-w-60{min-width:60px}.controls .flex-1{flex:1}.controls .w-full{width:100%}.controls .nowrap{white-space:nowrap}.steps-manual{border-top:1px solid #eee;padding-top:8px;line-height:28px}.steps-manual-title{font-weight:700}.step-input{width:60px}.btn{color:#fff;cursor:pointer;border:none;border-radius:4px;padding:8px 16px;font-size:14px;transition:opacity .2s}.btn:hover{opacity:.85}.btn-primary{background:#8854d0}.btn-dark{background:#333}`,_g=class extends x{constructor(){super(),this.scales=[],this.globalSettings=Mc,this._showGlobalConfig=!1,this._loadScales()}_loadScales(){let e=localStorage.getItem(kc),t=localStorage.getItem(Ac);if(t)try{this.globalSettings=JSON.parse(t)}catch(e){console.error(`Failed to parse global settings`,e)}if(e)try{this.scales=JSON.parse(e)}catch(e){console.error(`Failed to parse scales from localStorage`,e),this.scales=[...Nc]}else this.scales=[...Nc];this.scales.length===0&&(this.scales=[...Nc])}_saveScales(){localStorage.setItem(kc,JSON.stringify(this.scales)),localStorage.setItem(Ac,JSON.stringify(this.globalSettings))}_updateGlobalSetting(e,t){let n={...this.globalSettings,[e]:t};e===`swatchCount`&&n.distributionType===`even`&&(n.swatchSteps=cg(0,100,n.swatchCount)),e===`distributionType`&&t===`even`&&(n.swatchSteps=cg(0,100,n.swatchCount)),this.globalSettings=n,this._saveScales()}_updateGlobalStep(e,t){let n=[...this.globalSettings.swatchSteps];n[e]=t,this._updateGlobalSetting(`swatchSteps`,n)}static{this.styles=g`
    ${h(gg)}
  `}_addScale(){this.scales=[...this.scales,{id:Math.random().toString(36).substr(2,9),scaleName:`new-scale`,sourceFormat:`hex`,sourceColor:`#000000`,swatchCount:11,distributionType:`even`,swatchSteps:cg(0,100,11),rangeMin:0,rangeMax:100,gamma:Oc,autoChromaScaling:!1,useGlobalConfig:!0}],this._saveScales()}_handleScaleChange(e,t){let n=[...this.scales];n[e]=t,this.scales=n,this._saveScales()}_cloneScale(e){let t=this.scales[e],n={...JSON.parse(JSON.stringify(t)),id:Math.random().toString(36).substr(2,9),scaleName:`${t.scaleName} (cloned)`},r=[...this.scales];r.splice(e+1,0,n),this.scales=r,this._saveScales()}_removeScale(e){this.scales=this.scales.filter((t,n)=>n!==e),this._saveScales()}render(){return y`
      <div class="main-title">Colors</div>

      <div class="header-bar flex-row justify-between">
        <!-- space-between keeps header alignment clean if other items are added later -->
        <div></div>
        <div class="flex-row">
          <button class="btn btn-dark" @click="${()=>{this._showGlobalConfig=!this._showGlobalConfig}}">
            ${this._showGlobalConfig?`Hide`:`Show`} Global Settings
          </button>
          <button class="btn btn-primary" @click="${this._addScale}">+ Add Color Scale</button>
        </div>
      </div>

      ${this._showGlobalConfig?y`
            <div class="global-settings">
              <h3>Global Settings</h3>
              <div class="controls">
                <div class="controls-row">
                  <label class="min-w-100">Swatch Count: <input type="number" min="7" max="21" class="w-full" .value="${this.globalSettings.swatchCount}" @input="${e=>this._updateGlobalSetting(`swatchCount`,parseInt(e.target.value,10))}" /></label>
                  <label class="min-w-100">Dist:
                    <select class="w-full" .value="${this.globalSettings.distributionType}" @change="${e=>this._updateGlobalSetting(`distributionType`,e.target.value)}">
                      <option value="even">Even</option>
                      <option value="manual">Manual</option>
                    </select>
                  </label>
                  <label class="min-w-60">Gamma: <input type="number" step="0.01" class="w-full" .value="${this.globalSettings.gamma}" @input="${e=>this._updateGlobalSetting(`gamma`,parseFloat(e.target.value))}" /></label>
                  <label class="compact row-layout flex-1">
                    <span class="nowrap">Relative Chroma (C):</span>
                    <input type="checkbox" ?checked="${this.globalSettings.autoChromaScaling}" @change="${e=>this._updateGlobalSetting(`autoChromaScaling`,e.target.checked)}" />
                  </label>
                </div>
                <div class="steps-manual flex-wrap">
                  <span class="steps-manual-title">Swatch Steps (L%): </span>
                  <div class="flex-wrap">
                    ${this.globalSettings.swatchSteps.map((e,t)=>y`
                      <input type="number" class="step-input" ?readonly="${this.globalSettings.distributionType===`even`}" .value="${Q(e,1)}" @input="${e=>this._updateGlobalStep(t,parseFloat(e.target.value))}" />
                    `)}
                  </div>
                </div>
              </div>
            </div>
          `:``}

      <div class="sets">
        ${this.scales.map((e,t)=>y`
          <color-scale-set
            .scaleData="${e}"
            .globalSettings="${this.globalSettings}"
            @change="${e=>this._handleScaleChange(t,e.detail)}"
            @clone="${()=>this._cloneScale(t)}"
            @remove="${()=>this._removeScale(t)}" />
        `)}
      </div>
    `}};T([w(),P(`design:type`,Array)],_g.prototype,`scales`,void 0),T([w(),P(`design:type`,Object)],_g.prototype,`globalSettings`,void 0),T([w(),P(`design:type`,Object)],_g.prototype,`_showGlobalConfig`,void 0),_g=T([S(`color-guide`),P(`design:paramtypes`,[])],_g);var vg={id:`base`,label:`Base`,blurb:`The library defaults — no overrides applied.`,css:`/* no custom properties set — this is the library default */`},yg=[{id:`brand`,label:`Brand swap`,blurb:`Teal brand + warm-taupe neutral, full 11-step scales.`,css:`/* Brand swap — teal "major", warm taupe "minor".
   wi-button / wi-radio / wi-checkbox / wi-switch / wi-input all derive their
   default color from --color-major or --color-minor, so those two alone go
   a long way. BUT several components reference a *specific numbered step*
   of the scale directly (wi-divider's line is --color-minor-80, wi-group's
   label is --color-minor), not just the semantic base — so a full, correct
   brand swap needs the whole 11-step ramp, not one token. There is no
   runtime "shift this hue" primitive; every step must be restated. */
--color-major-4: oklch(15% 0.035 200);
--color-major-10: oklch(25% 0.06 200);
--color-major-20: oklch(37% 0.08 200);
--color-major-30: oklch(47% 0.09 200);
--color-major-40: oklch(55% 0.1 200);
--color-major-50: oklch(63% 0.1 200);
--color-major-60: oklch(71% 0.09 200);
--color-major-70: oklch(79% 0.07 200);
--color-major-80: oklch(86% 0.05 200);
--color-major-90: oklch(93% 0.03 200);
--color-major-96: oklch(97% 0.015 200);
--color-major: var(--color-major-30);
--color-major-highlight: var(--color-major-20);

--color-minor-4: oklch(20% 0.015 70);
--color-minor-10: oklch(31% 0.02 70);
--color-minor-20: oklch(44% 0.025 70);
--color-minor-30: oklch(54% 0.03 70);
--color-minor-40: oklch(63% 0.035 70);
--color-minor-50: oklch(70% 0.03 70);
--color-minor-60: oklch(77% 0.025 70);
--color-minor-70: oklch(83% 0.018 70);
--color-minor-80: oklch(89% 0.012 70);
--color-minor-90: oklch(95% 0.006 70);
--color-minor-96: oklch(98% 0.003 70);
--color-minor: var(--color-minor-40);
--color-minor-highlight: var(--color-minor-30);`},{id:`compact`,label:`Compact`,blurb:`Smaller controls, tighter gaps, smaller radius.`,css:`/* Compact — shrink the control-height steps that [size] selects from,
   tighten the gap scale directly (gap-N happens to alias size-N, so this
   also keeps them independent of the control-height change above), and
   pull in both of the two DIFFERENT radius fallback names components use
   (see "Soft" and the evaluation doc for why there are two). Note: this
   does NOT shrink wi-button's capsule shape or wi-switch's pill track —
   those hardcode 9999px / --border-radius-pill and never asked for
   --border-radius-base or --radius in the first place. */
--size-3: 20px;   /* size="small"  was 24px */
--size-4: 26px;   /* size="middle" (default) was 32px */
--size-5: 32px;   /* size="large"  was 40px */
--size-6: 38px;   /* size="extra"  was 48px */

--gap-0: 0px;
--gap-1: 4px;
--gap-2: 8px;
--gap-3: 12px;
--gap-4: 16px;

--border-radius-base: 3px;  /* read by wi-button, wi-*-group "whole" fusion */
--radius: 3px;              /* wi-input's OWN fallback name — see Soft preset */
--border-radius-sm: 2px;    /* wi-checkbox's symbol corner */

--font-size-sm: 11px;       /* wi-divider / wi-group labels, .wi-prompt text */
--duration-base: 120ms;`},{id:`soft`,label:`Soft`,blurb:`Larger radius, roomier spacing.`,css:`/* Soft — larger radius, more breathing room. wi-input reads its radius
   from --radius (its own private fallback name), NOT --border-radius-base
   (what wi-button and the *-group fusion corners read) or --border-radius-sm
   (what wi-checkbox's box reads). All three must be set to the same value
   for the specimen to look like one coherent "soft" theme — that is three
   parallel token names carrying the same design intent, verified live below.
   --border-radius-pill is already 999px by default, so wi-switch needs no
   change to look "soft"; it also means a rounder look cannot be pushed any
   further via tokens. There is no border-color / border-softness token
   separate from the component's semantic color, so "softer borders" is
   approximated with radius + spacing only. */
--border-radius-base: 14px;
--radius: 14px;
--border-radius-sm: 10px;

--gap-0: 0px;
--gap-1: 12px;
--gap-2: 20px;
--gap-3: 28px;
--gap-4: 36px;`},{id:`dark`,label:`Dark`,blurb:`Dark surface, light text, patched gaps.`,css:`/* Dark — reuses the library's own light/black scale flip (the same values
   src/styles/colors.scss's ".dark" mixin sets) but WITHOUT flipping
   --color-whitest/--color-blackest: those back type="major"/"submit" button
   label color, and the library's own .dark mixin DOES flip them, which
   flips a white label to near-black on an unchanged brand-purple
   background — a real contrast bug in the shipped dark theme (verified with
   Playwright, see evaluation doc). Leaving them alone here is the fix.

   --color-text / --color-text-muted are read by wi-radio, wi-checkbox,
   wi-switch and the shared .wi-prompt partial (wi-input/-switch/-group
   helper text) but are NEVER assigned anywhere in src/styles for EITHER
   theme — every reference is only a var(--color-text, #333) fallback. On a
   dark surface those labels stay near-black unless patched here.

   wi-input's prefix/suffix adornment background is hardcoded to
   --color-gray-90 (a fixed light step) instead of a theme-aware surface
   token, so it also needs a direct patch or it stays light-mode-colored. */
--color-white: oklch(21% 0 0);
--color-black: oklch(96% 0 0);
--color-background: oklch(21% 0 0);
--color-gray-96: oklch(21% 0 0);
--color-gray-90: oklch(26% 0 0);
--color-gray-80: oklch(32% 0 0);
--color-gray-70: oklch(40% 0 0);
--color-disabled: oklch(34% 0 0);

--color-text: oklch(95% 0 0);          /* not defined anywhere upstream */
--color-text-muted: oklch(68% 0 0);    /* not defined anywhere upstream */
--wi-input-adornment-background: oklch(28% 0 0); /* hardcoded to gray-90 otherwise */`},{id:`enterprise`,label:`High contrast`,blurb:`Stronger borders, square corners, no tints.`,css:`/* High contrast / enterprise — heavier borders, square corners.
   Two of the three border-width fallback names components actually read
   (wi-button uses --border-width-base; wi-input / wi-checkbox / wi-radio use
   --border-width-thin for the SAME "default weight" concept) must both be
   set, plus --border-width-heavy for the checkbox/radio/switch focus rings.
   Square corners hit the same three-radius-name issue as "Soft" — and, same
   as always, wi-button's capsule shape and wi-switch's pill track ignore all
   of it (hardcoded 9999px / --border-radius-pill).

   "No tints": the ~8% color-mix() hover tint on minor/text buttons is a
   literal percentage baked into src/components/wi-button/wi-button.scss —
   it is not backed by any custom property, so it CANNOT be removed from
   here. The only reachable hook is --hover-color, which only affects the
   default (un-usage'd) button color, not usage="safe/notice/caution/danger"
   (those set --button-hover-color directly, bypassing --hover-color).

   There is no shared focus-ring token at all, and wi-button sets
   "outline: none" unconditionally with no custom-property hook to restore
   one — so this preset, whose whole point is stronger visible affordances,
   cannot add a focus ring to wi-button through tokens. That is the single
   biggest gap this lab found; see the evaluation doc. */
--border-width-base: 2px;
--border-width-thin: 2px;
--border-width-heavy: 4px;

--border-radius-base: 0px;
--radius: 0px;
--border-radius-sm: 0px;

--color-disabled: oklch(55% 0 0);
--hover-color: var(--color-major);`}],bg=[vg,...yg],xg=Array.from(new Set(yg.flatMap(e=>Sg(e.css).map(e=>e.name))));function Sg(e){let t=e.replace(/\/\*[\s\S]*?\*\//g,``),n=[];for(let e of t.split(`
`)){let t=e.trim().replace(/;\s*$/,``);if(!t.startsWith(`--`))continue;let r=t.indexOf(`:`);if(r===-1)continue;let i=t.slice(0,r).trim(),a=t.slice(r+1).trim();i&&a&&n.push({name:i,value:a})}return n}var Cg=`.theming-lab{gap:var(--size-3,24px);flex-direction:column;display:flex}.theming-lab__switcher{flex-wrap:wrap;gap:8px;display:flex}.theming-lab__preset-btn{font:inherit;color:var(--docs-text,#161616);background:var(--docs-surface,#fff);border:1px solid var(--docs-border,#eee);cursor:pointer;border-radius:999px;padding:7px 14px;font-size:13px;font-weight:600}.theming-lab__preset-btn:hover{border-color:color-mix(in oklch, var(--docs-accent,#6b3ea7) 40%, transparent)}.theming-lab__preset-btn.is-active{color:var(--docs-accent-text,#4a2976);background:color-mix(in oklch, var(--docs-accent,#6b3ea7) 14%, transparent);border-color:color-mix(in oklch, var(--docs-accent,#6b3ea7) 40%, transparent)}.theming-lab__blurb{color:var(--docs-text-muted,#545454);margin:0;font-size:13px}.theming-lab__layout{gap:var(--size-3,24px);grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start;display:grid}@media (width<=900px){.theming-lab__layout{grid-template-columns:minmax(0,1fr)}}.theming-lab__specimen{gap:var(--size-3,24px);padding:var(--size-3,24px);background:var(--color-background,#fff);border:1px solid var(--docs-border,#eee);border-radius:var(--docs-radius,8px);flex-direction:column;display:flex}.theming-lab__section{flex-direction:column;gap:10px;display:flex}.theming-lab__section h3,.theming-lab__section h4{font-family:var(--docs-mono,monospace);letter-spacing:.03em;color:var(--color-text-muted,var(--docs-text-muted,#545454));margin:0;font-size:11.5px;font-weight:600}.theming-lab__row{flex-wrap:wrap;align-items:center;gap:12px;display:flex}.theming-lab__row--baseline{align-items:baseline}.theming-lab__css-panel{top:var(--size-2,16px);flex-direction:column;gap:6px;display:flex;position:sticky}.theming-lab__css-head{color:var(--docs-text,#161616);flex-direction:column;gap:2px;font-size:12.5px;font-weight:600;display:flex}.theming-lab__css-target{font-family:var(--docs-mono,monospace);color:var(--docs-text-muted,#545454);font-size:10.5px;font-weight:400}.theming-lab__css-textarea{width:100%;min-height:420px;font-family:var(--docs-mono,monospace);color:var(--docs-text,#161616);background:var(--docs-surface-sunken,#f8f8f8);border:1px solid var(--docs-border,#eee);border-radius:var(--docs-radius,8px);resize:vertical;box-sizing:border-box;padding:12px 14px;font-size:12px;line-height:1.6}`,wg=class extends x{constructor(...e){super(...e),this.activePresetId=vg.id}createRenderRoot(){return this}get _activePreset(){return bg.find(e=>e.id===this.activePresetId)??vg}_applyPreset(e){this.activePresetId=e;let t=this.specimenEl;if(!t)return;for(let e of xg)t.style.removeProperty(e);let n=bg.find(t=>t.id===e)??vg;for(let{name:e,value:r}of Sg(n.css))t.style.setProperty(e,r)}_renderSwitcher(){return y`
      <div class="theming-lab__switcher" role="group" aria-label="Theme preset">
        ${bg.map(e=>y`
            <button
              type="button"
              class="theming-lab__preset-btn ${e.id===this.activePresetId?`is-active`:``}"
              aria-pressed="${e.id===this.activePresetId}"
              @click="${()=>this._applyPreset(e.id)}"
            >
              ${e.label}
            </button>
          `)}
      </div>
      <p class="theming-lab__blurb">${this._activePreset.blurb}</p>
    `}_renderCssPanel(){return y`
      <div class="theming-lab__css-panel">
        <div class="theming-lab__css-head">
          <span>Active preset CSS</span>
          <code class="theming-lab__css-target"
            >applied to <strong>.theming-lab__specimen</strong>, not :root</code
          >
        </div>
        <textarea class="theming-lab__css-textarea" readonly rows="16" .value="${this._activePreset.css}"></textarea>
      </div>
    `}_renderSpecimen(){return y`
      <div class="theming-lab__specimen">
        <section class="theming-lab__section">
          <h3>wi-button</h3>
          <div class="theming-lab__row">
            <wi-button id="lab-btn-major" type="major">Major</wi-button>
            <wi-button type="minor">Minor</wi-button>
            <wi-button type="text">Text</wi-button>
            <wi-button type="major" shape="capsule">Capsule</wi-button>
            <wi-button type="major" shape="rectangle">Rectangle</wi-button>
            <wi-button type="minor" usage="danger">Danger</wi-button>
            <wi-button type="major" disabled>Disabled</wi-button>
            <wi-button type="major" size="small">Small</wi-button>
            <wi-button type="major" size="large">Large</wi-button>
          </div>
          <h4>wi-button-group</h4>
          <div class="theming-lab__row">
            <wi-button-group id="theming-lab-bg" whole></wi-button-group>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-icon</h3>
          <div class="theming-lab__row theming-lab__row--baseline">
            <wi-icon id="lab-icon" icon="e8b8" size="small"></wi-icon>
            <wi-icon icon="e8b8" size="middle"></wi-icon>
            <wi-icon icon="e8b8" size="large"></wi-icon>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-divider &amp; wi-flex</h3>
          <wi-divider label="Section"></wi-divider>
          <div class="theming-lab__row">
            <wi-flex gap="2">
              <wi-button type="minor" size="small">One</wi-button>
              <wi-button type="minor" size="small">Two</wi-button>
              <wi-button type="minor" size="small">Three</wi-button>
            </wi-flex>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-group</h3>
          <wi-group label="Actions" gap="2">
            <wi-button type="minor" size="small">Save</wi-button>
            <wi-button type="text" size="small">Cancel</wi-button>
          </wi-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-radio / wi-radio-group</h3>
          <div class="theming-lab__row">
            <wi-radio label="Standalone" checked></wi-radio>
            <wi-radio label="Disabled" disabled></wi-radio>
          </div>
          <wi-radio-group id="theming-lab-rg" label="Plan" name="theming-lab-plan"></wi-radio-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-checkbox / wi-checkbox-group</h3>
          <div class="theming-lab__row">
            <wi-checkbox label="Checked" checked></wi-checkbox>
            <wi-checkbox label="Indeterminate" indeterminate></wi-checkbox>
            <wi-checkbox label="Disabled" disabled></wi-checkbox>
          </div>
          <wi-checkbox-group
            id="theming-lab-cg"
            label="Toppings"
            name="theming-lab-toppings"
            error
            prompt="Pick at least one"
          ></wi-checkbox-group>
        </section>

        <section class="theming-lab__section">
          <h3>wi-input</h3>
          <div class="theming-lab__row">
            <wi-input id="lab-input-name" label="Name" placeholder="Ada Lovelace"></wi-input>
            <wi-input label="Amount" prefix="$" usage="danger" error prompt="Required"></wi-input>
            <wi-input label="Disabled" value="Read only" disabled></wi-input>
            <wi-input label="Floating" label-inside placeholder="Floating label"></wi-input>
          </div>
        </section>

        <section class="theming-lab__section">
          <h3>wi-switch</h3>
          <div class="theming-lab__row">
            <wi-switch label="Notifications" checked></wi-switch>
            <wi-switch label="Beta features"></wi-switch>
            <wi-switch label="Disabled" disabled></wi-switch>
            <wi-switch label="Error" error prompt="Turn this on"></wi-switch>
          </div>
        </section>
      </div>
    `}firstUpdated(){this._applyPreset(this.activePresetId),this._wireCollectionProps()}_wireCollectionProps(){let e=this.querySelector(`#theming-lab-bg`);e&&(e.items=[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`}]);let t=this.querySelector(`#theming-lab-rg`);t&&(t.items=[{label:`Free`,value:`free`},{label:`Pro`,value:`pro`},{label:`Enterprise`,value:`enterprise`,disabled:!0}],t.value=`pro`);let n=this.querySelector(`#theming-lab-cg`);n&&(n.options=[{label:`Cheese`,value:`cheese`},{label:`Olives`,value:`olives`},{label:`Mushrooms`,value:`mushrooms`}],n.value=[`cheese`])}render(){return y`
      <style>
        ${h(Cg)}
      </style>
      <div class="theming-lab">
        ${this._renderSwitcher()}
        <div class="theming-lab__layout">
          ${this._renderSpecimen()}
          ${this._renderCssPanel()}
        </div>
      </div>
    `}};T([w(),P(`design:type`,Object)],wg.prototype,`activePresetId`,void 0),T([nt(`.theming-lab__specimen`),P(`design:type`,typeof HTMLElement>`u`?Object:HTMLElement)],wg.prototype,`specimenEl`,void 0),wg=T([S(`docs-theming-lab`)],wg);var Tg={id:`agent-eval`,title:`agent usage eval`,category:`Foundations`,status:`stable`,summary:`Two cheap LLMs (Qwen 3.8-Flash and DeepSeek v4.1-Flash) built three UIs using only the component catalog, with zero schema violations. This page visualizes the rendered outputs and the semantic friction points each model reported — showing the gap between syntactic correctness and usable component APIs.`,examples:[{title:`Model and surface switcher`,description:`Click the model buttons to switch between Qwen and DeepSeek outputs. Click the surface tabs to cycle through three surfaces: an account settings form, an editor toolbar, and an inline newsletter signup. The demo box renders the JSON as live components; the code panel shows the raw JSON; the friction section lists semantic issues the model encountered.`,html:`
        <agent-eval-view></agent-eval-view>
      `,json:{note:`See docs-src/pages/agent-eval/ for the JSON data files.`,models:[`qwen3.8-flash.json`,`deepseek-v4.1-flash.json`]}}]},Eg={id:`colors`,title:`colors`,category:`Foundations`,status:`stable`,summary:`Color scales and the CSS custom properties every component consumes. Tokens are defined in src/styles/colors.scss, sizes in src/styles/sizes.scss, fonts in src/styles/fonts.scss; all of them adapt to prefers-color-scheme.`,examples:[{title:`Color scale playground`,description:`The existing <code>&lt;color-guide&gt;</code> element from <code>docs-src/guides/colors</code>. Add scales, tweak gamma and swatch steps; edits persist to <code>localStorage</code> (<code>wise-widgets-color-scales</code>).`,html:`
        <color-guide style="--color-guide-padding: 0; background: transparent;"></color-guide>
      `,json:{storageKey:`wise-widgets-color-scales`,scales:[{id:`1`,scaleName:`major`,sourceFormat:`hex`,sourceColor:`#8854D0`,swatchCount:11,distributionType:`manual`,swatchSteps:[4,10,20,30,40,50,60,70,80,90,96],rangeMin:0,rangeMax:100,gamma:.618,autoChromaScaling:!0,useGlobalConfig:!0}]}},{title:`Core palette tokens`,description:`<code>--color-major</code> is the brand purple, <code>--color-minor</code> the blue-gray neutral. Each hue ships an 11-step scale (<code>-4 … -96</code>) that flips in dark mode.`,html:`
        <div class="docs-col">
          <div class="docs-row docs-row--tight">
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-4);"></span>
              <code class="docs-caption">major-4</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-10);"></span>
              <code class="docs-caption">major-10</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-20);"></span>
              <code class="docs-caption">major-20</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-30);"></span>
              <code class="docs-caption">major-30</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major);"></span>
              <code class="docs-caption">--color-major</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-50);"></span>
              <code class="docs-caption">major-50</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-70);"></span>
              <code class="docs-caption">major-70</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-90);"></span>
              <code class="docs-caption">major-90</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-major-96);"></span>
              <code class="docs-caption">major-96</code>
            </div>
          </div>
          <div class="docs-row docs-row--tight">
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-10);"></span>
              <code class="docs-caption">minor-10</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-30);"></span>
              <code class="docs-caption">minor-30</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor);"></span>
              <code class="docs-caption">--color-minor</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-60);"></span>
              <code class="docs-caption">minor-60</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-minor-80);"></span>
              <code class="docs-caption">minor-80</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-20);"></span>
              <code class="docs-caption">gray-20</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray);"></span>
              <code class="docs-caption">--color-gray</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-80);"></span>
              <code class="docs-caption">gray-80</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch" style="background: var(--color-gray-96);"></span>
              <code class="docs-caption">gray-96</code>
            </div>
          </div>
        </div>
      `},{title:`Semantic tokens`,description:`Intent colors used by the <code>usage</code> prop: <code>safe</code> / <code>notice</code> / <code>caution</code> / <code>danger</code>, plus the surface tokens the docs shell itself uses.`,html:`
        <div class="docs-row docs-row--tight">
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-safe);"></span>
            <code class="docs-caption">--color-safe</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-safe-highlight);"></span>
            <code class="docs-caption">safe-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-notice);"></span>
            <code class="docs-caption">--color-notice</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-notice-highlight);"></span>
            <code class="docs-caption">notice-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-caution);"></span>
            <code class="docs-caption">--color-caution</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-caution-highlight);"></span>
            <code class="docs-caption">caution-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-danger);"></span>
            <code class="docs-caption">--color-danger</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-danger-highlight);"></span>
            <code class="docs-caption">danger-highlight</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-background); border: 1px solid var(--color-gray-80);"></span>
            <code class="docs-caption">--color-background</code>
          </div>
          <div class="docs-cell">
            <span class="docs-swatch" style="background: var(--color-disabled);"></span>
            <code class="docs-caption">--color-disabled</code>
          </div>
        </div>
      `},{title:`Size scale`,description:`Every spacing and control size comes from an 8px base: <code>--size-1</code> = 8px … <code>--size-8</code> = 64px, with aliases <code>--size-micro … --size-macro</code> and <code>--size-xs … --size-xl</code>. The global rule <code>[size="small"] { --size: … }</code> is what component <code>size</code> props consume.`,html:`
        <div class="docs-col docs-col--stretch">
          <div class="docs-row docs-row--tight" style="align-items: flex-end;">
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-1); background: var(--color-major-70);"></span>
              <code class="docs-caption">size-1 · 8</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-2); background: var(--color-major-60);"></span>
              <code class="docs-caption">size-2 · 16</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-3); background: var(--color-major-50);"></span>
              <code class="docs-caption">size-3 · 24</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-4); background: var(--color-major-40);"></span>
              <code class="docs-caption">size-4 · 32</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-5); background: var(--color-major-30);"></span>
              <code class="docs-caption">size-5 · 40</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-6); background: var(--color-major-20);"></span>
              <code class="docs-caption">size-6 · 48</code>
            </div>
            <div class="docs-cell">
              <span class="docs-swatch docs-swatch--bar" style="height: var(--size-8); background: var(--color-major-10);"></span>
              <code class="docs-caption">size-8 · 64</code>
            </div>
          </div>
        </div>
      `},{title:`Typography tokens`,description:`IBM Plex Sans / Serif / Mono are served from <code>node_modules/@ibm</code> (the docs <code>publicDir</code>); Material Symbols Outlined backs <code>&lt;wi-icon&gt;</code>. <code>body</code> gets <code>font: var(--text-base)</code>.`,html:`
        <div class="docs-col">
          <span style="font-family: var(--font-sans); font-size: 20px;">
            IBM Plex Sans — var(--font-sans)
          </span>
          <span style="font-family: var(--font-serif); font-size: 20px;">
            IBM Plex Serif — var(--font-serif)
          </span>
          <span style="font-family: var(--font-mono); font-size: 16px;">
            IBM Plex Mono — var(--font-mono)
          </span>
          <span style="font-family: var(--font-icon); font-size: 24px;">
            &#xe88a; &#xe5ca; &#xe161; &#xe872; — var(--font-icon)
          </span>
        </div>
      `}]},Dg=[`Foundations`,`Layout`,`General`,`Data Input`,`Data Display`,`Feedback`],Og=[{id:`wi-grid`,category:`Layout`}],kg={"wi-divider":`Visual separator between sections, either horizontal or vertical.`,"wi-flex":`Opinionated flexbox container with tokenized gap, direction, justify, align and wrap props.`,"wi-grid":`Grid container with tokenized columns, rows and gap props.`,"wi-input":`Single-line text input with label, prompt, validation and clear affordances.`,"wi-checkbox":`Single native checkbox wrapped in a label, mirroring the wi-radio contract.`,"wi-checkbox-group":`Multi-choice option set driven by items / itemsProps, mirroring wi-radio-group.`,"wi-switch":`Boolean on/off switch with label, usage and size tokens.`},Ag=Og.map(({id:e,category:t})=>({id:e,title:e,category:t,status:`planned`,summary:kg[e]??`Planned component: ${e}.`,examples:[]})),jg={id:`wi-button`,title:`wi-button`,category:`General`,status:`stable`,summary:`A native <button> or <a> with Wise Widgets styling. Use it for explicit actions and navigation links — not for single-choice selection, which is wi-radio-group in button mode. Every visual axis is a token: type, shape, size, usage, state.`,examples:[{title:`Label, slot content and tooltip`,description:`The <code>label</code> prop is the default text. If you put content in the default slot, that content wins and <code>label</code> becomes the <code>title</code> tooltip (and <code>aria-label</code> when <code>icon-only</code>).`,html:`
        <div class="docs-row">
          <wi-button label="Label prop"></wi-button>
          <wi-button>Slot content</wi-button>
          <wi-button label="I am the tooltip">Hover me</wi-button>
        </div>
      `,json:{component:`wi-button`,label:`Approve`,value:`approve`}},{title:`Click event`,description:`Click a button: <code>wi-button-click</code> bubbles and is composed, so a host app can listen on any ancestor. The detail is <code>{ label, value?, href? }</code> — watch the event log below. Inline <code>onclick="…"</code> strings are intentionally not parsed.`,html:`
        <div class="docs-row">
          <wi-button label="Approve" value="approve" type="major" usage="safe"></wi-button>
          <wi-button label="Reject" value="reject" type="minor" usage="danger"></wi-button>
          <wi-button label="No value" type="text"></wi-button>
        </div>
      `,json:{component:`wi-button`,label:`Approve`,value:`approve`,type:`major`,usage:`safe`}},{title:`type`,description:`<code>text | minor | major | reset | button | submit</code>. <code>major</code> is the primary action; <code>submit</code> and <code>reset</code> also set the native button type inside a form.`,html:`
        <div class="docs-row">
          <wi-button type="text" label="text"></wi-button>
          <wi-button type="minor" label="minor"></wi-button>
          <wi-button type="major" label="major"></wi-button>
          <wi-button type="reset" label="reset"></wi-button>
          <wi-button type="button" label="button"></wi-button>
          <wi-button type="submit" label="submit"></wi-button>
        </div>
      `,json:{component:`wi-button`,label:`Save`,type:`major`}},{title:`size`,description:`<code>micro | mini | small | middle | large | extra | macro</code>. The size token resolves to <code>--size</code> from <code>src/styles/sizes.scss</code> (8px base) and drives height, padding and font size. <code>micro</code> hides the icon and drops the background entirely.`,html:`
        <div class="docs-row" style="align-items: flex-end;">
          <wi-button size="micro" type="minor" label="micro"></wi-button>
          <wi-button size="mini" type="minor" label="mini"></wi-button>
          <wi-button size="small" type="minor" label="small"></wi-button>
          <wi-button size="middle" type="major" label="middle"></wi-button>
          <wi-button size="large" type="major" label="large"></wi-button>
          <wi-button size="extra" type="major" label="extra"></wi-button>
          <wi-button size="macro" type="major" label="macro"></wi-button>
        </div>
      `},{title:`shape`,description:`<code>rectangle | rounded | capsule | line</code> — corner token only, independent of type and size.`,html:`
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" shape="rectangle" label="rectangle"></wi-button>
            <wi-button type="minor" shape="rounded" label="rounded"></wi-button>
            <wi-button type="minor" shape="capsule" label="capsule"></wi-button>
            <wi-button type="minor" shape="line" label="line"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" shape="rectangle" label="rectangle"></wi-button>
            <wi-button type="major" shape="rounded" label="rounded"></wi-button>
            <wi-button type="major" shape="capsule" label="capsule"></wi-button>
            <wi-button type="major" shape="line" label="line"></wi-button>
          </div>
        </div>
      `},{title:`usage`,description:`Semantic intent, not feedback: <code>normal | muted | safe | notice | caution | danger</code> ("this action is safe", not "it succeeded").`,html:`
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" usage="muted" label="muted"></wi-button>
            <wi-button type="minor" usage="normal" label="normal"></wi-button>
            <wi-button type="minor" usage="safe" label="safe"></wi-button>
            <wi-button type="minor" usage="notice" label="notice"></wi-button>
            <wi-button type="minor" usage="caution" label="caution"></wi-button>
            <wi-button type="minor" usage="danger" label="danger"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" usage="muted" label="muted"></wi-button>
            <wi-button type="major" usage="normal" label="normal"></wi-button>
            <wi-button type="major" usage="safe" label="safe"></wi-button>
            <wi-button type="major" usage="notice" label="notice"></wi-button>
            <wi-button type="major" usage="caution" label="caution"></wi-button>
            <wi-button type="major" usage="danger" label="danger"></wi-button>
          </div>
        </div>
      `},{title:`state and disabled`,description:`<code>default | inactive | active | running | disabled | error</code>. <code>running</code> swaps in a spinner glyph and a wait cursor; <code>state="disabled"</code> and the <code>disabled</code> attribute both block interaction (the click handler stops propagation, so no event reaches the log). Note: <code>error</code> is accepted but has no dedicated styling yet.`,html:`
        <div class="docs-col">
          <div class="docs-row">
            <wi-button type="minor" state="inactive" label="inactive"></wi-button>
            <wi-button type="minor" state="default" label="default"></wi-button>
            <wi-button type="minor" state="active" label="active"></wi-button>
            <wi-button type="minor" state="running" label="running"></wi-button>
            <wi-button type="minor" state="disabled" label="state disabled"></wi-button>
            <wi-button type="minor" state="error" label="error"></wi-button>
          </div>
          <div class="docs-row">
            <wi-button type="major" state="inactive" label="inactive"></wi-button>
            <wi-button type="major" state="running" label="running"></wi-button>
            <wi-button type="major" disabled label="disabled attr"></wi-button>
            <wi-button type="major" usage="danger" disabled label="danger + disabled"></wi-button>
          </div>
        </div>
      `},{title:`icon (code point, position, icon-only, object props)`,description:`<code>icon</code> takes a four-digit Material Symbols code point as an attribute, or a full <code>WiIconProps</code> object as a property (that is what the <code>setup</code> hook below does). <code>icon-only</code> hides the label but still requires it as the accessible name.`,html:`
        <div class="docs-row">
          <wi-button icon="e161" type="major" usage="safe" label="Save"></wi-button>
          <wi-button icon="e5c4" type="minor" label="Back"></wi-button>
          <wi-button icon="e5c8" icon-position="end" type="minor" label="Next"></wi-button>
          <wi-button icon="e872" icon-only label="Delete" type="minor" usage="danger"></wi-button>
          <wi-button id="icon-object" type="minor" label="Object icon props"></wi-button>
          <wi-button id="icon-object-end" icon-position="end" type="major" label="Bold icon at end"></wi-button>
        </div>
      `,setup(e){let t=e.querySelector(`#icon-object`);t&&(t.icon={icon:`e8b8`,size:`large`,weight:`300`});let n=e.querySelector(`#icon-object-end`);n&&(n.icon={icon:`e163`,weight:`bold`})},json:{component:`wi-button`,label:`Save`,type:`major`,usage:`safe`,icon:`e161`,iconPosition:`start`}},{title:`block, text-transform and CSS variables`,description:`<code>block</code> stretches to the container. Labels are UPPERCASE by default; <code>text-transform</code> overrides that. <code>--button-color</code>, <code>--size</code> and <code>--border-radius</code> are the documented escape hatches.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-button block type="major" label="block button"></wi-button>
          <div class="docs-row">
            <wi-button type="minor" text-transform="none" label="text-transform none"></wi-button>
            <wi-button type="minor" text-transform="capitalize" label="capitalize me"></wi-button>
            <wi-button type="minor" text-transform="uppercase" label="uppercase"></wi-button>
            <wi-button
              type="major"
              label="--button-color"
              style="--button-color: var(--color-major); --size: var(--size-5); --border-radius: 14px;"></wi-button>
          </div>
        </div>
      `},{title:`Link mode`,description:`Set <code>href</code> (or <code>element="a"</code>) and the component renders an anchor. A disabled link drops its <code>href</code> and exposes <code>aria-disabled</code> instead of pretending to navigate. The click detail carries <code>href</code>.`,html:`
        <div class="docs-row">
          <wi-button href="https://example.com" target="_blank" type="minor" label="Open example.com"></wi-button>
          <wi-button element="a" href="#/wi-icon" type="major" label="Go to wi-icon"></wi-button>
          <wi-button href="https://example.com" type="minor" disabled label="Disabled link"></wi-button>
        </div>
      `,json:{component:`wi-button`,label:`Documentation`,element:`a`,href:`https://example.com`,target:`_blank`}}]};function Mg(e){return e.querySelector(`wi-button-group`)}var Ng={id:`wi-button-group`,title:`wi-button-group`,category:`General`,status:`stable`,summary:`A row (or column) of wi-buttons rendered from an items array. Prefer items over hand-authored children for generated UI; the slot is an escape hatch. Layout props (gap, direction, justify, wrap) come from wi-group.`,examples:[{title:`items (data-driven, preferred)`,description:`<code>items</code> is an array of <code>WiButtonProps</code>. Per-item props win over the group defaults. The buttons dispatch <code>wi-button-click</code> with their own <code>value</code> — click them and watch the log.`,html:`
        <wi-button-group id="items"></wi-button-group>
      `,setup(e){let t=Mg(e);t&&(t.items=[{label:`Back`,icon:`e5c4`},{label:`Save`,value:`save`,type:`major`,usage:`safe`,icon:`e161`},{label:`Delete`,value:`delete`,usage:`danger`,icon:`e872`}])},json:{component:`wi-button-group`,items:[{label:`Back`,icon:`e5c4`},{label:`Save`,value:`save`,type:`major`,usage:`safe`,icon:`e161`},{label:`Delete`,value:`delete`,usage:`danger`,icon:`e872`}]}},{title:`itemsProps (shared defaults)`,description:`<code>itemsProps</code> is a <code>Partial&lt;WiButtonProps&gt;</code> applied to every button before the item's own props, so a whole toolbar can share <code>size</code>/<code>type</code>.`,html:`
        <wi-button-group id="items-props" gap="1"></wi-button-group>
      `,setup(e){let t=Mg(e);t&&(t.itemsProps={size:`small`,type:`minor`,shape:`capsule`},t.items=[{label:`Cut`,icon:`e14e`},{label:`Copy`,icon:`e14d`},{label:`Paste`,icon:`e14f`},{label:`Delete`,icon:`e872`,usage:`danger`}])},json:{component:`wi-button-group`,gap:`1`,itemsProps:{size:`small`,type:`minor`,shape:`capsule`},items:[{label:`Cut`,icon:`e14e`},{label:`Copy`,icon:`e14d`},{label:`Paste`,icon:`e14f`},{label:`Delete`,icon:`e872`,usage:`danger`}]}},{title:`whole (segmented control)`,description:`<code>whole</code> fuses the buttons into one segmented control (<code>gap</code> effectively becomes 0). Same effect with <code>gap="0"</code>.`,html:`
        <div class="docs-col">
          <wi-button-group id="segmented" whole></wi-button-group>
          <wi-button-group id="segmented-capsule" gap="0"></wi-button-group>
        </div>
      `,setup(e){let t=[{label:`Day`,value:`day`},{label:`Week`,value:`week`,type:`major`},{label:`Month`,value:`month`}],n=e.querySelector(`#segmented`);n&&(n.items=t);let r=e.querySelector(`#segmented-capsule`);r&&(r.itemsProps={shape:`capsule`,size:`small`},r.items=t)},json:{component:`wi-button-group`,whole:!0,items:[{label:`Day`,value:`day`},{label:`Week`,value:`week`,type:`major`},{label:`Month`,value:`month`}]}},{title:`label, required and inline`,description:`<code>label</code> renders a group caption (<code>aria-label</code> on the inner group), <code>required</code> marks it, and <code>inline</code> switches the host to inline-flex so text can flow around it.`,html:`
        <div class="docs-col">
          <wi-button-group label="Actions" required>
            <wi-button type="minor" label="Cancel"></wi-button>
            <wi-button type="major" usage="safe" label="Confirm"></wi-button>
          </wi-button-group>
          <p>
            Inline:
            <wi-button-group inline gap="1">
              <wi-button size="small" type="text" label="one"></wi-button>
              <wi-button size="small" type="text" label="two"></wi-button>
            </wi-button-group>
            inside a sentence.
          </p>
        </div>
      `,json:{component:`wi-button-group`,label:`Actions`,required:!0,items:[{label:`Cancel`},{label:`Confirm`,type:`major`,usage:`safe`}]}},{title:`direction, justify and wrap`,description:`Layout props are forwarded to the inner <code>wi-group</code>: <code>direction</code>, <code>justify</code>, <code>wrap</code> and <code>gap</code> (0–4 → 0/8/16/24/32px).`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-button-group direction="column" gap="1" style="width: 200px;">
            <wi-button type="minor" label="Stacked 1"></wi-button>
            <wi-button type="minor" label="Stacked 2"></wi-button>
            <wi-button type="major" label="Stacked 3"></wi-button>
          </wi-button-group>
          <wi-button-group justify="space-between" gap="1" class="docs-full">
            <wi-button type="text" label="Left"></wi-button>
            <wi-button type="text" label="Middle"></wi-button>
            <wi-button type="text" label="Right"></wi-button>
          </wi-button-group>
          <wi-button-group justify="center" gap="2" wrap="nowrap" style="max-width: 260px;">
            <wi-button size="small" type="minor" label="nowrap"></wi-button>
            <wi-button size="small" type="minor" label="keeps"></wi-button>
            <wi-button size="small" type="minor" label="one line"></wi-button>
          </wi-button-group>
        </div>
      `},{title:`disabled group`,description:`<code>disabled</code> disables every button in the group, including items rendered from the <code>items</code> array. Clicks are swallowed, so the event log stays empty.`,html:`
        <wi-button-group disabled gap="1">
          <wi-button type="minor" label="Disabled A"></wi-button>
          <wi-button type="major" label="Disabled B"></wi-button>
        </wi-button-group>
      `,json:{component:`wi-button-group`,disabled:!0,items:[{label:`Disabled A`},{label:`Disabled B`,type:`major`}]}},{title:`Slot escape hatch`,description:`Hand-authored children are projected into the group when <code>items</code> is empty — useful in templates, and the reason the demos above can stay pure HTML.`,html:`
        <wi-button-group gap="2" justify="end">
          <wi-button type="text" label="Docs"></wi-button>
          <wi-button type="minor" icon="e872" usage="danger" label="Remove"></wi-button>
          <wi-button type="major" usage="safe" icon="e5ca" label="Publish"></wi-button>
        </wi-button-group>
      `},{title:`Mixed types and sizes in one row`,description:`A realistic toolbar: item props override the shared <code>itemsProps</code>, so one primary action can stand out.`,html:`
        <wi-button-group id="toolbar" label="Toolbar" gap="2" justify="space-between"></wi-button-group>
      `,setup(e){let t=Mg(e);t&&(t.itemsProps={type:`minor`,size:`small`},t.items=[{label:`Refresh`,icon:`e5d5`},{label:`Search`,icon:`e8b6`},{label:`Export`,icon:`f090`},{label:`New`,icon:`e145`,type:`major`,size:`small`,usage:`safe`}])},json:{component:`wi-button-group`,label:`Toolbar`,gap:`2`,justify:`space-between`,itemsProps:{type:`minor`,size:`small`},items:[{label:`Refresh`,icon:`e5d5`},{label:`Search`,icon:`e8b6`},{label:`Export`,icon:`f090`},{label:`New`,icon:`e145`,type:`major`,usage:`safe`}]}}]};function Pg(e){return e.querySelector(`wi-checkbox-group`)}var Fg=[{label:`Email`,value:`email`},{label:`SMS`,value:`sms`},{label:`Push`,value:`push`,icon:`e88a`},{label:`Fax (disabled)`,value:`fax`,disabled:!0}],Ig={id:`wi-checkbox-group`,title:`wi-checkbox-group`,category:`Data Input`,status:`stable`,summary:`A multi-choice option set rendered from options, each a wi-checkbox. Use for choosing zero or more values from a known list. Supports selectAll, button mode, and layout forwarding via wi-group.`,examples:[{title:`Options and value`,description:`Select options: the group updates <code>value</code> and dispatches <code>wi-value-change</code> with <code>{ name?, value }</code> (the full selected array).`,html:`
        <wi-checkbox-group label="Notifications" name="notifications"></wi-checkbox-group>
      `,setup(e){let t=Pg(e);t&&(t.options=Fg,t.value=[`email`])},json:{component:`wi-checkbox-group`,label:`Notifications`,name:`notifications`,value:[`email`],options:Fg}},{title:`Select all`,description:`<code>selectAll</code> adds a leading checkbox. It is checked when all are selected, indeterminate when partially selected. Checking it selects every non-disabled option; unchecking it clears. Customise its label with <code>selectAllLabel</code>.`,html:`
        <wi-checkbox-group label="Notifications" name="notifications-sa" select-all select-all-label="Toggle all"></wi-checkbox-group>
      `,setup(e){let t=Pg(e);t&&(t.options=Fg,t.value=[`email`,`sms`])},json:{component:`wi-checkbox-group`,label:`Notifications`,name:`notifications`,value:[`email`,`sms`],selectAll:!0,options:Fg}},{title:`Button mode`,description:`<code>button</code> renders options as segmented wi-button toggles. Pass an object for <code>shape</code>. Combine with <code>whole</code> or <code>gap="0"</code> to fuse them.`,html:`
        <wi-checkbox-group label="Billing" name="billing" gap="0" whole></wi-checkbox-group>
      `,setup(e){let t=Pg(e);t&&(t.button={shape:`capsule`},t.value=[`monthly`],t.options=[{label:`Monthly`,value:`monthly`},{label:`Annual`,value:`annual`},{label:`Biennial`,value:`biennial`,disabled:!0}])},json:{component:`wi-checkbox-group`,label:`Billing`,name:`billing`,value:[`monthly`],whole:!0,button:{shape:`capsule`},options:[{label:`Monthly`,value:`monthly`},{label:`Annual`,value:`annual`}]}},{title:`optionsProps (shared defaults)`,description:`<code>optionsProps</code> is a <code>Partial&lt;WiCheckboxProps&gt;</code> applied to every option before its own props — handy for a shared <code>size</code> or <code>usage</code>.`,html:`
        <div class="docs-col">
          <wi-checkbox-group label="small" name="size-small"></wi-checkbox-group>
          <wi-checkbox-group label="large" name="size-large"></wi-checkbox-group>
        </div>
      `,setup(e){let t=e.querySelector(`[name="size-small"]`);t&&(t.optionsProps={size:`small`},t.options=[{label:`A`,value:`a`},{label:`B`,value:`b`}],t.value=[`a`]);let n=e.querySelector(`[name="size-large"]`);n&&(n.optionsProps={size:`large`,usage:`safe`},n.options=[{label:`C`,value:`c`},{label:`D`,value:`d`}],n.value=[`c`])},json:{component:`wi-checkbox-group`,label:`Options`,name:`opts`,optionsProps:{size:`large`,usage:`safe`},options:[{label:`A`,value:`a`},{label:`B`,value:`b`}]}},{title:`required, readOnly and disabled`,description:`<code>required</code> marks the label. <code>readonly</code> blocks changes. <code>disabled</code> disables every option. Group-level flags are OR-ed with each option's own flags.`,html:`
        <div class="docs-col">
          <wi-checkbox-group label="Required" name="flags-required" required></wi-checkbox-group>
          <wi-checkbox-group label="Read only" name="flags-readonly" readonly></wi-checkbox-group>
          <wi-checkbox-group label="Disabled" name="flags-disabled" disabled></wi-checkbox-group>
        </div>
      `,setup(e){let t=[{label:`Alpha`,value:`alpha`},{label:`Beta`,value:`beta`}],n=e.querySelector(`[name="flags-required"]`);n&&(n.options=t);let r=e.querySelector(`[name="flags-readonly"]`);r&&(r.options=t,r.value=[`beta`]);let i=e.querySelector(`[name="flags-disabled"]`);i&&(i.options=t,i.value=[`alpha`])},json:{component:`wi-checkbox-group`,label:`Flags`,name:`flags`,required:!0,readOnly:!1,disabled:!1,options:[{label:`Alpha`,value:`alpha`},{label:`Beta`,value:`beta`}]}},{title:`error and prompt`,description:`<code>error</code> flags the group and <code>prompt</code> shows a message underneath.`,html:`
        <wi-checkbox-group label="Interests" name="interests" error prompt="Select at least one interest."></wi-checkbox-group>
      `,setup(e){let t=Pg(e);t&&(t.options=[{label:`Design`,value:`design`},{label:`Engineering`,value:`engineering`}])},json:{component:`wi-checkbox-group`,label:`Interests`,error:!0,prompt:`Select at least one interest.`,options:[{label:`Design`,value:`design`},{label:`Engineering`,value:`engineering`}]}},{title:`Layout props`,description:`Forwarded to the inner <code>wi-group</code>: <code>direction</code>, <code>gap</code>, <code>justify</code>, <code>wrap</code>, <code>inline</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-checkbox-group label="Column" name="layout-column" direction="column"></wi-checkbox-group>
          <wi-checkbox-group label="Space between" name="layout-justify" justify="space-between" style="max-width: 320px;"></wi-checkbox-group>
        </div>
      `,setup(e){let t=[{label:`Alpha`,value:`alpha`},{label:`Beta`,value:`beta`},{label:`Gamma`,value:`gamma`}];for(let n of[`layout-column`,`layout-justify`]){let r=e.querySelector(`[name="${n}"]`);r&&(r.options=t,r.value=[`beta`])}}}]},Lg={id:`wi-checkbox`,title:`wi-checkbox`,category:`Data Input`,status:`stable`,summary:`A single native checkbox with Wise Widgets styling. Use for a standalone boolean choice, or as one option inside wi-checkbox-group. Do not use for single-choice selection; use wi-radio-group instead.`,examples:[{title:`Basic checked / unchecked`,description:`Toggle the checkbox: <code>wi-value-change</code> fires with <code>{ name?, value?, checked }</code>.`,html:`
        <div class="docs-col">
          <wi-checkbox label="Unchecked" value="demo"></wi-checkbox>
          <wi-checkbox label="Checked" value="demo" checked></wi-checkbox>
        </div>
      `,json:{component:`wi-checkbox`,label:`Accept terms`,value:`agreed`}},{title:`States`,description:`<code>checked</code>, <code>indeterminate</code>, <code>readonly</code>, <code>disabled</code>, <code>disabled checked</code>. <code>indeterminate</code> is property-only — set it in <code>setup</code>.`,html:`
        <div class="docs-col">
          <wi-checkbox label="Unchecked" value="unchecked"></wi-checkbox>
          <wi-checkbox label="Checked" value="checked" checked></wi-checkbox>
          <wi-checkbox id="indeterminate-demo" label="Indeterminate" value="indeterminate"></wi-checkbox>
          <wi-checkbox label="Readonly" value="readonly" readonly checked></wi-checkbox>
          <wi-checkbox label="Disabled" value="disabled" disabled></wi-checkbox>
          <wi-checkbox label="Disabled checked" value="disabled-checked" disabled checked></wi-checkbox>
        </div>
      `,setup(e){let t=e.querySelector(`#indeterminate-demo`);t&&(t.indeterminate=!0)},json:{component:`wi-checkbox`,label:`Indeterminate`,value:`indeterminate`,indeterminate:!0}},{title:`Sizes`,description:`<code>small</code>, <code>middle</code> (default), <code>large</code>, <code>extra</code>.`,html:`
        <div class="docs-row">
          <wi-checkbox label="small" value="small" size="small" checked></wi-checkbox>
          <wi-checkbox label="middle" value="middle" size="middle" checked></wi-checkbox>
          <wi-checkbox label="large" value="large" size="large" checked></wi-checkbox>
          <wi-checkbox label="extra" value="extra" size="extra" checked></wi-checkbox>
        </div>
      `,json:{component:`wi-checkbox`,label:`middle`,size:`middle`}},{title:`Usage`,description:`<code>normal</code>, <code>safe</code>, <code>notice</code>, <code>caution</code>, <code>danger</code>. Controls the checked color.`,html:`
        <div class="docs-row">
          <wi-checkbox label="normal" value="normal" usage="normal" checked></wi-checkbox>
          <wi-checkbox label="safe" value="safe" usage="safe" checked></wi-checkbox>
          <wi-checkbox label="notice" value="notice" usage="notice" checked></wi-checkbox>
          <wi-checkbox label="caution" value="caution" usage="caution" checked></wi-checkbox>
          <wi-checkbox label="danger" value="danger" usage="danger" checked></wi-checkbox>
        </div>
      `,json:{component:`wi-checkbox`,label:`danger`,usage:`danger`}},{title:`Icons`,description:`<code>icon</code> (code point or object), <code>iconPosition</code> (<code>start</code>/<code>end</code>), <code>iconOnly</code>. Object icons are property-only.`,html:`
        <div class="docs-col">
          <wi-checkbox label="Icon start (default)" value="icon-start" icon="e88a" checked></wi-checkbox>
          <wi-checkbox label="Icon end" value="icon-end" icon="e88a" icon-position="end" checked></wi-checkbox>
          <wi-checkbox label="Accessible name" value="icon-only" icon="e88a" icon-only checked></wi-checkbox>
          <wi-checkbox id="icon-object-demo" label="Object icon props" value="icon-obj" checked></wi-checkbox>
        </div>
      `,setup(e){let t=e.querySelector(`#icon-object-demo`);t&&(t.icon={icon:`e88a`,size:`large`,weight:`300`})},json:{component:`wi-checkbox`,label:`Accept terms`,icon:`e88a`,iconPosition:`start`}},{title:`Agee to terms (realistic)`,description:`A required confirmation checkbox — the canonical use case for a standalone wi-checkbox outside of a group.`,html:`
        <wi-checkbox
          name="terms"
          label="I agree to the terms and conditions"
          value="agreed"
          required></wi-checkbox>
      `,json:{component:`wi-checkbox`,name:`terms`,label:`I agree to the terms and conditions`,value:`agreed`,required:!0}}]},Rg={id:`wi-code`,title:`wi-code`,category:`Data Display`,status:`beta`,summary:`Display code with optional syntax highlighting, line numbers, and copying. Install the optional prismjs peer dependency to enable highlighting.`,examples:[{title:`Syntax highlighting`,html:`<wi-code language="javascript" code="const answer = 42;"></wi-code>`},{title:`Plain text`,html:`<wi-code code="No highlighter is loaded for plain text."></wi-code>`},{title:`Multiline code`,description:`Place source text inside the component to preserve its indentation and line breaks.`,html:`<wi-code language="javascript" heading="greetings.js">const users = [
  { name: 'Ada', active: true },
  { name: 'Grace', active: false },
  { name: 'Linus', active: true },
];

function greetActiveUsers(users) {
  return users
    .filter((user) => user.active)
    .map((user) => \`Hello, \${user.name}!\`);
}

console.log(greetActiveUsers(users));</wi-code>`},{title:`Wrapped code`,html:`<wi-code language="html" wrap code="&lt;button&gt;A long line of example code&lt;/button&gt;"></wi-code>`},{title:`TSX highlighting`,html:`<wi-code language="tsx" heading="Greeting.tsx">type Props = { name: string };

export function Greeting({ name }: Props) {
  return &lt;h1&gt;Hello, {name}!&lt;/h1&gt;;
}</wi-code>`}]},zg={id:`wi-divider`,title:`wi-divider`,category:`Layout`,status:`stable`,summary:`A visual separator line with an optional label. Use to divide content sections or items. For flex-based spacing, use wi-flex or wi-group instead.`,examples:[{title:`Horizontal (default)`,description:`A plain horizontal divider between blocks of content. Default <code>direction</code> is <code>horizontal</code>, <code>lineStyle</code> is <code>solid</code>, <code>spacing</code> is <code>2</code>.`,html:`
        <div style="border:1px solid var(--color-gray-80); padding: 16px; border-radius: 4px;">
          <p>Content above</p>
          <wi-divider></wi-divider>
          <p>Content below</p>
        </div>
      `,json:{component:`wi-divider`}},{title:`Vertical (inline flex)`,description:`Set <code>direction="vertical"</code> inside a flex row. The divider renders as an inline vertical stroke separating items.`,html:`
        <div style="display:flex; align-items:center; border:1px solid var(--color-gray-80); padding: 16px; border-radius: 4px; height: 64px;">
          <span>Left</span>
          <wi-divider direction="vertical"></wi-divider>
          <span>Middle</span>
          <wi-divider direction="vertical"></wi-divider>
          <span>Right</span>
        </div>
      `,json:{component:`wi-divider`,direction:`vertical`}},{title:`Line styles`,description:`<code>lineStyle</code>: <code>solid</code>, <code>dashed</code>, <code>dotted</code>.`,html:`
        <div class="docs-col">
          <wi-divider line-style="solid"></wi-divider>
          <wi-divider line-style="dashed"></wi-divider>
          <wi-divider line-style="dotted"></wi-divider>
        </div>
      `,json:{component:`wi-divider`,lineStyle:`dashed`}},{title:`Label positions`,description:`<code>labelPosition</code>: <code>start</code>, <code>center</code> (default), <code>end</code>. Only applies when <code>label</code> is non-empty.`,html:`
        <div class="docs-col">
          <wi-divider label="Start" label-position="start"></wi-divider>
          <wi-divider label="Center" label-position="center"></wi-divider>
          <wi-divider label="End" label-position="end"></wi-divider>
        </div>
      `,json:{component:`wi-divider`,label:`Center`,labelPosition:`center`}},{title:`Spacing`,description:`<code>spacing</code>: <code>0</code>–<code>4</code>, controls the vertical margin around the line.`,html:`
        <div class="docs-col">
          <p>spacing=0</p>
          <wi-divider spacing="0"></wi-divider>
          <p>spacing=1</p>
          <wi-divider spacing="1"></wi-divider>
          <p>spacing=2 (default)</p>
          <wi-divider spacing="2"></wi-divider>
          <p>spacing=3</p>
          <wi-divider spacing="3"></wi-divider>
          <p>spacing=4</p>
          <wi-divider spacing="4"></wi-divider>
        </div>
      `,json:{component:`wi-divider`,spacing:`2`}},{title:`Usage`,description:`<code>usage</code>: <code>normal</code>, <code>muted</code>, <code>safe</code>, <code>notice</code>, <code>caution</code>, <code>danger</code>. Changes the line color.`,html:`
        <div class="docs-col">
          <wi-divider usage="normal" label="normal"></wi-divider>
          <wi-divider usage="muted" label="muted"></wi-divider>
          <wi-divider usage="safe" label="safe"></wi-divider>
          <wi-divider usage="notice" label="notice"></wi-divider>
          <wi-divider usage="caution" label="caution"></wi-divider>
          <wi-divider usage="danger" label="danger"></wi-divider>
        </div>
      `,json:{component:`wi-divider`,usage:`muted`}},{title:`Toolbar composition`,description:`Vertical dividers with <code>spacing="0"</code> between buttons in a toolbar. Combine with <a href="#/wi-flex">wi-flex</a> for the container.`,html:`
        <div style="display:flex; align-items:center; gap: 4px; padding: 8px; border:1px solid var(--color-gray-80); border-radius: 4px;">
          <wi-button type="minor" size="small">Cut</wi-button>
          <wi-button type="minor" size="small">Copy</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small">Paste</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small" icon="e8e1" icon-only label="Settings"></wi-button>
        </div>
      `,json:{component:`wi-divider`,direction:`vertical`,spacing:`0`}},{title:`Invalid input fallbacks`,description:`Unknown enum values fall back to defaults: <code>direction</code> → <code>horizontal</code>, <code>lineStyle</code> → <code>solid</code>, <code>spacing</code> → <code>2</code>, <code>usage</code> → <code>normal</code>.`,html:`
        <wi-divider id="fallback-divider" label="Fallback"></wi-divider>
      `,setup(e){let t=e.querySelector(`#fallback-divider`);t&&(t.direction=`diagonal`,t.spacing=`999`)},json:{note:`Invalid values fall back: direction→horizontal, spacing→2.`,component:`wi-divider`,direction:`diagonal`,spacing:`999`}}]},Bg=[`#6B3EA7`,`#3867D6`,`#13874A`,`#C39024`,`#F01941`],$=(e,t)=>`<div style="padding:12px 16px; background:${Bg[t]}; color:#fff; border-radius:4px; font-size:13px; font-weight:500; white-space:nowrap;">${e}</div>`,Vg={id:`wi-flex`,title:`wi-flex`,category:`Layout`,status:`stable`,summary:`A slot-based flex container with token-constrained props. Use for arranging children in rows or columns with consistent spacing. For grid layouts, use wi-grid; for form fields, use wi-group.`,examples:[{title:`Default (row, gap 2)`,description:`Default is <code>direction="row"</code>, <code>gap="2"</code>, <code>align="stretch"</code>, <code>justify="start"</code>, <code>wrap="nowrap"</code>.`,html:`
        <wi-flex style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:60px;">
          ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
        </wi-flex>
      `,json:{component:`wi-flex`}},{title:`Direction`,description:`<code>row</code>, <code>row-reverse</code>, <code>column</code>, <code>column-reverse</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">row (default)</h3>
          <wi-flex direction="row" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">row-reverse</h3>
          <wi-flex direction="row-reverse" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">column</h3>
          <wi-flex direction="column" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">column-reverse</h3>
          <wi-flex direction="column-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,direction:`column`}},{title:`Gap`,description:`<code>0</code>–<code>4</code>, default <code>2</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=0</h3>
          <wi-flex gap="0" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=2 (default)</h3>
          <wi-flex gap="2" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">gap=4</h3>
          <wi-flex gap="4" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,gap:`0`}},{title:`Align`,description:`<code>start</code>, <code>center</code>, <code>end</code>, <code>stretch</code> (default), <code>baseline</code>. Change the cross-axis alignment of children.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align=start</h3>
          <wi-flex align="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${$(`A`,0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align=center</h3>
          <wi-flex align="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${$(`A`,0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align=end</h3>
          <wi-flex align="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${$(`A`,0)}<div style="padding:24px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Tall</div>${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align=stretch (default)</h3>
          <wi-flex align="stretch" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${$(`A`,0)}<div style="padding:12px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:13px; font-weight:500;">Stretch</div>${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">align=baseline</h3>
          <wi-flex align="baseline" style="padding:8px; border:1px dashed #ccc; border-radius:4px; min-height:80px;">
            ${$(`A`,0)}<div style="padding:12px 16px; background:#8854D0; color:#fff; border-radius:4px; font-size:20px; font-weight:500;">Big</div>${$(`C`,2)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,align:`center`}},{title:`Justify`,description:`<code>start</code>, <code>end</code>, <code>center</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=start (default)</h3>
          <wi-flex justify="start" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=center</h3>
          <wi-flex justify="center" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=end</h3>
          <wi-flex justify="end" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=space-between</h3>
          <wi-flex justify="space-between" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=space-around</h3>
          <wi-flex justify="space-around" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">justify=space-evenly</h3>
          <wi-flex justify="space-evenly" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,justify:`space-between`}},{title:`Wrap`,description:`<code>nowrap</code> (default), <code>wrap</code>, <code>wrap-reverse</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=nowrap (default)</h3>
          <wi-flex wrap="nowrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap</h3>
          <wi-flex wrap="wrap" style="margin-bottom:8px; padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
          <h3 style="margin:0 0 4px; font-size:0.875rem;">wrap=wrap-reverse</h3>
          <wi-flex wrap="wrap-reverse" style="padding:8px; border:1px dashed #ccc; border-radius:4px; max-width:240px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}${$(`D`,3)}${$(`E`,4)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,wrap:`wrap`}},{title:`Inline and block`,description:`<code>inline</code> uses <code>inline-flex</code> so the container flows in text. <code>block</code> sets <code>width: 100%</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <h3 style="margin:0 0 4px; font-size:0.875rem;">inline (inline-flex)</h3>
          <p>
            Some text
            <wi-flex inline gap="1" style="vertical-align:middle; border:1px dashed #ccc; border-radius:4px; padding:4px;">
              ${$(`A`,0)}${$(`B`,1)}
            </wi-flex>
            more text flowing inline.
          </p>
          <h3 style="margin:16px 0 4px; font-size:0.875rem;">block (width: 100%)</h3>
          <wi-flex block gap="2" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
            ${$(`A`,0)}${$(`B`,1)}${$(`C`,2)}
          </wi-flex>
        </div>
      `,json:{component:`wi-flex`,inline:!0,block:!1}},{title:`Toolbar composition`,description:`Combine <code>wi-flex</code> with <code>wi-button</code> and <code>wi-divider</code> for a toolbar: <code>inline</code>, <code>align="center"</code>, <code>gap="1"</code>.`,html:`
        <wi-flex inline align="center" gap="1" style="padding:8px; border:1px solid var(--color-gray-80); border-radius:6px;">
          <wi-button type="minor" size="small">Undo</wi-button>
          <wi-button type="minor" size="small">Redo</wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="minor" size="small" icon="e8e1" icon-only label="Bold"></wi-button>
          <wi-button type="minor" size="small" icon="e8e2" icon-only label="Italic"></wi-button>
          <wi-divider direction="vertical" spacing="0"></wi-divider>
          <wi-button type="major" size="small">Save</wi-button>
        </wi-flex>
      `,json:{component:`wi-flex`,inline:!0,align:`center`,gap:`1`,_children:[{component:`wi-button`,label:`Undo`,type:`minor`,size:`small`},{component:`wi-divider`,direction:`vertical`},{component:`wi-button`,label:`Save`,type:`major`,size:`small`}]}},{title:`Invalid input fallbacks`,description:`Invalid enum values fall back to defaults: <code>direction</code> → <code>row</code>, <code>gap</code> → <code>2</code>, <code>align</code> → <code>stretch</code>.`,html:`
        <wi-flex id="fallback-flex" style="padding:8px; border:1px dashed #ccc; border-radius:4px;">
          ${$(`A`,0)}${$(`B`,1)}
        </wi-flex>
      `,setup(e){let t=e.querySelector(`#fallback-flex`);t&&(t.direction=`diagonal`,t.gap=`xs`)},json:{note:`Invalid: direction→row, gap→2.`,component:`wi-flex`,direction:`diagonal`,gap:`xs`}}]},Hg={id:`wi-group`,title:`wi-group`,category:`Layout`,status:`stable`,summary:`A constrained layout primitive for related controls: it owns the label and the flex props (gap, direction, justify, wrap) and can render a small items array. Prefer the specialized collections — wi-button-group, wi-radio-group — when every child is the same component type.`,examples:[{title:`items (mixed kinds)`,description:`<code>items</code> accepts four kinds: <code>text</code> (a span), <code>icon</code>, <code>button</code> and <code>radio</code>. It is a property (<code>attribute: false</code>), hence the <code>setup</code> hook. Click the radio or the button to see events bubble out of the group.`,html:`
        <wi-group label="Tools" gap="2"></wi-group>
      `,setup(e){let t=e.querySelector(`wi-group`);t&&(t.items=[{kind:`text`,label:`Status`},{kind:`icon`,props:{icon:`e88a`}},{kind:`button`,props:{label:`Open`,type:`minor`}},{kind:`radio`,props:{label:`Enabled`,value:`enabled`}}])},json:{component:`wi-group`,label:`Tools`,gap:`2`,items:[{kind:`text`,label:`Status`},{kind:`icon`,props:{icon:`e88a`}},{kind:`button`,props:{label:`Open`,type:`minor`}},{kind:`radio`,props:{label:`Enabled`,value:`enabled`}}]}},{title:`label, required and inline`,description:`<code>label</code> renders a caption and becomes the <code>aria-label</code> of the inner <code>role="group"</code> div; <code>required</code> flags it; <code>inline</code> makes the host inline-flex so the group can sit inside a sentence.`,html:`
        <div class="docs-col">
          <wi-group label="Field set" required gap="1">
            <wi-button size="small" type="minor" label="One"></wi-button>
            <wi-button size="small" type="minor" label="Two"></wi-button>
          </wi-group>
          <p>
            Inline group:
            <wi-group inline gap="1">
              <wi-button size="mini" type="text" label="a"></wi-button>
              <wi-button size="mini" type="text" label="b"></wi-button>
            </wi-group>
            inside a paragraph.
          </p>
        </div>
      `,json:{component:`wi-group`,label:`Field set`,required:!0,gap:`1`}},{title:`gap`,description:`<code>0 | 1 | 2 | 3 | 4</code> → 0 / 8 / 16 / 24 / 32px, resolved through <code>--wi-group-gap</code> (default <code>1</code>).`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-group gap="0">
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
            <wi-button size="small" type="minor" label="gap 0"></wi-button>
          </wi-group>
          <wi-group gap="1">
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
            <wi-button size="small" type="minor" label="gap 1"></wi-button>
          </wi-group>
          <wi-group gap="2">
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
            <wi-button size="small" type="minor" label="gap 2"></wi-button>
          </wi-group>
          <wi-group gap="3">
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
            <wi-button size="small" type="minor" label="gap 3"></wi-button>
          </wi-group>
          <wi-group gap="4">
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
            <wi-button size="small" type="minor" label="gap 4"></wi-button>
          </wi-group>
        </div>
      `},{title:`direction`,description:`<code>row | row-reverse | column | column-reverse</code> (default <code>row</code>).`,html:`
        <div class="docs-row docs-row--wide" style="align-items: flex-start;">
          <wi-group direction="row" gap="1" label="row">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="row-reverse" gap="1" label="row-reverse">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="column" gap="1" label="column">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
          <wi-group direction="column-reverse" gap="1" label="column-reverse">
            <wi-button size="small" type="minor" label="1"></wi-button>
            <wi-button size="small" type="minor" label="2"></wi-button>
          </wi-group>
        </div>
      `},{title:`justify`,description:`<code>start | end | center | space-between | space-around | space-evenly</code> along the main axis (needs room to work in, so the groups below are stretched).`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-group justify="start" gap="1">
            <wi-button size="small" type="minor" label="start"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="end" gap="1">
            <wi-button size="small" type="minor" label="end"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="center" gap="1">
            <wi-button size="small" type="minor" label="center"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-between" gap="1">
            <wi-button size="small" type="minor" label="between"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-around" gap="1">
            <wi-button size="small" type="minor" label="around"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
          <wi-group justify="space-evenly" gap="1">
            <wi-button size="small" type="minor" label="evenly"></wi-button>
            <wi-button size="small" type="minor" label="a"></wi-button>
          </wi-group>
        </div>
      `},{title:`wrap`,description:`<code>nowrap | wrap | wrap-reverse</code> (default <code>wrap</code>). The groups are constrained to 220px so the behaviour is visible.`,html:`
        <div class="docs-row docs-row--wide" style="align-items: flex-start;">
          <wi-group wrap="nowrap" gap="1" label="nowrap" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
          <wi-group wrap="wrap" gap="1" label="wrap" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
          <wi-group wrap="wrap-reverse" gap="1" label="wrap-reverse" style="width: 220px;">
            <wi-button size="small" type="minor" label="one"></wi-button>
            <wi-button size="small" type="minor" label="two"></wi-button>
            <wi-button size="small" type="minor" label="three"></wi-button>
          </wi-group>
        </div>
      `},{title:`Slot escape hatch`,description:`Slots are supported for human-authored markup — any element works, including native ones. This is the path the other demos use, and it keeps the snippet copy-pasteable.`,html:`
        <wi-group label="Mixed content" gap="2">
          <button type="button">Native button</button>
          <a href="https://example.com">Native link</a>
          <wi-icon icon="e88e" size="small"></wi-icon>
          <wi-button type="minor" size="small" label="wi-button"></wi-button>
          <span>plain text</span>
        </wi-group>
      `},{title:`Events from grouped controls`,description:`<code>wi-group</code> dispatches nothing itself, but every <code>wi-*</code> event from its children bubbles and is composed, so a single listener on an ancestor sees them all. Change a radio or click a button below.`,html:`
        <wi-group label="Preferences" gap="3" direction="column">
          <wi-group gap="2">
            <wi-radio name="theme" value="light" checked>Light</wi-radio>
            <wi-radio name="theme" value="dark">Dark</wi-radio>
          </wi-group>
          <wi-group gap="1">
            <wi-button size="small" type="minor" value="reset" label="Reset"></wi-button>
            <wi-button size="small" type="major" value="apply" label="Apply"></wi-button>
          </wi-group>
        </wi-group>
      `,setup(e){let t=e.querySelectorAll(`wi-radio`),n=[`light`,`dark`];t.forEach((e,t)=>{e.name=`theme`,e.value=n[t]??`option-${t}`})}}]},Ug={id:`wi-icon`,title:`wi-icon`,category:`General`,status:`stable`,summary:`Renders a Google Material Symbols glyph from a four-digit hexadecimal code point. It is a visual primitive for buttons, radios, groups, tags and inline text — never a clickable control (use wi-button icon-only for that). This release supports the font path only; no SVG sprites, no icon-name map.`,examples:[{title:`Code points`,description:`<code>icon</code> is the Material Symbols code point as four hex digits. Names (<code>"home"</code>), URLs and raw SVG are rejected and fall back to the default glyph.`,html:`
        <div class="docs-row docs-row--tight">
          <span class="docs-cell"><wi-icon icon="e88a"></wi-icon><code class="docs-caption">e88a · home</code></span>
          <span class="docs-cell"><wi-icon icon="e5ca"></wi-icon><code class="docs-caption">e5ca · check</code></span>
          <span class="docs-cell"><wi-icon icon="e5cd"></wi-icon><code class="docs-caption">e5cd · close</code></span>
          <span class="docs-cell"><wi-icon icon="e8b6"></wi-icon><code class="docs-caption">e8b6 · search</code></span>
          <span class="docs-cell"><wi-icon icon="e8b8"></wi-icon><code class="docs-caption">e8b8 · settings</code></span>
          <span class="docs-cell"><wi-icon icon="e161"></wi-icon><code class="docs-caption">e161 · save</code></span>
          <span class="docs-cell"><wi-icon icon="e872"></wi-icon><code class="docs-caption">e872 · delete</code></span>
          <span class="docs-cell"><wi-icon icon="e145"></wi-icon><code class="docs-caption">e145 · add</code></span>
          <span class="docs-cell"><wi-icon icon="e87d"></wi-icon><code class="docs-caption">e87d · favorite</code></span>
          <span class="docs-cell"><wi-icon icon="e838"></wi-icon><code class="docs-caption">e838 · star</code></span>
          <span class="docs-cell"><wi-icon icon="e5c4"></wi-icon><code class="docs-caption">e5c4 · arrow_back</code></span>
          <span class="docs-cell"><wi-icon icon="e5d2"></wi-icon><code class="docs-caption">e5d2 · menu</code></span>
        </div>
      `,json:{component:`wi-icon`,props:{icon:`e88a`}}},{title:`size`,description:`Token values map to the 8px scale (<code>micro</code> 12px … <code>macro</code> 64px), <code>inherit</code> follows the surrounding font size, and any integer from <code>8</code> to <code>128</code> is accepted as pixels (it sets <code>--wi-icon-size</code> on the host).`,html:`
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon icon="e88a" size="inherit"></wi-icon><code class="docs-caption">inherit · 1em</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="micro"></wi-icon><code class="docs-caption">micro · 12</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="mini"></wi-icon><code class="docs-caption">mini · 14</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="small"></wi-icon><code class="docs-caption">small · 16</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="middle"></wi-icon><code class="docs-caption">middle · 24</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="large"></wi-icon><code class="docs-caption">large · 32</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="extra"></wi-icon><code class="docs-caption">extra · 48</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="macro"></wi-icon><code class="docs-caption">macro · 64</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="80"></wi-icon><code class="docs-caption">80 · numeric</code></span>
        </div>
      `,json:{component:`wi-icon`,props:{icon:`e88a`,size:`large`}}},{title:`weight`,description:`Material Symbols is a variable font: <code>weight</code> accepts the common CSS names (<code>thin</code> … <code>bold</code>) or an integer from <code>100</code> to <code>700</code>. Default is <code>200</code>.`,html:`
        <div class="docs-row docs-row--tight">
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="100"></wi-icon><code class="docs-caption">100 · thin</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="200"></wi-icon><code class="docs-caption">200 · extra-light</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="300"></wi-icon><code class="docs-caption">300 · light</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="normal"></wi-icon><code class="docs-caption">normal · 400</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="medium"></wi-icon><code class="docs-caption">medium · 500</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="semi-bold"></wi-icon><code class="docs-caption">semi-bold · 600</code></span>
          <span class="docs-cell"><wi-icon icon="e87d" size="extra" weight="bold"></wi-icon><code class="docs-caption">bold · 700</code></span>
        </div>
      `,json:{component:`wi-icon`,props:{icon:`e87d`,size:`extra`,weight:`bold`}}},{title:`Decorative vs semantic`,description:`Icons are decorative by default (<code>aria-hidden="true"</code>). For a standalone meaningful icon set <code>decorative="false"</code> and give it a <code>label</code>; without a label the normalizer falls back to decorative so assistive tech never meets an unnamed image. <code>label</code> also becomes <code>title</code>.`,html:`
        <div class="docs-col">
          <div class="docs-row">
            <wi-icon icon="e5ca" size="small"></wi-icon>
            <span>Decorative check next to text that already carries the meaning</span>
          </div>
          <div class="docs-row">
            <wi-icon icon="e88a" size="large" decorative="false" label="Home"></wi-icon>
            <span class="docs-caption">decorative="false" + label → role="img"</span>
          </div>
          <div class="docs-row">
            <wi-icon icon="e88a" size="large" decorative="false"></wi-icon>
            <span class="docs-caption">decorative="false" without label → falls back to decorative</span>
          </div>
        </div>
      `,json:{component:`wi-icon`,props:{icon:`e88a`,decorative:!1,label:`Home`,size:`middle`,weight:`normal`}}},{title:`Invalid input fallbacks`,description:`Every prop is normalized: unknown code points, non-hex strings and out-of-range sizes/weights fall back to the default instead of throwing. Nothing here is clickable and nothing is parsed as HTML.`,html:`
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon icon="home" size="large"></wi-icon><code class="docs-caption">icon="home"</code></span>
          <span class="docs-cell"><wi-icon icon="zzzz" size="large"></wi-icon><code class="docs-caption">icon="zzzz"</code></span>
          <span class="docs-cell"><wi-icon icon="1f600" size="large"></wi-icon><code class="docs-caption">icon="1f600"</code></span>
          <span class="docs-cell"><wi-icon icon="" size="large"></wi-icon><code class="docs-caption">icon=""</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="huge"></wi-icon><code class="docs-caption">size="huge"</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="4000"></wi-icon><code class="docs-caption">size="4000"</code></span>
          <span class="docs-cell"><wi-icon icon="e88a" size="large" weight="900"></wi-icon><code class="docs-caption">weight="900"</code></span>
        </div>
      `,json:{note:`Rejected by the schema; the component falls back to defaults instead of rendering it.`,component:`wi-icon`,props:{icon:`home`,style:`color: red`,onclick:`alert(1)`}}},{title:`CSS variables`,description:`<code>--wi-icon-size</code>, <code>--wi-icon-weight</code> and <code>--wi-icon-color</code> (defaults to <code>currentColor</code>) can be overridden from the outside, e.g. by a parent theme.`,html:`
        <div class="docs-row docs-row--tight">
          <wi-icon icon="e838" style="--wi-icon-size: 40px;"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-weight: 700;"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-color: var(--color-caution);"></wi-icon>
          <wi-icon icon="e838" style="--wi-icon-size: 40px; --wi-icon-color: var(--color-major); --wi-icon-weight: 300;"></wi-icon>
          <span style="color: var(--color-notice); font-size: 20px;">
            inherits currentColor + 1em: <wi-icon icon="e88e" size="inherit"></wi-icon>
          </span>
        </div>
      `},{title:`Property API`,description:`From JavaScript the props accept real numbers, not just strings: <code>size = 56</code>, <code>weight = 600</code>. The <code>setup</code> hook below is the same thing the docs do for every property-only demo.`,html:`
        <div class="docs-row docs-row--tight" style="align-items: flex-end;">
          <span class="docs-cell"><wi-icon id="prop-size" icon="e87d"></wi-icon><code class="docs-caption">size = 56</code></span>
          <span class="docs-cell"><wi-icon id="prop-weight" icon="e87d" size="extra"></wi-icon><code class="docs-caption">weight = 600</code></span>
          <span class="docs-cell"><wi-icon id="prop-both" icon="e87d"></wi-icon><code class="docs-caption">both</code></span>
        </div>
      `,setup(e){let t=e.querySelector(`#prop-size`);t&&(t.size=56,t.weight=`100`);let n=e.querySelector(`#prop-weight`);n&&(n.weight=600);let r=e.querySelector(`#prop-both`);r&&(r.size=40,r.weight=700,r.label=`Favourite`,r.decorative=!1)},json:{component:`wi-icon`,props:{icon:`e87d`,size:56,weight:600,decorative:!1,label:`Favourite`}}},{title:`Composition`,description:`Icons are meant to live inside other components. <code>wi-button</code> and <code>wi-radio</code> take <code>icon</code> as a code point or a <code>WiIconProps</code> object; <code>wi-group</code> items accept <code>kind: "icon"</code>.`,html:`
        <div class="docs-col">
          <div class="docs-row">
            <wi-button icon="e88a" type="minor" label="Home"></wi-button>
            <wi-button icon="e5ca" type="major" usage="safe" label="Save"></wi-button>
            <wi-button icon="e872" icon-only label="Delete" type="minor" usage="danger"></wi-button>
            <wi-button state="running" type="minor" label="Running uses e863"></wi-button>
          </div>
          <div class="docs-row">
            <wi-radio name="icon-radio" icon="e838">Starred</wi-radio>
            <wi-radio name="icon-radio" icon="e87d" checked>Favourite</wi-radio>
          </div>
        </div>
      `,json:{component:`wi-button`,label:`Save`,type:`major`,usage:`safe`,icon:{icon:`e5ca`,weight:`bold`}}}]},Wg={id:`wi-input`,title:`wi-input`,category:`Data Input`,status:`stable`,summary:`A native <input> with Wise Widgets styling: label, prefix/suffix, clear button and password visibility toggle. Use for a single line of text, number, email, etc. Use wi-textarea for multi-line text.`,examples:[{title:`Basic usage`,description:`Type into the field: <code>wi-value-change</code> fires on every keystroke, <code>wi-change</code> fires on commit (blur/Enter).`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Name" placeholder="Enter your name"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Name`,placeholder:`Enter your name`}},{title:`Types`,description:`<code>text</code>, <code>password</code>, <code>search</code>, <code>email</code>, <code>tel</code>, <code>url</code>, <code>number</code>. <code>password</code> gets a visibility toggle.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Text" type="text" placeholder="Text"></wi-input>
          <wi-input label="Password" type="password" value="hunter2" placeholder="Password"></wi-input>
          <wi-input label="Search" type="search" placeholder="Search"></wi-input>
          <wi-input label="Email" type="email" placeholder="ada@example.com"></wi-input>
          <wi-input label="Tel" type="tel" placeholder="+1 555 000 0000"></wi-input>
          <wi-input label="URL" type="url" placeholder="https://example.com"></wi-input>
          <wi-input label="Number" type="number" placeholder="100"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Email`,type:`email`,placeholder:`ada@example.com`}},{title:`Shapes`,description:`<code>rectangle</code>, <code>rounded</code> (default), <code>line</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Rectangle" shape="rectangle" placeholder="Rectangle"></wi-input>
          <wi-input label="Rounded" shape="rounded" placeholder="Rounded (default)"></wi-input>
          <wi-input label="Line" shape="line" placeholder="Line"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Rounded`,shape:`rounded`}},{title:`Sizes`,description:`<code>small</code>, <code>middle</code> (default), <code>large</code>, <code>extra</code>.`,html:`
        <div class="docs-row">
          <wi-input label="Small" size="small" placeholder="Small"></wi-input>
          <wi-input label="Middle" size="middle" placeholder="Middle"></wi-input>
          <wi-input label="Large" size="large" placeholder="Large"></wi-input>
          <wi-input label="Extra" size="extra" placeholder="Extra"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Middle`,size:`middle`}},{title:`States: required, readonly, disabled`,description:`<code>required</code> adds an asterisk. <code>readonly</code> blocks edits but stays focusable. <code>disabled</code> blocks everything.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Default" placeholder="Default"></wi-input>
          <wi-input label="Required" required placeholder="Required"></wi-input>
          <wi-input label="Read-only" readonly value="Read-only value"></wi-input>
          <wi-input label="Disabled" disabled value="Disabled value"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Name`,required:!0,disabled:!1,readOnly:!1}},{title:`Error and prompt`,description:`<code>error</code> flags the field; <code>prompt</code> shows a message underneath. <code>promptLevel</code>: <code>safe</code>, <code>notice</code>, <code>caution</code>, <code>danger</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Email" prompt="We will never share your email."></wi-input>
          <wi-input label="Email" error prompt="A valid email is required." value="not-an-email"></wi-input>
          <wi-input label="Username" prompt="Looks good!" prompt-level="safe" value="ada"></wi-input>
          <wi-input label="Username" prompt="Too short." prompt-level="danger" value="ab" error></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Email`,error:!0,prompt:`A valid email is required.`}},{title:`Prefix and suffix`,description:`<code>prefix</code>/<code>suffix</code> accept a string or an object <code>{ icon?, content? }</code> for an icon + text. Object adornments are property-only — set them in <code>setup</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Currency" prefix="$" placeholder="0.00"></wi-input>
          <wi-input label="Weight" suffix="kg" placeholder="0"></wi-input>
          <wi-input id="icon-prefix" label="Search" placeholder="Search"></wi-input>
          <wi-input id="icon-suffix" label="Amount" placeholder="0.00"></wi-input>
        </div>
      `,setup(e){let t=e.querySelector(`#icon-prefix`);t&&(t.prefix={icon:`e88a`});let n=e.querySelector(`#icon-suffix`);n&&(n.suffix={icon:`e88a`,content:`USD`})},json:{component:`wi-input`,label:`Amount`,prefix:{icon:`e88a`},suffix:{icon:`e88a`,content:`USD`}}},{title:`Clearable and password toggle`,description:`<code>clearable</code> shows a clear button when the value is non-empty. <code>type="password"</code> adds a visibility toggle.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Clearable" clearable value="Clear me"></wi-input>
          <wi-input label="Password" type="password" value="hunter2"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Password`,type:`password`,value:`hunter2`}},{title:`Label inside (floating)`,description:`<code>label-inside</code> floats the label inside the field. Combine with <code>block</code> for full-width fields.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-input label="Name" label-inside placeholder="Name"></wi-input>
          <wi-input label="Email" type="email" label-inside shape="line" placeholder="Email"></wi-input>
          <wi-input label="Block + labelInside" label-inside block placeholder="Full width"></wi-input>
        </div>
      `,json:{component:`wi-input`,label:`Email`,type:`email`,labelInside:!0}},{title:`Form sample (composition)`,description:`A realistic sign-up form combining several features: types, required, clearable, label-inside, prompt, prefix, autocomplete.`,html:`
        <form
          class="docs-col docs-col--stretch"
          style="max-width: 360px;"
          onsubmit="event.preventDefault()">
          <wi-input
            label="Full name"
            name="fullName"
            required
            placeholder="Ada Lovelace"
            autocomplete="name"></wi-input>
          <wi-input
            label="Email"
            name="email"
            type="email"
            required
            placeholder="ada@example.com"
            autocomplete="email"
            prefix="@"></wi-input>
          <wi-input
            label="Password"
            name="password"
            type="password"
            required
            placeholder="At least 8 characters"
            minlength="8"
            autocomplete="new-password"></wi-input>
          <wi-input
            label="Phone"
            name="phone"
            type="tel"
            clearable
            placeholder="+1 555 000 0000"
            autocomplete="tel"></wi-input>
          <wi-input
            label="Website"
            name="website"
            type="url"
            label-inside
            placeholder="https://example.com"
            prompt="Optional."
            autocomplete="url"></wi-input>
        </form>
      `,json:{component:`wi-input`,label:`Email`,name:`email`,type:`email`,required:!0,placeholder:`ada@example.com`,autoComplete:`email`}}]};function Gg(e,t){e.querySelectorAll(`wi-radio`).forEach((e,n)=>{let r=t[n];r!==void 0&&(e.value=r,e.label=r)})}var Kg={id:`wi-radio`,title:`wi-radio`,category:`Data Input`,status:`stable`,summary:`One native radio input wrapped in a label. Use it for a single option; use wi-radio-group for an option set, because radio inputs that live in different shadow roots do not exclude each other. Note: label and value are property-only (attribute: false) — the slot provides the visible text.`,examples:[{title:`Basic`,description:`The default slot is the visible label. Change the selection and watch <code>wi-value-change</code> in the log: the detail is <code>{ name, value, label }</code>.`,html:`
        <div class="docs-row">
          <wi-radio name="basic">Basic radio</wi-radio>
          <wi-radio name="basic" checked>Checked by default</wi-radio>
        </div>
      `,setup:e=>Gg(e,[`basic`,`checked`]),json:{component:`wi-radio`,name:`plan`,label:`Pro`,value:`pro`}},{title:`checked, readOnly and disabled`,description:`<code>checked</code> sets the initial state, <code>readOnly</code> (attribute <code>readonly</code>) keeps the value but blocks changes, <code>disabled</code> greys it out and removes it from the tab order.`,html:`
        <div class="docs-row">
          <wi-radio name="states">Unchecked</wi-radio>
          <wi-radio name="states" checked>Checked</wi-radio>
          <wi-radio name="states-readonly" checked readonly>Read-only</wi-radio>
          <wi-radio name="states-disabled">Disabled</wi-radio>
          <wi-radio name="states-disabled" checked disabled>Disabled + checked</wi-radio>
        </div>
      `,setup:e=>Gg(e,[`unchecked`,`checked`,`readonly`,`disabled`,`disabled-checked`])},{title:`size`,description:`<code>mini | small | middle | large | extra</code> — resolved through the shared <code>--size</code> token, so the control and its label scale together.`,html:`
        <div class="docs-row" style="align-items: flex-end;">
          <wi-radio name="size" size="mini" checked>mini</wi-radio>
          <wi-radio name="size" size="small" checked>small</wi-radio>
          <wi-radio name="size" size="middle" checked>middle</wi-radio>
          <wi-radio name="size" size="large" checked>large</wi-radio>
          <wi-radio name="size" size="extra" checked>extra</wi-radio>
        </div>
      `},{title:`usage`,description:`Semantic intent colour for the checked control: <code>normal | safe | notice | caution | danger</code>.`,html:`
        <div class="docs-row">
          <wi-radio name="usage" usage="normal" checked>normal</wi-radio>
          <wi-radio name="usage" usage="safe" checked>safe</wi-radio>
          <wi-radio name="usage" usage="notice" checked>notice</wi-radio>
          <wi-radio name="usage" usage="caution" checked>caution</wi-radio>
          <wi-radio name="usage" usage="danger" checked>danger</wi-radio>
        </div>
      `},{title:`icon, icon-position and icon-only`,description:`<code>icon</code> takes a Material Symbols code point (or a <code>WiIconProps</code> object as a property); <code>icon-position="end"</code> moves it after the label and <code>icon-only</code> drops the text.`,html:`
        <div class="docs-row">
          <wi-radio name="icon" icon="e838" checked>Starred</wi-radio>
          <wi-radio name="icon" icon="e87d">Favourite</wi-radio>
          <wi-radio name="icon-end" icon="e5ca" icon-position="end" checked>Icon at end</wi-radio>
          <wi-radio name="icon-only" icon="e8b8" icon-only checked></wi-radio>
        </div>
      `,json:{component:`wi-radio`,name:`quality`,label:`Starred`,value:`starred`,icon:`e838`,iconPosition:`start`}},{title:`required`,description:`<code>required</code> is forwarded to the native input, so it participates in form validation and constraint reporting.`,html:`
        <form>
          <div class="docs-row">
            <wi-radio name="required" required>Required option A</wi-radio>
            <wi-radio name="required">Option B</wi-radio>
            <button type="submit">Submit (native validation)</button>
          </div>
        </form>
      `,setup:e=>Gg(e,[`a`,`b`])},{title:`A shared name does not make standalone radios exclusive`,description:`Verified in the browser: each <code>wi-radio</code> renders its own <code>&lt;input type="radio"&gt;</code> inside its own shadow root, and radio groups are scoped to a single tree — so both of the radios below stay checked even though they share <code>name="scope"</code>. Use <a href="#/wi-radio-group">wi-radio-group</a> for a single-choice set; it owns the selection through its <code>value</code> prop.`,html:`
        <div class="docs-row">
          <wi-radio name="scope">Option 1</wi-radio>
          <wi-radio name="scope">Option 2</wi-radio>
          <wi-radio name="scope">Option 3</wi-radio>
        </div>
      `,setup:e=>Gg(e,[`one`,`two`,`three`])},{title:`Property API`,description:`Everything is settable from JavaScript, including <code>label</code> (which the attribute does not reach) and a numeric value. The <code>setup</code> hook below is exactly what an agent-rendered host app would do.`,html:`
        <div class="docs-row">
          <wi-radio id="prop-label" name="props"></wi-radio>
          <wi-radio id="prop-number" name="props"></wi-radio>
          <wi-radio id="prop-icon" name="props"></wi-radio>
        </div>
      `,setup(e){let t=e.querySelector(`#prop-label`);t&&(t.label=`Label from a property`,t.value=`from-property`,t.checked=!0);let n=e.querySelector(`#prop-number`);n&&(n.label=42,n.value=42);let r=e.querySelector(`#prop-icon`);r&&(r.label=`Object icon props`,r.value=`object-icon`,r.icon={icon:`e88a`,weight:`bold`})},json:{component:`wi-radio`,name:`props`,label:`Label from a property`,value:`from-property`,checked:!0,icon:{icon:`e88a`,weight:`bold`}}}]};function qg(e){return e.querySelector(`wi-radio-group`)}var Jg=[{label:`Basic`,value:`basic`},{label:`Pro`,value:`pro`},{label:`Enterprise`,value:`enterprise`}],Yg={id:`wi-radio-group`,title:`wi-radio-group`,category:`Data Input`,status:`stable`,summary:`A single-choice option set rendered from items. The group owns the selection (its value prop), which is what makes the options mutually exclusive — standalone wi-radio elements cannot do that across shadow boundaries. Set button to render the set as a segmented control.`,examples:[{title:`items and value`,description:`Select an option: the group updates <code>value</code> and dispatches <code>wi-value-change</code> with <code>{ name, value, label }</code>. Child radio events are stopped, so you only see the group event.`,html:`
        <wi-radio-group label="Plan" name="plan"></wi-radio-group>
      `,setup(e){let t=qg(e);t&&(t.items=Jg,t.value=`pro`)},json:{component:`wi-radio-group`,label:`Plan`,name:`plan`,value:`pro`,items:Jg}},{title:`itemsProps (shared defaults)`,description:`<code>itemsProps</code> is a <code>Partial&lt;WiRadioProps&gt;</code> applied to every option before its own props — handy for a shared <code>size</code> or <code>usage</code>.`,html:`
        <wi-radio-group label="Priority" name="priority" gap="3"></wi-radio-group>
      `,setup(e){let t=qg(e);t&&(t.itemsProps={size:`large`,usage:`notice`},t.items=[{label:`Low`,value:`low`},{label:`Normal`,value:`normal`,usage:`normal`},{label:`High`,value:`high`,usage:`caution`},{label:`Blocked`,value:`blocked`,usage:`danger`}],t.value=`high`)},json:{component:`wi-radio-group`,label:`Priority`,name:`priority`,gap:`3`,itemsProps:{size:`large`,usage:`notice`},items:[{label:`Low`,value:`low`},{label:`Normal`,value:`normal`,usage:`normal`},{label:`High`,value:`high`,usage:`caution`},{label:`Blocked`,value:`blocked`,usage:`danger`}]}},{title:`button mode`,description:`<code>button</code> renders the options as <code>wi-button</code>s (selected = <code>type="major"</code>). Pass an object to control <code>shape</code> and <code>size</code>; combine with <code>whole</code> or <code>gap="0"</code> for a fused segmented control. Use this instead of <code>wi-button-group</code> when the click means "select one".`,html:`
        <div class="docs-col">
          <wi-radio-group label="View" name="view"></wi-radio-group>
          <wi-radio-group label="Billing" name="billing" whole></wi-radio-group>
          <wi-radio-group label="Range" name="range" gap="0"></wi-radio-group>
        </div>
      `,setup(e){let t=e.querySelector(`[name="view"]`);t&&(t.button=!0,t.items=[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`}],t.value=`week`);let n=e.querySelector(`[name="billing"]`);n&&(n.button={shape:`capsule`,size:`small`},n.items=[{label:`Monthly`,value:`monthly`},{label:`Annual`,value:`annual`,icon:`e838`}],n.value=`monthly`);let r=e.querySelector(`[name="range"]`);r&&(r.button={shape:`rectangle`,size:`mini`},r.items=[{label:`1D`,value:`1d`},{label:`1W`,value:`1w`},{label:`1M`,value:`1m`},{label:`1Y`,value:`1y`}],r.value=`1m`)},json:{component:`wi-radio-group`,label:`Billing`,name:`billing`,value:`monthly`,whole:!0,button:{shape:`capsule`,size:`small`},items:[{label:`Monthly`,value:`monthly`},{label:`Annual`,value:`annual`,icon:`e838`}]}},{title:`Layout props`,description:`Forwarded to the inner <code>wi-group</code>: <code>gap</code> (0–4), <code>direction</code>, <code>justify</code>, <code>wrap</code> and <code>inline</code>.`,html:`
        <div class="docs-col docs-col--stretch">
          <wi-radio-group label="Column" name="layout-column" direction="column" gap="1"></wi-radio-group>
          <wi-radio-group label="Space between" name="layout-justify" justify="space-between" gap="1"></wi-radio-group>
          <wi-radio-group label="No wrap" name="layout-wrap" wrap="nowrap" gap="1" style="max-width: 240px;"></wi-radio-group>
        </div>
      `,setup(e){let t=[{label:`Alpha`,value:`alpha`},{label:`Beta`,value:`beta`},{label:`Gamma`,value:`gamma`}];for(let n of[`layout-column`,`layout-justify`,`layout-wrap`]){let r=e.querySelector(`[name="${n}"]`);r&&(r.items=t,r.value=`beta`)}}},{title:`required, readOnly and disabled`,description:`<code>required</code> marks the label and every option; <code>readOnly</code> (attribute <code>readonly</code>) shows the current value but swallows changes; <code>disabled</code> disables the whole set. Neither read-only nor disabled dispatch an event.`,html:`
        <div class="docs-col">
          <wi-radio-group label="Required" name="flags-required" required></wi-radio-group>
          <wi-radio-group label="Read only" name="flags-readonly" readonly></wi-radio-group>
          <wi-radio-group label="Disabled" name="flags-disabled" disabled></wi-radio-group>
        </div>
      `,setup(e){for(let[t,n]of[[`flags-required`,void 0],[`flags-readonly`,`pro`],[`flags-disabled`,`pro`]]){let r=e.querySelector(`[name="${t}"]`);r&&(r.items=Jg,n!==void 0&&(r.value=n))}},json:{component:`wi-radio-group`,label:`Plan`,name:`plan`,required:!0,readOnly:!1,disabled:!1,items:Jg}},{title:`error and prompt`,description:`<code>error</code> flags the set (validation styling) and <code>prompt</code> renders a helper/validation message underneath.`,html:`
        <div class="docs-col">
          <wi-radio-group label="Plan" name="error-plain" prompt="Pick the plan that matches your team size."></wi-radio-group>
          <wi-radio-group label="Plan" name="error-flag" error prompt="A plan is required."></wi-radio-group>
        </div>
      `,setup(e){let t=e.querySelector(`[name="error-plain"]`);t&&(t.items=Jg);let n=e.querySelector(`[name="error-flag"]`);n&&(n.items=Jg,n.itemsProps={usage:`danger`})}},{title:`Icons in options`,description:`Each item is a full <code>WiRadioProps</code>, so options can carry an <code>icon</code>, <code>iconPosition</code>, <code>size</code>, <code>usage</code> or their own <code>disabled</code>.`,html:`
        <div class="docs-col">
          <wi-radio-group label="Quality" name="icons" gap="3"></wi-radio-group>
          <wi-radio-group label="Quality (buttons)" name="icons-button" gap="1"></wi-radio-group>
        </div>
      `,setup(e){let t=[{label:`Draft`,value:`draft`,icon:`e3c9`},{label:`Reviewed`,value:`reviewed`,icon:`e8b6`},{label:`Published`,value:`published`,icon:`e5ca`,usage:`safe`},{label:`Archived`,value:`archived`,icon:`e872`,disabled:!0}],n=e.querySelector(`[name="icons"]`);n&&(n.items=t,n.value=`reviewed`);let r=e.querySelector(`[name="icons-button"]`);r&&(r.button={size:`small`},r.items=t,r.value=`reviewed`)},json:{component:`wi-radio-group`,label:`Quality`,name:`quality`,value:`reviewed`,items:[{label:`Draft`,value:`draft`,icon:`e3c9`},{label:`Reviewed`,value:`reviewed`,icon:`e8b6`},{label:`Published`,value:`published`,icon:`e5ca`,usage:`safe`},{label:`Archived`,value:`archived`,icon:`e872`,disabled:!0}]}},{title:`Invalid input fallbacks`,description:`Unknown enum values fall back to the default instead of throwing, and a null/undefined item is skipped. Duplicate option values warn in development but still render deterministically. Open the console to see the warnings.`,html:`
        <wi-radio-group label="Fallbacks" name="fallbacks"></wi-radio-group>
      `,setup(e){let t=qg(e);t&&(t.items=[{label:`Valid`,value:`valid`,size:`middle`},{label:`Bad size`,value:`bad-size`,size:`huge`},null])},json:{note:`Invalid: size is not one of mini|small|middle|large|extra, and null is not an item.`,component:`wi-radio-group`,items:[{label:`Bad size`,value:`bad-size`,size:`huge`},null]}}]},Xg={id:`wi-switch`,title:`wi-switch`,category:`Data Input`,status:`stable`,summary:`A binary toggle backed by a native checkbox with role="switch". Use for on/off settings that take effect immediately (boolean mode), or a choice between exactly two labeled options via the options tuple.`,examples:[{title:`Boolean on / off`,description:`Toggle the switch: <code>wi-value-change</code> fires with <code>{ name?, value }</code>. Off by default; set <code>value</code> to <code>true</code> for on.`,html:`
        <div class="docs-row">
          <wi-switch label="Off"></wi-switch>
          <wi-switch label="On" value="true"></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`Enable notifications`,value:!0}},{title:`Sizes`,description:`<code>small</code>, <code>middle</code> (default), <code>large</code>, <code>extra</code>.`,html:`
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="small" size="small" value="true"></wi-switch>
          <wi-switch label="middle" size="middle" value="true"></wi-switch>
          <wi-switch label="large" size="large" value="true"></wi-switch>
          <wi-switch label="extra" size="extra" value="true"></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`middle`,size:`middle`,value:!0}},{title:`Usage`,description:`<code>normal</code>, <code>safe</code>, <code>notice</code>, <code>caution</code>, <code>danger</code>. Controls the "on" track color. Use <code>danger</code> only for risky toggles.`,html:`
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="normal" usage="normal" value="true"></wi-switch>
          <wi-switch label="safe" usage="safe" value="true"></wi-switch>
          <wi-switch label="notice" usage="notice" value="true"></wi-switch>
          <wi-switch label="caution" usage="caution" value="true"></wi-switch>
          <wi-switch label="danger" usage="danger" value="true"></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`danger`,usage:`danger`,value:!0}},{title:`States: readonly, disabled, required`,description:`<code>readonly</code> blocks changes but stays focusable. <code>disabled</code> blocks everything. <code>required</code> adds an asterisk on the label.`,html:`
        <div class="docs-row" style="gap: 16px;">
          <wi-switch label="Off"></wi-switch>
          <wi-switch label="On" value="true"></wi-switch>
          <wi-switch label="Read-only on" value="true" readonly></wi-switch>
          <wi-switch label="Read-only off" readonly></wi-switch>
          <wi-switch label="Disabled off" disabled></wi-switch>
          <wi-switch label="Disabled on" value="true" disabled></wi-switch>
          <wi-switch label="Required" required></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`Enable`,value:!0,readOnly:!1,disabled:!1,required:!1}},{title:`Label positions`,description:`<code>labelPosition</code>: <code>start</code> (default, label before track) or <code>end</code> (label after track).`,html:`
        <div class="docs-row" style="gap: 24px;">
          <wi-switch label="Label at start" label-position="start" value="true"></wi-switch>
          <wi-switch label="Label at end" label-position="end" value="true"></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`Label at end`,labelPosition:`end`,value:!0}},{title:`Error and prompt`,description:`<code>error</code> colors track/label/prompt with danger. <code>prompt</code> shows a message below. <code>promptLevel</code>: <code>safe</code>, <code>notice</code>, <code>caution</code>, <code>danger</code>.`,html:`
        <div class="docs-col">
          <wi-switch label="Muted prompt" value="true" prompt="Takes effect immediately"></wi-switch>
          <wi-switch label="Error (danger)" value="true" error usage="danger" prompt="This setting conflicts with your plan" prompt-level="danger"></wi-switch>
          <wi-switch label="Caution" value="true" usage="caution" prompt="Be careful with this setting" prompt-level="caution"></wi-switch>
        </div>
      `,json:{component:`wi-switch`,label:`Dangerous setting`,value:!0,error:!0,usage:`danger`,prompt:`This setting conflicts with your plan`}},{title:`Options mode (two options)`,description:`Set <code>options</code> to a tuple of exactly two <code>{ label?, icon?, value? }</code> objects [off, on]. The track shows the current option's label/icon. <code>options</code> is property-only.`,html:`
        <div class="docs-col">
          <wi-switch id="switch-billing" label="Billing cycle" name="billing"></wi-switch>
          <wi-switch id="switch-theme" label="Theme" name="theme"></wi-switch>
          <wi-switch id="switch-icons" label="Icon-only faces" name="faces"></wi-switch>
          <wi-switch id="switch-numeric" label="Numeric values" name="tier"></wi-switch>
        </div>
      `,setup(e){let t=e.querySelector(`#switch-billing`);t&&(t.options=[{label:`Monthly`,value:`monthly`},{label:`Yearly`,value:`yearly`}],t.value=`monthly`);let n=e.querySelector(`#switch-theme`);n&&(n.options=[{label:`Light`,value:`light`,icon:`e88a`},{label:`Dark`,value:`dark`,icon:`e876`}],n.usage=`notice`,n.value=`dark`);let r=e.querySelector(`#switch-icons`);r&&(r.options=[{icon:`f337`},{icon:`e879`}]);let i=e.querySelector(`#switch-numeric`);i&&(i.options=[{label:`Off`,value:0},{label:`On`,value:1}],i.value=1)},json:{component:`wi-switch`,label:`Billing cycle`,name:`billing`,value:`monthly`,options:[{label:`Monthly`,value:`monthly`},{label:`Yearly`,value:`yearly`,icon:`e88a`}]}},{title:`Settings panel (composition)`,description:`A realistic preferences form combining wi-switch boolean and options mode, wi-input, wi-checkbox-group, and wi-flex layout.`,html:`
        <wi-flex direction="column" gap="3" style="max-width: 440px; padding: 20px; border: 1px solid var(--color-gray-80); border-radius: 8px;">
          <h3 style="margin: 0;">Preferences</h3>
          <wi-switch label="Enable notifications" name="prefs-notify" usage="safe" value="true" prompt="Push and email alerts"></wi-switch>
          <wi-switch label="Auto-update" name="prefs-update" usage="notice"></wi-switch>
          <wi-switch id="prefs-billing" label="Billing cycle" name="prefs-billing"></wi-switch>
          <wi-switch label="Delete logs on exit" name="prefs-purge" usage="danger" prompt-level="caution" prompt="Logs cannot be recovered"></wi-switch>
          <wi-switch label="Experimental UI" name="prefs-experimental" readonly prompt="Managed by your administrator"></wi-switch>
          <wi-input id="prefs-name" label="Display name" name="prefs-name" value="Ada"></wi-input>
          <wi-checkbox-group id="prefs-features" label="Beta features" name="prefs-features"></wi-checkbox-group>
          <wi-flex justify="end" gap="1">
            <wi-button type="minor" label="Cancel"></wi-button>
            <wi-button type="major" usage="safe" label="Save"></wi-button>
          </wi-flex>
        </wi-flex>
      `,setup(e){let t=e.querySelector(`#prefs-billing`);t&&(t.options=[{label:`Monthly`,value:`monthly`},{label:`Yearly`,value:`yearly`}],t.value=`monthly`);let n=e.querySelector(`#prefs-features`);n&&(n.options=[{label:`Dark mode`,value:`dark`},{label:`Spaces`,value:`spaces`}],n.value=[`dark`])},json:{component:`wi-switch`,label:`Enable notifications`,name:`notifications`,value:!0,usage:`safe`}}]},Zg={id:`theming`,title:`theming lab`,category:`Foundations`,status:`stable`,summary:`Can the library be restyled without touching component code — purely through CSS custom properties? Five preset buttons apply plain-CSS token overrides to the specimen below (never to :root, never to component markup) so the gaps are visible, not just documented.`,examples:[{title:`Preset switcher + specimen`,description:`Every preset is plain CSS text, shown unmodified in the panel on the right after you pick it. Read the comments in each preset for what that preset could and could not reach — they are the same notes as the evaluation doc, kept next to the tokens they describe.`,html:`
        <docs-theming-lab></docs-theming-lab>
      `,json:{note:`See docs-src/guides/theming/presets.ts for the preset source.`,presets:[`brand`,`compact`,`soft`,`dark`,`enterprise`]}}]},Qg=`colors`,$g=[Eg,Tg,Zg,zg,Vg,Hg,jg,Ng,Ug,Kg,Yg,Lg,Ig,Wg,Xg,Rg];function e_(e){let t=Dg,n=t.flatMap(t=>e.filter(e=>e.category===t)),r=e.filter(e=>!t.includes(e.category));return[...n,...r]}var t_=e_([...$g,...Ag]),n_=t_.filter(e=>e.status!==`planned`);function r_(){let e=Dg.map(e=>({category:e,pages:t_.filter(t=>t.category===e)})),t=new Set(Dg);for(let n of t_)t.has(n.category)||(t.add(n.category),e.push({category:n.category,pages:t_.filter(e=>e.category===n.category)}));return e}function i_(e){return t_.find(t=>t.id===e)}var a_=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAyMDAgMzIiIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iV2lzZSBXaWRnZXRzIOKAlCBDcm9zcy1mcmFtZXdvcmsgVUkgTGliIj4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDApIHNjYWxlKDAuNTApIj4KICAgIDxwYXRoIGZpbGw9IiNBNTVFRUEiIGQ9Ik0zOS4zMTIgMjIuNzUgMzUuMTg4IDMzLjc1YTUuNSA1LjUgMCAwIDEtMy40MzggMy40MzhsLTExIDQuMTI1YS45NjMuNzU2IDAgMCAwIDAgMS4zNzVsMTEgNC4xMjRhNS41IDUuNSAwIDAgMSAzLjQzOCAzLjQzOGw0LjEyNCAxMWEuNzU2Ljk2MyAwIDAgMCAxLjM3NiAwbDQuMTI0LTExYTUuNSA1LjUgMCAwIDEgMy40MzgtMy40MzhsMTEtNC4xMjRhLjk2My43NTYgMCAwIDAgMC0xLjM3NmwtMTEtNC4xMjRhNS41IDUuNSAwIDAgMS0zLjQzOC0zLjQzOGwtNC4xMjQtMTFhLjc1Ni45NjMgMCAwIDAtMS4zNzYgMFoiIC8+CiAgICA8cGF0aCBmaWxsPSIjQTU1RUVBIiBkPSJNMTUuNjI1IDE1LjUgMTMuMzc1IDIxLjVhMyAzIDAgMCAxLTEuODc1IDEuODc1bC02IDIuMjVhLjUyNS40MTMgMCAwIDAgMCAuNzVsNiAyLjI1YTMgMyAwIDAgMSAxLjg3NSAxLjg3NWwyLjI1IDZhLjQxMy41MjUgMCAwIDAgLjc1IDBsMi4yNS02YTMgMyAwIDAgMSAxLjg3NS0xLjg3NWw2LTIuMjVhLjUyNS40MTMgMCAwIDAgMC0uNzVsLTYtMi4yNUEzIDMgMCAwIDEgMTguNjI1IDIxLjVsLTIuMjUtNmEuNDEzLjUyNSAwIDAgMC0uNzUgMFoiIC8+CiAgICA8cGF0aCBmaWxsPSIjQTU1RUVBIiBkPSJNMzAuNzE5IDMuMTI1IDI5LjAzMSA3LjYyNWEyLjI1IDIuMjUgMCAwIDEtMS40MDYgMS40MDZsLTQuNSAxLjY4OGEuMzk0LjMwOSAwIDAgMCAwIC41NjJsNC41IDEuNjg4YTIuMjUgMi4yNSAwIDAgMSAxLjQwNiAxLjQwNmwxLjY4OCA0LjVhLjMwOS4zOTQgMCAwIDAgLjU2MiAwbDEuNjg4LTQuNWEyLjI1IDIuMjUgMCAwIDEgMS40MDYtMS40MDZsNC41LTEuNjg4YS4zOTQuMzA5IDAgMCAwIDAtLjU2MmwtNC41LTEuNjg4YTIuMjUgMi4yNSAwIDAgMS0xLjQwNi0xLjQwNmwtMS42ODgtNC41YS4zMDkuMzk0IDAgMCAwLS41NjIgMFoiIC8+CiAgPC9nPgogIDx0ZXh0IHg9IjM4IiB5PSIxNiIgZmlsbD0iIzE2MTYxNiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE5IiBmb250LXdlaWdodD0iNzAwIiBsZXR0ZXItc3BhY2luZz0iMC4zIj5XSVNFLVdJREdFVFM8L3RleHQ+CiAgPHRleHQgeD0iMzkiIHk9IjI5IiBmaWxsPSIjNTI1MjUyIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAuNSIgbGV0dGVyLXNwYWNpbmc9IjAuMiI+Q3Jvc3MtZnJhbWV3b3JrIFVJIExpYjwvdGV4dD4KPC9zdmc+Cg==`,o_=class extends x{constructor(...e){super(...e),this.route=``,this.navigate=e=>{let t=e.target.value;t&&(window.location.hash=`#/${t}`)}}createRenderRoot(){return this}updated(){let e=this.select;e&&e.value!==this.route&&(e.value=this.route)}render(){let e=r_();return y`
      <aside class="docs-sidebar">
        <a
          class="docs-brand"
          href="#/colors"
          aria-label="Wise Widgets — home">
          <img
            class="docs-brand__logo"
            src=${a_}
            alt=""
            width="200"
            height="32" />
        </a>

        <select
          class="docs-nav-select"
          aria-label="Jump to a page"
          @change=${this.navigate}>
          ${e.map(e=>y`<optgroup label=${e.category}>
              ${e.pages.map(e=>y`<option
                  value=${e.id}
                  ?selected=${e.id===this.route}
                  ?disabled=${e.status===`planned`}>
                  ${e.title}${e.status===`planned`?` (planned)`:``}
                </option>`)}
            </optgroup>`)}
        </select>

        <nav
          class="docs-nav"
          aria-label="Documentation pages">
          ${e.map(e=>y`<div class="docs-nav__group">
              <h2 class="docs-nav__heading">${e.category}</h2>
              ${e.pages.length===0?y`<div class="docs-nav__empty">Nothing here yet</div>`:y`<ul class="docs-nav__list">
                    ${e.pages.map(e=>e.status===`planned`?y`<li>
                            <span
                              class="docs-nav__planned"
                              title="Planned — not implemented yet">
                              ${e.title}
                              <span class="docs-nav__tag">planned</span>
                            </span>
                          </li>`:y`<li>
                            <a
                              class="docs-nav__link"
                              href="#/${e.id}"
                              aria-current=${e.id===this.route?`page`:`false`}>
                              ${e.title}
                            </a>
                          </li>`)}
                  </ul>`}
            </div>`)}
        </nav>

        <div class="docs-sidebar__footer">
          Lit 3 · Web Components<br />
          Hash routes: <code>#/wi-button</code>
        </div>
      </aside>
    `}};T([C({type:String}),P(`design:type`,Object)],o_.prototype,`route`,void 0),T([nt(`.docs-nav-select`),P(`design:type`,typeof HTMLSelectElement>`u`?Object:HTMLSelectElement)],o_.prototype,`select`,void 0),o_=T([S(`docs-nav`)],o_);var{I:s_}=Xe,c_=e=>e,l_=()=>document.createComment(``),u_=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new s_(r.insertBefore(l_(),i),r.insertBefore(l_(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=c_(e).nextSibling;c_(r).insertBefore(e,i),e=t}}}return n},d_=(e,t,n=e)=>(e._$AI(t,n),e),f_={},p_=(e,t=f_)=>e._$AH=t,m_=e=>e._$AH,h_=e=>{e._$AR(),e._$AA.remove()},g_=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},__=no(class extends ro{constructor(e){if(super(e),e.type!==to.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=m_(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=d_(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=d_(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=d_(i[d],a[m]),u_(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=d_(i[f],a[p]),u_(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=g_(o,p,m),u=g_(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=u_(e,i[d]);d_(t,a[p]),c[p]=t}else c[p]=d_(n,a[p]),u_(e,i[d],n),i[t]=null;p++}else h_(i[f]),f--}else h_(i[d]),d++;for(;p<=m;){let t=u_(e,c[m+1]);d_(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&h_(e)}return this.ut=o,p_(e,c),Ie}}),v_=[`wi-button-click`,`wi-value-change`,`wi-change`,`wi-input`,`wi-click`,`wi-select`,`wi-submit`,`wi-open`,`wi-close`];function y_(e){if(e===void 0)return`undefined`;try{return JSON.stringify(e)}catch{return`<unserializable>`}}var b_=8;function x_(e){let t=e.split(`
`);for(;t.length>0&&t[0].trim()===``;)t.shift();for(;t.length>0&&t[t.length-1].trim()===``;)t.pop();let n=t.filter(e=>e.trim()!==``).map(e=>e.length-e.trimStart().length),r=n.length>0?Math.min(...n):0;return t.map(e=>e.trim()===``?``:e.slice(r)).join(`
`)}var S_=class extends x{constructor(...e){super(...e),this.ordinal=1,this.tab=`html`,this.logs=[],this.handleEvent=e=>{let t=new Date,n=`${t.toLocaleTimeString(`en-GB`,{hour12:!1})}.${String(t.getMilliseconds()).padStart(3,`0`)}`;this.logs=[{time:n,type:e.type,detail:y_(e.detail)},...this.logs].slice(0,b_)}}createRenderRoot(){return this}get source(){return x_(this.example?.html??``)}get jsonSource(){let e=this.example?.json;return e===void 0?``:typeof e==`string`?e:JSON.stringify(e,null,2)}get hasJson(){return this.example?.json!==void 0}updated(){if(this.mountedExample===this.example)return;let e=this.canvas;if(!e)return;let t=this.mountedExample!==void 0;this.mountedExample=this.example,t&&(this.detachLog(),this.logs=[],this.tab=`html`),this.attachLog(e),this.example?.setup?.(e)}disconnectedCallback(){this.detachLog(),super.disconnectedCallback()}attachLog(e){for(let t of v_)e.addEventListener(t,this.handleEvent);this.attached={canvas:e,types:v_}}detachLog(){let e=this.attached;if(e){for(let t of e.types)e.canvas.removeEventListener(t,this.handleEvent);this.attached=void 0}}selectTab(e){this.tab=e}render(){let e=this.example;if(!e)return b;let t=this.tab===`json`&&this.hasJson;return y`
      <section class="docs-example">
        <header class="docs-example__header">
          <h3 class="docs-example__title">
            <span class="docs-example__index"
              >${String(this.ordinal).padStart(2,`0`)}</span
            >
            ${e.title}
          </h3>
          ${e.description?y`<p class="docs-example__description">
                ${ds(e.description)}
              </p>`:b}
        </header>

        <div class="docs-demo">
          <div class="docs-demo__canvas">${ds(this.source)}</div>
        </div>

        <wi-code
          class="docs-code"
          .code=${t?this.jsonSource:this.source}
          .showLanguage=${!1}
          language=${t?`json`:`html`}>
          <div
            slot="actions"
            class="docs-code__languages"
            role="group"
            aria-label="Example source">
            <button
              type="button"
              class="docs-code__tab"
              aria-pressed=${this.tab===`html`}
              @click=${()=>this.selectTab(`html`)}>
              HTML
            </button>
            ${this.hasJson?y`<button
                  type="button"
                  class="docs-code__tab"
                  aria-pressed=${this.tab===`json`}
                  @click=${()=>this.selectTab(`json`)}>
                  Agent JSON
                </button>`:b}
          </div>
        </wi-code>

        ${this.renderLog()}
      </section>
    `}renderLog(){return y`
      <div class="docs-events">
        <div class="docs-events__head">
          <span>Event log</span>
          ${this.logs.length>0?y`<button
                type="button"
                class="docs-events__clear"
                @click=${()=>{this.logs=[]}}>
                Clear
              </button>`:b}
        </div>
        <div class="docs-events__log">
          ${this.logs.length===0?y`<span class="docs-events__empty"
                >Interact with the demo — <code>wi-*</code> events show up
                here.</span
              >`:this.logs.map(e=>y`<div class="docs-events__item">
                  <span class="docs-events__time">${e.time}</span>
                  <span class="docs-events__type">${e.type}</span>
                  <span class="docs-events__detail">${e.detail}</span>
                </div>`)}
        </div>
      </div>
    `}};T([C({attribute:!1}),P(`design:type`,Object)],S_.prototype,`example`,void 0),T([C({type:Number}),P(`design:type`,Object)],S_.prototype,`ordinal`,void 0),T([nt(`.docs-demo__canvas`),P(`design:type`,typeof HTMLElement>`u`?Object:HTMLElement)],S_.prototype,`canvas`,void 0),T([w(),P(`design:type`,String)],S_.prototype,`tab`,void 0),T([w(),P(`design:type`,Array)],S_.prototype,`logs`,void 0),S_=T([S(`docs-example`)],S_);var C_=class extends x{constructor(...e){super(...e),this.activeExample=0,this.tocOpen=!1,this.sections=[],this.collectSections=()=>{let e=Array.from(this.querySelectorAll(`.docs-example__title`)).map(e=>{let t=e.cloneNode(!0);return t.querySelector(`.docs-example__index`)?.remove(),{title:t.textContent?.trim()??``,element:e}});e.length===this.sections.length&&e.every((e,t)=>e.element===this.sections[t].element&&e.title===this.sections[t].title)||(this.sections=e,this.updateActiveExample())},this.updateActiveExample=()=>{let e=0;this.sections.forEach((t,n)=>{t.element.getBoundingClientRect().top<=120&&(e=n)}),this.activeExample=e}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`scroll`,this.updateActiveExample,{passive:!0})}disconnectedCallback(){window.removeEventListener(`scroll`,this.updateActiveExample),this.observer?.disconnect(),this.observer=void 0,super.disconnectedCallback()}updated(){if(!this.observer){let e=this.querySelector(`.docs-page`);if(!e)return;this.observer=new MutationObserver(this.collectSections),this.observer.observe(e,{childList:!0,subtree:!0,characterData:!0}),this.collectSections()}}goToExample(e){this.sections[e]?.element.scrollIntoView({behavior:`smooth`,block:`start`}),this.activeExample=e,this.tocOpen=!1}render(){let e=this.page;return e?y`
      <div class="docs-page-layout">
      <article class="docs-page">
        <header class="docs-page__header">
          <div class="docs-page__eyebrow">${e.category}</div>
          <h1 class="docs-page__title">
            ${e.title}
            <span class="docs-badge docs-badge--${e.status}"
              >${e.status}</span
            >
          </h1>
          <p class="docs-page__summary">${e.summary}</p>
        </header>

        ${e.status===`planned`||e.examples.length===0?y`<div class="docs-notice">
              ${e.status===`planned`?y`<strong>Planned.</strong> <code>&lt;${e.id}&gt;</code>
                    is not implemented yet, so there is nothing to show. The
                    entry lives in the sidebar so the roadmap stays visible.`:`No examples yet.`}
            </div>`:b}

        <div class="docs-examples">
          ${__(e.examples,(t,n)=>`${e.id}:${n}`,(e,t)=>y`<docs-example
              .example=${e}
              .ordinal=${t+1}></docs-example>`)}
        </div>

        ${this.renderPager(e)}
      </article>
      ${this.sections.length>1?y`
        <nav class="docs-toc" aria-label="On this page">
          <div class="docs-toc__heading">On this page</div>
          <button class="docs-toc__toggle" type="button"
            aria-expanded=${this.tocOpen?`true`:`false`}
            aria-controls="docs-toc-list"
            @click=${()=>{this.tocOpen=!this.tocOpen}}>On this page ${this.tocOpen?`×`:`☰`}</button>
          <ul id="docs-toc-list" class="docs-toc__list" data-open=${this.tocOpen}>
            ${this.sections.map((e,t)=>y`
              <li><button class="docs-toc__link" type="button"
                aria-current=${t===this.activeExample?`location`:`false`}
                @click=${()=>this.goToExample(t)}>${e.title}</button></li>
            `)}
          </ul>
        </nav>`:b}
      </div>
    `:b}renderPager(e){let t=n_.findIndex(t=>t.id===e.id);if(t<0)return b;let n=n_[t-1],r=n_[t+1];return!n&&!r?b:y`
      <nav class="docs-pager" aria-label="Page navigation">
        ${n?y`<a
              class="docs-pager__link docs-pager__link--prev"
              href="#/${n.id}">
              <span class="docs-pager__hint">Previous</span>
              <span class="docs-pager__title">${n.title}</span>
            </a>`:b}
        ${r?y`<a
              class="docs-pager__link docs-pager__link--next"
              href="#/${r.id}">
              <span class="docs-pager__hint">Next</span>
              <span class="docs-pager__title">${r.title}</span>
            </a>`:b}
      </nav>
    `}};T([C({attribute:!1}),P(`design:type`,Object)],C_.prototype,`page`,void 0),T([w(),P(`design:type`,Object)],C_.prototype,`activeExample`,void 0),T([w(),P(`design:type`,Object)],C_.prototype,`tocOpen`,void 0),T([w(),P(`design:type`,Array)],C_.prototype,`sections`,void 0),C_=T([S(`docs-page-view`)],C_);function w_(){let e=window.location.hash.replace(/^#/,``).replace(/^\/+/,``).split(`?`)[0].trim();return e===``?Qg:e}var T_=class extends x{constructor(...e){super(...e),this.route=w_(),this.handleHashChange=()=>{this.route=w_()}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`hashchange`,this.handleHashChange),this.route=w_(),this.renderedRoute=this.route,(window.location.hash===``||window.location.hash===`#`)&&window.history.replaceState(null,``,`#/${this.route}`)}disconnectedCallback(){window.removeEventListener(`hashchange`,this.handleHashChange),super.disconnectedCallback()}updated(){let e=i_(this.route);document.title=e?`${e.title} · Wise Widgets`:`Wise Widgets · Component showcase`,this.renderedRoute!==this.route&&(this.renderedRoute=this.route,window.scrollTo({top:0}),this.focusHeading())}focusHeading(){requestAnimationFrame(()=>{let e=this.querySelector(`.docs-page__title`);e&&(e.setAttribute(`tabindex`,`-1`),e.focus({preventScroll:!0}))})}render(){let e=i_(this.route);return y`
      <div class="docs-app">
        <docs-nav .route=${this.route}></docs-nav>

        <main class="docs-main">
          ${e?y`<docs-page-view .page=${e}></docs-page-view>`:y`<div class="docs-page">
                <div class="docs-notfound">
                  <div class="docs-page__eyebrow">Not found</div>
                  <h1 class="docs-page__title">#/${this.route}</h1>
                  <p class="docs-page__summary">
                    No page is registered for this route. Pick a page in the
                    sidebar, or start at
                    <a href="#/${Qg}">${Qg}</a>.
                  </p>
                </div>
              </div>`}
        </main>
      </div>
    `}};T([w(),P(`design:type`,String)],T_.prototype,`route`,void 0),T_=T([S(`docs-app`)],T_);var E_=document.querySelector(`#app`),D_=document.createElement(`docs-app`);E_?E_.replaceChildren(D_):document.body.append(D_);export{o as n,l as r,ys as t};
//# sourceMappingURL=docs-C9U3ThQ_.js.map