import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const watchdog = setTimeout(() => { console.error('Browser timeout'); process.exit(1); }, 100000);
const engine = process.argv[2];
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : {}
);
const server = createServer(async (req, res) => {
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html');
    return res.end('<iframe id="course" style="width:800px;height:600px"></iframe>');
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
      await import('/exe-external-media-host.min.js');
      const { renderPackage, PREVIEW_SANDBOX } = await import('/package-reader.min.js');
      const frame = document.querySelector('#course');
      frame.setAttribute('sandbox', PREVIEW_SANDBOX);
      window.exeExternalMediaHost.attach(frame, { inline: true, policy: { strict: true } });
      const child = await (await fetch('/exe-external-media-child.min.js')).text();
      const bytes = s => new TextEncoder().encode(s);
      const entries = new Map([
        ['index.html', bytes('<html><head></head><body><h1>Course</h1><iframe width="480" height="270" src="' + src + '"></iframe></body></html>')],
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
        const open = window.open.bind(window);
        window.open = (url, ...args) => {
          window.pdfResult = fetch(url).then(async r => [r.headers.get('content-type'), (await r.text()).length]);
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
    await page.close();
  }
} finally {
  server.closeAllConnections();
  server.close();
  await browser.close();
  clearTimeout(watchdog);
}
