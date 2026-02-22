import { useState, useEffect, useMemo } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { AppCSS } from './AppCSS';
import { useCurrencyData } from './hooks/useCurrencyData';
import { useHistoricalData, TimeFrame } from './hooks/useHistoricalData';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const initialPaypalOptions = {
    clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "test",
    currency: "USD",
    intent: "capture",
};

const currencyNamesKo: Record<string, string> = {
    "AUD": "호주 달러", "BGN": "불가리아 레프", "BRL": "브라질 레알", "CAD": "캐나다 달러",
    "CHF": "스위스 프랑", "CNY": "중국 위안", "CZK": "체코 코루나", "DKK": "덴마크 크로네",
    "EUR": "유로", "GBP": "영국 파운드", "HKD": "홍콩 달러", "HUF": "헝가리 포린트",
    "IDR": "인도네시아 루피아", "ILS": "이스라엘 신 셰켈", "INR": "인도 루피", "ISK": "아이슬란드 크로나",
    "JPY": "일본 엔", "KRW": "대한민국 원", "MXN": "멕시코 페소", "MYR": "말레이시아 링깃",
    "NOK": "노르웨이 크로네", "NZD": "뉴질랜드 달러", "PHP": "필리핀 페소", "PLN": "폴란드 즈워티",
    "RON": "루마니아 레우", "SEK": "스웨덴 크로나", "SGD": "싱가포르 달러", "THB": "태국 바트",
    "TRY": "터키 리라", "USD": "미국 달러", "ZAR": "남아프리카 랜드"
};

import { LegalInfo } from './components/LegalInfo';

