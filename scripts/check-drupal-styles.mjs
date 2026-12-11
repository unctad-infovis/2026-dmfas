import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

// Drupal content wrappers (e.g. .align-center) style images globally; the app's layout must not move.
const DRUPAL_CSS =
  '.align-center img, .align-center video, .align-center audio { display: block; margin-inline: auto; }';
const MEASURE = `[...document.querySelectorAll('.app-root-2026-dmfas img, .app-root-2026-dmfas video, .app-root-2026-dmfas audio')]
  .map(e => { const r = e.getBoundingClientRect(); return (e.className || e.parentElement.className) + ' ' + [r.x, r.y + scrollY, r.width, r.height].map(Math.round).join(','); })`;
const PAGES = [
  ['home.html', '.phase-v6-dots'],
  ['country-profiles.html#dmfas-profile-zm', '#dmfas-profile-zm .profile-reader'],
  ['header.html', '.hero'],
  ['header.html?variant=compact', '.hero'],
  ['map.html?country=zm', '.dmfas-map-card']
];

await withBrowser(async ({ call, evaluate, wait, sleep }) => {
  await call('Runtime.enable');
  for (const width of [1440, 390]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    for (const [url, ready] of PAGES) {
      const measure = async withDrupal => {
        await call('Page.navigate', { url: `http://127.0.0.1:8097/${url}` });
        await wait(`document.querySelector(${JSON.stringify(ready)})`);
        if (withDrupal)
          await evaluate(
            `(()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(DRUPAL_CSS)};document.head.append(s);document.body.classList.add('align-center');})()`
          );
        await evaluate('document.querySelectorAll(".reveal-wait").forEach(e=>e.classList.remove("reveal-wait"))');
        await sleep(1200);
        return evaluate(MEASURE);
      };
      const plain = await measure(false);
      const inDrupal = await measure(true);
      assert.deepEqual(inDrupal, plain, `${width}px ${url}: images move under Drupal's .align-center rule`);
    }
    console.log(`PASS: ${width}px images keep their layout under Drupal's .align-center image rule`);
  }
});
