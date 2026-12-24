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
var ye=Object.freeze,Xe=Object.defineProperty;var xe=(e,t)=>ye(Xe(e,"raw",{value:ye(t||e.slice())}));var O=Uint8Array,W=Uint16Array,Ye=Int32Array,ze=new O([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ae=new O([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Qe=new O([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ee=function(e,t){for(var n=new W(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var r=new Ye(n[30]),i=1;i<30;++i)for(var c=n[i];c<n[i+1];++c)r[c]=c-n[i]<<5|i;return{b:n,r}},Me=Ee(ze,2),Le=Me.b,_e=Me.r;Le[28]=258,_e[258]=28;var Oe=Ee(Ae,0),et=Oe.b,Mt=Oe.r,ie=new W(32768);for(d=0;d<32768;++d)C=(d&43690)>>1|(d&21845)<<1,C=(C&52428)>>2|(C&13107)<<2,C=(C&61680)>>4|(C&3855)<<4,ie[d]=((C&65280)>>8|(C&255)<<8)>>1;var C,d,G=(function(e,t,n){for(var i=e.length,r=0,c=new W(t);r<i;++r)e[r]&&++c[e[r]-1];var u=new W(t);for(r=1;r<t;++r)u[r]=u[r-1]+c[r-1]<<1;var h;if(n){h=new W(1<<t);var s=15-t;for(r=0;r<i;++r)if(e[r])for(var f=r<<4|e[r],l=t-e[r],o=u[e[r]-1]++<<l,a=o|(1<<l)-1;o<=a;++o)h[ie[o]>>s]=f}else for(h=new W(i),r=0;r<i;++r)e[r]&&(h[r]=ie[u[e[r]-1]++]>>15-e[r]);return h}),K=new O(288);for(d=0;d<144;++d)K[d]=8;var d;for(d=144;d<256;++d)K[d]=9;var d;for(d=256;d<280;++d)K[d]=7;var d;for(d=280;d<288;++d)K[d]=8;var d,Ue=new O(32);for(d=0;d<32;++d)Ue[d]=5;var d;var tt=G(K,9,1);var nt=G(Ue,5,1),ne=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},k=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},re=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},rt=function(e){return(e+7)/8|0},ae=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new O(e.subarray(t,n))};var it=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],L=function(e,t,n){var i=new Error(t||it[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,L),!n)throw i;return i},ot=function(e,t,n,i){var r=e.length,c=i?i.length:0,u=r*8,h=!n,s=t.i,f=h||s!=2,l=t.f||0,o=t.p||0,a=t.b||0,p=t.l,g=t.d,v=t.m,x=t.n;if(!r||l&&!p)return h?new O(0):n.subarray(0,t.b||0);h&&(n=new O(r*3));var A=function(me){var de=n.length;if(me>de){var we=new O(Math.max(de*2,me));we.set(n),n=we}};do{if(!p){l=k(e,o,1);var m=k(e,o+1,3);if(o+=3,m)if(m==1)p=tt,g=nt,v=9,x=5;else if(m==2){var w=k(e,o,31)+257,E=k(e,o+10,15)+4,S=w+k(e,o+5,31)+1;o+=14;for(var T=new O(S),H=new O(19),M=0;M<E;++M)H[Qe[M]]=k(e,o+M*3,7);o+=E*3;for(var fe=ne(H),Ze=(1<<fe)-1,Ge=G(H,fe,1),M=0;M<S;){var ue=Ge[k(e,o,Ze)];o+=ue&15;var y=ue>>4;if(y<16)T[M++]=y;else{var B=0,Q=0;for(y==16?(Q=3+k(e,o,3),o+=2,B=T[M-1]):y==17?(Q=3+k(e,o,7),o+=3):y==18&&(Q=11+k(e,o,127),o+=7);Q--;)T[M++]=B}}var he=T.subarray(0,w),I=T.subarray(w);v=ne(he),x=ne(I),p=G(he,v,1),g=G(I,x,1)}else L(1);else{var y=rt(o)+4,z=e[y-4]|e[y-3]<<8,b=y+z;if(b>r){s&&L(0);break}f&&A(a+z),n.set(e.subarray(y,Math.min(b,y+n.length-a)),a),t.b=a+=z,t.p=o=b*8,t.f=l;continue}if(o>u){s&&L(0);break}}f&&A(a+131072);for(var Ve=(1<<v)-1,Ke=(1<<x)-1,_=o;;_=o){var B=p[re(e,o)&Ve],F=B>>4;if(o+=B&15,o>u){s&&L(0);break}if(B||L(2),F<256)n[a++]=F;else if(F==256){_=o,p=null;break}else{var pe=F-254;if(F>264){var M=F-257,Z=ze[M];pe=k(e,o,(1<<Z)-1)+Le[M],o+=Z}var ee=g[re(e,o)&Ke],te=ee>>4;ee||L(3),o+=ee&15;var I=et[te];if(te>3){var Z=Ae[te];I+=re(e,o)&(1<<Z)-1,o+=Z}if(o>u){s&&L(0);break}f&&A(a+131072);var ve=a+pe;if(a<I){var ge=c-I,Je=Math.min(I,ve);for(ge+a<0&&L(3);a<Je;++a)n[a]=i[ge+a]}for(;a<ve;++a)n[a]=n[a-I]}}t.l=p,t.p=_,t.b=a,t.f=l,p&&(l=1,t.m=v,t.d=g,t.n=x)}while(!l&&(f||a<n.length));return a!=n.length&&h?ae(n,0,a):n.subarray(0,a)};var at=new O(0);var j=function(e,t){return e[t]|e[t+1]<<8},U=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},V=function(e,t){return U(e,t)+U(e,t+4)*4294967296};function st(e,t){return ot(e,{i:2},t&&t.out,t&&t.dictionary)}var oe=typeof TextDecoder<"u"&&new TextDecoder,lt=0;try{oe.decode(at,{stream:!0}),lt=1}catch{}var ct=function(e){for(var t="",n=0;;){var i=e[n++],r=(i>127)+(i>223)+(i>239);if(n+r>e.length)return{s:t,r:ae(e,n-1)};r?r==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function be(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(oe)return oe.decode(e);var r=ct(e),c=r.s,n=r.r;return n.length&&L(8),c}}var ft=function(e,t){return t+30+j(e,t+26)+j(e,t+28)},ut=function(e,t,n){return t?be(e):n?n(e):be(e,!0)},ht=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},pt=function(e,t,n){var i=j(e,t+28),r=j(e,t+30),c=ut(e.subarray(t+46,t+46+i),j(e,t+8)&2048,n),u=t+46+i,h=vt(e,u,r,U(e,t+20),U(e,t+24),U(e,t+42)),s=h[0],f=h[1],l=h[2];return[j(e,t+10),ht(U(e,t+12)),s,f,c,u+r+j(e,t+32),U(e,t+38),l]},vt=function(e,t,n,i,r,c){var u=i==4294967295,h=r==4294967295,s=c==4294967295,f=t+n,l=u+h+s;if(l){for(;t+4<f;t+=4+j(e,t+2))if(j(e,t)==1)return[u?V(e,t+4+8*h):i,h?V(e,t+4):r,s?V(e,t+4+8*(h+u)):c,1]}return[i,r,c,0]};function Te(e,t){for(var n=Object.create(null),i=e.length,r=i-22;U(e,r)!=101010256;--r)(r<0||i-r>65558)&&L(13);var c=j(e,r+8),u=U(e,r+16);if(U(e,r-20)==117853008){var h=V(e,r-12);U(e,h)==101075792&&(c=U(e,h+32),u=V(e,h+48))}if(!c)return n;for(var s=t&&t.filter,f=t&&t.filenameDecoder,l=0;l<c;++l){var o=pt(e,u,f),a=o[0],p=o[1],g=o[2],v=o[3],x=o[4],A=o[5],m=o[6],y=o[7],z=ft(e,y);u=A,(u>i||z+g>i||a==8&&v>g*1032)&&L(13),(!s||s({name:x,compression:a,mtime:p,attrs:m,size:g,originalSize:v}))&&(a?a==8?n[x]=st(e.subarray(z,z+g),{out:new O(v)}):L(14,"unknown compression type "+a):n[x]=ae(e,z,z+g))}return n}var gt=/^(?:https?|mailto|tel):$/;function ke(e,t,n){let i;try{i=new URL(t,n)}catch{return}!gt.test(i.protocol)||i.username||i.password||e.open(i.href,"_blank","noopener,noreferrer")}var Ce="allow-scripts allow-forms allow-downloads allow-presentation",De=String.raw`(event, link, href) =>
    event.target === link && /^(?!\/\/)[^:?#]*\.x?html?(?:[?#]|$)/i.test(href)
        ? (link.closest('#siteNav') && window.$exeExport?.setUrlParam?.(href, 'nav', 'false')) || href
        : ''`,$=new WeakMap;function se(e){$.get(e)?.()}var je;function le(e,t,n,i={}){let{page:r,images:c,url:u,teacher:h,retryLabel:s,storage:f}=i;se(e);let l=e.getAttribute("sandbox");if(!n||!l||l.split(/\s+/).some(m=>!Ce.split(" ").includes(m)))throw new Error("Author content requires an opaque sandbox");e.setAttribute("referrerpolicy","no-referrer"),e.setAttribute("allow","camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; fullscreen *"),e.removeAttribute("srcdoc");let o=e.ownerDocument.defaultView,a=crypto.getRandomValues(new Uint32Array(4)).join("-"),p=o.setTimeout(()=>{g(),e.src="about:blank";let m=e.ownerDocument.createElement("button");m.type="button",m.textContent=s||"Preview failed to load. Try again.",m.onclick=()=>le(e,t,n,i);let y=e.style.display;e.style.display="none",e.before(m),$.set(e,()=>{$.delete(e),m.onclick=null,m.remove(),e.style.display=y})},15e3),g=()=>{o.clearTimeout(p),o.removeEventListener("message",v),$.delete(e)},v=m=>{if(!m.source||m.source!==e.contentWindow||m.origin!=="null"||m.data!==a||m.ports?.length!==1)return;g();let[y]=m.ports,z=Array.from(n.values()),b=z.map(w=>w.blob??null);try{y.postMessage({html:t,blobs:b,page:r,images:c,render:Se,state:f&&(f.value??"")}),t=null}catch(w){throw y.close(),w}if(!f&&!b.includes(null))return y.close();$.set(e,()=>{$.delete(e),y.onmessage=null,y.close()}),y.onmessage=({data:w,ports:E})=>{if(f&&typeof w=="string"){f.value=w;return}if(!E.length&&typeof w?.href=="string")return i.onLink?.(w.href);if(!(E.length!==1||!Number.isInteger(w?.index)))try{let S=z[w.index]?.child?.(w.page);if(!S)return;let T=c?.map(([H,M])=>[H,S.blobs.push(b[M])-1]);E[0].postMessage({...S,images:T,render:Se})}finally{E[0].close()}}};$.set(e,g),o.addEventListener("message",v);let x=new URLSearchParams;h===!0&&x.set("exe-teacher","1");for(let m of["q","nav","exe-presentation"])u?.searchParams.has(m)&&x.set(m,u.searchParams.get(m));let A="data:text/html;charset=utf-8,"+encodeURIComponent(String.raw(je||(je=xe([`<!doctype html><body hidden><script>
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
    <\/script>`])),a)).replaceAll("'","%27")+"?"+x+(u?.hash??"");try{if(e.src.startsWith("data:"))return e.contentWindow.location.replace(A)}catch{}e.src=A}var Se=String.raw`(() => {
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
})();`;function J(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var Ie={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",bmp:"image/bmp",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",eot:"application/vnd.ms-fontobject",css:"text/css",json:"application/json",js:"text/javascript",mjs:"text/javascript",html:"text/html",htm:"text/html",glb:"model/gltf-binary",stl:"model/stl",mp3:"audio/mpeg",mp4:"video/mp4",m4v:"video/mp4",m4a:"audio/mp4",webm:"video/webm",ogg:"audio/ogg",oga:"audio/ogg",ogv:"video/ogg",wav:"audio/wav",vtt:"text/vtt"};function q(e){return/\.x?html?$/i.test(e)}function N(e){return e==null?null:typeof e=="string"?e:new TextDecoder().decode(e)}var mt="exe-external-media-child.min.js",ce="libs/"+mt;function Re(e,t,n=i=>i){let i={[ce]:t};for(let[r,c]of Object.entries(e)){if(r===ce)continue;if(!q(r)){i[r]=c;continue}let h=`<script src="${"../".repeat(r.split("/").length-1)}${ce}"><\/script>`,s=n(N(c)),f=/^idevices\/[\w-]+\/[\w.-]+\.html$/i.test(r)&&!/<(?:!doctype\s+html|html|head|body)\b/i.test(s);i[r]=f||s.includes(h)?s:s.replace(/<head(?:\s[^>]*)?>|$/i,l=>l?l+h:h)}return i}var Be=new WeakMap;function Fe(e){let t=new Map;for(let n of Object.keys(e)){let i=n.toLowerCase();t.has(i)||t.set(i,n)}Be.set(e,t)}var dt={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};function X(e){return e.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|quot|apos|lt|gt));/gi,(t,n,i,r)=>{if(r)return dt[r.toLowerCase()];let c=n?Number(n):parseInt(i,16);return c<=1114111?String.fromCodePoint(c):t})}function R(e,t,n="index.html"){if(!(typeof t!="string"||/^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t)))try{let i=new URL(t,"https://preview.invalid/"+n);if(i.origin!=="https://preview.invalid")return;let r=decodeURIComponent(i.pathname.slice(1));if(!Object.hasOwn(e,r)){let c=Be.get(e);if(!c)return;let u=r.toLowerCase();r=c.get(u)??c.get(u.replace(/\/?$/,"/")+"index.html")}if(r&&Object.hasOwn(e,r))return{path:r,url:i,content:e[r]}}catch{}}function We(e,t=!1){let n=new Map,i=[];for(let r of Object.keys(e))!/^(?:content\/resources|theme)\//.test(r)&&!(t&&r.startsWith("idevices/"))||Y(r).startsWith("image/")&&(P(e[r],r,n),i.push([r,n.get(e[r]).index]));return{assets:n,images:i}}function Ne(e,t,n,i,r){let c=N(e[n]);if(!c)return;let u=new Map(t.assets),h=qe(c,e,u,n,i);return{html:yt(h,e,n,r),assets:u}}function wt(e,t){let n="libs/exe_math/tex-mml-svg.js",i={};for(let[c,u]of Object.entries(e))c.startsWith("libs/exe_math/")&&c.endsWith(".js")&&(i[c]=P(u,c,t));if(!i[n])throw new Error("The package does not include MathJax");return`<script>{
        const files = ${JSON.stringify(i).replaceAll("<","\\u003c")};
        const loader = (window.MathJax ??= {}).loader ??= {};
        loader.paths = { ...loader.paths, mathjax: 'https://preview.invalid/libs/exe_math', fonts: '[mathjax]/fonts' };
        (loader.pathFilters ??= []).push([ref => {
            const name = ref.name.replace('https://preview.invalid/', '');
            if (Object.hasOwn(files, name)) ref.name = files[name];
            return true;
        }, 40]);
    }<\/script><script src="${i[n]}"><\/script>`}function qe(e,t,n,i="index.html",r="/",c=!1){let u=s=>R(t,s,i)?.content,h=s=>R(t,X(s),i);return c||(e=e.replace(/(<iframe\b[^>]*?\ssrc=)("[^"]+"|'[^']+')/gi,(s,f,l)=>{let o=l[0],a=h(l.slice(1,-1))?.path;if(!a||!q(a))return s;if(!n.has(a)){let p=a.slice(0,a.lastIndexOf("/")+1),g=(v=a)=>{if(typeof v!="string"||!v.startsWith(p)||!q(v)||!Object.hasOwn(t,v))return;let x=new Map;return{html:qe(N(t[v]),t,x,v,r,!0),page:v,blobs:Array.from(x.values(),m=>m.blob)}};n.set(a,{index:n.size,child:g})}return f+o+"exe-preview-asset:"+n.get(a).index+o})),e=e.replace(/(\s(?:href|src|data|data-model-src|data-magnifysrc)=)("[^"]+"|'[^']+')/gi,(s,f,l)=>{if(!/^["'](?:\.\.?\/)*content\/resources\//i.test(l))return s;let o=l[0],a=X(l.slice(1,-1)),p=Y(a),g=!/^\shref/i.test(f);if(!/^(image|audio|video)\//.test(p)&&!(g&&/^(text\/html|model\/)/.test(p)))return s;let v=R(t,a,i);if(!v?.content)return s;let x=/^(audio|video)\//.test(p)?Pe(v.path):"";return f+o+P(v.content,a,n)+x+o}),e=e.replace(/&quot;((?:\.\.?\/)*content\/resources\/(?!&quot;)[^"<>]+?)(?=&quot;|["<>]|$)/gi,(s,f)=>{let l=h(f);return l?.content?"&quot;"+P(l.content,l.path,n):s}),e=e.replace(/(data-idevice-path="((?:\.\.?\/)*idevices\/[\w-]+\/)"[^>]*?data-idevice-template=")([\w.-]+\.html)"/gi,(s,f,l,o)=>{let a=N(u(l+o));return a?f+J(a)+'"':s}),r&&(e=e.replace(/data-idevice-path="(?:\.\.?\/)*idevices\/([\w-]+)\/"/gi,(s,f)=>'data-idevice-path="'+r+"files/perm/idevices/base/"+f+'/export/"')),e=e.replace(/<style\b[^>]*>[\s\S]*?<\/style>|\sstyle\s*=\s*(["']).*?\1/gis,(s,f)=>$e(s,i,t,n,f==='"'?"'":'"',f?X:void 0)),e=e.replace(/<link\s+(?=[^>]*rel=["']stylesheet["'])[^>]*?\bhref=("[^"]+"|'[^']+')[^>]*>/gi,(s,f)=>{let l=f.slice(1,-1),o=h(l),a=N(o?.content);if(a){let g=$e(a,o.path,t,n).replace(/<\/style/gi,"<\\/style");return`<style>/* ${l.replace(/\*\//g,"* /")} */
