/* ============================================================================
   LedgerCloud — Complete Firebase Auth/Firestore Application Module
   Includes:
     - 60fps Center-Locked Swipe-to-Scrub Balance Trend Chart (rAF Snap + Spline Y)
     - Mechanical Rolling Digit Dial for Hero Rupee Balance (#scrubValue)
     - 22-Hue Category Spends Donut + Monthly Budget Caps
     - Indian Bank SMS Importer + Formula-Safe CSV Export
     - Password-Gated Bank Details Viewer (Per-field Copy + Copy All)
   ============================================================================ */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

/* ============================================================================
   1. FIREBASE CONFIG & CONSTANTS
   ============================================================================ */
const MANUAL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
  authDomain: "loyalty-4ddb6.firebaseapp.com",
  projectId: "loyalty-4ddb6",
  appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
};

const LEDGER_APP_ID = "ledgercloud-app";
const LEDGER_EMAIL_DOMAIN = "ledger.com";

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

/* ============================================================================
   2. HELPERS (Dates, INR Formatting, Masking, Clipboard, Toasts, Hero Dial)
   ============================================================================ */
function setVisible(el, visible) {
  if (!el) return;
  el.classList.toggle('is-hidden', !visible);
  if (visible) el.removeAttribute('hidden');
  else el.setAttribute('hidden', '');
}

function parseLocalYMD(ymd) {
  if (!ymd || typeof ymd !== 'string') return new Date();
  const parts = ymd.split('-').map(Number);
  return (parts.length === 3 && !parts.some(isNaN))
    ? new Date(parts[0], parts[1] - 1, parts[2])
    : new Date();
}

