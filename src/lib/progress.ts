export type VerseStatus = 'new' | 'learning' | 'memorized';
export type MarkedStatus = Exclude<VerseStatus, 'new'>;

export type VerseProgress = {
  status: MarkedStatus;
  updatedAt: string;
};

export type ChapterProgress = Record<string, VerseProgress>;

export type ProgressCounts = {
  memorized: number;
  learning: number;
  notStarted: number;
  total: number;
};

export function statusOf(progress: ChapterProgress, verse: number): VerseStatus {
  return progress[String(verse)]?.status ?? 'new';
}

export function markVerse(
  progress: ChapterProgress,
  verse: number,
  status: MarkedStatus,
  updatedAt: string,
): ChapterProgress {
  return {
    ...progress,
    [String(verse)]: { status, updatedAt },
  };
}

export function counts(progress: ChapterProgress, verseCount: number): ProgressCounts {
  let memorized = 0;
  let learning = 0;

  for (let verse = 1; verse <= verseCount; verse++) {
    const status = statusOf(progress, verse);
    if (status === 'memorized') memorized += 1;
    else if (status === 'learning') learning += 1;
  }

  return {
    memorized,
    learning,
    notStarted: verseCount - memorized - learning,
    total: verseCount,
  };
}

/** Next verse that is not marked memorized, starting at `from` and wrapping once. */
export function nextVerse(progress: ChapterProgress, verseCount: number, from: number): number {
  if (verseCount < 1) return 1;
  const start = Math.min(Math.max(from, 1), verseCount);

  for (let offset = 0; offset < verseCount; offset++) {
    const verse = ((start - 1 + offset) % verseCount) + 1;
    if (statusOf(progress, verse) !== 'memorized') return verse;
  }

  return start;
}

export function parseProgress(raw: string): ChapterProgress {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};

  const progress: ChapterProgress = {};
  for (const [key, value] of Object.entries(data)) {
    if (!/^[1-9]\d*$/.test(key) || !value || typeof value !== 'object') continue;
    const status = (value as { status?: unknown }).status;
    const updatedAt = (value as { updatedAt?: unknown }).updatedAt;
    if ((status !== 'learning' && status !== 'memorized') || typeof updatedAt !== 'string') continue;
    progress[key] = { status, updatedAt };
  }

  return progress;
}
