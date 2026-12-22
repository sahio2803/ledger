/* ============================================================================
   LedgerCloud — Complete Firebase Auth/Firestore Application Module
   - On-demand password-gated vault: /accounts/{id}/secrets/details
     (raw A/C Number, IFSC Code, and Branch never download on login)
   - Credit cards store only last 4 digits (cardLast4) + creditLimit
   - Local bank logos (./assets/banks/*.svg) with CSP-safe inline fallbacks
   - Multi-line All Accounts chart + Spotlight swipeable In/Out bar chart
   - Rolling hero odometer dial, grouped Today/Yesterday ledger, Donut tail
     grouping, and scroll fade masks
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

/* ----------------------------------------------------------------------------
   1. FIREBASE CONFIG & CONSTANTS
   ---------------------------------------------------------------------------- */
const MANUAL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
  authDomain: "loyalty-4ddb6.firebaseapp.com",
  projectId: "loyalty-4ddb6",
  appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
};

const LEDGER_APP_ID = "ledgercloud-app";
const LEDGER_EMAIL_DOMAIN = "ledger.com";

// Client buffer (4 min) matching the 5-min server auth_time window in firestore.rules
const REAUTH_FRESH_WINDOW_MS = 4 * 60 * 1000;

// Local Bank SVG logos (./assets/banks/*.svg) with CSP-safe inline fallback metadata
const BANK_LOGOS = [
  { id: 'none',  label: 'Default', abbr: 'BK', defaultColor: '#94A3B8', src: null },
  { id: 'hdfc',  label: 'HDFC',    abbr: 'H',  defaultColor: '#3B82F6', src: './assets/banks/hdfc.svg' },
  { id: 'sbi',   label: 'SBI',     abbr: 'S',  defaultColor: '#0EA5E9', src: './assets/banks/sbi.svg' },
  { id: 'kotak', label: 'Kotak',   abbr: 'K',  defaultColor: '#EF4444', src: './assets/banks/kotak.svg' },
  { id: 'hsbc',  label: 'HSBC',    abbr: 'HS', defaultColor: '#F43F5E', src: './assets/banks/hsbc.svg' },
  { id: 'icici', label: 'ICICI',   abbr: 'IC', defaultColor: '#F97316', src: './assets/banks/icici.svg' },
  { id: 'cash',  label: 'Cash',    abbr: '₹',  defaultColor: '#10B981', src: null },
  { id: 'card',  label: 'Card',    abbr: 'CC', defaultColor: '#8B5CF6', src: null },
];
const BANK_LOGO_MAP = Object.fromEntries(BANK_LOGOS.map(b => [b.id, b]));

// First 4 letters of Indian IFSC auto-suggest the bank logo & brand color
const IFSC_BANK_MAP = {
  HDFC: { logo: 'hdfc',  color: '#3B82F6' },
  SBIN: { logo: 'sbi',   color: '#0EA5E9' },
  KKBK: { logo: 'kotak', color: '#EF4444' },
  HSBC: { logo: 'hsbc',  color: '#F43F5E' },
  ICIC: { logo: 'icici', color: '#F97316' },
};

const ACCOUNT_COLORS = [
  '#3B82F6', '#0EA5E9', '#10B981', '#14B8A6', '#F97316',
  '#EF4444', '#F43F5E', '#EC4899', '#8B5CF6', '#EAB308',
];

const DEFAULT_SERIES_COLORS = [
  '#3B82F6', '#10B981', '#A855F7', '#06B6D4', '#EC4899',
  '#EAB308', '#14B8A6', '#F97316', '#EF4444', '#84CC16',
];

// 22-hue category palette (17 expense, 5 income) with inline SVG icon paths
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

/* ----------------------------------------------------------------------------
   2. HELPERS (Visibility, Dates, INR Formatting, Masking, Copy, Toasts, Dial)
   ---------------------------------------------------------------------------- */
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

function formatLedgerDateHeading(ymd) {
  const today = new Date();
  const todayYMD = toLocalYMD(today);
  if (ymd === todayYMD) return 'Today';
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  if (ymd === toLocalYMD(yesterday)) return 'Yesterday';
  return fmtShortDate(ymd);
}

// Updates subtle alpha fade masks on horizontally scrollable strips
function updateHorizontalScrollHint(el) {
  if (!el) return;
  const maxScroll = el.scrollWidth - el.clientWidth;
  if (maxScroll <= 2) {
    el.classList.remove('has-overflow-left', 'has-overflow-right');
    return;
  }
  el.classList.toggle('has-overflow-left', el.scrollLeft > 4);
  el.classList.toggle('has-overflow-right', el.scrollLeft < maxScroll - 4);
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
  if (clean.length <= 4) return 'xxxx';
  const tail = clean.slice(-4).replace(/[^0-9A-Za-z]/g, '');
  return tail.length === 4 ? `xxx${tail}` : 'xxxx';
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

// SVG helper for grounded bars (flat bottom flush on ₹0 baseline, rounded top corners only)
function topRoundedBarPath(x, y, w, h, r = 5) {
  if (h <= 0) return '';
  const rad = Math.min(r, w / 2, h);
  const bottom = y + h;
  return `M ${x.toFixed(2)} ${bottom.toFixed(2)} `
    + `L ${x.toFixed(2)} ${(y + rad).toFixed(2)} `
    + `Q ${x.toFixed(2)} ${y.toFixed(2)} ${(x + rad).toFixed(2)} ${y.toFixed(2)} `
    + `L ${(x + w - rad).toFixed(2)} ${y.toFixed(2)} `
    + `Q ${(x + w).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + rad).toFixed(2)} `
    + `L ${(x + w).toFixed(2)} ${bottom.toFixed(2)} Z`;
}

// Mechanical rolling odometer dial for the hero rupee readout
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

/* ----------------------------------------------------------------------------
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
  expandMinorCats: false,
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
  hoveredChartAccId: null,
  pinnedChartAccId: null,
  inOutPinnedIdx: null,
  inOutLastScrubIdx: -1,
  inOutSnapAnimId: null,
  modalStack: [],
};

// Temporary viewer-only secret cache wiped immediately when modal closes
let transientViewerSecrets = null;

/* ----------------------------------------------------------------------------
   4. FIREBASE INITIALIZATION & AUTH
   ---------------------------------------------------------------------------- */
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
  if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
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
  state.expandMinorCats = false;
  state.stagedSmsEntries = [];
  state.unlockedEditAccId = null;
  state.viewingBankAccId = null;
  state.pendingPasswordCallback = null;
  state.lastScrubIdx = -1;
  state.pinnedScrubIdx = null;
  state.hoveredChartAccId = null;
  state.pinnedChartAccId = null;
  state.inOutPinnedIdx = null;
  state.inOutLastScrubIdx = -1;
  transientViewerSecrets = null;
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
      showToast('Firestore access denied. Publish the latest firestore.rules.', 'error');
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
    }, (err) => {
      console.error('Budgets sync error:', err);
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

/* ----------------------------------------------------------------------------
   5. FIRESTORE CRUD & ON-DEMAND VAULT (/accounts/{id}/secrets/details)
   ---------------------------------------------------------------------------- */
function accountDocRef(uid, accId) {
  return doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', accId);
}

function accountSecretDocRef(uid, accId) {
  return doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', accId, 'secrets', 'details');
}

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

  if (acc.type === 'Credit Card') {
    payload.creditLimit = Math.max(0, Number(acc.creditLimit) || 0);
    const last4 = String(acc.cardLast4 ?? '').trim();
    if (/^[0-9]{4}$/.test(last4)) payload.cardLast4 = last4;
  }
  return payload;
}

// Fetches /secrets/details ONLY after password verification.
// Automatically migrates legacy inline fields out of old account docs on first unlock.
async function fetchAccountSecretsOnDemand(acc) {
  if (!state.user || !state.db || !acc) {
    return { accountNumber: '', ifscCode: '', branch: '', migrated: false };
  }
  const uid = state.user.uid;
  const secSnap = await getDoc(accountSecretDocRef(uid, acc.id));

  if (secSnap.exists()) {
    const d = secSnap.data() || {};
    return {
      accountNumber: String(d.accountNumber || ''),
      ifscCode: String(d.ifscCode || ''),
      branch: String(d.branch || ''),
      migrated: false,
    };
  }

  // Legacy migration: move old inline bank fields into gated vault and clean main doc
  if (hasLegacyInlineSecrets(acc)) {
    const legacy = {
      accountNumber: String(acc.accountNumber || '').trim(),
      ifscCode: String(acc.ifscCode || '').trim().toUpperCase(),
      branch: String(acc.branch || '').trim(),
    };
    const hasContent = Boolean(legacy.accountNumber || legacy.ifscCode || legacy.branch);
    if (hasContent) {
      const batch = writeBatch(state.db);
      const masked = maskAccountNumber(legacy.accountNumber);
      batch.set(accountSecretDocRef(uid, acc.id), legacy);
      batch.set(
        accountDocRef(uid, acc.id),
        buildSafeAccountPayload(acc, acc, masked, true)
      );
      await batch.commit();
    }
    return { ...legacy, migrated: hasContent };
  }

  return { accountNumber: '', ifscCode: '', branch: '', migrated: false };
}

