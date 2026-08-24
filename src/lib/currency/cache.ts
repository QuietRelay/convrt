import AsyncStorage from '@react-native-async-storage/async-storage';

import { RatesResponse } from './api';

type CachedRates = RatesResponse & { fetchedAt: string };

const KEY_PREFIX = 'convrt.currency.rates.';

export async function readCachedRates(base: string): Promise<CachedRates | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY_PREFIX + base);
    if (!raw) return null;
    return JSON.parse(raw) as CachedRates;
  } catch {
    return null;
  }
}

export async function writeCachedRates(rates: RatesResponse): Promise<void> {
  const cached: CachedRates = { ...rates, fetchedAt: new Date().toISOString() };
  try {
    await AsyncStorage.setItem(KEY_PREFIX + rates.base, JSON.stringify(cached));
  } catch {
    // Non-fatal: caching is best-effort.
  }
}
