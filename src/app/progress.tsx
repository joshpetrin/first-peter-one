import { Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useStudy } from '@/context/study-context';
import { useTheme } from '@/hooks/use-theme';
import { openPractice } from '@/lib/navigation';
import { statusOf, type VerseStatus } from '@/lib/progress';

const LABEL: Record<VerseStatus, string> = {
  new: 'Not started',
  learning: 'Learning',
  memorized: 'Memorized',
};

export default function ProgressScreen() {
  const theme = useTheme();
  const { translation, progress, summary } = useStudy();

  return (
    <Screen>
      <View style={styles.heading}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Progress
        </ThemedText>
        <ThemedText themeColor="textSecondary">
          {summary.memorized} of {summary.total} memorized in the {translation.abbreviation}. Tap a
          verse to practice it.
        </ThemedText>
      </View>
      <View style={styles.grid}>
        {translation.verses.map((verse) => {
          const status = statusOf(progress, verse.verse);
          const color =
            status === 'memorized' ? theme.learned : status === 'learning' ? theme.learning : theme.textSecondary;
          return (
            <Pressable
              key={verse.verse}
              accessibilityRole="button"
              accessibilityLabel={`Verse ${verse.verse}, ${LABEL[status]}`}
              onPress={() => openPractice(verse.verse)}
              style={styles.cellWrap}>
              <ThemedView
                type="backgroundElement"
                style={[styles.cell, { borderColor: status === 'new' ? theme.border : color }]}>
                <ThemedText type="smallBold" style={{ color }}>
                  {verse.verse}
                </ThemedText>
              </ThemedView>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legend}>
        <Legend color={theme.textSecondary} label="Not started" />
        <Legend color={theme.learning} label="Learning" />
        <Legend color={theme.learned} label="Memorized" />
      </View>
    </Screen>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.swatch, { backgroundColor: color }]} />
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: Spacing.one,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  cellWrap: {
    width: '20%',
    padding: 4,
  },
  cell: {
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  swatch: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