// Saves main account summary safely and writes/deletes /secrets/details when touchSecrets is true
async function saveAccountWithVault(acc, existing, secretInput, touchSecrets) {
  if (!state.user || !state.db) return;
  const uid = state.user.uid;

  let masked = existing?.maskedAccountNumber || '';
  let hasSecrets = Boolean(existing?.hasSecrets);
  let cleanSecret = null;

  if (touchSecrets) {
    cleanSecret = {
      accountNumber: String(secretInput?.accountNumber ?? '').trim(),
      ifscCode: String(secretInput?.ifscCode ?? '').trim().toUpperCase(),
      branch: String(secretInput?.branch ?? '').trim(),
    };
    hasSecrets = Boolean(cleanSecret.accountNumber || cleanSecret.ifscCode || cleanSecret.branch);
    masked = hasSecrets ? maskAccountNumber(cleanSecret.accountNumber) : '';
  }

  const batch = writeBatch(state.db);
  batch.set(
    accountDocRef(uid, acc.id),
    buildSafeAccountPayload(acc, existing, masked, hasSecrets)
  );

  if (touchSecrets) {
    if (hasSecrets) {
      batch.set(accountSecretDocRef(uid, acc.id), cleanSecret);
    } else if (existing?.hasSecrets) {
      batch.delete(accountSecretDocRef(uid, acc.id));
    }
  }
  await batch.commit();
}

async function deleteAccountWithReassign(deleteId, targetId, deleteSecretDoc) {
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

  if (deleteSecretDoc) {
    ops.push(b => b.delete(accountSecretDocRef(uid, deleteId)));
  }
  ops.push(b => b.delete(accountDocRef(uid, deleteId)));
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
  if (!state.user || !state.db) return;
  await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx));
}

async function saveTransactionsBatch(list) {
  if (!state.user || !state.db || !list.length) return;
  const uid = state.user.uid;
  await commitChunkedOps(
    list.map(tx => b => b.set(doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id), buildTxPayload(tx)))
  );
}

async function deleteTransaction(txId) {
  if (!state.user || !state.db) return;
  await deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
}

async function saveBudgetsMap(map) {
  if (!state.user || !state.db) return;
  const uid = state.user.uid;
  await commitChunkedOps(
    CATEGORIES.filter(c => c.type !== 'income').map(cat => {
      const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'budgets', cat.id);
      const v = Number(map[cat.id]) || 0;
      return v > 0 ? b => b.set(ref, { limit: v }) : b => b.delete(ref);
    })
  );
}

/* ----------------------------------------------------------------------------
   6. ANALYTICS & RECONCILIATION ENGINE
   ---------------------------------------------------------------------------- */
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

  let bankTotalCurrent = 0;
  let cardDueTotal = 0;
  let cardCount = 0;
  const accountSeries = state.accounts.map((acc, idx) => {
    const accOpening = Number(acc.openingBalance) || 0;
    const bucketNets = buckets.map(() => 0);
    let accPriorNet = 0;
    let accTotalNet = 0;

    state.transactions.forEach(tx => {
      const delta = getTxDeltaForScope(tx, acc.id);
      if (delta === 0) return;
      accTotalNet += delta;
      if (tx.date < firstStart) {
        accPriorNet += delta;
      } else if (tx.date <= lastEnd) {
        const bIdx = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
        if (bIdx >= 0) bucketNets[bIdx] += delta;
      }
    });

    let accRunning = accOpening + accPriorNet;
    const closingBalances = bucketNets.map(net => {
      accRunning += net;
      return accRunning;
    });
    const curBal = accOpening + accTotalNet;
    const isCard = isCreditCard(acc);
    if (isCard) {
      cardCount++;
      cardDueTotal += Math.max(0, -curBal);
    } else {
      bankTotalCurrent += curBal;
    }

    return {
      account: acc,
      id: acc.id,
      name: acc.name,
      logoKey: getAccountLogoKey(acc),
      color: getAccountColor(acc, idx),
      isCard,
      closingBalances,
      periodNets: bucketNets,
      currentBalance: curBal,
    };
  });

  if (scopeId !== 'all' || !accountSeries.some(s => s.id === state.pinnedChartAccId)) {
    state.pinnedChartAccId = null;
  }
  if (scopeId !== 'all' || !accountSeries.some(s => s.id === state.hoveredChartAccId)) {
    state.hoveredChartAccId = null;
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

/* ----------------------------------------------------------------------------
   7. RENDERERS
   ---------------------------------------------------------------------------- */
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
    <button type="button" data-acc-chip="all" class="acc-chip acc-chip--all ${state.selectedAccountId === 'all' ? 'is-active' : ''}">
      <div class="acc-chip__head">
        <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
        <span class="acc-chip__type">${state.accounts.length}</span>
      </div>
      <div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allNet)}</span></div>
    </button>
  `;

  state.accounts.forEach((acc, idx) => {
    const st = computeAccountLiveStats(acc.id);
    const color = getAccountColor(acc, idx);
    const logoKey = getAccountLogoKey(acc);
    const maskText = getCardMaskText(acc);
    const badgeHtml = renderBankBadgeHtml(logoKey, color);
    const active = state.selectedAccountId === acc.id;
    const borderStyle = active ? `border-color:${color};box-shadow:0 0 0 1px ${color}66;` : '';

    let bodyHtml = '';
    if (isCreditCard(acc)) {
      const cc = computeCreditCardStats(acc, st);
      const fillClass = cc.rawPct >= 85 ? 'budget-bar__fill--over' : cc.rawPct >= 50 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok';
      bodyHtml = `
        <div class="acc-chip__bal-row">
          <span class="acc-chip__bal ${cc.used > 0 ? 'text-expense' : ''}">${cc.used > 0 ? fmtINR(cc.used) : (cc.overpaid > 0 ? `+${fmtINR(cc.overpaid)}` : '₹0')}</span>
          ${maskText ? `<span class="acc-chip__mask">${escapeHtml(maskText)}</span>` : ''}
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
          ${maskText ? `<span class="acc-chip__mask">${escapeHtml(maskText)}</span>` : ''}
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
  bindBankLogoFallbacks(c);
  updateHorizontalScrollHint(c);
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
  const recLabel = document.getElementById('reconcileSubLabel');
  if (d.scopeId === 'all' && d.cardCount > 0) {
    recLabel.textContent = `Bank ${fmtINR(d.bankTotalCurrent)} ${d.cardDueTotal > 0 ? `− Card Due ${fmtINR(d.cardDueTotal)}` : '• Card Due ₹0'}`;
  } else {
    const singleAcc = d.scopeId !== 'all' ? state.accounts.find(a => a.id === d.scopeId) : null;
    if (singleAcc && isCreditCard(singleAcc)) {
      const cc = computeCreditCardStats(singleAcc, { current: d.currentBalance });
      recLabel.textContent = cc.limit > 0
        ? `Used ${fmtINR(cc.used)} • Avail ${fmtINR(cc.available)} / ${fmtINR(cc.limit)}`
        : `Used ${fmtINR(cc.used)} • Limit not set`;
    } else {
      recLabel.textContent = `Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
    }
  }

  const kpiEyebrow = document.getElementById('kpiSectionEyebrow');
  if (kpiEyebrow) kpiEyebrow.textContent = `${d.rangeName} Cashflow`;
  document.getElementById('kpiIncomeLabel').textContent = 'Income';
  document.getElementById('kpiSpendLabel').textContent = 'Spend';
  document.getElementById('kpiNetLabel').textContent = 'Net Flow';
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

/* ----------------------------------------------------------------------------
   8. CENTER-LOCKED MULTI-LINE BALANCE TREND CHART (Exact Hermite Spline)
   ---------------------------------------------------------------------------- */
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

  const showMultiLines = data.scopeId === 'all' && data.accountSeries.length > 1;
  const singleSeries = data.scopeId !== 'all'
    ? data.accountSeries.find(s => s.id === data.scopeId)
    : null;
  const mainStroke = singleSeries ? singleSeries.color : '#FF9933';

  const vals = buckets.map(b => b.closingBalance);
  const allVals = showMultiLines
    ? [...vals, ...data.accountSeries.flatMap(s => s.closingBalances)]
    : vals;
  const avgVal = vals.reduce((s, v) => s + v, 0) / (vals.length || 1);
  let minV = Math.min(...allVals, avgVal);
  let maxV = Math.max(...allVals, avgVal);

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

  const accountLinesData = showMultiLines
    ? data.accountSeries.map(s => {
        const sPts = s.closingBalances.map((v, i) => ({ x: i * spacing, y: yFor(v), val: v }));
        const sSpline = computeMonotoneSpline(sPts);
        return { ...s, pts: sPts, tangents: sSpline.tangents, path: sSpline.path };
      })
    : [];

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

  const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text data-future-lbl="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`
  ).join('');

  const multiPathsHtml = accountLinesData.map(s => `
    <path class="chart-acc-line" data-line-visual="${escapeHtml(s.id)}"
      d="${s.path}" fill="none" stroke="${escapeHtml(s.color)}"
      stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"
      ${s.isCard ? 'stroke-dasharray="5 4"' : ''} pointer-events="none"/>
    <path data-line-acc="${escapeHtml(s.id)}"
      d="${s.path}" fill="none" stroke="transparent" stroke-width="18"
      stroke-linecap="round" style="cursor:pointer"/>
  `).join('');

  const multiCenterDotsHtml = accountLinesData.map(s => `
    <circle data-center-acc-dot="${escapeHtml(s.id)}"
      cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2"
      fill="${escapeHtml(s.color)}" stroke="#0E131B" stroke-width="1.8"
      opacity="0.88" pointer-events="none"/>
  `).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="sgCurve" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${escapeHtml(mainStroke)}" stop-opacity="0.35"/>
        <stop offset="40%" stop-color="${escapeHtml(mainStroke)}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${escapeHtml(mainStroke)}" stop-opacity="1"/>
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

    <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}"
      stroke="rgba(148,163,184,0.2)" stroke-width="1.2" stroke-dasharray="4 6"/>

    <rect id="scrubPillBg"
      x="${centerX - capW / 2}" y="${pad.top - 6}"
      width="${capW}" height="${plotH + 10}" rx="${capW / 2}"
      fill="rgba(148,163,184,0.13)"/>

    <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      ${multiPathsHtml}
      <path id="totalLineVisual" d="${spline.path}" fill="none" stroke="url(#sgCurve)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>
      ${xLabels}
      ${futureLabels}
    </g>

    <rect x="0" y="0" width="28" height="${H}" fill="url(#leftEdgeFade)" pointer-events="none"/>
    <rect x="${W - 28}" y="0" width="28" height="${H}" fill="url(#rightEdgeFade)" pointer-events="none"/>

    <g id="avgPillGroup">
      <rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0" stroke="#0E131B" stroke-width="2"/>
      <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
    </g>

    ${multiCenterDotsHtml}

    <circle id="scrubDotGlow" cx="${centerX}" cy="${ap.y}" r="13" fill="${escapeHtml(mainStroke)}38" pointer-events="none"/>
    <circle id="scrubDot" cx="${centerX}" cy="${ap.y}" r="7" fill="${escapeHtml(mainStroke)}" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)" pointer-events="none"/>

    <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
      <text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  svg.querySelectorAll('[data-line-acc]').forEach(hit => {
    const accId = hit.dataset.lineAcc;
    hit.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      state.hoveredChartAccId = accId;
      updateChartAccountHighlightUI();
    });
    hit.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoveredChartAccId === accId) state.hoveredChartAccId = null;
      updateChartAccountHighlightUI();
    });
  });

  container._chartMeta = {
    pts,
    tangents: spline.tangents,
    accountLinesData,
    showMultiLines,
    singleAccount: singleSeries?.account || null,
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

  renderChartAccountLegend(accountLinesData);
  applyChartSlideFrame(translateX, true, false);
}

