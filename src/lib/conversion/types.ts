export type UnitDefinition = {
  id: string;
  label: string;
};

export type LinearUnitDefinition = UnitDefinition & {
  unitsPerBase: number;
};

export type AffineUnitDefinition = UnitDefinition & {
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
};

export type LinearUnitFamily = {
  kind: 'linear';
  id: string;
  label: string;
  baseUnit: string;
  units: LinearUnitDefinition[];
};

export type AffineUnitFamily = {
  kind: 'affine';
  id: string;
  label: string;
  units: AffineUnitDefinition[];
};

export type UnitFamily = LinearUnitFamily | AffineUnitFamily;
