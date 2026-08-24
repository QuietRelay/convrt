import { LinearUnitFamily } from '../types';

export const weightFamily: LinearUnitFamily = {
  kind: 'linear',
  id: 'weight',
  label: 'Weight',
  baseUnit: 'kg',
  units: [
    { id: 'g', label: 'Grams', unitsPerBase: 1000 },
    { id: 'kg', label: 'Kilograms', unitsPerBase: 1 },
    { id: 'oz', label: 'Ounces', unitsPerBase: 35.2739619 },
    { id: 'lb', label: 'Pounds', unitsPerBase: 2.2046226 },
    { id: 'st', label: 'Stone', unitsPerBase: 0.1574731 },
  ],
};
