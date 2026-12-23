const { chromium } = require('playwright-core'),
  fs = require('fs'),
  { AxeBuilder } = require('@axe-core/playwright');
const root = 'http://localhost:3100/',
  dest = 'qa/' + process.argv[2],
  paths = ['', ...fs.readdirSync('app').filter((s) => fs.existsSync('app/' + s + '/page.tsx')), '404'];
const summary = [];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const context = await b.newContext({ reducedMotion: 'reduce' });
  let queue = [...paths];
  async function run() {
    const p = await context.newPage();
    p.setDefaultTimeout(4000);
    let row;
    p.on('pageerror', (e) => row.errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') row.errors.push(m.text().slice(0, 160));
    });
    while (queue.length) {
      let route = queue.shift();
      row = { route: route || 'home', errors: [] };
      try {
        await p.setViewportSize({ width: 1440, height: 930 });
        await p.goto(root + (route ? route + '/' : ''));
        await p.waitForFunction(
          () => document.documentElement.style.getPropertyValue('--progress') !== '',
        );
        let issues = await new AxeBuilder({ page: p })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        row.axe = issues.violations.map((v) => [
          v.id,
          v.nodes.length,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]);
        row.badLinks = await p.evaluate(() =>
          [...document.links]
            .filter(
              (a) =>
                a.origin === location.origin &&
                a.pathname === location.pathname &&
                a.hash &&
                !document.getElementById(decodeURIComponent(a.hash.slice(1))),
            )
            .map((a) => a.href),
        );
        for (const width of [1440, 768, 390]) {
          await p.setViewportSize({ width, height: 844 });
          await p.evaluate(() => scrollTo(0, 600));
          let trigger = p.locator(width > 1000 ? '.company-nav button' : '.menu-toggle');
          await trigger.focus();
          await trigger.press('Enter');
          const sel = width > 1000 ? '#company-links' : '#mobile-nav';
          await p.locator(sel).waitFor({ state: 'visible' });
          await p.keyboard.press('Escape');
          await p.locator(sel).waitFor({ state: 'hidden' });
          const top = await p.locator('header').boundingBox();
          if (top.y !== 0) throw Error('sticky header');
          const newsletter = p.locator('footer input');
          await newsletter.fill('invalid');
          await p.locator('footer button').click();
          if (!(await newsletter.evaluate((e) => e.matches(':invalid'))))
            throw Error('invalid email accepted');
          await newsletter.fill('');
          await p.locator('.assistant-bubble').click();
          await p.locator('.assistant-panel').waitFor({ state: 'visible' });
          await p.keyboard.press('Escape');
          await p.locator('.assistant-panel').waitFor({ state: 'hidden' });
          await p.evaluate(() => scrollTo(0, 0));
          row[width] = 'pass';
        }
      } catch (e) {
        row.failure = e.message.slice(0, 250);
      }
      console.log(
        route,
        row.failure || '',
        row.axe?.map((v) => v[0]),
        row.badLinks,
        row.errors.length,
      );
      summary.push(row);
    }
  }
  await Promise.all([run(), run(), run()]);
  fs.writeFileSync(dest + '/regress.json', JSON.stringify(summary, null, 2));
  await b.close();
})();
