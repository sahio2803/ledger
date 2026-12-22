<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="LedgerCloud — Private multi-account personal finance ledger with reconciled balances, credit card tracking, category donut insights, and monthly budgets." />
  <meta name="theme-color" content="#0B0E14" />
  <meta name="referrer" content="no-referrer" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23FF9933'/%3E%3Cpath d='M6 22l7-7 5 5 8-10' fill='none' stroke='%23070A0F' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E" />
  <title>LedgerCloud — Personal Finance Ledger</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <style>
    :root {
      color-scheme: dark;
      --bg-canvas: #0B0E14;
      --bg-hero: #0E131B;
      --bg-surface: #111620;
      --bg-elevated: #171E2C;
      --bg-hover: #212B3E;
      --bg-input: #0B0E14;
      --border-hairline: rgba(148, 163, 184, 0.14);
      --border-subtle: rgba(148, 163, 184, 0.22);
      --border-strong: rgba(148, 163, 184, 0.34);
      --border-specular: rgba(255, 255, 255, 0.08);
      --text-strong: #F8FAFC;
      --text-primary: #E2E8F0;
      --text-secondary: #CBD5E1;
      --text-muted: #94A3B8;
      --text-on-accent: #070A0F;
      --saffron-400: #FFB366;
      --saffron-500: #FF9933;
      --saffron-600: #E67E17;
      --emerald-400: #34D399;
      --emerald-500: #10B981;
      --amber-400: #FACC15;
      --amber-500: #EAB308;
      --rose-300: #FDA4AF;
      --rose-400: #FB7185;
      --rose-500: #F43F5E;
      --rose-600: #E11D48;
      --container-max: 1280px;
      --header-h: 64px;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --radius-full: 999px;
      --shadow-card: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 8px 24px -12px rgba(0, 0, 0, 0.55);
      --shadow-hero: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 10px 28px -14px rgba(0, 0, 0, 0.65);
      --z-header: 30;
      --z-modal: 50;
      --z-viewer: 54;
      --z-auth-modal: 55;
      --z-toast: 60;
    }

    *, *::before, *::after { box-sizing: border-box; }
    [hidden], .is-hidden { display: none !important; }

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

    .lc-card, .lc-hero-chart-card, .topbar, .acc-chip, .ledger-row {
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

    h1, h2, h3, h4, p { margin: 0; }
    button, input, select, textarea { font-family: inherit; color: inherit; }

    .min-w-0 { min-width: 0; }
    .shrink-0 { flex-shrink: 0; }
    .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    .text-saffron { color: var(--saffron-400); }
    .text-income { color: var(--emerald-400); }
    .text-expense { color: var(--rose-400); }
    .text-muted { color: var(--text-muted); font-weight: 400; }
    .accent-saffron { accent-color: var(--saffron-500); }

    .icon { width: 16px; height: 16px; flex-shrink: 0; }
    .icon--xs { width: 13px; height: 13px; }
    .icon--sm { width: 14px; height: 14px; }
    .icon--lg { width: 19px; height: 19px; }

    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .lc-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
    .lc-scroll::-webkit-scrollbar-track { background: transparent; }
    .lc-scroll::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.24); border-radius: var(--radius-full); }

    .scroll-fade-x { -webkit-mask-image: none; mask-image: none; }
    .scroll-fade-x.has-overflow-right {
      -webkit-mask-image: linear-gradient(to right, #000 88%, transparent 100%);
      mask-image: linear-gradient(to right, #000 88%, transparent 100%);
    }
    .scroll-fade-x.has-overflow-left {
      -webkit-mask-image: linear-gradient(to left, #000 88%, transparent 100%);
      mask-image: linear-gradient(to left, #000 88%, transparent 100%);
    }
    .scroll-fade-x.has-overflow-left.has-overflow-right {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);
    }

    /* Auth Gate */
    .auth-gate { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1.25rem; }
    .auth-wrap { width: 100%; max-width: 26rem; display: flex; flex-direction: column; gap: 1.25rem; }
    .auth-head { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
    .auth-logo { width: 48px; height: 48px; border-radius: 14px; background: var(--saffron-500); color: var(--text-on-accent); display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 24px -10px rgba(255, 153, 51, 0.45); }
    .auth-title { font-size: 1.5rem; font-weight: 800; letter-spacing: -0.02em; color: #fff; }
    .auth-sub { font-size: 0.78rem; color: var(--text-muted); }
    .auth-card { background: var(--bg-surface); border: 1px solid var(--border-hairline); border-top-color: var(--border-specular); border-radius: var(--radius-lg); padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem; box-shadow: var(--shadow-card); }
    .auth-form { display: flex; flex-direction: column; gap: 0.9rem; }
    .auth-label { display: block; font-size: 0.75rem; font-weight: 500; color: var(--text-secondary); margin-bottom: 0.35rem; }
    .auth-id-group { display: flex; align-items: stretch; border-radius: var(--radius-md); overflow: hidden; background: var(--bg-input); border: 1px solid var(--border-subtle); }
    .auth-id-group:focus-within { border-color: var(--saffron-500); box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.2); }
    .auth-id-input { flex: 1; min-width: 0; border: 0; background: transparent; color: #fff; font-size: 0.875rem; padding: 0.65rem 0.85rem; outline: none; }
    .auth-id-suffix { display: flex; align-items: center; padding: 0 0.75rem; font-size: 0.75rem; font-weight: 600; color: var(--saffron-400); background: var(--bg-elevated); border-left: 1px solid var(--border-hairline); flex-shrink: 0; }
    .auth-hint { margin-top: 0.35rem; font-size: 0.7rem; color: var(--text-muted); }
    .auth-pwd-wrap { position: relative; }
    .auth-pwd-input { width: 100%; border-radius: var(--radius-md); background: var(--bg-input); border: 1px solid var(--border-subtle); color: #fff; font-size: 0.875rem; padding: 0.65rem 2.75rem 0.65rem 0.85rem; outline: none; }
    .auth-pwd-input:focus { border-color: var(--saffron-500); box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.2); }
    .auth-pwd-toggle { position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%); width: 32px; height: 32px; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-muted); cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .auth-pwd-toggle:hover { color: #fff; }
    .auth-submit { width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; border: 0; border-radius: var(--radius-md); padding: 0.7rem 1rem; background: var(--saffron-500); color: var(--text-on-accent); font-size: 0.875rem; font-weight: 700; cursor: pointer; }
    .auth-submit:hover:not(:disabled) { background: var(--saffron-400); }
    .auth-submit:disabled { opacity: 0.55; cursor: not-allowed; }
    .auth-spinner { width: 15px; height: 15px; border-radius: 50%; border: 2px solid rgba(7, 10, 15, 0.28); border-top-color: #070A0F; animation: lcSpin 0.7s linear infinite; }
    @keyframes lcSpin { to { transform: rotate(360deg); } }
    .auth-error { border-radius: var(--radius-md); padding: 0.65rem 0.85rem; font-size: 0.75rem; background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.32); color: var(--rose-300); }
    .auth-foot { padding-top: 0.75rem; border-top: 1px solid rgba(30, 41, 59, 0.88); display: flex; align-items: center; justify-content: space-between; font-size: 0.7rem; color: var(--text-muted); }
    .auth-conn { display: inline-flex; align-items: center; gap: 0.4rem; }
    .auth-conn-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--saffron-500); }

    /* Surfaces, Inputs, Buttons, Pills */
    .lc-card { background: var(--bg-surface); border: 1px solid var(--border-hairline); border-top-color: var(--border-specular); border-radius: var(--radius-lg); box-shadow: var(--shadow-card); }
    .lc-hero-chart-card { background: var(--bg-hero); border: 1px solid rgba(148, 163, 184, 0.16); border-top-color: rgba(255, 255, 255, 0.1); border-radius: var(--radius-lg); box-shadow: var(--shadow-hero); }
    .lc-input { width: 100%; background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); color: var(--text-strong); font-size: 0.875rem; padding: 0.6rem 0.85rem; transition: border-color 0.15s, box-shadow 0.15s; }
    .lc-input::placeholder { color: #64748B; }
    .lc-input:focus { outline: none; border-color: var(--saffron-500); box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.18); }
    .lc-input--compact { padding: 0.45rem 0.7rem; font-size: 0.78rem; border-radius: 10px; }
    .lc-input--amount { font-size: 1rem; font-weight: 700; font-variant-numeric: tabular-nums; }
    .lc-input--upper { text-transform: uppercase; }

    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; border: 1px solid transparent; border-radius: var(--radius-md); padding: 0.52rem 0.9rem; font-size: 0.78rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.1s; }
    .btn:active:not(:disabled) { transform: scale(0.98); }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn--sm { padding: 0.36rem 0.68rem; font-size: 0.72rem; border-radius: 9px; }
    .btn--lg { padding: 0.65rem 1.1rem; font-size: 0.85rem; }
    .btn--primary { background: var(--saffron-500); color: var(--text-on-accent); }
    .btn--primary:hover:not(:disabled) { background: var(--saffron-400); }
    .btn--surface { background: var(--bg-elevated); border-color: var(--border-hairline); color: var(--text-primary); }
    .btn--surface:hover:not(:disabled) { background: var(--bg-hover); border-color: var(--border-subtle); }
    .btn--ghost { background: transparent; color: var(--text-muted); }
    .btn--ghost:hover:not(:disabled) { background: var(--bg-elevated); color: var(--text-strong); }
    .btn--saffron-soft { background: rgba(255, 153, 51, 0.14); border-color: rgba(255, 153, 51, 0.32); color: var(--saffron-400); }
    .btn--saffron-soft:hover:not(:disabled) { background: rgba(255, 153, 51, 0.22); }
    .btn--emerald { background: var(--emerald-500); color: var(--text-on-accent); }
    .btn--emerald:hover:not(:disabled) { background: var(--emerald-400); }
    .btn--danger { background: var(--rose-600); color: #fff; }
    .btn--danger:hover:not(:disabled) { background: var(--rose-500); }
    .btn--danger-soft { background: rgba(244, 63, 94, 0.12); border-color: rgba(244, 63, 94, 0.28); color: var(--rose-300); }
    .btn--danger-soft:hover:not(:disabled) { background: rgba(244, 63, 94, 0.22); }
    .btn--signout:hover:not(:disabled) { background: rgba(244, 63, 94, 0.14); border-color: rgba(244, 63, 94, 0.32); color: var(--rose-300); }
    .icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 9px; background: transparent; color: var(--text-muted); cursor: pointer; }
    .icon-btn:hover { background: var(--bg-elevated); color: var(--text-strong); }
    .icon-btn--edit:hover { color: var(--saffron-400); }
    .icon-btn--del:hover { background: rgba(244, 63, 94, 0.14); color: var(--rose-400); }
    .link-btn { border: 0; background: transparent; padding: 0; font-size: 0.72rem; color: var(--text-muted); text-decoration: underline; cursor: pointer; }
    .link-btn:hover { color: var(--text-strong); }

    .pill { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.18rem 0.52rem; border-radius: var(--radius-full); font-size: 0.6875rem; font-weight: 600; line-height: 1.25; }
    .pill--id { border-radius: 6px; background: var(--bg-elevated); border: 1px solid var(--border-hairline); color: var(--saffron-400); max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pill--sync { background: var(--bg-elevated); border: 1px solid var(--border-hairline); color: var(--text-secondary); }
    .pill--saffron { background: rgba(255, 153, 51, 0.14); border: 1px solid rgba(255, 153, 51, 0.3); color: var(--saffron-400); }
    .pill--range { background: var(--bg-elevated); border: 1px solid var(--border-hairline); color: var(--text-muted); }
    .pill--neutral { background: var(--bg-elevated); color: var(--text-secondary); }
    .pill--healthy { background: rgba(16, 185, 129, 0.15); color: var(--emerald-400); }
    .pill--steady { background: rgba(255, 153, 51, 0.15); color: var(--saffron-400); }
    .pill--deficit { background: rgba(244, 63, 94, 0.16); color: var(--rose-400); }

    .sync-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--saffron-500); }
    .sync-dot--cloud { background: var(--emerald-500); }
    .sync-dot--error { background: var(--rose-500); }
    @keyframes softPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    .sync-pulse { animation: softPulse 1.8s ease-in-out infinite; }

    /* Header */
    .topbar { position: sticky; top: 0; z-index: var(--z-header); background: rgba(11, 14, 20, 0.94); border-bottom: 1px solid var(--border-hairline); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    .topbar__inner { max-width: var(--container-max); margin: 0 auto; min-height: var(--header-h); padding: 0.65rem 1rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem 0.75rem; }
    .topbar__brand { display: flex; align-items: center; gap: 0.65rem; min-width: 0; flex: 1 1 auto; }
    .brand-mark { width: 34px; height: 34px; border-radius: 10px; background: var(--saffron-500); color: var(--text-on-accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .topbar__titles { min-width: 0; }
    .topbar__title-row { display: flex; align-items: center; gap: 0.5rem; min-width: 0; }
    .topbar__title { font-size: 0.95rem; font-weight: 700; letter-spacing: -0.015em; color: var(--text-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .topbar__subtitle { display: none; font-size: 0.6875rem; color: var(--text-muted); }
    .topbar__signout-mobile { display: inline-flex; padding: 0.5rem; flex-shrink: 0; }
    .topbar__actions { display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: 0.5rem; width: 100%; flex-shrink: 0; }
    .topbar__signout-desktop, .label-md, .label-lg, .sync-wrap { display: none; }
    .label-sm { display: inline; }
    .topbar__sms-btn, .topbar__accounts-btn { padding: 0.55rem 0.75rem; justify-content: center; }
    .topbar__log-btn { padding: 0.55rem 0.9rem; font-size: 0.8rem; justify-content: center; }

    /* Main */
    .dashboard-main { max-width: var(--container-max); margin: 0 auto; padding: 1rem 1rem 4rem; display: flex; flex-direction: column; gap: 1.25rem; }
    .onboarding-banner { padding: 1.25rem; border-color: rgba(255, 153, 51, 0.35); display: flex; flex-direction: column; gap: 1rem; }
    .onboarding-banner__body { display: flex; flex-direction: column; gap: 0.4rem; }
    .onboarding-banner__title { font-size: 1.05rem; font-weight: 700; color: var(--text-strong); }
    .onboarding-banner__desc { font-size: 0.8125rem; color: var(--text-muted); max-width: 42rem; }
    .section-head { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.5rem; }
    .section-eyebrow { font-size: 0.6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); }
    .context-hint { font-size: 0.7rem; color: var(--text-muted); }
    .context-hint strong { color: var(--saffron-400); }
    .card-title { font-size: 0.875rem; font-weight: 600; color: var(--text-strong); }
    .card-subtitle { font-size: 0.74rem; color: var(--text-muted); margin-top: 0.15rem; }

    /* Bank Badges & Accounts Strip */
    .bank-badge { width: 24px; height: 24px; border-radius: 7px; border: 1px solid var(--border-hairline); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; padding: 2px; }
    .bank-badge--xs { width: 17px; height: 17px; border-radius: 5px; padding: 1px; }
    .bank-badge--lg { width: 32px; height: 32px; border-radius: 9px; padding: 3px; }
    .bank-badge__img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .bank-badge__fallback { display: inline-flex; align-items: center; justify-content: center; font-size: 0.62rem; font-weight: 800; line-height: 1; }
    .bank-badge--xs .bank-badge__fallback { font-size: 0.52rem; }
    .bank-badge--lg .bank-badge__fallback { font-size: 0.72rem; }

    .accounts-strip { display: flex; align-items: stretch; gap: 0.65rem; overflow-x: auto; padding-bottom: 0.25rem; }
    .acc-chip { flex-shrink: 0; min-width: 176px; display: flex; flex-direction: column; justify-content: space-between; text-align: left; background: var(--bg-surface); border: 1px solid var(--border-hairline); border-top-color: var(--border-specular); border-radius: var(--radius-lg); padding: 0.72rem 0.9rem; cursor: pointer; transition: border-color 0.15s, background-color 0.15s, box-shadow 0.15s; }
    .acc-chip:hover { border-color: var(--border-strong); }
    .acc-chip.is-active { background: var(--bg-elevated); }
    .acc-chip--all.is-active { border-color: var(--saffron-500); box-shadow: 0 0 0 1px rgba(255, 153, 51, 0.45); }
    .acc-chip__head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.35rem; }
    .acc-chip__title-wrap { display: flex; align-items: center; gap: 0.42rem; min-width: 0; }
    .acc-chip__name { font-size: 0.76rem; font-weight: 600; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .acc-chip__name--upper { font-size: 0.6875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
    .acc-chip.is-active .acc-chip__name { color: var(--text-strong); }
    .acc-chip--all.is-active .acc-chip__name { color: var(--saffron-400); }
    .acc-chip__type { font-size: 0.625rem; font-weight: 600; padding: 0.12rem 0.4rem; border-radius: 5px; background: var(--bg-canvas); color: var(--text-muted); flex-shrink: 0; }
    .acc-chip__bal-row { display: flex; align-items: baseline; justify-content: space-between; gap: 0.5rem; }
    .acc-chip__bal-main { display: inline-flex; align-items: baseline; gap: 0.28rem; min-width: 0; }
    .acc-chip__bal { font-size: 0.96rem; font-weight: 700; color: var(--text-strong); font-variant-numeric: tabular-nums; }
    .acc-chip__due-tag { font-size: 0.56rem; font-weight: 800; letter-spacing: 0.05em; color: var(--rose-400); }
    .acc-chip__due-tag--clear { color: var(--emerald-400); }
    .acc-chip__mask { font-size: 0.64rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--text-muted); flex-shrink: 0; }
    .acc-chip__foot { margin-top: 0.35rem; font-size: 0.63rem; color: var(--text-muted); display: flex; align-items: center; justify-content: space-between; gap: 0.4rem; font-variant-numeric: tabular-nums; }
    .acc-chip__util { margin-top: 0.36rem; display: flex; flex-direction: column; gap: 0.14rem; }
    .acc-chip__util-track { height: 4px; width: 100%; border-radius: var(--radius-full); background: var(--bg-canvas); overflow: hidden; }
    .acc-chip__util-fill { height: 100%; border-radius: var(--radius-full); transition: width 0.2s, background-color 0.2s; }
    .acc-chip--add { flex-shrink: 0; min-width: 132px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.3rem; background: transparent; border: 1px dashed var(--border-subtle); border-radius: var(--radius-lg); padding: 0.75rem; color: var(--text-muted); font-size: 0.72rem; font-weight: 600; cursor: pointer; }
    .acc-chip--add:hover { border-color: var(--saffron-500); color: var(--saffron-400); background: rgba(255, 153, 51, 0.06); }

    /* SMS Drawer */
    .drawer-panel { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease; }
    .drawer-panel.open { grid-template-rows: 1fr; opacity: 1; }
    .drawer-inner { overflow: hidden; }
    .sms-card { padding: 1rem 1.15rem; border-color: rgba(255, 153, 51, 0.3); display: flex; flex-direction: column; gap: 0.85rem; }
    .sms-card__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; }
    .sms-card__title-group { display: flex; align-items: center; gap: 0.65rem; }
    .sms-card__icon-box { width: 34px; height: 34px; border-radius: 10px; background: rgba(255, 153, 51, 0.14); border: 1px solid rgba(255, 153, 51, 0.3); color: var(--saffron-400); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .sms-card__controls { display: flex; align-items: center; gap: 0.5rem; }
    .sms-card__textarea { resize: vertical; min-height: 76px; }
    .sms-card__foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .sms-staged { padding-top: 0.85rem; border-top: 1px solid var(--border-hairline); display: flex; flex-direction: column; gap: 0.65rem; }
    .sms-staged__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .sms-staged__title { font-size: 0.76rem; font-weight: 600; color: var(--text-primary); }
    .sms-staged__actions { display: flex; align-items: center; gap: 0.4rem; }
    .sms-staged__list { display: flex; flex-direction: column; gap: 0.5rem; max-height: 224px; overflow-y: auto; }
    .sms-staged-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.6rem 0.75rem; border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); cursor: pointer; }
    .sms-staged-row__left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .sms-staged-row__title { font-size: 0.78rem; font-weight: 600; color: var(--text-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sms-staged-row__meta { font-size: 0.68rem; color: var(--text-muted); }
    .sms-staged-row__amt { font-size: 0.78rem; font-weight: 700; font-variant-numeric: tabular-nums; flex-shrink: 0; }

    /* Charts */
    .charts-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; align-items: stretch; }
    .chart-card { padding: 1rem 1.15rem; display: flex; flex-direction: column; }
    .hero-chart-topbar { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; }
    .reconcile-label { font-size: 0.7rem; color: var(--text-muted); font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .segmented { display: inline-flex; align-items: center; padding: 2px; border-radius: 10px; background: var(--bg-canvas); border: 1px solid var(--border-hairline); flex-shrink: 0; }
    .segmented__btn, .bal-mode-btn { border: 0; background: transparent; color: var(--text-muted); font-size: 0.6875rem; font-weight: 600; padding: 0.28rem 0.65rem; border-radius: 8px; cursor: pointer; }
    .segmented__btn:hover, .bal-mode-btn:hover { color: var(--text-strong); }
    .segmented__btn.is-active, .bal-mode-btn.is-active { background: var(--saffron-500); color: var(--text-on-accent); }

    .hero-balance { display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 0.75rem; }
    .scope-select-wrap { position: relative; display: inline-flex; align-items: center; }
    .scope-select { appearance: none; -webkit-appearance: none; background: transparent; border: 0; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500; padding: 0.15rem 1.5rem 0.15rem 0.5rem; cursor: pointer; text-align: center; }
    .scope-select:focus { outline: none; }
    .scope-select option { background: var(--bg-hero); color: var(--text-strong); }
    .scope-select__chevron { width: 15px; height: 15px; color: var(--text-muted); pointer-events: none; position: absolute; right: 0.2rem; }
    .hero-balance__value { margin-top: 0.25rem; font-size: 2.1rem; font-weight: 800; line-height: 1.1; letter-spacing: -0.025em; color: var(--text-strong); font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; justify-content: center; min-height: 1.15em; }
    .dial-visual { display: inline-flex; align-items: baseline; justify-content: center; }
    .dial-static { display: inline-block; line-height: 1.1; }
    .dial-col { display: inline-block; height: 1.1em; line-height: 1.1em; overflow: hidden; vertical-align: bottom; }
    .dial-strip { display: flex; flex-direction: column; will-change: transform; transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
    .dial-strip.is-instant { transition: none; }
    .dial-cell { height: 1.1em; line-height: 1.1em; text-align: center; }
    .hero-balance__sub { margin-top: 0.35rem; font-size: 0.7rem; font-weight: 500; color: var(--text-muted); font-variant-numeric: tabular-nums; }

    .balance-chart-container, .inout-chart-container, .card-chart-container { position: relative; width: 100%; overflow: hidden; touch-action: pan-y; cursor: grab; border-radius: var(--radius-md); }
    .balance-chart-container { height: 232px; }
    .inout-chart-container { flex: 1; min-height: 228px; }
    .card-chart-container { height: 204px; }
    .balance-chart-container.is-dragging, .inout-chart-container.is-dragging, .card-chart-container.is-dragging { cursor: grabbing; }
    .balance-chart-container:focus-visible, .inout-chart-container:focus-visible, .card-chart-container:focus-visible { outline: none; box-shadow: 0 0 0 2px rgba(255, 153, 51, 0.5); }
    .chart-svg { width: 100%; height: 100%; display: block; overflow: hidden; }
    .chart-acc-line { transition: opacity 0.16s ease, stroke-width 0.16s ease; }

    /* Zero-shift reserved-height hover inspection pill */
    .chart-inspect-wrap { display: flex; justify-content: center; min-height: 32px; margin-top: 0.45rem; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.16s ease, visibility 0.16s ease; }
    .chart-inspect-wrap.is-visible { opacity: 1; visibility: visible; pointer-events: auto; }
    .chart-inspect-pill { display: inline-flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 0.38rem; padding: 0.3rem 0.7rem; border-radius: var(--radius-full); background: var(--bg-canvas); border: 1px solid var(--border-subtle); font-size: 0.71rem; color: var(--text-primary); font-variant-numeric: tabular-nums; }
    .chart-legend { display: flex; align-items: center; gap: 0.45rem; overflow-x: auto; margin-top: 0.65rem; padding-bottom: 0.15rem; }
    .chart-legend-chip { flex-shrink: 0; display: inline-flex; align-items: center; gap: 0.36rem; padding: 0.26rem 0.58rem; border-radius: var(--radius-full); background: var(--bg-canvas); border: 1px solid var(--border-hairline); font-size: 0.69rem; font-weight: 600; color: var(--text-secondary); cursor: pointer; }
    .chart-legend-chip:hover { border-color: var(--border-strong); color: var(--text-strong); }
    .chart-legend-chip.is-active { background: var(--bg-elevated); color: var(--text-strong); }
    .chart-legend-chip__line { width: 12px; height: 0; border-top: 2.5px solid currentColor; border-radius: 2px; flex-shrink: 0; }

    .inout-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.75rem; }
    .inout-legend { display: flex; align-items: center; gap: 0.75rem; font-size: 0.7rem; color: var(--text-muted); flex-shrink: 0; }
    .legend-item { display: inline-flex; align-items: center; gap: 0.3rem; }
    .legend-swatch { width: 8px; height: 8px; border-radius: 2px; }
    .legend-swatch--in { background: var(--emerald-500); }
    .legend-swatch--out { background: var(--rose-500); }

    .card-chart-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 0.65rem 0.75rem; margin-bottom: 0.85rem; }
    .card-chart-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem; flex-shrink: 0; }
    .card-scope-select { width: auto; min-width: 120px; padding-right: 1.5rem; }
    .cc-util-fill--warn { background: var(--amber-500); }
    .cc-limit-note { margin-top: 0.25rem; font-size: 0.62rem; }
    .cc-limit-lock-box { display: flex; align-items: center; justify-content: space-between; gap: 0.4rem; padding: 0.28rem 0.3rem 0.28rem 0.6rem; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border-hairline); min-height: 33px; }
    .cc-limit-lock-box__val { font-size: 0.74rem; font-weight: 700; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cc-limit-lock-box__btn { padding: 0.22rem 0.48rem; font-size: 0.63rem; border-radius: 7px; flex-shrink: 0; }
    .card-chart-empty { flex: 1; min-height: 224px; border-radius: var(--radius-md); background: rgba(11, 14, 20, 0.72); border: 1px dashed var(--border-subtle); padding: 1.5rem 1rem; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 0.65rem; }
    .card-chart-empty__icon { width: 42px; height: 42px; border-radius: 12px; background: rgba(255, 153, 51, 0.12); border: 1px solid rgba(255, 153, 51, 0.28); display: flex; align-items: center; justify-content: center; color: var(--saffron-400); }
    .card-chart-empty__title { font-size: 0.88rem; font-weight: 600; color: var(--text-strong); margin-bottom: 0.2rem; }
    .card-chart-live { display: flex; flex-direction: column; flex: 1; }
    .card-due-hero { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.55rem; }
    .card-due-hero__value-row { display: flex; align-items: baseline; gap: 0.45rem; flex-wrap: wrap; }
    .card-due-hero__value { font-size: 1.7rem; font-weight: 800; letter-spacing: -0.025em; color: var(--text-strong); line-height: 1.1; font-variant-numeric: tabular-nums; }
    .card-due-tag { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.06em; padding: 0.15rem 0.44rem; border-radius: 6px; background: rgba(244, 63, 94, 0.16); color: var(--rose-400); }
    .card-due-tag--clear { background: rgba(16, 185, 129, 0.15); color: var(--emerald-400); }
    .card-due-hero__sub { margin-top: 0.2rem; font-size: 0.72rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }
    .card-util-bar-wrap { margin-bottom: 0.75rem; display: flex; flex-direction: column; gap: 0.25rem; }
    .card-util-bar__meta { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; font-size: 0.67rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }
    .card-util-bar__track { height: 6px; width: 100%; border-radius: var(--radius-full); background: var(--bg-canvas); overflow: hidden; }
    .card-util-bar__fill { height: 100%; border-radius: var(--radius-full); transition: width 0.25s, background-color 0.25s; }

    /* Cashflow 2x2 */
    .cashflow-panel { display: flex; flex-direction: column; gap: 0.55rem; }
    .cashflow-panel__head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0 0.1rem; }
    .kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.85rem; flex: 1; }
    .kpi-card { padding: 1.05rem; display: flex; flex-direction: column; justify-content: space-between; min-height: 118px; }
    .kpi-card--rate { background: rgba(17, 22, 32, 0.74); }
    .kpi-card__head { display: flex; align-items: center; justify-content: space-between; gap: 0.4rem; margin-bottom: 0.4rem; }
    .kpi-card__label { font-size: 0.75rem; font-weight: 500; color: var(--text-muted); }
    .kpi-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .kpi-dot--income { background: var(--emerald-500); }
    .kpi-dot--expense { background: var(--rose-500); }
    .kpi-dot--net { background: var(--saffron-500); }
    .kpi-card__value { font-size: 1.35rem; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: var(--text-strong); font-variant-numeric: tabular-nums; }
    .kpi-card__value--rate { color: var(--text-primary); }
    .kpi-card__sub { margin-top: 0.35rem; font-size: 0.7rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }

    /* Donut & Ledger */
    .analytics-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
    .donut-card__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.75rem; }
    .donut-card__title-row { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
    .donut-card__actions { display: flex; align-items: center; gap: 0.4rem; flex-shrink: 0; }
    .donut-stage { display: flex; align-items: center; justify-content: center; margin: 0.4rem 0 0.75rem; }
    .donut-wrap { position: relative; width: 212px; height: 212px; }
    .donut-svg { width: 100%; height: 100%; overflow: visible; }
    .donut-slice { cursor: pointer; transition: opacity 0.18s, stroke-width 0.18s, filter 0.18s; }
    .donut-slice:focus { outline: none; }
    .donut-slice:focus-visible { filter: drop-shadow(0 0 6px rgba(255, 153, 51, 0.75)); }
    .donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 1.75rem; pointer-events: none; }
    .donut-center__label { font-size: 0.7rem; font-weight: 600; color: var(--text-muted); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .donut-center__amount { margin-top: 0.15rem; font-size: 1.25rem; font-weight: 800; letter-spacing: -0.02em; color: var(--text-strong); font-variant-numeric: tabular-nums; }
    .donut-center__sub { margin-top: 0.15rem; font-size: 0.65rem; font-weight: 600; color: var(--text-muted); font-variant-numeric: tabular-nums; }

    .cat-legend-list { display: flex; flex-direction: column; gap: 0.5rem; max-height: 296px; overflow-y: auto; padding-right: 0.25rem; }
    .cat-legend-row { width: 100%; text-align: left; padding: 0.6rem 0.7rem; border-radius: var(--radius-md); background: rgba(14, 19, 27, 0.75); border: 1px solid var(--border-hairline); cursor: pointer; }
    .cat-legend-row:hover { border-color: var(--border-subtle); }
    .cat-legend-row.is-selected { background: var(--bg-elevated); border-color: rgba(255, 153, 51, 0.75); }
    .cat-legend-row__top { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .cat-legend-row__left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .cat-icon-box { width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .cat-legend-row__name { font-size: 0.78rem; font-weight: 500; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cat-legend-row__share { font-size: 0.68rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }
    .cat-legend-row__amt { font-size: 0.78rem; font-weight: 700; color: var(--text-strong); font-variant-numeric: tabular-nums; flex-shrink: 0; }
    .cat-minor-toggle { width: 100%; padding: 0.52rem 0.7rem; border-radius: var(--radius-md); background: transparent; border: 1px dashed var(--border-subtle); color: var(--text-muted); font-size: 0.71rem; font-weight: 600; cursor: pointer; }
    .cat-minor-toggle:hover, .cat-minor-toggle.is-active { border-color: var(--border-strong); color: var(--text-strong); background: rgba(23, 30, 44, 0.55); }
    .budget-bar { margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.25rem; }
    .budget-bar__meta { display: flex; align-items: center; justify-content: space-between; font-size: 0.65rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }
    .budget-bar__track { height: 6px; width: 100%; border-radius: var(--radius-full); background: var(--bg-canvas); overflow: hidden; }
    .budget-bar__fill { height: 100%; border-radius: var(--radius-full); }
    .budget-bar__fill--ok { background: var(--emerald-500); }
    .budget-bar__fill--warn { background: var(--saffron-500); }
    .budget-bar__fill--over { background: var(--rose-500); }

    .ledger-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem; margin-bottom: 0.75rem; }
    .ledger-head__left { display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem; }
    .ledger-head__right { display: flex; align-items: center; gap: 0.5rem; width: 100%; }
    .ledger-search { flex: 1; min-width: 0; }
    .filter-chip { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.16rem 0.55rem; border-radius: var(--radius-full); font-size: 0.6875rem; font-weight: 600; background: rgba(255, 153, 51, 0.15); border: 1px solid rgba(255, 153, 51, 0.35); color: var(--saffron-400); }
    .filter-chip__clear { border: 0; background: transparent; padding: 0; color: inherit; font-size: 0.9rem; line-height: 1; cursor: pointer; }
    .ledger-type-pills { display: flex; align-items: center; gap: 0.4rem; overflow-x: auto; margin-bottom: 0.75rem; padding-bottom: 0.15rem; }
    .ledger-type-btn { padding: 0.32rem 0.75rem; border-radius: 9px; border: 1px solid var(--border-hairline); background: var(--bg-canvas); color: var(--text-muted); font-size: 0.75rem; font-weight: 600; cursor: pointer; white-space: nowrap; }
    .ledger-type-btn:hover { color: var(--text-strong); }
    .ledger-type-btn.is-active { background: var(--saffron-500); border-color: var(--saffron-500); color: var(--text-on-accent); }
    .ledger-list { max-height: 460px; overflow-y: auto; padding-right: 0.25rem; }
    .ledger-date-group + .ledger-date-group { margin-top: 0.35rem; }
    .ledger-date-header { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 0.45rem 0.15rem 0.35rem; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-muted); background: var(--bg-surface); border-bottom: 1px solid rgba(148, 163, 184, 0.12); }
    .ledger-date-header__sum { font-size: 0.68rem; font-weight: 600; font-variant-numeric: tabular-nums; }
    .ledger-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.72rem 0; border-bottom: 1px solid rgba(148, 163, 184, 0.08); }
    .ledger-row:last-child { border-bottom: 0; }
    .ledger-row__left { display: flex; align-items: center; gap: 0.7rem; min-width: 0; }
    .ledger-row__icon { width: 36px; height: 36px; border-radius: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .ledger-row__title { font-size: 0.84rem; font-weight: 600; color: var(--text-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ledger-row__meta, .ledger-row__notes { font-size: 0.7rem; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ledger-row__notes { font-size: 0.68rem; margin-top: 0.12rem; }
    .ledger-row__right { display: flex; align-items: center; gap: 0.3rem; flex-shrink: 0; }
    .ledger-row__amount { font-size: 0.86rem; font-weight: 700; font-variant-numeric: tabular-nums; margin-right: 0.15rem; }
    .ledger-row__actions { display: flex; align-items: center; gap: 0.1rem; opacity: 0.45; transition: opacity 0.15s; }
    .ledger-row:hover .ledger-row__actions, .ledger-row:focus-within .ledger-row__actions { opacity: 1; }
    @media (hover: none) { .ledger-row__actions { opacity: 0.8; } }
    .acc-dot-inline { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 0.28rem; vertical-align: 1px; }
    .empty-box { border-radius: var(--radius-md); background: rgba(11, 14, 20, 0.75); border: 1px dashed var(--border-subtle); padding: 1.15rem; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.65rem; font-size: 0.76rem; color: var(--text-muted); }
    .ledger-empty { padding: 3rem 1rem; text-align: center; font-size: 0.78rem; color: var(--text-muted); }

    /* Modals */
    .modal-backdrop { position: fixed; inset: 0; z-index: var(--z-modal); display: flex; align-items: center; justify-content: center; padding: 1rem; background: rgba(0, 0, 0, 0.76); }
    .modal-backdrop--viewer { z-index: var(--z-viewer); background: rgba(0, 0, 0, 0.82); }
    .modal-backdrop--auth { z-index: var(--z-auth-modal); background: rgba(0, 0, 0, 0.82); }
    .modal-dialog { width: 100%; max-width: 32rem; max-height: 92vh; overflow-y: auto; padding: 1.25rem; }
    .modal-dialog--sm { max-width: 24rem; }
    .modal-dialog--md { max-width: 28rem; }
    .modal-dialog--lg { max-width: 38rem; }
    .modal-dialog--flex { display: flex; flex-direction: column; max-height: 90vh; overflow: hidden; }
    .modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.75rem; margin-bottom: 1rem; }
    .modal-head__group { display: flex; align-items: center; gap: 0.65rem; }
    .modal-title { font-size: 1rem; font-weight: 700; color: var(--text-strong); }
    .modal-title--sm { font-size: 0.92rem; }
    .modal-desc { font-size: 0.74rem; color: var(--text-muted); margin-top: 0.15rem; }
    .modal-stack { display: flex; flex-direction: column; gap: 0.9rem; }
    .modal-section-divider { padding-top: 1rem; border-top: 1px solid var(--border-hairline); display: flex; flex-direction: column; gap: 0.85rem; }
    .modal-foot { display: flex; align-items: center; justify-content: flex-end; gap: 0.5rem; padding-top: 0.5rem; }
    .modal-foot--between { justify-content: space-between; border-top: 1px solid var(--border-hairline); padding-top: 0.75rem; }
    .form-label { display: block; font-size: 0.74rem; font-weight: 500; color: var(--text-secondary); margin-bottom: 0.3rem; }
    .form-label--sm { font-size: 0.68rem; color: var(--text-muted); }
    .form-hint { font-size: 0.68rem; color: var(--text-muted); }
    .section-heading-accent { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--saffron-400); }
    .form-grid-2 { display: grid; grid-template-columns: 1fr; gap: 0.75rem; }
    .form-grid-3 { display: grid; grid-template-columns: 1fr; gap: 0.65rem; }
    .subpanel { border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); padding: 0.8rem; display: flex; flex-direction: column; gap: 0.6rem; }
    .subpanel__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .subpanel__title { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); }
    .hint-box { border-radius: var(--radius-md); background: rgba(255, 153, 51, 0.1); border: 1px solid rgba(255, 153, 51, 0.25); padding: 0.55rem 0.75rem; font-size: 0.7rem; color: var(--saffron-400); }
    .error-box { border-radius: var(--radius-md); background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.32); padding: 0.6rem 0.8rem; font-size: 0.75rem; color: var(--rose-300); }
    .danger-box { border-radius: var(--radius-md); background: rgba(244, 63, 94, 0.1); border: 1px solid rgba(244, 63, 94, 0.32); padding: 0.9rem; display: flex; flex-direction: column; gap: 0.65rem; }
    .danger-box__text { font-size: 0.76rem; font-weight: 600; color: var(--rose-300); }
    .danger-box__row { display: flex; align-items: center; gap: 0.5rem; }

    .logo-picker-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.4rem; }
    .logo-pick-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.28rem; padding: 0.48rem 0.25rem; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border-hairline); font-size: 0.63rem; font-weight: 600; color: var(--text-muted); cursor: pointer; }
    .logo-pick-btn:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .logo-pick-btn.is-active { background: var(--bg-elevated); border-color: var(--saffron-500); color: var(--text-strong); }
    .color-picker-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; }
    .color-swatches { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; }
    .color-swatch-btn { width: 24px; height: 24px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; }
    .color-swatch-btn.is-active { border-color: #fff; box-shadow: 0 0 0 2px var(--bg-canvas); }
    .color-custom-wrap { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.68rem; font-weight: 600; color: var(--text-muted); cursor: pointer; }
    .color-custom-wrap input[type="color"] { width: 26px; height: 26px; border: 1px solid var(--border-subtle); border-radius: 6px; background: transparent; padding: 0; cursor: pointer; }

    .tx-type-switcher { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.35rem; padding: 0.25rem; border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); margin-bottom: 1rem; }
    .tx-type-tab { border: 0; background: transparent; color: var(--text-muted); font-size: 0.75rem; font-weight: 600; padding: 0.5rem; border-radius: 9px; cursor: pointer; }
    .tx-type-tab:hover { color: var(--text-strong); }
    .tx-type-tab.is-active--expense { background: var(--rose-600); color: #fff; }
    .tx-type-tab.is-active--income { background: var(--emerald-500); color: var(--text-on-accent); }
    .tx-type-tab.is-active--transfer { background: var(--saffron-500); color: var(--text-on-accent); }
    .tx-cat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.4rem; max-height: 176px; overflow-y: auto; padding-right: 0.25rem; }
    .tx-cat-btn { display: flex; align-items: center; gap: 0.4rem; padding: 0.45rem 0.5rem; border-radius: 10px; background: var(--bg-canvas); border: 1px solid var(--border-hairline); color: var(--text-secondary); text-align: left; cursor: pointer; }
    .tx-cat-btn.is-active { background: var(--bg-elevated); border-color: var(--saffron-500); color: var(--text-strong); }
    .tx-cat-btn__icon { width: 22px; height: 22px; border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .tx-cat-btn__label { font-size: 0.7rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .acc-manager-list { display: flex; flex-direction: column; gap: 0.5rem; }
    .acc-item { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem; padding: 0.75rem; border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); }
    .acc-item__left { display: flex; align-items: center; gap: 0.65rem; min-width: 0; flex: 1 1 180px; }
    .acc-item__title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.4rem; }
    .acc-item__name { font-size: 0.84rem; font-weight: 600; color: var(--text-strong); }
    .acc-item__mask { font-size: 0.65rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; padding: 0.1rem 0.4rem; border-radius: 5px; background: var(--bg-surface); border: 1px solid var(--border-hairline); color: var(--text-secondary); }
    .acc-item__sub { font-size: 0.7rem; color: var(--text-muted); margin-top: 0.2rem; font-variant-numeric: tabular-nums; }
    .acc-item__sub strong { color: var(--saffron-400); }
    .acc-item__actions { display: flex; align-items: center; flex-wrap: wrap; gap: 0.35rem; flex-shrink: 0; }
    .bank-lock-box { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.65rem 0.75rem; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-hairline); }
    .bank-lock-box__info { display: flex; align-items: center; gap: 0.5rem; min-width: 0; }
    .bank-lock-box__title { font-size: 0.76rem; font-weight: 600; color: var(--text-primary); }
    .bank-lock-box__sub { font-size: 0.66rem; color: var(--text-muted); }
    .detail-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); }
    .detail-row__label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); }
    .detail-row__value { margin-top: 0.15rem; font-size: 0.875rem; font-weight: 600; color: var(--text-strong); word-break: break-all; }
    .detail-row__value.is-empty { color: var(--text-muted); font-style: italic; font-weight: 400; }
    .detail-row__value.is-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }
    .budgets-form { display: flex; flex-direction: column; flex: 1; min-height: 0; gap: 0.75rem; }
    .budgets-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 0.5rem; padding-right: 0.25rem; }
    .budget-input-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.55rem 0.7rem; border-radius: var(--radius-md); background: var(--bg-canvas); border: 1px solid var(--border-hairline); }
    .budget-input-row__left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
    .budget-input-row__name { font-size: 0.78rem; font-weight: 500; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .budget-input-row__field { width: 112px; text-align: right; font-variant-numeric: tabular-nums; }

    .toast-container { position: fixed; right: 1rem; bottom: max(1rem, env(safe-area-inset-bottom)); z-index: var(--z-toast); display: flex; flex-direction: column; gap: 0.5rem; pointer-events: none; max-width: calc(100vw - 2rem); }
    .toast { pointer-events: auto; padding: 0.65rem 0.95rem; border-radius: var(--radius-md); font-size: 0.78rem; font-weight: 500; box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.7); transition: opacity 0.2s, transform 0.2s; }
    .toast--success { background: var(--bg-hero); border: 1px solid rgba(255, 153, 51, 0.42); color: var(--text-strong); }
    .toast--error { background: var(--bg-hero); border: 1px solid rgba(244, 63, 94, 0.45); color: var(--rose-300); }

    @media (min-width: 480px) { .tx-cat-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (min-width: 640px) {
      .topbar__inner { height: var(--header-h); padding: 0 1.5rem; flex-wrap: nowrap; gap: 0.75rem; }
      .topbar__brand { flex: 0 1 auto; }
      .topbar__signout-mobile { display: none; }
      .topbar__actions { display: flex; width: auto; gap: 0.5rem; }
      .topbar__signout-desktop, .label-md, .sync-wrap { display: inline-flex; }
      .topbar__signout-desktop { padding: 0.5rem; }
      .brand-mark { width: 36px; height: 36px; border-radius: 11px; }
      .topbar__title { font-size: 1rem; }
      .topbar__subtitle { display: block; }
      .pill--id { max-width: 132px; }
      .topbar__sms-btn { padding: 0.5rem 0.65rem; }
      .topbar__accounts-btn { padding: 0.5rem 0.75rem; }
      .topbar__log-btn { padding: 0.5rem 1rem; font-size: 0.8125rem; }
      .dashboard-main { padding: 1.25rem 1.5rem 4rem; }
      .onboarding-banner { flex-direction: row; align-items: center; justify-content: space-between; padding: 1.5rem; }
      .chart-card { padding: 1.25rem 1.4rem; }
      .hero-balance__value { font-size: 2.45rem; }
      .balance-chart-container { height: 248px; }
      .inout-chart-container { min-height: 248px; }
      .card-chart-container { height: 222px; }
      .kpi-card__value { font-size: 1.52rem; }
      .donut-wrap { width: 224px; height: 224px; }
      .ledger-head__right { width: auto; }
      .ledger-search { width: 196px; }
      .form-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .form-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .logo-picker-grid { grid-template-columns: repeat(8, minmax(0, 1fr)); }
      .tx-cat-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    @media (min-width: 768px) { .sync-wrap { display: inline-flex; } .label-md { display: inline; } }
    @media (min-width: 1024px) {
      .dashboard-main { padding: 1.35rem 2rem 4.5rem; }
      .label-lg { display: inline; }
      .topbar__signout-desktop { padding: 0.5rem 0.75rem; }
      .charts-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
      .charts-grid__trend { grid-column: span 7 / span 7; }
      .charts-grid__inout { grid-column: span 5 / span 5; }
      .analytics-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
      .analytics-grid__donut { grid-column: span 5 / span 5; }
      .analytics-grid__ledger { grid-column: span 7 / span 7; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
    }
  </style>
</head>
<body>
  <!-- Auth Gate -->
  <section id="authGate" class="auth-gate" aria-label="Sign in">
    <div class="auth-wrap">
      <div class="auth-head">
        <div class="auth-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 17l5-5 4 4 7-8" /><path d="M16 8h4v4" />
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
              <input id="authLedgerId" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required placeholder="aarav" class="auth-id-input" />
              <span class="auth-id-suffix">@ledger.com</span>
            </div>
            <p id="authEmailPreview" class="auth-hint">e.g. aarav &rarr; aarav@ledger.com</p>
          </div>
          <div>
            <label for="authPassword" class="auth-label">Password</label>
            <div class="auth-pwd-wrap">
              <input id="authPassword" type="password" autocomplete="current-password" required placeholder="Enter your password" class="auth-pwd-input" />
              <button id="togglePasswordBtn" type="button" class="auth-pwd-toggle" aria-label="Show password" aria-pressed="false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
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
          <span class="auth-conn"><span id="authConnDot" class="auth-conn-dot"></span><span id="authConnStatus">Connecting&hellip;</span></span>
          <span>Invite-only access</span>
        </div>
      </div>
    </div>
  </section>

  <!-- App Shell -->
  <div id="appShell" class="is-hidden" hidden>
    <header class="topbar">
      <div class="topbar__inner">
        <div class="topbar__brand">
          <div class="brand-mark">
            <svg class="icon icon--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 17l5-5 4 4 7-8" /><path d="M16 8h4v4" />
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

        <button id="signOutBtnMobile" type="button" class="btn btn--ghost btn--signout topbar__signout-mobile" title="Sign Out" aria-label="Sign Out">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>

        <nav class="topbar__actions" aria-label="Primary actions">
          <button id="toggleSmsImportBtn" type="button" class="btn btn--surface topbar__sms-btn" aria-expanded="false" aria-controls="smsImportDrawer">
            <svg class="icon icon--sm text-saffron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            <span class="label-sm">SMS</span><span class="label-md">&nbsp;Import</span>
          </button>
          <button id="openAccountsModalBtn" type="button" class="btn btn--surface topbar__accounts-btn">
            <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
            <span class="label-sm">Accounts</span>
          </button>
          <button id="openAddTxBtn" type="button" class="btn btn--primary topbar__log-btn">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            <span>Log Entry</span>
          </button>
          <button id="signOutBtn" type="button" class="btn btn--ghost btn--signout topbar__signout-desktop" title="Sign Out" aria-label="Sign Out">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
            <span class="label-lg">Sign Out</span>
          </button>
        </nav>
      </div>
    </header>

    <main class="dashboard-main">
      <section id="emptyOnboardingBanner" class="lc-card onboarding-banner is-hidden" hidden>
        <div class="onboarding-banner__body">
          <span class="pill pill--saffron">Get Started</span>
          <h2 class="onboarding-banner__title">Add your first bank account or cash wallet</h2>
          <p class="onboarding-banner__desc">Enter your real starting balance once. Every expense, credit, and transfer updates your balance and charts automatically.</p>
        </div>
        <button id="emptyStartAccBtn" type="button" class="btn btn--primary btn--lg shrink-0">+ Add First Account</button>
      </section>

      <section aria-label="Accounts">
        <div class="section-head">
          <span class="section-eyebrow">Accounts</span>
          <span id="inheritedContextHint" class="context-hint">Add an account to start logging</span>
        </div>
        <div id="accountsStrip" class="accounts-strip hide-scrollbar scroll-fade-x"></div>
      </section>

      <section id="smsImportDrawer" class="drawer-panel" aria-hidden="true">
        <div class="drawer-inner">
          <div class="lc-card sms-card">
            <div class="sms-card__head">
              <div class="sms-card__title-group">
                <span class="sms-card__icon-box"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></span>
                <div><h2 class="card-title">Smart SMS &amp; Statement Import</h2><p class="card-subtitle">Paste bank alerts, UPI receipts, or notes &mdash; one per line.</p></div>
              </div>
              <div class="sms-card__controls">
                <label class="form-hint" for="smsImportAccountSelect">Target:</label>
                <select id="smsImportAccountSelect" class="lc-input lc-input--compact"></select>
                <button id="closeSmsImportBtn" type="button" class="icon-btn" aria-label="Close SMS Import">&times;</button>
              </div>
            </div>
            <textarea id="smsImportInput" rows="3" class="lc-input sms-card__textarea" placeholder="INR 1,250.00 debited from A/C XX4821 at Amazon via UPI&#10;Credited Rs. 25,000 Salary NEFT"></textarea>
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

      <section class="charts-grid" aria-label="Primary charts">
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
              <select id="chartAccountSelect" aria-label="Account Scope" class="scope-select"><option value="all">All accounts</option></select>
              <svg class="scope-select__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9" /></svg>
            </div>
            <div id="scrubValue" class="hero-balance__value">₹0</div>
            <div id="scrubLabel" class="hero-balance__sub">Latest closing balance</div>
          </div>
          <div id="balanceChartContainer" tabindex="0" role="slider" class="balance-chart-container"><svg id="balanceChartSvg" class="chart-svg"></svg></div>
          <div id="chartInspectWrap" class="chart-inspect-wrap"><div id="chartInspectBanner" class="chart-inspect-pill"></div></div>
          <div id="chartAccountLegend" class="chart-legend hide-scrollbar scroll-fade-x is-hidden" hidden></div>
        </div>

        <div class="lc-card chart-card charts-grid__inout">
          <div class="inout-head">
            <div><h2 class="card-title">Income vs Outflow</h2><p id="inOutHoverReadout" class="card-subtitle">Swipe or tap any period for exact totals</p></div>
            <div class="inout-legend">
              <span class="legend-item"><span class="legend-swatch legend-swatch--in"></span>In</span>
              <span class="legend-item"><span class="legend-swatch legend-swatch--out"></span>Out</span>
            </div>
          </div>
          <div id="inOutChartContainer" tabindex="0" role="slider" class="inout-chart-container"><svg id="inOutChartSvg" class="chart-svg"></svg></div>
        </div>
      </section>

      <section class="charts-grid" aria-label="Credit cards and period cashflow">
        <div id="cardChartSection" class="lc-card chart-card charts-grid__trend">
          <div class="card-chart-head">
            <div class="min-w-0">
              <div class="donut-card__title-row">
                <h2 class="card-title">Credit Cards</h2>
                <span id="cardChartTopMeta" class="pill pill--range">Separate from bank cash</span>
              </div>
              <p id="cardChartSubText" class="card-subtitle">Tap a card chip to inspect CIBIL limit thresholds</p>
            </div>
            <div id="cardChartControls" class="card-chart-controls is-hidden" hidden>
              <div id="cardScaleToggle" class="segmented is-hidden" hidden>
                <button type="button" data-cc-scale="fit" class="segmented__btn cc-scale-btn">Fit</button>
                <button type="button" data-cc-scale="limit" class="segmented__btn cc-scale-btn is-active">Limit</button>
              </div>
              <select id="cardChartScopeSelect" aria-label="Credit card scope" class="lc-input lc-input--compact card-scope-select"><option value="all">All cards</option></select>
            </div>
          </div>

          <div id="cardChartEmptyState" class="card-chart-empty">
            <div class="card-chart-empty__icon"><svg class="icon icon--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg></div>
            <div><p class="card-chart-empty__title">No credit cards added yet</p><p class="card-subtitle">Add a card to track dues, utilization, and bill payments without skewing your bank balance.</p></div>
            <button id="cardChartAddBtn" type="button" class="btn btn--surface btn--sm">+ Add Credit Card</button>
          </div>

          <div id="cardChartLiveWrap" class="card-chart-live is-hidden" hidden>
            <div class="card-due-hero">
              <div>
                <div class="card-due-hero__value-row"><span id="cardChartHeroDue" class="card-due-hero__value">₹0</span><span id="cardChartHeroTag" class="card-due-tag">DUE</span></div>
                <p id="cardChartHeroSub" class="card-due-hero__sub">Available credit limit</p>
              </div>
              <button id="cardChartPayBillBtn" type="button" class="btn btn--saffron-soft btn--sm is-hidden" hidden>Pay Bill</button>
            </div>
            <div id="cardChartUtilWrap" class="card-util-bar-wrap">
              <div class="card-util-bar__meta"><span id="cardChartUtilMeta">0% used</span><span id="cardChartUtilAvail">₹0 avail</span></div>
              <div class="card-util-bar__track"><div id="cardChartUtilFill" class="card-util-bar__fill budget-bar__fill--ok" style="width:0%"></div></div>
            </div>
            <div id="cardChartContainer" tabindex="0" role="slider" class="card-chart-container"><svg id="cardChartSvg" class="chart-svg"></svg></div>
            <div id="cardChartInspectWrap" class="chart-inspect-wrap"><div id="cardChartInspectBanner" class="chart-inspect-pill"></div></div>
            <div id="cardChartLegend" class="chart-legend hide-scrollbar scroll-fade-x is-hidden" hidden></div>
          </div>
        </div>

        <div class="charts-grid__inout cashflow-panel" aria-label="Period Summary">
          <div class="cashflow-panel__head"><span id="kpiSectionEyebrow" class="section-eyebrow">6-Month Cashflow</span><span class="context-hint">Banks &amp; cards combined</span></div>
          <div class="kpi-grid">
            <div class="lc-card kpi-card"><div class="kpi-card__head"><span class="kpi-card__label">Income</span><span class="kpi-dot kpi-dot--income"></span></div><div id="kpiIncome" class="kpi-card__value text-income">₹0</div><p id="kpiIncomeSub" class="kpi-card__sub">0 credits in range</p></div>
            <div class="lc-card kpi-card"><div class="kpi-card__head"><span class="kpi-card__label">Spend</span><span class="kpi-dot kpi-dot--expense"></span></div><div id="kpiSpend" class="kpi-card__value text-expense">₹0</div><p id="kpiSpendSub" class="kpi-card__sub">0 debits in range</p></div>
            <div class="lc-card kpi-card"><div class="kpi-card__head"><span class="kpi-card__label">Net Flow</span><span class="kpi-dot kpi-dot--net"></span></div><div id="kpiNet" class="kpi-card__value">₹0</div><p id="kpiNetSub" class="kpi-card__sub">Income minus spend</p></div>
            <div class="lc-card kpi-card kpi-card--rate"><div class="kpi-card__head"><span class="kpi-card__label">Savings Rate</span><span id="kpiSavingsBadge" class="pill pill--neutral">&mdash;</span></div><div id="kpiSavingsRate" class="kpi-card__value kpi-card__value--rate">0%</div><p id="kpiSavingsSub" class="kpi-card__sub">Of period income</p></div>
          </div>
        </div>
      </section>

      <section class="analytics-grid">
        <div class="lc-card chart-card analytics-grid__donut">
          <div class="donut-card__head">
            <div class="min-w-0">
              <div class="donut-card__title-row"><h2 class="card-title">Category Spends</h2><span id="donutRangeBadge" class="pill pill--range">6-Month</span></div>
              <p class="card-subtitle">Tap any slice or row to filter the ledger</p>
            </div>
            <div class="donut-card__actions">
              <button id="donutClearFilterBtn" type="button" class="btn btn--saffron-soft btn--sm is-hidden" hidden>Reset</button>
              <button id="openBudgetsModalBtn" type="button" class="btn btn--surface btn--sm">Budget Caps</button>
            </div>
          </div>
          <div class="donut-stage">
            <div class="donut-wrap">
              <svg id="categoryDonutSvg" viewBox="0 0 220 220" class="donut-svg"></svg>
              <div class="donut-center"><span id="donutCenterLabel" class="donut-center__label">Total Spend</span><span id="donutCenterAmount" class="donut-center__amount">₹0</span><span id="donutCenterSub" class="donut-center__sub"></span></div>
            </div>
          </div>
          <div id="categoryLegendList" class="cat-legend-list lc-scroll"></div>
        </div>

        <div id="ledgerCard" class="lc-card chart-card analytics-grid__ledger">
          <div class="ledger-head">
            <div class="ledger-head__left">
              <h2 class="card-title">Transactions</h2>
              <span id="ledgerCountBadge" class="pill pill--neutral tabular-nums">0</span>
              <span id="ledgerRangeBadge" class="pill pill--range">6-Month</span>
              <span id="activeCategoryChip" class="filter-chip is-hidden" hidden><span id="activeCategoryChipText"></span><button id="clearCategoryFilterBtn" type="button" class="filter-chip__clear">&times;</button></span>
            </div>
            <div class="ledger-head__right">
              <input id="ledgerSearchInput" type="search" placeholder="Search title, note, UPI&hellip;" class="lc-input lc-input--compact ledger-search" />
              <button id="exportCsvBtn" type="button" class="btn btn--surface btn--sm">CSV</button>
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

  <!-- Modals -->
  <div id="txModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="txModalTitle">
    <div class="lc-card modal-dialog lc-scroll">
      <div class="modal-head"><h3 id="txModalTitle" class="modal-title">Log Entry</h3><button type="button" class="icon-btn" data-close-modal="txModal" aria-label="Close dialog">&times;</button></div>
      <div class="tx-type-switcher">
        <button type="button" data-tx-type="expense" class="tx-type-tab">Spend</button>
        <button type="button" data-tx-type="income" class="tx-type-tab">Income</button>
        <button type="button" data-tx-type="transfer" class="tx-type-tab">Self-Transfer</button>
      </div>
      <form id="txForm" class="modal-stack">
        <input type="hidden" id="txEditId" />
        <div class="form-grid-2">
          <div><label for="txAmount" class="form-label">Amount (₹)</label><input id="txAmount" type="number" step="0.01" min="0.01" required placeholder="0.00" class="lc-input lc-input--amount" /></div>
          <div><label for="txDate" class="form-label">Date</label><input id="txDate" type="date" required class="lc-input" /></div>
        </div>
        <div><label for="txTitle" class="form-label">Description / Merchant</label><input id="txTitle" type="text" maxlength="140" required class="lc-input" /></div>
        <div class="form-grid-2">
          <div><label id="txAccountLabel" for="txAccount" class="form-label">Account</label><select id="txAccount" required class="lc-input"></select></div>
          <div id="txToAccountWrap" class="is-hidden" hidden><label for="txToAccount" class="form-label">To Account</label><select id="txToAccount" class="lc-input"></select></div>
          <div id="txMethodWrap"><label for="txMethod" class="form-label">Payment Method</label><select id="txMethod" class="lc-input"><option value="UPI">UPI</option><option value="Debit Card">Debit Card</option><option value="Credit Card">Credit Card</option><option value="NetBanking">NetBanking / IMPS</option><option value="Cash">Cash</option><option value="Auto-Debit">Auto-Debit / ECS</option></select></div>
        </div>
        <div id="transferHintBox" class="hint-box is-hidden" hidden>Self-Transfers move money between your own accounts without inflating Income or Spends.</div>
        <div id="txCategorySection"><label class="form-label">Category</label><div id="txCategoryGrid" class="tx-cat-grid lc-scroll"></div></div>
        <div><label for="txNotes" class="form-label">Notes (Optional)</label><input id="txNotes" type="text" maxlength="200" class="lc-input lc-input--compact" /></div>
        <div class="modal-foot"><button type="button" class="btn btn--ghost" data-close-modal="txModal">Cancel</button><button type="submit" id="txSubmitBtn" class="btn btn--primary">Save Entry</button></div>
      </form>
    </div>
  </div>

  <div id="accountsModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="accountsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--lg lc-scroll modal-stack">
      <div class="modal-head"><div><h3 id="accountsModalTitle" class="modal-title">Manage Bank Accounts &amp; Cards</h3><p class="modal-desc">Set true starting balances, bank logos, colors, or credit card limits.</p></div><button type="button" class="icon-btn" data-close-modal="accountsModal" aria-label="Close dialog">&times;</button></div>
      <div id="accountsManagerList" class="acc-manager-list"></div>
      <div id="deleteAccountGuard" class="danger-box is-hidden" hidden>
        <div id="deleteGuardText" class="danger-box__text"></div>
        <div id="reassignSelectWrap" class="danger-box__row"><label for="reassignTargetSelect" class="form-hint shrink-0">Move entries to:</label><select id="reassignTargetSelect" class="lc-input lc-input--compact"></select></div>
        <div class="modal-foot"><button type="button" id="cancelDeleteAccBtn" class="btn btn--ghost btn--sm">Cancel</button><button type="button" id="confirmDeleteAccBtn" class="btn btn--danger btn--sm">Confirm Delete</button></div>
      </div>
      <form id="accountForm" class="modal-section-divider">
        <div class="subpanel__head"><h4 id="accFormHeading" class="section-heading-accent">Add New Account</h4><button type="button" id="resetAccFormBtn" class="link-btn is-hidden" hidden>Cancel Edit</button></div>
        <input type="hidden" id="accEditId" />
        <div class="form-grid-2">
          <div><label for="accName" class="form-label">Account Name</label><input id="accName" type="text" maxlength="80" required class="lc-input" /></div>
          <div><label for="accType" class="form-label">Account Type</label><select id="accType" class="lc-input"><option value="Savings">Savings Bank</option><option value="Current">Current Bank</option><option value="Cash">Cash</option><option value="UPI Wallet">UPI / Digital Wallet</option><option value="Credit Card">Credit Card</option></select></div>
        </div>
        <div class="subpanel">
          <div class="subpanel__head"><span class="subpanel__title">Logo &amp; Chart Line Color</span><span class="form-hint">Auto-suggested from IFSC prefix</span></div>
          <div id="accLogoPickerGrid" class="logo-picker-grid"></div>
          <div class="color-picker-row"><div id="accColorSwatches" class="color-swatches"></div><label class="color-custom-wrap"><input id="accColorCustom" type="color" value="#3B82F6" /><span>Custom</span></label></div>
        </div>
        <div id="accStandardBalPanel" class="subpanel">
          <div class="subpanel__head"><span class="subpanel__title">Balance Input Mode</span><div class="segmented"><button type="button" data-bal-mode="opening" class="bal-mode-btn is-active">Manual Opening</button><button type="button" data-bal-mode="current" class="bal-mode-btn">Auto-Calc from Current</button></div></div>
          <div><label id="accBalanceInputLabel" for="accBalanceInput" class="form-label form-label--sm">Starting / Opening Balance (₹)</label><input id="accBalanceInput" type="number" step="0.01" required placeholder="0.00" class="lc-input tabular-nums" /></div>
          <p id="accBalanceFormulaHint" class="form-hint tabular-nums">Stored Opening Balance = ₹0</p>
        </div>
        <div id="accCreditCardPanel" class="subpanel is-hidden" hidden>
          <div class="form-grid-3">
            <div><label for="accCardLast4" class="form-label form-label--sm">Card Last 4 Digits</label><input id="accCardLast4" type="text" maxlength="4" pattern="[0-9]{4}" class="lc-input lc-input--compact tabular-nums" /></div>
            <div>
              <label for="accCreditLimit" class="form-label form-label--sm">Max Limit (₹)</label>
              <div id="accCreditLimitWrap"><input id="accCreditLimit" type="number" step="0.01" min="0" class="lc-input lc-input--compact tabular-nums" /><p class="form-hint cc-limit-note">Password required to edit later</p></div>
              <div id="accLimitLockedBox" class="cc-limit-lock-box is-hidden" hidden><span id="accLimitLockedVal" class="cc-limit-lock-box__val tabular-nums">₹0</span><button type="button" id="unlockCardLimitBtn" class="btn btn--saffron-soft btn--sm cc-limit-lock-box__btn">Unlock Limit</button></div>
            </div>
            <div><label for="accCardUsed" class="form-label form-label--sm">Used Limit (₹)</label><input id="accCardUsed" type="number" step="0.01" min="0" placeholder="0.00" class="lc-input lc-input--compact tabular-nums" /></div>
          </div>
        </div>
        <div id="accBankVaultPanel" class="subpanel">
          <div class="subpanel__head"><span class="subpanel__title">Bank Details Vault <span class="text-muted">(Optional)</span></span><span class="form-hint">Fetched only after password check</span></div>
          <div id="accBankLockedBox" class="bank-lock-box is-hidden" hidden><div class="bank-lock-box__info"><span id="accBankLockedHint" class="bank-lock-box__title truncate">Locked</span></div><button type="button" id="unlockEditBankDetailsBtn" class="btn btn--saffron-soft btn--sm">Confirm Password</button></div>
          <div id="accBankFieldsWrap" class="form-grid-3">
            <div><label for="accNumber" class="form-label form-label--sm">A/C Number</label><input id="accNumber" type="text" maxlength="40" autocomplete="off" class="lc-input lc-input--compact tabular-nums" /></div>
            <div><label for="accIfsc" class="form-label form-label--sm">IFSC Code</label><input id="accIfsc" type="text" maxlength="20" autocomplete="off" class="lc-input lc-input--compact lc-input--upper tabular-nums" /></div>
            <div><label for="accBranch" class="form-label form-label--sm">Branch</label><input id="accBranch" type="text" maxlength="100" autocomplete="off" class="lc-input lc-input--compact" /></div>
          </div>
        </div>
        <div class="modal-foot"><button type="submit" id="accSubmitBtn" class="btn btn--primary">Add Account</button></div>
      </form>
    </div>
  </div>

  <div id="budgetsModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="budgetsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--flex">
      <div class="modal-head"><div><h3 id="budgetsModalTitle" class="modal-title">Monthly Category Budget Caps</h3><p class="modal-desc">Set monthly limits (leave blank or 0 to remove a cap).</p></div><button type="button" class="icon-btn" data-close-modal="budgetsModal" aria-label="Close dialog">&times;</button></div>
      <form id="budgetsForm" class="budgets-form"><div id="budgetsInputsList" class="budgets-list lc-scroll"></div><div class="modal-foot modal-foot--between"><button type="button" class="btn btn--ghost" data-close-modal="budgetsModal">Cancel</button><button type="submit" class="btn btn--primary">Save Caps</button></div></form>
    </div>
  </div>

  <div id="confirmDeleteTxModal" class="modal-backdrop is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="confirmDeleteTxTitle">
    <div class="lc-card modal-dialog modal-dialog--sm modal-stack">
      <div><h3 id="confirmDeleteTxTitle" class="modal-title modal-title--sm">Delete Transaction?</h3><p id="confirmDeleteTxText" class="modal-desc"></p></div>
      <div class="modal-foot"><button type="button" class="btn btn--ghost" data-close-modal="confirmDeleteTxModal">Cancel</button><button type="button" id="confirmDeleteTxBtn" class="btn btn--danger">Delete Entry</button></div>
    </div>
  </div>

  <div id="confirmPasswordModal" class="modal-backdrop modal-backdrop--auth is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="confirmPasswordTitle">
    <div class="lc-card modal-dialog modal-dialog--sm modal-stack">
      <div class="modal-head"><div><h3 id="confirmPasswordTitle" class="modal-title modal-title--sm">Confirm Password</h3><p id="confirmPasswordSubtitle" class="modal-desc"></p></div><button type="button" class="icon-btn" data-close-modal="confirmPasswordModal" aria-label="Close dialog">&times;</button></div>
      <div id="confirmPasswordError" class="error-box is-hidden" hidden role="alert"></div>
      <form id="confirmPasswordForm" class="modal-stack" novalidate>
        <div><label for="confirmPasswordInput" class="form-label">Account Password</label><input id="confirmPasswordInput" type="password" autocomplete="current-password" required class="lc-input" /></div>
        <div class="modal-foot"><button type="button" class="btn btn--ghost" data-close-modal="confirmPasswordModal">Cancel</button><button type="submit" id="confirmPasswordSubmitBtn" class="btn btn--primary">Verify</button></div>
      </form>
    </div>
  </div>

  <div id="bankDetailsModal" class="modal-backdrop modal-backdrop--viewer is-hidden" hidden role="dialog" aria-modal="true" aria-labelledby="bankDetailsModalTitle">
    <div class="lc-card modal-dialog modal-dialog--md modal-stack">
      <div class="modal-head"><div><h3 id="bankDetailsModalTitle" class="modal-title modal-title--sm">Bank Details</h3><p class="modal-desc">Cleared from memory when closed</p></div><button type="button" class="icon-btn" data-close-modal="bankDetailsModal" aria-label="Close dialog">&times;</button></div>
      <div id="bankDetailsBody" class="acc-manager-list"></div>
      <div class="modal-foot modal-foot--between"><button type="button" id="bankDetailsEditBtn" class="btn btn--surface text-saffron">Edit Details</button><button type="button" class="btn btn--primary" data-close-modal="bankDetailsModal">Done &amp; Lock</button></div>
    </div>
  </div>

  <div id="toastContainer" class="toast-container" aria-live="polite" aria-atomic="true"></div>

  <script type="module">
    import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
    import {
      getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut,
      EmailAuthProvider, reauthenticateWithCredential,
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
    import {
      getFirestore, collection, doc, getDoc, setDoc, deleteDoc,
      onSnapshot, writeBatch, deleteField,
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

    /* Connection settings from your active file */
    const MANUAL_FIREBASE_CONFIG = {
      apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
      authDomain: "loyalty-4ddb6.firebaseapp.com",
      projectId: "loyalty-4ddb6",
      appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
    };
    const LEDGER_APP_ID = "ledgercloud-app";
    const LEDGER_EMAIL_DOMAIN = "ledger.com";
    const REAUTH_FRESH_WINDOW_MS = 4 * 60 * 1000;

    const BANK_LOGOS = [
      { id: 'none',  label: 'Bank',  src: '',                         short: 'BK', defaultColor: '#3B82F6', ifscPrefix: '' },
      { id: 'hdfc',  label: 'HDFC',  src: './assets/banks/hdfc.svg',  short: 'H',  defaultColor: '#3B82F6', ifscPrefix: 'HDFC' },
      { id: 'sbi',   label: 'SBI',   src: './assets/banks/sbi.svg',   short: 'S',  defaultColor: '#0EA5E9', ifscPrefix: 'SBIN' },
      { id: 'kotak', label: 'Kotak', src: './assets/banks/kotak.svg', short: 'K',  defaultColor: '#EF4444', ifscPrefix: 'KKBK' },
      { id: 'hsbc',  label: 'HSBC',  src: './assets/banks/hsbc.svg',  short: 'HS', defaultColor: '#DC2626', ifscPrefix: 'HSBC' },
      { id: 'icici', label: 'ICICI', src: './assets/banks/icici.svg', short: 'IC', defaultColor: '#F97316', ifscPrefix: 'ICIC' },
      { id: 'cash',  label: 'Cash',  src: '',                         short: '₹',  defaultColor: '#10B981', ifscPrefix: '' },
      { id: 'card',  label: 'Card',  src: '',                         short: 'CC', defaultColor: '#8B5CF6', ifscPrefix: '' },
    ];
    const BANK_LOGO_MAP = Object.fromEntries(BANK_LOGOS.map(b => [b.id, b]));
    const IFSC_PREFIX_MAP = Object.fromEntries(BANK_LOGOS.filter(b => b.ifscPrefix).map(b => [b.ifscPrefix, b]));
    const ACCOUNT_COLORS = ['#3B82F6', '#0EA5E9', '#10B981', '#14B8A6', '#8B5CF6', '#EC4899', '#F97316', '#EF4444', '#EAB308', '#94A3B8'];

    const CATEGORIES = [
      { id: 'dining',        label: 'Dining & Food',      type: 'expense', color: '#F97316', icon: 'M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3' },
      { id: 'groceries',     label: 'Groceries',          type: 'expense', color: '#84CC16', icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0' },
      { id: 'housing',       label: 'Rent & Housing',     type: 'expense', color: '#3B82F6', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10' },
      { id: 'utilities',     label: 'Utilities',          type: 'expense', color: '#06B6D4', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
      { id: 'transport',     label: 'Transit & Cab',      type: 'expense', color: '#EAB308', icon: 'M5 17h14v-5l-2-5H7l-2 5v5zM7 17v2M17 17v2M7.5 14h.01M16.5 14h.01' },
      { id: 'fuel',          label: 'Fuel & Auto',        type: 'expense', color: '#D97706', icon: 'M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 10h12M15 7h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2' },
      { id: 'shopping',      label: 'Shopping',           type: 'expense', color: '#EC4899', icon: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01' },
      { id: 'health',        label: 'Healthcare',         type: 'expense', color: '#EF4444', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
      { id: 'entertainment', label: 'Entertainment',      type: 'expense', color: '#A855F7', icon: 'M2 7h20v14H2zM17 2l-5 5-5-5' },
      { id: 'subscriptions', label: 'Subscriptions',      type: 'expense', color: '#6366F1', icon: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' },
      { id: 'travel',        label: 'Travel',             type: 'expense', color: '#14B8A6', icon: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z' },
      { id: 'education',     label: 'Education',          type: 'expense', color: '#8B5CF6', icon: 'M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5' },
      { id: 'personal',      label: 'Personal Care',      type: 'expense', color: '#F472B6', icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
      { id: 'emi',           label: 'EMI & Loans',        type: 'expense', color: '#FB7185', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
      { id: 'insurance',     label: 'Insurance',          type: 'expense', color: '#0EA5E9', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
      { id: 'gifts',         label: 'Gifts & Family',     type: 'expense', color: '#E879F9', icon: 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z' },
      { id: 'other',         label: 'Other Spend',        type: 'expense', color: '#94A3B8', icon: 'M12 12h.01M19 12h.01M5 12h.01' },
      { id: 'salary',        label: 'Salary',             type: 'income',  color: '#10B981', icon: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
      { id: 'freelance',     label: 'Freelance',          type: 'income',  color: '#34D399', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
      { id: 'investments',   label: 'Dividends',          type: 'income',  color: '#2DD4BF', icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6' },
      { id: 'cashback',      label: 'Refunds & Cashback', type: 'income',  color: '#A3E635', icon: 'M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15' },
      { id: 'other_income',  label: 'Other Income',       type: 'income',  color: '#4ADE80', icon: 'M12 5v14M5 12h14' },
    ];
    const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

    const state = {
      firebaseReady: false, db: null, auth: null, user: null, ledgerId: '', lastReauthMs: 0,
      unsubscribers: [], authUnsub: null, accountsLoaded: false, appId: LEDGER_APP_ID,
      accounts: [], transactions: [], budgets: {},
      selectedAccountId: 'all', selectedCardId: 'all', cardChartScale: 'limit', granularity: 'month',
      selectedCategoryFilter: null, expandMinorCats: false, ledgerTypeFilter: 'all', ledgerSearch: '',
      hoveredAccountLineId: null, pinnedAccountLineId: null, hoveredCardLineId: null, pinnedCardLineId: null,
      txModalType: 'expense', txModalCategory: 'dining', accBalanceMode: 'opening',
      accFormLogo: 'none', accFormColor: '#3B82F6', accLogoManualOverride: false, accColorManualOverride: false,
      pendingDeleteAccId: null, pendingDeleteTxId: null, unlockedEditAccId: null, unlockedCardLimitAccId: null,
      viewingBankAccId: null, pendingPasswordCallback: null, stagedSmsEntries: [],
      computed: null, lastScrubIdx: -1, pinnedScrubIdx: null, snapAnimId: null,
      lastInOutScrubIdx: -1, pinnedInOutIdx: null, inOutSnapAnimId: null,
      lastCardScrubIdx: -1, pinnedCardScrubIdx: null, cardSnapAnimId: null,
      modalStack: [],
    };

    function setVisible(el, visible) {
      if (!el) return;
      el.classList.toggle('is-hidden', !visible);
      visible ? el.removeAttribute('hidden') : el.setAttribute('hidden', '');
    }
    function setInspectVisible(el, show) { el?.classList.toggle('is-visible', Boolean(show)); }
    function parseLocalYMD(ymd) {
      if (!ymd || typeof ymd !== 'string') return new Date();
      const p = ymd.split('-').map(Number);
      return (p.length === 3 && !p.some(isNaN)) ? new Date(p[0], p[1] - 1, p[2]) : new Date();
    }
    function toLocalYMD(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    function todayLocalYMD() { return toLocalYMD(new Date()); }
    function formatDateGroupHeader(ymd) {
      const today = todayLocalYMD(), y = new Date();
      y.setDate(y.getDate() - 1);
      if (ymd === today) return 'Today';
      if (ymd === toLocalYMD(y)) return 'Yesterday';
      return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
    }
    function fmtINR(amount, compact = false) {
      const num = Number(amount) || 0, sign = num < 0 ? '-' : '', abs = Math.abs(num);
      if (compact) {
        if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
        if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
        if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}k`;
      }
      return `${sign}₹${abs.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    }
    function fmtAvgBadgeINR(amount) {
      const num = Number(amount) || 0, sign = num < 0 ? '-' : '', abs = Math.abs(num);
      if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2).replace(/\.?0+$/, '')}CR`;
      if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2).replace(/\.?0+$/, '')}L`;
      if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(2).replace(/\.?0+$/, '')}K`;
      return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
    }
    function fmtShortDate(ymd) { return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' }); }
    function escapeHtml(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
    function isCreditCard(acc) { return Boolean(acc && acc.type === 'Credit Card'); }
    function getAccountColor(acc) {
      if (acc?.color && /^#[0-9A-Fa-f]{6}$/.test(acc.color)) return acc.color;
      return BANK_LOGO_MAP[acc?.bankLogo]?.defaultColor || (isCreditCard(acc) ? '#8B5CF6' : '#3B82F6');
    }
    function getAccountMask(acc) {
      if (!acc) return '';
      if (isCreditCard(acc) && acc.cardLast4) return `•••• ${acc.cardLast4}`;
      if (acc.maskedAccountNumber) return acc.maskedAccountNumber;
      if (acc.accountNumber) {
        const c = String(acc.accountNumber).replace(/[\s-]+/g, '').trim();
        return c.length <= 4 ? 'xxxx' : `xxx${c.slice(-4)}`;
      }
      return '';
    }
    function formatAccountDisplayName(acc) {
      if (!acc) return 'Account';
      const m = getAccountMask(acc);
      return m ? `${acc.name} (${m})` : acc.name;
    }
    function hasAnySecretsFlag(acc) { return Boolean(acc && !isCreditCard(acc) && (acc.hasSecrets || acc.accountNumber || acc.ifscCode || acc.branch)); }
    function buildBankBadgeHtml(acc, sizeClass = '') {
      const color = getAccountColor(acc);
      const logoId = acc?.bankLogo && BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : (isCreditCard(acc) ? 'card' : acc?.type === 'Cash' ? 'cash' : 'none');
      const logo = BANK_LOGO_MAP[logoId] || BANK_LOGO_MAP.none;
      const style = `background:${color}22;color:${color};border-color:${color}44;`;
      if (logo.src) return `<span class="bank-badge ${sizeClass}" style="${style}"><img src="${escapeHtml(logo.src)}" alt="${escapeHtml(logo.label)}" class="bank-badge__img" /><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(logo.short)}</span></span>`;
      return `<span class="bank-badge ${sizeClass}" style="${style}"><span class="bank-badge__fallback">${escapeHtml(logo.short)}</span></span>`;
    }
    function bindBankLogoFallbacks(root = document) {
      root.querySelectorAll('.bank-badge__img').forEach(img => {
        if (img.dataset.fbBound) return;
        img.dataset.fbBound = '1';
        img.addEventListener('error', () => {
          img.classList.add('is-hidden'); img.setAttribute('hidden', '');
          const fb = img.nextElementSibling;
          if (fb) { fb.classList.remove('is-hidden'); fb.removeAttribute('hidden'); }
        });
      });
    }
    async function copyTextToClipboard(text, label = 'Copied') {
      const value = String(text ?? '');
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(value); showToast(`${label} copied.`); return; }
      } catch (_) {}
      const ta = document.createElement('textarea');
      ta.value = value; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px;';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, value.length);
      try { document.execCommand('copy') ? showToast(`${label} copied.`) : showToast('Could not copy.', 'error'); }
      catch (_) { showToast('Could not copy.', 'error'); }
      finally { ta.remove(); }
    }
    function showToast(message, variant = 'success') {
      const c = document.getElementById('toastContainer');
      if (!c) return;
      const el = document.createElement('div');
      el.className = `toast ${variant === 'error' ? 'toast--error' : 'toast--success'}`;
      el.textContent = message;
      c.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; setTimeout(() => el.remove(), 220); }, 3200);
    }

    let lastDialText = '';
    function setHeroDialValue(formattedText, animate = true) {
      const container = document.getElementById('scrubValue');
      if (!container) return;
      if (formattedText === lastDialText && container.querySelector('.dial-visual')) return;
      const shouldAnimate = animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      container.setAttribute('aria-label', formattedText);
      const prevDigits = lastDialText.replace(/\D/g, ''), nextDigits = formattedText.replace(/\D/g, '');
      lastDialText = formattedText;
      const nextTemplate = formattedText.replace(/\d/g, '#');
      const existingVisual = container.querySelector('.dial-visual');
      if (existingVisual && existingVisual.dataset.template === nextTemplate) {
        const strips = existingVisual.querySelectorAll('.dial-strip');
        let dIdx = 0;
        for (let i = 0; i < formattedText.length; i++) {
          const ch = formattedText[i];
          if (ch >= '0' && ch <= '9') {
            const strip = strips[dIdx++];
            if (strip) { strip.classList.toggle('is-instant', !shouldAnimate); strip.style.transform = `translate3d(0, ${-Number(ch) * 1.1}em, 0)`; }
          }
        }
        return;
      }
      const visual = document.createElement('span');
      visual.className = 'dial-visual'; visual.setAttribute('aria-hidden', 'true'); visual.dataset.template = nextTemplate;
      const toAnim = []; let dCounter = 0;
      for (let i = 0; i < formattedText.length; i++) {
        const ch = formattedText[i];
        if (ch >= '0' && ch <= '9') {
          const targetDigit = Number(ch), posFromRight = nextDigits.length - 1 - dCounter, prevIdx = prevDigits.length - 1 - posFromRight;
          const startDigit = shouldAnimate ? (prevIdx >= 0 ? Number(prevDigits[prevIdx]) : 0) : targetDigit;
          dCounter++;
          const col = document.createElement('span'); col.className = 'dial-col';
          const strip = document.createElement('span'); strip.className = 'dial-strip is-instant'; strip.style.transform = `translate3d(0, ${-startDigit * 1.1}em, 0)`;
          for (let d = 0; d <= 9; d++) { const cell = document.createElement('span'); cell.className = 'dial-cell'; cell.textContent = String(d); strip.appendChild(cell); }
          col.appendChild(strip); visual.appendChild(col);
          if (shouldAnimate) toAnim.push({ strip, targetDigit });
        } else {
          const sym = document.createElement('span'); sym.className = 'dial-static'; sym.textContent = ch; visual.appendChild(sym);
        }
      }
      container.innerHTML = ''; container.appendChild(visual);
      if (toAnim.length) requestAnimationFrame(() => requestAnimationFrame(() => toAnim.forEach(({ strip, targetDigit }) => { strip.classList.remove('is-instant'); strip.style.transform = `translate3d(0, ${-targetDigit * 1.1}em, 0)`; })));
    }

    function isClientReauthFresh() { return state.lastReauthMs > 0 && (Date.now() - state.lastReauthMs) < REAUTH_FRESH_WINDOW_MS; }
    function setSyncStatus(mode, text) {
      const dot = document.getElementById('syncDot'), label = document.getElementById('syncText');
      if (label) label.textContent = text;
      if (dot) dot.className = 'sync-dot ' + (mode === 'cloud' ? 'sync-dot--cloud' : mode === 'error' ? 'sync-dot--error' : 'sync-pulse');
    }
    function setAuthConnectionStatus(ready, text) {
      const dot = document.getElementById('authConnDot'), status = document.getElementById('authConnStatus');
      if (status) status.textContent = text;
      if (dot) dot.style.background = ready ? '#10B981' : '#F43F5E';
    }
    function showAuthError(msg) {
      const box = document.getElementById('authErrorBox');
      if (!box) return;
      box.textContent = msg || ''; setVisible(box, Boolean(msg));
    }
    function normalizeLedgerId(rawInput) {
      let cleaned = String(rawInput || '').trim().toLowerCase();
      if (!cleaned) return { error: 'Please enter your Ledger ID.' };
      const suffix = `@${LEDGER_EMAIL_DOMAIN}`;
      if (cleaned.endsWith(suffix)) cleaned = cleaned.slice(0, -suffix.length);
      else if (cleaned.includes('@')) return { error: `Enter only your Ledger ID — @${LEDGER_EMAIL_DOMAIN} is added automatically.` };
      if (!/^[a-z0-9._-]{3,32}$/.test(cleaned)) return { error: 'Ledger ID must be 3–32 characters.' };
      return { id: cleaned, email: `${cleaned}@${LEDGER_EMAIL_DOMAIN}` };
    }
    function mapFirebaseAuthError(err) {
      switch (err?.code || '') {
        case 'auth/invalid-credential': case 'auth/wrong-password': case 'auth/user-not-found': return 'Invalid Ledger ID or password.';
        case 'auth/too-many-requests': return 'Too many failed attempts. Please wait a minute.';
        case 'auth/unauthorized-domain': return 'This domain is not authorized in Firebase Console.';
        case 'auth/network-request-failed': return 'Network error while connecting to Firebase.';
        default: return err?.message || 'Sign-in failed. Please try again.';
      }
    }

    function initFirebaseApp() {
      try {
        const app = getApps().length ? getApps()[0] : initializeApp(MANUAL_FIREBASE_CONFIG);
        state.db = getFirestore(app); state.auth = getAuth(app); state.firebaseReady = true;
        setAuthConnectionStatus(true, 'Ready');
        if (state.authUnsub) { try { state.authUnsub(); } catch (_) {} }
        state.authUnsub = onAuthStateChanged(state.auth, async (user) => {
          if (user && user.isAnonymous) { await signOut(state.auth); return; }
          if (!user) { handleLoggedOutState(); return; }
          state.user = user;
          if (!state.lastReauthMs) {
            try { const tr = await user.getIdTokenResult(false); const ms = Date.parse(tr.authTime); if (!isNaN(ms)) state.lastReauthMs = ms; } catch (_) {}
          }
          const email = (user.email || '').toLowerCase();
          state.ledgerId = email.endsWith(`@${LEDGER_EMAIL_DOMAIN}`) ? email.slice(0, -(LEDGER_EMAIL_DOMAIN.length + 1)) : email;
          document.getElementById('userLedgerIdBadge').textContent = state.ledgerId;
          setVisible(document.getElementById('authGate'), false);
          setVisible(document.getElementById('appShell'), true);
          setSyncStatus('connecting', 'Syncing…');
          subscribeFirestore();
        });
      } catch (err) {
        state.firebaseReady = false;
        setAuthConnectionStatus(false, 'Connection Error');
        showAuthError(`Could not initialize Firebase: ${err?.message || 'Configuration error.'}`);
      }
    }

    function unsubscribeFirestore() { state.unsubscribers.forEach(u => { try { u(); } catch (_) {} }); state.unsubscribers = []; }
    function handleLoggedOutState() {
      unsubscribeFirestore();
      [state.snapAnimId, state.inOutSnapAnimId, state.cardSnapAnimId].forEach(id => { if (id) cancelAnimationFrame(id); });
      state.user = null; state.ledgerId = ''; state.lastReauthMs = 0; state.accountsLoaded = false;
      state.accounts = []; state.transactions = []; state.budgets = {}; state.computed = null;
      state.selectedAccountId = 'all'; state.selectedCardId = 'all'; state.selectedCategoryFilter = null;
      state.lastScrubIdx = -1; state.pinnedScrubIdx = null; state.lastInOutScrubIdx = -1; state.pinnedInOutIdx = null;
      state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; lastDialText = '';
      ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(closeModal);
      setVisible(document.getElementById('appShell'), false); setVisible(document.getElementById('authGate'), true);
      const pwd = document.getElementById('authPassword'); if (pwd) pwd.value = '';
    }

    function subscribeFirestore() {
      if (!state.user || !state.db) return;
      unsubscribeFirestore();
      const uid = state.user.uid, appId = state.appId;
      state.unsubscribers.push(
        onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'accounts'), (snap) => {
          state.accountsLoaded = true;
          state.accounts = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id));
          if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId && !isCreditCard(a))) state.selectedAccountId = 'all';
          if (state.selectedCardId !== 'all' && !state.accounts.some(a => a.id === state.selectedCardId && isCreditCard(a))) state.selectedCardId = 'all';
          setSyncStatus('cloud', 'Synced'); renderAll();
        }, () => { setSyncStatus('error', 'Sync Blocked'); showToast('Firestore access denied.', 'error'); }),
        onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'transactions'), (snap) => {
          state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderAll();
        }, () => showToast('Transactions sync error.', 'error')),
        onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'budgets'), (snap) => {
          const next = {}; snap.docs.forEach(d => { const v = Number(d.data()?.limit); if (v > 0) next[d.id] = v; });
          state.budgets = next; renderAll();
        })
      );
    }

    async function handleAuthSubmit(e) {
      e.preventDefault(); showAuthError('');
      if (!state.firebaseReady || !state.auth) return showAuthError('Firebase is still connecting.');
      const parsed = normalizeLedgerId(document.getElementById('authLedgerId').value);
      const password = document.getElementById('authPassword').value;
      if (parsed.error) return showAuthError(parsed.error);
      if (!password) return showAuthError('Please enter your password.');
      const btn = document.getElementById('authSubmitBtn'), sp = document.getElementById('authSubmitSpinner'), lb = document.getElementById('authSubmitLabel');
      btn.disabled = true; setVisible(sp, true); lb.textContent = 'Signing In…';
      try {
        await signInWithEmailAndPassword(state.auth, parsed.email, password);
        state.lastReauthMs = Date.now(); showToast(`Signed in as ${parsed.id}.`);
      } catch (err) { showAuthError(mapFirebaseAuthError(err)); }
      finally { btn.disabled = false; setVisible(sp, false); lb.textContent = 'Sign In'; }
    }

    async function handleSignOut() {
      if (!state.auth) return;
      try { unsubscribeFirestore(); await signOut(state.auth); showToast('Signed out.'); }
      catch (_) { showToast('Could not sign out cleanly.', 'error'); }
    }

    const getBankAccounts = () => state.accounts.filter(a => !isCreditCard(a));
    const getCreditCardAccounts = () => state.accounts.filter(a => isCreditCard(a));
    const getDefaultAccountId = () => getBankAccounts()[0]?.id || state.accounts[0]?.id || 'default_main';
    const getInheritedAccountId = () => (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId)) ? state.selectedAccountId : getDefaultAccountId();
    const resolveAccountId = tx => (tx.accountId && state.accounts.some(a => a.id === tx.accountId)) ? tx.accountId : getDefaultAccountId();

    async function commitChunkedOps(ops) {
      for (let i = 0; i < ops.length; i += 450) {
        const batch = writeBatch(state.db); ops.slice(i, i + 450).forEach(fn => fn(batch)); await batch.commit();
      }
    }
    async function fetchAccountSecretsOnDemand(accId) {
      const ref = doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', accId, 'secrets', 'details');
      const snap = await getDoc(ref);
      if (snap.exists()) { const d = snap.data() || {}; return { accountNumber: d.accountNumber || '', ifscCode: d.ifscCode || '', branch: d.branch || '' }; }
      const acc = state.accounts.find(a => a.id === accId);
      if (acc && (acc.accountNumber || acc.ifscCode || acc.branch)) return { accountNumber: acc.accountNumber || '', ifscCode: acc.ifscCode || '', branch: acc.branch || '', needsLegacyMigration: true };
      return { accountNumber: '', ifscCode: '', branch: '' };
    }
    function buildTxPayload(tx) {
      return { date: tx.date, title: tx.title, type: tx.type, amount: Math.abs(Number(tx.amount) || 0), category: tx.type === 'transfer' ? 'other' : (tx.category || 'other'), accountId: tx.accountId || getDefaultAccountId(), toAccountId: tx.type === 'transfer' ? (tx.toAccountId || null) : null, method: tx.type === 'transfer' ? 'Transfer' : (tx.method || 'UPI'), notes: tx.notes || '' };
    }
    async function saveAccount(acc, secretInput = null) {
      if (!state.user || !state.db) return;
      const uid = state.user.uid, accRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id), existing = state.accounts.find(a => a.id === acc.id);
      const payload = { name: acc.name, type: acc.type, openingBalance: Number(acc.openingBalance) || 0, createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : Date.now(), color: /^#[0-9A-Fa-f]{6}$/.test(acc.color || '') ? acc.color : getAccountColor(acc), bankLogo: BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : (acc.type === 'Credit Card' ? 'card' : 'none') };
      if (acc.type === 'Credit Card') { payload.creditLimit = Math.max(0, Number(acc.creditLimit) || 0); payload.cardLast4 = String(acc.cardLast4 || '').replace(/\D/g, '').slice(-4); payload.hasSecrets = false; payload.maskedAccountNumber = ''; }
      else if (secretInput !== null) {
        const acNo = String(secretInput.accountNumber ?? '').trim(), ifsc = String(secretInput.ifscCode ?? '').trim().toUpperCase(), branch = String(secretInput.branch ?? '').trim();
        const hasAny = Boolean(acNo || ifsc || branch);
        payload.hasSecrets = hasAny; payload.maskedAccountNumber = acNo ? (acNo.replace(/[\s-]+/g, '').length <= 4 ? 'xxxx' : `xxx${acNo.replace(/[\s-]+/g, '').slice(-4)}`) : '';
        const secretRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id, 'secrets', 'details');
        hasAny ? await setDoc(secretRef, { accountNumber: acNo, ifscCode: ifsc, branch }) : await deleteDoc(secretRef).catch(() => {});
      } else if (existing) { payload.hasSecrets = Boolean(existing.hasSecrets); payload.maskedAccountNumber = existing.maskedAccountNumber || ''; }
      await setDoc(accRef, payload);
      if (existing && (existing.accountNumber !== undefined || existing.ifscCode !== undefined || existing.branch !== undefined)) {
        await setDoc(accRef, { accountNumber: deleteField(), ifscCode: deleteField(), branch: deleteField() }, { merge: true }).catch(() => {});
      }
    }
    async function deleteAccountWithReassign(deleteId, targetId) {
      if (!state.user || !state.db) return;
      const uid = state.user.uid, ops = [];
      if (targetId) {
        state.transactions.forEach(tx => {
          let nextAcc = resolveAccountId(tx), nextTo = tx.toAccountId || null, changed = false;
          if (nextAcc === deleteId) { nextAcc = targetId; changed = true; }
          if (tx.type === 'transfer' && nextTo === deleteId) { nextTo = targetId; changed = true; }
          if (!changed) return;
          const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id);
          ops.push(tx.type === 'transfer' && nextAcc === nextTo ? (b => b.delete(ref)) : (b => b.set(ref, buildTxPayload({ ...tx, accountId: nextAcc, toAccountId: nextTo }))));
        });
      }
      ops.push(b => b.delete(doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', deleteId)));
      await commitChunkedOps(ops);
    }
    const saveTransaction = tx => setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx));
    const saveTransactionsBatch = list => commitChunkedOps(list.map(tx => b => b.set(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx))));
    const deleteTransaction = txId => deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
    const saveBudgetsMap = map => commitChunkedOps(CATEGORIES.filter(c => c.type !== 'income').map(cat => { const ref = doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'budgets', cat.id); const v = Number(map[cat.id]) || 0; return v > 0 ? (b => b.set(ref, { limit: v })) : (b => b.delete(ref)); }));

    function computeAccountLiveStats(accountId) {
      const acc = state.accounts.find(a => a.id === accountId), opening = Number(acc?.openingBalance) || 0;
      let net = 0;
      state.transactions.forEach(tx => {
        const amt = Math.abs(Number(tx.amount) || 0), src = resolveAccountId(tx);
        if (tx.type === 'income' && src === accountId) net += amt;
        else if (tx.type === 'expense' && src === accountId) net -= amt;
        else if (tx.type === 'transfer') { if (src === accountId) net -= amt; if (tx.toAccountId === accountId) net += amt; }
      });
      return { opening, net, current: opening + net };
    }
    function computeCreditCardStats(acc) {
      const st = computeAccountLiveStats(acc.id), limit = Math.max(0, Number(acc.creditLimit) || 0);
      const used = Math.max(0, -st.current), creditBalance = st.current > 0 ? st.current : 0;
      const available = Math.max(0, limit - used), overBy = limit > 0 && used > limit ? used - limit : 0;
      const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
      return { ...st, limit, used, creditBalance, available, overBy, pct, barClass: pct > 70 ? 'budget-bar__fill--over' : pct > 30 ? 'cc-util-fill--warn' : 'budget-bar__fill--ok' };
    }
    function getTxDeltaForAccount(tx, accountId) {
      const amt = Math.abs(Number(tx.amount) || 0), src = resolveAccountId(tx);
      if (tx.type === 'income' && src === accountId) return amt;
      if (tx.type === 'expense' && src === accountId) return -amt;
      if (tx.type === 'transfer') return (src === accountId ? -amt : 0) + (tx.toAccountId === accountId ? amt : 0);
      return 0;
    }
    function buildTimeBuckets(gran) {
      const now = new Date(), buckets = [];
      if (gran === 'day') {
        for (let i = 13; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i), ymd = toLocalYMD(d); buckets.push({ key: ymd, label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), shortLabel: String(d.getDate()), startYMD: ymd, endYMD: ymd, income: 0, spend: 0, periodNet: 0, closingBalance: 0 }); }
      } else if (gran === 'month') {
        for (let i = 5; i >= 0; i--) { const s = new Date(now.getFullYear(), now.getMonth() - i, 1), e = new Date(now.getFullYear(), now.getMonth() - i + 1, 0); buckets.push({ key: `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`, label: s.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }), shortLabel: s.toLocaleDateString('en-IN', { month: 'short' }), startYMD: toLocalYMD(s), endYMD: toLocalYMD(e), income: 0, spend: 0, periodNet: 0, closingBalance: 0 }); }
      } else {
        for (let i = 4; i >= 0; i--) { const yr = now.getFullYear() - i; buckets.push({ key: String(yr), label: String(yr), shortLabel: String(yr), startYMD: `${yr}-01-01`, endYMD: `${yr}-12-31`, income: 0, spend: 0, periodNet: 0, closingBalance: 0 }); }
      }
      return buckets;
    }

    function computeAnalytics() {
      const bankScopeId = state.selectedAccountId, gran = state.granularity, buckets = buildTimeBuckets(gran);
      const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';
      const banks = getBankAccounts(), cards = getCreditCardAccounts();
      const activeBanks = bankScopeId === 'all' ? banks : banks.filter(b => b.id === bankScopeId);
      const firstStart = buckets[0].startYMD, lastEnd = buckets[buckets.length - 1].endYMD;

      const makeSeries = list => list.map(acc => {
        const opening = Number(acc.openingBalance) || 0; let prior = 0; const bNets = buckets.map(() => 0);
        state.transactions.forEach(tx => { const delta = getTxDeltaForAccount(tx, acc.id); if (!delta) return; if (tx.date < firstStart) prior += delta; else if (tx.date <= lastEnd) { const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD); if (bi >= 0) bNets[bi] += delta; } });
        let run = opening + prior; const closings = bNets.map(n => { run += n; return run; });
        return { acc, color: getAccountColor(acc), closings, nets: bNets, dues: closings.map(v => Math.max(0, -v)), stats: isCreditCard(acc) ? computeCreditCardStats(acc) : null };
      });

      const bankSeries = makeSeries(banks), cardSeries = makeSeries(cards);
      const openingBalance = activeBanks.reduce((s, a) => s + (Number(a.openingBalance) || 0), 0);
      let totalAllTimeNet = 0;
      buckets.forEach((b, i) => {
        const rel = bankScopeId === 'all' ? bankSeries : bankSeries.filter(s => s.acc.id === bankScopeId);
        b.periodNet = rel.reduce((sum, s) => sum + s.nets[i], 0); b.closingBalance = rel.reduce((sum, s) => sum + s.closings[i], 0);
      });
      activeBanks.forEach(a => { totalAllTimeNet += computeAccountLiveStats(a.id).net; });

      let periodIncome = 0, periodSpend = 0, periodIncomeCount = 0, periodSpendCount = 0;
      const categoryTotals = {}, curMonth = todayLocalYMD().slice(0, 7), curMonthCats = {}, timeframeTxs = [];
      state.transactions.forEach(tx => {
        const amt = Math.abs(Number(tx.amount) || 0);
        if (tx.type === 'expense' && (tx.date || '').startsWith(curMonth)) { const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other'; curMonthCats[cid] = (curMonthCats[cid] || 0) + amt; }
        if (tx.date >= firstStart && tx.date <= lastEnd) {
          timeframeTxs.push(tx);
          const b = buckets.find(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
          if (b) {
            if (tx.type === 'income') { b.income += amt; periodIncome += amt; periodIncomeCount++; }
            else if (tx.type === 'expense') { b.spend += amt; periodSpend += amt; periodSpendCount++; const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other'; categoryTotals[cid] = (categoryTotals[cid] || 0) + amt; }
          }
        }
      });

      const rankedCategories = Object.entries(categoryTotals).map(([id, total]) => ({ ...(CATEGORY_MAP[id] || CATEGORY_MAP.other), total, monthSpend: curMonthCats[id] || 0, budget: Number(state.budgets[id]) || 0 })).sort((a, b) => b.total - a.total);
      if (state.selectedCategoryFilter && !rankedCategories.some(c => c.id === state.selectedCategoryFilter)) state.selectedCategoryFilter = null;

      return (state.computed = { scopeId: bankScopeId, granularity: gran, rangeName, openingBalance, totalAllTimeNet, currentBalance: openingBalance + totalAllTimeNet, periodIncome, periodSpend, periodIncomeCount, periodSpendCount, buckets, bankSeries, cardSeries, rankedCategories, scopedTxs: timeframeTxs });
    }

    const getFilteredLedgerTxs = data => {
      const q = state.ledgerSearch.trim().toLowerCase();
      return data.scopedTxs.filter(tx => {
        if (state.ledgerTypeFilter !== 'all' && tx.type !== state.ledgerTypeFilter) return false;
        if (state.selectedCategoryFilter && (tx.type !== 'expense' || (tx.category || 'other') !== state.selectedCategoryFilter)) return false;
        if (q && !`${tx.title || ''} ${tx.notes || ''} ${tx.method || ''} ${CATEGORY_MAP[tx.category]?.label || ''}`.toLowerCase().includes(q)) return false;
        return true;
      }).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
    };

    function renderAll() {
      if (!state.user) return;
      const data = computeAnalytics();
      renderAccountsStrip(); syncMasterScopeControls(); renderKPIs(data);
      renderBalanceTrendChart(data); renderInOutBarChart(data); renderCreditCardsChart(data);
      renderCategoryDonut(data); renderLedger(data); bindBankLogoFallbacks();
      const accModal = document.getElementById('accountsModal');
      if (accModal && !accModal.classList.contains('is-hidden')) renderAccountsManagerList();
    }

    function renderAccountsStrip() {
      const c = document.getElementById('accountsStrip'); if (!c) return;
      setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);
      const banks = getBankAccounts(), cards = getCreditCardAccounts(), allBanksNet = banks.reduce((s, a) => s + computeAccountLiveStats(a.id).current, 0), hasCards = cards.length > 0;
      let html = `<button type="button" data-acc-chip="all" class="acc-chip acc-chip--all ${state.selectedAccountId === 'all' ? 'is-active' : ''}"><div><div class="acc-chip__head"><span class="acc-chip__name acc-chip__name--upper">All Accounts</span><span class="acc-chip__type">${banks.length}</span></div><div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allBanksNet)}</span></div></div>${hasCards ? `<div class="acc-chip__foot">Banks &amp; cash only</div>` : ''}</button>`;
      banks.forEach(acc => {
        const st = computeAccountLiveStats(acc.id), m = getAccountMask(acc), clr = getAccountColor(acc), active = state.selectedAccountId === acc.id;
        html += `<button type="button" data-acc-chip="${escapeHtml(acc.id)}" style="${active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : ''}" class="acc-chip ${active ? 'is-active' : ''}"><div><div class="acc-chip__head"><div class="acc-chip__title-wrap">${buildBankBadgeHtml(acc)}<span class="acc-chip__name">${escapeHtml(acc.name)}</span></div><span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span></div><div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(st.current)}</span>${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}</div></div>${hasCards ? `<div class="acc-chip__foot">${escapeHtml(acc.type || 'Bank')} balance</div>` : ''}</button>`;
      });
      cards.forEach(acc => {
        const cs = computeCreditCardStats(acc), m = getAccountMask(acc), clr = getAccountColor(acc), active = state.selectedCardId === acc.id;
        html += `<button type="button" data-card-chip="${escapeHtml(acc.id)}" style="${active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : ''}" class="acc-chip ${active ? 'is-active' : ''}"><div><div class="acc-chip__head"><div class="acc-chip__title-wrap">${buildBankBadgeHtml(acc)}<span class="acc-chip__name">${escapeHtml(acc.name)}</span></div><span class="acc-chip__type">Card</span></div><div class="acc-chip__bal-row"><span class="acc-chip__bal-main"><span class="acc-chip__bal ${cs.used > 0 ? 'text-expense' : ''}">${fmtINR(cs.used)}</span><span class="acc-chip__due-tag ${cs.used > 0 ? '' : 'acc-chip__due-tag--clear'}">${cs.used > 0 ? 'DUE' : 'CLEAR'}</span></span>${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}</div></div><div class="acc-chip__util"><div class="acc-chip__util-track"><div class="acc-chip__util-fill ${cs.barClass}" style="width:${Math.min(100, cs.pct)}%"></div></div><div class="acc-chip__foot"><span>${cs.pct}% used</span><span>${cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy, true)}</span>` : `${fmtINR(cs.available, true)} avail`}</span></div></div></button>`;
      });
      html += `<button type="button" id="stripAddAccBtn" class="acc-chip--add"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span>${state.accounts.length === 0 ? 'Add First Account' : 'Add Account'}</span></button>`;
      c.innerHTML = html;
      c.querySelectorAll('[data-acc-chip]').forEach(btn => btn.addEventListener('click', () => { state.selectedAccountId = btn.dataset.accChip; state.hoveredAccountLineId = null; state.pinnedAccountLineId = null; state.lastScrubIdx = -1; state.pinnedScrubIdx = null; renderAll(); }));
      c.querySelectorAll('[data-card-chip]').forEach(btn => btn.addEventListener('click', () => { const id = btn.dataset.cardChip; state.selectedCardId = state.selectedCardId === id ? 'all' : id; state.hoveredCardLineId = null; state.pinnedCardLineId = null; state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; renderAll(); }));
      document.getElementById('stripAddAccBtn')?.addEventListener('click', () => openAccountsModal());
      const inh = state.accounts.find(a => a.id === getInheritedAccountId());
      document.getElementById('inheritedContextHint').innerHTML = inh ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inh))}</strong>` : 'Add an account to start logging';
    }

    function syncMasterScopeControls() {
      const bankOpts = getBankAccounts().map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
      const allOpts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
      const cardOpts = getCreditCardAccounts().map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
      const cs = document.getElementById('chartAccountSelect'); if (cs) { cs.innerHTML = '<option value="all">All accounts (Banks &amp; Cash)</option>' + bankOpts; cs.value = state.selectedAccountId; }
      const ccs = document.getElementById('cardChartScopeSelect'); if (ccs) { ccs.innerHTML = '<option value="all">All cards</option>' + cardOpts; ccs.value = state.selectedCardId; }
      const ss = document.getElementById('smsImportAccountSelect'); if (ss) { ss.innerHTML = allOpts || '<option value="">No accounts yet</option>'; const inh = getInheritedAccountId(); if (state.accounts.some(a => a.id === inh)) ss.value = inh; }
      document.querySelectorAll('.granularity-btn').forEach(b => b.classList.toggle('is-active', b.dataset.granularity === state.granularity));
      document.querySelectorAll('.cc-scale-btn').forEach(b => b.classList.toggle('is-active', b.dataset.ccScale === state.cardChartScale));
    }

    function renderKPIs(d) {
      document.getElementById('reconcileSubLabel').textContent = `Banks • Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
      document.getElementById('kpiSectionEyebrow').textContent = `${d.rangeName} Cashflow`;
      document.getElementById('kpiIncome').textContent = fmtINR(d.periodIncome);
      document.getElementById('kpiIncomeSub').textContent = `${d.periodIncomeCount} credit${d.periodIncomeCount === 1 ? '' : 's'} in range`;
      document.getElementById('kpiSpend').textContent = fmtINR(d.periodSpend);
      document.getElementById('kpiSpendSub').textContent = `${d.periodSpendCount} debit${d.periodSpendCount === 1 ? '' : 's'} in range`;
      const net = d.periodIncome - d.periodSpend, netEl = document.getElementById('kpiNet');
      netEl.textContent = `${net > 0 ? '+' : ''}${fmtINR(net)}`; netEl.className = 'kpi-card__value ' + (net > 0 ? 'text-income' : net < 0 ? 'text-expense' : '');
      document.getElementById('kpiNetSub').textContent = net >= 0 ? 'Surplus saved' : 'Outflow exceeded income';
      const rate = d.periodIncome > 0 ? Math.round((net / d.periodIncome) * 100) : 0;
      document.getElementById('kpiSavingsRate').textContent = `${rate}%`;
      document.getElementById('kpiSavingsSub').textContent = d.periodIncome > 0 ? `Retained of ${fmtINR(d.periodIncome, true)}` : 'Log income to calculate';
      const b = document.getElementById('kpiSavingsBadge');
      if (d.periodIncome === 0 && d.periodSpend === 0) { b.textContent = 'No Activity'; b.className = 'pill pill--neutral'; }
      else if (rate >= 25) { b.textContent = 'Healthy'; b.className = 'pill pill--healthy'; }
      else if (rate >= 0) { b.textContent = 'Steady'; b.className = 'pill pill--steady'; }
      else { b.textContent = 'Deficit'; b.className = 'pill pill--deficit'; }
    }

    function computeMonotoneSpline(pts) {
      const n = pts.length;
      if (n === 0) return { path: '', tangents: [] };
      if (n === 1) return { path: `M ${pts[0].x} ${pts[0].y}`, tangents: [0] };
      if (n === 2) { const dx = pts[1].x - pts[0].x, sl = dx ? (pts[1].y - pts[0].y) / dx : 0; return { path: `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`, tangents: [sl, sl] }; }
      const dx = [], dy = [], slope = [], m = new Array(n);
      for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1].x - pts[i].x; dy[i] = pts[i + 1].y - pts[i].y; slope[i] = dx[i] ? dy[i] / dx[i] : 0; }
      m[0] = slope[0]; m[n - 1] = slope[n - 2];
      for (let i = 1; i < n - 1; i++) m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
      for (let i = 0; i < n - 1; i++) { if (!slope[i]) { m[i] = 0; m[i + 1] = 0; } else { const h = Math.hypot(m[i] / slope[i], m[i + 1] / slope[i]); if (h > 3) { const t = 3 / h; m[i] *= t; m[i + 1] *= t; } } }
      let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
      for (let i = 0; i < n - 1; i++) { const s = dx[i] / 3; d += ` C ${(pts[i].x + s).toFixed(2)} ${(pts[i].y + m[i] * s).toFixed(2)}, ${(pts[i + 1].x - s).toFixed(2)} ${(pts[i + 1].y - m[i + 1] * s).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`; }
      return { path: d, tangents: m };
    }
    function evalSplineY(pts, tangents, floatIdx) {
      const n = pts.length; if (!n) return 0; if (n === 1 || floatIdx <= 0) return pts[0].y; if (floatIdx >= n - 1) return pts[n - 1].y;
      const i = Math.floor(floatIdx), t = floatIdx - i, p0 = pts[i], p1 = pts[i + 1], dx = p1.x - p0.x, m0 = tangents[i] || 0, m1 = tangents[i + 1] || 0, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * p0.y + (t3 - 2 * t2 + t) * dx * m0 + (-2 * t3 + 3 * t2) * p1.y + (t3 - t2) * dx * m1;
    }
    function getFutureGhostLabels(gran) {
      const now = new Date();
      if (gran === 'day') return [1, 2].map(o => String(new Date(now.getFullYear(), now.getMonth(), now.getDate() + o).getDate()));
      if (gran === 'month') return [1, 2].map(o => new Date(now.getFullYear(), now.getMonth() + o, 1).toLocaleDateString('en-IN', { month: 'short' }));
      return [1, 2].map(o => String(now.getFullYear() + o));
    }

    function renderChartAccountLegend(data) {
      const leg = document.getElementById('chartAccountLegend'); if (!leg) return;
      if (data.scopeId !== 'all' || data.bankSeries.length <= 1) { setVisible(leg, false); leg.innerHTML = ''; setInspectVisible(document.getElementById('chartInspectWrap'), false); return; }
      setVisible(leg, true);
      leg.innerHTML = `<button type="button" data-leg-acc="all" class="chart-legend-chip ${!state.pinnedAccountLineId ? 'is-active' : ''}" style="border-color:rgba(255,153,51,0.42);color:#FFB366"><span class="chart-legend-chip__line" style="border-top-color:#FF9933"></span>Total</button>` +
        data.bankSeries.map(s => `<button type="button" data-leg-acc="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${(state.pinnedAccountLineId === s.acc.id || state.hoveredAccountLineId === s.acc.id) ? 'is-active' : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`).join('');
      bindBankLogoFallbacks(leg);
      leg.querySelectorAll('[data-leg-acc]').forEach(btn => {
        const id = btn.dataset.legAcc;
        btn.addEventListener('mouseenter', () => { state.hoveredAccountLineId = id === 'all' ? null : id; updateChartAccountHighlightUI(); });
        btn.addEventListener('mouseleave', () => { state.hoveredAccountLineId = null; updateChartAccountHighlightUI(); });
        btn.addEventListener('click', () => { state.pinnedAccountLineId = (id === 'all' || state.pinnedAccountLineId === id) ? null : id; updateChartAccountHighlightUI(); });
      });
    }

    function updateChartAccountHighlightUI() {
      const wrap = document.getElementById('chartInspectWrap'), banner = document.getElementById('chartInspectBanner');
      const focusId = state.hoveredAccountLineId || state.pinnedAccountLineId;
      const meta = document.getElementById('balanceChartContainer')?._chartMeta;
      const idx = state.lastScrubIdx >= 0 ? state.lastScrubIdx : (meta?.pts.length - 1 || 0);
      const series = focusId && state.computed ? state.computed.bankSeries.find(s => s.acc.id === focusId) : null;
      document.getElementById('balanceChartSvg')?.querySelectorAll('[data-line-acc]').forEach(el => {
        const isHit = el.dataset.lineAcc === focusId;
        el.style.opacity = !focusId ? '0.82' : isHit ? '1' : '0.18';
        if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
      });
      if (focusId && series && state.computed?.buckets[idx]) {
        const b = state.computed.buckets[idx], bal = series.closings[idx] ?? 0, net = series.nets[idx] ?? 0;
        banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(bal)}</strong> <span class="text-muted">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
        bindBankLogoFallbacks(banner); setInspectVisible(wrap, true);
      } else setInspectVisible(wrap, false);
    }

    function renderBalanceTrendChart(data) {
      const container = document.getElementById('balanceChartContainer'), svg = document.getElementById('balanceChartSvg');
      if (!container || !svg) return;
      const buckets = data.buckets; if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
      const W = Math.max(300, Math.round(container.clientWidth || 560)), H = Math.max(210, Math.round(container.clientHeight || 232));
      const pad = { top: 22, bottom: 50 }, plotH = H - pad.top - pad.bottom, centerX = W / 2, spacing = Math.max(72, Math.min(108, W / 4.2)), axisY = H - 17, capW = W < 400 ? 38 : 44;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const totalVals = buckets.map(b => b.closingBalance), avgVal = totalVals.reduce((s, v) => s + v, 0) / (totalVals.length || 1);
      const showOverlay = data.scopeId === 'all' && data.bankSeries.length > 1;
      const allVals = showOverlay ? [...totalVals, ...data.bankSeries.flatMap(s => s.closings), avgVal] : [...totalVals, avgVal];
      let minV = Math.min(...allVals), maxV = Math.max(...allVals);
      if (minV === maxV) { const sp = Math.max(1000, Math.abs(minV) * 0.2); minV -= sp; maxV += sp; } else { const sp = maxV - minV; minV -= sp * 0.22; maxV += sp * 0.18; }
      const yFor = v => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal))), avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`, avgPillW = Math.max(78, avgText.length * 7.2 + 20);
      const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(b.closingBalance), bucket: b })), spline = computeMonotoneSpline(pts);
      const overlaySplines = showOverlay ? data.bankSeries.map(s => { const sPts = s.closings.map((v, i) => ({ x: i * spacing, y: yFor(v) })); return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) }; }) : [];
      const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx < pts.length) ? state.pinnedScrubIdx : pts.length - 1;
      const translateX = centerX - pts[activeIdx].x, pText = pts[activeIdx].bucket.shortLabel, pW = Math.max(56, pText.length * 8 + 24);
      const singleAccent = data.scopeId !== 'all' ? getAccountColor(state.accounts.find(a => a.id === data.scopeId)) : '#FF9933';

      svg.innerHTML = `
        <defs>
          <linearGradient id="balSpotlightVignette" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0E131B" stop-opacity="1"/><stop offset="18%" stop-color="#0E131B" stop-opacity="0.52"/><stop offset="40%" stop-color="#0E131B" stop-opacity="0"/><stop offset="60%" stop-color="#0E131B" stop-opacity="0"/><stop offset="82%" stop-color="#0E131B" stop-opacity="0.52"/><stop offset="100%" stop-color="#0E131B" stop-opacity="1"/></linearGradient>
          <filter id="saffronDotGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" stroke-dasharray="4 6"/>
        <rect x="${centerX - capW / 2}" y="${pad.top - 6}" width="${capW}" height="${plotH + 10}" rx="${capW / 2}" fill="rgba(148,163,184,0.13)"/>
        <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
          ${overlaySplines.map(s => `<g><path data-line-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2.0" stroke-linecap="round" opacity="0.82"/><path data-hit-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="15" style="cursor:pointer"/></g>`).join('')}
          <path d="${spline.path}" fill="none" stroke="${singleAccent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <rect x="0" y="0" width="${W}" height="${H - 36}" fill="url(#balSpotlightVignette)" pointer-events="none"/>
        <g id="chartLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
          ${pts.map((p, i) => `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12.5" font-weight="500">${escapeHtml(p.bucket.shortLabel)}</text>`).join('')}
          ${getFutureGhostLabels(data.granularity).map((lbl, idx) => `<text data-future-lbl="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`).join('')}
        </g>
        <g><rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0" stroke="#0E131B" stroke-width="2"/><text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text></g>
        ${overlaySplines.map(s => `<circle data-overlay-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#0E131B" stroke-width="2"/>`).join('')}
        <circle id="scrubDotGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="13" fill="${singleAccent}38"/>
        <circle id="scrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="7" fill="${singleAccent}" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)"/>
        <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})"><rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/><text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text></g>
      `;
      svg.querySelectorAll('[data-hit-acc]').forEach(hit => {
        const id = hit.dataset.hitAcc;
        hit.addEventListener('pointerenter', () => { state.hoveredAccountLineId = id; updateChartAccountHighlightUI(); });
        hit.addEventListener('pointerleave', () => { state.hoveredAccountLineId = null; updateChartAccountHighlightUI(); });
        hit.addEventListener('click', (e) => { e.stopPropagation(); state.pinnedAccountLineId = state.pinnedAccountLineId === id ? null : id; updateChartAccountHighlightUI(); });
      });
      container._chartMeta = { pts, tangents: spline.tangents, overlaySplines, W, H, centerX, spacing, axisY, currentTx: translateX, minTx: centerX - pts[pts.length - 1].x, maxTx: centerX };
      renderChartAccountLegend(data); applyChartSlideFrame(translateX, true, false); updateChartAccountHighlightUI();
    }

    function applyChartSlideFrame(tx, forceReadout = false, animateDial = true) {
      const c = document.getElementById('balanceChartContainer'), m = c?._chartMeta;
      if (!m?.pts.length) return;
      m.currentTx = tx; const tStr = `translate(${tx.toFixed(2)}, 0)`;
      document.getElementById('chartSlideGroup')?.setAttribute('transform', tStr); document.getElementById('chartLabelSlideGroup')?.setAttribute('transform', tStr);
      const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing)), idx = Math.round(clampedFloat), p = m.pts[idx];
      document.getElementById('scrubDot')?.setAttribute('cy', evalSplineY(m.pts, m.tangents, clampedFloat).toFixed(2));
      document.getElementById('scrubDotGlow')?.setAttribute('cy', evalSplineY(m.pts, m.tangents, clampedFloat).toFixed(2));
      m.overlaySplines?.forEach(s => { const dot = document.querySelector(`[data-overlay-dot="${s.acc.id}"]`); if (dot) dot.setAttribute('cy', evalSplineY(s.pts, s.spline.tangents, clampedFloat).toFixed(2)); });
      const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24), fadeInner = pillW / 2 + 4;
      document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx], text[data-future-lbl]').forEach(el => {
        const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
        el.style.opacity = (dist <= fadeInner ? 0 : (dist / m.spacing <= 1.2 ? 0.56 : dist / m.spacing <= 2.2 ? 0.36 : 0.24)).toFixed(2);
      });
      if (state.lastScrubIdx !== idx || forceReadout) {
        state.lastScrubIdx = idx; const lb = p.bucket.shortLabel, w = Math.max(56, lb.length * 8 + 24);
        document.getElementById('activeAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1)); document.getElementById('activeAxisPillRect')?.setAttribute('width', w.toFixed(1));
        const at = document.getElementById('activeAxisPillText'); if (at) at.textContent = lb;
        const isLast = idx === m.pts.length - 1, dv = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
        setHeroDialValue(fmtINR(dv), animateDial);
        document.getElementById('scrubLabel').textContent = `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;
        updateChartAccountHighlightUI();
      }
    }

    function animateChartToIndex(targetIdx, duration = 260) {
      const c = document.getElementById('balanceChartContainer'), m = c?._chartMeta; if (!m?.pts.length) return;
      const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx)); state.pinnedScrubIdx = clampedIdx;
      const startTx = m.currentTx, endTx = m.centerX - m.pts[clampedIdx].x;
      if (state.snapAnimId) cancelAnimationFrame(state.snapAnimId);
      const startTime = performance.now();
      const step = now => { const t = Math.min(1, (now - startTime) / duration); applyChartSlideFrame(startTx + (endTx - startTx) * (1 - Math.pow(1 - t, 3)), t === 1, true); state.snapAnimId = t < 1 ? requestAnimationFrame(step) : null; };
      state.snapAnimId = requestAnimationFrame(step);
    }

    function topRoundedBarPath(x, y, w, h, r = 4) { const rr = Math.min(r, w / 2, h); return h <= 0.5 ? '' : `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`; }

    function renderInOutBarChart(data) {
      const container = document.getElementById('inOutChartContainer'), svg = document.getElementById('inOutChartSvg');
      if (!container || !svg) return;
      const buckets = data.buckets; if (state.inOutSnapAnimId) cancelAnimationFrame(state.inOutSnapAnimId);
      const W = Math.max(280, Math.round(container.clientWidth || 420)), H = Math.max(226, Math.round(container.clientHeight || 248));
      const pad = { top: 20, right: 12, bottom: 48, left: 48 }, plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom, baseY = pad.top + plotH, centerX = pad.left + plotW / 2, spacing = Math.max(66, Math.min(92, plotW / 3.6)), barW = W < 360 ? 13 : 16, barGap = 4, axisY = H - 17;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
      const activeIdx = (state.pinnedInOutIdx !== null && state.pinnedInOutIdx < buckets.length) ? state.pinnedInOutIdx : buckets.length - 1;
      const translateX = centerX - activeIdx * spacing, pText = buckets[activeIdx].shortLabel, pW = Math.max(54, pText.length * 8 + 22);
      let gridHtml = '';
      for (let g = 0; g <= 3; g++) { const r = g / 3, y = pad.top + r * plotH, isBase = g === 3; gridHtml += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${isBase ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.1)'}" ${isBase ? '' : 'stroke-dasharray="3 4"'} /><text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="10.5">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`; }
      svg.innerHTML = `<defs><clipPath id="ioPlotClip"><rect x="${pad.left}" y="0" width="${plotW + pad.right}" height="${H}"/></clipPath></defs>${gridHtml}<g clip-path="url(#ioPlotClip)"><g id="ioSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">${buckets.map((b, i) => { const cx = i * spacing, ih = b.income > 0 ? Math.max(4, (b.income / maxVal) * plotH) : 2.5, oh = b.spend > 0 ? Math.max(4, (b.spend / maxVal) * plotH) : 2.5; return `<g data-io-grp="${i}"><path d="${topRoundedBarPath(cx - barW - barGap / 2, baseY - ih, barW, ih, 4)}" fill="#10B981" opacity="${b.income > 0 ? 1 : 0.25}"/><path d="${topRoundedBarPath(cx + barGap / 2, baseY - oh, barW, oh, 4)}" fill="#F43F5E" opacity="${b.spend > 0 ? 1 : 0.25}"/><text data-io-lbl="${i}" x="${cx}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(b.shortLabel)}</text></g>`; }).join('')}${getFutureGhostLabels(data.granularity).map((lbl, idx) => `<text data-io-future="1" x="${(buckets.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`).join('')}</g></g><g id="ioAxisPillGroup" transform="translate(${centerX}, ${axisY})"><rect id="ioAxisPillRect" x="${-pW / 2}" y="-13" width="${pW}" height="26" rx="13" fill="#FF9933"/><text id="ioAxisPillText" x="0" y="4.2" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text></g>`;
      container._ioMeta = { buckets, W, H, centerX, spacing, axisY, currentTx: translateX, minTx: centerX - (buckets.length - 1) * spacing, maxTx: centerX };
      applyInOutSlideFrame(translateX, true);
    }

    function applyInOutSlideFrame(tx, forceReadout = false) {
      const c = document.getElementById('inOutChartContainer'), m = c?._ioMeta; if (!m?.buckets.length) return;
      m.currentTx = tx; document.getElementById('ioSlideGroup')?.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);
      const floatIdx = (m.centerX - tx) / m.spacing, idx = Math.max(0, Math.min(m.buckets.length - 1, Math.round(floatIdx))), b = m.buckets[idx];
      const svg = document.getElementById('inOutChartSvg');
      svg?.querySelectorAll('[data-io-grp]').forEach(g => { g.style.opacity = Math.max(0.32, 1 - Math.abs(Number(g.dataset.ioGrp) - floatIdx) * 0.42).toFixed(2); });
      const pillW = Math.max(54, b.shortLabel.length * 8 + 22), fadeInner = pillW / 2 + 4;
      svg?.querySelectorAll('text[data-io-lbl], text[data-io-future]').forEach(el => { const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX); el.style.opacity = dist <= fadeInner ? '0' : (el.dataset.ioFuture ? Math.max(0.28, 0.56 - (dist / m.spacing) * 0.14).toFixed(2) : '1'); });
      if (state.lastInOutScrubIdx !== idx || forceReadout) {
        state.lastInOutScrubIdx = idx; const w = Math.max(54, b.shortLabel.length * 8 + 22);
        document.getElementById('ioAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1)); document.getElementById('ioAxisPillRect')?.setAttribute('width', w.toFixed(1));
        const at = document.getElementById('ioAxisPillText'); if (at) at.textContent = b.shortLabel;
        const net = b.income - b.spend, ro = document.getElementById('inOutHoverReadout');
        if (ro) ro.innerHTML = `<strong style="color:#F8FAFC">${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span> <span class="${net >= 0 ? 'text-income' : 'text-expense'}">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
      }
    }

    function animateInOutToIndex(targetIdx, duration = 240) {
      const c = document.getElementById('inOutChartContainer'), m = c?._ioMeta; if (!m?.buckets.length) return;
      const clampedIdx = Math.max(0, Math.min(m.buckets.length - 1, targetIdx)); state.pinnedInOutIdx = clampedIdx;
      const startTx = m.currentTx, endTx = m.centerX - clampedIdx * m.spacing;
      if (state.inOutSnapAnimId) cancelAnimationFrame(state.inOutSnapAnimId);
      const startTime = performance.now();
      const step = now => { const t = Math.min(1, (now - startTime) / duration); applyInOutSlideFrame(startTx + (endTx - startTx) * (1 - Math.pow(1 - t, 3)), t === 1); state.inOutSnapAnimId = t < 1 ? requestAnimationFrame(step) : null; };
      state.inOutSnapAnimId = requestAnimationFrame(step);
    }

    function renderCardChartLegend(data) {
      const leg = document.getElementById('cardChartLegend'); if (!leg) return;
      if (!data.cardSeries.length) { setVisible(leg, false); leg.innerHTML = ''; setInspectVisible(document.getElementById('cardChartInspectWrap'), false); return; }
      setVisible(leg, true);
      leg.innerHTML = `<button type="button" data-leg-card="all" class="chart-legend-chip ${state.selectedCardId === 'all' && !state.pinnedCardLineId ? 'is-active' : ''}" style="border-color:rgba(251,113,133,0.42);color:#FDA4AF"><span class="chart-legend-chip__line" style="border-top-color:#FB7185"></span>Total Due</button>` +
        data.cardSeries.map(s => `<button type="button" data-leg-card="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${(state.selectedCardId === s.acc.id || state.pinnedCardLineId === s.acc.id || state.hoveredCardLineId === s.acc.id) ? 'is-active' : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`).join('');
      bindBankLogoFallbacks(leg);
      leg.querySelectorAll('[data-leg-card]').forEach(btn => {
        const id = btn.dataset.legCard;
        btn.addEventListener('mouseenter', () => { if (state.selectedCardId === 'all') { state.hoveredCardLineId = id === 'all' ? null : id; updateCardChartHighlightUI(); } });
        btn.addEventListener('mouseleave', () => { state.hoveredCardLineId = null; updateCardChartHighlightUI(); });
        btn.addEventListener('click', () => { state.selectedCardId = (id === 'all' || state.selectedCardId === id) ? 'all' : id; state.hoveredCardLineId = null; state.pinnedCardLineId = null; state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; renderAll(); });
      });
    }

    function updateCardChartHighlightUI() {
      const wrap = document.getElementById('cardChartInspectWrap'), banner = document.getElementById('cardChartInspectBanner');
      if (state.selectedCardId !== 'all') { setInspectVisible(wrap, false); return; }
      const focusId = state.hoveredCardLineId || state.pinnedCardLineId, meta = document.getElementById('cardChartContainer')?._cardMeta;
      const idx = state.lastCardScrubIdx >= 0 ? state.lastCardScrubIdx : (meta?.pts.length - 1 || 0);
      const series = focusId && state.computed ? state.computed.cardSeries.find(s => s.acc.id === focusId) : null;
      document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-line]').forEach(el => { const isHit = el.dataset.cardLine === focusId; el.style.opacity = !focusId ? '0.78' : isHit ? '1' : '0.18'; if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0'; });
      if (focusId && series && state.computed?.buckets[idx]) {
        banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(state.computed.buckets[idx].label)}: <strong>${fmtINR(series.dues[idx] ?? 0)} Due</strong>`;
        bindBankLogoFallbacks(banner); setInspectVisible(wrap, true);
      } else setInspectVisible(wrap, false);
    }

    function renderCreditCardsChart(data) {
      const emptyBox = document.getElementById('cardChartEmptyState'), liveWrap = document.getElementById('cardChartLiveWrap'), scaleToggle = document.getElementById('cardScaleToggle'), controls = document.getElementById('cardChartControls'), payBtn = document.getElementById('cardChartPayBillBtn'), cards = data.cardSeries;
      if (!cards.length) { setVisible(emptyBox, true); setVisible(liveWrap, false); setVisible(scaleToggle, false); setVisible(controls, false); document.getElementById('cardChartTopMeta').textContent = 'Separate from bank cash'; return; }
      setVisible(emptyBox, false); setVisible(liveWrap, true); setVisible(controls, true);
      const isSingle = state.selectedCardId !== 'all', activeSeries = isSingle ? cards.find(s => s.acc.id === state.selectedCardId) : null;
      setVisible(scaleToggle, Boolean(isSingle && activeSeries && activeSeries.stats.limit > 0));
      setVisible(payBtn, Boolean(isSingle && activeSeries && activeSeries.stats.used > 0));
      if (payBtn && activeSeries) payBtn.textContent = `Pay ${activeSeries.acc.name.slice(0, 12)}`;
      const totalLimit = activeSeries ? activeSeries.stats.limit : cards.reduce((s, c) => s + c.stats.limit, 0);
      const latestDue = activeSeries ? activeSeries.stats.used : cards.reduce((s, c) => s + c.stats.used, 0);
      const pct = totalLimit > 0 ? Math.round((latestDue / totalLimit) * 100) : 0, overBy = totalLimit > 0 && latestDue > totalLimit ? latestDue - totalLimit : 0, avail = Math.max(0, totalLimit - latestDue);
      document.getElementById('cardChartTopMeta').textContent = `${fmtINR(totalLimit, true)} limit • ${pct}% used`;
      document.getElementById('cardChartSubText').textContent = isSingle ? 'Single-card spending trend & CIBIL limit lines' : 'Tap a card chip to inspect limit thresholds';
      const fillEl = document.getElementById('cardChartUtilFill'); fillEl.style.width = `${Math.min(100, pct)}%`; fillEl.className = `card-util-bar__fill ${pct > 70 ? 'budget-bar__fill--over' : pct > 30 ? 'cc-util-fill--warn' : 'budget-bar__fill--ok'}`;
      document.getElementById('cardChartUtilMeta').textContent = pct > 70 ? `${pct}% utilization (High CIBIL impact)` : pct > 30 ? `${pct}% utilization (Watchful >30%)` : `${pct}% utilization (CIBIL healthy ≤30%)`;
      const availEl = document.getElementById('cardChartUtilAvail'); availEl.textContent = overBy > 0 ? `Over by ${fmtINR(overBy)}` : `${fmtINR(avail)} avail`; availEl.className = overBy > 0 ? 'text-expense tabular-nums' : 'tabular-nums';

      const container = document.getElementById('cardChartContainer'), svg = document.getElementById('cardChartSvg'); if (!container || !svg) return;
      if (state.cardSnapAnimId) cancelAnimationFrame(state.cardSnapAnimId);
      const W = Math.max(300, Math.round(container.clientWidth || 560)), H = Math.max(180, Math.round(container.clientHeight || 204)), pad = { top: 20, bottom: 42 }, plotH = H - pad.top - pad.bottom, centerX = W / 2, spacing = Math.max(72, Math.min(108, W / 4.2)), axisY = H - 15, capW = W < 400 ? 36 : 42;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const buckets = data.buckets, dueTotals = buckets.map((_, i) => isSingle && activeSeries ? activeSeries.dues[i] : cards.reduce((s, c) => s + c.dues[i], 0)), avgVal = dueTotals.reduce((s, v) => s + v, 0) / (dueTotals.length || 1);
      const maxV = (isSingle && activeSeries && activeSeries.stats.limit > 0 && state.cardChartScale === 'limit') ? Math.max(activeSeries.stats.limit * 1.12, ...dueTotals) * 1.04 : Math.max(1000, ...dueTotals) * 1.24;
      const yFor = v => pad.top + plotH - (v / Math.max(1, maxV)) * plotH;
      const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(dueTotals[i]), bucket: b, due: dueTotals[i] })), spline = computeMonotoneSpline(pts);
      const activeIdx = (state.pinnedCardScrubIdx !== null && state.pinnedCardScrubIdx < pts.length) ? state.pinnedCardScrubIdx : pts.length - 1, translateX = centerX - pts[activeIdx].x, curveColor = isSingle && activeSeries ? activeSeries.color : '#FB7185';

      let thresholdsHtml = '';
      if (isSingle && activeSeries && activeSeries.stats.limit > 0) {
        const lim = activeSeries.stats.limit;
        thresholdsHtml = [{ v: lim * 0.3, c: '#10B981', d: '4 4', op: 0.72, lbl: `30% ${fmtAvgBadgeINR(lim * 0.3)}` }, { v: lim * 0.7, c: '#EAB308', d: '4 4', op: 0.78, lbl: `70% ${fmtAvgBadgeINR(lim * 0.7)}` }, { v: lim, c: '#F43F5E', d: '', op: 0.9, lbl: `MAX ${fmtAvgBadgeINR(lim)}` }]
          .filter(l => l.v <= maxV).map(l => { const ly = yFor(l.v), pw = Math.max(66, l.lbl.length * 6.4 + 14); return `<line x1="6" y1="${ly.toFixed(1)}" x2="${W - 6}" y2="${ly.toFixed(1)}" stroke="${l.c}" stroke-width="${l.d ? 1.25 : 1.6}" ${l.d ? `stroke-dasharray="${l.d}"` : ''} opacity="${l.op}"/><rect x="6" y="${(ly - 9.5).toFixed(1)}" width="${pw}" height="19" rx="9.5" fill="#111620" stroke="${l.c}" stroke-width="1" opacity="0.95"/><text x="${6 + pw / 2}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" fill="${l.c}" font-size="9.5" font-weight="700">${escapeHtml(l.lbl)}</text>`; }).join('');
      } else {
        const avgY = Math.max(pad.top + 12, Math.min(pad.top + plotH - 12, yFor(avgVal))), avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`, avgPillW = Math.max(78, avgText.length * 7 + 18);
        thresholdsHtml = `<line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.2)" stroke-width="1.2" stroke-dasharray="4 6"/><rect x="4" y="${avgY - 11.5}" width="${avgPillW}" height="23" rx="11.5" fill="#8E94A0" stroke="#111620" stroke-width="2"/><text x="${4 + avgPillW / 2}" y="${avgY + 3.5}" text-anchor="middle" fill="#070A0F" font-size="10.5" font-weight="700">${escapeHtml(avgText)}</text>`;
      }

      const overlaySplines = (!isSingle && cards.length > 1) ? cards.map(s => { const sPts = s.dues.map((v, i) => ({ x: i * spacing, y: yFor(v) })); return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) }; }) : [];
      const pText = pts[activeIdx].bucket.shortLabel, pW = Math.max(52, pText.length * 8 + 22);

      svg.innerHTML = `<defs><linearGradient id="ccVig" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#111620" stop-opacity="1"/><stop offset="16%" stop-color="#111620" stop-opacity="0.5"/><stop offset="40%" stop-color="#111620" stop-opacity="0"/><stop offset="60%" stop-color="#111620" stop-opacity="0"/><stop offset="84%" stop-color="#111620" stop-opacity="0.5"/><stop offset="100%" stop-color="#111620" stop-opacity="1"/></linearGradient></defs><rect x="${centerX - capW / 2}" y="${pad.top - 4}" width="${capW}" height="${plotH + 8}" rx="${capW / 2}" fill="rgba(148,163,184,0.12)"/><g id="cardSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">${overlaySplines.map(s => `<g><path data-card-line="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" opacity="0.78"/><path data-card-hit="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer"/></g>`).join('')}<path d="${spline.path}" fill="none" stroke="#111620" stroke-width="6.5" stroke-linecap="round"/><path d="${spline.path}" fill="none" stroke="${curveColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="0" width="${W}" height="${H - 32}" fill="url(#ccVig)" pointer-events="none"/>${thresholdsHtml}<g id="cardLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">${pts.map((p, i) => `<text data-card-lbl="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(p.bucket.shortLabel)}</text>`).join('')}${getFutureGhostLabels(data.granularity).map((lbl, idx) => `<text data-card-future="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`).join('')}</g><circle id="ccScrubGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="12" fill="${curveColor}38"/><circle id="ccScrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="6.5" fill="${curveColor}" stroke="#111620" stroke-width="2.8"/><g id="ccAxisPillGroup" transform="translate(${centerX}, ${axisY})"><rect id="ccAxisPillRect" x="${-pW / 2}" y="-12.5" width="${pW}" height="25" rx="12.5" fill="#FF9933"/><text id="ccAxisPillText" x="0" y="4.1" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text></g>`;
      svg.querySelectorAll('[data-card-hit]').forEach(hit => { const id = hit.dataset.cardHit; hit.addEventListener('pointerenter', () => { state.hoveredCardLineId = id; updateCardChartHighlightUI(); }); hit.addEventListener('pointerleave', () => { state.hoveredCardLineId = null; updateCardChartHighlightUI(); }); hit.addEventListener('click', (e) => { e.stopPropagation(); state.selectedCardId = id; state.hoveredCardLineId = null; state.pinnedCardLineId = null; state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; renderAll(); }); });
      container._cardMeta = { pts, tangents: spline.tangents, W, H, centerX, spacing, axisY, currentTx: translateX, minTx: centerX - pts[pts.length - 1].x, maxTx: centerX, totalLimit, isSingle, activeSeries };
      renderCardChartLegend(data); applyCardSlideFrame(translateX, true); updateCardChartHighlightUI();
    }

    function applyCardSlideFrame(tx, forceReadout = false) {
      const c = document.getElementById('cardChartContainer'), m = c?._cardMeta; if (!m?.pts.length) return;
      m.currentTx = tx; const tStr = `translate(${tx.toFixed(2)}, 0)`;
      document.getElementById('cardSlideGroup')?.setAttribute('transform', tStr); document.getElementById('cardLabelSlideGroup')?.setAttribute('transform', tStr);
      const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing)), idx = Math.round(clampedFloat), p = m.pts[idx];
      document.getElementById('ccScrubDot')?.setAttribute('cy', evalSplineY(m.pts, m.tangents, clampedFloat).toFixed(2));
      document.getElementById('ccScrubGlow')?.setAttribute('cy', evalSplineY(m.pts, m.tangents, clampedFloat).toFixed(2));
      const pillW = Math.max(52, p.bucket.shortLabel.length * 8 + 22), fadeInner = pillW / 2 + 4;
      document.getElementById('cardChartSvg')?.querySelectorAll('text[data-card-lbl], text[data-card-future]').forEach(el => { const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX); el.style.opacity = dist <= fadeInner ? '0' : (dist / m.spacing <= 1.2 ? 0.56 : 0.34).toFixed(2); });
      if (state.lastCardScrubIdx !== idx || forceReadout) {
        state.lastCardScrubIdx = idx; const lb = p.bucket.shortLabel, w = Math.max(52, lb.length * 8 + 22);
        document.getElementById('ccAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1)); document.getElementById('ccAxisPillRect')?.setAttribute('width', w.toFixed(1));
        const at = document.getElementById('ccAxisPillText'); if (at) at.textContent = lb;
        const val = p.due; document.getElementById('cardChartHeroDue').textContent = fmtINR(val);
        const badge = document.getElementById('cardChartHeroTag'); badge.textContent = val > 0 ? 'DUE' : 'CLEAR'; badge.className = `card-due-tag ${val > 0 ? '' : 'card-due-tag--clear'}`;
        const over = m.totalLimit > 0 && val > m.totalLimit ? val - m.totalLimit : 0, avail = Math.max(0, m.totalLimit - val);
        document.getElementById('cardChartHeroSub').textContent = over > 0 ? `${p.bucket.label} • Over limit by ${fmtINR(over)}` : `${p.bucket.label} • ${fmtINR(avail)} available of ${fmtINR(m.totalLimit)}`;
        updateCardChartHighlightUI();
      }
    }

    function animateCardToIndex(targetIdx, duration = 240) {
      const c = document.getElementById('cardChartContainer'), m = c?._cardMeta; if (!m?.pts.length) return;
      const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx)); state.pinnedCardScrubIdx = clampedIdx;
      const startTx = m.currentTx, endTx = m.centerX - m.pts[clampedIdx].x;
      if (state.cardSnapAnimId) cancelAnimationFrame(state.cardSnapAnimId);
      const startTime = performance.now();
      const step = now => { const t = Math.min(1, (now - startTime) / duration); applyCardSlideFrame(startTx + (endTx - startTx) * (1 - Math.pow(1 - t, 3)), t === 1); state.cardSnapAnimId = t < 1 ? requestAnimationFrame(step) : null; };
      state.cardSnapAnimId = requestAnimationFrame(step);
    }

    function renderCategoryDonut(data) {
      const svg = document.getElementById('categoryDonutSvg'), legend = document.getElementById('categoryLegendList');
      setVisible(document.getElementById('donutClearFilterBtn'), Boolean(state.selectedCategoryFilter));
      document.getElementById('donutRangeBadge').textContent = data.rangeName;
      const cats = data.rankedCategories, total = cats.reduce((s, c) => s + c.total, 0), R = 82, C = 2 * Math.PI * R;
      const setCenter = (cid = state.selectedCategoryFilter) => {
        const l = document.getElementById('donutCenterLabel'), a = document.getElementById('donutCenterAmount'), s = document.getElementById('donutCenterSub');
        if (cid === '__minor__') { const mt = cats.slice(6).reduce((x, y) => x + y.total, 0); l.textContent = `Other (${cats.length - 6} cats)`; l.style.color = '#94A3B8'; a.textContent = fmtINR(mt); s.textContent = `${total ? Math.round((mt / total) * 100) : 0}% of spend`; }
        else if (cid) { const m = cats.find(c => c.id === cid) || CATEGORY_MAP[cid] || CATEGORY_MAP.other, v = m.total || 0; l.textContent = m.label; l.style.color = m.color; a.textContent = fmtINR(v); s.textContent = `${total ? Math.round((v / total) * 100) : 0}% of spend`; }
        else { l.textContent = 'Total Spend'; l.style.color = ''; a.textContent = fmtINR(total); s.textContent = cats.length ? `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}` : 'No spend yet'; }
      };
      if (total <= 0) { svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22"/>`; setCenter(null); legend.innerHTML = `<div class="empty-box"><p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p><button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button></div>`; document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal()); return; }
      const majorCats = cats.slice(0, 6), minorCats = cats.slice(6);
      const slices = minorCats.length >= 2 ? [...majorCats, { id: '__minor__', label: `Other (${minorCats.length})`, color: '#64748B', total: minorCats.reduce((s, c) => s + c.total, 0) }] : cats;
      let html = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22"/>`, off = 0;
      slices.forEach(slice => { const arc = (slice.total / total) * C, gap = slices.length === 1 ? 0 : Math.min(2.4, arc * 0.25), dash = slices.length === 1 ? C : Math.max(1.5, arc - gap), sel = slice.id === '__minor__' ? minorCats.some(c => c.id === state.selectedCategoryFilter) : state.selectedCategoryFilter === slice.id; html += `<circle class="donut-slice" tabindex="0" role="button" aria-pressed="${sel}" data-cat-id="${escapeHtml(slice.id)}" cx="110" cy="110" r="${R}" fill="none" stroke="${slice.color}" stroke-width="${sel ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 110 110)" opacity="${state.selectedCategoryFilter && !sel ? 0.28 : 1}"/>`; off += arc; });
      svg.innerHTML = html; setCenter(state.selectedCategoryFilter);
      const toggle = id => { if (id === '__minor__') { state.expandMinorCats = !state.expandMinorCats; renderCategoryDonut(data); return; } state.selectedCategoryFilter = state.selectedCategoryFilter === id ? null : id; if (state.selectedCategoryFilter && state.ledgerTypeFilter !== 'all' && state.ledgerTypeFilter !== 'expense') state.ledgerTypeFilter = 'all'; renderAll(); };
      svg.querySelectorAll('.donut-slice').forEach(el => { el.addEventListener('mouseenter', () => setCenter(el.dataset.catId)); el.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter)); el.addEventListener('click', () => toggle(el.dataset.catId)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(el.dataset.catId); } }); });
      const rowHtml = cat => { const pct = Math.round((cat.total / total) * 100); let bh = ''; if (cat.budget > 0) { const rp = Math.round((cat.monthSpend / cat.budget) * 100), bp = Math.min(100, rp), over = cat.monthSpend > cat.budget; bh = `<div class="budget-bar"><div class="budget-bar__meta"><span class="${over ? 'text-expense' : ''}">This Month: ${fmtINR(cat.monthSpend)} / ${fmtINR(cat.budget)}</span><span class="${over ? 'text-expense' : ''}">${rp}%</span></div><div class="budget-bar__track"><div class="budget-bar__fill ${over ? 'budget-bar__fill--over' : bp >= 85 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok'}" style="width:${bp}%"></div></div></div>`; } return `<button type="button" data-cat-row="${escapeHtml(cat.id)}" class="cat-legend-row ${state.selectedCategoryFilter === cat.id ? 'is-selected' : ''}"><div class="cat-legend-row__top"><div class="cat-legend-row__left"><span class="cat-icon-box" style="background:${cat.color}20;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><div class="min-w-0"><div class="cat-legend-row__name">${escapeHtml(cat.label)}</div><div class="cat-legend-row__share">${pct}% share</div></div></div><div class="cat-legend-row__amt">${fmtINR(cat.total)}</div></div>${bh}</button>`; };
      let legHtml = majorCats.map(rowHtml).join('');
      if (minorCats.length >= 2) { const mTotal = minorCats.reduce((s, c) => s + c.total, 0); legHtml += `<button type="button" id="toggleMinorCatsBtn" class="cat-minor-toggle ${state.expandMinorCats ? 'is-active' : ''}">${state.expandMinorCats ? `Hide ${minorCats.length} smaller categories` : `Show ${minorCats.length} smaller categories (${Math.round((mTotal / total) * 100)}% • ${fmtINR(mTotal)})`}</button>`; if (state.expandMinorCats) legHtml += minorCats.map(rowHtml).join(''); }
      legend.innerHTML = legHtml;
      document.getElementById('toggleMinorCatsBtn')?.addEventListener('click', () => { state.expandMinorCats = !state.expandMinorCats; renderCategoryDonut(data); });
      legend.querySelectorAll('.cat-legend-row').forEach(b => { b.addEventListener('mouseenter', () => setCenter(b.dataset.catRow)); b.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter)); b.addEventListener('click', () => toggle(b.dataset.catRow)); });
    }

    function renderLedger(data) {
      const list = document.getElementById('ledgerList'); document.getElementById('ledgerRangeBadge').textContent = data.rangeName;
      setVisible(document.getElementById('activeCategoryChip'), Boolean(state.selectedCategoryFilter));
      if (state.selectedCategoryFilter) document.getElementById('activeCategoryChipText').textContent = CATEGORY_MAP[state.selectedCategoryFilter]?.label || state.selectedCategoryFilter;
      document.querySelectorAll('.ledger-type-btn').forEach(b => b.classList.toggle('is-active', b.dataset.ledgerType === state.ledgerTypeFilter));
      const filtered = getFilteredLedgerTxs(data); document.getElementById('ledgerCountBadge').textContent = String(filtered.length);
      if (!filtered.length) { list.innerHTML = `<div class="ledger-empty">${state.accounts.length === 0 ? 'Add your first bank, wallet, or card above to start logging.' : `No transactions found in the ${escapeHtml(data.rangeName)} window.`}</div>`; return; }
      const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)])), accColorMap = Object.fromEntries(state.accounts.map(a => [a.id, getAccountColor(a)]));
      const groups = [];
      filtered.forEach(tx => { const key = tx.date || 'unknown'; let grp = groups[groups.length - 1]; if (!grp || grp.date !== key) { grp = { date: key, txs: [], dayNet: 0, hasFlow: false }; groups.push(grp); } grp.txs.push(tx); const amt = Math.abs(Number(tx.amount) || 0); if (tx.type === 'income') { grp.dayNet += amt; grp.hasFlow = true; } else if (tx.type === 'expense') { grp.dayNet -= amt; grp.hasFlow = true; } });
      list.innerHTML = groups.map(grp => `<div class="ledger-date-group"><div class="ledger-date-header"><span>${escapeHtml(formatDateGroupHeader(grp.date))}</span>${grp.hasFlow ? `<span class="ledger-date-header__sum ${grp.dayNet > 0 ? 'text-income' : grp.dayNet < 0 ? 'text-expense' : ''}">${grp.dayNet > 0 ? '+' : ''}${fmtINR(grp.dayNet)}</span>` : ''}</div>${grp.txs.map(tx => { const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other, isT = tx.type === 'transfer', isI = tx.type === 'income', clr = isT ? '#FF9933' : cat.color, path = isT ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon, srcId = resolveAccountId(tx), meta = isT ? `<span class="acc-dot-inline" style="background:${accColorMap[srcId] || '#94A3B8'}"></span>${escapeHtml(map[srcId] || 'Account')} → <span class="acc-dot-inline" style="background:${accColorMap[tx.toAccountId] || '#94A3B8'}"></span>${escapeHtml(map[tx.toAccountId] || 'Account')}` : `${escapeHtml(cat.label)} • <span class="acc-dot-inline" style="background:${accColorMap[srcId] || '#94A3B8'}"></span>${escapeHtml(map[srcId] || 'Account')} • ${escapeHtml(tx.method || 'UPI')}`; return `<div class="ledger-row"><div class="ledger-row__left"><span class="ledger-row__icon" style="background:${clr}1c;color:${clr}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg></span><div class="min-w-0"><div class="ledger-row__title">${escapeHtml(tx.title)}</div><div class="ledger-row__meta">${meta}</div>${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}</div></div><div class="ledger-row__right"><span class="ledger-row__amount ${isT ? 'text-saffron' : isI ? 'text-income' : 'text-expense'}">${isT ? '⇄ ' : isI ? '+' : '-'}${fmtINR(tx.amount)}</span><div class="ledger-row__actions"><button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button></div></div></div>`; }).join('')}</div>`).join('');
      list.querySelectorAll('[data-edit-tx]').forEach(b => b.addEventListener('click', () => openTxModal(b.dataset.editTx)));
      list.querySelectorAll('[data-del-tx]').forEach(b => b.addEventListener('click', () => { const tx = state.transactions.find(t => t.id === b.dataset.delTx); if (!tx) return; state.pendingDeleteTxId = tx.id; document.getElementById('confirmDeleteTxText').textContent = `Delete "${tx.title}" (${fmtINR(tx.amount)}) on ${fmtShortDate(tx.date)}?`; openModal('confirmDeleteTxModal'); }));
    }

    function getFocusableElements(container) { return Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null); }
    function openModal(id) { const el = document.getElementById(id); if (!el || !el.classList.contains('is-hidden')) return; state.modalStack.push({ id, ret: document.activeElement }); setVisible(el, true); const f = getFocusableElements(el); if (f[0]) setTimeout(() => f[0].focus(), 20); }
    function closeModal(id) {
      const el = document.getElementById(id); if (!el || el.classList.contains('is-hidden')) return; setVisible(el, false);
      if (id === 'accountsModal') { state.unlockedEditAccId = null; state.unlockedCardLimitAccId = null; ['accNumber', 'accIfsc', 'accBranch'].forEach(f => { const i = document.getElementById(f); if (i) i.value = ''; }); }
      if (id === 'bankDetailsModal') { state.viewingBankAccId = null; document.getElementById('bankDetailsBody').innerHTML = ''; }
      if (id === 'confirmPasswordModal') { state.pendingPasswordCallback = null; document.getElementById('confirmPasswordInput').value = ''; setVisible(document.getElementById('confirmPasswordError'), false); }
      const i = state.modalStack.findIndex(m => m.id === id), e = i >= 0 ? state.modalStack.splice(i, 1)[0] : null;
      if (e?.ret?.focus) { try { e.ret.focus(); } catch (_) {} }
    }
    function requestPasswordConfirmation(sub, cb) { state.pendingPasswordCallback = cb; document.getElementById('confirmPasswordSubtitle').textContent = sub; setVisible(document.getElementById('confirmPasswordError'), false); document.getElementById('confirmPasswordInput').value = ''; openModal('confirmPasswordModal'); }
    async function openUnlockedBankDetailsModal(accId) {
      const acc = state.accounts.find(a => a.id === accId); if (!acc || isCreditCard(acc)) return;
      try {
        const secrets = await fetchAccountSecretsOnDemand(accId);
        if (secrets.needsLegacyMigration) await saveAccount(acc, { accountNumber: secrets.accountNumber, ifscCode: secrets.ifscCode, branch: secrets.branch });
        state.viewingBankAccId = acc.id; document.getElementById('bankDetailsModalTitle').textContent = `${acc.name} — Bank Details`;
        const rows = [{ label: 'Account Number', value: secrets.accountNumber || '', mono: true }, { label: 'IFSC Code', value: secrets.ifscCode || '', mono: true }, { label: 'Branch', value: secrets.branch || '', mono: false }];
        const body = document.getElementById('bankDetailsBody'), hasAny = rows.some(r => Boolean(r.value));
        body.innerHTML = rows.map((r, i) => `<div class="detail-row"><div class="min-w-0"><div class="detail-row__label">${escapeHtml(r.label)}</div><div class="detail-row__value ${r.value ? '' : 'is-empty'} ${r.mono ? 'is-mono' : ''}">${r.value ? escapeHtml(r.value) : 'Not added'}</div></div>${r.value ? `<button type="button" data-copy-idx="${i}" class="btn btn--surface btn--sm shrink-0">Copy</button>` : ''}</div>`).join('') + (hasAny ? `<button type="button" id="copyAllBankDetailsBtn" class="btn btn--saffron-soft btn--sm" style="width:100%;margin-top:0.25rem;">Copy All Details</button>` : '');
        body.querySelectorAll('[data-copy-idx]').forEach(b => b.addEventListener('click', () => { const r = rows[Number(b.dataset.copyIdx)]; if (r?.value) copyTextToClipboard(r.value, r.label); }));
        document.getElementById('copyAllBankDetailsBtn')?.addEventListener('click', () => copyTextToClipboard([`Account: ${acc.name}`, ...rows.filter(r => r.value).map(r => `${r.label}: ${r.value}`)].join('\n'), 'All bank details'));
        openModal('bankDetailsModal');
      } catch (err) { showToast(`Could not load details: ${err?.message || 'Permission denied.'}`, 'error'); }
    }
    function renderLogoAndColorPickers() {
      const lp = document.getElementById('accLogoPickerGrid');
      if (lp) {
        lp.innerHTML = BANK_LOGOS.map(b => { const active = state.accFormLogo === b.id, style = `background:${state.accFormColor}22;color:${state.accFormColor};border-color:${state.accFormColor}44;`; const badge = b.src ? `<span class="bank-badge" style="${style}"><img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.label)}" class="bank-badge__img"/><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(b.short)}</span></span>` : `<span class="bank-badge" style="${style}"><span class="bank-badge__fallback">${escapeHtml(b.short)}</span></span>`; return `<button type="button" data-pick-logo="${b.id}" class="logo-pick-btn ${active ? 'is-active' : ''}">${badge}<span>${escapeHtml(b.label)}</span></button>`; }).join('');
        bindBankLogoFallbacks(lp); lp.querySelectorAll('[data-pick-logo]').forEach(btn => btn.addEventListener('click', () => { state.accFormLogo = btn.dataset.pickLogo; state.accLogoManualOverride = true; if (!state.accColorManualOverride && BANK_LOGO_MAP[state.accFormLogo]?.defaultColor) state.accFormColor = BANK_LOGO_MAP[state.accFormLogo].defaultColor; renderLogoAndColorPickers(); }));
      }
      const cp = document.getElementById('accColorSwatches');
      if (cp) { cp.innerHTML = ACCOUNT_COLORS.map(hex => `<button type="button" data-pick-color="${hex}" aria-label="${hex}" class="color-swatch-btn ${state.accFormColor.toUpperCase() === hex ? 'is-active' : ''}" style="background:${hex}"></button>`).join(''); cp.querySelectorAll('[data-pick-color]').forEach(btn => btn.addEventListener('click', () => { state.accFormColor = btn.dataset.pickColor; state.accColorManualOverride = true; renderLogoAndColorPickers(); })); }
      const customInp = document.getElementById('accColorCustom'); if (customInp && /^#[0-9A-Fa-f]{6}$/.test(state.accFormColor)) customInp.value = state.accFormColor;
    }
    function syncAccountTypePanels() { const isCard = document.getElementById('accType').value === 'Credit Card'; setVisible(document.getElementById('accStandardBalPanel'), !isCard); setVisible(document.getElementById('accCreditCardPanel'), isCard); setVisible(document.getElementById('accBankVaultPanel'), !isCard); if (isCard) updateCardLimitLockUI(); }
    function updateCardLimitLockUI() { const editId = document.getElementById('accEditId')?.value || '', existing = editId ? state.accounts.find(a => a.id === editId) : null, isExistingCard = Boolean(existing && isCreditCard(existing)), unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId; setVisible(document.getElementById('accLimitLockedBox'), isExistingCard && !unlocked); setVisible(document.getElementById('accCreditLimitWrap'), unlocked); if (isExistingCard && !unlocked) document.getElementById('accLimitLockedVal').textContent = fmtINR(existing.creditLimit || 0); }
    function renderTxCategoryGrid() { const g = document.getElementById('txCategoryGrid'), allowed = CATEGORIES.filter(c => c.type === (state.txModalType === 'income' ? 'income' : 'expense')); if (!allowed.some(c => c.id === state.txModalCategory)) state.txModalCategory = allowed[0].id; g.innerHTML = allowed.map(cat => `<button type="button" data-pick-cat="${escapeHtml(cat.id)}" class="tx-cat-btn ${state.txModalCategory === cat.id ? 'is-active' : ''}"><span class="tx-cat-btn__icon" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="${cat.icon}"/></svg></span><span class="tx-cat-btn__label">${escapeHtml(cat.label)}</span></button>`).join(''); g.querySelectorAll('[data-pick-cat]').forEach(b => b.addEventListener('click', () => { state.txModalCategory = b.dataset.pickCat; renderTxCategoryGrid(); })); }
    function updateTransferHintText() { const hint = document.getElementById('transferHintBox'), toAcc = state.accounts.find(a => a.id === document.getElementById('txToAccount').value); hint.textContent = (toAcc && isCreditCard(toAcc)) ? 'Counts as a Credit Card Bill Payment — lowers your card due without double-counting spend.' : 'Self-Transfers move money between your own accounts without inflating Income or Spends.'; }
    function setTxModalType(type) { state.txModalType = type; document.querySelectorAll('.tx-type-tab').forEach(b => { b.className = 'tx-type-tab' + (b.dataset.txType === type ? ` is-active--${type}` : ''); }); const t = type === 'transfer'; document.getElementById('txAccountLabel').textContent = t ? 'From Account' : 'Account'; setVisible(document.getElementById('txToAccountWrap'), t); setVisible(document.getElementById('txMethodWrap'), !t); setVisible(document.getElementById('transferHintBox'), t); setVisible(document.getElementById('txCategorySection'), !t); t ? updateTransferHintText() : renderTxCategoryGrid(); }
    function autoSelectPaymentMethodForAccount(accId) { const acc = state.accounts.find(a => a.id === accId), m = document.getElementById('txMethod'); if (!acc || !m) return; if (isCreditCard(acc)) m.value = 'Credit Card'; else if (acc.type === 'Cash') m.value = 'Cash'; }
    function openTxModal(editId = null, prefill = null) {
      if (!state.accounts.length) { showToast('Add your first account first.', 'error'); openAccountsModal(); return; }
      document.getElementById('txForm').reset(); document.getElementById('txEditId').value = editId || '';
      const today = todayLocalYMD(), di = document.getElementById('txDate'); di.max = today;
      const opts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
      document.getElementById('txAccount').innerHTML = opts; document.getElementById('txToAccount').innerHTML = opts;
      if (editId) { const tx = state.transactions.find(t => t.id === editId); if (!tx) return; document.getElementById('txModalTitle').textContent = 'Edit Entry'; document.getElementById('txAmount').value = tx.amount; di.value = tx.date > today ? today : tx.date; document.getElementById('txTitle').value = tx.title; document.getElementById('txAccount').value = resolveAccountId(tx); if (tx.toAccountId) document.getElementById('txToAccount').value = tx.toAccountId; document.getElementById('txMethod').value = tx.method || 'UPI'; document.getElementById('txNotes').value = tx.notes || ''; state.txModalCategory = tx.category || 'other'; setTxModalType(tx.type || 'expense'); }
      else { document.getElementById('txModalTitle').textContent = prefill?.modalTitle || 'Log Entry'; di.value = today; const inh = getInheritedAccountId(); document.getElementById('txAccount').value = prefill?.accountId || inh; const fallbackTo = state.accounts.find(a => a.id !== (prefill?.accountId || inh)) || state.accounts[0]; document.getElementById('txToAccount').value = prefill?.toAccountId || fallbackTo?.id || inh; if (prefill?.title) document.getElementById('txTitle').value = prefill.title; if (prefill?.amount) document.getElementById('txAmount').value = prefill.amount; state.txModalCategory = 'dining'; setTxModalType(prefill?.type || 'expense'); if (!prefill?.type) autoSelectPaymentMethodForAccount(document.getElementById('txAccount').value); }
      openModal('txModal');
    }
    function updateAccountBalanceFormulaPreview() { const editId = document.getElementById('accEditId').value, entered = Number(document.getElementById('accBalanceInput').value) || 0, hint = document.getElementById('accBalanceFormulaHint'), net = editId ? computeAccountLiveStats(editId).net : 0; if (hint) hint.textContent = state.accBalanceMode === 'current' ? `Auto-Calc: Opening (${fmtINR(entered - net)}) = Current (${fmtINR(entered)}) − Net (${fmtINR(net)})` : (editId ? `Stored Opening = ${fmtINR(entered)} → Live Balance = ${fmtINR(entered + net)}` : `Stored Opening Balance = ${fmtINR(entered)}`); }
    function setAccBalanceMode(mode) { state.accBalanceMode = mode; document.querySelectorAll('.bal-mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.balMode === mode)); document.getElementById('accBalanceInputLabel').textContent = mode === 'current' ? 'Actual Current Balance Right Now (₹)' : 'Starting / Opening Balance (₹)'; const editId = document.getElementById('accEditId').value; if (editId) { const st = computeAccountLiveStats(editId); document.getElementById('accBalanceInput').value = mode === 'current' ? st.current : st.opening; } updateAccountBalanceFormulaPreview(); }
    function syncBankDetailsEditLockUI(acc = null, preloadedSecrets = null) { const lb = document.getElementById('accBankLockedBox'), fw = document.getElementById('accBankFieldsWrap'), ac = document.getElementById('accNumber'), ifsc = document.getElementById('accIfsc'), br = document.getElementById('accBranch'); if (!acc) { state.unlockedEditAccId = null; setVisible(lb, false); setVisible(fw, true); ac.value = ''; ifsc.value = ''; br.value = ''; return; } if (state.unlockedEditAccId === acc.id) { setVisible(lb, false); setVisible(fw, true); ac.value = preloadedSecrets?.accountNumber || ''; ifsc.value = preloadedSecrets?.ifscCode || ''; br.value = preloadedSecrets?.branch || ''; } else { ac.value = ''; ifsc.value = ''; br.value = ''; const m = getAccountMask(acc); document.getElementById('accBankLockedHint').textContent = m ? `A/C ${m} • Locked` : 'Protected bank details'; setVisible(lb, true); setVisible(fw, false); } }
    function populateAccountEditForm(acc, unlockedSecrets = null) {
      const st = computeAccountLiveStats(acc.id); document.getElementById('accEditId').value = acc.id; document.getElementById('accName').value = acc.name; document.getElementById('accType').value = acc.type || 'Savings'; document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`; document.getElementById('accSubmitBtn').textContent = 'Save Changes'; setVisible(document.getElementById('resetAccFormBtn'), true);
      state.accFormLogo = acc.bankLogo || (isCreditCard(acc) ? 'card' : 'none'); state.accFormColor = getAccountColor(acc); state.accLogoManualOverride = true; state.accColorManualOverride = true; state.unlockedCardLimitAccId = null; renderLogoAndColorPickers();
      if (isCreditCard(acc)) { const cs = computeCreditCardStats(acc); document.getElementById('accCardLast4').value = acc.cardLast4 || ''; document.getElementById('accCreditLimit').value = cs.limit || 0; document.getElementById('accCardUsed').value = cs.creditBalance > 0 ? '' : cs.used; document.getElementById('accCardUsed').placeholder = cs.creditBalance > 0 ? `Overpaid +${fmtINR(cs.creditBalance)}` : '0.00'; }
      else document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? st.current : st.opening;
      state.unlockedEditAccId = unlockedSecrets ? acc.id : null; syncAccountTypePanels(); syncBankDetailsEditLockUI(isCreditCard(acc) ? null : acc, unlockedSecrets); updateAccountBalanceFormulaPreview();
    }
    function resetAccountForm() { document.getElementById('accountForm').reset(); document.getElementById('accEditId').value = ''; document.getElementById('accFormHeading').textContent = 'Add New Account'; document.getElementById('accSubmitBtn').textContent = 'Add Account'; const u = document.getElementById('accCardUsed'); if (u) u.placeholder = '0.00'; setVisible(document.getElementById('resetAccFormBtn'), false); state.accFormLogo = 'none'; state.accFormColor = '#3B82F6'; state.accLogoManualOverride = false; state.accColorManualOverride = false; state.unlockedEditAccId = null; state.unlockedCardLimitAccId = null; renderLogoAndColorPickers(); syncAccountTypePanels(); syncBankDetailsEditLockUI(null); setAccBalanceMode('opening'); }
    function renderAccountsManagerList() {
      const list = document.getElementById('accountsManagerList'); if (!list) return;
      if (!state.accounts.length) { list.innerHTML = `<div class="empty-box"><p>No accounts added yet.</p></div>`; return; }
      list.innerHTML = state.accounts.map(acc => {
        const isCard = isCreditCard(acc), m = getAccountMask(acc);
        const sub = isCard ? (() => { const cs = computeCreditCardStats(acc); return cs.creditBalance > 0 ? `Credit: <strong class="text-income">+${fmtINR(cs.creditBalance)}</strong> • Limit ${fmtINR(cs.limit)}` : `Due: <strong class="text-expense">${fmtINR(cs.used)}</strong> • ${cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy)}</span>` : `${fmtINR(cs.available, true)} avail`} / ${fmtINR(cs.limit, true)}`; })() : (() => { const st = computeAccountLiveStats(acc.id); return `Live: <strong>${fmtINR(st.current)}</strong> • Opening: ${fmtINR(st.opening)}`; })();
        const actionBtn = isCard ? `<button type="button" data-pay-card="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Pay Bill</button>` : (hasAnySecretsFlag(acc) ? `<button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Details</button>` : '');
        return `<div class="acc-item"><div class="acc-item__left">${buildBankBadgeHtml(acc, 'bank-badge--lg')}<div class="min-w-0"><div class="acc-item__title-row"><span class="acc-item__name">${escapeHtml(acc.name)}</span><span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>${m ? `<span class="acc-item__mask">${escapeHtml(m)}</span>` : ''}</div><div class="acc-item__sub">${sub}</div></div></div><div class="acc-item__actions">${actionBtn}<button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button><button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button></div></div>`;
      }).join('');
      bindBankLogoFallbacks(list);
      list.querySelectorAll('[data-pay-card]').forEach(b => b.addEventListener('click', () => { const card = state.accounts.find(x => x.id === b.dataset.payCard); if (!card) return; const cs = computeCreditCardStats(card); closeModal('accountsModal'); openTxModal(null, { modalTitle: `Pay ${card.name} Bill`, type: 'transfer', accountId: getBankAccounts()[0]?.id || getDefaultAccountId(), toAccountId: card.id, amount: cs.used > 0 ? cs.used : '', title: `${card.name} Bill Payment` }); }));
      list.querySelectorAll('[data-view-bank]').forEach(b => b.addEventListener('click', () => { const a = state.accounts.find(x => x.id === b.dataset.viewBank); if (a) requestPasswordConfirmation(`Enter password to view details for ${a.name}.`, () => openUnlockedBankDetailsModal(a.id)); }));
      list.querySelectorAll('[data-edit-acc]').forEach(b => b.addEventListener('click', () => { const a = state.accounts.find(x => x.id === b.dataset.editAcc); if (a) populateAccountEditForm(a, null); }));
      list.querySelectorAll('[data-del-acc]').forEach(b => {
        const id = b.dataset.delAcc, a = state.accounts.find(x => x.id === id); if (!a) return;
        b.addEventListener('click', () => {
          const others = state.accounts.filter(x => x.id !== id), linked = state.transactions.filter(t => resolveAccountId(t) === id || t.toAccountId === id).length;
          if (!others.length && linked > 0) return showToast('Add another account first.', 'error');
          state.pendingDeleteAccId = id; const rw = document.getElementById('reassignSelectWrap'), sel = document.getElementById('reassignTargetSelect');
          if (others.length && linked > 0) { document.getElementById('deleteGuardText').textContent = `Reassign ${linked} linked entries from "${a.name}":`; sel.innerHTML = others.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join(''); setVisible(rw, true); }
          else { document.getElementById('deleteGuardText').textContent = `Remove "${a.name}" permanently?`; sel.innerHTML = ''; setVisible(rw, false); }
          setVisible(document.getElementById('deleteAccountGuard'), true);
        });
      });
    }
    function openAccountsModal(defaultType = null) { setVisible(document.getElementById('deleteAccountGuard'), false); state.pendingDeleteAccId = null; resetAccountForm(); if (defaultType) { document.getElementById('accType').value = defaultType; if (defaultType === 'Credit Card') { state.accFormLogo = 'card'; state.accFormColor = '#8B5CF6'; renderLogoAndColorPickers(); } syncAccountTypePanels(); } renderAccountsManagerList(); openModal('accountsModal'); }
    function openBudgetsModal() { document.getElementById('budgetsInputsList').innerHTML = CATEGORIES.filter(c => c.type === 'expense').map(cat => `<div class="budget-input-row"><div class="budget-input-row__left"><span class="cat-icon-box" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><span class="budget-input-row__name">${escapeHtml(cat.label)}</span></div><input type="number" min="0" step="100" data-budget-cat="${escapeHtml(cat.id)}" value="${state.budgets[cat.id] || ''}" placeholder="No cap" class="lc-input lc-input--compact budget-input-row__field"/></div>`).join(''); openModal('budgetsModal'); }

    function extractLocalDateFromSms(line, fallbackYMD) { const iso = line.match(/\b(\d{4})-(\d{2})-(\d{2})\b/); if (iso) return iso[0] > fallbackYMD ? fallbackYMD : iso[0]; const dmy = line.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/); if (dmy) { const day = Number(dmy[1]), mon = Number(dmy[2]); let yr = Number(dmy[3]); if (yr < 100) yr += 2000; if (mon >= 1 && mon <= 12 && day >= 1 && day <= 31) { const ymd = `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`; return ymd > fallbackYMD ? fallbackYMD : ymd; } } return fallbackYMD; }
    function guessCategoryFromText(text, isIncome) { const t = text.toLowerCase(); if (isIncome) return /salary|payroll|stipend/.test(t) ? 'salary' : /freelance|client|invoice/.test(t) ? 'freelance' : /dividend|interest|mutual/.test(t) ? 'investments' : /refund|cashback/.test(t) ? 'cashback' : 'other_income'; if (/swiggy|zomato|cafe|coffee|restaurant|pizza|burger|dinner|lunch/.test(t)) return 'dining'; if (/blinkit|zepto|bigbasket|dmart|grocery|milk|supermarket/.test(t)) return 'groceries'; if (/rent|maintenance|housing/.test(t)) return 'housing'; if (/electricity|water|wifi|jiofiber|airtel|broadband|gas|recharge/.test(t)) return 'utilities'; if (/uber|ola|rapido|metro|auto|irctc|train|bus|cab/.test(t)) return 'transport'; if (/petrol|diesel|fuel|fastag/.test(t)) return 'fuel'; if (/amazon|flipkart|myntra|ajio|nykaa|shopping/.test(t)) return 'shopping'; if (/apollo|pharmacy|doctor|hospital|clinic/.test(t)) return 'health'; if (/netflix|spotify|youtube|prime|hotstar|subscription/.test(t)) return 'subscriptions'; if (/bookmyshow|pvr|movie|game/.test(t)) return 'entertainment'; if (/indigo|air india|makemytrip|hotel|flight/.test(t)) return 'travel'; if (/emi|loan|cred/.test(t)) return 'emi'; if (/insurance|lic/.test(t)) return 'insurance'; return 'other'; }
    function runSmsImportParse() {
      const lines = document.getElementById('smsImportInput').value.split(/\n+/).map(l => l.trim()).filter(Boolean);
      if (!lines.length) return showToast('Paste at least one bank alert first.', 'error');
      const today = todayLocalYMD(), parsed = [];
      lines.forEach((line, idx) => {
        const sanitized = line.replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ').replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ').replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/gi, ' ');
        const m = line.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i) || sanitized.match(/\b([0-9,]+(?:\.[0-9]{1,2})?)\b/);
        const amount = m ? Number(m[1].replace(/,/g, '')) : 0; if (!amount || amount <= 0) return;
        const isInc = /\b(credited|received|salary|refund|cashback|deposit|cr\b|income)\b/i.test(line);
        const method = /upi|gpay|phonepe|paytm|bhim/i.test(line) ? 'UPI' : /credit card|cc\b/i.test(line) ? 'Credit Card' : /debit card|dc\b/i.test(line) ? 'Debit Card' : /neft|imps|rtgs/i.test(line) ? 'NetBanking' : /cash/i.test(line) ? 'Cash' : 'UPI';
        const title = line.replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/ig, ' ').replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/ig, ' ').replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ').replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ').replace(/\b(?:debited|credited|spent|paid|received|via|from|to|on|at|a\/c|upi|neft|imps)\b/ig, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || (isInc ? 'Detected Credit' : 'Detected Spend');
        parsed.push({ uid: `s_${idx}_${Date.now()}`, selected: true, date: extractLocalDateFromSms(line, today), title, type: isInc ? 'income' : 'expense', amount, category: guessCategoryFromText(line, isInc), method });
      });
      if (!parsed.length) return showToast('No valid amounts detected.', 'error');
      state.stagedSmsEntries = parsed; const w = document.getElementById('stagedSmsWrap'), l = document.getElementById('stagedSmsList'); setVisible(w, true);
      l.innerHTML = parsed.map((it, i) => `<label class="sms-staged-row"><div class="sms-staged-row__left"><input type="checkbox" data-stage-idx="${i}" checked class="accent-saffron"/><div class="min-w-0"><div class="sms-staged-row__title">${escapeHtml(it.title)}</div><div class="sms-staged-row__meta">${escapeHtml(CATEGORY_MAP[it.category]?.label || it.category)} &bull; ${escapeHtml(it.method)} &bull; ${escapeHtml(it.date)}</div></div></div><span class="sms-staged-row__amt ${it.type === 'income' ? 'text-income' : 'text-expense'}">${it.type === 'income' ? '+' : '-'}${fmtINR(it.amount)}</span></label>`).join('');
      l.querySelectorAll('[data-stage-idx]').forEach(cb => cb.addEventListener('change', () => { state.stagedSmsEntries[Number(cb.dataset.stageIdx)].selected = cb.checked; }));
    }
    function exportScopedCsv() {
      if (!state.computed) return; const rowsData = getFilteredLedgerTxs(state.computed); if (!rowsData.length) return showToast('No transactions to export.', 'error');
      const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)])), cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
      const csv = [['Date', 'Title', 'Type', 'Amount_INR', 'Category', 'Account', 'To_Account', 'Method', 'Notes'].join(','), ...rowsData.map(t => [t.date, t.title, t.type, t.amount, t.type === 'transfer' ? 'Self-Transfer' : (CATEGORY_MAP[t.category]?.label || t.category), map[resolveAccountId(t)] || '', t.type === 'transfer' ? (map[t.toAccountId] || '') : '', t.method || '', t.notes || ''].map(cell).join(','))].join('\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' })), a = document.createElement('a'); a.href = url; a.download = `ledgercloud_${state.ledgerId || 'export'}_${todayLocalYMD()}.csv`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'}.`);
    }

    function bindHorizontalScrubber(containerId, getMeta, applyFrame, animateTo, getCurIdx, cancelAnim) {
      const el = document.getElementById(containerId); if (!el) return;
      let pointerId = null, startX = 0, startY = 0, startTx = 0, moved = false, lastX = 0, lastT = 0, velX = 0;
      el.addEventListener('pointerdown', e => { const m = getMeta(); if (!m) return; if (e.pointerType === 'mouse' && e.button !== 0) return; cancelAnim(); pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; startTx = m.currentTx; lastX = e.clientX; lastT = performance.now(); velX = 0; moved = false; if (e.pointerType === 'mouse') { el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {} } });
      el.addEventListener('pointermove', e => { if (pointerId !== e.pointerId) return; const m = getMeta(); if (!m) return; const dx = e.clientX - startX, dy = e.clientY - startY; if (!moved) { if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return; if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.2) { pointerId = null; return; } moved = true; el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {} } const now = performance.now(), scale = m.W / Math.max(1, el.getBoundingClientRect().width); velX = ((e.clientX - lastX) * scale) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now; let rawTx = startTx + dx * scale; if (rawTx > m.maxTx) rawTx = m.maxTx + (rawTx - m.maxTx) * 0.25; else if (rawTx < m.minTx) rawTx = m.minTx + (rawTx - m.minTx) * 0.25; applyFrame(rawTx, false); });
      const end = e => { if (pointerId !== e.pointerId) return; const wasDrag = moved; pointerId = null; moved = false; el.classList.remove('is-dragging'); try { el.releasePointerCapture(e.pointerId); } catch (_) {} const m = getMeta(); if (!m) return; const len = (m.pts || m.buckets).length; if (!wasDrag) { const rect = el.getBoundingClientRect(), tapX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W; animateTo(Math.round((tapX - m.currentTx) / m.spacing), 240); return; } const proj = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + velX * 95)); animateTo(Math.max(0, Math.min(len - 1, Math.round((m.centerX - proj) / m.spacing))), 240); };
      el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
      el.addEventListener('keydown', e => { const m = getMeta(); if (!m) return; const len = (m.pts || m.buckets).length, cur = getCurIdx() ?? (len - 1); if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); animateTo(cur - 1, 200); } else if (e.key === 'ArrowRight' && cur < len - 1) { e.preventDefault(); animateTo(cur + 1, 200); } });
      let wt = null;
      el.addEventListener('wheel', e => { const m = getMeta(); if (!m || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); cancelAnim(); applyFrame(Math.max(m.minTx, Math.min(m.maxTx, m.currentTx - e.deltaX * 0.7)), false); clearTimeout(wt); wt = setTimeout(() => animateTo(Math.round((m.centerX - m.currentTx) / m.spacing), 200), 110); }, { passive: false });
    }

    function wireEvents() {
      document.getElementById('authLedgerId')?.addEventListener('input', e => { const r = e.target.value.trim().toLowerCase().replace(/@ledger\.com$/, ''); document.getElementById('authEmailPreview').textContent = r ? `Will sign in as ${r}@${LEDGER_EMAIL_DOMAIN}` : 'e.g. aarav → aarav@ledger.com'; });
      document.getElementById('togglePasswordBtn')?.addEventListener('click', e => { const i = document.getElementById('authPassword'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; e.currentTarget.setAttribute('aria-pressed', String(show)); });
      document.getElementById('authForm')?.addEventListener('submit', handleAuthSubmit);
      document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
      document.getElementById('signOutBtnMobile')?.addEventListener('click', handleSignOut);
      document.getElementById('emptyStartAccBtn')?.addEventListener('click', () => openAccountsModal());
      document.getElementById('chartAccountSelect')?.addEventListener('change', e => { state.selectedAccountId = e.target.value; state.hoveredAccountLineId = null; state.pinnedAccountLineId = null; state.lastScrubIdx = -1; state.pinnedScrubIdx = null; renderAll(); });
      document.getElementById('cardChartScopeSelect')?.addEventListener('change', e => { state.selectedCardId = e.target.value; state.hoveredCardLineId = null; state.pinnedCardLineId = null; state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; renderAll(); });
      document.querySelectorAll('.granularity-btn').forEach(b => b.addEventListener('click', () => { state.granularity = b.dataset.granularity; state.lastScrubIdx = -1; state.pinnedScrubIdx = null; state.lastInOutScrubIdx = -1; state.pinnedInOutIdx = null; state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null; renderAll(); }));
      document.querySelectorAll('.cc-scale-btn').forEach(b => b.addEventListener('click', () => { state.cardChartScale = b.dataset.ccScale; syncMasterScopeControls(); if (state.computed) renderCreditCardsChart(state.computed); }));
      document.getElementById('cardChartAddBtn')?.addEventListener('click', () => openAccountsModal('Credit Card'));
      document.getElementById('cardChartPayBillBtn')?.addEventListener('click', () => { const card = state.accounts.find(a => a.id === state.selectedCardId && isCreditCard(a)); if (!card) return; const cs = computeCreditCardStats(card); openTxModal(null, { modalTitle: `Pay ${card.name} Bill`, type: 'transfer', accountId: getBankAccounts()[0]?.id || getDefaultAccountId(), toAccountId: card.id, amount: cs.used > 0 ? cs.used : '', title: `${card.name} Bill Payment` }); });

      bindHorizontalScrubber('balanceChartContainer', () => document.getElementById('balanceChartContainer')?._chartMeta, (tx, f) => applyChartSlideFrame(tx, f, true), animateChartToIndex, () => state.pinnedScrubIdx, () => { if (state.snapAnimId) cancelAnimationFrame(state.snapAnimId); });
      bindHorizontalScrubber('inOutChartContainer', () => document.getElementById('inOutChartContainer')?._ioMeta, applyInOutSlideFrame, animateInOutToIndex, () => state.pinnedInOutIdx, () => { if (state.inOutSnapAnimId) cancelAnimationFrame(state.inOutSnapAnimId); });
      bindHorizontalScrubber('cardChartContainer', () => document.getElementById('cardChartContainer')?._cardMeta, applyCardSlideFrame, animateCardToIndex, () => state.pinnedCardScrubIdx, () => { if (state.cardSnapAnimId) cancelAnimationFrame(state.cardSnapAnimId); });

      if (typeof ResizeObserver !== 'undefined') {
        let raf; const ro = new ResizeObserver(() => { if (!state.computed) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { renderBalanceTrendChart(state.computed); renderInOutBarChart(state.computed); renderCreditCardsChart(state.computed); }); });
        ['balanceChartContainer', 'inOutChartContainer', 'cardChartContainer'].forEach(id => { const el = document.getElementById(id); if (el) ro.observe(el); });
      }

      const toggleSms = forceOpen => { const d = document.getElementById('smsImportDrawer'); if (!d) return; const o = typeof forceOpen === 'boolean' ? forceOpen : !d.classList.contains('open'); d.classList.toggle('open', o); d.setAttribute('aria-hidden', String(!o)); document.getElementById('toggleSmsImportBtn')?.setAttribute('aria-expanded', String(o)); if (o) syncMasterScopeControls(); };
      document.getElementById('toggleSmsImportBtn')?.addEventListener('click', () => toggleSms());
      document.getElementById('closeSmsImportBtn')?.addEventListener('click', () => toggleSms(false));
      document.getElementById('runSmsImportBtn')?.addEventListener('click', runSmsImportParse);
      document.getElementById('discardStagedBtn')?.addEventListener('click', () => { state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false); });
      document.getElementById('commitStagedBtn')?.addEventListener('click', async () => { if (!state.accounts.length) return openAccountsModal(); const picked = state.stagedSmsEntries.filter(i => i.selected && i.amount > 0); if (!picked.length) return showToast('Select at least one entry.', 'error'); const targetAcc = document.getElementById('smsImportAccountSelect').value || getInheritedAccountId(), btn = document.getElementById('commitStagedBtn'); btn.disabled = true; btn.textContent = 'Importing…'; try { await saveTransactionsBatch(picked.map((it, i) => ({ ...it, id: `tx_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`, accountId: targetAcc, notes: 'Imported via SMS' }))); state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false); document.getElementById('smsImportInput').value = ''; toggleSms(false); showToast(`Imported ${picked.length} entr${picked.length === 1 ? 'y' : 'ies'}.`); } catch (err) { showToast(`Import failed: ${err?.message || 'Try again.'}`, 'error'); } finally { btn.disabled = false; btn.textContent = 'Import Selected'; } });

      document.getElementById('openAddTxBtn')?.addEventListener('click', () => openTxModal());
      document.getElementById('openAccountsModalBtn')?.addEventListener('click', () => openAccountsModal());
      document.getElementById('openBudgetsModalBtn')?.addEventListener('click', openBudgetsModal);
      document.getElementById('exportCsvBtn')?.addEventListener('click', exportScopedCsv);
      const clr = () => { state.selectedCategoryFilter = null; renderAll(); };
      document.getElementById('clearCategoryFilterBtn')?.addEventListener('click', clr);
      document.getElementById('donutClearFilterBtn')?.addEventListener('click', clr);
      document.querySelectorAll('.ledger-type-btn').forEach(b => b.addEventListener('click', () => { state.ledgerTypeFilter = b.dataset.ledgerType; renderAll(); }));
      document.getElementById('ledgerSearchInput')?.addEventListener('input', e => { state.ledgerSearch = e.target.value; if (state.computed) renderLedger(state.computed); });

      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
      ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(id => document.getElementById(id)?.addEventListener('click', e => { if (e.target.id === id) closeModal(id); }));
      document.addEventListener('keydown', e => { if (!state.modalStack.length) return; const top = state.modalStack[state.modalStack.length - 1]; if (e.key === 'Escape') { closeModal(top.id); return; } if (e.key === 'Tab') { const f = getFocusableElements(document.getElementById(top.id) || document.body); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } });

      document.getElementById('confirmPasswordForm')?.addEventListener('submit', async e => {
        e.preventDefault(); const pwd = document.getElementById('confirmPasswordInput').value, err = document.getElementById('confirmPasswordError'), btn = document.getElementById('confirmPasswordSubmitBtn');
        if (!pwd) { err.textContent = 'Enter your password.'; setVisible(err, true); return; }
        if (!state.user?.email) { err.textContent = 'Session expired.'; setVisible(err, true); return; }
        btn.disabled = true; btn.textContent = 'Verifying…';
        try { await reauthenticateWithCredential(state.user, EmailAuthProvider.credential(state.user.email, pwd)); await state.user.getIdToken(true); state.lastReauthMs = Date.now(); const cb = state.pendingPasswordCallback; closeModal('confirmPasswordModal'); if (cb) await cb(); }
        catch (_) { err.textContent = 'Incorrect password.'; setVisible(err, true); }
        finally { btn.disabled = false; btn.textContent = 'Verify'; }
      });

      document.getElementById('bankDetailsEditBtn')?.addEventListener('click', async () => { const a = state.accounts.find(x => x.id === state.viewingBankAccId); closeModal('bankDetailsModal'); if (a) { const secrets = await fetchAccountSecretsOnDemand(a.id).catch(() => ({})); populateAccountEditForm(a, secrets); } });
      document.getElementById('unlockEditBankDetailsBtn')?.addEventListener('click', () => { const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value); if (!a) return; requestPasswordConfirmation(`Enter password to edit details for ${a.name}.`, async () => { try { const secrets = await fetchAccountSecretsOnDemand(a.id); state.unlockedEditAccId = a.id; syncBankDetailsEditLockUI(a, secrets); } catch (err) { showToast(`Could not unlock: ${err?.message || 'Denied.'}`, 'error'); } }); });
      document.getElementById('unlockCardLimitBtn')?.addEventListener('click', () => { const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value); if (!a) return; requestPasswordConfirmation(`Enter password to edit Max Limit for ${a.name}.`, () => { state.unlockedCardLimitAccId = a.id; updateCardLimitLockUI(); document.getElementById('accCreditLimit')?.focus(); }); });

      document.querySelectorAll('.tx-type-tab').forEach(b => b.addEventListener('click', () => setTxModalType(b.dataset.txType)));
      document.getElementById('txAccount')?.addEventListener('change', e => { if (state.txModalType !== 'transfer') autoSelectPaymentMethodForAccount(e.target.value); });
      document.getElementById('txToAccount')?.addEventListener('change', () => { if (state.txModalType === 'transfer') updateTransferHintText(); });
      document.getElementById('accIfsc')?.addEventListener('input', e => { const m = IFSC_PREFIX_MAP[e.target.value.trim().toUpperCase().slice(0, 4)]; if (!m) return; let changed = false; if (!state.accLogoManualOverride) { state.accFormLogo = m.id; changed = true; } if (!state.accColorManualOverride) { state.accFormColor = m.defaultColor; changed = true; } if (changed) renderLogoAndColorPickers(); });
      document.getElementById('accColorCustom')?.addEventListener('input', e => { state.accFormColor = e.target.value; state.accColorManualOverride = true; renderLogoAndColorPickers(); });

      document.getElementById('txForm')?.addEventListener('submit', async e => {
        e.preventDefault(); const amount = Number(document.getElementById('txAmount').value), date = document.getElementById('txDate').value, title = document.getElementById('txTitle').value.trim(), accountId = document.getElementById('txAccount').value, toAccountId = document.getElementById('txToAccount').value;
        if (!amount || amount <= 0 || !date || !title) return showToast('Fill amount, date, and description.', 'error');
        if (date > todayLocalYMD()) return showToast('Date cannot be in the future.', 'error');
        if (state.txModalType === 'transfer' && (state.accounts.length < 2 || accountId === toAccountId)) return showToast('Choose two different accounts.', 'error');
        const editId = document.getElementById('txEditId').value, btn = document.getElementById('txSubmitBtn'); btn.disabled = true; btn.textContent = 'Saving…';
        try { await saveTransaction({ id: editId || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, date, title, type: state.txModalType, amount, category: state.txModalCategory, accountId, toAccountId: state.txModalType === 'transfer' ? toAccountId : null, method: document.getElementById('txMethod').value, notes: document.getElementById('txNotes').value.trim() }); closeModal('txModal'); showToast(editId ? 'Entry updated.' : 'Entry logged.'); }
        catch (err) { showToast(`Save failed: ${err?.message || 'Try again.'}`, 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Save Entry'; }
      });

      document.getElementById('confirmDeleteTxBtn')?.addEventListener('click', async () => { if (!state.pendingDeleteTxId) return; const btn = document.getElementById('confirmDeleteTxBtn'); btn.disabled = true; try { await deleteTransaction(state.pendingDeleteTxId); state.pendingDeleteTxId = null; closeModal('confirmDeleteTxModal'); showToast('Transaction deleted.'); } catch (err) { showToast(`Delete failed: ${err?.message || 'Try again.'}`, 'error'); } finally { btn.disabled = false; } });

      document.getElementById('accType')?.addEventListener('change', () => { const t = document.getElementById('accType').value; if (!state.accLogoManualOverride) { state.accFormLogo = t === 'Credit Card' ? 'card' : t === 'Cash' ? 'cash' : 'none'; if (!state.accColorManualOverride) state.accFormColor = BANK_LOGO_MAP[state.accFormLogo]?.defaultColor || '#3B82F6'; renderLogoAndColorPickers(); } syncAccountTypePanels(); });
      document.querySelectorAll('.bal-mode-btn').forEach(b => b.addEventListener('click', () => setAccBalanceMode(b.dataset.balMode)));
      document.getElementById('accBalanceInput')?.addEventListener('input', updateAccountBalanceFormulaPreview);
      document.getElementById('resetAccFormBtn')?.addEventListener('click', resetAccountForm);

      document.getElementById('accountForm')?.addEventListener('submit', async e => {
        e.preventDefault(); const name = document.getElementById('accName').value.trim(), type = document.getElementById('accType').value; if (!name) return showToast('Enter a name.', 'error');
        const editId = document.getElementById('accEditId').value, existing = editId ? state.accounts.find(a => a.id === editId) : null, st = editId ? computeAccountLiveStats(editId) : { net: 0 }, isCard = type === 'Credit Card';
        let openingBalance = 0, creditLimit = 0, cardLast4 = '', secretInput = null;
        if (isCard) {
          cardLast4 = document.getElementById('accCardLast4').value.replace(/\D/g, '').slice(-4);
          const rawUsed = document.getElementById('accCardUsed').value.trim(), canSaveLimit = !existing || !isCreditCard(existing) || state.unlockedCardLimitAccId === editId;
          creditLimit = canSaveLimit ? Math.max(0, Number(document.getElementById('accCreditLimit').value) || 0) : (Number(existing.creditLimit) || 0);
          openingBalance = (rawUsed === '' && existing) ? (Number(existing.openingBalance) || 0) : (-Math.max(0, Number(rawUsed) || 0) - st.net);
        } else {
          const rawBal = document.getElementById('accBalanceInput').value.trim(), entered = Number(rawBal); if (rawBal === '' || isNaN(entered)) return showToast('Enter a valid balance.', 'error');
          openingBalance = state.accBalanceMode === 'current' ? entered - st.net : entered;
          if (!editId || state.unlockedEditAccId === editId) {
            const ifscVal = document.getElementById('accIfsc').value.trim().toUpperCase();
            if (ifscVal && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscVal)) return showToast('Enter a valid 11-character IFSC code.', 'error');
            secretInput = { accountNumber: document.getElementById('accNumber').value.trim(), ifscCode: ifscVal, branch: document.getElementById('accBranch').value.trim() };
          }
        }
        const changingExistingLimit = Boolean(isCard && existing && isCreditCard(existing) && Math.abs(creditLimit - Math.max(0, Number(existing.creditLimit) || 0)) > 0.001);
        const runSave = async () => { const btn = document.getElementById('accSubmitBtn'); btn.disabled = true; btn.textContent = 'Saving…'; try { await saveAccount({ id: editId || `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, name, type, openingBalance, createdAt: existing?.createdAt || Date.now(), color: state.accFormColor, bankLogo: state.accFormLogo, creditLimit, cardLast4 }, secretInput); resetAccountForm(); renderAccountsManagerList(); showToast(editId ? 'Account updated.' : `Added "${name}".`); } catch (err) { if (err?.code === 'permission-denied' && changingExistingLimit) { requestPasswordConfirmation('Confirm password to update Max Limit.', runSave); return; } showToast(`Save failed: ${err?.message || 'Try again.'}`, 'error'); } finally { btn.disabled = false; btn.textContent = document.getElementById('accEditId').value ? 'Save Changes' : 'Add Account'; } };
        if (changingExistingLimit && !isClientReauthFresh()) { requestPasswordConfirmation('Confirm password to update Max Limit.', runSave); return; }
        await runSave();
      });

      document.getElementById('cancelDeleteAccBtn')?.addEventListener('click', () => { state.pendingDeleteAccId = null; setVisible(document.getElementById('deleteAccountGuard'), false); });
      document.getElementById('confirmDeleteAccBtn')?.addEventListener('click', async () => { const id = state.pendingDeleteAccId, target = document.getElementById('reassignTargetSelect').value || null; if (!id) return; const btn = document.getElementById('confirmDeleteAccBtn'); btn.disabled = true; btn.textContent = 'Removing…'; try { await deleteAccountWithReassign(id, target); if (document.getElementById('accEditId').value === id) resetAccountForm(); state.pendingDeleteAccId = null; setVisible(document.getElementById('deleteAccountGuard'), false); renderAccountsManagerList(); showToast('Account removed.'); } catch (err) { showToast(`Remove failed: ${err?.message || 'Try again.'}`, 'error'); } finally { btn.disabled = false; btn.textContent = 'Confirm Delete'; } });
      document.getElementById('budgetsForm')?.addEventListener('submit', async e => { e.preventDefault(); const next = {}; document.querySelectorAll('[data-budget-cat]').forEach(i => { const v = Number(i.value); if (v > 0) next[i.dataset.budgetCat] = v; }); try { await saveBudgetsMap(next); closeModal('budgetsModal'); showToast('Monthly budget caps saved.'); } catch (err) { showToast(`Budget save failed: ${err?.message || 'Try again.'}`, 'error'); } });
    }

    function bootApp() { initFirebaseApp(); try { wireEvents(); } catch (err) { console.error('LedgerCloud wireEvents error:', err); } }
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', bootApp) : bootApp();
  </script>
</body>
</html>
