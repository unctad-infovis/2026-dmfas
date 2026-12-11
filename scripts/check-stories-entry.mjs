import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

// The standalone entry shows only the home story cards (same layout) and links to real profile URLs.
const LAYOUT = `JSON.stringify([...document.querySelectorAll(".story-cards :is(.story-card,.story-card-title,.story-card-text,img)")]
  .map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return [e.className, Math.round(r.width), Math.round(r.height), s.fontSize, s.color, s.backgroundColor].join(" "); }))`;

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  for (const width of [1440, 850, 390]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    const layouts = [];
    let cardsWidth;
    for (const page of ['home', 'stories']) {
      await call('Page.navigate', { url: `http://127.0.0.1:8097/${page}.html` });
      await wait('document.querySelectorAll(".story-card img").length===4');
      // Standalone, the cards fill the Drupal region; give it the width the home wrapper gives them.
      if (page === 'home')
        cardsWidth = await evaluate('document.querySelector(".story-cards").getBoundingClientRect().width');
      else await evaluate(`document.getElementById("app-root-2026-dmfas-stories").style.width="${cardsWidth}px"`);
      await evaluate('document.querySelector(".story-cards").scrollIntoView({behavior:"instant"})');
      await sleep(600);
      layouts.push(await evaluate(LAYOUT));
    }
    assert.equal(layouts[1], layouts[0], `stories entry differs from home at ${width}px`);
  }
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".app")).backgroundColor'), 'rgba(0, 0, 0, 0)');
  console.log('PASS: standalone story cards match the home cards at 1440, 850 and 390px');
  assert.equal(await evaluate('document.querySelectorAll(".hero,.cmenu,section,h2,.eyebrow,.lead,.qcards").length'), 0);
  assert.equal(
    await evaluate(
      'new URL(document.querySelector(".story-card-link").href).pathname + new URL(document.querySelector(".story-card-link").href).hash'
    ),
    '/topic/debt-and-finance/dmfas/our-clients#dmfas-profile-zm'
  );
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/stories.html?url_country_profiles=/clients' });
  await wait('document.querySelector(".story-card-link")');
  assert.equal(await evaluate('new URL(document.querySelector(".story-card-link").href).pathname'), '/clients');
  console.log('PASS: story cards link to the Drupal country profiles page (url_country_profiles)');
  assert.deepEqual(errors, []);
});
