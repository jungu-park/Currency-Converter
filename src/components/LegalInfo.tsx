import { FC } from 'react';

interface LegalInfoProps {
    type: 'about' | 'usage' | 'privacy' | 'terms';
    lang: string;
    onClose: () => void;
}

export const LegalInfo: FC<LegalInfoProps> = ({ type, lang, onClose }) => {
    const contentKo = {
        about: {
            title: '웹페이지 설명 (About)',
            body: `
                <p><strong>글로벌 환율 계산기</strong>는 전 세계 주요 통화의 실시간 환율 정보를 제공하는 웹 서비스입니다.</p>
                <p>본 서비스는 사용자가 빠르고 정확하게 통화 변환을 수행할 수 있도록 설계되었으며, 최신 시장 데이터를 바탕으로 신뢰할 수 있는 정보를 제공합니다.</p>
                <ul>
                    <li>30개 이상의 주요 글로벌 통화 지원</li>
                    <li>실시간 환율 데이터 업데이트</li>
                    <li>사용자 친화적인 인터페이스 (다크/라이트 모드 지원)</li>
                    <li>과거 환율 변동 추이 차트 제공</li>
                </ul>
            `
        },
        usage: {
            title: '사용법 (Usage)',
            body: `
                <ol>
                    <li><strong>금액 입력:</strong> 상단 입력창에 변환하고자 하는 금액을 입력합니다.</li>
                    <li><strong>통화 선택:</strong> 'From'과 'To' 드롭다운 메뉴에서 각각 기준 통화와 대상 통화를 선택합니다.</li>
                    <li><strong>결과 확인:</strong> 입력과 동시에 실시간 환율이 적용된 변환 결과가 하단에 표시됩니다.</li>
                    <li><strong>차트 활용:</strong> 하단의 차트를 통해 선택한 통화쌍의 최근 1주일, 1개월, 1년 단위 변동 추이를 확인할 수 있습니다.</li>
                    <li><strong>테마 변경:</strong> 우측 상단의 태양/달 아이콘을 클릭하여 다크 모드와 라이트 모드를 전환할 수 있습니다.</li>
                </ol>
            `
        },
        privacy: {
            title: '개인정보처리방침 (Privacy Policy)',
            body: `
                <p>본 서비스는 사용자의 개인정보를 소중히 다루며, 관련 법령을 준수합니다.</p>
                <p><strong>1. 수집하는 개인정보 항목:</strong> 본 서비스는 별도의 회원가입 없이 이용 가능하며, 이름, 연락처 등의 직접적인 개인정보를 수집하지 않습니다.</p>
                <p><strong>2. 쿠키(Cookie) 및 광고:</strong> 본 서비스는 Google AdSense를 통해 광고를 게재할 수 있습니다. Google은 쿠키를 사용하여 사용자의 웹사이트 방문 기록을 바탕으로 맞춤형 광고를 제공할 수 있습니다. 사용자는 Google 광고 설정에서 이를 거부할 수 있습니다.</p>
                <p><strong>3. 데이터 보안:</strong> 환율 데이터는 외부 API를 통해 익명으로 처리되며, 사용자의 입력값은 서버에 저장되지 않습니다.</p>
            `
        },
        terms: {
            title: '이용약관 및 면책조항 (Terms & Disclaimer)',
            body: `
                <p><strong>1. 서비스 이용:</strong> 본 서비스는 정보 제공용으로만 사용되어야 합니다.</p>
                <p><strong>2. 데이터 정확성:</strong> 제공되는 환율 정보는 실제 거래소의 시장 가격과 약간의 오차가 있을 수 있으며, 지연될 수 있습니다. 금융 거래 시에는 반드시 금융기관의 확정 환율을 확인하시기 바랍니다.</p>
                <p><strong>3. 책임 제한:</strong> 본 서비스에서 제공하는 정보의 사용으로 인해 발생하는 어떠한 직간접적인 손실에 대해서도 서비스 제공자는 책임을 지지 않습니다.</p>
                <p><strong>4. 저작권:</strong> 웹사이트의 디자인 및 코드는 저작권법의 보호를 받습니다.</p>
            `
        }
    };

    const contentEn = {
        about: {
            title: 'About the Webpage',
            body: `
                <p><strong>Global Currency Converter</strong> is a web service providing real-time exchange rate information for major global currencies.</p>
                <p>This service is designed for users to perform currency conversions quickly and accurately, providing reliable information based on the latest market data.</p>
                <ul>
                    <li>Support for over 30 major global currencies</li>
                    <li>Real-time exchange rate updates</li>
                    <li>User-friendly interface (Dark/Light mode support)</li>
                    <li>Historical exchange rate trend charts</li>
                </ul>
            `
        },
        usage: {
            title: 'Usage Guide',
            body: `
                <ol>
                    <li><strong>Enter Amount:</strong> Type the amount you want to convert in the top input field.</li>
                    <li><strong>Select Currencies:</strong> Choose the base and target currencies from the 'From' and 'To' dropdown menus.</li>
                    <li><strong>Check Result:</strong> The conversion result with the real-time rate will be displayed immediately.</li>
                    <li><strong>View Charts:</strong> Use the charts at the bottom to see trends over 1 week, 1 month, or 1 year.</li>
                    <li><strong>Change Theme:</strong> Click the sun/moon icon at the top right to switch between Dark and Light modes.</li>
                </ol>
            `
        },
        privacy: {
            title: 'Privacy Policy',
            body: `
                <p>We value your privacy and comply with relevant regulations.</p>
                <p><strong>1. Data Collection:</strong> This service can be used without registration. We do not collect direct personal information like names or contact details.</p>
                <p><strong>2. Cookies and Ads:</strong> We may display ads through Google AdSense. Google uses cookies to serve personalized ads based on your visits. You can opt-out in Google Ad settings.</p>
                <p><strong>3. Data Security:</strong> Exchange rate data is processed anonymously via external APIs. Your input values are not stored on our server.</p>
            `
        },
        terms: {
            title: 'Terms of Use & Disclaimer',
            body: `
                <p><strong>1. Service Use:</strong> This service is for informational purposes only.</p>
                <p><strong>2. Data Accuracy:</strong> Exchange rates may differ slightly from actual market prices and may be delayed. Always check with a financial institution for final rates.</p>
                <p><strong>3. Limitation of Liability:</strong> We are not responsible for any direct or indirect losses resulting from the use of information provided by this service.</p>
                <p><strong>4. Copyright:</strong> The website design and code are protected by copyright law.</p>
            `
        }
    };

    const activeContent = lang === 'ko' ? contentKo[type] : contentEn[type];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{activeContent.title}</h2>
                    <button className="modal-close" onClick={onClose}>&times;</button>
                </div>
                <div className="modal-body" dangerouslySetInnerHTML={{ __html: activeContent.body }} />
            </div>
        </div>
    );
};
