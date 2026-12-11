import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep, errors }) => {
  await call('Runtime.enable');
  await call('Network.enable');
  await call('Network.setCacheDisabled', { cacheDisabled: true });
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const [width, dpr] of [
    [1440, 1],
    [390, 2]
  ]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: dpr,
      mobile: width < 700
    });
    await call('Page.navigate', { url: `http://127.0.0.1:8097/home.html?stories=${width}` });
    await wait('document.querySelectorAll(".story-card-photo picture").length===4');
    for (let i = 0; i < 4; i++) {
      await evaluate(
        'document.querySelectorAll(".story-card-photo img")[' +
          i +
          '].scrollIntoView({block:"center",behavior:"instant"})'
      );
      await wait(
        '(()=>{const img=document.querySelectorAll(".story-card-photo img")[' +
          i +
          '];return img.complete&&img.naturalWidth>0})()'
      );
    }
    const images = await evaluate(
      'Array.from(document.querySelectorAll(".story-card-photo img"),img=>({src:img.currentSrc,lazy:img.loading,async:img.decoding,w:img.getBoundingClientRect().width,h:img.getBoundingClientRect().height}))'
    );
    assert.ok(
      images.every(
        img =>
          img.src.includes('/stories/') && img.src.endsWith('.webp') && img.lazy === 'lazy' && img.async === 'async'
      )
    );
    assert.ok(images.every(img => Math.abs(img.w / img.h - 16 / 9) < 0.03));
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'));
    console.log(
      `PASS: ${width}px @${dpr}x responsive images: ${images.map(img => img.src.split('/').pop()).join(', ')}`
    );
    if (width === 1440) {
      await evaluate('document.getElementById("dmfas-stories").scrollIntoView({block:"start",behavior:"instant"})');
      await sleep(100);
      fs.writeFileSync(
        screenshotPath('dmfas-story-images.png'),
        Buffer.from((await call('Page.captureScreenshot', { format: 'png' })).data, 'base64')
      );
    }
  }
  assert.deepEqual(errors, []);
});
