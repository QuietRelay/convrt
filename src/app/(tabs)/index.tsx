import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BannerAdSlot } from '@/components/converter/BannerAdSlot';
import { ConverterCard } from '@/components/home/ConverterCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

const CONVERTERS = [
  { href: '/converters/temperature', emoji: '🌡️', title: 'Temperature', subtitle: 'Fahrenheit, Celsius, Kelvin' },
  { href: '/converters/length', emoji: '📏', title: 'Length', subtitle: 'Miles, kilometers, feet, meters...' },
  { href: '/converters/weight', emoji: '⚖️', title: 'Weight', subtitle: 'Pounds, kilograms, ounces, stone' },
  { href: '/converters/speed', emoji: '🏎️', title: 'Speed', subtitle: 'Mph, km/h, knots, m/s' },
  { href: '/converters/currency', emoji: '💱', title: 'Currency', subtitle: 'Live exchange rates' },
];

export default function ConvertersListScreen() {
  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Convrt
        </ThemedText>
        <ThemedView style={styles.list}>
          {CONVERTERS.map((item) => (
            <ConverterCard key={item.href} {...item} />
          ))}
        </ThemedView>
      </ScrollView>
      <BannerAdSlot />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    fontSize: 34,
  },
  list: {
    gap: Spacing.two,
  },
});
