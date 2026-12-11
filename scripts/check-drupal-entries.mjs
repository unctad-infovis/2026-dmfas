import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  for (const page of ['home', 'country-profiles']) {
    await call('Page.navigate', { url: `http://127.0.0.1:8097/${page}.html` });
    await wait(`document.querySelector("[data-page=${page}] h2")`);
    assert.equal(await evaluate('document.querySelectorAll(".cmenu,.hero").length'), 0);
    console.log(`PASS: ${page} body omits React header/navigation`);
  }
  // A first country selection must retain the existing page while its code loads.
  await wait('document.querySelector("#dmfas-profile-zm .country-debt-chart svg")');
  await evaluate('document.querySelector(".profile-navigation").scrollIntoView({block:"start",behavior:"instant"})');
  await sleep(150);
  const beforeCountryLoad = await evaluate('scrollY');
  await call('Network.enable');
  await call('Network.emulateNetworkConditions', {
    offline: false,
    latency: 1000,
    downloadThroughput: -1,
    uploadThroughput: -1
  });
  await evaluate('document.getElementById("dmfas-tab-mr").click()');
  await sleep(200);
  assert.ok(
    await evaluate('!!document.querySelector("#dmfas-profile-zm:not([hidden]) .profile-overview-header")'),
    'Existing profile remains visible during first-load suspense'
  );
  assert.ok(
    Math.abs((await evaluate('scrollY')) - beforeCountryLoad) < 2,
    'Loading a new country must not jump the page'
  );
  await wait('document.querySelector("#dmfas-profile-mr:not([hidden]) .country-debt-chart svg")');
  await call('Network.emulateNetworkConditions', {
    offline: false,
    latency: 0,
    downloadThroughput: -1,
    uploadThroughput: -1
  });
  console.log('PASS: first country load retains the existing profile and scroll position on a slow connection');
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/country-profiles.html#dmfas-profile-rw' });
  await wait('document.querySelector("#dmfas-profile-rw .country-debt-chart svg")');
  await evaluate(
    '(()=>{const a=document.createElement("a");a.href="#/country-profiles/profile-ss";document.querySelector(".dmfas-app").append(a);a.click();a.remove();})()'
  );
  await wait('document.querySelector("#dmfas-profile-ss .country-debt-chart svg")');
  assert.equal(await evaluate('document.querySelectorAll(".profile-navigation").length'), 1);
  assert.equal(
    await evaluate(
      'document.querySelectorAll(".profile-navigation nav,#dmfas-country-profiles-results,#dmfas-rollout,#dmfas-country-profiles-next").length'
    ),
    0
  );
  assert.equal(await evaluate('document.querySelectorAll(".country-profile:not([hidden]) .profile-group").length'), 3);
  // The country grid is a tab list: Home selects and focuses the first country.
  await evaluate('document.getElementById("dmfas-tab-ss").focus()');
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Home', code: 'Home', windowsVirtualKeyCode: 36 });
  await wait('document.querySelector("#dmfas-profile-zm .profile-identity h2")');
  assert.deepEqual(
    await evaluate(
      '[document.querySelector("[role=tab][aria-selected=true]").id, document.activeElement.id, document.querySelectorAll(".country-tabs [role=tab][tabindex=\\"0\\"]").length, document.getElementById("dmfas-profile-zm").getAttribute("aria-labelledby")]'
    ),
    ['dmfas-tab-zm', 'dmfas-tab-zm', 1, 'dmfas-tab-zm']
  );
  console.log('PASS: country grid works as tabs (click and keyboard) and labels its profile panel');
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await evaluate('document.querySelector(".profile-navigation").scrollIntoView({block:"start",behavior:"instant"})');
  await sleep(200);
  fs.writeFileSync(
    screenshotPath('dmfas-profile-desktop.png'),
    Buffer.from((await call('Page.captureScreenshot', { format: 'png' })).data, 'base64')
  );
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'No mobile horizontal overflow');
  fs.writeFileSync(
    screenshotPath('dmfas-profile-mobile.png'),
    Buffer.from((await call('Page.captureScreenshot', { format: 'png' })).data, 'base64')
  );
  await call('Emulation.clearDeviceMetricsOverride');
  console.log('PASS: country grid selection and mobile width');
  assert.equal(
    await evaluate(
      'getComputedStyle(document.querySelector(".country-profile:not([hidden]) .chart_header_title"),"::before").display'
    ),
    'none'
  );

  console.log('PASS: Profile chart heading omits its chevron');
  console.log('PASS: country grid and three profile sections');
  assert.equal(
    await evaluate(
      'document.querySelectorAll(".spage-head,#dmfas-country-profiles-delivery-results,.country-profiles-opening-reach").length'
    ),
    0
  );
  console.log('PASS: Drupal-owned country profiles introduction omitted');
  console.log('PASS: production profile deep links and same-page navigation');
  for (const variant of ['home', 'compact']) {
    await call('Page.navigate', { url: `http://127.0.0.1:8097/header.html?variant=${variant}` });
    await wait('document.querySelector(".hero")');
    assert.equal(await evaluate('document.querySelectorAll("h1").length'), variant === 'home' ? 1 : 0);
    assert.equal(await evaluate('document.querySelectorAll(".cmenu").length'), 0);
    if (variant === 'compact') {
      assert.equal(await evaluate('document.querySelector(".hero").getBoundingClientRect().height'), 330); // 300px banner + 30px for the Drupal menu
      await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      const height = await evaluate('document.querySelector(".hero").getBoundingClientRect().height');
      assert.ok(height > 0 && height < 330);
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'));
      await call('Emulation.clearDeviceMetricsOverride');
    }
    if (variant === 'home')
      assert.equal(await evaluate('getComputedStyle(document.getElementById("dmfas-h1")).fontWeight'), '700');
    console.log(`PASS: ${variant} standalone header`);
  }
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/index.html' });
  await wait('document.querySelector("#dmfas-gain")');
  assert.equal(await evaluate('document.querySelectorAll(".hero").length'), 1);
  assert.equal(await evaluate('document.querySelectorAll(".cmenu,[data-nav]").length'), 0);
  await evaluate('location.hash = "#/country-profiles"');
  await wait('document.querySelector("[data-page=country-profiles] h2")');
  assert.equal(
    await evaluate('document.querySelector("[data-page=country-profiles] h2").textContent'),
    'Find an institution using DMFAS'
  );
  for (const key of ['zm', 'ss', 'rw', 'mr', 'kg', 'ci', 'ga', 'vn']) {
    await evaluate(`location.hash = "#/country-profiles/profile-${key}"`);
    await wait(`document.querySelector("#dmfas-profile-${key} .country-debt-chart svg")`);
    assert.equal(await evaluate('document.querySelectorAll(".country-debt-chart svg").length'), 1);
  }
  await evaluate('location.hash = "#/constructor"');
  await wait('document.querySelector("[data-page=home] h2")');
  assert.deepEqual(errors, []);
  console.log('PASS: combined preview retains one hero without app navigation; no exceptions');
});