function renderChartAccountLegend(accountLinesData) {
  const legend = document.getElementById('chartAccountLegend');
  if (!legend) return;
  if (!accountLinesData || accountLinesData.length < 2) {
    setVisible(legend, false);
    legend.innerHTML = '';
    setVisible(document.getElementById('chartInspectWrap'), false);
    return;
  }

  setVisible(legend, true);
  legend.innerHTML = `
    <span class="chart-legend-chip" style="border-color:rgba(255,153,51,0.4);color:#FFB366;cursor:default;">
      <span class="chart-legend-chip__line" style="border-top-color:#FF9933;"></span>
      <span>Total</span>
    </span>
    ${accountLinesData.map(s => `
      <button type="button" data-legend-acc="${escapeHtml(s.id)}" class="chart-legend-chip"
        aria-pressed="${state.pinnedChartAccId === s.id}">
        ${renderBankBadgeHtml(s.logoKey, s.color, 'xs')}
        <span class="chart-legend-chip__line ${s.isCard ? 'chart-legend-chip__line--dashed' : ''}" style="border-top-color:${escapeHtml(s.color)};"></span>
        <span>${escapeHtml(s.name)}${s.isCard ? ' (Card)' : ''}</span>
      </button>
    `).join('')}
  `;
  bindBankLogoFallbacks(legend);
  updateHorizontalScrollHint(legend);

  legend.querySelectorAll('[data-legend-acc]').forEach(btn => {
    const accId = btn.dataset.legendAcc;
    btn.addEventListener('click', () => {
      state.pinnedChartAccId = state.pinnedChartAccId === accId ? null : accId;
      updateChartAccountHighlightUI();
    });
    btn.addEventListener('mouseenter', () => {
      state.hoveredChartAccId = accId;
      updateChartAccountHighlightUI();
    });
    btn.addEventListener('mouseleave', () => {
      if (state.hoveredChartAccId === accId) state.hoveredChartAccId = null;
      updateChartAccountHighlightUI();
    });
  });
}

