import { useEffect, useMemo, useState } from 'react';

import { fetchRates } from './api';
import { readCachedRates, writeCachedRates } from './cache';

export type CurrencyStatus = 'loading' | 'ready' | 'error-using-cache' | 'error';

const STALE_AFTER_MS = 60 * 60 * 1000; // 1 hour

export function useCurrencyConverter(defaults: { from: string; to: string }) {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState(defaults.from);
  const [toCurrency, setToCurrency] = useState(defaults.to);

  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [status, setStatus] = useState<CurrencyStatus>('loading');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isStale, setIsStale] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus('loading');

      const cached = await readCachedRates(fromCurrency);
      if (cached && !cancelled) {
        const fetchedAt = new Date(cached.fetchedAt);
        setRates(cached.rates);
        setLastUpdated(fetchedAt);
        setIsStale(Date.now() - fetchedAt.getTime() > STALE_AFTER_MS);
      }

      try {
        const fresh = await fetchRates(fromCurrency);
        if (cancelled) return;
        setRates(fresh.rates);
        setLastUpdated(new Date());
        setIsStale(false);
        setStatus('ready');
        await writeCachedRates(fresh);
      } catch {
        if (cancelled) return;
        if (cached) {
          setStatus('error-using-cache');
        } else {
          setStatus('error');
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [fromCurrency]);

  const result = useMemo(() => {
    const value = parseFloat(amount);
    if (Number.isNaN(value) || !rates || !rates[toCurrency]) return null;
    return value * rates[toCurrency];
  }, [amount, rates, toCurrency]);

  return {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    result,
    status,
    lastUpdated,
    isStale,
  };
}
