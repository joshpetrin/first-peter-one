import AsyncStorage from '@react-native-async-storage/async-storage';

import { parseProgress, type ChapterProgress } from '@/lib/progress';

const TRANSLATION_KEY = 'first-peter-one.v1.translation';

function progressKey(translationId: string) {
  return `first-peter-one.v1.progress.${translationId}`;
}

export async function loadTranslationId(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(TRANSLATION_KEY);
  } catch {
    return null;
  }
}

export async function saveTranslationId(id: string): Promise<void> {
  try {
    await AsyncStorage.setItem(TRANSLATION_KEY, id);
  } catch {
    // The choice still applies for this session when the device cannot store it.
  }
}

export async function loadProgress(translationId: string): Promise<ChapterProgress> {
  try {
    const raw = await AsyncStorage.getItem(progressKey(translationId));
    if (!raw) return {};
    return parseProgress(raw);
  } catch {
    return {};
  }
}

export async function saveProgress(translationId: string, progress: ChapterProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(progressKey(translationId), JSON.stringify(progress));
  } catch {
    // The mark still shows until the app closes.
  }
}
