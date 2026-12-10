import assert from 'node:assert/strict';
import test from 'node:test';

import { counts, markVerse, nextVerse, parseProgress, statusOf } from './progress.ts';

test('marks a verse and counts the chapter', () => {
  let progress = markVerse({}, 3, 'learning', '2026-12-07T00:00:00.000Z');
  progress = markVerse(progress, 4, 'memorized', '2026-12-07T00:00:00.000Z');

  assert.equal(statusOf(progress, 3), 'learning');
  assert.equal(statusOf(progress, 1), 'new');
  assert.deepEqual(counts(progress, 25), {
    memorized: 1,
    learning: 1,
    notStarted: 23,
    total: 25,
  });
});

test('review skips memorized verses and wraps', () => {
  let progress = {};
  for (let verse = 1; verse <= 25; verse++) {
    if (verse !== 9) progress = markVerse(progress, verse, 'memorized', '2026-12-07T00:00:00.000Z');
  }

  assert.equal(nextVerse(progress, 25, 1), 9);
  assert.equal(nextVerse(progress, 25, 10), 9);
});

test('a fully memorized chapter reviews from the requested verse', () => {
  let progress = {};
  for (let verse = 1; verse <= 25; verse++) {
    progress = markVerse(progress, verse, 'memorized', '2026-12-07T00:00:00.000Z');
  }
  assert.equal(nextVerse(progress, 25, 6), 6);
});

test('stored progress drops malformed entries', () => {
  const raw = JSON.stringify({
    '1': { status: 'memorized', updatedAt: '2026-12-07T00:00:00.000Z' },
    '2': { status: 'done', updatedAt: '2026-12-07T00:00:00.000Z' },
    '0': { status: 'learning', updatedAt: '2026-12-07T00:00:00.000Z' },
    note: 'nope',
  });

  assert.deepEqual(parseProgress(raw), {
    '1': { status: 'memorized', updatedAt: '2026-12-07T00:00:00.000Z' },
  });
  assert.deepEqual(parseProgress('not json'), {});
});