function updateChartAccountHighlightUI() {
  const c = document.getElementById('balanceChartContainer');
  const m = c?._chartMeta;
  const wrap = document.getElementById('chartInspectWrap');
  const banner = document.getElementById('chartInspectBanner');
  if (!m || !m.showMultiLines) {
    setVisible(wrap, false);
    return;
  }

  const focusId = state.hoveredChartAccId || state.pinnedChartAccId;
  const svg = document.getElementById('balanceChartSvg');
  const totalVisual = document.getElementById('totalLineVisual');

  if (totalVisual) {
    totalVisual.style.opacity = focusId ? '0.32' : '1';
  }

  svg?.querySelectorAll('[data-line-visual]').forEach(el => {
    const id = el.dataset.lineVisual;
    const isFocus = focusId === id;
    el.setAttribute('stroke-width', isFocus ? '3.5' : '2.1');
    el.style.opacity = !focusId ? '0.72' : (isFocus ? '1' : '0.18');
  });

  svg?.querySelectorAll('[data-center-acc-dot]').forEach(dot => {
    const id = dot.dataset.centerAccDot;
    const isFocus = focusId === id;
    dot.setAttribute('r', isFocus ? '6.5' : '4.2');
    dot.style.opacity = !focusId ? '0.88' : (isFocus ? '1' : '0.2');
  });

  document.getElementById('chartAccountLegend')?.querySelectorAll('[data-legend-acc]').forEach(btn => {
    const id = btn.dataset.legendAcc;
    const isFocus = focusId === id;
    btn.classList.toggle('is-active', isFocus);
    btn.classList.toggle('is-dimmed', Boolean(focusId && !isFocus));
    btn.setAttribute('aria-pressed', String(state.pinnedChartAccId === id));
    const s = m.accountLinesData.find(x => x.id === id);
    btn.style.borderColor = isFocus && s ? s.color : '';
  });

  if (!focusId || !wrap || !banner) {
    setVisible(wrap, false);
    return;
  }

  const series = m.accountLinesData.find(s => s.id === focusId);
  const idx = Math.max(0, Math.min(m.pts.length - 1, state.lastScrubIdx >= 0 ? state.lastScrubIdx : m.pts.length - 1));
  if (!series || !m.pts[idx]) {
    setVisible(wrap, false);
    return;
  }

  const bucket = m.pts[idx].bucket;
  const isLast = idx === m.pts.length - 1;
  const val = isLast ? series.currentBalance : series.closingBalances[idx];
  const net = series.periodNets[idx] || 0;
  const mask = getCardMaskText(series.account);
  const ccInfo = series.isCard
    ? (() => {
        const cc = computeCreditCardStats(series.account, { current: val });
        return `Used ${fmtINR(cc.used)}${cc.limit > 0 ? ` • ${fmtINR(cc.available, true)} avail` : ''}`;
      })()
    : `${fmtINR(val)} (Net ${net >= 0 ? '+' : ''}${fmtINR(net, true)})`;

  banner.innerHTML = `
    ${renderBankBadgeHtml(series.logoKey, series.color, 'xs')}
    <span class="chart-legend-chip__line ${series.isCard ? 'chart-legend-chip__line--dashed' : ''}" style="border-top-color:${escapeHtml(series.color)};"></span>
    <strong>${escapeHtml(series.name)}${mask ? ` <span class="text-muted">${escapeHtml(mask)}</span>` : ''}</strong>
    <span class="text-muted">&bull; ${escapeHtml(bucket.label)}:</span>
    <strong class="${series.isCard && val < 0 ? 'text-expense' : ''}">${ccInfo}</strong>
    ${state.pinnedChartAccId ? `<button type="button" id="clearChartInspectBtn" class="chart-inspect-pill__clear" aria-label="Clear selected line">&times;</button>` : ''}
  `;
  bindBankLogoFallbacks(banner);
  document.getElementById('clearChartInspectBtn')?.addEventListener('click', () => {
    state.pinnedChartAccId = null;
    updateChartAccountHighlightUI();
  });
  setVisible(wrap, true);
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

  const rawFloatIdx = (m.centerX - tx) / m.spacing;
  const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, rawFloatIdx));
  const idx = Math.round(clampedFloat);
  const p = m.pts[idx];

  const splineY = evalSplineY(m.pts, m.tangents, clampedFloat);
  document.getElementById('scrubDot')?.setAttribute('cy', splineY.toFixed(2));
  document.getElementById('scrubDotGlow')?.setAttribute('cy', splineY.toFixed(2));

  if (m.showMultiLines && m.accountLinesData?.length) {
    const svg = document.getElementById('balanceChartSvg');
    svg?.querySelectorAll('[data-center-acc-dot]').forEach(dot => {
      const s = m.accountLinesData.find(x => x.id === dot.dataset.centerAccDot);
      if (s) dot.setAttribute('cy', evalSplineY(s.pts, s.tangents, clampedFloat).toFixed(2));
    });
  }

  const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24);
  const fadeInner = pillW / 2 + 4;
  const fadeOuter = pillW / 2 + 24;

  document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx], text[data-future-lbl]').forEach(el => {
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
    if (m.singleAccount && isCreditCard(m.singleAccount)) {
      const cc = computeCreditCardStats(m.singleAccount, { current: dv });
      document.getElementById('scrubLabel').textContent = cc.limit > 0
        ? `${p.bucket.label} • Used ${fmtINR(cc.used)} • Avail ${fmtINR(cc.available, true)}`
        : `${p.bucket.label} • Used ${fmtINR(cc.used)}`;
    } else {
      document.getElementById('scrubLabel').textContent =
        `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;
    }

    c.setAttribute('aria-valuenow', String(idx));
    c.setAttribute('aria-valuetext', `${p.bucket.label}: ${formatted}`);
    updateChartAccountHighlightUI();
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
    const eased = 1 - Math.pow(1 - t, 3);
    applyChartSlideFrame(startTx + (endTx - startTx) * eased, t === 1, true);
    if (t < 1) {
      state.snapAnimId = requestAnimationFrame(step);
    } else {
      state.snapAnimId = null;
    }
  };
  state.snapAnimId = requestAnimationFrame(step);
}

/* ---------- INCOME VS OUTFLOW SPOTLIGHT SWIPE BAR CHART ----------
   No vertical pill capsule: bright centered month vs softly faded rest,
   flat-bottomed top-rounded columns grounded on a crisp ₹0 baseline,
   subtle zero-value balance stubs, and clipped Y-axis boundary.        */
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
  let grid = '';
  let yAxisLabels = '';
  for (let g = 0; g <= 3; g++) {
    const r = g / 3;
    const y = pad.top + r * plotH;
    const isBaseline = g === 3;
    grid += isBaseline
      ? `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(148,163,184,0.26)" stroke-width="1"/>`
      : `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(148,163,184,0.1)" stroke-dasharray="3 4"/>`;
    yAxisLabels += `<text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="10.5">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`;
  }

  const activeIdx = (state.inOutPinnedIdx !== null && state.inOutPinnedIdx >= 0 && state.inOutPinnedIdx < buckets.length)
    ? state.inOutPinnedIdx
    : buckets.length - 1;
  const translateX = centerX - activeIdx * spacing;

  const bars = buckets.map((b, i) => {
    const cx = i * spacing;
    const inX = cx - bw - gap / 2;
    const outX = cx + gap / 2;
    const ih = b.income > 0 ? Math.max(4, (b.income / maxVal) * plotH) : 0;
    const oh = b.spend > 0 ? Math.max(4, (b.spend / maxVal) * plotH) : 0;

    // Grounded top-rounded bars for non-zero values; subtle 2.5px stub when ₹0 to keep pair balanced
    const inBar = ih > 0
      ? `<path data-io-in="1" d="${topRoundedBarPath(inX, baseY - ih, bw, ih, 5)}" fill="url(#ioInGrad)"/>`
      : `<rect x="${inX.toFixed(2)}" y="${(baseY - 2.5).toFixed(2)}" width="${bw}" height="2.5" rx="1.25" fill="rgba(16,185,129,0.28)"/>`;
    const outBar = oh > 0
      ? `<path data-io-out="1" d="${topRoundedBarPath(outX, baseY - oh, bw, oh, 5)}" fill="url(#ioOutGrad)"/>`
      : `<rect x="${outX.toFixed(2)}" y="${(baseY - 2.5).toFixed(2)}" width="${bw}" height="2.5" rx="1.25" fill="rgba(244,63,94,0.32)"/>`;

    return `
      <g data-io-group="${i}" style="cursor:pointer">
        <rect x="${cx - spacing / 2}" y="${pad.top}" width="${spacing}" height="${plotH + 38}" fill="transparent"/>
        ${inBar}
        ${outBar}
        <text data-io-axis-idx="${i}" x="${cx}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(b.shortLabel)}</text>
      </g>
    `;
  }).join('');

  const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text data-io-future-lbl="1" x="${(buckets.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" pointer-events="none">${escapeHtml(lbl)}</text>`
  ).join('');

  const pText = buckets[activeIdx].shortLabel;
  const pW = Math.max(54, pText.length * 8 + 22);

  svg.innerHTML = `
    <defs>
      <clipPath id="ioPlotClip">
        <rect x="${pad.left}" y="0" width="${Math.max(10, W - pad.left)}" height="${H}"/>
      </clipPath>
      <linearGradient id="ioInGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#34D399"/>
        <stop offset="100%" stop-color="#10B981"/>
      </linearGradient>
      <linearGradient id="ioOutGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="100%" stop-color="#F43F5E"/>
      </linearGradient>
      <linearGradient id="ioLeftFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#111620" stop-opacity="1"/>
        <stop offset="100%" stop-color="#111620" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="ioRightFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#111620" stop-opacity="0"/>
        <stop offset="100%" stop-color="#111620" stop-opacity="1"/>
      </linearGradient>
    </defs>

    ${grid}

    <g clip-path="url(#ioPlotClip)">
      <g id="inOutSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
        ${bars}
        ${futureLabels}
      </g>
      <rect x="${pad.left}" y="0" width="22" height="${H}" fill="url(#ioLeftFade)" pointer-events="none"/>
      <rect x="${W - 28}" y="0" width="28" height="${H}" fill="url(#ioRightFade)" pointer-events="none"/>
    </g>

    ${yAxisLabels}

    <g id="ioActivePillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="ioActivePillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
      <text id="ioActivePillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  container._ioMeta = {
    buckets,
    W,
    centerX,
    spacing,
    axisY,
    currentTx: translateX,
    minTx: centerX - (buckets.length - 1) * spacing,
    maxTx: centerX,
  };
  container.setAttribute('aria-valuemin', '0');
  container.setAttribute('aria-valuemax', String(buckets.length - 1));

  applyInOutSlideFrame(translateX, true);
}

