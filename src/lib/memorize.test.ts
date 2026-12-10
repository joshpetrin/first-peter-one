import assert from 'node:assert/strict';
import test from 'node:test';

import {
  firstLetterHint,
  hashSeed,
  hiddenWordIndexes,
  joinTokens,
  tokenize,
} from './memorize.ts';

test('tokens join back into the original verse', () => {
  const text = 'Father, who without respect of persons judgeth according to every man’s work.';
  assert.equal(joinTokens(tokenize(text)), text);
});

test('the same seed hides the same words', () => {
  const words = Array.from({ length: 30 }, (_, index) => (index % 2 === 0 ? 'mercy' : 'hopeful'));
  const first = hiddenWordIndexes(words, 'medium', 42);
  const second = hiddenWordIndexes(words, 'medium', 42);
  assert.deepEqual(first, second);
  assert.equal(new Set(first).size, first.length);
});

test('harder drills hide more words', () => {
  const words = Array.from({ length: 30 }, (_, index) => (index % 2 === 0 ? 'mercy' : 'hopeful'));
  const seed = hashSeed(['web', 3, 'drill']);
  const easy = hiddenWordIndexes(words, 'easy', seed);
  const medium = hiddenWordIndexes(words, 'medium', seed);
  const hard = hiddenWordIndexes(words, 'hard', seed);

  assert.ok(easy.length < medium.length);
  assert.ok(medium.length < hard.length);
  assert.equal(hard.length, words.length);
  assert.ok(easy.every((index) => index >= 0 && index < words.length));
});

test('first-letter hints keep the initial and cap the length', () => {
  assert.equal(firstLetterHint('a'), 'a');
  assert.equal(firstLetterHint('Christ'), 'C·····');
  assert.equal(firstLetterHint('incorruptible'), 'i······');
});
