import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const page = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html');
const host = readFileSync('vendor/reader/exe-external-media-host.min.js', 'utf8');

/** The sources one directive of the page's Content-Security-Policy admits. */
function sources(directive: string): string[] {
  const policy = page.querySelector('meta[http-equiv="Content-Security-Policy"]')?.getAttribute('content') ?? '';
  const [, ...values] = policy.split(';').map(part => part.trim().split(/\s+/)).find(([name]) => name === directive) ?? [];
  return values;
}

// The host bundle mounts a provider's player on this page, outside the course frame. These are the
// addresses it builds: `https://<host>/embed/…`, `/video/…` or `/player/…`.
const players = [...new Set(Array.from(
  host.matchAll(/https:\/\/([a-z0-9.-]+)\/(?:embed|video|player)\//g),
  ([, name]) => `https://${name}`,
))].sort();

describe('frames the page policy admits', () => {
  it('reads every player of the vendored host bundle', () => {
    expect(players).toEqual([
      'https://geo.dailymotion.com',
      'https://mediateca.educa.madrid.org',
      'https://player.vimeo.com',
      'https://www.dailymotion.com',
      'https://www.youtube-nocookie.com',
    ]);
  });

  it.each(players)('lets the host mount the player of %s', origin => {
    expect(sources('frame-src')).toContain(origin);
  });

  it('lets the reader open the course, which it loads from a data: address', () => {
    expect(sources('frame-src')).toContain('data:');
  });
});

// A document loaded from a data: address inherits this policy, so it also decides what the course
// may load. The reader hands the package's files to the course as blob: addresses.
describe('package files the page policy admits inside the course', () => {
  it('lets the course play its own audio and video, and none from another site', () => {
    expect(sources('media-src')).toEqual(["'self'", 'blob:']);
  });

  it('lets the course use its own fonts, and none from another site', () => {
    expect(sources('font-src')).toEqual(["'self'", 'blob:', 'data:']);
  });

  // The reader inlines most scripts. The formula library and module imports stay separate files,
  // and the export scripts evaluate a callback after loading one.
  it('lets the course run its own scripts, and none from another site', () => {
    expect(sources('script-src')).toEqual([
      "'self'", "'unsafe-inline'", "'unsafe-eval'", 'blob:',
      'https://accounts.google.com', 'https://apis.google.com',
    ]);
  });

  it('lets the course read its own files', () => {
    expect(sources('connect-src')).toContain('blob:');
  });
});

// The publish page lists the classes and creates the assignment from the browser.
describe('APIs the page policy lets the app call', () => {
  it('lets the publish page reach the Classroom API', () => {
    expect(sources('connect-src')).toContain('https://classroom.googleapis.com');
  });
});