function applyInOutSlideFrame(tx, forceReadout = false) {
  const c = document.getElementById('inOutChartContainer');
  const m = c?._ioMeta;
  if (!m || !m.buckets.length) return;

  m.currentTx = tx;
  document.getElementById('inOutSlideGroup')?.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);

  const rawIdx = (m.centerX - tx) / m.spacing;
  const clampedFloat = Math.max(0, Math.min(m.buckets.length - 1, rawIdx));
  const idx = Math.round(clampedFloat);
  const b = m.buckets[idx];

  const pillW = Math.max(54, b.shortLabel.length * 8 + 22);
  const fadeInner = pillW / 2 + 4;
  const fadeOuter = pillW / 2 + 22;

  const svg = document.getElementById('inOutChartSvg');

  // Smooth spotlight focus: centered month glows at 1.0 while surrounding months fade softly to 0.26
  svg?.querySelectorAll('g[data-io-group]').forEach(g => {
    const gIdx = Number(g.dataset.ioGroup);
    const distIdx = Math.abs(gIdx - clampedFloat);
    const spotlightOp = Math.max(0.26, 1 - Math.min(1.2, distIdx) * 0.62);
    g.style.opacity = spotlightOp.toFixed(2);
  });

  // Hide axis labels cleanly as they glide behind the fixed center Saffron pill
  svg?.querySelectorAll('text[data-io-axis-idx], text[data-io-future-lbl]').forEach(el => {
    const screenX = Number(el.getAttribute('x')) + tx;
    const dist = Math.abs(screenX - m.centerX);
    let op = 1;
    if (dist <= fadeInner) op = 0;
    else if (dist < fadeOuter) op = (dist - fadeInner) / (fadeOuter - fadeInner);
    el.style.opacity = op.toFixed(2);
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

function animateInOutToIndex(targetIdx, duration = 240) {
  const c = document.getElementById('inOutChartContainer');
  const m = c?._ioMeta;
  if (!m || !m.buckets.length) return;

  const clampedIdx = Math.max(0, Math.min(m.buckets.length - 1, targetIdx));
  state.inOutPinnedIdx = clampedIdx;

  const startTx = m.currentTx;
  const endTx = m.centerX - clampedIdx * m.spacing;

  if (state.inOutSnapAnimId) {
    cancelAnimationFrame(state.inOutSnapAnimId);
    state.inOutSnapAnimId = null;
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || Math.abs(endTx - startTx) < 0.5) {
    applyInOutSlideFrame(endTx, true);
    return;
  }

  const startTime = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    applyInOutSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
    if (t < 1) {
      state.inOutSnapAnimId = requestAnimationFrame(step);
    } else {
      state.inOutSnapAnimId = null;
    }
  };
  state.inOutSnapAnimId = requestAnimationFrame(step);
}

/* ---------- CATEGORY SPENDS DONUT (Auto-groups minor tail slices >7 cats) ---------- */
function renderCategoryDonut(data) {
  const svg = document.getElementById('categoryDonutSvg');
  const legend = document.getElementById('categoryLegendList');
  setVisible(document.getElementById('donutClearFilterBtn'), Boolean(state.selectedCategoryFilter));
  document.getElementById('donutRangeBadge').textContent = data.rangeName;

  const cats = data.rankedCategories;
  const total = cats.reduce((s, c) => s + c.total, 0);

  const R = 82;
  const C = 2 * Math.PI * R;

  if (total <= 0) {
    svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22"/>`;
    document.getElementById('donutCenterLabel').textContent = 'Total Spend';
    document.getElementById('donutCenterLabel').style.color = '';
    document.getElementById('donutCenterAmount').textContent = fmtINR(0);
    document.getElementById('donutCenterSub').textContent = 'No spend yet';
    legend.innerHTML = `<div class="empty-box"><p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p><button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button></div>`;
    document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal());
    return;
  }

  // Keep top distinct categories crisp on the ring; merge 2+ small tail categories into one "Other" slice
  const majorCats = [];
  const minorCats = [];
  cats.forEach((cat, idx) => {
    const pct = (cat.total / total) * 100;
    if (idx < 6 || (idx === 6 && cats.length === 7 && pct >= 2)) {
      majorCats.push(cat);
    } else if (pct >= 2 && majorCats.length < 7 && cats.length <= 8) {
      majorCats.push(cat);
    } else {
      minorCats.push(cat);
    }
  });
  if (minorCats.length === 1) {
    majorCats.push(minorCats.pop());
  }

  const minorTotal = minorCats.reduce((s, c) => s + c.total, 0);
  const selectedIsMinor = Boolean(state.selectedCategoryFilter && minorCats.some(c => c.id === state.selectedCategoryFilter));
  if (selectedIsMinor) state.expandMinorCats = true;

  const slices = minorCats.length >= 2
    ? [...majorCats, { id: '__minor__', label: `Other (${minorCats.length})`, color: '#64748B', total: minorTotal }]
    : majorCats;

  const setCenter = (cid = state.selectedCategoryFilter) => {
    const l = document.getElementById('donutCenterLabel');
    const a = document.getElementById('donutCenterAmount');
    const s = document.getElementById('donutCenterSub');
    if (cid === '__minor__') {
      l.textContent = `Other (${minorCats.length} cats)`;
      l.style.color = '#94A3B8';
      a.textContent = fmtINR(minorTotal);
      s.textContent = `${total > 0 ? Math.round((minorTotal / total) * 100) : 0}% of spend`;
    } else if (cid) {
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
      s.textContent = `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}`;
    }
  };

  let html = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22"/>`;
  let off = 0;

  slices.forEach(slice => {
    const arc = (slice.total / total) * C;
    const gap = slices.length === 1 ? 0 : Math.min(2.4, arc * 0.25);
    const dash = slices.length === 1 ? C : Math.max(1.5, arc - gap);
    const sel = slice.id === '__minor__' ? selectedIsMinor : state.selectedCategoryFilter === slice.id;
    html += `<circle class="donut-slice" tabindex="0" role="button" aria-pressed="${sel}" data-cat-id="${escapeHtml(slice.id)}" cx="110" cy="110" r="${R}" fill="none" stroke="${slice.color}" stroke-width="${sel ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 110 110)" opacity="${state.selectedCategoryFilter && !sel ? 0.28 : 1}"/>`;
    off += arc;
  });

  svg.innerHTML = html;
  setCenter(state.selectedCategoryFilter);

  const toggle = id => {
    if (id === '__minor__') {
      state.expandMinorCats = !state.expandMinorCats;
      renderAll();
      return;
    }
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

  const buildRowHtml = cat => {
    const pct = Math.round((cat.total / total) * 100);
    let bh = '';
    if (cat.budget > 0) {
      const rp = Math.round((cat.monthSpend / cat.budget) * 100);
      const bp = Math.min(100, rp);
      const over = cat.monthSpend > cat.budget;
      bh = `<div class="budget-bar"><div class="budget-bar__meta"><span class="${over ? 'text-expense' : ''}">This Month: ${fmtINR(cat.monthSpend)} / ${fmtINR(cat.budget)}</span><span class="${over ? 'text-expense' : ''}">${rp}%</span></div><div class="budget-bar__track"><div class="budget-bar__fill ${over ? 'budget-bar__fill--over' : bp >= 85 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok'}" style="width:${bp}%"></div></div></div>`;
    }
    return `<button type="button" data-cat-row="${escapeHtml(cat.id)}" class="cat-legend-row ${state.selectedCategoryFilter === cat.id ? 'is-selected' : ''}"><div class="cat-legend-row__top"><div class="cat-legend-row__left"><span class="cat-icon-box" style="background:${cat.color}20;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><div class="min-w-0"><div class="cat-legend-row__name">${escapeHtml(cat.label)}</div><div class="cat-legend-row__share">${pct}% share</div></div></div><div class="cat-legend-row__amt">${fmtINR(cat.total)}</div></div>${bh}</button>`;
  };

  let legendHtml = majorCats.map(buildRowHtml).join('');
  if (minorCats.length >= 2) {
    const minorPct = Math.round((minorTotal / total) * 100);
    legendHtml += `
      <button type="button" id="toggleMinorCatsBtn" class="cat-minor-toggle ${state.expandMinorCats ? 'is-active' : ''}" aria-expanded="${state.expandMinorCats}">
        ${state.expandMinorCats ? `Hide ${minorCats.length} smaller categories` : `Show ${minorCats.length} smaller categories (${minorPct}% • ${fmtINR(minorTotal)})`}
      </button>
    `;
    if (state.expandMinorCats) {
      legendHtml += minorCats.map(buildRowHtml).join('');
    }
  }

  legend.innerHTML = legendHtml;

  document.getElementById('toggleMinorCatsBtn')?.addEventListener('click', () => {
    state.expandMinorCats = !state.expandMinorCats;
    renderCategoryDonut(data);
  });

  legend.querySelectorAll('.cat-legend-row').forEach(b => {
    b.addEventListener('mouseenter', () => setCenter(b.dataset.catRow));
    b.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
    b.addEventListener('click', () => toggle(b.dataset.catRow));
  });
}

/* ---------- TRANSACTIONS LEDGER (Sticky Date Headers & Calm Row Actions) ---------- */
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
  const accColorMap = Object.fromEntries(state.accounts.map((a, idx) => [a.id, getAccountColor(a, idx)]));

  // Group chronologically (filtered list is already sorted newest-first)
  const groups = [];
  filtered.forEach(tx => {
    const key = tx.date || 'unknown';
    let grp = groups[groups.length - 1];
    if (!grp || grp.date !== key) {
      grp = { date: key, txs: [], dayNet: 0, hasFlow: false };
      groups.push(grp);
    }
    grp.txs.push(tx);
    const amt = Math.abs(Number(tx.amount) || 0);
    if (tx.type === 'income') { grp.dayNet += amt; grp.hasFlow = true; }
    else if (tx.type === 'expense') { grp.dayNet -= amt; grp.hasFlow = true; }
  });

  list.innerHTML = groups.map(grp => {
    const heading = formatLedgerDateHeading(grp.date);
    const netHtml = grp.hasFlow
      ? `<span class="ledger-date-header__sum ${grp.dayNet > 0 ? 'text-income' : grp.dayNet < 0 ? 'text-expense' : ''}">${grp.dayNet > 0 ? '+' : ''}${fmtINR(grp.dayNet)}</span>`
      : '';

    const rowsHtml = grp.txs.map(tx => {
      const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other;
      const isT = tx.type === 'transfer';
      const isI = tx.type === 'income';
      const clr = isT ? '#FF9933' : cat.color;
      const path = isT ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon;
      const srcId = resolveAccountId(tx);
      const srcDot = `<span class="acc-dot-inline" style="background:${escapeHtml(accColorMap[srcId] || '#94A3B8')}"></span>`;
      const meta = isT
        ? `${srcDot}${escapeHtml(map[srcId] || 'Account')} → <span class="acc-dot-inline" style="background:${escapeHtml(accColorMap[tx.toAccountId] || '#94A3B8')}"></span>${escapeHtml(map[tx.toAccountId] || 'Account')}`
        : `${escapeHtml(cat.label)} • ${srcDot}${escapeHtml(map[srcId] || 'Account')} • ${escapeHtml(tx.method || 'UPI')}`;

      return `
        <div class="ledger-row">
          <div class="ledger-row__left">
            <span class="ledger-row__icon" style="background:${clr}1c;color:${clr}">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg>
            </span>
            <div class="min-w-0">
              <div class="ledger-row__title">${escapeHtml(tx.title)}</div>
              <div class="ledger-row__meta">${meta}</div>
              ${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}
            </div>
          </div>
          <div class="ledger-row__right">
            <span class="ledger-row__amount ${isT ? 'text-saffron' : isI ? 'text-income' : 'text-expense'}">${isT ? '⇄ ' : isI ? '+' : '-'}${fmtINR(tx.amount)}</span>
            <div class="ledger-row__actions">
              <button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit ${escapeHtml(tx.title)}">
                <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete ${escapeHtml(tx.title)}">
                <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="ledger-date-group">
        <div class="ledger-date-header"><span>${escapeHtml(heading)}</span>${netHtml}</div>
        ${rowsHtml}
      </div>
    `;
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

/* ----------------------------------------------------------------------------
   9. MODALS, FOCUS TRAP & ON-DEMAND PASSWORD-GATED BANK DETAILS VAULT
   ---------------------------------------------------------------------------- */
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
    ['accNumber', 'accIfsc', 'accBranch'].forEach(f => {
      const inp = document.getElementById(f);
      if (inp) inp.value = '';
    });
  }
  if (id === 'bankDetailsModal') {
    state.viewingBankAccId = null;
    transientViewerSecrets = null;
    const body = document.getElementById('bankDetailsBody');
    if (body) body.innerHTML = '';
  }
  if (id === 'confirmPasswordModal') {
    state.pendingPasswordCallback = null;
    const pwdInp = document.getElementById('confirmPasswordInput');
    if (pwdInp) pwdInp.value = '';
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
  document.getElementById('bankDetailsAccSub').textContent = 'Fetched on demand • Cleared from memory when closed';

  const body = document.getElementById('bankDetailsBody');
  body.innerHTML = `<div class="empty-box"><p>Loading secure vault…</p></div>`;
  openModal('bankDetailsModal');

  try {
    const secrets = await fetchAccountSecretsOnDemand(acc);
    if (secrets.migrated) {
      showToast('Moved saved bank details into the password-gated vault.');
    }
    if (state.viewingBankAccId !== acc.id) return;

  body.querySelectorAll('[data-copy-idx]').forEach(b => {
    b.addEventListener('click', () => {
      const r = rows[Number(b.dataset.copyIdx)];
      if (r?.value) copyTextToClipboard(r.value, r.label);
    });

    const rows = [
      ...(isCreditCard(acc) && acc.cardLast4 ? [{ label: 'Card Ending', value: `•••• ${acc.cardLast4}`, mono: true }] : []),
      ...(isCreditCard(acc) && Number(acc.creditLimit) > 0 ? [{ label: 'Max Credit Limit', value: fmtINR(acc.creditLimit), mono: true }] : []),
      { label: 'Account Number', value: secrets.accountNumber || '', mono: true },
      { label: 'IFSC Code', value: secrets.ifscCode || '', mono: true },
      { label: 'Branch', value: secrets.branch || '', mono: false },
    ];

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
    });

    document.getElementById('copyAllBankDetailsBtn')?.addEventListener('click', () => {
      const summary = [
        `Account: ${acc.name}`,
        ...rows.filter(r => r.value).map(r => `${r.label}: ${r.value}`),
      ].join('\n');
      copyTextToClipboard(summary, 'All bank details');
    });
  } catch (err) {
    transientViewerSecrets = null;
    if (err?.code === 'permission-denied') {
      closeModal('bankDetailsModal');
      requestPasswordConfirmation(`Session expired. Confirm password to view ${acc.name}.`, () => openUnlockedBankDetailsModal(acc.id));
      return;
    }
    body.innerHTML = `<div class="error-box">Could not load bank details: ${escapeHtml(err?.message || 'Try again.')}</div>`;
  }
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

/* ---------- ACCOUNT MANAGER, LOGO/COLOR PICKERS & VAULT LOCK UI ---------- */
function updateAccountBalanceFormulaPreview() {
  const editId = document.getElementById('accEditId').value;
  const entered = Number(document.getElementById('accBalanceInput').value) || 0;
  const hint = document.getElementById('accBalanceFormulaHint');
  const net = editId ? computeAccountLiveStats(editId).net : 0;
  if (hint) {
    hint.textContent = state.accBalanceMode === 'current'
      ? `Auto-Calc: Opening (${fmtINR(entered - net)}) = Current (${fmtINR(entered)}) − Net (${fmtINR(net)})`
      : (editId ? `Stored Opening = ${fmtINR(entered)} → Live Balance = ${fmtINR(entered + net)}` : `Stored Opening Balance = ${fmtINR(entered)}`);
  }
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

function syncBankDetailsEditLockUI(acc = null, unlockedSecrets = null) {
  const lb = document.getElementById('accBankLockedBox');
  const fw = document.getElementById('accBankFieldsWrap');
  const statusEl = document.getElementById('accBankVaultStatus');
  const ac = document.getElementById('accNumber');
  const ifsc = document.getElementById('accIfsc');
  const br = document.getElementById('accBranch');

  if (!acc) {
    state.unlockedEditAccId = null;
    setVisible(lb, false);
    setVisible(fw, true);
    setVisible(statusEl, false);
    ac.value = '';
    ifsc.value = '';
    br.value = '';
    return;
  }

  if (state.unlockedEditAccId === acc.id) {
    setVisible(lb, false);
    setVisible(fw, true);
    ac.value = unlockedSecrets?.accountNumber || '';
    ifsc.value = unlockedSecrets?.ifscCode || '';
    br.value = unlockedSecrets?.branch || '';
    statusEl.textContent = 'Unlocked for this edit session — clears automatically when closed.';
    setVisible(statusEl, true);
    return;
  }

  // If no bank details exist yet on this account, let user add them right away
  if (!hasAnyBankDetails(acc)) {
    setVisible(lb, false);
    setVisible(fw, true);
    setVisible(statusEl, false);
    ac.value = '';
    ifsc.value = '';
    br.value = '';
    return;
  }

  // Vaulted/legacy details exist: keep raw values completely out of DOM inputs until unlocked
  ac.value = '';
  ifsc.value = '';
  br.value = '';
  const m = getCardMaskText(acc);
  document.getElementById('accBankLockedHint').textContent = m && !isCreditCard(acc)
    ? `A/C ${m} • Stored in gated vault`
    : 'Saved bank details • Stored in gated vault';
  setVisible(lb, true);
  setVisible(fw, false);
  setVisible(statusEl, false);
}

function renderAccountLogoAndColorPickers() {
  const logoGrid = document.getElementById('accLogoPickerGrid');
  if (logoGrid) {
    logoGrid.innerHTML = BANK_LOGOS.map(b => `
      <button type="button" data-pick-logo="${escapeHtml(b.id)}"
        class="logo-pick-btn ${state.accSelectedLogo === b.id ? 'is-active' : ''}"
        aria-pressed="${state.accSelectedLogo === b.id}">
        ${renderBankBadgeHtml(b.id, state.accSelectedLogo === b.id ? state.accSelectedColor : b.defaultColor)}
        <span>${escapeHtml(b.label)}</span>
      </button>
    `).join('');
    bindBankLogoFallbacks(logoGrid);
    logoGrid.querySelectorAll('[data-pick-logo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pickLogo;
        state.accSelectedLogo = key;
        state.accLogoTouched = true;
        if (!state.accColorTouched && BANK_LOGO_MAP[key]) {
          state.accSelectedColor = BANK_LOGO_MAP[key].defaultColor;
          document.getElementById('accColorCustom').value = state.accSelectedColor;
        }
        renderAccountLogoAndColorPickers();
      });
    });
  }

  const swatches = document.getElementById('accColorSwatches');
  if (swatches) {
    swatches.innerHTML = ACCOUNT_COLORS.map(hex => `
      <button type="button" data-pick-color="${hex}"
        class="color-swatch-btn ${state.accSelectedColor.toLowerCase() === hex.toLowerCase() ? 'is-active' : ''}"
        style="background:${hex};" aria-label="Color ${hex}"
        aria-pressed="${state.accSelectedColor.toLowerCase() === hex.toLowerCase()}"></button>
    `).join('');
    swatches.querySelectorAll('[data-pick-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.accSelectedColor = btn.dataset.pickColor;
        state.accColorTouched = true;
        document.getElementById('accColorCustom').value = state.accSelectedColor;
        renderAccountLogoAndColorPickers();
      });
    });
  }

  const customInp = document.getElementById('accColorCustom');
  if (customInp && /^#[0-9A-Fa-f]{6}$/.test(state.accSelectedColor)) {
    customInp.value = state.accSelectedColor;
  }
}

