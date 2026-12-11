import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ call, evaluate, wait, errors }) => {
  await call('Runtime.enable');
  await call('Page.navigate', {
    url: 'http://127.0.0.1:8097/map.html?country=zm&show_search=false&show_legend_counts=false&show_sources=false'
  });
  await wait('document.querySelector(".dmfas-map-card")?.textContent.includes("Zambia")');
  await wait('document.querySelectorAll("[data-code]").length===64');
  assert.equal(await evaluate('document.querySelectorAll(".highcharts-series.dmfas-boundary-layer").length'), 4);
  assert.equal(
    await evaluate(
      'document.querySelectorAll(".dmfas-map-search,.home-map-legend-count,.source-heading,.cmenu,.hero").length'
    ),
    0
  );
  assert.equal(await evaluate('document.querySelectorAll("[data-code]").length'), 64);
  console.log('PASS: standalone map selects Zambia and applies independent visibility parameters');
  await call('Page.navigate', { url: 'http://127.0.0.1:8097/map.html?show_legend=false&country=invalid' });
  await wait('document.querySelectorAll(".dmfas-unified-map [data-code]").length===64');
  assert.equal(await evaluate('document.querySelectorAll(".home-map-legend,.dmfas-map-card").length'), 0);
  assert.equal(await evaluate('document.querySelectorAll(".dmfas-map-search").length'), 1);
  assert.deepEqual(errors, []);
  console.log('PASS: legend toggle, invalid country fallback, default dropdown and no exceptions');

  // Keyboard: the map is one Tab stop; arrow keys move alphabetically; Enter selects and is announced.
  const press = async (key, code = key, keyCode = 0) => {
    for (const type of ['keyDown', 'keyUp'])
      await call('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: keyCode });
  };
  const focusedName = 'document.activeElement.getAttribute("aria-label")?.split(" · ")[0]';
  assert.equal(await evaluate('document.querySelectorAll("[data-code][tabindex=\'0\']").length'), 1);
  assert.equal(
    await evaluate('document.querySelector(".dmfas-map-section .visually-hidden[aria-live]").textContent'),
    ''
  );
  await evaluate('document.querySelector("[data-code][tabindex=\'0\']").focus()');
  assert.equal(await evaluate(focusedName), 'Albania');
  await press('ArrowRight', 'ArrowRight', 39);
  assert.equal(await evaluate(focusedName), 'Algeria');
  await press('End', 'End', 35);
  const last = await evaluate(focusedName);
  await press('ArrowRight', 'ArrowRight', 39);
  assert.equal(await evaluate(focusedName), 'Albania', `ArrowRight after ${last} wraps to the first country`);
  await press('ArrowLeft', 'ArrowLeft', 37);
  assert.equal(await evaluate(focusedName), last);
  await press('Enter', 'Enter', 13);
  await wait(
    `document.querySelector(".dmfas-map-section .visually-hidden[aria-live]").textContent === "${last} selected"`
  );
  assert.equal(await evaluate('document.querySelectorAll("[data-code][tabindex=\'0\']").length'), 1);
  assert.equal(
    await evaluate('document.querySelector("[data-code][tabindex=\'0\']").getAttribute("aria-pressed")'),
    'true'
  );
  assert.deepEqual(errors, []);
  console.log(
    `PASS: one Tab stop, arrow/Home/End navigation (Albania → Algeria, End = ${last}), Enter selects and announces`
  );
});
