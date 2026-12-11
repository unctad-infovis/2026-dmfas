import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

// On the Country profiles page itself, the map's "Read the … profile" button must bring the profile into view,
// as a Drupal embed does when the profiles URL is this page (no reload, only the hash changes).
await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Page.enable');
  await call('Page.addScriptToEvaluateOnNewDocument', {
    source: `document.addEventListener('readystatechange', () => {
      const root = document.getElementById('app-root-2026-dmfas-country-profiles');
      if (document.readyState !== 'interactive' || !root) return;
      root.setAttribute('data-external-app-index', '1');
      root.dataset.externalAppParameters = JSON.stringify({ url_country_profiles: location.pathname });
    });`
  });
  const top = id => evaluate(`Math.round(document.getElementById("${id}").getBoundingClientRect().top)`);
  const press = async () => {
    await evaluate(
      'document.querySelector(".dmfas-map-card .sbtn").scrollIntoView({block:"center",behavior:"instant"})'
    );
    await evaluate('document.querySelector(".dmfas-map-card .sbtn").click()');
    await sleep(1500);
  };
  for (const width of [390, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: width < 600 });
    await call('Page.navigate', { url: 'http://127.0.0.1:8097/country-profiles.html' });
    await wait('document.querySelectorAll(".dmfas-unified-map [data-code]").length===64');
    await evaluate('window.sameDocument = true');
    await evaluate(
      'document.querySelector(".dmfas-unified-map [data-code=\\"478\\"]").dispatchEvent(new MouseEvent("click",{bubbles:true}))'
    );
    await wait('document.querySelector(".dmfas-map-card .sbtn")?.textContent.includes("Mauritania")');
    await press();
    assert.equal(await evaluate('location.hash'), '#dmfas-profile-mr');
    assert.ok(await evaluate('window.sameDocument'), 'the page must not reload');
    assert.ok(Math.abs(await top('dmfas-profile-mr')) < 4, `${width}px: Mauritania's profile is scrolled into view`);
    // Pressing it again for the open country (same hash) scrolls back to the profile too.
    await press();
    assert.ok(Math.abs(await top('dmfas-profile-mr')) < 4, `${width}px: a second press returns to the profile`);
  }
  console.log('PASS: on the profiles page, the map profile button scrolls to the selected profile (390 and 1440px)');
  assert.deepEqual(errors, []);
});