function toLocalYMD(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function todayLocalYMD() {
  return toLocalYMD(new Date());
}

function fmtINR(amount, compact = false) {
  const num = Number(amount) || 0;
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  if (compact) {
    if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
    if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
    if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}k`;
  }
  return `${sign}₹${abs.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

function fmtAvgBadgeINR(amount) {
  const num = Number(amount) || 0;
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2).replace(/\.?0+$/, '')}CR`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2).replace(/\.?0+$/, '')}L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(2).replace(/\.?0+$/, '')}K`;
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

function fmtShortDate(ymd) {
  return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Formats an account number strictly as xxx1234 (or xxxx if <= 4 chars)
function maskAccountNumber(raw) {
  const clean = String(raw ?? '').replace(/[\s-]+/g, '').trim();
  if (!clean) return '';
  return clean.length <= 4 ? 'xxxx' : `xxx${clean.slice(-4)}`;
}

function isCreditCard(acc) {
  return acc?.type === 'Credit Card';
}

// Detects legacy inline secrets stored directly on older account documents
function hasLegacyInlineSecrets(acc) {
  return Boolean(acc && (acc.accountNumber || acc.ifscCode || acc.branch));
}

// Detects whether an account has bank details either in the vault or legacy doc
function hasAnyBankDetails(acc) {
  return Boolean(acc && (acc.hasSecrets || hasLegacyInlineSecrets(acc)));
}

function getCardMaskText(acc) {
  if (!acc) return '';
  if (isCreditCard(acc) && acc.cardLast4 && /^[0-9]{4}$/.test(String(acc.cardLast4))) {
    return `•••• ${acc.cardLast4}`;
  }
  if (acc.maskedAccountNumber) return String(acc.maskedAccountNumber);
  return maskAccountNumber(acc.accountNumber);
}

function getAccountLogoKey(acc) {
  if (acc?.bankLogo && BANK_LOGO_MAP[acc.bankLogo]) return acc.bankLogo;
  const ifscPrefix = String(acc?.ifscCode || '').trim().toUpperCase().slice(0, 4);
  if (IFSC_BANK_MAP[ifscPrefix]) return IFSC_BANK_MAP[ifscPrefix].logo;
  if (isCreditCard(acc)) return 'card';
  if (acc?.type === 'Cash') return 'cash';
  return 'none';
}

function getAccountColor(acc, idx = 0) {
  if (acc?.color && /^#[0-9A-Fa-f]{6}$/.test(acc.color)) return acc.color;
  const logoKey = getAccountLogoKey(acc);
  if (logoKey !== 'none' && BANK_LOGO_MAP[logoKey]) return BANK_LOGO_MAP[logoKey].defaultColor;
  return DEFAULT_SERIES_COLORS[idx % DEFAULT_SERIES_COLORS.length];
}

function computeCreditCardStats(acc, liveStats) {
  const limit = Math.max(0, Number(acc?.creditLimit) || 0);
  const current = Number(liveStats?.current) || 0;
  const used = Math.max(0, -current);
  const overpaid = current > 0 ? current : 0;
  const available = Math.max(0, limit + current);
  const rawPct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const utilPct = Math.min(100, rawPct);
  return { limit, used, overpaid, available, rawPct, utilPct };
}

function buildInlineLogoFallback(logoKey, color) {
  if (logoKey === 'cash') {
    return `<svg class="icon icon--xs" style="color:${escapeHtml(color)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>`;
  }
  if (logoKey === 'card') {
    return `<svg class="icon icon--xs" style="color:${escapeHtml(color)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`;
  }
  if (logoKey === 'none' || !BANK_LOGO_MAP[logoKey]) {
    return `<svg class="icon icon--xs" style="color:${escapeHtml(color)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M3 21h18M4 10h16M5 6l7-3 7 3M6 10v7M10 10v7M14 10v7M18 10v7"/></svg>`;
  }
  const abbr = BANK_LOGO_MAP[logoKey].abbr;
  return `<span style="color:${escapeHtml(color)}">${escapeHtml(abbr)}</span>`;
}

// Renders local ./assets/banks/*.svg with automatic CSP-safe inline SVG/monogram fallback
function renderBankBadgeHtml(logoKey, color, sizeMod = '') {
  const safeKey = BANK_LOGO_MAP[logoKey] ? logoKey : 'none';
  const meta = BANK_LOGO_MAP[safeKey];
  const safeColor = /^#[0-9A-Fa-f]{6}$/.test(String(color || '')) ? color : meta.defaultColor;
  const cls = `bank-badge${sizeMod ? ` bank-badge--${sizeMod}` : ''}`;
  const fallbackMarkup = buildInlineLogoFallback(safeKey, safeColor);

  if (!meta.src) {
    return `<span class="${cls}" style="background:${safeColor}1e;border-color:${safeColor}44;"><span class="bank-badge__fallback">${fallbackMarkup}</span></span>`;
  }

  return `<span class="${cls}" style="background:${safeColor}1e;border-color:${safeColor}44;"><img class="bank-badge__img" src="${escapeHtml(meta.src)}" alt="" data-bank-logo-img="1" /><span class="bank-badge__fallback is-hidden" hidden>${fallbackMarkup}</span></span>`;
}

// Attach CSP-safe JS error listeners (no inline onerror attributes)
function bindBankLogoFallbacks(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('img[data-bank-logo-img]').forEach(img => {
    const triggerFallback = () => {
      img.classList.add('is-hidden');
      img.setAttribute('hidden', '');
      const fb = img.nextElementSibling;
      if (fb) setVisible(fb, true);
    };
    if (img.dataset.fbBound) return;
    img.dataset.fbBound = '1';
    img.addEventListener('error', triggerFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) triggerFallback();
  });
}

function formatAccountDisplayName(acc) {
  if (!acc) return 'Account';
  const mask = getCardMaskText(acc);
  return mask ? `${acc.name} (${mask})` : acc.name;
}

// Modern clipboard API with safe mobile/iframe fallback
async function copyTextToClipboard(text, label = 'Copied') {
  const value = String(text ?? '');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied.`);
      return;
    }
  } catch (_) {}

  const ta = document.createElement('textarea');
  ta.value = value;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px;';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, value.length);
  try {
    const ok = document.execCommand('copy');
    if (ok) showToast(`${label} copied.`);
    else showToast('Could not copy to clipboard.', 'error');
  } catch (_) {
    showToast('Could not copy to clipboard.', 'error');
  } finally {
    ta.remove();
  }
}

function showToast(message, variant = 'success') {
  const c = document.getElementById('toastContainer');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `toast ${variant === 'error' ? 'toast--error' : 'toast--success'}`;
  el.textContent = message;
  c.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(() => el.remove(), 220);
  }, 3200);
}

/* ---------- MECHANICAL ROLLING DIGIT DIAL FOR HERO BALANCE ---------- */
let lastDialText = '';
function setHeroDialValue(formattedText, animate = true) {
  const container = document.getElementById('scrubValue');
  if (!container) return;
  if (formattedText === lastDialText && container.querySelector('.dial-visual')) return;

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const shouldAnimate = animate && !reducedMotion;

  container.setAttribute('aria-label', formattedText);

  const prevDigits = lastDialText.replace(/\D/g, '');
  const nextDigits = formattedText.replace(/\D/g, '');
  lastDialText = formattedText;

  // Reuse existing dial columns when the character template matches
  const existingVisual = container.querySelector('.dial-visual');
  const existingTemplate = existingVisual?.dataset.template || '';
  const nextTemplate = formattedText.replace(/\d/g, '#');

  if (existingVisual && existingTemplate === nextTemplate) {
    const strips = existingVisual.querySelectorAll('.dial-strip');
    let dIdx = 0;
    for (let i = 0; i < formattedText.length; i++) {
      const ch = formattedText[i];
      if (ch >= '0' && ch <= '9') {
        const strip = strips[dIdx++];
        if (strip) {
          strip.classList.toggle('is-instant', !shouldAnimate);
          strip.style.transform = `translate3d(0, ${-Number(ch) * 1.1}em, 0)`;
        }
      }
    }
    return;
  }

  // Build fresh dial columns (always built so the very first swipe rolls seamlessly)
  const visual = document.createElement('span');
  visual.className = 'dial-visual';
  visual.setAttribute('aria-hidden', 'true');
  visual.dataset.template = nextTemplate;

  const digitStripsToAnimate = [];
  let digitCounter = 0;
  const totalNextDigits = nextDigits.length;

  for (let i = 0; i < formattedText.length; i++) {
    const ch = formattedText[i];
    if (ch >= '0' && ch <= '9') {
      const targetDigit = Number(ch);
      const posFromRight = totalNextDigits - 1 - digitCounter;
      const prevIdx = prevDigits.length - 1 - posFromRight;
      const startDigit = shouldAnimate ? ((prevIdx >= 0) ? Number(prevDigits[prevIdx]) : 0) : targetDigit;
      digitCounter++;

      const col = document.createElement('span');
      col.className = 'dial-col';

      const strip = document.createElement('span');
      strip.className = 'dial-strip is-instant';
      strip.style.transform = `translate3d(0, ${-startDigit * 1.1}em, 0)`;

      for (let d = 0; d <= 9; d++) {
        const cell = document.createElement('span');
        cell.className = 'dial-cell';
        cell.textContent = String(d);
        strip.appendChild(cell);
      }

      col.appendChild(strip);
      visual.appendChild(col);
      if (shouldAnimate) digitStripsToAnimate.push({ strip, targetDigit });
    } else {
      const sym = document.createElement('span');
      sym.className = 'dial-static';
      sym.textContent = ch;
      visual.appendChild(sym);
    }
  }

  container.innerHTML = '';
  container.appendChild(visual);

  if (shouldAnimate && digitStripsToAnimate.length) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        digitStripsToAnimate.forEach(({ strip, targetDigit }) => {
          strip.classList.remove('is-instant');
          strip.style.transform = `translate3d(0, ${-targetDigit * 1.1}em, 0)`;
        });
      });
    });
  }
}

/* ============================================================================
   3. APPLICATION STATE
   ---------------------------------------------------------------------------- */
const state = {
  firebaseReady: false,
  db: null,
  auth: null,
  user: null,
  ledgerId: '',
  lastReauthMs: 0,
  unsubscribers: [],
  authUnsub: null,
  accountsLoaded: false,
  appId: LEDGER_APP_ID,

  accounts: [],
  transactions: [],
  budgets: {},

  selectedAccountId: 'all',
  granularity: 'month',
  selectedCategoryFilter: null,
  ledgerTypeFilter: 'all',
  ledgerSearch: '',

  txModalType: 'expense',
  txModalCategory: 'dining',
  accBalanceMode: 'opening',
  accSelectedColor: '#3B82F6',
  accSelectedLogo: 'none',
  accColorTouched: false,
  accLogoTouched: false,
  pendingDeleteAccId: null,
  pendingDeleteTxId: null,
  unlockedEditAccId: null,
  viewingBankAccId: null,
  pendingPasswordCallback: null,
  stagedSmsEntries: [],

  computed: null,
  lastScrubIdx: -1,
  pinnedScrubIdx: null,
  snapAnimId: null,
  modalStack: [],
};

/* ============================================================================
   4. FIREBASE INITIALIZATION & AUTH
   ============================================================================ */
function setSyncStatus(mode, text) {
  const dot = document.getElementById('syncDot');
  const label = document.getElementById('syncText');
  if (label) label.textContent = text;
  if (dot) {
    dot.className = 'sync-dot ' + (
      mode === 'cloud' ? 'sync-dot--cloud' :
      mode === 'error' ? 'sync-dot--error' : 'sync-pulse'
    );
  }
}

function setAuthConnectionStatus(ready, text) {
  const dot = document.getElementById('authConnDot');
  const status = document.getElementById('authConnStatus');
  if (status) status.textContent = text;
  if (dot) dot.style.background = ready ? '#10B981' : '#F43F5E';
}

function showAuthError(msg) {
  const box = document.getElementById('authErrorBox');
  if (!box) return;
  box.textContent = msg || '';
  setVisible(box, Boolean(msg));
}

function normalizeLedgerId(rawInput) {
  let cleaned = String(rawInput || '').trim().toLowerCase();
  if (!cleaned) return { error: 'Please enter your Ledger ID.' };
  const suffix = `@${LEDGER_EMAIL_DOMAIN}`;
  if (cleaned.endsWith(suffix)) cleaned = cleaned.slice(0, -suffix.length);
  else if (cleaned.includes('@')) return { error: `Enter only your Ledger ID — @${LEDGER_EMAIL_DOMAIN} is added automatically.` };
  if (!/^[a-z0-9._-]{3,32}$/.test(cleaned)) {
    return { error: 'Ledger ID must be 3–32 characters (letters, numbers, dots, underscores, or hyphens).' };
  }
  return { id: cleaned, email: `${cleaned}@${LEDGER_EMAIL_DOMAIN}` };
}

function mapFirebaseAuthError(err) {
  switch (err?.code || '') {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid Ledger ID or password.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a minute.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase Console.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Firebase.';
    default:
      return err?.message || 'Sign-in failed. Please try again.';
  }
}

function isClientReauthFresh() {
  return state.lastReauthMs > 0 && (Date.now() - state.lastReauthMs) < REAUTH_FRESH_WINDOW_MS;
}

function initFirebaseApp() {
  try {
    const app = getApps().length ? getApps()[0] : initializeApp(MANUAL_FIREBASE_CONFIG);
    state.db = getFirestore(app);
    state.auth = getAuth(app);
    state.firebaseReady = true;
    setAuthConnectionStatus(true, 'Ready');

    if (state.authUnsub) {
      try { state.authUnsub(); } catch (_) {}
    }

    state.authUnsub = onAuthStateChanged(state.auth, async (user) => {
      if (user && user.isAnonymous) {
        await signOut(state.auth);
        return;
      }
      if (!user) {
        handleLoggedOutState();
        return;
      }
      state.user = user;
      if (!state.lastReauthMs) {
        try {
          const tokenRes = await user.getIdTokenResult(false);
          const authMs = Date.parse(tokenRes.authTime);
          if (!isNaN(authMs)) state.lastReauthMs = authMs;
        } catch (_) {}
      }

      const email = (user.email || '').toLowerCase();
      state.ledgerId = email.endsWith(`@${LEDGER_EMAIL_DOMAIN}`)
        ? email.slice(0, -(LEDGER_EMAIL_DOMAIN.length + 1))
        : email;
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

function unsubscribeFirestore() {
  state.unsubscribers.forEach(u => { try { u(); } catch (_) {} });
  state.unsubscribers = [];
}

function handleLoggedOutState() {
  unsubscribeFirestore();
  if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
  state.user = null;
  state.ledgerId = '';
  state.lastReauthMs = 0;
  state.accountsLoaded = false;
  state.accounts = [];
  state.transactions = [];
  state.budgets = {};
  state.computed = null;
  state.selectedAccountId = 'all';
  state.selectedCategoryFilter = null;
  state.stagedSmsEntries = [];
  state.unlockedEditAccId = null;
  state.viewingBankAccId = null;
  state.pendingPasswordCallback = null;
  state.lastScrubIdx = -1;
  state.pinnedScrubIdx = null;
  lastDialText = '';

  ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(closeModal);
  setVisible(document.getElementById('appShell'), false);
  setVisible(document.getElementById('authGate'), true);
  const pwd = document.getElementById('authPassword');
  if (pwd) pwd.value = '';
}

function subscribeFirestore() {
  if (!state.user || !state.db) return;
  unsubscribeFirestore();
  const uid = state.user.uid;
  const appId = state.appId;

  state.unsubscribers.push(
    onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'accounts'), (snap) => {
      state.accountsLoaded = true;
      state.accounts = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id));
      if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId)) {
        state.selectedAccountId = 'all';
      }
      setSyncStatus('cloud', 'Synced');
      renderAll();
    }, () => {
      setSyncStatus('error', 'Sync Blocked');
      showToast('Firestore access denied.', 'error');
    }),

    onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'transactions'), (snap) => {
      state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      renderAll();
    }, () => showToast('Transactions sync error.', 'error')),

    onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'budgets'), (snap) => {
      const next = {};
      snap.docs.forEach(d => {
        const v = Number(d.data()?.limit);
        if (v > 0) next[d.id] = v;
      });
      state.budgets = next;
      renderAll();
    })
  );
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  showAuthError('');
  if (!state.firebaseReady || !state.auth) return showAuthError('Firebase is still connecting.');
  const parsed = normalizeLedgerId(document.getElementById('authLedgerId').value);
  const password = document.getElementById('authPassword').value;
  if (parsed.error) return showAuthError(parsed.error);
  if (!password) return showAuthError('Please enter your password.');

  const btn = document.getElementById('authSubmitBtn');
  const sp = document.getElementById('authSubmitSpinner');
  const lb = document.getElementById('authSubmitLabel');
  btn.disabled = true;
  setVisible(sp, true);
  lb.textContent = 'Signing In…';

  try {
    await signInWithEmailAndPassword(state.auth, parsed.email, password);
    state.lastReauthMs = Date.now();
    showToast(`Signed in as ${parsed.id}.`);
  } catch (err) {
    showAuthError(mapFirebaseAuthError(err));
  } finally {
    btn.disabled = false;
    setVisible(sp, false);
    lb.textContent = 'Sign In';
  }
}

async function handleSignOut() {
  if (!state.auth) return;
  try {
    unsubscribeFirestore();
    await signOut(state.auth);
    showToast('Signed out.');
  } catch (_) {
    showToast('Could not sign out cleanly.', 'error');
  }
}

/* ============================================================================
   5. FIRESTORE CRUD WRAPPERS (Chunked Batches)
   ============================================================================ */
function getDefaultAccountId() {
  return state.accounts[0]?.id || 'default_main';
}

function getInheritedAccountId() {
  return (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId))
    ? state.selectedAccountId
    : getDefaultAccountId();
}

function resolveAccountId(tx) {
  return (tx.accountId && state.accounts.some(a => a.id === tx.accountId))
    ? tx.accountId
    : getDefaultAccountId();
}

async function commitChunkedOps(ops) {
  for (let i = 0; i < ops.length; i += 450) {
    const batch = writeBatch(state.db);
    ops.slice(i, i + 450).forEach(fn => fn(batch));
    await batch.commit();
  }
}

async function commitChunkedOps(ops) {
  for (let i = 0; i < ops.length; i += 450) {
    const batch = writeBatch(state.db);
    ops.slice(i, i + 450).forEach(fn => fn(batch));
    await batch.commit();
  }
}

function buildSafeAccountPayload(acc, existing, maskedAccountNumber, hasSecrets) {
  const payload = {
    name: acc.name,
    type: acc.type,
    openingBalance: Number(acc.openingBalance) || 0,
    createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : (existing?.createdAt || Date.now()),
    color: /^#[0-9A-Fa-f]{6}$/.test(String(acc.color || '')) ? acc.color : '#3B82F6',
    bankLogo: BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : 'none',
    maskedAccountNumber: maskedAccountNumber || '',
    hasSecrets: Boolean(hasSecrets),
  };
  const acNo = String(acc.accountNumber ?? '').trim();
  const ifsc = String(acc.ifscCode ?? '').trim().toUpperCase();
  const branch = String(acc.branch ?? '').trim();
  if (acNo) payload.accountNumber = acNo;
  if (ifsc) payload.ifscCode = ifsc;
  if (branch) payload.branch = branch;
  await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', acc.id), payload);
}

async function deleteAccountWithReassign(deleteId, targetId) {
  if (!state.user || !state.db) return;
  const uid = state.user.uid;
  const ops = [];

  if (targetId) {
    state.transactions.forEach(tx => {
      let nextAcc = resolveAccountId(tx);
      let nextTo = tx.toAccountId || null;
      let changed = false;
      if (nextAcc === deleteId) { nextAcc = targetId; changed = true; }
      if (tx.type === 'transfer' && nextTo === deleteId) { nextTo = targetId; changed = true; }
      if (!changed) return;

      const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id);
      if (tx.type === 'transfer' && nextAcc === nextTo) {
        ops.push(b => b.delete(ref));
      } else {
        ops.push(b => b.set(ref, {
          date: tx.date,
          title: tx.title,
          type: tx.type,
          amount: Math.abs(Number(tx.amount) || 0),
          category: tx.category || 'other',
          accountId: nextAcc,
          toAccountId: tx.type === 'transfer' ? nextTo : null,
          method: tx.method || 'UPI',
          notes: tx.notes || '',
        }));
      }
    });
  }

  ops.push(b => b.delete(doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', deleteId)));
  await commitChunkedOps(ops);
}

function buildTxPayload(tx) {
  return {
    date: tx.date,
    title: tx.title,
    type: tx.type,
    amount: Math.abs(Number(tx.amount) || 0),
    category: tx.type === 'transfer' ? 'other' : (tx.category || 'other'),
    accountId: tx.accountId || getDefaultAccountId(),
    toAccountId: tx.type === 'transfer' ? (tx.toAccountId || null) : null,
    method: tx.type === 'transfer' ? 'Transfer' : (tx.method || 'UPI'),
    notes: tx.notes || '',
  };
}

async function saveTransaction(tx) {
  await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx));
}

async function saveTransactionsBatch(list) {
  const uid = state.user.uid;
  await commitChunkedOps(
    list.map(tx => b => b.set(doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id), buildTxPayload(tx)))
  );
}

async function deleteTransaction(txId) {
  await deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
}

async function saveBudgetsMap(map) {
  const uid = state.user.uid;
  await commitChunkedOps(
    CATEGORIES.filter(c => c.type !== 'income').map(cat => {
      const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'budgets', cat.id);
      const v = Number(map[cat.id]) || 0;
      return v > 0 ? b => b.set(ref, { limit: v }) : b => b.delete(ref);
    })
  );
}

/* ============================================================================
   6. ANALYTICS & RECONCILIATION ENGINE
   ============================================================================ */
function computeAccountLiveStats(accountId) {
  const acc = state.accounts.find(a => a.id === accountId);
  const opening = Number(acc?.openingBalance) || 0;
  let net = 0;
  state.transactions.forEach(tx => {
    const amt = Math.abs(Number(tx.amount) || 0);
    const src = resolveAccountId(tx);
    if (tx.type === 'income' && src === accountId) net += amt;
    else if (tx.type === 'expense' && src === accountId) net -= amt;
    else if (tx.type === 'transfer') {
      if (src === accountId) net -= amt;
      if (tx.toAccountId === accountId) net += amt;
    }
  });
  return { opening, net, current: opening + net };
}

function getTxDeltaForScope(tx, scopeId) {
  const amt = Math.abs(Number(tx.amount) || 0);
  const src = resolveAccountId(tx);
  if (scopeId === 'all') return tx.type === 'income' ? amt : tx.type === 'expense' ? -amt : 0;
  if (tx.type === 'income' && src === scopeId) return amt;
  if (tx.type === 'expense' && src === scopeId) return -amt;
  if (tx.type === 'transfer') return (src === scopeId ? -amt : 0) + (tx.toAccountId === scopeId ? amt : 0);
  return 0;
}

function isTxInAccountScope(tx, scopeId) {
  return scopeId === 'all' || resolveAccountId(tx) === scopeId || (tx.type === 'transfer' && tx.toAccountId === scopeId);
}

function buildTimeBuckets(gran) {
  const now = new Date();
  const buckets = [];
  if (gran === 'day') {
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const ymd = toLocalYMD(d);
      buckets.push({
        key: ymd,
        label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        shortLabel: String(d.getDate()),
        startYMD: ymd,
        endYMD: ymd,
        income: 0,
        spend: 0,
        periodNet: 0,
        closingBalance: 0,
      });
    }
  } else if (gran === 'month') {
    for (let i = 5; i >= 0; i--) {
      const s = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const e = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      buckets.push({
        key: `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`,
        label: s.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
        shortLabel: s.toLocaleDateString('en-IN', { month: 'short' }),
        startYMD: toLocalYMD(s),
        endYMD: toLocalYMD(e),
        income: 0,
        spend: 0,
        periodNet: 0,
        closingBalance: 0,
      });
    }
  } else {
    for (let i = 4; i >= 0; i--) {
      const yr = now.getFullYear() - i;
      buckets.push({
        key: String(yr),
        label: String(yr),
        shortLabel: String(yr),
        startYMD: `${yr}-01-01`,
        endYMD: `${yr}-12-31`,
        income: 0,
        spend: 0,
        periodNet: 0,
        closingBalance: 0,
      });
    }
  }
  return buckets;
}

function computeAnalytics() {
  const scopeId = state.selectedAccountId;
  const gran = state.granularity;
  const buckets = buildTimeBuckets(gran);
  const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';

  const openingBalance = scopeId === 'all'
    ? state.accounts.reduce((s, a) => s + (Number(a.openingBalance) || 0), 0)
    : (Number(state.accounts.find(a => a.id === scopeId)?.openingBalance) || 0);

  const firstStart = buckets[0].startYMD;
  const lastEnd = buckets[buckets.length - 1].endYMD;

  let priorNet = 0;
  let totalAllTimeNet = 0;
  let periodIncome = 0;
  let periodSpend = 0;
  let periodIncomeCount = 0;
  let periodSpendCount = 0;

  const categoryTotals = {};
  const curMonth = todayLocalYMD().slice(0, 7);
  const curMonthCats = {};
  const timeframeTxs = [];

  state.transactions.forEach(tx => {
    if (!isTxInAccountScope(tx, scopeId)) return;
    const amt = Math.abs(Number(tx.amount) || 0);
    const delta = getTxDeltaForScope(tx, scopeId);
    totalAllTimeNet += delta;

    if (tx.type === 'expense' && (tx.date || '').startsWith(curMonth)) {
      const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
      curMonthCats[cid] = (curMonthCats[cid] || 0) + amt;
    }

    if (tx.date < firstStart) {
      priorNet += delta;
    } else if (tx.date <= lastEnd) {
      timeframeTxs.push(tx);
      const b = buckets.find(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
      if (b) {
        b.periodNet += delta;
        if (tx.type === 'income') {
          b.income += amt;
          periodIncome += amt;
          periodIncomeCount++;
        } else if (tx.type === 'expense') {
          b.spend += amt;
          periodSpend += amt;
          periodSpendCount++;
          const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
          categoryTotals[cid] = (categoryTotals[cid] || 0) + amt;
        }
      }
    }
  });

  let running = openingBalance + priorNet;
  buckets.forEach(b => {
    running += b.periodNet;
    b.closingBalance = running;
  });

  const rankedCategories = Object.entries(categoryTotals)
    .map(([id, total]) => ({
      ...(CATEGORY_MAP[id] || CATEGORY_MAP.other),
      total,
      monthSpend: curMonthCats[id] || 0,
      budget: Number(state.budgets[id]) || 0,
    }))
    .sort((a, b) => b.total - a.total);

  if (state.selectedCategoryFilter && !rankedCategories.some(c => c.id === state.selectedCategoryFilter)) {
    state.selectedCategoryFilter = null;
  }

  return (state.computed = {
    scopeId,
    granularity: gran,
    rangeName,
    openingBalance,
    totalAllTimeNet,
    currentBalance: openingBalance + totalAllTimeNet,
    bankTotalCurrent,
    cardDueTotal,
    cardCount,
    accountSeries,
    periodIncome,
    periodSpend,
    periodIncomeCount,
    periodSpendCount,
    buckets,
    rankedCategories,
    scopedTxs: timeframeTxs,
  });
}

function getFilteredLedgerTxs(data) {
  const q = state.ledgerSearch.trim().toLowerCase();
  return data.scopedTxs
    .filter(tx => {
      if (state.ledgerTypeFilter !== 'all' && tx.type !== state.ledgerTypeFilter) return false;
      if (state.selectedCategoryFilter && (tx.type !== 'expense' || (tx.category || 'other') !== state.selectedCategoryFilter)) return false;
      if (q && !`${tx.title || ''} ${tx.notes || ''} ${tx.method || ''} ${CATEGORY_MAP[tx.category]?.label || ''}`.toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
}

/* ============================================================================
   7. RENDERERS
   ============================================================================ */
function renderAll() {
  if (!state.user) return;
  const data = computeAnalytics();
  renderAccountsStrip();
  syncMasterScopeControls();
  renderKPIs(data);
  renderBalanceTrendChart(data);
  renderInOutBarChart(data);
  renderCategoryDonut(data);
  renderLedger(data);

  const accModal = document.getElementById('accountsModal');
  if (accModal && !accModal.classList.contains('is-hidden')) {
    renderAccountsManagerList();
  }
}

function renderAccountsStrip() {
  const c = document.getElementById('accountsStrip');
  setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);

  const allNet = state.accounts.reduce((s, a) => s + computeAccountLiveStats(a.id).current, 0);
  let html = `
    <button type="button" data-acc-chip="all" class="acc-chip ${state.selectedAccountId === 'all' ? 'is-active' : ''}">
      <div class="acc-chip__head">
        <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
        <span class="acc-chip__type">${state.accounts.length}</span>
      </div>
      <div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allNet)}</span></div>
    </button>
  `;

  state.accounts.forEach(acc => {
    const st = computeAccountLiveStats(acc.id);
    const m = maskAccountNumber(acc.accountNumber);
    html += `
      <button type="button" data-acc-chip="${escapeHtml(acc.id)}" class="acc-chip ${state.selectedAccountId === acc.id ? 'is-active' : ''}">
        <div class="acc-chip__head">
          <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
          <span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>
        </div>
        ${cc.limit > 0 ? `
          <div class="acc-chip__util">
            <div class="acc-chip__util-track"><div class="acc-chip__util-fill ${fillClass}" style="width:${cc.utilPct}%"></div></div>
            <div class="acc-chip__avail"><span>${cc.rawPct}% used</span><span>${fmtINR(cc.available, true)} avail</span></div>
          </div>
        ` : `<div class="acc-chip__avail" style="margin-top:0.25rem;"><span>Used balance</span><span>No limit set</span></div>`}
      `;
    } else {
      bodyHtml = `
        <div class="acc-chip__bal-row">
          <span class="acc-chip__bal">${fmtINR(st.current)}</span>
          ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
        </div>
      `;
    }

    html += `
      <button type="button" data-acc-chip="${escapeHtml(acc.id)}" class="acc-chip ${active ? 'is-active' : ''}" style="${borderStyle}">
        <div class="acc-chip__head">
          <div class="acc-chip__title-wrap">
            ${badgeHtml}
            <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
          </div>
          <span class="acc-chip__type">${escapeHtml(isCreditCard(acc) ? 'Card' : (acc.type || 'Bank'))}</span>
        </div>
        ${bodyHtml}
      </button>
    `;
  });

  html += `
    <button type="button" id="stripAddAccBtn" class="acc-chip--add">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      <span>${state.accounts.length === 0 ? 'Add First Account' : 'Add Account'}</span>
    </button>
  `;

  c.innerHTML = html;
  c.querySelectorAll('.acc-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedAccountId = btn.dataset.accChip;
      state.lastScrubIdx = -1;
      state.pinnedScrubIdx = null;
      state.inOutPinnedIdx = null;
      state.inOutLastScrubIdx = -1;
      state.pinnedChartAccId = null;
      state.hoveredChartAccId = null;
      renderAll();
    });
  });

  document.getElementById('stripAddAccBtn')?.addEventListener('click', openAccountsModal);
  const inh = state.accounts.find(a => a.id === getInheritedAccountId());
  document.getElementById('inheritedContextHint').innerHTML = inh
    ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inh))}</strong>`
    : 'Add an account to start logging';
}

function syncMasterScopeControls() {
  const opts = state.accounts
    .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
    .join('');

  const cs = document.getElementById('chartAccountSelect');
  if (cs) {
    cs.innerHTML = '<option value="all">All accounts</option>' + opts;
    cs.value = state.selectedAccountId;
  }

  const ss = document.getElementById('smsImportAccountSelect');
  if (ss) {
    ss.innerHTML = opts || '<option value="">No accounts yet</option>';
    const inh = getInheritedAccountId();
    if (state.accounts.some(a => a.id === inh)) ss.value = inh;
  }

  document.querySelectorAll('.granularity-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.granularity === state.granularity);
  });
}

function renderKPIs(d) {
  document.getElementById('reconcileSubLabel').textContent =
    `Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
  document.getElementById('kpiIncomeLabel').textContent = `${d.rangeName} Income`;
  document.getElementById('kpiSpendLabel').textContent = `${d.rangeName} Spend`;
  document.getElementById('kpiNetLabel').textContent = `${d.rangeName} Net Flow`;
  document.getElementById('kpiIncome').textContent = fmtINR(d.periodIncome);
  document.getElementById('kpiIncomeSub').textContent = `${d.periodIncomeCount} credit${d.periodIncomeCount === 1 ? '' : 's'} in range`;
  document.getElementById('kpiSpend').textContent = fmtINR(d.periodSpend);
  document.getElementById('kpiSpendSub').textContent = `${d.periodSpendCount} debit${d.periodSpendCount === 1 ? '' : 's'} in range`;

  const net = d.periodIncome - d.periodSpend;
  const netEl = document.getElementById('kpiNet');
  netEl.textContent = `${net > 0 ? '+' : ''}${fmtINR(net)}`;
  netEl.className = 'kpi-card__value ' + (net > 0 ? 'text-income' : net < 0 ? 'text-expense' : '');
  document.getElementById('kpiNetSub').textContent = net >= 0 ? 'Surplus saved' : 'Outflow exceeded income';

  const rate = d.periodIncome > 0 ? Math.round((net / d.periodIncome) * 100) : 0;
  document.getElementById('kpiSavingsRate').textContent = `${rate}%`;
  document.getElementById('kpiSavingsSub').textContent = d.periodIncome > 0
    ? `Retained of ${fmtINR(d.periodIncome, true)}`
    : 'Log income to calculate';

  const b = document.getElementById('kpiSavingsBadge');
  if (d.periodIncome === 0 && d.periodSpend === 0) {
    b.textContent = 'No Activity';
    b.className = 'pill pill--neutral';
  } else if (rate >= 25) {
    b.textContent = 'Healthy';
    b.className = 'pill pill--healthy';
  } else if (rate >= 0) {
    b.textContent = 'Steady';
    b.className = 'pill pill--steady';
  } else {
    b.textContent = 'Deficit';
    b.className = 'pill pill--deficit';
  }
}

/* ============================================================================
   8. CENTER-LOCKED SWIPE-TO-SCRUB BALANCE TREND CHART (Exact Hermite Spline)
   ============================================================================ */
function computeMonotoneSpline(pts) {
  const n = pts.length;
  if (n === 0) return { path: '', tangents: [] };
  if (n === 1) return { path: `M ${pts[0].x} ${pts[0].y}`, tangents: [0] };
  if (n === 2) {
    const dx = pts[1].x - pts[0].x;
    const sl = dx ? (pts[1].y - pts[0].y) / dx : 0;
    return {
      path: `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`,
      tangents: [sl, sl],
    };
  }

  const dx = [];
  const dy = [];
  const slope = [];
  const m = new Array(n);

  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1].x - pts[i].x;
    dy[i] = pts[i + 1].y - pts[i].y;
    slope[i] = dx[i] ? dy[i] / dx[i] : 0;
  }

  m[0] = slope[0];
  m[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
  }

  for (let i = 0; i < n - 1; i++) {
    if (!slope[i]) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const h = Math.hypot(m[i] / slope[i], m[i + 1] / slope[i]);
      if (h > 3) {
        const t = 3 / h;
        m[i] *= t;
        m[i + 1] *= t;
      }
    }
  }

  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const s = dx[i] / 3;
    d += ` C ${(pts[i].x + s).toFixed(2)} ${(pts[i].y + m[i] * s).toFixed(2)}, ${(pts[i + 1].x - s).toFixed(2)} ${(pts[i + 1].y - m[i + 1] * s).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
  }
  return { path: d, tangents: m };
}

function evalSplineY(pts, tangents, floatIdx) {
  const n = pts.length;
  if (!n) return 0;
  if (n === 1 || floatIdx <= 0) return pts[0].y;
  if (floatIdx >= n - 1) return pts[n - 1].y;
  const i = Math.floor(floatIdx);
  const t = floatIdx - i;
  const p0 = pts[i];
  const p1 = pts[i + 1];
  const dx = p1.x - p0.x;
  const m0 = tangents[i] || 0;
  const m1 = tangents[i + 1] || 0;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p0.y
    + (t3 - 2 * t2 + t) * dx * m0
    + (-2 * t3 + 3 * t2) * p1.y
    + (t3 - t2) * dx * m1;
}

function getFutureGhostLabels(gran) {
  const now = new Date();
  if (gran === 'day') {
    return [1, 2].map(offset => String(new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset).getDate()));
  }
  if (gran === 'month') {
    return [1, 2].map(offset => new Date(now.getFullYear(), now.getMonth() + offset, 1).toLocaleDateString('en-IN', { month: 'short' }));
  }
  return [1, 2].map(offset => String(now.getFullYear() + offset));
}

