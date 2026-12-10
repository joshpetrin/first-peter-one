import { Pressable, StyleSheet, View } from 'react-native';

import { ActionButton } from '@/components/controls';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useStudy } from '@/context/study-context';
import { nextVerse } from '@/lib/progress';
import { openPractice, openRead } from '@/lib/navigation';

export default function HomeScreen() {
  const { translation, translations, selectTranslation, progress, summary } = useStudy();
  const next = nextVerse(progress, translation.verses.length, 1);
  const finished = summary.memorized === summary.total && summary.total > 0;

  return (
    <Screen>
      <View style={styles.heading}>
        <ThemedText type="small" themeColor="accent" style={styles.kicker}>
          Bible study
        </ThemedText>
        <ThemedText type="title" accessibilityRole="header">
          1 Peter 1
        </ThemedText>
        <ThemedText themeColor="textSecondary">
          Memorize the chapter in a translation you choose. Twenty-five verses, kept on this device.
        </ThemedText>
      </View>

      <View style={styles.stats}>
        <Stat label="Memorized" value={summary.memorized} />
        <Stat label="Learning" value={summary.learning} />
        <Stat label="Not started" value={summary.notStarted} />
      </View>

      <ActionButton
        label={finished ? 'Review from verse 1' : `Practice verse ${next}`}
        onPress={() => openPractice(finished ? 1 : next)}
      />
      <ActionButton label="Read the chapter" tone="secondary" onPress={openRead} />

      <View style={styles.section}>
        <ThemedText type="smallBold">Translation</ThemedText>
        {translations.map((item) => {
          const selected = item.id === translation.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              aria-checked={selected}
              onPress={() => selectTranslation(item.id)}>
              <ThemedView type={selected ? 'backgroundSelected' : 'backgroundElement'} style={styles.translation}>
                <View style={styles.translationCopy}>
                  <ThemedText>{item.name}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.abbreviation} · {item.license}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.note}
                  </ThemedText>
                </View>
                {selected ? (
                  <ThemedText type="smallBold" themeColor="accent">
                    Selected
                  </ThemedText>
                ) : null}
              </ThemedView>
            </Pressable>
          );
        })}
      </View>

      <ThemedText type="small" themeColor="textSecondary">
        NIV, ESV, NASB, CSB, and NLT are copyrighted, so they are not included. Progress is stored
        separately for each translation.
      </ThemedText>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <ThemedView type="backgroundElement" style={styles.stat}>
      <ThemedText type="subtitle">{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: Spacing.two,
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  stats: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  stat: {
    flex: 1,
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  section: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  translation: {
    borderRadius: 16,
    padding: Spacing.three,
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  translationCopy: {
    flex: 1,
    gap: Spacing.one,
  },
});