${g}</style>`}return s}),e=e.replace(/<script\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[^<]*<\/script>/gi,(s,f)=>{let l=X(f.slice(1,-1));if(/^(?:\.\.?\/)*libs\/exe_math\/tex-mml-svg\.js$/i.test(l))return r?'<script src="'+r+'app/common/exe_math/tex-mml-svg.js"><\/script>':wt(t,n);if(l.endsWith("libs/exe_elpx_download/exe_elpx_download.js"))return"<script>window.downloadElpx = () => parent.postMessage({type:'exe-download-elpx'},'*');<\/script>";let o=N(u(l));if(o){r&&/^(?:\.\.?\/)*libs\/common\.js$/i.test(l)&&(o="window.MATHJAX_BASE_PATH="+JSON.stringify(r+"app/common/exe_math")+`;
`+o);let a=l.slice(0,l.lastIndexOf("/")+1),p=(A,m,y,z)=>{let b=u(a+y);return b?m+P(b,y,n)+z:A},g=/\stype=["']module["']/i.test(s);if(g&&(o=o.replace(/(\b(?:from|import)\s*(?:\(\s*)?["'])\.\/([\w.-]+\.m?js)(["'])/g,p)),/^(?:\.\.?\/)*idevices\/([\w-]+)\/\1\.js$/i.test(l)){let A=/(`|\bsrc=["'])\$\{(?:path|(?:[$\w]+\.)?idevicePath)\}([\w.-]+\.(?:png|svg|jpe?g|gif|webp))(["'`])/g;o=o.replace(A,p)}let v=o.replace(/<\/script/gi,"<\\/script"),x=l.replace(/\*\//g,"* /");return`<script${g?' type="module"':""}>/* ${x} */
${v}<\/script>`}return s}),e=e.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,s=>s.replace(/(\b(?:fetch|import)\s*\(\s*)("[^"\\]+"|'[^'\\]+')(?=\s*[,)])/g,(f,l,o)=>{let a=o[0],p=o.slice(1,-1),g=u(p);return g?l+a+P(g,p,n)+a:f})),e.replace(/<(img|video|audio|source|track)\b[^>]*>/gi,(s,f)=>s.replace(/(\s(?:src|poster)=)("[^"]+"|'[^']+')/gi,(l,o,a)=>{let p=a[0],g=h(a.slice(1,-1)),v=g?.content;if(!(v instanceof ArrayBuffer||v instanceof Uint8Array||v instanceof Blob))return l;let x=/^\ssrc/i.test(o)&&!/^img$/i.test(f)?Pe(g.path):"";return o+p+P(v,g.path,n)+x+p}))}function Pe(e){return"#/"+encodeURIComponent(e.split("/").pop()).replaceAll("'","%27")}function $e(e,t,n,i,r='"',c=u=>u){return e.replace(/url\(\s*(?:(?=(["']|&quot;|&#39;)(?!\1)(.+?)\1)\1\2\1|([^"')]+?))\s*\)/gi,(u,h,s,f)=>{let l=R(n,c(s??f),t);return l?.content?`url(${r}${P(l.content,l.path,i)}${r})`:u})}function P(e,t,n){if(!n.has(e)){let i=Y(t),r=e instanceof Blob?e:new Blob([e],{type:i});i.startsWith("image/")&&r.type!==i&&(r=r.slice(0,r.size,i)),n.set(e,{index:n.size,blob:r})}return"exe-preview-asset:"+n.get(e).index}function Y(e){let t=e.split(/[?#]/)[0].split(".").pop().toLowerCase();return Object.hasOwn(Ie,t)?Ie[t]:"application/octet-stream"}function yt(e,t,n,i){if(!/\.pdf/i.test(e))return e;let r=(c,u)=>{let h=X(u.slice(1,-1));if(!/\.pdf(?:[?#]|$)/i.test(h))return c;let s=R(t,h,n);if(!s?.content)return c;let f=s.path.split("/").pop();return`<p class="exe-preview-pdf-link"><a href="${J(h)}">${J(i)}: ${J(f)}</a></p>`};return e.replace(/<object\b[^>]*?\sdata=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/object>/gi,r).replace(/<embed\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>/gi,r).replace(/<iframe\b[^>]*?\ssrc=("[^"]+"|'[^']+')[^>]*>[\s\S]*?<\/iframe>/gi,r)}var xt=Object.freeze({maxEntries:5e3,maxUncompressedBytes:500*1024*1024,maxCompressedBytes:250*1024*1024}),D=class extends Error{constructor(t,n,i,r){super(t,r),this.name="ZipReadError",this.code=t,this.key=n,this.params=i}};function bt(e){if(e.includes("\0"))return null;let t=[];for(let n of e.split(/[\\/]/))if(!(!n||n==="."))if(n===".."){if(!t.pop())return null}else t.push(n);return t.join("/")||null}function zt(e){return e.byteLength>=4&&new DataView(e).getUint32(0,!0)===67324752}async function $t(e,t=xt){if(e.byteLength>t.maxCompressedBytes)throw new D("PACKAGE_TOO_LARGE","error.packageTooLarge",{size:e.byteLength,max:t.maxCompressedBytes});if(!zt(e))throw new D("NOT_A_ZIP","error.notZip");await new Promise(s=>setTimeout(s,0));let n=new Map,i=new Map,r=t.maxUncompressedBytes;function c(s){if(s>r)throw new D("PACKAGE_TOO_LARGE","error.decompressedTooLarge",{size:s,max:r})}let u=0,h=0;try{let s=Te(new Uint8Array(e),{filter({name:f,size:l,originalSize:o,compression:a}){if(f.endsWith("/"))return!1;if(n.size>=t.maxEntries)throw new D("TOO_MANY_ENTRIES","error.tooManyEntries",{max:t.maxEntries});let p=bt(f);if(!p||p==="__proto__"||n.has(p))throw new D("UNSAFE_ENTRY","error.unsafeEntry",{name:f});return n.set(p,f),u+=a?o:l,c(u),!0}});for(let[f,l]of n){let o=s[l];h+=o.byteLength,c(h);let a=Y(f);/^(audio|video)\//.test(a)?(i.set(f,new Blob([o],{type:a})),o.buffer!==e&&o.byteLength===o.buffer.byteLength&&o.buffer.transfer?.(0)):i.set(f,o)}}catch(s){throw s instanceof D?s:new D("CORRUPT","error.zipDecode",void 0,{cause:s})}return{entries:i,totalUncompressedBytes:h}}var At=e=>`<script>
document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    let href = link?.getAttribute('href');
    if (!href || /^(#|data:|javascript:)/i.test(href)) return;
    if (event.defaultPrevented && !(href = (${De})(event, link, href))) return;
    // The sandbox opens no window. The reader opens a packaged file that a link wants in a new one,
    // unless the browser is to download it, which the sandbox allows.
    if (/^blob:/i.test(href) && (link.hasAttribute('download') || !/^_blank$/i.test(link.target))) return;
    if (!${e} && /^(?:https?:|\\/\\/)/i.test(href)) return event.stopPropagation();
    event.preventDefault();
    window.__exeNavigate(href);
});
<\/script>`;function He(e,t){let n=/\.pdf$/i.test(t),i=n?"application/pdf":"application/octet-stream",r=URL.createObjectURL(new Blob([e],{type:i}));if(setTimeout(()=>URL.revokeObjectURL(r),6e4),n)window.open(r,"_blank","noopener,noreferrer");else{let c=document.createElement("a");c.href=r,c.download=t,c.click()}}function Rt(e,t,{child:n,root:i="",teacher:r=!1,retryLabel:c,initial:u,onNavigate:h,onMissing:s,onDownload:f,openExternal:l=!0,storage:o={}}){let a=Re(Object.fromEntries(t.entries),n,window.exeExternalMediaHost.deferProviderFrames);i===""&&Fe(a);let p=We(a,i===""),g,v=!1;function x({path:b,search:w="",hash:E=""}){if(v)return;if(typeof b!="string"||!Object.hasOwn(a,b)||!q(b))throw new Error("Missing course page");let S=Ne(a,p,b,i,"PDF");if(!S)throw new Error("Empty course page");let T=new URL("https://preview.invalid/");T.search=w,T.hash=E,g=b,le(e,S.html+At(!!l),S.assets,{page:g,images:p.images,teacher:r,retryLabel:c,url:T,storage:o,onLink:y})}function A(){return e.ownerDocument.activeElement===e&&navigator.userActivation?.isActive}function m({source:b,origin:w,data:E}){!b||b!==e.contentWindow||w!=="null"||E?.type!=="exe-download-elpx"||!A()||(f?f():t.bytes?He(t.bytes,t.filename):s?.())}function y(b){let w=R(a,b,g);if(w&&q(w.path)){let E={path:w.path,search:w.url.search,hash:w.url.hash};h?h(E):x(E)}else A()&&(w&&t.entries.has(w.path)?He(w.content,w.path.split("/").pop()||"download"):/^(mailto:|tel:)/i.test(b)||l&&/^(https?:\/\/|\/\/)/i.test(b)?ke(window,b,location.href):s?.())}function z(){v=!0,window.removeEventListener("message",m),se(e)}window.addEventListener("message",m);try{return x(u??{path:t.indexEntry}),z.navigate=x,z}catch(b){throw z(),b}}export{xt as DEFAULT_LIMITS,Ce as PREVIEW_SANDBOX,D as ZipReadError,zt as looksLikeZip,bt as normalizeEntryPath,$t as readPackage,Rt as renderPackage};
