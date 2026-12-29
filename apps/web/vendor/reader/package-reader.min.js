/*! eXeLearning browser reader, AGPL-3.0. Includes fflate.
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var ye=Object.freeze,et=Object.defineProperty;var xe=(e,t)=>ye(et(e,"raw",{value:ye(t||e.slice())}));var O=Uint8Array,B=Uint16Array,tt=Int32Array,be=new O([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ze=new O([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nt=new O([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ee=function(e,t){for(var n=new B(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new tt(n[30]),i=1;i<30;++i)for(var a=n[i];a<n[i+1];++a)r[a]=a-n[i]<<5|i;return{b:n,r}},Ae=Ee(be,2),Me=Ae.b,rt=Ae.r;Me[28]=258,rt[258]=28;var Ue=Ee(ze,0),it=Ue.b,At=Ue.r,re=new B(32768);for(z=0;z<32768;++z)P=(z&43690)>>1|(z&21845)<<1,P=(P&52428)>>2|(P&13107)<<2,P=(P&61680)>>4|(P&3855)<<4,re[z]=((P&65280)>>8|(P&255)<<8)>>1;var P,z,H=(function(e,t,n){for(var i=e.length,r=0,a=new B(t);r<i;++r)e[r]&&++a[e[r]-1];var d=new B(t);for(r=1;r<t;++r)d[r]=d[r-1]+a[r-1]<<1;var f;if(n){f=new B(1<<t);var h=15-t;for(r=0;r<i;++r)if(e[r])for(var y=r<<4|e[r],l=t-e[r],o=d[e[r]-1]++<<l,s=o|(1<<l)-1;o<=s;++o)f[re[o]>>h]=y}else for(f=new B(i),r=0;r<i;++r)e[r]&&(f[r]=re[d[e[r]-1]++]>>15-e[r]);return f}),Z=new O(288);for(z=0;z<144;++z)Z[z]=8;var z;for(z=144;z<256;++z)Z[z]=9;var z;for(z=256;z<280;++z)Z[z]=7;var z;for(z=280;z<288;++z)Z[z]=8;var z,Le=new O(32);for(z=0;z<32;++z)Le[z]=5;var z;var ot=H(Z,9,1);var st=H(Le,5,1),te=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},S=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},ne=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},at=function(e){return(e+7)/8|0},ke=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new O(e.subarray(t,n))};var lt=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],T=function(e,t,n){var i=new Error(t||lt[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,T),!n)throw i;return i},ct=function(e,t,n,i){var r=e.length,a=i?i.length:0,d=r*8,f=!n,h=t.i,y=f||h!=2,l=t.f||0,o=t.p||0,s=t.b||0,c=t.l,u=t.d,v=t.m,w=t.n;if(!r||l&&!c)return f?new O(0):n.subarray(0,t.b||0);f&&(n=new O(r*3));var p=function(de){var me=n.length;if(de>me){var we=new O(Math.max(me*2,de));we.set(n),n=we}};do{if(!c){l=S(e,o,1);var g=S(e,o+1,3);if(o+=3,g)if(g==1)c=ot,u=st,v=9,w=5;else if(g==2){var b=S(e,o,31)+257,x=S(e,o+10,15)+4,E=b+S(e,o+5,31)+1;o+=14;for(var U=new O(E),k=new O(19),L=0;L<x;++L)k[nt[L]]=S(e,o+L*3,7);o+=x*3;for(var X=te(k),Je=(1<<X)-1,Xe=H(k,X,1),L=0;L<E;){var ue=Xe[S(e,o,Je)];o+=ue&15;var m=ue>>4;if(m<16)U[L++]=m;else{var j=0,Y=0;for(m==16?(Y=3+S(e,o,3),o+=2,j=U[L-1]):m==17?(Y=3+S(e,o,7),o+=3):m==18&&(Y=11+S(e,o,127),o+=7);Y--;)U[L++]=j}}var he=U.subarray(0,b),I=U.subarray(b);v=te(he),w=te(I),c=H(he,v,1),u=H(I,w,1)}else T(1);else{var m=at(o)+4,A=e[m-4]|e[m-3]<<8,M=m+A;if(M>r){h&&T(0);break}y&&p(s+A),n.set(e.subarray(m,Math.min(M,m+n.length-s)),s),t.b=s+=A,t.p=o=M*8,t.f=l;continue}if(o>d){h&&T(0);break}}y&&p(s+131072);for(var Ye=(1<<v)-1,Qe=(1<<w)-1,Q=o;;Q=o){var j=c[ne(e,o)&Ye],R=j>>4;if(o+=j&15,o>d){h&&T(0);break}if(j||T(2),R<256)n[s++]=R;else if(R==256){Q=o,c=null;break}else{var pe=R-254;if(R>264){var L=R-257,q=be[L];pe=S(e,o,(1<<q)-1)+Me[L],o+=q}var _=u[ne(e,o)&Qe],ee=_>>4;_||T(3),o+=_&15;var I=it[ee];if(ee>3){var q=ze[ee];I+=ne(e,o)&(1<<q)-1,o+=q}if(o>d){h&&T(0);break}y&&p(s+131072);var ve=s+pe;if(s<I){var ge=a-I,_e=Math.min(I,ve);for(ge+s<0&&T(3);s<_e;++s)n[s]=i[ge+s]}for(;s<ve;++s)n[s]=n[s-I]}}t.l=c,t.p=Q,t.b=s,t.f=l,c&&(l=1,t.m=v,t.d=u,t.n=w)}while(!l&&(y||s<n.length));return s!=n.length&&f?ke(n,0,s):n.subarray(0,s)};var ft=new O(0);function Oe(e,t){return ct(e,{i:2},t&&t.out,t&&t.dictionary)}var ie=typeof TextDecoder<"u"&&new TextDecoder,ut=0;try{ie.decode(ft,{stream:!0}),ut=1}catch{}var ht=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:ke(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Se(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(ie)return ie.decode(e);var r=ht(e),a=r.s,n=r.r;return n.length&&T(8),a}}var pt=/^(?:https?|mailto|tel):$/;function Te(e,t,n){let i;try{i=new URL(t,n)}catch{return}!pt.test(i.protocol)||i.username||i.password||e.open(i.href,"_blank","noopener,noreferrer")}var oe="allow-scripts allow-forms allow-downloads allow-presentation",vt=String.raw`(event, link, href) =>
    event.target === link && /^(?!\/\/)[^:?#]*\.x?html?(?:[?#]|$)/i.test(href)
        ? (link.closest('#siteNav') && window.$exeExport?.setUrlParam?.(href, 'nav', 'false')) || href
        : ''`,Ie=(e,t=!0)=>`<script>
if (${e}) window.addEventListener('hashchange', () => window.__exeNavigate(location.hash || '#'));
document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    let href = link?.getAttribute('href');
    if (!href || /^(#|data:|javascript:)/i.test(href)) return;
    if (event.defaultPrevented && !(href = (${vt})(event, link, href))) return;
    // The sandbox opens no window. The reader opens a packaged file that a link wants in a new one,
    // unless the browser is to download it, which the sandbox allows.
    if (/^blob:/i.test(href) && (link.hasAttribute('download') || !/^_blank$/i.test(link.target))) return;
    if (${e}) {
        if (/^(mailto:|tel:)/i.test(href)) return;
        if (/^(?:https?:)?\\/\\//i.test(href)) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer external');
            return;
        }
    }
    if (!${t} && /^(?:https?:|\\/\\/)/i.test(href)) return event.stopPropagation();
    event.preventDefault();
    window.__exeNavigate(href);
});
<\/script>`,$=new WeakMap;function se(e){$.get(e)?.()}var De;function ae(e,t,n,i={}){let{page:r,images:a,url:d,teacher:f,retryLabel:h,storage:y}=i;se(e);let l=e.getAttribute("sandbox");if(!n||!l||l.split(/\s+/).some(g=>!oe.split(" ").includes(g)))throw new Error("Author content requires an opaque sandbox");e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen *"),e.removeAttribute("srcdoc");let o=e.ownerDocument.defaultView,s=crypto.getRandomValues(new Uint32Array(4)).join("-"),c=o.setTimeout(()=>{u(),e.src="about:blank";let g=e.ownerDocument.createElement("button");g.type="button",g.textContent=h||"Preview failed to load. Try again.",g.onclick=()=>ae(e,t,n,i);let m=e.style.display;e.style.display="none",e.before(g),$.set(e,()=>{$.delete(e),g.onclick=null,g.remove(),e.style.display=m})},15e3),u=()=>{o.clearTimeout(c),o.removeEventListener("message",v),$.delete(e)},v=g=>{if(!g.source||g.source!==e.contentWindow||g.origin!=="null"||g.data!==s||g.ports?.length!==1)return;u();let[m]=g.ports,A=Array.from(n.values()),M=A.map(x=>x.blob??null),b;try{b=i.onPage?.(),m.postMessage({html:t,blobs:M,page:r,images:a,render:Pe,state:y&&(y.value??""),listen:b?!0:void 0}),t=null}catch(x){throw m.close(),x}if(!y&&!M.includes(null))return m.close();$.set(e,()=>{$.delete(e),m.onmessage=null,m.close()}),m.onmessage=({data:x,ports:E})=>{if(y&&typeof x=="string"){y.value=x;return}if(!E.length&&typeof x?.href=="string")return i.onLink?.(x.href);if(!E.length&&Number.isInteger(x?.asset)){let U=A[x.asset]?.href;U&&i.onLink?.(U);return}if(!E.length&&x?.message!==void 0)return b?.(x.message);if(!(E.length!==1||!Number.isInteger(x?.index)))try{let U=A[x.index]?.child?.(x.page);if(!U)return;let k=a?.map(([L,X])=>[L,U.blobs.push(M[X])-1]);E[0].postMessage({...U,images:k,render:Pe})}finally{E[0].close()}}};$.set(e,u),o.addEventListener("message",v);let w=new URLSearchParams;f===!0&&w.set("exe-teacher","1");for(let g of["q","nav","exe-presentation"])d?.searchParams.has(g)&&w.set(g,d.searchParams.get(g));let p="data:text/html;charset=utf-8,"+encodeURIComponent(String.raw(De||(De=xe([`<!doctype html><body hidden><script>
    (() => {
        if (window.origin !== 'null' || parent === window) return;
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = ({ data }) => {
            port1.onmessage = null;
            if (data.state === undefined && !data.blobs.includes(null)) port1.close();
            const script = document.createElement('script');
            script.payload = { ...data, channel: port1 };
            script.textContent = data.render;
            document.body.appendChild(script);
        };
        const params = new URLSearchParams(location.search);
        const index = Number(params.get('frame'));
        const page = params.get('page') ?? undefined;
        parent.postMessage(params.has('frame') ? { index, page } : '`,`', '*', [port2]);
    })();
    <\/script>`])),s)).replaceAll("'","%27")+"?"+w+(d?.hash??"");try{if(e.src.startsWith("data:"))return e.contentWindow.location.replace(p)}catch{}e.src=p}var Pe=String.raw`(() => {
    const { html, blobs, images, page, channel, state, listen } = document.currentScript.payload;
    document.open();
    if (state !== undefined) {
        window.__exeStorage = { state, save: value => channel.postMessage(value) };
        if (listen) window.__exePostMessage = message => channel.postMessage({ message });
        window.__exeNavigate = href => {
            if (!/^blob:/i.test(href)) return channel.postMessage({ href });
            // The host knows a packaged image by its path. An address minted here means nothing to it.
            const asset = urls.indexOf(href.split('#')[0]);
            if (asset < 0) return;
            const name = images?.find(([, i]) => i === asset)?.[0];
            if (!name) return channel.postMessage({ asset });
            channel.postMessage({
                href: '../'.repeat(page.split('/').length - 1) + encodeURIComponent(name).replaceAll('%2F', '/'),
            });
        };
    }
    const urls = [];
    const url = i => urls[i] ??= blobs[i] instanceof Blob
        ? URL.createObjectURL(blobs[i]) : location.href.split('?')[0] + '?frame=' + i;
    // Each nested document must mint URLs in its own opaque origin.
    if (blobs.includes(null)) {
        addEventListener('message', event => {
            const i = event.data?.index;
            if (event.origin !== 'null' || !Number.isInteger(i) || blobs[i] !== null || event.ports.length !== 1) return;
            const child = [...document.querySelectorAll('iframe')].find(f => f.contentWindow === event.source);
            if (child && child.src === urls[i]) channel.postMessage(event.data, event.ports);
        });
    }
    function relative(value) {
        if (typeof value !== 'string' || /^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(value)) return;
        try {
            const ref = new URL(value, 'https://preview.invalid/' + page);
            if (ref.origin === 'https://preview.invalid') return { path: decodeURIComponent(ref.pathname.slice(1)), hash: ref.hash };
        } catch {}
    }
    if (new URLSearchParams(location.search).has('frame')) {
        addEventListener('click', event => {
            const ref = relative(event.target.closest('a')?.getAttribute('href'));
            if (event.defaultPrevented || !ref || !/\.x?html?$/i.test(ref.path)) return;
            const next = new URL(location.href);
            next.searchParams.set('page', ref.path);
            next.hash = ref.hash;
            event.preventDefault();
            location.assign(next);
        });
    }
    // Game and author scripts also build image names at run time.
    if (images?.length) {
        const paths = new Map(images);
        const resolve = value => {
            const ref = relative(value);
            return ref && paths.has(ref.path) ? url(paths.get(ref.path)) + ref.hash : value;
        };
        const proto = HTMLImageElement.prototype;
        const src = Object.getOwnPropertyDescriptor(proto, 'src');
        Object.defineProperty(proto, 'src', { ...src, set(value) { src.set.call(this, resolve(value)); } });
        const set = proto.setAttribute;
        proto.setAttribute = function(key, value) {
            return set.call(this, key, /^src$/i.test(key) ? resolve(value) : value);
        };
        // They also name images in the styles they set: a map's markers, the faces of a dice.
        // ponytail: only a style set on an element already in the page. Watch childList as well
        // if a game styles an element before it inserts it.
        new MutationObserver(records => {
            for (const target of new Set(records.map(record => record.target))) {
                const style = target.getAttribute('style');
                const next = style?.replace(/url\(\s*(["']?)(.*?)\1\s*\)/g, (all, quote, ref) => {
                    const to = resolve(ref);
                    return to === ref ? all : 'url("' + to + '")';
                });
                if (next !== style) target.setAttribute('style', next);
            }
        }).observe(document, { attributes: true, attributeFilter: ['style'], subtree: true });
    }
    document.write(html.replace(/exe-preview-asset:(\d+)/g, (original, i) => Object.hasOwn(blobs, i) ? url(i) : original));
    document.close();
    addEventListener('pagehide', () => { channel.close(); urls.forEach(u => URL.revokeObjectURL(u)); }, { once: true });
})();`;function G(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var Ce={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",eot:"application/vnd.ms-fontobject",css:"text/css",json:"application/json",js:"text/javascript",mjs:"text/javascript",html:"text/html",htm:"text/html",glb:"model/gltf-binary",stl:"model/stl",mp3:"audio/mpeg",mp4:"video/mp4",m4v:"video/mp4",m4a:"audio/mp4",webm:"video/webm",mov:"video/quicktime",avi:"video/x-msvideo",mkv:"video/x-matroska",aac:"audio/aac",flac:"audio/flac",ogg:"audio/ogg",oga:"audio/ogg",ogv:"video/ogg",wav:"audio/wav",vtt:"text/vtt"};function W(e){return/\.x?html?$/i.test(e)}function F(e){return e==null?null:typeof e=="string"?e:new TextDecoder().decode(e)}var gt="exe-external-media-child.min.js",le="libs/"+gt;function Re(e,t,n=i=>i){let i={[le]:t};for(let[r,a]of Object.entries(e)){if(r===le)continue;if(!W(r)){i[r]=a;continue}let f=`<script src="${"../".repeat(r.split("/").length-1)}${le}"><\/script>`,h=n(F(a)),y=/^idevices\/[\w-]+\/[\w.-]+\.html$/i.test(r)&&!/<(?:!doctype\s+html|html|head|body)\b/i.test(h);i[r]=y||h.includes(f)?h:h.replace(/<head(?:\s[^>]*)?>|$/i,l=>l?l+f:f)}return i}var Be=new WeakMap;function Fe(e){let t=new Map;for(let n of Object.keys(e)){let i=n.toLowerCase();t.has(i)||t.set(i,n)}Be.set(e,t)}var dt={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};function V(e){return e.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|quot|apos|lt|gt));/gi,(t,n,i,r)=>{if(r)return dt[r.toLowerCase()];let a=n?Number(n):parseInt(i,16);return a<=1114111?String.fromCodePoint(a):t})}function N(e,t,n="index.html"){if(!(typeof t!="string"||/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t)))try{let i=new URL(t,"https://preview.invalid/"+n);if(i.origin!=="https://preview.invalid")return;let r=decodeURIComponent(i.pathname.slice(1));if(!Object.hasOwn(e,r)){let a=Be.get(e);if(!a)return;let d=r.toLowerCase();r=a.get(d)??a.get(d.replace(/\/?$/,"/")+"index.html")}if(r&&Object.hasOwn(e,r))return{path:r,url:i,content:e[r]}}catch{}}function Ne(e,t,n="index.html"){let i=t.startsWith("?")?encodeURIComponent(n.split("/").pop())+t:t,r=N(e,i,n);if(r)return{...r,isPage:W(r.path)}}function We(e,t=!1){let n=new Map,i=[];for(let r of Object.keys(e))!/^(?:content\/resources|theme)\//.test(r)&&!(t&&r.startsWith("idevices/"))||K(r).startsWith("image/")&&(C(e[r],r,n),i.push([r,n.get(e[r]).index]));return{assets:n,images:i}}function qe(e,t,n,i,r){let a=F(e[n]);if(!a)return;let d=new Map(t.assets),f=He(a,e,d,n,i);return{html:wt(f,e,n,r),assets:d}}function mt(e,t){let n="libs/exe_math/tex-mml-svg.js",i={};for(let[a,d]of Object.entries(e))a.startsWith("libs/exe_math/")&&a.endsWith(".js")&&(i[a]=C(d,a,t));if(!i[n])throw new Error("The package does not include MathJax");return`<script>{
        const files = ${JSON.stringify(i).replaceAll("<","\\u003c")};
        const loader = (window.MathJax ??= {}).loader ??= {};
        loader.paths = { ...loader.paths, mathjax: 'https://preview.invalid/libs/exe_math', fonts: '[mathjax]/fonts' };
        (loader.pathFilters ??= []).push([ref => {
            const name = ref.name.replace('https://preview.invalid/', '');
            if (Object.hasOwn(files, name)) ref.name = files[name];
            return true;
        }, 40]);
    }<\/script><script src="${i[n]}"><\/script>`}function He(e,t,n,i="index.html",r="/",a=!1){let d=l=>N(t,l,i)?.content,f=l=>N(t,V(l),i);a||(e=e.replace(/(<iframe\b[^>]*?\ssrc=)("[^"]+"|'[^']+')/gi,(l,o,s)=>{let c=s[0],u=f(s.slice(1,-1))?.path;if(!u||!W(u))return l;if(!n.has(u)){let v=u.slice(0,u.lastIndexOf("/")+1),w=(p=u)=>{if(typeof p!="string"||!p.startsWith(v)||!W(p)||!Object.hasOwn(t,p))return;let g=new Map;return{html:He(F(t[p]),t,g,p,r,!0),page:p,blobs:Array.from(g.values(),A=>A.blob)}};n.set(u,{index:n.size,child:w})}return o+c+"exe-preview-asset:"+n.get(u).index+c})),e=e.replace(/(\s(?:href|src|data|data-model-src|data-magnifysrc)=)("[^"]+"|'[^']+')/gi,(l,o,s)=>{if(!/^["'](?:\.\.?\/)*content\/resources\//i.test(s))return l;let c=s[0],u=V(s.slice(1,-1)),v=K(u),w=!/^\shref/i.test(o);if(!/^(image|audio|video)\//.test(v)&&!(w&&/^(text\/html|model\/)/.test(v)))return l;let p=N(t,u,i);if(!p?.content)return l;let g=/^(audio|video)\//.test(v)?$e(p.path):"",m=C(p.content,u,n);return!w&&g&&(n.get(p.content).href=u),o+c+m+g+c}),e=e.replace(/&quot;((?:\.\.?\/)*content\/resources\/(?!&quot;)[^"<>]+?)(?=&quot;|["<>]|$)/gi,(l,o)=>{let s=f(o);return s?.content?"&quot;"+C(s.content,s.path,n):l}),e=e.replace(/(data-idevice-path="((?:\.\.?\/)*idevices\/[\w-]+\/)"[^>]*?data-idevice-template=")([\w.-]+\.html)"/gi,(l,o,s,c)=>{let u=F(d(s+c));return u?o+G(u)+'"':l}),r&&(e=e.replace(/data-idevice-path="(?:\.\.?\/)*idevices\/([\w-]+)\/"/gi,(l,o)=>'data-idevice-path="'+r+"files/perm/idevices/base/"+o+'/export/"')),e=e.replace(/<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*(["']).*?\1/gis,(l,o)=>je(l,i,t,n,o==='"'?"'":'"',o?V:void 0)),e=e.replace(/<link\s+(?=[^>]*rel=["']stylesheet["'])[^>]*?\bhref=("[^"]+"|'[^']+')[^>]*>/gi,(l,o)=>{let s=o.slice(1,-1),c=f(s),u=F(c?.content);if(u){let w=je(u,c.path,t,n).replace(/<\/style/gi,"<\\/style");return`<style>/* ${s.replace(/\*\//g,"* /")} */