const App = () => {
    const [lang, setLang] = useState('en');
    const [isDark, setIsDark] = useState(true);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('KRW');
    const [amountInput, setAmountInput] = useState('1');
    const [donationAmount, setDonationAmount] = useState('3');
    const [isDonationSuccess, setIsDonationSuccess] = useState(false);
    const [timeFrame, setTimeFrame] = useState<TimeFrame>('1M');
    const [modalType, setModalType] = useState<'about' | 'usage' | 'privacy' | 'terms' | null>(null);

    const { rates, currencies, loading, error, refetch } = useCurrencyData();
    const { chartData, loading: chartLoading, error: chartError } = useHistoricalData(fromCurrency, toCurrency, timeFrame);

    // Handle Theme toggling
    useEffect(() => {
        if (isDark) {
            document.body.classList.add('dark');
            document.body.classList.remove('light');
        } else {
            document.body.classList.add('light');
            document.body.classList.remove('dark');
        }
    }, [isDark]);

    // Handle Rate Calculation
    const convertedAmount = useMemo(() => {
        if (!rates || !amountInput || isNaN(Number(amountInput))) return 0;
        const baseAmount = Number(amountInput);

        // Convert to USD (Since frankfurter is based in EUR natively, but we requested USD. Let's do math dynamically!)
        const rateFrom = rates.rates[fromCurrency];
        const rateTo = rates.rates[toCurrency];

        if (!rateFrom || !rateTo) return 0;

        return (baseAmount / rateFrom) * rateTo;
    }, [rates, amountInput, fromCurrency, toCurrency]);


    // Handler for swapper
    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };


    const t = {
        title: lang === 'ko' ? '글로벌 환율 계산기' : 'Global Currency Converter',
        amount: lang === 'ko' ? '금액' : 'Amount',
        result: lang === 'ko' ? '결과' : 'Result',
        updated: lang === 'ko' ? '마지막 업데이트' : 'Last updated',
        justNow: lang === 'ko' ? '방금 전' : 'just now',
        chartTitle: lang === 'ko' ? '최근 변동 추이' : 'Historical Data',
        donateTitle: lang === 'ko' ? '도움이 되셨나요? 커피 한 잔 사주세요! ☕' : 'Found this useful? Buy me a coffee! ☕',
        customAmount: lang === 'ko' ? '직접 입력' : 'Custom Amount',
        donatePaypal: lang === 'ko' ? 'PayPal로 후원하기' : 'Donate with PayPal',
        loading: lang === 'ko' ? '환율 정보를 불러오는 중입니다...' : 'Loading latest rates...',
        errorTitle: lang === 'ko' ? '환율情報を 불러오는 데 실패했습니다.' : 'Failed to load exchange rates.',
        retry: lang === 'ko' ? '다시 시도' : 'Retry',
        thankYou: lang === 'ko' ? '후원해 주셔서 진심으로 감사합니다! 🎉' : 'Thank you so much for your donation! 🎉',
        about: lang === 'ko' ? '웹페이지 설명' : 'About',
        usage: lang === 'ko' ? '사용법' : 'Usage',
        privacy: lang === 'ko' ? '개인정보처리방침' : 'Privacy Policy',
        terms: lang === 'ko' ? '이용약관' : 'Terms & Conditions'
    };

    const paypalCreateOrder = (_data: any, actions: any) => {
        // Validation: Ensure amount is a valid positive number
        const val = parseFloat(donationAmount);
        if (isNaN(val) || val <= 0) {
            alert(lang === 'ko' ? '올바른 후원 금액을 입력해 주세요.' : 'Please enter a valid donation amount.');
            return;
        }

        return actions.order.create({
            purchase_units: [
                {
                    amount: {
                        value: val.toString(),
                    },
                },
            ],
        });
    };

    const paypalOnApprove = (_data: any, actions: any) => {
        return actions.order.capture().then(() => {
            setIsDonationSuccess(true);
            setTimeout(() => setIsDonationSuccess(false), 5000);
        });
    };

    if (error) {
        return (
            <div className="app-container" style={{ justifyContent: 'center' }}>
                <style>{AppCSS}</style>
                <div className="card" style={{ textAlign: 'center' }}>
                    <h2 style={{ color: 'var(--primary)' }}>⚠️ {t.errorTitle}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{error}</p>
                    <button className="donate-btn active" onClick={refetch} style={{ marginTop: '20px' }}>
                        {t.retry}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <PayPalScriptProvider options={initialPaypalOptions}>
            <style>{AppCSS}</style>
            <div className="app-container">

                <header>
                    <div className="header-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                        {t.title}
                    </div>
                    <div className="header-controls">
                        <button className="toggle-btn" aria-label="Toggle Dark Mode" onClick={() => setIsDark(!isDark)}>
                            {isDark ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="5"></circle>
                                    <line x1="12" y1="1" x2="12" y2="3"></line>
                                    <line x1="12" y1="21" x2="12" y2="23"></line>
                                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                    <line x1="1" y1="12" x2="3" y2="12"></line>
                                    <line x1="21" y1="12" x2="23" y2="12"></line>
                                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                                </svg>
                            )}
                        </button>
                        <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value)}>
                            <option value="en">English</option>
                            <option value="ko">한국어</option>
                        </select>
                    </div>
                </header>

                <div className="card">
                    {loading ? (
                        <div className="skeleton-loader">
                            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                <div className="spinner"></div>
                                <p>{t.loading}</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="converter-inputs">
                                <div className="input-group">
                                    <div className="input-label-row">
                                        <div className="input-label">{t.amount}</div>
                                        <div className="currency-select-container">
                                            <div className="currency-display-code">{fromCurrency}</div>
                                            <select
                                                className="currency-native-hidden"
                                                value={fromCurrency}
                                                onChange={(e) => setFromCurrency(e.target.value)}
                                            >
                                                {Object.keys(currencies).map(code => (
                                                    <option key={`from-${code}`} value={code}>
                                                        {code} ({lang === 'ko' ? (currencyNamesKo[code] || currencies[code]) : currencies[code]})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <input
                                        type="number"
                                        className="currency-input"
                                        value={amountInput}
                                        onChange={(e) => setAmountInput(e.target.value)}
                                    />
                                </div>

                                <button className="swap-btn" aria-label="Swap Currencies" onClick={swapCurrencies}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="16 3 21 3 21 8"></polyline>
                                        <line x1="4" y1="14" x2="21" y2="3"></line>
                                        <polyline points="8 21 3 21 3 16"></polyline>
                                        <line x1="20" y1="10" x2="3" y2="21"></line>
                                    </svg>
                                </button>

                                <div className="input-group">
                                    <div className="input-label-row">
                                        <div className="input-label">{t.result}</div>
                                        <div className="currency-select-container">
                                            <div className="currency-display-code">{toCurrency}</div>
                                            <select
                                                className="currency-native-hidden"
                                                value={toCurrency}
                                                onChange={(e) => setToCurrency(e.target.value)}
                                            >
                                                {Object.keys(currencies).map(code => (
                                                    <option key={`to-${code}`} value={code}>
                                                        {code} ({lang === 'ko' ? (currencyNamesKo[code] || currencies[code]) : currencies[code]})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <input
                                        type="text"
                                        className="currency-input"
                                        value={convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="rate-info">
                                <div className="rate-text">1 {fromCurrency} = {rates ? (rates.rates[toCurrency] / rates.rates[fromCurrency] || 0).toLocaleString(undefined, { maximumFractionDigits: 4 }) : '...'} {toCurrency}</div>
                                <div className="rate-update">{t.updated}: {t.justNow}</div>
                            </div>

                            <div className="chart-header">
                                <div className="chart-title">{t.chartTitle}</div>
                                <div className="chart-tabs">
                                    <div className={`chart-tab ${timeFrame === '1W' ? 'active' : ''}`} onClick={() => setTimeFrame('1W')}>1W</div>
                                    <div className={`chart-tab ${timeFrame === '1M' ? 'active' : ''}`} onClick={() => setTimeFrame('1M')}>1M</div>
                                    <div className={`chart-tab ${timeFrame === '1Y' ? 'active' : ''}`} onClick={() => setTimeFrame('1Y')}>1Y</div>
                                </div>
                            </div>

                            <div className="chart-container">
                                {chartLoading ? (
                                    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                                        Loading chart...
                                    </div>
                                ) : chartError ? (
                                    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                                        Failed to load history
                                    </div>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <XAxis
                                                dataKey="date"
                                                minTickGap={30}
                                                tickFormatter={(str) => {
                                                    if (!str) return '';
                                                    const date = new Date(str);
                                                    return `${date.getMonth() + 1}/${date.getDate()}`;
                                                }}
                                                stroke="var(--text-muted)"
                                                fontSize={12}
                                                tickLine={false}
                                                axisLine={false}
                                            />
                                            <YAxis
                                                domain={['dataMin', 'dataMax']}
                                                tickFormatter={(num) => num.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                                stroke="var(--text-muted)"
                                                fontSize={12}
                                                tickLine={false}
                                                axisLine={false}
                                            />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--text-color)' }}
                                                itemStyle={{ color: 'var(--primary)', fontWeight: 'bold' }}
                                                labelStyle={{ color: 'var(--text-muted)', marginBottom: '4px' }}
                                                formatter={(value: any) => [Number(value).toLocaleString(undefined, { maximumFractionDigits: 4 }), toCurrency]}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="rate"
                                                stroke="var(--chart-stroke)"
                                                strokeWidth={3}
                                                dot={false}
                                                activeDot={{ r: 6, fill: 'var(--primary)', stroke: 'var(--bg-color)', strokeWidth: 2 }}
                                                animationDuration={1500}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                )}
                            </div>
                        </>
                    )}
                </div>

                <div className="card donation-card">
                    <div className="donation-title">{t.donateTitle}</div>

                    {isDonationSuccess && (
                        <div style={{ padding: '12px', background: 'rgba(52, 211, 153, 0.2)', color: '#10b981', borderRadius: '12px', marginBottom: '16px', fontWeight: 'bold' }}>
                            {t.thankYou}
                        </div>
                    )}

                    <div className="donation-options">
                        <button className={`donate-btn ${donationAmount === '3' ? 'active' : ''}`} onClick={() => setDonationAmount('3')}>$3</button>
                        <button className={`donate-btn ${donationAmount === '5' ? 'active' : ''}`} onClick={() => setDonationAmount('5')}>$5</button>
                        <button className={`donate-btn ${donationAmount === '10' ? 'active' : ''}`} onClick={() => setDonationAmount('10')}>$10</button>

                        <div className="custom-donate-wrapper" style={{ position: 'relative' }}>
                            <input
                                type="number"
                                className={`donate-btn ${!['3', '5', '10'].includes(donationAmount) && donationAmount !== '' ? 'active' : ''}`}
                                style={{ width: '100px', textAlign: 'center', paddingRight: '20px' }}
                                placeholder={t.customAmount}
                                value={!['3', '5', '10'].includes(donationAmount) ? donationAmount : ''}
                                onChange={(e) => setDonationAmount(e.target.value)}
                                onFocus={() => {
                                    if (['3', '5', '10'].includes(donationAmount)) setDonationAmount('');
                                }}
                            />
                            {!['3', '5', '10'].includes(donationAmount) && donationAmount !== '' && <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)', fontWeight: 'bold' }}>$</span>}
                        </div>
                    </div>

                    <div style={{ minHeight: '150px' }}>
                        {/* The PayPal button manages its own rendering frame, we wrap it logically */}
                        <PayPalButtons
                            style={{ layout: "vertical", shape: "pill", color: "gold" }}
                            createOrder={paypalCreateOrder}
                            onApprove={paypalOnApprove}
                            forceReRender={[donationAmount]}
                        />
                    </div>


                </div>

                <footer>
                    <button className="footer-link" onClick={() => setModalType('about')}>{t.about}</button>
                    <button className="footer-link" onClick={() => setModalType('usage')}>{t.usage}</button>
                    <button className="footer-link" onClick={() => setModalType('privacy')}>{t.privacy}</button>
                    <button className="footer-link" onClick={() => setModalType('terms')}>{t.terms}</button>
                    <div className="copyright">© 2026 Global Currency Converter. All rights reserved.</div>
                </footer>

                {modalType && (
                    <LegalInfo type={modalType} lang={lang} onClose={() => setModalType(null)} />
                )}

            </div>
        </PayPalScriptProvider>

    );
};

export default App;
