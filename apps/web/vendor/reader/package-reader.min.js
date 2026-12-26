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
var ge=Object.freeze,Je=Object.defineProperty;var me=(e,t)=>ge(Je(e,"raw",{value:ge(t||e.slice())}));var L=Uint8Array,R=Uint16Array,Xe=Int32Array,de=new L([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),we=new L([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ye=new L([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ye=function(e,t){for(var n=new R(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new Xe(n[30]),i=1;i<30;++i)for(var s=n[i];s<n[i+1];++s)r[s]=s-n[i]<<5|i;return{b:n,r}},xe=ye(de,2),be=xe.b,Qe=xe.r;be[28]=258,Qe[258]=28;var ze=ye(we,0),_e=ze.b,yt=ze.r,te=new R(32768);for(b=0;b<32768;++b)T=(b&43690)>>1|(b&21845)<<1,T=(T&52428)>>2|(T&13107)<<2,T=(T&61680)>>4|(T&3855)<<4,te[b]=((T&65280)>>8|(T&255)<<8)>>1;var T,b,H=(function(e,t,n){for(var i=e.length,r=0,s=new R(t);r<i;++r)e[r]&&++s[e[r]-1];var p=new R(t);for(r=1;r<t;++r)p[r]=p[r-1]+s[r-1]<<1;var m;if(n){m=new R(1<<t);var c=15-t;for(r=0;r<i;++r)if(e[r])for(var f=r<<4|e[r],l=t-e[r],o=p[e[r]-1]++<<l,a=o|(1<<l)-1;o<=a;++o)m[te[o]>>c]=f}else for(m=new R(i),r=0;r<i;++r)e[r]&&(m[r]=te[p[e[r]-1]++]>>15-e[r]);return m}),Z=new L(288);for(b=0;b<144;++b)Z[b]=8;var b;for(b=144;b<256;++b)Z[b]=9;var b;for(b=256;b<280;++b)Z[b]=7;var b;for(b=280;b<288;++b)Z[b]=8;var b,Ae=new L(32);for(b=0;b<32;++b)Ae[b]=5;var b;var et=H(Z,9,1);var tt=H(Ae,5,1),_=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},k=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},ee=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},nt=function(e){return(e+7)/8|0},Ee=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new L(e.subarray(t,n))};var rt=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],S=function(e,t,n){var i=new Error(t||rt[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,S),!n)throw i;return i},it=function(e,t,n,i){var r=e.length,s=i?i.length:0,p=r*8,m=!n,c=t.i,f=m||c!=2,l=t.f||0,o=t.p||0,a=t.b||0,u=t.l,v=t.d,d=t.m,h=t.n;if(!r||l&&!u)return m?new L(0):n.subarray(0,t.b||0);m&&(n=new L(r*3));var y=function(he){var pe=n.length;if(he>pe){var ve=new L(Math.max(pe*2,he));ve.set(n),n=ve}};do{if(!u){l=k(e,o,1);var g=k(e,o+1,3);if(o+=3,g)if(g==1)u=et,v=tt,d=9,h=5;else if(g==2){var w=k(e,o,31)+257,E=k(e,o+10,15)+4,U=w+k(e,o+5,31)+1;o+=14;for(var O=new L(U),W=new L(19),M=0;M<E;++M)W[Ye[M]]=k(e,o+M*3,7);o+=E*3;for(var ae=_(W),He=(1<<ae)-1,Ze=H(W,ae,1),M=0;M<U;){var se=Ze[k(e,o,He)];o+=se&15;var x=se>>4;if(x<16)O[M++]=x;else{var $=0,J=0;for(x==16?(J=3+k(e,o,3),o+=2,$=O[M-1]):x==17?(J=3+k(e,o,7),o+=3):x==18&&(J=11+k(e,o,127),o+=7);J--;)O[M++]=$}}var le=O.subarray(0,w),P=O.subarray(w);d=_(le),h=_(P),u=H(le,d,1),v=H(P,h,1)}else S(1);else{var x=nt(o)+4,A=e[x-4]|e[x-3]<<8,z=x+A;if(z>r){c&&S(0);break}f&&y(a+A),n.set(e.subarray(x,Math.min(z,x+n.length-a)),a),t.b=a+=A,t.p=o=z*8,t.f=l;continue}if(o>p){c&&S(0);break}}f&&y(a+131072);for(var Ge=(1<<d)-1,Ve=(1<<h)-1,X=o;;X=o){var $=u[ee(e,o)&Ge],B=$>>4;if(o+=$&15,o>p){c&&S(0);break}if($||S(2),B<256)n[a++]=B;else if(B==256){X=o,u=null;break}else{var fe=B-254;if(B>264){var M=B-257,q=de[M];fe=k(e,o,(1<<q)-1)+be[M],o+=q}var Y=v[ee(e,o)&Ve],Q=Y>>4;Y||S(3),o+=Y&15;var P=_e[Q];if(Q>3){var q=we[Q];P+=ee(e,o)&(1<<q)-1,o+=q}if(o>p){c&&S(0);break}f&&y(a+131072);var ce=a+fe;if(a<P){var ue=s-P,Ke=Math.min(P,ce);for(ue+a<0&&S(3);a<Ke;++a)n[a]=i[ue+a]}for(;a<ce;++a)n[a]=n[a-P]}}t.l=u,t.p=X,t.b=a,t.f=l,u&&(l=1,t.m=d,t.d=v,t.n=h)}while(!l&&(f||a<n.length));return a!=n.length&&m?Ee(n,0,a):n.subarray(0,a)};var ot=new L(0);function Ue(e,t){return it(e,{i:2},t&&t.out,t&&t.dictionary)}var ne=typeof TextDecoder<"u"&&new TextDecoder,at=0;try{ne.decode(ot,{stream:!0}),at=1}catch{}var st=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:Ee(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Me(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(ne)return ne.decode(e);var r=st(e),s=r.s,n=r.r;return n.length&&S(8),s}}var lt=/^(?:https?|mailto|tel):$/;function Le(e,t,n){let i;try{i=new URL(t,n)}catch{return}!lt.test(i.protocol)||i.username||i.password||e.open(i.href,"_blank","noopener,noreferrer")}var Se="allow-scripts allow-forms allow-downloads allow-presentation",Te=String.raw`(event, link, href) =>
    event.target === link && /^(?!\/\/)[^:?#]*\.x?html?(?:[?#]|$)/i.test(href)
        ? (link.closest('#siteNav') && window.$exeExport?.setUrlParam?.(href, 'nav', 'false')) || href
        : ''`,j=new WeakMap;function re(e){j.get(e)?.()}var ke;function ie(e,t,n,i={}){let{page:r,images:s,url:p,teacher:m,retryLabel:c,storage:f}=i;re(e);let l=e.getAttribute("sandbox");if(!n||!l||l.split(/\s+/).some(g=>!Se.split(" ").includes(g)))throw new Error("Author content requires an opaque sandbox");e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen *"),e.removeAttribute("srcdoc");let o=e.ownerDocument.defaultView,a=crypto.getRandomValues(new Uint32Array(4)).join("-"),u=o.setTimeout(()=>{v(),e.src="about:blank";let g=e.ownerDocument.createElement("button");g.type="button",g.textContent=c||"Preview failed to load. Try again.",g.onclick=()=>ie(e,t,n,i);let x=e.style.display;e.style.display="none",e.before(g),j.set(e,()=>{j.delete(e),g.onclick=null,g.remove(),e.style.display=x})},15e3),v=()=>{o.clearTimeout(u),o.removeEventListener("message",d),j.delete(e)},d=g=>{if(!g.source||g.source!==e.contentWindow||g.origin!=="null"||g.data!==a||g.ports?.length!==1)return;v();let[x]=g.ports,A=Array.from(n.values()),z=A.map(w=>w.blob??null);try{x.postMessage({html:t,blobs:z,page:r,images:s,render:Oe,state:f&&(f.value??"")}),t=null}catch(w){throw x.close(),w}if(!f&&!z.includes(null))return x.close();j.set(e,()=>{j.delete(e),x.onmessage=null,x.close()}),x.onmessage=({data:w,ports:E})=>{if(f&&typeof w=="string"){f.value=w;return}if(!E.length&&typeof w?.href=="string")return i.onLink?.(w.href);if(!(E.length!==1||!Number.isInteger(w?.index)))try{let U=A[w.index]?.child?.(w.page);if(!U)return;let O=s?.map(([W,M])=>[W,U.blobs.push(z[M])-1]);E[0].postMessage({...U,images:O,render:Oe})}finally{E[0].close()}}};j.set(e,v),o.addEventListener("message",d);let h=new URLSearchParams;m===!0&&h.set("exe-teacher","1");for(let g of["q","nav","exe-presentation"])p?.searchParams.has(g)&&h.set(g,p.searchParams.get(g));let y="data:text/html;charset=utf-8,"+encodeURIComponent(String.raw(ke||(ke=me([`<!doctype html><body hidden><script>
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
    <\/script>`])),a)).replaceAll("'","%27")+"?"+h+(p?.hash??"");try{if(e.src.startsWith("data:"))return e.contentWindow.location.replace(y)}catch{}e.src=y}var Oe=String.raw`(() => {
    const { html, blobs, images, page, channel, state } = document.currentScript.payload;
    document.open();
    if (state !== undefined) {
        window.__exeStorage = { state, save: value => channel.postMessage(value) };
        window.__exeNavigate = href => {
            if (!/^blob:/i.test(href)) return channel.postMessage({ href });
            // The host knows a packaged image by its path. An address minted here means nothing to it.
            const name = images?.find(([, i]) => urls[i] === href)?.[0];
            if (name) channel.postMessage({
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
})();`;function G(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var De={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",eot:"application/vnd.ms-fontobject",css:"text/css",json:"application/json",js:"text/javascript",mjs:"text/javascript",html:"text/html",htm:"text/html",glb:"model/gltf-binary",stl:"model/stl",mp3:"audio/mpeg",mp4:"video/mp4",m4v:"video/mp4",m4a:"audio/mp4",webm:"video/webm",mov:"video/quicktime",avi:"video/x-msvideo",mkv:"video/x-matroska",aac:"audio/aac",flac:"audio/flac",ogg:"audio/ogg",oga:"audio/ogg",ogv:"video/ogg",wav:"audio/wav",vtt:"text/vtt"};function N(e){return/\.x?html?$/i.test(e)}function F(e){return e==null?null:typeof e=="string"?e:new TextDecoder().decode(e)}var ft="exe-external-media-child.min.js",oe="libs/"+ft;function je(e,t,n=i=>i){let i={[oe]:t};for(let[r,s]of Object.entries(e)){if(r===oe)continue;if(!N(r)){i[r]=s;continue}let m=`<script src="${"../".repeat(r.split("/").length-1)}${oe}"><\/script>`,c=n(F(s)),f=/^idevices\/[\w-]+\/[\w.-]+\.html$/i.test(r)&&!/<(?:!doctype\s+html|html|head|body)\b/i.test(c);i[r]=f||c.includes(m)?c:c.replace(/<head(?:\s[^>]*)?>|$/i,l=>l?l+m:m)}return i}var Ce=new WeakMap;function $e(e){let t=new Map;for(let n of Object.keys(e)){let i=n.toLowerCase();t.has(i)||t.set(i,n)}Ce.set(e,t)}var ct={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};function V(e){return e.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|quot|apos|lt|gt));/gi,(t,n,i,r)=>{if(r)return ct[r.toLowerCase()];let s=n?Number(n):parseInt(i,16);return s<=1114111?String.fromCodePoint(s):t})}function C(e,t,n="index.html"){if(!(typeof t!="string"||/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t)))try{let i=new URL(t,"https://preview.invalid/"+n);if(i.origin!=="https://preview.invalid")return;let r=decodeURIComponent(i.pathname.slice(1));if(!Object.hasOwn(e,r)){let s=Ce.get(e);if(!s)return;let p=r.toLowerCase();r=s.get(p)??s.get(p.replace(/\/?$/,"/")+"index.html")}if(r&&Object.hasOwn(e,r))return{path:r,url:i,content:e[r]}}catch{}}function Be(e,t=!1){let n=new Map,i=[];for(let r of Object.keys(e))!/^(?:content\/resources|theme)\//.test(r)&&!(t&&r.startsWith("idevices/"))||K(r).startsWith("image/")&&(I(e[r],r,n),i.push([r,n.get(e[r]).index]));return{assets:n,images:i}}function Re(e,t,n,i,r){let s=F(e[n]);if(!s)return;let p=new Map(t.assets),m=Fe(s,e,p,n,i);return{html:ht(m,e,n,r),assets:p}}function ut(e,t){let n="libs/exe_math/tex-mml-svg.js",i={};for(let[s,p]of Object.entries(e))s.startsWith("libs/exe_math/")&&s.endsWith(".js")&&(i[s]=I(p,s,t));if(!i[n])throw new Error("The package does not include MathJax");return`<script>{
        const files = ${JSON.stringify(i).replaceAll("<","\\u003c")};
        const loader = (window.MathJax ??= {}).loader ??= {};
        loader.paths = { ...loader.paths, mathjax: 'https://preview.invalid/libs/exe_math', fonts: '[mathjax]/fonts' };
        (loader.pathFilters ??= []).push([ref => {
            const name = ref.name.replace('https://preview.invalid/', '');
            if (Object.hasOwn(files, name)) ref.name = files[name];
            return true;
        }, 40]);
    }<\/script><script src="${i[n]}"><\/script>`}function Fe(e,t,n,i="index.html",r="/",s=!1){let p=f=>C(t,f,i)?.content,m=f=>C(t,V(f),i);s||(e=e.replace(/(<iframe\b[^>]*?\ssrc=)("[^"]+"|'[^']+')/gi,(f,l,o)=>{let a=o[0],u=m(o.slice(1,-1))?.path;if(!u||!N(u))return f;if(!n.has(u)){let v=u.slice(0,u.lastIndexOf("/")+1),d=(h=u)=>{if(typeof h!="string"||!h.startsWith(v)||!N(h)||!Object.hasOwn(t,h))return;let y=new Map;return{html:Fe(F(t[h]),t,y,h,r,!0),page:h,blobs:Array.from(y.values(),x=>x.blob)}};n.set(u,{index:n.size,child:d})}return l+a+"exe-preview-asset:"+n.get(u).index+a})),e=e.replace(/(\s(?:href|src|data|data-model-src|data-magnifysrc)=)("[^"]+"|'[^']+')/gi,(f,l,o)=>{if(!/^["'](?:\.\.?\/)*content\/resources\//i.test(o))return f;let a=o[0],u=V(o.slice(1,-1)),v=K(u),d=!/^\shref/i.test(l);if(!/^(image|audio|video)\//.test(v)&&!(d&&/^(text\/html|model\/)/.test(v)))return f;let h=C(t,u,i);if(!h?.content)return f;let y=/^(audio|video)\//.test(v)?Pe(h.path):"";return l+a+I(h.content,u,n)+y+a}),e=e.replace(/&quot;((?:\.\.?\/)*content\/resources\/(?!&quot;)[^"<>]+?)(?=&quot;|["<>]|$)/gi,(f,l)=>{let o=m(l);return o?.content?"&quot;"+I(o.content,o.path,n):f}),e=e.replace(/(data-idevice-path="((?:\.\.?\/)*idevices\/[\w-]+\/)"[^>]*?data-idevice-template=")([\w.-]+\.html)"/gi,(f,l,o,a)=>{let u=F(p(o+a));return u?l+G(u)+'"':f}),r&&(e=e.replace(/data-idevice-path="(?:\.\.?\/)*idevices\/([\w-]+)\/"/gi,(f,l)=>'data-idevice-path="'+r+"files/perm/idevices/base/"+l+'/export/"')),e=e.replace(/<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*(["']).*?\1/gis,(f,l)=>Ie(f,i,t,n,l==='"'?"'":'"',l?V:void 0)),e=e.replace(/<link\s+(?=[^>]*rel=["']stylesheet["'])[^>]*?\bhref=("[^"]+"|'[^']+')[^>]*>/gi,(f,l)=>{let o=l.slice(1,-1),a=m(o),u=F(a?.content);if(u){let d=Ie(u,a.path,t,n).replace(/<\/style/gi,"<\\/style");return`<style>/* ${o.replace(/\*\//g,"* /")} */
${d}</style>`}return f}),e=e.replace(/<script\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[^<]*<\/script>/gi,(f,l)=>{let o=V(l.slice(1,-1));if(/^(?:\.\.?\/)*libs\/exe_math\/tex-mml-svg\.js$/i.test(o))return r?'<script src="'+r+'app/common/exe_math/tex-mml-svg.js"><\/script>':ut(t,n);if(o.endsWith("libs/exe_elpx_download/exe_elpx_download.js"))return"<script>window.downloadElpx = () => parent.postMessage({type:'exe-download-elpx'},'*');<\/script>";let a=F(p(o));if(a){r&&/^(?:\.\.?\/)*libs\/common\.js$/i.test(o)&&(a="window.MATHJAX_BASE_PATH="+JSON.stringify(r+"app/common/exe_math")+`;
`+a);let u=o.slice(0,o.lastIndexOf("/")+1),v=(g,x,A,z)=>{let w=p(u+A);return w?x+I(w,A,n)+z:g},d=/\stype=["']module["']/i.test(f);if(d&&(a=a.replace(/(\b(?:from|import)\s*(?:\(\s*)?["'])\.\/([\w.-]+\.m?js)(["'])/g,v)),/^(?:\.\.?\/)*idevices\/([\w-]+)\/\1\.js$/i.test(o)){let g=/(`|\bsrc=["'])\$\{(?:path|(?:[$\w]+\.)?idevicePath)\}([\w.-]+\.(?:png|svg|jpe?g|gif|webp))(["'`])/g;a=a.replace(g,v)}let h=a.replace(/<\/script/gi,"<\\/script"),y=o.replace(/\*\//g,"* /");return`<script${d?' type="module"':""}>/* ${y} */
${h}<\/script>`}return f}),e=e.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,f=>f.replace(/(\b(?:fetch|import)\s*\(\s*)("[^"\\]+"|'[^'\\]+')(?=\s*[,)])/g,(l,o,a)=>{let u=a[0],v=a.slice(1,-1),d=p(v);return d?o+u+I(d,v,n)+u:l}));let c=/"[^"]*"|'[^']*'|(\s(?:src|poster)\s*=\s*)(?:(["'])(.*?)\2|([^\s"'`<>]+))/gis;return e.replace(/<(img|video|audio|source|track)\b[^>]*>/gi,(f,l)=>f.replace(c,(o,a,u='"',v,d)=>{if(!a)return o;let h=m(v??d),y=h?.content;if(!(y instanceof ArrayBuffer||y instanceof Uint8Array||y instanceof Blob))return o;let g=/^\ssrc/i.test(a)&&!/^img$/i.test(l)?Pe(h.path):"";return a+u+I(y,h.path,n)+g+u}))}function Pe(e){return"#/"+encodeURIComponent(e.split("/").pop()).replaceAll("'","%27")}function Ie(e,t,n,i,r='"',s=p=>p){return e.replace(/url\(\s*(?:(?=(["']|&quot;|&#39;)(?!\1)(.+?)\1)\1\2\1|([^"')]+?))\s*\)/gi,(p,m,c,f)=>{let l=C(n,s(c??f),t);return l?.content?`url(${r}${I(l.content,l.path,i)}${r})`:p})}function I(e,t,n){if(!n.has(e)){let i=K(t),r=e instanceof Blob?e:new Blob([e],{type:i});i.startsWith("image/")&&r.type!==i&&(r=r.slice(0,r.size,i)),n.set(e,{index:n.size,blob:r})}return"exe-preview-asset:"+n.get(e).index}function K(e){let t=e.split(/[?#]/)[0].split(".").pop().toLowerCase();return Object.hasOwn(De,t)?De[t]:"application/octet-stream"}function ht(e,t,n,i){if(!/\.pdf/i.test(e))return e;let r=(s,p)=>{let m=V(p.slice(1,-1));if(!/\.pdf(?:[?#]|$)/i.test(m))return s;let c=C(t,m,n);if(!c?.content)return s;let f=c.path.split("/").pop();return`<p class="exe-preview-pdf-link"><a href="${G(m)}">${G(i)}: ${G(f)}</a></p>`};return e.replace(/<object\b[^>]*?\sdata=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/object>/gi,r).replace(/<embed\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>/gi,r).replace(/<iframe\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/iframe>/gi,r)}var Ne=/^(audio|video)\//,pt=Object.freeze({maxEntries:5e3,maxUncompressedBytes:500*1024*1024,maxCompressedBytes:250*1024*1024}),D=class extends Error{constructor(t,n,i,r){super(t,r),this.name="ZipReadError",this.code=t,this.key=n,this.params=i}};function vt(e){if(e.includes("\0"))return null;let t=[];for(let n of e.split(/[\\/]/))if(!(!n||n==="."))if(n===".."){if(!t.pop())return null}else t.push(n);return t.join("/")||null}function gt(e){return e.byteLength>=4&&new DataView(e).getUint32(0,!0)===67324752}async function mt(e,t,n){let i=Math.max(0,t-20-22-65535),r=await e(i,t),s=r.byteLength-22;for(;s>=0&&r.getUint32(s,!0)!==101010256;)s--;if(s<0)throw new Error("No directory");let p=r.getUint16(s+8,!0),m=r.getUint32(s+16,!0);if(s>=20&&r.getUint32(s-20,!0)===117853008){let o=Number(r.getBigUint64(s-12,!0)),a=await e(o,o+56);a.getUint32(0,!0)===101075792&&(p=a.getUint32(32,!0),m=Number(a.getBigUint64(48,!0)))}let c=await e(m,i+s),f=new Uint8Array(c.buffer,c.byteOffset,c.byteLength),l=[];for(let o=0;p--&&l.length<=n;){let a=o+46+c.getUint16(o+28,!0),u=a+c.getUint16(o+30,!0),v={name:Me(f.subarray(o+46,a),!(c.getUint16(o+8,!0)&2048)),compression:c.getUint16(o+10,!0),size:c.getUint32(o+20,!0),originalSize:c.getUint32(o+24,!0),offset:c.getUint32(o+42,!0)};for(let d=a;d+4<u;d+=4+c.getUint16(d+2,!0)){if(c.getUint16(d,!0)!==1)continue;let h=d+4;for(let y of["originalSize","size","offset"])v[y]===4294967295&&(v[y]=Number(c.getBigUint64(h,!0)),h+=8);break}if(v.name.endsWith("/")||l.push(v),o=u+c.getUint16(o+32,!0),o>c.byteLength)throw new Error("Truncated directory")}return{list:l,start:m}}function We(e,t){return t+30+e.getUint16(t+26,!0)+e.getUint16(t+28,!0)}async function Tt(e,t=pt){let n=e.size??e.byteLength;if(n>t.maxCompressedBytes)throw new D("PACKAGE_TOO_LARGE","error.packageTooLarge",{size:n,max:t.maxCompressedBytes});let i=e instanceof Blob,r=async(c,f)=>i?new DataView(await e.slice(c,f).arrayBuffer()):new DataView(e,c,f-c),s=t.maxUncompressedBytes,p=new Map,m=0;try{if(!gt(i?await e.slice(0,4).arrayBuffer():e))throw new D("NOT_A_ZIP","error.notZip");await new Promise(o=>setTimeout(o,0));let{list:c,start:f}=await mt(r,n,t.maxEntries),l=[];for(let{name:o,compression:a,size:u,originalSize:v,offset:d}of c){if(p.size>=t.maxEntries)throw new D("TOO_MANY_ENTRIES","error.tooManyEntries",{max:t.maxEntries});let h=vt(o);if(!h||h==="__proto__"||p.has(h))throw new D("UNSAFE_ENTRY","error.unsafeEntry",{name:o});if(m+=a?v:u,m>s)throw new D("PACKAGE_TOO_LARGE","error.decompressedTooLarge",{size:m,max:s});if(![0,8].includes(a)||a&&v>u*1032)throw new Error("Invalid entry");p.set(h);let y=K(h),g=i&&!a&&Ne.test(y);l.push({path:h,type:y,compression:a,size:u,originalSize:v,offset:d,inPlace:g})}l.sort((o,a)=>o.offset-a.offset);for(let o=0,a;o<l.length;o=a){let{inPlace:u,offset:v}=l[o];if(a=o+1,u){let{path:h,type:y,size:g}=l[o],x=v+We(await r(v,v+30),0);if(x+g>f)throw new Error("Truncated entry");let A=e.slice(x,x+g,y);p.set(h,e instanceof File?await new Response(A.stream(),{headers:{"content-type":y}}).blob():A);continue}for(;a<l.length&&!l[a].inPlace;)a++;let d=await r(v,l[a]?.offset??f);for(let{path:h,type:y,compression:g,size:x,originalSize:A,offset:z}of l.slice(o,a)){let w=d.byteOffset+We(d,z-v),E=new Uint8Array(d.buffer,w,x),U=g?Ue(E,{out:new Uint8Array(A)}):E;p.set(h,Ne.test(y)?new Blob([U],{type:y}):g?U:U.slice())}}}catch(c){throw c instanceof D?c:new D("CORRUPT","error.zipDecode",void 0,{cause:c})}return{entries:p,totalUncompressedBytes:m}}var dt=e=>`<script>
document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    let href = link?.getAttribute('href');
    if (!href || /^(#|data:|javascript:)/i.test(href)) return;
    if (event.defaultPrevented && !(href = (${Te})(event, link, href))) return;
    // The sandbox opens no window. The reader opens a packaged file that a link wants in a new one,
    // unless the browser is to download it, which the sandbox allows.
    if (/^blob:/i.test(href) && (link.hasAttribute('download') || !/^_blank$/i.test(link.target))) return;
    if (!${e} && /^(?:https?:|\\/\\/)/i.test(href)) return event.stopPropagation();
    event.preventDefault();
    window.__exeNavigate(href);
});
<\/script>`;function qe(e,t){let n=/\.pdf$/i.test(t),i=n?"application/pdf":"application/octet-stream",r=URL.createObjectURL(new Blob([e],{type:i}));if(setTimeout(()=>URL.revokeObjectURL(r),6e4),n)window.open(r,"_blank","noopener,noreferrer");else{let s=document.createElement("a");s.href=r,s.download=t,s.click()}}function Dt(e,t,{child:n,root:i="",teacher:r=!1,retryLabel:s,initial:p,onNavigate:m,onMissing:c,onDownload:f,openExternal:l=!0,storage:o={}}){let a=je(Object.fromEntries(t.entries),n,window.exeExternalMediaHost.deferProviderFrames);i===""&&$e(a);let u=Be(a,i===""),v,d=!1;function h({path:z,search:w="",hash:E=""}){if(d)return;if(typeof z!="string"||!Object.hasOwn(a,z)||!N(z))throw new Error("Missing course page");let U=Re(a,u,z,i,"PDF");if(!U)throw new Error("Empty course page");let O=new URL("https://preview.invalid/");O.search=w,O.hash=E,v=z,ie(e,U.html+dt(!!l),U.assets,{page:v,images:u.images,teacher:r,retryLabel:s,url:O,storage:o,onLink:x})}function y(){return e.ownerDocument.activeElement===e&&navigator.userActivation?.isActive}function g({source:z,origin:w,data:E}){!z||z!==e.contentWindow||w!=="null"||E?.type!=="exe-download-elpx"||!y()||(f?f():t.bytes?qe(t.bytes,t.filename):c?.())}function x(z){let w=C(a,z,v);if(w&&N(w.path)){let E={path:w.path,search:w.url.search,hash:w.url.hash};m?m(E):h(E)}else y()&&(w&&t.entries.has(w.path)?qe(w.content,w.path.split("/").pop()||"download"):/^(mailto:|tel:)/i.test(z)||l&&/^(https?:\/\/|\/\/)/i.test(z)?Le(window,z,location.href):c?.())}function A(){d=!0,window.removeEventListener("message",g),re(e)}window.addEventListener("message",g);try{return h(p??{path:t.indexEntry}),A.navigate=h,A}catch(z){throw A(),z}}export{pt as DEFAULT_LIMITS,Se as PREVIEW_SANDBOX,D as ZipReadError,gt as looksLikeZip,vt as normalizeEntryPath,Tt as readPackage,Dt as renderPackage};
