export type RatesResponse = {
  base: string;
  date: string;
  rates: Record<string, number>;
};

export async function fetchRates(base: string): Promise<RatesResponse> {
  const response = await fetch(`https://api.frankfurter.app/latest?from=${encodeURIComponent(base)}`);
  if (!response.ok) {
    throw new Error(`Frankfurter request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!data || typeof data.rates !== 'object') {
    throw new Error('Frankfurter response did not contain rates');
  }

  return { base, date: data.date, rates: { ...data.rates, [base]: 1 } };
}