function renderBalanceTrendChart(data) {
  const container = document.getElementById('balanceChartContainer');
  const svg = document.getElementById('balanceChartSvg');
  const buckets = data.buckets;

  if (state.snapAnimId) {
    cancelAnimationFrame(state.snapAnimId);
    state.snapAnimId = null;
  }

  const W = Math.max(300, Math.round(container.clientWidth || 560));
  const H = Math.max(216, Math.round(container.clientHeight || 236));
  const pad = { top: 22, bottom: 50 };
  const plotH = H - pad.top - pad.bottom;
  const centerX = W / 2;
  const spacing = Math.max(72, Math.min(108, W / 4.2));
  const axisY = H - 17;
  const capW = W < 400 ? 38 : 44;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const vals = buckets.map(b => b.closingBalance);
  const avgVal = vals.reduce((s, v) => s + v, 0) / (vals.length || 1);
  let minV = Math.min(...vals, avgVal);
  let maxV = Math.max(...vals, avgVal);

  if (minV === maxV) {
    const sp = Math.max(1000, Math.abs(minV) * 0.2);
    minV -= sp;
    maxV += sp;
  } else {
    const sp = maxV - minV;
    minV -= sp * 0.22;
    maxV += sp * 0.18;
  }

  const yFor = v => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
  const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal)));
  const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
  const avgPillW = Math.max(78, avgText.length * 7.2 + 20);

  const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(b.closingBalance), bucket: b }));
  const spline = computeMonotoneSpline(pts);

  const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx >= 0 && state.pinnedScrubIdx < pts.length)
    ? state.pinnedScrubIdx
    : pts.length - 1;

  const translateX = centerX - pts[activeIdx].x;
  const ap = pts[activeIdx];
  const pText = ap.bucket.shortLabel;
  const pW = Math.max(56, pText.length * 8 + 24);

  const xLabels = pts.map((p, i) =>
    `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12.5" font-weight="500" style="cursor:pointer">${escapeHtml(p.bucket.shortLabel)}</text>`
  ).join('');

  // Subtle dimmed future ticks to the right of the latest real period (matches reference layout)
  const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#475569" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`
  ).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="sgCurve" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FF9933" stop-opacity="0.35"/>
        <stop offset="40%" stop-color="#FF9933" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#FFB347" stop-opacity="1"/>
      </linearGradient>
      <linearGradient id="leftEdgeFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0E131B" stop-opacity="1"/>
        <stop offset="100%" stop-color="#0E131B" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="rightEdgeFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0E131B" stop-opacity="0"/>
        <stop offset="100%" stop-color="#0E131B" stop-opacity="1"/>
      </linearGradient>
      <filter id="saffronDotGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <!-- Faint dashed average reference line -->
    <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}"
      stroke="rgba(148,163,184,0.2)" stroke-width="1.2" stroke-dasharray="4 6"/>

    <!-- Fixed Center Vertical Highlight Capsule -->
    <rect id="scrubPillBg"
      x="${centerX - capW / 2}" y="${pad.top - 6}"
      width="${capW}" height="${plotH + 10}" rx="${capW / 2}"
      fill="rgba(148,163,184,0.13)"/>

    <!-- Sliding Curve + X-Axis Labels -->
    <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      <path d="${spline.path}" fill="none" stroke="url(#sgCurve)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      ${xLabels}
      ${futureLabels}
    </g>

    <!-- Soft Edge-Fade Overlays (hardware-safe across all mobile browsers) -->
    <rect x="0" y="0" width="28" height="${H}" fill="url(#leftEdgeFade)" pointer-events="none"/>
    <rect x="${W - 28}" y="0" width="28" height="${H}" fill="url(#rightEdgeFade)" pointer-events="none"/>

    <!-- Fixed Left AVG Pill -->
    <g id="avgPillGroup">
      <rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0"/>
      <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
    </g>

    <!-- Fixed Center Active Glowing Node -->
    <circle id="scrubDotGlow" cx="${centerX}" cy="${ap.y}" r="13" fill="rgba(255,153,51,0.22)"/>
    <circle id="scrubDot" cx="${centerX}" cy="${ap.y}" r="7" fill="#FF9933" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)"/>

    <!-- Fixed Center Saffron X-Axis Pill -->
    <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
      <text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  container._chartMeta = {
    pts,
    tangents: spline.tangents,
    W,
    H,
    centerX,
    spacing,
    axisY,
    currentTx: translateX,
    minTx: centerX - pts[pts.length - 1].x,
    maxTx: centerX,
  };

  container.setAttribute('aria-valuemin', '0');
  container.setAttribute('aria-valuemax', String(pts.length - 1));

  applyChartSlideFrame(translateX, true, false);
}

