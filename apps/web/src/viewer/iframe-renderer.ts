import type { Scorm12Api } from '../scorm/scorm12';
import type { Scorm2004Api } from '../scorm/scorm2004';
import { mount } from '../../vendor/reader/mount.js';
import type { LoadedElpx } from './elpx-loader';

export interface RenderElpxOptions {
  /** Root element where the iframe will be inserted. */
  container: HTMLElement;
  /** Loaded package; must have a sessionId. */
  loaded: LoadedElpx;
  /** SCORM 1.2 adapter to expose to the iframe (or null for read-only preview). */
  scorm12?: Scorm12Api | null;
  /** SCORM 2004 adapter to expose to the iframe (or null). */
  scorm2004?: Scorm2004Api | null;
  /** Optional id to set on the iframe (defaults to elpx-frame-{sessionId}). */
  iframeId?: string;
  /** Title for the iframe (a11y). */
  title?: string;
}

export interface RenderedElpx {
  iframe: HTMLIFrameElement;
  sessionId: string;
  destroy: () => Promise<void>;
}

declare const __SCORM_CHILD__: [string, string];

const active = new WeakMap<HTMLElement, () => void>();

// Run the same synchronous adapters locally. Only successful mutations cross the frame.
function childApi(name: string, factory: string, methods: string[], initial: Record<string, string>) {
  return `(() => {
    const api = (${factory})({ initial: ${JSON.stringify(initial)} });
    for (const method of ${JSON.stringify(methods)}) {
      const call = api[method].bind(api);
      api[method] = (...args) => {
        const result = call(...args);
        if (result === 'true') parent.postMessage({ type: 'exe-scorm', method, args }, '*');
        return result;
      };
    }
    window.${name} = api;
  })();`;
}

export async function renderElpx(options: RenderElpxOptions): Promise<RenderedElpx> {
  const { container, loaded, scorm12, scorm2004 } = options;
  active.get(container)?.();
  const iframe = document.createElement('iframe');
  iframe.id = options.iframeId ?? `elpx-frame-${loaded.sessionId}`;
  iframe.className = 'preview-frame';
  iframe.title = options.title ?? 'eXeLearning activity';
  container.replaceChildren(iframe);

  function receive(event: MessageEvent) {
    if (!iframe.isConnected || event.source !== iframe.contentWindow || event.origin !== 'null') return;
    const { type, method, args } = event.data ?? {};
    if (type !== 'exe-scorm' || !Array.isArray(args) || args.length > 2 ||
        !args.every(value => typeof value === 'string')) return;
    const [key, value] = args;
    if (typeof key !== 'string') return;
    if (args.length === 2 && typeof value === 'string' && key.startsWith('cmi.')) {
      if (method === 'LMSSetValue') scorm12?.LMSSetValue(key, value);
      if (method === 'SetValue') scorm2004?.SetValue(key, value);
    } else if (args.length === 1 && key === '') {
      switch (method) {
        case 'LMSInitialize': scorm12?.LMSInitialize(''); break;
        case 'LMSCommit': scorm12?.LMSCommit(''); break;
        case 'LMSFinish': scorm12?.LMSFinish(''); break;
        case 'Initialize': scorm2004?.Initialize(''); break;
        case 'Commit': scorm2004?.Commit(''); break;
        case 'Terminate': scorm2004?.Terminate(''); break;
      }
    }
  }

  const bridge = [
    scorm12 && childApi('API', __SCORM_CHILD__[0], ['LMSInitialize', 'LMSSetValue', 'LMSCommit', 'LMSFinish'], scorm12.state.data),
    scorm2004 && childApi('API_1484_11', __SCORM_CHILD__[1], ['Initialize', 'SetValue', 'Commit', 'Terminate'], scorm2004.state.data),
  ].join('\n');
  const dispose = mount(iframe, {
    entries: loaded.entries.files,
    indexEntry: loaded.indexPath,
    filename: iframe.title,
  }, bridge);
  if (bridge.trim()) window.addEventListener('message', receive);
  function cleanup() {
    if (active.get(container) !== cleanup) return;
    active.delete(container);
    window.removeEventListener('message', receive);
    dispose();
  }
  active.set(container, cleanup);
  return { iframe, sessionId: loaded.sessionId, destroy: async () => cleanup() };
}
