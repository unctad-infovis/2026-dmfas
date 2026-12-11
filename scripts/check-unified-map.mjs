import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const output = screenshotPath();
  const choose = async name => {
    await sleep(250);
    await evaluate(
      'document.querySelector(".dmfas-map-search input").focus();document.querySelector(".dmfas-map-search input").click()'
    );
    await wait('document.querySelector(".cs_field--open")');
    await call('Input.insertText', { text: name });
    await wait(
      'document.querySelectorAll(".dmfas-map-search [role=option]").length === 1 && document.querySelector(".dmfas-map-search [role=option]").textContent.includes(' +
        JSON.stringify(name) +
        ')'
    );
    await call('Input.dispatchKeyEvent', {
      type: 'keyDown',
      key: 'ArrowDown',
      code: 'ArrowDown',
      windowsVirtualKeyCode: 40
    });
    await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await wait(`document.querySelector(".dmfas-map-card")?.textContent.includes(${JSON.stringify(name)})`);
  };
  for (const page of ['home', 'country-profiles']) {
    await call('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false
    });
    await call('Page.navigate', { url: `http://127.0.0.1:8097/${page}.html` });
    await wait('document.querySelector(".dmfas-unified-map")');
    await evaluate('document.querySelector(".dmfas-unified-map").scrollIntoView({block:"center",behavior:"instant"})');
    await wait('document.querySelectorAll(".dmfas-unified-map [data-code]").length===64');
    const map = await evaluate(
      '(()=>{const root=document.querySelector(".dmfas-unified-map");return {entries:root.querySelectorAll("[data-code]").length,legend:root.querySelector(".home-map-legend").textContent,colors:Array.from(root.querySelectorAll("[data-code]"),e=>e.getAttribute("fill"))}})()'
    );
    assert.equal(map.entries, 64);
    assert.equal(
      await evaluate('document.querySelector(".dmfas-map-source a").href'),
      'https://unctad.org/map-disclaimer'
    );
    assert.equal(map.legend.includes('55 countries'), page === 'country-profiles');
    assert.ok(map.legend.includes('DMFAS 5.3') && map.legend.includes('current version unspecified'));
    assert.deepEqual([...new Set(map.colors)].sort(), ['#7bb7e1', '#0077b8', '#004987', '#aea29a'].sort());
    await choose('Zambia');
    await sleep(250);
    assert.equal(
      await evaluate('getComputedStyle(document.querySelector(".home-country[aria-pressed=true]")).fill'),
      'rgb(237, 24, 71)',
      'Selected country uses mockup red'
    );
    assert.ok(
      await evaluate('document.querySelector(".cs_field .cs_selected_flag img")?.src.endsWith("/zm.svg")'),
      'Selected country field shows Zambia flag'
    );
    assert.equal(
      await evaluate('getComputedStyle(document.querySelector(".home-country[aria-pressed=true]")).stroke'),
      'none',
      'Selected countries have no polygon outline; classified boundaries remain separate'
    );
    const card = await evaluate(
      '(()=>{const e=document.querySelector(".dmfas-map-card");return {position:getComputedStyle(e).position,text:e.textContent}})()'
    );
    assert.equal(card.position, 'absolute');
    assert.ok(
      card.text.includes('DMFAS 7') && card.text.includes('Ministry of Finance') && card.text.includes('Central bank')
    );
    await evaluate('document.querySelector(".dmfas-map-stage").scrollIntoView({block:"center",behavior:"instant"})');
    await sleep(200);
    const screenshot = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${output}/dmfas-unified-${page}-desktop.png`, Buffer.from(screenshot.data, 'base64'));
    await evaluate('document.querySelector(".dmfas-map-card .mclose").click()');
    await wait('!document.querySelector(".dmfas-map-card")');
    await evaluate('Array.from(document.querySelectorAll(".home-country")).find(e=>e.dataset.code==="686").focus()');
    await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await wait('document.querySelector(".dmfas-map-card")?.textContent.includes("Senegal")');
    await sleep(250);
    assert.equal(
      await evaluate('getComputedStyle(document.activeElement).fill'),
      'rgb(237, 24, 71)',
      'Focused country uses mockup red'
    );
    assert.ok(
      await evaluate('document.querySelector(".dmfas-map-card").textContent.includes("current version unspecified")')
    );
    await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await wait('!document.querySelector(".dmfas-map-card")');
    console.log(
      'PASS: ' +
        page +
        ' uses 64 countries, shared version colours/legend, keyboard search, floating details and Escape/close'
    );

    await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
    await choose('Zambia');
    const mobile = await evaluate(
      '(()=>{const e=document.querySelector(".dmfas-map-card");const r=e.getBoundingClientRect();return {position:getComputedStyle(e).position,width:r.width,right:r.right,left:r.left}})()'
    );
    assert.equal(mobile.position, 'relative');
    assert.ok(mobile.width > 0 && mobile.right <= 390 && mobile.left >= 0);
    const shot = await call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${output}/dmfas-unified-${page}-mobile.png`, Buffer.from(shot.data, 'base64'));
    await evaluate('document.querySelector(".dmfas-map-card .mclose").click()');
    console.log(`PASS: ${page} mobile details fit below the map`);
  }
  assert.deepEqual(errors, []);
  console.log('PASS: no JavaScript exceptions');
});
