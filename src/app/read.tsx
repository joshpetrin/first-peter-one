import { Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Scripture } from '@/components/scripture';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useStudy } from '@/context/study-context';
import { openPractice } from '@/lib/navigation';

export default function ReadScreen() {
  const { translation } = useStudy();

  return (
    <Screen>
      <View style={styles.heading}>
        <ThemedText type="subtitle" accessibilityRole="header">
          Read
        </ThemedText>
        <ThemedText themeColor="textSecondary">
          {translation.name}. Tap a verse to practice it.
        </ThemedText>
      </View>
      {translation.verses.map((verse) => (
        <Pressable
          key={verse.verse}
          accessibilityRole="button"
          accessibilityLabel={`Practice 1 Peter 1 verse ${verse.verse}`}
          onPress={() => openPractice(verse.verse)}
          style={styles.verse}>
          <ThemedText type="smallBold" themeColor="accent" style={styles.number}>
            {verse.verse}
          </ThemedText>
          <View style={styles.text}>
            <Scripture>{verse.text}</Scripture>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: Spacing.one,
    marginBottom: Spacing.two,
  },
  verse: {
    flexDirection: 'row',
    gap: Spacing.three,
    alignItems: 'flex-start',
  },
  number: {
    width: 28,
    textAlign: 'right',
    marginTop: 6,
  },
  text: {
    flex: 1,
  },
});