function applyChartSlideFrame(tx, forceReadout = false, animateDial = true) {
  const c = document.getElementById('balanceChartContainer');
  const m = c?._chartMeta;
  if (!m || !m.pts.length) return;

  m.currentTx = tx;

  const slideGroup = document.getElementById('chartSlideGroup');
  if (slideGroup) {
    slideGroup.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);
  }

  // Exact continuous index under centerX
  const rawFloatIdx = (m.centerX - tx) / m.spacing;
  const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, rawFloatIdx));
  const idx = Math.round(clampedFloat);
  const p = m.pts[idx];

  // Glue glowing center dot to the exact monotone spline curve
  const splineY = evalSplineY(m.pts, m.tangents, clampedFloat);
  document.getElementById('scrubDot')?.setAttribute('cy', splineY.toFixed(2));
  document.getElementById('scrubDotGlow')?.setAttribute('cy', splineY.toFixed(2));

  // Smoothly fade X-axis labels as they pass behind the fixed center Saffron pill
  const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24);
  const fadeInner = pillW / 2 + 4;
  const fadeOuter = pillW / 2 + 24;

  document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx]').forEach(el => {
    const screenX = Number(el.getAttribute('x')) + tx;
    const dist = Math.abs(screenX - m.centerX);
    let op = 1;
    if (dist <= fadeInner) op = 0;
    else if (dist < fadeOuter) op = (dist - fadeInner) / (fadeOuter - fadeInner);
    el.style.opacity = op.toFixed(2);
  });

  if (state.lastScrubIdx !== idx || forceReadout) {
    state.lastScrubIdx = idx;
    const lb = p.bucket.shortLabel;
    const w = Math.max(56, lb.length * 8 + 24);
    const ag = document.getElementById('activeAxisPillGroup');
    const ar = document.getElementById('activeAxisPillRect');
    const at = document.getElementById('activeAxisPillText');
    if (ag && ar && at) {
      ag.setAttribute('transform', `translate(${m.centerX}, ${m.axisY})`);
      ar.setAttribute('x', (-w / 2).toFixed(1));
      ar.setAttribute('width', w.toFixed(1));
      at.textContent = lb;
    }

    const isLast = idx === m.pts.length - 1;
    const dv = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
    const formatted = fmtINR(dv);

    setHeroDialValue(formatted, animateDial);
    document.getElementById('scrubLabel').textContent =
      `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;

    c.setAttribute('aria-valuenow', String(idx));
    c.setAttribute('aria-valuetext', `${p.bucket.label}: ${formatted}`);
  }
}

function animateChartToIndex(targetIdx, duration = 260) {
  const c = document.getElementById('balanceChartContainer');
  const m = c?._chartMeta;
  if (!m || !m.pts.length) return;

  const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
  state.pinnedScrubIdx = clampedIdx;

  const startTx = m.currentTx;
  const endTx = m.centerX - m.pts[clampedIdx].x;

  if (state.snapAnimId) {
    cancelAnimationFrame(state.snapAnimId);
    state.snapAnimId = null;
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || Math.abs(endTx - startTx) < 0.5) {
    applyChartSlideFrame(endTx, true, true);
    return;
  }

  const startTime = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    // Ease-out cubic for silky native-feeling deceleration
    const eased = 1 - Math.pow(1 - t, 3);
    const curTx = startTx + (endTx - startTx) * eased;
    applyChartSlideFrame(curTx, t === 1, true);
    if (t < 1) {
      state.snapAnimId = requestAnimationFrame(step);
    } else {
      state.snapAnimId = null;
    }
  };
  state.snapAnimId = requestAnimationFrame(step);
}

/* ---------- INCOME VS OUTFLOW BAR CHART ---------- */
function renderInOutBarChart(data) {
  const container = document.getElementById('inOutChartContainer');
  const svg = document.getElementById('inOutChartSvg');
  const buckets = data.buckets;

  if (state.inOutSnapAnimId) {
    cancelAnimationFrame(state.inOutSnapAnimId);
    state.inOutSnapAnimId = null;
  }

  const W = Math.max(280, Math.round(container.clientWidth || 420));
  const H = Math.max(224, Math.round(container.clientHeight || 244));
  const pad = { top: 20, bottom: 50, left: 48 };
  const plotH = H - pad.top - pad.bottom;
  const centerX = W / 2;
  const spacing = Math.max(70, Math.min(104, W / 4.2));
  const axisY = H - 17;
  const capW = W < 400 ? 44 : 52;
  const bw = Math.max(10, Math.min(18, spacing * 0.24));
  const gap = 4;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
  const gw = plotW / buckets.length;
  const bw = Math.max(4, Math.min(16, gw * 0.34));
  const gap = Math.max(2, bw * 0.22);

  let grid = '';
  for (let g = 0; g <= 3; g++) {
    const r = g / 3;
    const y = pad.top + r * plotH;
    grid += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(148,163,184,0.1)" stroke-dasharray="3 4"/><text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="11">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`;
  }

  const step = buckets.length > 8 ? (W < 380 ? 3 : 2) : 1;
  const bars = buckets.map((b, i) => {
    const cx = pad.left + i * gw + gw / 2;
    const ih = (b.income / maxVal) * plotH;
    const oh = (b.spend / maxVal) * plotH;
    const lbl = (i % step === 0 || i === buckets.length - 1)
      ? `<text x="${cx}" y="${H - 6}" text-anchor="middle" fill="#94A3B8" font-size="11">${escapeHtml(b.shortLabel)}</text>`
      : '';
    return `<g class="inout-group" style="cursor:pointer" data-idx="${i}"><rect x="${pad.left + i * gw}" y="${pad.top}" width="${gw}" height="${plotH}" fill="transparent"/><rect x="${cx - bw - gap / 2}" y="${pad.top + plotH - ih}" width="${bw}" height="${Math.max(ih, b.income > 0 ? 2 : 0)}" rx="3" fill="#10B981"/><rect x="${cx + gap / 2}" y="${pad.top + plotH - oh}" width="${bw}" height="${Math.max(oh, b.spend > 0 ? 2 : 0)}" rx="3" fill="#F43F5E"/>${lbl}</g>`;
  }).join('');

  svg.innerHTML = grid + bars;
  const ro = document.getElementById('inOutHoverReadout');
  ro.textContent = 'Hover or tap any bucket for exact totals';
  svg.querySelectorAll('.inout-group').forEach(g => {
    const fn = () => {
      const b = buckets[Number(g.dataset.idx)];
      if (b) ro.innerHTML = `<strong>${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span>`;
    };
    g.addEventListener('mouseenter', fn);
    g.addEventListener('click', fn);
  });

  if (state.inOutLastScrubIdx !== idx || forceReadout) {
    state.inOutLastScrubIdx = idx;
    const ag = document.getElementById('ioActivePillGroup');
    const ar = document.getElementById('ioActivePillRect');
    const at = document.getElementById('ioActivePillText');
    if (ag && ar && at) {
      ag.setAttribute('transform', `translate(${m.centerX}, ${m.axisY})`);
      ar.setAttribute('x', (-pillW / 2).toFixed(1));
      ar.setAttribute('width', pillW.toFixed(1));
      at.textContent = b.shortLabel;
    }

    const net = b.income - b.spend;
    const ro = document.getElementById('inOutHoverReadout');
    if (ro) {
      ro.innerHTML = `<strong>${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span> <span class="${net >= 0 ? 'text-income' : 'text-expense'}">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
    }
    c.setAttribute('aria-valuenow', String(idx));
    c.setAttribute('aria-valuetext', `${b.label}: In ${fmtINR(b.income)}, Out ${fmtINR(b.spend)}`);
  }
}

/* ---------- CATEGORY SPENDS DONUT ---------- */
function renderCategoryDonut(data) {
  const svg = document.getElementById('categoryDonutSvg');
  const legend = document.getElementById('categoryLegendList');
  setVisible(document.getElementById('donutClearFilterBtn'), Boolean(state.selectedCategoryFilter));
  document.getElementById('donutRangeBadge').textContent = data.rangeName;

  const cats = data.rankedCategories;
  const total = cats.reduce((s, c) => s + c.total, 0);

  const setCenter = (cid = state.selectedCategoryFilter) => {
    const l = document.getElementById('donutCenterLabel');
    const a = document.getElementById('donutCenterAmount');
    const s = document.getElementById('donutCenterSub');
    if (cid) {
      const m = cats.find(c => c.id === cid) || CATEGORY_MAP[cid] || CATEGORY_MAP.other;
      const v = m.total || 0;
      l.textContent = m.label;
      l.style.color = m.color;
      a.textContent = fmtINR(v);
      s.textContent = `${total > 0 ? Math.round((v / total) * 100) : 0}% of spend`;
    } else {
      l.textContent = 'Total Spend';
      l.style.color = '';
      a.textContent = fmtINR(total);
      s.textContent = cats.length ? `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}` : 'No spend yet';
    }
  };

  const R = 82;
  const C = 2 * Math.PI * R;

  if (total <= 0) {
    svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22"/>`;
    setCenter(null);
    legend.innerHTML = `<div class="empty-box"><p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p><button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button></div>`;
    document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal());
    return;
  }

  let html = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22"/>`;
  let off = 0;

  cats.forEach(cat => {
    const arc = (cat.total / total) * C;
    const gap = cats.length === 1 ? 0 : Math.min(2.4, arc * 0.25);
    const dash = cats.length === 1 ? C : Math.max(1.5, arc - gap);
    const sel = state.selectedCategoryFilter === cat.id;
    html += `<circle class="donut-slice" tabindex="0" role="button" aria-pressed="${sel}" data-cat-id="${escapeHtml(cat.id)}" cx="110" cy="110" r="${R}" fill="none" stroke="${cat.color}" stroke-width="${sel ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 110 110)" opacity="${state.selectedCategoryFilter && !sel ? 0.28 : 1}"/>`;
    off += arc;
  });

  svg.innerHTML = html;
  setCenter(state.selectedCategoryFilter);

  const toggle = id => {
    state.selectedCategoryFilter = state.selectedCategoryFilter === id ? null : id;
    if (state.selectedCategoryFilter && state.ledgerTypeFilter !== 'all' && state.ledgerTypeFilter !== 'expense') {
      state.ledgerTypeFilter = 'all';
    }
    renderAll();
  };

  svg.querySelectorAll('.donut-slice').forEach(el => {
    el.addEventListener('mouseenter', () => setCenter(el.dataset.catId));
    el.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
    el.addEventListener('click', () => toggle(el.dataset.catId));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(el.dataset.catId);
      }
    });
  });

  legend.innerHTML = cats.map(cat => {
    const pct = Math.round((cat.total / total) * 100);
    let bh = '';
    if (cat.budget > 0) {
      const rp = Math.round((cat.monthSpend / cat.budget) * 100);
      const bp = Math.min(100, rp);
      const over = cat.monthSpend > cat.budget;
      bh = `<div class="budget-bar"><div class="budget-bar__meta"><span class="${over ? 'text-expense' : ''}">This Month: ${fmtINR(cat.monthSpend)} / ${fmtINR(cat.budget)}</span><span class="${over ? 'text-expense' : ''}">${rp}%</span></div><div class="budget-bar__track"><div class="budget-bar__fill ${over ? 'budget-bar__fill--over' : bp >= 85 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok'}" style="width:${bp}%"></div></div></div>`;
    }
    return `<button type="button" data-cat-row="${escapeHtml(cat.id)}" class="cat-legend-row ${state.selectedCategoryFilter === cat.id ? 'is-selected' : ''}"><div class="cat-legend-row__top"><div class="cat-legend-row__left"><span class="cat-icon-box" style="background:${cat.color}20;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><div class="min-w-0"><div class="cat-legend-row__name">${escapeHtml(cat.label)}</div><div class="cat-legend-row__share">${pct}% share</div></div></div><div class="cat-legend-row__amt">${fmtINR(cat.total)}</div></div>${bh}</button>`;
  }).join('');

  legend.querySelectorAll('.cat-legend-row').forEach(b => {
    b.addEventListener('mouseenter', () => setCenter(b.dataset.catRow));
    b.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
    b.addEventListener('click', () => toggle(b.dataset.catRow));
  });
}

