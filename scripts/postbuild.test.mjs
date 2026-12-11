import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./postbuild.js', import.meta.url));
test('release versions cover shared chunks and images, remain stable without changes, and ignore local builds', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dmfas-version-'));
  try {
    for (const p of ['public/assets', 'dist/assets', 'dist/js', 'dist/css', 'scripts'])
      fs.mkdirSync(path.join(dir, p), { recursive: true });
    const put = (p, s) => fs.writeFileSync(path.join(dir, p), s);
    put('public/assets/drupal-app.home.json', JSON.stringify({ index: '../home.html', version: '1' }));
    put(
      'dist/home.html',
      '<script type="module" src="./js/home.js"></script><link rel="stylesheet" href="./css/theme.css">'
    );
    put('dist/js/home.js', 'import "./shared.js";');
    put('dist/js/shared.js', 'old');
    put('dist/css/theme.css', 'body{}');
    put('dist/assets/photo.webp', 'image-one');
    const version = () => JSON.parse(fs.readFileSync(path.join(dir, 'public/assets/drupal-app.home.json'))).version;
    const run = (release = false) => {
      const result = spawnSync(process.execPath, [script, ...(release ? ['--release'] : [])], {
        cwd: dir,
        encoding: 'utf8'
      });
      assert.equal(result.status, 0, result.stderr);
      assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'dist/assets/drupal-app.home.json'))).version, version());
    };
    run();
    assert.equal(version(), '1');
    run(true);
    assert.equal(version(), '2');
    run(true);
    assert.equal(version(), '2');
    put('dist/js/shared.js', 'new');
    run();
    assert.equal(version(), '2');
    run(true);
    assert.equal(version(), '3');
    put('dist/assets/photo.webp', 'image-two');
    run(true);
    assert.equal(version(), '4');
    run(true);
    assert.equal(version(), '4');
  } finally {
    assert.equal(path.dirname(path.resolve(dir)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(dir).startsWith('dmfas-version-'));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
