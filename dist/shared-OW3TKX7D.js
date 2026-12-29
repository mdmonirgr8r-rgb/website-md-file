import{A as _t,B as Xn,C as St,D as Yn,a as Dn,b as Nn,c as Q,d as mo,e as xt,f as $t,g as fo,h as go,i as wo,j as Wn,k as yo,l as Hn,m as ge,n as Un,o as Gn,p as ie,s as kt,t as L,v as qn,w as Vn,x as vo,y as bo,z as Pe}from"./shared-NAYTY4T5.js";import{a as Y,e as fe,g as Ln,j as On,l as Bn,m as zn}from"./shared-7ON67FGY.js";var At,A,ea,ei,_e,Jn,ta,oa,xo,Ct,tt,na,_o,$o,ko,ti,jt={},Pt=[],oi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ft=Array.isArray;function we(e,t){for(var o in t)e[o]=t[o];return e}function So(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ni(e,t,o){var n,a,s,i={};for(s in t)s=="key"?n=t[s]:s=="ref"?a=t[s]:i[s]=t[s];if(arguments.length>2&&(i.children=arguments.length>3?At.call(arguments,2):o),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)i[s]===void 0&&(i[s]=e.defaultProps[s]);return Tt(e,i,n,a,null)}function Tt(e,t,o,n,a){var s={type:e,props:t,key:o,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++ea,__i:-1,__u:0};return a==null&&A.vnode!=null&&A.vnode(s),s}function O(e){return e.children}function It(e,t){this.props=e,this.context=t}function Ee(e,t){if(t==null)return e.__?Ee(e.__,e.__i+1):null;for(var o;t<e.__k.length;t++)if((o=e.__k[t])!=null&&o.__e!=null)return o.__e;return typeof e.type=="function"?Ee(e):null}function ai(e){if(e.__P&&e.__d){var t=e.__v,o=t.__e,n=[],a=[],s=we({},t);s.__v=t.__v+1,A.vnode&&A.vnode(s),Mo(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[o]:null,n,o??Ee(t),!!(32&t.__u),a),s.__v=t.__v,s.__.__k[s.__i]=s,la(n,s,a),t.__e=t.__=null,s.__e!=o&&aa(s)}}function aa(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),aa(e)}function Kn(e){(!e.__d&&(e.__d=!0)&&_e.push(e)&&!Et.__r++||Jn!=A.debounceRendering)&&((Jn=A.debounceRendering)||ta)(Et)}function Et(){try{for(var e,t=1;_e.length;)_e.length>t&&_e.sort(oa),e=_e.shift(),t=_e.length,ai(e)}finally{_e.length=Et.__r=0}}function sa(e,t,o,n,a,s,i,l,p,c,d){var u,h,m,w,f,g,b=n&&n.__k||Pt,y=t.length;for(p=si(o,t,b,p,y),u=0;u<y;u++)(m=o.__k[u])!=null&&(h=m.__i!=-1&&b[m.__i]||jt,m.__i=u,g=Mo(e,m,h,a,s,i,l,p,c,d),w=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&Co(h.ref,null,m),d.push(m.ref,m.__c||w,m)),f==null&&w!=null&&(f=w),4&m.__u?(p=ra(m,p,e),h.__e&&(h.__e=null)):typeof m.type=="function"&&g!==void 0?p=g:w&&(p=w.nextSibling),m.__u&=-7);return o.__e=f,p}function si(e,t,o,n,a){var s,i,l,p,c,d=o.length,u=d,h=0;for(e.__k=new Array(a),s=0;s<a;s++)(i=t[s])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[s]=Tt(null,i,null,null,null):Ft(i)?i=e.__k[s]=Tt(O,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[s]=Tt(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[s]=i,p=s+h,i.__=e,i.__b=e.__b+1,l=null,(c=i.__i=ri(i,o,p,u))!=-1&&(u--,(l=o[c])&&(l.__u|=2)),l==null||l.__v==null?(c==-1&&(a>d?h--:a<d&&h++),typeof i.type!="function"&&(i.__u|=4)):c!=p&&(c==p-1?h--:c==p+1?h++:(c>p?h--:h++,i.__u|=4))):e.__k[s]=null;if(u)for(s=0;s<d;s++)(l=o[s])!=null&&(2&l.__u)==0&&(l.__e==n&&(n=Ee(l)),da(l,l));return n}function ra(e,t,o){var n,a;if(typeof e.type=="function"){for(n=e.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=e,t=ra(n[a],t,o));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Ee(e)),t=o.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ri(e,t,o,n){var a,s,i,l=e.key,p=e.type,c=t[o],d=c!=null&&(2&c.__u)==0;if(c===null&&l==null||d&&l==c.key&&p==c.type)return o;if(n>(d?1:0)){for(a=o-1,s=o+1;a>=0||s<t.length;)if((c=t[i=a>=0?a--:s++])!=null&&(2&c.__u)==0&&l==c.key&&p==c.type)return i}return-1}function Zn(e,t,o){t[0]=="-"?e.setProperty(t,o??""):e[t]=o==null?"":typeof o!="number"||oi.test(t)?o:o+"px"}function Mt(e,t,o,n,a){var s,i;e:if(t=="style")if(typeof o=="string")e.style.cssText=o;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)o&&t in o||Zn(e.style,t,"");if(o)for(t in o)n&&o[t]==n[t]||Zn(e.style,t,o[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(na,"$1")),i=t.toLowerCase(),t=i in e||t=="onFocusOut"||t=="onFocusIn"?i.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=o,o?n?o[tt]=n[tt]:(o[tt]=_o,e.addEventListener(t,s?ko:$o,s)):e.removeEventListener(t,s?ko:$o,s);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=o??"";break e}catch{}typeof o=="function"||(o==null||o===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&o==1?"":o))}}function Qn(e){return function(t){if(this.l){var o=this.l[t.type+e];if(t[Ct]==null)t[Ct]=_o++;else if(t[Ct]<o[tt])return;return o(A.event?A.event(t):t)}}}function Mo(e,t,o,n,a,s,i,l,p,c){var d,u,h,m,w,f,g,b,y,x,$,k,v,j,T,F,S=t.type;if(t.constructor!==void 0)return null;128&o.__u&&(p=!!(32&o.__u),s=[l=t.__e=o.__e]),(d=A.__b)&&d(t);e:if(typeof S=="function"){u=i.length;try{if(y=t.props,x=S.prototype&&S.prototype.render,$=(d=S.contextType)&&n[d.__c],k=d?$?$.props.value:d.__:n,o.__c?b=(h=t.__c=o.__c).__=h.__E:(x?t.__c=h=new S(y,k):(t.__c=h=new It(y,k),h.constructor=S,h.render=li),$&&$.sub(h),h.state||(h.state={}),h.__n=n,m=h.__d=!0,h.__h=[],h._sb=[]),x&&h.__s==null&&(h.__s=h.state),x&&S.getDerivedStateFromProps!=null&&(h.__s==h.state&&(h.__s=we({},h.__s)),we(h.__s,S.getDerivedStateFromProps(y,h.__s))),w=h.props,f=h.state,h.__v=t,m)x&&S.getDerivedStateFromProps==null&&h.componentWillMount!=null&&h.componentWillMount(),x&&h.componentDidMount!=null&&h.__h.push(h.componentDidMount);else{if(x&&S.getDerivedStateFromProps==null&&y!==w&&h.componentWillReceiveProps!=null&&h.componentWillReceiveProps(y,k),t.__v==o.__v||!h.__e&&h.shouldComponentUpdate!=null&&h.shouldComponentUpdate(y,h.__s,k)===!1){t.__v!=o.__v&&(h.props=y,h.state=h.__s,h.__d=!1),t.__e=o.__e,t.__k=o.__k,t.__k.some(function(M){M&&(M.__=t)}),Pt.push.apply(h.__h,h._sb),h._sb=[],h.__h.length&&i.push(h),l=Ee(o);break e}h.componentWillUpdate!=null&&h.componentWillUpdate(y,h.__s,k),x&&h.componentDidUpdate!=null&&h.__h.push(function(){h.componentDidUpdate(w,f,g)})}if(h.context=k,h.props=y,h.__P=e,h.__e=!1,v=A.__r,j=0,x)h.state=h.__s,h.__d=!1,v&&v(t),d=h.render(h.props,h.state,h.context),Pt.push.apply(h.__h,h._sb),h._sb=[];else do h.__d=!1,v&&v(t),d=h.render(h.props,h.state,h.context),h.state=h.__s;while(h.__d&&++j<25);h.state=h.__s,h.getChildContext!=null&&(n=we(we({},n),h.getChildContext())),x&&!m&&h.getSnapshotBeforeUpdate!=null&&(g=h.getSnapshotBeforeUpdate(w,f)),T=d!=null&&d.type===O&&d.key==null?ca(d.props.children):d,l=sa(e,Ft(T)?T:[T],t,o,n,a,s,i,l,p,c),h.base=t.__e,t.__u&=-161,h.__h.length&&i.push(h),b&&(h.__E=h.__=null)}catch(M){if(i.length=u,t.__v=null,p||s!=null){if(M.then){for(t.__u|=p?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;s!=null&&(s[s.indexOf(l)]=null),t.__e=l}else if(s!=null)for(F=s.length;F--;)So(s[F])}else t.__e=o.__e;t.__k==null&&(t.__k=o.__k||[]),M.then||ia(t),A.__e(M,t,o)}}else s==null&&t.__v==o.__v?(t.__k=o.__k,t.__e=o.__e):l=t.__e=ii(o.__e,t,o,n,a,s,i,p,c);return(d=A.diffed)&&d(t),128&t.__u?void 0:l}function ia(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ia))}function la(e,t,o){for(var n=0;n<o.length;n++)Co(o[n],o[++n],o[++n]);A.__c&&A.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(s){s.call(a)})}catch(s){A.__e(s,a.__v)}})}function ca(e){return typeof e!="object"||e==null||e.__b>0?e:Ft(e)?e.map(ca):e.constructor!==void 0?null:we({},e)}function ii(e,t,o,n,a,s,i,l,p){var c,d,u,h,m,w,f,g=o.props||jt,b=t.props,y=t.type;if(y=="svg"?a="http://www.w3.org/2000/svg":y=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),s!=null){for(c=0;c<s.length;c++)if((m=s[c])&&"setAttribute"in m==!!y&&(y?m.localName==y:m.nodeType==3)){e=m,s[c]=null;break}}if(e==null){if(y==null)return document.createTextNode(b);e=document.createElementNS(a,y,b.is&&b),l&&(A.__m&&A.__m(t,s),l=!1),s=null}if(y==null)g===b||l&&e.data==b||(e.data=b);else{if(s=y=="textarea"&&b.defaultValue!=null?null:s&&At.call(e.childNodes),!l&&s!=null)for(g={},c=0;c<e.attributes.length;c++)g[(m=e.attributes[c]).name]=m.value;for(c in g)m=g[c],c=="dangerouslySetInnerHTML"?u=m:c=="children"||c in b||c=="value"&&"defaultValue"in b||c=="checked"&&"defaultChecked"in b||Mt(e,c,null,m,a);for(c in b)m=b[c],c=="children"?h=m:c=="dangerouslySetInnerHTML"?d=m:c=="value"?w=m:c=="checked"?f=m:l&&typeof m!="function"||g[c]===m||Mt(e,c,m,g[c],a);if(d)l||u&&(d.__html==u.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(u&&(e.innerHTML=""),sa(t.type=="template"?e.content:e,Ft(h)?h:[h],t,o,n,y=="foreignObject"?"http://www.w3.org/1999/xhtml":a,s,i,s?s[0]:o.__k&&Ee(o,0),l,p),s!=null)for(c=s.length;c--;)So(s[c]);l&&y!="textarea"||(c="value",y=="progress"&&w==null?e.removeAttribute("value"):w!=null&&(w!==e[c]||y=="progress"&&!w||y=="option"&&w!=g[c])&&Mt(e,c,w,g[c],a),c="checked",f!=null&&f!=e[c]&&Mt(e,c,f,g[c],a))}return e}function Co(e,t,o){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&t==null||(e.__u=e(t))}else e.current=t}catch(a){A.__e(a,o)}}function da(e,t,o){var n,a;if(A.unmount&&A.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||Co(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){A.__e(s,t)}n.base=n.__P=n.__n=null}if(n=e.__k)for(a=0;a<n.length;a++)n[a]&&da(n[a],t,o||typeof e.type!="function");o||So(e.__e),e.__c=e.__=e.__e=void 0}function li(e,t,o){return this.constructor(e,o)}function Sd(e,t,o){var n,a,s,i;t==document&&(t=document.documentElement),A.__&&A.__(e,t),a=(n=typeof o=="function")?null:o&&o.__k||t.__k,s=[],i=[],Mo(t,e=(!n&&o||t).__k=ni(O,null,[e]),a||jt,jt,t.namespaceURI,!n&&o?[o]:a?null:t.firstChild?At.call(t.childNodes):null,s,!n&&o?o:a?a.__e:t.firstChild,n,i),la(s,e,i),e.props.children=null}At=Pt.slice,A={__e:function(e,t,o,n){for(var a,s,i;t=t.__;)if((a=t.__c)&&!a.__)try{if((s=a.constructor)&&s.getDerivedStateFromError!=null&&(a.setState(s.getDerivedStateFromError(e)),i=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,n||{}),i=a.__d),i)return a.__E=a}catch(l){e=l}throw e}},ea=0,ei=function(e){return e!=null&&e.constructor===void 0},It.prototype.setState=function(e,t){var o;o=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=we({},this.state),typeof e=="function"&&(e=e(we({},o),this.props)),e&&we(o,e),e!=null&&this.__v&&(t&&this._sb.push(t),Kn(this))},It.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Kn(this))},It.prototype.render=O,_e=[],ta=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,oa=function(e,t){return e.__v.__b-t.__v.__b},Et.__r=0,xo=Math.random().toString(8),Ct="__d"+xo,tt="__a"+xo,na=/(PointerCapture)$|Capture$/i,_o=0,$o=Qn(!1),ko=Qn(!0),ti=0;var Ne,B,To,pa,ot=0,va=[],z=A,ha=z.__b,ua=z.__r,ma=z.diffed,fa=z.__c,ga=z.unmount,wa=z.__;function Lt(e,t){z.__h&&z.__h(B,e,ot||t),ot=0;var o=B.__H||(B.__H={__:[],__h:[]});return e>=o.__.length&&o.__.push({}),o.__[e]}function C(e){return ot=1,ci(xa,e)}function ci(e,t,o){var n=Lt(Ne++,2);if(n.t=e,!n.__c&&(n.__=[o?o(t):xa(void 0,t),function(l){var p=n.__N?n.__N[0]:n.__[0],c=n.t(p,l);p!==c&&(n.__N=[c,n.__[1]],n.__c.setState({}))}],n.__c=B,!B.__f)){var a=function(l,p,c){if(!n.__c.__H)return!0;var d=!1,u=n.__c.props!==l;if(n.__c.__H.__.some(function(m){if(m.__N){d=!0;var w=m.__[0];m.__=m.__N,m.__N=void 0,w!==m.__[0]&&(u=!0)}}),s){var h=s.call(this,l,p,c);return d?h||u:h}return!d||u};B.__f=!0;var s=B.shouldComponentUpdate,i=B.componentWillUpdate;B.componentWillUpdate=function(l,p,c){if(this.__e){var d=s;s=void 0,a(l,p,c),s=d}i&&i.call(this,l,p,c)},B.shouldComponentUpdate=a}return n.__N||n.__}function R(e,t){var o=Lt(Ne++,3);!z.__s&&jo(o.__H,t)&&(o.__=e,o.u=t,B.__H.__h.push(o))}function ba(e,t){var o=Lt(Ne++,4);!z.__s&&jo(o.__H,t)&&(o.__=e,o.u=t,B.__h.push(o))}function H(e){return ot=5,ee(function(){return{current:e}},[])}function ee(e,t){var o=Lt(Ne++,7);return jo(o.__H,t)&&(o.__=e(),o.__H=t,o.__h=e),o.__}function Td(e,t){return ot=8,ee(function(){return e},t)}function di(){for(var e;e=va.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Rt),t.__h.some(Io),t.__h=[]}catch(o){t.__h=[],z.__e(o,e.__v)}}}z.__b=function(e){B=null,ha&&ha(e)},z.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),wa&&wa(e,t)},z.__r=function(e){ua&&ua(e),Ne=0;var t=(B=e.__c).__H;t&&(To===B?(t.__h=[],B.__h=[],t.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})):(t.__h.some(Rt),t.__h.some(Io),t.__h=[],Ne=0)),To=B},z.diffed=function(e){ma&&ma(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(va.push(t)!==1&&pa===z.requestAnimationFrame||((pa=z.requestAnimationFrame)||pi)(di)),t.__H.__.some(function(o){o.u&&(o.__H=o.u,o.u=void 0)})),To=B=null},z.__c=function(e,t){t.some(function(o){try{o.__h.some(Rt),o.__h=o.__h.filter(function(n){return!n.__||Io(n)})}catch(n){t.some(function(a){a.__h&&(a.__h=[])}),t=[],z.__e(n,o.__v)}}),fa&&fa(e,t)},z.unmount=function(e){ga&&ga(e);var t,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{Rt(n)}catch(a){t=a}}),o.__H=void 0,t&&z.__e(t,o.__v))};var ya=typeof requestAnimationFrame=="function";function pi(e){var t,o=function(){clearTimeout(n),ya&&cancelAnimationFrame(t),setTimeout(e)},n=setTimeout(o,35);ya&&(t=requestAnimationFrame(o))}function Rt(e){var t=B,o=e.__c;typeof o=="function"&&(e.__c=void 0,o()),B=t}function Io(e){var t=B;e.__c=e.__(),B=t}function jo(e,t){return!e||e.length!==t.length||t.some(function(o,n){return o!==e[n]})}function xa(e,t){return typeof t=="function"?t(e):t}var hi=0;function r(e,t,o,n,a,s){t||(t={});var i,l,p=t;if("ref"in p)for(l in p={},t)l=="ref"?i=t[l]:p[l]=t[l];var c={type:e,props:p,key:o,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--hi,__i:-1,__u:0,__source:a,__self:s};if(typeof e=="function"&&(i=e.defaultProps))for(l in i)p[l]===void 0&&(p[l]=i[l]);return A.vnode&&A.vnode(c),c}var Po=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"item",Dt=e=>{let t=[],o=0,n="";for(let a of e)a==="("&&o++,a===")"&&o--,a===","&&!o?(t.push(n.trim()),n=""):n+=a;return n.trim()&&t.push(n.trim()),t},We=/(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi,ui=e=>Dt(e).map(t=>{let o=t.match(We)?.[0]||"#000000",n=(t.replace(We,"").match(/-?[\d.]+(?=px|\s|$)/g)||[]).map(Number);return{x:n[0]||0,y:n[1]||0,blur:n[2]||0,spread:n[3]||0,colour:Nt(o),inset:/inset/.test(t)}}),Nt=e=>{let t=Y(e);if(!t)return e;let o=Math.round(t.a*255).toString(16).padStart(2,"0");return fe({...t,a:1}).slice(0,7)+(t.a<1?o:"")},mi={ease:[.25,.1,.25,1],linear:[0,0,1,1],"ease-in":[.42,0,1,1],"ease-out":[0,0,.58,1],"ease-in-out":[.42,0,.58,1]},Eo=e=>e.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number)||mi[e];function N(e){let t=[...e.colours.map(c=>({key:c.token,hex:c.hex,name:c.name,role:c.role,share:c.share})),..._t(e)?[{key:"on-primary",hex:_t(e),name:"On primary",role:"Text on main buttons",share:0}]:[]].map(c=>{let d=Y(c.hex);return{...c,rgb:Bn(d),hsl:zn(d)}}),o=[];for(let c of e.fonts)o.some(d=>d.key===vo(c))||o.push({key:vo(c),name:c.name,use:c.use,stack:Vn(c),licence:c.licence,weights:c.weights});let n=c=>o.find(d=>d.name===bo(e,c)?.name)?.key||o[0]?.key||"body",a=e.scale.map(c=>({key:c.name,px:L(c.size,1),weight:c.weight,line:c.line,spacing:c.spacing||0,font:n(c.font),use:bo(e,c.font)?.use||c.font})),s=e.buttons[0],i=e.inputs[0],l=[["content",e.layout.width],["section-space",e.layout.section],["gap",e.layout.gap],["card-pad",e.layout.pad],["button-height",s?.h],["button-pad",s?.padX],["field-height",i?.h]].filter(c=>c[1]>0).map(([c,d])=>({key:c,px:L(d,1)})),p=[];for(let c of e.looks){if(c.kind!=="gradient"||!/gradient\(/.test(c.css))continue;let d=c.css.match(/background-image:\s*([\s\S]*?);/)?.[1].replace(/\s*\n\s*/g," ");if(!d||p.some(m=>m.css===d)||p.length>7)continue;let u=Po(c.name),h=2;for(;p.some(m=>m.key===u);)u=`${Po(c.name)}-${h++}`;p.push({key:u,css:d,name:c.name})}return{colours:t,fonts:o,type:a,size:l,gradient:p,space:e.spacing.map(c=>({key:String(c),px:c})),radius:e.radii.map(c=>({key:c.name,px:c.px,css:Xn(c)})),border:(e.borders||[]).map(c=>({key:c.name,...c})),shadow:e.shadows.map(c=>({key:c.name,css:c.css,layers:ui(c.css)})),motion:e.motionTokens.map(c=>({key:c.name,ms:c.duration,easing:c.easing})),breakpoints:e.breakpoints||[]}}var $a=e=>{let t=N(e),o=n=>`${L(n/16,4)}rem`;return[["Colours",t.colours.map(n=>[`color-${n.key}`,n.hex,`${n.name}. ${n.rgb}, ${n.hsl}`])],["Gradients",t.gradient.map(n=>[`gradient-${n.key}`,n.css])],["Fonts",t.fonts.map(n=>[`font-${n.key}`,n.stack,n.licence==="licensed"?`stands in for ${n.name}`:""])],["Type scale",t.type.flatMap(n=>[[`text-${n.key}`,o(n.px),`${n.px}px`],[`leading-${n.key}`,n.line],...n.spacing?[[`tracking-${n.key}`,Pe(n.spacing)]]:[],[`weight-${n.key}`,n.weight]])],["Spacing",t.space.map(n=>[`space-${n.key}`,`${n.px}px`])],["Sizes",t.size.map(n=>[`size-${n.key}`,`${n.px}px`])],["Corners",t.radius.map(n=>[`radius-${n.key}`,n.css])],["Borders",t.border.map(n=>[`border-${n.key}`,`${n.px}px ${n.style} ${n.colour}`])],["Shadows",t.shadow.map(n=>[`shadow-${n.key}`,n.css])],["Motion",t.motion.flatMap(n=>[[`duration-${n.key}`,`${n.ms}ms`],[`ease-${n.key}`,n.easing]])]].filter(n=>n[1].length)},Se=e=>`${e.site}: ${e.url}`,Wt=e=>String(e).replace(/\*\//g,"* /"),ka=(e,t="")=>`${t}:root {
${$a(e).map(([o,n])=>`${t}  /* ${o} */
${n.map(([a,s,i])=>`${t}  --${a}: ${s};${i?` /* ${Wt(i)} */`:""}`).join(`
`)}`).join(`

`)}
${t}}
`,Ht=e=>`/* ${Wt(Se(e))} */
${ka(e)}`;function Fo(e){let t=[`// ${Se(e)}`],o=[],n=N(e);for(let[a,s]of $a(e))t.push("",`// ${a}`,...s.map(([i,l,p])=>`$${i}: ${l};${p?` // ${p}`:""}`));for(let[a,s,i]of[["colors",n.colours,"color"],["spacing",n.space,"space"],["radii",n.radius,"radius"],["shadows",n.shadow,"shadow"]])s.length&&o.push("",`$${a}: (`,...s.map(l=>`  "${l.key}": $${i}-${l.key},`),");");return t.push("","// Maps, for loops and lookups",...o.slice(1),"",'// Usage: @include text("body");',"@mixin text($name) {"),n.type.forEach((a,s)=>t.push(`  ${s?"} @else ":""}@if $name == "${a.key}" {`,`    font: $weight-${a.key} #{$text-${a.key}}/#{$leading-${a.key}} $font-${a.font};`,...a.spacing?[`    letter-spacing: $tracking-${a.key};`]:[])),t.push("  }","}",""),t.join(`
`).replace(/\} @else @if/g,"} @else if").replace(/^ {2}\} @else if/gm,"  } @else if")}function Ro(e){let t=N(e),o=a=>`${L(a/16,4)}rem`,n=['@import "tailwindcss";',"",`/* ${Wt(Se(e))} */`,"@theme {",...t.colours.map(a=>`  --color-${a.key}: ${a.hex};`),"",...t.fonts.map(a=>`  --font-${a.key}: ${a.stack};`),""];for(let a of t.type)n.push(`  --text-${a.key}: ${o(a.px)};`,`  --text-${a.key}--line-height: ${a.line};`,...a.spacing?[`  --text-${a.key}--letter-spacing: ${Pe(a.spacing)};`]:[],`  --text-${a.key}--font-weight: ${a.weight};`);return n.push("",`  --spacing: ${e.unit===5?"5px":"4px"};`,`  --container-page: ${e.layout.width}px;`,"",...t.radius.map(a=>`  --radius-${a.key}: ${a.css};`),"",...t.shadow.map(a=>`  --shadow-${a.key}: ${a.css};`),"",...t.gradient.map(a=>`  --background-image-${a.key}: ${a.css};`),"",...t.motion.map(a=>`  --ease-${a.key}: ${a.easing};`),"}",""),n.push(`/* Try: <button class="bg-primary ${qn(e,"on-primary")||_t(e)?"text-on-primary ":""}${e.radii.some(a=>a.name==="full"&&a.on==="buttons")?"rounded-full":"rounded-md"} px-6 py-3">\u2026</button> */`,""),n.join(`
`).replace(/\n{3,}/g,`

`)}function Lo(e){let t=N(e),o=s=>`${L(s/16,4)}rem`,n=(s,i)=>Object.fromEntries(s.map(l=>[l.key,i(l)])),a={colors:n(t.colours,s=>s.hex),fontFamily:n(t.fonts,s=>Dt(s.stack).map(i=>i.replace(/^'|'$/g,""))),fontSize:n(t.type,s=>[o(s.px),{lineHeight:String(s.line),letterSpacing:Pe(s.spacing),fontWeight:String(s.weight)}]),spacing:n(t.space.map(s=>({...s,key:`${s.key}px`})),s=>`${s.px}px`),maxWidth:{page:`${e.layout.width}px`},borderRadius:n(t.radius,s=>s.css),borderWidth:n(t.border,s=>`${s.px}px`),boxShadow:n(t.shadow,s=>s.css),backgroundImage:n(t.gradient,s=>s.css),transitionDuration:n(t.motion,s=>`${s.ms}ms`),transitionTimingFunction:n(t.motion,s=>s.easing)};for(let s of Object.keys(a))Object.keys(a[s]).length||delete a[s];return`// ${Se(e)}
/** @type {import('tailwindcss').Config} */
module.exports = ${Bt({content:["./index.html","./src/**/*.{js,jsx,ts,tsx}","./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],theme:{extend:a},plugins:[]})};
`}var Bt=(e,t="")=>{if(Array.isArray(e))return`[${e.map(o=>Bt(o,t)).join(", ")}]`;if(e&&typeof e=="object"){let o=Object.entries(e);return o.length?`{
${o.map(([n,a])=>`${t}  ${/^[a-z_$][\w$]*$/i.test(n)?n:JSON.stringify(n)}: ${Bt(a,`${t}  `)},`).join(`
`)}
${t}}`:"{}"}return JSON.stringify(e)},Ot=e=>{let t=Y(e)||{r:0,g:0,b:0,a:.1};return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>L(o/255,4)),...t.a<1&&{alpha:L(t.a,3)},hex:e.slice(0,7)}},le=e=>({value:e,unit:"px"}),nt=e=>JSON.stringify(e,null,2)+`
`;function Oo(e){let t=N(e),o={$description:`${e.site}, read from ${e.url}`},n=(a,s,i,l)=>{i.length&&(o[a]={$type:s,...Object.fromEntries(i.map(p=>[p.key,l(p)]))})};return n("color","color",t.colours,a=>({$value:Ot(a.hex),$description:`${a.name}. ${a.role}. ${a.rgb}, ${a.hsl}.`})),n("gradient","gradient",t.gradient.map(a=>({...a,stops:gi(a.css)})).filter(a=>a.stops.length>1),a=>({$value:a.stops.map(s=>({color:Ot(s.colour),position:s.at})),$description:`${a.name}. CSS: ${a.css}`})),n("font","fontFamily",t.fonts,a=>({$value:[a.use,"system-ui","sans-serif"],$description:a.licence==="licensed"?`Stands in for ${a.name}`:a.name})),n("typography","typography",t.type,a=>({$value:{fontFamily:`{font.${a.font}}`,fontSize:le(a.px),fontWeight:a.weight,lineHeight:a.line,letterSpacing:le(L(a.spacing*a.px,2))}})),n("space","dimension",t.space,a=>({$value:le(a.px)})),n("size","dimension",t.size,a=>({$value:le(a.px)})),n("radius","dimension",t.radius,a=>({$value:le(a.px)})),n("border","border",t.border,a=>({$value:{color:Ot(a.colour),width:le(a.px),style:a.style}})),n("shadow","shadow",t.shadow,a=>({$value:a.layers.map(s=>({color:fi(s.colour),offsetX:le(s.x),offsetY:le(s.y),blur:le(s.blur),spread:le(s.spread),...s.inset&&{inset:!0}}))})),n("duration","duration",t.motion,a=>({$value:{value:a.ms,unit:"ms"}})),n("easing","cubicBezier",t.motion.filter(a=>Eo(a.easing)),a=>({$value:Eo(a.easing)})),nt(o)}var fi=e=>{let t=Y(e);return{colorSpace:"srgb",components:[t.r,t.g,t.b].map(o=>L(o/255,4)),alpha:L(t.a,3),hex:e.slice(0,7)}};function gi(e){let t=e.match(/gradient\(([\s\S]*)\)/)?.[1];if(!t)return[];let o=Dt(t).map(n=>({colour:n.match(We)?.[0],at:n.replace(We,"").match(/([\d.]+)%/)?.[1]})).filter(n=>n.colour&&Y(n.colour));return o.map((n,a)=>({colour:Nt(n.colour),at:n.at!=null?L(n.at/100,3):L(a/Math.max(1,o.length-1),3)}))}var Bo=e=>nt({name:e.site,source:e.url,colors:N(e).colours.map(({key:t,name:o,role:n,hex:a,rgb:s,hsl:i,share:l})=>({token:t,name:o,role:n,hex:a,rgb:s,hsl:i,...l>=1&&{shareOfPage:`${L(l)}%`}}))});function zo(e){let t=N(e),o={},n=(s,i,l)=>{if(!i.length)return;let p=o;for(let c of s)p=p[c]??={};for(let c of i)p[c.key]=l(c)},a=s=>({$type:"dimension",$value:le(s)});return n(["color"],t.colours,s=>({$type:"color",$value:{...Ot(s.hex),alpha:1},$description:`${s.name}. ${s.role}.`})),n(["font","family"],t.fonts,s=>({$type:"fontFamily",$value:s.use})),n(["font","size"],t.type,s=>a(s.px)),n(["font","weight"],t.type,s=>({$type:"number",$value:s.weight})),n(["font","line-height"],t.type,s=>a(L(s.px*s.line,1))),n(["font","letter-spacing"],t.type,s=>a(L(s.px*s.spacing,2))),n(["space"],t.space,s=>a(s.px)),n(["size"],t.size,s=>a(s.px)),n(["radius"],t.radius,s=>a(s.px)),n(["border-width"],t.border,s=>a(s.px)),n(["duration"],t.motion,s=>({$type:"duration",$value:{value:L(s.ms/1e3,3),unit:"s"}})),nt(o)}function Do(e){let t=N(e),o={},n=(a,s,i,l,p)=>{i.length&&(o[a]=Object.fromEntries(i.map(c=>[c.key,{value:l(c),type:s,...p&&{description:p(c)}}])))};return n("color","color",t.colours,a=>a.hex,a=>`${a.name}. ${a.role}.`),n("gradient","color",t.gradient.filter(a=>/^linear-gradient/.test(a.css)&&Dt(a.css).length===1),a=>a.css.replace(We,Nt)),n("fontFamilies","fontFamilies",t.fonts,a=>a.use),n("fontSizes","fontSizes",t.type,a=>String(a.px)),n("fontWeights","fontWeights",t.type,a=>String(a.weight)),n("lineHeights","lineHeights",t.type,a=>`${L(a.line*100,1)}%`),n("letterSpacing","letterSpacing",t.type,a=>`${L(a.spacing*100,2)}%`),n("typography","typography",t.type,a=>({fontFamily:`{fontFamilies.${a.font}}`,fontWeight:`{fontWeights.${a.key}}`,fontSize:`{fontSizes.${a.key}}`,lineHeight:`{lineHeights.${a.key}}`,letterSpacing:`{letterSpacing.${a.key}}`})),n("spacing","spacing",t.space,a=>String(a.px)),n("sizing","sizing",t.size,a=>String(a.px)),n("borderRadius","borderRadius",t.radius,a=>String(a.px)),n("borderWidth","borderWidth",t.border,a=>String(a.px)),n("border","border",t.border,a=>({color:a.colour,width:String(a.px),style:a.style==="dashed"?"dashed":"solid"})),n("boxShadow","boxShadow",t.shadow,a=>a.layers.map(s=>({x:String(s.x),y:String(s.y),blur:String(s.blur),spread:String(s.spread),color:s.colour,type:s.inset?"innerShadow":"dropShadow"}))),nt(o)}function Ut(e){let t=N(e),o=f=>{let g=Y(f);if(!g)return f;if(g.a<.01)return"transparent";let b=g.a===1&&t.colours.find(y=>y.hex===fe(g));return b?`var(--color-${b.key})`:Nt(f)},n=f=>f?f.replace(We,o):"",a=f=>{let g=/%/.test(f)?9999:parseFloat(f)||0,b=t.radius.find(y=>g>200?y.px===9999:Math.abs(y.px-g)<.6);return b?`var(--radius-${b.key})`:`${g>200?9999:L(g,1)}px`},s=f=>{let g=t.shadow.find(b=>b.css===f);return g?`var(--shadow-${g.key})`:f},i=t.motion[0],l=i?`var(--duration-${i.key}) var(--ease-${i.key})`:"160ms ease",p=t.type.find(f=>f.key==="body")?.font||t.fonts[0]?.key||"body",c=f=>[`font: var(--weight-${f.key}) var(--text-${f.key})/var(--leading-${f.key}) var(--font-${f.font})`,...f.spacing?[`letter-spacing: var(--tracking-${f.key})`]:[]],d=[],u=t.colours.find(f=>f.key==="text")?"text":"primary";d.push(["Page","body",["margin: 0","background: var(--color-background)",`color: var(--color-${u})`,...t.type.find(f=>f.key==="body")?c(t.type.find(f=>f.key==="body")):[]]]),d.push(["",".container",["width: min(100% - 40px, var(--size-content))","margin-inline: auto"]]),e.layout.section&&d.push(["",".section",["padding-block: clamp(48px, 8vw, var(--size-section-space))"]]);for(let f of t.type)f.key!=="body"&&d.push([d.some(g=>g[0]==="Text styles")?"":"Text styles",`.${f.key}`,["margin: 0",...c(f),...f.px>=40?[`font-size: clamp(${L(Math.max(32,f.px*.55)/16,3)}rem, ${L(f.px/1280*100,1)}vw, var(--text-${f.key}))`]:[]]]);let h=new Set;e.buttons.slice(0,4).forEach((f,g)=>{let b=g?Po(f.name).replace(/-?button-?/,"")||"alt":"";for(;b&&h.has(b);)b+="-2";h.add(b);let y=g?`.btn-${b}`:".btn";d.push([g?"":"Buttons",y,[...g?[]:["display: inline-flex","align-items: center","justify-content: center","gap: 8px","cursor: pointer","text-decoration: none",`transition: background-color ${l}, color ${l}, border-color ${l}, transform ${l}, opacity ${l}`],`min-height: ${f.h}px`,`padding: ${f.padY}px ${f.padX}px`,`border: ${n(f.border)||"0"}`,`border-radius: ${a(f.radius)}`,`background: ${f.image&&f.image!=="none"?f.image:o(f.bg)}`,`color: ${o(f.fg)}`,`font: ${f.weight} ${L(f.size,1)}px/1.2 var(--font-${p})`,...f.shadow&&f.shadow!=="none"?[`box-shadow: ${s(f.shadow)}`]:[]],g?`btn btn-${b}`:"btn",f.text||f.name])}),e.buttons.length&&d.push(["",".btn:hover",["opacity: .88"]],["",".btn:focus-visible",["outline: 2px solid currentColor","outline-offset: 3px"]]);let m=e.cards[0];m&&d.push(["Card",".card",[`background: ${o(m.bg)}`,`border: ${n(m.border)||"0"}`,`border-radius: ${a(m.radius)}`,`padding: ${m.pad||24}px`,...m.shadow!=="none"?[`box-shadow: ${s(m.shadow)}`]:[]]]);let w=e.inputs[0];return w&&d.push(["Text field",".field",["width: 100%","box-sizing: border-box",`min-height: ${w.h}px`,`padding: 0 ${w.padX||12}px`,`background: ${o(w.bg)}`,`color: ${o(w.fg)}`,`border: ${n(w.border)||"0"}`,`border-radius: ${a(w.radius)}`,`font: 400 ${L(w.size||16,1)}px/1.4 var(--font-${p})`]],["",".field:focus-visible",["outline: 2px solid var(--color-primary)","outline-offset: 2px"]]),d}var _a=(e,t=o=>o)=>e.map(([o,n,a])=>`${o?`/* ${o} */
`:""}${t(n)} {
${a.map(s=>`  ${s};`).join(`
`)}
}`).join(`

`)+`
`,No=e=>`/* ${Wt(Se(e))}
   Needs variables.css on the same page. */

${_a(Ut(e))}`,Ae=e=>`${Ht(e)}
${_a(Ut(e))}`,q=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ao=e=>{let t=N(e).fonts.filter(o=>o.licence!=="system");return t.length?`https://fonts.googleapis.com/css2?${[...new Map(t.map(o=>[o.use,o])).values()].map(o=>`family=${o.use.replace(/ /g,"+")}`).join("&")}&display=swap`:""},zt=(e,t="")=>{let o=Ao(e);return o?`<link rel="stylesheet" href="${q(o)}"${t}>
`:""},Sa=(e,t,o="class")=>Ut(e).filter(n=>n[3]).map(n=>`${t}<button type="button" ${o}="${n[3]}">${q(wi(n[3]))}</button>`).join(`
`),wi=e=>e==="btn"?"Main action":"Second action",Ma=e=>e.scale.find(t=>t.name!=="body"&&t.size>20)?.name||"body";function Wo(e){let t=N(e),o=(s,i)=>i?`<section>
<h2>${s}</h2>
${i}
</section>
`:"",n=(s,i)=>i.length?`<div class="${s}">
${i.join(`
`)}
</div>`:"",a=(s,i)=>i.length?`<table><thead><tr>${s.map(l=>`<th>${l}</th>`).join("")}</tr></thead><tbody>
${i.map(l=>`<tr>${l.map(p=>`<td>${p}</td>`).join("")}</tr>`).join(`
`)}
</tbody></table>`:"";return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${q(e.site)} style guide</title>
${zt(e)}<style>
${Ae(e).replace(/<\/style/gi,"<\\/style")}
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
.g-stage { background: var(--color-background); color: var(--color-${t.colours.some(s=>s.key==="text")?"text":"primary"}); border: 1px solid #e3e3e3; border-radius: 8px; padding: 32px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; overflow: hidden; }
</style>
</head>
<body class="guide">
<header>
<h1>${q(e.site)}</h1>
<p>${q(e.summary)}</p>
<small>Read from <a href="${q(e.url)}">${q(e.url)}</a></small>
</header>
${o("Colours",n("g-colours",t.colours.map(s=>`<div><i style="background:${s.hex}"></i><b>${q(s.name)}</b><small>${q(s.role)}</small><small>${s.hex}</small><small>${s.rgb}</small><small>${s.hsl}</small><small>--color-${s.key}</small></div>`)))}${o("Gradients",n("g-colours",t.gradient.map(s=>`<div><i style="background:${q(s.css)}"></i><b>${q(s.name)}</b><small>--gradient-${s.key}</small></div>`)))}${o("Type",`${n("g-stage",t.type.map(s=>`<div style="flex:1 0 100%;font:${s.weight} ${Math.min(s.px,72)}px/${s.line} var(--font-${s.font});letter-spacing:${Pe(s.spacing)}">${q(s.key)}</div>`))}
${a(["Name","Font","Size","Weight","Line height","Letter spacing"],t.type.map(s=>[s.key,q(s.use),`${s.px}px`,s.weight,s.line,Pe(s.spacing)]))}`)}${o("Spacing and sizes",`${n("g-shapes",t.space.map(s=>`<div><i style="width:${s.px}px;height:${s.px}px"></i><small>${s.px}</small></div>`))}
${a(["Size","Value"],t.size.map(s=>[s.key,`${s.px}px`]))}`)}${o("Corners",n("g-shapes",t.radius.map(s=>`<div><i style="width:88px;height:64px;border-radius:${s.css}"></i><small>${s.key}, ${s.px===9999?"round":s.css}</small></div>`)))}${o("Borders",a(["Name","Value"],t.border.map(s=>[s.key,`${s.px}px ${s.style} ${s.colour}`])))}${o("Shadows",n("g-shapes",t.shadow.map(s=>`<div><i style="width:120px;height:72px;background:#fff;border-radius:8px;box-shadow:${q(s.css)}"></i><small>${s.key}</small></div>`)))}${o("Components",`<div class="g-stage">
${Sa(e,"")}
${e.cards[0]?`<div class="card">Card</div>
`:""}${e.inputs[0]?`<input class="field" placeholder="Text field" aria-label="Text field" style="max-width:280px">
`:""}</div>`)}${o("Motion",a(["Name","Time","Curve"],t.motion.map(s=>[s.key,`${s.ms}ms`,`<code>${q(s.easing)}</code>`])))}${o("Rules",`<ul>
${[...e.rules.yes,...e.rules.no].map(s=>`<li>${q(s)}</li>`).join(`
`)}
</ul>`)}</body>
</html>
`}var Ca=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),Ta=e=>{let t=N(e),o=(n,a)=>Object.fromEntries(n.map(s=>[s.key,a(s)]));return Bt({color:o(t.colours,n=>n.hex),font:o(t.fonts,n=>n.stack),text:o(t.type,n=>({fontFamily:t.fonts.find(a=>a.key===n.font)?.stack,fontSize:`${n.px}px`,fontWeight:n.weight,lineHeight:n.line,letterSpacing:Pe(n.spacing)})),space:o(t.space,n=>n.px),radius:o(t.radius,n=>n.px),shadow:o(t.shadow,n=>n.css),motion:o(t.motion,n=>({duration:n.ms,easing:n.easing}))})},yi=e=>Ut(e).filter(t=>t[3]).map(t=>t[3].split("btn-")[1]).filter(Boolean),Ho=e=>`// ${Se(e)}
export const tokens = ${Ta(e)};

const css = \`
${Ca(Ae(e))}\`;

// Put <Theme> once, around your app.
export function Theme({ children }) {
  return (
    <>
${Ao(e)?`      <link rel="stylesheet" href="${Ao(e)}" />
`:""}      <style>{css}</style>
      {children}
    </>
  );
}

${e.buttons.length?`// kind: ${["main",...yi(e)].map(t=>`"${t}"`).join(", ")}
export function Button({ kind = "main", className = "", ...props }) {
  return <button type="button" className={\`btn \${kind === "main" ? "" : \`btn-\${kind}\`} \${className}\`} {...props} />;
}

`:""}${e.cards.length?`export function Card({ className = "", ...props }) {
  return <div className={\`card \${className}\`} {...props} />;
}

`:""}${e.inputs.length?`export function Field({ className = "", ...props }) {
  return <input className={\`field \${className}\`} {...props} />;
}

`:""}// name: ${N(e).type.map(t=>`"${t.key}"`).join(", ")}
export function Text({ as: Tag = "p", name = "body", className = "", ...props }) {
  return <Tag className={\`\${name} \${className}\`} {...props} />;
}
`,vi=e=>({list:[...new Map(N(e).fonts.filter(o=>o.licence!=="system").map(o=>[o.use,o])).values()],id:o=>o.replace(/ /g,"_"),v:o=>`font${o.key.replace(/^./,n=>n.toUpperCase())}`});function bi(e){let t=vi(e),o=N(e),n=Ae(e);for(let s of o.fonts){let i=t.list.find(l=>l.use===s.use);i&&(n=n.replace(new RegExp(`(--font-${s.key}: )'[^']+'`),`$1var(--next-${i.key})`))}let a=s=>[...new Set(s.weights.map(i=>Math.min(900,Math.max(100,Math.round(i/100)*100))))].map(i=>`"${i}"`).join(", ");return[{name:"app/globals.css",text:n},...t.list.length?[{name:"app/fonts.js",text:`import { ${t.list.map(s=>t.id(s.use)).join(", ")} } from "next/font/google";

${t.list.map(s=>`export const ${t.v(s)} = ${t.id(s.use)}({ subsets: ["latin"], weight: [${a(s)}], variable: "--next-${s.key}" });`).join(`
`)}
`}]:[],{name:"app/layout.jsx",text:`import "./globals.css";
${t.list.length?`import { ${t.list.map(t.v).join(", ")} } from "./fonts";
`:""}
export const metadata = { title: "Your site" };

export default function RootLayout({ children }) {
  return (
    <html lang="en"${t.list.length?` className={\`${t.list.map(s=>`\${${t.v(s)}.variable}`).join(" ")}\`}`:""}>
      <body>{children}</body>
    </html>
  );
}
`},{name:"app/page.jsx",text:`export default function Page() {
  return (
    <main className="container section">
      <h1 className="${Ma(e)}">Your headline</h1>
      <p>One sentence about what you do.</p>
${e.buttons.length?`      <button type="button" className="btn">Main action</button>
`:""}    </main>
  );
}
`}]}function xi(e){let t=N(e).motion.at(-1);return[{name:"index.html",text:`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your site</title>
${zt(e)}<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="container section">
  <h1 class="${Ma(e)}" data-reveal>Your headline</h1>
  <p data-reveal>One sentence about what you do.</p>
${e.buttons.length?`  <p data-reveal>
${Sa(e,"    ")}
  </p>
`:""}${e.cards.length?`  <div class="card" data-reveal>A card</div>
`:""}</main>
<script src="script.js" defer><\/script>
</body>
</html>
`},{name:"style.css",text:Ae(e)},{name:"script.js",text:`// Fades in every element marked data-reveal, once, when it enters the screen.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.style.opacity = "";
    target.animate(
      [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
      { duration: ${t?.ms||500}, easing: ${JSON.stringify(t&&Eo(t.easing)?t.easing:"ease-out")} }
    );
  }), { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => { el.style.opacity = 0; seen.observe(el); });
}
`}]}function $i(e){return`import { useEffect } from "react"

// ${Se(e)}
export const tokens = ${Ta(e)}

const css = \`
${Ca(ka(e))}\`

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
`}function ki(e){let t=N(e),o=n=>n.replace(/-/g," ").replace(/^./,a=>a.toUpperCase());return nt({$schema:"https://schemas.wp.org/trunk/theme.json",version:3,settings:{color:{palette:t.colours.map(n=>({slug:n.key,name:n.name,color:n.hex})),...t.gradient.length&&{gradients:t.gradient.map(n=>({slug:n.key,name:n.name,gradient:n.css}))}},layout:{contentSize:`${Math.min(e.layout.width,760)}px`,wideSize:`${e.layout.width}px`},typography:{fluid:!0,fontFamilies:t.fonts.map(n=>({slug:n.key,name:n.use,fontFamily:n.stack})),fontSizes:t.type.map(n=>({slug:n.key,name:o(n.key),size:`${L(n.px/16,4)}rem`}))},spacing:{spacingSizes:t.space.map(n=>({slug:n.key,name:`${n.px}px`,size:`${n.px}px`}))},...t.shadow.length&&{shadow:{presets:t.shadow.map(n=>({slug:n.key,name:o(n.key),shadow:n.css}))}},custom:{radius:Object.fromEntries(t.radius.map(n=>[n.key,n.css]))}},styles:{color:{background:"var(--wp--preset--color--background)",text:`var(--wp--preset--color--${t.colours.some(n=>n.key==="text")?"text":"primary"})`},typography:{fontFamily:`var(--wp--preset--font-family--${t.type.find(n=>n.key==="body")?.font||t.fonts[0]?.key})`,...t.type.some(n=>n.key==="body")&&{fontSize:"var(--wp--preset--font-size--body)",lineHeight:String(t.type.find(n=>n.key==="body").line)}}}})}var G=(e,t)=>(o,n)=>[{name:e,text:t(o,n)}],Ia=[["read","Read and share"],["code","Code"],["design","Figma"],["build","Site builders"]],He=[{group:"read",id:"design",label:"DESIGN.md",files:G("DESIGN.md",St),steps:["Put it in the root of your project.","Tell Claude, Cursor or any AI builder to follow DESIGN.md."]},{group:"read",id:"prompt",label:"AI prompt",files:G("style-prompt.txt",Yn),steps:["Paste it into your AI tool and describe your page on the last line."]},{group:"read",id:"guide",label:"Style guide",files:G("style-guide.html",Wo),steps:["Open the file in any browser. Print it to PDF to share it."]},{group:"read",id:"palette",label:"Palette",files:G("palette.json",Bo),steps:["Every colour with its name, role, HEX, RGB and HSL value."]},{group:"code",id:"css",label:"CSS variables",files:G("variables.css",Ht),steps:["Load it before your own CSS. Use a value like this: color: var(--color-primary)."]},{group:"code",id:"scss",label:"SCSS",files:G("_variables.scss",Fo),steps:['Put it with your Sass files and add: @use "variables" as *;','Set text with @include text("body");']},{group:"code",id:"components",label:"Components",files:G("components.css",No),steps:["Load variables.css first, then this file.","Use the classes: btn, card, field, container and one class per text style."]},{group:"code",id:"tailwind",label:"Tailwind v4",files:G("theme.css",Ro),steps:["Use it as your main CSS file. The classes follow: bg-primary, text-display, rounded-md."]},{group:"code",id:"tailwind3",label:"Tailwind v3",files:G("tailwind.config.js",Lo),steps:["Replace the config in your project root, or copy the extend part into yours."]},{group:"code",id:"json",label:"JSON tokens",files:G("design-tokens.json",Oo),steps:["The W3C design token format. Style Dictionary and most token tools read it."]},{group:"code",id:"react",label:"React",files:G("theme.jsx",Ho),steps:["Save it in your project and wrap your app in <Theme>.",'Then use <Button>, <Card>, <Field> and <Text name="display">.']},{group:"code",id:"next",label:"Next.js",files:bi,steps:["Unzip it into your project. It fills app/globals.css, app/fonts.js, app/layout.jsx and app/page.jsx.","If you already have a layout, copy only the two import lines and the className."],notes:["If Next.js says a font has no such weight, delete that weight in app/fonts.js."]},{group:"code",id:"html",label:"HTML, CSS, JS",files:xi,steps:["Unzip and open index.html. It is a small starter page in this style."]},{group:"design",id:"figma",label:"Figma variables",files:G("figma-variables.json",zo),steps:["In Figma, open the Variables view and create a new collection.","Drag this file in. Colours, sizes, font names, weights, spacing and corners become variables. No plugin needed.","To update it later, right-click the mode and choose Import mode."],notes:["Figma cannot import text styles, shadows or gradients this way. Use the Tokens Studio file for those."]},{group:"design",id:"studio",label:"Tokens Studio",files:G("tokens-studio.json",Do),steps:["Install the free plugin Tokens Studio for Figma and open it.","Select a token set, switch to the JSON view at the top right, paste this and save at the bottom.","Choose Export to Figma in the plugin to turn the tokens into variables, text styles and effect styles."],notes:["This uses the plugin\u2019s default \u201Clegacy\u201D token format. If yours is set to W3C DTCG, switch it under Settings first."]},{group:"build",id:"webflow",label:"Webflow",files:e=>[{name:"webflow-head-code.html",text:`${zt(e)}<style>
${Ae(e)}</style>
`}],steps:["Open Site settings, then Custom code, and paste this into the Head code box. Save and publish.","In the Designer, give elements the classes btn, card, field, container or a text style name such as display.","To get native Webflow variables, create them in the Variables panel, or paste variables.css into the third-party app Variable Importer."],notes:["Webflow has no built-in file import for variables. Custom code needs a paid Site plan or Workspace and shows on the published site, not on the canvas."]},{group:"build",id:"framer",label:"Framer",files:G("StyleTokens.tsx",$i),steps:["Open Assets, then Code, create a new component and replace its content with this file.","Drop StyleTokens once on each page, or in a layout template. Your code can now use var(--color-primary).","For the visual editor, add the colours and text styles by hand under Assets, Styles. The values are in style-guide.html."],notes:["Framer has no file import for colour or text styles, so the last step is manual."]},{group:"build",id:"wordpress",label:"WordPress",files:G("theme.json",ki),steps:["For a block theme: put this in the root folder of your child theme. The colours, fonts and sizes appear in the Site Editor.","For a classic theme: open Appearance, Customize, Additional CSS and paste the CSS variables format instead."],notes:["Needs WordPress 6.6 or newer. If your theme already has a theme.json, merge the settings part."]},{group:"build",id:"shopify",label:"Shopify",files:e=>[{name:"design-tokens.liquid",text:`{% comment %} ${Se(e).replace(/%\}/g,"")} {% endcomment %}
${zt(e)}<style>
${Ae(e)}</style>
`}],steps:["Duplicate the theme. Choose Edit code and add this as snippets/design-tokens.liquid.",'In layout/theme.liquid, add {% render "design-tokens" %} just before </head>.',"Use the classes and variables in your sections."]},{group:"build",id:"wix",label:"Wix",files:G("global.css",Ae),steps:["In Wix Studio, turn on code, open global.css and paste this in.","Give elements a custom class such as btn or card in the Inspector.","In the classic Wix editor, custom CSS is not available. Open Site Design and type in the HEX values from the palette."]}].map(e=>({notes:[],...e})),ja=(e,t,o)=>He.find(n=>n.id===t).files(e,o);function Uo(e,t){if(typeof t!="string")return t?.size===0||t?.byteLength===0?`${e} is empty.`:"";if(!t.trim())return`${e} is empty.`;if(/\.json$/.test(e)){try{JSON.parse(t)}catch{return`${e} is not valid JSON.`}return""}if(/\.(css|scss)$/.test(e)){let o=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)/g,"");if(o.split("{").length!==o.split("}").length)return`${e} has a missing bracket.`;if(/:\s*(undefined|NaN|null|\[object)/.test(o))return`${e} has a value that could not be read.`}return""}var _i=Uint32Array.from({length:256},(e,t)=>{for(let o=0;o<8;o++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0}),Si=e=>{let t=-1;for(let o=0;o<e.length;o++)t=_i[(t^e[o])&255]^t>>>8;return~t>>>0},Mi=async e=>typeof e=="string"?new TextEncoder().encode(e):e instanceof Uint8Array?e:new Uint8Array(await e.arrayBuffer());async function Ci(e){let t=new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}async function Pa(e,t=new Date){let o=[],n=[],a=new Set,s=0,i=0,l=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,p=t.getFullYear()-1980<<9|t.getMonth()+1<<5|t.getDate();for(let d of e){let u=d.name.replace(/^\/+/,"").replace(/\.\.(\/|$)/g,""),h=2,[,m,w]=u.match(/^(.*?)(\.[^./]*)?$/);for(;a.has(u.toLowerCase());)u=`${m}-${h++}${w||""}`;a.add(u.toLowerCase());let f=new TextEncoder().encode(u),g=await Mi(d.text),b=/\.(png|jpe?g|webp|gif|woff2?|zip|mp4)$/i.test(u)?g:await Ci(g),y=b.length<g.length,x=y?b:g,$=new DataView(new ArrayBuffer(26));[[0,20],[2,2048],[4,y?8:0],[6,l],[8,p],[22,f.length],[24,0]].forEach(([F,S])=>$.setUint16(F,S,!0)),[[10,Si(g)],[14,x.length],[18,g.length]].forEach(([F,S])=>$.setUint32(F,S,!0));let k=(F,S)=>{let M=new DataView(new ArrayBuffer(4+S));return M.setUint32(0,F,!0),M},v=k(67324752,0),j=k(33639248,2),T=new DataView(new ArrayBuffer(14));j.setUint16(4,20,!0),T.setUint32(10,s,!0),o.push(v,$,f,x),n.push(j,$,T,f),s+=30+f.length+x.length,i+=46+f.length}let c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,a.size,!0),c.setUint16(10,a.size,!0),c.setUint32(12,i,!0),c.setUint32(16,s,!0),new Blob([...o,...n,c],{type:"application/zip"})}var Ea=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Aa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Fa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ra=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var La=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Oa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ba=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var za=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Da=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Na=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Wa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ha=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ua=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ga=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var qa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Va=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Xa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ya=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ja=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ka=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Za=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Qa=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var es=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ts=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var os=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ns=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var as=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ss=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var rs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var is=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ls=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var cs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ds=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ps=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var hs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var us=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ms=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var fs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var gs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ws=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ys=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var vs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var bs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var xs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var $s=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var ks=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var _s=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ss=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ms=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Cs=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var _l={back:Ea,bookmark:Aa,check:Fa,chevron:Ra,record:La,copy:Oa,help:Ba,download:za,external:Da,folderPlus:Na,folder:Wa,library:Ha,locate:Ua,monitor:Ga,pencil:qa,play:Va,rotate:Xa,search:Ya,phone:Ja,trash:Ka,upload:Za,x:Qa,pause:es,repeat:ts,undo:os,select:ns,section:as,page:ss,camera:rs,spot:is,archive:ls,up:cs,down:ds,container:ps,globe:hs,palette:us,component:ms,motion:fs,film:gs,layers:ws,stop:ys,info:vs,mouse:bs,scroll:xs,eye:$s,loader:ks,type:_s,sparkles:Ss,code:Ms,arrowRight:Cs},Sl=Object.fromEntries(Object.entries(_l).map(([e,t])=>[e,t.slice(t.indexOf("<svg")).replace(/class="[^"]*"/,"")])),W=({name:e,size:t=16})=>r("span",{class:"icon",style:{"--size":`${t}px`},"aria-hidden":"true",dangerouslySetInnerHTML:{__html:Sl[e]}}),P=({icon:e,primary:t,quiet:o,small:n,children:a,class:s="",...i})=>r("button",{type:"button",class:`btn${t?" btn-main":""}${o?" btn-quiet":""}${n?" btn-small":""} ${s}`,...i,children:[e&&r(W,{name:e,size:n?14:16}),a&&r("span",{children:a})]}),Eh=({icon:e,label:t,...o})=>r("button",{type:"button",class:"btn-icon","aria-label":t,"data-tip":t,...o,children:r(W,{name:e})});function U({items:e,value:t,onChange:o,label:n,wrap:a}){let s=H(null);return r("div",{class:a?"chips":"tabs",role:"tablist","aria-label":n,ref:s,onKeyDown:l=>{let p={ArrowRight:1,ArrowLeft:-1}[l.key];if(!p)return;l.preventDefault();let c=e.findIndex(u=>u[0]===t),d=e[(c+p+e.length)%e.length];o(d[0]),requestAnimationFrame(()=>s.current?.querySelector("[aria-selected=true]")?.focus())},children:e.map(([l,p,c])=>r("button",{type:"button",role:"tab","aria-selected":l===t,tabIndex:l===t?0:-1,onClick:()=>o(l),children:[p,c>0&&r("em",{children:c})]},l))})}var I=({title:e,aside:t,children:o,flush:n})=>r("section",{class:"tray",children:[r("header",{children:[r("h2",{children:e}),t&&r("div",{class:"aside",children:t})]}),r("div",{class:`well${n?" well-flush":""}`,children:o})]});async function Ml(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.append(t),t.select();let o=document.execCommand("copy");return t.remove(),o}}function pe({text:e,children:t="Copy",primary:o,small:n,onCopied:a,...s}){let[i,l]=C(!1),p=H();return R(()=>()=>clearTimeout(p.current),[]),r(P,{icon:i?"check":"copy",primary:o,small:n,...s,onClick:async()=>{let c=typeof e=="function"?await e():e;c&&await Ml(c)&&(l(!0),a?.(),clearTimeout(p.current),p.current=setTimeout(()=>l(!1),1400))},children:i?"Copied":t})}var at=(e,t)=>dispatchEvent(new CustomEvent("whatsit-toast",{detail:{text:e,undo:t}}));function Ah(){let[e,t]=C(null),o=H();return R(()=>{let n=a=>{t(a.detail),clearTimeout(o.current),o.current=setTimeout(()=>t(null),a.detail.undo?8e3:3400)};return addEventListener("whatsit-toast",n),()=>removeEventListener("whatsit-toast",n)},[]),r("div",{role:"status","aria-live":"polite",children:e&&r("div",{class:"toast",children:[r("span",{children:e.text}),e.undo&&r("button",{type:"button",onClick:()=>{e.undo(),t(null)},children:"Undo"})]},e.text)})}var Cl={json:"application/json",html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml",md:"text/markdown",zip:"application/zip",png:"image/png",webp:"image/webp"};function V(e,t,{quiet:o}={}){let n=Uo(e,t);if(n)return at(`${n} Nothing was downloaded.`),!1;let a=URL.createObjectURL(t instanceof Blob?t:new Blob([t],{type:Cl[e.split(".").pop()]||"text/plain"})),s=document.createElement("a");return s.href=a,s.download=e.split("/").pop(),s.hidden=!0,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),12e4),o||at(`${s.download} sent to your downloads.`),!0}async function ye(e,t){let o=t.map(n=>Uo(n.name,n.text)).find(Boolean);return o?(at(`${o} Nothing was downloaded.`),!1):V(`${e}.zip`,await Pa(t))}var Fe=({text:e,max:t=320})=>r("pre",{class:"code",tabIndex:0,style:{maxHeight:`${t}px`},children:r("code",{children:e.length>6e4?`${e.slice(0,6e4)}

\u2026 ${(e.length-6e4).toLocaleString("en-US")} more characters. Copy or download to get all of it.`:e})}),Ue=({colour:e,size:t=28})=>r("span",{class:"swatch",style:{"--c":e,width:`${t}px`,height:`${t}px`}}),te=({children:e,tone:t})=>r("p",{class:`note${t?` note-${t}`:""}`,children:e}),Fh=e=>{try{return new URL(e).host.replace(/^www\./,"")}catch{return""}},Rh=(e,t=32)=>{let o=new URL(chrome.runtime.getURL("/_favicon/"));return o.searchParams.set("pageUrl",e),o.searchParams.set("size",t),o.href},Lh=e=>{let t=(Date.now()-e)/864e5;return t<1&&new Date(e).getDate()===new Date().getDate()?"Today":t<2?"Yesterday":new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",...t>300&&{year:"numeric"}})};var Tl=/^(fade-in|fade-up|fade-down|slide-in-left|slide-in-right|slide-up|slide-down|scale-in|scale-down-in|pop-in|blur-in|flip-in|rotate-in)$/,Ts={"fade-in":"Fade in","fade-up":"Fade in","fade-down":"Fade in","blur-in":"Fade in","fade-out":"Fade out","slide-out":"Fade out","slide-in-left":"Slide in","slide-in-right":"Slide in","slide-up":"Slide in","slide-down":"Slide in",shift:"State change","fade-through":"Fade in","scale-in":"Scale in","scale-down-in":"Scale in","pop-in":"Spring motion","flip-in":"3D motion","rotate-in":"Rotation","clip-reveal":"Mask reveal",stagger:"Stagger","text-split":"Split text","text-mask":"Text reveal","text-fill":"Text reveal",typewriter:"Text reveal","webgl-scene":"3D motion","canvas-scene":"Canvas motion","video-loop":"Video",marquee:"Marquee","line-draw":"SVG animation",lottie:"SVG animation",parallax:"Parallax","scroll-scrub":"Scroll-linked motion","scroll-scale":"Scroll-linked motion","progress-bar":"Scroll-linked motion","smooth-scroll":"Smooth scroll",pin:"Sticky scroll","horizontal-scroll":"Horizontal scroll","hover-tilt":"3D tilt",magnetic:"Magnetic cursor","custom-cursor":"Custom cursor","page-transition":"Page transition",loading:"Loading animation",shimmer:"Loading animation","count-up":"Counter",press:"Micro-interaction",transition:"State change",resize:"State change","colour-shift":"State change"};function ue(e){let t=[],o=n=>n&&!t.includes(n)&&t.push(n);return e.trigger==="view"&&(Tl.test(e.id)||/^(clip-reveal|stagger)$/.test(e.id))&&o("Scroll reveal"),Ts[e.id]?o(Ts[e.id]):/^hover-/.test(e.id)?o(e.w>150&&e.h>90?"Card hover":"Micro-interaction"):e.trigger==="loop"?o("Infinite loop"):e.trigger==="scroll"&&o("Scroll-linked motion"),e.trigger==="loop"&&e.id!=="marquee"&&o("Infinite loop"),(e.stagger>8||e.id==="text-split")&&o("Stagger"),mo(e)&&o("Spring motion"),e.onSvg&&o("SVG animation"),t.length||o("Custom motion"),t}var Is={"CSS animation":["high","Read from the site","The values come from the CSS of the site."],"Hover rule":["high","Read from the site","The values come from the hover styles of the site."],"CSS transition":["high","Read from the site","The values come from the CSS of the site."],GSAP:["high","Read from the site","The values come from the GSAP animation running on the page."],Framer:["high","Read from the site","The values come from the Framer settings inside the page."],"Web Animations":["high","Read from the site","The values come from an animation the page was running."],Recorded:["medium","Measured","The values were measured while it played. Distances are exact. Time and speed curve are the closest fit."],"AOS library":["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that library."],Elementor:["medium","Reconstructed","The page names the preset. The distance and time are the defaults of that builder."],"Scroll library":["low","Reconstructed","The page gives a speed. How far it travels is an estimate."],JavaScript:["low","Partly inferred","The start state is read from the page. The time and speed curve sit inside JavaScript, so they are a sensible guess."],Scene:["high","Filmed from the page","The film shows what the page really draws. The code behind a drawn scene cannot be read, so the code below is a starting point in the same colours."],Video:["high","Filmed from the page","This is a video file on the page, so there is no animation code behind it."],Reference:["none","Standard version","This is the usual way to build it. It was not taken from a website."]};function me(e){if(!e.frames?.length&&!e.scene&&e.source!=="Reference")return{level:"medium",label:"Reconstructed",text:"The page clearly uses this effect. The code is a standard way to build it, not the code of the site."};let[t,o,n]=Is[e.source]||Is.JavaScript,a=e.sure==="guess"||e.sure==="likely";return{level:t,label:o,text:a&&t!=="none"?`${n} The name is the closest match, not a certain one.`:n}}var As={high:"High",medium:"Medium",low:"Low",none:"Reference"},Go=e=>e[0].toUpperCase()+e.slice(1),Gt=e=>Math.round(e*10)/10,Il={all:"Everywhere in the picture",edges:"Mostly along the edges",centre:"Mostly in the middle",left:"Mostly on the left",right:"Mostly on the right",top:"Mostly at the top",bottom:"Mostly at the bottom",none:"Nothing moved while it was filmed",scroll:"It stands still until the page scrolls, then it changes with the scroll"},Vo=e=>{let t=e.scene;return[["Drawn by",t.engine||(e.id==="video-loop"?"A video file":"JavaScript on a canvas")],["Size on screen",`${t.w} \xD7 ${t.h}px`],["Layer",t.behind?"Behind the content":t.over?"On top of the content":"Part of the content"],["Stays put while you scroll",t.fixed?"Yes":"No"],...t.length?[["One round",`${Math.round(t.length*10)/10}s, then again`]]:[],...t.moves?[["What moves",Il[t.moves]]]:[]]};function rt(e){if(e.scene)return Vo(e);let t=ge(e),o=Q(e.frames?.[0]||{}),n=Q(e.frames?.at(-1)||{}),a=[],s=(c,d)=>d&&a.push([c,d]),i=e.iterations===-1||e.iterations===1/0;s("Starts",e.trigger==="press"?"When you press it":e.trigger==="pointer"?"When the cursor is near":t.when),s(e.guessTiming?"Duration, estimated":"Duration",t.duration),t.duration&&s("Delay",t.delay||"None"),s("Between items",t.stagger),s("Easing",t.easing&&(t.feels?Go(t.feels):t.easing));let l=[Math.abs(o.x-n.x)>.1&&`${Gt(o.x)}${o.unitX} to ${Gt(n.x)}${n.unitX} sideways`,Math.abs(o.y-n.y)>.1&&`${Gt(o.y)}${o.unit} to ${Gt(n.y)}${n.unit} up or down`].filter(Boolean).join(", ");s("Position",l&&Go(l));let p=t.changes.filter(([c])=>!/position|^opacity$/.test(c));e.frames?.length&&s("Opacity",(t.changes.find(([c])=>c==="opacity")||[]).slice(1).join(" to ")||"Does not change");for(let[c,d,u]of p.slice(0,6))s(Go(c),`${d} to ${u}`);return s("Scroll",{scroll:e.pinned?"Stays pinned while you scroll past":"Follows the scrollbar, forward and back",view:"Plays once when it enters the screen"}[e.trigger]||"Not linked to scrolling"),s("Interaction",{hover:"Plays when you point at it and reverses when you leave",press:"Plays while the button is held down",pointer:"Follows the cursor",state:"Plays when its state changes, for example after a click"}[e.trigger]||(/smooth|cursor|page-tr/.test(e.id)?"":"None")),e.frames?.length&&s("Repeats",i?/alternate/.test(e.direction||"")?"Forever, back and forth":"Forever":e.iterations>1?`${e.iterations} times`:"No"),e.uses>1&&s("Used on",`${e.uses} elements`),e.source&&e.source!=="Reference"&&s("Found in",e.source==="Recorded"?"Your recording":e.source),a}var qt=e=>e<1e3?`${Math.round(e)}ms`:`${Math.round(e/10)/100}s`,qo=e=>{let t=Y(e);return t?fe(t):e};function qe(e={}){let t=Q(e),o=[],n=(s,i,l,p)=>Math.abs(s)>.5&&o.push(`${Math.round(Math.abs(s)*10)/10}${i} ${s>0?l:p}`);e.opacity!=null&&+e.opacity<.99?o.push(+e.opacity<.01?"invisible":`${Math.round(e.opacity*100)}% visible`):e.opacity!=null&&o.push("fully visible"),n(t.y,t.unit,"lower","higher"),n(t.x,t.unitX,"to the right","to the left"),Math.abs(t.scaleX-1)>.002&&Math.abs(t.scaleX-t.scaleY)<.002?o.push(`at ${Math.round(t.scaleX*1e3)/10}% size`):(Math.abs(t.scaleX-1)>.002&&o.push(`${Math.round(t.scaleX*100)}% wide`),Math.abs(t.scaleY-1)>.002&&o.push(`${Math.round(t.scaleY*100)}% tall`)),Math.abs(t.rotate)>.1&&o.push(`turned ${Math.round(t.rotate)}\xB0`),(Math.abs(t.rotateX)>.1||Math.abs(t.rotateY)>.1)&&o.push("tilted in depth");let a=parseFloat(String(e.filter||"").match(/blur\(([\d.]+)/)?.[1]||0);if(a&&o.push(`blurred by ${a}px`),e.clipPath&&e.clipPath!=="none"){let s=Math.max(0,...(e.clipPath.match(/-?[\d.]+(?=%)/g)||[]).map(Number));o.push(/^inset/.test(e.clipPath)?s>=99?"covered by a mask":s>.5?`${Math.round(100-s)}% uncovered`:"fully uncovered":"cut to a shape")}return e.backgroundColor&&o.push(`background ${qo(e.backgroundColor)}`),e.color&&o.push(`text ${qo(e.color)}`),e.borderColor&&o.push(`border ${qo(e.borderColor)}`),e.boxShadow&&o.push(e.boxShadow==="none"||/^rgba\(0, 0, 0, 0\)/.test(e.boxShadow)?"no shadow":"with a shadow"),e.strokeDashoffset!=null&&o.push(Math.abs(parseFloat(e.strokeDashoffset))>.01?"line not drawn yet":"line fully drawn"),e.width&&o.push(`${e.width} wide`),e.height&&o.push(`${e.height} tall`),o.length?o.join(", "):"in its normal place and look"}var jl=e=>e[0].toUpperCase()+e.slice(1);function Fs(e){if(e.numbers)return[{name:"Start",at:"0ms",text:`Shows ${e.numbers[0]}`},{name:"End",at:qt(e.duration||1500),text:`Shows ${e.numbers[1]}`}];let t=e.frames||[],o=t.length;if(o<2)return[];let n=e.trigger==="scroll",a=e.duration||600,s=c=>n?`${Math.round(c*100)}% scrolled`:qt(c*a),i=[],l=o>6?[0,Math.round((o-1)/4),Math.round((o-1)/2),Math.round((o-1)*3/4),o-1]:t.map((c,d)=>d);for(let c of l){let d=t[c].offset??c/(o-1);i.push({p:d,name:c===0?"Start":c===o-1?"End":"Between",at:s(d),text:jl(qe(t[c]))})}let p=xt[e.easing||"ease"]||e.easing?.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number);if(o===2&&p&&!n){let c=Math.round($t(p,.5)*100);i.splice(1,0,{p:.5,name:"Halfway",at:s(.5),text:c===50?"Exactly half of the way. The speed is even.":`${c}% of the way. ${c>60?"It starts fast and slows down.":c<40?"It starts slowly and speeds up.":"Slow, fast, slow."}`})}return o===2&&n&&i.splice(1,0,{p:.5,name:"Halfway",at:s(.5),text:"Half of the way. The scrollbar is the clock."}),e.stagger>0&&i.push({name:"Next item",at:`+${qt(e.stagger)}`,text:`Every following item starts ${qt(e.stagger)} after the one before.`}),e.iterations===-1&&i.push({name:"Then",at:"",text:/alternate/.test(e.direction||"")?"It runs back to the start, again and again.":"It jumps to the start and goes on without a stop."}),e.trigger==="hover"&&i.push({name:"Pointer leaves",at:"",text:"The same way back to the start."}),i}function Rs(e){let t=ge(e),o=e.frames?.length>1?qe(e.frames[0]):"",n=t.duration?` and be finished after ${t.duration}`:"";return e.scene?e.id==="video-loop"?"Reload the page. The film should start by itself, without sound, and begin again at the end.":"Reload the page. The colours should drift slowly and lean a little toward your pointer.":o?{view:`Reload the page and scroll to the element. It should begin ${o}${n}.`,load:`Reload the page. It should begin ${o}${n}.`,hover:`Point at the element. The change should take ${t.duration||"a moment"} and go back when you leave.`,press:"Hold the mouse button down on it, then let go. It should give way and come back.",loop:`Watch it for ${t.duration||"one round"}. The start and the end should meet without a jump.`,scroll:"Scroll slowly down, then up again. It should follow your scrolling both ways.",state:`Open or change the element. It should begin ${o}${n}.`}[e.trigger]||`It should begin ${o}${n}.`:"Open the page and use the element. It should feel like the preview above."}var st=(e,t={})=>[{opacity:"0",transform:`translateY(${e})`,...t},{opacity:"1",transform:"translateY(0px)",...Object.fromEntries(Object.keys(t).map(o=>[o,o==="filter"?"blur(0px)":"none"]))}],E=(e,t,o,n)=>({trigger:e,duration:t,frames:o,easing:"cubic-bezier(0.22, 1, 0.36, 1)",iterations:1,...n}),J=(e,t,o)=>E("loop",e,t,{iterations:-1,easing:"linear",...o}),K=(e,t,o)=>E("hover",250,[e,t],{easing:"ease-out",...o}),Ge=(e,t,o)=>E("scroll",0,[e,t],{easing:"linear",...o}),_=(e,t)=>({transform:e,...t}),Pl={"fade-in":E("view",600,[{opacity:"0"},{opacity:"1"}]),"fade-up":E("view",700,st("24px")),"fade-down":E("view",700,st("-24px")),"fade-out":E("state",300,[{opacity:"1"},{opacity:"0"}],{easing:"ease-in"}),"slide-out":E("state",350,[{opacity:"1",transform:"translateY(0px)"},{opacity:"0",transform:"translateY(-24px)"}],{easing:"ease-in"}),"slide-in-left":E("view",700,[{opacity:"0",transform:"translateX(-48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-in-right":E("view",700,[{opacity:"0",transform:"translateX(48px)"},{opacity:"1",transform:"translateX(0px)"}]),"slide-up":E("view",700,[_("translateY(100%)"),_("translateY(0%)")]),"slide-down":E("view",700,[_("translateY(-100%)"),_("translateY(0%)")]),shift:E("state",300,[_("translateX(0px)"),_("translateX(24px)")]),"fade-through":E("state",3e3,[{offset:0,opacity:"0"},{offset:.1,opacity:"1"},{offset:.9,opacity:"1"},{offset:1,opacity:"0"}]),"scale-in":E("view",600,[{opacity:"0",transform:"scale(0.9)"},{opacity:"1",transform:"scale(1)"}]),"scale-down-in":E("view",900,[{opacity:"0",transform:"scale(1.15)"},{opacity:"1",transform:"scale(1)"}]),"pop-in":E("view",500,[{opacity:"0",transform:"scale(0.6)"},{opacity:"1",transform:"scale(1)"}],{easing:"cubic-bezier(0.34, 1.56, 0.64, 1)"}),"blur-in":E("view",800,st("12px",{filter:"blur(12px)"})),"clip-reveal":E("view",900,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}]),"flip-in":E("view",800,[{opacity:"0",transform:"perspective(800px) rotateX(60deg)"},{opacity:"1",transform:"perspective(800px) rotateX(0deg)"}]),"rotate-in":E("view",700,[{opacity:"0",transform:"rotate(-12deg)"},{opacity:"1",transform:"rotate(0deg)"}]),stagger:E("view",600,st("20px"),{stagger:90,count:4}),"text-split":E("view",700,st("0.6em"),{stagger:45,count:5,pieces:5}),"text-mask":E("view",800,[_("translateY(110%)"),_("translateY(0%)")],{stagger:80,count:3,clipped:!0}),typewriter:E("load",1500,[{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}],{easing:"steps(24)"}),"text-fill":Ge({opacity:"0.2"},{opacity:"1"}),marquee:J(18e3,[_("translateX(0%)"),_("translateX(-50%)")]),spin:J(1e3,[_("rotate(0deg)"),_("rotate(360deg)")]),float:J(2400,[_("translateY(0px)"),_("translateY(-12px)")],{easing:"ease-in-out",direction:"alternate"}),pulse:J(1600,[{transform:"scale(1)",opacity:"1"},{transform:"scale(1.05)",opacity:"0.7"}],{easing:"ease-in-out",direction:"alternate"}),ping:J(1200,[{transform:"scale(1)",opacity:"0.8"},{transform:"scale(2.2)",opacity:"0"}],{easing:"cubic-bezier(0, 0, 0.2, 1)"}),blink:J(1e3,[{opacity:"1"},{opacity:"0"}],{easing:"steps(2, jump-none)"}),shimmer:J(1600,[{backgroundPosition:"200% 0"},{backgroundPosition:"-200% 0"}]),"gradient-shift":J(8e3,[{backgroundPosition:"0% 50%"},{backgroundPosition:"100% 50%"}],{easing:"ease-in-out",direction:"alternate"}),orbit:J(6e3,[_("rotate(0deg) translateX(60px) rotate(0deg)"),_("rotate(360deg) translateX(60px) rotate(-360deg)")]),bounce:J(700,[_("translateY(0px)"),_("translateY(-24px)")],{easing:"cubic-bezier(0.33, 1, 0.68, 1)",direction:"alternate"}),loop:J(4e3,[_("rotate(-3deg)"),_("rotate(3deg)")],{easing:"ease-in-out",direction:"alternate"}),loading:J(900,[_("rotate(0deg)"),_("rotate(360deg)")]),shake:E("state",400,[_("translateX(0px)"),_("translateX(-8px)"),_("translateX(8px)"),_("translateX(-5px)"),_("translateX(5px)"),_("translateX(0px)")],{easing:"ease-in-out"}),"line-draw":E("view",1600,[{strokeDashoffset:"1"},{strokeDashoffset:"0"}],{easing:"ease-in-out"}),"count-up":E("view",1500,[],{numbers:["0","1,200"]}),parallax:Ge(_("translateY(80px)"),_("translateY(-80px)")),"scroll-scrub":Ge({opacity:"0",transform:"translateY(60px)"},{opacity:"1",transform:"translateY(0px)"}),"scroll-scale":Ge(_("scale(0.8)"),_("scale(1)")),"progress-bar":Ge(_("scaleX(0)"),_("scaleX(1)")),"horizontal-scroll":Ge(_("translateX(0%)"),_("translateX(-66%)"),{pinned:!0}),"hover-lift":K(_("translateY(0px)"),_("translateY(-6px)")),"hover-grow":K(_("scale(1)"),_("scale(1.04)")),"hover-shrink":K(_("scale(1)"),_("scale(0.97)")),"hover-image-zoom":K(_("scale(1)"),_("scale(1.06)"),{onChild:!0,isImage:!0,duration:600}),"hover-underline":K(_("scaleX(0)"),_("scaleX(1)"),{pseudo:"::after"}),"hover-colour":K({backgroundColor:"#ffffff",color:"#171717"},{backgroundColor:"#171717",color:"#ffffff"}),"hover-shadow":K({boxShadow:"0 1px 2px rgba(0,0,0,.08)"},{boxShadow:"0 14px 30px rgba(0,0,0,.16)"}),"hover-fade":K({opacity:"1"},{opacity:"0.7"}),"hover-reveal":K({opacity:"0"},{opacity:"1"},{onChild:!0}),"hover-nudge":K(_("translateX(0px)"),_("translateX(4px)"),{onChild:!0}),"hover-swap":K(_("translateY(0%)"),_("translateY(-100%)"),{onChild:!0}),"hover-tilt":K(_("perspective(800px) rotateX(0deg) rotateY(0deg)"),_("perspective(800px) rotateX(6deg) rotateY(-8deg)")),"hover-generic":K({opacity:"1",transform:"scale(1)"},{opacity:"0.9",transform:"scale(1.02)"}),press:E("press",120,[_("scale(1)"),_("scale(0.96)")],{easing:"ease-out"}),transition:E("state",300,[{opacity:"0.4",transform:"scale(0.98)"},{opacity:"1",transform:"scale(1)"}],{easing:"ease-in-out"}),"colour-shift":J(4e3,[{backgroundColor:"#e8e8e8"},{backgroundColor:"#9a9a9a"}],{easing:"ease-in-out",direction:"alternate"}),resize:E("state",350,[{height:"0px"},{height:"120px"}])},El={"webgl-scene":"loop","canvas-scene":"loop","video-loop":"loop","smooth-scroll":"scroll",pin:"scroll",magnetic:"pointer","custom-cursor":"pointer","page-transition":"load",lottie:"load"};function Al(e){return{...Nn(e),trigger:El[e]||"load",frames:[],iterations:1,...Pl[e],source:"Reference",sure:"sure",why:[]}}var he="https://gsap.com/docs/v3/",oe="https://motion.dev/docs/",Re="https://developer.mozilla.org/en-US/docs/Web/",js={trigger:["GSAP ScrollTrigger",`${he}Plugins/ScrollTrigger/`],split:["GSAP SplitText",`${he}Plugins/SplitText/`],draw:["GSAP DrawSVG",`${he}Plugins/DrawSVGPlugin/`],smoother:["GSAP ScrollSmoother",`${he}Plugins/ScrollSmoother/`],flip:["GSAP Flip",`${he}Plugins/Flip/`],text:["GSAP TextPlugin",`${he}Plugins/TextPlugin/`],quick:["GSAP quickTo",`${he}GSAP/gsap.quickTo()/`],fromto:["GSAP fromTo",`${he}GSAP/gsap.fromTo()/`],eases:["GSAP ease visualiser",`${he}Eases/`],staggers:["GSAP staggers","https://gsap.com/resources/getting-started/Staggers/"],seamless:["GSAP seamless loop",`${he}HelperFunctions/helpers/seamlessLoop/`],mscroll:["Motion scroll animations",`${oe}react-scroll-animations`],mhover:["Motion hover animation",`${oe}react-hover-animation`],manim:["Motion for React",`${oe}react-animation`],mspring:["Motion springs",`${oe}react-transitions`],mstagger:["Motion stagger",`${oe}stagger`],msplit:["Motion splitText",`${oe}split-text`],mcursor:["Motion cursor",`${oe}cursor`],mticker:["Motion Ticker",`${oe}react-ticker`],mgest:["Motion gestures",`${oe}react-gestures`],msvg:["Motion SVG animation",`${oe}react-svg-animation`],mlayout:["Motion layout animation",`${oe}react-layout-animations`],mnumber:["Motion AnimateNumber",`${oe}react-animate-number`],three:["three.js manual","https://threejs.org/manual/"],webgl:["MDN: WebGL",`${Re}API/WebGL_API/Tutorial`],canvas:["MDN: Canvas",`${Re}API/Canvas_API/Tutorial`],video:["MDN: the video element",`${Re}HTML/Reference/Elements/video`],css:["MDN: CSS animation",`${Re}CSS/animation`],sda:["MDN: scroll-driven animations",`${Re}CSS/CSS_scroll-driven_animations`],view:["MDN: View Transitions",`${Re}API/View_Transition_API`],waapi:["MDN: Web Animations",`${Re}API/Web_Animations_API`],lenis:["Lenis","https://github.com/darkroomengineering/lenis"],lottie:["Lottie docs","https://lottie.airbnb.tech/"]},Fl={"webgl-scene":["three","webgl"],"canvas-scene":["canvas","webgl"],"video-loop":["video"],"text-split":["split","msplit","mstagger"],"text-mask":["split","msplit"],"text-fill":["split","trigger","mscroll"],typewriter:["text"],"line-draw":["draw","msvg"],marquee:["seamless","mticker"],"count-up":["mnumber","trigger"],stagger:["staggers","mstagger"],magnetic:["quick","mcursor","mspring"],"custom-cursor":["quick","mcursor"],"hover-tilt":["quick","mgest"],press:["mgest","mspring"],"smooth-scroll":["lenis","smoother"],pin:["trigger","sda"],"horizontal-scroll":["trigger","mscroll"],"page-transition":["view","flip","mlayout"],lottie:["lottie"],resize:["mlayout","flip"],"pop-in":["mspring","eases"]};function Xo(e){let t=Fl[e.id]||(e.trigger==="scroll"?["trigger","mscroll","sda"]:e.trigger==="view"?["trigger","mscroll"]:e.trigger==="hover"?["mhover","mgest"]:e.trigger==="loop"?["css","manim"]:["fromto","manim","css"]);return[...new Set([...t,...mo(e)?["mspring"]:[],...e.stagger>8?["mstagger"]:[]])].slice(0,4).map(o=>({label:js[o][0],url:js[o][1]}))}var Ps=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function Vt(e,t){let o=e.trim()||t?.find||"web animation",n=encodeURIComponent(o),a=t&&/^(lottie|loading|line-draw|shimmer|spin|pulse|ping|loop|bounce|orbit)$/.test(t.id),s=t&&/scene|scroll|parallax|pin|page-transition|smooth|marquee|text-|cursor|magnetic/.test(t.id),i={google:["Google",`https://www.google.com/search?q=${n}`,"Articles and tutorials"],codepen:["CodePen",`https://codepen.io/search/pens?q=${n}`,"Working code to open and edit"],dribbble:["Dribbble",`https://dribbble.com/search/${Ps(o)}`,"Designer shots"],pinterest:["Pinterest",`https://www.pinterest.com/search/pins/?q=${n}`,"Visual references"],awwwards:["Awwwards",`https://www.awwwards.com/inspiration_search/${Ps(o)}/`,"Award-winning sites"],lottie:["LottieFiles",`https://lottiefiles.com/search?q=${n}&category=animations`,"Ready vector animations"],youtube:["YouTube",`https://www.youtube.com/results?search_query=${encodeURIComponent(`${o} tutorial`)}`,"Video tutorials"]};return(a?["lottie","codepen","dribbble","pinterest","youtube","google"]:s?["codepen","awwwards","youtube","pinterest","dribbble","google"]:["codepen","dribbble","pinterest","youtube","google"]).map(l=>({id:l,label:i[l][0],url:i[l][1],why:i[l][2]}))}var Ls={"webgl-scene":"three.js shader background glow model hero","canvas-scene":"particles background generative","video-loop":"background video hero film",magnetic:"follow mouse pointer pull attract button sticky","custom-cursor":"follow mouse pointer blob dot trail","hover-tilt":"mouse 3d card perspective follow",marquee:"logos scrolling text running news infinite sideways","text-split":"letters words characters headline title type kinetic appear one by one each line","text-mask":"headline lines title type hidden","text-fill":"words paragraph highlight read",typewriter:"letters typing headline","pop-in":"spring bouncy elastic","clip-reveal":"image mask curtain wipe picture reveal",parallax:"depth background slower layers",pin:"sticky fixed stays apple scroll","horizontal-scroll":"sideways gallery","page-transition":"route navigation between pages barba",loading:"wait spinner progress",shimmer:"skeleton placeholder wait","line-draw":"svg stroke path signature pen",lottie:"after effects json vector svg","smooth-scroll":"inertia momentum lenis locomotive","count-up":"numbers stats digits",stagger:"cascade list cards one by one",float:"hover up down levitate",press:"click tap button micro interaction active",resize:"accordion open close expand collapse","hover-lift":"card hover raise","hover-image-zoom":"card hover picture","hover-underline":"link menu line","hover-swap":"button text roll",bounce:"jump ball","scroll-scale":"zoom scroll","progress-bar":"reading blog",ping:"live dot status notification"},Rl=new Set("a an the of on in to and or with for that when while it is are my from at by me i like effect effects animation animations animated motion".split(" ")),Os={view:"scroll reveal appears enters screen",load:"page load start",hover:"hover mouse over point",loop:"infinite loop forever repeat",scroll:"scroll linked scrub scrolltrigger",pointer:"cursor mouse",press:"click tap",state:"click change state"},Es=Object.entries(Dn).filter(([e,t])=>t.kind==="motion"&&e!=="custom-motion").map(([e])=>{let t=Al(e);return{m:t,strong:[t.name,...t.aka,...ue(t)].join(" ").toLowerCase(),weak:[t.says,t.find,Ls[e],Os[t.trigger],...Xo(t).map(o=>o.label)].join(" ").toLowerCase()}});function Hh(e,t=[]){let o=e.toLowerCase().split(/[^a-z0-9]+/).filter(l=>l&&!Rl.has(l)),n=l=>l.length>4?l.replace(/(ing|ed|es|s)$/,""):l,a=(l,p)=>{let c=0,d=0;for(let u of o.map(n)){let h=new RegExp(`\\b${u}`).test(l),m=new RegExp(`\\b${u}`).test(p);(h||m)&&d++,c+=h?3:m?1:0}return d>=Math.ceil(o.length*.6)?c*(d===o.length?2:1):0};if(!o.length)return{here:t,all:Es.map(l=>l.m)};let s=(l,p)=>l.map(c=>[p(c),c]).filter(c=>c[0]).sort((c,d)=>d[0]-c[0]).map(c=>c[1]),i=l=>[[l.name,...l.aka||[],...ue(l),l.on].join(" ").toLowerCase(),[l.says,l.source,Ls[l.id],Os[l.trigger]].join(" ").toLowerCase()];return{here:s(t,l=>a(...i(l))),all:s(Es,l=>a(l.strong,l.weak)).map(l=>l.m)}}var Bs=new URLSearchParams(location.search).get("tab");async function Gh(){if(Bs)return chrome.tabs.get(+Bs);let[e]=await chrome.tabs.query({active:!0,currentWindow:!0});return e}var Ll=e=>/^(https?|file):/.test(e?.url||"")&&!/^https:\/\/(chromewebstore\.google\.com|chrome\.google\.com\/webstore)/.test(e.url),zs="Chrome does not let any extension read this page. Open a normal website and try again.",Xt=(e,t,o)=>chrome.tabs.sendMessage(e.id,{to:"page",type:t,...o},{frameId:0});async function ve(e,t,o={}){if(!Ll(e))throw new Error(zs);let n;try{n=await Xt(e,"ping")}catch{n=null}if(!n?.ok)try{await chrome.scripting.executeScript({target:{tabId:e.id},files:["page.js"]})}catch{throw new Error(/^file:/.test(e.url)?"Turn on \u201CAllow access to file URLs\u201D for Whatsit in chrome://extensions first.":zs)}if(n=await Xt(e,t,o),!n?.ok)throw new Error(n?.error||"The page did not answer. Reload it and try again.");return n.value}var Ds=e=>new Promise(t=>setTimeout(t,e));async function Yo(e){for(let t=0;;t++)try{return await chrome.tabs.captureVisibleTab(e.windowId,{format:"png"})}catch(o){if(t>3||!/quota|MAX_CAPTURE/i.test(o.message))throw o;await Ds(550)}}var it=e=>new Promise(t=>{let o=new FileReader;o.onload=()=>t(o.result),o.readAsDataURL(e)});async function Ol(e,t,o=900,n="image/webp"){let a=await chrome.tabs.get(e.id);if(!a.active)return"";let s=t?await ve(e,"rect",{...t,scroll:!0}):null,i=await Yo(a),l=await createImageBitmap(await(await fetch(i)).blob());if(s)for(let[f,g]of[["x","w"],["y","h"]])s[g]<64&&(s[f]-=(64-s[g])/2,s[g]=64);let p=s?l.width/s.vw:1,c=s?{x:Math.max(0,s.x)*p,y:Math.max(0,s.y)*p,r:Math.min(s.vw,s.x+s.w)*p,b:Math.min(s.vh,s.y+s.h)*p}:{x:0,y:0,r:l.width,b:l.height},d=Math.max(1,c.r-c.x),u=Math.max(1,c.b-c.y),h=Math.min(1,o*(globalThis.devicePixelRatio||1)/d,1400/u),m=new OffscreenCanvas(Math.max(1,Math.round(d*h)),Math.max(1,Math.round(u*h))),w=m.getContext("2d");return w.imageSmoothingQuality="high",w.drawImage(l,c.x,c.y,d,u,0,0,m.width,m.height),it(await m.convertToBlob({type:n,quality:.86}))}var Bl=async(e,t,o,n="image/webp")=>{let a=await createImageBitmap(await(await fetch(e)).blob()),s=a.width/t.vw,i=Math.max(0,t.x)*s,l=Math.max(0,t.y)*s,p=Math.min(t.vw,t.x+t.w)*s-i,c=Math.min(t.vh,t.y+t.h)*s-l;if(p<2||c<2)return"";let d=Math.min(1,o/p,o/c),u=new OffscreenCanvas(Math.max(1,Math.round(p*d)),Math.max(1,Math.round(c*d))),h=u.getContext("2d");return h.imageSmoothingQuality="high",h.drawImage(a,i,l,p,c,0,0,u.width,u.height),it(await u.convertToBlob({type:n,quality:.8}))};async function qh(e,t){try{return await Bl(await chrome.tabs.captureVisibleTab(e.windowId,{format:"jpeg",quality:80}),t,420)}catch{return""}}async function Vh(e,{x:t,y:o,vw:n}){let a=await createImageBitmap(await(await fetch(await Yo(e))).blob()),s=a.width/n,i=new OffscreenCanvas(a.width,a.height),l=i.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0);let p=Math.min(a.width-1,Math.round(t*s)),c=Math.min(a.height-1,Math.round(o*s)),[d,u,h]=l.getImageData(p,c,1,1).data,m=13,w=12,f=new OffscreenCanvas(m*w,m*w),g=f.getContext("2d");g.imageSmoothingEnabled=!1,g.fillStyle="#eee",g.fillRect(0,0,f.width,f.height),g.drawImage(a,p-(m>>1),c-(m>>1),m,m,0,0,f.width,f.height);let b=(m>>1)*w;return g.strokeStyle="#fff",g.lineWidth=3,g.strokeRect(b,b,w,w),g.strokeStyle="#171717",g.lineWidth=1,g.strokeRect(b-.5,b-.5,w+1,w+1),{pixel:{r:d,g:u,b:h,a:1},zoom:await it(await f.convertToBlob({type:"image/png"}))}}async function Ns(e,t,o=()=>{}){let n=await ve(e,"page-size",t||{}),a=n.area,s,i,l,p;try{for(let c=a.y,d=0;d<60;d++){let u=await ve(e,"page-scroll",{y:c,hide:d>0||!!t,keep:t});if(!(await chrome.tabs.get(e.id)).active)throw new Error("The page was no longer in front, so the picture was not finished. Keep it open until it is done.");let h=await createImageBitmap(await(await fetch(await Yo(e))).blob());s||(l=h.width/n.vw,p=Math.min(a.h,Math.floor(3e4/l),Math.floor(18e7/(a.w*l*l))),s=new OffscreenCanvas(Math.max(1,Math.round(a.w*l)),Math.max(1,Math.round(p*l))),i=s.getContext("2d")),i.drawImage(h,-Math.round(a.x*l),Math.round((u.y-a.y)*l));let m=u.y+n.vh-a.y;if(o(Math.min(1,m/p)),m>=p-1||u.y<c-1)break;c+=n.vh}}finally{await ve(e,"page-restore").catch(()=>{})}return{canvas:s,blob:await s.convertToBlob({type:"image/png"}),w:s.width,h:s.height,cut:p<a.h-2}}async function Xh(e,t){let{canvas:o,...n}=await Ns(e,null,t),a=Math.min(1,1400/o.width,12e3/o.height),s=new OffscreenCanvas(Math.round(o.width*a),Math.round(o.height*a)),i=s.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(o,0,0,s.width,s.height);let l=new OffscreenCanvas(480,Math.min(360,Math.round(480/o.width*o.height))),p=l.getContext("2d");return p.imageSmoothingQuality="high",p.drawImage(o,0,0,480,480/o.width*o.height),{...n,src:await it(await s.convertToBlob({type:"image/webp",quality:.82})),thumb:await it(await l.convertToBlob({type:"image/webp",quality:.84}))}}async function Yh(e,t){let o=await ve(e,"rect",{...t,scroll:!0});return o.h>o.vh?(await Ns(e,t)).blob:(await fetch(await Ol(e,t,2400,"image/png"))).blob()}async function Jh(e,t){let o=Date.now();await chrome.tabs.reload(e.id);for(let n=0;n<160;n++){try{if(await chrome.scripting.executeScript({target:{tabId:e.id},files:["page.js"],injectImmediately:!0}),(await Xt(e,"ping"))?.value?.born>o-40){let s=await Xt(e,"record",{load:!0,sel:t});if(!s?.ok)throw Object.assign(new Error(s?.error),{real:!0});return s.value}}catch(a){if(a.real)throw a}await Ds(25)}throw new Error("The page took too long to reload. Try again.")}var Ve=e=>new Promise(t=>setTimeout(t,e)),Ws=e=>Math.max(2,Math.round(e/2)*2),zl=e=>new Promise(t=>{let o=new FileReader;o.onload=()=>t(o.result),o.readAsDataURL(e)}),Hs=720,Dl=16,Z=24,ce=16,Nl={place:3600,scroll:4600,load:6e3};async function Wl(e,t){if(!chrome.tabCapture?.getMediaStreamId)return null;try{let o;for(let s=0;!o;s++)try{o=await chrome.tabCapture.getMediaStreamId({targetTabId:e.id})}catch(i){if(s>11||!/active stream/i.test(i.message))throw i;await Ve(500)}let n=Math.round(t.vw*t.dpr),a=Math.round(t.vh*t.dpr);return await navigator.mediaDevices.getUserMedia({audio:!1,video:{mandatory:{chromeMediaSource:"tab",chromeMediaSourceId:o,maxWidth:n,maxHeight:a,maxFrameRate:30}}})}catch(o){return console.info("Filming with pictures.",o.message),null}}function Us(e){let t=new OffscreenCanvas(Z,ce),o=t.getContext("2d",{willReadFrequently:!0}),n=new Float64Array(Z*ce*3),a=new Float64Array(Z*ce),s=(p,c)=>e.some(([d,u,h,m])=>(p+1)/Z>d&&p/Z<h&&(c+1)/ce>u&&c/ce<m),i=null,l=0;return o.imageSmoothingQuality="high",{add(p){o.drawImage(p,0,0,Z,ce);let c=o.getImageData(0,0,Z,ce).data;for(let d=0;d<Z*ce;d++){let u=0;for(let h=0;h<3;h++){let m=c[d*4+h];n[d*3+h]+=m,i&&(u+=Math.abs(m-i[d*4+h]))}a[d]+=u}i=c,l++},read(){if(!l)return{};let p=[];for(let w=0;w<4;w++)for(let f=0;f<6;f++){let g=[0,0,0],b=0;for(let y=0;y<4;y++)for(let x=0;x<4;x++){let $=f*4+x,k=w*4+y;if(!s($,k)){b++;for(let v=0;v<3;v++)g[v]+=n[(k*Z+$)*3+v]}}p.push(b?g.map(y=>y/b/l):null)}for(let w=0;w<8&&p.some(f=>!f)&&p.some(Boolean);w++)p=p.map((f,g)=>{if(f)return f;let b=g%6,y=Math.floor(g/6),x=[b>0&&p[g-1],b<5&&p[g+1],y>0&&p[g-6],y<3&&p[g+6]].filter(Boolean);return x.length?[0,1,2].map($=>x.reduce((k,v)=>k+v[$],0)/x.length):null});let c=p.map(w=>`#${(w||[128,128,128]).map(f=>Math.round(f).toString(16).padStart(2,"0")).join("")}`),d=a.reduce((w,f)=>w+f,0);if(d/(Z*ce*Math.max(1,l-1))<.35)return{palette:c,moves:"none"};let u=w=>{let f=0;for(let g=0;g<ce;g++)for(let b=0;b<Z;b++)w((b+.5)/Z,(g+.5)/ce)&&(f+=a[g*Z+b]);return f/d},h=Object.entries({left:u(w=>w<.34),right:u(w=>w>.66),top:u((w,f)=>f<.34),bottom:u((w,f)=>f>.66)}).sort((w,f)=>f[1]-w[1])[0],m=u((w,f)=>w>.25&&w<.75&&f>.25&&f<.75);return{palette:c,moves:m>.52?"centre":h[1]>.62?h[0]:m<.1?"edges":"all"}}}}async function Gs(e){for(let t=0;t<4;t++)try{return await createImageBitmap(await(await fetch(await chrome.tabs.captureVisibleTab(e.windowId,{format:"jpeg",quality:88}))).blob())}catch(o){if(!/quota|MAX_CAPTURE/i.test(o.message))throw o;await Ve(260)}return null}async function Qh(e,t){let o=await ve(e,"rect",{...t,scroll:!0,words:!0}),n=Math.max(0,o.x),a=Math.max(0,o.y),s=Math.min(o.vw,o.x+o.w)-n,i=Math.min(o.vh,o.y+o.h)-a;if(s<8||i<8)return null;let l=await Gs(e);if(!l)return null;let p=l.width/o.vw,c=new OffscreenCanvas(480,Math.max(8,Math.round(480*i/s))),d=Us((o.words||[]).map(([u,h,m,w])=>[(u-n)/s,(h-a)/i,(m-n)/s,(w-a)/i]));return c.getContext("2d").drawImage(l,n*p,a*p,s*p,i*p,0,0,c.width,c.height),d.add(c),d.read().palette||null}async function eu(e,t,{mode:o="place",onFrame:n=()=>{},stop:a}={}){let s=await ve(e,"rect",{...t,scroll:o!=="scroll",words:!0});if(!(await chrome.tabs.get(e.id)).active)throw new Error("Open the page first, then film it.");let i=await Wl(e,s),l=Nl[o],p=o!=="place",c=p?0:Math.max(0,s.x),d=p?0:Math.max(0,s.y),u=p?s.vw:Math.min(s.vw,s.x+s.w)-c,h=p?s.vh:Math.min(s.vh,s.y+s.h)-d;if(u<8||h<8)throw i?.getTracks().forEach(T=>T.stop()),new Error("This part is not on the screen, so it cannot be filmed.");let m=Math.min(1,Hs/u,900/h)*Math.min(s.dpr,u<Hs/2?2:1),w=new OffscreenCanvas(Ws(u*m),Ws(h*m)),f=w.getContext("2d"),g=[],b=Us((s.words||[]).map(([T,F,S,M])=>[(T-c)/u,(F-d)/h,(S-c)/u,(M-d)/h])),y=[];f.imageSmoothingQuality="high";let x=(T,F,S)=>{let M=F/s.vw;f.drawImage(T,c*M,d*M,u*M,h*M,0,0,w.width,w.height),b.add(w);let re={t:Math.round(S),src:""};g.push(re),y.push(w.convertToBlob({type:"image/webp",quality:.8}).then(zl).then(X=>{re.src=X,n(X,Math.min(1,S/l))}))},$,k;try{if(i){$=Object.assign(document.createElement("video"),{muted:!0,srcObject:i}),await $.play();for(let M=0;M<40&&!$.videoWidth;M++)await Ve(25);await Ve(120)}(()=>{o==="scroll"&&(k=ve(e,"glide",{...t,ms:l+250}).catch(()=>{})),o==="load"&&chrome.tabs.reload(e.id)})();let F=performance.now(),S=0;for(;performance.now()-F<l&&!a?.();){let M=performance.now()-F;if(M<S){await Ve(Math.min(20,S-M));continue}if($)x($,$.videoWidth,M),S=M+1e3/Dl-4;else{let re=await Gs(e).catch(()=>null);re&&x(re,re.width,performance.now()-F),S=M+560}}await Promise.all([...y,k])}finally{$?.pause(),i?.getTracks().forEach(T=>T.stop())}let v=g.filter(T=>T.src);if(v.length<2)throw new Error("The page could not be filmed. Keep it in front and try again.");let j=v[0].t;return{mode:o,w:w.width,h:w.height,smooth:!!i,ms:v.at(-1).t-j,frames:v.map(T=>({...T,t:T.t-j})),...b.read()}}var qs=async e=>createImageBitmap(await(await fetch(e)).blob()),Jo=[0,.2,.4,.6,.8,1],Ko=(e,t)=>{let o=e.frames[0];for(let n of e.frames)Math.abs(n.t-t)<Math.abs(o.t-t)&&(o=n);return o},Yt=e=>Jo.map(t=>Ko(e,t*e.ms)),lt=(e,t=6)=>e===0?"Start":e===t-1?"End":"";async function Xe(e,t){let o=await Promise.all(Yt(e).map(d=>qs(d.src))),n=640,a=Math.round(n*e.h/e.w),s=24,i=44,l=74,p=new OffscreenCanvas(n*3+s*4,l+(a+i)*2+s),c=p.getContext("2d");return c.fillStyle="#fff",c.fillRect(0,0,p.width,p.height),c.imageSmoothingQuality="high",c.fillStyle="#171717",c.font="600 26px Inter, system-ui, sans-serif",c.fillText(`${t}. Storyboard, ${(e.ms/1e3).toFixed(1)} seconds`.slice(0,110),s,48),Yt(e).forEach((d,u)=>{let h=s+u%3*(n+s),m=l+Math.floor(u/3)*(a+i);c.drawImage(o[u],h,m,n,a),c.strokeStyle="#d4d4d4",c.strokeRect(h+.5,m+.5,n-1,a-1),c.fillStyle="#171717",c.font="500 20px Inter, system-ui, sans-serif",c.fillText(`${u+1}. ${lt(u)||"Between"}, ${(d.t/1e3).toFixed(2)}s`,h,m+a+28)}),p.convertToBlob({type:"image/png"})}async function Vs(e,t=()=>{}){let o=await Promise.all(e.frames.map(u=>qs(u.src))),n=Object.assign(document.createElement("canvas"),{width:e.w,height:e.h}),a=n.getContext("2d");a.drawImage(o[0],0,0,n.width,n.height);let s=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(u=>MediaRecorder.isTypeSupported(u)),i=new MediaRecorder(n.captureStream(30),{mimeType:s,videoBitsPerSecond:5e6}),l=[];i.ondataavailable=u=>u.data.size&&l.push(u.data);let p=new Promise(u=>{i.onstop=u});i.start();let c=performance.now(),d=0;for(;;){let u=performance.now()-c;for(;d<o.length-1&&e.frames[d+1].t<=u;)d++;if(a.drawImage(o[d],0,0,n.width,n.height),t(Math.min(1,u/e.ms)),u>e.ms+120)break;await Ve(16)}return i.stop(),await p,new Blob(l,{type:"video/webm"})}function tu(e,t=36){if(!e||e.frames.length<=t)return e;let o=e.frames.length,n=Array.from({length:t},(a,s)=>e.frames[Math.round(s*(o-1)/(t-1))]);return{...e,frames:[...new Set(n)]}}var Hl=new Set(["img","input","br","hr","source","area","col","embed","track","wbr"]),Ks=new Set(["a","span","strong","em","b","i","small","sup","sub","br","code","mark","u","s","time","abbr"]),be=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),pt=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),Zo=e=>Math.round(+e).toString(16).padStart(2,"0"),Ul=e=>e.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|rgb\((\d+), (\d+), (\d+)\)/g,(t,o,n,a)=>o==null?t:`#${Zo(o)}${Zo(n)}${Zo(a)}`);function ht(e,{indent:t=""}={}){let o=[],n=(a,s)=>en(a).map(i=>`${s}${Ul(i)};`).join(`
`);for(let a of e.css){let s=t;for(let i of a.conds)o.push(`${s}${i} {`),s+="  ";o.push(`${s}${a.selector} {`,n(a.css,s+"  "),`${s}}`);for(let i=a.conds.length;i--;)s=s.slice(2),o.push(`${s}}`)}for(let a of[...e.registered,...e.frames])o.push(t+a.replace(/\s*\n\s*/g,`
${t}  `).replace(/\n\s*\}$/,`
${t}}`));return o.join(`
`)}function en(e){let t=[],o=0,n="",a="";for(let s of e){if(n){a+=s,s===n&&(n="");continue}(s==='"'||s==="'")&&(n=s),s==="("&&o++,s===")"&&o--,s===";"&&!o?(a.trim()&&t.push(a.trim()),a=""):a+=s}return a.trim()&&t.push(a.trim()),t}function ct(e,t=""){if(typeof e=="string")return t+be(e.trim());if(e.code!=null)return t+e.code;let o=Object.entries(e.attrs).map(([a,s])=>s===""&&/^(autoplay|muted|loop|playsinline|controls|open|checked|disabled)$/.test(a)?` ${a}`:` ${a}="${pt(s)}"`).join("");return e.raw!=null?`${t}<${e.tag}${o}>${e.raw}</${e.tag}>`:Hl.has(e.tag)?`${t}<${e.tag}${o}>`:e.kids.length?e.pre||e.kids.some(a=>typeof a=="string"||a.code!=null&&a.inline)||e.kids.every(a=>a.tag&&Ks.has(a.tag))?`${t}<${e.tag}${o}>${e.kids.map(a=>typeof a=="string"?be(a):ct(e.pre&&a.kids?{...a,pre:!0}:a)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(a=>ct(a,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o}></${e.tag}>`}var Gl={class:"className",for:"htmlFor",tabindex:"tabIndex",autoplay:"autoPlay",playsinline:"playsInline",colspan:"colSpan",rowspan:"rowSpan",datetime:"dateTime","xlink:href":"xlinkHref","xml:space":"xmlSpace",value:"defaultValue",checked:"defaultChecked"},Xs=e=>Gl[e]||(/^(aria-|data-)/.test(e)?e:e.replace(/[-:](\w)/g,(t,o)=>o.toUpperCase())),Ys=e=>be(e).replace(/[{}]/g,t=>`{'${t}'}`),ql=e=>typeof e=="object"?`{${e.expr}}`:/["\\\n]/.test(e)?`{${JSON.stringify(e)}}`:`"${e}"`;function dt(e,t=""){if(typeof e=="string")return t+Ys(e.trim());if(e.expr)return`${t}{${e.expr}}`;let o=Object.entries(e.attrs).map(([a,s])=>s===""&&a!=="alt"?` ${Xs(a)}`:` ${Xs(a)}=${ql(s)}`).join("");return e.raw!=null?`${t}<${e.tag}${o} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(e.raw)} }} />`:e.kids.length?e.kids.some(a=>typeof a=="string"||a.expr)||e.kids.every(a=>a.tag&&Ks.has(a.tag))?`${t}<${e.tag}${o}>${e.kids.map(a=>typeof a=="string"?Ys(a):dt(a)).join("").trim()}</${e.tag}>`:`${t}<${e.tag}${o}>
${e.kids.map(a=>dt(a,t+"  ")).join(`
`)}
${t}</${e.tag}>`:`${t}<${e.tag}${o} />`}var Js=[,"Label","Button label","Say it short","Say what you do","Say what you do best","Write one clear line about this","Write one clear line about this part","Write one clear line about what this does","Write one clear line about what this part does","Write one clear line about what this does for people"],Vl=[,"Heading","Your heading","Your heading here","A clear heading goes here","Your main promise goes here"],Xl=["Write one clear line about what this does for people.","Then add the detail that helps them decide to stay.","Close with the next step you want them to take."];function Yl(e,t){let o=e.trim();if(!/[a-z\u00c0-\uffff]/i.test(o))return e;let n=o.split(/\s+/).length,a="";if(n<=10)a=t&&Vl[n]||Js[n];else{let s=[];for(let i=0;n>4;i++,n-=10)s.push(n>=9?Xl[i%3]:`${Js[n]}.`);a=s.join(" ")}return n<=10&&/[.!?]$/.test(o)&&!/[.!?]$/.test(a)&&(a+="."),o===o.toUpperCase()&&(a=a.toUpperCase()),e.replace(o,()=>a)}var Qo=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e||400}" height="${t||300}"><rect width="100%" height="100%" fill="#d9dbdf"/><path d="M0 ${t} ${e} 0" stroke="#c3c6cc"/></svg>`)}`;function Zs(e){let t=(o,n=!1)=>{if(typeof o=="string")return Yl(o,n);if(o.svg)return o;let a={...o.attrs};return o.tag==="img"&&(a.src=Qo(...o.box||[]),a.alt="Describe this picture"),o.tag==="a"&&(a.href="#"),o.tag==="video"?(delete a.src,a.poster=Qo(...o.box||[]),{...o,attrs:a,kids:[]}):(a["aria-label"]&&(a["aria-label"]="Describe this action"),{...o,attrs:a,kids:o.kids.map(s=>t(s,n||/^h[1-6]$/.test(o.tag)))})};return{...e,tree:t(e.tree),css:e.css.map(o=>({...o,css:o.css.replace(/url\("?https?:[^)]*\)/g,`url("${Qo(800,500)}")`)}))}}function tn(e,t=14){let o=[],n={},a=s=>{if(typeof s=="string"||s.svg)return s;let i=s.kids.length===1&&typeof s.kids[0]=="string"&&s.kids[0].trim(),l=/^h[1-6]$/.test(s.tag)?"heading":/^(a|button)$/.test(s.tag)?"button":"text";if(i&&i.length>1&&o.length<t){n[l]=(n[l]||0)+1;let p=`${l}_${n[l]}`;o.push({id:p,type:i.length>60?"textarea":"text",label:`${l[0].toUpperCase()}${l.slice(1)} ${n[l]}`,value:i});let c={...s,kids:[{slot:p}]};if(s.tag==="a"&&s.attrs.href){let d=`${p}_link`;o.push({id:d,type:"url",label:`${l[0].toUpperCase()}${l.slice(1)} ${n[l]} link`,value:s.attrs.href}),c.attrs={...s.attrs,href:{slot:d}}}return c}if(s.tag==="img"&&o.length<t){n.image=(n.image||0)+1;let p=`image_${n.image}`;return o.push({id:p,type:"image",label:`Image ${n.image}`,value:s.attrs.src}),{...s,slot:p}}return{...s,kids:s.kids.map(a)}};return{tree:a(e.tree),slots:o}}function on(e,{text:t,image:o,link:n}){let a=s=>{if(typeof s=="string")return s;if(!s.tag)return s.slot?t(s.slot):s;if(s.slot&&s.tag==="img")return o(s);let i=Object.fromEntries(Object.entries(s.attrs).map(([l,p])=>[l,p&&typeof p=="object"&&p.slot?n(p.slot):p]));return{...s,attrs:i,kids:s.kids.map(a)}};return a(e)}var Le=e=>e.replace(/(^|[^a-zA-Z0-9]+)([a-zA-Z0-9])/g,(t,o,n)=>n.toUpperCase()).replace(/^\d+/,"");var er=[["prompt","AI prompt"],["html","HTML"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],["figma","Figma"]];var nn=5e4;function Jl(e){let t=[],o=new Map,n=[];for(let{stack:i,weights:l}of e.families||[]){let p=i.split(",")[0].trim().replace(/^["']|["']$/g,""),c=kt(p);if(c.licence==="system"||t.some(d=>d.first===p)){c.licence!=="system"&&l.forEach(d=>o.get(c.use).add(d));continue}t.push({first:p,use:c.use,own:c.licence==="licensed"}),o.set(c.use,new Set([...o.get(c.use)||[],...l])),c.licence==="licensed"&&n.push(`${c.name} is not a free font, so ${c.use} stands in for it.`)}if(!t.length)return{...e,fontLink:"",fontNotes:[]};let a=i=>en(i).map(p=>{let c=p.indexOf(":"),d=p.slice(0,c).trim(),u=p.slice(c+1).trim();if(d==="font-feature-settings"&&t.some(m=>m.own)&&!/tnum|normal/.test(u))return"";if(d!=="font-family"&&!(d.startsWith("--")&&t.some(m=>u.includes(m.first))))return p;let h=u;for(let m of t)h=h.replace(new RegExp(`(["']?)${m.first.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\1(?=\\s*(,|$|\\)|!))`),m.own?`"${m.first}", "${m.use}"`:`"${m.use}"`);return d==="font-family"&&!h.includes("var(")&&!/(sans-serif|serif|monospace|system-ui|cursive|inherit|initial|unset)\s*(!important)?$/.test(h)&&(h+=/mono/i.test(h)?", monospace":", sans-serif"),`${d}: ${h}`}).filter(Boolean).join("; "),s=`https://fonts.googleapis.com/css?family=${[...o].map(([i,l])=>`${i.replace(/ /g,"+")}:${[...l].join(",")}`).join("|")}&display=swap`;return{...e,css:e.css.map(i=>({...i,css:a(i.css)})).filter(i=>i.css),fontLink:s,fontNotes:[...n,`The code loads ${[...o.keys()].join(" and ")} from Google Fonts. Remove that line if your site already has ${o.size>1?"them":"it"}.`]}}var tr=e=>e.fontLink?`<link rel="stylesheet" href="${pt(e.fontLink)}">
`:"";function Kt(e,{scope:t,pad:o=""}){if(!e?.length)return"";let n=i=>e.some(l=>i==="loop"?l.loop||l.trigger==="loop":!l.loop&&l.trigger===i),a=n("view")||n("load");return[`const motions = {
${e.map(i=>{let l=i.loop?"loop":i.trigger==="load"?"view":i.trigger;return`  ${JSON.stringify(i.key)}: { on: "${l}", frames: ${JSON.stringify(i.frames)}, timing: { duration: ${Math.round(i.duration)}, easing: ${JSON.stringify(i.easing)}${i.delay?`, delay: ${i.delay}`:""}${i.loop?`, iterations: Infinity${/alternate/.test(i.direction||"")?', direction: "alternate"':""}`:""} }${i.stagger?`, stagger: ${i.stagger}`:""} },`}).join(`
`)}
};`,`const parts = [...${t}.querySelectorAll("[data-motion]")];
if (${t}.matches("[data-motion]")) parts.unshift(${t});`,a&&`const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  const m = motions[target.dataset.motion];
  const place = [...target.parentElement.children].filter((c) => c.dataset.motion === target.dataset.motion).indexOf(target);
  target.style.visibility = "";
  target.animate(m.frames, { ...m.timing, delay: (m.timing.delay || 0) + place * (m.stagger || 0), fill: "backwards" });
}), { threshold: 0.15 });`,`for (const el of parts) {
  const m = motions[el.dataset.motion];
  if (!m) continue;${a?`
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
`)}var or=e=>e.motions?.length?`(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".${e.name}").forEach((root) => {
${Kt(e.motions,{scope:"root",pad:"    "})}
  });
})();`:"",ut=(e,t)=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${be(t)}</title>
<style>body { margin: 0; }</style>
</head>
<body>
${e}
</body>
</html>
`,an=(e,t)=>`${tr(e)}<style>
${ht(e)}
</style>

${t??ct(e.tree)}${e.motions?.length?`

<script>
${or(e)}
<\/script>`:""}
`,nr=e=>e.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"),Jt=e=>e.toLocaleString("en-US");function Kl(e,t){let o=e.motions?.length;return`${o?`import { useEffect, useRef } from "react";

`:""}const css = \`
${nr(ht(e))}
\`;

export default function ${t}() {
${o?`  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
${Kt(e.motions,{scope:"root",pad:"    "})}
${/const seen/.test(Kt(e.motions,{scope:"root"}))?`    return () => seen.disconnect();
`:""}  }, []);

