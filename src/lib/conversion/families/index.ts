import { UnitFamily } from '../types';
import { lengthFamily } from './length';
import { speedFamily } from './speed';
import { temperatureFamily } from './temperature';
import { weightFamily } from './weight';

export const unitFamilies: Record<string, UnitFamily> = {
  length: lengthFamily,
  weight: weightFamily,
  speed: speedFamily,
  temperature: temperatureFamily,
};

export { lengthFamily, weightFamily, speedFamily, temperatureFamily };
export { getTemperatureMood } from './temperature';
