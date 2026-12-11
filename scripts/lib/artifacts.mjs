import fs from 'node:fs';
import path from 'node:path';

export function screenshotPath(filename = '') {
  const directory = path.resolve(process.env.TEST_ARTIFACTS_DIR || 'test-artifacts');
  fs.mkdirSync(directory, { recursive: true });
  return path.join(directory, filename);
}
