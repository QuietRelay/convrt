import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type ConverterCardProps = {
  href: string;
  emoji: string;
  title: string;
  subtitle: string;
};

export function ConverterCard({ href, emoji, title, subtitle }: ConverterCardProps) {
  return (
    <Link href={href as never} asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.emoji}>{emoji}</ThemedText>
          <ThemedView style={styles.textGroup}>
            <ThemedText type="smallBold">{title}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {subtitle}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  emoji: {
    fontSize: 28,
  },
  textGroup: {
    gap: 2,
  },
  pressed: {
    opacity: 0.7,
  },
});
