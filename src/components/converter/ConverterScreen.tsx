import { ReactNode } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { UnitDefinition } from '@/lib/conversion/types';

import { ResultCard } from './ResultCard';
import { UnitPicker } from './UnitPicker';

type ConverterScreenProps = {
  title: string;
  units: UnitDefinition[];
  amount: string;
  onAmountChange: (value: string) => void;
  fromUnit: string;
  onFromUnitChange: (value: string) => void;
  toUnit: string;
  onToUnitChange: (value: string) => void;
  result: number | null;
  resultExtra?: ReactNode;
  banner?: ReactNode;
};

export function ConverterScreen({
  title,
  units,
  amount,
  onAmountChange,
  fromUnit,
  onFromUnitChange,
  toUnit,
  onToUnitChange,
  result,
  resultExtra,
  banner,
}: ConverterScreenProps) {
  const theme = useTheme();
  const fromLabel = units.find((u) => u.id === fromUnit)?.label ?? fromUnit;
  const toLabel = units.find((u) => u.id === toUnit)?.label ?? toUnit;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.flex}>
          <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>
              {title}
            </ThemedText>

            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected }]}
              keyboardType="numeric"
              placeholder="Enter value"
              placeholderTextColor={theme.textSecondary}
              value={amount}
              onChangeText={onAmountChange}
            />

            <ThemedView type="backgroundElement" style={styles.pickerRow}>
              <UnitPicker units={units} value={fromUnit} onChange={onFromUnitChange} />
              <ThemedText style={styles.arrow}>→</ThemedText>
              <UnitPicker units={units} value={toUnit} onChange={onToUnitChange} />
            </ThemedView>

            <ResultCard amount={amount} fromLabel={fromLabel} toLabel={toLabel} result={result} extra={resultExtra} />
          </ThemedView>
          {banner}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: Spacing.four,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.three,
    fontSize: 18,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.two,
  },
  arrow: {
    paddingHorizontal: Spacing.two,
  },
});
