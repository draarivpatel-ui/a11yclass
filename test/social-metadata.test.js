import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const imageUrl = 'https://aariv.xyz/a11yclass/screenshots/02-report-1440x900.png';
const imagePath = 'screenshots/02-report-1440x900.png';

function pngSize(path) {
  const bytes = readFileSync(path);
  assert.equal(bytes.subarray(1, 4).toString('ascii'), 'PNG', 'social image is a PNG');
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

test('social preview metadata uses an absolute committed PNG', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(html.includes(`<meta property="og:image" content="${imageUrl}">`));
  assert.ok(html.includes(`<meta name="twitter:image" content="${imageUrl}">`));
  assert.deepEqual(pngSize(imagePath), { width: 1440, height: 900 });
});

test('mobile print summary table wraps instead of forcing page overflow', () => {
  const css = readFileSync('styles.css', 'utf8');
  const browserCheck = readFileSync('scripts/browser-check.mjs', 'utf8');
  assert.match(css, /\.print-summary table \{[^}]*table-layout: fixed/s);
  assert.match(css, /\.print-summary th,\s*\.print-summary td \{[^}]*white-space: normal/s);
  assert.ok(browserCheck.includes('width: 390, height: 844'));
});
