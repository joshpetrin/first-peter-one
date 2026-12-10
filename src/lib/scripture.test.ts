import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '../data');

for (const id of ['web', 'kjv', 'asv']) {
  test(`${id} contains 1 Peter 1:1-25`, () => {
    const translation = JSON.parse(readFileSync(join(dataDir, `${id}.json`), 'utf8')) as {
      verses: { verse: number; text: string }[];
    };

    assert.equal(translation.verses.length, 25);
    translation.verses.forEach((verse, index) => {
      assert.equal(verse.verse, index + 1);
      assert.equal(verse.text, verse.text.trim());
      assert.equal(verse.text.includes('  '), false);
      assert.equal(verse.text.includes('Blessedbethe'), false);
      assert.ok(verse.text.length > 20);
    });
  });
}

test('the American Standard feed’s missing space stays repaired', () => {
  const asv = JSON.parse(readFileSync(join(dataDir, 'asv.json'), 'utf8')) as {
    verses: { text: string }[];
  };
  assert.equal(
    asv.verses[2]?.text.startsWith('Blessed be the God and Father'),
    true,
  );
});
