const { chromium } = require('playwright-core'),
  fs = require('fs'),
  assert = require('node:assert/strict'),
  sharp = require('sharp');
const root = 'http://localhost:3100/',
  dir = 'qa/' + process.argv[2],
  audit = [];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.setDefaultTimeout(4000);
  await p.goto(root);
  await p.waitForFunction(() => document.documentElement.style.getPropertyValue('--progress') !== '');
  const opened = await p.evaluate(() => document.getAnimations().map((a) => a.animationName));
  audit.push({ opened });
  assert.ok(opened.length);
  await p.waitForTimeout(1150);
  await p.locator('.pin-a').hover();
  await p.waitForTimeout(320);
  await p.screenshot({ path: dir + '/home-hover.png' });
  await p.mouse.move(5, 5);
  const initial = await p.locator('.journey-tab[aria-selected=true]').getAttribute('data-step');
  await p.locator('#workflow').scrollIntoViewIfNeeded();
  await p.locator('.reading-room').scrollIntoViewIfNeeded();
  assert.equal(await p.locator('.journey-tab[aria-selected=true]').getAttribute('data-step'), initial);
  for (let i = 0; i < 5; i++) {
    await p.locator('.journey-tab').nth(i).click();
    await p.waitForTimeout(350);
    const active = await p.locator('.journey-tab[aria-selected=true]').getAttribute('data-step');
    audit.push({ i, active, initial });
    await p.screenshot({ path: dir + '/step-' + i + '.jpg' });
    assert.equal(+active, i);
  }
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto(root);
  const motion = await p.evaluate(() => document.getAnimations().length);
  assert.equal(motion, 0);
  audit.push({ reduced: motion });
  await p.goto(root + 'explainable-ai/');
  await p.locator('.atlas-status').first().waitFor({ state: 'hidden' });
  for (let plane of ['Coronal', 'Orbit', 'Axial']) {
    await p.getByRole('button', { name: plane, exact: true }).first().click();
    const img = await p.locator('.atlas').first().screenshot();
    let s = await sharp(img).stats();
    assert.ok(s.channels[0].stdev > 30);
    audit.push({ plane, stdev: s.channels[0].stdev });
    fs.writeFileSync(dir + '/' + plane + '.png', img);
  }
  for (let width of [
    360, 375, 390, 412, 430, 640, 740, 741, 768, 900, 1000, 1001, 1024, 1151, 1250, 1251, 1280, 1440,
    1920,
  ]) {
    await p.setViewportSize({ width, height: 780 });
    const collision = await p.evaluate(() => {
      const elements = [
        ...document.querySelectorAll('.bar>.brand,.nav,.nav-demo,.menu-toggle,.assistant-bubble'),
      ]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width && r.y < 80)
        .sort((a, b) => a.x - b.x);
      return elements.some(
        (r, i) => r.left < 0 || r.right > innerWidth || (i > 0 && elements[i - 1].right > r.left),
      );
    });
    audit.push({ width, collision });
  }
  fs.writeFileSync(dir + '/motion.json', JSON.stringify(audit, null, 2));
  console.log(audit);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
