import { Picker } from '@react-native-picker/picker';
import { StyleSheet } from 'react-native';

import { UnitDefinition } from '@/lib/conversion/types';
import { useTheme } from '@/hooks/use-theme';

type UnitPickerProps = {
  units: UnitDefinition[];
  value: string;
  onChange: (value: string) => void;
};

export function UnitPicker({ units, value, onChange }: UnitPickerProps) {
  const theme = useTheme();

  return (
    <Picker
      selectedValue={value}
      onValueChange={onChange}
      style={[styles.picker, { color: theme.text, backgroundColor: theme.backgroundElement }]}
      dropdownIconColor={theme.text}>
      {units.map((unit) => (
        <Picker.Item key={unit.id} label={unit.label} value={unit.id} color={theme.text} />
      ))}
    </Picker>
  );
}

const styles = StyleSheet.create({
  picker: {
    flex: 1,
    borderRadius: 12,
  },
});
