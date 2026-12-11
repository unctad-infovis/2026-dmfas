import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// Point each Drupal manifest at the scripts and stylesheets Vite actually emitted.
//
// Versions change only for production releases (`npm run release`, run by `npm run deploy`):
// a release increases a manifest's version when its files differ from the last release.
// Entry scripts keep stable names. Fingerprint the complete deployable build so shared
// chunks and runtime images are covered too. Local builds never change versions.
// The first recorded release advances the existing version, which may already be deployed.
const RELEASE = process.argv.includes('--release');
const SOURCE_DIR = 'public/assets';
const RELEASED = 'scripts/released-fingerprints.json';
const assetPaths = (html, pattern) => [...html.matchAll(pattern)].map(match => `../${match[1].replace(/^\.\//, '')}`);
const buildFingerprint = () => {
  const files = [];
  const collect = directory => {
    if (!fs.existsSync(directory)) return;
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) collect(file);
      else if (!file.endsWith('.map') && !/^drupal-app.*\.json$/.test(entry.name)) files.push(file);
    }
  };
  for (const directory of ['js', 'css', 'assets']) collect(path.join('dist', directory));
  const hash = createHash('sha256');
  for (const file of files.sort())
    hash
      .update(path.relative('dist', file).replaceAll(path.sep, '/'))
      .update('\0')
      .update(fs.readFileSync(file))
      .update('\0');
  return hash.digest('hex');
};
const fingerprint = RELEASE ? buildFingerprint() : null;
const released = fs.existsSync(RELEASED) ? JSON.parse(fs.readFileSync(RELEASED, 'utf8')) : {};

for (const file of fs.readdirSync(SOURCE_DIR).filter(name => /^drupal-app.*\.json$/.test(name))) {
  const source = path.join(SOURCE_DIR, file);
  const manifest = JSON.parse(fs.readFileSync(source, 'utf8'));
  const html = fs.readFileSync(path.join('dist', path.basename(manifest.index)), 'utf8');
  const js = assetPaths(html, /<script[^>]*\ssrc="([^"]+)"/g);
  const css = assetPaths(html, /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g);
  if (!js.length) throw new Error(`${file}: no entry script found in ${manifest.index}`);
  Object.assign(manifest, { js, css });

  let status = 'local build, version unchanged';
  if (RELEASE) {
    const current = fingerprint;
    if (released[file] === current) status = 'no changes since last release';
    else {
      manifest.version = String((Number(manifest.version) || 0) + 1);
      status = released[file] ? 'new release' : 'first recorded release; existing version advanced';
    }
    released[file] = current;
  }

  const json = `${JSON.stringify(manifest, null, 2)}\n`;
  fs.writeFileSync(source, json);
  fs.writeFileSync(path.join('dist/assets', file), json);
  console.log(`${file}: version ${manifest.version} (${status})`);
}
if (RELEASE) fs.writeFileSync(RELEASED, `${JSON.stringify(released, null, 2)}\n`);
