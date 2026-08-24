import { AffineUnitFamily } from '../types';

export const temperatureFamily: AffineUnitFamily = {
  kind: 'affine',
  id: 'temperature',
  label: 'Temperature',
  units: [
    {
      id: 'F',
      label: 'Fahrenheit',
      toBase: (f) => ((f - 32) * 5) / 9,
      fromBase: (c) => (c * 9) / 5 + 32,
    },
    {
      id: 'C',
      label: 'Celsius',
      toBase: (c) => c,
      fromBase: (c) => c,
    },
    {
      id: 'K',
      label: 'Kelvin',
      toBase: (k) => k - 273.15,
      fromBase: (c) => c + 273.15,
    },
  ],
};

export function getTemperatureMood(celsius: number): { emoji: string; message: string } {
  if (celsius >= 38) return { emoji: '🥵', message: 'Scorching — stay hydrated!' };
  if (celsius >= 27) return { emoji: '☀️', message: 'Great day for the beach!' };
  if (celsius >= 18) return { emoji: '🌤️', message: 'Perfect hoodie weather.' };
  if (celsius >= 10) return { emoji: '🍂', message: 'Cool and breezy.' };
  if (celsius >= 0) return { emoji: '🧥', message: 'Bundle up!' };
  return { emoji: '🥶', message: "Freezing — it's brutal out there." };
}
