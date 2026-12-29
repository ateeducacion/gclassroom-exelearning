import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const watchdog = setTimeout(() => { console.error('Browser timeout'); process.exit(1); }, 100000);
const engine = process.argv[2];
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : {}
);
// The reader and the players run under the policy of the page that holds them in the application.
const policy = (await readFile(new URL('../../index.html', import.meta.url), 'utf8'))
  .match(/<meta http-equiv="Content-Security-Policy"[^>]*>/)[0];
const server = createServer(async (req, res) => {
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html');
    return res.end(policy + '<iframe id="course" style="width:800px;height:600px"></iframe>');
  }
  if (!/^\/[a-z-]+\.min\.js$/.test(req.url)) return res.writeHead(404).end();
  res.setHeader('Content-Type', 'text/javascript');
  res.end(await readFile(new URL('.' + req.url, import.meta.url)));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
try {
  for (const [provider, url] of Object.entries({
    youtube: 'https://www.youtube.com/embed/M7lc1UVf-VE',
    vimeo: 'https://player.vimeo.com/video/76979871',
    pdf: 'document.pdf'
  })) {
    console.log(engine, provider, 'starting');
    const page = await browser.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror', e => console.log(e.message));
    await page.goto('http://127.0.0.1:' + server.address().port);
    await page.evaluate(async src => {
      window.refused = [];
      document.addEventListener('securitypolicyviolation', e => window.refused.push(e.violatedDirective + ' ' + e.blockedURI));
      await import('/exe-external-media-host.min.js');
      const { renderPackage, PREVIEW_SANDBOX } = await import('/package-reader.min.js');
      const frame = document.querySelector('#course');
      frame.setAttribute('sandbox', PREVIEW_SANDBOX);
      window.exeExternalMediaHost.attach(frame, { inline: true, policy: { strict: true } });
      const child = await (await fetch('/exe-external-media-child.min.js')).text();
      const bytes = s => new TextEncoder().encode(s);
      const entries = new Map([
        // The policy also applies inside the course, which keeps its own list of what it refuses there.
        ['index.html', bytes('<html><head><script>window.refused = [];'
          + 'document.addEventListener("securitypolicyviolation", e => window.refused.push(e.violatedDirective + " " + e.blockedURI))</script>'
          + '<style>@font-face { font-family: own; src: url(font.woff2) } h1 { font-family: own }</style></head>'
          + '<body><h1>Course</h1><iframe width="480" height="270" src="' + src + '"></iframe>'
          + '<audio src="clip.mp3" preload="auto"></audio><video src="clip.mp4" preload="auto"></video></body></html>')],
        ['font.woff2', bytes('font')], ['clip.mp3', bytes('audio')], ['clip.mp4', bytes('video')],
        ['document.pdf', bytes("%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 300] /Resources << >> /Contents 4 0 R >>\nendobj\n4 0 obj\n<< /Length 26 >>\nstream\n0 0 1 rg 0 0 300 300 re f\nendstream\nendobj\nxref\n0 5\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000219 00000 n \ntrailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n294\n%%EOF\n")]
      ]);
      renderPackage(frame, {entries, indexEntry:'index.html'}, {child, root:''});
    }, url);
    const course = page.frameLocator('#course');
    assert.equal(await course.locator('h1').evaluate(() => window.origin), 'null');
    assert.equal(await page.locator('#course').evaluate(f => f.contentDocument), null);
    if (provider === 'pdf') {
      await course.locator('.exe-preview-pdf-link a').waitFor();
      await page.evaluate(() => {
        // Read from the Blob behind the address: the page's policy keeps fetch() off blob: addresses.
        const blobs = new Map();
        const create = URL.createObjectURL.bind(URL);
        URL.createObjectURL = blob => {
          const url = create(blob);
          blobs.set(url, blob);
          return url;
        };
        const open = window.open.bind(window);
        window.open = (url, ...args) => {
          const blob = blobs.get(url);
          window.pdfResult = blob.text().then(text => [blob.type, text.length]);
          return open(url, ...args);
        };
      });
      await course.locator('.exe-preview-pdf-link a').click();
      await page.waitForFunction(() => !!window.pdfResult);
      assert.deepEqual(await page.evaluate(() => window.pdfResult), ['application/pdf', 457]);
      console.log(engine, 'PDF link opens valid PDF bytes, no inline renderer');
    } else {
      await course.getByRole('button').first().click();
      const player = page.locator('iframe[src*="' + (provider === 'youtube' ? 'youtube-nocookie.com/embed/' : 'player.vimeo.com/video/') + '"]');
      await player.first().waitFor({state:'attached'});
      console.log(engine, provider, 'host iframe mounted');
      const remote = player.first().contentFrame();
      const video = remote.locator('video').first();
      await remote.locator('button.ytp-large-play-button,button[aria-label^="Play"],button[title="Play"]').first()
        .click({timeout:5000}).catch(() => {});
      const samples = [];
      for (let n = 0; n < 8; n++) {
        const time = await video.evaluate(v => v.currentTime, undefined, {timeout:1500}).catch(() => null);
        if (time !== null) samples.push(time);
        if (samples.at(-1) > samples[0] + 0.25) break;
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      const playing = samples.at(-1) > samples[0] + 0.25;
      console.log(engine, provider, 'real playback:', playing, samples);
      if (!playing) {
        const detail = await remote.locator('body').evaluate(body => {
          const v = body.querySelector('video');
          return [body.innerText.slice(0, 200), v?.error?.message, v?.readyState];
        }, undefined, {timeout:2000}).catch(() => 'No provider document');
        console.warn('::warning::' + provider + ' playback unverified ' + JSON.stringify(detail));
      }
    }
    assert.deepEqual(await page.evaluate(() => window.refused), []);
    // The package's own audio, video and font hold no real media, so each load ends in an error
    // whether or not the policy admits it. Once all three have ended, none may have been refused.
    assert.deepEqual(await course.locator('h1').evaluate(async () => {
      await Promise.all([
        ...Array.from(document.querySelectorAll('audio, video'), media =>
          media.error || new Promise(done => media.addEventListener('error', done))),
        document.fonts.load('1em own').catch(() => {})
      ]);
      return window.refused;
    }), []);
    await page.close();
  }
} finally {
  server.closeAllConnections();
  server.close();
  await browser.close();
  clearTimeout(watchdog);
}