${w}</style>`}return l});let h=[];e=e.replace(/<script\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[^<]*<\/script>/gi,(l,o)=>{let s=V(o.slice(1,-1));if(/^(?:\.\.?\/)*libs\/exe_math\/tex-mml-svg\.js$/i.test(s))return r?'<script src="'+r+'app/common/exe_math/tex-mml-svg.js"><\/script>':mt(t,n);if(s.endsWith("libs/exe_elpx_download/exe_elpx_download.js"))return"<script>window.downloadElpx = () => parent.postMessage({type:'exe-download-elpx'},'*');<\/script>";let c=F(d(s));if(c){r&&/^(?:\.\.?\/)*libs\/common\.js$/i.test(s)&&(c="window.MATHJAX_BASE_PATH="+JSON.stringify(r+"app/common/exe_math")+`;
`+c);let u=s.slice(0,s.lastIndexOf("/")+1),v=(A,M,b,x)=>{let E=d(u+b);return E?M+C(E,b,n)+x:A},w=/\stype=["']module["']/i.test(l);if(w&&(c=c.replace(/(\b(?:from|import)\s*(?:\(\s*)?["'])\.\/([\w.-]+\.m?js)(["'])/g,v)),/^(?:\.\.?\/)*idevices\/([\w-]+)\/\1\.js$/i.test(s)){let A=/(`|\bsrc=["'])\$\{(?:path|(?:[$\w]+\.)?idevicePath)\}([\w.-]+\.(?:png|svg|jpe?g|gif|webp))(["'`])/g;c=c.replace(A,v)}let p=c.replace(/<\/script/gi,"<\\/script"),g=s.replace(/\*\//g,"* /"),m=`<script${w?' type="module"':""}>/* ${g} */
${p}<\/script>`;return w||!/\sdefer(?=[\s=>])/i.test(l)||/\sasync(?=[\s=>])/i.test(l)?m:(h.push(m),"")}return l}),h.length&&(e=e.replace(/<\/body\s*>\s*(?:<\/html\s*>\s*)?$|$/i,l=>h.join("")+l)),e=e.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,l=>l.replace(/(\b(?:fetch|import)\s*\(\s*)("[^"\\]+"|'[^'\\]+')(?=\s*[,)])/g,(o,s,c)=>{let u=c[0],v=c.slice(1,-1),w=d(v);return w?s+u+C(w,v,n)+u:o}));let y=/"[^"]*"|'[^']*'|(\s(?:src|poster)\s*=\s*)(?:(["'])(.*?)\2|([^\s"'`<>]+))/gis;return e.replace(/<(img|video|audio|source|track)\b[^>]*>/gi,(l,o)=>l.replace(y,(s,c,u='"',v,w)=>{if(!c)return s;let p=f(v??w),g=p?.content;if(!(g instanceof ArrayBuffer||g instanceof Uint8Array||g instanceof Blob))return s;let m=/^\ssrc/i.test(c)&&!/^img$/i.test(o)?$e(p.path):"";return c+u+C(g,p.path,n)+m+u}))}function $e(e){return"#/"+encodeURIComponent(e.split("/").pop()).replaceAll("'","%27")}function je(e,t,n,i,r='"',a=d=>d){return e.replace(/url\(\s*(?:(?=(["']|&quot;|&#39;)(?!\1)(.+?)\1)\1\2\1|([^"')]+?))\s*\)/gi,(d,f,h,y)=>{let l=N(n,a(h??y),t);return l?.content?`url(${r}${C(l.content,l.path,i)}${r})`:d})}function C(e,t,n){if(!n.has(e)){let i=K(t),r=e instanceof Blob?e:new Blob([e],{type:i});i.startsWith("image/")&&r.type!==i&&(r=r.slice(0,r.size,i)),n.set(e,{index:n.size,blob:r})}return"exe-preview-asset:"+n.get(e).index}function K(e){let t=e.split(/[?#]/)[0].split(".").pop().toLowerCase();return Object.hasOwn(Ce,t)?Ce[t]:"application/octet-stream"}function wt(e,t,n,i){if(!/\.pdf/i.test(e))return e;let r=(a,d)=>{let f=V(d.slice(1,-1));if(!/\.pdf(?:[?#]|$)/i.test(f))return a;let h=N(t,f,n);if(!h?.content)return a;let y=h.path.split("/").pop();return`<p class="exe-preview-pdf-link"><a href="${G(f)}">${G(i)}: ${G(y)}</a></p>`};return e.replace(/<object\b[^>]*?\sdata=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/object>/gi,r).replace(/<embed\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>/gi,r).replace(/<iframe\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/iframe>/gi,r)}var Ze=/^(audio|video)\//,Ke=Object.freeze({maxEntries:5e3,maxUncompressedBytes:500*1024*1024,maxCompressedBytes:250*1024*1024}),D=class extends Error{constructor(t,n,i,r){super(t,r),this.name="ZipReadError",this.code=t,this.key=n,this.params=i}};function J(e,t){if(e>t)throw new D("PACKAGE_TOO_LARGE","error.packageTooLarge",{size:e,max:t})}async function $t(e,t,n=Ke){let i=n.maxCompressedBytes,r=e.headers.has("Content-Encoding")?0:Number(e.headers.get("Content-Length"))||0;if(r>i&&(e.body?.cancel().catch(()=>{}),J(r,i)),!e.body){let f=await e.blob();return J(f.size,i),f}let a=0,d=new TransformStream({transform(f,h){a+=f.byteLength,J(a,i),t?.(a,r),h.enqueue(f)}});try{return await new Response(e.body.pipeThrough(d),{headers:e.headers}).blob()}catch(f){throw J(a,i),f}}function jt(e,t=""){let n=["index.html","index.htm"].find(r=>e.has(r));return n?{indexEntry:n,legacy:!1}:{indexEntry:null,legacy:/\.elp$/i.test(t)||Array.from(e.keys()).some(r=>/^contentv\d+(?:\.|$)/.test(r))}}function yt(e){if(e.includes("\0"))return null;let t=[];for(let n of e.split(/[\\/]/))if(!(!n||n==="."))if(n===".."){if(!t.pop())return null}else t.push(n);return t.join("/")||null}function xt(e){return e.byteLength>=4&&new DataView(e).getUint32(0,!0)===67324752}async function bt(e,t,n){let i=Math.max(0,t-20-22-65535),r=await e(i,t),a=r.byteLength-22;for(;a>=0&&r.getUint32(a,!0)!==101010256;)a--;if(a<0)throw new Error("No directory");let d=r.getUint16(a+8,!0),f=r.getUint32(a+16,!0);if(a>=20&&r.getUint32(a-20,!0)===117853008){let o=Number(r.getBigUint64(a-12,!0)),s=await e(o,o+56);s.getUint32(0,!0)===101075792&&(d=s.getUint32(32,!0),f=Number(s.getBigUint64(48,!0)))}let h=await e(f,i+a),y=new Uint8Array(h.buffer,h.byteOffset,h.byteLength),l=[];for(let o=0;d--&&l.length<=n;){let s=o+46+h.getUint16(o+28,!0),c=s+h.getUint16(o+30,!0),u={name:Se(y.subarray(o+46,s),!(h.getUint16(o+8,!0)&2048)),compression:h.getUint16(o+10,!0),size:h.getUint32(o+20,!0),originalSize:h.getUint32(o+24,!0),offset:h.getUint32(o+42,!0)};for(let v=s;v+4<c;v+=4+h.getUint16(v+2,!0)){if(h.getUint16(v,!0)!==1)continue;let w=v+4;for(let p of["originalSize","size","offset"])u[p]===4294967295&&(u[p]=Number(h.getBigUint64(w,!0)),w+=8);break}if(u.name.endsWith("/")||l.push(u),o=c+h.getUint16(o+32,!0),o>h.byteLength)throw new Error("Truncated directory")}return{list:l,start:f}}var fe=4*1024*1024;function Ge(e){let t=0,n=e.size<=fe?e.stream():new ReadableStream({async pull(i){let r=e.slice(t,t+fe);i.enqueue(new Uint8Array(await r.arrayBuffer())),t+=r.size,t>=e.size&&i.close()}});return new Response(n,{headers:{"content-type":e.type}})}function ce(e,t){return t+30+e.getUint16(t+26,!0)+e.getUint16(t+28,!0)}async function Rt(e,t=Ke,n){let i=e.size??e.byteLength;J(i,t.maxCompressedBytes);let r=e instanceof Blob,a=async(y,l)=>{if(!r)return new DataView(e,y,l-y);let o=e.slice(y,l);return new DataView(await(o.size>fe?Ge(o):o).arrayBuffer())},d=t.maxUncompressedBytes,f=new Map,h=0;try{if(!xt(r?await e.slice(0,4).arrayBuffer():e))throw new D("NOT_A_ZIP","error.notZip");await new Promise(s=>setTimeout(s,0));let{list:y,start:l}=await bt(a,i,t.maxEntries),o=[];for(let{name:s,compression:c,size:u,originalSize:v,offset:w}of y){if(f.size>=t.maxEntries)throw new D("TOO_MANY_ENTRIES","error.tooManyEntries",{max:t.maxEntries});let p=yt(s);if(!p||p==="__proto__"||f.has(p))throw new D("UNSAFE_ENTRY","error.unsafeEntry",{name:s});if(h+=c?v:u,h>d)throw new D("PACKAGE_TOO_LARGE","error.decompressedTooLarge",{size:h,max:d});if(![0,8].includes(c)||c&&v>u*1032)throw new Error("Invalid entry");if(f.set(p),n&&p!==n)continue;let g=K(p),m=r&&!c&&Ze.test(g);o.push({path:p,type:g,compression:c,size:u,originalSize:v,offset:w,inPlace:m})}n&&f.clear(),o.sort((s,c)=>s.offset-c.offset);for(let s=0,c;s<o.length;s=c){let{inPlace:u,offset:v}=o[s];if(c=s+1,u){let{path:g,type:m,size:A}=o[s],M=v+ce(await a(v,v+30),0);if(M+A>l)throw new Error("Truncated entry");let b=e.slice(M,M+A,m);f.set(g,e instanceof File?await Ge(b).blob():b);continue}for(;c<o.length&&!o[c].inPlace;)c++;let w=o[c]?.offset??l;if(n&&r&&(w=v+ce(await a(v,v+30),0)+o[s].size,w>l))throw new Error("Truncated entry");let p=await a(v,w);for(let{path:g,type:m,compression:A,size:M,originalSize:b,offset:x}of o.slice(s,c)){let E=p.byteOffset+ce(p,x-v);if(E+M>p.byteOffset+p.byteLength)throw new Error("Truncated entry");let U=new Uint8Array(p.buffer,E,M),k=A?Oe(U,{out:new Uint8Array(b)}):U;f.set(g,Ze.test(m)?await new Response(k,{headers:{"content-type":m}}).blob():A?k:k.slice())}}}catch(y){throw y instanceof D?y:new D("CORRUPT","error.zipDecode",void 0,{cause:y})}return{entries:f,totalUncompressedBytes:h}}function Ve(e,t){let n=/\.pdf$/i.test(t),i=n?"application/pdf":"application/octet-stream",r=URL.createObjectURL(new Blob([e],{type:i}));if(setTimeout(()=>URL.revokeObjectURL(r),6e4),n)window.open(r,"_blank","noopener,noreferrer");else{let a=document.createElement("a");a.href=r,a.download=t,a.click()}}function zt(e,t,{child:n,root:i="",teacher:r=!1,retryLabel:a,initial:d,onNavigate:f,onMissing:h,onDownload:y,onPage:l,openExternal:o=!0,storage:s={}}){let c=Re(Object.fromEntries(t.entries),n,window.exeExternalMediaHost.deferProviderFrames);i===""&&Fe(c);let u=We(c,i===""),v,w=!1;function p({path:b,search:x="",hash:E=""}){if(w)return;if(typeof b!="string"||!Object.hasOwn(c,b)||!W(b))throw new Error("Missing course page");let U=qe(c,u,b,i,"PDF");if(!U)throw new Error("Empty course page");let k=new URL("https://preview.invalid/");k.search=x,k.hash=E,v=b,ae(e,U.html+Ie(!1,!!o),U.assets,{page:v,images:u.images,teacher:r,retryLabel:a,url:k,storage:s,onLink:A,onPage:l})}function g(){return e.ownerDocument.activeElement===e&&navigator.userActivation?.isActive}function m({source:b,origin:x,data:E}){!b||b!==e.contentWindow||x!=="null"||E?.type!=="exe-download-elpx"||!g()||(y?y():t.bytes?Ve(t.bytes,t.filename):h?.())}function A(b){let x=Ne(c,b,v);if(x?.isPage){let E={path:x.path,search:x.url.search,hash:x.url.hash};f?f(E):p(E)}else g()&&(x&&t.entries.has(x.path)?Ve(x.content,x.path.split("/").pop()||"download"):/^(mailto:|tel:)/i.test(b)||o&&/^(https?:\/\/|\/\/)/i.test(b)?Te(window,b,location.href):h?.())}function M(){w=!0,window.removeEventListener("message",m),se(e)}window.addEventListener("message",m);try{return p(d??{path:t.indexEntry}),M.navigate=p,M}catch(b){throw M(),b}}function Bt(e,t,n){e.setAttribute("sandbox",oe);let i=window.exeExternalMediaHost.attach(e,{inline:!0,policy:{strict:!0}}),r;function a(){i&&(r?.(),i.detach(),i=null,e.remove())}try{return r=zt(e,t,n),a.navigate=r.navigate,a}catch(d){throw i.detach(),d}}export{Ke as DEFAULT_LIMITS,oe as PREVIEW_SANDBOX,D as ZipReadError,Ge as fileResponse,jt as inspectPackage,xt as looksLikeZip,Bt as mountPackage,yt as normalizeEntryPath,Rt as readPackage,$t as readPackageResponse,zt as renderPackage};
