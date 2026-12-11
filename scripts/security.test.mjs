import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  booleanParameter,
  parsePreviewRoute,
  readParameters,
  safeUrl,
  withAnchor
} from '../src/jsx/helpers/Parameters.js';
import { validProfile } from '../src/jsx/helpers/profiles.js';

const base = 'https://unctad.org/dmfas';
test('unsafe schemes fall back', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,x', 'vbscript:x'])
    assert.equal(safeUrl(url, '/dmfas', base), base);
});
test('queries preserved, anchors replaced', () =>
  assert.equal(
    withAnchor('/country-profiles?q=1#old', 'dmfas-profile-zm', base),
    'https://unctad.org/country-profiles?q=1#dmfas-profile-zm'
  ));
test('invalid parameter shapes rejected', () => {
  for (const value of ['null', '[]', 'true', 'invalid'])
    assert.deepEqual(readParameters({ hasAttribute: () => true, dataset: { externalAppParameters: value } }, ''), {});
  assert.deepEqual(readParameters(null, '?unknown=1&country=zm'), { country: 'zm' });
});
test('profile and boolean validation', () => {
  assert.equal(validProfile('constructor'), false);
  assert.equal(validProfile('zm'), true);
  assert.equal(booleanParameter({ x: false }, 'x', true), false);
});
test('inherited and unknown routes fall back', () => {
  for (const key of ['constructor', 'toString', '__proto__', 'about'])
    assert.equal(parsePreviewRoute(`#/${key}`).page, 'home');
  assert.equal(parsePreviewRoute('#/country-profiles/profile-bogus').anchor, '');
});

import { resolveAppAsset } from '../src/jsx/helpers/asset.js';

test('embedded images use the hosted app folder on UAT and production', () => {
  for (const moduleUrl of [
    'https://storage.unctad.org/2026-dmfas/js/shared.js',
    'https://uat-unctad.org/apps/dmfas/js/header.js',
    'https://unctad-infovis.github.io/2026-dmfas/js/main.js'
  ]) {
    const expected = new URL('../assets/img/donors/eu-logo-480.webp', moduleUrl).href;
    assert.equal(resolveAppAsset('assets/img/donors/eu-logo-480.webp', moduleUrl), expected);
  }
});
test('dev images use the Vite root and external URLs stay unchanged', () => {
  assert.equal(
    resolveAppAsset('assets/img/test.webp', 'http://127.0.0.1:8080/src/jsx/helpers/asset.js', true),
    'http://127.0.0.1:8080/assets/img/test.webp'
  );
  assert.equal(
    resolveAppAsset('https://example.com/image.png', 'https://storage.unctad.org/2026-dmfas/js/app.js'),
    'https://example.com/image.png'
  );
});
