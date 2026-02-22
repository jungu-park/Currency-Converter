import { useState, useEffect } from 'react';
import { format, subDays, subMonths, subYears } from 'date-fns';

const API_URL = 'https://api.frankfurter.app';

export type TimeFrame = '1W' | '1M' | '1Y';

export interface ChartDataPoint {
    date: string;
    rate: number;
}

export function useHistoricalData(fromCurrency: string, toCurrency: string, timeFrame: TimeFrame) {
    const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchHistorical = async () => {
            if (fromCurrency === toCurrency) {
                // If currencies are identical, just return flat line
                const dummy: ChartDataPoint[] = [];
                for (let i = 0; i < 7; i++) {
                    dummy.push({
                        date: format(subDays(new Date(), 6 - i), 'yyyy-MM-dd'),
                        rate: 1
                    });
                }
                setChartData(dummy);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                let startDate = new Date();
                if (timeFrame === '1W') {
                    startDate = subDays(new Date(), 7);
                } else if (timeFrame === '1M') {
                    startDate = subMonths(new Date(), 1);
                } else if (timeFrame === '1Y') {
                    startDate = subYears(new Date(), 1);
                }

                const startDateStr = format(startDate, 'yyyy-MM-dd');
                const res = await fetch(`${API_URL}/${startDateStr}..?from=${fromCurrency}&to=${toCurrency}`);

                if (!res.ok) throw new Error('Failed to fetch historical data');

                const data = await res.json();

                const formattedData: ChartDataPoint[] = Object.keys(data.rates).map(dateStr => {
                    return {
                        date: dateStr,
                        rate: data.rates[dateStr][toCurrency]
                    };
                });

                setChartData(formattedData);
            } catch (err: any) {
                setError(err.message || 'Unknown error fetching history');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchHistorical();
    }, [fromCurrency, toCurrency, timeFrame]);

    return { chartData, loading, error };
}
