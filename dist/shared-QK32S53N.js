import{A as Fe,B as Po,C as ze,D as Ao,a as xo,b as ko,c as te,d as ft,e as _o,f as So,g as mt,h as gt,i as wt,j as Mo,k as yt,m as re,n as Co,o as jo,p as D,s as To,t as I,v as Io,w as Eo,x as vt,y as $t,z as se}from"./shared-NAYTY4T5.js";import{a as J,e as xe,l as $o,m as bo}from"./shared-7ON67FGY.js";var Ve,T,zo,as,oe,Oo,No,Wo,bt,We,ke,Bo,_t,xt,kt,is,De={},Ue=[],ls=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ge=Array.isArray;function K(e,t){for(var o in t)e[o]=t[o];return e}function St(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function cs(e,t,o){var n,s,r,a={};for(r in t)r=="key"?n=t[r]:r=="ref"?s=t[r]:a[r]=t[r];if(arguments.length>2&&(a.children=arguments.length>3?Ve.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)a[r]===void 0&&(a[r]=e.defaultProps[r]);return Be(e,a,n,s,null)}function Be(e,t,o,n,s){var r={type:e,props:t,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++zo,__i:-1,__u:0};return s==null&&T.vnode!=null&&T.vnode(r),r}function ue(e){return e.children}function He(e,t){this.props=e,this.context=t}function ae(e,t){if(t==null)return e.__?ae(e.__,e.__i+1):null;for(var o;t<e.__k.length;t++)if((o=e.__k[t])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?ae(e):null}function ds(e){if(e.__P&&e.__d){var t=e.__v,o=t.__e,n=[],s=[],r=K({},t);r.__v=t.__v+1,T.vnode&&T.vnode(r),Mt(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[o]:null,n,o??ae(t),!!(32&t.__u),s),r.__v=t.__v,r.__.__k[r.__i]=r,Vo(n,r,s),t.__e=t.__=null,r.__e!=o&&Ho(r)}}function Ho(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ho(e)}function Ro(e){(!e.__d&&(e.__d=!0)&&oe.push(e)&&!qe.__r++||Oo!=T.debounceRendering)&&((Oo=T.debounceRendering)||No)(qe)}function qe(){try{for(var e,t=1;oe.length;)oe.length>t&&oe.sort(Wo),e=oe.shift(),t=oe.length,ds(e)}finally{oe.length=qe.__r=0}}function Do(e,t,o,n,s,r,a,l,c,i,d){var h,p,u,g,f,m,w=n&&n.__k||Ue,y=t.length;for(c=ps(o,t,w,c,y),h=0;h<y;h++)(u=o.__k[h])!=null&&(p=u.__i!=-1&&w[u.__i]||De,u.__i=h,m=Mt(e,u,p,s,r,a,l,c,i,d),g=u.__e,u.ref&&p.ref!=u.ref&&(p.ref&&Ct(p.ref,null,u),d.push(u.ref,u.__c||g,u)),f==null&&g!=null&&(f=g),4&u.__u?(c=Uo(u,c,e),p.__e&&(p.__e=null)):typeof u.type=="function"&&m!==void 0?c=m:g&&(c=g.nextSibling),u.__u&=-7);return o.__e=f,c}function ps(e,t,o,n,s){var r,a,l,c,i,d=o.length,h=d,p=0;for(e.__k=new Array(s),r=0;r<s;r++)(a=t[r])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[r]=Be(null,a,null,null,null):Ge(a)?a=e.__k[r]=Be(ue,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[r]=Be(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[r]=a,c=r+p,a.__=e,a.__b=e.__b+1,l=null,(i=a.__i=hs(a,o,c,h))!=-1&&(h--,(l=o[i])&&(l.__u|=2)),l==null||l.__v==null?(i==-1&&(s>d?p--:s<d&&p++),typeof a.type!="function"&&(a.__u|=4)):i!=c&&(i==c-1?p--:i==c+1?p++:(i>c?p--:p++,a.__u|=4))):e.__k[r]=null;if(h)for(r=0;r<d;r++)(l=o[r])!=null&&(2&l.__u)==0&&(l.__e==n&&(n=ae(l)),Xo(l,l));return n}function Uo(e,t,o){var n,s;if(typeof e.type=="function"){for(n=e.__k,s=0;n&&s<n.length;s++)n[s]&&(n[s].__=e,t=Uo(n[s],t,o));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ae(e)),t=o.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function hs(e,t,o,n){var s,r,a,l=e.key,c=e.type,i=t[o],d=i!=null&&(2&i.__u)==0;if(i===null&&l==null||d&&l==i.key&&c==i.type)return o;if(n>(d?1:0)){for(s=o-1,r=o+1;s>=0||r<t.length;)if((i=t[a=s>=0?s--:r++])!=null&&(2&i.__u)==0&&l==i.key&&c==i.type)return a}return-1}function Lo(e,t,o){t[0]=="-"?e.setProperty(t,o??""):e[t]=o==null?"":typeof o!="number"||ls.test(t)?o:o+"px"}function Ne(e,t,o,n,s){var r,a;e:if(t=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)o&&t in o||Lo(e.style,t,"");if(o)for(t in o)n&&o[t]==n[t]||Lo(e.style,t,o[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace(Bo,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=o,o?n?o[ke]=n[ke]:(o[ke]=_t,e.addEventListener(t,r?kt:xt,r)):e.removeEventListener(t,r?kt:xt,r);else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&o==1?"":o))}}function Fo(e){return function(t){if(this.l){var o=this.l[t.type+e];if(t[We]==null)t[We]=_t++;else if(t[We]<o[ke])return;return o(T.event?T.event(t):t)}}}function Mt(e,t,o,n,s,r,a,l,c,i){var d,h,p,u,g,f,m,w,y,b,S,_,M,A,E,x,k=t.type;if(t.constructor!==void 0)return null;128&o.__u&&(c=!!(32&o.__u),r=[l=t.__e=o.__e]),(d=T.__b)&&d(t);e:if(typeof k=="function"){h=a.length;try{if(y=t.props,b=k.prototype&&k.prototype.render,S=(d=k.contextType)&&n[d.__c],_=d?S?S.props.value:d.__:n,o.__c?w=(p=t.__c=o.__c).__=p.__E:(b?t.__c=p=new k(y,_):(t.__c=p=new He(y,_),p.constructor=k,p.render=fs),S&&S.sub(p),p.state||(p.state={}),p.__n=n,u=p.__d=!0,p.__h=[],p._sb=[]),b&&p.__s==null&&(p.__s=p.state),b&&k.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=K({},p.__s)),K(p.__s,k.getDerivedStateFromProps(y,p.__s))),g=p.props,f=p.state,p.__v=t,u)b&&k.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),b&&p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(b&&k.getDerivedStateFromProps==null&&y!==g&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(y,_),t.__v==o.__v||!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(y,p.__s,_)===!1){t.__v!=o.__v&&(p.props=y,p.state=p.__s,p.__d=!1),t.__e=o.__e,t.__k=o.__k,t.__k.some(function(C){C&&(C.__=t)}),Ue.push.apply(p.__h,p._sb),p._sb=[],p.__h.length&&a.push(p),l=ae(o);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(y,p.__s,_),b&&p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(g,f,m)})}if(p.context=_,p.props=y,p.__P=e,p.__e=!1,M=T.__r,A=0,b)p.state=p.__s,p.__d=!1,M&&M(t),d=p.render(p.props,p.state,p.context),Ue.push.apply(p.__h,p._sb),p._sb=[];else do p.__d=!1,M&&M(t),d=p.render(p.props,p.state,p.context),p.state=p.__s;while(p.__d&&++A<25);p.state=p.__s,p.getChildContext!=null&&(n=K(K({},n),p.getChildContext())),b&&!u&&p.getSnapshotBeforeUpdate!=null&&(m=p.getSnapshotBeforeUpdate(g,f)),E=d!=null&&d.type===ue&&d.key==null?Go(d.props.children):d,l=Do(e,Ge(E)?E:[E],t,o,n,s,r,a,l,c,i),p.base=t.__e,t.__u&=-161,p.__h.length&&a.push(p),w&&(p.__E=p.__=null)}catch(C){if(a.length=h,t.__v=null,c||r!=null){if(C.then){for(t.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;r!=null&&(r[r.indexOf(l)]=null),t.__e=l}else if(r!=null)for(x=r.length;x--;)St(r[x])}else t.__e=o.__e;t.__k==null&&(t.__k=o.__k||[]),C.then||qo(t),T.__e(C,t,o)}}else r==null&&t.__v==o.__v?(t.__k=o.__k,t.__e=o.__e):l=t.__e=us(o.__e,t,o,n,s,r,a,c,i);return(d=T.diffed)&&d(t),128&t.__u?void 0:l}function qo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(qo))}function Vo(e,t,o){for(var n=0;n<o.length;n++)Ct(o[n],o[++n],o[++n]);T.__c&&T.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(r){r.call(s)})}catch(r){T.__e(r,s.__v)}})}function Go(e){return typeof e!="object"||e==null||e.__b>0?e:Ge(e)?e.map(Go):e.constructor!==void 0?null:K({},e)}function us(e,t,o,n,s,r,a,l,c){var i,d,h,p,u,g,f,m=o.props||De,w=t.props,y=t.type;if(y=="svg"?s="http://www.w3.org/2000/svg":y=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r!=null){for(i=0;i<r.length;i++)if((u=r[i])&&"setAttribute"in u==!!y&&(y?u.localName==y:u.nodeType==3)){e=u,r[i]=null;break}}if(e==null){if(y==null)return document.createTextNode(w);e=document.createElementNS(s,y,w.is&&w),l&&(T.__m&&T.__m(t,r),l=!1),r=null}if(y==null)m===w||l&&e.data==w||(e.data=w);else{if(r=y=="textarea"&&w.defaultValue!=null?null:r&&Ve.call(e.childNodes),!l&&r!=null)for(m={},i=0;i<e.attributes.length;i++)m[(u=e.attributes[i]).name]=u.value;for(i in m)u=m[i],i=="dangerouslySetInnerHTML"?h=u:i=="children"||i in w||i=="value"&&"defaultValue"in w||i=="checked"&&"defaultChecked"in w||Ne(e,i,null,u,s);for(i in w)u=w[i],i=="children"?p=u:i=="dangerouslySetInnerHTML"?d=u:i=="value"?g=u:i=="checked"?f=u:l&&typeof u!="function"||m[i]===u||Ne(e,i,u,m[i],s);if(d)l||h&&(d.__html==h.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(h&&(e.innerHTML=""),Do(t.type=="template"?e.content:e,Ge(p)?p:[p],t,o,n,y=="foreignObject"?"http://www.w3.org/1999/xhtml":s,r,a,r?r[0]:o.__k&&ae(o,0),l,c),r!=null)for(i=r.length;i--;)St(r[i]);l&&y!="textarea"||(i="value",y=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[i]||y=="progress"&&!g||y=="option"&&g!=m[i])&&Ne(e,i,g,m[i],s),i="checked",f!=null&&f!=e[i]&&Ne(e,i,f,m[i],s))}return e}function Ct(e,t,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&t==null||(e.__u=e(t))}else e.current=t}catch(s){T.__e(s,o)}}function Xo(e,t,o){var n,s;if(T.unmount&&T.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||Ct(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(r){T.__e(r,t)}n.base=n.__P=n.__n=null}if(n=e.__k)for(s=0;s<n.length;s++)n[s]&&Xo(n[s],t,o||typeof e.type!="function");o||St(e.__e),e.__c=e.__=e.__e=void 0}function fs(e,t,o){return this.constructor(e,o)}function Vi(e,t,o){var n,s,r,a;t==document&&(t=document.documentElement),T.__&&T.__(e,t),s=(n=typeof o=="function")?null:o&&o.__k||t.__k,r=[],a=[],Mt(t,e=(!n&&o||t).__k=cs(ue,null,[e]),s||De,De,t.namespaceURI,!n&&o?[o]:s?null:t.firstChild?Ve.call(t.childNodes):null,r,!n&&o?o:s?s.__e:t.firstChild,n,a),Vo(r,e,a),e.props.children=null}Ve=Ue.slice,T={__e:function(e,t,o,n){for(var s,r,a;t=t.__;)if((s=t.__c)&&!s.__)try{if((r=s.constructor)&&r.getDerivedStateFromError!=null&&(s.setState(r.getDerivedStateFromError(e)),a=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(e,n||{}),a=s.__d),a)return s.__E=s}catch(l){e=l}throw e}},zo=0,as=function(e){return e!=null&&e.constructor===void 0},He.prototype.setState=function(e,t){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=K({},this.state),typeof e=="function"&&(e=e(K({},o),this.props)),e&&K(o,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ro(this))},He.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ro(this))},He.prototype.render=ue,oe=[],No=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Wo=function(e,t){return e.__v.__b-t.__v.__b},qe.__r=0,bt=Math.random().toString(8),We="__d"+bt,ke="__a"+bt,Bo=/(PointerCapture)$|Capture$/i,_t=0,xt=Fo(!1),kt=Fo(!0),is=0;var fe,P,jt,Yo,_e=0,nn=[],O=T,Jo=O.__b,Ko=O.__r,Qo=O.diffed,Zo=O.__c,en=O.unmount,tn=O.__;function Ye(e,t){O.__h&&O.__h(P,e,_e||t),_e=0;var o=P.__H||(P.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function G(e){return _e=1,ms(rn,e)}function ms(e,t,o){var n=Ye(fe++,2);if(n.t=e,!n.__c&&(n.__=[o?o(t):rn(void 0,t),function(l){var c=n.__N?n.__N[0]:n.__[0],i=n.t(c,l);c!==i&&(n.__N=[i,n.__[1]],n.__c.setState({}))}],n.__c=P,!P.__f)){var s=function(l,c,i){if(!n.__c.__H)return!0;var d=!1,h=n.__c.props!==l;if(n.__c.__H.__.some(function(u){if(u.__N){d=!0;var g=u.__[0];u.__=u.__N,u.__N=void 0,g!==u.__[0]&&(h=!0)}}),r){var p=r.call(this,l,c,i);return d?p||h:p}return!d||h};P.__f=!0;var r=P.shouldComponentUpdate,a=P.componentWillUpdate;P.componentWillUpdate=function(l,c,i){if(this.__e){var d=r;r=void 0,s(l,c,i),r=d}a&&a.call(this,l,c,i)},P.shouldComponentUpdate=s}return n.__N||n.__}function Q(e,t){var o=Ye(fe++,3);!O.__s&&It(o.__H,t)&&(o.__=e,o.u=t,P.__H.__h.push(o))}function Yi(e,t){var o=Ye(fe++,4);!O.__s&&It(o.__H,t)&&(o.__=e,o.u=t,P.__h.push(o))}function X(e){return _e=5,ie(function(){return{current:e}},[])}function ie(e,t){var o=Ye(fe++,7);return It(o.__H,t)&&(o.__=e(),o.__H=t,o.__h=e),o.__}function Ji(e,t){return _e=8,ie(function(){return e},t)}function gs(){for(var e;e=nn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Xe),t.__h.some(Tt),t.__h=[]}catch(o){t.__h=[],O.__e(o,e.__v)}}}O.__b=function(e){P=null,Jo&&Jo(e)},O.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),tn&&tn(e,t)},O.__r=function(e){Ko&&Ko(e),fe=0;var t=(P=e.__c).__H;t&&(jt===P?(t.__h=[],P.__h=[],t.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(t.__h.some(Xe),t.__h.some(Tt),t.__h=[],fe=0)),jt=P},O.diffed=function(e){Qo&&Qo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(nn.push(t)!==1&&Yo===O.requestAnimationFrame||((Yo=O.requestAnimationFrame)||ws)(gs)),t.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),jt=P=null},O.__c=function(e,t){t.some(function(o){try{o.__h.some(Xe),o.__h=o.__h.filter(function(n){return!n.__||Tt(n)})}catch(n){t.some(function(s){s.__h&&(s.__h=[])}),t=[],O.__e(n,o.__v)}}),Zo&&Zo(e,t)},O.unmount=function(e){en&&en(e);var t,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{Xe(n)}catch(s){t=s}}),o.__H=void 0,t&&O.__e(t,o.__v))};var on=typeof requestAnimationFrame=="function";function ws(e){var t,o=function(){clearTimeout(n),on&&cancelAnimationFrame(t),setTimeout(e)},n=setTimeout(o,35);on&&(t=requestAnimationFrame(o))}function Xe(e){var t=P,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),P=t}function Tt(e){var t=P;e.__c=e.__(),P=t}function It(e,t){return!e||e.length!==t.length||t.some(function(o,n){return o!==e[n]})}function rn(e,t){return typeof t=="function"?t(e):t}var ys=0;function v(e,t,o,n,s,r){t||(t={});var a,l,c=t;if("ref"in c)for(l in c={},t)l=="ref"?a=t[l]:c[l]=t[l];var i={type:e,props:c,key:o,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ys,__i:-1,__u:0,__source:s,__self:r};if(typeof e=="function"&&(a=e.defaultProps))for(l in a)c[l]===void 0&&(c[l]=a[l]);return T.vnode&&T.vnode(i),i}var Et=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"item",Ze=e=>{let t=[],o=0,n="";for(let s of e)s==="("&&o++,s===")"&&o--,s===","&&!o?(t.push(n.trim()),n=""):n+=s;return n.trim()&&t.push(n.trim()),t},me=/(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi,vs=e=>Ze(e).map(t=>{let o=t.match(me)?.[0]||"#000000",n=(t.replace(me,"").match(/-?[\d.]+(?=px|\s|$)/g)||[]).map(Number);return{x:n[0]||0,y:n[1]||0,blur:n[2]||0,spread:n[3]||0,colour:et(o),inset:/inset/.test(t)}}),et=e=>{let t=J(e);if(!t)return e;let o=Math.round(t.a*255).toString(16).padStart(2,"0");return xe({...t,a:1}).slice(0,7)+(t.a<1?o:"")},$s={ease:[.25,.1,.25,1],linear:[0,0,1,1],"ease-in":[.42,0,1,1],"ease-out":[0,0,.58,1],"ease-in-out":[.42,0,.58,1]},Pt=e=>e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number)||$s[e];function L(e){let t=[...e.colours.map(i=>({key:i.token,hex:i.hex,name:i.name,role:i.role,share:i.share})),...Fe(e)?[{key:"on-primary",hex:Fe(e),name:"On primary",role:"Text on main buttons",share:0}]:[]].map(i=>{let d=J(i.hex);return{...i,rgb:$o(d),hsl:bo(d)}}),o=[];for(let i of e.fonts)o.some(d=>d.key===vt(i))||o.push({key:vt(i),name:i.name,use:i.use,stack:Eo(i),licence:i.licence,weights:i.weights});let n=i=>o.find(d=>d.name===$t(e,i)?.name)?.key||o[0]?.key||"body",s=e.scale.map(i=>({key:i.name,px:I(i.size,1),weight:i.weight,line:i.line,spacing:i.spacing||0,font:n(i.font),use:$t(e,i.font)?.use||i.font})),r=e.buttons[0],a=e.inputs[0],l=[["content",e.layout.width],["section-space",e.layout.section],["gap",e.layout.gap],["card-pad",e.layout.pad],["button-height",r?.h],["button-pad",r?.padX],["field-height",a?.h]].filter(i=>i[1]>0).map(([i,d])=>({key:i,px:I(d,1)})),c=[];for(let i of e.looks){if(i.kind!=="gradient"||!/gradient\(/.test(i.css))continue;let d=i.css.match(/background-image:\s*([\s\S]*?);/)?.[1].replace(/\s*\n\s*/g," ");if(!d||c.some(u=>u.css===d)||c.length>7)continue;let h=Et(i.name),p=2;for(;c.some(u=>u.key===h);)h=`${Et(i.name)}-${p++}`;c.push({key:h,css:d,name:i.name})}return{colours:t,fonts:o,type:s,size:l,gradient:c,space:e.spacing.map(i=>({key:String(i),px:i})),radius:e.radii.map(i=>({key:i.name,px:i.px,css:Po(i)})),border:(e.borders||[]).map(i=>({key:i.name,...i})),shadow:e.shadows.map(i=>({key:i.name,css:i.css,layers:vs(i.css)})),motion:e.motionTokens.map(i=>({key:i.name,ms:i.duration,easing:i.easing})),breakpoints:e.breakpoints||[]}}var sn=e=>{let t=L(e),o=n=>`${I(n/16,4)}rem`;return[["Colours",t.colours.map(n=>[`color-${n.key}`,n.hex,`${n.name}. ${n.rgb}, ${n.hsl}`])],["Gradients",t.gradient.map(n=>[`gradient-${n.key}`,n.css])],["Fonts",t.fonts.map(n=>[`font-${n.key}`,n.stack,n.licence==="licensed"?`stands in for ${n.name}`:""])],["Type scale",t.type.flatMap(n=>[[`text-${n.key}`,o(n.px),`${n.px}px`],[`leading-${n.key}`,n.line],...n.spacing?[[`tracking-${n.key}`,se(n.spacing)]]:[],[`weight-${n.key}`,n.weight]])],["Spacing",t.space.map(n=>[`space-${n.key}`,`${n.px}px`])],["Sizes",t.size.map(n=>[`size-${n.key}`,`${n.px}px`])],["Corners",t.radius.map(n=>[`radius-${n.key}`,n.css])],["Borders",t.border.map(n=>[`border-${n.key}`,`${n.px}px ${n.style} ${n.colour}`])],["Shadows",t.shadow.map(n=>[`shadow-${n.key}`,n.css])],["Motion",t.motion.flatMap(n=>[[`duration-${n.key}`,`${n.ms}ms`],[`ease-${n.key}`,n.easing]])]].filter(n=>n[1].length)},ne=e=>`${e.site}: ${e.url}`,tt=e=>String(e).replace(/\*\//g,"* /"),an=(e,t="")=>`${t}:root {
${sn(e).map(([o,n])=>`${t}  /* ${o} */
${n.map(([s,r,a])=>`${t}  --${s}: ${r};${a?` /* ${tt(a)} */`:""}`).join(`
`)}`).join(`

`)}
${t}}
`,ot=e=>`/* ${tt(ne(e))} */
${an(e)}`;function Ot(e){let t=[`// ${ne(e)}`],o=[],n=L(e);for(let[s,r]of sn(e))t.push("",`// ${s}`,...r.map(([a,l,c])=>`$${a}: ${l};${c?` // ${c}`:""}`));for(let[s,r,a]of[["colors",n.colours,"color"],["spacing",n.space,"space"],["radii",n.radius,"radius"],["shadows",n.shadow,"shadow"]])r.length&&o.push("",`$${s}: (`,...r.map(l=>`  "${l.key}": $${a}-${l.key},`),");");return t.push("","// Maps, for loops and lookups",...o.slice(1),"",'// Usage: @include text("body");',"@mixin text($name) {"),n.type.forEach((s,r)=>t.push(`  ${r?"} @else ":""}@if $name == "${s.key}" {`,`    font: $weight-${s.key} #{$text-${s.key}}/#{$leading-${s.key}} $font-${s.font};`,...s.spacing?[`    letter-spacing: $tracking-${s.key};`]:[])),t.push("  }","}",""),t.join(`
`).replace(/\} @else @if/g,"} @else if").replace(/^ {2}\} @else if/gm,"  } @else if")}function Rt(e){let t=L(e),o=s=>`${I(s/16,4)}rem`,n=['@import "tailwindcss";',"",`/* ${tt(ne(e))} */`,"@theme {",...t.colours.map(s=>`  --color-${s.key}: ${s.hex};`),"",...t.fonts.map(s=>`  --font-${s.key}: ${s.stack};`),""];for(let s of t.type)n.push(`  --text-${s.key}: ${o(s.px)};`,`  --text-${s.key}--line-height: ${s.line};`,...s.spacing?[`  --text-${s.key}--letter-spacing: ${se(s.spacing)};`]:[],`  --text-${s.key}--font-weight: ${s.weight};`);return n.push("",`  --spacing: ${e.unit===5?"5px":"4px"};`,`  --container-page: ${e.layout.width}px;`,"",...t.radius.map(s=>`  --radius-${s.key}: ${s.css};`),"",...t.shadow.map(s=>`  --shadow-${s.key}: ${s.css};`),"",...t.gradient.map(s=>`  --background-image-${s.key}: ${s.css};`),"",...t.motion.map(s=>`  --ease-${s.key}: ${s.easing};`),"}",""),n.push(`/* Try: <button class="bg-primary ${Io(e,"on-primary")||Fe(e)?"text-on-primary ":""}${e.radii.some(s=>s.name==="full"&&s.on==="buttons")?"rounded-full":"rounded-md"} px-6 py-3">\u2026</button> */`,""),n.join(`
`).replace(/\n{3,}/g,`

`)}function Lt(e){let t=L(e),o=r=>`${I(r/16,4)}rem`,n=(r,a)=>Object.fromEntries(r.map(l=>[l.key,a(l)])),s={colors:n(t.colours,r=>r.hex),fontFamily:n(t.fonts,r=>Ze(r.stack).map(a=>a.replace(/^'|'$/g,""))),fontSize:n(t.type,r=>[o(r.px),{lineHeight:String(r.line),letterSpacing:se(r.spacing),fontWeight:String(r.weight)}]),spacing:n(t.space.map(r=>({...r,key:`${r.key}px`})),r=>`${r.px}px`),maxWidth:{page:`${e.layout.width}px`},borderRadius:n(t.radius,r=>r.css),borderWidth:n(t.border,r=>`${r.px}px`),boxShadow:n(t.shadow,r=>r.css),backgroundImage:n(t.gradient,r=>r.css),transitionDuration:n(t.motion,r=>`${r.ms}ms`),transitionTimingFunction:n(t.motion,r=>r.easing)};for(let r of Object.keys(s))Object.keys(s[r]).length||delete s[r];return`// ${ne(e)}
/** @type {import('tailwindcss').Config} */
module.exports = ${Ke({content:["./index.html","./src/**/*.{js,jsx,ts,tsx}","./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],theme:{extend:s},plugins:[]})};
`}var Ke=(e,t="")=>{if(Array.isArray(e))return`[${e.map(o=>Ke(o,t)).join(", ")}]`;if(e&&typeof e=="object"){let o=Object.entries(e);return o.length?`{
${o.map(([n,s])=>`${t}  ${/^[a-z_$][\w$]*$/i.test(n)?n:JSON.stringify(n)}: ${Ke(s,`${t}  `)},`).join(`
`)}
${t}}`:"{}"}return JSON.stringify(e)},Je=e=>{let t=J(e)||{r:0,g:0,b:0,a:.1};return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>I(o/255,4)),...t.a<1&&{alpha:I(t.a,3)},hex:e.slice(0,7)}},U=e=>({value:e,unit:"px"}),Se=e=>JSON.stringify(e,null,2)+`
`;function Ft(e){let t=L(e),o={$description:`${e.site}, read from ${e.url}`},n=(s,r,a,l)=>{a.length&&(o[s]={$type:r,...Object.fromEntries(a.map(c=>[c.key,l(c)]))})};return n("color","color",t.colours,s=>({$value:Je(s.hex),$description:`${s.name}. ${s.role}. ${s.rgb}, ${s.hsl}.`})),n("gradient","gradient",t.gradient.map(s=>({...s,stops:xs(s.css)})).filter(s=>s.stops.length>1),s=>({$value:s.stops.map(r=>({color:Je(r.colour),position:r.at})),$description:`${s.name}. CSS: ${s.css}`})),n("font","fontFamily",t.fonts,s=>({$value:[s.use,"system-ui","sans-serif"],$description:s.licence==="licensed"?`Stands in for ${s.name}`:s.name})),n("typography","typography",t.type,s=>({$value:{fontFamily:`{font.${s.font}}`,fontSize:U(s.px),fontWeight:s.weight,lineHeight:s.line,letterSpacing:U(I(s.spacing*s.px,2))}})),n("space","dimension",t.space,s=>({$value:U(s.px)})),n("size","dimension",t.size,s=>({$value:U(s.px)})),n("radius","dimension",t.radius,s=>({$value:U(s.px)})),n("border","border",t.border,s=>({$value:{color:Je(s.colour),width:U(s.px),style:s.style}})),n("shadow","shadow",t.shadow,s=>({$value:s.layers.map(r=>({color:bs(r.colour),offsetX:U(r.x),offsetY:U(r.y),blur:U(r.blur),spread:U(r.spread),...r.inset&&{inset:!0}}))})),n("duration","duration",t.motion,s=>({$value:{value:s.ms,unit:"ms"}})),n("easing","cubicBezier",t.motion.filter(s=>Pt(s.easing)),s=>({$value:Pt(s.easing)})),Se(o)}var bs=e=>{let t=J(e);return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>I(o/255,4)),alpha:I(t.a,3),hex:e.slice(0,7)}};function xs(e){let t=e.match(/gradient\(([\s\S]*)\)/)?.[1];if(!t)return[];let o=Ze(t).map(n=>({colour:n.match(me)?.[0],at:n.replace(me,"").match(/([\d.]+)%/)?.[1]})).filter(n=>n.colour&&J(n.colour));return o.map((n,s)=>({colour:et(n.colour),at:n.at!=null?I(n.at/100,3):I(s/Math.max(1,o.length-1),3)}))}var zt=e=>Se({name:e.site,source:e.url,colors:L(e).colours.map(({key:t,name:o,role:n,hex:s,rgb:r,hsl:a,share:l})=>({token:t,name:o,role:n,hex:s,rgb:r,hsl:a,...l>=1&&{shareOfPage:`${I(l)}%`}}))});function Nt(e){let t=L(e),o={},n=(r,a,l)=>{if(!a.length)return;let c=o;for(let i of r)c=c[i]??={};for(let i of a)c[i.key]=l(i)},s=r=>({$type:"dimension",$value:U(r)});return n(["color"],t.colours,r=>({$type:"color",$value:{...Je(r.hex),alpha:1},$description:`${r.name}. ${r.role}.`})),n(["font","family"],t.fonts,r=>({$type:"fontFamily",$value:r.use})),n(["font","size"],t.type,r=>s(r.px)),n(["font","weight"],t.type,r=>({$type:"number",$value:r.weight})),n(["font","line-height"],t.type,r=>s(I(r.px*r.line,1))),n(["font","letter-spacing"],t.type,r=>s(I(r.px*r.spacing,2))),n(["space"],t.space,r=>s(r.px)),n(["size"],t.size,r=>s(r.px)),n(["radius"],t.radius,r=>s(r.px)),n(["border-width"],t.border,r=>s(r.px)),n(["duration"],t.motion,r=>({$type:"duration",$value:{value:I(r.ms/1e3,3),unit:"s"}})),Se(o)}function Wt(e){let t=L(e),o={},n=(s,r,a,l,c)=>{a.length&&(o[s]=Object.fromEntries(a.map(i=>[i.key,{value:l(i),type:r,...c&&{description:c(i)}}])))};return n("color","color",t.colours,s=>s.hex,s=>`${s.name}. ${s.role}.`),n("gradient","color",t.gradient.filter(s=>/^linear-gradient/.test(s.css)&&Ze(s.css).length===1),s=>s.css.replace(me,et)),n("fontFamilies","fontFamilies",t.fonts,s=>s.use),n("fontSizes","fontSizes",t.type,s=>String(s.px)),n("fontWeights","fontWeights",t.type,s=>String(s.weight)),n("lineHeights","lineHeights",t.type,s=>`${I(s.line*100,1)}%`),n("letterSpacing","letterSpacing",t.type,s=>`${I(s.spacing*100,2)}%`),n("typography","typography",t.type,s=>({fontFamily:`{fontFamilies.${s.font}}`,fontWeight:`{fontWeights.${s.key}}`,fontSize:`{fontSizes.${s.key}}`,lineHeight:`{lineHeights.${s.key}}`,letterSpacing:`{letterSpacing.${s.key}}`})),n("spacing","spacing",t.space,s=>String(s.px)),n("sizing","sizing",t.size,s=>String(s.px)),n("borderRadius","borderRadius",t.radius,s=>String(s.px)),n("borderWidth","borderWidth",t.border,s=>String(s.px)),n("border","border",t.border,s=>({color:s.colour,width:String(s.px),style:s.style==="dashed"?"dashed":"solid"})),n("boxShadow","boxShadow",t.shadow,s=>s.layers.map(r=>({x:String(r.x),y:String(r.y),blur:String(r.blur),spread:String(r.spread),color:r.colour,type:r.inset?"innerShadow":"dropShadow"}))),Se(o)}function nt(e){let t=L(e),o=f=>{let m=J(f);if(!m)return f;if(m.a<.01)return"transparent";let w=m.a===1&&t.colours.find(y=>y.hex===xe(m));return w?`var(--color-${w.key})`:et(f)},n=f=>f?f.replace(me,o):"",s=f=>{let m=/%/.test(f)?9999:parseFloat(f)||0,w=t.radius.find(y=>m>200?y.px===9999:Math.abs(y.px-m)<.6);return w?`var(--radius-${w.key})`:`${m>200?9999:I(m,1)}px`},r=f=>{let m=t.shadow.find(w=>w.css===f);return m?`var(--shadow-${m.key})`:f},a=t.motion[0],l=a?`var(--duration-${a.key}) var(--ease-${a.key})`:"160ms ease",c=t.type.find(f=>f.key==="body")?.font||t.fonts[0]?.key||"body",i=f=>[`font: var(--weight-${f.key}) var(--text-${f.key})/var(--leading-${f.key}) var(--font-${f.font})`,...f.spacing?[`letter-spacing: var(--tracking-${f.key})`]:[]],d=[],h=t.colours.find(f=>f.key==="text")?"text":"primary";d.push(["Page","body",["margin: 0","background: var(--color-background)",`color: var(--color-${h})`,...t.type.find(f=>f.key==="body")?i(t.type.find(f=>f.key==="body")):[]]]),d.push(["",".container",["width: min(100% - 40px, var(--size-content))","margin-inline: auto"]]),e.layout.section&&d.push(["",".section",["padding-block: clamp(48px, 8vw, var(--size-section-space))"]]);for(let f of t.type)f.key!=="body"&&d.push([d.some(m=>m[0]==="Text styles")?"":"Text styles",`.${f.key}`,["margin: 0",...i(f),...f.px>=40?[`font-size: clamp(${I(Math.max(32,f.px*.55)/16,3)}rem, ${I(f.px/1280*100,1)}vw, var(--text-${f.key}))`]:[]]]);let p=new Set;e.buttons.slice(0,4).forEach((f,m)=>{let w=m?Et(f.name).replace(/-?button-?/,"")||"alt":"";for(;w&&p.has(w);)w+="-2";p.add(w);let y=m?`.btn-${w}`:".btn";d.push([m?"":"Buttons",y,[...m?[]:["display: inline-flex","align-items: center","justify-content: center","gap: 8px","cursor: pointer","text-decoration: none",`transition: background-color ${l}, color ${l}, border-color ${l}, transform ${l}, opacity ${l}`],`min-height: ${f.h}px`,`padding: ${f.padY}px ${f.padX}px`,`border: ${n(f.border)||"0"}`,`border-radius: ${s(f.radius)}`,`background: ${f.image&&f.image!=="none"?f.image:o(f.bg)}`,`color: ${o(f.fg)}`,`font: ${f.weight} ${I(f.size,1)}px/1.2 var(--font-${c})`,...f.shadow&&f.shadow!=="none"?[`box-shadow: ${r(f.shadow)}`]:[]],m?`btn btn-${w}`:"btn",f.text||f.name])}),e.buttons.length&&d.push(["",".btn:hover",["opacity: .88"]],["",".btn:focus-visible",["outline: 2px solid currentColor","outline-offset: 3px"]]);let u=e.cards[0];u&&d.push(["Card",".card",[`background: ${o(u.bg)}`,`border: ${n(u.border)||"0"}`,`border-radius: ${s(u.radius)}`,`padding: ${u.pad||24}px`,...u.shadow!=="none"?[`box-shadow: ${r(u.shadow)}`]:[]]]);let g=e.inputs[0];return g&&d.push(["Text field",".field",["width: 100%","box-sizing: border-box",`min-height: ${g.h}px`,`padding: 0 ${g.padX||12}px`,`background: ${o(g.bg)}`,`color: ${o(g.fg)}`,`border: ${n(g.border)||"0"}`,`border-radius: ${s(g.radius)}`,`font: 400 ${I(g.size||16,1)}px/1.4 var(--font-${c})`]],["",".field:focus-visible",["outline: 2px solid var(--color-primary)","outline-offset: 2px"]]),d}var ln=(e,t=o=>o)=>e.map(([o,n,s])=>`${o?`/* ${o} */
`:""}${t(n)} {
${s.map(r=>`  ${r};`).join(`
`)}
}`).join(`

`)+`
`,Bt=e=>`/* ${tt(ne(e))}
   Needs variables.css on the same page. */

${ln(nt(e))}`,le=e=>`${ot(e)}
${ln(nt(e))}`,z=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),At=e=>{let t=L(e).fonts.filter(o=>o.licence!=="system");return t.length?`https://fonts.googleapis.com/css2?${[...new Map(t.map(o=>[o.use,o])).values()].map(o=>`family=${o.use.replace(/ /g,"+")}`).join("&")}&display=swap`:""},Qe=(e,t="")=>{let o=At(e);return o?`<link rel="stylesheet" href="${z(o)}"${t}>
`:""},cn=(e,t,o="class")=>nt(e).filter(n=>n[3]).map(n=>`${t}<button type="button" ${o}="${n[3]}">${z(ks(n[3]))}</button>`).join(`
`),ks=e=>e==="btn"?"Main action":"Second action",dn=e=>e.scale.find(t=>t.name!=="body"&&t.size>20)?.name||"body";function Ht(e){let t=L(e),o=(r,a)=>a?`<section>
<h2>${r}</h2>
${a}
</section>
`:"",n=(r,a)=>a.length?`<div class="${r}">
${a.join(`
`)}
</div>`:"",s=(r,a)=>a.length?`<table><thead><tr>${r.map(l=>`<th>${l}</th>`).join("")}</tr></thead><tbody>
${a.map(l=>`<tr>${l.map(c=>`<td>${c}</td>`).join("")}</tr>`).join(`
`)}
</tbody></table>`:"";return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${z(e.site)} style guide</title>
${Qe(e)}<style>
${le(e).replace(/<\/style/gi,"<\\/style")}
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
.g-stage { background: var(--color-background); color: var(--color-${t.colours.some(r=>r.key==="text")?"text":"primary"}); border: 1px solid #e3e3e3; border-radius: 8px; padding: 32px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; overflow: hidden; }
</style>
</head>
<body class="guide">
<header>
<h1>${z(e.site)}</h1>
<p>${z(e.summary)}</p>
<small>Read from <a href="${z(e.url)}">${z(e.url)}</a></small>
</header>
${o("Colours",n("g-colours",t.colours.map(r=>`<div><i style="background:${r.hex}"></i><b>${z(r.name)}</b><small>${z(r.role)}</small><small>${r.hex}</small><small>${r.rgb}</small><small>${r.hsl}</small><small>--color-${r.key}</small></div>`)))}${o("Gradients",n("g-colours",t.gradient.map(r=>`<div><i style="background:${z(r.css)}"></i><b>${z(r.name)}</b><small>--gradient-${r.key}</small></div>`)))}${o("Type",`${n("g-stage",t.type.map(r=>`<div style="flex:1 0 100%;font:${r.weight} ${Math.min(r.px,72)}px/${r.line} var(--font-${r.font});letter-spacing:${se(r.spacing)}">${z(r.key)}</div>`))}
${s(["Name","Font","Size","Weight","Line height","Letter spacing"],t.type.map(r=>[r.key,z(r.use),`${r.px}px`,r.weight,r.line,se(r.spacing)]))}`)}${o("Spacing and sizes",`${n("g-shapes",t.space.map(r=>`<div><i style="width:${r.px}px;height:${r.px}px"></i><small>${r.px}</small></div>`))}
${s(["Size","Value"],t.size.map(r=>[r.key,`${r.px}px`]))}`)}${o("Corners",n("g-shapes",t.radius.map(r=>`<div><i style="width:88px;height:64px;border-radius:${r.css}"></i><small>${r.key}, ${r.px===9999?"round":r.css}</small></div>`)))}${o("Borders",s(["Name","Value"],t.border.map(r=>[r.key,`${r.px}px ${r.style} ${r.colour}`])))}${o("Shadows",n("g-shapes",t.shadow.map(r=>`<div><i style="width:120px;height:72px;background:#fff;border-radius:8px;box-shadow:${z(r.css)}"></i><small>${r.key}</small></div>`)))}${o("Components",`<div class="g-stage">
${cn(e,"")}
${e.cards[0]?`<div class="card">Card</div>
`:""}${e.inputs[0]?`<input class="field" placeholder="Text field" aria-label="Text field" style="max-width:280px">
`:""}</div>`)}${o("Motion",s(["Name","Time","Curve"],t.motion.map(r=>[r.key,`${r.ms}ms`,`<code>${z(r.easing)}</code>`])))}${o("Rules",`<ul>
${[...e.rules.yes,...e.rules.no].map(r=>`<li>${z(r)}</li>`).join(`
`)}
</ul>`)}</body>
</html>
`}var pn=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),hn=e=>{let t=L(e),o=(n,s)=>Object.fromEntries(n.map(r=>[r.key,s(r)]));return Ke({color:o(t.colours,n=>n.hex),font:o(t.fonts,n=>n.stack),text:o(t.type,n=>({fontFamily:t.fonts.find(s=>s.key===n.font)?.stack,fontSize:`${n.px}px`,fontWeight:n.weight,lineHeight:n.line,letterSpacing:se(n.spacing)})),space:o(t.space,n=>n.px),radius:o(t.radius,n=>n.px),shadow:o(t.shadow,n=>n.css),motion:o(t.motion,n=>({duration:n.ms,easing:n.easing}))})},_s=e=>nt(e).filter(t=>t[3]).map(t=>t[3].split("btn-")[1]).filter(Boolean),Dt=e=>`// ${ne(e)}
export const tokens = ${hn(e)};

const css = \`
${pn(le(e))}\`;

// Put <Theme> once, around your app.
export function Theme({ children }) {
  return (
    <>
${At(e)?`      <link rel="stylesheet" href="${At(e)}" />
`:""}      <style>{css}</style>
      {children}
    </>
  );
}

${e.buttons.length?`// kind: ${["main",..._s(e)].map(t=>`"${t}"`).join(", ")}
export function Button({ kind = "main", className = "", ...props }) {
  return <button type="button" className={\`btn \${kind === "main" ? "" : \`btn-\${kind}\`} \${className}\`} {...props} />;
}

`:""}${e.cards.length?`export function Card({ className = "", ...props }) {
  return <div className={\`card \${className}\`} {...props} />;
}

`:""}${e.inputs.length?`export function Field({ className = "", ...props }) {
  return <input className={\`field \${className}\`} {...props} />;
}

`:""}// name: ${L(e).type.map(t=>`"${t.key}"`).join(", ")}
export function Text({ as: Tag = "p", name = "body", className = "", ...props }) {
  return <Tag className={\`\${name} \${className}\`} {...props} />;
}
`,Ss=e=>({list:[...new Map(L(e).fonts.filter(o=>o.licence!=="system").map(o=>[o.use,o])).values()],id:o=>o.replace(/ /g,"_"),v:o=>`font${o.key.replace(/^./,n=>n.toUpperCase())}`});function Ms(e){let t=Ss(e),o=L(e),n=le(e);for(let r of o.fonts){let a=t.list.find(l=>l.use===r.use);a&&(n=n.replace(new RegExp(`(--font-${r.key}: )'[^']+'`),`$1var(--next-${a.key})`))}let s=r=>[...new Set(r.weights.map(a=>Math.min(900,Math.max(100,Math.round(a/100)*100))))].map(a=>`"${a}"`).join(", ");return[{name:"app/globals.css",text:n},...t.list.length?[{name:"app/fonts.js",text:`import { ${t.list.map(r=>t.id(r.use)).join(", ")} } from "next/font/google";

${t.list.map(r=>`export const ${t.v(r)} = ${t.id(r.use)}({ subsets: ["latin"], weight: [${s(r)}], variable: "--next-${r.key}" });`).join(`
`)}
`}]:[],{name:"app/layout.jsx",text:`import "./globals.css";
${t.list.length?`import { ${t.list.map(t.v).join(", ")} } from "./fonts";
`:""}
export const metadata = { title: "Your site" };

export default function RootLayout({ children }) {
  return (
    <html lang="en"${t.list.length?` className={\`${t.list.map(r=>`\${${t.v(r)}.variable}`).join(" ")}\`}`:""}>
      <body>{children}</body>
    </html>
  );
}
`},{name:"app/page.jsx",text:`export default function Page() {
  return (
    <main className="container section">
      <h1 className="${dn(e)}">Your headline</h1>
      <p>One sentence about what you do.</p>
${e.buttons.length?`      <button type="button" className="btn">Main action</button>
`:""}    </main>
  );
}
`}]}function Cs(e){let t=L(e).motion.at(-1);return[{name:"index.html",text:`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your site</title>
${Qe(e)}<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="container section">
  <h1 class="${dn(e)}" data-reveal>Your headline</h1>
  <p data-reveal>One sentence about what you do.</p>
${e.buttons.length?`  <p data-reveal>
${cn(e,"    ")}
  </p>
`:""}${e.cards.length?`  <div class="card" data-reveal>A card</div>
`:""}</main>
<script src="script.js" defer><\/script>
</body>
</html>
`},{name:"style.css",text:le(e)},{name:"script.js",text:`// Fades in every element marked data-reveal, once, when it enters the screen.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.style.opacity = "";
    target.animate(
      [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
      { duration: ${t?.ms||500}, easing: ${JSON.stringify(t&&Pt(t.easing)?t.easing:"ease-out")} }
    );
  }), { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => { el.style.opacity = 0; seen.observe(el); });
}
`}]}function js(e){return`import { useEffect } from "react"

// ${ne(e)}
export const tokens = ${hn(e)}

const css = \`
${pn(an(e))}\`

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
`}function Ts(e){let t=L(e),o=n=>n.replace(/-/g," ").replace(/^./,s=>s.toUpperCase());return Se({$schema:"https://schemas.wp.org/trunk/theme.json",version:3,settings:{color:{palette:t.colours.map(n=>({slug:n.key,name:n.name,color:n.hex})),...t.gradient.length&&{gradients:t.gradient.map(n=>({slug:n.key,name:n.name,gradient:n.css}))}},layout:{contentSize:`${Math.min(e.layout.width,760)}px`,wideSize:`${e.layout.width}px`},typography:{fluid:!0,fontFamilies:t.fonts.map(n=>({slug:n.key,name:n.use,fontFamily:n.stack})),fontSizes:t.type.map(n=>({slug:n.key,name:o(n.key),size:`${I(n.px/16,4)}rem`}))},spacing:{spacingSizes:t.space.map(n=>({slug:n.key,name:`${n.px}px`,size:`${n.px}px`}))},...t.shadow.length&&{shadow:{presets:t.shadow.map(n=>({slug:n.key,name:o(n.key),shadow:n.css}))}},custom:{radius:Object.fromEntries(t.radius.map(n=>[n.key,n.css]))}},styles:{color:{background:"var(--wp--preset--color--background)",text:`var(--wp--preset--color--${t.colours.some(n=>n.key==="text")?"text":"primary"})`},typography:{fontFamily:`var(--wp--preset--font-family--${t.type.find(n=>n.key==="body")?.font||t.fonts[0]?.key})`,...t.type.some(n=>n.key==="body")&&{fontSize:"var(--wp--preset--font-size--body)",lineHeight:String(t.type.find(n=>n.key==="body").line)}}}})}var F=(e,t)=>(o,n)=>[{name:e,text:t(o,n)}],nl=[["read","Read and share"],["code","Code"],["design","Figma"],["build","Site builders"]],Is=[{group:"read",id:"design",label:"DESIGN.md",files:F("DESIGN.md",ze),steps:["Put it in the root of your project.","Tell Claude, Cursor or any AI builder to follow DESIGN.md."]},{group:"read",id:"prompt",label:"AI prompt",files:F("style-prompt.txt",Ao),steps:["Paste it into your AI tool and describe your page on the last line."]},{group:"read",id:"guide",label:"Style guide",files:F("style-guide.html",Ht),steps:["Open the file in any browser. Print it to PDF to share it."]},{group:"read",id:"palette",label:"Palette",files:F("palette.json",zt),steps:["Every colour with its name, role, HEX, RGB and HSL value."]},{group:"code",id:"css",label:"CSS variables",files:F("variables.css",ot),steps:["Load it before your own CSS. Use a value like this: color: var(--color-primary)."]},{group:"code",id:"scss",label:"SCSS",files:F("_variables.scss",Ot),steps:['Put it with your Sass files and add: @use "variables" as *;','Set text with @include text("body");']},{group:"code",id:"components",label:"Components",files:F("components.css",Bt),steps:["Load variables.css first, then this file.","Use the classes: btn, card, field, container and one class per text style."]},{group:"code",id:"tailwind",label:"Tailwind v4",files:F("theme.css",Rt),steps:["Use it as your main CSS file. The classes follow: bg-primary, text-display, rounded-md."]},{group:"code",id:"tailwind3",label:"Tailwind v3",files:F("tailwind.config.js",Lt),steps:["Replace the config in your project root, or copy the extend part into yours."]},{group:"code",id:"json",label:"JSON tokens",files:F("design-tokens.json",Ft),steps:["The W3C design token format. Style Dictionary and most token tools read it."]},{group:"code",id:"react",label:"React",files:F("theme.jsx",Dt),steps:["Save it in your project and wrap your app in <Theme>.",'Then use <Button>, <Card>, <Field> and <Text name="display">.']},{group:"code",id:"next",label:"Next.js",files:Ms,steps:["Unzip it into your project. It fills app/globals.css, app/fonts.js, app/layout.jsx and app/page.jsx.","If you already have a layout, copy only the two import lines and the className."],notes:["If Next.js says a font has no such weight, delete that weight in app/fonts.js."]},{group:"code",id:"html",label:"HTML, CSS, JS",files:Cs,steps:["Unzip and open index.html. It is a small starter page in this style."]},{group:"design",id:"figma",label:"Figma variables",files:F("figma-variables.json",Nt),steps:["In Figma, open the Variables view and create a new collection.","Drag this file in. Colours, sizes, font names, weights, spacing and corners become variables. No plugin needed.","To update it later, right-click the mode and choose Import mode."],notes:["Figma cannot import text styles, shadows or gradients this way. Use the Tokens Studio file for those."]},{group:"design",id:"studio",label:"Tokens Studio",files:F("tokens-studio.json",Wt),steps:["Install the free plugin Tokens Studio for Figma and open it.","Select a token set, switch to the JSON view at the top right, paste this and save at the bottom.","Choose Export to Figma in the plugin to turn the tokens into variables, text styles and effect styles."],notes:["This uses the plugin\u2019s default \u201Clegacy\u201D token format. If yours is set to W3C DTCG, switch it under Settings first."]},{group:"build",id:"webflow",label:"Webflow",files:e=>[{name:"webflow-head-code.html",text:`${Qe(e)}<style>
${le(e)}</style>
`}],steps:["Open Site settings, then Custom code, and paste this into the Head code box. Save and publish.","In the Designer, give elements the classes btn, card, field, container or a text style name such as display.","To get native Webflow variables, create them in the Variables panel, or paste variables.css into the third-party app Variable Importer."],notes:["Webflow has no built-in file import for variables. Custom code needs a paid Site plan or Workspace and shows on the published site, not on the canvas."]},{group:"build",id:"framer",label:"Framer",files:F("StyleTokens.tsx",js),steps:["Open Assets, then Code, create a new component and replace its content with this file.","Drop StyleTokens once on each page, or in a layout template. Your code can now use var(--color-primary).","For the visual editor, add the colours and text styles by hand under Assets, Styles. The values are in style-guide.html."],notes:["Framer has no file import for colour or text styles, so the last step is manual."]},{group:"build",id:"wordpress",label:"WordPress",files:F("theme.json",Ts),steps:["For a block theme: put this in the root folder of your child theme. The colours, fonts and sizes appear in the Site Editor.","For a classic theme: open Appearance, Customize, Additional CSS and paste the CSS variables format instead."],notes:["Needs WordPress 6.6 or newer. If your theme already has a theme.json, merge the settings part."]},{group:"build",id:"shopify",label:"Shopify",files:e=>[{name:"design-tokens.liquid",text:`{% comment %} ${ne(e).replace(/%\}/g,"")} {% endcomment %}
${Qe(e)}<style>
${le(e)}</style>
`}],steps:["Duplicate the theme. Choose Edit code and add this as snippets/design-tokens.liquid.",'In layout/theme.liquid, add {% render "design-tokens" %} just before </head>.',"Use the classes and variables in your sections."]},{group:"build",id:"wix",label:"Wix",files:F("global.css",le),steps:["In Wix Studio, turn on code, open global.css and paste this in.","Give elements a custom class such as btn or card in the Inspector.","In the classic Wix editor, custom CSS is not available. Open Site Design and type in the HEX values from the palette."]}].map(e=>({notes:[],...e})),un=(e,t,o)=>Is.find(n=>n.id===t).files(e,o);function Ut(e,t){if(typeof t!="string")return t?.size===0||t?.byteLength===0?`${e} is empty.`:"";if(!t.trim())return`${e} is empty.`;if(/\.json$/.test(e)){try{JSON.parse(t)}catch{return`${e} is not valid JSON.`}return""}if(/\.(css|scss)$/.test(e)){let o=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)/g,"");if(o.split("{").length!==o.split("}").length)return`${e} has a missing bracket.`;if(/:\s*(undefined|NaN|null|\[object)/.test(o))return`${e} has a value that could not be read.`}return""}var Es=Uint32Array.from({length:256},(e,t)=>{for(let o=0;o<8;o++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),Ps=e=>{let t=-1;for(let o=0;o<e.length;o++)t=Es[(t^e[o])&255]^t>>>8;return~t>>>0},As=async e=>typeof e=="string"?new TextEncoder().encode(e):e instanceof Uint8Array?e:new Uint8Array(await e.arrayBuffer());async function Os(e){let t=new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}async function fn(e,t=new Date){let o=[],n=[],s=new Set,r=0,a=0,l=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,c=t.getFullYear()-1980<<9|t.getMonth()+1<<5|t.getDate();for(let d of e){let h=d.name.replace(/^\/+/,"").replace(/\.\.(\/|$)/g,""),p=2,[,u,g]=h.match(/^(.*?)(\.[^./]*)?$/);for(;s.has(h.toLowerCase());)h=`${u}-${p++}${g||""}`;s.add(h.toLowerCase());let f=new TextEncoder().encode(h),m=await As(d.text),w=/\.(png|jpe?g|webp|gif|woff2?|zip|mp4)$/i.test(h)?m:await Os(m),y=w.length<m.length,b=y?w:m,S=new DataView(new ArrayBuffer(26));[[0,20],[2,2048],[4,y?8:0],[6,l],[8,c],[22,f.length],[24,0]].forEach(([x,k])=>S.setUint16(x,k,!0)),[[10,Ps(m)],[14,b.length],[18,m.length]].forEach(([x,k])=>S.setUint32(x,k,!0));let _=(x,k)=>{let C=new DataView(new ArrayBuffer(4+k));return C.setUint32(0,x,!0),C},M=_(67324752,0),A=_(33639248,2),E=new DataView(new ArrayBuffer(14));A.setUint16(4,20,!0),E.setUint32(10,r,!0),o.push(M,S,f,b),n.push(A,S,E,f),r+=30+f.length+b.length,a+=46+f.length}let i=new DataView(new ArrayBuffer(22));return i.setUint32(0,101010256,!0),i.setUint16(8,s.size,!0),i.setUint16(10,s.size,!0),i.setUint32(12,a,!0),i.setUint32(16,r,!0),new Blob([...o,...n,i],{type:"application/zip"})}var mn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var gn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var wn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var yn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var vn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var $n=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var bn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var xn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var kn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var _n=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Sn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Mn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Cn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var jn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Tn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var In=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var En=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Pn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var An=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var On=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Rn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ln=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Fn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var zn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Nn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Wn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Bn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Hn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Dn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Un=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var qn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Vn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Gn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Xn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Yn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Jn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Kn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Qn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Zn=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var er=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var tr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var or=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var nr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var rr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var sr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ar=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ir=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var lr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var cr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var dr=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ea={back:mn,bookmark:gn,check:wn,chevron:yn,record:vn,copy:$n,help:bn,download:xn,external:kn,folderPlus:_n,folder:Sn,library:Mn,locate:Cn,monitor:jn,pencil:Tn,play:In,rotate:En,search:Pn,phone:An,trash:On,upload:Rn,x:Ln,pause:Fn,repeat:zn,undo:Nn,select:Wn,section:Bn,page:Hn,camera:Dn,spot:Un,archive:qn,up:Vn,down:Gn,container:Xn,globe:Yn,palette:Jn,component:Kn,motion:Qn,film:Zn,layers:er,stop:tr,info:or,mouse:nr,scroll:rr,eye:sr,loader:ar,type:ir,sparkles:lr,code:cr,arrowRight:dr},Pa=Object.fromEntries(Object.entries(Ea).map(([e,t])=>[e,t.slice(t.indexOf("<svg")).replace(/class="[^"]*"/,"")])),pr=({name:e,size:t=16})=>v("span",{class:"icon",style:{"--size":`${t}px`},"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Pa[e]}}),Me=({icon:e,primary:t,quiet:o,small:n,children:s,class:r="",...a})=>v("button",{type:"button",class:`btn${t?" btn-main":""}${o?" btn-quiet":""}${n?" btn-small":""} ${r}`,...a,children:[e&&v(pr,{name:e,size:n?14:16}),s&&v("span",{children:s})]}),td=({icon:e,label:t,...o})=>v("button",{type:"button",class:"btn-icon","aria-label":t,"data-tip":t,...o,children:v(pr,{name:e})});function hr({items:e,value:t,onChange:o,label:n,wrap:s}){let r=X(null);return v("div",{class:s?"chips":"tabs",role:"tablist","aria-label":n,ref:r,onKeyDown:l=>{let c={ArrowRight:1,ArrowLeft:-1}[l.key];if(!c)return;l.preventDefault();let i=e.findIndex(h=>h[0]===t),d=e[(i+c+e.length)%e.length];o(d[0]),requestAnimationFrame(()=>r.current?.querySelector("[aria-selected=true]")?.focus())},children:e.map(([l,c,i])=>v("button",{type:"button",role:"tab","aria-selected":l===t,tabIndex:l===t?0:-1,onClick:()=>o(l),children:[c,i>0&&v("em",{children:i})]},l))})}var od=({title:e,aside:t,children:o,flush:n})=>v("section",{class:"tray",children:[v("header",{children:[v("h2",{children:e}),t&&v("div",{class:"aside",children:t})]}),v("div",{class:`well${n?" well-flush":""}`,children:o})]});async function Aa(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.append(t),t.select();let o=document.execCommand("copy");return t.remove(),o}}function nd({text:e,children:t="Copy",primary:o,small:n,onCopied:s,...r}){let[a,l]=G(!1),c=X();return Q(()=>()=>clearTimeout(c.current),[]),v(Me,{icon:a?"check":"copy",primary:o,small:n,...r,onClick:async()=>{let i=typeof e=="function"?await e():e;i&&await Aa(i)&&(l(!0),s?.(),clearTimeout(c.current),c.current=setTimeout(()=>l(!1),1400))},children:a?"Copied":t})}var qt=(e,t)=>dispatchEvent(new CustomEvent("whatsit-toast",{detail:{text:e,undo:t}}));function rd(){let[e,t]=G(null),o=X();return Q(()=>{let n=s=>{t(s.detail),clearTimeout(o.current),o.current=setTimeout(()=>t(null),s.detail.undo?8e3:3400)};return addEventListener("whatsit-toast",n),()=>removeEventListener("whatsit-toast",n)},[]),v("div",{role:"status","aria-live":"polite",children:e&&v("div",{class:"toast",children:[v("span",{children:e.text}),e.undo&&v("button",{type:"button",onClick:()=>{e.undo(),t(null)},children:"Undo"})]},e.text)})}var Oa={json:"application/json",html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml",md:"text/markdown",zip:"application/zip",png:"image/png",webp:"image/webp"};function Ra(e,t,{quiet:o}={}){let n=Ut(e,t);if(n)return qt(`${n} Nothing was downloaded.`),!1;let s=URL.createObjectURL(t instanceof Blob?t:new Blob([t],{type:Oa[e.split(".").pop()]||"text/plain"})),r=document.createElement("a");return r.href=s,r.download=e.split("/").pop(),r.hidden=!0,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),12e4),o||qt(`${r.download} sent to your downloads.`),!0}async function sd(e,t){let o=t.map(n=>Ut(n.name,n.text)).find(Boolean);return o?(qt(`${o} Nothing was downloaded.`),!1):Ra(`${e}.zip`,await fn(t))}var ad=({text:e,max:t=320})=>v("pre",{class:"code",tabIndex:0,style:{maxHeight:`${t}px`},children:v("code",{children:e.length>6e4?`${e.slice(0,6e4)}

\u2026 ${(e.length-6e4).toLocaleString("en-US")} more characters. Copy or download to get all of it.`:e})}),id=({colour:e,size:t=28})=>v("span",{class:"swatch",style:{"--c":e,width:`${t}px`,height:`${t}px`}}),ld=({children:e,tone:t})=>v("p",{class:`note${t?` note-${t}`:""}`,children:e}),cd=e=>{try{return new URL(e).host.replace(/^www\./,"")}catch{return""}},dd=(e,t=32)=>{let o=new URL(chrome.runtime.getURL("/_favicon/"));return o.searchParams.set("pageUrl",e),o.searchParams.set("size",t),o.href},pd=e=>{let t=(Date.now()-e)/864e5;return t<1&&new Date(e).getDate()===new Date().getDate()?"Today":t<2?"Yesterday":new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",...t>300&&{year:"numeric"}})};var La=/^(fade-in|fade-up|fade-down|slide-in-left|slide-in-right|slide-up|slide-down|scale-in|scale-down-in|pop-in|blur-in|flip-in|rotate-in)$/,ur={"fade-in":"Fade in","fade-up":"Fade in","fade-down":"Fade in","blur-in":"Fade in","fade-out":"Fade out","slide-out":"Fade out","slide-in-left":"Slide in","slide-in-right":"Slide in","slide-up":"Slide in","slide-down":"Slide in",shift:"State change","fade-through":"Fade in","scale-in":"Scale in","scale-down-in":"Scale in","pop-in":"Spring motion","flip-in":"3D motion","rotate-in":"Rotation","clip-reveal":"Mask reveal",stagger:"Stagger","text-split":"Split text","text-mask":"Text reveal","text-fill":"Text reveal",typewriter:"Text reveal","webgl-scene":"3D motion","canvas-scene":"Canvas motion","video-loop":"Video",marquee:"Marquee","line-draw":"SVG animation",lottie:"SVG animation",parallax:"Parallax","scroll-scrub":"Scroll-linked motion","scroll-scale":"Scroll-linked motion","progress-bar":"Scroll-linked motion","smooth-scroll":"Smooth scroll",pin:"Sticky scroll","horizontal-scroll":"Horizontal scroll","hover-tilt":"3D tilt",magnetic:"Magnetic cursor","custom-cursor":"Custom cursor","page-transition":"Page transition",loading:"Loading animation",shimmer:"Loading animation","count-up":"Counter",press:"Micro-interaction",transition:"State change",resize:"State change","colour-shift":"State change"};function at(e){let t=[],o=n=>n&&!t.includes(n)&&t.push(n);return e.trigger==="view"&&(La.test(e.id)||/^(clip-reveal|stagger)$/.test(e.id))&&o("Scroll reveal"),ur[e.id]?o(ur[e.id]):/^hover-/.test(e.id)?o(e.w>150&&e.h>90?"Card hover":"Micro-interaction"):e.trigger==="loop"?o("Infinite loop"):e.trigger==="scroll"&&o("Scroll-linked motion"),e.trigger==="loop"&&e.id!=="marquee"&&o("Infinite loop"),(e.stagger>8||e.id==="text-split")&&o("Stagger"),ft(e)&&o("Spring motion"),e.onSvg&&o("SVG animation"),t.length||o("Custom motion"),t}var fr={"CSS animation":["high","Read from the site","The values come from the CSS of the site."],"Hover rule":["high","Read from the site","The values come from the hover styles of the site."],"CSS transition":["high","Read from the site","The values come from the CSS of the site."],GSAP:["high","Read from the site","The values come from the GSAP animation running on the page."],Framer:["high","Read from the site","The values come from the Framer settings inside the page."],"Web Animations":["high","Read from the site","The values come from an animation the page was running."],Recorded:["medium","Measured","The values were measured while it played. Distances are exact. Time and speed curve are the closest fit."],"AOS library":["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that library."],Elementor:["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that builder."],"Scroll library":["low","Reconstructed","The page gives a speed. How far it travels is an estimate."],JavaScript:["low","Partly inferred","The start state is read from the page. The time and speed curve sit inside JavaScript, so they are a sensible guess."],Scene:["high","Filmed from the page","The film shows what the page really draws. The code behind a drawn scene cannot be read, so the code below is a starting point in the same colours."],Video:["high","Filmed from the page","This is a video file on the page, so there is no animation code behind it."],Reference:["none","Standard version","This is the usual way to build it. It was not taken from a website."]};function je(e){if(!e.frames?.length&&!e.scene&&e.source!=="Reference")return{level:"medium",label:"Reconstructed",text:"The page clearly uses this effect. The code is a standard way to build it, not the code of the site."};let[t,o,n]=fr[e.source]||fr.JavaScript,s=e.sure==="guess"||e.sure==="likely";return{level:t,label:o,text:s&&t!=="none"?`${n} The name is the closest match, not a certain one.`:n}}var yd={high:"High",medium:"Medium",low:"Low",none:"Reference"},Vt=e=>e[0].toUpperCase()+e.slice(1),rt=e=>Math.round(e*10)/10,Fa={all:"Everywhere in the picture",edges:"Mostly along the edges",centre:"Mostly in the middle",left:"Mostly on the left",right:"Mostly on the right",top:"Mostly at the top",bottom:"Mostly at the bottom",none:"Nothing moved while it was filmed",scroll:"It stands still until the page scrolls, then it changes with the scroll"},Xt=e=>{let t=e.scene;return[["Drawn by",t.engine||(e.id==="video-loop"?"A video file":"JavaScript on a canvas")],["Size on screen",`${t.w} \xD7 ${t.h}px`],["Layer",t.behind?"Behind the content":t.over?"On top of the content":"Part of the content"],["Stays put while you scroll",t.fixed?"Yes":"No"],...t.length?[["One round",`${Math.round(t.length*10)/10}s, then again`]]:[],...t.moves?[["What moves",Fa[t.moves]]]:[]]};function Yt(e){if(e.scene)return Xt(e);let t=re(e),o=te(e.frames?.[0]||{}),n=te(e.frames?.at(-1)||{}),s=[],r=(i,d)=>d&&s.push([i,d]),a=e.iterations===-1||e.iterations===1/0;r("Starts",e.trigger==="press"?"When you press it":e.trigger==="pointer"?"When the cursor is near":t.when),r(e.guessTiming?"Duration, estimated":"Duration",t.duration),t.duration&&r("Delay",t.delay||"None"),r("Between items",t.stagger),r("Easing",t.easing&&(t.feels?Vt(t.feels):t.easing));let l=[Math.abs(o.x-n.x)>.1&&`${rt(o.x)}${o.unitX} to ${rt(n.x)}${n.unitX} sideways`,Math.abs(o.y-n.y)>.1&&`${rt(o.y)}${o.unit} to ${rt(n.y)}${n.unit} up or down`].filter(Boolean).join(", ");r("Position",l&&Vt(l));let c=t.changes.filter(([i])=>!/position|^opacity$/.test(i));e.frames?.length&&r("Opacity",(t.changes.find(([i])=>i==="opacity")||[]).slice(1).join(" to ")||"Does not change");for(let[i,d,h]of c.slice(0,6))r(Vt(i),`${d} to ${h}`);return r("Scroll",{scroll:e.pinned?"Stays pinned while you scroll past":"Follows the scrollbar, forward and back",view:"Plays once when it enters the screen"}[e.trigger]||"Not linked to scrolling"),r("Interaction",{hover:"Plays when you point at it and reverses when you leave",press:"Plays while the button is held down",pointer:"Follows the cursor",state:"Plays when its state changes, for example after a click"}[e.trigger]||(/smooth|cursor|page-tr/.test(e.id)?"":"None")),e.frames?.length&&r("Repeats",a?/alternate/.test(e.direction||"")?"Forever, back and forth":"Forever":e.iterations>1?`${e.iterations} times`:"No"),e.uses>1&&r("Used on",`${e.uses} elements`),e.source&&e.source!=="Reference"&&r("Found in",e.source==="Recorded"?"Your recording":e.source),s}var st=e=>e<1e3?`${Math.round(e)}ms`:`${Math.round(e/10)/100}s`,Gt=e=>{let t=J(e);return t?xe(t):e};function we(e={}){let t=te(e),o=[],n=(r,a,l,c)=>Math.abs(r)>.5&&o.push(`${Math.round(Math.abs(r)*10)/10}${a} ${r>0?l:c}`);e.opacity!=null&&+e.opacity<.99?o.push(+e.opacity<.01?"invisible":`${Math.round(e.opacity*100)}% visible`):e.opacity!=null&&o.push("fully visible"),n(t.y,t.unit,"lower","higher"),n(t.x,t.unitX,"to the right","to the left"),Math.abs(t.scaleX-1)>.002&&Math.abs(t.scaleX-t.scaleY)<.002?o.push(`at ${Math.round(t.scaleX*1e3)/10}% size`):(Math.abs(t.scaleX-1)>.002&&o.push(`${Math.round(t.scaleX*100)}% wide`),Math.abs(t.scaleY-1)>.002&&o.push(`${Math.round(t.scaleY*100)}% tall`)),Math.abs(t.rotate)>.1&&o.push(`turned ${Math.round(t.rotate)}\xB0`),(Math.abs(t.rotateX)>.1||Math.abs(t.rotateY)>.1)&&o.push("tilted in depth");let s=parseFloat(String(e.filter||"").match(/blur\(([\d.]+)/)?.[1]||0);if(s&&o.push(`blurred by ${s}px`),e.clipPath&&e.clipPath!=="none"){let r=Math.max(0,...(e.clipPath.match(/-?[\d.]+(?=%)/g)||[]).map(Number));o.push(/^inset/.test(e.clipPath)?r>=99?"covered by a mask":r>.5?`${Math.round(100-r)}% uncovered`:"fully uncovered":"cut to a shape")}return e.backgroundColor&&o.push(`background ${Gt(e.backgroundColor)}`),e.color&&o.push(`text ${Gt(e.color)}`),e.borderColor&&o.push(`border ${Gt(e.borderColor)}`),e.boxShadow&&o.push(e.boxShadow==="none"||/^rgba\(0, 0, 0, 0\)/.test(e.boxShadow)?"no shadow":"with a shadow"),e.strokeDashoffset!=null&&o.push(Math.abs(parseFloat(e.strokeDashoffset))>.01?"line not drawn yet":"line fully drawn"),e.width&&o.push(`${e.width} wide`),e.height&&o.push(`${e.height} tall`),o.length?o.join(", "):"in its normal place and look"}var za=e=>e[0].toUpperCase()+e.slice(1);function vd(e){if(e.numbers)return[{name:"Start",at:"0ms",text:`Shows ${e.numbers[0]}`},{name:"End",at:st(e.duration||1500),text:`Shows ${e.numbers[1]}`}];let t=e.frames||[],o=t.length;if(o<2)return[];let n=e.trigger==="scroll",s=e.duration||600,r=i=>n?`${Math.round(i*100)}% scrolled`:st(i*s),a=[],l=o>6?[0,Math.round((o-1)/4),Math.round((o-1)/2),Math.round((o-1)*3/4),o-1]:t.map((i,d)=>d);for(let i of l){let d=t[i].offset??i/(o-1);a.push({p:d,name:i===0?"Start":i===o-1?"End":"Between",at:r(d),text:za(we(t[i]))})}let c=_o[e.easing||"ease"]||e.easing?.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number);if(o===2&&c&&!n){let i=Math.round(So(c,.5)*100);a.splice(1,0,{p:.5,name:"Halfway",at:r(.5),text:i===50?"Exactly half of the way. The speed is even.":`${i}% of the way. ${i>60?"It starts fast and slows down.":i<40?"It starts slowly and speeds up.":"Slow, fast, slow."}`})}return o===2&&n&&a.splice(1,0,{p:.5,name:"Halfway",at:r(.5),text:"Half of the way. The scrollbar is the clock."}),e.stagger>0&&a.push({name:"Next item",at:`+${st(e.stagger)}`,text:`Every following item starts ${st(e.stagger)} after the one before.`}),e.iterations===-1&&a.push({name:"Then",at:"",text:/alternate/.test(e.direction||"")?"It runs back to the start, again and again.":"It jumps to the start and goes on without a stop."}),e.trigger==="hover"&&a.push({name:"Pointer leaves",at:"",text:"The same way back to the start."}),a}function $d(e){let t=re(e),o=e.frames?.length>1?we(e.frames[0]):"",n=t.duration?` and be finished after ${t.duration}`:"";return e.scene?e.id==="video-loop"?"Reload the page. The film should start by itself, without sound, and begin again at the end.":"Reload the page. The colours should drift slowly and lean a little toward your pointer.":o?{view:`Reload the page and scroll to the element. It should begin ${o}${n}.`,load:`Reload the page. It should begin ${o}${n}.`,hover:`Point at the element. The change should take ${t.duration||"a moment"} and go back when you leave.`,press:"Hold the mouse button down on it, then let go. It should give way and come back.",loop:`Watch it for ${t.duration||"one round"}. The start and the end should meet without a jump.`,scroll:"Scroll slowly down, then up again. It should follow your scrolling both ways.",state:`Open or change the element. It should begin ${o}${n}.`}[e.trigger]||`It should begin ${o}${n}.`:"Open the page and use the element. It should feel like the preview above."}var Ce=(e,t={})=>[{opacity:"0",transform:`translateY(${e})`,...t},{opacity:"1",transform:"translateY(0px)",...Object.fromEntries(Object.keys(t).map(o=>[o,o==="filter"?"blur(0px)":"none"]))}],j=(e,t,o,n)=>({trigger:e,duration:t,frames:o,easing:"cubic-bezier(0.22, 1, 0.36, 1)",iterations:1,...n}),N=(e,t,o)=>j("loop",e,t,{iterations:-1,easing:"linear",...o}),W=(e,t,o)=>j("hover",250,[e,t],{easing:"ease-out",...o}),ge=(e,t,o)=>j("scroll",0,[e,t],{easing:"linear",...o}),$=(e,t)=>({transform:e,...t}),Na={"fade-in":j("view",600,[{opacity:"0"},{opacity:"1"}]),"fade-up":j("view",700,Ce("24px")),"fade-down":j("view",700,Ce("-24px")),"fade-out":j("state",300,[{opacity:"1"},{opacity:"0"}],{easing:"ease-in"}),"slide-out":j("state",350,[{opacity:"1",transform:"translateY(0px)"},{opacity:"0",transform:"translateY(-24px)"}],{easing:"ease-in"}),"slide-in-left":j("view",700,[{opacity:"0",transform:"translateX(-48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-in-right":j("view",700,[{opacity:"0",transform:"translateX(48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-up":j("view",700,[$("translateY(100%)"),$("translateY(0%)")]),"slide-down":j("view",700,[$("translateY(-100%)"),$("translateY(0%)")]),shift:j("state",300,[$("translateX(0px)"),$("translateX(24px)")]),"fade-through":j("state",3e3,[{offset:0,opacity:"0"},{offset:.1,opacity:"1"},{offset:.9,opacity:"1"},{offset:1,opacity:"0"}]),"scale-in":j("view",600,[{opacity:"0",transform:"scale(0.9)"},{opacity:"1",transform:"scale(1)"}]),"scale-down-in":j("view",900,[{opacity:"0",transform:"scale(1.15)"},{opacity:"1",transform:"scale(1)"}]),"pop-in":j("view",500,[{opacity:"0",transform:"scale(0.6)"},{opacity:"1",transform:"scale(1)"}],{easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"}),"blur-in":j("view",800,Ce("12px",{filter:"blur(12px)"})),"clip-reveal":j("view",900,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}]),"flip-in":j("view",800,[{opacity:"0",transform:"perspective(800px) rotateX(60deg)"},{opacity:"1",transform:"perspective(800px) rotateX(0deg)"}]),"rotate-in":j("view",700,[{opacity:"0",transform:"rotate(-12deg)"},{opacity:"1",transform:"rotate(0deg)"}]),stagger:j("view",600,Ce("20px"),{stagger:90,count:4}),"text-split":j("view",700,Ce("0.6em"),{stagger:45,count:5,pieces:5}),"text-mask":j("view",800,[$("translateY(110%)"),$("translateY(0%)")],{stagger:80,count:3,clipped:!0}),typewriter:j("load",1500,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}],{easing:"steps(24)"}),"text-fill":ge({opacity:"0.2"},{opacity:"1"}),marquee:N(18e3,[$("translateX(0%)"),$("translateX(-50%)")]),spin:N(1e3,[$("rotate(0deg)"),$("rotate(360deg)")]),float:N(2400,[$("translateY(0px)"),$("translateY(-12px)")],{easing:"ease-in-out",direction:"alternate"}),pulse:N(1600,[{transform:"scale(1)",opacity:"1"},{transform:"scale(1.05)",opacity:"0.7"}],{easing:"ease-in-out",direction:"alternate"}),ping:N(1200,[{transform:"scale(1)",opacity:"0.8"},{transform:"scale(2.2)",opacity:"0"}],{easing:"cubic-bezier(0, 0, 0.2, 1)"}),blink:N(1e3,[{opacity:"1"},{opacity:"0"}],{easing:"steps(2, jump-none)"}),shimmer:N(1600,[{backgroundPosition:"200% 0"},{backgroundPosition:"-200% 0"}]),"gradient-shift":N(8e3,[{backgroundPosition:"0% 50%"},{backgroundPosition:"100% 50%"}],{easing:"ease-in-out",direction:"alternate"}),orbit:N(6e3,[$("rotate(0deg) translateX(60px) rotate(0deg)"),$("rotate(360deg) translateX(60px) rotate(-360deg)")]),bounce:N(700,[$("translateY(0px)"),$("translateY(-24px)")],{easing:"cubic-bezier(0.33, 1, 0.68, 1)",direction:"alternate"}),loop:N(4e3,[$("rotate(-3deg)"),$("rotate(3deg)")],{easing:"ease-in-out",direction:"alternate"}),loading:N(900,[$("rotate(0deg)"),$("rotate(360deg)")]),shake:j("state",400,[$("translateX(0px)"),$("translateX(-8px)"),$("translateX(8px)"),$("translateX(-5px)"),$("translateX(5px)"),$("translateX(0px)")],{easing:"ease-in-out"}),"line-draw":j("view",1600,[{strokeDashoffset:"1"},{strokeDashoffset:"0"}],{easing:"ease-in-out"}),"count-up":j("view",1500,[],{numbers:["0","1,200"]}),parallax:ge($("translateY(80px)"),$("translateY(-80px)")),"scroll-scrub":ge({opacity:"0",transform:"translateY(60px)"},{opacity:"1",transform:"translateY(0px)"}),"scroll-scale":ge($("scale(0.8)"),$("scale(1)")),"progress-bar":ge($("scaleX(0)"),$("scaleX(1)")),"horizontal-scroll":ge($("translateX(0%)"),$("translateX(-66%)"),{pinned:!0}),"hover-lift":W($("translateY(0px)"),$("translateY(-6px)")),"hover-grow":W($("scale(1)"),$("scale(1.04)")),"hover-shrink":W($("scale(1)"),$("scale(0.97)")),"hover-image-zoom":W($("scale(1)"),$("scale(1.06)"),{onChild:!0,isImage:!0,duration:600}),"hover-underline":W($("scaleX(0)"),$("scaleX(1)"),{pseudo:"::after"}),"hover-colour":W({backgroundColor:"#ffffff",color:"#171717"},{backgroundColor:"#171717",color:"#ffffff"}),"hover-shadow":W({boxShadow:"0 1px 2px rgba(0,0,0,.08)"},{boxShadow:"0 14px 30px rgba(0,0,0,.16)"}),"hover-fade":W({opacity:"1"},{opacity:"0.7"}),"hover-reveal":W({opacity:"0"},{opacity:"1"},{onChild:!0}),"hover-nudge":W($("translateX(0px)"),$("translateX(4px)"),{onChild:!0}),"hover-swap":W($("translateY(0%)"),$("translateY(-100%)"),{onChild:!0}),"hover-tilt":W($("perspective(800px) rotateX(0deg) rotateY(0deg)"),$("perspective(800px) rotateX(6deg) rotateY(-8deg)")),"hover-generic":W({opacity:"1",transform:"scale(1)"},{opacity:"0.9",transform:"scale(1.02)"}),press:j("press",120,[$("scale(1)"),$("scale(0.96)")],{easing:"ease-out"}),transition:j("state",300,[{opacity:"0.4",transform:"scale(0.98)"},{opacity:"1",transform:"scale(1)"}],{easing:"ease-in-out"}),"colour-shift":N(4e3,[{backgroundColor:"#e8e8e8"},{backgroundColor:"#9a9a9a"}],{easing:"ease-in-out",direction:"alternate"}),resize:j("state",350,[{height:"0px"},{height:"120px"}])},Wa={"webgl-scene":"loop","canvas-scene":"loop","video-loop":"loop","smooth-scroll":"scroll",pin:"scroll",magnetic:"pointer","custom-cursor":"pointer","page-transition":"load",lottie:"load"};function Ba(e){return{...ko(e),trigger:Wa[e]||"load",frames:[],iterations:1,...Na[e],source:"Reference",sure:"sure",why:[]}}var Y="https://gsap.com/docs/v3/",H="https://motion.dev/docs/",ce="https://developer.mozilla.org/en-US/docs/Web/",mr={trigger:["GSAP ScrollTrigger",`${Y}Plugins/ScrollTrigger/`],split:["GSAP SplitText",`${Y}Plugins/SplitText/`],draw:["GSAP DrawSVG",`${Y}Plugins/DrawSVGPlugin/`],smoother:["GSAP ScrollSmoother",`${Y}Plugins/ScrollSmoother/`],flip:["GSAP Flip",`${Y}Plugins/Flip/`],text:["GSAP TextPlugin",`${Y}Plugins/TextPlugin/`],quick:["GSAP quickTo",`${Y}GSAP/gsap.quickTo()/`],fromto:["GSAP fromTo",`${Y}GSAP/gsap.fromTo()/`],eases:["GSAP ease visualiser",`${Y}Eases/`],staggers:["GSAP staggers","https://gsap.com/resources/getting-started/Staggers/"],seamless:["GSAP seamless loop",`${Y}HelperFunctions/helpers/seamlessLoop/`],mscroll:["Motion scroll animations",`${H}react-scroll-animations`],mhover:["Motion hover animation",`${H}react-hover-animation`],manim:["Motion for React",`${H}react-animation`],mspring:["Motion springs",`${H}react-transitions`],mstagger:["Motion stagger",`${H}stagger`],msplit:["Motion splitText",`${H}split-text`],mcursor:["Motion cursor",`${H}cursor`],mticker:["Motion Ticker",`${H}react-ticker`],mgest:["Motion gestures",`${H}react-gestures`],msvg:["Motion SVG animation",`${H}react-svg-animation`],mlayout:["Motion layout animation",`${H}react-layout-animations`],mnumber:["Motion AnimateNumber",`${H}react-animate-number`],three:["three.js manual","https://threejs.org/manual/"],webgl:["MDN: WebGL",`${ce}API/WebGL_API/Tutorial`],canvas:["MDN: Canvas",`${ce}API/Canvas_API/Tutorial`],video:["MDN: the video element",`${ce}HTML/Reference/Elements/video`],css:["MDN: CSS animation",`${ce}CSS/animation`],sda:["MDN: scroll-driven animations",`${ce}CSS/CSS_scroll-driven_animations`],view:["MDN: View Transitions",`${ce}API/View_Transition_API`],waapi:["MDN: Web Animations",`${ce}API/Web_Animations_API`],lenis:["Lenis","https://github.com/darkroomengineering/lenis"],lottie:["Lottie docs","https://lottie.airbnb.tech/"]},Ha={"webgl-scene":["three","webgl"],"canvas-scene":["canvas","webgl"],"video-loop":["video"],"text-split":["split","msplit","mstagger"],"text-mask":["split","msplit"],"text-fill":["split","trigger","mscroll"],typewriter:["text"],"line-draw":["draw","msvg"],marquee:["seamless","mticker"],"count-up":["mnumber","trigger"],stagger:["staggers","mstagger"],magnetic:["quick","mcursor","mspring"],"custom-cursor":["quick","mcursor"],"hover-tilt":["quick","mgest"],press:["mgest","mspring"],"smooth-scroll":["lenis","smoother"],pin:["trigger","sda"],"horizontal-scroll":["trigger","mscroll"],"page-transition":["view","flip","mlayout"],lottie:["lottie"],resize:["mlayout","flip"],"pop-in":["mspring","eases"]};function Da(e){let t=Ha[e.id]||(e.trigger==="scroll"?["trigger","mscroll","sda"]:e.trigger==="view"?["trigger","mscroll"]:e.trigger==="hover"?["mhover","mgest"]:e.trigger==="loop"?["css","manim"]:["fromto","manim","css"]);return[...new Set([...t,...ft(e)?["mspring"]:[],...e.stagger>8?["mstagger"]:[]])].slice(0,4).map(o=>({label:mr[o][0],url:mr[o][1]}))}var gr=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function bd(e,t){let o=e.trim()||t?.find||"web animation",n=encodeURIComponent(o),s=t&&/^(lottie|loading|line-draw|shimmer|spin|pulse|ping|loop|bounce|orbit)$/.test(t.id),r=t&&/scene|scroll|parallax|pin|page-transition|smooth|marquee|text-|cursor|magnetic/.test(t.id),a={google:["Google",`https://www.google.com/search?q=${n}`,"Articles and tutorials"],codepen:["CodePen",`https://codepen.io/search/pens?q=${n}`,"Working code to open and edit"],dribbble:["Dribbble",`https://dribbble.com/search/${gr(o)}`,"Designer shots"],pinterest:["Pinterest",`https://www.pinterest.com/search/pins/?q=${n}`,"Visual references"],awwwards:["Awwwards",`https://www.awwwards.com/inspiration_search/${gr(o)}/`,"Award-winning sites"],lottie:["LottieFiles",`https://lottiefiles.com/search?q=${n}&category=animations`,"Ready vector animations"],youtube:["YouTube",`https://www.youtube.com/results?search_query=${encodeURIComponent(`${o} tutorial`)}`,"Video tutorials"]};return(s?["lottie","codepen","dribbble","pinterest","youtube","google"]:r?["codepen","awwwards","youtube","pinterest","dribbble","google"]:["codepen","dribbble","pinterest","youtube","google"]).map(l=>({id:l,label:a[l][0],url:a[l][1],why:a[l][2]}))}var yr={"webgl-scene":"three.js shader background glow model hero","canvas-scene":"particles background generative","video-loop":"background video hero film",magnetic:"follow mouse pointer pull attract button sticky","custom-cursor":"follow mouse pointer blob dot trail","hover-tilt":"mouse 3d card perspective follow",marquee:"logos scrolling text running news infinite sideways","text-split":"letters words characters headline title type kinetic appear one by one each line","text-mask":"headline lines title type hidden","text-fill":"words paragraph highlight read",typewriter:"letters typing headline","pop-in":"spring bouncy elastic","clip-reveal":"image mask curtain wipe picture reveal",parallax:"depth background slower layers",pin:"sticky fixed stays apple scroll","horizontal-scroll":"sideways gallery","page-transition":"route navigation between pages barba",loading:"wait spinner progress",shimmer:"skeleton placeholder wait","line-draw":"svg stroke path signature pen",lottie:"after effects json vector svg","smooth-scroll":"inertia momentum lenis locomotive","count-up":"numbers stats digits",stagger:"cascade list cards one by one",float:"hover up down levitate",press:"click tap button micro interaction active",resize:"accordion open close expand collapse","hover-lift":"card hover raise","hover-image-zoom":"card hover picture","hover-underline":"link menu line","hover-swap":"button text roll",bounce:"jump ball","scroll-scale":"zoom scroll","progress-bar":"reading blog",ping:"live dot status notification"},Ua=new Set("a an the of on in to and or with for that when while it is are my from at by me i like effect effects animation animations animated motion".split(" ")),vr={view:"scroll reveal appears enters screen",load:"page load start",hover:"hover mouse over point",loop:"infinite loop forever repeat",scroll:"scroll linked scrub scrolltrigger",pointer:"cursor mouse",press:"click tap",state:"click change state"},wr=Object.entries(xo).filter(([e,t])=>t.kind==="motion"&&e!=="custom-motion").map(([e])=>{let t=Ba(e);return{m:t,strong:[t.name,...t.aka,...at(t)].join(" ").toLowerCase(),weak:[t.says,t.find,yr[e],vr[t.trigger],...Da(t).map(o=>o.label)].join(" ").toLowerCase()}});function xd(e,t=[]){let o=e.toLowerCase().split(/[^a-z0-9]+/).filter(l=>l&&!Ua.has(l)),n=l=>l.length>4?l.replace(/(ing|ed|es|s)$/,""):l,s=(l,c)=>{let i=0,d=0;for(let h of o.map(n)){let p=new RegExp(`\\b${h}`).test(l),u=new RegExp(`\\b${h}`).test(c);(p||u)&&d++,i+=p?3:u?1:0}return d>=Math.ceil(o.length*.6)?i*(d===o.length?2:1):0};if(!o.length)return{here:t,all:wr.map(l=>l.m)};let r=(l,c)=>l.map(i=>[c(i),i]).filter(i=>i[0]).sort((i,d)=>d[0]-i[0]).map(i=>i[1]),a=l=>[[l.name,...l.aka||[],...at(l),l.on].join(" ").toLowerCase(),[l.says,l.source,yr[l.id],vr[l.trigger]].join(" ").toLowerCase()];return{here:r(t,l=>s(...a(l))),all:r(wr,l=>s(l.strong,l.weak)).map(l=>l.m)}}var $r=new URLSearchParams(location.search).get("tab");async function _d(){if($r)return chrome.tabs.get(+$r);let[e]=await chrome.tabs.query({active:!0,currentWindow:!0});return e}var qa=e=>/^(https?|file):/.test(e?.url||"")&&!/^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/.test(e.url),br="Chrome does not let any extension read this page. Open a normal website and try again.",it=(e,t,o)=>chrome.tabs.sendMessage(e.id,{to:"page",type:t,...o},{frameId:0});async function q(e,t,o={}){if(!qa(e))throw new Error(br);let n;try{n=await it(e,"ping")}catch{n=null}if(!n?.ok)try{await chrome.scripting.executeScript({target:{tabId:e.id},files:["page.js"]})}catch{throw new Error(/^file:/.test(e.url)?"Turn on \u201CAllow access to file URLs\u201D for Whatsit in chrome://extensions first.":br)}if(n=await it(e,t,o),!n?.ok)throw new Error(n?.error||"The page did not answer. Reload it and try again.");return n.value}var xr=e=>new Promise(t=>setTimeout(t,e));async function Jt(e){for(let t=0;;t++)try{return await chrome.tabs.captureVisibleTab(e.windowId,{format:"png"})}catch(o){if(t>3||!/quota|MAX_CAPTURE/i.test(o.message))throw o;await xr(550)}}var Te=e=>new Promise(t=>{let o=new FileReader;o.onload=()=>t(o.result),o.readAsDataURL(e)});async function Va(e,t,o=900,n="image/webp"){let s=await chrome.tabs.get(e.id);if(!s.active)return"";let r=t?await q(e,"rect",{...t,scroll:!0}):null,a=await Jt(s),l=await createImageBitmap(await(await fetch(a)).blob());if(r)for(let[f,m]of[["x","w"],["y","h"]])r[m]<64&&(r[f]-=(64-r[m])/2,r[m]=64);let c=r?l.width/r.vw:1,i=r?{x:Math.max(0,r.x)*c,y:Math.max(0,r.y)*c,r:Math.min(r.vw,r.x+r.w)*c,b:Math.min(r.vh,r.y+r.h)*c}:{x:0,y:0,r:l.width,b:l.height},d=Math.max(1,i.r-i.x),h=Math.max(1,i.b-i.y),p=Math.min(1,o*(globalThis.devicePixelRatio||1)/d,1400/h),u=new OffscreenCanvas(Math.max(1,Math.round(d*p)),Math.max(1,Math.round(h*p))),g=u.getContext("2d");return g.imageSmoothingQuality="high",g.drawImage(l,i.x,i.y,d,h,0,0,u.width,u.height),Te(await u.convertToBlob({type:n,quality:.86}))}var Ga=async(e,t,o,n="image/webp")=>{let s=await createImageBitmap(await(await fetch(e)).blob()),r=s.width/t.vw,a=Math.max(0,t.x)*r,l=Math.max(0,t.y)*r,c=Math.min(t.vw,t.x+t.w)*r-a,i=Math.min(t.vh,t.y+t.h)*r-l;if(c<2||i<2)return"";let d=Math.min(1,o/c,o/i),h=new OffscreenCanvas(Math.max(1,Math.round(c*d)),Math.max(1,Math.round(i*d))),p=h.getContext("2d");return p.imageSmoothingQuality="high",p.drawImage(s,a,l,c,i,0,0,h.width,h.height),Te(await h.convertToBlob({type:n,quality:.8}))};async function Sd(e,t){try{return await Ga(await chrome.tabs.captureVisibleTab(e.windowId,{format:"jpeg",quality:80}),t,420)}catch{return""}}async function Md(e,{x:t,y:o,vw:n}){let s=await createImageBitmap(await(await fetch(await Jt(e))).blob()),r=s.width/n,a=new OffscreenCanvas(s.width,s.height),l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0);let c=Math.min(s.width-1,Math.round(t*r)),i=Math.min(s.height-1,Math.round(o*r)),[d,h,p]=l.getImageData(c,i,1,1).data,u=13,g=12,f=new OffscreenCanvas(u*g,u*g),m=f.getContext("2d");m.imageSmoothingEnabled=!1,m.fillStyle="#eee",m.fillRect(0,0,f.width,f.height),m.drawImage(s,c-(u>>1),i-(u>>1),u,u,0,0,f.width,f.height);let w=(u>>1)*g;return m.strokeStyle="#fff",m.lineWidth=3,m.strokeRect(w,w,g,g),m.strokeStyle="#171717",m.lineWidth=1,m.strokeRect(w-.5,w-.5,g+1,g+1),{pixel:{r:d,g:h,b:p,a:1},zoom:await Te(await f.convertToBlob({type:"image/png"}))}}async function kr(e,t,o=()=>{}){let n=await q(e,"page-size",t||{}),s=n.area,r,a,l,c;try{for(let i=s.y,d=0;d<60;d++){let h=await q(e,"page-scroll",{y:i,hide:d>0||!!t,keep:t});if(!(await chrome.tabs.get(e.id)).active)throw new Error("The page was no longer in front, so the picture was not finished. Keep it open until it is done.");let p=await createImageBitmap(await(await fetch(await Jt(e))).blob());r||(l=p.width/n.vw,c=Math.min(s.h,Math.floor(3e4/l),Math.floor(18e7/(s.w*l*l))),r=new OffscreenCanvas(Math.max(1,Math.round(s.w*l)),Math.max(1,Math.round(c*l))),a=r.getContext("2d")),a.drawImage(p,-Math.round(s.x*l),Math.round((h.y-s.y)*l));let u=h.y+n.vh-s.y;if(o(Math.min(1,u/c)),u>=c-1||h.y<i-1)break;i+=n.vh}}finally{await q(e,"page-restore").catch(()=>{})}return{canvas:r,blob:await r.convertToBlob({type:"image/png"}),w:r.width,h:r.height,cut:c<s.h-2}}async function Cd(e,t){let{canvas:o,...n}=await kr(e,null,t),s=Math.min(1,1400/o.width,12e3/o.height),r=new OffscreenCanvas(Math.round(o.width*s),Math.round(o.height*s)),a=r.getContext("2d");a.imageSmoothingQuality="high",a.drawImage(o,0,0,r.width,r.height);let l=new OffscreenCanvas(480,Math.min(360,Math.round(480/o.width*o.height))),c=l.getContext("2d");return c.imageSmoothingQuality="high",c.drawImage(o,0,0,480,480/o.width*o.height),{...n,src:await Te(await r.convertToBlob({type:"image/webp",quality:.82})),thumb:await Te(await l.convertToBlob({type:"image/webp",quality:.84}))}}async function jd(e,t){let o=await q(e,"rect",{...t,scroll:!0});return o.h>o.vh?(await kr(e,t)).blob:(await fetch(await Va(e,t,2400,"image/png"))).blob()}async function Td(e,t){let o=Date.now();await chrome.tabs.reload(e.id);for(let n=0;n<160;n++){try{if(await chrome.scripting.executeScript({target:{tabId:e.id},files:["page.js"],injectImmediately:!0}),(await it(e,"ping"))?.value?.born>o-40){let r=await it(e,"record",{load:!0,sel:t});if(!r?.ok)throw Object.assign(new Error(r?.error),{real:!0});return r.value}}catch(s){if(s.real)throw s}await xr(25)}throw new Error("The page took too long to reload. Try again.")}var Xa=e=>`#${e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`,ye=e=>e.reduce((t,o)=>t+o,0)/Math.max(1,e.length),Ya=e=>[...e].sort((t,o)=>t-o)[e.length>>1]||0,Ja=e=>{let t=new Float32Array(576);for(let o=0;o<576;o++)t[o]=e[o*4]*.3+e[o*4+1]*.59+e[o*4+2]*.11;return t},Ka=(e,t)=>{let o=0;for(let n=0;n<2304;n++)n%4<3&&(o+=Math.abs(e[n]-t[n]));return o/1728};function Kt(e,t,o,n,s=1){let r=0,a=0;for(let l=0;l<18;l++)for(let c=0;c<32;c++){let i=Math.round((c-16+.5-o)/s+16-.5),d=Math.round((l-18/2+.5-n)/s+18/2-.5);i<0||d<0||i>=32||d>=18||(r+=Math.abs(e[d*32+i]-t[l*32+c]),a++)}return a>576*.6?r/a:1/0}function Qa(e,t){let o=Kt(e,t,0,0),n={x:0,y:0,z:1,d:o};for(let s=-3;s<=3;s++)for(let r=-7;r<=7;r++){let a=Kt(e,t,r,s)+(Math.abs(r)+Math.abs(s))*.02;a<n.d&&(n={x:r,y:s,z:1,d:a})}for(let s of[.88,.94,1.06,1.13]){let r=Kt(e,t,0,0,s)+.05;r<n.d*.92&&(n={x:0,y:0,z:s,d:r})}return{...n,still:o,sure:o>1?1-n.d/o:0}}function Za(e){let t=new Map;for(let n of e)for(let s=0;s<576;s++){let r=[n[s*4],n[s*4+1],n[s*4+2]],a=r.map(c=>c>>5).join(),l=t.get(a)||[0,0,0,0];r.forEach((c,i)=>{l[i]+=c}),l[3]++,t.set(a,l)}let o=[];for(let[n,s,r,a]of[...t.values()].sort((l,c)=>c[3]-l[3])){let l=[n/a,s/a,r/a];if(o.every(c=>c.reduce((i,d,h)=>i+Math.abs(d-l[h]),0)>70)&&o.push(l),o.length===3)break}return o.map(Xa)}function ei(e){let t=new Float64Array(576);for(let a=1;a<e.length;a++)for(let l=0;l<576;l++)t[l]+=Math.abs(e[a][l]-e[a-1][l]);let o=t.reduce((a,l)=>a+l,0);if(!o)return"";let n=a=>{let l=0;for(let c=0;c<18;c++)for(let i=0;i<32;i++)a((i+.5)/32,(c+.5)/18)&&(l+=t[c*32+i]);return l/o};if(n((a,l)=>a>.25&&a<.75&&l>.25&&l<.75)>.5)return"in the middle";let[s,r]=Object.entries({"on the left":n(a=>a<.34),"on the right":n(a=>a>.66),"at the top":n((a,l)=>l<.34),"at the bottom":n((a,l)=>l>.66)}).sort((a,l)=>l[1]-a[1])[0];return r>.55?s:""}function Sr(e,t){if(e.length<4)return[];let o=Ya(e.slice(1).map((r,a)=>r.t-e[a].t)),n=e.map((r,a)=>a?Ka(e[a-1].px,r.px):0),s=[0];if(o<=260)for(let r=1;r<e.length;r++){let a=Math.max(n[r-1]||0,n[r+1]||0);n[r]>12&&n[r]>a*2.4&&e[r].t-e[s.at(-1)].t>=250&&t-e[r].t>120&&s.push(r)}return s.map((r,a)=>{let l=(s[a+1]??e.length)-1,c=e.slice(r,l+1),i=c.map(x=>Ja(x.px)),d=Math.max(1,Math.round(300/Math.max(1,o))),h=[];for(let x=d;x<i.length;x++)h.push(Qa(i[x-d],i[x]));let p=d*o/1e3,u=h.filter(x=>x.sure>.18),g=ye(u.map(x=>x.x)),f=ye(u.map(x=>x.y)),m=ye(u.map(x=>x.z)),w=ye(h.map(x=>x.still)),y=u.length>=h.length*.45&&u.length>0,b=ye([...i.at(-1)])-ye([...i[0]]),S=x=>x>.45?"fast":x>.15?"at an even pace":"slowly",_=Math.abs(g)>=Math.abs(f)?g<0?"to the left":"to the right":f<0?"up":"down",M=Math.hypot(g/32,f/18)/Math.max(.05,p),A=ei(i),E=h.length?w<.9?"The picture stands still.":y&&Math.hypot(g,f)>=.6?`The picture slides ${_} ${S(M)}, about ${Math.max(5,Math.round(M*100/5)*5)}% of its ${/left|right/.test(_)?"width":"height"} a second.`:y&&Math.abs(m-1)>.025?`It zooms ${m>1?"in":"out"} ${S(Math.abs(m-1)/Math.max(.05,p)/1.5)}.`:`Things move ${A||"across the whole picture"}${w>14?", fast":w<3?", slowly":""}.`:"One short picture.";return Math.abs(b)>22&&(E+=` It gets ${b>0?"brighter":"darker"}.`),{from:Math.round(c[0].t),to:Math.round(s[a+1]!=null?e[s[a+1]].t:t),cut:a>0,text:E,colours:Za(c.map(x=>x.px))}})}var _r=e=>`${(e/1e3).toFixed(1)}s`,Qt=(e,t=16)=>(e||[]).slice(0,t).map(o=>`${_r(o.from)} to ${_r(o.to)}: ${o.cut?"Cut to a new picture. ":""}${o.text} Main colours ${o.colours.join(", ")}.`);var ve=e=>new Promise(t=>setTimeout(t,e)),lt=e=>Math.max(2,Math.round(e/2)*2),Cr=e=>new Promise(t=>{let o=new FileReader;o.onload=()=>t(o.result),o.readAsDataURL(e)}),to=720,ti=16,B=24,V=16,oi={place:3600,scroll:4600,load:6e3};async function ni(e,t){if(!chrome.tabCapture?.getMediaStreamId)return null;try{let o;for(let r=0;!o;r++)try{o=await chrome.tabCapture.getMediaStreamId({targetTabId:e.id})}catch(a){if(r>11||!/active stream/i.test(a.message))throw a;await ve(500)}let n=Math.round(t.vw*t.dpr),s=Math.round(t.vh*t.dpr);return await navigator.mediaDevices.getUserMedia({audio:!1,video:{mandatory:{chromeMediaSource:"tab",chromeMediaSourceId:o,maxWidth:n,maxHeight:s,maxFrameRate:30}}})}catch(o){return console.info("Filming with pictures.",o.message),null}}function oo(e){let t=new OffscreenCanvas(B,V),o=t.getContext("2d",{willReadFrequently:!0}),n=new Float64Array(B*V*3),s=new Float64Array(B*V),r=(c,i)=>e.some(([d,h,p,u])=>(c+1)/B>d&&c/B<p&&(i+1)/V>h&&i/V<u),a=null,l=0;return o.imageSmoothingQuality="high",{add(c){o.drawImage(c,0,0,B,V);let i=o.getImageData(0,0,B,V).data;for(let d=0;d<B*V;d++){let h=0;for(let p=0;p<3;p++){let u=i[d*4+p];n[d*3+p]+=u,a&&(h+=Math.abs(u-a[d*4+p]))}s[d]+=h}a=i,l++},read(){if(!l)return{};let c=[];for(let g=0;g<4;g++)for(let f=0;f<6;f++){let m=[0,0,0],w=0;for(let y=0;y<4;y++)for(let b=0;b<4;b++){let S=f*4+b,_=g*4+y;if(!r(S,_)){w++;for(let M=0;M<3;M++)m[M]+=n[(_*B+S)*3+M]}}c.push(w?m.map(y=>y/w/l):null)}for(let g=0;g<8&&c.some(f=>!f)&&c.some(Boolean);g++)c=c.map((f,m)=>{if(f)return f;let w=m%6,y=Math.floor(m/6),b=[w>0&&c[m-1],w<5&&c[m+1],y>0&&c[m-6],y<3&&c[m+6]].filter(Boolean);return b.length?[0,1,2].map(S=>b.reduce((_,M)=>_+M[S],0)/b.length):null});let i=c.map(g=>`#${(g||[128,128,128]).map(f=>Math.round(f).toString(16).padStart(2,"0")).join("")}`),d=s.reduce((g,f)=>g+f,0);if(d/(B*V*Math.max(1,l-1))<.35)return{palette:i,moves:"none"};let h=g=>{let f=0;for(let m=0;m<V;m++)for(let w=0;w<B;w++)g((w+.5)/B,(m+.5)/V)&&(f+=s[m*B+w]);return f/d},p=Object.entries({left:h(g=>g<.34),right:h(g=>g>.66),top:h((g,f)=>f<.34),bottom:h((g,f)=>f>.66)}).sort((g,f)=>f[1]-g[1])[0],u=h((g,f)=>g>.25&&g<.75&&f>.25&&f<.75);return{palette:i,moves:u>.52?"centre":p[1]>.62?p[0]:u<.1?"edges":"all"}}}}function jr(){let e=new OffscreenCanvas(32,18),t=e.getContext("2d",{willReadFrequently:!0}),o=[];return t.imageSmoothingQuality="high",{add(n,s){t.drawImage(n,0,0,32,18),o.push({t:s,px:t.getImageData(0,0,32,18).data})},read:n=>{let s=o[0]?.t||0;return Sr(o.map(r=>({...r,t:r.t-s})),n)}}}async function Tr(e){for(let t=0;t<4;t++)try{return await createImageBitmap(await(await fetch(await chrome.tabs.captureVisibleTab(e.windowId,{format:"jpeg",quality:88}))).blob())}catch(o){if(!/quota|MAX_CAPTURE/i.test(o.message))throw o;await ve(260)}return null}async function Od(e,t){let o=await q(e,"rect",{...t,scroll:!0,words:!0}),n=Math.max(0,o.x),s=Math.max(0,o.y),r=Math.min(o.vw,o.x+o.w)-n,a=Math.min(o.vh,o.y+o.h)-s;if(r<8||a<8)return null;let l=await Tr(e);if(!l)return null;let c=l.width/o.vw,i=new OffscreenCanvas(480,Math.max(8,Math.round(480*a/r))),d=oo((o.words||[]).map(([h,p,u,g])=>[(h-n)/r,(p-s)/a,(u-n)/r,(g-s)/a]));return i.getContext("2d").drawImage(l,n*c,s*c,r*c,a*c,0,0,i.width,i.height),d.add(i),d.read().palette||null}async function Rd(e,t,{mode:o="place",onFrame:n=()=>{},stop:s}={}){let r=await q(e,"rect",{...t,scroll:o!=="scroll",words:!0});if(!(await chrome.tabs.get(e.id)).active)throw new Error("Open the page first, then film it.");let a=await ni(e,r),l=oi[o],c=o!=="place",i=c?0:Math.max(0,r.x),d=c?0:Math.max(0,r.y),h=c?r.vw:Math.min(r.vw,r.x+r.w)-i,p=c?r.vh:Math.min(r.vh,r.y+r.h)-d;if(h<8||p<8)throw a?.getTracks().forEach(x=>x.stop()),new Error("This part is not on the screen, so it cannot be filmed.");let u=Math.min(1,to/h,900/p)*Math.min(r.dpr,h<to/2?2:1),g=new OffscreenCanvas(lt(h*u),lt(p*u)),f=g.getContext("2d"),m=[],w=oo((r.words||[]).map(([x,k,C,R])=>[(x-i)/h,(k-d)/p,(C-i)/h,(R-d)/p])),y=[],b=jr();f.imageSmoothingQuality="high";let S=(x,k,C)=>{let R=k/r.vw;f.drawImage(x,i*R,d*R,h*R,p*R,0,0,g.width,g.height),w.add(g),b.add(g,C);let he={t:Math.round(C),src:""};m.push(he),y.push(g.convertToBlob({type:"image/webp",quality:.8}).then(Cr).then(vo=>{he.src=vo,n(vo,Math.min(1,C/l))}))},_,M;try{if(a){_=Object.assign(document.createElement("video"),{muted:!0,srcObject:a}),await _.play();for(let R=0;R<40&&!_.videoWidth;R++)await ve(25);await ve(120)}(()=>{o==="scroll"&&(M=q(e,"glide",{...t,ms:l+250}).catch(()=>{})),o==="load"&&chrome.tabs.reload(e.id)})();let k=performance.now(),C=0;for(;performance.now()-k<l&&!s?.();){let R=performance.now()-k;if(R<C){await ve(Math.min(20,C-R));continue}if(_)S(_,_.videoWidth,R),C=R+1e3/ti-4;else{let he=await Tr(e).catch(()=>null);he&&S(he,he.width,performance.now()-k),C=R+560}}await Promise.all([...y,M])}finally{_?.pause(),a?.getTracks().forEach(x=>x.stop())}let A=m.filter(x=>x.src);if(A.length<2)throw new Error("The page could not be filmed. Keep it in front and try again.");let E=A[0].t;return{mode:o,file:"film.webm",story:b.read(A.at(-1).t-E),w:g.width,h:g.height,smooth:!!a,ms:A.at(-1).t-E,frames:A.map(x=>({...x,t:x.t-E})),...w.read()}}var Mr=(e,t,o=8e3)=>new Promise((n,s)=>{let r=(i,d)=>{clearTimeout(c),e.removeEventListener(t,a),e.removeEventListener("error",l),i(d)},a=()=>r(n),l=()=>r(s,new Error("This video cannot be read.")),c=setTimeout(l,o);e.addEventListener(t,a),e.addEventListener("error",l)}),Ir=e=>/mp4/.test(e)?"mp4":/quicktime/.test(e)?"mov":/ogg/.test(e)?"ogv":"webm";async function ri(e,t={},{onFrame:o=()=>{},stop:n}={}){let s=Object.assign(document.createElement("video"),{muted:!0,preload:"auto",playsInline:!0}),r=URL.createObjectURL(e);try{let a=Mr(s,"loadeddata");s.src=r,await a;let l=async b=>{a=Mr(s,"seeked",5e3),s.currentTime=b,await a};Number.isFinite(s.duration)||await l(1e6);let c=Number.isFinite(s.duration)?s.duration:s.currentTime,i=Math.min(1,to/s.videoWidth,900/s.videoHeight),d=new OffscreenCanvas(lt(s.videoWidth*i),lt(s.videoHeight*i)),h=d.getContext("2d"),p=[],u=[],g=oo([]),f=jr();if(!(c>.05)||!s.videoWidth)return null;h.imageSmoothingQuality="high";let m=c/(c>20?60:Math.max(24,Math.min(120,Math.round(c*10)))),w=performance.now();for(let b=0,S=0;b<c-.02&&!n?.();b+=m,S++){await l(b),h.drawImage(s,0,0,d.width,d.height),g.add(d),f.add(d,b*1e3);let _={t:Math.round(b*1e3),src:""},M=b/c;p.push(_),u.push(d.convertToBlob({type:"image/webp",quality:.8}).then(Cr).then(A=>{_.src=A,o(A,M)})),S===5&&(m=Math.max(m,c/Math.max(12,12e3/((performance.now()-w)/6))))}if(await Promise.all(u),p.length<2)return null;let y=Math.round(c*1e3);return{mode:"file",clip:e,file:`film.${Ir(e.type)}`,box:t.box,fit:t.fit,w:d.width,h:d.height,smooth:!0,ms:y,frames:p,story:f.read(y),...g.read()}}finally{s.removeAttribute("src"),s.load(),URL.revokeObjectURL(r)}}async function*Er(e,t){let o=await q(e,"clip",{...t,how:"look"});if(!o)return;let n=[/^https?:/.test(o.src)&&(async()=>{let s=await fetch(o.src,{credentials:"include"});if(!s.ok||+s.headers.get("content-length")>6e7)throw new Error("no file");return s.blob()}),...["fetch","record"].map(s=>async()=>{let r=await q(e,"clip",{...t,how:s});return r?.data?(await fetch(r.data)).blob():null})].filter(Boolean);for(let s of n)try{let r=await s();r?.size>500&&/^video\/|octet/.test(r.type)&&(yield{blob:r,look:o})}catch(r){console.info("Trying another way to read the video.",r.message)}}async function Ld(e,t,o){for await(let{blob:n,look:s}of Er(e,t)){if(o?.stop?.())return null;try{let r=await ri(n,s,o);if(r)return r}catch(r){console.info("Trying another way to read the video.",r.message)}}return null}async function Fd(e,t){for await(let{blob:o}of Er(e,t))return{clip:o,file:`film.${Ir(o.type)}`};return null}var Pr=async e=>createImageBitmap(await(await fetch(e)).blob()),no=[0,.2,.4,.6,.8,1],Ar=(e,t)=>{let o=e.frames[0];for(let n of e.frames)Math.abs(n.t-t)<Math.abs(o.t-t)&&(o=n);return o},zd=e=>no.map(t=>Ar(e,t*e.ms)),ro=(e,t=6)=>e===0?"Start":e===t-1?"End":"";function si(e){let t=ai(e),o=Array.from({length:t},(n,s)=>s/(t-1)*e.ms);if(t>6){for(let n of e.story||[])if(!o.some(s=>s>=n.from+60&&s<n.to)){let s=(n.from+n.to)/2,r=o.reduce((a,l,c)=>c&&c<t-1&&Math.abs(l-s)<Math.abs(o[a]-s)?c:a,1);o[r]=s}}return[...new Set(o.sort((n,s)=>n-s).map(n=>Ar(e,n)))]}var ai=e=>(e.story?.length>2||e.ms>4700)&&e.frames.length>=14?12:6,Nd=async(e,t)=>e.clip instanceof Blob?e.clip:ii(e,t);async function Or(e,t){let o=si(e),n=await Promise.all(o.map(h=>Pr(h.src))),s=640,r=Math.round(s*e.h/e.w),a=24,l=44,c=74,i=new OffscreenCanvas(s*3+a*4,c+(r+l)*Math.ceil(o.length/3)+a),d=i.getContext("2d");return d.fillStyle="#fff",d.fillRect(0,0,i.width,i.height),d.imageSmoothingQuality="high",d.fillStyle="#171717",d.font="600 26px Inter, system-ui, sans-serif",d.fillText(`${t}. Storyboard, ${(e.ms/1e3).toFixed(1)} seconds`.slice(0,110),a,48),o.forEach((h,p)=>{let u=a+p%3*(s+a),g=c+Math.floor(p/3)*(r+l);d.drawImage(n[p],u,g,s,r),d.strokeStyle="#d4d4d4",d.strokeRect(u+.5,g+.5,s-1,r-1),d.fillStyle="#171717",d.font="500 20px Inter, system-ui, sans-serif",d.fillText(`${p+1}. ${ro(p,o.length)||"Between"}, ${(h.t/1e3).toFixed(2)}s`,u,g+r+28)}),i.convertToBlob({type:"image/png"})}async function ii(e,t=()=>{}){let o=await Promise.all(e.frames.map(h=>Pr(h.src))),n=Object.assign(document.createElement("canvas"),{width:e.w,height:e.h}),s=n.getContext("2d");s.drawImage(o[0],0,0,n.width,n.height);let r=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(h=>MediaRecorder.isTypeSupported(h)),a=new MediaRecorder(n.captureStream(30),{mimeType:r,videoBitsPerSecond:5e6}),l=[];a.ondataavailable=h=>h.data.size&&l.push(h.data);let c=new Promise(h=>{a.onstop=h});a.start();let i=performance.now(),d=0;for(;;){let h=performance.now()-i;for(;d<o.length-1&&e.frames[d+1].t<=h;)d++;if(s.drawImage(o[d],0,0,n.width,n.height),t(Math.min(1,h/e.ms)),h>e.ms+120)break;await ve(16)}return a.stop(),await c,new Blob(l,{type:"video/webm"})}function Wd(e,t=36){if(e?.clip?.size>15e6&&(e={...e,clip:null,file:"film.webm"}),!e||e.frames.length<=t)return e;let o=e.frames.length,n=Array.from({length:t},(s,r)=>e.frames[Math.round(r*(o-1)/(t-1))]);return{...e,frames:[...new Set(n)]}}var li=new Set(["img","input","br","hr","source","area","col","embed","track","wbr"]),zr=new Set(["a","span","strong","em","b","i","small","sup","sub","br","code","mark","u","s","time","abbr"]),Z=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Pe=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),so=e=>Math.round(+e).toString(16).padStart(2,"0"),ci=e=>e.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|rgb\((\d+), (\d+), (\d+)\)/g,(t,o,n,s)=>o==null?t:`#${so(o)}${so(n)}${so(s)}`);function Ae(e,{indent:t=""}={}){let o=[],n=(s,r)=>io(s).map(a=>`${r}${ci(a)};`).join(`
`);for(let s of e.css){let r=t;for(let a of s.conds)o.push(`${r}${a} {`),r+="  ";o.push(`${r}${s.selector} {`,n(s.css,r+"  "),`${r}}`);for(let a=s.conds.length;a--;)r=r.slice(2),o.push(`${r}}`)}for(let s of[...e.registered,...e.frames])o.push(t+s.replace(/\s*\n\s*/g,`
${t}  `).replace(/\n\s*\}$/,`
${t}}`));return o.join(`
`)}function io(e){let t=[],o=0,n="",s="";for(let r of e){if(n){s+=r,r===n&&(n="");continue}(r==='"'||r==="'")&&(n=r),r==="("&&o++,r===")"&&o--,r===";"&&!o?(s.trim()&&t.push(s.trim()),s=""):s+=r}return s.trim()&&t.push(s.trim()),t}function Ie(e,t=""){if(typeof e=="string")return t+Z(e.trim());if(e.code!=null)return t+e.code;let o=Object.entries(e.attrs).map(([s,r])=>r===""&&/^(autoplay|muted|loop|playsinline|controls|open|checked|disabled)$/.test(s)?` ${s}`:` ${s}="${Pe(r)}"`).join("");return e.raw!=null?`${t}<${e.tag}${o}>${e.raw}</${e.tag}>`:li.has(e.tag)?`${t}<${e.tag}${o}>`:e.kids.length?e.pre||e.kids.some(s=>typeof s=="string"||s.code!=null&&s.inline)||e.kids.every(s=>s.tag&&zr.has(s.tag))?`${t}<${e.tag}${o}>${e.kids.map(s=>typeof s=="string"?Z(s):Ie(e.pre&&s.kids?{...s,pre:!0}:s)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(s=>Ie(s,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o}></${e.tag}>`}var di={class:"className",for:"htmlFor",tabindex:"tabIndex",autoplay:"autoPlay",playsinline:"playsInline",colspan:"colSpan",rowspan:"rowSpan",datetime:"dateTime","xlink:href":"xlinkHref","xml:space":"xmlSpace",value:"defaultValue",checked:"defaultChecked"},Rr=e=>di[e]||(/^(aria-|data-)/.test(e)?e:e.replace(/[-:](\w)/g,(t,o)=>o.toUpperCase())),Lr=e=>Z(e).replace(/[{}]/g,t=>`{'${t}'}`),pi=e=>typeof e=="object"?`{${e.expr}}`:/["\\\n]/.test(e)?`{${JSON.stringify(e)}}`:`"${e}"`;function Ee(e,t=""){if(typeof e=="string")return t+Lr(e.trim());if(e.expr)return`${t}{${e.expr}}`;let o=Object.entries(e.attrs).map(([s,r])=>r===""&&s!=="alt"?` ${Rr(s)}`:` ${Rr(s)}=${pi(r)}`).join("");return e.raw!=null?`${t}<${e.tag}${o} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(e.raw)} }} />`:e.kids.length?e.kids.some(s=>typeof s=="string"||s.expr)||e.kids.every(s=>s.tag&&zr.has(s.tag))?`${t}<${e.tag}${o}>${e.kids.map(s=>typeof s=="string"?Lr(s):Ee(s)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(s=>Ee(s,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o} />`}var Fr=[,"Label","Button label","Say it short","Say what you do","Say what you do best","Write one clear line about this","Write one clear line about this part","Write one clear line about what this does","Write one clear line about what this part does","Write one clear line about what this does for people"],hi=[,"Heading","Your heading","Your heading here","A clear heading goes here","Your main promise goes here"],ui=["Write one clear line about what this does for people.","Then add the detail that helps them decide to stay.","Close with the next step you want them to take."];function fi(e,t){let o=e.trim();if(!/[a-z\u00c0-\uffff]/i.test(o))return e;let n=o.split(/\s+/).length,s="";if(n<=10)s=t&&hi[n]||Fr[n];else{let r=[];for(let a=0;n>4;a++,n-=10)r.push(n>=9?ui[a%3]:`${Fr[n]}.`);s=r.join(" ")}return n<=10&&/[.!?]$/.test(o)&&!/[.!?]$/.test(s)&&(s+="."),o===o.toUpperCase()&&(s=s.toUpperCase()),e.replace(o,()=>s)}var ao=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e||400}" height="${t||300}"><rect width="100%" height="100%" fill="#d9dbdf"/><path d="M0 ${t} ${e} 0" stroke="#c3c6cc"/></svg>`)}`;function lo(e,t,o){let n=[],s=i=>(i.box?.[0]||0)*(i.box?.[1]||0),r=i=>{typeof i!="object"||!i||(i.tag==="video"&&n.push(i),i.kids?.forEach(r))};if(r(e),!n.length)return e;let a=n.reduce((i,d)=>s(d)>s(i)?d:i),l=1,c=i=>{if(typeof i!="object"||!i)return i;if(i.tag!=="video")return i.kids?.length?{...i,kids:i.kids.map(c)}:i;let d={...i.attrs},h=/^https?:/.test(d.src||"");if(i===a&&t)d.src=t,delete d.poster;else if(o||!h){if(!o&&!d.src&&i.kids.length)return i;d.src=i===a?"your-film.mp4":`your-film-${++l}.mp4`,(o||/^blob:/.test(d.poster||""))&&(d.poster=ao(...i.box||[]))}return{...i,attrs:d,kids:[]}};return c(e)}function Nr(e,t){let o=(n,s=!1)=>{if(typeof n=="string")return fi(n,s);if(n.svg)return n;let r={...n.attrs};return n.tag==="img"&&(r.src=ao(...n.box||[]),r.alt="Describe this picture"),n.tag==="a"&&(r.href="#"),r["aria-label"]&&(r["aria-label"]="Describe this action"),{...n,attrs:r,kids:n.kids.map(a=>o(a,s||/^h[1-6]$/.test(n.tag)))}};return{...e,tree:lo(o(e.tree),t,!0),css:e.css.map(n=>({...n,css:n.css.replace(/url\("?https?:[^)]*\)/g,`url("${ao(800,500)}")`)}))}}function co(e,t=14){let o=[],n={},s=r=>{if(typeof r=="string"||r.svg)return r;let a=r.kids.length===1&&typeof r.kids[0]=="string"&&r.kids[0].trim(),l=/^h[1-6]$/.test(r.tag)?"heading":/^(a|button)$/.test(r.tag)?"button":"text";if(a&&a.length>1&&o.length<t){n[l]=(n[l]||0)+1;let c=`${l}_${n[l]}`;o.push({id:c,type:a.length>60?"textarea":"text",label:`${l[0].toUpperCase()}${l.slice(1)} ${n[l]}`,value:a});let i={...r,kids:[{slot:c}]};if(r.tag==="a"&&r.attrs.href){let d=`${c}_link`;o.push({id:d,type:"url",label:`${l[0].toUpperCase()}${l.slice(1)} ${n[l]} link`,value:r.attrs.href}),i.attrs={...r.attrs,href:{slot:d}}}return i}if(r.tag==="img"&&o.length<t){n.image=(n.image||0)+1;let c=`image_${n.image}`;return o.push({id:c,type:"image",label:`Image ${n.image}`,value:r.attrs.src}),{...r,slot:c}}return{...r,kids:r.kids.map(s)}};return{tree:s(e.tree),slots:o}}function po(e,{text:t,image:o,link:n}){let s=r=>{if(typeof r=="string")return r;if(!r.tag)return r.slot?t(r.slot):r;if(r.slot&&r.tag==="img")return o(r);let a=Object.fromEntries(Object.entries(r.attrs).map(([l,c])=>[l,c&&typeof c=="object"&&c.slot?n(c.slot):c]));return{...r,attrs:a,kids:r.kids.map(s)}};return s(e)}var de=e=>e.replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g,(t,o,n)=>n.toUpperCase()).replace(/^\d+/,"");var Yd=[["prompt","AI prompt"],["html","HTML"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],["figma","Figma"]];var ho=5e4;function mi(e){let t=[],o=new Map,n=[];for(let{stack:a,weights:l}of e.families||[]){let c=a.split(",")[0].trim().replace(/^["']|["']$/g,""),i=To(c);if(i.licence==="system"||t.some(d=>d.first===c)){i.licence!=="system"&&l.forEach(d=>o.get(i.use).add(d));continue}t.push({first:c,use:i.use,own:i.licence==="licensed"}),o.set(i.use,new Set([...o.get(i.use)||[],...l])),i.licence==="licensed"&&n.push(`${i.name} is not a free font, so ${i.use} stands in for it.`)}if(!t.length)return{...e,fontLink:"",fontNotes:[]};let s=a=>io(a).map(c=>{let i=c.indexOf(":"),d=c.slice(0,i).trim(),h=c.slice(i+1).trim();if(d==="font-feature-settings"&&t.some(u=>u.own)&&!/tnum|normal/.test(h))return"";if(d!=="font-family"&&!(d.startsWith("--")&&t.some(u=>h.includes(u.first))))return c;let p=h;for(let u of t)p=p.replace(new RegExp(`(["']?)${u.first.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\1(?=\\s*(,|$|\\)|!))`),u.own?`"${u.first}", "${u.use}"`:`"${u.use}"`);return d==="font-family"&&!p.includes("var(")&&!/(sans-serif|serif|monospace|system-ui|cursive|inherit|initial|unset)\s*(!important)?$/.test(p)&&(p+=/mono/i.test(p)?", monospace":", sans-serif"),`${d}: ${p}`}).filter(Boolean).join("; "),r=`https://fonts.googleapis.com/css?family=${[...o].map(([a,l])=>`${a.replace(/ /g,"+")}:${[...l].join(",")}`).join("|")}&display=swap`;return{...e,css:e.css.map(a=>({...a,css:s(a.css)})).filter(a=>a.css),fontLink:r,fontNotes:[...n,`The code loads ${[...o.keys()].join(" and ")} from Google Fonts. Remove that line if your site already has ${o.size>1?"them":"it"}.`]}}var Br=e=>e.fontLink?`<link rel="stylesheet" href="${Pe(e.fontLink)}">
`:"";function dt(e,{scope:t,pad:o=""}){if(!e?.length)return"";let n=a=>e.some(l=>a==="loop"?l.loop||l.trigger==="loop":!l.loop&&l.trigger===a),s=n("view")||n("load");return[`const motions = {
${e.map(a=>{let l=a.loop?"loop":a.trigger==="load"?"view":a.trigger;return`  ${JSON.stringify(a.key)}: { on: "${l}", frames: ${JSON.stringify(a.frames)}, timing: { duration: ${Math.round(a.duration)}, easing: ${JSON.stringify(a.easing)}${a.delay?`, delay: ${a.delay}`:""}${a.loop?`, iterations: Infinity${/alternate/.test(a.direction||"")?', direction: "alternate"':""}`:""} }${a.stagger?`, stagger: ${a.stagger}`:""} },`}).join(`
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
`).map(a=>a&&o+a).join(`
`)}var Hr=e=>e.motions?.length?`(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".${e.name}").forEach((root) => {
${dt(e.motions,{scope:"root",pad:"    "})}
  });
})();`:"",Oe=(e,t)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Z(t)}</title>
<style>body { margin: 0; }</style>
</head>
<body>
${e}
</body>
</html>
`,uo=(e,t)=>`${Br(e)}<style>
${Ae(e)}
</style>

${t??Ie(e.tree)}${e.motions?.length?`

<script>
${Hr(e)}
<\/script>`:""}
`,Dr=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),ct=e=>e.toLocaleString("en-US");function gi(e,t){let o=e.motions?.length;return`${o?`import { useEffect, useRef } from "react";

`:""}const css = \`
${Dr(Ae(e))}
\`;

export default function ${t}() {
${o?`  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
${dt(e.motions,{scope:"root",pad:"    "})}
${/const seen/.test(dt(e.motions,{scope:"root"}))?`    return () => seen.disconnect();
`:""}  }, []);

`:""}  return (
    <>
${e.fontLink?`      <link rel="stylesheet" href="${e.fontLink}" />
`:""}      <style>{css}</style>
${Ee(o?{...e.tree,attrs:{...e.tree.attrs,ref:{expr:"ref"}}}:e.tree,"      ")}
    </>
  );
}
`}function wi(e,t){let{tree:o,slots:n}=co(e),s=e.motions?.length,r=c=>c.replace(/_(\w)/g,(i,d)=>d.toUpperCase()),a=po(o,{text:c=>({expr:`props.${r(c)}`}),link:c=>({expr:`props.${r(c)}`}),image:c=>({...c,slot:void 0,attrs:{...c.attrs,src:{expr:`props.${r(c.slot)}?.src || ${JSON.stringify(c.attrs.src)}`},alt:{expr:`props.${r(c.slot)}?.alt || ${JSON.stringify(c.attrs.alt||"")}`}}})}),l=n.map(c=>`    ${r(c.id)}: { type: ControlType.${c.type==="image"?"ResponsiveImage":c.type==="url"?"Link":"String"}, title: ${JSON.stringify(c.label)}${c.type==="textarea"?", displayTextArea: true":""}${c.type==="text"||c.type==="textarea"?`, defaultValue: ${JSON.stringify(c.value)}`:""} },`).join(`
`);return`import { addPropertyControls, ControlType${s?", useIsStaticRenderer":""} } from "framer"
${s?`import { useEffect, useRef } from "react"
`:""}
const css = \`
${Dr(Ae(e))}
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
${dt(e.motions,{scope:"root",pad:"        "})}
    }, [])

`:""}    return (
        <div style={{ width: "100%", ...props.style }}>
${e.fontLink?`            <link rel="stylesheet" href="${e.fontLink}" />
`:""}            <style>{css}</style>
${Ee(s?{...a,attrs:{...a.attrs,ref:{expr:"ref"}}}:a,"            ")}
        </div>
    )
}
${n.length?`
addPropertyControls(${t}, {
${l}
})
`:""}`}function yi(e,t){let{tree:o,slots:n}=co(e,24),s=h=>h.replace(/\{\{|\{%/g,p=>p.replace("{","&#123;")),r=h=>`section.settings.${h}`,a=po(o,{text:h=>({code:`{{ ${r(h)} | escape }}`,inline:!0}),link:h=>`{{ ${r(h)} | default: '#' }}`,image:h=>{let p=h.attrs.class?Pe(h.attrs.class):"";return{code:`{% if ${r(h.slot)} != blank %}{{ ${r(h.slot)} | image_url: width: ${Math.min(2400,Math.max(400,(h.box?.[0]||600)*2))} | image_tag: loading: 'lazy'${p?`, class: '${p}'`:""} }}{% else %}{{ 'image' | placeholder_svg_tag${p?`: '${p}'`:""} }}{% endif %}`}}}),l=t.slice(0,25),c=h=>h.replace(/\s+/g," ").trim(),i={name:l,tag:"div",settings:n.map(h=>h.type==="image"?{type:"image_picker",id:h.id,label:h.label}:h.type==="url"?{type:"url",id:h.id,label:h.label}:{type:h.type,id:h.id,label:h.label,default:c(h.value)}),presets:[{name:l}]},d=h=>typeof h=="string"?s(h):h.kids?{...h,kids:h.kids.map(d)}:h;return`${Br(e)}${Ie(d(a)).replace(/&amp;#123;/g,"&#123;")}

{% stylesheet %}
${Ae(e)}
{% endstylesheet %}
${e.motions?.length?`
{% javascript %}
${Hr(e)}
{% endjavascript %}
`:""}
{% schema %}
${JSON.stringify(i,null,2)}
{% endschema %}
`}var vi={view:["Scroll into view","Appear"],load:["Page load","Appear"],hover:["Hover","Hover"],loop:["Page load, with repeat on","Loop"],scroll:["While scrolling in view","Scroll Transform"]},$e=e=>e.split(" ").map(t=>/^[A-Z0-9]{2,}/.test(t)?t:t.toLowerCase()).join(" "),Wr=e=>`${/^([aeiou]|FAQ|SVG)/i.test(e)?"an":"a"} ${e}`,$i=e=>(e.motion||e.data?.motion||(e.data?.scene?[e.data]:[])).find(o=>o.scene)?.id==="video-loop"&&e.film?.file||"",Ur=e=>{let t=re(e);return`- ${e.name}. ${t.when}. ${t.changes.slice(0,3).filter(([,o,n])=>!(/blur\(0/.test(o)&&n==="none")).map(([o,n,s])=>`${o} from ${n} to ${s}`).join(", ")}${t.duration&&!e.guessTiming?`, ${t.duration}, ${e.easing}`:""}${t.stagger?`, ${t.stagger} between items`:""}`};function fo(e,t){let o=(e.motion||[]).find(c=>c.scene);if(o&&(o.ref===e.ref||e.lead?.name===o.name))return Gr(o,(e.motion||[]).filter(c=>!c.scene));let n=[...new Set((e.colours||[]).slice(0,6))],s=(e.fonts||[])[0],r=e.motion||[],a=e.lead||e,l=e.lead&&!$e(a.name).includes($e(e.name));return`Build ${Wr($e(l?e.name:a.name))} for my site${l?` with this effect: ${$e(a.name)}`:""}.

What ${l?"the effect":"it"} is: ${a.says||Wr($e(a.name))}${a.aka?.length?` Also called: ${a.aka.join(", ")}.`:""}
${e.found?.length?`
Visual details
${e.found.slice(0,5).map(c=>`- ${c.name}: ${c.says}`).join(`
`)}
`:""}${r.length?`
Motion
${r.slice(0,6).map(c=>c.scene?`- ${c.name} ${c.scene.over?"on top of":c.scene.behind?"behind":"among"} the content${c.scene.engine?`, drawn by ${c.scene.engine}`:""}. ${c.says} I will attach a storyboard of it.${c.scene.palette?` Its colours, row by row from the top left, six in a row: ${c.scene.palette.join(" ")}.`:""}${c.scene.story?.length?`
${Qt(c.scene.story,10).map(i=>`  - ${i}`).join(`
`)}`:""}`:Ur(c)).join(`
`)}
- Turn it off for visitors who prefer reduced motion.
`:""}${s||n.length?`
Starting values
${s?`- Main text: ${s.family}, ${s.size}px, weight ${s.weight}
`:""}${n.length?`- Colours used: ${n.join(", ")}
`:""}`:""}
Rules
- Use my own words, pictures and logo. Do not copy the ones from the reference.
- Make it work from 360px phones to wide screens, with visible keyboard focus.
- Match the stack and naming already used in my project.
${t?`
Working reference to follow for structure and measurements:

\`\`\`html
${uo(t).trim()}
\`\`\`
`:""}`}var qr=(e,t,o,n)=>!n||o==="prompt"||!t.includes(n)?e:[...e,{html:`Keep ${n} in the same folder as the page. Download gives you both.`,page:`Keep ${n} in the same folder as the page. Download gives you both.`,react:`Put ${n} in your public folder and write the address as /${n}.`}[o]||`Upload ${n} to your site first, then put its address where the code says ${n}. Download gives you both.`],bi=e=>D[e.id].js.replace("COLOURS_HERE",(e.scene?.palette||Xr).join(" ")),xi=(e,t,o)=>{let n=`${o||"part"}-scene`,s=D[t.id],r=a=>a.replace(/\.scene\b/g,`.${n}`).replace('class="scene"',`class="${n}"`);return`<div class="${n}-box">
${r(s.html)}

${e.trim()}

</div>

<style>
${r(s.css).replace(/\n\s*min-height: 100vh;/,"")}
/* The part lets the scene shine through. */
.${n}-box > .${o} {
  background: none;
}
</style>
<script>
{
${r(bi(t))}
}
<\/script>
`};function Re(e,t,o,{keep:n=!1,scene:s=null,page:r=!1}={}){let a=$i(e),l=mi(n?{...t,tree:lo(t.tree,a)}:Nr(t,a)),c=e.name,i=de(l.name)||"Section",d=o==="prompt"?[]:l.fontNotes,h=(u,g,f,m,w=[])=>({code:u,lang:g,file:f,steps:qr(m,u,o,a),notes:[...w,...d]});if(o==="prompt")return h(fo(e,l),"text",`${l.name}-prompt.txt`,["Copy the prompt.","Paste it into Claude, ChatGPT, Cursor, v0, Lovable or any other AI builder.","Add one line about your own content before you send it."]);if(o==="react")return h(gi(l,i),"jsx",`${i}.jsx`,[`Save it as ${i}.jsx in your components folder.`,`Import it and place <${i} /> where you want it.`]);let p=()=>s?xi(uo(l),s,l.name):uo(l);if(o==="webflow"){let u=p();return h(u,"html",`${l.name}-webflow.html`,["Drag a Code Embed element onto the page.","Paste the code and press Save & Close.","Publish or preview to see it. The canvas may show a plain box instead."],[u.length>ho?`This code has ${ct(u.length)} characters. A Webflow embed takes ${ct(ho)}, so pick a smaller piece.`:`${ct(u.length)} of ${ct(ho)} characters allowed in one embed.`,"Code Embed needs a paid Site plan or a paid Workspace."])}return o==="framer"?h(wi(l,i),"jsx",`${i}.tsx`,["In Framer, open Assets, then Code, and create a new component.","Replace everything in the file with this code and save.","Drag the component onto the page and set its width to Fill.","Edit the texts, links and pictures in the right-hand panel."],["Phone styles follow the browser width, so check them in the published preview."]):o==="shopify"?h(yi(l,c),"liquid",`${l.name}.liquid`,["In Shopify admin, open Online Store, then Themes. Duplicate the theme first.",`Choose Edit code. In the sections folder, add ${l.name}.liquid.`,"Paste the code and save.",`Open Customize, press Add section and pick \u201C${c.slice(0,25)}\u201D.`],["Texts, links and pictures can be edited in the theme editor."]):o==="wordpress"?h(`<!-- wp:html -->
${p().trim()}
<!-- /wp:html -->
`,"html",`${l.name}-wordpress.html`,["Open the page in the block editor and click an empty line.","Paste. It turns into a Custom HTML block by itself.","With Elementor, drag in an HTML widget and paste the same code."],["WordPress removes style and script tags for users who are not allowed to post raw HTML. An administrator account can."]):o==="wix"?h(Oe(p().trim(),c),"html",`${l.name}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML.","Choose Code, paste this and press Update.",`Stretch the frame to full width and make it about ${t.size[1]}px tall.`],["Wix shows it inside a frame with a fixed height, so set the phone height separately."]):h(r?Oe(p().trim(),c):p(),"html",`${l.name}.html`,["Paste it where the part should appear.",`All class names start with \u201C${l.name}\u201D, so they should not clash with your own styles.`])}var mo=e=>{let t=te(e.frames?.[0]||{}),o=e.frames?.[0]||{},n=[],s=(a,l)=>`${Math.round(a*10)/10}${l}`;o.opacity!=null&&+o.opacity!=1&&n.push(`Opacity ${o.opacity}`),t.x&&n.push(`Offset X ${s(t.x,t.unitX)}`),t.y&&n.push(`Offset Y ${s(t.y,t.unit)}`),Math.abs(t.scaleX-1)>.001&&n.push(`Scale ${Math.round(t.scaleX*100)/100}`),t.rotate&&n.push(`Rotate ${Math.round(t.rotate)}\xB0`);let r=o.filter?.match(/blur\(([\d.]+)px/);return r&&+r[1]&&n.push(`Blur ${r[1]}px`),n},Vr=e=>mo({frames:[e.frames?.[e.frames.length-1]||{}]}),ki=["far left","left","left of the middle","right of the middle","right","far right"],_i=["Top","Upper middle","Lower middle","Bottom"];function Gr(e,t=[]){let o=e.scene,n=o.palette||[],s=e.id==="video-loop",r=Xt(e).map(([d,h])=>`- ${d}: ${h}`).join(`
`),a=o.board||6,l=Qt(o.story),c=o.length?`${Math.round(o.length*10)/10}s`:"",i=(o.story?.length||1)-1;return`Recreate this ${s?"video as a live animation":"animated scene"} for my site. I will attach the storyboard picture: ${a} frames in order, from start to end, with their times.

What it is
- Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
- In plain words: ${e.says}
${r}
${/^[1-9]/.test(o.radius||"")?`- Corners: ${o.radius}
`:""}${l.length?`
What happens, second by second
${l.map(d=>`- ${d}`).join(`
`)}
`:""}${t.length?`
How it appears
${t.slice(0,3).map(Ur).join(`
`)}
`:""}${n.length?`
Colours by place, the average of the whole film
${_i.map((d,h)=>`- ${d}: ${n.slice(h*6,h*6+6).map((p,u)=>`${p} ${ki[u]}`).join(", ")}`).join(`
`)}
`:""}
How it should behave
- It fills its section${s?"":`, sits ${o.over?"above the background and lets clicks through":"behind the text"}`} and never blocks reading.
- ${s?`It starts by itself, without sound, and begins again after ${c||"the last frame"} without a jump.`:o.moves==="scroll"?`It stands still until the page scrolls. Scrolling drives it: frame 1 is the start of the scroll, frame ${a} the end.`:"It moves slowly by itself and leans a little toward the pointer."}
- It pauses while it is off screen, and stands still for people who prefer reduced motion.

How to build it
${s?`- Build it live with HTML, CSS and JavaScript. You do not have the video file, so do not answer with a video tag, a grey box or an empty frame.
- Read the storyboard first. Every picture you see becomes its own layer, and every line of text becomes real text in the same place and size.
- Follow the times above on one timeline. ${i>0?`There ${i===1?"is 1 cut":`are ${i} cuts`}: change the picture at once there. `:""}Let things slide, grow and fade between the frames, so it is smooth and not a slide show.
- Until I send my own pictures, paint each one with gradients and simple shapes in the colours given. The movement must be visible the first time I open it.`:`- Use ${/three/i.test(o.engine||"")?"three.js, as the original does":"WebGL or canvas"}. If the storyboard shows a real object, ask me for a 3D model and use a simple shape until I send it.
- Draw light, glow and colour in a shader, not with pictures.
- Limit the pixel ratio to 2 and keep it at 60 frames a second on a normal laptop.`}
- Match the storyboard in composition, light and mood. Use my own words, logo and objects.
- Answer with one complete HTML file that runs by itself, so I can test it next to the original.
`}function go(e,t){if(e.scene)return Gr(e);let o=re(e),n=je(e),s=mo(e),r=Vr(e),a=e.frames?.length||D[e.id]?gt(e):"",l=e.trigger==="hover"||e.trigger==="press"?"":wt(e)||D[e.id]?.js||"",c=t&&t.w>700,i=(h,p)=>p?`- ${h}: ${p}
`:"",d={view:"Play it once, the first time the element is about 20% inside the screen.",load:"Play it once when the page is ready.",hover:"Play it on pointer enter and reverse it smoothly on pointer leave. Give keyboard focus the same effect.",press:"Play it on pointer down and reverse it on release.",loop:"Run it without stopping. Pause it while the element is off screen.",scroll:"Tie the progress to the scroll position. It must run backward when the visitor scrolls up.",state:"Play it when the state changes, for example after a click.",pointer:"Follow the pointer while it is near, and return to rest when it leaves."}[e.trigger]||"Play it when the page is ready.";return`Recreate this animation for my site.

What it is
- Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
- Type: ${at(e).join(", ")}
- In plain words: ${e.says}

${t?`How the element looks
${i("Element",`${$e(t.name)}, about ${t.w} by ${t.h}px`)}${i("Background",t.bg)}${i("Text colour",t.fg)}${i("Type",t.font&&`${t.font}, ${t.size}px, weight ${t.weight}`)}${i("Corners",t.radius)}${i("Border",t.border)}${i("Shadow",t.shadow)}`:`How the element looks
- [describe your element, or paste a screenshot]
`}
How it behaves
- Trigger: ${o.when}. ${d}
${s.length?`- Start state: ${s.join(", ")}
`:""}${r.length?`- End state: ${r.join(", ")}
`:s.length?`- End state: its normal look, with no offset
`:""}${o.changes.length?`- What changes: ${o.changes.map(([h,p,u])=>`${h} from ${p} to ${u}`).join("; ")}
`:""}${i("Duration",o.duration&&`${o.duration}${e.guessTiming?" (an estimate, tune it by eye)":""}`)}${i("Delay",o.delay)}${i("Delay between items",o.stagger)}${i("Easing",o.easing&&`${o.easing}${o.feels?` (${o.feels})`:""}`)}- How sure these values are: ${n.label}. ${n.text}

On other screens
- ${c?"On phones, shorten long travel to about half and keep the same timing.":"Keep the same motion on phones. Nothing may cause sideways scrolling."}
- ${e.trigger==="hover"||e.trigger==="pointer"?"Touch screens have no hover, so the element must look finished without the effect.":"If JavaScript fails, the element must still be visible in its end state."}
- With prefers-reduced-motion, show the end state at once.

How to build it
- Use the stack and naming already in my project. If there is none, use plain CSS and a few lines of JavaScript.
- Animate only transform, opacity, filter and clip-path where possible.
- Clean up listeners and observers when the element is removed.
- Use my own words and pictures, not the ones from the reference.
${a?`
Reference code to match:

\`\`\`css
${a}
\`\`\`
${l?`
\`\`\`js
${l}
\`\`\`
`:""}`:""}`}function Si(e){let t=yt(e).match(/<motion\.div([\s\S]*?)>\n/)?.[1].trim().replace(/\n\s*/g,`
            `);return t?`import type { ComponentType } from "react"

export function with${de(e.id)}(Component): ComponentType {
    return (props) => (
        <Component
            {...props}
            ${t}
        />
    )
}
`:""}var Xr="#0f172a #1e293b #334155 #475569 #1e293b #0f172a #1e3a5f #155e75 #0e7490 #0891b2 #1d4ed8 #312e81 #312e81 #1d4ed8 #0891b2 #0e7490 #155e75 #1e3a5f #0f172a #1e293b #475569 #334155 #1e293b #0f172a".split(" ");function Mi(e,t,o,n,s){let r=e.id==="video-loop"?`Upload ${s||"your film"} to your site, then put its address where the code says ${s||"your-film.mp4"}.`:"Change the colours on the first line of the script to your own.";return t==="wordpress"?[`<!-- wp:html -->
${o}
<!-- /wp:html -->
`,"html",`${n}-wordpress.html`,["Paste this on an empty line inside the section, in the block editor.",r]]:t==="framer"?[`${o}
`,"html",`${n}-framer.html`,["Add an Embed component, choose HTML and paste this.","Place it behind the content and set its width and height to Fill.",r]]:t==="wix"?[Oe(o,e.name),"html",`${n}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML, and paste this.","Stretch it and send it to the back.",r]]:t==="shopify"?[`${o}
`,"html",`${n}.liquid`,["In the theme editor, add a Custom Liquid section and paste this.",r]]:[`${o}
`,"html",`${n}.html`,["Drop a Code Embed inside the section, as its first element, and paste this.",r]]}function Ci(e){let t=l=>l[0].toUpperCase()+l.slice(1),o=(e.easing||"").match(/cubic-bezier\(([^)]*)\)/),n=o?`Custom bezier, ${o[1].replace(/\s*,\s*/g,", ")}`:{linear:"Linear",ease:"Custom bezier, 0.25, 0.1, 0.25, 1","ease-in":"Ease in","ease-out":"Ease out","ease-in-out":"Ease in and out"}[e.easing]||"Gentle spring, the closest ready-made one",s={hover:"While hovering",press:"While pressing"}[e.trigger]||"After delay, 1ms",r=e.frames.some(l=>l.clipPath||l.filter||l.strokeDashoffset),a=e.frames.length>2?e.frames.slice(1,-1).map((l,c)=>`
Frame between ${c+1}
- ${t(we(l))}
`).join(""):"";return`${e.name} in Figma

Frame Start
- ${t(we(e.frames[0]))}
${a}
Frame End
- ${t(we(e.frames.at(-1)))}

Connection
- Trigger: ${s}
- Action: Navigate to the next frame
- Animation: Smart animate
- Curve: ${n}
- Duration: ${e.duration||600}ms${a?" in total, shared by all steps":""}
${e.stagger?`- More items: add a frame for each one, ${Math.round(e.stagger)}ms later
`:""}${e.iterations===-1?`- To repeat it: connect End back to Start with After delay
`:""}${/^(view|scroll)$/.test(e.trigger)?`- Figma cannot start it when it scrolls into view. After delay plays it when the frame opens
`:""}${r?`- Smart animate covers position, size, opacity, rotation and fill. Show other changes with a mask or a second layer
`:""}`}function pt(e,t,{look:o,lifted:n,keep:s,film:r=""}={}){let a=mt(e),l=e.frames?.length||e.id==="count-up"||D[e.id]?gt(e):"",c=wt(e)||(D[e.id]?.js&&!e.frames?.length?D[e.id].js:""),i=!e.frames?.length&&D[e.id],d=/^import /m.test(c),h=`${l?`<style>
${l}
</style>`:""}${c?`
<script${d?' type="module"':""}>
${d?c.replace(/from "(lenis|lottie-web)"/,'from "https://esm.sh/$1"'):c}
<\/script>`:""}`.trim(),p=e.guessTiming?["The start state is exact. The time and speed curve are inferred, because they sit inside JavaScript. Use Record motion to measure them."]:e.scene?[e.id==="video-loop"?"The film belongs to the site you took it from. Use your own file before you publish, unless it is yours.":"A starting point, not the code of the site: a moving colour field in the colours of this scene. For the objects in it, use the AI prompt with the storyboard."]:i&&e.source!=="Reference"?["Reconstructed. This is a standard way to build the effect, not the code of the site."]:[],u=re(e),g=mo(e),f=Vr(e),m=vi[e.trigger],w=S=>{let _=S.replace("COLOURS_HERE",(e.scene?.palette||Xr).join(" "));if(e.id!=="video-loop")return _;let M=e.scene?.w?_.replace("aspect-ratio: 16 / 9",`aspect-ratio: ${e.scene.w} / ${e.scene.h}`):_;return r?M.replace(/your-film\.mp4/g,r).replace(/ poster="your-poster\.webp"/g,""):M},y=(S,_,M,A)=>({code:w(S),lang:_,file:M,steps:/^(html|page|react)$/.test(t)?qr(A,w(S),t,r):A,notes:p});if(i?.html&&/-scene$|^video-loop$/.test(e.id)&&!/^(prompt|page|css|js|react)$/.test(t))return y(...Mi(e,t,`${i.html}
${h}`,a,r));let b=[g.length&&`Start: ${g.join(", ")}`,f.length&&`End: ${f.join(", ")}`,u.duration&&`Duration ${u.duration}`,u.easing&&`Easing ${u.easing}`,u.stagger&&`Stagger ${u.stagger}`].filter(Boolean).join(". ");if(t==="prompt"||!h)return y(go(e,o),"text",`${a}-prompt.txt`,["Copy the prompt and paste it into your AI tool.","Say which element should move."]);if(t==="js")return y(Co(e)+`
`,"js",`${a}.js`,[i?"Use it with the HTML and CSS from the other tabs.":`Give your element the class \u201C${a}\u201D.`,"Load the file at the end of the page. No library needed"+(d?", apart from the one on the first line.":".")]);if(t==="react")return y(jo(e)+`
`,"jsx",`${de(e.id)}.jsx`,["Save it in your components folder and wrap your element in it.",...d?["Install the package on the first line once."]:["It needs no extra package."]]);if(t==="motion")return y(yt(e)+`
`,"jsx",`${de(e.id)}.motion.jsx`,["Install it once: npm install motion. This is the new name of Framer Motion.","Wrap your element in the component below."]);if(t==="figma")return y(Ci(e),"text",`${a}-figma.txt`,["Put your element in a frame and name the frame Start. Duplicate the frame and name it End. Keep the layer names the same.","Set the values below in each frame.","Open the Prototype tab, drag a connection from Start to End and enter the settings.","Press Play to test it. It runs in the prototype, not on a live website."]);if(t==="page")return y(Ti(e,{lifted:n,keep:s,tag:h}),"html",`${a}.html`,["Open the file in any browser. HTML, CSS and JavaScript are all inside."],n);if(t==="gsap")return y(Mo(e)+`
`,"js",`${a}.gsap.js`,["Load GSAP on the page first.",`Give your element the class \u201C${a}\u201D.`]);if(t==="webflow")return y(h+`
`,"html",`${a}.html`,[`Select your element and give it the class \u201C${a}\u201D.`,"Drop a Code Embed on the page and paste this code.",...m&&b?[`To build it without code, open Interactions, choose \u201C${m[0]}\u201D and enter: ${b}.`]:[]]);if(t==="framer"){let S=i?"":Si(e);return y((S||h)+`
`,S?"jsx":"html",`with${de(e.id)}.tsx`,[...m&&b?[`Without code: select the layer, add an effect, choose ${m[1]} and enter: ${b}.`]:[],...S?["With code: create an override file in Assets, then Code, and paste this.",`Select the layer, open Code Overrides and pick with${de(e.id)}.`]:["Add an Embed component and paste this code."]])}return t==="shopify"?y(h+`
`,"html",`${a}.liquid`,["In the theme editor, add a Custom Liquid section to the page.","Paste this code.",`Add the class \u201C${a}\u201D to the element that should move.`]):t==="wordpress"?y(`<!-- wp:html -->
${h}
<!-- /wp:html -->
`,"html",`${a}-wordpress.html`,["Paste this on an empty line in the block editor.",`Select the block that should move. Under Advanced, add \u201C${a}\u201D to Additional CSS class(es).`,`With Elementor, put \u201C${a}\u201D in Advanced, then CSS Classes.`]):t==="wix"?y(l+`
`,"css",`${a}.css`,[`In Wix Studio, turn on code and add this to global.css. Then give your element the custom class \u201C${a}\u201D.`,`In the classic Wix editor, open Animations & Effects and use these values: ${b||e.name}.`]):y((e.trigger==="hover"||!c?l:`${l}

/* JavaScript
${c.replace(/\*\//g,"* /")}
*/`)+`
`,"css",`${a}.css`,[`Give your element the class \u201C${a}\u201D.`,...c?["Put the JavaScript part in a script tag at the end of the page."]:[]])}function ji(e,t){let o=/^(CSS animation|Hover rule)$/.test(t.source),n=t.id,s=r=>{if(!r||typeof r=="string"||!r.attrs)return r;let{"data-el":a,...l}=r.attrs;return a!=null&&!o&&(l["data-motion"]=n),{...r,attrs:l,kids:r.kids?.map(s)}};return{...e,name:"element",css:e.css.map(r=>({...r,selector:r.selector.replace(/\.stage\b/g,".element")})),tree:s(Yr(e.tree)),motions:o?[]:[{key:n,name:t.name,trigger:{state:"load",press:"hover"}[t.trigger]||t.trigger,frames:t.frames,duration:t.duration||600,delay:Math.round(t.delay||0),stagger:Math.round(t.stagger||0),easing:t.easing||"ease-out",loop:t.iterations===-1,direction:t.direction,guess:!!t.guessTiming}]}}var Yr=e=>!e||typeof e=="string"||!e.attrs?e:{...e,attrs:e.attrs.class?{...e.attrs,class:e.attrs.class.replace(/\bstage\b/g,"element")}:e.attrs,kids:e.kids?.map(Yr)};function Ti(e,{lifted:t,keep:o,tag:n}){let s=mt(e),r=e.on&&Ii(e.on)||e.name;if(t&&e.frames?.length)return Oe(`<style>body { margin: 0; min-height: 100vh; display: grid; align-content: center; padding: ${e.trigger==="scroll"?"100vh 40px":"40px"}; box-sizing: border-box; }</style>
${Re({name:e.name},ji(t,e),"html",{keep:o}).code.trim()}`,e.name);let a=D[e.id],l=r.split(/\s+/).slice(0,8),c=e.stagger>0||e.pieces>2,i=c?`<p class="row">${l.map((d,h)=>`<span class="${s}" style="--i: ${h}">${Z(d)}</span>`).join(" ")}</p>`:e.id==="marquee"?`<div class="marquee-frame"><div class="marquee">${"<span>Your logos or words</span>".repeat(8)}</div></div>`:e.id==="count-up"?`<span data-count="${Pe(e.numbers?.[1]||"1,200")}">${Z(e.numbers?.[1]||"1,200")}</span>`:`<div class="box ${s}">${e.onChild?`<span>${Z(e.name)}</span>`:Z(e.name)}</div>`;return Oe(`<style>
body { font: 500 18px/1.5 system-ui, sans-serif; color: #171717;${a&&!/^(magnetic|custom-cursor)$/.test(e.id)?"":" min-height: 100vh; display: grid; place-content: center;"} }
${e.id==="magnetic"?`.magnetic { padding: 14px 26px; border: 0; border-radius: 99px; background: #171717; color: #fff; font: inherit; }
`:""}${e.trigger==="scroll"&&!a?`body { padding: 100vh 0; }
`:""}.box { padding: 28px 40px; border-radius: 12px; background: #f1f1f1; }
.row span { display: inline-block; }
.marquee span { margin-right: 48px; white-space: nowrap; }
</style>
${e.id==="custom-cursor"?`<p>Move the pointer here</p>
`:""}${a?a.html:i}
${n}`,e.name)}var Ii=e=>/^[a-z][a-z0-9-]*$/.test(e)?"":e,be=e=>{let t=!e.frames?.length&&D[e.id],o=[["css","CSS"],["js","JavaScript"],["react","React"],["motion","Framer Motion"],["gsap","GSAP"],["page","HTML page"]];return e.frames?.length||e.id==="count-up"?o:t?o.filter(([n])=>n==="gsap"||n==="motion"?t[n]:!0):[]},Jd=e=>be(e).length?[["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],...e.frames?.length>1&&!e.scene?[["figma","Figma"]]:[]]:[];function Jr(e,t){let o=e.id,n=`.${o}${e.pseudo||""} {
${e.css.split(`
`).map(r=>"  "+r).join(`
`)}
}
`,s=(r,a,l,c)=>({code:r,lang:a,file:l,steps:c,notes:[]});if(t==="css")return s(n,"css",`${o}.css`,[`Give your element the class \u201C${o}\u201D.`]);if(t==="react"){let r=e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(Boolean).map(a=>{let l=a.indexOf(":");return`  ${a.slice(0,l).trim().replace(/^-(webkit)-/,"$1-").replace(/-(\w)/g,(i,d)=>d.toUpperCase()).replace(/^webkit/,"Webkit")}: ${JSON.stringify(a.slice(l+1).trim())},`});return s(`const style = {
${r.join(`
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
`,"text",`${o}-prompt.txt`,["Copy the prompt and paste it into your AI tool."])}var Kd=[["prompt","AI prompt"],["css","CSS"],["react","React"],["platform","Site builders"]];var wo=e=>e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"");var Ei=String.raw`(() => {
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
  if (D.still != null) { // A dashed line marks the final place, so an invisible start is not just an empty box.
    if (M && D.still < 0.5 && /^(view|load)$/.test(M.trigger)) for (const el of all) { const r = el.getBoundingClientRect(), g = document.createElement('div'); g.style.cssText = 'position:absolute;box-sizing:border-box;border:3px dashed rgba(128,128,128,.5);border-radius:' + getComputedStyle(el).borderRadius + ';left:' + (r.left + scrollX) + 'px;top:' + (r.top + scrollY) + 'px;width:' + r.width + 'px;height:' + r.height + 'px'; document.body.append(g); }
    build(); t = (mirror || loop ? 0 : wait) + D.still * (loop ? dur : run); place(); parent.postMessage({ still: true, t }, '*'); }
  else if (D.auto) setTimeout(play, 350); else tell();
})()`,Pi=e=>JSON.stringify(e).replace(/</g,"\\u003c"),yo=(e,t,{bg:o,w:n,pad:s})=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;overflow:hidden;background:${o}}#stage{width:${n+s[0]*2}px;padding:${s[1]}px ${s[0]}px;box-sizing:border-box}#stage>.fit{width:${n}px;max-width:none}#stage *,#stage *::before,#stage *::after{animation:none!important;transition:none!important}</style></head><body><div id="stage"><div class="fit">${e}</div></div><script id="data" type="application/json">${Pi(t)}<\/script><script>${Ei}<\/script></body></html>`,Kr=e=>/^[a-z0-9#(),.%\s/-]+$/i.test(e||"")?e:"#fff",Qr=e=>{let t=(e.frames||[]).map(n=>te(n)),o=(n,s)=>s==="%"?Math.abs(n)*1.2:Math.abs(n);return[Math.min(90,20+Math.max(0,...t.map(n=>o(n.x,n.unitX)))),Math.min(90,20+Math.max(0,...t.map(n=>o(n.y,n.unit))))].map(Math.round)},Zr="width:220px;height:120px;border-radius:10px;background:#171717";function es(e){let t=(o,n=320,s=160)=>({body:`<div style="width:${n}px;height:${s}px;display:grid;place-items:center;font:600 34px/1.2 Inter,system-ui,sans-serif;color:#171717;letter-spacing:-.02em">${o}</div>`,w:n,bg:"#fafafa",pad:[20,20]});if(e.id==="marquee")return t(`<div style="width:320px;overflow:hidden"><div data-el="0" style="display:flex;width:max-content">${Array.from({length:16},(o,n)=>`<i style="flex:none;width:72px;height:44px;margin-right:14px;border-radius:8px;background:${n%8%3?"#171717":"#9a9a9a"}"></i>`).join("")}</div></div>`);if(e.id==="line-draw")return t('<svg width="220" height="90" viewBox="0 0 220 90" fill="none" stroke="#171717" stroke-width="5" stroke-linecap="round"><path data-el="0" pathLength="1" stroke-dasharray="1" d="M8 70C40 8 70 8 84 48s44 34 62-6 46-34 66-6"/></svg>');if(e.id==="count-up")return t('<span data-el="0" style="font-variant-numeric:tabular-nums">1,200</span>');if(/^(spin|loading)$/.test(e.id))return t('<i data-el="0" style="width:52px;height:52px;border-radius:50%;border:6px solid #d0d0d0;border-top-color:#171717;box-sizing:border-box"></i>');if(/shimmer|gradient-shift/.test(e.id))return t(`<i data-el="0" style="width:260px;height:64px;border-radius:10px;background:linear-gradient(90deg,${e.id==="shimmer"?"#e2e2e2 25%,#f8f8f8 40%,#e2e2e2 60%":"#171717,#8a8a8a,#e2e2e2,#171717"}) 0 0/300% 100%"></i>`);if(/^hover-underline$/.test(e.id))return t('<span style="display:grid">A link<i data-el="0" style="height:3px;background:#171717;transform-origin:left"></i></span>');if(/^text-|typewriter/.test(e.id)){let o=e.id==="text-split"||e.id==="text-mask"?"One word at a time".split(" "):["Words you can read"];return t(`<span style="display:flex;gap:.26em">${o.map((n,s)=>`<span style="display:block;${e.id==="text-mask"?"overflow:hidden":""}"><b data-el="${s}" style="display:block;font-weight:600">${n}</b></span>`).join("")}</span>`,360)}return e.stagger?t(`<span style="display:flex;gap:12px">${[0,1,2,3].map(o=>`<i data-el="${o}" style="width:62px;height:88px;border-radius:9px;background:#171717"></i>`).join("")}</span>`):t(`<i data-el="0" style="${e.id==="progress-bar"?"width:280px;height:8px;border-radius:8px;background:#171717;transform-origin:left":/ping|orbit|bounce|blink/.test(e.id)?"width:36px;height:36px;border-radius:50%;background:#171717":/colour/.test(e.id)?Zr.replace("#171717","#e8e8e8"):Zr}"></i>`)}var Ai=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),ap=e=>!!(e.frames?.length||e.numbers||e.typed);function os({motion:e,stage:t,thumb:o,recording:n}){let s=n?n.lifted:t?.lifted,r=n?n.look:t?.look;if(s)return{body:Re({name:"Stage"},{...s,motions:[]},"html",{keep:!0}).code,w:s.size[0],h:s.size[1],view:s.view,bg:Kr(r?.behind),pad:n?[32,32]:Qr(e),real:!0};if(e?.source==="Reference")return{...es(e),h:160,sample:!0};if(o&&e&&!t?.hidden&&!t?.missing){let a=Math.min(r?.w||e.w||360,1200);return{body:`<img data-el="0" alt="" src="${Ai(o)}" style="display:block;width:${a}px;height:auto">`,w:a,h:r?.h||e.h||200,bg:Kr(r?.behind),pad:Qr(e),picture:!0}}return e&&t?{...es(e),h:160,stand:t.hidden?"hidden on the page right now":t.big?"too large to copy":"not on the page right now"}:null}var ts=e=>({id:e.id,trigger:e.trigger,frames:e.frames,duration:e.duration,delay:e.delay,easing:e.easing,stagger:e.stagger,iterations:e.iterations,direction:e.direction,source:e.source,pseudo:e.pseudo||"",numbers:e.numbers,typed:e.typed});function ns(e){let t=e.data.recording,o=os({recording:t});return yo(o.body,{tracks:t.tracks,from:t.from,to:t.to,full:t.full,auto:!0},o).replace("<head>",`<head><title>${e.name.replace(/[<&]/g,"")}</title>`).replace("</body>",`<button style="position:fixed;right:16px;bottom:16px;font:500 14px system-ui;padding:9px 14px;border:0;border-radius:8px;background:#171717;color:#fff;cursor:pointer" onclick="postMessage({cmd:'replay'},'*')">Replay</button></body>`)}function Oi({html:e,c:t,h:o,p:n,label:s,onPick:r}){let a=X(null),l=X(null),[c,i]=G(0),[d,h]=G(null),p=t.w+t.pad[0]*2,u=o||t.h+t.pad[1]*2,g=c?Math.min(1,Math.max(c/p,Math.min(1,52/u))):1;return Q(()=>{let f=new ResizeObserver(([m])=>i(m.contentRect.width));return f.observe(a.current),()=>f.disconnect()},[]),Q(()=>{let f=m=>{let w=l.current?.contentWindow;!w||m.source!==w||(m.data?.ready&&w.postMessage({html:e(n)},"*"),m.data?.still&&h(m.data.t))};return addEventListener("message",f),()=>removeEventListener("message",f)},[e]),v("li",{children:v("button",{type:"button",onClick:()=>r(d||0),children:[v("span",{class:"strip-view",ref:a,style:{height:`${Math.min(96,Math.max(44,Math.round(u*g)))}px`,background:t.bg},children:c>0&&v("iframe",{ref:l,title:s||"Between",src:"preview.html",tabIndex:-1,loading:"lazy",style:{width:`${Math.max(p,t.view?.[0]||0)}px`,height:`${Math.max(u,t.view?.[1]||0)}px`,transform:`scale(${g})`,left:`${Math.max(0,(c-p*g)/2)}px`,top:`${Math.max(0,(44-u*g)/2)}px`}})}),v("span",{children:[v("b",{children:s}),d==null?"":rs(d)]})]})})}var rs=e=>e<9950?`${(e/1e3).toFixed(2)}s`:`${(e/1e3).toFixed(1)}s`;function ip({motion:e,stage:t,thumb:o,recording:n,tall:s,waiting:r}){let a=X(null),l=X(null),[c,i]=G(0),[d,h]=G(0),[p,u]=G({t:0,total:1,on:!1}),[g,f]=G(1);Q(()=>{let k=new ResizeObserver(([C])=>i(C.contentRect.width));return k.observe(a.current),()=>k.disconnect()},[]);let m=ie(()=>os({motion:e,stage:t,thumb:o,recording:n}),[e,t,o,n]),w=ie(()=>m&&yo(m.body,n?{tracks:n.tracks,from:n.from,to:n.to,full:n.full,auto:!matchMedia("(prefers-reduced-motion: reduce)").matches}:{motion:ts(e),auto:!matchMedia("(prefers-reduced-motion: reduce)").matches},m),[m]),y=ie(()=>m&&(k=>yo(m.body,{motion:ts(e),still:k},m)),[m]),b=m&&!n&&e?m.body.length>26e4?[0,.5,1]:no:[],S=(k,C)=>l.current?.contentWindow?.postMessage({cmd:k,...C},"*");if(Q(()=>{h(0),f(1);let k=C=>{!l.current||C.source!==l.current.contentWindow||(C.data?.ready&&l.current.contentWindow.postMessage({html:w},"*"),C.data?.player&&(C.data.h?h(Math.min(5e3,C.data.h)):u(C.data)))};return addEventListener("message",k),()=>removeEventListener("message",k)},[w]),!m)return v("div",{class:"player",children:v("div",{class:"player-view player-empty",ref:a,children:r?v("p",{role:"status",children:"Copying the element from the page"}):v("p",{children:"The element is not on the page right now, so it cannot be shown."})})});let _=m.w+m.pad[0]*2,M=d||m.h+m.pad[1]*2,A=n||m.sample||m.stand?0:e?.id==="marquee"?.7:M*(c/_)<70?Math.min(.6,90/M):0,E=c?Math.min(1,Math.max(A,c/_),(s?460:300)/M):1,x=p.total||1;return v("div",{class:"player",children:[v("div",{class:"player-view",ref:a,style:{height:`${Math.max(90,Math.round(M*E))}px`,background:m.bg},children:c>0&&v("iframe",{ref:l,title:"Motion preview",src:"preview.html",tabIndex:-1,style:{width:`${Math.max(_,m.view?.[0]||0)}px`,height:`${Math.max(M,m.view?.[1]||0)}px`,transform:`scale(${E})`,left:`${Math.max(0,(c-_*E)/2)}px`,top:`${Math.max(0,(90-M*E)/2)}px`}},w.length+(m.real?"r":"s"))}),v("div",{class:"player-line",children:[v("input",{type:"range",min:"0",max:Math.round(x),value:Math.round(p.t),"aria-label":"Position in the animation",onInput:k=>S("seek",{t:+k.currentTarget.value})}),v("output",{children:rs(p.t)})]}),v("div",{class:"player-bar",children:[v(Me,{small:!0,primary:!0,icon:p.on?"pause":"play",onClick:()=>S(p.on?"pause":"play"),children:p.on?"Pause":"Play"}),v(Me,{small:!0,quiet:!0,icon:"repeat",onClick:()=>S("replay"),children:"Replay"}),v(Me,{small:!0,quiet:!0,icon:"undo","data-tip":"Back to how it normally looks",onClick:()=>{S("reset")},children:"Reset"}),v("span",{class:"grow"}),v(hr,{items:[[1,"1\xD7"],[.25,"Slow"]],value:g,onChange:k=>{f(k),S("rate",{rate:k})},label:"Speed"})]}),d>0&&b.length>0&&v("ol",{class:"strip","aria-label":"Start to end",children:b.map((k,C)=>v(Oi,{p:k,c:m,h:d,html:y,label:ro(C,b.length),onPick:R=>S("seek",{t:R})},k))},w.length),v("p",{class:"player-note",children:[m.stand?`The element is ${m.stand}. A plain shape shows the exact values.`:m.sample?"A neutral shape. Select an element on a page to see the motion on the real thing.":m.picture?`Played on a picture of the element${t?.big?", because it is too large or too complex to copy":""}.`:n?"Rebuilt from the values measured while you recorded.":`The real element from the page${E<.98?`, shown at ${Math.round(E*100)}%`:""}${_*E>c+2?" and cut at the side":""}.`,e?.trigger==="scroll"&&!m.sample?" On the site the scrollbar drives it. Here it plays by itself.":""]})]})}var lp=e=>/^(magnetic|custom-cursor|pin)$/.test(e.id);function cp({motion:e}){let t=X(null),o=ie(()=>pt(e,"page").code,[e.id]);return Q(()=>{let n=s=>{t.current&&s.source===t.current.contentWindow&&s.data?.ready&&t.current.contentWindow.postMessage({html:o},"*")};return addEventListener("message",n),()=>removeEventListener("message",n)},[o]),v("div",{class:"player",children:[v("iframe",{class:"try",ref:t,title:`Try: ${e.name}`,src:"preview.html"}),v("p",{class:"player-note",children:[e.id==="pin"?"Scroll inside the box to try it.":"Move the pointer inside the box to try it.",e.source==="Reference"?"":" This is the standard version, not the code of the site."]})]})}var pe=e=>String(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"item",Ri={"image/png":"png","image/webp":"webp","image/jpeg":"jpg","image/svg+xml":"svg","image/gif":"gif","image/avif":"avif","video/mp4":"mp4","video/webm":"webm"},Li=async e=>{try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)return null;let o=await t.blob();return o.size&&o.size<25e6?o:null}catch{return null}};async function Le(e,t,o){if(!o)return!1;let n=await Li(o),s=n&&Ri[n.type];return s?(e.push({name:`${t}.${s}`,text:n}),!0):!1}var ut=()=>{let e=new Map;return t=>{let o=(e.get(t)||0)+1;return e.set(t,o),o>1?`${t}-${o}`:t}},ee=(e,t)=>t.map(o=>({...o,name:`${e}/${o.name}`})),Fi=e=>{let t=new Map;for(let o of e){let n=o.name.split("/"),s=n.slice(0,-1).join("/")||".";(t.get(s)||t.set(s,[]).get(s)).push(n.at(-1))}return[...t].map(([o,n])=>`- ${o==="."?"Top level":`\`${o}/\``}: ${n.slice(0,8).join(", ")}${n.length>8?` and ${n.length-8} more`:""}`).join(`
`)},zi=e=>`# ${e.name}

${e.says}

${Yt(e).map(([t,o])=>`- ${t}: ${o}`).join(`
`)}
- How sure: ${je(e).label}. ${je(e).text}
`;function ht(e,{look:t,lifted:o,film:n}={}){let s=[];for(let[r]of be(e)){let a=pt(e,r,{look:t,lifted:o,keep:!0,film:n});a.code.trim()&&s.push({name:a.file,text:a.code})}return s.push({name:"prompt.txt",text:go(e,t)},{name:"about.md",text:zi(e)}),s}function Ni(e){let t=ut();return(e.icons||[]).filter(o=>o.markup).slice(0,120).map(o=>({name:`${t(pe(o.hint||(o.logo?"logo":"icon")))}.svg`,text:`${wo(o.markup)}
`}))}var ss=e=>(e.images||[]).filter(t=>/^https?:/.test(t.src)).slice(0,40);async function Wi(e){let t=[];return await Promise.all(ss(e).map((o,n)=>Le(t,`picture-${String(n+1).padStart(2,"0")}`,o.src))),t.sort((o,n)=>o.name.localeCompare(n.name))}async function Bi(e,{shot:t,pictures:o}={}){let n=[],s=(i,d)=>n.push({name:i,text:d}),r=ut();s("tokens/design-tokens.json",Ft(e)),s("tokens/variables.css",ot(e)),s("tokens/_variables.scss",Ot(e)),s("tokens/tailwind.config.js",Lt(e)),s("tokens/tailwind-v4.css",Rt(e)),s("tokens/palette.json",zt(e)),s("tokens/figma-variables.json",Nt(e)),s("tokens/tokens-studio.json",Wt(e)),s("components/components.css",Bt(e)),s("components/theme.jsx",Dt(e)),n.push(...ee("components/html",un(e,"html")));for(let i of(e.motion||[]).filter(d=>be(d).length).slice(0,24))n.push(...ee(`animations/${r(pe(i.name))}`,ht(i)));n.push(...ee("assets/icons",Ni(e)));let a=ss(e);a.length&&s("assets/pictures.md",`# Pictures on ${e.host}

These belong to the site or its photographers. Use them as reference and put your own in place.

${a.map(i=>`- ${i.w} by ${i.h}px: ${i.src}`).join(`
`)}
`);let l=o?await Wi(e):[];n.push(...ee("assets/pictures",l));let c=await Le(n,"screenshots/page",t);return s("style-guide.html",Ht(e)),s("DESIGN.md",ze(e,{full:!0})),n.sort((i,d)=>i.name.localeCompare(d.name)),n.push({name:"README.md",text:`# Design pack: ${e.site}

Read from ${e.url} on ${new Date().toISOString().slice(0,10)} with Whatsit.

## Start here

- Open \`style-guide.html\` in a browser to see everything on one page.
- Give \`DESIGN.md\` to an AI builder, or to a teammate.
- Link \`tokens/variables.css\` first, then \`components/components.css\`.

## What is inside

${Fi(n)}

## Figma

- \`tokens/figma-variables.json\`: open the Variables window in Figma, make a collection and drag the file in. No plugin needed. Figma takes colours, numbers and font names this way.
- \`tokens/tokens-studio.json\`: for the free Tokens Studio plugin. It also carries text styles, shadows and borders.

## Good to know

- Values are measured on the live page. Check important ones before you build on them.
- Fonts, logos and pictures belong to their owners. This pack does not give you a licence for them.${c?"":`
- No screenshot is inside, because the page was not open when this pack was made.`}${o?`
- ${l.length} of ${a.length} pictures could be downloaded.`:""}
`}),ee("design-pack",n)}var Hi=e=>{let t=e.data.recording;return JSON.stringify({app:"whatsit",kind:"motion-recording",name:e.name,page:{title:t.title,url:t.url},element:{name:t.target.name,selector:t.target.sel,text:t.target.text},recorded:t.began,lengthMs:t.full,playedRangeMs:[t.from,t.to],framesPerSecond:t.fps,screen:t.screen,note:e.note||"",motions:e.data.motion.map(o=>({name:o.name,trigger:o.trigger,facts:Object.fromEntries(Yt(o)),keyframes:o.frames})),events:t.events,changes:t.changes,timeline:t.tracks.map(o=>({element:o.label,properties:o.props,keyframes:o.keys,...o.texts.length&&{text:o.texts}}))},null,2)+`
`};async function Di(e){let t=[{name:"recording.json",text:Hi(e)}],o=ut();e.data.recording.lifted&&t.push({name:"replay.html",text:ns(e)});for(let n of e.data.motion)be(n).length&&t.push(...ee(`code/${o(pe(n.name))}`,ht(n,{look:e.data.recording.look})));for(let[n,s]of(e.data.frames||[]).entries())await Le(t,`frames/${String(n+1).padStart(2,"0")}-${Math.round(s.t)}ms`,s.src);return await Le(t,"preview",e.thumb),t}async function Ui(e){let t=e.data;if(e.kind==="style")return Bi(t,{shot:e.thumb});if(e.kind==="recording")return Di(e);let o=[];if(await Le(o,"screenshot",t.src||e.thumb),e.kind==="motion"&&o.push(...ht(t,{look:t.stage?.look,lifted:t.stage?.lifted})),e.kind==="part"&&t.lifted){let n={...e,...t,name:e.partName||e.name};for(let s of["html","react"]){let r=Re(n,t.lifted,s,{keep:!0});o.push({name:r.file,text:r.code})}o.push({name:"prompt.txt",text:fo(n,t.lifted)}),t.figma?.svg&&o.push({name:"figma.svg",text:t.figma.svg});for(let[s,r]of(t.motion||[]).filter(a=>be(a).length).entries())o.push(...ee(`animations/${s+1}-${pe(r.name)}`,ht(r)))}if(e.film?.frames?.length>1)try{o.push({name:"storyboard.png",text:await Or(e.film,e.name)})}catch{}if(e.kind==="look")for(let n of["css","react"]){let s=Jr(t,n);o.push({name:s.file,text:s.code})}return e.kind==="icon"&&t.markup&&o.push({name:`${pe(e.name)}.svg`,text:`${wo(t.markup)}
`}),o.push({name:"README.md",text:`# ${e.name}

${e.says||""}

From [${e.title||e.host}](${e.url}), saved ${new Date(e.created||Date.now()).toISOString().slice(0,10)}.
${e.note?`
${e.note}
`:""}`}),o}var qi={site:"websites",section:"sections",component:"components",motion:"animations",recording:"recordings",style:"design-systems",extra:"effects-and-icons"};async function vp(e,t,o){let n=[],s=ut();for(let r of t){let a=`${qi[o(r)]}/${s(pe(`${r.name}-${r.host}`))}`;n.push(...ee(a,await Ui(r)))}return n.push({name:"README.md",text:`# ${e}

${t.length} ${t.length===1?"thing":"things"} from the Whatsit library.

${t.map(r=>`- ${r.name}, from ${r.url}`).join(`
`)}
`}),ee(pe(e),n)}export{ue as a,Vi as b,G as c,Q as d,Yi as e,X as f,ie as g,Ji as h,L as i,nl as j,Is as k,v as l,pr as m,Me as n,td as o,hr as p,od as q,nd as r,qt as s,rd as t,Ra as u,sd as v,ad as w,id as x,ld as y,cd as z,dd as A,pd as B,Z as C,at as D,je as E,yd as F,Yt as G,we as H,vd as I,$d as J,Da as K,bd as L,xd as M,Qt as N,Yd as O,$i as P,Re as Q,pt as R,be as S,Jd as T,Jr as U,Kd as V,_d as W,qa as X,br as Y,q as Z,Va as _,Sd as $,Md as aa,Cd as ba,jd as ca,Td as da,Od as ea,Rd as fa,Ld as ga,Fd as ha,Ar as ia,zd as ja,ro as ka,si as la,ai as ma,Nd as na,Or as oa,Wd as pa,ap as qa,ip as ra,lp as sa,cp as ta,wo as ua,pe as va,ht as wa,Ni as xa,Wi as ya,Bi as za,Hi as Aa,Di as Ba,Ui as Ca,vp as Da};
