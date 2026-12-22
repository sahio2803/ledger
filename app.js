<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="LedgerCloud — Private multi-account personal finance ledger with reconciled balances, category donut insights, and monthly budgets." />
  <meta name="theme-color" content="#0B0E14" />
  <meta name="referrer" content="no-referrer" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23FF9933'/%3E%3Cpath d='M6 22l7-7 5 5 8-10' fill='none' stroke='%23070A0F' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E" />
  <title>LedgerCloud — Personal Finance Ledger</title>

  <!-- Progressive font enhancement (system-ui fallback paints immediately) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- Core Inline CSS: Login Gate & Essential Base (instant first paint) -->
  <style>
    :root {
      color-scheme: dark;
      --bg-canvas: #0B0E14;
      --bg-surface: #111620;
      --bg-elevated: #171E2C;
      --bg-input: #0B0E14;
      --border-hairline: rgba(148, 163, 184, 0.14);
      --border-subtle: rgba(148, 163, 184, 0.22);
      --text-primary: #E2E8F0;
      --text-secondary: #CBD5E1;
      --text-muted: #94A3B8;
      --text-on-accent: #070A0F;
      --saffron-400: #FFB366;
      --saffron-500: #FF9933;
      --rose-300: #FDA4AF;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --shadow-card: 0 8px 24px -12px rgba(0, 0, 0, 0.55);
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    [hidden],
    .is-hidden {
      display: none !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100vh;
      background-color: var(--bg-canvas);
      color: var(--text-primary);
      font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }

    /* Disable long-press text selection on UI while keeping inputs editable */
    html, body, button, a, svg {
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
      -webkit-touch-callout: none;
    }
    input, textarea, select {
      -webkit-user-select: text;
      -moz-user-select: text;
      -ms-user-select: text;
      user-select: text;
      -webkit-touch-callout: default;
    }

    /* Auth Gate Layout & Controls */
    .auth-gate {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }
    .auth-wrap {
      width: 100%;
      max-width: 26rem;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .auth-head {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }
    .auth-logo {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: var(--saffron-500);
      color: var(--text-on-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 24px -10px rgba(255, 153, 51, 0.45);
    }
    .auth-title {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }
    .auth-sub {
      margin: 0;
      font-size: 0.78rem;
      color: var(--text-muted);
    }
    .auth-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: var(--shadow-card);
    }
    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .auth-label {
      display: block;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 0.35rem;
    }
    .auth-id-group {
      display: flex;
      align-items: stretch;
      border-radius: var(--radius-md);
      overflow: hidden;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
    }
    .auth-id-group:focus-within {
      border-color: var(--saffron-500);
      box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.2);
    }
    .auth-id-input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      color: #FFFFFF;
      font: inherit;
      font-size: 0.875rem;
      padding: 0.65rem 0.85rem;
      outline: none;
    }
    .auth-id-suffix {
      display: flex;
      align-items: center;
      padding: 0 0.75rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--saffron-400);
      background: var(--bg-elevated);
      border-left: 1px solid var(--border-hairline);
      user-select: none;
      flex-shrink: 0;
    }
    .auth-hint {
      margin: 0.35rem 0 0;
      font-size: 0.7rem;
      color: var(--text-muted);
    }
    .auth-pwd-wrap {
      position: relative;
    }
    .auth-pwd-input {
      width: 100%;
      border-radius: var(--radius-md);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      color: #FFFFFF;
      font: inherit;
      font-size: 0.875rem;
      padding: 0.65rem 2.75rem 0.65rem 0.85rem;
      outline: none;
    }
    .auth-pwd-input:focus {
      border-color: var(--saffron-500);
      box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.2);
    }
    .auth-pwd-toggle {
      position: absolute;
      right: 0.5rem;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: var(--radius-sm);
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .auth-pwd-toggle:hover {
      color: #FFFFFF;
    }
    .auth-submit {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border: 0;
      border-radius: var(--radius-md);
      padding: 0.7rem 1rem;
      background: var(--saffron-500);
      color: var(--text-on-accent);
      font: inherit;
      font-size: 0.875rem;
      font-weight: 700;
      cursor: pointer;
      transition: background-color 0.15s ease, opacity 0.15s ease;
    }
    .auth-submit:hover:not(:disabled) {
      background: var(--saffron-400);
    }
    .auth-submit:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .auth-spinner {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      border: 2px solid rgba(7, 10, 15, 0.28);
      border-top-color: #070A0F;
      animation: lcSpin 0.7s linear infinite;
    }
    @keyframes lcSpin {
      to { transform: rotate(360deg); }
    }
    .auth-error {
      border-radius: var(--radius-md);
      padding: 0.65rem 0.85rem;
      font-size: 0.75rem;
      line-height: 1.45;
      background: rgba(244, 63, 94, 0.12);
      border: 1px solid rgba(244, 63, 94, 0.32);
      color: var(--rose-300);
    }
    .auth-foot {
      padding-top: 0.75rem;
      border-top: 1px solid rgba(30, 41, 59, 0.88);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.7rem;
      color: var(--text-muted);
    }
    .auth-conn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .auth-conn-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--saffron-500);
    }
  </style>

  <!-- Full Dashboard Stylesheet -->
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>

  <!-- ==================== STRICT FIREBASE LOGIN GATE (SIGN-IN ONLY) ==================== -->
  <section id="authGate" class="auth-gate" aria-label="Sign in">
    <div class="auth-wrap">
      <div class="auth-head">
        <div class="auth-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 17l5-5 4 4 7-8" />
            <path d="M16 8h4v4" />
          </svg>
        </div>
        <h1 class="auth-title">LedgerCloud</h1>
        <p class="auth-sub">Sign in with your Ledger ID to open your private ledger.</p>
      </div>

      <div class="auth-card">
        <div id="authErrorBox" class="auth-error is-hidden" role="alert" aria-live="polite" hidden></div>

        <form id="authForm" class="auth-form" novalidate>
          <div>
            <label for="authLedgerId" class="auth-label">Ledger ID</label>
            <div class="auth-id-group">
              <input id="authLedgerId" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required
                placeholder="aarav" class="auth-id-input" />
              <span class="auth-id-suffix">@ledger.com</span>
            </div>
            <p id="authEmailPreview" class="auth-hint">e.g. aarav &rarr; aarav@ledger.com</p>
          </div>

          <div>
            <label for="authPassword" class="auth-label">Password</label>
            <div class="auth-pwd-wrap">
              <input id="authPassword" type="password" autocomplete="current-password" required
                placeholder="Enter your password" class="auth-pwd-input" />
              <button id="togglePasswordBtn" type="button" class="auth-pwd-toggle" aria-label="Show password" aria-pressed="false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          <button id="authSubmitBtn" type="submit" class="auth-submit">
            <span id="authSubmitSpinner" class="auth-spinner is-hidden" aria-hidden="true" hidden></span>
            <span id="authSubmitLabel">Sign In</span>
          </button>
        </form>

        <div class="auth-foot">
          <span class="auth-conn">
            <span id="authConnDot" class="auth-conn-dot"></span>
            <span id="authConnStatus">Connecting&hellip;</span>
          </span>
          <span>Invite-only access</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== PROTECTED DASHBOARD SHELL (Hidden until Authenticated) ==================== -->
  <div id="appShell" class="is-hidden" hidden>

    <!-- Sticky Header (Spaced two-row layout on mobile, single row on tablet+) -->
    <header class="topbar">
      <div class="topbar__inner">
        <div class="topbar__brand">
          <div class="brand-mark">
            <svg class="icon icon--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 17l5-5 4 4 7-8" />
              <path d="M16 8h4v4" />
            </svg>
          </div>
          <div class="topbar__titles">
            <div class="topbar__title-row">
              <h1 class="topbar__title">LedgerCloud</h1>
              <span id="userLedgerIdBadge" class="pill pill--id"></span>
              <span id="syncBadge" class="pill pill--sync sync-wrap">
                <span id="syncDot" class="sync-dot sync-pulse"></span>
                <span id="syncText">Connecting&hellip;</span>
              </span>
            </div>
            <p class="topbar__subtitle">Multi-Account Balance &amp; Spend Ledger</p>
          </div>
        </div>

        <!-- Mobile-only top-right Sign Out -->
        <button id="signOutBtnMobile" type="button" class="btn btn--ghost btn--signout topbar__signout-mobile" title="Sign Out" aria-label="Sign Out">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>

        <!-- Primary Actions -->
        <nav class="topbar__actions" aria-label="Primary actions">
          <button id="toggleSmsImportBtn" type="button" class="btn btn--surface topbar__sms-btn"
            aria-expanded="false" aria-controls="smsImportDrawer" title="Smart SMS &amp; Statement Import">
            <svg class="icon icon--sm text-saffron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span class="label-sm">SMS</span>
            <span class="label-md">&nbsp;Import</span>
          </button>

          <button id="openAccountsModalBtn" type="button" class="btn btn--surface topbar__accounts-btn" title="Manage Accounts">
            <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
            <span class="label-sm">Accounts</span>
          </button>

          <button id="openAddTxBtn" type="button" class="btn btn--primary topbar__log-btn">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Log Entry</span>
          </button>

          <button id="signOutBtn" type="button" class="btn btn--ghost btn--signout topbar__signout-desktop" title="Sign Out" aria-label="Sign Out">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span class="label-lg">Sign Out</span>
          </button>
        </nav>
      </div>
    </header>

    <!-- Main Dashboard -->
    <main class="dashboard-main">

      <!-- First-Time Onboarding Banner (shown when 0 accounts exist) -->
      <section id="emptyOnboardingBanner" class="lc-card onboarding-banner is-hidden" hidden>
        <div class="onboarding-banner__body">
          <span class="pill pill--saffron">Get Started</span>
          <h2 class="onboarding-banner__title">Add your first bank account or cash wallet</h2>
          <p class="onboarding-banner__desc">
            Enter your real starting balance once. Every expense, credit, and transfer updates your balance and charts automatically.
          </p>
        </div>
        <button id="emptyStartAccBtn" type="button" class="btn btn--primary btn--lg shrink-0">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Add First Account</span>
        </button>
      </section>

      <!-- 1. Compact Horizontal Accounts Strip -->
      <section aria-label="Accounts">
        <div class="section-head">
          <span class="section-eyebrow">Accounts</span>
          <span id="inheritedContextHint" class="context-hint">Add an account to start logging</span>
        </div>
        <div id="accountsStrip" class="accounts-strip hide-scrollbar scroll-fade-x"></div>
      </section>

      <!-- 2. Collapsible Smart SMS & Statement Import Drawer -->
      <section id="smsImportDrawer" class="drawer-panel" aria-hidden="true">
        <div class="drawer-inner">
          <div class="lc-card sms-card">
            <div class="sms-card__head">
              <div class="sms-card__title-group">
                <span class="sms-card__icon-box">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <div>
                  <h2 class="card-title">Smart SMS &amp; Statement Import</h2>
                  <p class="card-subtitle">Paste bank alerts, UPI receipts, or notes &mdash; one per line.</p>
                </div>
              </div>
              <div class="sms-card__controls">
                <label class="form-hint" for="smsImportAccountSelect">Target:</label>
                <select id="smsImportAccountSelect" class="lc-input lc-input--compact"></select>
                <button id="closeSmsImportBtn" type="button" class="icon-btn" aria-label="Close SMS Import">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <textarea id="smsImportInput" rows="3" class="lc-input sms-card__textarea"
              placeholder="INR 1,250.00 debited from A/C XX4821 at Amazon via UPI&#10;Credited Rs. 25,000 Salary NEFT"></textarea>

            <div class="sms-card__foot">
              <span class="form-hint">Detects amount, date (DD/MM/YYYY or YYYY-MM-DD), credit/debit, method, and category.</span>
              <button id="runSmsImportBtn" type="button" class="btn btn--primary">Parse Entries</button>
            </div>

            <div id="stagedSmsWrap" class="sms-staged is-hidden" hidden>
              <div class="sms-staged__head">
                <span class="sms-staged__title">Detected Entries (Review before importing)</span>
                <div class="sms-staged__actions">
                  <button id="discardStagedBtn" type="button" class="btn btn--ghost btn--sm">Discard</button>
                  <button id="commitStagedBtn" type="button" class="btn btn--emerald btn--sm">Import Selected</button>
                </div>
              </div>
              <div id="stagedSmsList" class="sms-staged__list lc-scroll"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Primary Charts Grid -->
      <section class="charts-grid">
        <!-- Hero Balance Trend Card (Center-Locked Swipe Scrubber + Rolling Dial) -->
        <div class="lc-hero-chart-card chart-card charts-grid__trend">
          <div class="hero-chart-topbar">
            <span id="reconcileSubLabel" class="reconcile-label">Opening ₹0 + Net ₹0</span>
            <div class="segmented" role="group" aria-label="Timeframe">
              <button type="button" data-granularity="day" class="segmented__btn granularity-btn">Day</button>
              <button type="button" data-granularity="month" class="segmented__btn granularity-btn">Month</button>
              <button type="button" data-granularity="year" class="segmented__btn granularity-btn">Year</button>
            </div>
          </div>

          <div class="hero-balance">
            <div class="scope-select-wrap">
              <select id="chartAccountSelect" aria-label="Account Scope" class="scope-select">
                <option value="all">All accounts</option>
              </select>
              <svg class="scope-select__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div id="scrubValue" class="hero-balance__value">₹0</div>
            <div id="scrubLabel" class="hero-balance__sub">Latest closing balance</div>
          </div>

          <div id="balanceChartContainer" tabindex="0" role="slider"
            aria-label="Balance history scrubber — swipe left or right, tap a period, or use arrow keys"
            class="balance-chart-container">
            <svg id="balanceChartSvg" class="chart-svg" role="img" aria-label="Balance Trend Line Chart"></svg>
          </div>

          <!-- Multi-Line All-Accounts Inspection Pill & Interactive Color Legend -->
          <div id="chartInspectWrap" class="chart-inspect-wrap is-hidden" hidden>
            <div id="chartInspectBanner" class="chart-inspect-pill"></div>
          </div>
          <div id="chartAccountLegend" class="chart-legend hide-scrollbar scroll-fade-x is-hidden" hidden aria-label="Account lines legend"></div>
        </div>

        <!-- Income vs Outflow Bars (Center-Locked Swipe Scrubber) -->
        <div class="lc-card chart-card charts-grid__inout">
          <div class="inout-head">
            <div>
              <h2 class="card-title">Income vs Outflow</h2>
              <p id="inOutHoverReadout" class="card-subtitle">Swipe or tap any period for exact totals</p>
            </div>
            <div class="inout-legend">
              <span class="legend-item"><span class="legend-swatch legend-swatch--in"></span>In</span>
              <span class="legend-item"><span class="legend-swatch legend-swatch--out"></span>Out</span>
            </div>
          </div>
          <div id="inOutChartContainer" tabindex="0" role="slider"
            aria-label="Income vs Outflow scrubber — swipe left or right, tap a period, or use arrow keys"
            class="inout-chart-container">
            <svg id="inOutChartSvg" class="chart-svg" role="img" aria-label="Income vs Outflow Bar Chart"></svg>
          </div>
        </div>
      </section>

      <!-- 4. Period Cashflow KPI Strip -->
      <section aria-label="Period Summary">
        <div class="section-head">
          <span id="kpiSectionEyebrow" class="section-eyebrow">6-Month Cashflow</span>
        </div>
        <div class="kpi-grid">
          <div class="lc-card kpi-card">
            <div class="kpi-card__head">
              <span id="kpiIncomeLabel" class="kpi-card__label">Income</span>
              <span class="kpi-dot kpi-dot--income"></span>
            </div>
            <div id="kpiIncome" class="kpi-card__value text-income">₹0</div>
            <p id="kpiIncomeSub" class="kpi-card__sub">0 credits in range</p>
          </div>

          <div class="lc-card kpi-card">
            <div class="kpi-card__head">
              <span id="kpiSpendLabel" class="kpi-card__label">Spend</span>
              <span class="kpi-dot kpi-dot--expense"></span>
            </div>
            <div id="kpiSpend" class="kpi-card__value text-expense">₹0</div>
            <p id="kpiSpendSub" class="kpi-card__sub">0 debits in range</p>
          </div>

          <div class="lc-card kpi-card">
            <div class="kpi-card__head">
              <span id="kpiNetLabel" class="kpi-card__label">Net Flow</span>
              <span class="kpi-dot kpi-dot--net"></span>
            </div>
            <div id="kpiNet" class="kpi-card__value">₹0</div>
            <p id="kpiNetSub" class="kpi-card__sub">Income minus spend</p>
          </div>

          <div class="lc-card kpi-card kpi-card--rate">
            <div class="kpi-card__head">
              <span class="kpi-card__label">Savings Rate</span>
              <span id="kpiSavingsBadge" class="pill pill--neutral">&mdash;</span>
            </div>
            <div id="kpiSavingsRate" class="kpi-card__value kpi-card__value--rate">0%</div>
            <p id="kpiSavingsSub" class="kpi-card__sub">Of period income</p>
          </div>
        </div>
      </section>

      <!-- 5. Category Spends Donut & Reconciled Transactions Ledger -->
      <section class="analytics-grid">
        <!-- Category Spends & Budgets Donut -->
        <div class="lc-card chart-card analytics-grid__donut">
          <div class="donut-card__head">
            <div class="min-w-0">
              <div class="donut-card__title-row">
                <h2 class="card-title">Category Spends</h2>
                <span id="donutRangeBadge" class="pill pill--range">6-Month</span>
              </div>
              <p class="card-subtitle">Tap any slice or row to filter the ledger</p>
            </div>
            <div class="donut-card__actions">
              <button id="donutClearFilterBtn" type="button" class="btn btn--saffron-soft btn--sm is-hidden" hidden>Reset</button>
              <button id="openBudgetsModalBtn" type="button" class="btn btn--surface btn--sm">Budget Caps</button>
            </div>
          </div>

          <div class="donut-stage">
            <div class="donut-wrap">
              <svg id="categoryDonutSvg" viewBox="0 0 220 220" class="donut-svg" role="img" aria-label="Category Spending Donut Chart"></svg>
              <div class="donut-center">
                <span id="donutCenterLabel" class="donut-center__label">Total Spend</span>
                <span id="donutCenterAmount" class="donut-center__amount">₹0</span>
                <span id="donutCenterSub" class="donut-center__sub"></span>
              </div>
            </div>
          </div>

          <div id="categoryLegendList" class="cat-legend-list lc-scroll"></div>
        </div>

        <!-- Transactions Ledger -->
        <div id="ledgerCard" class="lc-card chart-card analytics-grid__ledger">
          <div class="ledger-head">
            <div class="ledger-head__left">
              <h2 class="card-title">Transactions</h2>
              <span id="ledgerCountBadge" class="pill pill--neutral tabular-nums">0</span>
              <span id="ledgerRangeBadge" class="pill pill--range">6-Month</span>
              <span id="activeCategoryChip" class="filter-chip is-hidden" hidden>
                <span id="activeCategoryChipText"></span>
                <button id="clearCategoryFilterBtn" type="button" class="filter-chip__clear" aria-label="Clear category filter">&times;</button>
              </span>
            </div>

            <div class="ledger-head__right">
              <input id="ledgerSearchInput" type="search" placeholder="Search title, note, UPI&hellip;"
                class="lc-input lc-input--compact ledger-search" />
              <button id="exportCsvBtn" type="button" class="btn btn--surface btn--sm" title="Export Filtered CSV">
                <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>CSV</span>
              </button>
            </div>
          </div>

          <div class="ledger-type-pills hide-scrollbar">
            <button type="button" data-ledger-type="all" class="ledger-type-btn">All</button>
            <button type="button" data-ledger-type="expense" class="ledger-type-btn">Spend</button>
            <button type="button" data-ledger-type="income" class="ledger-type-btn">Income</button>
            <button type="button" data-ledger-type="transfer" class="ledger-type-btn">Transfers</button>
          </div>

          <div id="ledgerList" class="ledger-list lc-scroll"></div>
        </div>
      </section>
    </main>
  </div>

  <!-- ==================== MODAL 1: LOG / EDIT TRANSACTION ==================== -->
  <div id="txModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="txModalTitle">
    <div class="lc-card modal-dialog lc-scroll">
      <div class="modal-head">
        <h3 id="txModalTitle" class="modal-title">Log Entry</h3>
        <button type="button" class="icon-btn" data-close-modal="txModal" aria-label="Close dialog">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div class="tx-type-switcher">
        <button type="button" data-tx-type="expense" class="tx-type-tab">Spend</button>
        <button type="button" data-tx-type="income" class="tx-type-tab">Income</button>
        <button type="button" data-tx-type="transfer" class="tx-type-tab">Self-Transfer</button>
      </div>

      <form id="txForm" class="modal-stack">
        <input type="hidden" id="txEditId" />

        <div class="form-grid-2">
          <div>
            <label for="txAmount" class="form-label">Amount (₹)</label>
            <input id="txAmount" type="number" step="0.01" min="0.01" required placeholder="0.00" class="lc-input lc-input--amount" />
          </div>
          <div>
            <label for="txDate" class="form-label">Date</label>
            <input id="txDate" type="date" required class="lc-input" />
          </div>
        </div>

        <div>
          <label for="txTitle" class="form-label">Description / Merchant</label>
          <input id="txTitle" type="text" maxlength="140" required placeholder="e.g., Swiggy Dinner, Salary Credit, ATM Withdrawal" class="lc-input" />
        </div>

        <div class="form-grid-2">
          <div>
            <label id="txAccountLabel" for="txAccount" class="form-label">Account</label>
            <select id="txAccount" required class="lc-input"></select>
          </div>
          <div id="txToAccountWrap" class="is-hidden" hidden>
            <label for="txToAccount" class="form-label">To Account</label>
            <select id="txToAccount" class="lc-input"></select>
          </div>
          <div id="txMethodWrap">
            <label for="txMethod" class="form-label">Payment Method</label>
            <select id="txMethod" class="lc-input">
              <option value="UPI">UPI</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Credit Card">Credit Card</option>
              <option value="NetBanking">NetBanking / IMPS</option>
              <option value="Cash">Cash</option>
              <option value="Auto-Debit">Auto-Debit / ECS</option>
            </select>
          </div>
        </div>

        <div id="transferHintBox" class="hint-box is-hidden" hidden>
          Self-Transfers move money between your own accounts without inflating Income or Spends.
        </div>

        <div id="txCategorySection">
          <label class="form-label">Category</label>
          <div id="txCategoryGrid" class="tx-cat-grid lc-scroll"></div>
        </div>

        <div>
          <label for="txNotes" class="form-label">Notes (Optional)</label>
          <input id="txNotes" type="text" maxlength="200" placeholder="Optional reference or split note" class="lc-input lc-input--compact" />
        </div>

        <div class="modal-foot">
          <button type="button" class="btn btn--ghost" data-close-modal="txModal">Cancel</button>
          <button type="submit" id="txSubmitBtn" class="btn btn--primary">Save Entry</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==================== MODAL 2: ACCOUNT MANAGER ==================== -->
  <div id="accountsModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="accountsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--lg lc-scroll modal-stack">
      <div class="modal-head">
        <div>
          <h3 id="accountsModalTitle" class="modal-title">Manage Bank Accounts &amp; Wallets</h3>
          <p class="modal-desc">Set true starting balances, bank logos, colors, or credit card limits.</p>
        </div>
        <button type="button" class="icon-btn" data-close-modal="accountsModal" aria-label="Close dialog">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div id="accountsManagerList" class="acc-manager-list"></div>

      <div id="deleteAccountGuard" class="danger-box is-hidden" hidden>
        <div id="deleteGuardText" class="danger-box__text">Reassign transactions before deleting</div>
        <div id="reassignSelectWrap" class="danger-box__row">
          <label for="reassignTargetSelect" class="form-hint shrink-0">Move entries to:</label>
          <select id="reassignTargetSelect" class="lc-input lc-input--compact"></select>
        </div>
        <div class="modal-foot">
          <button type="button" id="cancelDeleteAccBtn" class="btn btn--ghost btn--sm">Cancel</button>
          <button type="button" id="confirmDeleteAccBtn" class="btn btn--danger btn--sm">Confirm Delete</button>
        </div>
      </div>

      <form id="accountForm" class="modal-section-divider">
        <div class="subpanel__head">
          <h4 id="accFormHeading" class="section-heading-accent">Add New Account</h4>
          <button type="button" id="resetAccFormBtn" class="link-btn is-hidden" hidden>Cancel Edit</button>
        </div>

        <input type="hidden" id="accEditId" />

        <div class="form-grid-2">
          <div>
            <label for="accName" class="form-label">Account Name</label>
            <input id="accName" type="text" maxlength="80" required placeholder="e.g., HDFC Savings, Regalia Card" class="lc-input" />
          </div>
          <div>
            <label for="accType" class="form-label">Account Type</label>
            <select id="accType" class="lc-input">
              <option value="Savings">Savings Bank</option>
              <option value="Current">Current Bank</option>
              <option value="Cash">Cash</option>
              <option value="UPI Wallet">UPI / Digital Wallet</option>
              <option value="Credit Card">Credit Card</option>
            </select>
          </div>
        </div>

        <!-- Bank Logo & Chart Line Color Picker -->
        <div class="subpanel">
          <div class="subpanel__head">
            <span class="subpanel__title">Bank Logo &amp; Chart Line Color</span>
            <span class="form-hint">Auto-suggested from IFSC prefix</span>
          </div>
          <div id="accLogoPickerGrid" class="logo-picker-grid" role="group" aria-label="Choose bank logo"></div>
          <div class="color-picker-row">
            <div id="accColorSwatches" class="color-swatches" role="group" aria-label="Choose account color"></div>
            <label class="color-custom-wrap" title="Pick a custom color">
              <input id="accColorCustom" type="color" value="#3B82F6" aria-label="Custom account color" />
              <span>Custom</span>
            </label>
          </div>
        </div>

        <!-- Standard Balance Mode (Savings / Current / Cash / UPI Wallet) -->
        <div id="accStandardBalPanel" class="subpanel">
          <div class="subpanel__head">
            <span class="subpanel__title">Balance Input Mode</span>
            <div class="segmented">
              <button type="button" data-bal-mode="opening" class="bal-mode-btn">Manual Opening</button>
              <button type="button" data-bal-mode="current" class="bal-mode-btn">Auto-Calc from Current</button>
            </div>
          </div>
          <div>
            <label id="accBalanceInputLabel" for="accBalanceInput" class="form-label form-label--sm">Starting / Opening Balance (₹)</label>
            <input id="accBalanceInput" type="number" step="0.01" required placeholder="0.00" class="lc-input tabular-nums" />
          </div>
          <p id="accBalanceFormulaHint" class="form-hint tabular-nums">Stored Opening Balance = ₹0</p>
        </div>

        <!-- Credit Card Panel (Shown when Account Type is Credit Card) -->
        <div id="accCreditCardPanel" class="subpanel is-hidden" hidden>
          <div class="subpanel__head">
            <span class="subpanel__title">Credit Card Details &amp; Limits</span>
            <span class="form-hint">Max limit never inflates cash total</span>
          </div>
          <div class="form-grid-3">
            <div>
              <label for="accCardLast4" class="form-label form-label--sm">Card Last 4 Digits</label>
              <input id="accCardLast4" type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off" placeholder="4821" class="lc-input lc-input--compact tabular-nums" />
            </div>
            <div>
              <label for="accCreditLimit" class="form-label form-label--sm">Max Limit (₹)</label>
              <input id="accCreditLimit" type="number" step="0.01" min="0" placeholder="100000" class="lc-input lc-input--compact tabular-nums" />
            </div>
            <div>
              <label for="accCardUsed" class="form-label form-label--sm">Used Limit (₹)</label>
              <input id="accCardUsed" type="number" step="0.01" min="0" placeholder="0" class="lc-input lc-input--compact tabular-nums" />
            </div>
          </div>
          <p id="accCreditFormulaHint" class="form-hint tabular-nums">Available ₹0 • Stored Debt ₹0</p>
          <p class="form-hint">Only the last 4 digits are saved &mdash; never enter full card number, expiry, or CVV.</p>
        </div>

        <!-- On-Demand Password-Gated Bank Details Vault -->
        <div class="subpanel">
          <div class="subpanel__head">
            <span class="subpanel__title">Bank Details Vault <span class="text-muted">(Optional)</span></span>
            <span class="form-hint">Fetched only after password check</span>
          </div>

          <div id="accBankLockedBox" class="bank-lock-box is-hidden" hidden>
            <div class="bank-lock-box__info">
              <svg class="icon text-saffron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <div class="min-w-0">
                <div id="accBankLockedHint" class="bank-lock-box__title truncate">Protected bank details</div>
                <div class="bank-lock-box__sub">Not loaded into browser until unlocked</div>
              </div>
            </div>
            <button type="button" id="unlockEditBankDetailsBtn" class="btn btn--saffron-soft btn--sm">Confirm Password</button>
          </div>

          <div id="accBankFieldsWrap" class="form-grid-3">
            <div>
              <label for="accNumber" class="form-label form-label--sm">A/C Number</label>
              <input id="accNumber" type="text" maxlength="40" autocomplete="off" spellcheck="false" placeholder="50100482914821" class="lc-input lc-input--compact tabular-nums" />
            </div>
            <div>
              <label for="accIfsc" class="form-label form-label--sm">IFSC Code <span class="text-muted">(Auto-logo)</span></label>
              <input id="accIfsc" type="text" maxlength="20" autocomplete="off" spellcheck="false" placeholder="HDFC0000123" class="lc-input lc-input--compact lc-input--upper tabular-nums" />
            </div>
            <div>
              <label for="accBranch" class="form-label form-label--sm">Branch</label>
              <input id="accBranch" type="text" maxlength="100" autocomplete="off" placeholder="Malad West" class="lc-input lc-input--compact" />
            </div>
          </div>
          <p id="accBankVaultStatus" class="form-hint is-hidden" hidden></p>
        </div>

        <div class="modal-foot">
          <button type="submit" id="accSubmitBtn" class="btn btn--primary">Add Account</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==================== MODAL 3: MONTHLY BUDGET CAPS ==================== -->
  <div id="budgetsModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="budgetsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--flex">
      <div class="modal-head">
        <div>
          <h3 id="budgetsModalTitle" class="modal-title">Monthly Category Budget Caps</h3>
          <p class="modal-desc">Set monthly limits (leave blank or 0 to remove a cap).</p>
        </div>
        <button type="button" class="icon-btn" data-close-modal="budgetsModal" aria-label="Close dialog">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <form id="budgetsForm" class="budgets-form">
        <div id="budgetsInputsList" class="budgets-list lc-scroll"></div>
        <div class="modal-foot modal-foot--between">
          <button type="button" class="btn btn--ghost" data-close-modal="budgetsModal">Cancel</button>
          <button type="submit" class="btn btn--primary">Save Caps</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==================== MODAL 4: CONFIRM DELETE TRANSACTION ==================== -->
  <div id="confirmDeleteTxModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="confirmDeleteTxTitle">
    <div class="lc-card modal-dialog modal-dialog--sm modal-stack">
      <div>
        <h3 id="confirmDeleteTxTitle" class="modal-title modal-title--sm">Delete Transaction?</h3>
        <p id="confirmDeleteTxText" class="modal-desc">This removes the entry and recalculates your balances immediately.</p>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn--ghost" data-close-modal="confirmDeleteTxModal">Cancel</button>
        <button type="button" id="confirmDeleteTxBtn" class="btn btn--danger">Delete Entry</button>
      </div>
    </div>
  </div>

  <!-- ==================== MODAL 5: CONFIRM PASSWORD (RE-AUTH) ==================== -->
  <div id="confirmPasswordModal" class="modal-backdrop modal-backdrop--auth is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="confirmPasswordTitle">
    <div class="lc-card modal-dialog modal-dialog--sm modal-stack">
      <div class="modal-head">
        <div class="modal-head__group">
          <span class="sms-card__icon-box">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <div>
            <h3 id="confirmPasswordTitle" class="modal-title modal-title--sm">Confirm Password</h3>
            <p id="confirmPasswordSubtitle" class="modal-desc">Enter your login password to continue.</p>
          </div>
        </div>
        <button type="button" class="icon-btn" data-close-modal="confirmPasswordModal" aria-label="Close dialog">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div id="confirmPasswordError" class="error-box is-hidden" hidden role="alert" aria-live="polite"></div>

      <form id="confirmPasswordForm" class="modal-stack" novalidate>
        <div>
          <label for="confirmPasswordInput" class="form-label">Account Password</label>
          <input id="confirmPasswordInput" type="password" autocomplete="current-password" required placeholder="Enter your password" class="lc-input" />
        </div>
        <div class="modal-foot">
          <button type="button" class="btn btn--ghost" data-close-modal="confirmPasswordModal">Cancel</button>
          <button type="submit" id="confirmPasswordSubmitBtn" class="btn btn--primary">Verify</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==================== MODAL 6: UNLOCKED BANK DETAILS VIEWER ==================== -->
  <div id="bankDetailsModal" class="modal-backdrop modal-backdrop--viewer is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="bankDetailsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--md modal-stack">
      <div class="modal-head">
        <div>
          <h3 id="bankDetailsModalTitle" class="modal-title modal-title--sm">Bank Details</h3>
          <p id="bankDetailsAccSub" class="modal-desc">Cleared from memory when closed</p>
        </div>
        <button type="button" class="icon-btn" data-close-modal="bankDetailsModal" aria-label="Close dialog">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div id="bankDetailsBody" class="acc-manager-list"></div>

      <div class="modal-foot modal-foot--between">
        <button type="button" id="bankDetailsEditBtn" class="btn btn--surface text-saffron">Edit Details</button>
        <button type="button" class="btn btn--primary" data-close-modal="bankDetailsModal">Done &amp; Lock</button>
      </div>
    </div>
  </div>

  <!-- Toast Notifications -->
  <div id="toastContainer" class="toast-container" aria-live="polite" aria-atomic="true"></div>

  <!-- External Application Module -->
  <script type="module" src="./app.js"></script>
</body>
</html>
