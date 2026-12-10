import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton, ChoiceBar } from '@/components/controls';
import { Drill } from '@/components/drill';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useStudy } from '@/context/study-context';
import type { DrillLevel, DrillMode } from '@/lib/memorize';
import { nextVerse, statusOf } from '@/lib/progress';

const MODES: readonly { value: DrillMode; label: string }[] = [
  { value: 'words', label: 'Blanks' },
  { value: 'letters', label: 'Letters' },
  { value: 'cover', label: 'Cover' },
];

const LEVELS: readonly { value: DrillLevel; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const STATUS_LABEL = {
  new: 'Not started',
  learning: 'Learning',
  memorized: 'Memorized',
} as const;

function verseParam(value: string | string[] | undefined, count: number): number | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const verse = Number(raw);
  if (Number.isInteger(verse) && verse >= 1 && verse <= count) return verse;
  return null;
}

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ verse?: string; nonce?: string }>();
  const { translation, progress, markVerse } = useStudy();
  const count = translation.verses.length;
  const requested = verseParam(params.verse, count);
  const nonce = Array.isArray(params.nonce) ? params.nonce[0] : params.nonce;
  const requestKey = `${nonce ?? ''}:${requested ?? ''}`;
  const [verseNumber, setVerseNumber] = useState(() => requested ?? nextVerse(progress, count, 1));
  const [seenRequest, setSeenRequest] = useState(requestKey);
  const [mode, setMode] = useState<DrillMode>('words');
  const [level, setLevel] = useState<DrillLevel>('medium');
  const [round, setRound] = useState(0);

  if (requestKey !== seenRequest) {
    setSeenRequest(requestKey);
    if (requested != null) setVerseNumber(requested);
  }

  const verse = translation.verses.find((item) => item.verse === verseNumber);
  if (!verse) return null;

  const status = statusOf(progress, verse.verse);

  function go(delta: number) {
    setVerseNumber((current) => ((current - 1 + delta + count) % count) + 1);
  }

  return (
    <ThemedView style={styles.fill}>
      <View
        style={[
          styles.column,
          {
            paddingTop: insets.top + Spacing.three,
            paddingBottom: insets.bottom + BottomTabInset,
          },
        ]}>
        <View style={styles.heading}>
          <ThemedText type="subtitle" accessibilityRole="header">
            1 Peter 1:{verse.verse}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {translation.abbreviation} · verse {verse.verse} of {count} · {STATUS_LABEL[status]}
          </ThemedText>
        </View>

        <ChoiceBar label="Practice" value={mode} options={MODES} onChange={setMode} />
        {mode === 'words' ? (
          <ChoiceBar label="How many blanks" value={level} options={LEVELS} onChange={setLevel} />
        ) : null}

        <ScrollView style={styles.drill} contentContainerStyle={styles.drillContent}>
          <Drill
            key={`${translation.id}-${verse.verse}-${mode}-${level}-${round}`}
            text={verse.text}
            mode={mode}
            level={level}
            round={round}
            translationId={translation.id}
            verseNumber={verse.verse}
            onShuffle={() => setRound((current) => current + 1)}
          />
        </ScrollView>

        <View style={styles.actions}>
          <View style={styles.row}>
            <ActionButton label="Previous" tone="secondary" onPress={() => go(-1)} />
            <ActionButton label="Next" tone="secondary" onPress={() => go(1)} />
          </View>
          <View style={styles.row}>
            <ActionButton label="Still learning" tone="secondary" onPress={() => markVerse(verse.verse, 'learning')} />
            <ActionButton label="Memorized" onPress={() => markVerse(verse.verse, 'memorized')} />
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            You mark the verse. The app does not listen or grade you.
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  column: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  heading: {
    gap: Spacing.one,
  },
  drill: {
    flex: 1,
  },
  drillContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  actions: {
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
});
