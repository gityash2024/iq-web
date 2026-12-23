const { chromium } = require('playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const root = 'http://localhost:3100';
const dir = 'qa/' + process.argv[2];
const paths = [
  '/',
  ...fs
    .readdirSync('app')
    .filter((s) => fs.existsSync('app/' + s + '/page.tsx'))
    .map((s) => '/' + s + '/'),
  '/404/',
];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const p = await b.newPage({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(5000);
  await p.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.copied = value;
        },
      },
    });
  });
  const urls = new Set();
  const pages = {};
  const report = { routes: paths.length, copy: [], broken: [], resources: {}, toc: 0 };
  for (const path of paths) {
    await p.goto(root + path);
    await p.waitForFunction(() => document.documentElement.style.getPropertyValue('--progress') !== '');
    const info = await p.evaluate(() => ({
      links: [...document.links].filter((l) => l.origin === location.origin).map((l) => l.href),
      ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
      social: [...document.querySelectorAll('.socials a')].map((e) => e.getAttribute('aria-label')),
      viewer: document.querySelectorAll('.viewer').length,
    }));
    assert.equal(info.social.length, 4);
    assert.equal(
      await p.locator('.socials a[aria-label="Imaging IQ on LinkedIn"]').getAttribute('href'),
      'https://www.linkedin.com/company/imaging-iq',
    );
    assert.equal(info.social.filter((n) => n?.startsWith('Search ')).length, 3);
    pages[path] = info.ids;
    info.links.forEach((h) => urls.add(h));
    if (info.viewer) await p.locator('.atlas-status').first().waitFor({ state: 'hidden' });
    if (await p.locator('.byline .more').count()) {
      await p.locator('.byline .more').click();
      await p.getByText('Link copied').waitFor();
      assert.equal(await p.evaluate(() => window.copied), root + path);
      report.copy.push(path);
    }
    for (const a of await p.locator('.reading aside a[href^="#"]').all()) {
      const hash = await a.getAttribute('href');
      await a.click();
      await p.waitForURL('**/' + hash);
      const rect = await p.locator(hash).boundingBox();
      assert.ok(rect.y >= 60 && rect.y < 844, path + hash + ' off screen at ' + rect.y);
      report.toc++;
    }
  }
  for (const [path, status] of Object.entries({
    '/studio/atlas-license.txt': 200,
    '/robots.txt': 200,
    '/sitemap.xml': 200,
    '/icon.svg': 200,
    '/test-invalid-imagingiq-page/': 404,
  })) {
    const r = await p.request.get(root + path);
    report.resources[path] = r.status();
    assert.equal(r.status(), status);
    if (path === '/sitemap.xml') {
      const xml = await r.text();
      const locs = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) =>
        new URL(m[1]).pathname.replace(/\/?$/, '/'),
      );
      assert.deepEqual(locs.sort(), paths.slice(0, -1).sort());
    }
  }
  for (const href of urls) {
    const u = new URL(href);
    if (report.resources[u.pathname] === 200) continue;
    if (
      !pages[u.pathname] ||
      (u.hash && !pages[u.pathname].includes(decodeURIComponent(u.hash.slice(1))))
    )
      report.broken.push(href);
  }
  report.uniqueLinks = urls.size;
  fs.writeFileSync(dir + '/links.json', JSON.stringify(report, null, 2));
  assert.equal(report.broken.length, 0);
  assert.equal(report.copy.length, 12);
  console.log(report);
  await b.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
