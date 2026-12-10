import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import {
  counts,
  markVerse as applyMark,
  type ChapterProgress,
  type MarkedStatus,
  type ProgressCounts,
} from '@/lib/progress';
import { loadProgress, loadTranslationId, saveProgress, saveTranslationId } from '@/lib/storage';
import { DEFAULT_TRANSLATION_ID, getTranslation, translations } from '@/lib/translations';
import type { Translation } from '@/lib/types';

type StudyContextValue = {
  ready: boolean;
  translation: Translation;
  translations: readonly Translation[];
  selectTranslation: (id: string) => void;
  progress: ChapterProgress;
  markVerse: (verse: number, status: MarkedStatus) => void;
  summary: ProgressCounts;
};

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: ReactNode }) {
  const [translationId, setTranslationId] = useState(DEFAULT_TRANSLATION_ID);
  const [progress, setProgress] = useState<ChapterProgress>({});
  const [ready, setReady] = useState(false);
  const translationIdRef = useRef(translationId);
  const progressRef = useRef(progress);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const storedId = await loadTranslationId();
      const next = getTranslation(storedId);
      const storedProgress = await loadProgress(next.id);
      if (storedId !== next.id) await saveTranslationId(next.id);
      if (cancelled) return;
      translationIdRef.current = next.id;
      progressRef.current = storedProgress;
      setTranslationId(next.id);
      setProgress(storedProgress);
      setReady(true);
    }

    load().catch(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const translation = getTranslation(translationId);

  const selectTranslation = (id: string) => {
    const next = translations.find((item) => item.id === id);
    if (!next || next.id === translationIdRef.current) return;
    translationIdRef.current = next.id;
    progressRef.current = {};
    setTranslationId(next.id);
    setProgress({});
    void saveTranslationId(next.id);
    void loadProgress(next.id).then((stored) => {
      if (translationIdRef.current !== next.id) return;
      progressRef.current = stored;
      setProgress(stored);
    });
  };

  const markVerse = (verse: number, status: MarkedStatus) => {
    const id = translationIdRef.current;
    const next = applyMark(progressRef.current, verse, status, new Date().toISOString());
    progressRef.current = next;
    setProgress(next);
    void saveProgress(id, next);
  };

  const value: StudyContextValue = {
    ready,
    translation,
    translations,
    selectTranslation,
    progress,
    markVerse,
    summary: counts(progress, translation.verses.length),
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const value = useContext(StudyContext);
  if (!value) {
    throw new Error('useStudy must be used within StudyProvider.');
  }
  return value;
}
