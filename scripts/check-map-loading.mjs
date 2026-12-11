import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, sleep }) => {
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Page.addScriptToEvaluateOnNewDocument', {
    source:
      "(()=>{window.mapRequests=0;const nativeFetch=window.fetch;window.fetch=(url,...args)=>{if(String(url).includes('worldmap-economies')){window.mapRequests++;if(location.pathname==='/map.html'&&window.mapRequests===1)return Promise.resolve(new Response('',{status:503}));}return nativeFetch(url,...args);};})()"
  });
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/home.html' });
  await wait('document.querySelector(".dmfas-map-artwork")');
  await sleep(200);
  assert.equal(await evaluate('window.mapRequests'), 0);
  await evaluate('document.querySelector(".dmfas-map-artwork").scrollIntoView({block:"center",behavior:"instant"})');
  await wait('document.querySelectorAll("[data-code]").length===64');
  console.log('PASS: homepage map waits until near the viewport');
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/map.html?show_search=false' });
  await wait('document.querySelector(".dmfas-map-artwork button")');
  assert.ok(!(await evaluate('document.querySelector(".dmfas-map-artwork").innerText.includes("selector above")')));
  await evaluate('document.querySelector(".dmfas-map-artwork button").click()');
  await wait('document.querySelectorAll("[data-code]").length===64');
  assert.equal(await evaluate('window.mapRequests'), 2);
  assert.ok(
    await evaluate(
      "(async()=>{const m=await import('/src/jsx/helpers/dmfasMap.js');const a=m.loadMapData(),b=m.loadMapData();return a===b&&(await a)===(await b);})()"
    )
  );
  assert.equal(await evaluate('window.mapRequests'), 2);
  console.log('PASS: failed map request retries and successful preparation is cached');
});
