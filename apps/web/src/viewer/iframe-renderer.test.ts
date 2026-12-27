import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createScormRuntime } from '../scorm/runtime-bridge';
import { renderElpx } from './iframe-renderer';

const mounted = vi.hoisted(() => ({
  input: {} as Record<string, unknown>, bridge: '', beginPage: () => (_data: unknown) => {},
}));
vi.mock('../../vendor/reader/mount.js', () => ({
  mount: (frame: HTMLIFrameElement, input: Record<string, unknown>, bridge: string, beginPage: typeof mounted.beginPage) => {
    Object.assign(mounted, { input, bridge, beginPage });
    return () => frame.remove();
  },
}));

const child = readFileSync('vendor/reader/exe-external-media-child.min.js', 'utf8');

async function render() {
  const runtime = createScormRuntime();
  const container = document.body.appendChild(document.createElement('div'));
  const bytes = new Blob(['zip']);
  const rendered = await renderElpx({
    container,
    loaded: { sessionId: 's', indexPath: 'index.html', totalSize: 0, bytes, entries: new Map() } as never,
    scorm12: runtime.scorm12,
    scorm2004: runtime.scorm2004,
  });
  // Model the reader's private storage channel across page loads.
  let state = '';
  let active: (data: unknown) => void;
  const page = () => {
    const handler = mounted.beginPage();
    const receive = (message: unknown) => handler(message);
    active = receive;
    const win: Record<string, any> = {
      name: '',
      __exeStorage: { state, save: (snapshot: string) => { state = snapshot; } },
      origin: 'null',
      addEventListener() {},
      document: { readyState: 'loading', addEventListener() {} },
      __exePostMessage(data: unknown) {
        if (active === receive) receive(structuredClone(data));
      },
    };
    for (const name of ['localStorage', 'sessionStorage']) {
      Object.defineProperty(win, name, { configurable: true, get() { throw new Error('sandboxed'); } });
    }
    new Function('window', 'parent', child + '\n;' + mounted.bridge)(win, win.parent);
    return win;
  };
  return { runtime, page, bytes, destroy: rendered.destroy };
}

afterEach(() => document.body.replaceChildren());

describe('SCORM state from one page of the course to the next', () => {
  it('keeps what earlier pages saved, in the course and in the submission', async () => {
    const { runtime, page } = await render();
    const first = page();
    first.API.LMSInitialize('');
    first.API.LMSSetValue('cmi.suspend_data', 'page1=done');
    first.API_1484_11.Initialize('');
    first.API_1484_11.SetValue('cmi.location', 'one');
    expect(first.name).toBe('');

    const second = page();
    second.API.LMSInitialize('');
    second.API_1484_11.Initialize('');
    const seen = second.API.LMSGetValue('cmi.suspend_data');
    expect(seen).toBe('page1=done');
    expect(second.API_1484_11.GetValue('cmi.location')).toBe('one');
    second.API.LMSSetValue('cmi.suspend_data', seen + ';page2=done');
    expect(runtime.scorm12.state.data['cmi.suspend_data']).toBe('page1=done;page2=done');
  });

  it.each(['{', '[]', '{"cmi.suspend_data":false}'])('recovers from an invalid snapshot %s', async saved => {
    const { page } = await render();
    page().sessionStorage.setItem('exe-scorm:API', saved);
    const fresh = page();
    expect(fresh.API.LMSInitialize('')).toBe('true');
    expect(fresh.API.LMSGetValue('cmi.suspend_data')).toBe('');
    expect(fresh.API_1484_11.Initialize('')).toBe('true');
  });

  it('carries the score across pages and stops forwarding changes on close', async () => {
    const { runtime, page, destroy } = await render();
    const first = page().API_1484_11;
    first.Initialize('');
    first.SetValue('cmi.score.scaled', '0.8');
    first.Commit('');
    const next = page().API_1484_11;
    next.Initialize('');
    expect(next.GetValue('cmi.score.scaled')).toBe('0.8');
    expect(runtime.computeScore(10).pointsEarned).toBe(8);

    await destroy();
    next.SetValue('cmi.score.scaled', '0.5');
    expect(runtime.computeScore(10).pointsEarned).toBe(8);
  });

  it('starts the next page after Terminate without reopening the old session', async () => {
    const { runtime, page } = await render();
    const first = page();
    const api = first.API_1484_11;
    api.Initialize('');
    api.SetValue('cmi.score.scaled', '0.3');
    api.Commit('');
    api.Terminate('');
    expect(api.Initialize('')).toBe('false');
    expect(runtime.computeScore(10).pointsEarned).toBe(3);
    const second = page();
    const next = second.API_1484_11;
    expect(next.Initialize('')).toBe('true');
    expect(next.GetValue('cmi.score.scaled')).toBe('0.3');
    next.SetValue('cmi.score.scaled', '0.8');
    first.__exePostMessage({ method: 'SetValue', args: ['cmi.score.scaled', '0.1'] });
    second.__exePostMessage({ method: 'SetValue', args: ['invalid', '0'] });
    second.__exePostMessage({ method: 'SetValue', args: ['cmi.score.scaled', 0] });
    next.Commit('');
    next.Terminate('');
    expect(runtime.computeScore(10).pointsEarned).toBe(8);
    expect(runtime.scorm2004.state.finished).toBe(true);
    expect(runtime.scorm2004.state.data).not.toHaveProperty('invalid');
  });

  it('gives a newly opened course its own attempt', async () => {
    const first = await render();
    const api = first.page().API;
    api.LMSInitialize('');
    api.LMSSetValue('cmi.suspend_data', 'page=2');
    const second = await render();
    const other = second.page().API;
    other.LMSInitialize('');
    expect(other.LMSGetValue('cmi.suspend_data')).toBe('');
    expect(first.runtime.scorm12.state.data['cmi.suspend_data']).toBe('page=2');
  });

  it('gives the reader the original package to download', async () => {
    const { bytes } = await render();
    expect(mounted.input.bytes).toBe(bytes);
  });
});
