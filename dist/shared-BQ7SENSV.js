import{a as Ze,b as Qe,c as et,d as ot,e as ke,f as rt,g as st,h as be,i as it,j as E,m as re,o as at,t as Se}from"./shared-BTXHTIOD.js";import{a as z,e as oe,g as tt,j as nt}from"./shared-X32JN7EH.js";import{a as lt,b as ct,c as ut,h as pt}from"./shared-JKQYGQIF.js";var de,v,gt,Bn,L,dt,_t,yt,Ce,ie,V,wt,Me,Te,Ie,Wn,ce={},ue=[],Nn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,fe=Array.isArray;function A(e,t){for(var n in t)e[n]=t[n];return e}function je(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Rn(e,t,n){var i,o,s,r={};for(s in t)s=="key"?i=t[s]:s=="ref"?o=t[s]:r[s]=t[s];if(arguments.length>2&&(r.children=arguments.length>3?de.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)r[s]===void 0&&(r[s]=e.defaultProps[s]);return ae(e,r,i,o,null)}function ae(e,t,n,i,o){var s={type:e,props:t,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++gt,__i:-1,__u:0};return o==null&&v.vnode!=null&&v.vnode(s),s}function T(e){return e.children}function le(e,t){this.props=e,this.context=t}function P(e,t){if(t==null)return e.__?P(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?P(e):null}function Hn(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,i=[],o=[],s=A({},t);s.__v=t.__v+1,v.vnode&&v.vnode(s),Ae(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,i,n??P(t),!!(32&t.__u),o),s.__v=t.__v,s.__.__k[s.__i]=s,bt(i,s,o),t.__e=t.__=null,s.__e!=n&&vt(s)}}function vt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),vt(e)}function ft(e){(!e.__d&&(e.__d=!0)&&L.push(e)&&!pe.__r++||dt!=v.debounceRendering)&&((dt=v.debounceRendering)||_t)(pe)}function pe(){try{for(var e,t=1;L.length;)L.length>t&&L.sort(yt),e=L.shift(),t=L.length,Hn(e)}finally{L.length=pe.__r=0}}function $t(e,t,n,i,o,s,r,c,l,p,d){var f,u,h,g,_,y,$=i&&i.__k||ue,m=t.length;for(l=Un(n,t,$,l,m),f=0;f<m;f++)(h=n.__k[f])!=null&&(u=h.__i!=-1&&$[h.__i]||ce,h.__i=f,y=Ae(e,h,u,o,s,r,c,l,p,d),g=h.__e,h.ref&&u.ref!=h.ref&&(u.ref&&Ee(u.ref,null,h),d.push(h.ref,h.__c||g,h)),_==null&&g!=null&&(_=g),4&h.__u?(l=xt(h,l,e),u.__e&&(u.__e=null)):typeof h.type=="function"&&y!==void 0?l=y:g&&(l=g.nextSibling),h.__u&=-7);return n.__e=_,l}function Un(e,t,n,i,o){var s,r,c,l,p,d=n.length,f=d,u=0;for(e.__k=new Array(o),s=0;s<o;s++)(r=t[s])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r=="string"||typeof r=="number"||typeof r=="bigint"||r.constructor==String?r=e.__k[s]=ae(null,r,null,null,null):fe(r)?r=e.__k[s]=ae(T,{children:r},null,null,null):r.constructor===void 0&&r.__b>0?r=e.__k[s]=ae(r.type,r.props,r.key,r.ref?r.ref:null,r.__v):e.__k[s]=r,l=s+u,r.__=e,r.__b=e.__b+1,c=null,(p=r.__i=On(r,n,l,f))!=-1&&(f--,(c=n[p])&&(c.__u|=2)),c==null||c.__v==null?(p==-1&&(o>d?u--:o<d&&u++),typeof r.type!="function"&&(r.__u|=4)):p!=l&&(p==l-1?u--:p==l+1?u++:(p>l?u--:u++,r.__u|=4))):e.__k[s]=null;if(f)for(s=0;s<d;s++)(c=n[s])!=null&&(2&c.__u)==0&&(c.__e==i&&(i=P(c)),Ct(c,c));return i}function xt(e,t,n){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=xt(i[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=P(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function On(e,t,n,i){var o,s,r,c=e.key,l=e.type,p=t[n],d=p!=null&&(2&p.__u)==0;if(p===null&&c==null||d&&c==p.key&&l==p.type)return n;if(i>(d?1:0)){for(o=n-1,s=n+1;o>=0||s<t.length;)if((p=t[r=o>=0?o--:s++])!=null&&(2&p.__u)==0&&c==p.key&&l==p.type)return r}return-1}function ht(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Nn.test(t)?n:n+"px"}function se(e,t,n,i,o){var s,r;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)n&&t in n||ht(e.style,t,"");if(n)for(t in n)i&&n[t]==i[t]||ht(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(wt,"$1")),r=t.toLowerCase(),t=r in e||t=="onFocusOut"||t=="onFocusIn"?r.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=n,n?i?n[V]=i[V]:(n[V]=Me,e.addEventListener(t,s?Ie:Te,s)):e.removeEventListener(t,s?Ie:Te,s);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function mt(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[ie]==null)t[ie]=Me++;else if(t[ie]<n[V])return;return n(v.event?v.event(t):t)}}}function Ae(e,t,n,i,o,s,r,c,l,p){var d,f,u,h,g,_,y,$,m,w,C,M,O,Ye,ne,xe,j=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(l=!!(32&n.__u),s=[c=t.__e=n.__e]),(d=v.__b)&&d(t);e:if(typeof j=="function"){f=r.length;try{if(m=t.props,w=j.prototype&&j.prototype.render,C=(d=j.contextType)&&i[d.__c],M=d?C?C.props.value:d.__:i,n.__c?$=(u=t.__c=n.__c).__=u.__E:(w?t.__c=u=new j(m,M):(t.__c=u=new le(m,M),u.constructor=j,u.render=Vn),C&&C.sub(u),u.state||(u.state={}),u.__n=i,h=u.__d=!0,u.__h=[],u._sb=[]),w&&u.__s==null&&(u.__s=u.state),w&&j.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=A({},u.__s)),A(u.__s,j.getDerivedStateFromProps(m,u.__s))),g=u.props,_=u.state,u.__v=t,h)w&&j.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),w&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(w&&j.getDerivedStateFromProps==null&&m!==g&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(m,M),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(m,u.__s,M)===!1){t.__v!=n.__v&&(u.props=m,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(R){R&&(R.__=t)}),ue.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&r.push(u),c=P(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(m,u.__s,M),w&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(g,_,y)})}if(u.context=M,u.props=m,u.__P=e,u.__e=!1,O=v.__r,Ye=0,w)u.state=u.__s,u.__d=!1,O&&O(t),d=u.render(u.props,u.state,u.context),ue.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,O&&O(t),d=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++Ye<25);u.state=u.__s,u.getChildContext!=null&&(i=A(A({},i),u.getChildContext())),w&&!h&&u.getSnapshotBeforeUpdate!=null&&(y=u.getSnapshotBeforeUpdate(g,_)),ne=d!=null&&d.type===T&&d.key==null?St(d.props.children):d,c=$t(e,fe(ne)?ne:[ne],t,n,i,o,s,r,c,l,p),u.base=t.__e,t.__u&=-161,u.__h.length&&r.push(u),$&&(u.__E=u.__=null)}catch(R){if(r.length=f,t.__v=null,l||s!=null){if(R.then){for(t.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),t.__e=c}else if(s!=null)for(xe=s.length;xe--;)je(s[xe])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),R.then||kt(t),v.__e(R,t,n)}}else s==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=zn(n.__e,t,n,i,o,s,r,l,p);return(d=v.diffed)&&d(t),128&t.__u?void 0:c}function kt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(kt))}function bt(e,t,n){for(var i=0;i<n.length;i++)Ee(n[i],n[++i],n[++i]);v.__c&&v.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(s){s.call(o)})}catch(s){v.__e(s,o.__v)}})}function St(e){return typeof e!="object"||e==null||e.__b>0?e:fe(e)?e.map(St):e.constructor!==void 0?null:A({},e)}function zn(e,t,n,i,o,s,r,c,l){var p,d,f,u,h,g,_,y=n.props||ce,$=t.props,m=t.type;if(m=="svg"?o="http://www.w3.org/2000/svg":m=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),s!=null){for(p=0;p<s.length;p++)if((h=s[p])&&"setAttribute"in h==!!m&&(m?h.localName==m:h.nodeType==3)){e=h,s[p]=null;break}}if(e==null){if(m==null)return document.createTextNode($);e=document.createElementNS(o,m,$.is&&$),c&&(v.__m&&v.__m(t,s),c=!1),s=null}if(m==null)y===$||c&&e.data==$||(e.data=$);else{if(s=m=="textarea"&&$.defaultValue!=null?null:s&&de.call(e.childNodes),!c&&s!=null)for(y={},p=0;p<e.attributes.length;p++)y[(h=e.attributes[p]).name]=h.value;for(p in y)h=y[p],p=="dangerouslySetInnerHTML"?f=h:p=="children"||p in $||p=="value"&&"defaultValue"in $||p=="checked"&&"defaultChecked"in $||se(e,p,null,h,o);for(p in $)h=$[p],p=="children"?u=h:p=="dangerouslySetInnerHTML"?d=h:p=="value"?g=h:p=="checked"?_=h:c&&typeof h!="function"||y[p]===h||se(e,p,h,y[p],o);if(d)c||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(f&&(e.innerHTML=""),$t(t.type=="template"?e.content:e,fe(u)?u:[u],t,n,i,m=="foreignObject"?"http://www.w3.org/1999/xhtml":o,s,r,s?s[0]:n.__k&&P(n,0),c,l),s!=null)for(p=s.length;p--;)je(s[p]);c&&m!="textarea"||(p="value",m=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[p]||m=="progress"&&!g||m=="option"&&g!=y[p])&&se(e,p,g,y[p],o),p="checked",_!=null&&_!=e[p]&&se(e,p,_,y[p],o))}return e}function Ee(e,t,n){try{if(typeof e=="function"){var i=typeof e.__u=="function";i&&e.__u(),i&&t==null||(e.__u=e(t))}else e.current=t}catch(o){v.__e(o,n)}}function Ct(e,t,n){var i,o;if(v.unmount&&v.unmount(e),(i=e.ref)&&(i.current&&i.current!=e.__e||Ee(i,null,t)),(i=e.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(s){v.__e(s,t)}i.base=i.__P=i.__n=null}if(i=e.__k)for(o=0;o<i.length;o++)i[o]&&Ct(i[o],t,n||typeof e.type!="function");n||je(e.__e),e.__c=e.__=e.__e=void 0}function Vn(e,t,n){return this.constructor(e,n)}function fr(e,t,n){var i,o,s,r;t==document&&(t=document.documentElement),v.__&&v.__(e,t),o=(i=typeof n=="function")?null:n&&n.__k||t.__k,s=[],r=[],Ae(t,e=(!i&&n||t).__k=Rn(T,null,[e]),o||ce,ce,t.namespaceURI,!i&&n?[n]:o?null:t.firstChild?de.call(t.childNodes):null,s,!i&&n?n:o?o.__e:t.firstChild,i,r),bt(s,e,r),e.props.children=null}de=ue.slice,v={__e:function(e,t,n,i){for(var o,s,r;t=t.__;)if((o=t.__c)&&!o.__)try{if((s=o.constructor)&&s.getDerivedStateFromError!=null&&(o.setState(s.getDerivedStateFromError(e)),r=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,i||{}),r=o.__d),r)return o.__E=o}catch(c){e=c}throw e}},gt=0,Bn=function(e){return e!=null&&e.constructor===void 0},le.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=A({},this.state),typeof e=="function"&&(e=e(A({},n),this.props)),e&&A(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),ft(this))},le.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),ft(this))},le.prototype.render=T,L=[],_t=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,yt=function(e,t){return e.__v.__b-t.__v.__b},pe.__r=0,Ce=Math.random().toString(8),ie="__d"+Ce,V="__a"+Ce,wt=/(PointerCapture)$|Capture$/i,Me=0,Te=mt(!1),Ie=mt(!0),Wn=0;var H,x,Le,Tt,G=0,Pt=[],k=v,It=k.__b,Mt=k.__r,jt=k.diffed,At=k.__c,Et=k.unmount,Lt=k.__;function me(e,t){k.__h&&k.__h(x,e,G||t),G=0;var n=x.__H||(x.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function S(e){return G=1,Gn(Bt,e)}function Gn(e,t,n){var i=me(H++,2);if(i.t=e,!i.__c&&(i.__=[n?n(t):Bt(void 0,t),function(c){var l=i.__N?i.__N[0]:i.__[0],p=i.t(l,c);l!==p&&(i.__N=[p,i.__[1]],i.__c.setState({}))}],i.__c=x,!x.__f)){var o=function(c,l,p){if(!i.__c.__H)return!0;var d=!1,f=i.__c.props!==c;if(i.__c.__H.__.some(function(h){if(h.__N){d=!0;var g=h.__[0];h.__=h.__N,h.__N=void 0,g!==h.__[0]&&(f=!0)}}),s){var u=s.call(this,c,l,p);return d?u||f:u}return!d||f};x.__f=!0;var s=x.shouldComponentUpdate,r=x.componentWillUpdate;x.componentWillUpdate=function(c,l,p){if(this.__e){var d=s;s=void 0,o(c,l,p),s=d}r&&r.call(this,c,l,p)},x.shouldComponentUpdate=o}return i.__N||i.__}function I(e,t){var n=me(H++,3);!k.__s&&Pe(n.__H,t)&&(n.__=e,n.u=t,x.__H.__h.push(n))}function Dt(e,t){var n=me(H++,4);!k.__s&&Pe(n.__H,t)&&(n.__=e,n.u=t,x.__h.push(n))}function F(e){return G=5,ge(function(){return{current:e}},[])}function ge(e,t){var n=me(H++,7);return Pe(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function gr(e,t){return G=8,ge(function(){return e},t)}function qn(){for(var e;e=Pt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(he),t.__h.some(Fe),t.__h=[]}catch(n){t.__h=[],k.__e(n,e.__v)}}}k.__b=function(e){x=null,It&&It(e)},k.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Lt&&Lt(e,t)},k.__r=function(e){Mt&&Mt(e),H=0;var t=(x=e.__c).__H;t&&(Le===x?(t.__h=[],x.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(he),t.__h.some(Fe),t.__h=[],H=0)),Le=x},k.diffed=function(e){jt&&jt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Pt.push(t)!==1&&Tt===k.requestAnimationFrame||((Tt=k.requestAnimationFrame)||Jn)(qn)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Le=x=null},k.__c=function(e,t){t.some(function(n){try{n.__h.some(he),n.__h=n.__h.filter(function(i){return!i.__||Fe(i)})}catch(i){t.some(function(o){o.__h&&(o.__h=[])}),t=[],k.__e(i,n.__v)}}),At&&At(e,t)},k.unmount=function(e){Et&&Et(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(i){try{he(i)}catch(o){t=o}}),n.__H=void 0,t&&k.__e(t,n.__v))};var Ft=typeof requestAnimationFrame=="function";function Jn(e){var t,n=function(){clearTimeout(i),Ft&&cancelAnimationFrame(t),setTimeout(e)},i=setTimeout(n,35);Ft&&(t=requestAnimationFrame(n))}function he(e){var t=x,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),x=t}function Fe(e){var t=x;e.__c=e.__(),x=t}function Pe(e,t){return!e||e.length!==t.length||t.some(function(n,i){return n!==e[i]})}function Bt(e,t){return typeof t=="function"?t(e):t}var Kn=0;function a(e,t,n,i,o,s){t||(t={});var r,c,l=t;if("ref"in l)for(c in l={},t)c=="ref"?r=t[c]:l[c]=t[c];var p={type:e,props:l,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Kn,__i:-1,__u:0,__source:o,__self:s};if(typeof e=="function"&&(r=e.defaultProps))for(c in r)l[c]===void 0&&(l[c]=r[c]);return v.vnode&&v.vnode(p),p}var Wt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`;var Nt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-bookmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
</svg>
`;var Rt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`;var Ht=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`;var Ut=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle-dot"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="12" cy="12" r="10" />
</svg>
`;var Ot=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`;var zt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-crosshair"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="22" x2="18" y1="12" y2="12" />
  <line x1="6" x2="2" y1="12" y2="12" />
  <line x1="12" x2="12" y1="6" y2="2" />
  <line x1="12" x2="12" y1="22" y2="18" />
