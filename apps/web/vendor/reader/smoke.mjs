import { renderPackage, PREVIEW_SANDBOX } from './package-reader.min.js';
import assert from 'node:assert/strict';
globalThis.window={exeExternalMediaHost:{deferProviderFrames:s=>s},addEventListener(){},removeEventListener(){},setTimeout,clearTimeout};
const frame={ownerDocument:{defaultView:window},getAttribute:()=>PREVIEW_SANDBOX,setAttribute(){},removeAttribute(){}}
const entries=new Map(['index.html','html/p2.html'].map(path=>[path,new TextEncoder().encode('<html><head></head><body>'+path+'</body></html>')]))
const destroy=renderPackage(frame,{entries,indexEntry:'index.html'},{root:'',child:'window.demo=true'})
assert(!PREVIEW_SANDBOX.includes('allow-same-origin'))
assert(frame.src.startsWith('data:text/html'))
destroy.navigate({path:'html/p2.html'})
destroy()
console.log('Opaque reader navigation and cleanup passed');
