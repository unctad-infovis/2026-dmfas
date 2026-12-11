import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const mockup = process.env.DMFAS_MOCKUP_PATH;
if (!mockup || !fs.existsSync(mockup)) {
  throw new Error('Set DMFAS_MOCKUP_PATH to your local reference HTML before running this optional check.');
}

import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait }) => {
  await call('Runtime.enable');
  const read = () =>
    evaluate(
      'Object.fromEntries(Object.entries({title:"[data-page=home] .hero h1",acronym:"[data-page=home] .hero-dmfas b",tagline:"[data-page=home] .hero .tagline",button:"[data-page=home] .hero-actions .sbtn",compactTitle:".dbanner2 .lockup b",compactSubtitle:".dbanner2 .lockup>span>span"}).map(([key,selector])=>{const el=document.querySelector(selector);if(!el)return [key,null];const cs=getComputedStyle(el);return [key,{fontSize:cs.fontSize,fontWeight:cs.fontWeight,lineHeight:cs.lineHeight}]}))'
    );
  for (const width of [1440, 390]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 500
    });
    await call('Page.navigate', {
      url: pathToFileURL(path.resolve(mockup)).href
    });
    await wait('document.readyState === "complete" && document.body.classList.contains("pg-home")');
    const expected = await read();
    await call('Page.navigate', { url: 'http://127.0.0.1:8097/header.html' });
    await wait('document.querySelector("#dmfas-h1")');
    const home = await read();
    for (const key of ['title', 'acronym', 'tagline', 'button'])
      assert.deepEqual(home[key], expected[key], `${width} home ${key}`);
    await call('Page.navigate', { url: 'http://127.0.0.1:8097/header.html?variant=compact' });
    await wait('document.querySelector(".dbanner2")');
    const compact = await read();
    // The compact header uses the home header's type: full name like the h1, DMFAS like the acronym.
    assert.deepEqual(compact.compactSubtitle, home.title, `${width} compact full name`);
    assert.deepEqual(compact.compactTitle, home.acronym, `${width} compact DMFAS`);
    console.log(`PASS: ${width}px home header matches mockup; compact header uses the home header's type`);
  }
});
