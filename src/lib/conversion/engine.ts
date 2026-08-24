import { UnitFamily } from './types';

function findUnit<T extends { id: string }>(units: T[], id: string): T {
  const unit = units.find((u) => u.id === id);
  if (!unit) {
    throw new Error(`Unknown unit id "${id}" for this family`);
  }
  return unit;
}

export function convert(family: UnitFamily, value: number, fromId: string, toId: string): number {
  if (family.kind === 'linear') {
    const from = findUnit(family.units, fromId);
    const to = findUnit(family.units, toId);
    return (value / from.unitsPerBase) * to.unitsPerBase;
  }

  const from = findUnit(family.units, fromId);
  const to = findUnit(family.units, toId);
  return to.fromBase(from.toBase(value));
}
