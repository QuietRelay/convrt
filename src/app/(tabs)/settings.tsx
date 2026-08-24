import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

const PRIVACY_POLICY_URL = 'https://quietrelay.github.io/convrt/privacy-policy/';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Settings
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.section}>
          <ThemedText type="smallBold">About</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Convrt is a quick unit converter for temperature, length, weight, speed, and currency.
          </ThemedText>
        </ThemedView>

        <ExternalLink href={PRIVACY_POLICY_URL} asChild>
          <Pressable style={({ pressed }) => pressed && styles.pressed}>
            <ThemedView type="backgroundElement" style={styles.section}>
              <ThemedText type="link">Privacy Policy</ThemedText>
            </ThemedView>
          </Pressable>
        </ExternalLink>

        <ThemedView type="backgroundElement" style={[styles.section, styles.disabled]}>
          <ThemedText type="smallBold">Remove Ads</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Coming soon.
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    fontSize: 34,
  },
  section: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
});
