import { describe, it, expect } from 'vitest';
import { zipSync, strToU8 } from 'fflate';
import { findIndexHtml, loadElpx } from './elpx-loader';

function fixture(files: Record<string, string>): Blob {
  const entries: Record<string, Uint8Array> = {};
  for (const [path, content] of Object.entries(files)) entries[path] = strToU8(content);
  return new Blob([zipSync(entries, { level: 0 })]);
}

describe('loadElpx', () => {
  it('returns indexPath, sessionId, entries', async () => {
    const bytes = fixture({
      'index.html': '<html></html>',
      'theme/style.css': 'body{}',
      'clip.mp4': 'movie',
    });
    const loaded = await loadElpx(bytes, { sessionId: 'fixed' });
    expect(loaded.sessionId).toBe('fixed');
    expect(loaded.indexPath).toBe('index.html');
    expect([...loaded.entries.keys()]).toEqual(['index.html', 'theme/style.css', 'clip.mp4']);
    expect(await (loaded.entries.get('clip.mp4') as Blob).text()).toBe('movie');
    expect(loaded.bytes).toBe(bytes);
    expect(loaded.totalSize).toBe(24);
  });

  it('mints a session id when not provided', async () => {
    const bytes = fixture({ 'index.html': '<html></html>' });
    const a = await loadElpx(bytes);
    const b = await loadElpx(bytes);
    expect(a.sessionId).not.toBe(b.sessionId);
  });

  it('throws when index.html is missing', async () => {
    await expect(loadElpx(fixture({ 'about.html': 'x' }))).rejects.toThrowError(/index\.html/);
  });

  it('explains what is wrong with a file that is not a package', async () => {
    await expect(loadElpx(new Blob(['text']))).rejects.toThrowError(/not a valid \.elpx/);
    const archive = fixture({ 'index.html': 'x' });
    await expect(loadElpx(archive.slice(0, archive.size - 1))).rejects.toThrowError(/damaged/);
    await expect(loadElpx(fixture({ '../index.html': 'x' }))).rejects.toThrowError(/invalid name/);
  });
});

describe('findIndexHtml', () => {
  const find = (...paths: string[]) => findIndexHtml(new Map(paths.map(path => [path, new Uint8Array()])));

  it('prefers root index.html, then the shallowest nested one', () => {
    expect(find('inner/index.html', 'index.html')).toBe('index.html');
    expect(find('site/foo/bar/index.html', 'site/index.html')).toBe('site/index.html');
    expect(find('about.html')).toBeNull();
  });
});
