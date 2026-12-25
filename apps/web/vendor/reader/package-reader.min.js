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
var ge=Object.freeze,Je=Object.defineProperty;var me=(e,t)=>ge(Je(e,"raw",{value:ge(t||e.slice())}));var L=Uint8Array,R=Uint16Array,Xe=Int32Array,de=new L([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),we=new L([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ye=new L([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ye=function(e,t){for(var n=new R(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new Xe(n[30]),i=1;i<30;++i)for(var f=n[i];f<n[i+1];++f)r[f]=f-n[i]<<5|i;return{b:n,r}},xe=ye(de,2),be=xe.b,Qe=xe.r;be[28]=258,Qe[258]=28;var ze=ye(we,0),_e=ze.b,yt=ze.r,te=new R(32768);for(x=0;x<32768;++x)k=(x&43690)>>1|(x&21845)<<1,k=(k&52428)>>2|(k&13107)<<2,k=(k&61680)>>4|(k&3855)<<4,te[x]=((k&65280)>>8|(k&255)<<8)>>1;var k,x,H=(function(e,t,n){for(var i=e.length,r=0,f=new R(t);r<i;++r)e[r]&&++f[e[r]-1];var u=new R(t);for(r=1;r<t;++r)u[r]=u[r-1]+f[r-1]<<1;var v;if(n){v=new R(1<<t);var s=15-t;for(r=0;r<i;++r)if(e[r])for(var c=r<<4|e[r],l=t-e[r],o=u[e[r]-1]++<<l,a=o|(1<<l)-1;o<=a;++o)v[te[o]>>s]=c}else for(v=new R(i),r=0;r<i;++r)e[r]&&(v[r]=te[u[e[r]-1]++]>>15-e[r]);return v}),Z=new L(288);for(x=0;x<144;++x)Z[x]=8;var x;for(x=144;x<256;++x)Z[x]=9;var x;for(x=256;x<280;++x)Z[x]=7;var x;for(x=280;x<288;++x)Z[x]=8;var x,Ee=new L(32);for(x=0;x<32;++x)Ee[x]=5;var x;var et=H(Z,9,1);var tt=H(Ee,5,1),_=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},S=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},ee=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},nt=function(e){return(e+7)/8|0},Ae=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new L(e.subarray(t,n))};var rt=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],T=function(e,t,n){var i=new Error(t||rt[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,T),!n)throw i;return i},it=function(e,t,n,i){var r=e.length,f=i?i.length:0,u=r*8,v=!n,s=t.i,c=v||s!=2,l=t.f||0,o=t.p||0,a=t.b||0,g=t.l,h=t.d,p=t.m,d=t.n;if(!r||l&&!g)return v?new L(0):n.subarray(0,t.b||0);v&&(n=new L(r*3));var z=function(he){var pe=n.length;if(he>pe){var ve=new L(Math.max(pe*2,he));ve.set(n),n=ve}};do{if(!g){l=S(e,o,1);var m=S(e,o+1,3);if(o+=3,m)if(m==1)g=et,h=tt,p=9,d=5;else if(m==2){var y=S(e,o,31)+257,A=S(e,o+10,15)+4,U=y+S(e,o+5,31)+1;o+=14;for(var O=new L(U),W=new L(19),M=0;M<A;++M)W[Ye[M]]=S(e,o+M*3,7);o+=A*3;for(var ae=_(W),He=(1<<ae)-1,Ze=H(W,ae,1),M=0;M<U;){var se=Ze[S(e,o,He)];o+=se&15;var w=se>>4;if(w<16)O[M++]=w;else{var $=0,J=0;for(w==16?(J=3+S(e,o,3),o+=2,$=O[M-1]):w==17?(J=3+S(e,o,7),o+=3):w==18&&(J=11+S(e,o,127),o+=7);J--;)O[M++]=$}}var le=O.subarray(0,y),P=O.subarray(y);p=_(le),d=_(P),g=H(le,p,1),h=H(P,d,1)}else T(1);else{var w=nt(o)+4,E=e[w-4]|e[w-3]<<8,b=w+E;if(b>r){s&&T(0);break}c&&z(a+E),n.set(e.subarray(w,Math.min(b,w+n.length-a)),a),t.b=a+=E,t.p=o=b*8,t.f=l;continue}if(o>u){s&&T(0);break}}c&&z(a+131072);for(var Ge=(1<<p)-1,Ve=(1<<d)-1,X=o;;X=o){var $=g[ee(e,o)&Ge],B=$>>4;if(o+=$&15,o>u){s&&T(0);break}if($||T(2),B<256)n[a++]=B;else if(B==256){X=o,g=null;break}else{var fe=B-254;if(B>264){var M=B-257,q=de[M];fe=S(e,o,(1<<q)-1)+be[M],o+=q}var Y=h[ee(e,o)&Ve],Q=Y>>4;Y||T(3),o+=Y&15;var P=_e[Q];if(Q>3){var q=we[Q];P+=ee(e,o)&(1<<q)-1,o+=q}if(o>u){s&&T(0);break}c&&z(a+131072);var ce=a+fe;if(a<P){var ue=f-P,Ke=Math.min(P,ce);for(ue+a<0&&T(3);a<Ke;++a)n[a]=i[ue+a]}for(;a<ce;++a)n[a]=n[a-P]}}t.l=g,t.p=X,t.b=a,t.f=l,g&&(l=1,t.m=p,t.d=h,t.n=d)}while(!l&&(c||a<n.length));return a!=n.length&&v?Ae(n,0,a):n.subarray(0,a)};var ot=new L(0);function Ue(e,t){return it(e,{i:2},t&&t.out,t&&t.dictionary)}var ne=typeof TextDecoder<"u"&&new TextDecoder,at=0;try{ne.decode(ot,{stream:!0}),at=1}catch{}var st=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:Ae(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Me(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(ne)return ne.decode(e);var r=st(e),f=r.s,n=r.r;return n.length&&T(8),f}}var lt=/^(?:https?|mailto|tel):$/;function Le(e,t,n){let i;try{i=new URL(t,n)}catch{return}!lt.test(i.protocol)||i.username||i.password||e.open(i.href,"_blank","noopener,noreferrer")}var Te="allow-scripts allow-forms allow-downloads allow-presentation",ke=String.raw`(event, link, href) =>
    event.target === link && /^(?!\/\/)[^:?#]*\.x?html?(?:[?#]|$)/i.test(href)
        ? (link.closest('#siteNav') && window.$exeExport?.setUrlParam?.(href, 'nav', 'false')) || href
        : ''`,j=new WeakMap;function re(e){j.get(e)?.()}var Se;function ie(e,t,n,i={}){let{page:r,images:f,url:u,teacher:v,retryLabel:s,storage:c}=i;re(e);let l=e.getAttribute("sandbox");if(!n||!l||l.split(/\s+/).some(m=>!Te.split(" ").includes(m)))throw new Error("Author content requires an opaque sandbox");e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen *"),e.removeAttribute("srcdoc");let o=e.ownerDocument.defaultView,a=crypto.getRandomValues(new Uint32Array(4)).join("-"),g=o.setTimeout(()=>{h(),e.src="about:blank";let m=e.ownerDocument.createElement("button");m.type="button",m.textContent=s||"Preview failed to load. Try again.",m.onclick=()=>ie(e,t,n,i);let w=e.style.display;e.style.display="none",e.before(m),j.set(e,()=>{j.delete(e),m.onclick=null,m.remove(),e.style.display=w})},15e3),h=()=>{o.clearTimeout(g),o.removeEventListener("message",p),j.delete(e)},p=m=>{if(!m.source||m.source!==e.contentWindow||m.origin!=="null"||m.data!==a||m.ports?.length!==1)return;h();let[w]=m.ports,E=Array.from(n.values()),b=E.map(y=>y.blob??null);try{w.postMessage({html:t,blobs:b,page:r,images:f,render:Oe,state:c&&(c.value??"")}),t=null}catch(y){throw w.close(),y}if(!c&&!b.includes(null))return w.close();j.set(e,()=>{j.delete(e),w.onmessage=null,w.close()}),w.onmessage=({data:y,ports:A})=>{if(c&&typeof y=="string"){c.value=y;return}if(!A.length&&typeof y?.href=="string")return i.onLink?.(y.href);if(!(A.length!==1||!Number.isInteger(y?.index)))try{let U=E[y.index]?.child?.(y.page);if(!U)return;let O=f?.map(([W,M])=>[W,U.blobs.push(b[M])-1]);A[0].postMessage({...U,images:O,render:Oe})}finally{A[0].close()}}};j.set(e,h),o.addEventListener("message",p);let d=new URLSearchParams;v===!0&&d.set("exe-teacher","1");for(let m of["q","nav","exe-presentation"])u?.searchParams.has(m)&&d.set(m,u.searchParams.get(m));let z="data:text/html;charset=utf-8,"+encodeURIComponent(String.raw(Se||(Se=me([`<!doctype html><body hidden><script>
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
    <\/script>`])),a)).replaceAll("'","%27")+"?"+d+(u?.hash??"");try{if(e.src.startsWith("data:"))return e.contentWindow.location.replace(z)}catch{}e.src=z}var Oe=String.raw`(() => {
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
})();`;function G(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var De={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",eot:"application/vnd.ms-fontobject",css:"text/css",json:"application/json",js:"text/javascript",mjs:"text/javascript",html:"text/html",htm:"text/html",glb:"model/gltf-binary",stl:"model/stl",mp3:"audio/mpeg",mp4:"video/mp4",m4v:"video/mp4",m4a:"audio/mp4",webm:"video/webm",ogg:"audio/ogg",oga:"audio/ogg",ogv:"video/ogg",wav:"audio/wav",vtt:"text/vtt"};function N(e){return/\.x?html?$/i.test(e)}function F(e){return e==null?null:typeof e=="string"?e:new TextDecoder().decode(e)}var ft="exe-external-media-child.min.js",oe="libs/"+ft;function je(e,t,n=i=>i){let i={[oe]:t};for(let[r,f]of Object.entries(e)){if(r===oe)continue;if(!N(r)){i[r]=f;continue}let v=`<script src="${"../".repeat(r.split("/").length-1)}${oe}"><\/script>`,s=n(F(f)),c=/^idevices\/[\w-]+\/[\w.-]+\.html$/i.test(r)&&!/<(?:!doctype\s+html|html|head|body)\b/i.test(s);i[r]=c||s.includes(v)?s:s.replace(/<head(?:\s[^>]*)?>|$/i,l=>l?l+v:v)}return i}var Ce=new WeakMap;function $e(e){let t=new Map;for(let n of Object.keys(e)){let i=n.toLowerCase();t.has(i)||t.set(i,n)}Ce.set(e,t)}var ct={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};function V(e){return e.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|quot|apos|lt|gt));/gi,(t,n,i,r)=>{if(r)return ct[r.toLowerCase()];let f=n?Number(n):parseInt(i,16);return f<=1114111?String.fromCodePoint(f):t})}function C(e,t,n="index.html"){if(!(typeof t!="string"||/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t)))try{let i=new URL(t,"https://preview.invalid/"+n);if(i.origin!=="https://preview.invalid")return;let r=decodeURIComponent(i.pathname.slice(1));if(!Object.hasOwn(e,r)){let f=Ce.get(e);if(!f)return;let u=r.toLowerCase();r=f.get(u)??f.get(u.replace(/\/?$/,"/")+"index.html")}if(r&&Object.hasOwn(e,r))return{path:r,url:i,content:e[r]}}catch{}}function Be(e,t=!1){let n=new Map,i=[];for(let r of Object.keys(e))!/^(?:content\/resources|theme)\//.test(r)&&!(t&&r.startsWith("idevices/"))||K(r).startsWith("image/")&&(I(e[r],r,n),i.push([r,n.get(e[r]).index]));return{assets:n,images:i}}function Re(e,t,n,i,r){let f=F(e[n]);if(!f)return;let u=new Map(t.assets),v=Fe(f,e,u,n,i);return{html:ht(v,e,n,r),assets:u}}function ut(e,t){let n="libs/exe_math/tex-mml-svg.js",i={};for(let[f,u]of Object.entries(e))f.startsWith("libs/exe_math/")&&f.endsWith(".js")&&(i[f]=I(u,f,t));if(!i[n])throw new Error("The package does not include MathJax");return`<script>{
        const files = ${JSON.stringify(i).replaceAll("<","\\u003c")};
        const loader = (window.MathJax ??= {}).loader ??= {};
        loader.paths = { ...loader.paths, mathjax: 'https://preview.invalid/libs/exe_math', fonts: '[mathjax]/fonts' };
        (loader.pathFilters ??= []).push([ref => {
            const name = ref.name.replace('https://preview.invalid/', '');
            if (Object.hasOwn(files, name)) ref.name = files[name];
            return true;
        }, 40]);
    }<\/script><script src="${i[n]}"><\/script>`}function Fe(e,t,n,i="index.html",r="/",f=!1){let u=s=>C(t,s,i)?.content,v=s=>C(t,V(s),i);return f||(e=e.replace(/(<iframe\b[^>]*?\ssrc=)("[^"]+"|'[^']+')/gi,(s,c,l)=>{let o=l[0],a=v(l.slice(1,-1))?.path;if(!a||!N(a))return s;if(!n.has(a)){let g=a.slice(0,a.lastIndexOf("/")+1),h=(p=a)=>{if(typeof p!="string"||!p.startsWith(g)||!N(p)||!Object.hasOwn(t,p))return;let d=new Map;return{html:Fe(F(t[p]),t,d,p,r,!0),page:p,blobs:Array.from(d.values(),m=>m.blob)}};n.set(a,{index:n.size,child:h})}return c+o+"exe-preview-asset:"+n.get(a).index+o})),e=e.replace(/(\s(?:href|src|data|data-model-src|data-magnifysrc)=)("[^"]+"|'[^']+')/gi,(s,c,l)=>{if(!/^["'](?:\.\.?\/)*content\/resources\//i.test(l))return s;let o=l[0],a=V(l.slice(1,-1)),g=K(a),h=!/^\shref/i.test(c);if(!/^(image|audio|video)\//.test(g)&&!(h&&/^(text\/html|model\/)/.test(g)))return s;let p=C(t,a,i);if(!p?.content)return s;let d=/^(audio|video)\//.test(g)?Pe(p.path):"";return c+o+I(p.content,a,n)+d+o}),e=e.replace(/&quot;((?:\.\.?\/)*content\/resources\/(?!&quot;)[^"<>]+?)(?=&quot;|["<>]|$)/gi,(s,c)=>{let l=v(c);return l?.content?"&quot;"+I(l.content,l.path,n):s}),e=e.replace(/(data-idevice-path="((?:\.\.?\/)*idevices\/[\w-]+\/)"[^>]*?data-idevice-template=")([\w.-]+\.html)"/gi,(s,c,l,o)=>{let a=F(u(l+o));return a?c+G(a)+'"':s}),r&&(e=e.replace(/data-idevice-path="(?:\.\.?\/)*idevices\/([\w-]+)\/"/gi,(s,c)=>'data-idevice-path="'+r+"files/perm/idevices/base/"+c+'/export/"')),e=e.replace(/<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*(["']).*?\1/gis,(s,c)=>Ie(s,i,t,n,c==='"'?"'":'"',c?V:void 0)),e=e.replace(/<link\s+(?=[^>]*rel=["']stylesheet["'])[^>]*?\bhref=("[^"]+"|'[^']+')[^>]*>/gi,(s,c)=>{let l=c.slice(1,-1),o=v(l),a=F(o?.content);if(a){let h=Ie(a,o.path,t,n).replace(/<\/style/gi,"<\\/style");return`<style>/* ${l.replace(/\*\//g,"* /")} */
${h}</style>`}return s}),e=e.replace(/<script\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[^<]*<\/script>/gi,(s,c)=>{let l=V(c.slice(1,-1));if(/^(?:\.\.?\/)*libs\/exe_math\/tex-mml-svg\.js$/i.test(l))return r?'<script src="'+r+'app/common/exe_math/tex-mml-svg.js"><\/script>':ut(t,n);if(l.endsWith("libs/exe_elpx_download/exe_elpx_download.js"))return"<script>window.downloadElpx = () => parent.postMessage({type:'exe-download-elpx'},'*');<\/script>";let o=F(u(l));if(o){r&&/^(?:\.\.?\/)*libs\/common\.js$/i.test(l)&&(o="window.MATHJAX_BASE_PATH="+JSON.stringify(r+"app/common/exe_math")+`;
`+o);let a=l.slice(0,l.lastIndexOf("/")+1),g=(z,m,w,E)=>{let b=u(a+w);return b?m+I(b,w,n)+E:z},h=/\stype=["']module["']/i.test(s);if(h&&(o=o.replace(/(\b(?:from|import)\s*(?:\(\s*)?["'])\.\/([\w.-]+\.m?js)(["'])/g,g)),/^(?:\.\.?\/)*idevices\/([\w-]+)\/\1\.js$/i.test(l)){let z=/(`|\bsrc=["'])\$\{(?:path|(?:[$\w]+\.)?idevicePath)\}([\w.-]+\.(?:png|svg|jpe?g|gif|webp))(["'`])/g;o=o.replace(z,g)}let p=o.replace(/<\/script/gi,"<\\/script"),d=l.replace(/\*\//g,"* /");return`<script${h?' type="module"':""}>/* ${d} */
${p}<\/script>`}return s}),e=e.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,s=>s.replace(/(\b(?:fetch|import)\s*\(\s*)("[^"\\]+"|'[^'\\]+')(?=\s*[,)])/g,(c,l,o)=>{let a=o[0],g=o.slice(1,-1),h=u(g);return h?l+a+I(h,g,n)+a:c})),e.replace(/<(img|video|audio|source|track)\b[^>]*>/gi,(s,c)=>s.replace(/(\s(?:src|poster)=)("[^"]+"|'[^']+')/gi,(l,o,a)=>{let g=a[0],h=v(a.slice(1,-1)),p=h?.content;if(!(p instanceof ArrayBuffer||p instanceof Uint8Array||p instanceof Blob))return l;let d=/^\ssrc/i.test(o)&&!/^img$/i.test(c)?Pe(h.path):"";return o+g+I(p,h.path,n)+d+g}))}function Pe(e){return"#/"+encodeURIComponent(e.split("/").pop()).replaceAll("'","%27")}function Ie(e,t,n,i,r='"',f=u=>u){return e.replace(/url\(\s*(?:(?=(["']|&quot;|&#39;)(?!\1)(.+?)\1)\1\2\1|([^"')]+?))\s*\)/gi,(u,v,s,c)=>{let l=C(n,f(s??c),t);return l?.content?`url(${r}${I(l.content,l.path,i)}${r})`:u})}function I(e,t,n){if(!n.has(e)){let i=K(t),r=e instanceof Blob?e:new Blob([e],{type:i});i.startsWith("image/")&&r.type!==i&&(r=r.slice(0,r.size,i)),n.set(e,{index:n.size,blob:r})}return"exe-preview-asset:"+n.get(e).index}function K(e){let t=e.split(/[?#]/)[0].split(".").pop().toLowerCase();return Object.hasOwn(De,t)?De[t]:"application/octet-stream"}function ht(e,t,n,i){if(!/\.pdf/i.test(e))return e;let r=(f,u)=>{let v=V(u.slice(1,-1));if(!/\.pdf(?:[?#]|$)/i.test(v))return f;let s=C(t,v,n);if(!s?.content)return f;let c=s.path.split("/").pop();return`<p class="exe-preview-pdf-link"><a href="${G(v)}">${G(i)}: ${G(c)}</a></p>`};return e.replace(/<object\b[^>]*?\sdata=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/object>/gi,r).replace(/<embed\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>/gi,r).replace(/<iframe\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/iframe>/gi,r)}var Ne=/^(audio|video)\//,pt=Object.freeze({maxEntries:5e3,maxUncompressedBytes:500*1024*1024,maxCompressedBytes:250*1024*1024}),D=class extends Error{constructor(t,n,i,r){super(t,r),this.name="ZipReadError",this.code=t,this.key=n,this.params=i}};function vt(e){if(e.includes("\0"))return null;let t=[];for(let n of e.split(/[\\/]/))if(!(!n||n==="."))if(n===".."){if(!t.pop())return null}else t.push(n);return t.join("/")||null}function gt(e){return e.byteLength>=4&&new DataView(e).getUint32(0,!0)===67324752}async function mt(e,t,n){let i=Math.max(0,t-20-22-65535),r=await e(i,t),f=r.byteLength-22;for(;f>=0&&r.getUint32(f,!0)!==101010256;)f--;if(f<0)throw new Error("No directory");let u=r.getUint16(f+8,!0),v=r.getUint32(f+16,!0);if(f>=20&&r.getUint32(f-20,!0)===117853008){let o=Number(r.getBigUint64(f-12,!0)),a=await e(o,o+56);a.getUint32(0,!0)===101075792&&(u=a.getUint32(32,!0),v=Number(a.getBigUint64(48,!0)))}let s=await e(v,i+f),c=new Uint8Array(s.buffer,s.byteOffset,s.byteLength),l=[];for(let o=0;u--&&l.length<=n;){let a=o+46+s.getUint16(o+28,!0),g=a+s.getUint16(o+30,!0),h={name:Me(c.subarray(o+46,a),!(s.getUint16(o+8,!0)&2048)),compression:s.getUint16(o+10,!0),size:s.getUint32(o+20,!0),originalSize:s.getUint32(o+24,!0),offset:s.getUint32(o+42,!0)};for(let p=a;p+4<g;p+=4+s.getUint16(p+2,!0)){if(s.getUint16(p,!0)!==1)continue;let d=p+4;for(let z of["originalSize","size","offset"])h[z]===4294967295&&(h[z]=Number(s.getBigUint64(d,!0)),d+=8);break}if(h.name.endsWith("/")||l.push(h),o=g+s.getUint16(o+32,!0),o>s.byteLength)throw new Error("Truncated directory")}return{list:l,start:v}}function We(e,t){return t+30+e.getUint16(t+26,!0)+e.getUint16(t+28,!0)}async function kt(e,t=pt){let n=e.size??e.byteLength;if(n>t.maxCompressedBytes)throw new D("PACKAGE_TOO_LARGE","error.packageTooLarge",{size:n,max:t.maxCompressedBytes});let i=e instanceof Blob,r=async(s,c)=>i?new DataView(await e.slice(s,c).arrayBuffer()):new DataView(e,s,c-s),f=t.maxUncompressedBytes,u=new Map,v=0;try{if(!gt(i?await e.slice(0,4).arrayBuffer():e))throw new D("NOT_A_ZIP","error.notZip");await new Promise(o=>setTimeout(o,0));let{list:s,start:c}=await mt(r,n,t.maxEntries),l=[];for(let{name:o,compression:a,size:g,originalSize:h,offset:p}of s){if(u.size>=t.maxEntries)throw new D("TOO_MANY_ENTRIES","error.tooManyEntries",{max:t.maxEntries});let d=vt(o);if(!d||d==="__proto__"||u.has(d))throw new D("UNSAFE_ENTRY","error.unsafeEntry",{name:o});if(v+=a?h:g,v>f)throw new D("PACKAGE_TOO_LARGE","error.decompressedTooLarge",{size:v,max:f});if(![0,8].includes(a)||a&&h>g*1032)throw new Error("Invalid entry");u.set(d);let z=K(d),m=i&&!a&&Ne.test(z);l.push({path:d,type:z,compression:a,size:g,originalSize:h,offset:p,inPlace:m})}l.sort((o,a)=>o.offset-a.offset);for(let o=0,a;o<l.length;o=a){let{inPlace:g,offset:h}=l[o];if(a=o+1,g){let{path:d,type:z,size:m}=l[o],w=h+We(await r(h,h+30),0);if(w+m>c)throw new Error("Truncated entry");let E=e.slice(w,w+m,z);u.set(d,e instanceof File?await new Response(E.stream(),{headers:{"content-type":z}}).blob():E);continue}for(;a<l.length&&!l[a].inPlace;)a++;let p=await r(h,l[a]?.offset??c);for(let{path:d,type:z,compression:m,size:w,originalSize:E,offset:b}of l.slice(o,a)){let y=p.byteOffset+We(p,b-h),A=new Uint8Array(p.buffer,y,w),U=m?Ue(A,{out:new Uint8Array(E)}):A;u.set(d,Ne.test(z)?new Blob([U],{type:z}):m?U:U.slice())}}}catch(s){throw s instanceof D?s:new D("CORRUPT","error.zipDecode",void 0,{cause:s})}return{entries:u,totalUncompressedBytes:v}}var dt=e=>`<script>
document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    let href = link?.getAttribute('href');
    if (!href || /^(#|data:|javascript:)/i.test(href)) return;
    if (event.defaultPrevented && !(href = (${ke})(event, link, href))) return;
    // The sandbox opens no window. The reader opens a packaged file that a link wants in a new one,
    // unless the browser is to download it, which the sandbox allows.
    if (/^blob:/i.test(href) && (link.hasAttribute('download') || !/^_blank$/i.test(link.target))) return;
    if (!${e} && /^(?:https?:|\\/\\/)/i.test(href)) return event.stopPropagation();
    event.preventDefault();
    window.__exeNavigate(href);
});
<\/script>`;function qe(e,t){let n=/\.pdf$/i.test(t),i=n?"application/pdf":"application/octet-stream",r=URL.createObjectURL(new Blob([e],{type:i}));if(setTimeout(()=>URL.revokeObjectURL(r),6e4),n)window.open(r,"_blank","noopener,noreferrer");else{let f=document.createElement("a");f.href=r,f.download=t,f.click()}}function Dt(e,t,{child:n,root:i="",teacher:r=!1,retryLabel:f,initial:u,onNavigate:v,onMissing:s,onDownload:c,openExternal:l=!0,storage:o={}}){let a=je(Object.fromEntries(t.entries),n,window.exeExternalMediaHost.deferProviderFrames);i===""&&$e(a);let g=Be(a,i===""),h,p=!1;function d({path:b,search:y="",hash:A=""}){if(p)return;if(typeof b!="string"||!Object.hasOwn(a,b)||!N(b))throw new Error("Missing course page");let U=Re(a,g,b,i,"PDF");if(!U)throw new Error("Empty course page");let O=new URL("https://preview.invalid/");O.search=y,O.hash=A,h=b,ie(e,U.html+dt(!!l),U.assets,{page:h,images:g.images,teacher:r,retryLabel:f,url:O,storage:o,onLink:w})}function z(){return e.ownerDocument.activeElement===e&&navigator.userActivation?.isActive}function m({source:b,origin:y,data:A}){!b||b!==e.contentWindow||y!=="null"||A?.type!=="exe-download-elpx"||!z()||(c?c():t.bytes?qe(t.bytes,t.filename):s?.())}function w(b){let y=C(a,b,h);if(y&&N(y.path)){let A={path:y.path,search:y.url.search,hash:y.url.hash};v?v(A):d(A)}else z()&&(y&&t.entries.has(y.path)?qe(y.content,y.path.split("/").pop()||"download"):/^(mailto:|tel:)/i.test(b)||l&&/^(https?:\/\/|\/\/)/i.test(b)?Le(window,b,location.href):s?.())}function E(){p=!0,window.removeEventListener("message",m),re(e)}window.addEventListener("message",m);try{return d(u??{path:t.indexEntry}),E.navigate=d,E}catch(b){throw E(),b}}export{pt as DEFAULT_LIMITS,Te as PREVIEW_SANDBOX,D as ZipReadError,gt as looksLikeZip,vt as normalizeEntryPath,kt as readPackage,Dt as renderPackage};
