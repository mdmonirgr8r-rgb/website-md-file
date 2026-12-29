import{A as Ye,B as Jo,C as Je,D as Ko,a as No,b as Do,c as se,d as St,e as Ho,f as Wo,g as Ct,h as Mt,i as Tt,j as Uo,k as jt,l as Vo,m as ue,n as Go,o as qo,p as ae,s as Xe,t as T,v as Xo,w as Yo,x as It,y as Pt,z as $e}from"./shared-KHQ3EKWF.js";import{a as q,e as ve,g as zo,j as Bo,l as Ro,m as Oo}from"./shared-7ON67FGY.js";var st,C,on,Ea,he,Zo,nn,sn,Et,Ze,Le,an,Lt,At,Ft,Aa,tt={},ot=[],Fa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,at=Array.isArray;function re(e,t){for(var o in t)e[o]=t[o];return e}function zt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function La(e,t,o){var n,s,a,i={};for(a in t)a=="key"?n=t[a]:a=="ref"?s=t[a]:i[a]=t[a];if(arguments.length>2&&(i.children=arguments.length>3?st.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)i[a]===void 0&&(i[a]=e.defaultProps[a]);return Qe(e,i,n,s,null)}function Qe(e,t,o,n,s){var a={type:e,props:t,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++on,__i:-1,__u:0};return s==null&&C.vnode!=null&&C.vnode(a),a}function P(e){return e.children}function et(e,t){this.props=e,this.context=t}function xe(e,t){if(t==null)return e.__?xe(e.__,e.__i+1):null;for(var o;t<e.__k.length;t++)if((o=e.__k[t])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?xe(e):null}function za(e){if(e.__P&&e.__d){var t=e.__v,o=t.__e,n=[],s=[],a=re({},t);a.__v=t.__v+1,C.vnode&&C.vnode(a),Bt(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[o]:null,n,o??xe(t),!!(32&t.__u),s),a.__v=t.__v,a.__.__k[a.__i]=a,dn(n,a,s),t.__e=t.__=null,a.__e!=o&&rn(a)}}function rn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),rn(e)}function Qo(e){(!e.__d&&(e.__d=!0)&&he.push(e)&&!nt.__r++||Zo!=C.debounceRendering)&&((Zo=C.debounceRendering)||nn)(nt)}function nt(){try{for(var e,t=1;he.length;)he.length>t&&he.sort(sn),e=he.shift(),t=he.length,za(e)}finally{he.length=nt.__r=0}}function ln(e,t,o,n,s,a,i,c,d,l,p){var h,u,m,g,y,w,v=n&&n.__k||ot,f=t.length;for(d=Ba(o,t,v,d,f),h=0;h<f;h++)(m=o.__k[h])!=null&&(u=m.__i!=-1&&v[m.__i]||tt,m.__i=h,w=Bt(e,m,u,s,a,i,c,d,l,p),g=m.__e,m.ref&&u.ref!=m.ref&&(u.ref&&Rt(u.ref,null,m),p.push(m.ref,m.__c||g,m)),y==null&&g!=null&&(y=g),4&m.__u?(d=cn(m,d,e),u.__e&&(u.__e=null)):typeof m.type=="function"&&w!==void 0?d=w:g&&(d=g.nextSibling),m.__u&=-7);return o.__e=y,d}function Ba(e,t,o,n,s){var a,i,c,d,l,p=o.length,h=p,u=0;for(e.__k=new Array(s),a=0;a<s;a++)(i=t[a])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[a]=Qe(null,i,null,null,null):at(i)?i=e.__k[a]=Qe(P,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[a]=Qe(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[a]=i,d=a+u,i.__=e,i.__b=e.__b+1,c=null,(l=i.__i=Ra(i,o,d,h))!=-1&&(h--,(c=o[l])&&(c.__u|=2)),c==null||c.__v==null?(l==-1&&(s>p?u--:s<p&&u++),typeof i.type!="function"&&(i.__u|=4)):l!=d&&(l==d-1?u--:l==d+1?u++:(l>d?u--:u++,i.__u|=4))):e.__k[a]=null;if(h)for(a=0;a<p;a++)(c=o[a])!=null&&(2&c.__u)==0&&(c.__e==n&&(n=xe(c)),hn(c,c));return n}function cn(e,t,o){var n,s;if(typeof e.type=="function"){for(n=e.__k,s=0;n&&s<n.length;s++)n[s]&&(n[s].__=e,t=cn(n[s],t,o));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=xe(e)),t=o.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ra(e,t,o,n){var s,a,i,c=e.key,d=e.type,l=t[o],p=l!=null&&(2&l.__u)==0;if(l===null&&c==null||p&&c==l.key&&d==l.type)return o;if(n>(p?1:0)){for(s=o-1,a=o+1;s>=0||a<t.length;)if((l=t[i=s>=0?s--:a++])!=null&&(2&l.__u)==0&&c==l.key&&d==l.type)return i}return-1}function en(e,t,o){t[0]=="-"?e.setProperty(t,o??""):e[t]=o==null?"":typeof o!="number"||Fa.test(t)?o:o+"px"}function Ke(e,t,o,n,s){var a,i;e:if(t=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)o&&t in o||en(e.style,t,"");if(o)for(t in o)n&&o[t]==n[t]||en(e.style,t,o[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(an,"$1")),i=t.toLowerCase(),t=i in e||t=="onFocusOut"||t=="onFocusIn"?i.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=o,o?n?o[Le]=n[Le]:(o[Le]=Lt,e.addEventListener(t,a?Ft:At,a)):e.removeEventListener(t,a?Ft:At,a);else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&o==1?"":o))}}function tn(e){return function(t){if(this.l){var o=this.l[t.type+e];if(t[Ze]==null)t[Ze]=Lt++;else if(t[Ze]<o[Le])return;return o(C.event?C.event(t):t)}}}function Bt(e,t,o,n,s,a,i,c,d,l){var p,h,u,m,g,y,w,v,f,x,M,b,I,we,F,L,R=t.type;if(t.constructor!==void 0)return null;128&o.__u&&(d=!!(32&o.__u),a=[c=t.__e=o.__e]),(p=C.__b)&&p(t);e:if(typeof R=="function"){h=i.length;try{if(f=t.props,x=R.prototype&&R.prototype.render,M=(p=R.contextType)&&n[p.__c],b=p?M?M.props.value:p.__:n,o.__c?v=(u=t.__c=o.__c).__=u.__E:(x?t.__c=u=new R(f,b):(t.__c=u=new et(f,b),u.constructor=R,u.render=Na),M&&M.sub(u),u.state||(u.state={}),u.__n=n,m=u.__d=!0,u.__h=[],u._sb=[]),x&&u.__s==null&&(u.__s=u.state),x&&R.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=re({},u.__s)),re(u.__s,R.getDerivedStateFromProps(f,u.__s))),g=u.props,y=u.state,u.__v=t,m)x&&R.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),x&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(x&&R.getDerivedStateFromProps==null&&f!==g&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(f,b),t.__v==o.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(f,u.__s,b)===!1){t.__v!=o.__v&&(u.props=f,u.state=u.__s,u.__d=!1),t.__e=o.__e,t.__k=o.__k,t.__k.some(function(ne){ne&&(ne.__=t)}),ot.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&i.push(u),c=xe(o);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(f,u.__s,b),x&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(g,y,w)})}if(u.context=b,u.props=f,u.__P=e,u.__e=!1,I=C.__r,we=0,x)u.state=u.__s,u.__d=!1,I&&I(t),p=u.render(u.props,u.state,u.context),ot.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,I&&I(t),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++we<25);u.state=u.__s,u.getChildContext!=null&&(n=re(re({},n),u.getChildContext())),x&&!m&&u.getSnapshotBeforeUpdate!=null&&(w=u.getSnapshotBeforeUpdate(g,y)),F=p!=null&&p.type===P&&p.key==null?un(p.props.children):p,c=ln(e,at(F)?F:[F],t,o,n,s,a,i,c,d,l),u.base=t.__e,t.__u&=-161,u.__h.length&&i.push(u),v&&(u.__E=u.__=null)}catch(ne){if(i.length=h,t.__v=null,d||a!=null){if(ne.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(L=a.length;L--;)zt(a[L])}else t.__e=o.__e;t.__k==null&&(t.__k=o.__k||[]),ne.then||pn(t),C.__e(ne,t,o)}}else a==null&&t.__v==o.__v?(t.__k=o.__k,t.__e=o.__e):c=t.__e=Oa(o.__e,t,o,n,s,a,i,d,l);return(p=C.diffed)&&p(t),128&t.__u?void 0:c}function pn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(pn))}function dn(e,t,o){for(var n=0;n<o.length;n++)Rt(o[n],o[++n],o[++n]);C.__c&&C.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){C.__e(a,s.__v)}})}function un(e){return typeof e!="object"||e==null||e.__b>0?e:at(e)?e.map(un):e.constructor!==void 0?null:re({},e)}function Oa(e,t,o,n,s,a,i,c,d){var l,p,h,u,m,g,y,w=o.props||tt,v=t.props,f=t.type;if(f=="svg"?s="http://www.w3.org/2000/svg":f=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a!=null){for(l=0;l<a.length;l++)if((m=a[l])&&"setAttribute"in m==!!f&&(f?m.localName==f:m.nodeType==3)){e=m,a[l]=null;break}}if(e==null){if(f==null)return document.createTextNode(v);e=document.createElementNS(s,f,v.is&&v),c&&(C.__m&&C.__m(t,a),c=!1),a=null}if(f==null)w===v||c&&e.data==v||(e.data=v);else{if(a=f=="textarea"&&v.defaultValue!=null?null:a&&st.call(e.childNodes),!c&&a!=null)for(w={},l=0;l<e.attributes.length;l++)w[(m=e.attributes[l]).name]=m.value;for(l in w)m=w[l],l=="dangerouslySetInnerHTML"?h=m:l=="children"||l in v||l=="value"&&"defaultValue"in v||l=="checked"&&"defaultChecked"in v||Ke(e,l,null,m,s);for(l in v)m=v[l],l=="children"?u=m:l=="dangerouslySetInnerHTML"?p=m:l=="value"?g=m:l=="checked"?y=m:c&&typeof m!="function"||w[l]===m||Ke(e,l,m,w[l],s);if(p)c||h&&(p.__html==h.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(h&&(e.innerHTML=""),ln(t.type=="template"?e.content:e,at(u)?u:[u],t,o,n,f=="foreignObject"?"http://www.w3.org/1999/xhtml":s,a,i,a?a[0]:o.__k&&xe(o,0),c,d),a!=null)for(l=a.length;l--;)zt(a[l]);c&&f!="textarea"||(l="value",f=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[l]||f=="progress"&&!g||f=="option"&&g!=w[l])&&Ke(e,l,g,w[l],s),l="checked",y!=null&&y!=e[l]&&Ke(e,l,y,w[l],s))}return e}function Rt(e,t,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&t==null||(e.__u=e(t))}else e.current=t}catch(s){C.__e(s,o)}}function hn(e,t,o){var n,s;if(C.unmount&&C.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||Rt(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){C.__e(a,t)}n.base=n.__P=n.__n=null}if(n=e.__k)for(s=0;s<n.length;s++)n[s]&&hn(n[s],t,o||typeof e.type!="function");o||zt(e.__e),e.__c=e.__=e.__e=void 0}function Na(e,t,o){return this.constructor(e,o)}function Cl(e,t,o){var n,s,a,i;t==document&&(t=document.documentElement),C.__&&C.__(e,t),s=(n=typeof o=="function")?null:o&&o.__k||t.__k,a=[],i=[],Bt(t,e=(!n&&o||t).__k=La(P,null,[e]),s||tt,tt,t.namespaceURI,!n&&o?[o]:s?null:t.firstChild?st.call(t.childNodes):null,a,!n&&o?o:s?s.__e:t.firstChild,n,i),dn(a,e,i),e.props.children=null}st=ot.slice,C={__e:function(e,t,o,n){for(var s,a,i;t=t.__;)if((s=t.__c)&&!s.__)try{if((a=s.constructor)&&a.getDerivedStateFromError!=null&&(s.setState(a.getDerivedStateFromError(e)),i=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(e,n||{}),i=s.__d),i)return s.__E=s}catch(c){e=c}throw e}},on=0,Ea=function(e){return e!=null&&e.constructor===void 0},et.prototype.setState=function(e,t){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=re({},this.state),typeof e=="function"&&(e=e(re({},o),this.props)),e&&re(o,e),e!=null&&this.__v&&(t&&this._sb.push(t),Qo(this))},et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Qo(this))},et.prototype.render=P,he=[],nn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,sn=function(e,t){return e.__v.__b-t.__v.__b},nt.__r=0,Et=Math.random().toString(8),Ze="__d"+Et,Le="__a"+Et,an=/(PointerCapture)$|Capture$/i,Lt=0,At=tn(!1),Ft=tn(!0),Aa=0;var Te,E,Ot,fn,ze=0,bn=[],A=C,mn=A.__b,gn=A.__r,yn=A.diffed,wn=A.__c,vn=A.unmount,$n=A.__;function it(e,t){A.__h&&A.__h(E,e,ze||t),ze=0;var o=E.__H||(E.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function k(e){return ze=1,Da(_n,e)}function Da(e,t,o){var n=it(Te++,2);if(n.t=e,!n.__c&&(n.__=[o?o(t):_n(void 0,t),function(c){var d=n.__N?n.__N[0]:n.__[0],l=n.t(d,c);d!==l&&(n.__N=[l,n.__[1]],n.__c.setState({}))}],n.__c=E,!E.__f)){var s=function(c,d,l){if(!n.__c.__H)return!0;var p=!1,h=n.__c.props!==c;if(n.__c.__H.__.some(function(m){if(m.__N){p=!0;var g=m.__[0];m.__=m.__N,m.__N=void 0,g!==m.__[0]&&(h=!0)}}),a){var u=a.call(this,c,d,l);return p?u||h:u}return!p||h};E.__f=!0;var a=E.shouldComponentUpdate,i=E.componentWillUpdate;E.componentWillUpdate=function(c,d,l){if(this.__e){var p=a;a=void 0,s(c,d,l),a=p}i&&i.call(this,c,d,l)},E.shouldComponentUpdate=s}return n.__N||n.__}function B(e,t){var o=it(Te++,3);!A.__s&&Dt(o.__H,t)&&(o.__=e,o.u=t,E.__H.__h.push(o))}function kn(e,t){var o=it(Te++,4);!A.__s&&Dt(o.__H,t)&&(o.__=e,o.u=t,E.__h.push(o))}function ee(e){return ze=5,K(function(){return{current:e}},[])}function K(e,t){var o=it(Te++,7);return Dt(o.__H,t)&&(o.__=e(),o.__H=t,o.__h=e),o.__}function jl(e,t){return ze=8,K(function(){return e},t)}function Ha(){for(var e;e=bn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(rt),t.__h.some(Nt),t.__h=[]}catch(o){t.__h=[],A.__e(o,e.__v)}}}A.__b=function(e){E=null,mn&&mn(e)},A.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),$n&&$n(e,t)},A.__r=function(e){gn&&gn(e),Te=0;var t=(E=e.__c).__H;t&&(Ot===E?(t.__h=[],E.__h=[],t.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(t.__h.some(rt),t.__h.some(Nt),t.__h=[],Te=0)),Ot=E},A.diffed=function(e){yn&&yn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(bn.push(t)!==1&&fn===A.requestAnimationFrame||((fn=A.requestAnimationFrame)||Wa)(Ha)),t.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),Ot=E=null},A.__c=function(e,t){t.some(function(o){try{o.__h.some(rt),o.__h=o.__h.filter(function(n){return!n.__||Nt(n)})}catch(n){t.some(function(s){s.__h&&(s.__h=[])}),t=[],A.__e(n,o.__v)}}),wn&&wn(e,t)},A.unmount=function(e){vn&&vn(e);var t,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{rt(n)}catch(s){t=s}}),o.__H=void 0,t&&A.__e(t,o.__v))};var xn=typeof requestAnimationFrame=="function";function Wa(e){var t,o=function(){clearTimeout(n),xn&&cancelAnimationFrame(t),setTimeout(e)},n=setTimeout(o,35);xn&&(t=requestAnimationFrame(o))}function rt(e){var t=E,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),E=t}function Nt(e){var t=E;e.__c=e.__(),E=t}function Dt(e,t){return!e||e.length!==t.length||t.some(function(o,n){return o!==e[n]})}function _n(e,t){return typeof t=="function"?t(e):t}var Ua=0;function r(e,t,o,n,s,a){t||(t={});var i,c,d=t;if("ref"in d)for(c in d={},t)c=="ref"?i=t[c]:d[c]=t[c];var l={type:e,props:d,key:o,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Ua,__i:-1,__u:0,__source:s,__self:a};if(typeof e=="function"&&(i=e.defaultProps))for(c in i)d[c]===void 0&&(d[c]=i[c]);return C.vnode&&C.vnode(l),l}var Ht=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"item",dt=e=>{let t=[],o=0,n="";for(let s of e)s==="("&&o++,s===")"&&o--,s===","&&!o?(t.push(n.trim()),n=""):n+=s;return n.trim()&&t.push(n.trim()),t},je=/(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi,Va=e=>dt(e).map(t=>{let o=t.match(je)?.[0]||"#000000",n=(t.replace(je,"").match(/-?[\d.]+(?=px|\s|$)/g)||[]).map(Number);return{x:n[0]||0,y:n[1]||0,blur:n[2]||0,spread:n[3]||0,colour:ut(o),inset:/inset/.test(t)}}),ut=e=>{let t=q(e);if(!t)return e;let o=Math.round(t.a*255).toString(16).padStart(2,"0");return ve({...t,a:1}).slice(0,7)+(t.a<1?o:"")},Ga={ease:[.25,.1,.25,1],linear:[0,0,1,1],"ease-in":[.42,0,1,1],"ease-out":[0,0,.58,1],"ease-in-out":[.42,0,.58,1]},Wt=e=>e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number)||Ga[e];function z(e){let t=[...e.colours.map(l=>({key:l.token,hex:l.hex,name:l.name,role:l.role,share:l.share})),...Ye(e)?[{key:"on-primary",hex:Ye(e),name:"On primary",role:"Text on main buttons",share:0}]:[]].map(l=>{let p=q(l.hex);return{...l,rgb:Ro(p),hsl:Oo(p)}}),o=[];for(let l of e.fonts)o.some(p=>p.key===It(l))||o.push({key:It(l),name:l.name,use:l.use,stack:Yo(l),licence:l.licence,weights:l.weights});let n=l=>o.find(p=>p.name===Pt(e,l)?.name)?.key||o[0]?.key||"body",s=e.scale.map(l=>({key:l.name,px:T(l.size,1),weight:l.weight,line:l.line,spacing:l.spacing||0,font:n(l.font),use:Pt(e,l.font)?.use||l.font})),a=e.buttons[0],i=e.inputs[0],c=[["content",e.layout.width],["section-space",e.layout.section],["gap",e.layout.gap],["card-pad",e.layout.pad],["button-height",a?.h],["button-pad",a?.padX],["field-height",i?.h]].filter(l=>l[1]>0).map(([l,p])=>({key:l,px:T(p,1)})),d=[];for(let l of e.looks){if(l.kind!=="gradient"||!/gradient\(/.test(l.css))continue;let p=l.css.match(/background-image:\s*([\s\S]*?);/)?.[1].replace(/\s*\n\s*/g," ");if(!p||d.some(m=>m.css===p)||d.length>7)continue;let h=Ht(l.name),u=2;for(;d.some(m=>m.key===h);)h=`${Ht(l.name)}-${u++}`;d.push({key:h,css:p,name:l.name})}return{colours:t,fonts:o,type:s,size:c,gradient:d,space:e.spacing.map(l=>({key:String(l),px:l})),radius:e.radii.map(l=>({key:l.name,px:l.px,css:Jo(l)})),border:(e.borders||[]).map(l=>({key:l.name,...l})),shadow:e.shadows.map(l=>({key:l.name,css:l.css,layers:Va(l.css)})),motion:e.motionTokens.map(l=>({key:l.name,ms:l.duration,easing:l.easing})),breakpoints:e.breakpoints||[]}}var Sn=e=>{let t=z(e),o=n=>`${T(n/16,4)}rem`;return[["Colours",t.colours.map(n=>[`color-${n.key}`,n.hex,`${n.name}. ${n.rgb}, ${n.hsl}`])],["Gradients",t.gradient.map(n=>[`gradient-${n.key}`,n.css])],["Fonts",t.fonts.map(n=>[`font-${n.key}`,n.stack,n.licence==="licensed"?`stands in for ${n.name}`:""])],["Type scale",t.type.flatMap(n=>[[`text-${n.key}`,o(n.px),`${n.px}px`],[`leading-${n.key}`,n.line],...n.spacing?[[`tracking-${n.key}`,$e(n.spacing)]]:[],[`weight-${n.key}`,n.weight]])],["Spacing",t.space.map(n=>[`space-${n.key}`,`${n.px}px`])],["Sizes",t.size.map(n=>[`size-${n.key}`,`${n.px}px`])],["Corners",t.radius.map(n=>[`radius-${n.key}`,n.css])],["Borders",t.border.map(n=>[`border-${n.key}`,`${n.px}px ${n.style} ${n.colour}`])],["Shadows",t.shadow.map(n=>[`shadow-${n.key}`,n.css])],["Motion",t.motion.flatMap(n=>[[`duration-${n.key}`,`${n.ms}ms`],[`ease-${n.key}`,n.easing]])]].filter(n=>n[1].length)},fe=e=>`${e.site}: ${e.url}`,ht=e=>String(e).replace(/\*\//g,"* /"),Cn=(e,t="")=>`${t}:root {
${Sn(e).map(([o,n])=>`${t}  /* ${o} */
${n.map(([s,a,i])=>`${t}  --${s}: ${a};${i?` /* ${ht(i)} */`:""}`).join(`
`)}`).join(`

`)}
${t}}
`,ft=e=>`/* ${ht(fe(e))} */
${Cn(e)}`;function Vt(e){let t=[`// ${fe(e)}`],o=[],n=z(e);for(let[s,a]of Sn(e))t.push("",`// ${s}`,...a.map(([i,c,d])=>`$${i}: ${c};${d?` // ${d}`:""}`));for(let[s,a,i]of[["colors",n.colours,"color"],["spacing",n.space,"space"],["radii",n.radius,"radius"],["shadows",n.shadow,"shadow"]])a.length&&o.push("",`$${s}: (`,...a.map(c=>`  "${c.key}": $${i}-${c.key},`),");");return t.push("","// Maps, for loops and lookups",...o.slice(1),"",'// Usage: @include text("body");',"@mixin text($name) {"),n.type.forEach((s,a)=>t.push(`  ${a?"} @else ":""}@if $name == "${s.key}" {`,`    font: $weight-${s.key} #{$text-${s.key}}/#{$leading-${s.key}} $font-${s.font};`,...s.spacing?[`    letter-spacing: $tracking-${s.key};`]:[])),t.push("  }","}",""),t.join(`
`).replace(/\} @else @if/g,"} @else if").replace(/^ {2}\} @else if/gm,"  } @else if")}function Gt(e){let t=z(e),o=s=>`${T(s/16,4)}rem`,n=['@import "tailwindcss";',"",`/* ${ht(fe(e))} */`,"@theme {",...t.colours.map(s=>`  --color-${s.key}: ${s.hex};`),"",...t.fonts.map(s=>`  --font-${s.key}: ${s.stack};`),""];for(let s of t.type)n.push(`  --text-${s.key}: ${o(s.px)};`,`  --text-${s.key}--line-height: ${s.line};`,...s.spacing?[`  --text-${s.key}--letter-spacing: ${$e(s.spacing)};`]:[],`  --text-${s.key}--font-weight: ${s.weight};`);return n.push("",`  --spacing: ${e.unit===5?"5px":"4px"};`,`  --container-page: ${e.layout.width}px;`,"",...t.radius.map(s=>`  --radius-${s.key}: ${s.css};`),"",...t.shadow.map(s=>`  --shadow-${s.key}: ${s.css};`),"",...t.gradient.map(s=>`  --background-image-${s.key}: ${s.css};`),"",...t.motion.map(s=>`  --ease-${s.key}: ${s.easing};`),"}",""),n.push(`/* Try: <button class="bg-primary ${Xo(e,"on-primary")||Ye(e)?"text-on-primary ":""}${e.radii.some(s=>s.name==="full"&&s.on==="buttons")?"rounded-full":"rounded-md"} px-6 py-3">\u2026</button> */`,""),n.join(`
`).replace(/\n{3,}/g,`

`)}function qt(e){let t=z(e),o=a=>`${T(a/16,4)}rem`,n=(a,i)=>Object.fromEntries(a.map(c=>[c.key,i(c)])),s={colors:n(t.colours,a=>a.hex),fontFamily:n(t.fonts,a=>dt(a.stack).map(i=>i.replace(/^'|'$/g,""))),fontSize:n(t.type,a=>[o(a.px),{lineHeight:String(a.line),letterSpacing:$e(a.spacing),fontWeight:String(a.weight)}]),spacing:n(t.space.map(a=>({...a,key:`${a.key}px`})),a=>`${a.px}px`),maxWidth:{page:`${e.layout.width}px`},borderRadius:n(t.radius,a=>a.css),borderWidth:n(t.border,a=>`${a.px}px`),boxShadow:n(t.shadow,a=>a.css),backgroundImage:n(t.gradient,a=>a.css),transitionDuration:n(t.motion,a=>`${a.ms}ms`),transitionTimingFunction:n(t.motion,a=>a.easing)};for(let a of Object.keys(s))Object.keys(s[a]).length||delete s[a];return`// ${fe(e)}
/** @type {import('tailwindcss').Config} */
module.exports = ${ct({content:["./index.html","./src/**/*.{js,jsx,ts,tsx}","./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],theme:{extend:s},plugins:[]})};
`}var ct=(e,t="")=>{if(Array.isArray(e))return`[${e.map(o=>ct(o,t)).join(", ")}]`;if(e&&typeof e=="object"){let o=Object.entries(e);return o.length?`{
${o.map(([n,s])=>`${t}  ${/^[a-z_$][\w$]*$/i.test(n)?n:JSON.stringify(n)}: ${ct(s,`${t}  `)},`).join(`
`)}
${t}}`:"{}"}return JSON.stringify(e)},lt=e=>{let t=q(e)||{r:0,g:0,b:0,a:.1};return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>T(o/255,4)),...t.a<1&&{alpha:T(t.a,3)},hex:e.slice(0,7)}},Z=e=>({value:e,unit:"px"}),Be=e=>JSON.stringify(e,null,2)+`
`;function Xt(e){let t=z(e),o={$description:`${e.site}, read from ${e.url}`},n=(s,a,i,c)=>{i.length&&(o[s]={$type:a,...Object.fromEntries(i.map(d=>[d.key,c(d)]))})};return n("color","color",t.colours,s=>({$value:lt(s.hex),$description:`${s.name}. ${s.role}. ${s.rgb}, ${s.hsl}.`})),n("gradient","gradient",t.gradient.map(s=>({...s,stops:Xa(s.css)})).filter(s=>s.stops.length>1),s=>({$value:s.stops.map(a=>({color:lt(a.colour),position:a.at})),$description:`${s.name}. CSS: ${s.css}`})),n("font","fontFamily",t.fonts,s=>({$value:[s.use,"system-ui","sans-serif"],$description:s.licence==="licensed"?`Stands in for ${s.name}`:s.name})),n("typography","typography",t.type,s=>({$value:{fontFamily:`{font.${s.font}}`,fontSize:Z(s.px),fontWeight:s.weight,lineHeight:s.line,letterSpacing:Z(T(s.spacing*s.px,2))}})),n("space","dimension",t.space,s=>({$value:Z(s.px)})),n("size","dimension",t.size,s=>({$value:Z(s.px)})),n("radius","dimension",t.radius,s=>({$value:Z(s.px)})),n("border","border",t.border,s=>({$value:{color:lt(s.colour),width:Z(s.px),style:s.style}})),n("shadow","shadow",t.shadow,s=>({$value:s.layers.map(a=>({color:qa(a.colour),offsetX:Z(a.x),offsetY:Z(a.y),blur:Z(a.blur),spread:Z(a.spread),...a.inset&&{inset:!0}}))})),n("duration","duration",t.motion,s=>({$value:{value:s.ms,unit:"ms"}})),n("easing","cubicBezier",t.motion.filter(s=>Wt(s.easing)),s=>({$value:Wt(s.easing)})),Be(o)}var qa=e=>{let t=q(e);return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>T(o/255,4)),alpha:T(t.a,3),hex:e.slice(0,7)}};function Xa(e){let t=e.match(/gradient\(([\s\S]*)\)/)?.[1];if(!t)return[];let o=dt(t).map(n=>({colour:n.match(je)?.[0],at:n.replace(je,"").match(/([\d.]+)%/)?.[1]})).filter(n=>n.colour&&q(n.colour));return o.map((n,s)=>({colour:ut(n.colour),at:n.at!=null?T(n.at/100,3):T(s/Math.max(1,o.length-1),3)}))}var Yt=e=>Be({name:e.site,source:e.url,colors:z(e).colours.map(({key:t,name:o,role:n,hex:s,rgb:a,hsl:i,share:c})=>({token:t,name:o,role:n,hex:s,rgb:a,hsl:i,...c>=1&&{shareOfPage:`${T(c)}%`}}))});function Jt(e){let t=z(e),o={},n=(a,i,c)=>{if(!i.length)return;let d=o;for(let l of a)d=d[l]??={};for(let l of i)d[l.key]=c(l)},s=a=>({$type:"dimension",$value:Z(a)});return n(["color"],t.colours,a=>({$type:"color",$value:{...lt(a.hex),alpha:1},$description:`${a.name}. ${a.role}.`})),n(["font","family"],t.fonts,a=>({$type:"fontFamily",$value:a.use})),n(["font","size"],t.type,a=>s(a.px)),n(["font","weight"],t.type,a=>({$type:"number",$value:a.weight})),n(["font","line-height"],t.type,a=>s(T(a.px*a.line,1))),n(["font","letter-spacing"],t.type,a=>s(T(a.px*a.spacing,2))),n(["space"],t.space,a=>s(a.px)),n(["size"],t.size,a=>s(a.px)),n(["radius"],t.radius,a=>s(a.px)),n(["border-width"],t.border,a=>s(a.px)),n(["duration"],t.motion,a=>({$type:"duration",$value:{value:T(a.ms/1e3,3),unit:"s"}})),Be(o)}function Kt(e){let t=z(e),o={},n=(s,a,i,c,d)=>{i.length&&(o[s]=Object.fromEntries(i.map(l=>[l.key,{value:c(l),type:a,...d&&{description:d(l)}}])))};return n("color","color",t.colours,s=>s.hex,s=>`${s.name}. ${s.role}.`),n("gradient","color",t.gradient.filter(s=>/^linear-gradient/.test(s.css)&&dt(s.css).length===1),s=>s.css.replace(je,ut)),n("fontFamilies","fontFamilies",t.fonts,s=>s.use),n("fontSizes","fontSizes",t.type,s=>String(s.px)),n("fontWeights","fontWeights",t.type,s=>String(s.weight)),n("lineHeights","lineHeights",t.type,s=>`${T(s.line*100,1)}%`),n("letterSpacing","letterSpacing",t.type,s=>`${T(s.spacing*100,2)}%`),n("typography","typography",t.type,s=>({fontFamily:`{fontFamilies.${s.font}}`,fontWeight:`{fontWeights.${s.key}}`,fontSize:`{fontSizes.${s.key}}`,lineHeight:`{lineHeights.${s.key}}`,letterSpacing:`{letterSpacing.${s.key}}`})),n("spacing","spacing",t.space,s=>String(s.px)),n("sizing","sizing",t.size,s=>String(s.px)),n("borderRadius","borderRadius",t.radius,s=>String(s.px)),n("borderWidth","borderWidth",t.border,s=>String(s.px)),n("border","border",t.border,s=>({color:s.colour,width:String(s.px),style:s.style==="dashed"?"dashed":"solid"})),n("boxShadow","boxShadow",t.shadow,s=>s.layers.map(a=>({x:String(a.x),y:String(a.y),blur:String(a.blur),spread:String(a.spread),color:a.colour,type:a.inset?"innerShadow":"dropShadow"}))),Be(o)}function mt(e){let t=z(e),o=y=>{let w=q(y);if(!w)return y;if(w.a<.01)return"transparent";let v=w.a===1&&t.colours.find(f=>f.hex===ve(w));return v?`var(--color-${v.key})`:ut(y)},n=y=>y?y.replace(je,o):"",s=y=>{let w=/%/.test(y)?9999:parseFloat(y)||0,v=t.radius.find(f=>w>200?f.px===9999:Math.abs(f.px-w)<.6);return v?`var(--radius-${v.key})`:`${w>200?9999:T(w,1)}px`},a=y=>{let w=t.shadow.find(v=>v.css===y);return w?`var(--shadow-${w.key})`:y},i=t.motion[0],c=i?`var(--duration-${i.key}) var(--ease-${i.key})`:"160ms ease",d=t.type.find(y=>y.key==="body")?.font||t.fonts[0]?.key||"body",l=y=>[`font: var(--weight-${y.key}) var(--text-${y.key})/var(--leading-${y.key}) var(--font-${y.font})`,...y.spacing?[`letter-spacing: var(--tracking-${y.key})`]:[]],p=[],h=t.colours.find(y=>y.key==="text")?"text":"primary";p.push(["Page","body",["margin: 0","background: var(--color-background)",`color: var(--color-${h})`,...t.type.find(y=>y.key==="body")?l(t.type.find(y=>y.key==="body")):[]]]),p.push(["",".container",["width: min(100% - 40px, var(--size-content))","margin-inline: auto"]]),e.layout.section&&p.push(["",".section",["padding-block: clamp(48px, 8vw, var(--size-section-space))"]]);for(let y of t.type)y.key!=="body"&&p.push([p.some(w=>w[0]==="Text styles")?"":"Text styles",`.${y.key}`,["margin: 0",...l(y),...y.px>=40?[`font-size: clamp(${T(Math.max(32,y.px*.55)/16,3)}rem, ${T(y.px/1280*100,1)}vw, var(--text-${y.key}))`]:[]]]);let u=new Set;e.buttons.slice(0,4).forEach((y,w)=>{let v=w?Ht(y.name).replace(/-?button-?/,"")||"alt":"";for(;v&&u.has(v);)v+="-2";u.add(v);let f=w?`.btn-${v}`:".btn";p.push([w?"":"Buttons",f,[...w?[]:["display: inline-flex","align-items: center","justify-content: center","gap: 8px","cursor: pointer","text-decoration: none",`transition: background-color ${c}, color ${c}, border-color ${c}, transform ${c}, opacity ${c}`],`min-height: ${y.h}px`,`padding: ${y.padY}px ${y.padX}px`,`border: ${n(y.border)||"0"}`,`border-radius: ${s(y.radius)}`,`background: ${y.image&&y.image!=="none"?y.image:o(y.bg)}`,`color: ${o(y.fg)}`,`font: ${y.weight} ${T(y.size,1)}px/1.2 var(--font-${d})`,...y.shadow&&y.shadow!=="none"?[`box-shadow: ${a(y.shadow)}`]:[]],w?`btn btn-${v}`:"btn",y.text||y.name])}),e.buttons.length&&p.push(["",".btn:hover",["opacity: .88"]],["",".btn:focus-visible",["outline: 2px solid currentColor","outline-offset: 3px"]]);let m=e.cards[0];m&&p.push(["Card",".card",[`background: ${o(m.bg)}`,`border: ${n(m.border)||"0"}`,`border-radius: ${s(m.radius)}`,`padding: ${m.pad||24}px`,...m.shadow!=="none"?[`box-shadow: ${a(m.shadow)}`]:[]]]);let g=e.inputs[0];return g&&p.push(["Text field",".field",["width: 100%","box-sizing: border-box",`min-height: ${g.h}px`,`padding: 0 ${g.padX||12}px`,`background: ${o(g.bg)}`,`color: ${o(g.fg)}`,`border: ${n(g.border)||"0"}`,`border-radius: ${s(g.radius)}`,`font: 400 ${T(g.size||16,1)}px/1.4 var(--font-${d})`]],["",".field:focus-visible",["outline: 2px solid var(--color-primary)","outline-offset: 2px"]]),p}var Mn=(e,t=o=>o)=>e.map(([o,n,s])=>`${o?`/* ${o} */
`:""}${t(n)} {
${s.map(a=>`  ${a};`).join(`
`)}
}`).join(`

`)+`
`,Zt=e=>`/* ${ht(fe(e))}
   Needs variables.css on the same page. */

${Mn(mt(e))}`,be=e=>`${ft(e)}
${Mn(mt(e))}`,N=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ut=e=>{let t=z(e).fonts.filter(o=>o.licence!=="system");return t.length?`https://fonts.googleapis.com/css2?${[...new Map(t.map(o=>[o.use,o])).values()].map(o=>`family=${o.use.replace(/ /g,"+")}`).join("&")}&display=swap`:""},pt=(e,t="")=>{let o=Ut(e);return o?`<link rel="stylesheet" href="${N(o)}"${t}>
`:""},Tn=(e,t,o="class")=>mt(e).filter(n=>n[3]).map(n=>`${t}<button type="button" ${o}="${n[3]}">${N(Ya(n[3]))}</button>`).join(`
`),Ya=e=>e==="btn"?"Main action":"Second action",jn=e=>e.scale.find(t=>t.name!=="body"&&t.size>20)?.name||"body";function Qt(e){let t=z(e),o=(a,i)=>i?`<section>
<h2>${a}</h2>
${i}
</section>
`:"",n=(a,i)=>i.length?`<div class="${a}">
${i.join(`
`)}
</div>`:"",s=(a,i)=>i.length?`<table><thead><tr>${a.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>
${i.map(c=>`<tr>${c.map(d=>`<td>${d}</td>`).join("")}</tr>`).join(`
`)}
</tbody></table>`:"";return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${N(e.site)} style guide</title>
${pt(e)}<style>
${be(e).replace(/<\/style/gi,"<\\/style")}
/* The guide itself */
body.guide { background: #fff; color: #171717; font: 400 14px/1.55 system-ui, sans-serif; padding: 48px clamp(20px, 5vw, 72px); }
.guide > header, .guide section { max-width: 1080px; margin: 0 auto 56px; }
.guide h1 { font: 600 40px/1.1 system-ui, sans-serif; letter-spacing: -.02em; margin: 0 0 12px; }
.guide h2 { font: 600 18px/1.3 system-ui, sans-serif; margin: 0 0 16px; padding-top: 16px; border-top: 1px solid #ddd; }
.guide header p { max-width: 68ch; margin: 0 0 8px; }
.guide small, .guide td, .guide th { font-size: 13px; }
.guide small { color: #666; display: block; }
.g-colours { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
.g-colours i { display: block; height: 88px; border-radius: 6px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); margin-bottom: 8px; }
.g-shapes { display: flex; flex-wrap: wrap; gap: 28px; align-items: end; }
.g-shapes i { display: block; background: #e9e9e9; margin-bottom: 8px; }
.guide table { width: 100%; border-collapse: collapse; }
.guide th { text-align: left; font-weight: 500; color: #666; }
.guide th, .guide td { padding: 8px 12px 8px 0; border-bottom: 1px solid #eee; vertical-align: baseline; }
.g-stage { background: var(--color-background); color: var(--color-${t.colours.some(a=>a.key==="text")?"text":"primary"}); border: 1px solid #e3e3e3; border-radius: 8px; padding: 32px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; overflow: hidden; }
</style>
</head>
<body class="guide">
<header>
<h1>${N(e.site)}</h1>
<p>${N(e.summary)}</p>
<small>Read from <a href="${N(e.url)}">${N(e.url)}</a></small>
</header>
${o("Colours",n("g-colours",t.colours.map(a=>`<div><i style="background:${a.hex}"></i><b>${N(a.name)}</b><small>${N(a.role)}</small><small>${a.hex}</small><small>${a.rgb}</small><small>${a.hsl}</small><small>--color-${a.key}</small></div>`)))}${o("Gradients",n("g-colours",t.gradient.map(a=>`<div><i style="background:${N(a.css)}"></i><b>${N(a.name)}</b><small>--gradient-${a.key}</small></div>`)))}${o("Type",`${n("g-stage",t.type.map(a=>`<div style="flex:1 0 100%;font:${a.weight} ${Math.min(a.px,72)}px/${a.line} var(--font-${a.font});letter-spacing:${$e(a.spacing)}">${N(a.key)}</div>`))}
${s(["Name","Font","Size","Weight","Line height","Letter spacing"],t.type.map(a=>[a.key,N(a.use),`${a.px}px`,a.weight,a.line,$e(a.spacing)]))}`)}${o("Spacing and sizes",`${n("g-shapes",t.space.map(a=>`<div><i style="width:${a.px}px;height:${a.px}px"></i><small>${a.px}</small></div>`))}
${s(["Size","Value"],t.size.map(a=>[a.key,`${a.px}px`]))}`)}${o("Corners",n("g-shapes",t.radius.map(a=>`<div><i style="width:88px;height:64px;border-radius:${a.css}"></i><small>${a.key}, ${a.px===9999?"round":a.css}</small></div>`)))}${o("Borders",s(["Name","Value"],t.border.map(a=>[a.key,`${a.px}px ${a.style} ${a.colour}`])))}${o("Shadows",n("g-shapes",t.shadow.map(a=>`<div><i style="width:120px;height:72px;background:#fff;border-radius:8px;box-shadow:${N(a.css)}"></i><small>${a.key}</small></div>`)))}${o("Components",`<div class="g-stage">
${Tn(e,"")}
${e.cards[0]?`<div class="card">Card</div>
`:""}${e.inputs[0]?`<input class="field" placeholder="Text field" aria-label="Text field" style="max-width:280px">
`:""}</div>`)}${o("Motion",s(["Name","Time","Curve"],t.motion.map(a=>[a.key,`${a.ms}ms`,`<code>${N(a.easing)}</code>`])))}${o("Rules",`<ul>
${[...e.rules.yes,...e.rules.no].map(a=>`<li>${N(a)}</li>`).join(`
`)}
</ul>`)}</body>
</html>
`}var In=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),Pn=e=>{let t=z(e),o=(n,s)=>Object.fromEntries(n.map(a=>[a.key,s(a)]));return ct({color:o(t.colours,n=>n.hex),font:o(t.fonts,n=>n.stack),text:o(t.type,n=>({fontFamily:t.fonts.find(s=>s.key===n.font)?.stack,fontSize:`${n.px}px`,fontWeight:n.weight,lineHeight:n.line,letterSpacing:$e(n.spacing)})),space:o(t.space,n=>n.px),radius:o(t.radius,n=>n.px),shadow:o(t.shadow,n=>n.css),motion:o(t.motion,n=>({duration:n.ms,easing:n.easing}))})},Ja=e=>mt(e).filter(t=>t[3]).map(t=>t[3].split("btn-")[1]).filter(Boolean),eo=e=>`// ${fe(e)}
export const tokens = ${Pn(e)};

const css = \`
${In(be(e))}\`;

// Put <Theme> once, around your app.
export function Theme({ children }) {
  return (
    <>
${Ut(e)?`      <link rel="stylesheet" href="${Ut(e)}" />
`:""}      <style>{css}</style>
      {children}
    </>
  );
}

${e.buttons.length?`// kind: ${["main",...Ja(e)].map(t=>`"${t}"`).join(", ")}
export function Button({ kind = "main", className = "", ...props }) {
  return <button type="button" className={\`btn \${kind === "main" ? "" : \`btn-\${kind}\`} \${className}\`} {...props} />;
}

`:""}${e.cards.length?`export function Card({ className = "", ...props }) {
  return <div className={\`card \${className}\`} {...props} />;
}

`:""}${e.inputs.length?`export function Field({ className = "", ...props }) {
  return <input className={\`field \${className}\`} {...props} />;
}

`:""}// name: ${z(e).type.map(t=>`"${t.key}"`).join(", ")}
export function Text({ as: Tag = "p", name = "body", className = "", ...props }) {
  return <Tag className={\`\${name} \${className}\`} {...props} />;
}
`,Ka=e=>({list:[...new Map(z(e).fonts.filter(o=>o.licence!=="system").map(o=>[o.use,o])).values()],id:o=>o.replace(/ /g,"_"),v:o=>`font${o.key.replace(/^./,n=>n.toUpperCase())}`});function Za(e){let t=Ka(e),o=z(e),n=be(e);for(let a of o.fonts){let i=t.list.find(c=>c.use===a.use);i&&(n=n.replace(new RegExp(`(--font-${a.key}: )'[^']+'`),`$1var(--next-${i.key})`))}let s=a=>[...new Set(a.weights.map(i=>Math.min(900,Math.max(100,Math.round(i/100)*100))))].map(i=>`"${i}"`).join(", ");return[{name:"app/globals.css",text:n},...t.list.length?[{name:"app/fonts.js",text:`import { ${t.list.map(a=>t.id(a.use)).join(", ")} } from "next/font/google";

${t.list.map(a=>`export const ${t.v(a)} = ${t.id(a.use)}({ subsets: ["latin"], weight: [${s(a)}], variable: "--next-${a.key}" });`).join(`
`)}
`}]:[],{name:"app/layout.jsx",text:`import "./globals.css";
${t.list.length?`import { ${t.list.map(t.v).join(", ")} } from "./fonts";
`:""}
export const metadata = { title: "Your site" };

export default function RootLayout({ children }) {
  return (
    <html lang="en"${t.list.length?` className={\`${t.list.map(a=>`\${${t.v(a)}.variable}`).join(" ")}\`}`:""}>
      <body>{children}</body>
    </html>
  );
}
`},{name:"app/page.jsx",text:`export default function Page() {
  return (
    <main className="container section">
      <h1 className="${jn(e)}">Your headline</h1>
      <p>One sentence about what you do.</p>
${e.buttons.length?`      <button type="button" className="btn">Main action</button>
`:""}    </main>
  );
}
`}]}function Qa(e){let t=z(e).motion.at(-1);return[{name:"index.html",text:`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your site</title>
${pt(e)}<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="container section">
  <h1 class="${jn(e)}" data-reveal>Your headline</h1>
  <p data-reveal>One sentence about what you do.</p>
${e.buttons.length?`  <p data-reveal>
${Tn(e,"    ")}
  </p>
`:""}${e.cards.length?`  <div class="card" data-reveal>A card</div>
`:""}</main>
<script src="script.js" defer><\/script>
</body>
</html>
`},{name:"style.css",text:be(e)},{name:"script.js",text:`// Fades in every element marked data-reveal, once, when it enters the screen.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.style.opacity = "";
    target.animate(
      [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
      { duration: ${t?.ms||500}, easing: ${JSON.stringify(t&&Wt(t.easing)?t.easing:"ease-out")} }
    );
  }), { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => { el.style.opacity = 0; seen.observe(el); });
}
`}]}function er(e){return`import { useEffect } from "react"

// ${fe(e)}
export const tokens = ${Pn(e)}

const css = \`
${In(Cn(e))}\`

/**
 * Adds the variables to the page it sits on. It draws nothing itself.
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function StyleTokens() {
    useEffect(() => {
        const style = document.createElement("style")
        style.textContent = css
        document.head.append(style)
        return () => style.remove()
    }, [])
    return <div style={{ width: 1, height: 1 }} />
}
`}function tr(e){let t=z(e),o=n=>n.replace(/-/g," ").replace(/^./,s=>s.toUpperCase());return Be({$schema:"https://schemas.wp.org/trunk/theme.json",version:3,settings:{color:{palette:t.colours.map(n=>({slug:n.key,name:n.name,color:n.hex})),...t.gradient.length&&{gradients:t.gradient.map(n=>({slug:n.key,name:n.name,gradient:n.css}))}},layout:{contentSize:`${Math.min(e.layout.width,760)}px`,wideSize:`${e.layout.width}px`},typography:{fluid:!0,fontFamilies:t.fonts.map(n=>({slug:n.key,name:n.use,fontFamily:n.stack})),fontSizes:t.type.map(n=>({slug:n.key,name:o(n.key),size:`${T(n.px/16,4)}rem`}))},spacing:{spacingSizes:t.space.map(n=>({slug:n.key,name:`${n.px}px`,size:`${n.px}px`}))},...t.shadow.length&&{shadow:{presets:t.shadow.map(n=>({slug:n.key,name:o(n.key),shadow:n.css}))}},custom:{radius:Object.fromEntries(t.radius.map(n=>[n.key,n.css]))}},styles:{color:{background:"var(--wp--preset--color--background)",text:`var(--wp--preset--color--${t.colours.some(n=>n.key==="text")?"text":"primary"})`},typography:{fontFamily:`var(--wp--preset--font-family--${t.type.find(n=>n.key==="body")?.font||t.fonts[0]?.key})`,...t.type.some(n=>n.key==="body")&&{fontSize:"var(--wp--preset--font-size--body)",lineHeight:String(t.type.find(n=>n.key==="body").line)}}}})}var O=(e,t)=>(o,n)=>[{name:e,text:t(o,n)}],En=[["read","Read and share"],["code","Code"],["design","Figma"],["build","Site builders"]],Ie=[{group:"read",id:"design",label:"DESIGN.md",files:O("DESIGN.md",Je),steps:["Put it in the root of your project.","Tell Claude, Cursor or any AI builder to follow DESIGN.md."]},{group:"read",id:"prompt",label:"AI prompt",files:O("style-prompt.txt",Ko),steps:["Paste it into your AI tool and describe your page on the last line."]},{group:"read",id:"guide",label:"Style guide",files:O("style-guide.html",Qt),steps:["Open the file in any browser. Print it to PDF to share it."]},{group:"read",id:"palette",label:"Palette",files:O("palette.json",Yt),steps:["Every colour with its name, role, HEX, RGB and HSL value."]},{group:"code",id:"css",label:"CSS variables",files:O("variables.css",ft),steps:["Load it before your own CSS. Use a value like this: color: var(--color-primary)."]},{group:"code",id:"scss",label:"SCSS",files:O("_variables.scss",Vt),steps:['Put it with your Sass files and add: @use "variables" as *;','Set text with @include text("body");']},{group:"code",id:"components",label:"Components",files:O("components.css",Zt),steps:["Load variables.css first, then this file.","Use the classes: btn, card, field, container and one class per text style."]},{group:"code",id:"tailwind",label:"Tailwind v4",files:O("theme.css",Gt),steps:["Use it as your main CSS file. The classes follow: bg-primary, text-display, rounded-md."]},{group:"code",id:"tailwind3",label:"Tailwind v3",files:O("tailwind.config.js",qt),steps:["Replace the config in your project root, or copy the extend part into yours."]},{group:"code",id:"json",label:"JSON tokens",files:O("design-tokens.json",Xt),steps:["The W3C design token format. Style Dictionary and most token tools read it."]},{group:"code",id:"react",label:"React",files:O("theme.jsx",eo),steps:["Save it in your project and wrap your app in <Theme>.",'Then use <Button>, <Card>, <Field> and <Text name="display">.']},{group:"code",id:"next",label:"Next.js",files:Za,steps:["Unzip it into your project. It fills app/globals.css, app/fonts.js, app/layout.jsx and app/page.jsx.","If you already have a layout, copy only the two import lines and the className."],notes:["If Next.js says a font has no such weight, delete that weight in app/fonts.js."]},{group:"code",id:"html",label:"HTML, CSS, JS",files:Qa,steps:["Unzip and open index.html. It is a small starter page in this style."]},{group:"design",id:"figma",label:"Figma variables",files:O("figma-variables.json",Jt),steps:["In Figma, open the Variables view and create a new collection.","Drag this file in. Colours, sizes, font names, weights, spacing and corners become variables. No plugin needed.","To update it later, right-click the mode and choose Import mode."],notes:["Figma cannot import text styles, shadows or gradients this way. Use the Tokens Studio file for those."]},{group:"design",id:"studio",label:"Tokens Studio",files:O("tokens-studio.json",Kt),steps:["Install the free plugin Tokens Studio for Figma and open it.","Select a token set, switch to the JSON view at the top right, paste this and save at the bottom.","Choose Export to Figma in the plugin to turn the tokens into variables, text styles and effect styles."],notes:["This uses the plugin\u2019s default \u201Clegacy\u201D token format. If yours is set to W3C DTCG, switch it under Settings first."]},{group:"build",id:"webflow",label:"Webflow",files:e=>[{name:"webflow-head-code.html",text:`${pt(e)}<style>
${be(e)}</style>
`}],steps:["Open Site settings, then Custom code, and paste this into the Head code box. Save and publish.","In the Designer, give elements the classes btn, card, field, container or a text style name such as display.","To get native Webflow variables, create them in the Variables panel, or paste variables.css into the third-party app Variable Importer."],notes:["Webflow has no built-in file import for variables. Custom code needs a paid Site plan or Workspace and shows on the published site, not on the canvas."]},{group:"build",id:"framer",label:"Framer",files:O("StyleTokens.tsx",er),steps:["Open Assets, then Code, create a new component and replace its content with this file.","Drop StyleTokens once on each page, or in a layout template. Your code can now use var(--color-primary).","For the visual editor, add the colours and text styles by hand under Assets, Styles. The values are in style-guide.html."],notes:["Framer has no file import for colour or text styles, so the last step is manual."]},{group:"build",id:"wordpress",label:"WordPress",files:O("theme.json",tr),steps:["For a block theme: put this in the root folder of your child theme. The colours, fonts and sizes appear in the Site Editor.","For a classic theme: open Appearance, Customize, Additional CSS and paste the CSS variables format instead."],notes:["Needs WordPress 6.6 or newer. If your theme already has a theme.json, merge the settings part."]},{group:"build",id:"shopify",label:"Shopify",files:e=>[{name:"design-tokens.liquid",text:`{% comment %} ${fe(e).replace(/%\}/g,"")} {% endcomment %}
${pt(e)}<style>
${be(e)}</style>
`}],steps:["Duplicate the theme. Choose Edit code and add this as snippets/design-tokens.liquid.",'In layout/theme.liquid, add {% render "design-tokens" %} just before </head>.',"Use the classes and variables in your sections."]},{group:"build",id:"wix",label:"Wix",files:O("global.css",be),steps:["In Wix Studio, turn on code, open global.css and paste this in.","Give elements a custom class such as btn or card in the Inspector.","In the classic Wix editor, custom CSS is not available. Open Site Design and type in the HEX values from the palette."]}].map(e=>({notes:[],...e})),An=(e,t,o)=>Ie.find(n=>n.id===t).files(e,o);function to(e,t){if(typeof t!="string")return t?.size===0||t?.byteLength===0?`${e} is empty.`:"";if(!t.trim())return`${e} is empty.`;if(/\.json$/.test(e)){try{JSON.parse(t)}catch{return`${e} is not valid JSON.`}return""}if(/\.(css|scss)$/.test(e)){let o=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)/g,"");if(o.split("{").length!==o.split("}").length)return`${e} has a missing bracket.`;if(/:\s*(undefined|NaN|null|\[object)/.test(o))return`${e} has a value that could not be read.`}return""}var or=Uint32Array.from({length:256},(e,t)=>{for(let o=0;o<8;o++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),nr=e=>{let t=-1;for(let o=0;o<e.length;o++)t=or[(t^e[o])&255]^t>>>8;return~t>>>0},sr=async e=>typeof e=="string"?new TextEncoder().encode(e):e instanceof Uint8Array?e:new Uint8Array(await e.arrayBuffer());async function ar(e){let t=new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}async function Fn(e,t=new Date){let o=[],n=[],s=new Set,a=0,i=0,c=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,d=t.getFullYear()-1980<<9|t.getMonth()+1<<5|t.getDate();for(let p of e){let h=p.name.replace(/^\/+/,"").replace(/\.\.(\/|$)/g,""),u=2,[,m,g]=h.match(/^(.*?)(\.[^./]*)?$/);for(;s.has(h.toLowerCase());)h=`${m}-${u++}${g||""}`;s.add(h.toLowerCase());let y=new TextEncoder().encode(h),w=await sr(p.text),v=/\.(png|jpe?g|webp|gif|woff2?|zip|mp4)$/i.test(h)?w:await ar(w),f=v.length<w.length,x=f?v:w,M=new DataView(new ArrayBuffer(26));[[0,20],[2,2048],[4,f?8:0],[6,c],[8,d],[22,y.length],[24,0]].forEach(([L,R])=>M.setUint16(L,R,!0)),[[10,nr(w)],[14,x.length],[18,w.length]].forEach(([L,R])=>M.setUint32(L,R,!0));let b=(L,R)=>{let ne=new DataView(new ArrayBuffer(4+R));return ne.setUint32(0,L,!0),ne},I=b(67324752,0),we=b(33639248,2),F=new DataView(new ArrayBuffer(14));we.setUint16(4,20,!0),F.setUint32(10,a,!0),o.push(I,M,y,x),n.push(we,M,F,y),a+=30+y.length+x.length,i+=46+y.length}let l=new DataView(new ArrayBuffer(22));return l.setUint32(0,101010256,!0),l.setUint16(8,s.size,!0),l.setUint16(10,s.size,!0),l.setUint32(12,i,!0),l.setUint32(16,a,!0),new Blob([...o,...n,l],{type:"application/zip"})}var Ln=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var zn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Bn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Rn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var On=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Nn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Dn=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle-help"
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
  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
  <path d="M12 17h.01" />
</svg>
`;var Hn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Wn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Un=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Vn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Gn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var qn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Xn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Yn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Jn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Kn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Zn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Qn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var es=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ts=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var os=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ns=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-pause"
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
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>
`;var ss=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-repeat"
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
  <path d="m17 2 4 4-4 4" />
  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
  <path d="m7 22-4-4 4-4" />
  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
</svg>
`;var as=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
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
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`;var rs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-square-mouse-pointer"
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
  <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
  <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
</svg>
`;var is=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-panels-top-bottom"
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
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M21 9H3" />
  <path d="M21 15H3" />
</svg>
`;var ls=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-panels-top-left"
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
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M9 21V9" />
</svg>
`;var cs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-camera"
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
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`;var ps=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ds=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-folder-archive"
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
  <circle cx="15" cy="19" r="2" />
  <path d="M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" />
  <path d="M15 11v-1" />
  <path d="M15 17v-2" />
</svg>
`;var us=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-corner-left-up"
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
  <path d="M14 9 9 4 4 9" />
  <path d="M20 20h-7a4 4 0 0 1-4-4V4" />
</svg>
`;var hs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-corner-right-down"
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
  <path d="m10 15 5 5 5-5" />
  <path d="M4 4h7a4 4 0 0 1 4 4v12" />
</svg>
`;var fs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-square-dashed"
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
  <path d="M5 3a2 2 0 0 0-2 2" />
  <path d="M19 3a2 2 0 0 1 2 2" />
  <path d="M21 19a2 2 0 0 1-2 2" />
  <path d="M5 21a2 2 0 0 1-2-2" />
  <path d="M9 3h1" />
  <path d="M9 21h1" />
  <path d="M14 3h1" />
  <path d="M14 21h1" />
  <path d="M3 9v1" />
  <path d="M21 9v1" />
  <path d="M3 14v1" />
  <path d="M21 14v1" />
</svg>
`;var ms=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-globe"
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
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>
`;var gs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-palette"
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
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`;var ys=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-component"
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
  <path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
  <path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
  <path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
  <path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
</svg>
`;var ws=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-wand-sparkles"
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
  <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
  <path d="m14 7 3 3" />
  <path d="M5 6v4" />
  <path d="M19 14v4" />
  <path d="M10 2v2" />
  <path d="M7 8H3" />
  <path d="M21 16h-4" />
  <path d="M11 3H9" />
</svg>
`;var vs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-clapperboard"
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
  <path d="m12.296 3.464 3.02 3.956" />
  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  <path d="m6.18 5.276 3.1 3.899" />
</svg>
`;var $s=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-layers"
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
  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
</svg>
`;var xs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-square"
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
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>
`;var bs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-info"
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
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`;var ks=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-mouse-pointer-2"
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
  <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
</svg>
`;var _s=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-mouse"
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
  <rect x="5" y="2" width="14" height="20" rx="7" />
  <path d="M12 6v4" />
</svg>
`;var Ss=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eye"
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
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`;var Cs=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-loader"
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
  <path d="M12 2v4" />
  <path d="m16.2 7.8 2.9-2.9" />
  <path d="M18 12h4" />
  <path d="m16.2 16.2 2.9 2.9" />
  <path d="M12 18v4" />
  <path d="m4.9 19.1 2.9-2.9" />
  <path d="M2 12h4" />
  <path d="m4.9 4.9 2.9 2.9" />
</svg>
`;var Ms=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-type"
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
  <path d="M12 4v16" />
  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
  <path d="M9 20h6" />
</svg>
`;var Ts=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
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
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`;var js=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-code-xml"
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
  <path d="m18 16 4-4-4-4" />
  <path d="m6 8-4 4 4 4" />
  <path d="m14.5 4-5 16" />
</svg>
`;var Is=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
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
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`;var oi={back:Ln,bookmark:zn,check:Bn,chevron:Rn,record:On,copy:Nn,help:Dn,download:Hn,external:Wn,folderPlus:Un,folder:Vn,library:Gn,locate:qn,monitor:Xn,pencil:Yn,play:Jn,rotate:Kn,search:Zn,phone:Qn,trash:es,upload:ts,x:os,pause:ns,repeat:ss,undo:as,select:rs,section:is,page:ls,camera:cs,spot:ps,archive:ds,up:us,down:hs,container:fs,globe:ms,palette:gs,component:ys,motion:ws,film:vs,layers:$s,stop:xs,info:bs,mouse:ks,scroll:_s,eye:Ss,loader:Cs,type:Ms,sparkles:Ts,code:js,arrowRight:Is},ni=Object.fromEntries(Object.entries(oi).map(([e,t])=>[e,t.slice(t.indexOf("<svg")).replace(/class="[^"]*"/,"")])),D=({name:e,size:t=16})=>r("span",{class:"icon",style:{"--size":`${t}px`},"aria-hidden":"true",dangerouslySetInnerHTML:{__html:ni[e]}}),j=({icon:e,primary:t,quiet:o,small:n,children:s,class:a="",...i})=>r("button",{type:"button",class:`btn${t?" btn-main":""}${o?" btn-quiet":""}${n?" btn-small":""} ${a}`,...i,children:[e&&r(D,{name:e,size:n?14:16}),s&&r("span",{children:s})]}),Ap=({icon:e,label:t,...o})=>r("button",{type:"button",class:"btn-icon","aria-label":t,"data-tip":t,...o,children:r(D,{name:e})});function W({items:e,value:t,onChange:o,label:n,wrap:s}){let a=ee(null);return r("div",{class:s?"chips":"tabs",role:"tablist","aria-label":n,ref:a,onKeyDown:c=>{let d={ArrowRight:1,ArrowLeft:-1}[c.key];if(!d)return;c.preventDefault();let l=e.findIndex(h=>h[0]===t),p=e[(l+d+e.length)%e.length];o(p[0]),requestAnimationFrame(()=>a.current?.querySelector("[aria-selected=true]")?.focus())},children:e.map(([c,d,l])=>r("button",{type:"button",role:"tab","aria-selected":c===t,tabIndex:c===t?0:-1,onClick:()=>o(c),children:[d,l>0&&r("em",{children:l})]},c))})}var _=({title:e,aside:t,children:o,flush:n})=>r("section",{class:"tray",children:[r("header",{children:[r("h2",{children:e}),t&&r("div",{class:"aside",children:t})]}),r("div",{class:`well${n?" well-flush":""}`,children:o})]});async function si(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.append(t),t.select();let o=document.execCommand("copy");return t.remove(),o}}function Q({text:e,children:t="Copy",primary:o,small:n,onCopied:s,...a}){let[i,c]=k(!1),d=ee();return B(()=>()=>clearTimeout(d.current),[]),r(j,{icon:i?"check":"copy",primary:o,small:n,...a,onClick:async()=>{let l=typeof e=="function"?await e():e;l&&await si(l)&&(c(!0),s?.(),clearTimeout(d.current),d.current=setTimeout(()=>c(!1),1400))},children:i?"Copied":t})}var oo=(e,t)=>dispatchEvent(new CustomEvent("whatsit-toast",{detail:{text:e,undo:t}}));function Fp(){let[e,t]=k(null),o=ee();return B(()=>{let n=s=>{t(s.detail),clearTimeout(o.current),o.current=setTimeout(()=>t(null),s.detail.undo?8e3:3400)};return addEventListener("whatsit-toast",n),()=>removeEventListener("whatsit-toast",n)},[]),r("div",{role:"status","aria-live":"polite",children:e&&r("div",{class:"toast",children:[r("span",{children:e.text}),e.undo&&r("button",{type:"button",onClick:()=>{e.undo(),t(null)},children:"Undo"})]},e.text)})}var ai={json:"application/json",html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml",md:"text/markdown",zip:"application/zip",png:"image/png",webp:"image/webp"};function X(e,t,{quiet:o}={}){let n=to(e,t);if(n)return oo(`${n} Nothing was downloaded.`),!1;let s=URL.createObjectURL(t instanceof Blob?t:new Blob([t],{type:ai[e.split(".").pop()]||"text/plain"})),a=document.createElement("a");return a.href=s,a.download=e.split("/").pop(),a.hidden=!0,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(s),12e4),o||oo(`${a.download} sent to your downloads.`),!0}async function ie(e,t){let o=t.map(n=>to(n.name,n.text)).find(Boolean);return o?(oo(`${o} Nothing was downloaded.`),!1):X(`${e}.zip`,await Fn(t))}var ke=({text:e,max:t=320})=>r("pre",{class:"code",tabIndex:0,style:{maxHeight:`${t}px`},children:r("code",{children:e.length>6e4?`${e.slice(0,6e4)}

\u2026 ${(e.length-6e4).toLocaleString("en-US")} more characters. Copy or download to get all of it.`:e})}),Pe=({colour:e,size:t=28})=>r("span",{class:"swatch",style:{"--c":e,width:`${t}px`,height:`${t}px`}}),U=({children:e,tone:t})=>r("p",{class:`note${t?` note-${t}`:""}`,children:e}),Lp=e=>{try{return new URL(e).host.replace(/^www\./,"")}catch{return""}},zp=(e,t=32)=>{let o=new URL(chrome.runtime.getURL("/_favicon/"));return o.searchParams.set("pageUrl",e),o.searchParams.set("size",t),o.href},Bp=e=>{let t=(Date.now()-e)/864e5;return t<1&&new Date(e).getDate()===new Date().getDate()?"Today":t<2?"Yesterday":new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",...t>300&&{year:"numeric"}})};var ri=/^(fade-in|fade-up|fade-down|slide-in-left|slide-in-right|slide-up|slide-down|scale-in|scale-down-in|pop-in|blur-in|flip-in|rotate-in)$/,Ps={"fade-in":"Fade in","fade-up":"Fade in","fade-down":"Fade in","blur-in":"Fade in","fade-out":"Fade out","slide-out":"Fade out","slide-in-left":"Slide in","slide-in-right":"Slide in","slide-up":"Slide in","slide-down":"Slide in",shift:"State change","fade-through":"Fade in","scale-in":"Scale in","scale-down-in":"Scale in","pop-in":"Spring motion","flip-in":"3D motion","rotate-in":"Rotation","clip-reveal":"Mask reveal",stagger:"Stagger","text-split":"Split text","text-mask":"Text reveal","text-fill":"Text reveal",typewriter:"Text reveal",marquee:"Marquee","line-draw":"SVG animation",lottie:"SVG animation",parallax:"Parallax","scroll-scrub":"Scroll-linked motion","scroll-scale":"Scroll-linked motion","progress-bar":"Scroll-linked motion","smooth-scroll":"Smooth scroll",pin:"Sticky scroll","horizontal-scroll":"Horizontal scroll","hover-tilt":"3D tilt",magnetic:"Magnetic cursor","custom-cursor":"Custom cursor","page-transition":"Page transition",loading:"Loading animation",shimmer:"Loading animation","count-up":"Counter",press:"Micro-interaction",transition:"State change",resize:"State change","colour-shift":"State change"};function me(e){let t=[],o=n=>n&&!t.includes(n)&&t.push(n);return e.trigger==="view"&&(ri.test(e.id)||/^(clip-reveal|stagger)$/.test(e.id))&&o("Scroll reveal"),Ps[e.id]?o(Ps[e.id]):/^hover-/.test(e.id)?o(e.w>150&&e.h>90?"Card hover":"Micro-interaction"):e.trigger==="loop"?o("Infinite loop"):e.trigger==="scroll"&&o("Scroll-linked motion"),e.trigger==="loop"&&e.id!=="marquee"&&o("Infinite loop"),(e.stagger>8||e.id==="text-split")&&o("Stagger"),St(e)&&o("Spring motion"),e.onSvg&&o("SVG animation"),t.length||o("Custom motion"),t}var Es={"CSS animation":["high","Read from the site","The values come from the CSS of the site."],"Hover rule":["high","Read from the site","The values come from the hover styles of the site."],"CSS transition":["high","Read from the site","The values come from the CSS of the site."],GSAP:["high","Read from the site","The values come from the GSAP animation running on the page."],Framer:["high","Read from the site","The values come from the Framer settings inside the page."],"Web Animations":["high","Read from the site","The values come from an animation the page was running."],Recorded:["medium","Measured","The values were measured while it played. Distances are exact. Time and speed curve are the closest fit."],"AOS library":["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that library."],Elementor:["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that builder."],"Scroll library":["low","Reconstructed","The page gives a speed. How far it travels is an estimate."],JavaScript:["low","Partly inferred","The start state is read from the page. The time and speed curve sit inside JavaScript, so they are a sensible guess."],Reference:["none","Standard version","This is the usual way to build it. It was not taken from a website."]};function oe(e){if(!e.frames?.length&&e.source!=="Reference")return{level:"medium",label:"Reconstructed",text:"The page clearly uses this effect. The code is a standard way to build it, not the code of the site."};let[t,o,n]=Es[e.source]||Es.JavaScript,s=e.sure==="guess"||e.sure==="likely";return{level:t,label:o,text:s&&t!=="none"?`${n} The name is the closest match, not a certain one.`:n}}var zs={high:"High",medium:"Medium",low:"Low",none:"Reference"},no=e=>e[0].toUpperCase()+e.slice(1),gt=e=>Math.round(e*10)/10;function Oe(e){let t=ue(e),o=se(e.frames?.[0]||{}),n=se(e.frames?.at(-1)||{}),s=[],a=(l,p)=>p&&s.push([l,p]),i=e.iterations===-1||e.iterations===1/0;a("Starts",e.trigger==="press"?"When you press it":e.trigger==="pointer"?"When the cursor is near":t.when),a(e.guessTiming?"Duration, estimated":"Duration",t.duration),t.duration&&a("Delay",t.delay||"None"),a("Between items",t.stagger),a("Easing",t.easing&&(t.feels?no(t.feels):t.easing));let c=[Math.abs(o.x-n.x)>.1&&`${gt(o.x)}${o.unitX} to ${gt(n.x)}${n.unitX} sideways`,Math.abs(o.y-n.y)>.1&&`${gt(o.y)}${o.unit} to ${gt(n.y)}${n.unit} up or down`].filter(Boolean).join(", ");a("Position",c&&no(c));let d=t.changes.filter(([l])=>!/position|^opacity$/.test(l));e.frames?.length&&a("Opacity",(t.changes.find(([l])=>l==="opacity")||[]).slice(1).join(" to ")||"Does not change");for(let[l,p,h]of d.slice(0,6))a(no(l),`${p} to ${h}`);return a("Scroll",{scroll:e.pinned?"Stays pinned while you scroll past":"Follows the scrollbar, forward and back",view:"Plays once when it enters the screen"}[e.trigger]||"Not linked to scrolling"),a("Interaction",{hover:"Plays when you point at it and reverses when you leave",press:"Plays while the button is held down",pointer:"Follows the cursor",state:"Plays when its state changes, for example after a click"}[e.trigger]||(/smooth|cursor|page-tr/.test(e.id)?"":"None")),e.frames?.length&&a("Repeats",i?/alternate/.test(e.direction||"")?"Forever, back and forth":"Forever":e.iterations>1?`${e.iterations} times`:"No"),e.uses>1&&a("Used on",`${e.uses} elements`),e.source&&e.source!=="Reference"&&a("Found in",e.source==="Recorded"?"Your recording":e.source),s}var Re=(e,t={})=>[{opacity:"0",transform:`translateY(${e})`,...t},{opacity:"1",transform:"translateY(0px)",...Object.fromEntries(Object.keys(t).map(o=>[o,o==="filter"?"blur(0px)":"none"]))}],S=(e,t,o,n)=>({trigger:e,duration:t,frames:o,easing:"cubic-bezier(0.22, 1, 0.36, 1)",iterations:1,...n}),V=(e,t,o)=>S("loop",e,t,{iterations:-1,easing:"linear",...o}),G=(e,t,o)=>S("hover",250,[e,t],{easing:"ease-out",...o}),Ee=(e,t,o)=>S("scroll",0,[e,t],{easing:"linear",...o}),$=(e,t)=>({transform:e,...t}),ii={"fade-in":S("view",600,[{opacity:"0"},{opacity:"1"}]),"fade-up":S("view",700,Re("24px")),"fade-down":S("view",700,Re("-24px")),"fade-out":S("state",300,[{opacity:"1"},{opacity:"0"}],{easing:"ease-in"}),"slide-out":S("state",350,[{opacity:"1",transform:"translateY(0px)"},{opacity:"0",transform:"translateY(-24px)"}],{easing:"ease-in"}),"slide-in-left":S("view",700,[{opacity:"0",transform:"translateX(-48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-in-right":S("view",700,[{opacity:"0",transform:"translateX(48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-up":S("view",700,[$("translateY(100%)"),$("translateY(0%)")]),"slide-down":S("view",700,[$("translateY(-100%)"),$("translateY(0%)")]),shift:S("state",300,[$("translateX(0px)"),$("translateX(24px)")]),"fade-through":S("state",3e3,[{offset:0,opacity:"0"},{offset:.1,opacity:"1"},{offset:.9,opacity:"1"},{offset:1,opacity:"0"}]),"scale-in":S("view",600,[{opacity:"0",transform:"scale(0.9)"},{opacity:"1",transform:"scale(1)"}]),"scale-down-in":S("view",900,[{opacity:"0",transform:"scale(1.15)"},{opacity:"1",transform:"scale(1)"}]),"pop-in":S("view",500,[{opacity:"0",transform:"scale(0.6)"},{opacity:"1",transform:"scale(1)"}],{easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"}),"blur-in":S("view",800,Re("12px",{filter:"blur(12px)"})),"clip-reveal":S("view",900,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}]),"flip-in":S("view",800,[{opacity:"0",transform:"perspective(800px) rotateX(60deg)"},{opacity:"1",transform:"perspective(800px) rotateX(0deg)"}]),"rotate-in":S("view",700,[{opacity:"0",transform:"rotate(-12deg)"},{opacity:"1",transform:"rotate(0deg)"}]),stagger:S("view",600,Re("20px"),{stagger:90,count:4}),"text-split":S("view",700,Re("0.6em"),{stagger:45,count:5,pieces:5}),"text-mask":S("view",800,[$("translateY(110%)"),$("translateY(0%)")],{stagger:80,count:3,clipped:!0}),typewriter:S("load",1500,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}],{easing:"steps(24)"}),"text-fill":Ee({opacity:"0.2"},{opacity:"1"}),marquee:V(18e3,[$("translateX(0%)"),$("translateX(-50%)")]),spin:V(1e3,[$("rotate(0deg)"),$("rotate(360deg)")]),float:V(2400,[$("translateY(0px)"),$("translateY(-12px)")],{easing:"ease-in-out",direction:"alternate"}),pulse:V(1600,[{transform:"scale(1)",opacity:"1"},{transform:"scale(1.05)",opacity:"0.7"}],{easing:"ease-in-out",direction:"alternate"}),ping:V(1200,[{transform:"scale(1)",opacity:"0.8"},{transform:"scale(2.2)",opacity:"0"}],{easing:"cubic-bezier(0, 0, 0.2, 1)"}),blink:V(1e3,[{opacity:"1"},{opacity:"0"}],{easing:"steps(2, jump-none)"}),shimmer:V(1600,[{backgroundPosition:"200% 0"},{backgroundPosition:"-200% 0"}]),"gradient-shift":V(8e3,[{backgroundPosition:"0% 50%"},{backgroundPosition:"100% 50%"}],{easing:"ease-in-out",direction:"alternate"}),orbit:V(6e3,[$("rotate(0deg) translateX(60px) rotate(0deg)"),$("rotate(360deg) translateX(60px) rotate(-360deg)")]),bounce:V(700,[$("translateY(0px)"),$("translateY(-24px)")],{easing:"cubic-bezier(0.33, 1, 0.68, 1)",direction:"alternate"}),loop:V(4e3,[$("rotate(-3deg)"),$("rotate(3deg)")],{easing:"ease-in-out",direction:"alternate"}),loading:V(900,[$("rotate(0deg)"),$("rotate(360deg)")]),shake:S("state",400,[$("translateX(0px)"),$("translateX(-8px)"),$("translateX(8px)"),$("translateX(-5px)"),$("translateX(5px)"),$("translateX(0px)")],{easing:"ease-in-out"}),"line-draw":S("view",1600,[{strokeDashoffset:"1"},{strokeDashoffset:"0"}],{easing:"ease-in-out"}),"count-up":S("view",1500,[],{numbers:["0","1,200"]}),parallax:Ee($("translateY(80px)"),$("translateY(-80px)")),"scroll-scrub":Ee({opacity:"0",transform:"translateY(60px)"},{opacity:"1",transform:"translateY(0px)"}),"scroll-scale":Ee($("scale(0.8)"),$("scale(1)")),"progress-bar":Ee($("scaleX(0)"),$("scaleX(1)")),"horizontal-scroll":Ee($("translateX(0%)"),$("translateX(-66%)"),{pinned:!0}),"hover-lift":G($("translateY(0px)"),$("translateY(-6px)")),"hover-grow":G($("scale(1)"),$("scale(1.04)")),"hover-shrink":G($("scale(1)"),$("scale(0.97)")),"hover-image-zoom":G($("scale(1)"),$("scale(1.06)"),{onChild:!0,isImage:!0,duration:600}),"hover-underline":G($("scaleX(0)"),$("scaleX(1)"),{pseudo:"::after"}),"hover-colour":G({backgroundColor:"#ffffff",color:"#171717"},{backgroundColor:"#171717",color:"#ffffff"}),"hover-shadow":G({boxShadow:"0 1px 2px rgba(0,0,0,.08)"},{boxShadow:"0 14px 30px rgba(0,0,0,.16)"}),"hover-fade":G({opacity:"1"},{opacity:"0.7"}),"hover-reveal":G({opacity:"0"},{opacity:"1"},{onChild:!0}),"hover-nudge":G($("translateX(0px)"),$("translateX(4px)"),{onChild:!0}),"hover-swap":G($("translateY(0%)"),$("translateY(-100%)"),{onChild:!0}),"hover-tilt":G($("perspective(800px) rotateX(0deg) rotateY(0deg)"),$("perspective(800px) rotateX(6deg) rotateY(-8deg)")),"hover-generic":G({opacity:"1",transform:"scale(1)"},{opacity:"0.9",transform:"scale(1.02)"}),press:S("press",120,[$("scale(1)"),$("scale(0.96)")],{easing:"ease-out"}),transition:S("state",300,[{opacity:"0.4",transform:"scale(0.98)"},{opacity:"1",transform:"scale(1)"}],{easing:"ease-in-out"}),"colour-shift":V(4e3,[{backgroundColor:"#e8e8e8"},{backgroundColor:"#9a9a9a"}],{easing:"ease-in-out",direction:"alternate"}),resize:S("state",350,[{height:"0px"},{height:"120px"}])},li={"smooth-scroll":"scroll",pin:"scroll",magnetic:"pointer","custom-cursor":"pointer","page-transition":"load",lottie:"load"};function ci(e){return{...Do(e),trigger:li[e]||"load",frames:[],iterations:1,...ii[e],source:"Reference",sure:"sure",why:[]}}var te="https://gsap.com/docs/v3/",Y="https://motion.dev/docs/",yt="https://developer.mozilla.org/en-US/docs/Web/",As={trigger:["GSAP ScrollTrigger",`${te}Plugins/ScrollTrigger/`],split:["GSAP SplitText",`${te}Plugins/SplitText/`],draw:["GSAP DrawSVG",`${te}Plugins/DrawSVGPlugin/`],smoother:["GSAP ScrollSmoother",`${te}Plugins/ScrollSmoother/`],flip:["GSAP Flip",`${te}Plugins/Flip/`],text:["GSAP TextPlugin",`${te}Plugins/TextPlugin/`],quick:["GSAP quickTo",`${te}GSAP/gsap.quickTo()/`],fromto:["GSAP fromTo",`${te}GSAP/gsap.fromTo()/`],eases:["GSAP ease visualiser",`${te}Eases/`],staggers:["GSAP staggers","https://gsap.com/resources/getting-started/Staggers/"],seamless:["GSAP seamless loop",`${te}HelperFunctions/helpers/seamlessLoop/`],mscroll:["Motion scroll animations",`${Y}react-scroll-animations`],mhover:["Motion hover animation",`${Y}react-hover-animation`],manim:["Motion for React",`${Y}react-animation`],mspring:["Motion springs",`${Y}react-transitions`],mstagger:["Motion stagger",`${Y}stagger`],msplit:["Motion splitText",`${Y}split-text`],mcursor:["Motion cursor",`${Y}cursor`],mticker:["Motion Ticker",`${Y}react-ticker`],mgest:["Motion gestures",`${Y}react-gestures`],msvg:["Motion SVG animation",`${Y}react-svg-animation`],mlayout:["Motion layout animation",`${Y}react-layout-animations`],mnumber:["Motion AnimateNumber",`${Y}react-animate-number`],css:["MDN: CSS animation",`${yt}CSS/animation`],sda:["MDN: scroll-driven animations",`${yt}CSS/CSS_scroll-driven_animations`],view:["MDN: View Transitions",`${yt}API/View_Transition_API`],waapi:["MDN: Web Animations",`${yt}API/Web_Animations_API`],lenis:["Lenis","https://github.com/darkroomengineering/lenis"],lottie:["Lottie docs","https://lottie.airbnb.tech/"]},pi={"text-split":["split","msplit","mstagger"],"text-mask":["split","msplit"],"text-fill":["split","trigger","mscroll"],typewriter:["text"],"line-draw":["draw","msvg"],marquee:["seamless","mticker"],"count-up":["mnumber","trigger"],stagger:["staggers","mstagger"],magnetic:["quick","mcursor","mspring"],"custom-cursor":["quick","mcursor"],"hover-tilt":["quick","mgest"],press:["mgest","mspring"],"smooth-scroll":["lenis","smoother"],pin:["trigger","sda"],"horizontal-scroll":["trigger","mscroll"],"page-transition":["view","flip","mlayout"],lottie:["lottie"],resize:["mlayout","flip"],"pop-in":["mspring","eases"]};function so(e){let t=pi[e.id]||(e.trigger==="scroll"?["trigger","mscroll","sda"]:e.trigger==="view"?["trigger","mscroll"]:e.trigger==="hover"?["mhover","mgest"]:e.trigger==="loop"?["css","manim"]:["fromto","manim","css"]);return[...new Set([...t,...St(e)?["mspring"]:[],...e.stagger>8?["mstagger"]:[]])].slice(0,4).map(o=>({label:As[o][0],url:As[o][1]}))}var Fs=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function Bs(e,t){let o=e.trim()||t?.find||"web animation",n=encodeURIComponent(o),s=t&&/^(lottie|loading|line-draw|shimmer|spin|pulse|ping|loop|bounce|orbit)$/.test(t.id),a=t&&/scroll|parallax|pin|page-transition|smooth|marquee|text-|cursor|magnetic/.test(t.id),i={google:["Google",`https://www.google.com/search?q=${n}`,"Articles and tutorials"],codepen:["CodePen",`https://codepen.io/search/pens?q=${n}`,"Working code to open and edit"],dribbble:["Dribbble",`https://dribbble.com/search/${Fs(o)}`,"Designer shots"],pinterest:["Pinterest",`https://www.pinterest.com/search/pins/?q=${n}`,"Visual references"],awwwards:["Awwwards",`https://www.awwwards.com/inspiration_search/${Fs(o)}/`,"Award-winning sites"],lottie:["LottieFiles",`https://lottiefiles.com/search?q=${n}&category=animations`,"Ready vector animations"],youtube:["YouTube",`https://www.youtube.com/results?search_query=${encodeURIComponent(`${o} tutorial`)}`,"Video tutorials"]};return(s?["lottie","codepen","dribbble","pinterest","youtube","google"]:a?["codepen","awwwards","youtube","pinterest","dribbble","google"]:["codepen","dribbble","pinterest","youtube","google"]).map(c=>({id:c,label:i[c][0],url:i[c][1],why:i[c][2]}))}var Rs={magnetic:"follow mouse pointer pull attract button sticky","custom-cursor":"follow mouse pointer blob dot trail","hover-tilt":"mouse 3d card perspective follow",marquee:"logos scrolling text running news infinite sideways","text-split":"letters words characters headline title type kinetic appear one by one each line","text-mask":"headline lines title type hidden","text-fill":"words paragraph highlight read",typewriter:"letters typing headline","pop-in":"spring bouncy elastic","clip-reveal":"image mask curtain wipe picture reveal",parallax:"depth background slower layers",pin:"sticky fixed stays apple scroll","horizontal-scroll":"sideways gallery","page-transition":"route navigation between pages barba",loading:"wait spinner progress",shimmer:"skeleton placeholder wait","line-draw":"svg stroke path signature pen",lottie:"after effects json vector svg","smooth-scroll":"inertia momentum lenis locomotive","count-up":"numbers stats digits",stagger:"cascade list cards one by one",float:"hover up down levitate",press:"click tap button micro interaction active",resize:"accordion open close expand collapse","hover-lift":"card hover raise","hover-image-zoom":"card hover picture","hover-underline":"link menu line","hover-swap":"button text roll",bounce:"jump ball","scroll-scale":"zoom scroll","progress-bar":"reading blog",ping:"live dot status notification"},di=new Set("a an the of on in to and or with for that when while it is are my from at by me i like effect effects animation animations animated motion".split(" ")),Os={view:"scroll reveal appears enters screen",load:"page load start",hover:"hover mouse over point",loop:"infinite loop forever repeat",scroll:"scroll linked scrub scrolltrigger",pointer:"cursor mouse",press:"click tap",state:"click change state"},Ls=Object.entries(No).filter(([e,t])=>t.kind==="motion"&&e!=="custom-motion").map(([e])=>{let t=ci(e);return{m:t,strong:[t.name,...t.aka,...me(t)].join(" ").toLowerCase(),weak:[t.says,t.find,Rs[e],Os[t.trigger],...so(t).map(o=>o.label)].join(" ").toLowerCase()}});function Wp(e,t=[]){let o=e.toLowerCase().split(/[^a-z0-9]+/).filter(c=>c&&!di.has(c)),n=c=>c.length>4?c.replace(/(ing|ed|es|s)$/,""):c,s=(c,d)=>{let l=0,p=0;for(let h of o.map(n)){let u=new RegExp(`\\b${h}`).test(c),m=new RegExp(`\\b${h}`).test(d);(u||m)&&p++,l+=u?3:m?1:0}return p>=Math.ceil(o.length*.6)?l*(p===o.length?2:1):0};if(!o.length)return{here:t,all:Ls.map(c=>c.m)};let a=(c,d)=>c.map(l=>[d(l),l]).filter(l=>l[0]).sort((l,p)=>p[0]-l[0]).map(l=>l[1]),i=c=>[[c.name,...c.aka||[],...me(c),c.on].join(" ").toLowerCase(),[c.says,c.source,Rs[c.id],Os[c.trigger]].join(" ").toLowerCase()];return{here:a(t,c=>s(...i(c))),all:a(Ls,c=>s(c.strong,c.weak)).map(c=>c.m)}}var ui=new Set(["img","input","br","hr","source","area","col","embed","track","wbr"]),Ws=new Set(["a","span","strong","em","b","i","small","sup","sub","br","code","mark","u","s","time","abbr"]),le=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),He=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),ao=e=>Math.round(+e).toString(16).padStart(2,"0"),hi=e=>e.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|rgb\((\d+), (\d+), (\d+)\)/g,(t,o,n,s)=>o==null?t:`#${ao(o)}${ao(n)}${ao(s)}`);function We(e,{indent:t=""}={}){let o=[],n=(s,a)=>io(s).map(i=>`${a}${hi(i)};`).join(`
`);for(let s of e.css){let a=t;for(let i of s.conds)o.push(`${a}${i} {`),a+="  ";o.push(`${a}${s.selector} {`,n(s.css,a+"  "),`${a}}`);for(let i=s.conds.length;i--;)a=a.slice(2),o.push(`${a}}`)}for(let s of[...e.registered,...e.frames])o.push(t+s.replace(/\s*\n\s*/g,`
${t}  `).replace(/\n\s*\}$/,`
${t}}`));return o.join(`
`)}function io(e){let t=[],o=0,n="",s="";for(let a of e){if(n){s+=a,a===n&&(n="");continue}(a==='"'||a==="'")&&(n=a),a==="("&&o++,a===")"&&o--,a===";"&&!o?(s.trim()&&t.push(s.trim()),s=""):s+=a}return s.trim()&&t.push(s.trim()),t}function Ne(e,t=""){if(typeof e=="string")return t+le(e.trim());if(e.code!=null)return t+e.code;let o=Object.entries(e.attrs).map(([s,a])=>a===""&&/^(autoplay|muted|loop|playsinline|controls|open|checked|disabled)$/.test(s)?` ${s}`:` ${s}="${He(a)}"`).join("");return e.raw!=null?`${t}<${e.tag}${o}>${e.raw}</${e.tag}>`:ui.has(e.tag)?`${t}<${e.tag}${o}>`:e.kids.length?e.pre||e.kids.some(s=>typeof s=="string"||s.code!=null&&s.inline)||e.kids.every(s=>s.tag&&Ws.has(s.tag))?`${t}<${e.tag}${o}>${e.kids.map(s=>typeof s=="string"?le(s):Ne(e.pre&&s.kids?{...s,pre:!0}:s)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(s=>Ne(s,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o}></${e.tag}>`}var fi={class:"className",for:"htmlFor",tabindex:"tabIndex",autoplay:"autoPlay",playsinline:"playsInline",colspan:"colSpan",rowspan:"rowSpan",datetime:"dateTime","xlink:href":"xlinkHref","xml:space":"xmlSpace",value:"defaultValue",checked:"defaultChecked"},Ns=e=>fi[e]||(/^(aria-|data-)/.test(e)?e:e.replace(/[-:](\w)/g,(t,o)=>o.toUpperCase())),Ds=e=>le(e).replace(/[{}]/g,t=>`{'${t}'}`),mi=e=>typeof e=="object"?`{${e.expr}}`:/["\\\n]/.test(e)?`{${JSON.stringify(e)}}`:`"${e}"`;function De(e,t=""){if(typeof e=="string")return t+Ds(e.trim());if(e.expr)return`${t}{${e.expr}}`;let o=Object.entries(e.attrs).map(([s,a])=>a===""&&s!=="alt"?` ${Ns(s)}`:` ${Ns(s)}=${mi(a)}`).join("");return e.raw!=null?`${t}<${e.tag}${o} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(e.raw)} }} />`:e.kids.length?e.kids.some(s=>typeof s=="string"||s.expr)||e.kids.every(s=>s.tag&&Ws.has(s.tag))?`${t}<${e.tag}${o}>${e.kids.map(s=>typeof s=="string"?Ds(s):De(s)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(s=>De(s,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o} />`}var Hs=[,"Label","Button label","Say it short","Say what you do","Say what you do best","Write one clear line about this","Write one clear line about this part","Write one clear line about what this does","Write one clear line about what this part does","Write one clear line about what this does for people"],gi=[,"Heading","Your heading","Your heading here","A clear heading goes here","Your main promise goes here"],yi=["Write one clear line about what this does for people.","Then add the detail that helps them decide to stay.","Close with the next step you want them to take."];function wi(e,t){let o=e.trim();if(!/[a-z\u00c0-\uffff]/i.test(o))return e;let n=o.split(/\s+/).length,s="";if(n<=10)s=t&&gi[n]||Hs[n];else{let a=[];for(let i=0;n>4;i++,n-=10)a.push(n>=9?yi[i%3]:`${Hs[n]}.`);s=a.join(" ")}return n<=10&&/[.!?]$/.test(o)&&!/[.!?]$/.test(s)&&(s+="."),o===o.toUpperCase()&&(s=s.toUpperCase()),e.replace(o,()=>s)}var ro=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e||400}" height="${t||300}"><rect width="100%" height="100%" fill="#d9dbdf"/><path d="M0 ${t} ${e} 0" stroke="#c3c6cc"/></svg>`)}`;function Us(e){let t=(o,n=!1)=>{if(typeof o=="string")return wi(o,n);if(o.svg)return o;let s={...o.attrs};return o.tag==="img"&&(s.src=ro(...o.box||[]),s.alt="Describe this picture"),o.tag==="a"&&(s.href="#"),o.tag==="video"?(delete s.src,s.poster=ro(...o.box||[]),{...o,attrs:s,kids:[]}):(s["aria-label"]&&(s["aria-label"]="Describe this action"),{...o,attrs:s,kids:o.kids.map(a=>t(a,n||/^h[1-6]$/.test(o.tag)))})};return{...e,tree:t(e.tree),css:e.css.map(o=>({...o,css:o.css.replace(/url\("?https?:[^)]*\)/g,`url("${ro(800,500)}")`)}))}}function lo(e,t=14){let o=[],n={},s=a=>{if(typeof a=="string"||a.svg)return a;let i=a.kids.length===1&&typeof a.kids[0]=="string"&&a.kids[0].trim(),c=/^h[1-6]$/.test(a.tag)?"heading":/^(a|button)$/.test(a.tag)?"button":"text";if(i&&i.length>1&&o.length<t){n[c]=(n[c]||0)+1;let d=`${c}_${n[c]}`;o.push({id:d,type:i.length>60?"textarea":"text",label:`${c[0].toUpperCase()}${c.slice(1)} ${n[c]}`,value:i});let l={...a,kids:[{slot:d}]};if(a.tag==="a"&&a.attrs.href){let p=`${d}_link`;o.push({id:p,type:"url",label:`${c[0].toUpperCase()}${c.slice(1)} ${n[c]} link`,value:a.attrs.href}),l.attrs={...a.attrs,href:{slot:p}}}return l}if(a.tag==="img"&&o.length<t){n.image=(n.image||0)+1;let d=`image_${n.image}`;return o.push({id:d,type:"image",label:`Image ${n.image}`,value:a.attrs.src}),{...a,slot:d}}return{...a,kids:a.kids.map(s)}};return{tree:s(e.tree),slots:o}}function co(e,{text:t,image:o,link:n}){let s=a=>{if(typeof a=="string")return a;if(!a.tag)return a.slot?t(a.slot):a;if(a.slot&&a.tag==="img")return o(a);let i=Object.fromEntries(Object.entries(a.attrs).map(([c,d])=>[c,d&&typeof d=="object"&&d.slot?n(d.slot):d]));return{...a,attrs:i,kids:a.kids.map(s)}};return s(e)}var _e=e=>e.replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g,(t,o,n)=>n.toUpperCase()).replace(/^\d+/,"");var Gs=[["prompt","AI prompt"],["html","HTML"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],["figma","Figma"]];var po=5e4;function vi(e){let t=[],o=new Map,n=[];for(let{stack:i,weights:c}of e.families||[]){let d=i.split(",")[0].trim().replace(/^["']|["']$/g,""),l=Xe(d);if(l.licence==="system"||t.some(p=>p.first===d)){l.licence!=="system"&&c.forEach(p=>o.get(l.use).add(p));continue}t.push({first:d,use:l.use,own:l.licence==="licensed"}),o.set(l.use,new Set([...o.get(l.use)||[],...c])),l.licence==="licensed"&&n.push(`${l.name} is not a free font, so ${l.use} stands in for it.`)}if(!t.length)return{...e,fontLink:"",fontNotes:[]};let s=i=>io(i).map(d=>{let l=d.indexOf(":"),p=d.slice(0,l).trim(),h=d.slice(l+1).trim();if(p==="font-feature-settings"&&t.some(m=>m.own)&&!/tnum|normal/.test(h))return"";if(p!=="font-family"&&!(p.startsWith("--")&&t.some(m=>h.includes(m.first))))return d;let u=h;for(let m of t)u=u.replace(new RegExp(`(["']?)${m.first.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\1(?=\\s*(,|$|\\)|!))`),m.own?`"${m.first}", "${m.use}"`:`"${m.use}"`);return p==="font-family"&&!u.includes("var(")&&!/(sans-serif|serif|monospace|system-ui|cursive|inherit|initial|unset)\s*(!important)?$/.test(u)&&(u+=/mono/i.test(u)?", monospace":", sans-serif"),`${p}: ${u}`}).filter(Boolean).join("; "),a=`https://fonts.googleapis.com/css?family=${[...o].map(([i,c])=>`${i.replace(/ /g,"+")}:${[...c].join(",")}`).join("|")}&display=swap`;return{...e,css:e.css.map(i=>({...i,css:s(i.css)})).filter(i=>i.css),fontLink:a,fontNotes:[...n,`The code loads ${[...o.keys()].join(" and ")} from Google Fonts. Remove that line if your site already has ${o.size>1?"them":"it"}.`]}}var qs=e=>e.fontLink?`<link rel="stylesheet" href="${He(e.fontLink)}">
`:"";function vt(e,{scope:t,pad:o=""}){if(!e?.length)return"";let n=i=>e.some(c=>i==="loop"?c.loop||c.trigger==="loop":!c.loop&&c.trigger===i),s=n("view")||n("load");return[`const motions = {
${e.map(i=>{let c=i.loop?"loop":i.trigger==="load"?"view":i.trigger;return`  ${JSON.stringify(i.key)}: { on: "${c}", frames: ${JSON.stringify(i.frames)}, timing: { duration: ${Math.round(i.duration)}, easing: ${JSON.stringify(i.easing)}${i.delay?`, delay: ${i.delay}`:""}${i.loop?`, iterations: Infinity${/alternate/.test(i.direction||"")?', direction: "alternate"':""}`:""} }${i.stagger?`, stagger: ${i.stagger}`:""} },`}).join(`
`)}
};`,`const parts = [...${t}.querySelectorAll("[data-motion]")];
if (${t}.matches("[data-motion]")) parts.unshift(${t});`,s&&`const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  const m = motions[target.dataset.motion];
  const place = [...target.parentElement.children].filter((c) => c.dataset.motion === target.dataset.motion).indexOf(target);
  target.style.visibility = "";
  target.animate(m.frames, { ...m.timing, delay: (m.timing.delay || 0) + place * (m.stagger || 0), fill: "backwards" });
}), { threshold: 0.15 });`,`for (const el of parts) {
  const m = motions[el.dataset.motion];
  if (!m) continue;${s?`
  if (m.on === "view") { el.style.visibility = "hidden"; seen.observe(el); }`:""}${n("loop")?`
  if (m.on === "loop") el.animate(m.frames, m.timing);`:""}${n("scroll")?`
  if (m.on === "scroll" && "ViewTimeline" in window) el.animate(m.frames, { timeline: new ViewTimeline({ subject: el }), fill: "both" });`:""}${n("hover")?`
  if (m.on === "hover") {
    const move = el.animate(m.frames, { ...m.timing, fill: "both" });
    move.pause();
    el.addEventListener("mouseenter", () => { move.playbackRate = 1; move.play(); });
    el.addEventListener("mouseleave", () => { move.playbackRate = -1; move.play(); });
  }`:""}
}`].filter(Boolean).join(`
`).split(`
`).map(i=>i&&o+i).join(`
`)}var Xs=e=>e.motions?.length?`(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".${e.name}").forEach((root) => {
${vt(e.motions,{scope:"root",pad:"    "})}
  });
})();`:"",uo=(e,t)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${le(t)}</title>
<style>body { margin: 0; }</style>
</head>
<body>
${e}
</body>
</html>
`,Ue=(e,t)=>`${qs(e)}<style>
${We(e)}
</style>

${t??Ne(e.tree)}${e.motions?.length?`

<script>
${Xs(e)}
<\/script>`:""}
`,Ys=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),wt=e=>e.toLocaleString("en-US");function $i(e,t){let o=e.motions?.length;return`${o?`import { useEffect, useRef } from "react";

`:""}const css = \`
${Ys(We(e))}
\`;

export default function ${t}() {
${o?`  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
${vt(e.motions,{scope:"root",pad:"    "})}
${/const seen/.test(vt(e.motions,{scope:"root"}))?`    return () => seen.disconnect();
`:""}  }, []);

`:""}  return (
    <>
${e.fontLink?`      <link rel="stylesheet" href="${e.fontLink}" />
`:""}      <style>{css}</style>
${De(o?{...e.tree,attrs:{...e.tree.attrs,ref:{expr:"ref"}}}:e.tree,"      ")}
    </>
  );
}
`}function xi(e,t){let{tree:o,slots:n}=lo(e),s=e.motions?.length,a=d=>d.replace(/_(\w)/g,(l,p)=>p.toUpperCase()),i=co(o,{text:d=>({expr:`props.${a(d)}`}),link:d=>({expr:`props.${a(d)}`}),image:d=>({...d,slot:void 0,attrs:{...d.attrs,src:{expr:`props.${a(d.slot)}?.src || ${JSON.stringify(d.attrs.src)}`},alt:{expr:`props.${a(d.slot)}?.alt || ${JSON.stringify(d.attrs.alt||"")}`}}})}),c=n.map(d=>`    ${a(d.id)}: { type: ControlType.${d.type==="image"?"ResponsiveImage":d.type==="url"?"Link":"String"}, title: ${JSON.stringify(d.label)}${d.type==="textarea"?", displayTextArea: true":""}${d.type==="text"||d.type==="textarea"?`, defaultValue: ${JSON.stringify(d.value)}`:""} },`).join(`
`);return`import { addPropertyControls, ControlType${s?", useIsStaticRenderer":""} } from "framer"
${s?`import { useEffect, useRef } from "react"
`:""}
const css = \`
${Ys(We(e))}
\`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ${t}(props) {
${s?`    const ref = useRef(null)
    const onCanvas = useIsStaticRenderer()

    useEffect(() => {
        const root = ref.current
        if (!root || onCanvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return
${vt(e.motions,{scope:"root",pad:"        "})}
    }, [])

`:""}    return (
        <div style={{ width: "100%", ...props.style }}>
${e.fontLink?`            <link rel="stylesheet" href="${e.fontLink}" />
`:""}            <style>{css}</style>
${De(s?{...i,attrs:{...i.attrs,ref:{expr:"ref"}}}:i,"            ")}
        </div>
    )
}
${n.length?`
addPropertyControls(${t}, {
${c}
})
`:""}`}function bi(e,t){let{tree:o,slots:n}=lo(e,24),s=h=>h.replace(/\{\{|\{%/g,u=>u.replace("{","&#123;")),a=h=>`section.settings.${h}`,i=co(o,{text:h=>({code:`{{ ${a(h)} | escape }}`,inline:!0}),link:h=>`{{ ${a(h)} | default: '#' }}`,image:h=>{let u=h.attrs.class?He(h.attrs.class):"";return{code:`{% if ${a(h.slot)} != blank %}{{ ${a(h.slot)} | image_url: width: ${Math.min(2400,Math.max(400,(h.box?.[0]||600)*2))} | image_tag: loading: 'lazy'${u?`, class: '${u}'`:""} }}{% else %}{{ 'image' | placeholder_svg_tag${u?`: '${u}'`:""} }}{% endif %}`}}}),c=t.slice(0,25),d=h=>h.replace(/\s+/g," ").trim(),l={name:c,tag:"div",settings:n.map(h=>h.type==="image"?{type:"image_picker",id:h.id,label:h.label}:h.type==="url"?{type:"url",id:h.id,label:h.label}:{type:h.type,id:h.id,label:h.label,default:d(h.value)}),presets:[{name:c}]},p=h=>typeof h=="string"?s(h):h.kids?{...h,kids:h.kids.map(p)}:h;return`${qs(e)}${Ne(p(i)).replace(/&amp;#123;/g,"&#123;")}

{% stylesheet %}
${We(e)}
{% endstylesheet %}
${e.motions?.length?`
{% javascript %}
${Xs(e)}
{% endjavascript %}
`:""}
{% schema %}
${JSON.stringify(l,null,2)}
{% endschema %}
`}var ki={view:["Scroll into view","Appear"],load:["Page load","Appear"],hover:["Hover","Hover"],loop:["Page load, with repeat on","Loop"],scroll:["While scrolling in view","Scroll Transform"]},Ae=e=>e.split(" ").map(t=>/^[A-Z0-9]{2,}/.test(t)?t:t.toLowerCase()).join(" "),Vs=e=>`${/^([aeiou]|FAQ|SVG)/i.test(e)?"an":"a"} ${e}`;function ho(e,t){let o=[...new Set((e.colours||[]).slice(0,6))],n=(e.fonts||[])[0],s=e.motion||[],a=e.lead||e,i=e.lead&&!Ae(a.name).includes(Ae(e.name));return`Build ${Vs(Ae(i?e.name:a.name))} for my site${i?` with this effect: ${Ae(a.name)}`:""}.

What ${i?"the effect":"it"} is: ${a.says||Vs(Ae(a.name))}${a.aka?.length?` Also called: ${a.aka.join(", ")}.`:""}
${e.found?.length?`
Visual details
${e.found.slice(0,5).map(c=>`- ${c.name}: ${c.says}`).join(`
`)}
`:""}${s.length?`
Motion
${s.slice(0,6).map(c=>{let d=ue(c);return`- ${c.name}. ${d.when}. ${d.changes.slice(0,3).map(([l,p,h])=>`${l} from ${p} to ${h}`).join(", ")}${d.duration&&!c.guessTiming?`, ${d.duration}, ${c.easing}`:""}${d.stagger?`, ${d.stagger} between items`:""}`}).join(`
`)}
- Turn it off for visitors who prefer reduced motion.
`:""}${n||o.length?`
Starting values
${n?`- Main text: ${n.family}, ${n.size}px, weight ${n.weight}
`:""}${o.length?`- Colours used: ${o.join(", ")}
`:""}`:""}
Rules
- Use my own words, pictures and logo. Do not copy the ones from the reference.
- Make it work from 360px phones to wide screens, with visible keyboard focus.
- Match the stack and naming already used in my project.
${t?`
Working reference to follow for structure and measurements:

\`\`\`html
${Ue(t).trim()}
\`\`\`
`:""}`}function Se(e,t,o,{keep:n=!1}={}){let s=vi(n?t:Us(t)),a=e.name,i=_e(s.name)||"Section",c=o==="prompt"?[]:s.fontNotes,d=(l,p,h,u,m=[])=>({code:l,lang:p,file:h,steps:u,notes:[...m,...c]});if(o==="prompt")return d(ho(e,s),"text",`${s.name}-prompt.txt`,["Copy the prompt.","Paste it into Claude, ChatGPT, Cursor, v0, Lovable or any other AI builder.","Add one line about your own content before you send it."]);if(o==="react")return d($i(s,i),"jsx",`${i}.jsx`,[`Save it as ${i}.jsx in your components folder.`,`Import it and place <${i} /> where you want it.`]);if(o==="webflow"){let l=Ue(s);return d(l,"html",`${s.name}-webflow.html`,["Drag a Code Embed element onto the page.","Paste the code and press Save & Close.","Publish or preview to see it. The canvas may show a plain box instead."],[l.length>po?`This code has ${wt(l.length)} characters. A Webflow embed takes ${wt(po)}, so pick a smaller piece.`:`${wt(l.length)} of ${wt(po)} characters allowed in one embed.`,"Code Embed needs a paid Site plan or a paid Workspace."])}return o==="framer"?d(xi(s,i),"jsx",`${i}.tsx`,["In Framer, open Assets, then Code, and create a new component.","Replace everything in the file with this code and save.","Drag the component onto the page and set its width to Fill.","Edit the texts, links and pictures in the right-hand panel."],["Phone styles follow the browser width, so check them in the published preview."]):o==="shopify"?d(bi(s,a),"liquid",`${s.name}.liquid`,["In Shopify admin, open Online Store, then Themes. Duplicate the theme first.",`Choose Edit code. In the sections folder, add ${s.name}.liquid.`,"Paste the code and save.",`Open Customize, press Add section and pick \u201C${a.slice(0,25)}\u201D.`],["Texts, links and pictures can be edited in the theme editor."]):o==="wordpress"?d(`<!-- wp:html -->
${Ue(s).trim()}
<!-- /wp:html -->
`,"html",`${s.name}-wordpress.html`,["Open the page in the block editor and click an empty line.","Paste. It turns into a Custom HTML block by itself.","With Elementor, drag in an HTML widget and paste the same code."],["WordPress removes style and script tags for users who are not allowed to post raw HTML. An administrator account can."]):o==="wix"?d(uo(Ue(s).trim(),a),"html",`${s.name}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML.","Choose Code, paste this and press Update.",`Stretch the frame to full width and make it about ${t.size[1]}px tall.`],["Wix shows it inside a frame with a fixed height, so set the phone height separately."]):d(Ue(s),"html",`${s.name}.html`,["Paste it where the part should appear.",`All class names start with \u201C${s.name}\u201D, so they should not clash with your own styles.`])}var fo=e=>{let t=se(e.frames?.[0]||{}),o=e.frames?.[0]||{},n=[],s=(i,c)=>`${Math.round(i*10)/10}${c}`;o.opacity!=null&&+o.opacity!=1&&n.push(`Opacity ${o.opacity}`),t.x&&n.push(`Offset X ${s(t.x,t.unitX)}`),t.y&&n.push(`Offset Y ${s(t.y,t.unit)}`),Math.abs(t.scaleX-1)>.001&&n.push(`Scale ${Math.round(t.scaleX*100)/100}`),t.rotate&&n.push(`Rotate ${Math.round(t.rotate)}\xB0`);let a=o.filter?.match(/blur\(([\d.]+)px/);return a&&+a[1]&&n.push(`Blur ${a[1]}px`),n},Js=e=>fo({frames:[e.frames?.[e.frames.length-1]||{}]});function mo(e,t){let o=ue(e),n=oe(e),s=fo(e),a=Js(e),i=e.frames?.length||ae[e.id]?Mt(e):"",c=e.trigger==="hover"||e.trigger==="press"?"":Tt(e)||ae[e.id]?.js||"",d=t&&t.w>700,l=(h,u)=>u?`- ${h}: ${u}
`:"",p={view:"Play it once, the first time the element is about 20% inside the screen.",load:"Play it once when the page is ready.",hover:"Play it on pointer enter and reverse it smoothly on pointer leave. Give keyboard focus the same effect.",press:"Play it on pointer down and reverse it on release.",loop:"Run it without stopping. Pause it while the element is off screen.",scroll:"Tie the progress to the scroll position. It must run backward when the visitor scrolls up.",state:"Play it when the state changes, for example after a click.",pointer:"Follow the pointer while it is near, and return to rest when it leaves."}[e.trigger]||"Play it when the page is ready.";return`Recreate this animation for my site.

What it is
- Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
- Type: ${me(e).join(", ")}
- In plain words: ${e.says}

${t?`How the element looks
${l("Element",`${Ae(t.name)}, about ${t.w} by ${t.h}px`)}${l("Background",t.bg)}${l("Text colour",t.fg)}${l("Type",t.font&&`${t.font}, ${t.size}px, weight ${t.weight}`)}${l("Corners",t.radius)}${l("Border",t.border)}${l("Shadow",t.shadow)}`:`How the element looks
- [describe your element, or paste a screenshot]
`}
How it behaves
- Trigger: ${o.when}. ${p}
${s.length?`- Start state: ${s.join(", ")}
`:""}${a.length?`- End state: ${a.join(", ")}
`:s.length?`- End state: its normal look, with no offset
`:""}${o.changes.length?`- What changes: ${o.changes.map(([h,u,m])=>`${h} from ${u} to ${m}`).join("; ")}
`:""}${l("Duration",o.duration&&`${o.duration}${e.guessTiming?" (an estimate, tune it by eye)":""}`)}${l("Delay",o.delay)}${l("Delay between items",o.stagger)}${l("Easing",o.easing&&`${o.easing}${o.feels?` (${o.feels})`:""}`)}- How sure these values are: ${n.label}. ${n.text}

On other screens
- ${d?"On phones, shorten long travel to about half and keep the same timing.":"Keep the same motion on phones. Nothing may cause sideways scrolling."}
- ${e.trigger==="hover"||e.trigger==="pointer"?"Touch screens have no hover, so the element must look finished without the effect.":"If JavaScript fails, the element must still be visible in its end state."}
- With prefers-reduced-motion, show the end state at once.

How to build it
- Use the stack and naming already in my project. If there is none, use plain CSS and a few lines of JavaScript.
- Animate only transform, opacity, filter and clip-path where possible.
- Clean up listeners and observers when the element is removed.
- Use my own words and pictures, not the ones from the reference.
${i?`
Reference code to match:

\`\`\`css
${i}
\`\`\`
${c?`
\`\`\`js
${c}
\`\`\`
`:""}`:""}`}function _i(e){let t=jt(e).match(/<motion\.div([\s\S]*?)>\n/)?.[1].trim().replace(/\n\s*/g,`
            `);return t?`import type { ComponentType } from "react"

export function with${_e(e.id)}(Component): ComponentType {
    return (props) => (
        <Component
            {...props}
            ${t}
        />
    )
}
`:""}function Ce(e,t,{look:o,lifted:n,keep:s}={}){let a=Ct(e),i=e.frames?.length||e.id==="count-up"||ae[e.id]?Mt(e):"",c=Tt(e)||(ae[e.id]?.js&&!e.frames?.length?ae[e.id].js:""),d=!e.frames?.length&&ae[e.id],l=/^import /m.test(c),p=`${i?`<style>
${i}
</style>`:""}${c?`
<script${l?' type="module"':""}>
${l?c.replace(/from "(lenis|lottie-web)"/,'from "https://esm.sh/$1"'):c}
<\/script>`:""}`.trim(),h=e.guessTiming?["The start state is exact. The time and speed curve are inferred, because they sit inside JavaScript. Use Record motion to measure them."]:d&&e.source!=="Reference"?["Reconstructed. This is a standard way to build the effect, not the code of the site."]:[],u=ue(e),m=fo(e),g=Js(e),y=ki[e.trigger],w=(f,x,M,b)=>({code:f,lang:x,file:M,steps:b,notes:h}),v=[m.length&&`Start: ${m.join(", ")}`,g.length&&`End: ${g.join(", ")}`,u.duration&&`Duration ${u.duration}`,u.easing&&`Easing ${u.easing}`,u.stagger&&`Stagger ${u.stagger}`].filter(Boolean).join(". ");if(t==="prompt"||!p)return w(mo(e,o),"text",`${a}-prompt.txt`,["Copy the prompt and paste it into your AI tool.","Say which element should move."]);if(t==="js")return w(Go(e)+`
`,"js",`${a}.js`,[d?"Use it with the HTML and CSS from the other tabs.":`Give your element the class \u201C${a}\u201D.`,"Load the file at the end of the page. No library needed"+(l?", apart from the one on the first line.":".")]);if(t==="react")return w(qo(e)+`
`,"jsx",`${_e(e.id)}.jsx`,["Save it in your components folder and wrap your element in it.",...l?["Install the package on the first line once."]:["It needs no extra package."]]);if(t==="motion")return w(jt(e)+`
`,"jsx",`${_e(e.id)}.motion.jsx`,["Install it once: npm install motion. This is the new name of Framer Motion.","Wrap your element in the component below."]);if(t==="page")return w(Ci(e,{lifted:n,keep:s,tag:p}),"html",`${a}.html`,["Open the file in any browser. HTML, CSS and JavaScript are all inside."],n);if(t==="gsap")return w(Uo(e)+`
`,"js",`${a}.gsap.js`,["Load GSAP on the page first.",`Give your element the class \u201C${a}\u201D.`]);if(t==="webflow")return w(p+`
`,"html",`${a}.html`,[`Select your element and give it the class \u201C${a}\u201D.`,"Drop a Code Embed on the page and paste this code.",...y&&v?[`To build it without code, open Interactions, choose \u201C${y[0]}\u201D and enter: ${v}.`]:[]]);if(t==="framer"){let f=d?"":_i(e);return w((f||p)+`
`,f?"jsx":"html",`with${_e(e.id)}.tsx`,[...y&&v?[`Without code: select the layer, add an effect, choose ${y[1]} and enter: ${v}.`]:[],...f?["With code: create an override file in Assets, then Code, and paste this.",`Select the layer, open Code Overrides and pick with${_e(e.id)}.`]:["Add an Embed component and paste this code."]])}return t==="shopify"?w(p+`
`,"html",`${a}.liquid`,["In the theme editor, add a Custom Liquid section to the page.","Paste this code.",`Add the class \u201C${a}\u201D to the element that should move.`]):t==="wordpress"?w(`<!-- wp:html -->
${p}
<!-- /wp:html -->
`,"html",`${a}-wordpress.html`,["Paste this on an empty line in the block editor.",`Select the block that should move. Under Advanced, add \u201C${a}\u201D to Additional CSS class(es).`,`With Elementor, put \u201C${a}\u201D in Advanced, then CSS Classes.`]):t==="wix"?w(i+`
`,"css",`${a}.css`,[`In Wix Studio, turn on code and add this to global.css. Then give your element the custom class \u201C${a}\u201D.`,`In the classic Wix editor, open Animations & Effects and use these values: ${v||e.name}.`]):w((e.trigger==="hover"||!c?i:`${i}

/* JavaScript
${c.replace(/\*\//g,"* /")}
*/`)+`
`,"css",`${a}.css`,[`Give your element the class \u201C${a}\u201D.`,...c?["Put the JavaScript part in a script tag at the end of the page."]:[]])}function Si(e,t){let o=/^(CSS animation|Hover rule)$/.test(t.source),n=t.id,s=a=>{if(!a||typeof a=="string"||!a.attrs)return a;let{"data-el":i,...c}=a.attrs;return i!=null&&!o&&(c["data-motion"]=n),{...a,attrs:c,kids:a.kids?.map(s)}};return{...e,name:"element",css:e.css.map(a=>({...a,selector:a.selector.replace(/\.stage\b/g,".element")})),tree:s(Ks(e.tree)),motions:o?[]:[{key:n,name:t.name,trigger:{state:"load",press:"hover"}[t.trigger]||t.trigger,frames:t.frames,duration:t.duration||600,delay:Math.round(t.delay||0),stagger:Math.round(t.stagger||0),easing:t.easing||"ease-out",loop:t.iterations===-1,direction:t.direction,guess:!!t.guessTiming}]}}var Ks=e=>!e||typeof e=="string"||!e.attrs?e:{...e,attrs:e.attrs.class?{...e.attrs,class:e.attrs.class.replace(/\bstage\b/g,"element")}:e.attrs,kids:e.kids?.map(Ks)};function Ci(e,{lifted:t,keep:o,tag:n}){let s=Ct(e),a=e.on&&Mi(e.on)||e.name;if(t&&e.frames?.length)return uo(`<style>body { margin: 0; min-height: 100vh; display: grid; align-content: center; padding: ${e.trigger==="scroll"?"100vh 40px":"40px"}; box-sizing: border-box; }</style>
${Se({name:e.name},Si(t,e),"html",{keep:o}).code.trim()}`,e.name);let i=ae[e.id],c=a.split(/\s+/).slice(0,8),d=e.stagger>0||e.pieces>2,l=d?`<p class="row">${c.map((p,h)=>`<span class="${s}" style="--i: ${h}">${le(p)}</span>`).join(" ")}</p>`:e.id==="marquee"?`<div class="marquee-frame"><div class="marquee">${"<span>Your logos or words</span>".repeat(8)}</div></div>`:e.id==="count-up"?`<span data-count="${He(e.numbers?.[1]||"1,200")}">${le(e.numbers?.[1]||"1,200")}</span>`:`<div class="box ${s}">${e.onChild?`<span>${le(e.name)}</span>`:le(e.name)}</div>`;return uo(`<style>
body { font: 500 18px/1.5 system-ui, sans-serif; color: #171717;${i&&!/^(magnetic|custom-cursor)$/.test(e.id)?"":" min-height: 100vh; display: grid; place-content: center;"} }
${e.id==="magnetic"?`.magnetic { padding: 14px 26px; border: 0; border-radius: 99px; background: #171717; color: #fff; font: inherit; }
`:""}${e.trigger==="scroll"&&!i?`body { padding: 100vh 0; }
`:""}.box { padding: 28px 40px; border-radius: 12px; background: #f1f1f1; }
.row span { display: inline-block; }
.marquee span { margin-right: 48px; white-space: nowrap; }
</style>
${e.id==="custom-cursor"?`<p>Move the pointer here</p>
`:""}${i?i.html:l}
${n}`,e.name)}var Mi=e=>/^[a-z][a-z0-9-]*$/.test(e)?"":e,ge=e=>{let t=!e.frames?.length&&ae[e.id],o=[["css","CSS"],["js","JavaScript"],["react","React"],["motion","Framer Motion"],["gsap","GSAP"],["page","HTML page"]];return e.frames?.length||e.id==="count-up"?o:t?o.filter(([n])=>n==="gsap"||n==="motion"?t[n]:!0):[]},Zs=e=>ge(e).length?[["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"]]:[];function $t(e,t){let o=e.id,n=`.${o}${e.pseudo||""} {
${e.css.split(`
`).map(a=>"  "+a).join(`
`)}
}
`,s=(a,i,c,d)=>({code:a,lang:i,file:c,steps:d,notes:[]});if(t==="css")return s(n,"css",`${o}.css`,[`Give your element the class \u201C${o}\u201D.`]);if(t==="react"){let a=e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(Boolean).map(i=>{let c=i.indexOf(":");return`  ${i.slice(0,c).trim().replace(/^-(webkit)-/,"$1-").replace(/-(\w)/g,(l,p)=>p.toUpperCase()).replace(/^webkit/,"Webkit")}: ${JSON.stringify(i.slice(c+1).trim())},`});return s(`const style = {
${a.join(`
`)}
};

<div style={style}>\u2026</div>
`,"jsx",`${o}.jsx`,["Spread the style onto your own element."])}return t==="platform"?s(`<style>
${n}</style>
`,"html",`${o}.html`,[`Give your element the class \u201C${o}\u201D.`,"Webflow: paste this in a Code Embed on the same page.","WordPress: paste only the CSS in Appearance, Customize, Additional CSS. Add the class under Advanced.","Shopify: paste it in a Custom Liquid section.","Wix Studio: paste only the CSS in global.css.","Framer: add an Embed or a code component, because layers cannot take a class."]):s(`Give my element this look.

Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
What it is: ${e.says}
${e.why?.length?`Seen on the reference: ${e.why.join(" ")}
`:""}${e.colours?.length?`Colours: ${e.colours.join(", ")}
`:""}
Reference CSS:

\`\`\`css
${n.trim()}
\`\`\`

Apply it to: [name the element here]
Swap the colours for mine if I have given you a palette.
`,"text",`${o}-prompt.txt`,["Copy the prompt and paste it into your AI tool."])}var Qs=[["prompt","AI prompt"],["css","CSS"],["react","React"],["platform","Site builders"]];var Ve=e=>e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"");var Ti=String.raw`(() => {
  const D = JSON.parse(document.getElementById('data').textContent), all = [...document.querySelectorAll('[data-el]')].sort((a, b) => a.dataset.el - b.dataset.el), at = new Map(all.map((e) => [+e.dataset.el, e])), M = D.motion;
  let anims = [], words = [], t = 0, on = false, rate = 1, last = 0, told = 0;
  const dur = M ? (M.trigger === 'scroll' ? 1800 : Math.max(60, M.duration || 600)) : D.to - D.from, loop = !!M && M.iterations === -1, mirror = !!M && !loop && /^(hover|press|scroll)$/.test(M.trigger), hold = M && M.trigger === 'scroll' ? 400 : 600;
  const step = M && M.stagger > 0 ? M.stagger : 0, wait = M ? Math.min(M.delay || 0, 800) : 0, run = dur * (M && M.iterations > 1 ? M.iterations : 1) + step * Math.max(0, all.length - 1), total = !M ? dur : loop ? dur * (/alternate/.test(M.direction || '') ? 2 : 1) : mirror ? run * 2 + hold : wait + run;
  const add = (el, frames, o) => { const go = (x) => { const a = el.animate(frames, { fill: 'both', ...x }); a.pause(); anims.push(a); }; try { go(o); } catch { try { go({ ...o, easing: 'ease' }); } catch { /* a value this browser cannot animate */ } } };
  const digits = (s) => parseFloat(String(s).replace(/[^\d.-]/g, '')) || 0;
  function build() {
    clear();
    if (!M) { D.tracks.forEach((k, i) => { const el = at.get(i); if (!el) return; if (k.props.length) add(el, k.keys.map((x) => { const f = { offset: Math.min(1, Math.max(0, x.t / D.full)) }; for (const p of k.props) if (x[p] !== '') f[p] = x[p]; return f; }), { duration: D.full, easing: 'linear' }); if (k.texts.length) words.push({ el, was: el.textContent, say: (n) => { let s = k.texts[0][1]; for (const [x, y] of k.texts) if (x <= n) s = y; return s; } }); }); return; }
    if (M.numbers) { const [a, b] = M.numbers.map(digits), el = all[0]; if (el) words.push({ el, was: el.textContent, say: (n) => String(M.numbers[1]).replace(/[\d.,]+/, () => { const p = 1 - (1 - Math.min(1, n / dur)) ** 3, v = a + (b - a) * p; return /\.\d/.test(M.numbers[1]) ? v.toFixed(1) : Math.round(v).toLocaleString('en-US'); }) }); return; }
    if (M.typed) { const el = all[0]; if (el) { const s = el.textContent; words.push({ el, was: s, say: (n) => s.slice(0, Math.round(s.length * Math.min(1, n / dur))) }); } return; }
    const each = M.source === 'CSS animation' || M.frames.some((f) => f.easing), frames = M.frames.map((f) => ({ ...f, ...(each && !f.easing && { easing: M.easing || 'ease' }) }));
    all.forEach((el, i) => add(el, frames, { duration: dur, delay: (mirror || loop ? 0 : wait) + i * step, easing: each || M.trigger === 'scroll' ? 'linear' : M.easing || 'ease', iterations: loop ? Infinity : M.iterations > 1 ? M.iterations : 1, direction: M.direction || 'normal', ...(M.pseudo && { pseudoElement: M.pseudo }) }));
  }
  function clear() { anims.forEach((a) => a.cancel()); anims = []; words.forEach((w) => { w.el.textContent = w.was; }); words = []; }
  const place = () => { const n = !M ? D.from + t : mirror ? (t <= run ? t : t <= run + hold ? run : Math.max(0, run - (t - run - hold))) : t; for (const a of anims) a.currentTime = Math.min(n, loop ? n : 1e7); for (const w of words) { const s = w.say(n); if (w.el.textContent !== s) w.el.textContent = s; } };
  const tell = () => parent.postMessage({ player: true, t: loop ? t % total : t, total, on, loop }, '*');
  const tick = (now) => { if (!on) return; if (last) t += (now - last) * rate; last = now; if (!loop && t >= total) { t = total; on = false; } place(); if (!on || now - told > 60) { told = now; tell(); } if (on) requestAnimationFrame(tick); };
  const play = () => { if (!loop && t >= total) t = 0; if (!anims.length && !words.length) build(); on = true; last = 0; place(); requestAnimationFrame(tick); };
  const act = { play, pause() { on = false; tell(); }, replay() { t = 0; if (!on) play(); else place(); }, reset() { on = false; t = 0; clear(); tell(); }, seek(m) { on = false; if (!anims.length && !words.length) build(); t = Math.max(0, Math.min(total, m.t)); place(); tell(); }, rate(m) { rate = m.rate; } };
  addEventListener('message', (e) => { if (e.source === parent && act[e.data?.cmd]) act[e.data.cmd](e.data); });
  const size = () => parent.postMessage({ player: true, h: Math.ceil(document.getElementById('stage').getBoundingClientRect().height) }, '*'); new ResizeObserver(size).observe(document.getElementById('stage')); size();
  if (D.auto) setTimeout(play, 350); else tell();
})()`,ji=e=>JSON.stringify(e).replace(/</g,"\\u003c"),sa=(e,t,{bg:o,w:n,pad:s})=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;overflow:hidden;background:${o}}#stage{width:${n+s[0]*2}px;padding:${s[1]}px ${s[0]}px;box-sizing:border-box}#stage>.fit{width:${n}px;max-width:none}#stage *,#stage *::before,#stage *::after{animation:none!important;transition:none!important}</style></head><body><div id="stage"><div class="fit">${e}</div></div><script id="data" type="application/json">${ji(t)}<\/script><script>${Ti}<\/script></body></html>`,ea=e=>/^[a-z0-9#(),.%\s/-]+$/i.test(e||"")?e:"#fff",ta=e=>{let t=(e.frames||[]).map(n=>se(n)),o=(n,s)=>s==="%"?Math.abs(n)*1.2:Math.abs(n);return[Math.min(90,20+Math.max(0,...t.map(n=>o(n.x,n.unitX)))),Math.min(90,20+Math.max(0,...t.map(n=>o(n.y,n.unit))))].map(Math.round)},oa="width:220px;height:120px;border-radius:10px;background:#171717";function na(e){let t=(o,n=320,s=160)=>({body:`<div style="width:${n}px;height:${s}px;display:grid;place-items:center;font:600 34px/1.2 Inter,system-ui,sans-serif;color:#171717;letter-spacing:-.02em">${o}</div>`,w:n,bg:"#fafafa",pad:[20,20]});if(e.id==="marquee")return t(`<div style="width:320px;overflow:hidden"><div data-el="0" style="display:flex;width:max-content">${Array.from({length:16},(o,n)=>`<i style="flex:none;width:72px;height:44px;margin-right:14px;border-radius:8px;background:${n%8%3?"#171717":"#9a9a9a"}"></i>`).join("")}</div></div>`);if(e.id==="line-draw")return t('<svg width="220" height="90" viewBox="0 0 220 90" fill="none" stroke="#171717" stroke-width="5" stroke-linecap="round"><path data-el="0" pathLength="1" stroke-dasharray="1" d="M8 70C40 8 70 8 84 48s44 34 62-6 46-34 66-6"/></svg>');if(e.id==="count-up")return t('<span data-el="0" style="font-variant-numeric:tabular-nums">1,200</span>');if(/^(spin|loading)$/.test(e.id))return t('<i data-el="0" style="width:52px;height:52px;border-radius:50%;border:6px solid #d0d0d0;border-top-color:#171717;box-sizing:border-box"></i>');if(/shimmer|gradient-shift/.test(e.id))return t(`<i data-el="0" style="width:260px;height:64px;border-radius:10px;background:linear-gradient(90deg,${e.id==="shimmer"?"#e2e2e2 25%,#f8f8f8 40%,#e2e2e2 60%":"#171717,#8a8a8a,#e2e2e2,#171717"}) 0 0/300% 100%"></i>`);if(/^hover-underline$/.test(e.id))return t('<span style="display:grid">A link<i data-el="0" style="height:3px;background:#171717;transform-origin:left"></i></span>');if(/^text-|typewriter/.test(e.id)){let o=e.id==="text-split"||e.id==="text-mask"?"One word at a time".split(" "):["Words you can read"];return t(`<span style="display:flex;gap:.26em">${o.map((n,s)=>`<span style="display:block;${e.id==="text-mask"?"overflow:hidden":""}"><b data-el="${s}" style="display:block;font-weight:600">${n}</b></span>`).join("")}</span>`,360)}return e.stagger?t(`<span style="display:flex;gap:12px">${[0,1,2,3].map(o=>`<i data-el="${o}" style="width:62px;height:88px;border-radius:9px;background:#171717"></i>`).join("")}</span>`):t(`<i data-el="0" style="${e.id==="progress-bar"?"width:280px;height:8px;border-radius:8px;background:#171717;transform-origin:left":/ping|orbit|bounce|blink/.test(e.id)?"width:36px;height:36px;border-radius:50%;background:#171717":/colour/.test(e.id)?oa.replace("#171717","#e8e8e8"):oa}"></i>`)}var Ii=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),aa=e=>!!(e.frames?.length||e.numbers||e.typed);function ra({motion:e,stage:t,thumb:o,recording:n}){let s=n?n.lifted:t?.lifted,a=n?n.look:t?.look;if(s)return{body:Se({name:"Stage"},{...s,motions:[]},"html",{keep:!0}).code,w:s.size[0],h:s.size[1],view:s.view,bg:ea(a?.behind),pad:n?[32,32]:ta(e),real:!0};if(e?.source==="Reference")return{...na(e),h:160,sample:!0};if(o&&e&&!t?.hidden&&!t?.missing){let i=Math.min(a?.w||e.w||360,1200);return{body:`<img data-el="0" alt="" src="${Ii(o)}" style="display:block;width:${i}px;height:auto">`,w:i,h:a?.h||e.h||200,bg:ea(a?.behind),pad:ta(e),picture:!0}}return e&&t?{...na(e),h:160,stand:t.hidden?"hidden on the page right now":t.big?"too large to copy":"not on the page right now"}:null}var Pi=e=>({id:e.id,trigger:e.trigger,frames:e.frames,duration:e.duration,delay:e.delay,easing:e.easing,stagger:e.stagger,iterations:e.iterations,direction:e.direction,source:e.source,pseudo:e.pseudo||"",numbers:e.numbers,typed:e.typed});function ia(e){let t=e.data.recording,o=ra({recording:t});return sa(o.body,{tracks:t.tracks,from:t.from,to:t.to,full:t.full,auto:!0},o).replace("<head>",`<head><title>${e.name.replace(/[<&]/g,"")}</title>`).replace("</body>",`<button style="position:fixed;right:16px;bottom:16px;font:500 14px system-ui;padding:9px 14px;border:0;border-radius:8px;background:#171717;color:#fff;cursor:pointer" onclick="postMessage({cmd:'replay'},'*')">Replay</button></body>`)}var Ei=e=>e<9950?`${(e/1e3).toFixed(2)}s`:`${(e/1e3).toFixed(1)}s`;function xt({motion:e,stage:t,thumb:o,recording:n,tall:s,waiting:a}){let i=ee(null),c=ee(null),[d,l]=k(0),[p,h]=k(0),[u,m]=k({t:0,total:1,on:!1}),[g,y]=k(1);B(()=>{let F=new ResizeObserver(([L])=>l(L.contentRect.width));return F.observe(i.current),()=>F.disconnect()},[]);let w=K(()=>ra({motion:e,stage:t,thumb:o,recording:n}),[e,t,o,n]),v=K(()=>w&&sa(w.body,n?{tracks:n.tracks,from:n.from,to:n.to,full:n.full,auto:!matchMedia("(prefers-reduced-motion: reduce)").matches}:{motion:Pi(e),auto:!matchMedia("(prefers-reduced-motion: reduce)").matches},w),[w]),f=(F,L)=>c.current?.contentWindow?.postMessage({cmd:F,...L},"*");if(B(()=>{h(0),y(1);let F=L=>{!c.current||L.source!==c.current.contentWindow||(L.data?.ready&&c.current.contentWindow.postMessage({html:v},"*"),L.data?.player&&(L.data.h?h(Math.min(5e3,L.data.h)):m(L.data)))};return addEventListener("message",F),()=>removeEventListener("message",F)},[v]),!w)return r("div",{class:"player",children:r("div",{class:"player-view player-empty",ref:i,children:a?r("p",{role:"status",children:"Copying the element from the page"}):r("p",{children:"The element is not on the page right now, so it cannot be shown."})})});let x=w.w+w.pad[0]*2,M=p||w.h+w.pad[1]*2,b=n||w.sample||w.stand?0:e?.id==="marquee"?.7:M*(d/x)<70?Math.min(.6,90/M):0,I=d?Math.min(1,Math.max(b,d/x),(s?460:300)/M):1,we=u.total||1;return r("div",{class:"player",children:[r("div",{class:"player-view",ref:i,style:{height:`${Math.max(90,Math.round(M*I))}px`,background:w.bg},children:d>0&&r("iframe",{ref:c,title:"Motion preview",src:"preview.html",tabIndex:-1,style:{width:`${Math.max(x,w.view?.[0]||0)}px`,height:`${Math.max(M,w.view?.[1]||0)}px`,transform:`scale(${I})`,left:`${Math.max(0,(d-x*I)/2)}px`,top:`${Math.max(0,(90-M*I)/2)}px`}},v.length+(w.real?"r":"s"))}),r("div",{class:"player-line",children:[r("input",{type:"range",min:"0",max:Math.round(we),value:Math.round(u.t),"aria-label":"Position in the animation",onInput:F=>f("seek",{t:+F.currentTarget.value})}),r("output",{children:Ei(u.t)})]}),r("div",{class:"player-bar",children:[r(j,{small:!0,primary:!0,icon:u.on?"pause":"play",onClick:()=>f(u.on?"pause":"play"),children:u.on?"Pause":"Play"}),r(j,{small:!0,quiet:!0,icon:"repeat",onClick:()=>f("replay"),children:"Replay"}),r(j,{small:!0,quiet:!0,icon:"undo","data-tip":"Back to how it normally looks",onClick:()=>{f("reset")},children:"Reset"}),r("span",{class:"grow"}),r(W,{items:[[1,"1\xD7"],[.25,"Slow"]],value:g,onChange:F=>{y(F),f("rate",{rate:F})},label:"Speed"})]}),r("p",{class:"player-note",children:[w.stand?`The element is ${w.stand}. A plain shape shows the exact values.`:w.sample?"A neutral shape. Select an element on a page to see the motion on the real thing.":w.picture?`Played on a picture of the element${t?.big?", because it is too large or too complex to copy":""}.`:n?"Rebuilt from the values measured while you recorded.":`The real element from the page${I<.98?`, shown at ${Math.round(I*100)}%`:""}${x*I>d+2?" and cut at the side":""}.`,e?.trigger==="scroll"&&!w.sample?" On the site the scrollbar drives it. Here it plays by itself.":""]})]})}var la=e=>/^(magnetic|custom-cursor|pin)$/.test(e.id);function ca({motion:e}){let t=ee(null),o=K(()=>Ce(e,"page").code,[e.id]);return B(()=>{let n=s=>{t.current&&s.source===t.current.contentWindow&&s.data?.ready&&t.current.contentWindow.postMessage({html:o},"*")};return addEventListener("message",n),()=>removeEventListener("message",n)},[o]),r("div",{class:"player",children:[r("iframe",{class:"try",ref:t,title:`Try: ${e.name}`,src:"preview.html"}),r("p",{class:"player-note",children:[e.id==="pin"?"Scroll inside the box to try it.":"Move the pointer inside the box to try it.",e.source==="Reference"?"":" This is the standard version, not the code of the site."]})]})}var H=e=>String(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"item",Ai={"image/png":"png","image/webp":"webp","image/jpeg":"jpg","image/svg+xml":"svg","image/gif":"gif","image/avif":"avif","video/mp4":"mp4","video/webm":"webm"},Fi=async e=>{try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)return null;let o=await t.blob();return o.size&&o.size<25e6?o:null}catch{return null}};async function Ge(e,t,o){if(!o)return!1;let n=await Fi(o),s=n&&Ai[n.type];return s?(e.push({name:`${t}.${s}`,text:n}),!0):!1}var bt=()=>{let e=new Map;return t=>{let o=(e.get(t)||0)+1;return e.set(t,o),o>1?`${t}-${o}`:t}},ce=(e,t)=>t.map(o=>({...o,name:`${e}/${o.name}`})),Li=e=>{let t=new Map;for(let o of e){let n=o.name.split("/"),s=n.slice(0,-1).join("/")||".";(t.get(s)||t.set(s,[]).get(s)).push(n.at(-1))}return[...t].map(([o,n])=>`- ${o==="."?"Top level":`\`${o}/\``}: ${n.slice(0,8).join(", ")}${n.length>8?` and ${n.length-8} more`:""}`).join(`
`)},zi=e=>`# ${e.name}

${e.says}

${Oe(e).map(([t,o])=>`- ${t}: ${o}`).join(`
`)}
- How sure: ${oe(e).label}. ${oe(e).text}
`;function Fe(e,{look:t,lifted:o}={}){let n=[];for(let[s]of ge(e)){let a=Ce(e,s,{look:t,lifted:o,keep:!0});a.code.trim()&&n.push({name:a.file,text:a.code})}return n.push({name:"prompt.txt",text:mo(e,t)},{name:"about.md",text:zi(e)}),n}function Bi(e){let t=bt();return(e.icons||[]).filter(o=>o.markup).slice(0,120).map(o=>({name:`${t(H(o.hint||(o.logo?"logo":"icon")))}.svg`,text:`${Ve(o.markup)}
`}))}var pa=e=>(e.images||[]).filter(t=>/^https?:/.test(t.src)).slice(0,40);async function Ri(e){let t=[];return await Promise.all(pa(e).map((o,n)=>Ge(t,`picture-${String(n+1).padStart(2,"0")}`,o.src))),t.sort((o,n)=>o.name.localeCompare(n.name))}async function go(e,{shot:t,pictures:o}={}){let n=[],s=(l,p)=>n.push({name:l,text:p}),a=bt();s("tokens/design-tokens.json",Xt(e)),s("tokens/variables.css",ft(e)),s("tokens/_variables.scss",Vt(e)),s("tokens/tailwind.config.js",qt(e)),s("tokens/tailwind-v4.css",Gt(e)),s("tokens/palette.json",Yt(e)),s("tokens/figma-variables.json",Jt(e)),s("tokens/tokens-studio.json",Kt(e)),s("components/components.css",Zt(e)),s("components/theme.jsx",eo(e)),n.push(...ce("components/html",An(e,"html")));for(let l of(e.motion||[]).filter(p=>ge(p).length).slice(0,24))n.push(...ce(`animations/${a(H(l.name))}`,Fe(l)));n.push(...ce("assets/icons",Bi(e)));let i=pa(e);i.length&&s("assets/pictures.md",`# Pictures on ${e.host}

These belong to the site or its photographers. Use them as reference and put your own in place.

${i.map(l=>`- ${l.w} by ${l.h}px: ${l.src}`).join(`
`)}
`);let c=o?await Ri(e):[];n.push(...ce("assets/pictures",c));let d=await Ge(n,"screenshots/page",t);return s("style-guide.html",Qt(e)),s("DESIGN.md",Je(e,{full:!0})),n.sort((l,p)=>l.name.localeCompare(p.name)),n.push({name:"README.md",text:`# Design pack: ${e.site}

Read from ${e.url} on ${new Date().toISOString().slice(0,10)} with Whatsit.

## Start here

- Open \`style-guide.html\` in a browser to see everything on one page.
- Give \`DESIGN.md\` to an AI builder, or to a teammate.
- Link \`tokens/variables.css\` first, then \`components/components.css\`.

## What is inside

${Li(n)}

## Figma

- \`tokens/figma-variables.json\`: open the Variables window in Figma, make a collection and drag the file in. No plugin needed. Figma takes colours, numbers and font names this way.
- \`tokens/tokens-studio.json\`: for the free Tokens Studio plugin. It also carries text styles, shadows and borders.

## Good to know

- Values are measured on the live page. Check important ones before you build on them.
- Fonts, logos and pictures belong to their owners. This pack does not give you a licence for them.${d?"":`
- No screenshot is inside, because the page was not open when this pack was made.`}${o?`
- ${c.length} of ${i.length} pictures could be downloaded.`:""}
`}),ce("design-pack",n)}var yo=e=>{let t=e.data.recording;return JSON.stringify({app:"whatsit",kind:"motion-recording",name:e.name,page:{title:t.title,url:t.url},element:{name:t.target.name,selector:t.target.sel,text:t.target.text},recorded:t.began,lengthMs:t.full,playedRangeMs:[t.from,t.to],framesPerSecond:t.fps,screen:t.screen,note:e.note||"",motions:e.data.motion.map(o=>({name:o.name,trigger:o.trigger,facts:Object.fromEntries(Oe(o)),keyframes:o.frames})),events:t.events,changes:t.changes,timeline:t.tracks.map(o=>({element:o.label,properties:o.props,keyframes:o.keys,...o.texts.length&&{text:o.texts}}))},null,2)+`
`};async function wo(e){let t=[{name:"recording.json",text:yo(e)}],o=bt();e.data.recording.lifted&&t.push({name:"replay.html",text:ia(e)});for(let n of e.data.motion)ge(n).length&&t.push(...ce(`code/${o(H(n.name))}`,Fe(n,{look:e.data.recording.look})));for(let[n,s]of(e.data.frames||[]).entries())await Ge(t,`frames/${String(n+1).padStart(2,"0")}-${Math.round(s.t)}ms`,s.src);return await Ge(t,"preview",e.thumb),t}async function vo(e){let t=e.data;if(e.kind==="style")return go(t,{shot:e.thumb});if(e.kind==="recording")return wo(e);let o=[];if(await Ge(o,"screenshot",t.src||e.thumb),e.kind==="motion"&&o.push(...Fe(t,{look:t.stage?.look,lifted:t.stage?.lifted})),e.kind==="part"&&t.lifted){let n={...e,...t,name:e.partName||e.name};for(let s of["html","react"]){let a=Se(n,t.lifted,s,{keep:!0});o.push({name:a.file,text:a.code})}o.push({name:"prompt.txt",text:ho(n,t.lifted)}),t.figma?.svg&&o.push({name:"figma.svg",text:t.figma.svg});for(let[s,a]of(t.motion||[]).filter(i=>ge(i).length).entries())o.push(...ce(`animations/${s+1}-${H(a.name)}`,Fe(a)))}if(e.kind==="look")for(let n of["css","react"]){let s=$t(t,n);o.push({name:s.file,text:s.code})}return e.kind==="icon"&&t.markup&&o.push({name:`${H(e.name)}.svg`,text:`${Ve(t.markup)}
`}),o.push({name:"README.md",text:`# ${e.name}

${e.says||""}

From [${e.title||e.host}](${e.url}), saved ${new Date(e.created||Date.now()).toISOString().slice(0,10)}.
${e.note?`
${e.note}
`:""}`}),o}var Oi={site:"websites",section:"sections",component:"components",motion:"animations",recording:"recordings",style:"design-systems",extra:"effects-and-icons"};async function ud(e,t,o){let n=[],s=bt();for(let a of t){let i=`${Oi[o(a)]}/${s(H(`${a.name}-${a.host}`))}`;n.push(...ce(i,await vo(a)))}return n.push({name:"README.md",text:`# ${e}

${t.length} ${t.length===1?"thing":"things"} from the Whatsit library.

${t.map(a=>`- ${a.name}, from ${a.url}`).join(`
`)}
`}),ce(H(e),n)}function Ni({easing:e}){let t=e||"ease",o=Ho[t]||t.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number),n=t.match(/^linear\((.+)\)$/)?.[1].split(",").map(c=>c.trim().split(/\s+/)),s=o?Array.from({length:41},(c,d)=>[d/40,Wo(o,d/40)]):(n||[]).map(([c,d],l,p)=>[d?parseFloat(d)/100:l/(p.length-1),+c]);if(s.length<3)return null;let a=c=>6+c*88,i=c=>74-c*48;return r("svg",{class:"curve",viewBox:"0 0 100 80",role:"img","aria-label":`Speed curve for ${e}`,children:[r("path",{d:`M6 ${i(0)}H94M6 ${i(1)}H94`}),r("polyline",{points:s.map(([c,d])=>`${a(c).toFixed(1)},${i(d).toFixed(1)}`).join(" ")})]})}var $o=({m:e})=>{let t=oe(e);return r("span",{class:`proof proof-${t.level}`,"data-tip":t.text,children:t.label})};function xo({m:e}){let t=Oe(e),o=oe(e);return r(P,{children:[r("table",{class:"table",children:r("tbody",{children:[t.map(([n,s])=>r("tr",{children:[r("th",{scope:"row",children:n}),r("td",{children:s})]},n)),r("tr",{children:[r("th",{scope:"row",children:"Confidence"}),r("td",{children:o.level==="none"?"Reference only":zs[o.level]})]})]})}),e.easing&&e.trigger!=="scroll"&&e.frames?.length>0&&r("figure",{class:"curve-row",children:[r(Ni,{easing:e.easing}),r("figcaption",{children:[r("span",{children:"Speed curve"}),r("code",{children:e.easing.replace(/^(linear\(.{44}).*/,"$1\u2026)")})]})]}),r(U,{children:o.text})]})}var da=e=>{try{return localStorage.getItem(e)}catch{return null}},Di=(e,t)=>{try{localStorage.setItem(e,t)}catch{}};function bo({m:e,stage:t,tall:o}){let n=ge(e),s=Zs(e),a=[...n,...s],[i,c]=k(()=>a.some(g=>g[0]===da("motion-code"))?da("motion-code"):"css"),[d,l]=k(!1);if(!a.length)return r(_,{title:"Code",children:r("p",{class:"soft",children:"This motion could not be read well enough to write code for it. Press Record motion and play it once, then the values can be measured."})});let p=a.some(g=>g[0]===i)?i:a[0][0],h=n.some(g=>g[0]===p)?"code":"build",u=g=>{c(g),Di("motion-code",g)},m=K(()=>{try{return Ce(e,p,{look:t?.look,lifted:t?.lifted,keep:d})}catch(g){return console.error(g),null}},[e,p,t,d]);return r(_,{title:"Code",aside:r(W,{items:[["code","Code"],["build","Site builders"]],value:h,onChange:g=>u((g==="code"?n:s)[0][0]),label:"Kind of code"}),children:r("div",{class:"take",children:[r(W,{wrap:!0,items:h==="code"?n:s,value:p,onChange:u,label:"Format"}),m?r(P,{children:[r("ol",{class:"steps",children:m.steps.map(g=>r("li",{children:g},g))}),r("div",{class:"take-code",children:[r(ke,{text:m.code,max:o?420:240}),r("div",{class:"take-bar",children:[r(Q,{primary:!0,text:m.code,children:"Copy code"}),r(j,{icon:"download",onClick:()=>X(m.file,m.code),children:"Download"})]})]}),m.lifted!==void 0&&p==="page"&&t?.lifted&&r("label",{class:"toggle",children:[r("input",{type:"checkbox",checked:d,onChange:g=>l(g.currentTarget.checked)}),r("span",{children:["Keep the original words and pictures",r("small",{children:"Off: you get neutral text and grey pictures, ready for your own."})]})]}),m.notes.map(g=>r(U,{children:g},g))]}):r(U,{tone:"warn",children:"This format could not be written. Try another one."}),r(j,{icon:"archive",onClick:()=>ie(`${H(e.name)}-motion`,Fe(e,{look:t?.look,lifted:t?.lifted})),children:"Download every format as a zip"})]})})}function ko({m:e,stage:t,tall:o}){let n=K(()=>Ce(e,"prompt",{look:t?.look}),[e,t]);return r(_,{title:"AI recreation prompt",children:r("div",{class:"take",children:[r("p",{class:"soft",children:"Paste it into Claude, ChatGPT, Cursor, v0 or Lovable. It carries the look, the timing and the rules for other screens."}),r("div",{class:"take-code",children:[r(ke,{text:n.code,max:o?360:200}),r("div",{class:"take-bar",children:[r(Q,{primary:!0,text:n.code,children:"Copy prompt"}),r(j,{icon:"download",onClick:()=>X(`${H(e.name)}-prompt.txt`,n.code),children:"Download"})]})]})]})})}var Hi=({q:e,m:t})=>r("ul",{class:"links",children:Bs(e,t).map(o=>r("li",{children:r("a",{href:o.url,target:"_blank",rel:"noreferrer",children:[r("b",{children:o.label}),r("small",{children:o.why}),r(D,{name:"external",size:13})]})},o.id))});function qe({m:e}){let t=e.find||`${e.name.toLowerCase()} animation`,[o,n]=k(t);return B(()=>n(t),[t]),r(_,{title:"Explore Similar Motion",children:r("div",{class:"take",children:[r("label",{class:"search",children:[r(D,{name:"search"}),r("input",{type:"search",value:o,"aria-label":"Words to search for",onInput:s=>n(s.currentTarget.value)})]}),r(Hi,{q:o,m:e}),r("div",{children:[r("p",{class:"sub",children:"Learn how it is built"}),r("ul",{class:"links links-plain",children:so(e).map(s=>r("li",{children:r("a",{href:s.url,target:"_blank",rel:"noreferrer",children:[r("b",{children:s.label}),r(D,{name:"external",size:13})]})},s.url))})]}),r(U,{children:"These open a search on each site. Whatsit does not check the results."})]})})}function ua({item:e,live:t,wide:o,side:n}){let s=e.data,a=s.stage,[i,c]=k(""),d=aa(s),l=s.source==="Reference";B(()=>{if(a||l||!t?.stage||!d)return;let w=!0;return c("wait"),(async()=>{let v;try{v=await t.stage(s)}catch{v=null}w&&(c(""),t.update({data:{...s,stage:v||{missing:!0}}}))})(),()=>{w=!1}},[e.key]);let p=s.guessTiming&&t?.record,h=r("header",{class:"tag tag-motion",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:l?"Standard version of":s.sure==="sure"||!s.sure?"This is called":"Most likely called"}),r("h1",{children:e.name}),e.aka?.length>0&&r("p",{class:"tag-aka",children:["Also ",e.aka.join(", ")]}),r("p",{class:"tag-says",children:e.says}),r("ul",{class:"tag-kinds","aria-label":"Kind of motion",children:me(s).map(w=>r("li",{children:w},w))})]}),u=d?r(xt,{motion:s,stage:a,thumb:e.thumb,tall:o,waiting:i==="wait"}):la(s)?r(P,{children:[e.thumb&&r("img",{class:"shot",src:e.thumb,alt:`${e.name} on ${e.host}`}),r(ca,{motion:s})]}):r("div",{class:"player",children:[e.thumb&&r("img",{class:"shot",src:e.thumb,alt:`${e.name} on ${e.host}`}),r("p",{class:"player-note",children:l?"This is a behaviour of the page or the pointer. Open the HTML page under Code to try it.":s.wide?"This belongs to the whole page, so there is no single element to play. Open the HTML page under Code to try it.":"This reacts to the pointer or to scrolling, so it cannot be played as a clip. Try it on the page, or open the HTML page under Code."})]}),m=r(_,{title:"How it moves",aside:r($o,{m:s}),children:[r(xo,{m:s}),p&&r("div",{class:"callout",children:[r("p",{children:"The time and speed are inferred. Record it once and they will be measured."}),r(j,{small:!0,icon:"record",onClick:t.record,children:"Record it"})]})]}),g=e.why?.filter(Boolean).length>0&&r(_,{title:"Why this name",children:r("ul",{class:"why",children:e.why.filter(Boolean).slice(0,5).map(w=>r("li",{children:w},w))})}),y=r(P,{children:[r(bo,{m:s,stage:a,tall:o}),r(ko,{m:s,stage:a,tall:o})]});return o?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[h,u,m,g,n]}),r("div",{class:"col",children:[y,r(qe,{m:s})]})]}):r("div",{class:"detail",children:[h,u,m,y,r(qe,{m:s}),g,n]})}var Wi=e=>`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,"0")}`,_o=e=>`${(e/1e3).toFixed(2)}s`,fa=e=>String(e).length>46?`${String(e).slice(0,44)}\u2026`:String(e),ye=e=>Math.round(e*100)/100,ha=(e,t)=>{if(e!=="transform"||!/^matrix/.test(t))return t==="none"&&e==="transform"?"not moved":fa(t);let o=se({transform:t});return[Math.abs(o.x)>.05&&`translateX(${ye(o.x)}px)`,Math.abs(o.y)>.05&&`translateY(${ye(o.y)}px)`,Math.abs(o.scaleX-o.scaleY)<.002?Math.abs(o.scaleX-1)>.002&&`scale(${ye(o.scaleX)})`:`scale(${ye(o.scaleX)}, ${ye(o.scaleY)})`,Math.abs(o.rotate)>.1&&`rotate(${ye(o.rotate)}deg)`,Math.abs(o.rotateX)>.1&&`rotateX(${ye(o.rotateX)}deg)`,Math.abs(o.rotateY)>.1&&`rotateY(${ye(o.rotateY)}deg)`].filter(Boolean).join(" ")||"not moved"},Ui={opacity:"Opacity",transform:"Transform",translate:"Position",scale:"Scale",rotate:"Rotation",filter:"Filter",clipPath:"Clip",color:"Text colour",backgroundColor:"Background",borderColor:"Border colour",boxShadow:"Shadow",borderRadius:"Corners",backgroundPosition:"Background position",strokeDashoffset:"Line length",width:"Width",height:"Height"},Vi={enter:"mouse",leave:"mouse",press:"mouse",click:"mouse",scroll:"scroll",class:"code",state:"code",dom:"layers",pause:"pause",resume:"play",focus:"eye",key:"type"};function ma({item:e,live:t,wide:o,side:n,open:s}){let a=e.data.recording,i=e.data.motion,[c,d]=k(0),l=i[Math.min(c,i.length-1)],p=e.data.frames||[],h={look:a.look},u=r("header",{class:"tag tag-recording",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:e.saved||e.id?"Your recording":"Recorded, not saved yet"}),r("h1",{children:e.name}),r("p",{class:"tag-says",children:[a.target.name,a.target.text?` \u201C${a.target.text}\u201D`:""," on ",e.host,". ",Wi(a.full)," long, ",a.fps," readings a second."]}),l&&r("ul",{class:"tag-kinds",children:me(l).map(b=>r("li",{children:b},b))})]}),m=p.length>0&&r(_,{title:"Pictures from the recording",aside:r("span",{class:"count",children:p.length}),children:[r("ul",{class:"film",children:p.map(b=>r("li",{children:[r("img",{src:b.src,alt:`The element at ${_o(b.t)}`}),r("small",{children:_o(b.t)})]},b.t))}),r(U,{children:"Chrome allows about two pictures a second, so fast motion shows better in the replay above."})]}),g=r(_,{title:"What moved",aside:l&&r($o,{m:l}),children:i.length?r(P,{children:[i.length>1&&r("div",{class:"chips pick",role:"tablist","aria-label":"Motions in this recording",children:i.map((b,I)=>r("button",{type:"button",role:"tab","aria-selected":I===c,onClick:()=>d(I),children:b.name},I))}),r(xo,{m:l})]}):r("p",{class:"soft",children:"Something changed, but it did not match a known motion. The timeline and the changes are below."})}),y=r(_,{title:"Timeline",aside:r("span",{class:"count",children:a.events.length}),flush:!0,children:a.events.length?r("ol",{class:"events",children:a.events.slice(0,60).map((b,I)=>r("li",{children:[r("time",{children:_o(b.t)}),r(D,{name:Vi[b.type]||"info",size:14}),r("span",{children:b.label})]},I))}):r("p",{class:"pad soft",children:"You did not touch the element. It moved by itself."})}),w=a.changes.length>0&&r(_,{title:"CSS that changed",aside:r("span",{class:"count",children:a.changes.length}),flush:!0,children:r("ul",{class:"changes",children:a.changes.slice(0,40).map((b,I)=>r("li",{children:[r("b",{children:Ui[b.prop]||b.prop}),r("small",{children:fa(b.on)}),r("p",{children:[r("code",{children:ha(b.prop,b.from)}),r(D,{name:"arrowRight",size:13}),r("code",{children:ha(b.prop,b.to)}),b.back&&r("small",{children:"and back"})]})]},I))})}),v=r(_,{title:"Take the recording",children:r("div",{class:"take",children:[r("div",{class:"duo",children:[r(j,{icon:"download",onClick:()=>X(`${H(e.name)}.json`,yo(e)),children:"Timeline as JSON"}),r(j,{icon:"archive",onClick:async()=>ie(`${H(e.name)}-recording`,await wo(e)),children:"Everything as zip"})]}),r(U,{children:"The zip holds a replay page you can open in any browser, the timeline, the pictures and the code."})]})}),f=r(xt,{recording:a.lifted?a:null,motion:null,thumb:e.thumb,tall:o}),x=r(P,{children:[u,a.lifted?f:e.thumb&&r("div",{class:"player",children:[r("img",{class:"shot",src:e.thumb,alt:""}),r("p",{class:"player-note",children:"The element was too large to copy, so there is no replay. The timeline below is complete."})]})]}),M=l&&r(P,{children:[r(bo,{m:l,stage:h,tall:o}),r(ko,{m:l,stage:h,tall:o})]});return o?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[x,g,m,y,w,n]}),r("div",{class:"col",children:[v,M,l&&r(qe,{m:l})]})]}):r("div",{class:"detail",children:[x,n,g,m,y,w,v,M,l&&r(qe,{m:l})]})}function ga(e,t,o){let n=t,s=o,a=-1,i=-1;for(let g=0;g<o;g++)for(let y=0;y<t;y++)e[(g*t+y)*4+3]>40&&(y<n&&(n=y),y>a&&(a=y),g<s&&(s=g),g>i&&(i=g));if(a<0)return null;let c=Math.max(a-n,i-s)+1,d=n-(c-(a-n+1))/2,l=s-(c-(i-s+1))/2,p=new Float32Array(256),h=c/16;for(let g=s;g<=i;g++)for(let y=n;y<=a;y++){let w=Math.min(15,Math.floor((y-d)/h)),v=Math.min(15,Math.floor((g-l)/h));p[v*16+w]+=e[(g*t+y)*4+3]/255}let u=new Uint8Array(256),m=Math.max(1,h*h);for(let g=0;g<u.length;g++)u[g]=Math.min(15,Math.round(p[g]/m*15));return u}function So(e){let t=new Float32Array(256),o=0,n=0;for(let s=0;s<16;s++)for(let a=0;a<16;a++){let i=0,c=0;for(let d=-1;d<=1;d++)for(let l=-1;l<=1;l++){let p=s+d,h=a+l;if(p<0||h<0||p>=16||h>=16)continue;let u=l||d?1:2;i+=e[p*16+h]*u,c+=u}t[s*16+a]=i/c,n+=i/c}n/=t.length;for(let s=0;s<t.length;s++)t[s]-=n,o+=t[s]*t[s];o=Math.sqrt(o)||1;for(let s=0;s<t.length;s++)t[s]/=o;return t}function ya(e,t){let o=0;for(let n=0;n<e.length;n++)o+=e[n]*t[n];return o}var wa=(e,t)=>{let n=new Uint8Array(256);for(let s=0;s<128;s++)n[s*2]=e[t+s]>>4,n[s*2+1]=e[t+s]&15;return n};var Gi=/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)>/gi,qi={path:["d"],circle:["cx","cy","r"],ellipse:["cx","cy","rx","ry"],rect:["x","y","width","height","rx"],line:["x1","y1","x2","y2"],polyline:["points"],polygon:["points"]},Xi=/[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,Yi=(e,t)=>{let o=e.match(new RegExp(`(?:^|\\s)${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`,"i"));return o?o[1]??o[2]:""},Ji=e=>(e.match(Xi)||[]).map(t=>/^[a-z]$/i.test(t)?t:String(Math.round(parseFloat(t)*10)/10||0)).join(" "),Ki=e=>/^M 0 0 [hH] (\d+) [vV] \1 [hH] (0|-\1)( [vV] 0)?( z)?$/i.test(e)||/^M 0 0 [hH] 24 [vV] 24 [hH] 0 [zZ]?/.test(e);function Zi(e){let t=[];for(let[,o,n]of e.matchAll(Gi)){let s=o.toLowerCase(),a=qi[s].map(i=>Ji(Yi(n,i)));s==="path"&&(!a[0]||Ki(a[0]))||s==="rect"&&/fill="none"/.test(n)&&!/stroke=/.test(n)||t.push(s[0]+(s==="polyline"||s==="polygon"?s[4]:"")+a.join(","))}return t.join("|")}var Qi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Co(e){let t=3735928559,o=1103547991;for(let s=0;s<e.length;s++){let a=e.charCodeAt(s);t=Math.imul(t^a,2654435761),o=Math.imul(o^a,1597334677)}t=Math.imul(t^t>>>16,2246822507)^Math.imul(o^o>>>13,3266489909),o=Math.imul(o^o>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),t>>>=0,o>>>=0;let n="";for(let s of[t&16777215,o&16777215])for(let a=0;a<4;a++)n+=Qi[s>>>a*6&63];return n}function va(e){let t=Zi(e);return t?Co(t):""}var jo=async(e,t="json")=>(await fetch(chrome.runtime.getURL(`data/${e}`)))[t](),el,tl,ol=()=>el??=jo("icons.json").then(e=>e.sets.map(t=>({...t,names:t.names.split("|"),index:new Map(Array.from({length:t.keys.length/8},(o,n)=>[t.keys.slice(n*8,n*8+8),n]))}))),nl=()=>tl??=Promise.all([jo("looks.bin","arrayBuffer"),jo("looks.json")]).then(([e,t])=>{let o=new Uint8Array(e),n=256/2;return t.split("|").map((s,a)=>{let[i,...c]=s.split(":");return{set:+i,name:c.join(":"),v:So(wa(o,a*n))}})}),Mo=e=>e.replace(/\s*\(.*\)$/,"").replace(/^bx[sl]?-/,"").replace(/-(fill|line|outline|sharp|bold|thin|light|regular|duotone|filled)$/,"").replace(/-/g," "),Me=e=>e.replace(/(^|-)(\w)/g,(t,o,n)=>n.toUpperCase());function Io(e){if(!e?.name)return null;let t=e.name.replace(/\s*\(.*\)$/,"");if(e.set==="Lucide")return{install:"npm install lucide-react",code:`import { ${Me(t)} } from "lucide-react";

<${Me(t)} size={24} />`};if(e.set==="Tabler")return{install:"npm install @tabler/icons-react",code:`import { Icon${Me(t)} } from "@tabler/icons-react";

<Icon${Me(t)} size={24} />`};if(e.set==="Phosphor"){let o=t.match(/-(bold|thin|light|fill|duotone)$/)?.[1],n=Me(t.replace(/-(bold|thin|light|fill|duotone)$/,""));return{install:"npm install @phosphor-icons/react",code:`import { ${n}Icon } from "@phosphor-icons/react";

<${n}Icon size={24}${o?` weight="${o}"`:""} />`}}if(e.set==="Heroicons"){let o=e.name.match(/\((\w+) (\d+)/);return{install:"npm install @heroicons/react",code:`import { ${Me(t)}Icon } from "@heroicons/react/${o?.[2]||24}/${o?.[1]||"outline"}";

<${Me(t)}Icon width={24} />`}}return null}async function sl(e,t){let o=e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"").replace(/currentColor/gi,"#000").replace(/<svg\b([^>]*)>/,(c,d)=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"${/viewBox/i.test(d)?"":` viewBox="0 0 ${parseFloat(d.match(/\bwidth="([\d.]+)/)?.[1])||24} ${parseFloat(d.match(/\bheight="([\d.]+)/)?.[1])||24}"`}${d.replace(/\s(width|height|xmlns|style|class)="[^"]*"/g,"")}>`),n=new Image;n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`;try{await n.decode()}catch{return null}let s=new OffscreenCanvas(96,96),a=s.getContext("2d");a.drawImage(n,0,0,96,96);let i=ga(a.getImageData(0,0,96,96).data,96,96);return i&&So(i)}var To=new Map;async function xa({markup:e,key:t,logo:o}){if(!e)return{exact:[],close:[]};let n=t||va(e)||Co(e);if(To.has(n))return To.get(n);let s=await ol(),a=[];for(let d of s){let l=d.index.get(n);l!=null&&a.push({set:d.name,name:d.names[l],words:Mo(d.names[l]),licence:d.licence,url:d.url,brand:!!d.brand})}let i=[];if(!a.length&&!o){let d=await sl(e);if(d){let l=await nl(),p=new Set;i=l.map(h=>({l:h,s:ya(d,h.v)})).sort((h,u)=>u.s-h.s).slice(0,40).filter(({l:h,s:u})=>{let m=Mo(h.name);return u<.62||p.has(m)?!1:(p.add(m),!0)}).slice(0,4).map(({l:h,s:u})=>({set:s[h.set].name,name:h.name,words:Mo(h.name),licence:s[h.set].licence,url:s[h.set].url,score:Math.round(u*100)}))}}let c={exact:a,close:i};return To.set(n,c),c}var Po=(e,t)=>{let o=t?.exact[0]?.words||(t?.close[0]?.score>=80?t.close[0].words:"")||e.hint?.replace(/^.*: |[“”]/g,"")||t?.close[0]?.words;return o?`${o[0].toUpperCase()}${o.slice(1)} ${e.logo||t?.exact[0]?.brand?"logo":"icon"}`:"Custom icon"};var ba=e=>{try{return localStorage.getItem(`target:${e}`)}catch{return null}},al=e=>e.replace(/\bclass=/g,"className=").replace(/\s(stroke|fill|clip|stop|text|font)-(\w+)(?:-(\w+))?=/g,(t,o,n,s)=>` ${o}${n[0].toUpperCase()}${n.slice(1)}${s?s[0].toUpperCase()+s.slice(1):""}=`).replace(/\sxlink:href=/g," xlinkHref=").replace(/\sstyle="[^"]*"/g,"");function rl(e,t){let o=Ve(e.data.markup),n=e.data.matches?.exact?.[0]||e.data.matches?.close?.[0],s=n&&Io(n),a=e.name.replace(/\W+(\w)?/g,(i,c)=>(c||"").toUpperCase());return t==="import"&&s?{code:s.code+`
`,lang:"jsx",file:`${a}.jsx`,steps:[`Install it once: ${s.install}`],notes:e.data.matches.exact.length?[]:[`This is the closest free icon, from ${n.set}. It is not the exact drawing.`]}:t==="react"?{code:`export default function ${a}(props) {
  return (
    ${al(o).replace(/<svg\b/,"<svg {...props}")}
  );
}
`,lang:"jsx",file:`${a}.jsx`,steps:["Save it in your components folder and import it."],notes:[]}:{code:o+`
`,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Figma and Framer: copy, then paste on the canvas.","Webflow, WordPress, Shopify and Wix: download the file and upload it as an image, or paste the code in an embed."],notes:e.data.logo?["Logos are trademarks. Use them only to refer to that company."]:[]}}var il=e=>e.kind==="look"?Qs:e.kind==="icon"?[...Io(e.data.matches?.exact?.[0]||e.data.matches?.close?.[0])?[["import","Import"]]:[],["svg","SVG"],["react","React"]]:Gs;function ka({item:e,getFigma:t,tall:o}){let n=il(e),[s,a]=k(()=>n.some(g=>g[0]===ba(e.kind))?ba(e.kind):n[0][0]),[i,c]=k(!1),[d,l]=k(null),p=n.some(g=>g[0]===s)?s:n[0][0],h=g=>{a(g);try{localStorage.setItem(`target:${e.kind}`,g)}catch{}};B(()=>{if(p!=="figma")return;let g=!0;return l({wait:!0}),(async()=>{try{let y=e.data.figma||await t?.();g&&l(y||{error:"Open the original page to copy this part to Figma."})}catch(y){g&&l({error:y.message})}})(),()=>{g=!1}},[p,e]);let u=e.data.lifted,m=K(()=>{try{return e.kind==="look"?$t(e.data,p):e.kind==="icon"?rl(e,p):p==="figma"?d?.svg?{code:d.svg,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Copy the SVG.","Click the Figma canvas and paste. Texts, boxes and pictures arrive as separate layers."],notes:["Install the fonts first, or Figma will ask you to replace them.",...d.skipped?[`${d.skipped} drawn or embedded ${d.skipped===1?"piece":"pieces"} could not be converted.`]:[],"This is a picture of the look, so hover and motion do not come along."]}:null:u?Se({...e,...e.data,name:e.partName||e.name,lead:e.partName&&e.partName!==e.name?{name:e.name,says:e.says,aka:e.aka}:null},u,p,{keep:i}):null}catch(g){return console.error(g),{code:"",steps:[],notes:["This one could not be written. Try another format."]}}},[e,p,i,d]);return r("div",{class:"take",children:[r(W,{wrap:!0,items:n,value:p,onChange:h,label:"Where it is going"}),m?r(P,{children:[r("ol",{class:"steps",children:m.steps.map(g=>r("li",{children:g},g))}),r("div",{class:"take-code",children:[r(ke,{text:m.code,max:o?460:260}),r("div",{class:"take-bar",children:[r(Q,{primary:!0,text:m.code,children:["Copy ",p==="prompt"?"prompt":p==="figma"?"SVG":"code"]}),r(j,{icon:"download",onClick:()=>X(m.file,m.code),children:"Download"})]})]}),e.kind==="part"&&p!=="figma"&&r("label",{class:"toggle",children:[r("input",{type:"checkbox",checked:i,onChange:g=>c(g.currentTarget.checked)}),r("span",{children:["Keep the original words and pictures",r("small",{children:i?"These belong to the site you took them from. Replace them before you publish.":"Off: you get neutral text and grey pictures, ready for your own."})]})]}),m.notes.map(g=>r(U,{children:g},g)),e.kind==="part"&&p!=="figma"&&u?.warnings.map(g=>r(U,{tone:"warn",children:g},g))]}):r("p",{class:"wait",role:"status",children:d?.error||e.data.liftError||"Preparing the code"})]})}var ll=e=>Object.fromEntries(e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(t=>t.includes(":")).map(t=>{let o=t.indexOf(":");return[t.slice(0,o).trim(),t.slice(o+1).trim()]}).filter(([t])=>!/^(width|height|position)$/.test(t))),cl=e=>/glass|blend/.test(e)?" look-over":/shadow|ring|shine|border/.test(e)?" look-raised":/edge-fade|mask/.test(e)?" look-ink":"",_a=({l:e,big:t})=>r("span",{class:`look${t?" look-big":""}${cl(e.id)}`,"aria-hidden":"true",children:r("i",{style:ll(e),children:e.id==="text-gradient"?"Aa":""})}),pl=(e,t)=>({kind:"motion",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),dl=(e,t)=>({kind:"look",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),ul=(e,t)=>({kind:"icon",name:Po(e),says:"A small symbol drawn as SVG.",...t,data:e}),hl=e=>{let t=e.markup.match(/data-fill="([^"]*)"/)?.[1],o=e.markup.match(/data-stroke="([^"]*)"/)?.[1];return{"--fill":t&&t!=="none"?t:void 0,color:e.colour,...t==="none"&&o&&o!=="none"&&{stroke:o},...t&&{fill:t}}},Eo=({i:e,size:t=24})=>r("span",{class:"art",style:{...hl(e),"--size":`${t}px`},dangerouslySetInnerHTML:{__html:e.markup}}),fl=({art:e,name:t,note:o,onClick:n,side:s})=>r("li",{children:r("button",{type:"button",class:"row",onClick:n,children:[e,r("span",{class:"row-text",children:[r("b",{children:t}),o&&r("small",{children:o})]}),s&&r("span",{class:"row-side",children:s}),r(D,{name:"chevron",size:14})]})}),ml={view:"eye",load:"play",hover:"mouse",press:"mouse",pointer:"mouse",loop:"repeat",scroll:"scroll",state:"rotate"},gl=({m:e})=>r("span",{class:"sign","aria-hidden":"true",children:r(D,{name:ml[e.trigger]||"play",size:15})}),Sa={view:"On scroll",load:"On load",hover:"On hover",press:"On press",pointer:"Near the pointer",loop:"Loops",scroll:"Follows scroll",state:"On change"},yl=e=>[Vo(e.on)?`\u201C${e.on.slice(0,40)}\u201D`:e.wide?"The whole page":e.what||e.on,!e.frames?.length||e.guessTiming?oe(e).label.toLowerCase():""].filter(Boolean).join(", ");function wl({m:e,open:t,when:o,note:n,plain:s}){let a=ue(e);return r("li",{children:r("button",{type:"button",class:"row",onClick:()=>t(e),children:[!s&&r(gl,{m:e}),r("span",{class:"row-text",children:[r("b",{children:e.name}),r("small",{children:n??`${o?`${Sa[e.trigger]||"On load"}, `:""}${yl(e)}`})]}),r("span",{class:"row-side",children:[a.duration&&!e.guessTiming&&e.trigger!=="scroll"?r("span",{children:a.duration}):null,e.uses>1&&r("small",{children:[e.uses," places"]})]}),r(D,{name:"chevron",size:14})]})})}var vl=({item:e,side:t,wide:o,live:n})=>{let s=e.data;return r("div",{class:`detail${o?" detail-wide":""}`,children:[r("div",{class:"col",children:[r("header",{class:"tag",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:"Website"}),r("h1",{children:e.name}),e.says&&r("p",{class:"tag-says",children:e.says})]}),t,s.colours?.length>0&&r(_,{title:"Main colours",children:r("div",{class:"colour-chips",children:s.colours.map(a=>r(Q,{small:!0,text:a,children:[r(Pe,{colour:a,size:14}),a]},a))})})]}),r("div",{class:"col",children:r(_,{title:s.whole?"Full page picture":"Picture of the page",aside:s.whole?r("span",{class:"count",children:[s.w," \xD7 ",s.h]}):null,flush:!0,children:[s.whole&&r("div",{class:"pad",children:r(j,{icon:"download",onClick:async()=>X(`${H(e.host)}-page.${n?.blob?"png":"webp"}`,n?.blob||await(await fetch(s.src)).blob()),children:"Download the picture"})}),r("div",{class:"page-shot",children:r("img",{src:s.src||e.thumb,alt:`The page ${e.name}`})})]})})]})};function tu(e){let{item:t}=e;return t.kind==="motion"?r(ua,{...e}):t.kind==="recording"?r(ma,{...e}):t.kind==="site"?r(vl,{...e}):r($l,{...e})}function $l({item:e,open:t,live:o,side:n,wide:s}){let{kind:a,data:i}=e,[c,d]=k(a==="icon"?i.matches:null),l={url:e.url,title:e.title,host:e.host};B(()=>{if(a!=="icon"||i.matches)return;let f=!0;return xa(i).then(x=>{f&&(d(x),o?.update?.({name:Po(i,x),data:{...i,matches:x}}))}),()=>{f=!1}},[e.data]);let p=a==="part"?i.found||[]:[],h=a==="part"?i.motion||[]:[],u=a==="part"?i.icons||[]:[],m=r("header",{class:`tag tag-${a}`,children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:e.sure==="likely"?"Most likely called":a==="style"?"The style of":"This is called"}),r("h1",{children:e.name}),e.aka?.length>0&&r("p",{class:"tag-aka",children:["Also ",e.aka.join(", ")]}),e.says&&r("p",{class:"tag-says",children:e.says}),e.find&&r("div",{class:"tag-find",children:[r("span",{children:"Search for"}),r("code",{children:e.find}),r(Q,{small:!0,quiet:!0,text:e.find,children:"Copy"})]})]}),g=r(P,{children:[a==="look"&&r("div",{class:"art-box art-look",children:r(_a,{l:i,big:!0})}),a==="icon"&&r("div",{class:"art-box art-icon",children:[r(Eo,{i,size:72}),r(Eo,{i,size:24})]}),e.thumb&&a!=="icon"&&r("img",{class:"shot",src:e.thumb,alt:`${e.name} on ${e.host}`})]}),y=r(P,{children:[u.length>0&&r(_,{title:u.length>1?"Icons":"Icon",children:r("div",{class:"icon-grid",children:[u.filter(f=>f.markup).map(f=>r("button",{type:"button",title:"Name this icon",onClick:()=>t(ul(f,l)),children:r(Eo,{i:f})},f.key)),u.filter(f=>!f.markup).map(f=>r("span",{class:"chip",children:f.hint},f.hint))]})}),a==="icon"&&r(_,{title:"Where it comes from",flush:!0,children:c?c.exact.length||c.close.length?r("ul",{class:"rows still",children:(c.exact.length?c.exact:c.close).slice(0,5).map(f=>r("li",{children:r("a",{class:"row",href:f.url,target:"_blank",rel:"noreferrer",children:[r("span",{class:"row-text",children:[r("b",{children:[f.set,": ",f.name]}),r("small",{children:c.exact.length?`The exact same drawing. Licence: ${f.licence}`:`Looks ${f.score}% alike. Licence: ${f.licence}`})]}),r(D,{name:"external",size:14})]})},f.set+f.name))}):r("p",{class:"pad",children:"No free icon set has this drawing. It was probably made for this site."}):r("p",{class:"wait pad",role:"status",children:"Looking through 44,785 free icons"})}),a==="part"&&i.fonts?.length>0&&r(_,{title:"Text",flush:!0,children:r("ul",{class:"rows still",children:i.fonts.map((f,x)=>{let M=Xe(f.family);return r("li",{children:r("div",{class:"row",children:[r("span",{class:"row-text",children:[r("b",{children:M.name}),r("small",{children:[f.size,"px, weight ",f.weight,M.licence==="licensed"?`. Paid or private. Free stand-in: ${M.use}`:M.licence==="free"?". Free on Google Fonts":""]})]}),r(Pe,{colour:f.colour,size:16})]})},x)})})}),i.picture&&r(_,{title:"Picture file",children:[r("dl",{class:"facts-list",children:[r("div",{children:[r("dt",{children:"Real size"}),r("dd",{children:[i.picture.w," \xD7 ",i.picture.h,"px"]})]}),r("div",{children:[r("dt",{children:"Shown at"}),r("dd",{children:[Math.round(i.rect.w)," \xD7 ",Math.round(i.rect.h),"px"]})]})]}),r("p",{class:"soft",children:["Pictures usually belong to someone. ",r("a",{href:i.picture.src,target:"_blank",rel:"noreferrer",children:"Open the original"})," to study it, and use your own on your site."]})]}),(a==="part"||a==="look")&&i.colours?.length>0&&r(_,{title:"Colours",children:r("div",{class:"colour-chips",children:i.colours.map(f=>{let x=q(f);return x&&r(Q,{small:!0,text:ve(x),title:`Copy ${ve(x)}`,children:[r(Pe,{colour:f,size:14}),ve(x),r("small",{children:Bo(x)})]},f)})})}),e.why?.length>0&&a!=="style"&&r(_,{title:"Why this name",children:r("ul",{class:"why",children:e.why.filter(Boolean).slice(0,5).map(f=>r("li",{children:f},f))})}),n]}),w=(p.length>0||h.length>0)&&r(_,{title:"Also in here",flush:!0,children:r("ul",{class:"rows",children:[h.map((f,x)=>r(wl,{m:f,open:()=>t(pl(f,l)),note:f.onParent?f.trigger==="loop"?"This is why it moves":"On the box around it":f.ref===i.ref?Sa[f.trigger]:void 0,when:!0},`m${x}`)),p.map((f,x)=>r(fl,{art:r(_a,{l:f}),name:f.name,note:f.behind?"On the box behind it":f.why?.[0],onClick:()=>t(dl(f,l))},`l${x}`))]})}),v=r(_,{title:"Code and files",children:[r(ka,{item:e,getFigma:o?.figma,tall:s}),(a!=="part"||i.lifted)&&r("div",{class:"all",children:r(j,{icon:"archive",onClick:async()=>ie(H(e.name),await vo(e)),children:"Download everything as a zip"})})]});return s?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[m,g,w,y]}),r("div",{class:"col",children:[o?.preview,v]})]}):r("div",{class:"detail",children:[m,g,w,v,y]})}var Ca=e=>e.host.replace(/\W+/g,"-"),Ma=new Set;function xl(e,t){let[,o]=k(0);B(()=>{if(!t)return;let n=!0;for(let s of e.slice(0,8)){let a=s.family+s.weight;Ma.has(a)||(Ma.add(a),(async()=>{try{let i=await(await fetch(s.file)).arrayBuffer(),c=new FontFace(`site ${s.family}`,i,{weight:s.weight});await c.load(),document.fonts.add(c),n&&o(d=>d+1)}catch{}})())}return()=>{n=!1}},[e])}var Ao=(e,t)=>{try{if(t===void 0)return localStorage.getItem(e);localStorage.setItem(e,t)}catch{}return null};function cu({sheet:e,tall:t,getShot:o}){let[n,s]=k(()=>Ie.some(f=>f.id===Ao("format"))?Ao("format"):"design"),[a,i]=k(!0),[c,d]=k(0),[l,p]=k(!1),[h,u]=k(!1),m=Ie.find(f=>f.id===n),g=m.files(e,{full:a}),y=g[Math.min(c,g.length-1)],w=f=>{s(f),d(0),Ao("format",f)};return r(_,{title:"Take the whole style",children:r("div",{class:"take",children:[r("div",{class:"pack",children:[r("div",{children:[r("b",{children:"Design pack"}),r("p",{children:"All tokens, components, animations, icons, a style guide and DESIGN.md in one zip."}),r("label",{class:"toggle toggle-small",children:[r("input",{type:"checkbox",checked:h,onChange:f=>u(f.currentTarget.checked)}),r("span",{children:["Add the picture files too",r("small",{children:"They belong to the site. Use them as reference only."})]})]})]}),r(j,{primary:!0,icon:"archive",disabled:l,onClick:async()=>{p(!0);try{await ie(`${Ca(e)}-design-pack`,await go(e,{shot:await o?.(),pictures:h}))}finally{p(!1)}},children:l?"Packing":"Download pack"})]}),r(W,{items:En,value:m.group,onChange:f=>w(Ie.find(x=>x.group===f).id),label:"Kind of file"}),r(W,{wrap:!0,items:Ie.filter(f=>f.group===m.group).map(f=>[f.id,f.label]),value:n,onChange:w,label:"Format"}),r("ol",{class:"steps",children:m.steps.map(f=>r("li",{children:f},f))}),n==="design"&&r(W,{items:[["full","Full"],["short","Short"]],value:a?"full":"short",onChange:f=>i(f==="full"),label:"How much detail"}),r("div",{class:"take-code",children:[g.length>1&&r("div",{class:"files",children:r(W,{items:g.map((f,x)=>[x,f.name.split("/").pop()]),value:c,onChange:d,label:"Files"})}),r(ke,{text:y.text,max:t?520:220}),r("div",{class:"take-bar",children:[r(Q,{primary:!0,text:y.text,children:["Copy ",n==="prompt"?"prompt":y.name.split("/").pop()]}),g.length>1?r(j,{icon:"download",onClick:()=>ie(`${Ca(e)}-${n}`,g),children:["All ",g.length," files"]}):r(j,{icon:"download",onClick:()=>X(y.name,y.text),children:"Download"})]})]}),m.notes.map(f=>r(U,{children:f},f))]})})}function pu({sheet:e,live:t}){let[o,n]=k("hex"),s=z(e),a=Object.fromEntries(s.colours.map(p=>[p.key,p]));xl(e.fontFiles||[],t);let i=e.colours.filter(p=>p.share>0),c=Math.max(0,100-i.reduce((p,h)=>p+h.share,0)),d=q(e.colours.find(p=>p.token==="background")?.hex||"#fff"),l=p=>{let h=(e.fontFiles||[]).find(u=>u.family===p||e.fonts.find(m=>m.name===p&&m.stack?.includes(u.family)));return`${h?`"site ${h.family}", `:""}"${p}", "${e.fonts.find(u=>u.name===p)?.use||"Inter"}", Inter, sans-serif`};return r(P,{children:[r(_,{title:"Colours",aside:r(W,{items:[["hex","HEX"],["rgb","RGB"],["hsl","HSL"]],value:o,onChange:n,label:"How colours are written"}),flush:!0,children:[r("div",{class:"mix",role:"img","aria-label":i.map(p=>`${p.name} ${Math.round(p.share)}%`).join(", "),children:[i.map(p=>r("i",{style:{flexGrow:Math.max(p.share,1.2),"--c":p.hex}},p.token)),c>1&&r("i",{class:"mix-rest",style:{flexGrow:c}})]}),r("ul",{class:"rows",children:e.colours.map(p=>r("li",{children:r(Fo,{text:a[p.token][o],children:[r(Pe,{colour:p.hex}),r("span",{class:"row-text",children:[r("b",{children:p.name}),r("small",{children:p.role})]}),r("span",{class:"row-side",children:[r("code",{children:a[p.token][o]}),p.share>=1?r("small",{children:[Math.round(p.share),"% of the page"]}):null]})]})},p.token))})]}),r(_,{title:"Type",flush:!0,children:[r("ul",{class:"rows still",children:e.fonts.map(p=>r("li",{children:r("div",{class:"row font-row",children:[r("span",{class:"font-aa",style:{fontFamily:l(p.name),fontWeight:p.weights[p.weights.length-1]>500?600:400},children:"Aa"}),r("span",{class:"row-text",children:[r("b",{children:p.name}),r("small",{children:[p.role,". ",p.licence==="licensed"?`Paid or private. Use ${p.use} for free.`:p.licence==="free"?"Free on Google Fonts.":"Already on most devices."]})]})]})},p.name))}),r("ol",{class:"scale",children:e.scale.map(p=>r("li",{children:[r("span",{style:{fontFamily:l(p.font),fontSize:`${Math.min(p.size,40)}px`,fontWeight:p.weight,letterSpacing:`${p.spacing}em`,textTransform:p.up?"uppercase":"none"},children:p.sample||"Sample"}),r("small",{children:[p.name,", ",Math.round(p.size),"px, weight ",p.weight,", line ",p.line,p.spacing?`, spacing ${p.spacing}em`:""]})]},p.name))})]}),r(_,{title:"Shape and space",children:[r("dl",{class:"facts-list",children:[r("div",{children:[r("dt",{children:"Content width"}),r("dd",{children:[e.layout.width,"px"]})]}),e.layout.section>0&&r("div",{children:[r("dt",{children:"Around sections"}),r("dd",{children:[e.layout.section,"px"]})]}),e.layout.gap>0&&r("div",{children:[r("dt",{children:"Between items"}),r("dd",{children:[e.layout.gap,"px"]})]}),r("div",{children:[r("dt",{children:"Spacing step"}),r("dd",{children:[e.unit,"px"]})]})]}),e.radii.length>0&&r("div",{class:"corners",children:e.radii.map(p=>r("span",{children:[r("i",{style:{borderTopLeftRadius:`${Math.min(p.px,40)}px`}}),p.px===9999?"Round":`${p.px}px`]},p.name))}),e.shadows.length>0?r("div",{class:"shadows",children:e.shadows.slice(0,4).map(p=>r("span",{children:[r("i",{style:{boxShadow:p.css}}),p.name]},p.css))}):r("p",{class:"soft",children:"No shadows. Surfaces are flat."})]}),(s.border.length>0||s.gradient.length>0)&&r(_,{title:"Lines and gradients",flush:!0,children:r("ul",{class:"rows",children:[s.border.map(p=>r("li",{children:r(Fo,{text:`${p.px}px ${p.style} ${p.colour}`,children:[r("span",{class:"line-art",children:r("i",{style:{borderTop:`${Math.min(p.px,8)}px ${p.style} ${p.colour}`}})}),r("span",{class:"row-text",children:[r("b",{children:[p.px,"px ",p.style," line"]}),r("small",{children:p.colour})]})]})},p.key)),s.gradient.map(p=>r("li",{children:r(Fo,{text:p.css,children:[r("span",{class:"swatch",style:{background:p.css,width:"28px",height:"28px"}}),r("span",{class:"row-text",children:[r("b",{children:p.name}),r("small",{children:p.css})]})]})},p.key))]})}),e.buttons.length>0&&r(_,{title:"Buttons",children:r("div",{class:"buttons",style:{background:d&&e.buttons.some(p=>{let h=q(p.bg);return h&&h.a>.1&&zo(h,d)>1.05})?e.colours[0].hex:void 0},children:e.buttons.slice(0,4).map((p,h)=>r("span",{title:p.name,style:{background:p.image&&p.image!=="none"?p.image:p.bg,color:p.fg,border:p.border||"none",borderRadius:p.radius,boxShadow:p.shadow,padding:`${Math.min(p.padY,14)}px ${Math.min(p.padX,26)}px`,font:`${p.weight} ${Math.min(p.size,16)}px/1.2 ${l(e.scale.find(u=>u.name==="body")?.font)}`},children:p.text||p.name},h))})}),r(_,{title:"Keep it on style",children:r("ul",{class:"dos",children:[e.rules.yes.map(p=>r("li",{class:"do",children:p},p)),e.rules.no.map(p=>r("li",{class:"dont",children:p},p))]})}),e.tech?.length>0&&r(_,{title:"Built with",children:r("div",{class:"chip-row",children:e.tech.map(p=>r("span",{class:"chip",children:[p.name,p.version?` ${p.version}`:""]},p.name))})})]})}function Fo({text:e,children:t}){let[o,n]=k(!1);return r("button",{type:"button",class:"row",title:`Copy ${e}`,onClick:async()=>{await navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),1200)},children:[t,o&&r("span",{class:"row-done",role:"status",children:"Copied"})]})}var bl="whatsit",Ta=new BroadcastChannel("whatsit"),kl,_l=()=>kl??=new Promise((e,t)=>{let o=indexedDB.open(bl,1);o.onupgradeneeded=()=>{let n=o.result;n.createObjectStore("items",{keyPath:"id"}),n.createObjectStore("folders",{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)}),pe=e=>new Promise((t,o)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>o(e.error)});async function J(e,t,o){let n=await _l(),s=n.transaction(e,t),a=await o(s);return await new Promise((i,c)=>{if(t==="readonly")return i();s.oncomplete=i,s.onerror=s.onabort=()=>c(s.error||new Error("The browser refused to save. The disk may be full."))}),a}var kt=new Set,de=()=>{kt.forEach(e=>e()),Ta.postMessage(1)};Ta.onmessage=()=>kt.forEach(e=>e());var ja=e=>(kt.add(e),()=>kt.delete(e)),Ia=()=>crypto.randomUUID(),Lo=async()=>(await J(["items"],"readonly",e=>pe(e.objectStore("items").getAll()))).sort((e,t)=>t.created-e.created),_t=async()=>(await J(["folders"],"readonly",e=>pe(e.objectStore("folders").getAll()))).sort((e,t)=>e.name.localeCompare(t.name));async function hu(e){let t={id:Ia(),created:Date.now(),folder:"",tags:[],note:"",...e};if(await J(["items"],"readwrite",o=>o.objectStore("items").put(t)),!await J(["items"],"readonly",o=>pe(o.objectStore("items").count(t.id))))throw new Error("The browser did not keep it. Free some disk space and save again.");return de(),t}async function fu(e,t){let o=await J(["items"],"readwrite",async n=>{let s=n.objectStore("items"),a=await pe(s.get(e));if(!a)return null;let i={...a,...t};return s.put(i),i});return de(),o}async function mu(e){let t=await J(["items"],"readwrite",async o=>{let n=o.objectStore("items"),s=await pe(n.get(e));return n.delete(e),s});return de(),t}async function gu(e){await J(["items"],"readwrite",t=>t.objectStore("items").put(e)),de()}async function Pa(e){let t=e.trim().slice(0,60);if(!t)return null;let o=(await _t()).find(s=>s.name.toLowerCase()===t.toLowerCase());if(o)return o;let n={id:Ia(),name:t,created:Date.now()};return await J(["folders"],"readwrite",s=>s.objectStore("folders").put(n)),de(),n}async function yu(e,t){t.trim()&&(await J(["folders"],"readwrite",async o=>{let n=o.objectStore("folders"),s=await pe(n.get(e));s&&n.put({...s,name:t.trim().slice(0,60)})}),de())}async function wu(e){let t=await J(["items","folders"],"readwrite",async o=>{let n=o.objectStore("folders"),s=await pe(n.get(e));n.delete(e);let a=o.objectStore("items"),i=[];for(let c of await pe(a.getAll()))c.folder===e&&(i.push(c.id),a.put({...c,folder:""}));return{folder:s,ids:i}});return de(),t}async function vu({folder:e,ids:t}){e&&(await J(["items","folders"],"readwrite",async o=>{o.objectStore("folders").put(e);let n=o.objectStore("items");for(let s of t){let a=await pe(n.get(s));a&&!a.folder&&n.put({...a,folder:e.id})}}),de())}var $u=[["site","Websites","globe"],["section","Sections","section"],["component","Components","component"],["motion","Animations","motion"],["recording","My Motion Recordings","film"],["style","Design systems","palette"],["extra","Effects and icons","layers"]],Sl=/^(hero|hero-split|logo-strip|bento|card-grid|pricing|testimonials|faq|stats|cta-band|footer|feature-split|features|timeline|gallery|newsletter|nav-bar|nav-sticky|nav-floating|announcement|section|page)$/,xu=e=>e.kind==="part"?e.data.section||e.data.section===void 0&&Sl.test(e.data.id)?"section":"component":/^(site|motion|recording|style)$/.test(e.kind)?e.kind:"extra",bu=async()=>JSON.stringify({app:"whatsit",version:1,exported:new Date().toISOString(),folders:await _t(),items:await Lo()});async function ku(e){let t;try{t=JSON.parse(e)}catch{throw new Error("That file is not a Whatsit backup.")}if(t?.app!=="whatsit"||!Array.isArray(t.items))throw new Error("That file is not a Whatsit backup.");let o=t.items.filter(n=>n&&typeof n.id=="string"&&typeof n.name=="string"&&n.kind&&n.data);return await J(["items","folders"],"readwrite",n=>{for(let s of t.folders||[])s?.id&&typeof s.name=="string"&&n.objectStore("folders").put({id:s.id,name:s.name,created:s.created||Date.now()});for(let s of o)n.objectStore("items").put(s)}),de(),o.length}function Tu({folders:e,value:t,onChange:o,label:n="Folder"}){let[s,a]=k(!1),i=ee(null);kn(()=>{s&&i.current?.focus()},[s]);let c=async()=>{let d=await Pa(i.current?.value||"");a(!1),d&&o(d.id)};return s?r("form",{class:"folder-new",onSubmit:d=>{d.preventDefault(),c()},children:[r("input",{ref:i,"aria-label":"New folder name",placeholder:"Folder name",maxLength:60,onKeyDown:d=>{d.key==="Escape"&&(d.stopPropagation(),a(!1))}}),r(j,{small:!0,type:"submit",onClick:c,children:"Add"})]}):r("label",{class:"folder-pick",children:[r(D,{name:"folder"}),r("select",{"aria-label":n,value:t,onChange:d=>{d.currentTarget.value==="+"?(d.currentTarget.value=t,a(!0)):o(d.currentTarget.value)},children:[r("option",{value:"",children:"No folder"}),e.map(d=>r("option",{value:d.id,children:d.name},d.id)),r("option",{value:"+",children:"New folder\u2026"})]})]})}function Au(){let[e,t]=k({items:[],folders:[],ready:!1});return B(()=>{let o=!0,n=async()=>{let[a,i]=await Promise.all([Lo(),_t()]);o&&t({items:a,folders:i,ready:!0})};n();let s=ja(n);return()=>{o=!1,s()}},[]),e}var Fu=async()=>{let{loadColourNames:e}=await import("./shared-YXX2MJS7.js"),{loadGoogleFonts:t}=await import("./shared-RGV2ENPX.js"),o=async a=>(await fetch(chrome.runtime.getURL(`data/${a}`))).json(),[n,s]=await Promise.all([o("colours.json"),o("googlefonts.json")]);e(n),t(s)};export{P as a,Cl as b,k as c,B as d,kn as e,ee as f,K as g,jl as h,r as i,D as j,j as k,Ap as l,W as m,_ as n,Q as o,oo as p,Fp as q,X as r,ie as s,Pe as t,U as u,Lp as v,zp as w,Bp as x,Wp as y,Se as z,H as A,Bi as B,Ri as C,vo as D,ud as E,Hi as F,Wi as G,_a as H,pl as I,dl as J,ul as K,Eo as L,gl as M,wl as N,tu as O,cu as P,pu as Q,hu as R,fu as S,mu as T,gu as U,Pa as V,yu as W,wu as X,vu as Y,$u as Z,xu as _,bu as $,ku as aa,Tu as ba,Au as ca,Fu as da};