function updateCreditCardFormulaPreview() {
  const editId = document.getElementById('accEditId').value;
  const limit = Math.max(0, Number(document.getElementById('accCreditLimit').value) || 0);
  const used = Math.max(0, Number(document.getElementById('accCardUsed').value) || 0);
  const avail = Math.max(0, limit - used);
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const net = editId ? computeAccountLiveStats(editId).net : 0;
  const hint = document.getElementById('accCreditFormulaHint');
  if (hint) {
    hint.textContent = editId
      ? `Available ${fmtINR(avail)} (${pct}% used) • Stored Opening = ${fmtINR(-used - net)}`
      : `Available ${fmtINR(avail)}${limit > 0 ? ` (${pct}% used)` : ''} • Stored Debt = ${fmtINR(-used)}`;
  }
}

function syncAccountTypePanels() {
  const isCard = document.getElementById('accType').value === 'Credit Card';
  const stdPanel = document.getElementById('accStandardBalPanel');
  const ccPanel = document.getElementById('accCreditCardPanel');
  const balInp = document.getElementById('accBalanceInput');
  const limInp = document.getElementById('accCreditLimit');

  setVisible(stdPanel, !isCard);
  setVisible(ccPanel, isCard);

  if (isCard) {
    balInp.removeAttribute('required');
    limInp.setAttribute('required', '');
    if (!state.accLogoTouched && state.accSelectedLogo === 'none') {
      state.accSelectedLogo = 'card';
      renderAccountLogoAndColorPickers();
    }
    updateCreditCardFormulaPreview();
  } else {
    balInp.setAttribute('required', '');
    limInp.removeAttribute('required');
    updateAccountBalanceFormulaPreview();
  }
}