/* ---------- TRANSACTIONS LEDGER ---------- */
function renderLedger(data) {
  const list = document.getElementById('ledgerList');
  const chip = document.getElementById('activeCategoryChip');
  document.getElementById('ledgerRangeBadge').textContent = data.rangeName;
  setVisible(chip, Boolean(state.selectedCategoryFilter));
  if (state.selectedCategoryFilter) {
    document.getElementById('activeCategoryChipText').textContent =
      CATEGORY_MAP[state.selectedCategoryFilter]?.label || state.selectedCategoryFilter;
  }

  document.querySelectorAll('.ledger-type-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.ledgerType === state.ledgerTypeFilter);
  });

  const filtered = getFilteredLedgerTxs(data);
  document.getElementById('ledgerCountBadge').textContent = String(filtered.length);

  if (!filtered.length) {
    list.innerHTML = `<div class="ledger-empty">${state.accounts.length === 0 ? 'Add your first bank or cash account above to start logging.' : `No transactions found in the ${escapeHtml(data.rangeName)} window.`}</div>`;
    return;
  }

  const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
  list.innerHTML = filtered.map(tx => {
    const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other;
    const isT = tx.type === 'transfer';
    const isI = tx.type === 'income';
    const clr = isT ? '#FF9933' : cat.color;
    const path = isT ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon;
    const meta = isT
      ? `${escapeHtml(map[resolveAccountId(tx)] || 'Account')} → ${escapeHtml(map[tx.toAccountId] || 'Account')}`
      : `${escapeHtml(cat.label)} • ${escapeHtml(map[resolveAccountId(tx)] || 'Account')} • ${escapeHtml(tx.method || 'UPI')}`;

    return `<div class="ledger-row"><div class="ledger-row__left"><span class="ledger-row__icon" style="background:${clr}1c;color:${clr}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg></span><div class="min-w-0"><div class="ledger-row__title">${escapeHtml(tx.title)}</div><div class="ledger-row__meta">${meta} &bull; ${escapeHtml(fmtShortDate(tx.date))}</div>${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}</div></div><div class="ledger-row__right"><span class="ledger-row__amount ${isT ? 'text-saffron' : isI ? 'text-income' : 'text-expense'}">${isT ? '⇄ ' : isI ? '+' : '-'}${fmtINR(tx.amount)}</span><button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button></div></div>`;
  }).join('');

  list.querySelectorAll('[data-edit-tx]').forEach(b => b.addEventListener('click', () => openTxModal(b.dataset.editTx)));
  list.querySelectorAll('[data-del-tx]').forEach(b => b.addEventListener('click', () => {
    const tx = state.transactions.find(t => t.id === b.dataset.delTx);
    if (!tx) return;
    state.pendingDeleteTxId = tx.id;
    document.getElementById('confirmDeleteTxText').textContent = `Delete "${tx.title}" (${fmtINR(tx.amount)}) on ${fmtShortDate(tx.date)}?`;
    openModal('confirmDeleteTxModal');
  }));
}

/* ============================================================================
   9. MODALS, FOCUS TRAP & PASSWORD-GATED BANK DETAILS
   ============================================================================ */
function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el || !el.classList.contains('is-hidden')) return;
  state.modalStack.push({ id, ret: document.activeElement });
  setVisible(el, true);
  const focusables = getFocusableElements(el);
  if (focusables[0]) setTimeout(() => focusables[0].focus(), 20);
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el || el.classList.contains('is-hidden')) return;
  setVisible(el, false);

  if (id === 'accountsModal') {
    state.unlockedEditAccId = null;
    ['accNumber', 'accIfsc', 'accBranch'].forEach(f => { document.getElementById(f).value = ''; });
  }
  if (id === 'bankDetailsModal') {
    state.viewingBankAccId = null;
    document.getElementById('bankDetailsBody').innerHTML = '';
  }
  if (id === 'confirmPasswordModal') {
    state.pendingPasswordCallback = null;
    document.getElementById('confirmPasswordInput').value = '';
    setVisible(document.getElementById('confirmPasswordError'), false);
  }

  const i = state.modalStack.findIndex(m => m.id === id);
  const e = i >= 0 ? state.modalStack.splice(i, 1)[0] : null;
  if (e?.ret?.focus) {
    try { e.ret.focus(); } catch (_) {}
  }
}

function requestPasswordConfirmation(sub, cb) {
  state.pendingPasswordCallback = cb;
  document.getElementById('confirmPasswordSubtitle').textContent = sub;
  setVisible(document.getElementById('confirmPasswordError'), false);
  document.getElementById('confirmPasswordInput').value = '';
  openModal('confirmPasswordModal');
}

