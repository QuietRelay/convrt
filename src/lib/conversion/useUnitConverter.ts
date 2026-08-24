import { useMemo, useState } from 'react';

import { convert } from './engine';
import { UnitFamily } from './types';

export function useUnitConverter(family: UnitFamily, defaults: { from: string; to: string }) {
  const [amount, setAmount] = useState('');
  const [fromUnit, setFromUnit] = useState(defaults.from);
  const [toUnit, setToUnit] = useState(defaults.to);

  const result = useMemo(() => {
    const value = parseFloat(amount);
    if (Number.isNaN(value)) return null;
    return convert(family, value, fromUnit, toUnit);
  }, [family, amount, fromUnit, toUnit]);

  return { amount, setAmount, fromUnit, setFromUnit, toUnit, setToUnit, result, units: family.units };
}
