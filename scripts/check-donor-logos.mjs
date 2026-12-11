import assert from 'node:assert/strict';
import fs from 'node:fs';
import { screenshotPath } from './lib/artifacts.mjs';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, errors }) => {
  await call('Runtime.enable');
  await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const width of [1440, 390]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 700
    });
    await call('Page.navigate', { url: `http://127.0.0.1:8097/home.html?donors=${width}` });
    await wait('document.querySelectorAll(".donor-logo-grid img").length===7');
    for (let i = 0; i < 7; i++) {
      await evaluate(
        'document.querySelectorAll(".donor-logo-grid img")[' +
          i +
          '].scrollIntoView({block:"center",behavior:"instant"})'
      );
      await wait(
        '(()=>{const img=document.querySelectorAll(".donor-logo-grid img")[' +
          i +
          '];return img.complete&&img.naturalWidth>0})()'
      );
    }
    // Reproduce Bootstrap's ratio utility from the Drupal host. App panels must remain in normal flow.
    await evaluate(
      `(()=>{const style=document.createElement('style');style.textContent='.ratio{position:relative;width:100%}.ratio::before{display:block;padding-top:var(--bs-aspect-ratio);content:""}.ratio>*{position:absolute;top:0;left:0;width:100%;height:100%}';document.head.append(style);})()`
    );
    const panelLayout = await evaluate(
      `(()=>{const panel=document.querySelector('.donor-thanks');const children=Array.from(panel.children);const bounds=panel.getBoundingClientRect();return {ratio:panel.classList.contains('ratio'),height:bounds.height,children:children.map(el=>{const r=el.getBoundingClientRect();return {position:getComputedStyle(el).position,top:r.top,bottom:r.bottom,inside:r.top>=bounds.top&&r.bottom<=bounds.bottom};})};})()`
    );
    assert.equal(panelLayout.ratio, false, 'Do not reuse the host Bootstrap ratio class for a content panel');
    assert.ok(panelLayout.height > 200, 'Donor panel must grow around its contents');
    assert.ok(
      panelLayout.children.every(child => child.position !== 'absolute' && child.inside),
      'Donor heading, description, logos and link stay inside the panel'
    );
    assert.ok(
      panelLayout.children.every((child, i) => i === 0 || child.top >= panelLayout.children[i - 1].bottom),
      'Donor content must not overlap'
    );
    assert.equal(await evaluate('document.querySelectorAll(".donor-logo-grid>li").length'), 6);
    assert.equal(await evaluate('document.querySelectorAll(".donor-logo-pair img").length'), 2);
    assert.ok(
      await evaluate(
        'Array.from(document.querySelectorAll(".donor-logo-grid img")).every(img=>img.currentSrc.includes("/donors/")&&img.getBoundingClientRect().height===88)'
      )
    );
    assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'));
    if (width === 1440) {
      await evaluate('document.querySelector(".donor-thanks").scrollIntoView({block:"start",behavior:"instant"})');
      fs.writeFileSync(
        screenshotPath('dmfas-donor-logos.png'),
        Buffer.from((await call('Page.captureScreenshot', { format: 'png' })).data, 'base64')
      );
    }
    console.log(
      `PASS: ${width}px — seven donor logos load, France includes both agencies, consistent frames and no overflow`
    );
  }
  assert.deepEqual(errors, []);
});