// Fetches /secrets/details on demand AFTER password re-authentication, then displays with Copy buttons
async function openUnlockedBankDetailsModal(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  if (!acc) return;

  state.viewingBankAccId = acc.id;
  document.getElementById('bankDetailsModalTitle').textContent = `${acc.name} — Bank Details`;

  const rows = [
    { label: 'Account Number', value: acc.accountNumber || '', mono: true },
    { label: 'IFSC Code', value: acc.ifscCode || '', mono: true },
    { label: 'Branch', value: acc.branch || '', mono: false },
  ];

  const body = document.getElementById('bankDetailsBody');
  const hasAnyValue = rows.some(r => Boolean(r.value));

  body.innerHTML = rows.map((r, i) => `
    <div class="detail-row">
      <div class="min-w-0">
        <div class="detail-row__label">${escapeHtml(r.label)}</div>
        <div class="detail-row__value ${r.value ? '' : 'is-empty'} ${r.mono ? 'is-mono' : ''}">${r.value ? escapeHtml(r.value) : 'Not added'}</div>
      </div>
      ${r.value ? `<button type="button" data-copy-idx="${i}" class="btn btn--surface btn--sm shrink-0">Copy</button>` : ''}
    </div>
  `).join('') + (hasAnyValue
    ? `<button type="button" id="copyAllBankDetailsBtn" class="btn btn--saffron-soft btn--sm" style="width:100%;margin-top:0.25rem;">Copy All Details</button>`
    : '');

  body.querySelectorAll('[data-copy-idx]').forEach(b => {
    b.addEventListener('click', () => {
      const r = rows[Number(b.dataset.copyIdx)];
      if (r?.value) copyTextToClipboard(r.value, r.label);
    });

  document.getElementById('copyAllBankDetailsBtn')?.addEventListener('click', () => {
    const summary = [
      `Account: ${acc.name}`,
      ...rows.filter(r => r.value).map(r => `${r.label}: ${r.value}`),
    ].join('\n');
    copyTextToClipboard(summary, 'All bank details');
  });

  openModal('bankDetailsModal');
}

/* ---------- TRANSACTION MODAL ---------- */
function renderTxCategoryGrid() {
  const g = document.getElementById('txCategoryGrid');
  const allowed = CATEGORIES.filter(c => c.type === (state.txModalType === 'income' ? 'income' : 'expense'));
  if (!allowed.some(c => c.id === state.txModalCategory)) state.txModalCategory = allowed[0].id;
  g.innerHTML = allowed.map(cat => `<button type="button" data-pick-cat="${escapeHtml(cat.id)}" class="tx-cat-btn ${state.txModalCategory === cat.id ? 'is-active' : ''}"><span class="tx-cat-btn__icon" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="${cat.icon}"/></svg></span><span class="tx-cat-btn__label">${escapeHtml(cat.label)}</span></button>`).join('');
  g.querySelectorAll('[data-pick-cat]').forEach(b => {
    b.addEventListener('click', () => {
      state.txModalCategory = b.dataset.pickCat;
      renderTxCategoryGrid();
    });
  });
}

function setTxModalType(type) {
  state.txModalType = type;
  document.querySelectorAll('.tx-type-tab').forEach(b => {
    b.className = 'tx-type-tab' + (b.dataset.txType === type ? ` is-active--${type}` : '');
  });
  const t = type === 'transfer';
  document.getElementById('txAccountLabel').textContent = t ? 'From Account' : 'Account';
  setVisible(document.getElementById('txToAccountWrap'), t);
  setVisible(document.getElementById('txMethodWrap'), !t);
  setVisible(document.getElementById('transferHintBox'), t);
  setVisible(document.getElementById('txCategorySection'), !t);
  if (!t) renderTxCategoryGrid();
}

function openTxModal(editId = null) {
  if (!state.accounts.length) {
    showToast('Add your first account first.', 'error');
    openAccountsModal();
    return;
  }
  document.getElementById('txForm').reset();
  document.getElementById('txEditId').value = editId || '';
  const today = todayLocalYMD();
  const di = document.getElementById('txDate');
  di.max = today;

  const opts = state.accounts
    .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
    .join('');
  document.getElementById('txAccount').innerHTML = opts;
  document.getElementById('txToAccount').innerHTML = opts;

  if (editId) {
    const tx = state.transactions.find(t => t.id === editId);
    if (!tx) return;
    document.getElementById('txModalTitle').textContent = 'Edit Entry';
    document.getElementById('txAmount').value = tx.amount;
    di.value = tx.date > today ? today : tx.date;
    document.getElementById('txTitle').value = tx.title;
    document.getElementById('txAccount').value = resolveAccountId(tx);
    if (tx.toAccountId) document.getElementById('txToAccount').value = tx.toAccountId;
    document.getElementById('txMethod').value = tx.method || 'UPI';
    document.getElementById('txNotes').value = tx.notes || '';
    state.txModalCategory = tx.category || 'other';
    setTxModalType(tx.type || 'expense');
  } else {
    document.getElementById('txModalTitle').textContent = 'Log Entry';
    di.value = today;
    const inh = getInheritedAccountId();
    document.getElementById('txAccount').value = inh;
    const s2 = state.accounts.find(a => a.id !== inh) || state.accounts[0];
    if (s2) document.getElementById('txToAccount').value = s2.id;
    state.txModalCategory = 'dining';
    setTxModalType('expense');
  }
  openModal('txModal');
}

function updateAccountBalanceFormulaPreview() {
  const editId = document.getElementById('accEditId').value;
  const entered = Number(document.getElementById('accBalanceInput').value) || 0;
  const hint = document.getElementById('accBalanceFormulaHint');
  const net = editId ? computeAccountLiveStats(editId).net : 0;
  hint.textContent = state.accBalanceMode === 'current'
    ? `Auto-Calc: Opening (${fmtINR(entered - net)}) = Current (${fmtINR(entered)}) − Net (${fmtINR(net)})`
    : (editId ? `Stored Opening = ${fmtINR(entered)} → Live Balance = ${fmtINR(entered + net)}` : `Stored Opening Balance = ${fmtINR(entered)}`);
}

function setAccBalanceMode(mode) {
  state.accBalanceMode = mode;
  document.querySelectorAll('.bal-mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.balMode === mode));
  document.getElementById('accBalanceInputLabel').textContent = mode === 'current'
    ? 'Actual Current Balance Right Now (₹)'
    : 'Starting / Opening Balance (₹)';
  const editId = document.getElementById('accEditId').value;
  if (editId) {
    const st = computeAccountLiveStats(editId);
    document.getElementById('accBalanceInput').value = mode === 'current' ? st.current : st.opening;
  }
  updateAccountBalanceFormulaPreview();
}

function syncBankDetailsEditLockUI(acc = null) {
  const lb = document.getElementById('accBankLockedBox');
  const fw = document.getElementById('accBankFieldsWrap');
  const ac = document.getElementById('accNumber');
  const ifsc = document.getElementById('accIfsc');
  const br = document.getElementById('accBranch');

  if (!acc) {
    state.unlockedEditAccId = null;
    setVisible(lb, false);
    setVisible(fw, true);
    ac.value = '';
    ifsc.value = '';
    br.value = '';
    return;
  }

  if (state.unlockedEditAccId === acc.id) {
    setVisible(lb, false);
    setVisible(fw, true);
    ac.value = acc.accountNumber || '';
    ifsc.value = acc.ifscCode || '';
    br.value = acc.branch || '';
  } else {
    ac.value = '';
    ifsc.value = '';
    br.value = '';
    const m = maskAccountNumber(acc.accountNumber);
    document.getElementById('accBankLockedHint').textContent = m ? `A/C ${m} • Locked` : 'Protected bank details';
    setVisible(lb, true);
    setVisible(fw, false);
  }
}

function populateAccountEditForm(acc, unlocked = false) {
  const st = computeAccountLiveStats(acc.id);
  document.getElementById('accEditId').value = acc.id;
  document.getElementById('accName').value = acc.name;
  document.getElementById('accType').value = acc.type || 'Savings';
  document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`;
  document.getElementById('accSubmitBtn').textContent = 'Save Changes';
  setVisible(document.getElementById('resetAccFormBtn'), true);
  document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? st.current : st.opening;
  state.unlockedEditAccId = unlocked ? acc.id : null;
  syncBankDetailsEditLockUI(acc, unlockedSecrets);
  syncAccountTypePanels();
}

function resetAccountForm() {
  document.getElementById('accountForm').reset();
  document.getElementById('accEditId').value = '';
  document.getElementById('accFormHeading').textContent = 'Add New Account';
  document.getElementById('accSubmitBtn').textContent = 'Add Account';
  setVisible(document.getElementById('resetAccFormBtn'), false);
  state.accSelectedColor = ACCOUNT_COLORS[state.accounts.length % ACCOUNT_COLORS.length] || '#3B82F6';
  state.accSelectedLogo = 'none';
  state.accColorTouched = false;
  state.accLogoTouched = false;
  syncBankDetailsEditLockUI(null);
  setAccBalanceMode('opening');
  renderAccountLogoAndColorPickers();
  syncAccountTypePanels();
}

function renderAccountsManagerList() {
  const list = document.getElementById('accountsManagerList');
  if (!state.accounts.length) {
    list.innerHTML = `<div class="empty-box"><p>No accounts added yet.</p></div>`;
    return;
  }

  list.innerHTML = state.accounts.map(acc => {
    const st = computeAccountLiveStats(acc.id);
    const m = maskAccountNumber(acc.accountNumber);
    return `<div class="acc-item"><div class="min-w-0"><div class="acc-item__title-row"><span class="acc-item__name">${escapeHtml(acc.name)}</span><span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>${m ? `<span class="acc-item__mask">${escapeHtml(m)}</span>` : ''}</div><div class="acc-item__sub">Live: <strong>${fmtINR(st.current)}</strong> &bull; Opening: ${fmtINR(st.opening)}</div></div><div class="acc-item__actions">${hasSensitiveBankDetails(acc) ? `<button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Details</button>` : ''}<button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button><button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button></div></div>`;
  }).join('');
  bindBankLogoFallbacks(list);

  list.querySelectorAll('[data-view-bank]').forEach(b => b.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === b.dataset.viewBank);
    if (a) requestPasswordConfirmation(`Enter password to view details for ${a.name}.`, () => openUnlockedBankDetailsModal(a.id));
  }));

  list.querySelectorAll('[data-edit-acc]').forEach(b => b.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === b.dataset.editAcc);
    if (a) populateAccountEditForm(a, false);
  }));

  list.querySelectorAll('[data-del-acc]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.delAcc;
    const a = state.accounts.find(x => x.id === id);
    if (!a) return;
    const others = state.accounts.filter(x => x.id !== id);
    const linked = state.transactions.filter(t => resolveAccountId(t) === id || t.toAccountId === id).length;
    if (!others.length && linked > 0) return showToast('Add another account first.', 'error');
    state.pendingDeleteAccId = id;
    const rw = document.getElementById('reassignSelectWrap');
    const sel = document.getElementById('reassignTargetSelect');
    if (others.length && linked > 0) {
      document.getElementById('deleteGuardText').textContent = `Reassign ${linked} linked entries from "${a.name}":`;
      sel.innerHTML = others.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join('');
      setVisible(rw, true);
    } else {
      document.getElementById('deleteGuardText').textContent = `Remove "${a.name}" permanently?`;
      sel.innerHTML = '';
      setVisible(rw, false);
    }
    setVisible(document.getElementById('deleteAccountGuard'), true);
  }));
}

function openAccountsModal() {
  setVisible(document.getElementById('deleteAccountGuard'), false);
  state.pendingDeleteAccId = null;
  resetAccountForm();
  renderAccountsManagerList();
  openModal('accountsModal');
}

function openBudgetsModal() {
  document.getElementById('budgetsInputsList').innerHTML = CATEGORIES
    .filter(c => c.type === 'expense')
    .map(cat => `<div class="budget-input-row"><div class="budget-input-row__left"><span class="cat-icon-box" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><span class="budget-input-row__name">${escapeHtml(cat.label)}</span></div><input type="number" min="0" step="100" data-budget-cat="${escapeHtml(cat.id)}" value="${state.budgets[cat.id] || ''}" placeholder="No cap" class="lc-input lc-input--compact budget-input-row__field"/></div>`)
    .join('');
  openModal('budgetsModal');
}

/* ============================================================================
   10. SMART SMS IMPORT (Indian Dates + Category Guess) & CSV EXPORT
   ============================================================================ */
function extractLocalDateFromSms(line, fallbackYMD) {
  const iso = line.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (iso) return iso[0] > fallbackYMD ? fallbackYMD : iso[0];

  const dmy = line.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
  if (dmy) {
    const day = Number(dmy[1]);
    const mon = Number(dmy[2]);
    let yr = Number(dmy[3]);
    if (yr < 100) yr += 2000;
    if (mon >= 1 && mon <= 12 && day >= 1 && day <= 31) {
      const ymd = `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      return ymd > fallbackYMD ? fallbackYMD : ymd;
    }
  }
  return fallbackYMD;
}

function guessCategoryFromText(text, isIncome) {
  const t = text.toLowerCase();
  if (isIncome) {
    if (/salary|payroll|stipend/.test(t)) return 'salary';
    if (/freelance|client|invoice|upwork/.test(t)) return 'freelance';
    if (/dividend|interest|mutual|nifty/.test(t)) return 'investments';
    if (/refund|cashback|reward/.test(t)) return 'cashback';
    return 'other_income';
  }
  if (/swiggy|zomato|cafe|coffee|starbucks|restaurant|pizza|burger|dinner|lunch|chai/.test(t)) return 'dining';
  if (/blinkit|zepto|bigbasket|dmart|grocery|milk|supermarket|instamart/.test(t)) return 'groceries';
  if (/rent|maintenance|housing|broker/.test(t)) return 'housing';
  if (/electricity|bescom|adani|tata power|water|wifi|jiofiber|airtel|broadband|gas|recharge/.test(t)) return 'utilities';
  if (/uber|ola|rapido|metro|auto|irctc|train|bus|cab/.test(t)) return 'transport';
  if (/petrol|diesel|hpcl|iocl|bpcl|shell|fuel|fastag/.test(t)) return 'fuel';
  if (/amazon|flipkart|myntra|ajio|nykaa|zara|mall|shopping/.test(t)) return 'shopping';
  if (/apollo|pharmacy|medplus|1mg|doctor|hospital|clinic|lab/.test(t)) return 'health';
  if (/netflix|spotify|youtube|prime|hotstar|icloud|apple|chatgpt|subscription/.test(t)) return 'subscriptions';
  if (/bookmyshow|pvr|inox|movie|concert|game/.test(t)) return 'entertainment';
  if (/indigo|air india|makemytrip|hotel|flight|airbnb/.test(t)) return 'travel';
  if (/emi|loan|bajaj|cred/.test(t)) return 'emi';
  if (/insurance|lic|policy/.test(t)) return 'insurance';
  return 'other';
}

function runSmsImportParse() {
  const lines = document.getElementById('smsImportInput').value.split(/\n+/).map(l => l.trim()).filter(Boolean);
  if (!lines.length) return showToast('Paste at least one bank alert first.', 'error');

  const today = todayLocalYMD();
  const parsed = [];

  lines.forEach((line, idx) => {
    const sanitized = line
      .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
      .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
      .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/gi, ' ');

    const m = line.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i)
      || sanitized.match(/\b([0-9,]+(?:\.[0-9]{1,2})?)\b/);
    const amount = m ? Number(m[1].replace(/,/g, '')) : 0;
    if (!amount || amount <= 0) return;

    const isInc = /\b(credited|received|salary|refund|cashback|deposit|cr\b|income)\b/i.test(line);
    const date = extractLocalDateFromSms(line, today);
    const method = /upi|gpay|phonepe|paytm|bhim/i.test(line) ? 'UPI'
      : /credit card|cc\b/i.test(line) ? 'Credit Card'
      : /debit card|dc\b/i.test(line) ? 'Debit Card'
      : /neft|imps|rtgs/i.test(line) ? 'NetBanking'
      : /cash/i.test(line) ? 'Cash'
      : 'UPI';

    const title = line
      .replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/ig, ' ')
      .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/ig, ' ')
      .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
      .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
      .replace(/\b(?:debited|credited|spent|paid|received|via|from|to|on|at|a\/c|upi|neft|imps)\b/ig, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 60) || (isInc ? 'Detected Credit' : 'Detected Spend');

    parsed.push({
      uid: `s_${idx}_${Date.now()}`,
      selected: true,
      date,
      title,
      type: isInc ? 'income' : 'expense',
      amount,
      category: guessCategoryFromText(line, isInc),
      method,
    });
  });

  if (!parsed.length) return showToast('No valid amounts detected.', 'error');
  state.stagedSmsEntries = parsed;

  const w = document.getElementById('stagedSmsWrap');
  const l = document.getElementById('stagedSmsList');
  setVisible(w, true);
  l.innerHTML = parsed.map((it, i) => `
    <label class="sms-staged-row">
      <div class="sms-staged-row__left">
        <input type="checkbox" data-stage-idx="${i}" checked class="accent-saffron"/>
        <div class="min-w-0">
          <div class="sms-staged-row__title">${escapeHtml(it.title)}</div>
          <div class="sms-staged-row__meta">${escapeHtml(CATEGORY_MAP[it.category]?.label || it.category)} &bull; ${escapeHtml(it.method)} &bull; ${escapeHtml(it.date)}</div>
        </div>
      </div>
      <span class="sms-staged-row__amt ${it.type === 'income' ? 'text-income' : 'text-expense'}">${it.type === 'income' ? '+' : '-'}${fmtINR(it.amount)}</span>
    </label>
  `).join('');

  l.querySelectorAll('[data-stage-idx]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.stagedSmsEntries[Number(cb.dataset.stageIdx)].selected = cb.checked;
    });
  });
}

