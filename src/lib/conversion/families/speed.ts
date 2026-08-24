import { LinearUnitFamily } from '../types';

export const speedFamily: LinearUnitFamily = {
  kind: 'linear',
  id: 'speed',
  label: 'Speed',
  baseUnit: 'm/s',
  units: [
    { id: 'mps', label: 'Meters/sec', unitsPerBase: 1 },
    { id: 'kph', label: 'Km/h', unitsPerBase: 3.6 },
    { id: 'mph', label: 'Mph', unitsPerBase: 2.2369363 },
    { id: 'fps', label: 'Feet/sec', unitsPerBase: 3.2808399 },
    { id: 'knot', label: 'Knots', unitsPerBase: 1.9438445 },
  ],
};