function maybeAutoSuggestFromIfsc(ifscValue) {
  const prefix = String(ifscValue || '').trim().toUpperCase().slice(0, 4);
  const match = IFSC_BANK_MAP[prefix];
  if (!match) return;
  let changed = false;
  if (!state.accLogoTouched && state.accSelectedLogo !== match.logo) {
    state.accSelectedLogo = match.logo;
    changed = true;
  }
  if (!state.accColorTouched && state.accSelectedColor.toLowerCase() !== match.color.toLowerCase()) {
    state.accSelectedColor = match.color;
    changed = true;
  }
  if (changed) renderAccountLogoAndColorPickers();
}

function populateAccountEditForm(acc, unlocked = false, unlockedSecrets = null) {
  const idx = state.accounts.findIndex(a => a.id === acc.id);
  const st = computeAccountLiveStats(acc.id);
  document.getElementById('accEditId').value = acc.id;
  document.getElementById('accName').value = acc.name;
  document.getElementById('accType').value = acc.type || 'Savings';
  document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`;
  document.getElementById('accSubmitBtn').textContent = 'Save Changes';
  setVisible(document.getElementById('resetAccFormBtn'), true);

  state.accSelectedColor = getAccountColor(acc, Math.max(0, idx));
  state.accSelectedLogo = getAccountLogoKey(acc);
  state.accColorTouched = Boolean(acc.color);
  state.accLogoTouched = Boolean(acc.bankLogo);
  renderAccountLogoAndColorPickers();

  if (isCreditCard(acc)) {
    const cc = computeCreditCardStats(acc, st);
    document.getElementById('accCardLast4').value = acc.cardLast4 || '';
    document.getElementById('accCreditLimit').value = cc.limit || '';
    document.getElementById('accCardUsed').value = cc.used || 0;
    document.getElementById('accBalanceInput').value = st.opening;
  } else {
    document.getElementById('accCardLast4').value = '';
    document.getElementById('accCreditLimit').value = '';
    document.getElementById('accCardUsed').value = '';
    document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? st.current : st.opening;
  }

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

  list.innerHTML = state.accounts.map((acc, idx) => {
    const st = computeAccountLiveStats(acc.id);
    const color = getAccountColor(acc, idx);
    const logoKey = getAccountLogoKey(acc);
    const maskText = getCardMaskText(acc);
    let subHtml = '';
    if (isCreditCard(acc)) {
      const cc = computeCreditCardStats(acc, st);
      subHtml = `Used: <strong class="${cc.used > 0 ? 'text-expense' : ''}">${fmtINR(cc.used)}</strong> &bull; Avail: ${fmtINR(cc.available)}${cc.limit > 0 ? ` / ${fmtINR(cc.limit)}` : ''}`;
    } else {
      subHtml = `Live: <strong>${fmtINR(st.current)}</strong> &bull; Opening: ${fmtINR(st.opening)}`;
    }
    return `
      <div class="acc-item" style="border-left:3px solid ${escapeHtml(color)};">
        <div class="acc-item__left">
          ${renderBankBadgeHtml(logoKey, color, 'lg')}
          <div class="min-w-0">
            <div class="acc-item__title-row">
              <span class="acc-item__name truncate">${escapeHtml(acc.name)}</span>
              <span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>
              ${maskText ? `<span class="acc-item__mask">${escapeHtml(maskText)}</span>` : ''}
            </div>
            <div class="acc-item__sub">${subHtml}</div>
          </div>
        </div>
        <div class="acc-item__actions">
          ${hasAnyBankDetails(acc) ? `<button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Details</button>` : ''}
          <button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button>
          <button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button>
        </div>
      </div>
    `;
  }).join('');
  bindBankLogoFallbacks(list);

  list.querySelectorAll('[data-view-bank]').forEach(b => b.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === b.dataset.viewBank);
    if (a) {
      requestPasswordConfirmation(`Enter password to load details for ${a.name}.`, () => openUnlockedBankDetailsModal(a.id));
    }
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

/* ----------------------------------------------------------------------------
   10. SMART SMS IMPORT (Indian Dates + Category Guess) & CSV EXPORT
   ---------------------------------------------------------------------------- */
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

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `ledgercloud_${state.ledgerId || 'export'}_${todayLocalYMD()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'} to CSV.`);
}

/* ----------------------------------------------------------------------------
   11. EVENT WIRING
   ---------------------------------------------------------------------------- */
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
    const show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-pressed', String(show));
    e.currentTarget.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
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

  // 60fps Center-Locked Swipe Scrubber (Balance Trend Multi-Line Chart)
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
      if (m.showMultiLines) {
        const hitLine = e.target?.closest?.('[data-line-acc]');
        if (hitLine) {
          const accId = hitLine.dataset.lineAcc;
          state.pinnedChartAccId = state.pinnedChartAccId === accId ? null : accId;
          updateChartAccountHighlightUI();
          return;
        }
      }
      const rect = cb.getBoundingClientRect();
      const tapSvgX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W;
      const tappedIdx = Math.round((tapSvgX - m.currentTx) / m.spacing);
      animateChartToIndex(tappedIdx, 260);
      return;
    }

    const projectedTx = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + velocityX * 95));
    const snapIdx = Math.max(0, Math.min(m.pts.length - 1, Math.round((m.centerX - projectedTx) / m.spacing)));
    animateChartToIndex(snapIdx, 240);
  };

  cb.addEventListener('pointerup', finishDrag);
  cb.addEventListener('pointercancel', finishDrag);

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

  // 60fps Center-Locked Swipe Scrubber (Income vs Outflow Spotlight Bar Chart)
  const ioBox = document.getElementById('inOutChartContainer');
  let ioPointerId = null;
  let ioStartX = 0;
  let ioStartY = 0;
  let ioStartTx = 0;
  let ioMoved = false;
  let ioLastX = 0;
  let ioLastTime = 0;
  let ioVelX = 0;

  ioBox.addEventListener('pointerdown', e => {
    const m = ioBox._ioMeta;
    if (!m?.buckets.length) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
    ioPointerId = e.pointerId;
    ioStartX = e.clientX;
    ioStartY = e.clientY;
    ioStartTx = m.currentTx;
    ioLastX = e.clientX;
    ioLastTime = performance.now();
    ioVelX = 0;
    ioMoved = false;
    if (e.pointerType === 'mouse') {
      ioBox.classList.add('is-dragging');
      try { ioBox.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  ioBox.addEventListener('pointermove', e => {
    if (ioPointerId !== e.pointerId) return;
    const m = ioBox._ioMeta;
    if (!m?.buckets.length) return;
    const dx = e.clientX - ioStartX;
    const dy = e.clientY - ioStartY;
    if (!ioMoved) {
      if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
      if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.2) { ioPointerId = null; return; }
      ioMoved = true;
      ioBox.classList.add('is-dragging');
      try { ioBox.setPointerCapture(e.pointerId); } catch (_) {}
    }
    const now = performance.now();
    const dt = Math.max(1, now - ioLastTime);
    const scale = m.W / Math.max(1, ioBox.getBoundingClientRect().width);
    ioVelX = ((e.clientX - ioLastX) * scale) / dt;
    ioLastX = e.clientX;
    ioLastTime = now;
    let rawTx = ioStartTx + dx * scale;
    if (rawTx > m.maxTx) rawTx = m.maxTx + (rawTx - m.maxTx) * 0.25;
    else if (rawTx < m.minTx) rawTx = m.minTx + (rawTx - m.minTx) * 0.25;
    applyInOutSlideFrame(rawTx, false);
  });

  const finishIoDrag = e => {
    if (ioPointerId !== e.pointerId) return;
    const wasDrag = ioMoved;
    ioPointerId = null;
    ioMoved = false;
    ioBox.classList.remove('is-dragging');
    try { ioBox.releasePointerCapture(e.pointerId); } catch (_) {}
    const m = ioBox._ioMeta;
    if (!m?.buckets.length) return;
    if (!wasDrag) {
      const rect = ioBox.getBoundingClientRect();
      const tapSvgX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W;
      animateInOutToIndex(Math.round((tapSvgX - m.currentTx) / m.spacing), 240);
      return;
    }
    const projectedTx = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + ioVelX * 95));
    animateInOutToIndex(Math.round((m.centerX - projectedTx) / m.spacing), 220);
  };
  ioBox.addEventListener('pointerup', finishIoDrag);
  ioBox.addEventListener('pointercancel', finishIoDrag);

  ioBox.addEventListener('keydown', e => {
    const m = ioBox._ioMeta;
    if (!m?.buckets.length) return;
    const cur = state.inOutPinnedIdx ?? (m.buckets.length - 1);
    if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); animateInOutToIndex(cur - 1, 220); }
    else if (e.key === 'ArrowRight' && cur < m.buckets.length - 1) { e.preventDefault(); animateInOutToIndex(cur + 1, 220); }
  });

  let ioWheelTimer = null;
  ioBox.addEventListener('wheel', e => {
    const m = ioBox._ioMeta;
    if (!m?.buckets.length || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
    applyInOutSlideFrame(Math.max(m.minTx, Math.min(m.maxTx, m.currentTx - e.deltaX * 0.7)), false);
    clearTimeout(ioWheelTimer);
    ioWheelTimer = setTimeout(() => {
      animateInOutToIndex(Math.round((m.centerX - m.currentTx) / m.spacing), 200);
    }, 110);
  }, { passive: false });

  if (typeof ResizeObserver !== 'undefined') {
    let raf;
    const ro = new ResizeObserver(() => {
      if (!state.computed) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        renderBalanceTrendChart(state.computed);
        renderInOutBarChart(state.computed);
        updateHorizontalScrollHint(document.getElementById('accountsStrip'));
        updateHorizontalScrollHint(document.getElementById('chartAccountLegend'));
      });
    });
    ro.observe(cb);
    ro.observe(ioBox);
  }

  // Horizontal scroll fade hints for Accounts Strip & Multi-Line Legend
  const accStripEl = document.getElementById('accountsStrip');
  const legendStripEl = document.getElementById('chartAccountLegend');
  accStripEl?.addEventListener('scroll', () => updateHorizontalScrollHint(accStripEl), { passive: true });
  legendStripEl?.addEventListener('scroll', () => updateHorizontalScrollHint(legendStripEl), { passive: true });

  // Smart SMS Import Drawer
  const toggleSms = (forceOpen) => {
    const d = document.getElementById('smsImportDrawer');
    if (!d) return;
    const o = typeof forceOpen === 'boolean' ? forceOpen : !d.classList.contains('open');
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
    const btn = document.getElementById('commitStagedBtn');
    btn.disabled = true;
    btn.textContent = 'Importing…';
    try {
      await saveTransactionsBatch(picked.map((it, i) => ({
        ...it,
        id: `tx_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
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
    } finally {
      btn.disabled = false;
      btn.textContent = 'Import Selected';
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

  // Password Confirmation (re-authenticates + refreshes ID token auth_time for Firestore rules)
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
    if (!state.user || !state.user.email) {
      err.textContent = 'Session expired. Please sign in again.';
      setVisible(err, true);
      return;
    }
    btn.disabled = true;
    btn.textContent = 'Verifying…';
    try {
      await reauthenticateWithCredential(state.user, EmailAuthProvider.credential(state.user.email, pwd));
      await state.user.getIdToken(true);
      state.lastReauthMs = Date.now();
      const cb2 = state.pendingPasswordCallback;
      closeModal('confirmPasswordModal');
      if (cb2) await cb2();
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
    const cachedSecrets = transientViewerSecrets ? { ...transientViewerSecrets } : null;
    closeModal('bankDetailsModal');
    if (a) {
      populateAccountEditForm(a, true, cachedSecrets);
      document.getElementById('accNumber')?.focus();
    }
  });

  // Unlock Bank Details Inside Edit Account Form (fetches /secrets/details on demand)
  document.getElementById('unlockEditBankDetailsBtn').addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
    if (!a) return;
    requestPasswordConfirmation(`Enter password to load details for ${a.name}.`, async () => {
      try {
        const secrets = await fetchAccountSecretsOnDemand(a);
        if (secrets.migrated) showToast('Moved saved bank details into the password-gated vault.');
        state.unlockedEditAccId = a.id;
        syncBankDetailsEditLockUI(a, secrets);
        document.getElementById('accNumber')?.focus();
      } catch (err) {
        showToast(`Could not unlock details: ${err?.message || 'Try again.'}`, 'error');
      }
    });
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
    const btn = document.getElementById('txSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Saving…';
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
    } finally {
      btn.disabled = false;
      btn.textContent = 'Save Entry';
    }
  });

  document.getElementById('confirmDeleteTxBtn').addEventListener('click', async () => {
    if (!state.pendingDeleteTxId) return;
    const btn = document.getElementById('confirmDeleteTxBtn');
    btn.disabled = true;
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

  // Account Form & Safe Delete (with automatic vault gating)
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
    const isCard = type === 'Credit Card';
    const editId = document.getElementById('accEditId').value;
    const existing = editId ? state.accounts.find(a => a.id === editId) : null;
    const st = editId ? computeAccountLiveStats(editId) : { net: 0 };

    let openingBalance = 0;
    let creditLimit = 0;
    let cardLast4 = '';

    if (isCard) {
      const rawLim = document.getElementById('accCreditLimit').value.trim();
      const rawUsed = document.getElementById('accCardUsed').value.trim();
      creditLimit = Number(rawLim || 0);
      const used = Number(rawUsed || 0);
      cardLast4 = document.getElementById('accCardLast4').value.trim();
      if (!name || isNaN(creditLimit) || creditLimit < 0 || isNaN(used) || used < 0) {
        return showToast('Enter valid card name, max limit, and used amount.', 'error');
      }
      if (cardLast4 && !/^[0-9]{4}$/.test(cardLast4)) {
        return showToast('Card last 4 digits must be exactly 4 numbers.', 'error');
      }
      openingBalance = -used - st.net;
    } else {
      const rawBal = document.getElementById('accBalanceInput').value.trim();
      const entered = Number(rawBal);
      if (!name || rawBal === '' || isNaN(entered)) return showToast('Enter a valid name and balance.', 'error');
      openingBalance = state.accBalanceMode === 'current' ? entered - st.net : entered;
    }

    const canTouchSecrets = !editId || state.unlockedEditAccId === editId || !hasAnyBankDetails(existing);
    const acVal = canTouchSecrets ? document.getElementById('accNumber').value.trim() : '';
    const ifscVal = canTouchSecrets ? document.getElementById('accIfsc').value.trim().toUpperCase() : '';
    const branchVal = canTouchSecrets ? document.getElementById('accBranch').value.trim() : '';

    if (ifscVal && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscVal)) {
      return showToast('Enter a valid 11-character IFSC code (e.g., HDFC0000123).', 'error');
    }

    const secretInput = { accountNumber: acVal, ifscCode: ifscVal, branch: branchVal };
    const writingNewOrChangedSecret = canTouchSecrets && (
      Boolean(acVal || ifscVal || branchVal) || (state.unlockedEditAccId === editId && Boolean(existing?.hasSecrets))
    );
    const needsLegacyMigration = Boolean(existing && hasLegacyInlineSecrets(existing) && !canTouchSecrets);

    const accPayload = {
      id: editId || `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      type,
      openingBalance,
      creditLimit,
      cardLast4,
      color: state.accSelectedColor,
      bankLogo: state.accSelectedLogo,
      createdAt: existing?.createdAt || Date.now(),
    };

    const performSave = async (overrideSecrets = null, overrideTouch = writingNewOrChangedSecret) => {
      const btn = document.getElementById('accSubmitBtn');
      btn.disabled = true;
      btn.textContent = 'Saving…';
      try {
        await saveAccountWithVault(accPayload, existing, overrideSecrets || secretInput, overrideTouch);
        resetAccountForm();
        renderAccountsManagerList();
        showToast(editId ? 'Account updated.' : `Added "${name}".`);
      } catch (err) {
        if (err?.code === 'permission-denied' && (overrideTouch || writingNewOrChangedSecret)) {
          requestPasswordConfirmation('Confirm your password to save bank details to the secure vault.', () => performSave(overrideSecrets, overrideTouch));
          return;
        }
        showToast(`Account save failed: ${err?.message || 'Try again.'}`, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = document.getElementById('accEditId').value ? 'Save Changes' : 'Add Account';
      }
    };

    if (needsLegacyMigration) {
      requestPasswordConfirmation(`Confirm password once to move ${existing.name}'s bank details into the secure vault.`, () => {
        const legacySecrets = {
          accountNumber: String(existing.accountNumber || '').trim(),
          ifscCode: String(existing.ifscCode || '').trim().toUpperCase(),
          branch: String(existing.branch || '').trim(),
        };
        return performSave(legacySecrets, true);
      });
      return;
    }

    if (writingNewOrChangedSecret && !isClientReauthFresh()) {
      requestPasswordConfirmation('Confirm your password to save bank details to the secure vault.', () => performSave());
      return;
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
    const acc = state.accounts.find(x => x.id === id);
    if (!id || !acc) return;

    const runDelete = async () => {
      const btn = document.getElementById('confirmDeleteAccBtn');
      btn.disabled = true;
      btn.textContent = 'Removing…';
      try {
        await deleteAccountWithReassign(id, target, Boolean(acc.hasSecrets));
        if (document.getElementById('accEditId').value === id) resetAccountForm();
        state.pendingDeleteAccId = null;
        setVisible(document.getElementById('deleteAccountGuard'), false);
        renderAccountsManagerList();
        showToast('Account removed.');
      } catch (err) {
        if (err?.code === 'permission-denied' && acc.hasSecrets) {
          requestPasswordConfirmation(`Confirm password to remove "${acc.name}" and its vaulted bank details.`, runDelete);
          return;
        }
        showToast(`Could not remove account: ${err?.message || 'Try again.'}`, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Confirm Delete';
      }
    };

    if (acc.hasSecrets && !isClientReauthFresh()) {
      requestPasswordConfirmation(`Confirm password to remove "${acc.name}" and its vaulted bank details.`, runDelete);
      return;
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

// Boot safely whether loaded before or after window 'load'
function bootApp() {
  wireEvents();
  initFirebaseApp();
}

if (document.readyState === 'complete') {
  bootApp();
} else {
  window.addEventListener('load', bootApp);
}