function exportScopedCsv() {
  if (!state.computed) return;
  const rowsData = getFilteredLedgerTxs(state.computed);
  if (!rowsData.length) return showToast('No transactions to export.', 'error');

  const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
  const cell = v => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };

  const csv = [
    ['Date', 'Title', 'Type', 'Amount_INR', 'Category', 'Account', 'To_Account', 'Method', 'Notes'].join(','),
    ...rowsData.map(t => [
      t.date,
      t.title,
      t.type,
      t.amount,
      t.type === 'transfer' ? 'Self-Transfer' : (CATEGORY_MAP[t.category]?.label || t.category),
      map[resolveAccountId(t)] || '',
      t.type === 'transfer' ? (map[t.toAccountId] || '') : '',
      t.method || '',
      t.notes || '',
    ].map(cell).join(',')),
  ].join('\n');

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = `ledgercloud_${state.ledgerId || 'export'}_${todayLocalYMD()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'} to CSV.`);
}

/* ============================================================================
   11. EVENT WIRING (Swipe Scrubber, Momentum Snap, Keyboard & Modals)
   ============================================================================ */
function wireEvents() {
  // Login Screen
  document.getElementById('authLedgerId').addEventListener('input', e => {
    const r = e.target.value.trim().toLowerCase().replace(/@ledger\.com$/, '');
    document.getElementById('authEmailPreview').textContent = r
      ? `Will sign in as ${r}@${LEDGER_EMAIL_DOMAIN}`
      : 'e.g. aarav → aarav@ledger.com';
  });

  document.getElementById('togglePasswordBtn').addEventListener('click', e => {
    const i = document.getElementById('authPassword');
    i.type = i.type === 'password' ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-pressed', String(i.type === 'text'));
  });

  document.getElementById('authForm').addEventListener('submit', handleAuthSubmit);
  document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
  document.getElementById('signOutBtnMobile')?.addEventListener('click', handleSignOut);
  document.getElementById('emptyStartAccBtn').addEventListener('click', openAccountsModal);

  // Scope & Granularity
  document.getElementById('chartAccountSelect').addEventListener('change', e => {
    state.selectedAccountId = e.target.value;
    state.lastScrubIdx = -1;
    state.pinnedScrubIdx = null;
    state.inOutPinnedIdx = null;
    state.inOutLastScrubIdx = -1;
    state.pinnedChartAccId = null;
    state.hoveredChartAccId = null;
    renderAll();
  });

  document.querySelectorAll('.granularity-btn').forEach(b => {
    b.addEventListener('click', () => {
      state.granularity = b.dataset.granularity;
      state.lastScrubIdx = -1;
      state.pinnedScrubIdx = null;
      state.inOutPinnedIdx = null;
      state.inOutLastScrubIdx = -1;
      renderAll();
    });
  });

  // 60fps Center-Locked Swipe Scrubber (Pointer Drag + Tap-to-Center + Momentum Snap + Wheel + Keys)
  const cb = document.getElementById('balanceChartContainer');
  let activePointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTx = 0;
  let hasMovedHoriz = false;
  let lastMoveX = 0;
  let lastMoveTime = 0;
  let velocityX = 0;

  cb.addEventListener('pointerdown', e => {
    const m = cb._chartMeta;
    if (!m?.pts.length) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // Cancel any running snap animation immediately when grabbed
    if (state.snapAnimId) {
      cancelAnimationFrame(state.snapAnimId);
      state.snapAnimId = null;
    }

    activePointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartTx = m.currentTx;
    lastMoveX = e.clientX;
    lastMoveTime = performance.now();
    velocityX = 0;
    hasMovedHoriz = false;

    if (e.pointerType === 'mouse') {
      cb.classList.add('is-dragging');
      try { cb.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  cb.addEventListener('pointermove', e => {
    if (activePointerId !== e.pointerId) return;
    const m = cb._chartMeta;
    if (!m?.pts.length) return;

    const dxPx = e.clientX - dragStartX;
    const dyPx = e.clientY - dragStartY;

    if (!hasMovedHoriz) {
      if (Math.abs(dxPx) < 5 && Math.abs(dyPx) < 5) return;
      // If user is clearly scrolling vertically on touch, release drag so page scrolls smoothly
      if (e.pointerType !== 'mouse' && Math.abs(dyPx) > Math.abs(dxPx) * 1.2) {
        activePointerId = null;
        return;
      }
      hasMovedHoriz = true;
      cb.classList.add('is-dragging');
      try { cb.setPointerCapture(e.pointerId); } catch (_) {}
    }

    const now = performance.now();
    const dt = Math.max(1, now - lastMoveTime);
    const scale = m.W / Math.max(1, cb.getBoundingClientRect().width);
    velocityX = ((e.clientX - lastMoveX) * scale) / dt;
    lastMoveX = e.clientX;
    lastMoveTime = now;

    // Apply soft rubber-band resistance past first/last bucket
    let rawTx = dragStartTx + dxPx * scale;
    if (rawTx > m.maxTx) rawTx = m.maxTx + (rawTx - m.maxTx) * 0.25;
    else if (rawTx < m.minTx) rawTx = m.minTx + (rawTx - m.minTx) * 0.25;

    applyChartSlideFrame(rawTx, false, true);
  });

  const finishDrag = (e) => {
    if (activePointerId !== e.pointerId) return;
    const wasDrag = hasMovedHoriz;
    activePointerId = null;
    hasMovedHoriz = false;
    cb.classList.remove('is-dragging');
    try { cb.releasePointerCapture(e.pointerId); } catch (_) {}

    const m = cb._chartMeta;
    if (!m?.pts.length) return;

    if (!wasDrag) {
      // Quick tap: jump directly to whichever bucket was tapped
      const rect = cb.getBoundingClientRect();
      const tapSvgX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W;
      const tappedIdx = Math.round((tapSvgX - m.currentTx) / m.spacing);
      animateChartToIndex(tappedIdx, 260);
      return;
    }

    // Flick momentum + auto-snap to nearest bucket
    const projectedTx = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + velocityX * 95));
    const snapIdx = Math.max(0, Math.min(m.pts.length - 1, Math.round((m.centerX - projectedTx) / m.spacing)));
    animateChartToIndex(snapIdx, 240);
  };

  cb.addEventListener('pointerup', finishDrag);
  cb.addEventListener('pointercancel', finishDrag);

  // Desktop keyboard arrows
  cb.addEventListener('keydown', e => {
    const m = cb._chartMeta;
    if (!m?.pts.length) return;
    const cur = state.pinnedScrubIdx ?? (m.pts.length - 1);
    if (e.key === 'ArrowLeft' && cur > 0) {
      e.preventDefault();
      animateChartToIndex(cur - 1, 220);
    } else if (e.key === 'ArrowRight' && cur < m.pts.length - 1) {
      e.preventDefault();
      animateChartToIndex(cur + 1, 220);
    }
  });

  // Trackpad horizontal scroll support on desktop
  let wheelTimer = null;
  cb.addEventListener('wheel', e => {
    const m = cb._chartMeta;
    if (!m?.pts.length || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
    const nextTx = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx - e.deltaX * 0.7));
    applyChartSlideFrame(nextTx, false, true);
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => {
      const snapIdx = Math.round((m.centerX - m.currentTx) / m.spacing);
      animateChartToIndex(snapIdx, 200);
    }, 110);
  }, { passive: false });

  // Responsive SVG ResizeObserver
  if (typeof ResizeObserver !== 'undefined') {
    let raf;
    const ro = new ResizeObserver(() => {
      if (!state.computed) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        renderBalanceTrendChart(state.computed);
        renderInOutBarChart(state.computed);
      });
    });
    ro.observe(cb);
    ro.observe(document.getElementById('inOutChartContainer'));
  }

  // Smart SMS Import Drawer
  const toggleSms = f => {
    const d = document.getElementById('smsImportDrawer');
    const o = typeof f === 'boolean' ? f : !d.classList.contains('open');
    d.classList.toggle('open', o);
    d.setAttribute('aria-hidden', String(!o));
    document.getElementById('toggleSmsImportBtn')?.setAttribute('aria-expanded', String(o));
    if (o) syncMasterScopeControls();
  };
  document.getElementById('toggleSmsImportBtn').addEventListener('click', () => toggleSms());
  document.getElementById('closeSmsImportBtn').addEventListener('click', () => toggleSms(false));
  document.getElementById('runSmsImportBtn').addEventListener('click', runSmsImportParse);
  document.getElementById('discardStagedBtn').addEventListener('click', () => {
    state.stagedSmsEntries = [];
    setVisible(document.getElementById('stagedSmsWrap'), false);
  });
  document.getElementById('commitStagedBtn').addEventListener('click', async () => {
    if (!state.accounts.length) return openAccountsModal();
    const picked = state.stagedSmsEntries.filter(i => i.selected && i.amount > 0);
    if (!picked.length) return showToast('Select at least one entry.', 'error');
    const targetAcc = document.getElementById('smsImportAccountSelect').value || getInheritedAccountId();
    try {
      await saveTransactionsBatch(picked.map((it, i) => ({
        ...it,
        id: `tx_${Date.now()}_${i}`,
        accountId: targetAcc,
        notes: 'Imported via SMS',
      })));
      state.stagedSmsEntries = [];
      setVisible(document.getElementById('stagedSmsWrap'), false);
      document.getElementById('smsImportInput').value = '';
      toggleSms(false);
      showToast(`Imported ${picked.length} entr${picked.length === 1 ? 'y' : 'ies'}.`);
    } catch (err) {
      showToast(`Import failed: ${err?.message || 'Try again.'}`, 'error');
    }
  });

  // Dashboard Buttons & Ledger Filters
  document.getElementById('openAddTxBtn').addEventListener('click', () => openTxModal());
  document.getElementById('openAccountsModalBtn').addEventListener('click', openAccountsModal);
  document.getElementById('openBudgetsModalBtn').addEventListener('click', openBudgetsModal);
  document.getElementById('exportCsvBtn').addEventListener('click', exportScopedCsv);

  const clr = () => { state.selectedCategoryFilter = null; renderAll(); };
  document.getElementById('clearCategoryFilterBtn').addEventListener('click', clr);
  document.getElementById('donutClearFilterBtn').addEventListener('click', clr);

  document.querySelectorAll('.ledger-type-btn').forEach(b => b.addEventListener('click', () => {
    state.ledgerTypeFilter = b.dataset.ledgerType;
    renderAll();
  }));
  document.getElementById('ledgerSearchInput').addEventListener('input', e => {
    state.ledgerSearch = e.target.value;
    if (state.computed) renderLedger(state.computed);
  });

  // Modals: Close, Backdrop, Escape & Tab Focus Trap
  document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
  ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      if (e.target.id === id) closeModal(id);
    });
  });

  document.addEventListener('keydown', e => {
    if (!state.modalStack.length) return;
    const top = state.modalStack[state.modalStack.length - 1];
    if (e.key === 'Escape') {
      closeModal(top.id);
      return;
    }
    if (e.key === 'Tab') {
      const modalEl = document.getElementById(top.id);
      if (!modalEl) return;
      const focusables = getFocusableElements(modalEl);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Password Confirmation & Bank Details
  document.getElementById('confirmPasswordForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pwd = document.getElementById('confirmPasswordInput').value;
    const err = document.getElementById('confirmPasswordError');
    const btn = document.getElementById('confirmPasswordSubmitBtn');
    if (!pwd) {
      err.textContent = 'Enter your password.';
      setVisible(err, true);
      return;
    }
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      await reauthenticateWithCredential(state.user, EmailAuthProvider.credential(state.user.email, pwd));
      const cb2 = state.pendingPasswordCallback;
      closeModal('confirmPasswordModal');
      if (cb2) cb2();
    } catch (_) {
      err.textContent = 'Incorrect password. Please try again.';
      setVisible(err, true);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Verify';
    }
  });

  // Jump from Unlocked Viewer directly into Unlocked Edit Mode
  document.getElementById('bankDetailsEditBtn').addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === state.viewingBankAccId);
    closeModal('bankDetailsModal');
    if (a) populateAccountEditForm(a, true);
  });

  // Unlock Bank Details Inside Edit Account Form (fetches /secrets/details on demand)
  document.getElementById('unlockEditBankDetailsBtn').addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
    if (a) {
      requestPasswordConfirmation(`Enter password to edit details for ${a.name}.`, () => {
        state.unlockedEditAccId = a.id;
        syncBankDetailsEditLockUI(a);
      });
    }
  });

  // Transaction Form
  document.querySelectorAll('.tx-type-tab').forEach(b => b.addEventListener('click', () => setTxModalType(b.dataset.txType)));
  document.getElementById('txForm').addEventListener('submit', async e => {
    e.preventDefault();
    const amount = Number(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value;
    const title = document.getElementById('txTitle').value.trim();
    const accountId = document.getElementById('txAccount').value;
    const toAccountId = document.getElementById('txToAccount').value;

    if (!amount || amount <= 0 || !date || !title) return showToast('Fill amount, date, and description.', 'error');
    if (date > todayLocalYMD()) return showToast('Date cannot be in the future.', 'error');
    if (state.txModalType === 'transfer' && (state.accounts.length < 2 || accountId === toAccountId)) {
      return showToast('Choose two different accounts.', 'error');
    }

    const editId = document.getElementById('txEditId').value;
    try {
      await saveTransaction({
        id: editId || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        date,
        title,
        type: state.txModalType,
        amount,
        category: state.txModalCategory,
        accountId,
        toAccountId: state.txModalType === 'transfer' ? toAccountId : null,
        method: document.getElementById('txMethod').value,
        notes: document.getElementById('txNotes').value.trim(),
      });
      closeModal('txModal');
      showToast(editId ? 'Entry updated.' : 'Entry logged.');
    } catch (err) {
      showToast(`Save failed: ${err?.message || 'Try again.'}`, 'error');
    }
  });

  document.getElementById('confirmDeleteTxBtn').addEventListener('click', async () => {
    if (!state.pendingDeleteTxId) return;
    try {
      await deleteTransaction(state.pendingDeleteTxId);
      state.pendingDeleteTxId = null;
      closeModal('confirmDeleteTxModal');
      showToast('Transaction deleted.');
    } catch (err) {
      showToast(`Delete failed: ${err?.message || 'Try again.'}`, 'error');
    } finally {
      btn.disabled = false;
    }
  });

  // Account Form & Safe Delete
  document.querySelectorAll('.bal-mode-btn').forEach(b => b.addEventListener('click', () => setAccBalanceMode(b.dataset.balMode)));
  document.getElementById('accBalanceInput').addEventListener('input', updateAccountBalanceFormulaPreview);
  document.getElementById('accType').addEventListener('change', syncAccountTypePanels);
  document.getElementById('accCreditLimit').addEventListener('input', updateCreditCardFormulaPreview);
  document.getElementById('accCardUsed').addEventListener('input', updateCreditCardFormulaPreview);
  document.getElementById('accCardLast4').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });
  document.getElementById('accColorCustom').addEventListener('input', e => {
    state.accSelectedColor = e.target.value;
    state.accColorTouched = true;
    renderAccountLogoAndColorPickers();
  });
  document.getElementById('accIfsc').addEventListener('input', e => {
    maybeAutoSuggestFromIfsc(e.target.value);
  });
  document.getElementById('resetAccFormBtn').addEventListener('click', resetAccountForm);

  document.getElementById('accountForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('accName').value.trim();
    const type = document.getElementById('accType').value;
    const rawBal = document.getElementById('accBalanceInput').value.trim();
    const entered = Number(rawBal);
    if (!name || rawBal === '' || isNaN(entered)) return showToast('Enter a valid name and balance.', 'error');

    const editId = document.getElementById('accEditId').value;
    const existing = editId ? state.accounts.find(a => a.id === editId) : null;
    const st = editId ? computeAccountLiveStats(editId) : { net: 0 };
    const canSave = !editId || state.unlockedEditAccId === editId;

    const ifscVal = canSave ? document.getElementById('accIfsc').value.trim().toUpperCase() : (existing?.ifscCode || '');
    if (ifscVal && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscVal)) {
      return showToast('Enter a valid 11-character IFSC code (e.g., HDFC0000123).', 'error');
    }

    try {
      await saveAccount({
        id: editId || `acc_${Date.now()}`,
        name,
        type,
        openingBalance: state.accBalanceMode === 'current' ? entered - st.net : entered,
        createdAt: existing?.createdAt || Date.now(),
        accountNumber: canSave ? document.getElementById('accNumber').value.trim() : (existing?.accountNumber || ''),
        ifscCode: ifscVal,
        branch: canSave ? document.getElementById('accBranch').value.trim() : (existing?.branch || ''),
      });
      resetAccountForm();
      renderAccountsManagerList();
      showToast(editId ? 'Account updated.' : `Added "${name}".`);
    } catch (err) {
      showToast(`Account save failed: ${err?.message || 'Try again.'}`, 'error');
    }

    if (writingNewOrChangedSecret && !isClientReauthFresh()) {
      requestPasswordConfirmation('Confirm your password to save bank details to the secure vault.', () => performSave());
      return;
    }

    await performSave();
  });

  document.getElementById('cancelDeleteAccBtn').addEventListener('click', () => {
    state.pendingDeleteAccId = null;
    setVisible(document.getElementById('deleteAccountGuard'), false);
  });

  document.getElementById('confirmDeleteAccBtn').addEventListener('click', async () => {
    const id = state.pendingDeleteAccId;
    const target = document.getElementById('reassignTargetSelect').value || null;
    if (!id) return;
    try {
      await deleteAccountWithReassign(id, target);
      if (document.getElementById('accEditId').value === id) resetAccountForm();
      state.pendingDeleteAccId = null;
      setVisible(document.getElementById('deleteAccountGuard'), false);
      renderAccountsManagerList();
      showToast('Account removed.');
    } catch (err) {
      showToast(`Could not remove account: ${err?.message || 'Try again.'}`, 'error');
    }
    await runDelete();
  });

  // Budgets Form
  document.getElementById('budgetsForm').addEventListener('submit', async e => {
    e.preventDefault();
    const next = {};
    document.querySelectorAll('[data-budget-cat]').forEach(i => {
      const v = Number(i.value);
      if (v > 0) next[i.dataset.budgetCat] = v;
    });
    try {
      await saveBudgetsMap(next);
      closeModal('budgetsModal');
      showToast('Monthly budget caps saved.');
    } catch (err) {
      showToast(`Budget save failed: ${err?.message || 'Try again.'}`, 'error');
    }
  });
}

window.addEventListener('load', () => {
  wireEvents();
  initFirebaseApp();
}

if (document.readyState === 'complete') {
  bootApp();
} else {
  window.addEventListener('load', bootApp);
}
