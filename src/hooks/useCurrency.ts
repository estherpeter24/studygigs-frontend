import { useState, useEffect, useCallback } from 'react';
import type { Currency, ExchangeRates } from '../types';
import {
  CURRENCIES,
  detectCurrencyFromBrowser,
  formatPrice as formatPriceUtil,
  convertPrice as convertPriceUtil,
  getAvailableCurrencies,
} from '../utils/currencies';

const STORAGE_KEY = 'studygigs_currency';
const RATES_STORAGE_KEY = 'studygigs_exchange_rates';
const RATES_CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

interface UseCurrencyReturn {
  currency: Currency;
  setCurrency: (code: string) => void;
  rates: Record<string, number>;
  isLoading: boolean;
  error: string | null;
  formatPrice: (amountUSD: number, showOriginal?: boolean) => string;
  convertFromUSD: (amountUSD: number) => number;
  convertToUSD: (amount: number) => number;
  availableCurrencies: Currency[];
}

export const useCurrency = (): UseCurrencyReturn => {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    // Try to get from localStorage first
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const code = JSON.parse(stored);
      return CURRENCIES[code] || detectCurrencyFromBrowser();
    }
    return detectCurrencyFromBrowser();
  });

  const [rates, setRates] = useState<Record<string, number>>(() => {
    const cached = localStorage.getItem(RATES_STORAGE_KEY);
    if (cached) {
      const { rates: cachedRates, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < RATES_CACHE_DURATION) {
        return cachedRates;
      }
    }
    return {};
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch exchange rates
  const fetchExchangeRates = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Using frankfurter.app - free, no API key needed
      const response = await fetch('https://api.frankfurter.app/latest?from=USD');

      if (!response.ok) {
        throw new Error('Failed to fetch exchange rates');
      }

      const data = await response.json();
      const newRates = { USD: 1, ...data.rates };

      setRates(newRates);

      // Cache the rates
      localStorage.setItem(
        RATES_STORAGE_KEY,
        JSON.stringify({
          rates: newRates,
          timestamp: Date.now(),
        })
      );
    } catch (err) {
      console.error('Error fetching exchange rates:', err);
      setError('Failed to fetch exchange rates. Using cached rates if available.');

      // Fallback to some default rates if nothing is cached
      if (Object.keys(rates).length === 0) {
        setRates({
          USD: 1,
          EUR: 0.92,
          GBP: 0.79,
          NGN: 1550,
          INR: 83,
          KES: 153,
          GHS: 15.5,
          ZAR: 18.5,
          CAD: 1.36,
          AUD: 1.53,
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, [rates]);

  // Fetch rates on mount and periodically
  useEffect(() => {
    const cached = localStorage.getItem(RATES_STORAGE_KEY);
    const shouldFetch = !cached ||
      (Date.now() - JSON.parse(cached).timestamp > RATES_CACHE_DURATION);

    if (shouldFetch) {
      fetchExchangeRates();
    }

    // Refresh rates every hour
    const interval = setInterval(fetchExchangeRates, RATES_CACHE_DURATION);
    return () => clearInterval(interval);
  }, [fetchExchangeRates]);

  // Set currency and persist to localStorage
  const setCurrency = useCallback((code: string) => {
    const newCurrency = CURRENCIES[code];
    if (newCurrency) {
      setCurrencyState(newCurrency);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(code));
    }
  }, []);

  // Convert USD to current currency
  const convertFromUSD = useCallback(
    (amountUSD: number): number => {
      return convertPriceUtil(amountUSD, 'USD', currency.code, rates);
    },
    [currency.code, rates]
  );

  // Convert current currency to USD
  const convertToUSD = useCallback(
    (amount: number): number => {
      return convertPriceUtil(amount, currency.code, 'USD', rates);
    },
    [currency.code, rates]
  );

  // Format price in current currency
  const formatPrice = useCallback(
    (amountUSD: number, showOriginal = false): string => {
      const convertedAmount = convertFromUSD(amountUSD);
      const formatted = formatPriceUtil(convertedAmount, currency.code);

      if (showOriginal && currency.code !== 'USD') {
        const originalFormatted = formatPriceUtil(amountUSD, 'USD');
        return `${formatted} (${originalFormatted})`;
      }

      return formatted;
    },
    [convertFromUSD, currency.code]
  );

  return {
    currency,
    setCurrency,
    rates,
    isLoading,
    error,
    formatPrice,
    convertFromUSD,
    convertToUSD,
    availableCurrencies: getAvailableCurrencies(),
  };
};

export default useCurrency;
