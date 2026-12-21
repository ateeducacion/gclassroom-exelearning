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
        ['document.pdf', bytes('%PDF-1.4\n%%EOF')]
      ]);
      renderPackage(frame, {entries, indexEntry:'index.html'}, {child, root:''});
    }, url);
    const course = page.frameLocator('#course');
    assert.equal(await course.locator('h1').evaluate(() => window.origin), 'null');
    assert.equal(await page.locator('#course').evaluate(f => f.contentDocument), null);
    if (provider === 'pdf') {
      await course.locator('.exe-preview-pdf-link a').waitFor();
      console.log(engine, 'PDF link fallback only');
    } else {
      await course.getByRole('button').first().click();
      const player = page.locator('iframe[src*="' + (provider === 'youtube' ? 'youtube-nocookie.com/embed/' : 'player.vimeo.com/video/') + '"]');
      await player.first().waitFor({state:'attached'});
      console.log(engine, provider, 'host iframe mounted');
      const playing = await player.first().contentFrame().locator('video').first().evaluate(async video => {
        video.muted = true;
        await Promise.race([video.play(), new Promise((_, reject) => setTimeout(reject, 5000))]);
        const start = video.currentTime;
        await new Promise(resolve => setTimeout(resolve, 2000));
        return video.currentTime > start;
      }, undefined, {timeout:15000}).catch(() => false);
      console.log(engine, provider, 'real playback:', playing);
    }
    await page.close();
  }
} finally {
  server.closeAllConnections();
  server.close();
  await browser.close();
  clearTimeout(watchdog);
}
