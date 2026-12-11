import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setFocusEmulationEnabled', { enabled: true });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html' });
  await wait('document.querySelector("#dmfas-gain")?.parentElement.classList.contains("reveal-wait")');
  await wait('getComputedStyle(document.querySelector("#dmfas-gain").parentElement).opacity === "0"');
  await evaluate('document.getElementById("dmfas-gain").scrollIntoView({block:"start",behavior:"instant"})');
  await wait('!document.getElementById("dmfas-gain").parentElement.classList.contains("reveal-wait")');
  assert.ok(await evaluate('document.getElementById("dmfas-gain").parentElement.getAnimations().length>0'));
  await sleep(550);
  assert.equal(await evaluate('getComputedStyle(document.getElementById("dmfas-gain").parentElement).opacity'), '1');
  await evaluate(
    'Array.from(document.querySelectorAll("#dmfas-support a")).find(el=>el.getClientRects().length).focus({preventScroll:true})'
  );
  await wait('!document.getElementById("dmfas-support").parentElement.classList.contains("reveal-wait")');
  await call('Emulation.setEmulatedMedia', { media: 'print' });
  assert.ok(
    await evaluate(
      'Array.from(document.querySelectorAll(".reveal-wait")).every(el=>getComputedStyle(el).opacity==="1")'
    )
  );
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html?reduced-motion' });
  await wait('document.querySelector("#dmfas-gain")');
  assert.equal(await evaluate('document.querySelectorAll(".reveal-wait").length'), 0);
  assert.deepEqual(errors, []);
  console.log('PASS: section fade/slide, keyboard reveal, print and reduced motion');
});
