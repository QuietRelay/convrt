import { LinearUnitFamily } from '../types';

export const lengthFamily: LinearUnitFamily = {
  kind: 'linear',
  id: 'length',
  label: 'Length',
  baseUnit: 'm',
  units: [
    { id: 'mm', label: 'Millimeters', unitsPerBase: 1000 },
    { id: 'cm', label: 'Centimeters', unitsPerBase: 100 },
    { id: 'm', label: 'Meters', unitsPerBase: 1 },
    { id: 'km', label: 'Kilometers', unitsPerBase: 0.001 },
    { id: 'in', label: 'Inches', unitsPerBase: 39.3700787 },
    { id: 'ft', label: 'Feet', unitsPerBase: 3.2808399 },
    { id: 'yd', label: 'Yards', unitsPerBase: 1.0936133 },
    { id: 'mi', label: 'Miles', unitsPerBase: 0.0006213712 },
  ],
};
