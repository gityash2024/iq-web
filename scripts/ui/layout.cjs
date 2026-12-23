const { chromium } = require('playwright-core');
const fs = require('node:fs'),
  assert = require('node:assert/strict');
const dest = 'qa/' + process.argv[2];
const sizes = [
  [360, 800],
  [390, 844],
  [430, 932],
  [540, 820],
  [640, 860],
  [740, 900],
  [741, 900],
  [768, 1024],
  [851, 915],
  [932, 768],
  [1000, 800],
  [1001, 800],
  [1024, 840],
  [1100, 880],
  [1101, 840],
  [1250, 780],
  [1251, 780],
  [1280, 800],
  [1366, 768],
  [1440, 940],
  [1536, 864],
  [1710, 1073],
  [1920, 1080],
];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const audit = [];
  try {
    const p = await browser.newPage({ reducedMotion: 'reduce' });
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      await p.goto('http://localhost:3100/');
      await p.evaluate(() => document.fonts.ready);
      await p.waitForFunction(
        () => document.documentElement.style.getPropertyValue('--progress') !== '',
      );
      const row = { width, height, errors: [] };
      for (let scene = 1; scene <= 3; scene++) {
        if (scene > 1) await p.getByRole('button', { name: 'Next scene' }).click();
        await p.evaluate(async () => {
          scrollTo(0, 0);
          await Promise.all([...document.querySelectorAll('.hero img')].map((img) => img.decode()));
        });
        const errors = await p.evaluate(() => {
          const rect = (s) => document.querySelector(s).getBoundingClientRect();
          const box = rect('.hero .scan-console,.hero .anatomy img'),
            copy = rect('.hero .actions'),
            controls = rect('.controls');
          const hits = (a, b) =>
            a.right > b.left && a.left < b.right && a.top < b.bottom && a.bottom > b.top;
          let issues = [];
          if (Math.abs(rect('.facts').bottom - innerHeight) > 1 ||
              Math.abs(rect('.signal-path').top - innerHeight) > 1 ||
              Math.abs(rect('.signal-path').bottom - 2 * innerHeight) > 1)
            issues.push('homepage viewport boundaries');
          if (box.left < 0 || box.right > innerWidth || box.bottom > controls.top + 1 || hits(copy, box))
            issues.push('visual bounds');
          for (const el of document.querySelectorAll(
            '.hero .button,.hero .scan-console,.hero .scan-console button,.hero .scan-body,.hero .scan-header,.hero h1,.hero .actions',
          )) {
            if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2)
              issues.push('text ' + el.className);
          }
          return issues;
        });
        row.errors.push(...errors.map((e) => 'scene ' + scene + ' ' + e));
        if ([360, 390, 430, 768, 1024, 1280, 1440, 1710, 1920].includes(width))
          await p.screenshot({ path: dest + '/hero-' + width + '-' + scene + '.jpg', quality: 90 });
      }
      const workflow = p.locator('#workflow');
      for (const tab of await workflow.getByRole('tab').all()) {
        await tab.click();
        const clipped = await workflow.locator('.journey-panel-frame').evaluate((frame) => {
          const bounds = frame.getBoundingClientRect();
          const content = frame.querySelectorAll(
            '.reference-slice, .tissue-view, .atlas, .station-caption, .viewer-source, figcaption, button, input',
          );
          return [...content].filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.width < 1 || rect.height < 1 || rect.left < bounds.left - 1 ||
              rect.right > bounds.right + 1 || rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1;
          }).map((element) => element.className || element.textContent.trim() || element.tagName);
        });
        if (clipped.length) row.errors.push((await tab.innerText()) + ' clips ' + clipped.join(', '));
      }
      await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await p.waitForTimeout(80);
      const footer = await p.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        const issues = [];
        if (rect('.site-footer').width !== innerWidth) issues.push('footer bleed');
        const mark = rect('.footer-wordmark'),
          legal = rect('.footer-bottom'),
          top = rect('.return-top');
        if (
          mark.bottom > legal.top ||
          mark.top < rect('.footer-columns').bottom ||
          mark.left < 0 ||
          mark.right > innerWidth
        )
          issues.push('mark bounds');
        if (top.right > innerWidth || top.left < 0 || top.bottom > innerHeight)
          issues.push('up control bounds');
        if (
          new Set(
            [...document.querySelectorAll('.footer-socials a')].map(
              (a) => a.getBoundingClientRect().top,
            ),
          ).size !== 1
        )
          issues.push('social alignment');
        const heading = rect('.footer-subscribe h2');
        return {
          issues,
          headingY: Math.round(heading.y),
          headerBottom: rect('.bar').bottom,
          footerHeight: rect('footer').height,
        };
      });
      row.errors.push(...footer.issues);
      row.footer = footer;
      if ([360, 390, 430, 768, 1024, 1280, 1366, 1440, 1710, 1920].includes(width))
        await p.screenshot({ path: dest + '/footer-' + width + '.jpg', quality: 90 });
      await p.locator('.return-top').click();
      await p.waitForFunction(() => window.scrollY === 0);
      audit.push(row);
    }
    fs.writeFileSync(dest + '/layout.json', JSON.stringify(audit, null, 2));
    console.log(audit.map((r) => [r.width, r.footer.headingY, r.errors]));
    assert.ok(audit.every((r) => !r.errors.length));
  } finally {
    await browser.close();
  }
})();