`:""}  return (
    <>
${e.fontLink?`      <link rel="stylesheet" href="${e.fontLink}" />
`:""}      <style>{css}</style>
${dt(o?{...e.tree,attrs:{...e.tree.attrs,ref:{expr:"ref"}}}:e.tree,"      ")}
    </>
  );
}
`}function Zl(e,t){let{tree:o,slots:n}=tn(e),a=e.motions?.length,s=p=>p.replace(/_(\w)/g,(c,d)=>d.toUpperCase()),i=on(o,{text:p=>({expr:`props.${s(p)}`}),link:p=>({expr:`props.${s(p)}`}),image:p=>({...p,slot:void 0,attrs:{...p.attrs,src:{expr:`props.${s(p.slot)}?.src || ${JSON.stringify(p.attrs.src)}`},alt:{expr:`props.${s(p.slot)}?.alt || ${JSON.stringify(p.attrs.alt||"")}`}}})}),l=n.map(p=>`    ${s(p.id)}: { type: ControlType.${p.type==="image"?"ResponsiveImage":p.type==="url"?"Link":"String"}, title: ${JSON.stringify(p.label)}${p.type==="textarea"?", displayTextArea: true":""}${p.type==="text"||p.type==="textarea"?`, defaultValue: ${JSON.stringify(p.value)}`:""} },`).join(`
`);return`import { addPropertyControls, ControlType${a?", useIsStaticRenderer":""} } from "framer"
${a?`import { useEffect, useRef } from "react"
`:""}
const css = \`
${nr(ht(e))}
\`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ${t}(props) {
${a?`    const ref = useRef(null)
    const onCanvas = useIsStaticRenderer()

    useEffect(() => {
        const root = ref.current
        if (!root || onCanvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return
${Kt(e.motions,{scope:"root",pad:"        "})}
    }, [])

`:""}    return (
        <div style={{ width: "100%", ...props.style }}>
${e.fontLink?`            <link rel="stylesheet" href="${e.fontLink}" />
`:""}            <style>{css}</style>
${dt(a?{...i,attrs:{...i.attrs,ref:{expr:"ref"}}}:i,"            ")}
        </div>
    )
}
${n.length?`
addPropertyControls(${t}, {
${l}
})
`:""}`}function Ql(e,t){let{tree:o,slots:n}=tn(e,24),a=u=>u.replace(/\{\{|\{%/g,h=>h.replace("{","&#123;")),s=u=>`section.settings.${u}`,i=on(o,{text:u=>({code:`{{ ${s(u)} | escape }}`,inline:!0}),link:u=>`{{ ${s(u)} | default: '#' }}`,image:u=>{let h=u.attrs.class?pt(u.attrs.class):"";return{code:`{% if ${s(u.slot)} != blank %}{{ ${s(u.slot)} | image_url: width: ${Math.min(2400,Math.max(400,(u.box?.[0]||600)*2))} | image_tag: loading: 'lazy'${h?`, class: '${h}'`:""} }}{% else %}{{ 'image' | placeholder_svg_tag${h?`: '${h}'`:""} }}{% endif %}`}}}),l=t.slice(0,25),p=u=>u.replace(/\s+/g," ").trim(),c={name:l,tag:"div",settings:n.map(u=>u.type==="image"?{type:"image_picker",id:u.id,label:u.label}:u.type==="url"?{type:"url",id:u.id,label:u.label}:{type:u.type,id:u.id,label:u.label,default:p(u.value)}),presets:[{name:l}]},d=u=>typeof u=="string"?a(u):u.kids?{...u,kids:u.kids.map(d)}:u;return`${tr(e)}${ct(d(i)).replace(/&amp;#123;/g,"&#123;")}

{% stylesheet %}
${ht(e)}
{% endstylesheet %}
${e.motions?.length?`
{% javascript %}
${or(e)}
{% endjavascript %}
`:""}
{% schema %}
${JSON.stringify(c,null,2)}
{% endschema %}
`}var ec={view:["Scroll into view","Appear"],load:["Page load","Appear"],hover:["Hover","Hover"],loop:["Page load, with repeat on","Loop"],scroll:["While scrolling in view","Scroll Transform"]},Ye=e=>e.split(" ").map(t=>/^[A-Z0-9]{2,}/.test(t)?t:t.toLowerCase()).join(" "),Qs=e=>`${/^([aeiou]|FAQ|SVG)/i.test(e)?"an":"a"} ${e}`;function sn(e,t){let o=[...new Set((e.colours||[]).slice(0,6))],n=(e.fonts||[])[0],a=e.motion||[],s=e.lead||e,i=e.lead&&!Ye(s.name).includes(Ye(e.name));return`Build ${Qs(Ye(i?e.name:s.name))} for my site${i?` with this effect: ${Ye(s.name)}`:""}.

What ${i?"the effect":"it"} is: ${s.says||Qs(Ye(s.name))}${s.aka?.length?` Also called: ${s.aka.join(", ")}.`:""}
${e.found?.length?`
Visual details
${e.found.slice(0,5).map(l=>`- ${l.name}: ${l.says}`).join(`
`)}
`:""}${a.length?`
Motion
${a.slice(0,6).map(l=>{let p=ge(l);return l.scene?`- ${l.name} ${l.scene.over?"on top of":l.scene.behind?"behind":"among"} the content${l.scene.engine?`, drawn by ${l.scene.engine}`:""}. ${l.says} I will attach a storyboard of it.${l.scene.palette?` Its colours, row by row from the top left, six in a row: ${l.scene.palette.join(" ")}.`:""}`:`- ${l.name}. ${p.when}. ${p.changes.slice(0,3).map(([c,d,u])=>`${c} from ${d} to ${u}`).join(", ")}${p.duration&&!l.guessTiming?`, ${p.duration}, ${l.easing}`:""}${p.stagger?`, ${p.stagger} between items`:""}`}).join(`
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
${an(t).trim()}
\`\`\`
`:""}`}var tc=e=>ie[e.id].js.replace("COLOURS_HERE",(e.scene?.palette||sr).join(" ")),oc=(e,t,o)=>{let n=`${o||"part"}-scene`,a=ie[t.id],s=i=>i.replace(/\.scene\b/g,`.${n}`).replace('class="scene"',`class="${n}"`);return`<div class="${n}-box">
${s(a.html)}

${e.trim()}

</div>

<style>
${s(a.css).replace(/\n\s*min-height: 100vh;/,"")}
/* The part lets the scene shine through. */
.${n}-box > .${o} {
  background: none;
}
</style>
<script>
{
${s(tc(t))}
}
<\/script>
`};function Me(e,t,o,{keep:n=!1,scene:a=null,page:s=!1}={}){let i=Jl(n?t:Zs(t)),l=e.name,p=Le(i.name)||"Section",c=o==="prompt"?[]:i.fontNotes,d=(h,m,w,f,g=[])=>({code:h,lang:m,file:w,steps:f,notes:[...g,...c]});if(o==="prompt")return d(sn(e,i),"text",`${i.name}-prompt.txt`,["Copy the prompt.","Paste it into Claude, ChatGPT, Cursor, v0, Lovable or any other AI builder.","Add one line about your own content before you send it."]);if(o==="react")return d(Kl(i,p),"jsx",`${p}.jsx`,[`Save it as ${p}.jsx in your components folder.`,`Import it and place <${p} /> where you want it.`]);let u=()=>a?oc(an(i),a,i.name):an(i);if(o==="webflow"){let h=u();return d(h,"html",`${i.name}-webflow.html`,["Drag a Code Embed element onto the page.","Paste the code and press Save & Close.","Publish or preview to see it. The canvas may show a plain box instead."],[h.length>nn?`This code has ${Jt(h.length)} characters. A Webflow embed takes ${Jt(nn)}, so pick a smaller piece.`:`${Jt(h.length)} of ${Jt(nn)} characters allowed in one embed.`,"Code Embed needs a paid Site plan or a paid Workspace."])}return o==="framer"?d(Zl(i,p),"jsx",`${p}.tsx`,["In Framer, open Assets, then Code, and create a new component.","Replace everything in the file with this code and save.","Drag the component onto the page and set its width to Fill.","Edit the texts, links and pictures in the right-hand panel."],["Phone styles follow the browser width, so check them in the published preview."]):o==="shopify"?d(Ql(i,l),"liquid",`${i.name}.liquid`,["In Shopify admin, open Online Store, then Themes. Duplicate the theme first.",`Choose Edit code. In the sections folder, add ${i.name}.liquid.`,"Paste the code and save.",`Open Customize, press Add section and pick \u201C${l.slice(0,25)}\u201D.`],["Texts, links and pictures can be edited in the theme editor."]):o==="wordpress"?d(`<!-- wp:html -->
${u().trim()}
<!-- /wp:html -->
`,"html",`${i.name}-wordpress.html`,["Open the page in the block editor and click an empty line.","Paste. It turns into a Custom HTML block by itself.","With Elementor, drag in an HTML widget and paste the same code."],["WordPress removes style and script tags for users who are not allowed to post raw HTML. An administrator account can."]):o==="wix"?d(ut(u().trim(),l),"html",`${i.name}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML.","Choose Code, paste this and press Update.",`Stretch the frame to full width and make it about ${t.size[1]}px tall.`],["Wix shows it inside a frame with a fixed height, so set the phone height separately."]):d(s?ut(u().trim(),l):u(),"html",`${i.name}.html`,["Paste it where the part should appear.",`All class names start with \u201C${i.name}\u201D, so they should not clash with your own styles.`])}var rn=e=>{let t=Q(e.frames?.[0]||{}),o=e.frames?.[0]||{},n=[],a=(i,l)=>`${Math.round(i*10)/10}${l}`;o.opacity!=null&&+o.opacity!=1&&n.push(`Opacity ${o.opacity}`),t.x&&n.push(`Offset X ${a(t.x,t.unitX)}`),t.y&&n.push(`Offset Y ${a(t.y,t.unit)}`),Math.abs(t.scaleX-1)>.001&&n.push(`Scale ${Math.round(t.scaleX*100)/100}`),t.rotate&&n.push(`Rotate ${Math.round(t.rotate)}\xB0`);let s=o.filter?.match(/blur\(([\d.]+)px/);return s&&+s[1]&&n.push(`Blur ${s[1]}px`),n},ar=e=>rn({frames:[e.frames?.[e.frames.length-1]||{}]}),nc=["far left","left","left of the middle","right of the middle","right","far right"],ac=["Top","Upper middle","Lower middle","Bottom"];function sc(e){let t=e.scene,o=t.palette||[],n=e.id==="video-loop",a=Vo(e).map(([s,i])=>`- ${s}: ${i}`).join(`
`);return`Recreate this ${n?"background video":"animated scene"} for my site. I will attach the storyboard picture: six frames in order, from start to end.

What it is
- Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
- In plain words: ${e.says}
${a}
${o.length?`
Colours by place, read from the film
${ac.map((s,i)=>`- ${s}: ${o.slice(i*6,i*6+6).map((l,p)=>`${l} ${nc[p]}`).join(", ")}`).join(`
`)}
`:""}
How it should behave
- It fills its section, sits ${t.over?"above the background and lets clicks through":"behind the text"} and never blocks reading.
- ${n?"It plays without sound, loops, and has a poster picture for the first moment.":t.moves==="scroll"?"It stands still until the page scrolls. Scrolling drives it: frame 1 is the start of the scroll, frame 6 the end.":"It moves slowly by itself and leans a little toward the pointer."}
- It pauses while it is off screen, and stands still for people who prefer reduced motion.

How to build it
${n?`- Use a video element with autoplay, muted, loop and playsinline. Ask me for the file.
- Keep the file under 5 MB, as MP4 and WebM.`:`- Use ${/three/i.test(t.engine||"")?"three.js, as the original does":"WebGL or canvas"}. If the storyboard shows a real object, ask me for a 3D model and use a simple shape until I send it.
- Draw light, glow and colour in a shader, not with pictures.
- Limit the pixel ratio to 2 and keep it at 60 frames a second on a normal laptop.`}
- Match the storyboard in composition, light and mood. Use my own words, logo and objects.
`}function ln(e,t){if(e.scene)return sc(e);let o=ge(e),n=me(e),a=rn(e),s=ar(e),i=e.frames?.length||ie[e.id]?go(e):"",l=e.trigger==="hover"||e.trigger==="press"?"":wo(e)||ie[e.id]?.js||"",p=t&&t.w>700,c=(u,h)=>h?`- ${u}: ${h}
`:"",d={view:"Play it once, the first time the element is about 20% inside the screen.",load:"Play it once when the page is ready.",hover:"Play it on pointer enter and reverse it smoothly on pointer leave. Give keyboard focus the same effect.",press:"Play it on pointer down and reverse it on release.",loop:"Run it without stopping. Pause it while the element is off screen.",scroll:"Tie the progress to the scroll position. It must run backward when the visitor scrolls up.",state:"Play it when the state changes, for example after a click.",pointer:"Follow the pointer while it is near, and return to rest when it leaves."}[e.trigger]||"Play it when the page is ready.";return`Recreate this animation for my site.

What it is
- Name: ${e.name}${e.aka?.length?` (also called ${e.aka.join(", ")})`:""}
- Type: ${ue(e).join(", ")}
- In plain words: ${e.says}

${t?`How the element looks
${c("Element",`${Ye(t.name)}, about ${t.w} by ${t.h}px`)}${c("Background",t.bg)}${c("Text colour",t.fg)}${c("Type",t.font&&`${t.font}, ${t.size}px, weight ${t.weight}`)}${c("Corners",t.radius)}${c("Border",t.border)}${c("Shadow",t.shadow)}`:`How the element looks
- [describe your element, or paste a screenshot]
`}
How it behaves
- Trigger: ${o.when}. ${d}
${a.length?`- Start state: ${a.join(", ")}
`:""}${s.length?`- End state: ${s.join(", ")}
`:a.length?`- End state: its normal look, with no offset
`:""}${o.changes.length?`- What changes: ${o.changes.map(([u,h,m])=>`${u} from ${h} to ${m}`).join("; ")}
`:""}${c("Duration",o.duration&&`${o.duration}${e.guessTiming?" (an estimate, tune it by eye)":""}`)}${c("Delay",o.delay)}${c("Delay between items",o.stagger)}${c("Easing",o.easing&&`${o.easing}${o.feels?` (${o.feels})`:""}`)}- How sure these values are: ${n.label}. ${n.text}

On other screens
- ${p?"On phones, shorten long travel to about half and keep the same timing.":"Keep the same motion on phones. Nothing may cause sideways scrolling."}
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
${l?`
\`\`\`js
${l}
\`\`\`
`:""}`:""}`}function rc(e){let t=yo(e).match(/<motion\.div([\s\S]*?)>\n/)?.[1].trim().replace(/\n\s*/g,`
            `);return t?`import type { ComponentType } from "react"

export function with${Le(e.id)}(Component): ComponentType {
    return (props) => (
        <Component
            {...props}
            ${t}
        />
    )
}
`:""}var sr="#0f172a #1e293b #334155 #475569 #1e293b #0f172a #1e3a5f #155e75 #0e7490 #0891b2 #1d4ed8 #312e81 #312e81 #1d4ed8 #0891b2 #0e7490 #155e75 #1e3a5f #0f172a #1e293b #475569 #334155 #1e293b #0f172a".split(" ");function ic(e,t,o,n){let a=e.id==="video-loop"?"Replace your-film.mp4 with the address of your own film.":"Change the colours on the first line of the script to your own.";return t==="wordpress"?[`<!-- wp:html -->
${o}
<!-- /wp:html -->
`,"html",`${n}-wordpress.html`,["Paste this on an empty line inside the section, in the block editor.",a]]:t==="framer"?[`${o}
`,"html",`${n}-framer.html`,["Add an Embed component, choose HTML and paste this.","Place it behind the content and set its width and height to Fill.",a]]:t==="wix"?[ut(o,e.name),"html",`${n}-wix.html`,["Press Add Elements, then Embed Code, then Embed HTML, and paste this.","Stretch it and send it to the back.",a]]:t==="shopify"?[`${o}
`,"html",`${n}.liquid`,["In the theme editor, add a Custom Liquid section and paste this.",a]]:[`${o}
`,"html",`${n}.html`,["Drop a Code Embed inside the section, as its first element, and paste this.",a]]}function lc(e){let t=l=>l[0].toUpperCase()+l.slice(1),o=(e.easing||"").match(/cubic-bezier\(([^)]*)\)/),n=o?`Custom bezier, ${o[1].replace(/\s*,\s*/g,", ")}`:{linear:"Linear",ease:"Custom bezier, 0.25, 0.1, 0.25, 1","ease-in":"Ease in","ease-out":"Ease out","ease-in-out":"Ease in and out"}[e.easing]||"Gentle spring, the closest ready-made one",a={hover:"While hovering",press:"While pressing"}[e.trigger]||"After delay, 1ms",s=e.frames.some(l=>l.clipPath||l.filter||l.strokeDashoffset),i=e.frames.length>2?e.frames.slice(1,-1).map((l,p)=>`
Frame between ${p+1}
- ${t(qe(l))}
`).join(""):"";return`${e.name} in Figma

Frame Start
- ${t(qe(e.frames[0]))}
${i}
Frame End
- ${t(qe(e.frames.at(-1)))}

Connection
- Trigger: ${a}
- Action: Navigate to the next frame
- Animation: Smart animate
- Curve: ${n}
- Duration: ${e.duration||600}ms${i?" in total, shared by all steps":""}
${e.stagger?`- More items: add a frame for each one, ${Math.round(e.stagger)}ms later
`:""}${e.iterations===-1?`- To repeat it: connect End back to Start with After delay
`:""}${/^(view|scroll)$/.test(e.trigger)?`- Figma cannot start it when it scrolls into view. After delay plays it when the frame opens
`:""}${s?`- Smart animate covers position, size, opacity, rotation and fill. Show other changes with a mask or a second layer
`:""}`}function Ce(e,t,{look:o,lifted:n,keep:a}={}){let s=fo(e),i=e.frames?.length||e.id==="count-up"||ie[e.id]?go(e):"",l=wo(e)||(ie[e.id]?.js&&!e.frames?.length?ie[e.id].js:""),p=!e.frames?.length&&ie[e.id],c=/^import /m.test(l),d=`${i?`<style>
${i}
</style>`:""}${l?`
<script${c?' type="module"':""}>
${c?l.replace(/from "(lenis|lottie-web)"/,'from "https://esm.sh/$1"'):l}
<\/script>`:""}`.trim(),u=e.guessTiming?["The start state is exact. The time and speed curve are inferred, because they sit inside JavaScript. Use Record motion to measure them."]:e.scene?[e.id==="video-loop"?"The film itself belongs to the site. Use your own file.":"A starting point, not the code of the site: a moving colour field in the colours of this scene. For the objects in it, use the AI prompt with the storyboard."]:p&&e.source!=="Reference"?["Reconstructed. This is a standard way to build the effect, not the code of the site."]:[],h=ge(e),m=rn(e),w=ar(e),f=ec[e.trigger],g=x=>x.replace("COLOURS_HERE",(e.scene?.palette||sr).join(" ")),b=(x,$,k,v)=>({code:g(x),lang:$,file:k,steps:v,notes:u});if(p?.html&&/-scene$|^video-loop$/.test(e.id)&&!/^(prompt|page|css|js|react)$/.test(t))return b(...ic(e,t,`${p.html}
${d}`,s));let y=[m.length&&`Start: ${m.join(", ")}`,w.length&&`End: ${w.join(", ")}`,h.duration&&`Duration ${h.duration}`,h.easing&&`Easing ${h.easing}`,h.stagger&&`Stagger ${h.stagger}`].filter(Boolean).join(". ");if(t==="prompt"||!d)return b(ln(e,o),"text",`${s}-prompt.txt`,["Copy the prompt and paste it into your AI tool.","Say which element should move."]);if(t==="js")return b(Un(e)+`
`,"js",`${s}.js`,[p?"Use it with the HTML and CSS from the other tabs.":`Give your element the class \u201C${s}\u201D.`,"Load the file at the end of the page. No library needed"+(c?", apart from the one on the first line.":".")]);if(t==="react")return b(Gn(e)+`
`,"jsx",`${Le(e.id)}.jsx`,["Save it in your components folder and wrap your element in it.",...c?["Install the package on the first line once."]:["It needs no extra package."]]);if(t==="motion")return b(yo(e)+`
`,"jsx",`${Le(e.id)}.motion.jsx`,["Install it once: npm install motion. This is the new name of Framer Motion.","Wrap your element in the component below."]);if(t==="figma")return b(lc(e),"text",`${s}-figma.txt`,["Put your element in a frame and name the frame Start. Duplicate the frame and name it End. Keep the layer names the same.","Set the values below in each frame.","Open the Prototype tab, drag a connection from Start to End and enter the settings.","Press Play to test it. It runs in the prototype, not on a live website."]);if(t==="page")return b(dc(e,{lifted:n,keep:a,tag:d}),"html",`${s}.html`,["Open the file in any browser. HTML, CSS and JavaScript are all inside."],n);if(t==="gsap")return b(Wn(e)+`
`,"js",`${s}.gsap.js`,["Load GSAP on the page first.",`Give your element the class \u201C${s}\u201D.`]);if(t==="webflow")return b(d+`
`,"html",`${s}.html`,[`Select your element and give it the class \u201C${s}\u201D.`,"Drop a Code Embed on the page and paste this code.",...f&&y?[`To build it without code, open Interactions, choose \u201C${f[0]}\u201D and enter: ${y}.`]:[]]);if(t==="framer"){let x=p?"":rc(e);return b((x||d)+`
`,x?"jsx":"html",`with${Le(e.id)}.tsx`,[...f&&y?[`Without code: select the layer, add an effect, choose ${f[1]} and enter: ${y}.`]:[],...x?["With code: create an override file in Assets, then Code, and paste this.",`Select the layer, open Code Overrides and pick with${Le(e.id)}.`]:["Add an Embed component and paste this code."]])}return t==="shopify"?b(d+`
`,"html",`${s}.liquid`,["In the theme editor, add a Custom Liquid section to the page.","Paste this code.",`Add the class \u201C${s}\u201D to the element that should move.`]):t==="wordpress"?b(`<!-- wp:html -->
${d}
<!-- /wp:html -->
`,"html",`${s}-wordpress.html`,["Paste this on an empty line in the block editor.",`Select the block that should move. Under Advanced, add \u201C${s}\u201D to Additional CSS class(es).`,`With Elementor, put \u201C${s}\u201D in Advanced, then CSS Classes.`]):t==="wix"?b(i+`
`,"css",`${s}.css`,[`In Wix Studio, turn on code and add this to global.css. Then give your element the custom class \u201C${s}\u201D.`,`In the classic Wix editor, open Animations & Effects and use these values: ${y||e.name}.`]):b((e.trigger==="hover"||!l?i:`${i}

/* JavaScript
${l.replace(/\*\//g,"* /")}
*/`)+`
`,"css",`${s}.css`,[`Give your element the class \u201C${s}\u201D.`,...l?["Put the JavaScript part in a script tag at the end of the page."]:[]])}function cc(e,t){let o=/^(CSS animation|Hover rule)$/.test(t.source),n=t.id,a=s=>{if(!s||typeof s=="string"||!s.attrs)return s;let{"data-el":i,...l}=s.attrs;return i!=null&&!o&&(l["data-motion"]=n),{...s,attrs:l,kids:s.kids?.map(a)}};return{...e,name:"element",css:e.css.map(s=>({...s,selector:s.selector.replace(/\.stage\b/g,".element")})),tree:a(rr(e.tree)),motions:o?[]:[{key:n,name:t.name,trigger:{state:"load",press:"hover"}[t.trigger]||t.trigger,frames:t.frames,duration:t.duration||600,delay:Math.round(t.delay||0),stagger:Math.round(t.stagger||0),easing:t.easing||"ease-out",loop:t.iterations===-1,direction:t.direction,guess:!!t.guessTiming}]}}var rr=e=>!e||typeof e=="string"||!e.attrs?e:{...e,attrs:e.attrs.class?{...e.attrs,class:e.attrs.class.replace(/\bstage\b/g,"element")}:e.attrs,kids:e.kids?.map(rr)};function dc(e,{lifted:t,keep:o,tag:n}){let a=fo(e),s=e.on&&pc(e.on)||e.name;if(t&&e.frames?.length)return ut(`<style>body { margin: 0; min-height: 100vh; display: grid; align-content: center; padding: ${e.trigger==="scroll"?"100vh 40px":"40px"}; box-sizing: border-box; }</style>
${Me({name:e.name},cc(t,e),"html",{keep:o}).code.trim()}`,e.name);let i=ie[e.id],l=s.split(/\s+/).slice(0,8),p=e.stagger>0||e.pieces>2,c=p?`<p class="row">${l.map((d,u)=>`<span class="${a}" style="--i: ${u}">${be(d)}</span>`).join(" ")}</p>`:e.id==="marquee"?`<div class="marquee-frame"><div class="marquee">${"<span>Your logos or words</span>".repeat(8)}</div></div>`:e.id==="count-up"?`<span data-count="${pt(e.numbers?.[1]||"1,200")}">${be(e.numbers?.[1]||"1,200")}</span>`:`<div class="box ${a}">${e.onChild?`<span>${be(e.name)}</span>`:be(e.name)}</div>`;return ut(`<style>
body { font: 500 18px/1.5 system-ui, sans-serif; color: #171717;${i&&!/^(magnetic|custom-cursor)$/.test(e.id)?"":" min-height: 100vh; display: grid; place-content: center;"} }
${e.id==="magnetic"?`.magnetic { padding: 14px 26px; border: 0; border-radius: 99px; background: #171717; color: #fff; font: inherit; }
`:""}${e.trigger==="scroll"&&!i?`body { padding: 100vh 0; }
`:""}.box { padding: 28px 40px; border-radius: 12px; background: #f1f1f1; }
.row span { display: inline-block; }
.marquee span { margin-right: 48px; white-space: nowrap; }
</style>
${e.id==="custom-cursor"?`<p>Move the pointer here</p>
`:""}${i?i.html:c}
${n}`,e.name)}var pc=e=>/^[a-z][a-z0-9-]*$/.test(e)?"":e,Te=e=>{let t=!e.frames?.length&&ie[e.id],o=[["css","CSS"],["js","JavaScript"],["react","React"],["motion","Framer Motion"],["gsap","GSAP"],["page","HTML page"]];return e.frames?.length||e.id==="count-up"?o:t?o.filter(([n])=>n==="gsap"||n==="motion"?t[n]:!0):[]},ir=e=>Te(e).length?[["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],...e.frames?.length>1&&!e.scene?[["figma","Figma"]]:[]]:[];function Zt(e,t){let o=e.id,n=`.${o}${e.pseudo||""} {
${e.css.split(`
`).map(s=>"  "+s).join(`
`)}
}
`,a=(s,i,l,p)=>({code:s,lang:i,file:l,steps:p,notes:[]});if(t==="css")return a(n,"css",`${o}.css`,[`Give your element the class \u201C${o}\u201D.`]);if(t==="react"){let s=e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(Boolean).map(i=>{let l=i.indexOf(":");return`  ${i.slice(0,l).trim().replace(/^-(webkit)-/,"$1-").replace(/-(\w)/g,(c,d)=>d.toUpperCase()).replace(/^webkit/,"Webkit")}: ${JSON.stringify(i.slice(l+1).trim())},`});return a(`const style = {
${s.join(`
`)}
};

<div style={style}>\u2026</div>
`,"jsx",`${o}.jsx`,["Spread the style onto your own element."])}return t==="platform"?a(`<style>
${n}</style>
`,"html",`${o}.html`,[`Give your element the class \u201C${o}\u201D.`,"Webflow: paste this in a Code Embed on the same page.","WordPress: paste only the CSS in Appearance, Customize, Additional CSS. Add the class under Advanced.","Shopify: paste it in a Custom Liquid section.","Wix Studio: paste only the CSS in global.css.","Framer: add an Embed or a code component, because layers cannot take a class."]):a(`Give my element this look.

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
`,"text",`${o}-prompt.txt`,["Copy the prompt and paste it into your AI tool."])}var lr=[["prompt","AI prompt"],["css","CSS"],["react","React"],["platform","Site builders"]];var mt=e=>e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"");var hc=String.raw`(() => {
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
})()`,uc=e=>JSON.stringify(e).replace(/</g,"\\u003c"),cn=(e,t,{bg:o,w:n,pad:a})=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;overflow:hidden;background:${o}}#stage{width:${n+a[0]*2}px;padding:${a[1]}px ${a[0]}px;box-sizing:border-box}#stage>.fit{width:${n}px;max-width:none}#stage *,#stage *::before,#stage *::after{animation:none!important;transition:none!important}</style></head><body><div id="stage"><div class="fit">${e}</div></div><script id="data" type="application/json">${uc(t)}<\/script><script>${hc}<\/script></body></html>`,cr=e=>/^[a-z0-9#(),.%\s/-]+$/i.test(e||"")?e:"#fff",dr=e=>{let t=(e.frames||[]).map(n=>Q(n)),o=(n,a)=>a==="%"?Math.abs(n)*1.2:Math.abs(n);return[Math.min(90,20+Math.max(0,...t.map(n=>o(n.x,n.unitX)))),Math.min(90,20+Math.max(0,...t.map(n=>o(n.y,n.unit))))].map(Math.round)},pr="width:220px;height:120px;border-radius:10px;background:#171717";function hr(e){let t=(o,n=320,a=160)=>({body:`<div style="width:${n}px;height:${a}px;display:grid;place-items:center;font:600 34px/1.2 Inter,system-ui,sans-serif;color:#171717;letter-spacing:-.02em">${o}</div>`,w:n,bg:"#fafafa",pad:[20,20]});if(e.id==="marquee")return t(`<div style="width:320px;overflow:hidden"><div data-el="0" style="display:flex;width:max-content">${Array.from({length:16},(o,n)=>`<i style="flex:none;width:72px;height:44px;margin-right:14px;border-radius:8px;background:${n%8%3?"#171717":"#9a9a9a"}"></i>`).join("")}</div></div>`);if(e.id==="line-draw")return t('<svg width="220" height="90" viewBox="0 0 220 90" fill="none" stroke="#171717" stroke-width="5" stroke-linecap="round"><path data-el="0" pathLength="1" stroke-dasharray="1" d="M8 70C40 8 70 8 84 48s44 34 62-6 46-34 66-6"/></svg>');if(e.id==="count-up")return t('<span data-el="0" style="font-variant-numeric:tabular-nums">1,200</span>');if(/^(spin|loading)$/.test(e.id))return t('<i data-el="0" style="width:52px;height:52px;border-radius:50%;border:6px solid #d0d0d0;border-top-color:#171717;box-sizing:border-box"></i>');if(/shimmer|gradient-shift/.test(e.id))return t(`<i data-el="0" style="width:260px;height:64px;border-radius:10px;background:linear-gradient(90deg,${e.id==="shimmer"?"#e2e2e2 25%,#f8f8f8 40%,#e2e2e2 60%":"#171717,#8a8a8a,#e2e2e2,#171717"}) 0 0/300% 100%"></i>`);if(/^hover-underline$/.test(e.id))return t('<span style="display:grid">A link<i data-el="0" style="height:3px;background:#171717;transform-origin:left"></i></span>');if(/^text-|typewriter/.test(e.id)){let o=e.id==="text-split"||e.id==="text-mask"?"One word at a time".split(" "):["Words you can read"];return t(`<span style="display:flex;gap:.26em">${o.map((n,a)=>`<span style="display:block;${e.id==="text-mask"?"overflow:hidden":""}"><b data-el="${a}" style="display:block;font-weight:600">${n}</b></span>`).join("")}</span>`,360)}return e.stagger?t(`<span style="display:flex;gap:12px">${[0,1,2,3].map(o=>`<i data-el="${o}" style="width:62px;height:88px;border-radius:9px;background:#171717"></i>`).join("")}</span>`):t(`<i data-el="0" style="${e.id==="progress-bar"?"width:280px;height:8px;border-radius:8px;background:#171717;transform-origin:left":/ping|orbit|bounce|blink/.test(e.id)?"width:36px;height:36px;border-radius:50%;background:#171717":/colour/.test(e.id)?pr.replace("#171717","#e8e8e8"):pr}"></i>`)}var mc=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;"),ft=e=>!!(e.frames?.length||e.numbers||e.typed);function mr({motion:e,stage:t,thumb:o,recording:n}){let a=n?n.lifted:t?.lifted,s=n?n.look:t?.look;if(a)return{body:Me({name:"Stage"},{...a,motions:[]},"html",{keep:!0}).code,w:a.size[0],h:a.size[1],view:a.view,bg:cr(s?.behind),pad:n?[32,32]:dr(e),real:!0};if(e?.source==="Reference")return{...hr(e),h:160,sample:!0};if(o&&e&&!t?.hidden&&!t?.missing){let i=Math.min(s?.w||e.w||360,1200);return{body:`<img data-el="0" alt="" src="${mc(o)}" style="display:block;width:${i}px;height:auto">`,w:i,h:s?.h||e.h||200,bg:cr(s?.behind),pad:dr(e),picture:!0}}return e&&t?{...hr(e),h:160,stand:t.hidden?"hidden on the page right now":t.big?"too large to copy":"not on the page right now"}:null}var ur=e=>({id:e.id,trigger:e.trigger,frames:e.frames,duration:e.duration,delay:e.delay,easing:e.easing,stagger:e.stagger,iterations:e.iterations,direction:e.direction,source:e.source,pseudo:e.pseudo||"",numbers:e.numbers,typed:e.typed});function fr(e){let t=e.data.recording,o=mr({recording:t});return cn(o.body,{tracks:t.tracks,from:t.from,to:t.to,full:t.full,auto:!0},o).replace("<head>",`<head><title>${e.name.replace(/[<&]/g,"")}</title>`).replace("</body>",`<button style="position:fixed;right:16px;bottom:16px;font:500 14px system-ui;padding:9px 14px;border:0;border-radius:8px;background:#171717;color:#fff;cursor:pointer" onclick="postMessage({cmd:'replay'},'*')">Replay</button></body>`)}function fc({html:e,c:t,h:o,p:n,label:a,onPick:s}){let i=H(null),l=H(null),[p,c]=C(0),[d,u]=C(null),h=t.w+t.pad[0]*2,m=o||t.h+t.pad[1]*2,w=p?Math.min(1,Math.max(p/h,Math.min(1,52/m))):1;return R(()=>{let f=new ResizeObserver(([g])=>c(g.contentRect.width));return f.observe(i.current),()=>f.disconnect()},[]),R(()=>{let f=g=>{let b=l.current?.contentWindow;!b||g.source!==b||(g.data?.ready&&b.postMessage({html:e(n)},"*"),g.data?.still&&u(g.data.t))};return addEventListener("message",f),()=>removeEventListener("message",f)},[e]),r("li",{children:r("button",{type:"button",onClick:()=>s(d||0),children:[r("span",{class:"strip-view",ref:i,style:{height:`${Math.min(96,Math.max(44,Math.round(m*w)))}px`,background:t.bg},children:p>0&&r("iframe",{ref:l,title:a||"Between",src:"preview.html",tabIndex:-1,loading:"lazy",style:{width:`${Math.max(h,t.view?.[0]||0)}px`,height:`${Math.max(m,t.view?.[1]||0)}px`,transform:`scale(${w})`,left:`${Math.max(0,(p-h*w)/2)}px`,top:`${Math.max(0,(44-m*w)/2)}px`}})}),r("span",{children:[r("b",{children:a}),d==null?"":gr(d)]})]})})}var gr=e=>e<9950?`${(e/1e3).toFixed(2)}s`:`${(e/1e3).toFixed(1)}s`;function Qt({motion:e,stage:t,thumb:o,recording:n,tall:a,waiting:s}){let i=H(null),l=H(null),[p,c]=C(0),[d,u]=C(0),[h,m]=C({t:0,total:1,on:!1}),[w,f]=C(1);R(()=>{let S=new ResizeObserver(([M])=>c(M.contentRect.width));return S.observe(i.current),()=>S.disconnect()},[]);let g=ee(()=>mr({motion:e,stage:t,thumb:o,recording:n}),[e,t,o,n]),b=ee(()=>g&&cn(g.body,n?{tracks:n.tracks,from:n.from,to:n.to,full:n.full,auto:!matchMedia("(prefers-reduced-motion: reduce)").matches}:{motion:ur(e),auto:!matchMedia("(prefers-reduced-motion: reduce)").matches},g),[g]),y=ee(()=>g&&(S=>cn(g.body,{motion:ur(e),still:S},g)),[g]),x=g&&!n&&e?g.body.length>26e4?[0,.5,1]:Jo:[],$=(S,M)=>l.current?.contentWindow?.postMessage({cmd:S,...M},"*");if(R(()=>{u(0),f(1);let S=M=>{!l.current||M.source!==l.current.contentWindow||(M.data?.ready&&l.current.contentWindow.postMessage({html:b},"*"),M.data?.player&&(M.data.h?u(Math.min(5e3,M.data.h)):m(M.data)))};return addEventListener("message",S),()=>removeEventListener("message",S)},[b]),!g)return r("div",{class:"player",children:r("div",{class:"player-view player-empty",ref:i,children:s?r("p",{role:"status",children:"Copying the element from the page"}):r("p",{children:"The element is not on the page right now, so it cannot be shown."})})});let k=g.w+g.pad[0]*2,v=d||g.h+g.pad[1]*2,j=n||g.sample||g.stand?0:e?.id==="marquee"?.7:v*(p/k)<70?Math.min(.6,90/v):0,T=p?Math.min(1,Math.max(j,p/k),(a?460:300)/v):1,F=h.total||1;return r("div",{class:"player",children:[r("div",{class:"player-view",ref:i,style:{height:`${Math.max(90,Math.round(v*T))}px`,background:g.bg},children:p>0&&r("iframe",{ref:l,title:"Motion preview",src:"preview.html",tabIndex:-1,style:{width:`${Math.max(k,g.view?.[0]||0)}px`,height:`${Math.max(v,g.view?.[1]||0)}px`,transform:`scale(${T})`,left:`${Math.max(0,(p-k*T)/2)}px`,top:`${Math.max(0,(90-v*T)/2)}px`}},b.length+(g.real?"r":"s"))}),r("div",{class:"player-line",children:[r("input",{type:"range",min:"0",max:Math.round(F),value:Math.round(h.t),"aria-label":"Position in the animation",onInput:S=>$("seek",{t:+S.currentTarget.value})}),r("output",{children:gr(h.t)})]}),r("div",{class:"player-bar",children:[r(P,{small:!0,primary:!0,icon:h.on?"pause":"play",onClick:()=>$(h.on?"pause":"play"),children:h.on?"Pause":"Play"}),r(P,{small:!0,quiet:!0,icon:"repeat",onClick:()=>$("replay"),children:"Replay"}),r(P,{small:!0,quiet:!0,icon:"undo","data-tip":"Back to how it normally looks",onClick:()=>{$("reset")},children:"Reset"}),r("span",{class:"grow"}),r(U,{items:[[1,"1\xD7"],[.25,"Slow"]],value:w,onChange:S=>{f(S),$("rate",{rate:S})},label:"Speed"})]}),d>0&&x.length>0&&r("ol",{class:"strip","aria-label":"Start to end",children:x.map((S,M)=>r(fc,{p:S,c:g,h:d,html:y,label:lt(M,x.length),onPick:re=>$("seek",{t:re})},S))},b.length),r("p",{class:"player-note",children:[g.stand?`The element is ${g.stand}. A plain shape shows the exact values.`:g.sample?"A neutral shape. Select an element on a page to see the motion on the real thing.":g.picture?`Played on a picture of the element${t?.big?", because it is too large or too complex to copy":""}.`:n?"Rebuilt from the values measured while you recorded.":`The real element from the page${T<.98?`, shown at ${Math.round(T*100)}%`:""}${k*T>p+2?" and cut at the side":""}.`,e?.trigger==="scroll"&&!g.sample?" On the site the scrollbar drives it. Here it plays by itself.":""]})]})}var wr=e=>/^(magnetic|custom-cursor|pin)$/.test(e.id);function yr({motion:e}){let t=H(null),o=ee(()=>Ce(e,"page").code,[e.id]);return R(()=>{let n=a=>{t.current&&a.source===t.current.contentWindow&&a.data?.ready&&t.current.contentWindow.postMessage({html:o},"*")};return addEventListener("message",n),()=>removeEventListener("message",n)},[o]),r("div",{class:"player",children:[r("iframe",{class:"try",ref:t,title:`Try: ${e.name}`,src:"preview.html"}),r("p",{class:"player-note",children:[e.id==="pin"?"Scroll inside the box to try it.":"Move the pointer inside the box to try it.",e.source==="Reference"?"":" This is the standard version, not the code of the site."]})]})}var D=e=>String(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"item",gc={"image/png":"png","image/webp":"webp","image/jpeg":"jpg","image/svg+xml":"svg","image/gif":"gif","image/avif":"avif","video/mp4":"mp4","video/webm":"webm"},wc=async e=>{try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)return null;let o=await t.blob();return o.size&&o.size<25e6?o:null}catch{return null}};async function gt(e,t,o){if(!o)return!1;let n=await wc(o),a=n&&gc[n.type];return a?(e.push({name:`${t}.${a}`,text:n}),!0):!1}var eo=()=>{let e=new Map;return t=>{let o=(e.get(t)||0)+1;return e.set(t,o),o>1?`${t}-${o}`:t}},xe=(e,t)=>t.map(o=>({...o,name:`${e}/${o.name}`})),yc=e=>{let t=new Map;for(let o of e){let n=o.name.split("/"),a=n.slice(0,-1).join("/")||".";(t.get(a)||t.set(a,[]).get(a)).push(n.at(-1))}return[...t].map(([o,n])=>`- ${o==="."?"Top level":`\`${o}/\``}: ${n.slice(0,8).join(", ")}${n.length>8?` and ${n.length-8} more`:""}`).join(`
`)},vc=e=>`# ${e.name}

${e.says}

${rt(e).map(([t,o])=>`- ${t}: ${o}`).join(`
`)}
- How sure: ${me(e).label}. ${me(e).text}
`;function Je(e,{look:t,lifted:o}={}){let n=[];for(let[a]of Te(e)){let s=Ce(e,a,{look:t,lifted:o,keep:!0});s.code.trim()&&n.push({name:s.file,text:s.code})}return n.push({name:"prompt.txt",text:ln(e,t)},{name:"about.md",text:vc(e)}),n}function bc(e){let t=eo();return(e.icons||[]).filter(o=>o.markup).slice(0,120).map(o=>({name:`${t(D(o.hint||(o.logo?"logo":"icon")))}.svg`,text:`${mt(o.markup)}
`}))}var vr=e=>(e.images||[]).filter(t=>/^https?:/.test(t.src)).slice(0,40);async function xc(e){let t=[];return await Promise.all(vr(e).map((o,n)=>gt(t,`picture-${String(n+1).padStart(2,"0")}`,o.src))),t.sort((o,n)=>o.name.localeCompare(n.name))}async function dn(e,{shot:t,pictures:o}={}){let n=[],a=(c,d)=>n.push({name:c,text:d}),s=eo();a("tokens/design-tokens.json",Oo(e)),a("tokens/variables.css",Ht(e)),a("tokens/_variables.scss",Fo(e)),a("tokens/tailwind.config.js",Lo(e)),a("tokens/tailwind-v4.css",Ro(e)),a("tokens/palette.json",Bo(e)),a("tokens/figma-variables.json",zo(e)),a("tokens/tokens-studio.json",Do(e)),a("components/components.css",No(e)),a("components/theme.jsx",Ho(e)),n.push(...xe("components/html",ja(e,"html")));for(let c of(e.motion||[]).filter(d=>Te(d).length).slice(0,24))n.push(...xe(`animations/${s(D(c.name))}`,Je(c)));n.push(...xe("assets/icons",bc(e)));let i=vr(e);i.length&&a("assets/pictures.md",`# Pictures on ${e.host}

These belong to the site or its photographers. Use them as reference and put your own in place.

${i.map(c=>`- ${c.w} by ${c.h}px: ${c.src}`).join(`
`)}
`);let l=o?await xc(e):[];n.push(...xe("assets/pictures",l));let p=await gt(n,"screenshots/page",t);return a("style-guide.html",Wo(e)),a("DESIGN.md",St(e,{full:!0})),n.sort((c,d)=>c.name.localeCompare(d.name)),n.push({name:"README.md",text:`# Design pack: ${e.site}

Read from ${e.url} on ${new Date().toISOString().slice(0,10)} with Whatsit.

## Start here

- Open \`style-guide.html\` in a browser to see everything on one page.
- Give \`DESIGN.md\` to an AI builder, or to a teammate.
- Link \`tokens/variables.css\` first, then \`components/components.css\`.

## What is inside

${yc(n)}

## Figma

- \`tokens/figma-variables.json\`: open the Variables window in Figma, make a collection and drag the file in. No plugin needed. Figma takes colours, numbers and font names this way.
- \`tokens/tokens-studio.json\`: for the free Tokens Studio plugin. It also carries text styles, shadows and borders.

## Good to know

- Values are measured on the live page. Check important ones before you build on them.
- Fonts, logos and pictures belong to their owners. This pack does not give you a licence for them.${p?"":`
- No screenshot is inside, because the page was not open when this pack was made.`}${o?`
- ${l.length} of ${i.length} pictures could be downloaded.`:""}
`}),xe("design-pack",n)}var pn=e=>{let t=e.data.recording;return JSON.stringify({app:"whatsit",kind:"motion-recording",name:e.name,page:{title:t.title,url:t.url},element:{name:t.target.name,selector:t.target.sel,text:t.target.text},recorded:t.began,lengthMs:t.full,playedRangeMs:[t.from,t.to],framesPerSecond:t.fps,screen:t.screen,note:e.note||"",motions:e.data.motion.map(o=>({name:o.name,trigger:o.trigger,facts:Object.fromEntries(rt(o)),keyframes:o.frames})),events:t.events,changes:t.changes,timeline:t.tracks.map(o=>({element:o.label,properties:o.props,keyframes:o.keys,...o.texts.length&&{text:o.texts}}))},null,2)+`
`};async function hn(e){let t=[{name:"recording.json",text:pn(e)}],o=eo();e.data.recording.lifted&&t.push({name:"replay.html",text:fr(e)});for(let n of e.data.motion)Te(n).length&&t.push(...xe(`code/${o(D(n.name))}`,Je(n,{look:e.data.recording.look})));for(let[n,a]of(e.data.frames||[]).entries())await gt(t,`frames/${String(n+1).padStart(2,"0")}-${Math.round(a.t)}ms`,a.src);return await gt(t,"preview",e.thumb),t}async function un(e){let t=e.data;if(e.kind==="style")return dn(t,{shot:e.thumb});if(e.kind==="recording")return hn(e);let o=[];if(await gt(o,"screenshot",t.src||e.thumb),e.kind==="motion"&&o.push(...Je(t,{look:t.stage?.look,lifted:t.stage?.lifted})),e.kind==="part"&&t.lifted){let n={...e,...t,name:e.partName||e.name};for(let a of["html","react"]){let s=Me(n,t.lifted,a,{keep:!0});o.push({name:s.file,text:s.code})}o.push({name:"prompt.txt",text:sn(n,t.lifted)}),t.figma?.svg&&o.push({name:"figma.svg",text:t.figma.svg});for(let[a,s]of(t.motion||[]).filter(i=>Te(i).length).entries())o.push(...xe(`animations/${a+1}-${D(s.name)}`,Je(s)))}if(e.film?.frames?.length>1)try{o.push({name:"storyboard.png",text:await Xe(e.film,e.name)})}catch{}if(e.kind==="look")for(let n of["css","react"]){let a=Zt(t,n);o.push({name:a.file,text:a.code})}return e.kind==="icon"&&t.markup&&o.push({name:`${D(e.name)}.svg`,text:`${mt(t.markup)}
`}),o.push({name:"README.md",text:`# ${e.name}

${e.says||""}

From [${e.title||e.host}](${e.url}), saved ${new Date(e.created||Date.now()).toISOString().slice(0,10)}.
${e.note?`
${e.note}
`:""}`}),o}var $c={site:"websites",section:"sections",component:"components",motion:"animations",recording:"recordings",style:"design-systems",extra:"effects-and-icons"};async function Mu(e,t,o){let n=[],a=eo();for(let s of t){let i=`${$c[o(s)]}/${a(D(`${s.name}-${s.host}`))}`;n.push(...xe(i,await un(s)))}return n.push({name:"README.md",text:`# ${e}

${t.length} ${t.length===1?"thing":"things"} from the Whatsit library.

${t.map(s=>`- ${s.name}, from ${s.url}`).join(`
`)}
`}),xe(D(e),n)}var to=[["any","Any tool"],["html","HTML"],["react","React"],["webflow","Webflow"],["framer","Framer"],["shopify","Shopify"],["wordpress","WordPress"],["wix","Wix"],["figma","Figma"]],br={html:["Give me one HTML file with the CSS in a style tag and the JavaScript in a script tag at the end of the body.","No build step and no framework. If a library is needed, load it from a CDN and say why.","Then tell me which lines to copy when I add it to a page I already have."],react:["Write it as React components, one file each, with props for texts, links and pictures.","Use the styling my project already has. If there is none, use plain CSS files.","Clean up every listener, observer and animation frame when a component leaves. It must work with server rendering, so touch window only inside effects."],webflow:["I will paste it into a Code Embed in Webflow, so give me one block with style, HTML and script together, under 50,000 characters.","Start all class names with one short prefix, so they do not clash with the classes of my site.","If Webflow Interactions can do the same motion, list the exact settings as well: trigger, start values, end values, duration and easing.","Remind me to test on the published page, because embeds do not run on the canvas."],framer:['Write one Framer code component in TypeScript with property controls for texts, colours and speed, using motion from "framer-motion".',"Set its width to fill. Show a still frame on the canvas and run the motion in preview only.","If a built-in Framer effect can do the same motion, list its settings as well."],shopify:["Write one section file in Liquid with a schema, so texts, links, pictures and colours can be edited in the theme editor. Give it a preset.","Put the CSS and JavaScript in the same file and limit both to the id of the section, so it can be used twice on a page.","Tell me to duplicate the theme first, and which folder the file goes in."],wordpress:["I will paste it into a Custom HTML block, or an HTML widget in Elementor, so give me one block with style, HTML and script together.","Start all class names with one short prefix. Do not rely on jQuery.","Tell me where to add the CSS class to an existing block instead, if that is enough."],wix:["I will paste it into an Embed HTML element in Wix, so give me one complete HTML document that works inside a frame.","It cannot see the page around it. Say how tall the frame should be on a computer and on a phone.","If Wix has a built-in animation that comes close, name it and list its settings."],figma:["I want this as a Figma prototype. Describe two frames, Start and End, with the same layer names, and the exact position, size, opacity, rotation and fill of every layer in each.","Then give the prototype connection: trigger, Smart animate, curve and duration in ms.","Figma cannot start motion when something scrolls into view, so use After delay for that."]},xr=(e,t)=>br[t]?`${e.trim()}

Where it goes: ${to.find(([o])=>o===t)[1]}
${br[t].map(o=>`- ${o}`).join(`
`)}
- If something above does not fit ${to.find(([o])=>o===t)[1]}, these lines come first.
`:e;var $r="prompt-for",kc=()=>{try{return localStorage.getItem($r)||"any"}catch{return"any"}};function oo(e){let[t,o]=C(kc),n=a=>{o(a);try{localStorage.setItem($r,a)}catch{}};return[xr(e,t),r("div",{class:"aim",children:[r("p",{class:"sub",id:"aim",children:"Where will you build it?"}),r("div",{class:"chips",role:"group","aria-labelledby":"aim",children:to.map(([a,s])=>r("button",{type:"button","aria-pressed":t===a,onClick:()=>n(a),children:s},a))})]}),t]}var _c="https://magicui.design/docs/components/",Sc="https://ui.aceternity.com/components/",Mc="https://www.reactbits.dev/",Cc="https://motion.dev/examples/",kr="https://scroll-driven-animations.style/",Tc="https://tympanus.net/codrops/tag/",Ic="https://threejs.org/examples/",ne=(e,t)=>[e,"Magic UI",_c+t],ae=(e,t)=>[e,"Aceternity UI",Sc+t],de=(e,t)=>[e,"React Bits",Mc+t],io=(e,t)=>[e,"Motion",Cc+t],Ke=(e,t)=>[e,"Scroll-driven Animations",t?`${kr}demos/${t}/css/`:kr],Ze=(e,t)=>[e,"Codrops",`${Tc}${t}/`],mn=(e,t)=>[e,"three.js",`${Ic}${t}`],lo=ne("Blur Fade","blur-fade"),jr=de("Fade Content","animations/fade-content"),jc=io("Staggered menu","react-variants"),_r=de("Split Text","text-animations/split-text"),Sr=ne("Text Animate","text-animate"),Mr=ae("Text Generate Effect","text-generate-effect"),gn=io("Scroll-linked bar","react-scroll-linked"),Cr=ae("3D Card Effect","3d-card-effect"),Pc=de("Tilted Card","components/tilted-card"),Be=Ze("Hover effects, explained","hover"),wn=ae("Direction Aware Hover","direction-aware-hover"),co=Ze("Scroll effects, explained","scroll"),Ec=ae("Sticky Scroll Reveal","sticky-scroll-reveal"),Tr=de("Aurora","backgrounds/aurora"),no=de("Silk","backgrounds/silk"),so=ae("Moving gradient background","background-gradient-animation"),ao=["Animate.css","Every classic move","https://animate.style/"],ro=["GSAP Demo Hub","GSAP","https://demos.gsap.com/"],Ac={marquee:[ne("Marquee","marquee"),ae("Infinite Moving Cards","infinite-moving-cards")],"count-up":[ne("Number Ticker","number-ticker"),de("Count Up","text-animations/count-up")],"text-split":[_r,Sr,Mr],"text-mask":[_r,Sr,de("Scroll Reveal","text-animations/scroll-reveal")],"text-fill":[de("Scroll Reveal","text-animations/scroll-reveal"),Mr],typewriter:[ne("Typing Animation","typing-animation"),ae("Typewriter Effect","typewriter-effect")],"blur-in":[de("Blur Text","text-animations/blur-text"),lo],stagger:[jc,lo,ro],orbit:[ne("Orbiting Circles","orbiting-circles")],shimmer:[ne("Shimmer Button","shimmer-button"),ne("Shine Border","shine-border")],"gradient-shift":[so,ne("Animated Gradient Text","animated-gradient-text"),no],"colour-shift":[so,ne("Border Beam","border-beam")],"progress-bar":[ne("Scroll Progress","scroll-progress"),Ke("Progress Bar","progress-bar"),gn],parallax:[io("Parallax","react-parallax"),ae("Parallax Scroll","parallax-scroll"),ae("Hero Parallax","hero-parallax")],pin:[Ec,Ke("Stacking Cards","stacking-cards"),co],"scroll-scale":[ae("Container Scroll Animation","container-scroll-animation"),gn,Ke("Image Reveal","image-reveal")],"horizontal-scroll":[Ke("Horizontal Section","horizontal-section"),co],"clip-reveal":[Ke("Image Reveal","image-reveal"),jr],"line-draw":[io("Path drawing","react-path-drawing"),Ze("SVG animation, explained","svg")],"hover-tilt":[Cr,Pc],magnetic:[de("Magnet","animations/magnet"),Be],"hover-image-zoom":[wn,Be],"hover-reveal":[wn,Be],"hover-lift":[Cr,Be],"hover-colour":[ne("Shimmer Button","shimmer-button"),Be],"page-transition":[Ze("Page transitions, explained","page-transition")],resize:[ae("Layout Grid","layout-grid")],"webgl-scene":[mn("Shader","webgl_shader.html"),mn("Glass and light","webgl_materials_physical_transmission.html"),mn("Animated model","webgl_animation_keyframes.html"),Ze("Three.js projects, explained","three-js"),Tr,no],"canvas-scene":[Tr,no,ae("Shooting Stars","shooting-stars-and-stars-background"),Ze("WebGL projects, explained","webgl")],"video-loop":[so,no]},Ir={view:[lo,jr,co],load:[lo,ro,ao],loop:[ao,so],hover:[Be,wn],scroll:[gn,Ke("All scroll-driven demos"),co],press:[ro,ao],state:[ao,ro],pointer:[de("Magnet","animations/magnet"),Be]},Pr=([e,t,o])=>({name:e,site:t,url:o}),Er=e=>(Ac[e.id]||Ir[e.trigger]||Ir.load).map(Pr),Oe=(e,t)=>[`${t} on many sites`,"Landingfolio",`https://www.landingfolio.com/inspiration/${e}`],fn=(e,t)=>[`${t} with code`,"21st.dev",`https://21st.dev/community/components/s/${e}`],Fc={hero:[["Only hero sections","Supahero","https://supahero.io/"],Oe("hero","Heroes"),fn("hero","Heroes"),["Hero sites you can clone","Webflow","https://webflow.com/made-in-webflow/hero"]],pricing:[["Only pricing pages","Pricing Pages","https://pricingpages.design/"],Oe("pricing","Pricing"),fn("pricing","Pricing")],testimonials:[Oe("testimonial","Testimonials"),fn("testimonials","Testimonials")],faq:[Oe("faq","Questions")],footer:[["Only footers","Footer","https://www.footer.design/"],Oe("footer","Footers")],nav:[["Only navigation bars","Navbar Gallery","https://www.navbar.gallery/"]],cta:[["Only calls to action","CTA Gallery","https://www.cta.gallery/"],Oe("cta","Calls to action")],bento:[["Only bento grids","Bento Grids","https://bentogrids.com/"]],features:[Oe("feature","Features")]},Rc={"hero-split":"hero","heading-display":"hero","nav-bar":"nav","nav-sticky":"nav","nav-floating":"nav","nav-links":"nav",announcement:"nav","cta-band":"cta",newsletter:"cta","feature-split":"features","card-grid":"features",stats:"features"};function Ar(e){let t=e.data?.id||"",o=e.partName||e.name||"section",n=/^(section|page|container|row|stack|page wrapper)$/i.test(o),a=n?"landing page section":o.toLowerCase(),s=encodeURIComponent(a),i=encodeURIComponent(n?"animation":o.toLowerCase().replace(/ (section|table|band|row|accordion)$/,""));return{picks:(Fc[Rc[t]||t]||(e.data?.section?[["Sections, sorted by kind","Unsection","https://www.unsection.com/"]]:[])).map(Pr),searches:[["Land-book",`https://land-book.com/search/websites?q=${i}`,"Real websites"],["Framer",`https://www.framer.com/marketplace/search/?q=${i}`,"Templates and components"],["Awwwards",`https://www.awwwards.com/inspiration_search/${i}/`,"Award-winning sites"],["Dribbble",`https://dribbble.com/search/${a.replace(/[^a-z0-9]+/g,"-")}`,"Designer shots"],["Pinterest",`https://www.pinterest.com/search/pins/?q=${s}`,"Visual references"],["CodePen",`https://codepen.io/search/pens?q=${s}`,"Working code to open and edit"]].map(([l,p,c])=>({id:l,label:l,url:p,why:c}))}}var yn=e=>`${(e/1e3).toFixed(2)}s`,Lc=[["place","Standing still"],["scroll","While scrolling"],["load","Page load"]],Oc={place:"Filmed on the page without touching it.",scroll:"Filmed while the page scrolled past this part.",load:"Filmed from the moment the page started to load."};function wt({film:e,filming:t,error:o,name:n,shoot:a,thumb:s,tall:i}){let l=H(null),p=H({t:0,on:!1,rate:1}),[c,d]=C({t:0,on:!1}),[u,h]=C(1),[m,w]=C(null),[f,g]=C(-1),b=v=>{if(!m||!l.current)return;let j=e.frames.indexOf(Ko(e,v));l.current.getContext("2d").drawImage(m[j],0,0,l.current.width,l.current.height)};R(()=>{if(w(null),!e)return;let v=!0;return Promise.all(e.frames.map(async j=>{let T=new Image;return T.src=j.src,await T.decode(),T})).then(j=>v&&w(j)).catch(()=>{}),()=>{v=!1}},[e]),R(()=>{if(!m)return;let v=p.current;Object.assign(v,{t:0,on:!matchMedia("(prefers-reduced-motion: reduce)").matches});let j=0,T=0,F,S=M=>{v.on&&(j&&(v.t+=(M-j)*v.rate),v.t>e.ms+350&&(v.t=0)),j=M,M-T>60&&(T=M,b(Math.min(v.t,e.ms)),d({t:Math.min(v.t,e.ms),on:v.on})),F=requestAnimationFrame(S)};return b(0),F=requestAnimationFrame(S),()=>cancelAnimationFrame(F)},[m]);let y=v=>{p.current.t=v,p.current.on=!1,b(v),d({t:v,on:!1})},x=v=>{p.current.on=v,d(j=>({...j,on:v}))},$=a&&r("div",{class:"film-modes",children:[r("span",{children:e?"Film it again":"Film it"}),Lc.map(([v,j])=>r(P,{small:!0,disabled:!!t,onClick:()=>a(v),children:j},v))]});if(t||!e)return r("div",{class:"player",children:[r("div",{class:"film-screen",children:[t?.src||s?r("img",{class:"shot",src:t?.src||s,alt:`${n} on the page`}):r("div",{class:"player-empty",children:r("p",{children:"No film yet"})}),t&&r("p",{class:"film-now",role:"status",children:[r("i",{style:{width:`${Math.round((t.p||0)*100)}%`}}),r("span",{children:t.wait?"Getting ready to film":"Filming the page. Leave it in front."})]})]}),!t&&$,o?r("p",{class:"player-note",children:o}):!t&&r("p",{class:"player-note",children:"A film shows what you see on the page, also when it is drawn by code."})]});let k=Yt(e);return r("div",{class:"player player-film",children:[r("div",{class:"film-screen",children:r("canvas",{ref:l,width:e.w,height:e.h,style:{maxHeight:`${i?460:320}px`},"aria-label":`Film of ${n}`,role:"img"})}),r("div",{class:"player-line",children:[r("input",{type:"range",min:"0",max:e.ms,value:Math.round(c.t),"aria-label":"Position in the film",onInput:v=>y(+v.currentTarget.value)}),r("output",{children:yn(c.t)})]}),r("div",{class:"player-bar",children:[r(P,{small:!0,primary:!0,icon:c.on?"pause":"play",onClick:()=>x(!c.on),children:c.on?"Pause":"Play"}),r(P,{small:!0,quiet:!0,icon:"repeat",onClick:()=>{p.current.t=0,x(!0)},children:"Replay"}),r("span",{class:"grow"}),r(U,{items:[[1,"1\xD7"],[.25,"Slow"]],value:u,onChange:v=>{h(v),p.current.rate=v},label:"Speed"})]}),r("ol",{class:"strip","aria-label":"Start to end",children:k.map((v,j)=>r("li",{children:r("button",{type:"button","aria-pressed":!c.on&&Math.abs(c.t-v.t)<1,onClick:()=>y(v.t),children:[r("img",{src:v.src,alt:`At ${yn(v.t)}`}),r("span",{children:[r("b",{children:lt(j)}),yn(v.t)]})]})},j))}),r("div",{class:"film-take",children:[r(P,{small:!0,icon:"download",onClick:async()=>V(`${D(n)}-storyboard.png`,await Xe(e,n)),children:"Storyboard"}),r(P,{small:!0,icon:"film",disabled:f>=0,onClick:async()=>{g(0);try{V(`${D(n)}.webm`,await Vs(e,g))}finally{g(-1)}},children:f>=0?`Making it, ${Math.round(f*100)}%`:"Video"})]}),$,r("p",{class:"player-note",children:[Oc[e.mode],e.smooth?"":a?" Chrome allowed only two pictures a second. Click the Whatsit icon in the toolbar once, and it is filmed again as smooth video.":"",e.moves==="none"?" Nothing moved during this film. Try \u201CWhile scrolling\u201D or \u201CPage load\u201D.":""]})]})}function po(e){let t=window.open(chrome.runtime.getURL("preview.html"));if(!t)return at("Chrome blocked the new tab. Allow it and try again.");let o=n=>{n.source!==t||!n.data?.ready||(removeEventListener("message",o),t.postMessage({html:e},"*"))};addEventListener("message",o),setTimeout(()=>removeEventListener("message",o),2e4)}function Bc({easing:e}){let t=e||"ease",o=xt[t]||t.match(/cubic-bezier\(([^)]+)\)/)?.[1].split(",").map(Number),n=t.match(/^linear\((.+)\)$/)?.[1].split(",").map(l=>l.trim().split(/\s+/)),a=o?Array.from({length:41},(l,p)=>[p/40,$t(o,p/40)]):(n||[]).map(([l,p],c,d)=>[p?parseFloat(p)/100:c/(d.length-1),+l]);if(a.length<3)return null;let s=l=>6+l*88,i=l=>74-l*48;return r("svg",{class:"curve",viewBox:"0 0 100 80",role:"img","aria-label":`Speed curve for ${e}`,children:[r("path",{d:`M6 ${i(0)}H94M6 ${i(1)}H94`}),r("polyline",{points:a.map(([l,p])=>`${s(l).toFixed(1)},${i(p).toFixed(1)}`).join(" ")})]})}var yt=({m:e})=>{let t=me(e);return r("span",{class:`proof proof-${t.level}`,"data-tip":t.text,children:t.label})};function bn({m:e}){let t=Fs(e);return t.length?r("ol",{class:"phases",children:t.map((o,n)=>r("li",{class:o.name==="Start"||o.name==="End"?"is-end":"",children:[r("b",{children:o.name}),r("time",{children:o.at}),r("p",{children:o.text})]},n))}):null}function Qe({m:e}){let t=rt(e),o=me(e);return r(O,{children:[r("table",{class:"table",children:r("tbody",{children:[t.map(([n,a])=>r("tr",{children:[r("th",{scope:"row",children:n}),r("td",{children:a})]},n)),r("tr",{children:[r("th",{scope:"row",children:"Confidence"}),r("td",{children:o.level==="none"?"Reference only":As[o.level]})]})]})}),e.easing&&e.trigger!=="scroll"&&e.frames?.length>0&&r("figure",{class:"curve-row",children:[r(Bc,{easing:e.easing}),r("figcaption",{children:[r("span",{children:"Speed curve"}),r("code",{children:e.easing.replace(/^(linear\(.{44}).*/,"$1\u2026)")})]})]}),r(te,{children:o.text})]})}var Fr=e=>{try{return localStorage.getItem(e)}catch{return null}},zc=(e,t)=>{try{localStorage.setItem(e,t)}catch{}};function vt({m:e,stage:t,tall:o,bare:n}){let a=Te(e),s=ir(e),i=[...a,...s],[l,p]=C(()=>i.some(y=>y[0]===Fr("motion-code"))?Fr("motion-code"):e.scene?"page":"css"),[c,d]=C(!1);if(!i.length){let y=r("p",{class:"soft",children:"This motion could not be read well enough to write code for it. Press Record motion and play it once, then the values can be measured."});return n?y:r(I,{title:"Code",children:y})}let u=i.some(y=>y[0]===l)?l:i[0][0],h=a.some(y=>y[0]===u)?"code":"build",m=y=>{p(y),zc("motion-code",y)},w=ee(()=>{try{return Ce(e,u,{look:t?.look,lifted:t?.lifted,keep:c})}catch(y){return console.error(y),null}},[e,u,t,c]),f=r(U,{items:[["code","Code"],["build","Site builders"]],value:h,onChange:y=>m((y==="code"?a:s)[0][0]),label:"Kind of code"}),g=()=>po(Ce(e,"page",{look:t?.look,lifted:t?.lifted,keep:!0}).code),b=r("div",{class:"take",children:[n&&f,r(U,{wrap:!0,items:h==="code"?a:s,value:u,onChange:m,label:"Format"}),w?r(O,{children:[r("ol",{class:"steps",children:w.steps.map(y=>r("li",{children:y},y))}),r("div",{class:"take-code",children:[r(Fe,{text:w.code,max:o?420:240}),r("div",{class:"take-bar",children:[r(pe,{primary:!0,text:w.code,children:"Copy code"}),r(P,{icon:"download",onClick:()=>V(w.file,w.code),children:"Download"})]})]}),r("div",{class:"test",children:[r(P,{icon:"external",onClick:g,children:"Open and test it"}),r("p",{children:[r("b",{children:"How to tell it works."})," ",Rs(e)]})]}),w.lifted!==void 0&&u==="page"&&t?.lifted&&r("label",{class:"toggle",children:[r("input",{type:"checkbox",checked:c,onChange:y=>d(y.currentTarget.checked)}),r("span",{children:["Keep the original words and pictures",r("small",{children:"Off: you get neutral text and grey pictures, ready for your own."})]})]}),w.notes.map(y=>r(te,{children:y},y))]}):r(te,{tone:"warn",children:"This format could not be written. Try another one."}),r(P,{icon:"archive",onClick:()=>ye(`${D(e.name)}-motion`,Je(e,{look:t?.look,lifted:t?.lifted})),children:"Download every format"})]});return n?b:r(I,{title:"Code",aside:f,children:b})}function bt({m:e,stage:t,tall:o,film:n}){let a=ee(()=>Ce(e,"prompt",{look:t?.look}),[e,t]),[s,i]=oo(a.code);return r(I,{title:"AI recreation prompt",children:r("div",{class:"take",children:[r("p",{class:"soft",children:e.scene?"Paste it into Claude, ChatGPT, Cursor, v0 or Lovable, and attach the storyboard. Together they show what it looks like and how it moves.":"Paste it into Claude, ChatGPT, Cursor, v0 or Lovable. It carries the look, the timing and the rules for other screens."}),i,e.scene&&n&&r(P,{icon:"download",onClick:async()=>V(`${D(e.name)}-storyboard.png`,await Xe(n,e.name)),children:"Download the storyboard"}),r("div",{class:"take-code",children:[r(Fe,{text:s,max:o?360:200}),r("div",{class:"take-bar",children:[r(pe,{primary:!0,text:s,children:"Copy prompt"}),r(P,{icon:"download",onClick:()=>V(`${D(e.name)}-prompt.txt`,s),children:"Download"})]})]})]})})}var em=({q:e,m:t})=>r("ul",{class:"links",children:Vt(e,t).map(o=>r("li",{children:r("a",{href:o.url,target:"_blank",rel:"noreferrer",children:[r("b",{children:o.label}),r("small",{children:o.why}),r(W,{name:"external",size:13})]})},o.id))}),vn=({name:e,site:t,url:o})=>r("li",{children:r("a",{href:o,target:"_blank",rel:"noreferrer",children:[r("b",{children:e}),r("small",{children:t}),r(W,{name:"external",size:13})]})});function et({m:e,item:t}){let o=t?.kind==="part"?Ar(t):null,n=e?e.find||`${e.name.toLowerCase()} animation`:t.find||t.name.toLowerCase(),[a,s]=C(n);R(()=>s(n),[n]);let i=e?a.trim()&&a!==n?Vt(a,e):[...(o?.searches||[]).filter(l=>/Land-book|Framer|Awwwards/.test(l.label)),...Vt(a,e)]:o.searches;return r(I,{title:"Similar work to learn from",children:r("div",{class:"take",children:[e&&r("div",{children:[r("p",{class:"sub",children:"This motion, live"}),r("ul",{class:"links",children:Er(e).map(l=>r(vn,{...l},l.url))})]}),o?.picks.length>0&&r("div",{children:[r("p",{class:"sub",children:"The same kind of section"}),r("ul",{class:"links",children:o.picks.map(l=>r(vn,{...l},l.url))})]}),t?.url&&/^http/.test(t.url)&&r("div",{children:[r("p",{class:"sub",children:"The original"}),r("ul",{class:"links",children:r(vn,{name:t.host,site:t.title||"The page this came from",url:t.url})})]}),r("div",{children:[r("p",{class:"sub",children:"Search for more"}),e&&r("label",{class:"search",children:[r(W,{name:"search"}),r("input",{type:"search",value:a,"aria-label":"Words to search for",onInput:l=>s(l.currentTarget.value)})]}),r("ul",{class:"link-chips",children:[...new Map(i.map(l=>[l.label,l])).values()].map(l=>r("li",{children:r("a",{href:l.url,target:"_blank",rel:"noreferrer",title:l.why,children:[l.label,r(W,{name:"external",size:12})]})},l.label))})]}),e&&r("div",{children:[r("p",{class:"sub",children:"Learn how it is built"}),r("ul",{class:"links links-plain",children:Xo(e).map(l=>r("li",{children:r("a",{href:l.url,target:"_blank",rel:"noreferrer",children:[r("b",{children:l.label}),r(W,{name:"external",size:13})]})},l.url))})]})]})})}function xn({m:e,item:t,live:o,stage:n,waiting:a,tall:s}){let i=n?.thumb||t.thumb,l=e.source==="Reference";if(e.scene)return r(wt,{film:t.film,filming:t.filming,error:t.filmError,name:e.name,shoot:o?.film,thumb:t.thumb,tall:s});if(ft(e))return r(Qt,{motion:e,stage:n,thumb:i,tall:s,waiting:a});let p=t.thumb&&r("img",{class:"shot",src:t.thumb,alt:`${t.name} on ${t.host}`});return wr(e)?r(O,{children:[t.kind==="motion"&&p,r(yr,{motion:e})]}):o?.film&&!e.wide&&!l?r(wt,{film:t.film,filming:t.filming,error:t.filmError,name:e.name,shoot:o.film,thumb:t.thumb,tall:s}):r("div",{class:"player",children:[p,r("p",{class:"player-note",children:l?"This is a behaviour of the page or the pointer. Press \u201COpen and test it\u201D to try it.":e.wide?"This belongs to the whole page, so there is no single element to play. Press \u201COpen and test it\u201D to try it.":"This reacts to the pointer or to scrolling, so it cannot be played as a clip. Press \u201COpen and test it\u201D to try it."})]})}function $n(e,t,o){let[n,a]=C(!1),s=e&&`${e.ref}|${e.id}|${e.trigger}`;return R(()=>{if(!e||e.stage||e.scene||e.source==="Reference"||!t?.stage||!ft(e))return;let i=!0;return a(!0),(async()=>{let l;try{l=await t.stage(e)}catch{l=null}i&&(a(!1),o(l||{missing:!0}))})(),()=>{i=!1}},[s]),n}function Rr({item:e,live:t,wide:o,side:n}){let a=e.data,s=a.stage,i=a.source==="Reference",l=$n(a,t,f=>t.update(g=>({data:{...g.data,stage:f}})));R(()=>{a.scene&&t?.film&&!e.film&&!e.filming&&t.film("place")},[e.key]);let p=a.guessTiming&&t?.record,c=r("header",{class:"tag tag-motion",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:i?"Standard version of":a.sure==="sure"||!a.sure?"This is called":"Most likely called"}),r("h1",{children:e.name}),e.aka?.length>0&&r("p",{class:"tag-aka",children:["Also ",e.aka.join(", ")]}),r("p",{class:"tag-says",children:e.says}),r("ul",{class:"tag-kinds","aria-label":"Kind of motion",children:ue(a).map(f=>r("li",{children:f},f))})]}),d=r(xn,{m:a,item:e,live:t,stage:s,waiting:l,tall:o}),u=r(I,{title:"How it moves",aside:r(yt,{m:a}),children:[r(bn,{m:a}),r(Qe,{m:a}),p&&r("div",{class:"callout",children:[r("p",{children:"The time and speed are inferred. Record it once and they will be measured."}),r(P,{small:!0,icon:"record",onClick:t.record,children:"Record it"})]})]}),h=e.why?.filter(Boolean).length>0&&r(I,{title:"Why this name",children:r("ul",{class:"why",children:e.why.filter(Boolean).slice(0,5).map(f=>r("li",{children:f},f))})}),m=r(O,{children:[r(vt,{m:a,stage:s,tall:o}),r(bt,{m:a,stage:s,tall:o,film:e.film})]}),w=r(et,{m:a,item:i?null:e});return o?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[c,d,u,h,n]}),r("div",{class:"col",children:[m,w]})]}):r("div",{class:"detail",children:[c,d,u,m,w,h,n]})}var Dc={view:"eye",load:"play",hover:"mouse",press:"mouse",pointer:"mouse",loop:"repeat",scroll:"scroll",state:"rotate"},Nc=matchMedia("(prefers-reduced-motion: reduce)");function Wc(e){let t=e.frames||[];if(t.length<2)return null;let o=t.map(d=>Q(d)),n=Math.max(1,...o.flatMap(d=>[Math.abs(d.x),Math.abs(d.y)])),a=Math.min(1,13/n),s=Math.max(.01,...o.flatMap(d=>[Math.abs(d.scaleX-1),Math.abs(d.scaleY-1)])),i=Math.max(1,Math.min(8,.3/s)),l=Math.max(1,...o.map(d=>Math.abs(d.rotate))),p=l<20?20/l:1,c=t.map((d,u)=>({...d.offset!=null&&{offset:d.offset},transform:`translate(${o[u].x*a}px, ${o[u].y*a}px) rotate(${o[u].rotate*(l>.5&&l<20?p:1)}deg) scale(${Math.max(0,1+(o[u].scaleX-1)*i)}, ${Math.max(0,1+(o[u].scaleY-1)*i)})`,...d.opacity!=null&&{opacity:d.opacity},...d.clipPath&&/^inset/.test(d.clipPath)&&{clipPath:d.clipPath},...d.filter&&/blur/.test(d.filter)&&{filter:`blur(${Math.min(4,parseFloat(d.filter.match(/blur\(([\d.]+)/)?.[1]||0))}px)`},...d.backgroundColor&&{backgroundColor:d.backgroundColor}}));return new Set(c.map(({offset:d,...u})=>JSON.stringify(u))).size>1?c:null}function Lr({m:e}){let t=H(null),o=Wc(e);return R(()=>{let n=t.current,a=n?.closest(".row");if(!o||!n)return;let s,i=d=>{if(!Nc.matches){s?.cancel();try{s=n.animate(o,{duration:Math.max(350,Math.min(1400,e.duration||700)),iterations:d,direction:/^(hover|press|scroll)$/.test(e.trigger)||/alternate/.test(e.direction||"")?"alternate":"normal",easing:/^linear\(/.test(e.easing||"")?"ease-out":e.easing||"ease",endDelay:300})}catch{}}},l=()=>i(1/0),p=()=>s?.cancel(),c=new IntersectionObserver(([d])=>{d.isIntersecting&&(c.disconnect(),setTimeout(()=>i(e.trigger==="loop"?1:2),250))},{threshold:1});return c.observe(n),a?.addEventListener("pointerenter",l),a?.addEventListener("pointerleave",p),a?.addEventListener("focus",l),a?.addEventListener("blur",p),()=>{c.disconnect(),s?.cancel(),a?.removeEventListener("pointerenter",l),a?.removeEventListener("pointerleave",p),a?.removeEventListener("focus",l),a?.removeEventListener("blur",p)}},[e]),r("span",{class:"sign","aria-hidden":"true",children:o?r("i",{class:"sign-dot",ref:t}):r(W,{name:e.scene?"film":Dc[e.trigger]||"play",size:15})})}var Hc=e=>`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,"0")}`,kn=e=>`${(e/1e3).toFixed(2)}s`,Br=e=>String(e).length>46?`${String(e).slice(0,44)}\u2026`:String(e),Ie=e=>Math.round(e*100)/100,Or=(e,t)=>{if(e!=="transform"||!/^matrix/.test(t))return t==="none"&&e==="transform"?"not moved":Br(t);let o=Q({transform:t});return[Math.abs(o.x)>.05&&`translateX(${Ie(o.x)}px)`,Math.abs(o.y)>.05&&`translateY(${Ie(o.y)}px)`,Math.abs(o.scaleX-o.scaleY)<.002?Math.abs(o.scaleX-1)>.002&&`scale(${Ie(o.scaleX)})`:`scale(${Ie(o.scaleX)}, ${Ie(o.scaleY)})`,Math.abs(o.rotate)>.1&&`rotate(${Ie(o.rotate)}deg)`,Math.abs(o.rotateX)>.1&&`rotateX(${Ie(o.rotateX)}deg)`,Math.abs(o.rotateY)>.1&&`rotateY(${Ie(o.rotateY)}deg)`].filter(Boolean).join(" ")||"not moved"},Uc={opacity:"Opacity",transform:"Transform",translate:"Position",scale:"Scale",rotate:"Rotation",filter:"Filter",clipPath:"Clip",color:"Text colour",backgroundColor:"Background",borderColor:"Border colour",boxShadow:"Shadow",borderRadius:"Corners",backgroundPosition:"Background position",strokeDashoffset:"Line length",width:"Width",height:"Height"},Gc={enter:"mouse",leave:"mouse",press:"mouse",click:"mouse",scroll:"scroll",class:"code",state:"code",dom:"layers",pause:"pause",resume:"play",focus:"eye",key:"type"};function zr({item:e,live:t,wide:o,side:n,open:a}){let s=e.data.recording,i=e.data.motion,[l,p]=C(0),c=i[Math.min(l,i.length-1)],d=e.data.frames||[],u={look:s.look},h=r("header",{class:"tag tag-recording",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:e.saved||e.id?"Your recording":"Recorded, not saved yet"}),r("h1",{children:e.name}),r("p",{class:"tag-says",children:[s.target.name,s.target.text?` \u201C${s.target.text}\u201D`:""," on ",e.host,". ",Hc(s.full)," long, ",s.fps," readings a second."]}),c&&r("ul",{class:"tag-kinds",children:ue(c).map(k=>r("li",{children:k},k))})]}),m=d.length>0&&r(I,{title:"Pictures from the recording",aside:r("span",{class:"count",children:d.length}),children:[r("ul",{class:"film",children:d.map(k=>r("li",{children:[r("img",{src:k.src,alt:`The element at ${kn(k.t)}`}),r("small",{children:kn(k.t)})]},k.t))}),r(te,{children:"Chrome allows about two pictures a second, so fast motion shows better in the replay above."})]}),w=r(I,{title:"What moved",aside:c&&r(yt,{m:c}),children:i.length?r(O,{children:[i.length>1&&r("div",{class:"chips pick",role:"tablist","aria-label":"Motions in this recording",children:i.map((k,v)=>r("button",{type:"button",role:"tab","aria-selected":v===l,onClick:()=>p(v),children:k.name},v))}),r(Qe,{m:c})]}):r("p",{class:"soft",children:"Something changed, but it did not match a known motion. The timeline and the changes are below."})}),f=r(I,{title:"Timeline",aside:r("span",{class:"count",children:s.events.length}),flush:!0,children:s.events.length?r("ol",{class:"events",children:s.events.slice(0,60).map((k,v)=>r("li",{children:[r("time",{children:kn(k.t)}),r(W,{name:Gc[k.type]||"info",size:14}),r("span",{children:k.label})]},v))}):r("p",{class:"pad soft",children:"You did not touch the element. It moved by itself."})}),g=s.changes.length>0&&r(I,{title:"CSS that changed",aside:r("span",{class:"count",children:s.changes.length}),flush:!0,children:r("ul",{class:"changes",children:s.changes.slice(0,40).map((k,v)=>r("li",{children:[r("b",{children:Uc[k.prop]||k.prop}),r("small",{children:Br(k.on)}),r("p",{children:[r("code",{children:Or(k.prop,k.from)}),r(W,{name:"arrowRight",size:13}),r("code",{children:Or(k.prop,k.to)}),k.back&&r("small",{children:"and back"})]})]},v))})}),b=r(I,{title:"Take the recording",children:r("div",{class:"take",children:[r("div",{class:"duo",children:[r(P,{icon:"download",onClick:()=>V(`${D(e.name)}.json`,pn(e)),children:"Timeline as JSON"}),r(P,{icon:"archive",onClick:async()=>ye(`${D(e.name)}-recording`,await hn(e)),children:"Everything as zip"})]}),r(te,{children:"The zip holds a replay page you can open in any browser, the timeline, the pictures and the code."})]})}),y=r(Qt,{recording:s.lifted?s:null,motion:null,thumb:e.thumb,tall:o}),x=r(O,{children:[h,s.lifted?y:e.thumb&&r("div",{class:"player",children:[r("img",{class:"shot",src:e.thumb,alt:""}),r("p",{class:"player-note",children:"The element was too large to copy, so there is no replay. The timeline below is complete."})]})]}),$=c&&r(O,{children:[r(vt,{m:c,stage:u,tall:o}),r(bt,{m:c,stage:u,tall:o})]});return o?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[x,w,m,f,g,n]}),r("div",{class:"col",children:[b,$,c&&r(et,{m:c})]})]}):r("div",{class:"detail",children:[x,n,w,m,f,g,b,$,c&&r(et,{m:c})]})}function Dr(e,t,o){let n=t,a=o,s=-1,i=-1;for(let w=0;w<o;w++)for(let f=0;f<t;f++)e[(w*t+f)*4+3]>40&&(f<n&&(n=f),f>s&&(s=f),w<a&&(a=w),w>i&&(i=w));if(s<0)return null;let l=Math.max(s-n,i-a)+1,p=n-(l-(s-n+1))/2,c=a-(l-(i-a+1))/2,d=new Float32Array(256),u=l/16;for(let w=a;w<=i;w++)for(let f=n;f<=s;f++){let g=Math.min(15,Math.floor((f-p)/u)),b=Math.min(15,Math.floor((w-c)/u));d[b*16+g]+=e[(w*t+f)*4+3]/255}let h=new Uint8Array(256),m=Math.max(1,u*u);for(let w=0;w<h.length;w++)h[w]=Math.min(15,Math.round(d[w]/m*15));return h}function _n(e){let t=new Float32Array(256),o=0,n=0;for(let a=0;a<16;a++)for(let s=0;s<16;s++){let i=0,l=0;for(let p=-1;p<=1;p++)for(let c=-1;c<=1;c++){let d=a+p,u=s+c;if(d<0||u<0||d>=16||u>=16)continue;let h=c||p?1:2;i+=e[d*16+u]*h,l+=h}t[a*16+s]=i/l,n+=i/l}n/=t.length;for(let a=0;a<t.length;a++)t[a]-=n,o+=t[a]*t[a];o=Math.sqrt(o)||1;for(let a=0;a<t.length;a++)t[a]/=o;return t}function Nr(e,t){let o=0;for(let n=0;n<e.length;n++)o+=e[n]*t[n];return o}var Wr=(e,t)=>{let n=new Uint8Array(256);for(let a=0;a<128;a++)n[a*2]=e[t+a]>>4,n[a*2+1]=e[t+a]&15;return n};var qc=/<(path|circle|rect|line|polyline|polygon|ellipse)\b([^>]*)>/gi,Vc={path:["d"],circle:["cx","cy","r"],ellipse:["cx","cy","rx","ry"],rect:["x","y","width","height","rx"],line:["x1","y1","x2","y2"],polyline:["points"],polygon:["points"]},Xc=/[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,Yc=(e,t)=>{let o=e.match(new RegExp(`(?:^|\\s)${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`,"i"));return o?o[1]??o[2]:""},Jc=e=>(e.match(Xc)||[]).map(t=>/^[a-z]$/i.test(t)?t:String(Math.round(parseFloat(t)*10)/10||0)).join(" "),Kc=e=>/^M 0 0 [hH] (\d+) [vV] \1 [hH] (0|-\1)( [vV] 0)?( z)?$/i.test(e)||/^M 0 0 [hH] 24 [vV] 24 [hH] 0 [zZ]?/.test(e);function Zc(e){let t=[];for(let[,o,n]of e.matchAll(qc)){let a=o.toLowerCase(),s=Vc[a].map(i=>Jc(Yc(n,i)));a==="path"&&(!s[0]||Kc(s[0]))||a==="rect"&&/fill="none"/.test(n)&&!/stroke=/.test(n)||t.push(a[0]+(a==="polyline"||a==="polygon"?a[4]:"")+s.join(","))}return t.join("|")}var Qc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Sn(e){let t=3735928559,o=1103547991;for(let a=0;a<e.length;a++){let s=e.charCodeAt(a);t=Math.imul(t^s,2654435761),o=Math.imul(o^s,1597334677)}t=Math.imul(t^t>>>16,2246822507)^Math.imul(o^o>>>13,3266489909),o=Math.imul(o^o>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),t>>>=0,o>>>=0;let n="";for(let a of[t&16777215,o&16777215])for(let s=0;s<4;s++)n+=Qc[a>>>s*6&63];return n}function Hr(e){let t=Zc(e);return t?Sn(t):""}var Tn=async(e,t="json")=>(await fetch(chrome.runtime.getURL(`data/${e}`)))[t](),ed,td,od=()=>ed??=Tn("icons.json").then(e=>e.sets.map(t=>({...t,names:t.names.split("|"),index:new Map(Array.from({length:t.keys.length/8},(o,n)=>[t.keys.slice(n*8,n*8+8),n]))}))),nd=()=>td??=Promise.all([Tn("looks.bin","arrayBuffer"),Tn("looks.json")]).then(([e,t])=>{let o=new Uint8Array(e),n=256/2;return t.split("|").map((a,s)=>{let[i,...l]=a.split(":");return{set:+i,name:l.join(":"),v:_n(Wr(o,s*n))}})}),Mn=e=>e.replace(/\s*\(.*\)$/,"").replace(/^bx[sl]?-/,"").replace(/-(fill|line|outline|sharp|bold|thin|light|regular|duotone|filled)$/,"").replace(/-/g," "),ze=e=>e.replace(/(^|-)(\w)/g,(t,o,n)=>n.toUpperCase());function In(e){if(!e?.name)return null;let t=e.name.replace(/\s*\(.*\)$/,"");if(e.set==="Lucide")return{install:"npm install lucide-react",code:`import { ${ze(t)} } from "lucide-react";

<${ze(t)} size={24} />`};if(e.set==="Tabler")return{install:"npm install @tabler/icons-react",code:`import { Icon${ze(t)} } from "@tabler/icons-react";

<Icon${ze(t)} size={24} />`};if(e.set==="Phosphor"){let o=t.match(/-(bold|thin|light|fill|duotone)$/)?.[1],n=ze(t.replace(/-(bold|thin|light|fill|duotone)$/,""));return{install:"npm install @phosphor-icons/react",code:`import { ${n}Icon } from "@phosphor-icons/react";

<${n}Icon size={24}${o?` weight="${o}"`:""} />`}}if(e.set==="Heroicons"){let o=e.name.match(/\((\w+) (\d+)/);return{install:"npm install @heroicons/react",code:`import { ${ze(t)}Icon } from "@heroicons/react/${o?.[2]||24}/${o?.[1]||"outline"}";

<${ze(t)}Icon width={24} />`}}return null}async function ad(e,t){let o=e.replace(/\sdata-(fill|stroke)="[^"]*"/g,"").replace(/currentColor/gi,"#000").replace(/<svg\b([^>]*)>/,(l,p)=>`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"${/viewBox/i.test(p)?"":` viewBox="0 0 ${parseFloat(p.match(/\bwidth="([\d.]+)/)?.[1])||24} ${parseFloat(p.match(/\bheight="([\d.]+)/)?.[1])||24}"`}${p.replace(/\s(width|height|xmlns|style|class)="[^"]*"/g,"")}>`),n=new Image;n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`;try{await n.decode()}catch{return null}let a=new OffscreenCanvas(96,96),s=a.getContext("2d");s.drawImage(n,0,0,96,96);let i=Dr(s.getImageData(0,0,96,96).data,96,96);return i&&_n(i)}var Cn=new Map;async function Gr({markup:e,key:t,logo:o}){if(!e)return{exact:[],close:[]};let n=t||Hr(e)||Sn(e);if(Cn.has(n))return Cn.get(n);let a=await od(),s=[];for(let p of a){let c=p.index.get(n);c!=null&&s.push({set:p.name,name:p.names[c],words:Mn(p.names[c]),licence:p.licence,url:p.url,brand:!!p.brand})}let i=[];if(!s.length&&!o){let p=await ad(e);if(p){let c=await nd(),d=new Set;i=c.map(u=>({l:u,s:Nr(p,u.v)})).sort((u,h)=>h.s-u.s).slice(0,40).filter(({l:u,s:h})=>{let m=Mn(u.name);return h<.62||d.has(m)?!1:(d.add(m),!0)}).slice(0,4).map(({l:u,s:h})=>({set:a[u.set].name,name:u.name,words:Mn(u.name),licence:a[u.set].licence,url:a[u.set].url,score:Math.round(h*100)}))}}let l={exact:s,close:i};return Cn.set(n,l),l}var jn=(e,t)=>{let o=t?.exact[0]?.words||(t?.close[0]?.score>=80?t.close[0].words:"")||e.hint?.replace(/^.*: |[“”]/g,"")||t?.close[0]?.words;return o?`${o[0].toUpperCase()}${o.slice(1)} ${e.logo||t?.exact[0]?.brand?"logo":"icon"}`:"Custom icon"};var qr=e=>{try{return localStorage.getItem(`target:${e}`)}catch{return null}},sd=e=>e.replace(/\bclass=/g,"className=").replace(/\s(stroke|fill|clip|stop|text|font)-(\w+)(?:-(\w+))?=/g,(t,o,n,a)=>` ${o}${n[0].toUpperCase()}${n.slice(1)}${a?a[0].toUpperCase()+a.slice(1):""}=`).replace(/\sxlink:href=/g," xlinkHref=").replace(/\sstyle="[^"]*"/g,"");function rd(e,t){let o=mt(e.data.markup),n=e.data.matches?.exact?.[0]||e.data.matches?.close?.[0],a=n&&In(n),s=e.name.replace(/\W+(\w)?/g,(i,l)=>(l||"").toUpperCase());return t==="import"&&a?{code:a.code+`
`,lang:"jsx",file:`${s}.jsx`,steps:[`Install it once: ${a.install}`],notes:e.data.matches.exact.length?[]:[`This is the closest free icon, from ${n.set}. It is not the exact drawing.`]}:t==="react"?{code:`export default function ${s}(props) {
  return (
    ${sd(o).replace(/<svg\b/,"<svg {...props}")}
  );
}
`,lang:"jsx",file:`${s}.jsx`,steps:["Save it in your components folder and import it."],notes:[]}:{code:o+`
`,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Figma and Framer: copy, then paste on the canvas.","Webflow, WordPress, Shopify and Wix: download the file and upload it as an image, or paste the code in an embed."],notes:e.data.logo?["Logos are trademarks. Use them only to refer to that company."]:[]}}var id=e=>e.kind==="look"?lr:e.kind==="icon"?[...In(e.data.matches?.exact?.[0]||e.data.matches?.close?.[0])?[["import","Import"]]:[],["svg","SVG"],["react","React"]]:er;function Pn({item:e,getFigma:t,tall:o}){let n=id(e),[a,s]=C(()=>n.some(v=>v[0]===qr(e.kind))?qr(e.kind):n[0][0]),[i,l]=C(!1),[p,c]=C(null),d=e.kind==="part"&&(e.data.motion||[]).find(v=>v.scene&&v.id!=="video-loop"),[u,h]=C(!0),m=n.some(v=>v[0]===a)?a:n[0][0],w=v=>{s(v);try{localStorage.setItem(`target:${e.kind}`,v)}catch{}};R(()=>{if(m!=="figma")return;let v=!0;return c({wait:!0}),(async()=>{try{let j=e.data.figma||await t?.();v&&c(j||{error:"Open the original page to copy this part to Figma."})}catch(j){v&&c({error:j.message})}})(),()=>{v=!1}},[m,e]);let f=e.data.lifted,g=ee(()=>{try{return e.kind==="look"?Zt(e.data,m):e.kind==="icon"?rd(e,m):m==="figma"?p?.svg?{code:p.svg,lang:"svg",file:`${e.name.toLowerCase().replace(/\W+/g,"-")}.svg`,steps:["Copy the SVG.","Click the Figma canvas and paste. Texts, boxes and pictures arrive as separate layers."],notes:["Install the fonts first, or Figma will ask you to replace them.",...p.skipped?[`${p.skipped} drawn or embedded ${p.skipped===1?"piece":"pieces"} could not be converted.`]:[],"This is a picture of the look, so hover and motion do not come along."]}:null:f?Me({...e,...e.data,name:e.partName||e.name,lead:e.partName&&e.partName!==e.name?{name:e.name,says:e.says,aka:e.aka}:null},f,m,{keep:i,scene:u?d:null}):null}catch(v){return console.error(v),{code:"",steps:[],notes:["This one could not be written. Try another format."]}}},[e,m,i,p,u]),[b,y]=oo(g?.code||""),x=m==="prompt"&&e.kind==="part",$=x?b:g?.code,k=()=>po(Me({...e,...e.data,name:e.partName||e.name},f,"html",{keep:i,page:!0,scene:u?d:null}).code);return r("div",{class:"take",children:[r(U,{wrap:!0,items:n,value:m,onChange:w,label:"Where it is going"}),g?r(O,{children:[r("ol",{class:"steps",children:g.steps.map(v=>r("li",{children:v},v))}),x&&y,r("div",{class:"take-code",children:[r(Fe,{text:$,max:o?460:260}),r("div",{class:"take-bar",children:[r(pe,{primary:!0,text:$,children:["Copy ",m==="prompt"?"prompt":m==="figma"?"SVG":"code"]}),r(P,{icon:"download",onClick:()=>V(g.file,$),children:"Download"})]})]}),e.kind==="part"&&f&&r("div",{class:"test",children:[r(P,{icon:"external",onClick:k,children:"Open and test it"}),r("p",{children:[r("b",{children:"How to tell it works."})," The code opens on an empty page. Scroll, hover and reload it there: every motion listed above should play."]})]}),d&&/^(html|webflow|wordpress|wix)$/.test(m)&&r("label",{class:"toggle",children:[r("input",{type:"checkbox",checked:u,onChange:v=>h(v.currentTarget.checked)}),r("span",{children:["Put a moving background behind it",r("small",{children:["It stands in for the ",d.name.replace(/^(?!3D)./,v=>v.toLowerCase()),", in the same colours. The original is drawn by code that cannot be copied."]})]})]}),e.kind==="part"&&m!=="figma"&&r("label",{class:"toggle",children:[r("input",{type:"checkbox",checked:i,onChange:v=>l(v.currentTarget.checked)}),r("span",{children:["Keep the original words and pictures",r("small",{children:i?"These belong to the site you took them from. Replace them before you publish.":"Off: you get neutral text and grey pictures, ready for your own."})]})]}),g.notes.map(v=>r(te,{children:v},v)),e.kind==="part"&&m!=="figma"&&f?.warnings.map(v=>r(te,{tone:"warn",children:v},v))]}):r("p",{class:"wait",role:"status",children:p?.error||e.data.liftError||"Preparing the code"})]})}var ld=e=>Object.fromEntries(e.css.replace(/,\n\s*/g,", ").split(/;\s*(?:\n|$)/).filter(t=>t.includes(":")).map(t=>{let o=t.indexOf(":");return[t.slice(0,o).trim(),t.slice(o+1).trim()]}).filter(([t])=>!/^(width|height|position)$/.test(t))),cd=e=>/glass|blend/.test(e)?" look-over":/shadow|ring|shine|border/.test(e)?" look-raised":/edge-fade|mask/.test(e)?" look-ink":"",Vr=({l:e,big:t})=>r("span",{class:`look${t?" look-big":""}${cd(e.id)}`,"aria-hidden":"true",children:r("i",{style:ld(e),children:e.id==="text-gradient"?"Aa":""})}),Gm=(e,t)=>({kind:"motion",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),dd=(e,t)=>({kind:"look",name:e.name,aka:e.aka,says:e.says,find:e.find,why:e.why,sure:e.sure,...t,data:e}),pd=(e,t)=>({kind:"icon",name:jn(e),says:"A small symbol drawn as SVG.",...t,data:e}),hd=e=>{let t=e.markup.match(/data-fill="([^"]*)"/)?.[1],o=e.markup.match(/data-stroke="([^"]*)"/)?.[1];return{"--fill":t&&t!=="none"?t:void 0,color:e.colour,...t==="none"&&o&&o!=="none"&&{stroke:o},...t&&{fill:t}}},En=({i:e,size:t=24})=>r("span",{class:"art",style:{...hd(e),"--size":`${t}px`},dangerouslySetInnerHTML:{__html:e.markup}}),ud=({art:e,name:t,note:o,onClick:n,side:a})=>r("li",{children:r("button",{type:"button",class:"row",onClick:n,children:[e,r("span",{class:"row-text",children:[r("b",{children:t}),o&&r("small",{children:o})]}),a&&r("span",{class:"row-side",children:a}),r(W,{name:"chevron",size:14})]})}),md={view:"On scroll",load:"On load",hover:"On hover",press:"On press",pointer:"Near the pointer",loop:"Loops",scroll:"Follows scroll",state:"On change"},fd=e=>[Hn(e.on)?`\u201C${e.on.slice(0,40)}\u201D`:e.wide?"The whole page":e.what||e.on,!e.frames?.length||e.guessTiming?me(e).label.toLowerCase():""].filter(Boolean).join(", ");function qm({m:e,open:t,when:o,note:n,plain:a}){let s=ge(e);return r("li",{children:r("button",{type:"button",class:"row",onClick:()=>t(e),children:[!a&&r(Lr,{m:e}),r("span",{class:"row-text",children:[r("b",{children:e.name}),r("small",{children:n??`${o?`${md[e.trigger]||"On load"}, `:""}${fd(e)}`})]}),r("span",{class:"row-side",children:[s.duration&&!e.guessTiming&&e.trigger!=="scroll"?r("span",{children:s.duration}):null,e.uses>1&&r("small",{children:[e.uses," places"]})]}),r(W,{name:"chevron",size:14})]})})}var gd=({item:e,side:t,wide:o,live:n})=>{let a=e.data;return r("div",{class:`detail${o?" detail-wide":""}`,children:[r("div",{class:"col",children:[r("header",{class:"tag",children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:"Website"}),r("h1",{children:e.name}),e.says&&r("p",{class:"tag-says",children:e.says})]}),t,a.colours?.length>0&&r(I,{title:"Main colours",children:r("div",{class:"colour-chips",children:a.colours.map(s=>r(pe,{small:!0,text:s,children:[r(Ue,{colour:s,size:14}),s]},s))})})]}),r("div",{class:"col",children:r(I,{title:a.whole?"Full page picture":"Picture of the page",aside:a.whole?r("span",{class:"count",children:[a.w," \xD7 ",a.h]}):null,flush:!0,children:[a.whole&&r("div",{class:"pad",children:r(P,{icon:"download",onClick:async()=>V(`${D(e.host)}-page.${n?.blob?"png":"webp"}`,n?.blob||await(await fetch(a.src)).blob()),children:"Download the picture"})}),r("div",{class:"page-shot",children:r("img",{src:a.src||e.thumb,alt:`The page ${e.name}`})})]})})]})};function Vm(e){let{item:t}=e;return t.kind==="motion"?r(Rr,{...e}):t.kind==="recording"?r(zr,{...e}):t.kind==="site"?r(gd,{...e}):r(wd,{...e})}function wd({item:e,open:t,live:o,side:n,wide:a}){let{kind:s,data:i}=e,[l,p]=C(s==="icon"?i.matches:null),c={url:e.url,title:e.title,host:e.host};R(()=>{if(s!=="icon"||i.matches)return;let x=!0;return Gr(i).then($=>{x&&(p($),o?.update?.({name:jn(i,$),data:{...i,matches:$}}))}),()=>{x=!1}},[e.data]);let d=s==="part"?i.found||[]:[],u=s==="part"?i.motion||[]:[],h=s==="part"?i.icons||[]:[],m=r("header",{class:`tag tag-${s}`,children:[r("span",{class:"hole","aria-hidden":"true"}),r("p",{class:"tag-sure",children:e.sure==="likely"?"Most likely called":s==="style"?"The style of":"This is called"}),r("h1",{children:e.name}),e.aka?.length>0&&r("p",{class:"tag-aka",children:["Also ",e.aka.join(", ")]}),e.says&&r("p",{class:"tag-says",children:e.says})]}),w=r(O,{children:[s==="look"&&r("div",{class:"art-box art-look",children:r(Vr,{l:i,big:!0})}),s==="icon"&&r("div",{class:"art-box art-icon",children:[r(En,{i,size:72}),r(En,{i,size:24})]}),e.thumb&&s!=="icon"&&!u.length&&r("img",{class:"shot",src:e.thumb,alt:`${e.name} on ${e.host}`})]}),f=r(O,{children:[h.length>0&&r(I,{title:h.length>1?"Icons":"Icon",children:r("div",{class:"icon-grid",children:[h.filter(x=>x.markup).map(x=>r("button",{type:"button",title:"Name this icon",onClick:()=>t(pd(x,c)),children:r(En,{i:x})},x.key)),h.filter(x=>!x.markup).map(x=>r("span",{class:"chip",children:x.hint},x.hint))]})}),s==="icon"&&r(I,{title:"Where it comes from",flush:!0,children:l?l.exact.length||l.close.length?r("ul",{class:"rows still",children:(l.exact.length?l.exact:l.close).slice(0,5).map(x=>r("li",{children:r("a",{class:"row",href:x.url,target:"_blank",rel:"noreferrer",children:[r("span",{class:"row-text",children:[r("b",{children:[x.set,": ",x.name]}),r("small",{children:l.exact.length?`The exact same drawing. Licence: ${x.licence}`:`Looks ${x.score}% alike. Licence: ${x.licence}`})]}),r(W,{name:"external",size:14})]})},x.set+x.name))}):r("p",{class:"pad",children:"No free icon set has this drawing. It was probably made for this site."}):r("p",{class:"wait pad",role:"status",children:"Looking through 44,785 free icons"})}),s==="part"&&i.fonts?.length>0&&r(I,{title:"Text",flush:!0,children:r("ul",{class:"rows still",children:i.fonts.map((x,$)=>{let k=kt(x.family);return r("li",{children:r("div",{class:"row",children:[r("span",{class:"row-text",children:[r("b",{children:k.name}),r("small",{children:[x.size,"px, weight ",x.weight,k.licence==="licensed"?`. Paid or private. Free stand-in: ${k.use}`:k.licence==="free"?". Free on Google Fonts":""]})]}),r(Ue,{colour:x.colour,size:16})]})},$)})})}),i.picture&&r(I,{title:"Picture file",children:[r("dl",{class:"facts-list",children:[r("div",{children:[r("dt",{children:"Real size"}),r("dd",{children:[i.picture.w," \xD7 ",i.picture.h,"px"]})]}),r("div",{children:[r("dt",{children:"Shown at"}),r("dd",{children:[Math.round(i.rect.w)," \xD7 ",Math.round(i.rect.h),"px"]})]})]}),r("p",{class:"soft",children:["Pictures usually belong to someone. ",r("a",{href:i.picture.src,target:"_blank",rel:"noreferrer",children:"Open the original"})," to study it, and use your own on your site."]})]}),(s==="part"||s==="look")&&i.colours?.length>0&&r(I,{title:"Colours",children:r("div",{class:"colour-chips",children:i.colours.map(x=>{let $=Y(x);return $&&r(pe,{small:!0,text:fe($),title:`Copy ${fe($)}`,children:[r(Ue,{colour:x,size:14}),fe($),r("small",{children:On($)})]},x)})})}),e.why?.length>0&&s!=="style"&&r(I,{title:"Why this name",children:r("ul",{class:"why",children:e.why.filter(Boolean).slice(0,5).map(x=>r("li",{children:x},x))})}),n]}),g=d.length>0&&r(I,{title:"Colours and effects in here",flush:!0,children:r("ul",{class:"rows",children:d.map((x,$)=>r(ud,{art:r(Vr,{l:x}),name:x.name,note:x.behind?"On the box behind it":x.why?.[0],onClick:()=>t(dd(x,c))},`l${$}`))})}),b=(s!=="part"||i.lifted)&&r("div",{class:"all",children:r(P,{icon:"archive",onClick:async()=>ye(D(e.name),await un(e)),children:"Download everything as a zip"})});if(s==="part")return r(vd,{item:e,live:o,wide:a,tag:m,art:w,inside:g,rest:f,zip:b,motion:u});let y=r(I,{title:"Code and files",children:[r(Pn,{item:e,getFigma:o?.figma,tall:a}),b]});return a?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[m,w,g,f]}),r("div",{class:"col",children:[o?.preview,y]})]}):r("div",{class:"detail",children:[m,w,g,y,f]})}var yd=e=>{let t=o=>(o.scene?100:0)+(ft(o)?50:0)+(o.onParent?20:0)+({loop:8,view:7,load:7,scroll:6,state:4,hover:3,press:1}[o.trigger]||0)-(/generic|colour|^loop$/.test(o.id)?6:0);return e.reduce((o,n,a)=>t(n)>t(e[o])?a:o,0)};function vd({item:e,live:t,wide:o,tag:n,art:a,inside:s,rest:i,zip:l,motion:p}){let c=e.data,[d,u]=C(()=>yd(p)),h=d==="film",m=h?null:p[Math.min(d,p.length-1)],w=p.some(X=>X.scene),[f,g]=C("motion"),b=$n(m,t,X=>t.update(De=>({data:{...De.data,motion:De.data.motion.map(je=>je.ref===m.ref&&je.id===m.id&&je.trigger===m.trigger?{...je,stage:X}:je)}}))),y=e.partName||e.name,x=c.section||/hero|section|page/i.test(y)?"section":"component",$=p.length>0&&m,k=(p.length>1||!w&&p.length>0&&(t?.film||e.film))&&r("div",{class:"chips pick",role:"tablist","aria-label":`Motion in this ${x}`,children:[p.map((X,De)=>r("button",{type:"button",role:"tab","aria-selected":d===De,onClick:()=>u(De),children:[X.name,p.filter(je=>je.name===X.name).length>1?r("small",{children:(X.what||X.trigger).toLowerCase()}):null]},De)),!w&&r("button",{type:"button",role:"tab","aria-selected":h,onClick:()=>u("film"),children:"Film of the page"})]}),v=r(wt,{film:e.film,filming:e.filming,error:e.filmError,name:e.name,shoot:t?.film,thumb:e.thumb,tall:o}),j=p.length>0?r(I,{title:`Motion in this ${x}`,aside:r("span",{class:"count",children:p.length}),children:[k,h?v:r(O,{children:[r(xn,{m,item:e,live:t,stage:m.stage,waiting:b,tall:o},d),r("div",{class:"about",children:[r("h3",{children:m.name}),r("p",{children:m.says}),r("ul",{class:"kinds",children:ue(m).map(X=>r("li",{children:X},X))})]})]})]}):t?.film||e.film?r(I,{title:"Motion",children:[r("p",{class:"soft pad-low",children:"Nothing moves here by itself. If it moves when you scroll or when the page loads, film it."}),v]}):null,T=$&&r(I,{title:m.scene?"How it moves":"From start to end",aside:r(yt,{m}),children:[m.scene?r(O,{children:[r("p",{class:"pad-low",children:m.id==="video-loop"?"It plays by itself and starts again when it ends.":"It is drawn new for every frame, so it has no fixed start or end. The six pictures above show one stretch of it."}),r(Qe,{m})]}):r(O,{children:[r(bn,{m}),r("details",{class:"more",children:[r("summary",{children:"All values"}),r(Qe,{m})]})]}),m.guessTiming&&t?.record&&r("div",{class:"callout",children:[r("p",{children:"The time and speed are inferred. Record it once and they will be measured."}),r(P,{small:!0,icon:"record",onClick:()=>t.record(m),children:"Record it"})]})]}),F=$?f:"part",S=r(I,{title:"Get the code",children:[$&&r("div",{class:"switch",children:r(U,{items:[["motion","Only this animation"],["part",x==="section"?"The whole section":"The whole component"]],value:F,onChange:g,label:"What to take"})}),F==="motion"?r(vt,{m,stage:m.stage,tall:o,bare:!0},m.id+d):r(Pn,{item:e,getFigma:t?.figma,tall:o}),F==="part"&&l]}),M=F==="motion"&&r(bt,{m,stage:m.stage,tall:o,film:e.film}),re=r(et,{m,item:e});return o?r("div",{class:"detail detail-wide",children:[r("div",{class:"col",children:[n,j,!p.length&&a,T,s,i]}),r("div",{class:"col",children:[t?.preview,S,M,re]})]}):r("div",{class:"detail",children:[n,!p.length&&a,j,T,S,M,re,s,i]})}var Xr=e=>e.host.replace(/\W+/g,"-"),Yr=new Set;function bd(e,t){let[,o]=C(0);R(()=>{if(!t)return;let n=!0;for(let a of e.slice(0,8)){let s=a.family+a.weight;Yr.has(s)||(Yr.add(s),(async()=>{try{let i=await(await fetch(a.file)).arrayBuffer(),l=new FontFace(`site ${a.family}`,i,{weight:a.weight});await l.load(),document.fonts.add(l),n&&o(p=>p+1)}catch{}})())}return()=>{n=!1}},[e])}var An=(e,t)=>{try{if(t===void 0)return localStorage.getItem(e);localStorage.setItem(e,t)}catch{}return null};function tf({sheet:e,tall:t,getShot:o}){let[n,a]=C(()=>He.some(y=>y.id===An("format"))?An("format"):"design"),[s,i]=C(!0),[l,p]=C(0),[c,d]=C(!1),[u,h]=C(!1),m=He.find(y=>y.id===n),w=m.files(e,{full:s}),f=w[Math.min(l,w.length-1)],g=y=>{a(y),p(0),An("format",y)};return r(I,{title:"Take the whole style",children:r("div",{class:"take",children:[r("div",{class:"pack",children:[r("div",{children:[r("b",{children:"Design pack"}),r("p",{children:"All tokens, components, animations, icons, a style guide and DESIGN.md in one zip."}),r("label",{class:"toggle toggle-small",children:[r("input",{type:"checkbox",checked:u,onChange:y=>h(y.currentTarget.checked)}),r("span",{children:["Add the picture files too",r("small",{children:"They belong to the site. Use them as reference only."})]})]})]}),r(P,{primary:!0,icon:"archive",disabled:c,onClick:async()=>{d(!0);try{await ye(`${Xr(e)}-design-pack`,await dn(e,{shot:await o?.(),pictures:u}))}finally{d(!1)}},children:c?"Packing":"Download pack"})]}),r(U,{items:Ia,value:m.group,onChange:y=>g(He.find(x=>x.group===y).id),label:"Kind of file"}),r(U,{wrap:!0,items:He.filter(y=>y.group===m.group).map(y=>[y.id,y.label]),value:n,onChange:g,label:"Format"}),r("ol",{class:"steps",children:m.steps.map(y=>r("li",{children:y},y))}),n==="design"&&r(U,{items:[["full","Full"],["short","Short"]],value:s?"full":"short",onChange:y=>i(y==="full"),label:"How much detail"}),r("div",{class:"take-code",children:[w.length>1&&r("div",{class:"files",children:r(U,{items:w.map((y,x)=>[x,y.name.split("/").pop()]),value:l,onChange:p,label:"Files"})}),r(Fe,{text:f.text,max:t?520:220}),r("div",{class:"take-bar",children:[r(pe,{primary:!0,text:f.text,children:["Copy ",n==="prompt"?"prompt":f.name.split("/").pop()]}),w.length>1?r(P,{icon:"download",onClick:()=>ye(`${Xr(e)}-${n}`,w),children:["All ",w.length," files"]}):r(P,{icon:"download",onClick:()=>V(f.name,f.text),children:"Download"})]})]}),m.notes.map(y=>r(te,{children:y},y))]})})}function of({sheet:e,live:t}){let[o,n]=C("hex"),a=N(e),s=Object.fromEntries(a.colours.map(d=>[d.key,d]));bd(e.fontFiles||[],t);let i=e.colours.filter(d=>d.share>0),l=Math.max(0,100-i.reduce((d,u)=>d+u.share,0)),p=Y(e.colours.find(d=>d.token==="background")?.hex||"#fff"),c=d=>{let u=(e.fontFiles||[]).find(h=>h.family===d||e.fonts.find(m=>m.name===d&&m.stack?.includes(h.family)));return`${u?`"site ${u.family}", `:""}"${d}", "${e.fonts.find(h=>h.name===d)?.use||"Inter"}", Inter, sans-serif`};return r(O,{children:[r(I,{title:"Colours",aside:r(U,{items:[["hex","HEX"],["rgb","RGB"],["hsl","HSL"]],value:o,onChange:n,label:"How colours are written"}),flush:!0,children:[r("div",{class:"mix",role:"img","aria-label":i.map(d=>`${d.name} ${Math.round(d.share)}%`).join(", "),children:[i.map(d=>r("i",{style:{flexGrow:Math.max(d.share,1.2),"--c":d.hex}},d.token)),l>1&&r("i",{class:"mix-rest",style:{flexGrow:l}})]}),r("ul",{class:"rows",children:e.colours.map(d=>r("li",{children:r(Fn,{text:s[d.token][o],children:[r(Ue,{colour:d.hex}),r("span",{class:"row-text",children:[r("b",{children:d.name}),r("small",{children:d.role})]}),r("span",{class:"row-side",children:[r("code",{children:s[d.token][o]}),d.share>=1?r("small",{children:[Math.round(d.share),"% of the page"]}):null]})]})},d.token))})]}),r(I,{title:"Type",flush:!0,children:[r("ul",{class:"rows still",children:e.fonts.map(d=>r("li",{children:r("div",{class:"row font-row",children:[r("span",{class:"font-aa",style:{fontFamily:c(d.name),fontWeight:d.weights[d.weights.length-1]>500?600:400},children:"Aa"}),r("span",{class:"row-text",children:[r("b",{children:d.name}),r("small",{children:[d.role,". ",d.licence==="licensed"?`Paid or private. Use ${d.use} for free.`:d.licence==="free"?"Free on Google Fonts.":"Already on most devices."]})]})]})},d.name))}),r("ol",{class:"scale",children:e.scale.map(d=>r("li",{children:[r("span",{style:{fontFamily:c(d.font),fontSize:`${Math.min(d.size,40)}px`,fontWeight:d.weight,letterSpacing:`${d.spacing}em`,textTransform:d.up?"uppercase":"none"},children:d.sample||"Sample"}),r("small",{children:[d.name,", ",Math.round(d.size),"px, weight ",d.weight,", line ",d.line,d.spacing?`, spacing ${d.spacing}em`:""]})]},d.name))})]}),r(I,{title:"Shape and space",children:[r("dl",{class:"facts-list",children:[r("div",{children:[r("dt",{children:"Content width"}),r("dd",{children:[e.layout.width,"px"]})]}),e.layout.section>0&&r("div",{children:[r("dt",{children:"Around sections"}),r("dd",{children:[e.layout.section,"px"]})]}),e.layout.gap>0&&r("div",{children:[r("dt",{children:"Between items"}),r("dd",{children:[e.layout.gap,"px"]})]}),r("div",{children:[r("dt",{children:"Spacing step"}),r("dd",{children:[e.unit,"px"]})]})]}),e.radii.length>0&&r("div",{class:"corners",children:e.radii.map(d=>r("span",{children:[r("i",{style:{borderTopLeftRadius:`${Math.min(d.px,40)}px`}}),d.px===9999?"Round":`${d.px}px`]},d.name))}),e.shadows.length>0?r("div",{class:"shadows",children:e.shadows.slice(0,4).map(d=>r("span",{children:[r("i",{style:{boxShadow:d.css}}),d.name]},d.css))}):r("p",{class:"soft",children:"No shadows. Surfaces are flat."})]}),(a.border.length>0||a.gradient.length>0)&&r(I,{title:"Lines and gradients",flush:!0,children:r("ul",{class:"rows",children:[a.border.map(d=>r("li",{children:r(Fn,{text:`${d.px}px ${d.style} ${d.colour}`,children:[r("span",{class:"line-art",children:r("i",{style:{borderTop:`${Math.min(d.px,8)}px ${d.style} ${d.colour}`}})}),r("span",{class:"row-text",children:[r("b",{children:[d.px,"px ",d.style," line"]}),r("small",{children:d.colour})]})]})},d.key)),a.gradient.map(d=>r("li",{children:r(Fn,{text:d.css,children:[r("span",{class:"swatch",style:{background:d.css,width:"28px",height:"28px"}}),r("span",{class:"row-text",children:[r("b",{children:d.name}),r("small",{children:d.css})]})]})},d.key))]})}),e.buttons.length>0&&r(I,{title:"Buttons",children:r("div",{class:"buttons",style:{background:p&&e.buttons.some(d=>{let u=Y(d.bg);return u&&u.a>.1&&Ln(u,p)>1.05})?e.colours[0].hex:void 0},children:e.buttons.slice(0,4).map((d,u)=>r("span",{title:d.name,style:{background:d.image&&d.image!=="none"?d.image:d.bg,color:d.fg,border:d.border||"none",borderRadius:d.radius,boxShadow:d.shadow,padding:`${Math.min(d.padY,14)}px ${Math.min(d.padX,26)}px`,font:`${d.weight} ${Math.min(d.size,16)}px/1.2 ${c(e.scale.find(h=>h.name==="body")?.font)}`},children:d.text||d.name},u))})}),r(I,{title:"Keep it on style",children:r("ul",{class:"dos",children:[e.rules.yes.map(d=>r("li",{class:"do",children:d},d)),e.rules.no.map(d=>r("li",{class:"dont",children:d},d))]})}),e.tech?.length>0&&r(I,{title:"Built with",children:r("div",{class:"chip-row",children:e.tech.map(d=>r("span",{class:"chip",children:[d.name,d.version?` ${d.version}`:""]},d.name))})})]})}function Fn({text:e,children:t}){let[o,n]=C(!1);return r("button",{type:"button",class:"row",title:`Copy ${e}`,onClick:async()=>{await navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),1200)},children:[t,o&&r("span",{class:"row-done",role:"status",children:"Copied"})]})}var xd="whatsit",Jr=new BroadcastChannel("whatsit"),$d,kd=()=>$d??=new Promise((e,t)=>{let o=indexedDB.open(xd,1);o.onupgradeneeded=()=>{let n=o.result;n.createObjectStore("items",{keyPath:"id"}),n.createObjectStore("folders",{keyPath:"id"})},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)}),$e=e=>new Promise((t,o)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>o(e.error)});async function se(e,t,o){let n=await kd(),a=n.transaction(e,t),s=await o(a);return await new Promise((i,l)=>{if(t==="readonly")return i();a.oncomplete=i,a.onerror=a.onabort=()=>l(a.error||new Error("The browser refused to save. The disk may be full."))}),s}var ho=new Set,ke=()=>{ho.forEach(e=>e()),Jr.postMessage(1)};Jr.onmessage=()=>ho.forEach(e=>e());var Kr=e=>(ho.add(e),()=>ho.delete(e)),Zr=()=>crypto.randomUUID(),Rn=async()=>(await se(["items"],"readonly",e=>$e(e.objectStore("items").getAll()))).sort((e,t)=>t.created-e.created),uo=async()=>(await se(["folders"],"readonly",e=>$e(e.objectStore("folders").getAll()))).sort((e,t)=>e.name.localeCompare(t.name));async function sf(e){let t={id:Zr(),created:Date.now(),folder:"",tags:[],note:"",...e};if(await se(["items"],"readwrite",o=>o.objectStore("items").put(t)),!await se(["items"],"readonly",o=>$e(o.objectStore("items").count(t.id))))throw new Error("The browser did not keep it. Free some disk space and save again.");return ke(),t}async function rf(e,t){let o=await se(["items"],"readwrite",async n=>{let a=n.objectStore("items"),s=await $e(a.get(e));if(!s)return null;let i={...s,...t};return a.put(i),i});return ke(),o}async function lf(e){let t=await se(["items"],"readwrite",async o=>{let n=o.objectStore("items"),a=await $e(n.get(e));return n.delete(e),a});return ke(),t}async function cf(e){await se(["items"],"readwrite",t=>t.objectStore("items").put(e)),ke()}async function Qr(e){let t=e.trim().slice(0,60);if(!t)return null;let o=(await uo()).find(a=>a.name.toLowerCase()===t.toLowerCase());if(o)return o;let n={id:Zr(),name:t,created:Date.now()};return await se(["folders"],"readwrite",a=>a.objectStore("folders").put(n)),ke(),n}async function df(e,t){t.trim()&&(await se(["folders"],"readwrite",async o=>{let n=o.objectStore("folders"),a=await $e(n.get(e));a&&n.put({...a,name:t.trim().slice(0,60)})}),ke())}async function pf(e){let t=await se(["items","folders"],"readwrite",async o=>{let n=o.objectStore("folders"),a=await $e(n.get(e));n.delete(e);let s=o.objectStore("items"),i=[];for(let l of await $e(s.getAll()))l.folder===e&&(i.push(l.id),s.put({...l,folder:""}));return{folder:a,ids:i}});return ke(),t}async function hf({folder:e,ids:t}){e&&(await se(["items","folders"],"readwrite",async o=>{o.objectStore("folders").put(e);let n=o.objectStore("items");for(let a of t){let s=await $e(n.get(a));s&&!s.folder&&n.put({...s,folder:e.id})}}),ke())}var uf=[["site","Websites","globe"],["section","Sections","section"],["component","Components","component"],["motion","Animations","motion"],["recording","My Motion Recordings","film"],["style","Design systems","palette"],["extra","Effects and icons","layers"]],_d=/^(hero|hero-split|logo-strip|bento|card-grid|pricing|testimonials|faq|stats|cta-band|footer|feature-split|features|timeline|gallery|newsletter|nav-bar|nav-sticky|nav-floating|announcement|section|page)$/,mf=e=>e.kind==="part"?e.data.section||e.data.section===void 0&&_d.test(e.data.id)?"section":"component":/^(site|motion|recording|style)$/.test(e.kind)?e.kind:"extra",ff=async()=>JSON.stringify({app:"whatsit",version:1,exported:new Date().toISOString(),folders:await uo(),items:await Rn()});async function gf(e){let t;try{t=JSON.parse(e)}catch{throw new Error("That file is not a Whatsit backup.")}if(t?.app!=="whatsit"||!Array.isArray(t.items))throw new Error("That file is not a Whatsit backup.");let o=t.items.filter(n=>n&&typeof n.id=="string"&&typeof n.name=="string"&&n.kind&&n.data);return await se(["items","folders"],"readwrite",n=>{for(let a of t.folders||[])a?.id&&typeof a.name=="string"&&n.objectStore("folders").put({id:a.id,name:a.name,created:a.created||Date.now()});for(let a of o)n.objectStore("items").put(a)}),ke(),o.length}function xf({folders:e,value:t,onChange:o,label:n="Folder"}){let[a,s]=C(!1),i=H(null);ba(()=>{a&&i.current?.focus()},[a]);let l=async()=>{let p=await Qr(i.current?.value||"");s(!1),p&&o(p.id)};return a?r("form",{class:"folder-new",onSubmit:p=>{p.preventDefault(),l()},children:[r("input",{ref:i,"aria-label":"New folder name",placeholder:"Folder name",maxLength:60,onKeyDown:p=>{p.key==="Escape"&&(p.stopPropagation(),s(!1))}}),r(P,{small:!0,type:"submit",onClick:l,children:"Add"})]}):r("label",{class:"folder-pick",children:[r(W,{name:"folder"}),r("select",{"aria-label":n,value:t,onChange:p=>{p.currentTarget.value==="+"?(p.currentTarget.value=t,s(!0)):o(p.currentTarget.value)},children:[r("option",{value:"",children:"No folder"}),e.map(p=>r("option",{value:p.id,children:p.name},p.id)),r("option",{value:"+",children:"New folder\u2026"})]})]})}function Mf(){let[e,t]=C({items:[],folders:[],ready:!1});return R(()=>{let o=!0,n=async()=>{let[s,i]=await Promise.all([Rn(),uo()]);o&&t({items:s,folders:i,ready:!0})};n();let a=Kr(n);return()=>{o=!1,a()}},[]),e}var Cf=async()=>{let{loadColourNames:e}=await import("./shared-YXX2MJS7.js"),{loadGoogleFonts:t}=await import("./shared-YVW3TV4O.js"),o=async s=>(await fetch(chrome.runtime.getURL(`data/${s}`))).json(),[n,a]=await Promise.all([o("colours.json"),o("googlefonts.json")]);e(n),t(a)};export{O as a,Sd as b,C as c,R as d,ba as e,H as f,ee as g,Td as h,r as i,W as j,P as k,Eh as l,U as m,I as n,pe as o,at as p,Ah as q,V as r,ye as s,Fe as t,Ue as u,te as v,Fh as w,Rh as x,Lh as y,be as z,qe as A,Hh as B,Me as C,Gh as D,Ll as E,zs as F,ve as G,Ol as H,qh as I,Vh as J,Xh as K,Yh as L,Jh as M,Qh as N,eu as O,tu as P,D as Q,bc as R,xc as S,un as T,Mu as U,oo as V,po as W,em as X,Lr as Y,Hc as Z,Vr as _,Gm as $,dd as aa,pd as ba,En as ca,qm as da,Vm as ea,tf as fa,of as ga,sf as ha,rf as ia,lf as ja,cf as ka,Qr as la,df as ma,pf as na,hf as oa,uf as pa,mf as qa,ff as ra,gf as sa,xf as ta,Mf as ua,Cf as va};
