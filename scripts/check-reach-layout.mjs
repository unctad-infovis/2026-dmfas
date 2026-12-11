import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html' });
  await wait('document.querySelectorAll(".reach-figures .container_rolling_number_stat").length === 3');
  await evaluate('document.fonts.ready');
  await evaluate(
    'window.scrollTo({top:document.querySelector("#dmfas-where-dmfas-works").getBoundingClientRect().top+scrollY-110,behavior:"instant"})'
  );
  await sleep(350);
  const desktop = await evaluate(
    'Array.from(document.querySelectorAll(".reach-figures .container_rolling_number_stat"),el=>({box:el.getBoundingClientRect().toJSON(),value:el.querySelector(".value").textContent,font:parseFloat(getComputedStyle(el.querySelector(".value")).fontSize),valueTop:el.querySelector(".value").getBoundingClientRect().top,labelTop:el.querySelector(".label").getBoundingClientRect().top,arrow:getComputedStyle(el.querySelector(".value"),"::before").backgroundColor}))'
  );
  assert.equal(desktop.length, 3);
  assert.equal(new Set(desktop.map(t => t.box.top)).size, 1);
  assert.ok(desktop.every(t => t.font >= 44 && t.valueTop < t.labelTop && t.arrow === 'rgb(0, 158, 219)'));
  assert.ok(desktop[0].value.includes('64'));
  assert.ok(desktop[1].value.includes('85'));
  assert.ok(desktop[2].value.includes('over 50%'));
  console.log('PASS: desktop has three aligned chevron/number/label figures, final values and expected type size');
  const output = screenshotPath();
  fs.mkdirSync(output, { recursive: true });
  const screenshot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(`${output}/dmfas-reach-desktop.png`, Buffer.from(screenshot.data, 'base64'));

  await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 1000, deviceScaleFactor: 1, mobile: true });
  await evaluate(
    'window.scrollTo({top:document.querySelector("#dmfas-where-dmfas-works").getBoundingClientRect().top+scrollY-80,behavior:"instant"})'
  );
  await sleep(350);
  const mobile = await evaluate(
    'Array.from(document.querySelectorAll(".reach-figures .container_rolling_number_stat"),el=>({box:el.getBoundingClientRect().toJSON(),label:el.querySelector(".label").getBoundingClientRect().toJSON(),value:el.querySelector(".value").getBoundingClientRect().toJSON()}))'
  );
  assert.ok(mobile.every(t => t.box.width > 0 && t.box.right <= 390 && t.value.right <= 390 && t.label.right <= 390));
  assert.ok(mobile[1].box.top >= mobile[0].box.bottom && mobile[2].box.top >= mobile[1].box.bottom);
  const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(`${output}/dmfas-reach-mobile.png`, Buffer.from(shot.data, 'base64'));
  console.log('PASS: mobile cards stack without text overflow');

  await evaluate(
    'document.querySelector("#dmfas-home-map-svg [data-code=\\"894\\"]").dispatchEvent(new MouseEvent("click",{bubbles:true}))'
  );
  await wait('document.querySelector(".dmfas-map-card").textContent.includes("Zambia")');
  console.log('PASS: map country selection still works');
  await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await evaluate('document.querySelector(".home-country").focus({preventScroll:true})');
  const focus = await evaluate(
    '(()=>{const e=document.activeElement;const s=getComputedStyle(e);return {outline:s.outlineStyle,width:s.strokeWidth,visible:e.matches(":focus-visible")}})()'
  );
  assert.equal(focus.outline, 'none');
  assert.equal(focus.width, '2.5px');
  assert.equal(focus.visible, true);
  console.log('PASS: keyboard focus uses the country border, without a rectangular outline');

  await call('Emulation.setEmulatedMedia', { media: 'print' });
  const print = await evaluate(
    'Array.from(document.querySelectorAll(".reach-figures .value .visually_hidden"),el=>({clip:getComputedStyle(el).clip,text:el.textContent}))'
  );
  assert.ok(print.every(t => t.clip === 'auto'));
  assert.deepEqual(
    print.map(t => t.text),
    ['64', '85', 'over 50%']
  );
  await call('Emulation.setEmulatedMedia', {
    media: '',
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html?reach-animation' });
  await wait('document.querySelectorAll(".reach-figures .value").length === 3');
  await evaluate('document.querySelector(".reach-figures").scrollIntoView({block:"center",behavior:"instant"})');
  await sleep(150);
  const intermediate = await evaluate(
    'document.querySelector(".reach-figures .value > [aria-hidden=true]").textContent'
  );
  assert.notEqual(intermediate, '64');
  await sleep(1300);
  const finalValues = await evaluate(
    'Array.from(document.querySelectorAll(".reach-figures .value > [aria-hidden=true]"),el=>el.textContent)'
  );
  assert.deepEqual(finalValues, ['64', '85', 'over 50%']);
  console.log('PASS: shared reach counters animate on scroll and finish at the correct values');
  assert.deepEqual(errors, []);
  console.log('PASS: print exposes complete values; no JavaScript exceptions');
});