</svg>
`;var Vt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`;var Gt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`;var qt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-folder-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10v6" />
  <path d="M9 13h6" />
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`;var Jt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-folder"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`;var Kt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-library"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 6 4 14" />
  <path d="M12 6v14" />
  <path d="M8 8v12" />
  <path d="M4 4v16" />
</svg>
`;var Xt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-locate"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="2" x2="5" y1="12" y2="12" />
  <line x1="19" x2="22" y1="12" y2="12" />
  <line x1="12" x2="12" y1="2" y2="5" />
  <line x1="12" x2="12" y1="19" y2="22" />
  <circle cx="12" cy="12" r="7" />
</svg>
`;var Yt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`;var Zt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`;var Qt=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`;var en=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-rotate-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>
`;var tn=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`;var nn=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`;var on=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`;var rn=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`;var sn=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`;var wo={back:Wt,bookmark:Nt,check:Rt,chevron:Ht,record:Ut,copy:Ot,point:zt,download:Vt,external:Gt,folderPlus:qt,folder:Jt,library:Kt,locate:Xt,monitor:Yt,pencil:Zt,play:Qt,rotate:en,search:tn,phone:nn,trash:on,upload:rn,x:sn},vo=Object.fromEntries(Object.entries(wo).map(([e,t])=>[e,t.slice(t.indexOf("<svg")).replace(/class="[^"]*"/,"")])),D=({name:e,size:t=16})=>a("span",{class:"icon",style:{"--size":`${t}px`},"aria-hidden":"true",dangerouslySetInnerHTML:{__html:vo[e]}}),B=({icon:e,primary:t,quiet:n,small:i,children:o,class:s="",...r})=>a("button",{type:"button",class:`btn${t?" btn-main":""}${n?" btn-quiet":""}${i?" btn-small":""} ${s}`,...r,children:[e&&a(D,{name:e,size:i?14:16}),o&&a("span",{children:o})]}),ds=({icon:e,label:t,...n})=>a("button",{type:"button",class:"btn-icon","aria-label":t,title:t,...n,children:a(D,{name:e})});function q({items:e,value:t,onChange:n,label:i,wrap:o}){let s=F(null);return a("div",{class:o?"chips":"tabs",role:"tablist","aria-label":i,ref:s,onKeyDown:c=>{let l={ArrowRight:1,ArrowLeft:-1}[c.key];if(!l)return;c.preventDefault();let p=e.findIndex(f=>f[0]===t),d=e[(p+l+e.length)%e.length];n(d[0]),requestAnimationFrame(()=>s.current?.querySelector("[aria-selected=true]")?.focus())},children:e.map(([c,l,p])=>a("button",{type:"button",role:"tab","aria-selected":c===t,tabIndex:c===t?0:-1,onClick:()=>n(c),children:[l,p>0&&a("em",{children:p})]},c))})}var b=({title:e,aside:t,children:n,flush:i})=>a("section",{class:"tray",children:[a("header",{children:[a("h2",{children:e}),t&&a("div",{class:"aside",children:t})]}),a("div",{class:`well${i?" well-flush":""}`,children:n})]});async function $o(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.append(t),t.select();let n=document.execCommand("copy");return t.remove(),n}}function W({text:e,children:t="Copy",primary:n,small:i,onCopied:o,...s}){let[r,c]=S(!1),l=F();return I(()=>()=>clearTimeout(l.current),[]),a(B,{icon:r?"check":"copy",primary:n,small:i,...s,onClick:async()=>{let p=typeof e=="function"?await e():e;p&&await $o(p)&&(c(!0),o?.(),clearTimeout(l.current),l.current=setTimeout(()=>c(!1),1400))},children:r?"Copied":t})}function _e(e,t,n="text/plain"){let i=document.createElement("a"),o=t instanceof Blob?t:new Blob([t],{type:n});i.href=URL.createObjectURL(o),i.download=e,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),4e3)}var ye=({text:e,max:t=320})=>a("pre",{class:"code",tabIndex:0,style:{maxHeight:`${t}px`},children:a("code",{children:e.length>6e4?`${e.slice(0,6e4)}

