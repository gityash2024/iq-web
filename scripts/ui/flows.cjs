const { chromium } = require('playwright-core'),
  fs = require('fs'),
  assert = require('node:assert/strict');
const root = 'http://localhost:3100/',
  dir = 'qa/' + process.argv[2],
  rows = [];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  async function test(w) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    p.setDefaultTimeout(3800);
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const l = (s) => p.locator(s),
      click = (s) => l(s).first().click(),
      btn = (name) => p.getByRole('button', { name, exact: true }).first().click(),
      shot = (name) => p.screenshot({ path: dir + '/' + name + '-' + w + '.png' }),
      go = async (slug) => {
        await p.goto(root + slug);
        await p.waitForFunction(
          () => document.documentElement.style.getPropertyValue('--progress') !== '',
        );
      };
    const run = async (name, fn) => {
      try {
        await fn();
        rows.push([w, name, 'pass']);
      } catch (e) {
        console.log(w, name, e.message.slice(0, 340));
        rows.push([w, name, 'failed', e.message]);
        await shot('issue-' + name);
      }
    };
    await run('scenes', async () => {
      await go('');
      await btn('Next scene');
      assert.match(await l('h1').innerText(), /study intake|scanner/);
      await shot('second');
      await l('.hero .series-list button').nth(1).click();
      assert.match(await l('.hero .slice-view').innerText(), /Coronal/);
      const slice = l('.hero .slice-view img');
      assert.match(await slice.getAttribute('src'), /t2-coronal-210/);
      await l('.hero [aria-label="MRI slice"]').press('ArrowRight');
      assert.match(await slice.getAttribute('src'), /t2-coronal-220/);
      await btn('Play slices');
      await p.waitForFunction(() => document.querySelector('.hero .slice-view img').src.includes('coronal-230'));
      await btn('Pause slices');
      await btn('Next scene');
      await shot('third');
      const compare = l('.hero .map-comparison input');
      await compare.press('ArrowRight');
      assert.equal(await compare.inputValue(), '43');
      assert.equal(await l('.hero .tissue-layer').count(), 1);
      await click('.hero [role=switch]');
      assert.match(await l('.hero .map-status').innerText(), /Source only/);
      assert.equal(await l('.hero .tissue-layer').count(), 0);
      await click('.hero [role=switch]');
      assert.match(await l('.hero .map-status').innerText(), /Overlay on/);
      await btn('Previous scene');
      await btn('Play slideshow');
      await btn('Pause slideshow');
      await btn('Previous scene');
      await l('.pin-a').focus();
      await p.keyboard.press('Enter');
      await p.waitForURL('**/explainable-ai/');
    });
    await run('workflow preview', async () => {
      await go('');
      await btn('Next scene');
      await click('.hero [href="#signal-path"]');
      await p.waitForFunction(() => Math.abs(document.querySelector('.signal-path').getBoundingClientRect().top) < 1);
      await btn('Select slice 5');
      for (let i = 1; i < 4; i++) {
        await btn('Next step');
        assert.equal(await l('.signal-stage-item').nth(i).getAttribute('aria-pressed'), 'true');
        assert.match(await l('.signal-stage .tissue-layer').getAttribute('src'), /t1-axial-208-wm/);
        assert.match(await l('.signal-stage .tissue-view img').first().getAttribute('src'), /t1-axial-208.webp/);
      }
      await btn('Mark reviewed');
      assert.match(await l('.review-example').innerText(), /Review complete/);
      await btn('Restart');
      assert.equal(await l('.workflow-view-0 [aria-pressed=true]').getAttribute('aria-label'), 'Select slice 3');
    });
    await run('viewer', async () => {
      await go('explainable-ai/');
      await btn('Orbit');
      let el = l('.slice');
      await el.press('ArrowRight');
      assert.equal(await el.getAttribute('aria-valuetext'), '10°');
      let rect = await el.boundingBox();
      await p.mouse.move(rect.x + 45, rect.y + 60);
      await p.mouse.down();
      await p.mouse.move(rect.x + 144, rect.y + 60, { steps: 10 });
      await p.mouse.up();
      assert.notEqual(await el.getAttribute('aria-valuetext'), '10°');
      await btn('Reset view');
      assert.equal(await el.getAttribute('aria-valuetext'), '0°');
      await btn('Coronal');
      await l('.atlas img[src*=coronal]')
        .first()
        .evaluate((img) => img.decode());
      await l('.atlas-status').first().waitFor({ state: 'hidden' });
      await shot('planes');
      await btn('Axial');
    });
    await run('journey', async () => {
      await go('');
      await click('[data-step="3"]');
      await p.waitForTimeout(280);
      assert.match(await l('.stage-caption').textContent(), /REVIEW/);
      await click('[data-step="4"]');
      await btn('Mark reviewed');
      assert.match(await l('.journey .station-caption').innerText(), /Review recorded/);
      await click('[data-step="1"]');
      await l('.viewer').first().waitFor();
    });
    await run('modules', async () => {
      await go('solutions/');
      await click('.shortcuts a:nth-child(2)');
      await p.waitForURL('**/#solution-02');
      await btn('Modify');
      await l('.demo-art textarea').fill('');
      assert.equal(await p.getByRole('button', { name: 'Accept', exact: true }).isDisabled(), true);
      await l('.demo-art textarea').fill('Example');
      await btn('Accept');
      assert.match(await l('.demo-art [role=status]').innerText(), /Example/);
      await btn('Dismiss');
      assert.match(await l('.demo-art [role=status]').innerText(), /Removed/);
      await btn('Sort by exam');
      assert.match(await l('.work-row').first().innerText(), /Abdominal/);
      await btn('Sort by priority');
    });
    for (const section of ['insights', 'case-studies'])
      await run(section, async () => {
        await go(section + '/');
        await click('.tools button:nth-child(2)');
        assert.equal(await l('.tile').count(), section === 'insights' ? 2 : 1);
        await l('.search input').fill('xxyyzz');
        await btn('Clear filters');
        assert.equal(await l('.feature,.tile').count(), 6);
        await click('.feature');
        await l('.article-copy').waitFor();
        await click('.reading aside a:nth-child(3)');
        await p.waitForURL('**/#part-1');
        assert.ok((await l('#part-1').boundingBox()).y >= 62);
      });
    await run('assistant', async () => {
      await go('team/');
      assert.equal(await l('.person').count(), 18);
      await click('.assistant-bubble');
      await btn('Which modalities do you support?');
      await p.getByText('We support 9', { exact: false }).waitFor();
      await shot('reply');
      await btn('Close assistant');
    });
    await run('policy', async () => {
      await go('privacy/');
      await click('.reading aside a:nth-child(4)');
      await p.waitForFunction(() => location.hash.length > 1);
      assert.ok(
        await p.evaluate(
          () =>
            document.getElementById(decodeURIComponent(location.hash.slice(1)))?.getBoundingClientRect()
              .top >= 64,
        ),
      );
    });
    await run('header', async () => {
      await go('');
      if (w > 1000) {
        await btn('Company');
        await click('#company-links a:nth-child(2)');
      } else {
        await btn('Open menu');
        await click('#mobile-nav a:nth-child(6)');
      }
      await p.waitForURL('**/team/');
      await click('.nav-demo');
      await p.waitForURL('**/contact/');
    });
    // Check the exact draft locally. Intercept only the mailto assignment in this isolated test browser.
    await p.route('**/*.js', async (route) => {
      let response = await route.fetch();
      let body = (await response.text()).replaceAll(
        'window.location.href=`mailto:',
        'window.__draft=`mailto:',
      );
      await route.fulfill({ response, body });
    });
    for (let slug of ['contact', 'careers', 'insights'])
      await run('draft-' + slug, async () => {
        await go(slug + '/');
        let form = l(slug === 'insights' ? 'main .newsletter-form' : '.form-grid');
        if (slug === 'careers') {
          await btn('Design');
          assert.equal(await l('.job').count(), 1);
          await btn('All');
          assert.equal(await l('.job').count(), 6);
        }
        await form.locator('button').click();
        assert.equal(await form.evaluate((f) => f.checkValidity()), false);
        await shot('validation-' + slug);
        for (const e of await form.locator('input[required],textarea').all()) {
          let typ = await e.getAttribute('type');
          if (typ === 'checkbox') await e.check();
          else await e.fill(typ === 'email' ? 'qa@example.invalid' : 'Local test');
        }
        for (const select of await form.locator('select').all()) await select.selectOption({ index: 1 });
        assert.equal(await form.evaluate((f) => f.checkValidity()), true);
        assert.ok(
          await p.evaluate(() =>
            performance.getEntriesByType('resource').some((r) => r.name.includes('.js')),
          ),
        );
        await form.locator('button').click();
        await p.waitForFunction(() => window.__draft);
        const draft = decodeURIComponent(await p.evaluate(() => window.__draft));
        assert.match(draft, /qa@example.invalid/);
        assert.ok(
          draft.startsWith(
            slug === 'careers' ? 'mailto:careers@imagingiq.ai' : 'mailto:hello@imagingiq.ai',
          ),
        );
      });
    rows.push([w, 'runtime', errors.length ? 'failed' : 'pass', errors]);
    await p.close();
  }
  await Promise.all([1440, 768, 360].map(test));
  await b.close();
  fs.writeFileSync(dir + '/flows.json', JSON.stringify(rows, null, 2));
  console.log('flows', rows.length, 'failed', rows.filter((r) => r[2] === 'failed').length);
})();
