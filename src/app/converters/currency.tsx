import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ConverterScreen } from '@/components/converter/ConverterScreen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { CURRENCIES } from '@/lib/currency/currencies';
import { useCurrencyConverter } from '@/lib/currency/useCurrencyConverter';

const units = CURRENCIES.map((c) => ({ id: c.code, label: `${c.code} — ${c.label}` }));

export default function CurrencyConverterScreen() {
  const {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    result,
    status,
    lastUpdated,
    isStale,
  } = useCurrencyConverter({ from: 'USD', to: 'CAD' });

  const resultExtra = <StatusLine status={status} lastUpdated={lastUpdated} isStale={isStale} />;

  return (
    <>
      <Stack.Screen options={{ title: 'Currency' }} />
      <ConverterScreen
        title="Currency"
        units={units}
        amount={amount}
        onAmountChange={setAmount}
        fromUnit={fromCurrency}
        onFromUnitChange={setFromCurrency}
        toUnit={toCurrency}
        onToUnitChange={setToCurrency}
        result={result}
        resultExtra={result !== null ? resultExtra : undefined}
      />
      {result === null && status !== 'loading' && (
        <ThemedText type="small" style={styles.error}>
          {status === 'error' ? 'Could not load exchange rates. Check your connection and try again.' : ' '}
        </ThemedText>
      )}
    </>
  );
}

function StatusLine({
  status,
  lastUpdated,
  isStale,
}: {
  status: string;
  lastUpdated: Date | null;
  isStale: boolean;
}) {
  if (status === 'loading') {
    return <ThemedText type="small">Fetching latest rates…</ThemedText>;
  }

  const timeLabel = lastUpdated ? lastUpdated.toLocaleString() : 'unknown';

  if (status === 'error-using-cache') {
    return <ThemedText type="small">Offline — showing rates from {timeLabel}</ThemedText>;
  }

  return (
    <ThemedText type="small">
      Rates last updated: {timeLabel}
      {isStale ? ' (may be outdated)' : ''}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  error: {
    textAlign: 'center',
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
});
