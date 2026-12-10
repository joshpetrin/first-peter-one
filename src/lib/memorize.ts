export type DrillMode = 'words' | 'letters' | 'cover';
export type DrillLevel = 'easy' | 'medium' | 'hard';

export type Token = {
  /** Position among word tokens. Whitespace and punctuation use -1. */
  wordIndex: number;
  text: string;
  isWord: boolean;
};

const TOKEN = /[A-Za-z0-9'’]+|[^A-Za-z0-9'’]+/g;

export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let wordIndex = 0;

  for (const part of text.match(TOKEN) ?? []) {
    const isWord = /^[A-Za-z0-9'’]+$/.test(part);
    tokens.push({
      wordIndex: isWord ? wordIndex++ : -1,
      text: part,
      isWord,
    });
  }

  return tokens;
}

export function joinTokens(tokens: readonly Token[]): string {
  return tokens.map((token) => token.text).join('');
}

export function hashSeed(parts: readonly (string | number)[]): number {
  let hash = 2166136261;
  const value = parts.join('\u0000');
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(indexes: readonly number[], rng: () => number): number[] {
  const order = indexes.slice();
  for (let index = order.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(rng() * (index + 1));
    const current = order[index];
    const swap = order[swapIndex];
    if (current === undefined || swap === undefined) continue;
    order[index] = swap;
    order[swapIndex] = current;
  }
  return order;
}

/** Word indexes to hide. The same seed always hides the same words. */
export function hiddenWordIndexes(
  words: readonly string[],
  level: DrillLevel,
  seed: number,
): number[] {
  if (words.length === 0) return [];

  const minimumLength = level === 'easy' ? 4 : level === 'medium' ? 3 : 1;
  let candidates = words
    .map((word, index) => ({ word, index }))
    .filter(({ word }) => word.length >= minimumLength)
    .map(({ index }) => index);

  if (candidates.length === 0) {
    candidates = words.map((_, index) => index);
  }

  const ratio = level === 'easy' ? 0.34 : level === 'medium' ? 0.62 : 1;
  const target = level === 'hard' ? candidates.length : Math.max(1, Math.round(candidates.length * ratio));
  const picked = shuffle(candidates, mulberry32(seed)).slice(0, Math.min(target, candidates.length));
  return picked.sort((left, right) => left - right);
}

export function firstLetterHint(word: string): string {
  const chars = Array.from(word);
  const first = chars[0];
  if (!first || chars.length <= 1) return word;
  return first + '·'.repeat(Math.min(chars.length - 1, 6));
}
