import { Stack, useLocalSearchParams } from 'expo-router';

import { ConverterScreen } from '@/components/converter/ConverterScreen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getTemperatureMood, unitFamilies } from '@/lib/conversion/families';
import { useUnitConverter } from '@/lib/conversion/useUnitConverter';

const DEFAULTS: Record<string, { from: string; to: string }> = {
  length: { from: 'mi', to: 'km' },
  weight: { from: 'lb', to: 'kg' },
  speed: { from: 'mph', to: 'kph' },
  temperature: { from: 'F', to: 'C' },
};

const FALLBACK_FAMILY = unitFamilies.length;

export default function UnitConverterScreen() {
  const { unit } = useLocalSearchParams<{ unit: string }>();
  const family = (unit ? unitFamilies[unit] : undefined) ?? FALLBACK_FAMILY;

  const { amount, setAmount, fromUnit, setFromUnit, toUnit, setToUnit, result, units } = useUnitConverter(
    family,
    DEFAULTS[family.id] ?? { from: family.units[0].id, to: family.units[1].id }
  );

  if (!unit || !unitFamilies[unit]) {
    return (
      <ThemedView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ThemedText>Unknown converter: {unit}</ThemedText>
      </ThemedView>
    );
  }

  const resultExtra =
    family.id === 'temperature' && result !== null ? (
      <ThemedText type="small">{formatTemperatureMood(result, toUnit)}</ThemedText>
    ) : undefined;

  return (
    <>
      <Stack.Screen options={{ title: family.label }} />
      <ConverterScreen
        title={family.label}
        units={units}
        amount={amount}
        onAmountChange={setAmount}
        fromUnit={fromUnit}
        onFromUnitChange={setFromUnit}
        toUnit={toUnit}
        onToUnitChange={setToUnit}
        result={result}
        resultExtra={resultExtra}
      />
    </>
  );
}

function formatTemperatureMood(result: number, toUnit: string): string {
  const celsius = toUnit === 'C' ? result : toUnit === 'F' ? ((result - 32) * 5) / 9 : result - 273.15;
  const mood = getTemperatureMood(celsius);
  return `${mood.emoji} ${mood.message}`;
}
