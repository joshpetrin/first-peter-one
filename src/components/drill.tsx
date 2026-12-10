import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/components/controls';
import { useScriptureStyle } from '@/components/scripture';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  firstLetterHint,
  hashSeed,
  hiddenWordIndexes,
  tokenize,
  type DrillLevel,
  type DrillMode,
} from '@/lib/memorize';

export function Drill({
  text,
  mode,
  level,
  round,
  translationId,
  verseNumber,
  onShuffle,
}: {
  text: string;
  mode: DrillMode;
  level: DrillLevel;
  round: number;
  translationId: string;
  verseNumber: number;
  onShuffle: () => void;
}) {
  const theme = useTheme();
  const scripture = useScriptureStyle();
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set());
  const [covered, setCovered] = useState(true);
  const tokens = useMemo(() => tokenize(text), [text]);
  const hidden = useMemo(() => {
    const words = tokens.filter((token) => token.isWord).map((token) => token.text);
    return new Set(hiddenWordIndexes(words, level, hashSeed([translationId, verseNumber, level, round])));
  }, [tokens, level, translationId, verseNumber, round]);

  if (mode === 'cover' && covered) {
    return (
      <View style={styles.stack}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText>Say this verse aloud without looking.</ThemedText>
        </ThemedView>
        <ActionButton label="Reveal" onPress={() => setCovered(false)} />
      </View>
    );
  }

  return (
    <View style={styles.stack}>
      <ThemedView type="backgroundElement" style={styles.card}>
        <Text style={scripture}>
          {tokens.map((token, index) => {
            const key = token.isWord ? `word-${token.wordIndex}` : `gap-${index}`;
            const prompt =
              token.isWord &&
              !revealed.has(token.wordIndex) &&
              (mode === 'letters' || (mode === 'words' && hidden.has(token.wordIndex)));

            if (!prompt) return <Text key={key}>{token.text}</Text>;

            const label = mode === 'letters' ? firstLetterHint(token.text) : '_'.repeat(Math.min(token.text.length, 14));
            return (
              <Text
                key={key}
                accessibilityRole="button"
                accessibilityLabel="Hidden word. Tap to reveal it."
                onPress={() => {
                  setRevealed((current) => {
                    const next = new Set(current);
                    next.add(token.wordIndex);
                    return next;
                  });
                }}
                style={{ color: theme.accent }}>
                {label}
              </Text>
            );
          })}
        </Text>
      </ThemedView>
      {mode === 'words' ? (
        <Pressable accessibilityRole="button" onPress={onShuffle} style={styles.textButton}>
          <ThemedText type="small" themeColor="accent">
            New blanks
          </ThemedText>
        </Pressable>
      ) : null}
      {mode === 'letters' && revealed.size > 0 ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => setRevealed(new Set())}
          style={styles.textButton}>
          <ThemedText type="small" themeColor="accent">
            Hide the words
          </ThemedText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: Spacing.two,
  },
  card: {
    borderRadius: 18,
    padding: Spacing.four,
    minHeight: 160,
    justifyContent: 'center',
  },
  textButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
});
