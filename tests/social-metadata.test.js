'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const imageUrl = 'https://aariv.xyz/grandma-ledger/docs/og-preview.png';

test('social preview metadata uses an absolute committed 1200 by 630 PNG', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes(`<meta property="og:image" content="${imageUrl}">`));
  assert.ok(html.includes(`<meta name="twitter:image" content="${imageUrl}">`));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));

  const png = fs.readFileSync(path.join(root, 'docs', 'og-preview.png'));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});
