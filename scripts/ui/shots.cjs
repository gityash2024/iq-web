const { chromium } = require('playwright-core'),
  fs = require('fs'),
  sharp = require('sharp'),
  phase = process.argv[2],
  dest = 'qa/' + phase;
fs.mkdirSync(dest, { recursive: true });
let paths = ['', ...fs.readdirSync('app').filter((s) => fs.existsSync('app/' + s + '/page.tsx')), '404'];
const widths = [1440, 390, 768, 360, 430, 1024, 1280, 1920],
  heights = [940, 844, 1024, 800, 932, 840, 800, 1080],
  log = [];
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--disable-background-timer-throttling'],
  });
  let queue = widths
    .flatMap((w, i) => paths.map((s) => [w, heights[i], s]))
    .filter(
      ([w, h, s]) => !process.env.MATCH || new RegExp(process.env.MATCH).test((s || 'home') + '-' + w),
    );
  async function worker() {
    const p = await browser.newPage({ reducedMotion: 'reduce' });
    let errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 130));
    });
    while (queue.length) {
      const [width, height, s] = queue.shift();
      const id = (s || 'home') + '-' + width;
      try {
        errors = [];
        await p.setViewportSize({ width, height });
        const response = await p.goto('http://localhost:3100/' + (s ? s + '/' : ''), {
          waitUntil: 'load',
          timeout: 18000,
        });
        if (phase === 'before')
          await p.addStyleTag({
            content: '.reveal,.reveal-stagger>*{opacity:1!important;transform:none!important}',
          });
        const results = await p.evaluate(async () => {
          await document.fonts.ready;
          let imgs = Array.from(document.images);
          await Promise.all(
            imgs.map((img) => {
              img.loading = 'eager';
              return img.decode().catch(() => {});
            }),
          );
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const orig = document.documentElement.scrollWidth;
          let overflow = [...document.querySelectorAll('main *,footer *,header *')]
            .filter((e) => {
              let r = e.getBoundingClientRect();
              return (
                r.width &&
                (r.right > innerWidth + 2 || r.left < -2) &&
                getComputedStyle(e).visibility !== 'hidden' &&
                !e.closest('[aria-hidden=true],.marquee,.journey-story,figure,picture,.portrait,.atlas')
              );
            })
            .map((e) => e.tagName + '.' + e.className)
            .slice(0, 12);
          return {
            title: document.querySelector('h1')?.innerText,
            height: document.documentElement.scrollHeight,
            extra: orig - innerWidth,
            overflow,
            broken: imgs.filter((i) => !i.naturalWidth).map((i) => i.src),
            links: [...document.links]
              .map((a) => a.getAttribute('href'))
              .filter((l) => l?.startsWith('/') || l?.startsWith('#')),
          };
        });
        await p.screenshot({
          path: dest + '/' + id + '.jpg',
          type: 'jpeg',
          quality: 80,
          fullPage: true,
          animations: 'disabled',
          timeout: 20000,
        });
        log.push({ id, status: response.status(), errors, ...results });
        if (log.length % 12 === 0) console.log(log.length, id);
      } catch (e) {
        console.error(id, e.message);
        log.push({ id, failure: e.message });
      }
    }
    await p.close();
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  await browser.close();
  fs.writeFileSync(dest + '/results.json', JSON.stringify(log, null, 2));
  console.log(
    'end',
    log.length,
    log.filter((r) => r.failure || r.errors?.length || r.extra || r.broken?.length).length,
  );
})();
