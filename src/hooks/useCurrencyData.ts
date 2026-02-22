import { useState, useEffect } from 'react';

// Free no-key API: https://api.frankfurter.app/
const API_URL = 'https://api.frankfurter.app';
const CACHE_KEY = 'currency_rates_cache';
const CACHE_EXPIRY_MS = 60 * 60 * 1000; // 1 Hour

export interface CurrencyRates {
    amount: number;
    base: string;
    date: string;
    rates: Record<string, number>;
}

export interface CachedData {
    timestamp: number;
    data: CurrencyRates;
    currencies: Record<string, string>;
}

export function useCurrencyData() {
    const [rates, setRates] = useState<CurrencyRates | null>(null);
    const [currencies, setCurrencies] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            // 1. Check Cache
            const cachedString = localStorage.getItem(CACHE_KEY);
            if (cachedString) {
                const cached: CachedData = JSON.parse(cachedString);
                const now = Date.now();
                if (now - cached.timestamp < CACHE_EXPIRY_MS) {
                    setRates(cached.data);
                    setCurrencies(cached.currencies);
                    setLoading(false);
                    return;
                }
            }

            // 2. Fetch fresh data if cache is empty or expired
            // Fetch latest rates (base USD by default)
            const ratesRes = await fetch(`${API_URL}/latest?from=USD`);
            if (!ratesRes.ok) throw new Error('Failed to fetch rates');
            const ratesData: CurrencyRates = await ratesRes.json();

            // Fetch currency names (e.g. "USD": "United States Dollar")
            const currRes = await fetch(`${API_URL}/currencies`);
            if (!currRes.ok) throw new Error('Failed to fetch currencies');
            const currData: Record<string, string> = await currRes.json();

            // Inject base into rates if not present for easier uniform math
            ratesData.rates[ratesData.base] = 1.0;

            setRates(ratesData);
            setCurrencies(currData);

            // 3. Save to Cache
            const newCache: CachedData = {
                timestamp: Date.now(),
                data: ratesData,
                currencies: currData
            };
            localStorage.setItem(CACHE_KEY, JSON.stringify(newCache));

        } catch (err: any) {
            setError(err.message || 'An unknown error occurred');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return { rates, currencies, loading, error, refetch: fetchData };
}
