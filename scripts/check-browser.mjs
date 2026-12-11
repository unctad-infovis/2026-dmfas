import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html' });
  const selector = 'span[aria-label="$4.3 trillion"]';
  const query = `document.querySelector(${JSON.stringify(selector)})`;
  await wait(query);
  await evaluate(`${query}.scrollIntoView({block:"center"})`);
  await sleep(250);
  const intermediate = await evaluate(`${query}.textContent.trim()`);
  assert.notEqual(intermediate, '$4.3 trillion', 'Expected intermediate animated number');
  await sleep(1200);
  assert.equal(await evaluate(`${query}.textContent.trim()`), '$4.3 trillion');
  console.log('PASS: browser counts to the same final figure in one second');

  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html?reduced-motion' });
  await wait(query);
  assert.equal(await evaluate(`${query}.textContent.trim()`), '$4.3 trillion');
  console.log('PASS: reduced motion shows final values without animation');

  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html?print' });
  await wait(query);
  await evaluate(`${query}.scrollIntoView({block:"center"})`);
  await sleep(150);
  await evaluate('window.dispatchEvent(new Event("beforeprint"))');
  assert.equal(await evaluate(`${query}.textContent.trim()`), '$4.3 trillion');
  console.log('PASS: printing finishes animated numbers synchronously');

  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/country-profiles.html#/country-profiles/profile-zm' });
  await wait('document.querySelector("#dmfas-profile-zm .country-debt-chart svg")');
  const size = await evaluate(
    '(()=>{const s=document.querySelector("#dmfas-profile-zm .country-debt-chart svg");return {width:s.getBoundingClientRect().width,parent:s.parentElement.getBoundingClientRect().width,bars:s.querySelectorAll("rect").length}})()'
  );
  assert.equal(size.bars, 4);
  assert.ok(size.width > 0 && size.width <= size.parent + 1);
  assert.deepEqual(errors, []);
  console.log('PASS: mobile chart fits its container; no JavaScript exceptions');
});
