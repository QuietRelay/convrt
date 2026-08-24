import { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type ResultCardProps = {
  amount: string;
  fromLabel: string;
  toLabel: string;
  result: number | null;
  extra?: ReactNode;
};

export function ResultCard({ amount, fromLabel, toLabel, result, extra }: ResultCardProps) {
  if (result === null) return null;

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="subtitle" style={styles.text}>
        {amount} {fromLabel} = {formatResult(result)} {toLabel}
      </ThemedText>
      {extra}
    </ThemedView>
  );
}

function formatResult(value: number): string {
  return Number(value.toFixed(4)).toString();
}

const styles = StyleSheet.create({
  card: {
    marginTop: Spacing.four,
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
  },
});
