export const AppCSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

:root {
  --bg-color: #1a1b1e;
  --text-color: #ffffff;
  --bg-gradient-start: #2a2d35;
  --bg-gradient-end: #1a1b1e;
  --card-bg: rgba(255, 255, 255, 0.03);
  --card-border: rgba(255, 255, 255, 0.08);
  --input-bg: rgba(0, 0, 0, 0.2);
  --input-border: rgba(255, 255, 255, 0.05);
  --text-muted: #8b92a5;
  --btn-bg: rgba(255, 255, 255, 0.1);
  --btn-hover: rgba(255, 255, 255, 0.2);
  --primary: #257bf4;
  --chart-bg: rgba(0, 0, 0, 0.1);
  --chart-stroke: #257bf4;
}

body.light {
  --bg-color: #f7f9fa;
  --text-color: #1a1b1e;
  --bg-gradient-start: #eaeef2;
  --bg-gradient-end: #f7f9fa;
  --card-bg: #fff;
  --card-border: #e1e4e8;
  --input-bg: #f8fafc;
  --input-border: #e2e8f0;
  --text-muted: #64748b;
  --btn-bg: #f1f5f9;
  --btn-hover: #e2e8f0;
  --primary: #136dec;
  --chart-bg: #f8fafc;
  --chart-stroke: #136dec;
}

body {
  margin: 0;
  font-family: 'Manrope', sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background: radial-gradient(circle at top right, var(--bg-gradient-start), var(--bg-gradient-end));
}

header {
  width: 100%;
  max-width: 600px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.toggle-btn {
  background: var(--btn-bg);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-color);
  transition: background 0.2s;
}
.toggle-btn:hover {
  background: var(--btn-hover);
}

.lang-select {
  background: var(--btn-bg);
  border: 1px solid var(--card-border);
  color: var(--text-color);
  padding: 8px 12px;
  border-radius: 8px;
  font-family: 'Manrope', sans-serif;
  cursor: pointer;
  outline: none;
}
.lang-select option {
  background: var(--bg-color);
  color: var(--text-color);
}

.card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 536px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  margin-bottom: 24px;
}

.converter-inputs {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
  position: relative;
}

.input-group {
  width: 100%;
  background: var(--input-bg);
  border-radius: 16px;
  padding: 16px;
  border: 1px solid var(--input-border);
  box-sizing: border-box;
}

.input-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.input-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
}

.input-field-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 400px) {
  .input-field-row {
     flex-direction: row;
     align-items: center;
     justify-content: space-between;
  }
}

.currency-input {
  background: transparent;
  border: none;
  color: var(--text-color);
  font-size: 32px;
  font-weight: 700;
  width: 100%;
  outline: none;
  font-family: 'Manrope', sans-serif;
  padding: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Adjust font size for very long numbers */
.currency-input:focus {
  text-overflow: clip;
}

/* Remove up/down arrows from number input */
.currency-input::-webkit-outer-spin-button,
.currency-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.currency-input[type=number] {
  -moz-appearance: textfield;
}

.currency-select-container {
  position: relative;
  display: inline-flex;
  align-items: center;
  background: var(--btn-bg);
  padding: 6px 12px;
  border-radius: 10px;
  cursor: pointer;
  min-width: 70px;
  justify-content: center;
  transition: all 0.2s;
  border: 1px solid var(--input-border);
}

.currency-select-container:hover {
  background: var(--btn-hover);
}

.currency-display-code {
  font-weight: 700;
  color: var(--text-color);
  font-size: 14px;
  pointer-events: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

.currency-display-code::after {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--text-muted);
  border-bottom: 2px solid var(--text-muted);
  transform: rotate(45deg);
  margin-top: -4px;
}

.currency-native-hidden {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  appearance: none;
}

.swap-btn {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) rotate(90deg);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--primary);
  border: 4px solid var(--bg-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  z-index: 2;
  transition: transform 0.2s;
}
.swap-btn:hover {
  transform: translate(-50%, -50%) rotate(90deg) scale(1.05);
}

