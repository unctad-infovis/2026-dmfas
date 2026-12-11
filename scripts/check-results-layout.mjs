import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html' });
  await wait('document.querySelectorAll("#dmfas-gain .rv6-vis").length===3');
  const geometry = await evaluate(
    'Array.from(document.querySelectorAll("#dmfas-gain .rv6"),e=>{const box=e.querySelector(".rv6-vis").getBoundingClientRect();return {width:box.width,height:box.height,top:box.top,number:e.querySelector(".rv6-num").getBoundingClientRect().top}})'
  );
  for (const box of geometry) {
    assert.equal(box.width, 120);
    assert.equal(box.height, 120);
    assert.equal(box.top, geometry[0].top);
    assert.equal(box.number, geometry[0].number);
  }
  assert.equal(await evaluate('document.querySelectorAll(".rv6-squares i.on").length'), 46);
  assert.equal(await evaluate('document.querySelectorAll(".rv6-people svg.on").length'), 4);
  assert.equal(await evaluate('document.querySelectorAll(".rv6-people svg").length'), 12);
  await evaluate('document.getElementById("dmfas-gain").scrollIntoView({block:"start",behavior:"instant"})');
  await wait('document.querySelectorAll("#dmfas-gain .result-in-view").length===3');
  assert.ok(await evaluate('document.querySelector(".rv6-ring .fg").getAnimations().length > 0'));
  assert.ok(
    await evaluate('Array.from(document.querySelectorAll(".rv6-squares i")).some(e=>e.getAnimations().length>0)')
  );
  assert.ok(
    await evaluate('Array.from(document.querySelectorAll(".rv6-people svg")).some(e=>e.getAnimations().length>0)')
  );
  await sleep(2200);
  fs.writeFileSync(
    screenshotPath('dmfas-results-restored.png'),
    Buffer.from((await call('Page.captureScreenshot', { format: 'png' })).data, 'base64')
  );
  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'));
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".rv6-people svg")).opacity'), '1');
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".rv6-ring .fg")).strokeDashoffset'), '0px');
  assert.deepEqual(errors, []);
  console.log('PASS: equal 120px visual frames, aligned figures, correct unit counts and mobile fit');
});