\u2026 ${(e.length-6e4).toLocaleString("en-US")} more characters. Copy or download to get all of it.`:e})}),J=({colour:e,size:t=28})=>a("span",{class:"swatch",style:{"--c":e,width:`${t}px`,height:`${t}px`}}),K=({children:e,tone:t})=>a("p",{class:`note${t?` note-${t}`:""}`,children:e}),fs=e=>{try{return new URL(e).host.replace(/^www\./,"")}catch{return""}},hs=(e,t=32)=>{let n=new URL(chrome.runtime.getURL("/_favicon/"));return n.searchParams.set("pageUrl",e),n.searchParams.set("size",t),n.href},ms=e=>{let t=(Date.now()-e)/864e5;return t<1&&new Date(e).getDate()===new Date().getDate()?"Today":t<2?"Yesterday":new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",...t>300&&{year:"numeric"}})};var an=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function xo(e,t,n){let i=c=>[...String(c).matchAll(/(-?[\d.]+)(px|%|vw|vh|rem|em)/g)].map(l=>Math.abs(parseFloat(l[1])*({px:1,rem:16,em:16,"%":.3,vw:12,vh:8}[l[2]]||1))),o=Math.max(1,...e.flatMap(c=>c.transform||c.translate?i(String(c.transform||"").replace(/matrix3?d?\([^)]*\)/g,l=>{let p=l.match(/-?[\d.e-]+/g).map(Number),[d,f]=p.length>7?[p[13],p[14]]:[p[4],p[5]];return`translate(${d}px, ${f}px)`}).replace(/(rotate|scale|skew|perspective)[^(]*\([^)]*\)/g,"")+" "+(c.translate||"")):[])),s=Math.min(1,Math.min(t,n)*.32/o),r=c=>String(c).replace(/matrix\(([^)]+)\)/g,(l,p)=>{let d=p.split(",").map(Number);return d[4]*=s,d[5]*=s,`matrix(${d.join(",")})`}).replace(/(translate[^(]*\()([^)]*)\)/g,(l,p,d)=>`${p}${d.replace(/(-?[\d.]+)(px|rem|em|vw|vh)/g,(f,u,h)=>`${u*s}${h}`)})`);return e.map(c=>{let l={};for(let[p,d]of Object.entries(c))d==null||d===""||/^(width|height|margin|padding|top|left|right|bottom|color|webkit)/.test(p)||(l[p]=p==="transform"?r(d):p==="translate"?String(d).replace(/(-?[\d.]+)px/g,(f,u)=>`${u*s}px`):p==="filter"?String(d).replace(/blur\(([\d.]+)px\)/,(f,u)=>`blur(${Math.min(8,u)}px)`):d);return l})}var ln=e=>e.id==="marquee"?"strip":e.id==="spin"?"ring":/^text-|typewriter|count-up/.test(e.id)||e.pieces>2?"text":e.id==="hover-underline"||e.thin?"line":/shimmer|gradient-shift/.test(e.id)?"surface":"box";function De({m:e,big:t,auto:n}){let i=F(null),o=F([]),s=()=>{o.current.forEach(d=>d.cancel()),o.current=[]},r=d=>{s();let f=i.current;if(!f||!e.frames?.length)return;let u=[...f.querySelectorAll("[data-p]")],h=f.getBoundingClientRect(),g=e.iterations===-1||d,_=Math.min(e.trigger==="scroll"?1400:e.duration||500,e.iterations===-1?9e3:2600);if(ln(e)==="strip"){o.current=[f.querySelector(".stage-strip").animate([{transform:"none"},{transform:"translateX(-50%)"}],{duration:t?6e3:2600,iterations:g?1/0:1})];return}let y;try{y=xo(e.frames,h.width,h.height)}catch{return}let $=(e.trigger==="hover"||e.trigger==="scroll")&&e.iterations!==-1;u.forEach((m,w)=>{try{let C=m.animate($?[...y.map(M=>({...M,offset:void 0})),...y.slice(0,-1).reverse().map(M=>({...M,offset:void 0}))]:y,{duration:$?_*2+300:_,delay:w*Math.min(e.stagger||(u.length>1?70:0),160),easing:$?"ease-in-out":e.easing||"ease",iterations:g&&e.iterations===-1?1/0:1,direction:e.direction&&e.direction!=="normal"?e.direction:"normal",fill:"both"});d&&e.iterations!==-1&&(C.onfinish=()=>{w===u.length-1&&(o.current.t=setTimeout(()=>i.current&&r(!0),900))}),o.current.push(C)}catch{}})},c=()=>{clearTimeout(o.current.t),s()};I(()=>(n&&!an()&&r(),c),[e]);let l=ln(e);return a("span",{class:`stage${t?" stage-big":""}`,ref:i,...t?{}:{onMouseEnter:()=>!an()&&r(!0),onMouseLeave:c},onClick:t?()=>r():void 0,"aria-hidden":"true",children:l==="strip"?a("span",{class:"stage-strip",children:Array.from({length:12},(d,f)=>a("i",{},f))}):l==="ring"?a("i",{class:"stage-ring","data-p":!0}):l==="text"?a("span",{class:"stage-text",children:(t?["Words","come","in","like","this"]:["A","b","c"]).map(d=>a("b",{"data-p":!0,children:d},d))}):l==="line"?a("span",{class:"stage-under",children:[a("b",{children:"Link"}),a("i",{"data-p":!0,style:{transformOrigin:"left"}})]}):l==="surface"?a("i",{class:"stage-surface","data-p":!0}):e.stagger>8||e.count>2?a("span",{class:"stage-row",children:[0,1,2].map(d=>a("i",{"data-p":!0},d))}):a("i",{class:"stage-box","data-p":!0})})}function cn({easing:e}){let t=e||"ease",n=Qe[t]||t.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number),i=t.match(/^linear\((.+)\)$/)?.[1].split(",").map(c=>c.trim().split(/\s+/)),o=n?Array.from({length:41},(c,l)=>[l/40,et(n,l/40)]):(i||[]).map(([c,l],p,d)=>[l?parseFloat(l)/100:p/(d.length-1),+c]);if(o.length<3)return null;let s=c=>6+c*88,r=c=>74-c*48;return a("svg",{class:"curve",viewBox:"0 0 100 80",role:"img","aria-label":`Speed curve for ${e}`,children:[a("path",{d:`M6 ${r(0)}H94M6 ${r(1)}H94`}),a("polyline",{points:o.map(([c,l])=>`${s(c).toFixed(1)},${r(l).toFixed(1)}`).join(" ")})]})}var ko=new Set(["img","input","br","hr","source","area","col","embed","track","wbr"]),fn=new Set(["a","span","strong","em","b","i","small","sup","sub","br","code","mark","u","s","time","abbr"]),X=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),we=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),Be=e=>Math.round(+e).toString(16).padStart(2,"0"),bo=e=>e.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|rgb\((\d+), (\d+), (\d+)\)/g,(t,n,i,o)=>n==null?t:`#${Be(n)}${Be(i)}${Be(o)}`);function Q(e,{indent:t=""}={}){let n=[],i=(o,s)=>Ne(o).map(r=>`${s}${bo(r)};`).join(`
`);for(let o of e.css){let s=t;for(let r of o.conds)n.push(`${s}${r} {`),s+="  ";n.push(`${s}${o.selector} {`,i(o.css,s+"  "),`${s}}`);for(let r=o.conds.length;r--;)s=s.slice(2),n.push(`${s}}`)}for(let o of[...e.registered,...e.frames])n.push(t+o.replace(/\s*\n\s*/g,`
${t}  `).replace(/\n\s*\}$/,`
${t}}`));return n.join(`
`)}function Ne(e){let t=[],n=0,i="",o="";for(let s of e){if(i){o+=s,s===i&&(i="");continue}(s==='"'||s==="'")&&(i=s),s==="("&&n++,s===")"&&n--,s===";"&&!n?(o.trim()&&t.push(o.trim()),o=""):o+=s}return o.trim()&&t.push(o.trim()),t}function Y(e,t=""){if(typeof e=="string")return t+X(e.trim());if(e.code!=null)return t+e.code;let n=Object.entries(e.attrs).map(([o,s])=>s===""&&/^(autoplay|muted|loop|playsinline|controls|open|checked|disabled)$/.test(o)?` ${o}`:` ${o}="${we(s)}"`).join("");return e.raw!=null?`${t}<${e.tag}${n}>${e.raw}</${e.tag}>`:ko.has(e.tag)?`${t}<${e.tag}${n}>`:e.kids.length?e.pre||e.kids.some(o=>typeof o=="string"||o.code!=null&&o.inline)||e.kids.every(o=>o.tag&&fn.has(o.tag))?`${t}<${e.tag}${n}>${e.kids.map(o=>typeof o=="string"?X(o):Y(e.pre&&o.kids?{...o,pre:!0}:o)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${n}>
${e.kids.map(o=>Y(o,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${n}></${e.tag}>`}var So={class:"className",for:"htmlFor",tabindex:"tabIndex",autoplay:"autoPlay",playsinline:"playsInline",colspan:"colSpan",rowspan:"rowSpan",datetime:"dateTime","xlink:href":"xlinkHref","xml:space":"xmlSpace",value:"defaultValue",checked:"defaultChecked"},un=e=>So[e]||(/^(aria-|data-)/.test(e)?e:e.replace(/[-:](\w)/g,(t,n)=>n.toUpperCase())),pn=e=>X(e).replace(/[{}]/g,t=>`{'${t}'}`),Co=e=>typeof e=="object"?`{${e.expr}}`:/["\\\n]/.test(e)?`{${JSON.stringify(e)}}`:`"${e}"`;function Z(e,t=""){if(typeof e=="string")return t+pn(e.trim());if(e.expr)return`${t}{${e.expr}}`;let n=Object.entries(e.attrs).map(([o,s])=>s===""&&o!=="alt"?` ${un(o)}`:` ${un(o)}=${Co(s)}`).join("");return e.raw!=null?`${t}<${e.tag}${n} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(e.raw)} }} />`:e.kids.length?e.kids.some(o=>typeof o=="string"||o.expr)||e.kids.every(o=>o.tag&&fn.has(o.tag))?`${t}<${e.tag}${n}>${e.kids.map(o=>typeof o=="string"?pn(o):Z(o)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${n}>
${e.kids.map(o=>Z(o,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${n} />`}var dn=[,"Label","Button label","Say it short","Say what you do","Say what you do best","Write one clear line about this","Write one clear line about this part","Write one clear line about what this does","Write one clear line about what this part does","Write one clear line about what this does for people"],To=[,"Heading","Your heading","Your heading here","A clear heading goes here","Your main promise goes here"],Io=["Write one clear line about what this does for people.","Then add the detail that helps them decide to stay.","Close with the next step you want them to take."];function Mo(e,t){let n=e.trim();if(!/[a-z\u00c0-\uffff]/i.test(n))return e;let i=n.split(/\s+/).length,o="";if(i<=10)o=t&&To[i]||dn[i];else{let s=[];for(let r=0;i>4;r++,i-=10)s.push(i>=9?Io[r%3]:`${dn[i]}.`);o=s.join(" ")}return i<=10&&/[.!?]$/.test(n)&&!/[.!?]$/.test(o)&&(o+="."),n===n.toUpperCase()&&(o=o.toUpperCase()),e.replace(n,()=>o)}var We=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e||400}" height="${t||300}"><rect width="100%" height="100%" fill="#d9dbdf"/><path d="M0 ${t} ${e} 0" stroke="#c3c6cc"/></svg>`)}`;function hn(e){let t=(n,i=!1)=>{if(typeof n=="string")return Mo(n,i);if(n.svg)return n;let o={...n.attrs};return n.tag==="img"&&(o.src=We(...n.box||[]),o.alt="Describe this picture"),n.tag==="a"&&(o.href="#"),n.tag==="video"?(delete o.src,o.poster=We(...n.box||[]),{...n,attrs:o,kids:[]}):(o["aria-label"]&&(o["aria-label"]="Describe this action"),{...n,attrs:o,kids:n.kids.map(s=>t(s,i||/^h[1-6]$/.test(n.tag)))})};return{...e,tree:t(e.tree),css:e.css.map(n=>({...n,css:n.css.replace(/url\("?https?:[^)]*\)/g,`url("${We(800,500)}")`)}))}}function Re(e,t=14){let n=[],i={},o=s=>{if(typeof s=="string"||s.svg)return s;let r=s.kids.length===1&&typeof s.kids[0]=="string"&&s.kids[0].trim(),c=/^h[1-6]$/.test(s.tag)?"heading":/^(a|button)$/.test(s.tag)?"button":"text";if(r&&r.length>1&&n.length<t){i[c]=(i[c]||0)+1;let l=`${c}_${i[c]}`;n.push({id:l,type:r.length>60?"textarea":"text",label:`${c[0].toUpperCase()}${c.slice(1)} ${i[c]}`,value:r});let p={...s,kids:[{slot:l}]};if(s.tag==="a"&&s.attrs.href){let d=`${l}_link`;n.push({id:d,type:"url",label:`${c[0].toUpperCase()}${c.slice(1)} ${i[c]} link`,value:s.attrs.href}),p.attrs={...s.attrs,href:{slot:d}}}return p}if(s.tag==="img"&&n.length<t){i.image=(i.image||0)+1;let l=`image_${i.image}`;return n.push({id:l,type:"image",label:`Image ${i.image}`,value:s.attrs.src}),{...s,slot:l}}return{...s,kids:s.kids.map(o)}};return{tree:o(e.tree),slots:n}}function He(e,{text:t,image:n,link:i}){let o=s=>{if(typeof s=="string")return s;if(!s.tag)return s.slot?t(s.slot):s;if(s.slot&&s.tag==="img")return n(s);let r=Object.fromEntries(Object.entries(s.attrs).map(([c,l])=>[c,l&&typeof l=="object"&&l.slot?i(l.slot):l]));return{...s,attrs:r,kids:s.kids.map(o)}};return o(e)}var U=e=>e.replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g,(t,n,i)=>i.toUpperCase()).replace(/^\d+/,"");var gn=[["prompt","AI prompt"],["html","HTML"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],["figma","Figma"]];var Ue=5e4;function jo(e){let t=[],n=new Map,i=[];for(let{stack:r,weights:c}of e.families||[]){let l=r.split(",")[0].trim().replace(/^["']|["']$/g,""),p=re(l);if(p.licence==="system"||t.some(d=>d.first===l)){p.licence!=="system"&&c.forEach(d=>n.get(p.use).add(d));continue}t.push({first:l,use:p.use,own:p.licence==="licensed"}),n.set(p.use,new Set([...n.get(p.use)||[],...c])),p.licence==="licensed"&&i.push(`${p.name} is not a free font, so ${p.use} stands in for it.`)}if(!t.length)return{...e,fontLink:"",fontNotes:[]};let o=r=>Ne(r).map(l=>{let p=l.indexOf(":"),d=l.slice(0,p).trim(),f=l.slice(p+1).trim();if(d==="font-feature-settings"&&t.some(h=>h.own)&&!/tnum|normal/.test(f))return"";if(d!=="font-family"&&!(d.startsWith("--")&&t.some(h=>f.includes(h.first))))return l;let u=f;for(let h of t)u=u.replace(new RegExp(`(["']?)${h.first.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\1(?=\\s*(,|$|\\)|!))`),h.own?`"${h.first}", "${h.use}"`:`"${h.use}"`);return d==="font-family"&&!u.includes("var(")&&!/(sans-serif|serif|monospace|system-ui|cursive|inherit|initial|unset)\s*(!important)?$/.test(u)&&(u+=/mono/i.test(u)?", monospace":", sans-serif"),`${d}: ${u}`}).filter(Boolean).join("; "),s=`https://fonts.googleapis.com/css?family=${[...n].map(([r,c])=>`${r.replace(/ /g,"+")}:${[...c].join(",")}`).join("|")}&display=swap`;return{...e,css:e.css.map(r=>({...r,css:o(r.css)})).filter(r=>r.css),fontLink:s,fontNotes:[...i,`The code loads ${[...n.keys()].join(" and ")} from Google Fonts. Remove that line if your site already has ${n.size>1?"them":"it"}.`]}}var _n=e=>e.fontLink?`<link rel="stylesheet" href="${we(e.fontLink)}">
`:"";function $e(e,{scope:t,pad:n=""}){if(!e?.length)return"";let i=r=>e.some(c=>r==="loop"?c.loop||c.trigger==="loop":!c.loop&&c.trigger===r),o=i("view")||i("load");return[`const motions = {
${e.map(r=>{let c=r.loop?"loop":r.trigger==="load"?"view":r.trigger;return`  ${JSON.stringify(r.key)}: { on: "${c}", frames: ${JSON.stringify(r.frames)}, timing: { duration: ${Math.round(r.duration)}, easing: ${JSON.stringify(r.easing)}${r.delay?`, delay: ${r.delay}`:""}${r.loop?`, iterations: Infinity${/alternate/.test(r.direction||"")?', direction: "alternate"':""}`:""} }${r.stagger?`, stagger: ${r.stagger}`:""} },`}).join(`
`)}
};`,`const parts = [...${t}.querySelectorAll("[data-motion]")];
if (${t}.matches("[data-motion]")) parts.unshift(${t});`,o&&`const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  const m = motions[target.dataset.motion];
  const place = [...target.parentElement.children].filter((c) => c.dataset.motion === target.dataset.motion).indexOf(target);
  target.style.visibility = "";
  target.animate(m.frames, { ...m.timing, delay: (m.timing.delay || 0) + place * (m.stagger || 0), fill: "backwards" });
}), { threshold: 0.15 });`,`for (const el of parts) {
  const m = motions[el.dataset.motion];
  if (!m) continue;${o?`
  if (m.on === "view") { el.style.visibility = "hidden"; seen.observe(el); }`:""}${i("loop")?`
  if (m.on === "loop") el.animate(m.frames, m.timing);`:""}${i("scroll")?`
  if (m.on === "scroll" && "ViewTimeline" in window) el.animate(m.frames, { timeline: new ViewTimeline({ subject: el }), fill: "both" });`:""}${i("hover")?`
  if (m.on === "hover") {
    const move = el.animate(m.frames, { ...m.timing, fill: "both" });
    move.pause();
    el.addEventListener("mouseenter", () => { move.playbackRate = 1; move.play(); });
    el.addEventListener("mouseleave", () => { move.playbackRate = -1; move.play(); });
  }`:""}
}`].filter(Boolean).join(`
`).split(`
`).map(r=>r&&n+r).join(`
`)}var yn=e=>e.motions?.length?`(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".${e.name}").forEach((root) => {
${$e(e.motions,{scope:"root",pad:"    "})}
  });
})();`:"",Ao=(e,t)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${X(t)}</title>
<style>body { margin: 0; }</style>
</head>
<body>
${e}
</body>
</html>
`,te=(e,t)=>`${_n(e)}<style>
${Q(e)}
</style>

${t??Y(e.tree)}${e.motions?.length?`

<script>
${yn(e)}
<\/script>`:""}
`,wn=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),ve=e=>e.toLocaleString("en-US");function Eo(e,t){let n=e.motions?.length;return`${n?`import { useEffect, useRef } from "react";

`:""}const css = \`
${wn(Q(e))}
\`;

export default function ${t}() {
${n?`  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
${$e(e.motions,{scope:"root",pad:"    "})}
${/const seen/.test($e(e.motions,{scope:"root"}))?`    return () => seen.disconnect();
`:""}  }, []);

`:""}  return (
    <>
${e.fontLink?`      <link rel="stylesheet" href="${e.fontLink}" />
`:""}      <style>{css}</style>
${Z(n?{...e.tree,attrs:{...e.tree.attrs,ref:{expr:"ref"}}}:e.tree,"      ")}
    </>
  );
}
`}function Lo(e,t){let{tree:n,slots:i}=Re(e),o=e.motions?.length,s=l=>l.replace(/_(\w)/g,(p,d)=>d.toUpperCase()),r=He(n,{text:l=>({expr:`props.${s(l)}`}),link:l=>({expr:`props.${s(l)}`}),image:l=>({...l,slot:void 0,attrs:{...l.attrs,src:{expr:`props.${s(l.slot)}?.src || ${JSON.stringify(l.attrs.src)}`},alt:{expr:`props.${s(l.slot)}?.alt || ${JSON.stringify(l.attrs.alt||"")}`}}})}),c=i.map(l=>`    ${s(l.id)}: { type: ControlType.${l.type==="image"?"ResponsiveImage":l.type==="url"?"Link":"String"}, title: ${JSON.stringify(l.label)}${l.type==="textarea"?", displayTextArea: true":""}${l.type==="text"||l.type==="textarea"?`, defaultValue: ${JSON.stringify(l.value)}`:""} },`).join(`
`);return`import { addPropertyControls, ControlType${o?", useIsStaticRenderer":""} } from "framer"
${o?`import { useEffect, useRef } from "react"
`:""}
const css = \`
${wn(Q(e))}
\`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ${t}(props) {
${o?`    const ref = useRef(null)
    const onCanvas = useIsStaticRenderer()

    useEffect(() => {
        const root = ref.current
        if (!root || onCanvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return
${$e(e.motions,{scope:"root",pad:"        "})}
    }, [])

`:""}    return (
        <div style={{ width: "100%", ...props.style }}>
${e.fontLink?`            <link rel="stylesheet" href="${e.fontLink}" />
`:""}            <style>{css}</style>
${Z(o?{...r,attrs:{...r.attrs,ref:{expr:"ref"}}}:r,"            ")}
        </div>
    )
}
${i.length?`
addPropertyControls(${t}, {
${c}
})
`:""}`}function Fo(e,t){let{tree:n,slots:i}=Re(e,24),o=f=>f.replace(/\{\{|\{%/g,u=>u.replace("{","&#123;")),s=f=>`section.settings.${f}`,r=He(n,{text:f=>({code:`{{ ${s(f)} | escape }}`,inline:!0}),link:f=>`{{ ${s(f)} | default: '#' }}`,image:f=>{let u=f.attrs.class?we(f.attrs.class):"";return{code:`{% if ${s(f.slot)} != blank %}{{ ${s(f.slot)} | image_url: width: ${Math.min(2400,Math.max(400,(f.box?.[0]||600)*2))} | image_tag: loading: 'lazy'${u?`, class: '${u}'`:""} }}{% else %}{{ 'image' | placeholder_svg_tag${u?`: '${u}'`:""} }}{% endif %}`}}}),c=t.slice(0,25),l=f=>f.replace(/\s+/g," ").trim(),p={name:c,tag:"div",settings:i.map(f=>f.type==="image"?{type:"image_picker",id:f.id,label:f.label}:f.type==="url"?{type:"url",id:f.id,label:f.label}:{type:f.type,id:f.id,label:f.label,default:l(f.value)}),presets:[{name:c}]},d=f=>typeof f=="string"?o(f):f.kids?{...f,kids:f.kids.map(d)}:f;return`${_n(e)}${Y(d(r)).replace(/&amp;#123;/g,"&#123;")}

{% stylesheet %}
${Q(e)}
{% endstylesheet %}
${e.motions?.length?`
{% javascript %}
${yn(e)}
{% endjavascript %}
`:""}
{% schema %}
${JSON.stringify(p,null,2)}
{% endschema %}
`}var Po={view:["Scroll into view","Appear"],load:["Page load","Appear"],hover:["Hover","Hover"],loop:["Page load, with repeat on","Loop"],scroll:["While scrolling in view","Scroll Transform"]},ee=e=>e.split(" ").map(t=>/^[A-Z0-9]{2,}/.test(t)?t:t.toLowerCase()).join(" "),mn=e=>`${/^([aeiou]|FAQ|SVG)/i.test(e)?"an":"a"} ${e}`;function Do(e,t){let n=[...new Set((e.colours||[]).slice(0,6))],i=(e.fonts||[])[0],o=e.motion||[],s=e.lead||e,r=e.lead&&!ee(s.name).includes(ee(e.name));return`Build ${mn(ee(r?e.name:s.name))} for my site${r?` with this effect: ${ee(s.name)}`:""}.

What ${r?"the effect":"it"} is: ${s.says||mn(ee(s.name))}${s.aka?.length?` Also called: ${s.aka.join(", ")}.`:""}
${e.found?.length?`
Visual details
${e.found.slice(0,5).map(c=>`- ${c.name}: ${c.says}`).join(`
`)}
`:""}${o.length?`
Motion
${o.slice(0,6).map(c=>{let l=E(c);return`- ${c.name}. ${l.when}. ${l.changes.slice(0,3).map(([p,d,f])=>`${p} from ${d} to ${f}`).join(", ")}${l.duration&&!c.guessTiming?`, ${l.duration}, ${c.easing}`:""}${l.stagger?`, ${l.stagger} between items`:""}`}).join(`
`)}
- Turn it off for visitors who prefer reduced motion.
`:""}${i||n.length?`
Starting values
${i?`- Main text: ${i.family}, ${i.size}px, weight ${i.weight}
`:""}${n.length?`- Colours used: ${n.join(", ")}
`:""}`:""}
Rules
- Use my own words, pictures and logo. Do not copy the ones from the reference.
- Make it work from 360px phones to wide screens, with visible keyboard focus.
- Match the stack and naming already used in my project.
${t?`
Working reference to follow for structure and measurements:

\`\`\`html
${te(t).trim()}
\`\`\`
`:""}`}function vn(e,t,n,{keep:i=!1}={}){let o=jo(i?t:hn(t)),s=e.name,r=U(o.name)||"Section",c=n==="prompt"?[]:o.fontNotes,l=(p,d,f,u,h=[])=>({code:p,lang:d,file:f,steps:u,notes:[...h,...c]});if(n==="prompt")return l(Do(e,o),"text",`${o.name}-prompt.txt`,["Copy the prompt.","Paste it into Claude, ChatGPT, Cursor, v0, Lovable or any other AI builder.","Add one line about your own content before you send it."]);if(n==="react")return l(Eo(o,r),"jsx",`${r}.jsx`,[`Save it as ${r}.jsx in your components folder.`,`Import it and place <${r} /> where you want it.`]);if(n==="webflow"){let p=te(o);return l(p,"html",`${o.name}-webflow.html`,["Drag a Code Embed element onto the page.","Paste the code and press Save & Close.","Publish or preview to see it. The canvas may show a plain box instead."],[p.length>Ue?`This code has ${ve(p.length)} characters. A Webflow embed takes ${ve(Ue)}, so pick a smaller piece.`:`${ve(p.length)} of ${ve(Ue)} characters allowed in one embed.`,"Code Embed needs a paid Site plan or a paid Workspace."])}return n==="framer"?l(Lo(o,r),"jsx",`${r}.tsx`,["In Framer, open Assets, then Code, and create a new component.","Replace everything in the file with this code and save.","Drag the component onto the page and set its width to Fill.","Edit the texts, links and pictures in the right-hand panel."],["Phone styles follow the browser width, so check them in the published preview."]):n==="shopify"?l(Fo(o,s),"liquid",`${o.name}.liquid`,["In Shopify admin, open Online Store, then Themes. Duplicate the theme first.",`Choose Edit code. In the sections folder, add ${o.name}.liquid.`,"Paste the code and save.",`Open Customize, press Add section and pick \u201C${s.slice(0,25)}\u201D.`],["Texts, links and pictures can be edited in the theme editor."]):n==="wordpress"?l(`<!-- wp:html -->
${te(o).trim()}
<!-- /wp:html -->
`,"html",`${o.name}-wordpress.html`,["Open the page in the block editor and click an empty line.","Paste. It turns into a Custom HTML block by itself.","With Elementor, drag in an HTML widget and paste the same code."],["WordPress removes style and script tags for users who are not allowed to post raw HTML. An administrator account can."]):n==="wix"?l(Ao(te(o).trim(),s),"html",`${o.name}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML.","Choose Code, paste this and press Update.",`Stretch the frame to full width and make it about ${t.size[1]}px tall.`],["Wix shows it inside a frame with a fixed height, so set the phone height separately."]):l(te(o),"html",`${o.name}.html`,["Paste it where the part should appear.",`All class names start with \u201C${o.name}\u201D, so they should not clash with your own styles.`])}var $n=e=>{let t=Ze(e.frames?.[0]||{}),n=e.frames?.[0]||{},i=[],o=(r,c)=>`${Math.round(r*10)/10}${c}`;n.opacity!=null&&+n.opacity!=1&&i.push(`Opacity ${n.opacity}`),t.x&&i.push(`Offset X ${o(t.x,t.unitX)}`),t.y&&i.push(`Offset Y ${o(t.y,t.unit)}`),Math.abs(t.scaleX-1)>.001&&i.push(`Scale ${Math.round(t.scaleX*100)/100}`),t.rotate&&i.push(`Rotate ${Math.round(t.rotate)}\xB0`);let s=n.filter?.match(/blur\(([\d.]+)px/);return s&&+s[1]&&i.push(`Blur ${s[1]}px`),i},Bo=e=>$n({frames:[e.frames?.[e.frames.length-1]||{}]});function Wo(e){let t=E(e);return`Add this animation to my site.

Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
What it does: ${e.says}
When: ${t.when}
${t.changes.length?`Changes:
${t.changes.map(([n,i,o])=>`- ${n}: ${i} to ${o}`).join(`
`)}
`:""}${t.duration?`Duration: ${t.duration}${e.guessTiming?" (my estimate, adjust by eye)":""}
`:""}${t.easing?`Easing: ${t.easing}${t.feels?` (${t.feels})`:""}
`:""}${t.stagger?`Delay between items: ${t.stagger}
`:""}${t.delay?`Delay: ${t.delay}
`:""}
Apply it to: [name the element here]
Animate only transform, opacity and filter where possible. Turn it off for visitors who prefer reduced motion.
${e.frames?.length?`
Reference CSS:

\`\`\`css
${ke(e)}
\`\`\`
`:""}`}function No(e){let t=be(e).match(/<motion\.div([\s\S]*?)>\n/)?.[1].trim().replace(/\n\s*/g,`
            `);return t?`import type { ComponentType } from "react"

export function with${U(e.id)}(Component): ComponentType {
    return (props) => (
        <Component
            {...props}
            ${t}
        />
    )
}
`:""}function xn(e,t){let n=ot(e),i=e.frames?.length||e.id==="count-up"?ke(e):"",o=rt(e),s=`${i?`<style>
${i}
</style>`:""}${o?`
<script>
${o}
<\/script>`:""}`.trim(),r=e.guessTiming?["The start state is exact. The timing sits inside JavaScript, so it is a guess. Use \u201CRecord motion\u201D to measure it."]:[],c=E(e),l=$n(e),p=Bo(e),d=Po[e.trigger],f=(h,g,_,y)=>({code:h,lang:g,file:_,steps:y,notes:r}),u=[l.length&&`Start: ${l.join(", ")}`,p.length&&`End: ${p.join(", ")}`,c.duration&&`Duration ${c.duration}`,c.easing&&`Easing ${c.easing}`,c.stagger&&`Stagger ${c.stagger}`].filter(Boolean).join(". ");if(t==="prompt"||!s)return f(Wo(e),"text",`${n}-prompt.txt`,["Copy the prompt and paste it into your AI tool.","Say which element should move."]);if(t==="react")return f(be(e)+`
`,"jsx",`${U(e.id)}.jsx`,["Install it once: npm install motion","Wrap your element in the component below."]);if(t==="gsap")return f(st(e)+`
`,"js",`${n}.js`,["Load GSAP on the page first.",`Give your element the class \u201C${n}\u201D.`]);if(t==="webflow")return f(s+`
`,"html",`${n}.html`,[`Select your element and give it the class \u201C${n}\u201D.`,"Drop a Code Embed on the page and paste this code.",...d&&u?[`To build it without code, open Interactions, choose \u201C${d[0]}\u201D and enter: ${u}.`]:[]]);if(t==="framer"){let h=No(e);return f((h||s)+`
`,h?"jsx":"html",`with${U(e.id)}.tsx`,[...d&&u?[`Without code: select the layer, add an effect, choose ${d[1]} and enter: ${u}.`]:[],...h?["With code: create an override file in Assets, then Code, and paste this.",`Select the layer, open Code Overrides and pick with${U(e.id)}.`]:["Add an Embed component and paste this code."]])}return t==="shopify"?f(s+`
`,"html",`${n}.liquid`,["In the theme editor, add a Custom Liquid section to the page.","Paste this code.",`Add the class \u201C${n}\u201D to the element that should move.`]):t==="wordpress"?f(`<!-- wp:html -->
${s}
<!-- /wp:html -->
`,"html",`${n}-wordpress.html`,["Paste this on an empty line in the block editor.",`Select the block that should move. Under Advanced, add \u201C${n}\u201D to Additional CSS class(es).`,`With Elementor, put \u201C${n}\u201D in Advanced, then CSS Classes.`]):t==="wix"?f(i+`
`,"css",`${n}.css`,[`In Wix Studio, turn on code and add this to global.css. Then give your element the custom class \u201C${n}\u201D.`,`In the classic Wix editor, open Animations & Effects and use these values: ${u||e.name}.`]):f((e.trigger==="hover"||!o?i:`${i}

/* JavaScript
${o.replace(/\*\//g,"* /")}
*/`)+`
`,"css",`${n}.css`,[`Give your element the class \u201C${n}\u201D.`,...o?["Put the JavaScript part in a script tag at the end of the page."]:[]])}var kn=e=>[["prompt","AI prompt"],...e.frames?.length||e.id==="count-up"?[["css","CSS"],["gsap","GSAP"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"]]:[]];function bn(e,t){let n=e.id,i=`.${n}${e.pseudo||""} {
${e.css.split(`
`).map(s=>"  "+s).join(`
`)}
}
`,o=(s,r,c,l)=>({code:s,lang:r,file:c,steps:l,notes:[]});if(t==="css")return o(i,"css",`${n}.css`,[`Give your element the class \u201C${n}\u201D.`]);if(t==="react"){let s=e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(Boolean).map(r=>{let c=r.indexOf(":");return`  ${r.slice(0,c).trim().replace(/^-(webkit)-/,"$1-").replace(/-(\w)/g,(p,d)=>d.toUpperCase()).replace(/^webkit/,"Webkit")}: ${JSON.stringify(r.slice(c+1).trim())},`});return o(`const style = {
${s.join(`
`)}
};

<div style={style}>\u2026</div>
`,"jsx",`${n}.jsx`,["Spread the style onto your own element."])}return t==="platform"?o(`<style>
${i}</style>
`,"html",`${n}.html`,[`Give your element the class \u201C${n}\u201D.`,"Webflow: paste this in a Code Embed on the same page.","WordPress: paste only the CSS in Appearance, Customize, Additional CSS. Add the class under Advanced.","Shopify: paste it in a Custom Liquid section.","Wix Studio: paste only the CSS in global.css.","Framer: add an Embed or a code component, because layers cannot take a class."]):o(`Give my element this look.

Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
What it is: ${e.says}
${e.why?.length?`Seen on the reference: ${e.why.join(" ")}
`:""}${e.colours?.length?`Colours: ${e.colours.join(", ")}
`:""}
Reference CSS:

\`\`\`css
${i.trim()}
\`\`\`

Apply it to: [name the element here]
Swap the colours for mine if I have given you a palette.
`,"text",`${n}-prompt.txt`,["Copy the prompt and paste it into your AI tool."])}var Sn=[["prompt","AI prompt"],["css","CSS"],["react","React"],["platform","Site builders"]];function Cn(e,t,n){let i=t,o=n,s=-1,r=-1;for(let g=0;g<n;g++)for(let _=0;_<t;_++)e[(g*t+_)*4+3]>40&&(_<i&&(i=_),_>s&&(s=_),g<o&&(o=g),g>r&&(r=g));if(s<0)return null;let c=Math.max(s-i,r-o)+1,l=i-(c-(s-i+1))/2,p=o-(c-(r-o+1))/2,d=new Float32Array(256),f=c/16;for(let g=o;g<=r;g++)for(let _=i;_<=s;_++){let y=Math.min(15,Math.floor((_-l)/f)),$=Math.min(15,Math.floor((g-p)/f));d[$*16+y]+=e[(g*t+_)*4+3]/255}let u=new Uint8Array(256),h=Math.max(1,f*f);for(let g=0;g<u.length;g++)u[g]=Math.min(15,Math.round(d[g]/h*15));return u}function Oe(e){let t=new Float32Array(256),n=0,i=0;for(let o=0;o<16;o++)for(let s=0;s<16;s++){let r=0,c=0;for(let l=-1;l<=1;l++)for(let p=-1;p<=1;p++){let d=o+l,f=s+p;if(d<0||f<0||d>=16||f>=16)continue;let u=p||l?1:2;r+=e[d*16+f]*u,c+=u}t[o*16+s]=r/c,i+=r/c}i/=t.length;for(let o=0;o<t.length;o++)t[o]-=i,n+=t[o]*t[o];n=Math.sqrt(n)||1;for(let o=0;o<t.length;o++)t[o]/=n;return t}function Tn(e,t){let n=0;for(let i=0;i<e.length;i++)n+=e[i]*t[i];return n}var In=(e,t)=>{let i=new Uint8Array(256);for(let o=0;o<128;o++)i[o*2]=e[t+o]>>4,i[o*2+1]=e[t+o]&15;return i};var Ro=/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)>/gi,Ho={path:["d"],circle:["cx","cy","r"],ellipse:["cx","cy","rx","ry"],rect:["x","y","width","height","rx"],line:["x1","y1","x2","y2"],polyline:["points"],polygon:["points"]},Uo=/[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,Oo=(e,t)=>{let n=e.match(new RegExp(`(?:^|\\s)${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`,"i"));return n?n[1]??n[2]:""},zo=e=>(e.match(Uo)||[]).map(t=>/^[a-z]$/i.test(t)?t:String(Math.round(parseFloat(t)*10)/10||0)).join(" "),Vo=e=>/^M 0 0 [hH] (\d+) [vV] \1 [hH] (0|-\1)( [vV] 0)?( z)?$/i.test(e)||/^M 0 0 [hH] 24 [vV] 24 [hH] 0 [zZ]?/.test(e);function Go(e){let t=[];for(let[,n,i]of e.matchAll(Ro)){let o=n.toLowerCase(),s=Ho[o].map(r=>zo(Oo(i,r)));o==="path"&&(!s[0]||Vo(s[0]))||o==="rect"&&/fill="none"/.test(i)&&!/stroke=/.test(i)||t.push(o[0]+(o==="polyline"||o==="polygon"?o[4]:"")+s.join(","))}return t.join("|")}var qo="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function ze(e){let t=3735928559,n=1103547991;for(let o=0;o<e.length;o++){let s=e.charCodeAt(o);t=Math.imul(t^s,2654435761),n=Math.imul(n^s,1597334677)}t=Math.imul(t^t>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),t>>>=0,n>>>=0;let i="";for(let o of[t&16777215,n&16777215])for(let s=0;s<4;s++)i+=qo[o>>>s*6&63];return i}function Mn(e){let t=Go(e);return t?ze(t):""}var qe=async(e,t="json")=>(await fetch(chrome.runtime.getURL(`data/${e}`)))[t](),Jo,Ko,Xo=()=>Jo??=qe("icons.json").then(e=>e.sets.map(t=>({...t,names:t.names.split("|"),index:new Map(Array.from({length:t.keys.length/8},(n,i)=>[t.keys.slice(i*8,i*8+8),i]))}))),Yo=()=>Ko??=Promise.all([qe("looks.bin","arrayBuffer"),qe("looks.json")]).then(([e,t])=>{let n=new Uint8Array(e),i=256/2;return t.split("|").map((o,s)=>{let[r,...c]=o.split(":");return{set:+r,name:c.join(":"),v:Oe(In(n,s*i))}})}),Ve=e=>e.replace(/\s*\(.*\)$/,"").replace(/^bx[sl]?-/,"").replace(/-(fill|line|outline|sharp|bold|thin|light|regular|duotone|filled)$/,"").replace(/-/g," "),N=e=>e.replace(/(^|-)(\w)/g,(t,n,i)=>i.toUpperCase());function Je(e){if(!e?.name)return null;let t=e.name.replace(/\s*\(.*\)$/,"");if(e.set==="Lucide")return{install:"npm install lucide-react",code:`import { ${N(t)} } from "lucide-react";

<${N(t)} size={24} />`};if(e.set==="Tabler")return{install:"npm install @tabler/icons-react",code:`import { Icon${N(t)} } from "@tabler/icons-react";

<Icon${N(t)} size={24} />`};if(e.set==="Phosphor"){let n=t.match(/-(bold|thin|light|fill|duotone)$/)?.[1],i=N(t.replace(/-(bold|thin|light|fill|duotone)$/,""));return{install:"npm install @phosphor-icons/react",code:`import { ${i}Icon } from "@phosphor-icons/react";

<${i}Icon size={24}${n?` weight="${n}"`:""} />`}}if(e.set==="Heroicons"){let n=e.name.match(/\((\w+) (\d+)/);return{install:"npm install @heroicons/react",code:`import { ${N(t)}Icon } from "@heroicons/react/${n?.[2]||24}/${n?.[1]||"outline"}";

<${N(t)}Icon width={24} />`}}return null}async function Zo(e,t){let n=e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"").replace(/currentColor/gi,"#000").replace(/<svg\b([^>]*)>/,(c,l)=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"${/viewBox/i.test(l)?"":` viewBox="0 0 ${parseFloat(l.match(/\bwidth="([\d.]+)/)?.[1])||24} ${parseFloat(l.match(/\bheight="([\d.]+)/)?.[1])||24}"`}${l.replace(/\s(width|height|xmlns|style|class)="[^"]*"/g,"")}>`),i=new Image;i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`;try{await i.decode()}catch{return null}let o=new OffscreenCanvas(96,96),s=o.getContext("2d");s.drawImage(i,0,0,96,96);let r=Cn(s.getImageData(0,0,96,96).data,96,96);return r&&Oe(r)}var Ge=new Map;async function An({markup:e,key:t,logo:n}){if(!e)return{exact:[],close:[]};let i=t||Mn(e)||ze(e);if(Ge.has(i))return Ge.get(i);let o=await Xo(),s=[];for(let l of o){let p=l.index.get(i);p!=null&&s.push({set:l.name,name:l.names[p],words:Ve(l.names[p]),licence:l.licence,url:l.url,brand:!!l.brand})}let r=[];if(!s.length&&!n){let l=await Zo(e);if(l){let p=await Yo(),d=new Set;r=p.map(f=>({l:f,s:Tn(l,f.v)})).sort((f,u)=>u.s-f.s).slice(0,40).filter(({l:f,s:u})=>{let h=Ve(f.name);return u<.62||d.has(h)?!1:(d.add(h),!0)}).slice(0,4).map(({l:f,s:u})=>({set:o[f.set].name,name:f.name,words:Ve(f.name),licence:o[f.set].licence,url:o[f.set].url,score:Math.round(u*100)}))}}let c={exact:s,close:r};return Ge.set(i,c),c}var Ke=(e,t)=>{let n=t?.exact[0]?.words||(t?.close[0]?.score>=80?t.close[0].words:"")||e.hint?.replace(/^.*: |[“”]/g,"")||t?.close[0]?.words;return n?`${n[0].toUpperCase()}${n.slice(1)} ${e.logo||t?.exact[0]?.brand?"logo":"icon"}`:"Custom icon"};var En=e=>{try{return localStorage.getItem(`target:${e}`)}catch{return null}},Qo=e=>e.replace(/\sdata-(fill|stroke)="[^"]*"/g,""),er=e=>e.replace(/\bclass=/g,"className=").replace(/\s(stroke|fill|clip|stop|text|font)-(\w+)(?:-(\w+))?=/g,(t,n,i,o)=>` ${n}${i[0].toUpperCase()}${i.slice(1)}${o?o[0].toUpperCase()+o.slice(1):""}=`).replace(/\sxlink:href=/g," xlinkHref=").replace(/\sstyle="[^"]*"/g,"");function tr(e,t){let n=Qo(e.data.markup),i=e.data.matches?.exact?.[0]||e.data.matches?.close?.[0],o=i&&Je(i),s=e.name.replace(/\W+(\w)?/g,(r,c)=>(c||"").toUpperCase());return t==="import"&&o?{code:o.code+`
`,lang:"jsx",file:`${s}.jsx`,steps:[`Install it once: ${o.install}`],notes:e.data.matches.exact.length?[]:[`This is the closest free icon, from ${i.set}. It is not the exact drawing.`]}:t==="react"?{code:`export default function ${s}(props) {
  return (
    ${er(n).replace(/<svg\b/,"<svg {...props}")}
  );
}
`,lang:"jsx",file:`${s}.jsx`,steps:["Save it in your components folder and import it."],notes:[]}:{code:n+`
`,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Figma and Framer: copy, then paste on the canvas.","Webflow, WordPress, Shopify and Wix: download the file and upload it as an image, or paste the code in an embed."],notes:e.data.logo?["Logos are trademarks. Use them only to refer to that company."]:[]}}var nr=e=>e.kind==="motion"?kn(e.data):e.kind==="look"?Sn:e.kind==="icon"?[...Je(e.data.matches?.exact?.[0]||e.data.matches?.close?.[0])?[["import","Import"]]:[],["svg","SVG"],["react","React"]]:gn;function Ln({item:e,getFigma:t,tall:n}){let i=nr(e),[o,s]=S(()=>i.some(g=>g[0]===En(e.kind))?En(e.kind):i[0][0]),[r,c]=S(!1),[l,p]=S(null),d=i.some(g=>g[0]===o)?o:i[0][0],f=g=>{s(g);try{localStorage.setItem(`target:${e.kind}`,g)}catch{}};I(()=>{if(d!=="figma")return;let g=!0;return p({wait:!0}),(async()=>{try{let _=e.data.figma||await t?.();g&&p(_||{error:"Open the original page to copy this part to Figma."})}catch(_){g&&p({error:_.message})}})(),()=>{g=!1}},[d,e]);let u=e.data.lifted,h=ge(()=>{try{return e.kind==="motion"?xn(e.data,d):e.kind==="look"?bn(e.data,d):e.kind==="icon"?tr(e,d):d==="figma"?l?.svg?{code:l.svg,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Copy the SVG.","Click the Figma canvas and paste. Texts, boxes and pictures arrive as separate layers."],notes:["Install the fonts first, or Figma will ask you to replace them.",...l.skipped?[`${l.skipped} drawn or embedded ${l.skipped===1?"piece":"pieces"} could not be converted.`]:[],"This is a picture of the look, so hover and motion do not come along."]}:null:u?vn({...e,...e.data,name:e.partName||e.name,lead:e.partName&&e.partName!==e.name?{name:e.name,says:e.says,aka:e.aka}:null},u,d,{keep:r}):null}catch(g){return console.error(g),{code:"",steps:[],notes:["This one could not be written. Try another format."]}}},[e,d,r,l]);return a("div",{class:"take",children:[a(q,{wrap:!0,items:i,value:d,onChange:f,label:"Where it is going"}),h?a(T,{children:[a("ol",{class:"steps",children:h.steps.map(g=>a("li",{children:g},g))}),a("div",{class:"take-code",children:[a(ye,{text:h.code,max:n?460:260}),a("div",{class:"take-bar",children:[a(W,{primary:!0,text:h.code,children:["Copy ",d==="prompt"?"prompt":d==="figma"?"SVG":"code"]}),a(B,{icon:"download",onClick:()=>_e(h.file,h.code),children:"Download"})]})]}),e.kind==="part"&&d!=="figma"&&a("label",{class:"toggle",children:[a("input",{type:"checkbox",checked:r,onChange:g=>c(g.currentTarget.checked)}),a("span",{children:["Keep the original words and pictures",a("small",{children:r?"These belong to the site you took them from. Replace them before you publish.":"Off: you get neutral text and grey pictures, ready for your own."})]})]}),h.notes.map(g=>a(K,{children:g},g)),e.kind==="part"&&d!=="figma"&&u?.warnings.map(g=>a(K,{tone:"warn",children:g},g))]}):a("p",{class:"wait",role:"status",children:l?.error||e.data.liftError||"Preparing the code"})]})}var or=e=>Object.fromEntries(e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(t=>t.includes(":")).map(t=>{let n=t.indexOf(":");return[t.slice(0,n).trim(),t.slice(n+1).trim()]}).filter(([t])=>!/^(width|height|position)$/.test(t))),rr=e=>/glass|blend/.test(e)?" look-over":/shadow|ring|shine|border/.test(e)?" look-raised":/edge-fade|mask/.test(e)?" look-ink":"",Fn=({l:e,big:t})=>a("span",{class:`look${t?" look-big":""}${rr(e.id)}`,"aria-hidden":"true",children:a("i",{style:or(e),children:e.id==="text-gradient"?"Aa":""})}),sr=(e,t)=>({kind:"motion",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),ir=(e,t)=>({kind:"look",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),ar=(e,t)=>({kind:"icon",name:Ke(e),says:"A small symbol drawn as SVG.",...t,data:e}),lr=e=>{let t=e.markup.match(/data-fill="([^"]*)"/)?.[1],n=e.markup.match(/data-stroke="([^"]*)"/)?.[1];return{"--fill":t&&t!=="none"?t:void 0,color:e.colour,...t==="none"&&n&&n!=="none"&&{stroke:n},...t&&{fill:t}}},Xe=({i:e,size:t=24})=>a("span",{class:"art",style:{...lr(e),"--size":`${t}px`},dangerouslySetInnerHTML:{__html:e.markup}}),Pn=({art:e,name:t,note:n,onClick:i,side:o})=>a("li",{children:a("button",{type:"button",class:"row",onClick:i,children:[e,a("span",{class:"row-text",children:[a("b",{children:t}),n&&a("small",{children:n})]}),o&&a("span",{class:"row-side",children:o}),a(D,{name:"chevron",size:14})]})});function cr({m:e}){let t=E(e),n=[["When",t.when],...t.changes.slice(0,6).map(([i,o,s])=>[i[0].toUpperCase()+i.slice(1),`${o} to ${s}`]),t.duration&&[e.guessTiming?"Suggested time":"Takes",t.duration],t.delay&&["Waits",t.delay],t.stagger&&["Between items",t.stagger],t.easing&&["Speed",t.feels?`${t.feels[0].toUpperCase()}${t.feels.slice(1)}`:t.easing],["Made with",e.source]].filter(Boolean);return a("div",{class:"facts",children:[a("dl",{children:n.map(([i,o])=>a("div",{children:[a("dt",{children:i}),a("dd",{children:o})]},i))}),t.easing&&a("figure",{children:[a(cn,{easing:e.easing}),a("figcaption",{children:a("code",{children:e.easing.replace(/^(linear\(.{24}).*/,"$1\u2026)")})})]})]})}function Js({item:e,open:t,live:n,side:i,wide:o}){let{kind:s,data:r}=e,[c,l]=S(s==="icon"?r.matches:null),p={url:e.url,title:e.title,host:e.host};I(()=>{if(s!=="icon"||r.matches)return;let m=!0;return An(r).then(w=>{m&&(l(w),n?.update?.({name:Ke(r,w),data:{...r,matches:w}}))}),()=>{m=!1}},[e.data]);let d=s==="part"?r.found||[]:[],f=s==="part"?r.motion||[]:[],u=s==="part"?r.icons||[]:[],h=a("header",{class:`tag tag-${s}`,children:[a("span",{class:"hole","aria-hidden":"true"}),a("p",{class:"tag-sure",children:e.sure==="likely"?"Most likely called":s==="style"?"The style of":"This is called"}),a("h1",{children:e.name}),e.aka?.length>0&&a("p",{class:"tag-aka",children:["Also ",e.aka.join(", ")]}),e.says&&a("p",{class:"tag-says",children:e.says}),e.find&&a("div",{class:"tag-find",children:[a("span",{children:"Search for"}),a("code",{children:e.find}),a(W,{small:!0,quiet:!0,text:e.find,children:"Copy"})]})]}),g=a(T,{children:[s==="motion"&&r.frames?.length>0&&a("div",{class:"art-box",children:[a(De,{m:r,big:!0,auto:!0}),a("p",{children:"Click the picture to play it again."})]}),s==="look"&&a("div",{class:"art-box art-look",children:a(Fn,{l:r,big:!0})}),s==="icon"&&a("div",{class:"art-box art-icon",children:[a(Xe,{i:r,size:72}),a(Xe,{i:r,size:24})]}),e.thumb&&s!=="icon"&&a("img",{class:"shot",src:e.thumb,alt:`${e.name} on ${e.host}`})]}),_=a(T,{children:[s==="motion"&&a(b,{title:"What it does",children:a(cr,{m:r})}),u.length>0&&a(b,{title:u.length>1?"Icons":"Icon",children:a("div",{class:"icon-grid",children:[u.filter(m=>m.markup).map(m=>a("button",{type:"button",title:"Name this icon",onClick:()=>t(ar(m,p)),children:a(Xe,{i:m})},m.key)),u.filter(m=>!m.markup).map(m=>a("span",{class:"chip",children:m.hint},m.hint))]})}),s==="icon"&&a(b,{title:"Where it comes from",flush:!0,children:c?c.exact.length||c.close.length?a("ul",{class:"rows still",children:(c.exact.length?c.exact:c.close).slice(0,5).map(m=>a("li",{children:a("a",{class:"row",href:m.url,target:"_blank",rel:"noreferrer",children:[a("span",{class:"row-text",children:[a("b",{children:[m.set,": ",m.name]}),a("small",{children:c.exact.length?`The exact same drawing. Licence: ${m.licence}`:`Looks ${m.score}% alike. Licence: ${m.licence}`})]}),a(D,{name:"external",size:14})]})},m.set+m.name))}):a("p",{class:"pad",children:"No free icon set has this drawing. It was probably made for this site."}):a("p",{class:"wait pad",role:"status",children:"Looking through 44,785 free icons"})}),s==="part"&&r.fonts?.length>0&&a(b,{title:"Text",flush:!0,children:a("ul",{class:"rows still",children:r.fonts.map((m,w)=>{let C=re(m.family);return a("li",{children:a("div",{class:"row",children:[a("span",{class:"row-text",children:[a("b",{children:C.name}),a("small",{children:[m.size,"px, weight ",m.weight,C.licence==="licensed"?`. Paid or private. Free stand-in: ${C.use}`:C.licence==="free"?". Free on Google Fonts":""]})]}),a(J,{colour:m.colour,size:16})]})},w)})})}),r.picture&&a(b,{title:"Picture file",children:[a("dl",{class:"facts-list",children:[a("div",{children:[a("dt",{children:"Real size"}),a("dd",{children:[r.picture.w," \xD7 ",r.picture.h,"px"]})]}),a("div",{children:[a("dt",{children:"Shown at"}),a("dd",{children:[Math.round(r.rect.w)," \xD7 ",Math.round(r.rect.h),"px"]})]})]}),a("p",{class:"soft",children:["Pictures usually belong to someone. ",a("a",{href:r.picture.src,target:"_blank",rel:"noreferrer",children:"Open the original"})," to study it, and use your own on your site."]})]}),(s==="part"||s==="look")&&r.colours?.length>0&&a(b,{title:"Colours",children:a("div",{class:"colour-chips",children:r.colours.map(m=>{let w=z(m);return w&&a(W,{small:!0,text:oe(w),title:`Copy ${oe(w)}`,children:[a(J,{colour:m,size:14}),oe(w),a("small",{children:nt(w)})]},m)})})}),e.why?.length>0&&s!=="style"&&a(b,{title:"Why this name",children:a("ul",{class:"why",children:e.why.filter(Boolean).slice(0,5).map(m=>a("li",{children:m},m))})}),i]}),y=(d.length>0||f.length>0)&&a(b,{title:"Also in here",flush:!0,children:a("ul",{class:"rows",children:[f.map((m,w)=>a(Pn,{art:a(De,{m}),name:m.name,note:m.onParent?m.trigger==="loop"?"This is why it moves":"On the box around it":it(m.on)&&m.ref!==r.ref?`On \u201C${m.on.slice(0,34)}\u201D`:E(m).when,side:m.duration&&!m.guessTiming&&m.trigger!=="scroll"?E(m).duration:"",onClick:()=>t(sr(m,p))},`m${w}`)),d.map((m,w)=>a(Pn,{art:a(Fn,{l:m}),name:m.name,note:m.behind?"On the box behind it":m.why?.[0],onClick:()=>t(ir(m,p))},`l${w}`))]})}),$=a(b,{title:"Take it to",children:[a(Ln,{item:e,getFigma:n?.figma,tall:o}),n?.record&&s==="motion"&&r.guessTiming&&a(K,{children:["Want the real timing? ",a("button",{type:"button",class:"link",onClick:n.record,children:"Record it on the page"})]})]});return o?a("div",{class:"detail detail-wide",children:[a("div",{class:"col",children:[h,g,y,_]}),a("div",{class:"col",children:[n?.preview,$]})]}):a("div",{class:"detail",children:[h,g,y,$,_]})}var ur=e=>e.host.replace(/\W+/g,"-"),Dn=new Set;function pr(e,t){let[,n]=S(0);I(()=>{if(!t)return;let i=!0;for(let o of e.slice(0,8)){let s=o.family+o.weight;Dn.has(s)||(Dn.add(s),(async()=>{try{let r=await(await fetch(o.file)).arrayBuffer(),c=new FontFace(`site ${o.family}`,r,{weight:o.weight});await c.load(),document.fonts.add(c),i&&n(l=>l+1)}catch{}})())}return()=>{i=!1}},[e])}function ti({sheet:e,tall:t}){let[n,i]=S("design"),[o,s]=S(!0),r=Se.find(l=>l[0]===n),c=n==="design"?at(e,{full:o}):r[3](e);return a(b,{title:"Take the whole style",aside:n==="design"&&a(q,{items:[["full","Full"],["short","Short"]],value:o?"full":"short",onChange:l=>s(l==="full"),label:"How much detail"}),children:a("div",{class:"take",children:[a(q,{wrap:!0,items:Se.map(l=>[l[0],l[1]]),value:n,onChange:i,label:"Format"}),a("div",{class:"take-code",children:[a(ye,{text:c,max:t?560:220}),a("div",{class:"take-bar",children:[a(W,{primary:!0,text:c,children:["Copy ",n==="prompt"?"prompt":"file"]}),a(B,{icon:"download",onClick:()=>_e(r[2]==="DESIGN.md"?"DESIGN.md":`${ur(e)}-${r[2]}`,c),children:"Download"})]})]})]})})}function ni({sheet:e,live:t}){pr(e.fontFiles||[],t);let n=e.colours.filter(r=>r.share>0),i=Math.max(0,100-n.reduce((r,c)=>r+c.share,0)),o=z(e.colours.find(r=>r.token==="background")?.hex||"#fff"),s=r=>{let c=(e.fontFiles||[]).find(l=>l.family===r||e.fonts.find(p=>p.name===r&&p.stack?.includes(l.family)));return`${c?`"site ${c.family}", `:""}"${r}", "${e.fonts.find(l=>l.name===r)?.use||"Inter"}", Inter, sans-serif`};return a(T,{children:[a(b,{title:"Colours",flush:!0,children:[a("div",{class:"mix",role:"img","aria-label":n.map(r=>`${r.name} ${Math.round(r.share)}%`).join(", "),children:[n.map(r=>a("i",{style:{flexGrow:Math.max(r.share,1.2),"--c":r.hex}},r.token)),i>1&&a("i",{class:"mix-rest",style:{flexGrow:i}})]}),a("ul",{class:"rows",children:e.colours.map(r=>a("li",{children:a(dr,{text:r.hex,children:[a(J,{colour:r.hex}),a("span",{class:"row-text",children:[a("b",{children:r.name}),a("small",{children:r.role})]}),a("span",{class:"row-side",children:[a("code",{children:r.hex}),r.share>=1?a("small",{children:[Math.round(r.share),"% of the page"]}):null]})]})},r.token))})]}),a(b,{title:"Type",flush:!0,children:[a("ul",{class:"rows still",children:e.fonts.map(r=>a("li",{children:a("div",{class:"row font-row",children:[a("span",{class:"font-aa",style:{fontFamily:s(r.name),fontWeight:r.weights[r.weights.length-1]>500?600:400},children:"Aa"}),a("span",{class:"row-text",children:[a("b",{children:r.name}),a("small",{children:[r.role,". ",r.licence==="licensed"?`Paid or private. Use ${r.use} for free.`:r.licence==="free"?"Free on Google Fonts.":"Already on most devices."]})]})]})},r.name))}),a("ol",{class:"scale",children:e.scale.map(r=>a("li",{children:[a("span",{style:{fontFamily:s(r.font),fontSize:`${Math.min(r.size,40)}px`,fontWeight:r.weight,letterSpacing:`${r.spacing}em`,textTransform:r.up?"uppercase":"none"},children:r.sample||"Sample"}),a("small",{children:[r.name,", ",Math.round(r.size),"px, weight ",r.weight,", line ",r.line,r.spacing?`, spacing ${r.spacing}em`:""]})]},r.name))})]}),a(b,{title:"Shape and space",children:[a("dl",{class:"facts-list",children:[a("div",{children:[a("dt",{children:"Content width"}),a("dd",{children:[e.layout.width,"px"]})]}),e.layout.section>0&&a("div",{children:[a("dt",{children:"Around sections"}),a("dd",{children:[e.layout.section,"px"]})]}),e.layout.gap>0&&a("div",{children:[a("dt",{children:"Between items"}),a("dd",{children:[e.layout.gap,"px"]})]}),a("div",{children:[a("dt",{children:"Spacing step"}),a("dd",{children:[e.unit,"px"]})]})]}),e.radii.length>0&&a("div",{class:"corners",children:e.radii.map(r=>a("span",{children:[a("i",{style:{borderTopLeftRadius:`${Math.min(r.px,40)}px`}}),r.px===9999?"Round":`${r.px}px`]},r.name))}),e.shadows.length>0?a("div",{class:"shadows",children:e.shadows.slice(0,4).map(r=>a("span",{children:[a("i",{style:{boxShadow:r.css}}),r.name]},r.css))}):a("p",{class:"soft",children:"No shadows. Surfaces are flat."})]}),e.buttons.length>0&&a(b,{title:"Buttons",children:a("div",{class:"buttons",style:{background:o&&e.buttons.some(r=>{let c=z(r.bg);return c&&c.a>.1&&tt(c,o)>1.05})?e.colours[0].hex:void 0},children:e.buttons.slice(0,4).map((r,c)=>a("span",{title:r.name,style:{background:r.image&&r.image!=="none"?r.image:r.bg,color:r.fg,border:r.border||"none",borderRadius:r.radius,boxShadow:r.shadow,padding:`${Math.min(r.padY,14)}px ${Math.min(r.padX,26)}px`,font:`${r.weight} ${Math.min(r.size,16)}px/1.2 ${s(e.scale.find(l=>l.name==="body")?.font)}`},children:r.text||r.name},c))})}),a(b,{title:"Keep it on style",children:a("ul",{class:"dos",children:[e.rules.yes.map(r=>a("li",{class:"do",children:r},r)),e.rules.no.map(r=>a("li",{class:"dont",children:r},r))]})}),e.tech?.length>0&&a(b,{title:"Built with",children:a("div",{class:"chip-row",children:e.tech.map(r=>a("span",{class:"chip",children:[r.name,r.version?` ${r.version}`:""]},r.name))})})]})}function dr({text:e,children:t}){let[n,i]=S(!1);return a("button",{type:"button",class:"row",title:`Copy ${e}`,onClick:async()=>{await navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1200)},children:[t,n&&a("span",{class:"row-done",role:"status",children:"Copied"})]})}function li({folders:e,value:t,onChange:n,label:i="Folder"}){let[o,s]=S(!1),r=F(null);Dt(()=>{o&&r.current?.focus()},[o]);let c=async()=>{let l=await pt(r.current?.value||"");s(!1),l&&n(l.id)};return o?a("form",{class:"folder-new",onSubmit:l=>{l.preventDefault(),c()},children:[a("input",{ref:r,"aria-label":"New folder name",placeholder:"Folder name",maxLength:60,onKeyDown:l=>{l.key==="Escape"&&(l.stopPropagation(),s(!1))}}),a(B,{small:!0,type:"submit",onClick:c,children:"Add"})]}):a("label",{class:"folder-pick",children:[a(D,{name:"folder"}),a("select",{"aria-label":i,value:t,onChange:l=>{l.currentTarget.value==="+"?(l.currentTarget.value=t,s(!0)):n(l.currentTarget.value)},children:[a("option",{value:"",children:"No folder"}),e.map(l=>a("option",{value:l.id,children:l.name},l.id)),a("option",{value:"+",children:"New folder\u2026"})]})]})}function fi(){let[e,t]=S({items:[],folders:[],ready:!1});return I(()=>{let n=!0,i=async()=>{let[s,r]=await Promise.all([ct(),ut()]);n&&t({items:s,folders:r,ready:!0})};i();let o=lt(i);return()=>{n=!1,o()}},[]),e}var hi=async()=>{let{loadColourNames:e}=await import("./shared-LMOR3JU3.js"),{loadGoogleFonts:t}=await import("./shared-D7N23FJO.js"),n=async s=>(await fetch(chrome.runtime.getURL(`data/${s}`))).json(),[i,o]=await Promise.all([n("colours.json"),n("googlefonts.json")]);e(i),t(o)};export{T as a,fr as b,S as c,I as d,Dt as e,F as f,ge as g,gr as h,a as i,D as j,B as k,ds as l,q as m,b as n,_e as o,fs as p,hs as q,ms as r,De as s,vn as t,Fn as u,sr as v,ir as w,ar as x,Xe as y,Js as z,ti as A,ni as B,li as C,fi as D,hi as E};