.rate-info {
  text-align: center;
  margin-bottom: 32px;
}

.rate-text {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
}
.rate-update {
  font-size: 13px;
  color: var(--text-muted);
}

.chart-container {
  height: 200px;
  width: 100%;
  background: transparent;
  margin-bottom: 24px;
  position: relative;
}

.chart-placeholder-svg {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 8px rgba(37, 123, 244, 0.4));
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.chart-title {
  font-size: 15px;
  color: var(--text-color);
  font-weight: 500;
}
.chart-tabs {
  display: flex;
  gap: 8px;
}
.chart-tab {
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 12px;
  color: var(--text-muted);
  cursor: pointer;
}
.chart-tab.active {
  background: rgba(37, 123, 244, 0.15);
  color: var(--primary);
}

.donation-card {
  text-align: center;
}
.donation-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-color);
}
.donation-options {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.donate-btn {
  flex: 1;
  background: var(--btn-bg);
  border: 1px solid var(--input-border);
  padding: 12px 0;
  border-radius: 12px;
  color: var(--text-color);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.donate-btn:hover, .donate-btn.active {
  background: rgba(37, 123, 244, 0.15);
  border-color: var(--primary);
  color: var(--primary);
}

.native-select {
  appearance: none;
  border: none;
  font-family: inherit;
  font-size: 14px;
  color: var(--text-color);
  outline: none;
}
.native-select option {
  color: #000;
}

.spinner {
  border: 4px solid rgba(255, 255, 255, 0.1);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border-left-color: var(--primary);
  animation: spin 1s linear infinite;
  margin: 0 auto 16px auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.paypal-btn {
  width: 100%;
  background: #ffc439;
  color: #000;
  border: none;
  padding: 16px;
  border-radius: 100px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.2s;
}
.paypal-btn:hover {
  transform: translateY(-2px);
}

@media (max-width: 500px) {
  .converter-inputs {
    flex-direction: column;
    gap: 12px;
  }
}

    /* Footer Styling */
    footer {
        width: 100%;
        max-width: 600px;
        margin-top: 40px;
        padding: 20px 0;
        border-top: 1px solid var(--card-border);
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
    }

    .footer-link {
        color: var(--text-muted);
        text-decoration: none;
        font-size: 13px;
        cursor: pointer;
        transition: color 0.2s;
        background: none;
        border: none;
        padding: 0;
        font-family: inherit;
    }

    .footer-link:hover {
        color: var(--primary);
    }

    .copyright {
        width: 100%;
        text-align: center;
        color: var(--text-muted);
        font-size: 12px;
        margin-top: 10px;
    }

    /* Modal Styling */
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 20px;
    }

    .modal-content {
        background: var(--card-bg);
        border: 1px solid var(--card-border);
        border-radius: 20px;
        width: 100%;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        animation: modalFadeIn 0.3s ease-out;
    }

    @keyframes modalFadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .modal-header {
        padding: 24px;
        border-bottom: 1px solid var(--card-border);
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: sticky;
        top: 0;
        background: var(--card-bg);
        z-index: 10;
    }

    .modal-header h2 {
        margin: 0;
        font-size: 20px;
        color: var(--primary);
    }

    .modal-close {
        background: none;
        border: none;
        font-size: 32px;
        color: var(--text-muted);
        cursor: pointer;
        line-height: 1;
    }

    .modal-close:hover {
        color: var(--text-color);
    }

    .modal-body {
        padding: 24px;
        color: var(--text-color);
        line-height: 1.6;
        text-align: left;
    }

    .modal-body p {
        margin-bottom: 16px;
    }

    .modal-body ul, .modal-body ol {
        margin-bottom: 16px;
        padding-left: 20px;
    }

    .modal-body li {
        margin-bottom: 8px;
    }

    .modal-body strong {
        color: var(--primary);
    }
`;
