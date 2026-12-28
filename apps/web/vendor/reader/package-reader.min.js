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
var ye=Object.freeze,et=Object.defineProperty;var xe=(e,t)=>ye(et(e,"raw",{value:ye(t||e.slice())}));var O=Uint8Array,B=Uint16Array,tt=Int32Array,be=new O([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ze=new O([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nt=new O([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ee=function(e,t){for(var n=new B(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new tt(n[30]),i=1;i<30;++i)for(var s=n[i];s<n[i+1];++s)r[s]=s-n[i]<<5|i;return{b:n,r}},Ae=Ee(be,2),Me=Ae.b,rt=Ae.r;Me[28]=258,rt[258]=28;var Ue=Ee(ze,0),it=Ue.b,At=Ue.r,re=new B(32768);for(z=0;z<32768;++z)P=(z&43690)>>1|(z&21845)<<1,P=(P&52428)>>2|(P&13107)<<2,P=(P&61680)>>4|(P&3855)<<4,re[z]=((P&65280)>>8|(P&255)<<8)>>1;var P,z,H=(function(e,t,n){for(var i=e.length,r=0,s=new B(t);r<i;++r)e[r]&&++s[e[r]-1];var v=new B(t);for(r=1;r<t;++r)v[r]=v[r-1]+s[r-1]<<1;var u;if(n){u=new B(1<<t);var h=15-t;for(r=0;r<i;++r)if(e[r])for(var c=r<<4|e[r],f=t-e[r],o=v[e[r]-1]++<<f,a=o|(1<<f)-1;o<=a;++o)u[re[o]>>h]=c}else for(u=new B(i),r=0;r<i;++r)e[r]&&(u[r]=re[v[e[r]-1]++]>>15-e[r]);return u}),Z=new O(288);for(z=0;z<144;++z)Z[z]=8;var z;for(z=144;z<256;++z)Z[z]=9;var z;for(z=256;z<280;++z)Z[z]=7;var z;for(z=280;z<288;++z)Z[z]=8;var z,Le=new O(32);for(z=0;z<32;++z)Le[z]=5;var z;var ot=H(Z,9,1);var at=H(Le,5,1),te=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},S=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},ne=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},st=function(e){return(e+7)/8|0},ke=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new O(e.subarray(t,n))};var lt=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],T=function(e,t,n){var i=new Error(t||lt[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,T),!n)throw i;return i},ct=function(e,t,n,i){var r=e.length,s=i?i.length:0,v=r*8,u=!n,h=t.i,c=u||h!=2,f=t.f||0,o=t.p||0,a=t.b||0,l=t.l,w=t.d,p=t.m,d=t.n;if(!r||f&&!l)return u?new O(0):n.subarray(0,t.b||0);u&&(n=new O(r*3));var m=function(de){var me=n.length;if(de>me){var we=new O(Math.max(me*2,de));we.set(n),n=we}};do{if(!l){f=S(e,o,1);var g=S(e,o+1,3);if(o+=3,g)if(g==1)l=ot,w=at,p=9,d=5;else if(g==2){var b=S(e,o,31)+257,x=S(e,o+10,15)+4,A=b+S(e,o+5,31)+1;o+=14;for(var M=new O(A),k=new O(19),L=0;L<x;++L)k[nt[L]]=S(e,o+L*3,7);o+=x*3;for(var X=te(k),Je=(1<<X)-1,Xe=H(k,X,1),L=0;L<A;){var ue=Xe[S(e,o,Je)];o+=ue&15;var y=ue>>4;if(y<16)M[L++]=y;else{var $=0,Y=0;for(y==16?(Y=3+S(e,o,3),o+=2,$=M[L-1]):y==17?(Y=3+S(e,o,7),o+=3):y==18&&(Y=11+S(e,o,127),o+=7);Y--;)M[L++]=$}}var he=M.subarray(0,b),I=M.subarray(b);p=te(he),d=te(I),l=H(he,p,1),w=H(I,d,1)}else T(1);else{var y=st(o)+4,U=e[y-4]|e[y-3]<<8,E=y+U;if(E>r){h&&T(0);break}c&&m(a+U),n.set(e.subarray(y,Math.min(E,y+n.length-a)),a),t.b=a+=U,t.p=o=E*8,t.f=f;continue}if(o>v){h&&T(0);break}}c&&m(a+131072);for(var Ye=(1<<p)-1,Qe=(1<<d)-1,Q=o;;Q=o){var $=l[ne(e,o)&Ye],R=$>>4;if(o+=$&15,o>v){h&&T(0);break}if($||T(2),R<256)n[a++]=R;else if(R==256){Q=o,l=null;break}else{var pe=R-254;if(R>264){var L=R-257,q=be[L];pe=S(e,o,(1<<q)-1)+Me[L],o+=q}var _=w[ne(e,o)&Qe],ee=_>>4;_||T(3),o+=_&15;var I=it[ee];if(ee>3){var q=ze[ee];I+=ne(e,o)&(1<<q)-1,o+=q}if(o>v){h&&T(0);break}c&&m(a+131072);var ve=a+pe;if(a<I){var ge=s-I,_e=Math.min(I,ve);for(ge+a<0&&T(3);a<_e;++a)n[a]=i[ge+a]}for(;a<ve;++a)n[a]=n[a-I]}}t.l=l,t.p=Q,t.b=a,t.f=f,l&&(f=1,t.m=p,t.d=w,t.n=d)}while(!f&&(c||a<n.length));return a!=n.length&&u?ke(n,0,a):n.subarray(0,a)};var ft=new O(0);function Oe(e,t){return ct(e,{i:2},t&&t.out,t&&t.dictionary)}var ie=typeof TextDecoder<"u"&&new TextDecoder,ut=0;try{ie.decode(ft,{stream:!0}),ut=1}catch{}var ht=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:ke(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Se(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(ie)return ie.decode(e);var r=ht(e),s=r.s,n=r.r;return n.length&&T(8),s}}var pt=/^(?:https?|mailto|tel):$/;function Te(e,t,n){let i;try{i=new URL(t,n)}catch{return}!pt.test(i.protocol)||i.username||i.password||e.open(i.href,"_blank","noopener,noreferrer")}var oe="allow-scripts allow-forms allow-downloads allow-presentation",vt=String.raw`(event, link, href) =>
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
<\/script>`,j=new WeakMap;function ae(e){j.get(e)?.()}var De;function se(e,t,n,i={}){let{page:r,images:s,url:v,teacher:u,retryLabel:h,storage:c}=i;ae(e);let f=e.getAttribute("sandbox");if(!n||!f||f.split(/\s+/).some(g=>!oe.split(" ").includes(g)))throw new Error("Author content requires an opaque sandbox");e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen *"),e.removeAttribute("srcdoc");let o=e.ownerDocument.defaultView,a=crypto.getRandomValues(new Uint32Array(4)).join("-"),l=o.setTimeout(()=>{w(),e.src="about:blank";let g=e.ownerDocument.createElement("button");g.type="button",g.textContent=h||"Preview failed to load. Try again.",g.onclick=()=>se(e,t,n,i);let y=e.style.display;e.style.display="none",e.before(g),j.set(e,()=>{j.delete(e),g.onclick=null,g.remove(),e.style.display=y})},15e3),w=()=>{o.clearTimeout(l),o.removeEventListener("message",p),j.delete(e)},p=g=>{if(!g.source||g.source!==e.contentWindow||g.origin!=="null"||g.data!==a||g.ports?.length!==1)return;w();let[y]=g.ports,U=Array.from(n.values()),E=U.map(x=>x.blob??null),b;try{b=i.onPage?.(),y.postMessage({html:t,blobs:E,page:r,images:s,render:Pe,state:c&&(c.value??""),listen:b?!0:void 0}),t=null}catch(x){throw y.close(),x}if(!c&&!E.includes(null))return y.close();j.set(e,()=>{j.delete(e),y.onmessage=null,y.close()}),y.onmessage=({data:x,ports:A})=>{if(c&&typeof x=="string"){c.value=x;return}if(!A.length&&typeof x?.href=="string")return i.onLink?.(x.href);if(!A.length&&Number.isInteger(x?.asset)){let M=U[x.asset]?.href;M&&i.onLink?.(M);return}if(!A.length&&x?.message!==void 0)return b?.(x.message);if(!(A.length!==1||!Number.isInteger(x?.index)))try{let M=U[x.index]?.child?.(x.page);if(!M)return;let k=s?.map(([L,X])=>[L,M.blobs.push(E[X])-1]);A[0].postMessage({...M,images:k,render:Pe})}finally{A[0].close()}}};j.set(e,w),o.addEventListener("message",p);let d=new URLSearchParams;u===!0&&d.set("exe-teacher","1");for(let g of["q","nav","exe-presentation"])v?.searchParams.has(g)&&d.set(g,v.searchParams.get(g));let m="data:text/html;charset=utf-8,"+encodeURIComponent(String.raw(De||(De=xe([`<!doctype html><body hidden><script>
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
    <\/script>`])),a)).replaceAll("'","%27")+"?"+d+(v?.hash??"");try{if(e.src.startsWith("data:"))return e.contentWindow.location.replace(m)}catch{}e.src=m}var Pe=String.raw`(() => {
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
})();`;function G(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var Ce={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",eot:"application/vnd.ms-fontobject",css:"text/css",json:"application/json",js:"text/javascript",mjs:"text/javascript",html:"text/html",htm:"text/html",glb:"model/gltf-binary",stl:"model/stl",mp3:"audio/mpeg",mp4:"video/mp4",m4v:"video/mp4",m4a:"audio/mp4",webm:"video/webm",mov:"video/quicktime",avi:"video/x-msvideo",mkv:"video/x-matroska",aac:"audio/aac",flac:"audio/flac",ogg:"audio/ogg",oga:"audio/ogg",ogv:"video/ogg",wav:"audio/wav",vtt:"text/vtt"};function W(e){return/\.x?html?$/i.test(e)}function F(e){return e==null?null:typeof e=="string"?e:new TextDecoder().decode(e)}var gt="exe-external-media-child.min.js",le="libs/"+gt;function Re(e,t,n=i=>i){let i={[le]:t};for(let[r,s]of Object.entries(e)){if(r===le)continue;if(!W(r)){i[r]=s;continue}let u=`<script src="${"../".repeat(r.split("/").length-1)}${le}"><\/script>`,h=n(F(s)),c=/^idevices\/[\w-]+\/[\w.-]+\.html$/i.test(r)&&!/<(?:!doctype\s+html|html|head|body)\b/i.test(h);i[r]=c||h.includes(u)?h:h.replace(/<head(?:\s[^>]*)?>|$/i,f=>f?f+u:u)}return i}var Be=new WeakMap;function Fe(e){let t=new Map;for(let n of Object.keys(e)){let i=n.toLowerCase();t.has(i)||t.set(i,n)}Be.set(e,t)}var dt={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};function V(e){return e.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|quot|apos|lt|gt));/gi,(t,n,i,r)=>{if(r)return dt[r.toLowerCase()];let s=n?Number(n):parseInt(i,16);return s<=1114111?String.fromCodePoint(s):t})}function N(e,t,n="index.html"){if(!(typeof t!="string"||/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t)))try{let i=new URL(t,"https://preview.invalid/"+n);if(i.origin!=="https://preview.invalid")return;let r=decodeURIComponent(i.pathname.slice(1));if(!Object.hasOwn(e,r)){let s=Be.get(e);if(!s)return;let v=r.toLowerCase();r=s.get(v)??s.get(v.replace(/\/?$/,"/")+"index.html")}if(r&&Object.hasOwn(e,r))return{path:r,url:i,content:e[r]}}catch{}}function Ne(e,t,n="index.html"){let i=t.startsWith("?")?encodeURIComponent(n.split("/").pop())+t:t,r=N(e,i,n);if(r)return{...r,isPage:W(r.path)}}function We(e,t=!1){let n=new Map,i=[];for(let r of Object.keys(e))!/^(?:content\/resources|theme)\//.test(r)&&!(t&&r.startsWith("idevices/"))||K(r).startsWith("image/")&&(C(e[r],r,n),i.push([r,n.get(e[r]).index]));return{assets:n,images:i}}function qe(e,t,n,i,r){let s=F(e[n]);if(!s)return;let v=new Map(t.assets),u=He(s,e,v,n,i);return{html:wt(u,e,n,r),assets:v}}function mt(e,t){let n="libs/exe_math/tex-mml-svg.js",i={};for(let[s,v]of Object.entries(e))s.startsWith("libs/exe_math/")&&s.endsWith(".js")&&(i[s]=C(v,s,t));if(!i[n])throw new Error("The package does not include MathJax");return`<script>{
        const files = ${JSON.stringify(i).replaceAll("<","\\u003c")};
        const loader = (window.MathJax ??= {}).loader ??= {};
        loader.paths = { ...loader.paths, mathjax: 'https://preview.invalid/libs/exe_math', fonts: '[mathjax]/fonts' };
        (loader.pathFilters ??= []).push([ref => {
            const name = ref.name.replace('https://preview.invalid/', '');
            if (Object.hasOwn(files, name)) ref.name = files[name];
            return true;
        }, 40]);
    }<\/script><script src="${i[n]}"><\/script>`}function He(e,t,n,i="index.html",r="/",s=!1){let v=c=>N(t,c,i)?.content,u=c=>N(t,V(c),i);s||(e=e.replace(/(<iframe\b[^>]*?\ssrc=)("[^"]+"|'[^']+')/gi,(c,f,o)=>{let a=o[0],l=u(o.slice(1,-1))?.path;if(!l||!W(l))return c;if(!n.has(l)){let w=l.slice(0,l.lastIndexOf("/")+1),p=(d=l)=>{if(typeof d!="string"||!d.startsWith(w)||!W(d)||!Object.hasOwn(t,d))return;let m=new Map;return{html:He(F(t[d]),t,m,d,r,!0),page:d,blobs:Array.from(m.values(),y=>y.blob)}};n.set(l,{index:n.size,child:p})}return f+a+"exe-preview-asset:"+n.get(l).index+a})),e=e.replace(/(\s(?:href|src|data|data-model-src|data-magnifysrc)=)("[^"]+"|'[^']+')/gi,(c,f,o)=>{if(!/^["'](?:\.\.?\/)*content\/resources\//i.test(o))return c;let a=o[0],l=V(o.slice(1,-1)),w=K(l),p=!/^\shref/i.test(f);if(!/^(image|audio|video)\//.test(w)&&!(p&&/^(text\/html|model\/)/.test(w)))return c;let d=N(t,l,i);if(!d?.content)return c;let m=/^(audio|video)\//.test(w)?je(d.path):"",g=C(d.content,l,n);return!p&&m&&(n.get(d.content).href=l),f+a+g+m+a}),e=e.replace(/&quot;((?:\.\.?\/)*content\/resources\/(?!&quot;)[^"<>]+?)(?=&quot;|["<>]|$)/gi,(c,f)=>{let o=u(f);return o?.content?"&quot;"+C(o.content,o.path,n):c}),e=e.replace(/(data-idevice-path="((?:\.\.?\/)*idevices\/[\w-]+\/)"[^>]*?data-idevice-template=")([\w.-]+\.html)"/gi,(c,f,o,a)=>{let l=F(v(o+a));return l?f+G(l)+'"':c}),r&&(e=e.replace(/data-idevice-path="(?:\.\.?\/)*idevices\/([\w-]+)\/"/gi,(c,f)=>'data-idevice-path="'+r+"files/perm/idevices/base/"+f+'/export/"')),e=e.replace(/<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*(["']).*?\1/gis,(c,f)=>$e(c,i,t,n,f==='"'?"'":'"',f?V:void 0)),e=e.replace(/<link\s+(?=[^>]*rel=["']stylesheet["'])[^>]*?\bhref=("[^"]+"|'[^']+')[^>]*>/gi,(c,f)=>{let o=f.slice(1,-1),a=u(o),l=F(a?.content);if(l){let p=$e(l,a.path,t,n).replace(/<\/style/gi,"<\\/style");return`<style>/* ${o.replace(/\*\//g,"* /")} */
${p}</style>`}return c}),e=e.replace(/<script\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[^<]*<\/script>/gi,(c,f)=>{let o=V(f.slice(1,-1));if(/^(?:\.\.?\/)*libs\/exe_math\/tex-mml-svg\.js$/i.test(o))return r?'<script src="'+r+'app/common/exe_math/tex-mml-svg.js"><\/script>':mt(t,n);if(o.endsWith("libs/exe_elpx_download/exe_elpx_download.js"))return"<script>window.downloadElpx = () => parent.postMessage({type:'exe-download-elpx'},'*');<\/script>";let a=F(v(o));if(a){r&&/^(?:\.\.?\/)*libs\/common\.js$/i.test(o)&&(a="window.MATHJAX_BASE_PATH="+JSON.stringify(r+"app/common/exe_math")+`;
`+a);let l=o.slice(0,o.lastIndexOf("/")+1),w=(g,y,U,E)=>{let b=v(l+U);return b?y+C(b,U,n)+E:g},p=/\stype=["']module["']/i.test(c);if(p&&(a=a.replace(/(\b(?:from|import)\s*(?:\(\s*)?["'])\.\/([\w.-]+\.m?js)(["'])/g,w)),/^(?:\.\.?\/)*idevices\/([\w-]+)\/\1\.js$/i.test(o)){let g=/(`|\bsrc=["'])\$\{(?:path|(?:[$\w]+\.)?idevicePath)\}([\w.-]+\.(?:png|svg|jpe?g|gif|webp))(["'`])/g;a=a.replace(g,w)}let d=a.replace(/<\/script/gi,"<\\/script"),m=o.replace(/\*\//g,"* /");return`<script${p?' type="module"':""}>/* ${m} */
${d}<\/script>`}return c}),e=e.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,c=>c.replace(/(\b(?:fetch|import)\s*\(\s*)("[^"\\]+"|'[^'\\]+')(?=\s*[,)])/g,(f,o,a)=>{let l=a[0],w=a.slice(1,-1),p=v(w);return p?o+l+C(p,w,n)+l:f}));let h=/"[^"]*"|'[^']*'|(\s(?:src|poster)\s*=\s*)(?:(["'])(.*?)\2|([^\s"'`<>]+))/gis;return e.replace(/<(img|video|audio|source|track)\b[^>]*>/gi,(c,f)=>c.replace(h,(o,a,l='"',w,p)=>{if(!a)return o;let d=u(w??p),m=d?.content;if(!(m instanceof ArrayBuffer||m instanceof Uint8Array||m instanceof Blob))return o;let g=/^\ssrc/i.test(a)&&!/^img$/i.test(f)?je(d.path):"";return a+l+C(m,d.path,n)+g+l}))}function je(e){return"#/"+encodeURIComponent(e.split("/").pop()).replaceAll("'","%27")}function $e(e,t,n,i,r='"',s=v=>v){return e.replace(/url\(\s*(?:(?=(["']|&quot;|&#39;)(?!\1)(.+?)\1)\1\2\1|([^"')]+?))\s*\)/gi,(v,u,h,c)=>{let f=N(n,s(h??c),t);return f?.content?`url(${r}${C(f.content,f.path,i)}${r})`:v})}function C(e,t,n){if(!n.has(e)){let i=K(t),r=e instanceof Blob?e:new Blob([e],{type:i});i.startsWith("image/")&&r.type!==i&&(r=r.slice(0,r.size,i)),n.set(e,{index:n.size,blob:r})}return"exe-preview-asset:"+n.get(e).index}function K(e){let t=e.split(/[?#]/)[0].split(".").pop().toLowerCase();return Object.hasOwn(Ce,t)?Ce[t]:"application/octet-stream"}function wt(e,t,n,i){if(!/\.pdf/i.test(e))return e;let r=(s,v)=>{let u=V(v.slice(1,-1));if(!/\.pdf(?:[?#]|$)/i.test(u))return s;let h=N(t,u,n);if(!h?.content)return s;let c=h.path.split("/").pop();return`<p class="exe-preview-pdf-link"><a href="${G(u)}">${G(i)}: ${G(c)}</a></p>`};return e.replace(/<object\b[^>]*?\sdata=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/object>/gi,r).replace(/<embed\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>/gi,r).replace(/<iframe\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/iframe>/gi,r)}var Ze=/^(audio|video)\//,Ke=Object.freeze({maxEntries:5e3,maxUncompressedBytes:500*1024*1024,maxCompressedBytes:250*1024*1024}),D=class extends Error{constructor(t,n,i,r){super(t,r),this.name="ZipReadError",this.code=t,this.key=n,this.params=i}};function J(e,t){if(e>t)throw new D("PACKAGE_TOO_LARGE","error.packageTooLarge",{size:e,max:t})}async function jt(e,t,n=Ke){let i=n.maxCompressedBytes,r=e.headers.has("Content-Encoding")?0:Number(e.headers.get("Content-Length"))||0;if(r>i&&(e.body?.cancel().catch(()=>{}),J(r,i)),!e.body){let u=await e.blob();return J(u.size,i),u}let s=0,v=new TransformStream({transform(u,h){s+=u.byteLength,J(s,i),t?.(s,r),h.enqueue(u)}});try{return await new Response(e.body.pipeThrough(v),{headers:e.headers}).blob()}catch(u){throw J(s,i),u}}function $t(e,t=""){let n=["index.html","index.htm"].find(r=>e.has(r));return n?{indexEntry:n,legacy:!1}:{indexEntry:null,legacy:/\.elp$/i.test(t)||Array.from(e.keys()).some(r=>/^contentv\d+(?:\.|$)/.test(r))}}function yt(e){if(e.includes("\0"))return null;let t=[];for(let n of e.split(/[\\/]/))if(!(!n||n==="."))if(n===".."){if(!t.pop())return null}else t.push(n);return t.join("/")||null}function xt(e){return e.byteLength>=4&&new DataView(e).getUint32(0,!0)===67324752}async function bt(e,t,n){let i=Math.max(0,t-20-22-65535),r=await e(i,t),s=r.byteLength-22;for(;s>=0&&r.getUint32(s,!0)!==101010256;)s--;if(s<0)throw new Error("No directory");let v=r.getUint16(s+8,!0),u=r.getUint32(s+16,!0);if(s>=20&&r.getUint32(s-20,!0)===117853008){let o=Number(r.getBigUint64(s-12,!0)),a=await e(o,o+56);a.getUint32(0,!0)===101075792&&(v=a.getUint32(32,!0),u=Number(a.getBigUint64(48,!0)))}let h=await e(u,i+s),c=new Uint8Array(h.buffer,h.byteOffset,h.byteLength),f=[];for(let o=0;v--&&f.length<=n;){let a=o+46+h.getUint16(o+28,!0),l=a+h.getUint16(o+30,!0),w={name:Se(c.subarray(o+46,a),!(h.getUint16(o+8,!0)&2048)),compression:h.getUint16(o+10,!0),size:h.getUint32(o+20,!0),originalSize:h.getUint32(o+24,!0),offset:h.getUint32(o+42,!0)};for(let p=a;p+4<l;p+=4+h.getUint16(p+2,!0)){if(h.getUint16(p,!0)!==1)continue;let d=p+4;for(let m of["originalSize","size","offset"])w[m]===4294967295&&(w[m]=Number(h.getBigUint64(d,!0)),d+=8);break}if(w.name.endsWith("/")||f.push(w),o=l+h.getUint16(o+32,!0),o>h.byteLength)throw new Error("Truncated directory")}return{list:f,start:u}}var fe=4*1024*1024;function Ge(e){let t=0,n=e.size<=fe?e.stream():new ReadableStream({async pull(i){let r=e.slice(t,t+fe);i.enqueue(new Uint8Array(await r.arrayBuffer())),t+=r.size,t>=e.size&&i.close()}});return new Response(n,{headers:{"content-type":e.type}})}function ce(e,t){return t+30+e.getUint16(t+26,!0)+e.getUint16(t+28,!0)}async function Rt(e,t=Ke,n){let i=e.size??e.byteLength;J(i,t.maxCompressedBytes);let r=e instanceof Blob,s=async(c,f)=>{if(!r)return new DataView(e,c,f-c);let o=e.slice(c,f);return new DataView(await(o.size>fe?Ge(o):o).arrayBuffer())},v=t.maxUncompressedBytes,u=new Map,h=0;try{if(!xt(r?await e.slice(0,4).arrayBuffer():e))throw new D("NOT_A_ZIP","error.notZip");await new Promise(a=>setTimeout(a,0));let{list:c,start:f}=await bt(s,i,t.maxEntries),o=[];for(let{name:a,compression:l,size:w,originalSize:p,offset:d}of c){if(u.size>=t.maxEntries)throw new D("TOO_MANY_ENTRIES","error.tooManyEntries",{max:t.maxEntries});let m=yt(a);if(!m||m==="__proto__"||u.has(m))throw new D("UNSAFE_ENTRY","error.unsafeEntry",{name:a});if(h+=l?p:w,h>v)throw new D("PACKAGE_TOO_LARGE","error.decompressedTooLarge",{size:h,max:v});if(![0,8].includes(l)||l&&p>w*1032)throw new Error("Invalid entry");if(u.set(m),n&&m!==n)continue;let g=K(m),y=r&&!l&&Ze.test(g);o.push({path:m,type:g,compression:l,size:w,originalSize:p,offset:d,inPlace:y})}n&&u.clear(),o.sort((a,l)=>a.offset-l.offset);for(let a=0,l;a<o.length;a=l){let{inPlace:w,offset:p}=o[a];if(l=a+1,w){let{path:g,type:y,size:U}=o[a],E=p+ce(await s(p,p+30),0);if(E+U>f)throw new Error("Truncated entry");let b=e.slice(E,E+U,y);u.set(g,e instanceof File?await Ge(b).blob():b);continue}for(;l<o.length&&!o[l].inPlace;)l++;let d=o[l]?.offset??f;if(n&&r&&(d=p+ce(await s(p,p+30),0)+o[a].size,d>f))throw new Error("Truncated entry");let m=await s(p,d);for(let{path:g,type:y,compression:U,size:E,originalSize:b,offset:x}of o.slice(a,l)){let A=m.byteOffset+ce(m,x-p);if(A+E>m.byteOffset+m.byteLength)throw new Error("Truncated entry");let M=new Uint8Array(m.buffer,A,E),k=U?Oe(M,{out:new Uint8Array(b)}):M;u.set(g,Ze.test(y)?await new Response(k,{headers:{"content-type":y}}).blob():U?k:k.slice())}}}catch(c){throw c instanceof D?c:new D("CORRUPT","error.zipDecode",void 0,{cause:c})}return{entries:u,totalUncompressedBytes:h}}function Ve(e,t){let n=/\.pdf$/i.test(t),i=n?"application/pdf":"application/octet-stream",r=URL.createObjectURL(new Blob([e],{type:i}));if(setTimeout(()=>URL.revokeObjectURL(r),6e4),n)window.open(r,"_blank","noopener,noreferrer");else{let s=document.createElement("a");s.href=r,s.download=t,s.click()}}function zt(e,t,{child:n,root:i="",teacher:r=!1,retryLabel:s,initial:v,onNavigate:u,onMissing:h,onDownload:c,onPage:f,openExternal:o=!0,storage:a={}}){let l=Re(Object.fromEntries(t.entries),n,window.exeExternalMediaHost.deferProviderFrames);i===""&&Fe(l);let w=We(l,i===""),p,d=!1;function m({path:b,search:x="",hash:A=""}){if(d)return;if(typeof b!="string"||!Object.hasOwn(l,b)||!W(b))throw new Error("Missing course page");let M=qe(l,w,b,i,"PDF");if(!M)throw new Error("Empty course page");let k=new URL("https://preview.invalid/");k.search=x,k.hash=A,p=b,se(e,M.html+Ie(!1,!!o),M.assets,{page:p,images:w.images,teacher:r,retryLabel:s,url:k,storage:a,onLink:U,onPage:f})}function g(){return e.ownerDocument.activeElement===e&&navigator.userActivation?.isActive}function y({source:b,origin:x,data:A}){!b||b!==e.contentWindow||x!=="null"||A?.type!=="exe-download-elpx"||!g()||(c?c():t.bytes?Ve(t.bytes,t.filename):h?.())}function U(b){let x=Ne(l,b,p);if(x?.isPage){let A={path:x.path,search:x.url.search,hash:x.url.hash};u?u(A):m(A)}else g()&&(x&&t.entries.has(x.path)?Ve(x.content,x.path.split("/").pop()||"download"):/^(mailto:|tel:)/i.test(b)||o&&/^(https?:\/\/|\/\/)/i.test(b)?Te(window,b,location.href):h?.())}function E(){d=!0,window.removeEventListener("message",y),ae(e)}window.addEventListener("message",y);try{return m(v??{path:t.indexEntry}),E.navigate=m,E}catch(b){throw E(),b}}function Bt(e,t,n){e.setAttribute("sandbox",oe);let i=window.exeExternalMediaHost.attach(e,{inline:!0,policy:{strict:!0}}),r;function s(){i&&(r?.(),i.detach(),i=null,e.remove())}try{return r=zt(e,t,n),s.navigate=r.navigate,s}catch(v){throw i.detach(),v}}export{Ke as DEFAULT_LIMITS,oe as PREVIEW_SANDBOX,D as ZipReadError,Ge as fileResponse,$t as inspectPackage,xt as looksLikeZip,Bt as mountPackage,yt as normalizeEntryPath,Rt as readPackage,jt as readPackageResponse,zt as renderPackage};
