// // /* ============================================================================
// //    LedgerCloud — Complete Firebase Auth/Firestore Application Module
// //    - Single clean copy (zero duplicate functions, zero DOM ID mismatches)
// //    - Bank Details Vault (/accounts/{id}/secrets/details): bank accounts only
// //      (hidden & never created on Credit Cards)
// //    - Credit cards store only last 4 digits (cardLast4) + creditLimit
// //    - Password re-auth required to edit existing card Max Limit (5-min auth_time)
// //    - All Accounts chip, hero balance dial & multi-line chart show BANKS & CASH
// //      only — Credit Cards live in their own dedicated chart right after
// //      Income vs Outflow, paired beside the 6-Month Cashflow 2x2 KPI panel
// //    - Card spend curves are SOLID lines (dashes reserved strictly for 30%/70%
// //      CIBIL threshold lines) + per-card [data-card-dot] scrub tracking
// //    - Overdraft transfers allowed with 1211 alert + #1 rank after All Accounts
// //    - Zero-shift reserved-height hover inspection pills
// //    - Local bank logos (./assets/banks/*.svg) with CSP-safe inline fallbacks
// //    - Rolling hero dial, shared 60fps spotlight swipe scrubbers, sticky
// //      Today/Yesterday ledger headers, and Donut tail grouping
// //    ============================================================================ */

// // import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
// // import {
// //   getAuth,
// //   onAuthStateChanged,
// //   signInWithEmailAndPassword,
// //   signOut,
// //   EmailAuthProvider,
// //   reauthenticateWithCredential,
// // } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
// // import {
// //   getFirestore,
// //   collection,
// //   doc,
// //   getDoc,
// //   setDoc,
// //   deleteDoc,
// //   onSnapshot,
// //   writeBatch,
// //   deleteField,
// // } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// // /* ============================================================================
// //    1. FIREBASE CONFIG, BANK LOGOS, COLORS & 22-HUE CATEGORY PALETTE
// //    ============================================================================ */
// // const MANUAL_FIREBASE_CONFIG = {
// //   apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
// //   authDomain: "loyalty-4ddb6.firebaseapp.com",
// //   projectId: "loyalty-4ddb6",
// //   appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
// // };

// // const LEDGER_APP_ID = "ledgercloud-app";
// // const LEDGER_EMAIL_DOMAIN = "ledger.com";
// // const REAUTH_FRESH_WINDOW_MS = 4 * 60 * 1000;

// // const BANK_LOGOS = [
// //   { id: 'none',  label: 'Bank',  src: '',                         short: 'BK', defaultColor: '#3B82F6', ifscPrefix: '' },
// //   { id: 'hdfc',  label: 'HDFC',  src: './assets/banks/hdfc.svg',  short: 'H',  defaultColor: '#3B82F6', ifscPrefix: 'HDFC' },
// //   { id: 'sbi',   label: 'SBI',   src: './assets/banks/sbi.svg',   short: 'S',  defaultColor: '#0EA5E9', ifscPrefix: 'SBIN' },
// //   { id: 'kotak', label: 'Kotak', src: './assets/banks/kotak.svg', short: 'K',  defaultColor: '#EF4444', ifscPrefix: 'KKBK' },
// //   { id: 'hsbc',  label: 'HSBC',  src: './assets/banks/hsbc.svg',  short: 'HS', defaultColor: '#DC2626', ifscPrefix: 'HSBC' },
// //   { id: 'icici', label: 'ICICI', src: './assets/banks/icici.svg', short: 'IC', defaultColor: '#F97316', ifscPrefix: 'ICIC' },
// //   { id: 'cash',  label: 'Cash',  src: '',                         short: '₹',  defaultColor: '#10B981', ifscPrefix: '' },
// //   { id: 'card',  label: 'Card',  src: '',                         short: 'CC', defaultColor: '#8B5CF6', ifscPrefix: '' },
// // ];
// // const BANK_LOGO_MAP = Object.fromEntries(BANK_LOGOS.map(b => [b.id, b]));
// // const IFSC_PREFIX_MAP = Object.fromEntries(BANK_LOGOS.filter(b => b.ifscPrefix).map(b => [b.ifscPrefix, b]));

// // const ACCOUNT_COLORS = [
// //   '#3B82F6', '#0EA5E9', '#10B981', '#14B8A6',
// //   '#8B5CF6', '#EC4899', '#F97316', '#EF4444',
// //   '#EAB308', '#94A3B8',
// // ];

// // const CATEGORIES = [
// //   { id: 'dining',        label: 'Dining & Food',      type: 'expense', color: '#F97316', icon: 'M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3' },
// //   { id: 'groceries',     label: 'Groceries',          type: 'expense', color: '#84CC16', icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0' },
// //   { id: 'housing',       label: 'Rent & Housing',     type: 'expense', color: '#3B82F6', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10' },
// //   { id: 'utilities',     label: 'Utilities',          type: 'expense', color: '#06B6D4', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
// //   { id: 'transport',     label: 'Transit & Cab',      type: 'expense', color: '#EAB308', icon: 'M5 17h14v-5l-2-5H7l-2 5v5zM7 17v2M17 17v2M7.5 14h.01M16.5 14h.01' },
// //   { id: 'fuel',          label: 'Fuel & Auto',        type: 'expense', color: '#D97706', icon: 'M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 10h12M15 7h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2' },
// //   { id: 'shopping',      label: 'Shopping',           type: 'expense', color: '#EC4899', icon: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01' },
// //   { id: 'health',        label: 'Healthcare',         type: 'expense', color: '#EF4444', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
// //   { id: 'entertainment', label: 'Entertainment',      type: 'expense', color: '#A855F7', icon: 'M2 7h20v14H2zM17 2l-5 5-5-5' },
// //   { id: 'subscriptions', label: 'Subscriptions',      type: 'expense', color: '#6366F1', icon: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' },
// //   { id: 'travel',        label: 'Travel',             type: 'expense', color: '#14B8A6', icon: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z' },
// //   { id: 'education',     label: 'Education',          type: 'expense', color: '#8B5CF6', icon: 'M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5' },
// //   { id: 'personal',      label: 'Personal Care',      type: 'expense', color: '#F472B6', icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
// //   { id: 'emi',           label: 'EMI & Loans',        type: 'expense', color: '#FB7185', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
// //   { id: 'insurance',     label: 'Insurance',          type: 'expense', color: '#0EA5E9', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
// //   { id: 'gifts',         label: 'Gifts & Family',     type: 'expense', color: '#E879F9', icon: 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z' },
// //   { id: 'other',         label: 'Other Spend',        type: 'expense', color: '#94A3B8', icon: 'M12 12h.01M19 12h.01M5 12h.01' },
// //   { id: 'salary',        label: 'Salary',             type: 'income',  color: '#10B981', icon: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
// //   { id: 'freelance',     label: 'Freelance',          type: 'income',  color: '#34D399', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
// //   { id: 'investments',   label: 'Dividends',          type: 'income',  color: '#2DD4BF', icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6' },
// //   { id: 'cashback',      label: 'Refunds & Cashback', type: 'income',  color: '#A3E635', icon: 'M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15' },
// //   { id: 'other_income',  label: 'Other Income',       type: 'income',  color: '#4ADE80', icon: 'M12 5v14M5 12h14' },
// // ];
// // const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

// // /* ============================================================================
// //    2. HELPERS (Visibility, Dates, INR, Bank Badges, Clipboard, Toasts, Dial)
// //    ============================================================================ */
// // function setVisible(el, visible) {
// //   if (!el) return;
// //   el.classList.toggle('is-hidden', !visible);
// //   if (visible) el.removeAttribute('hidden');
// //   else el.setAttribute('hidden', '');
// // }

// // function setInspectVisible(wrapEl, show) {
// //   if (!wrapEl) return;
// //   wrapEl.classList.toggle('is-visible', Boolean(show));
// // }

// // function parseLocalYMD(ymd) {
// //   if (!ymd || typeof ymd !== 'string') return new Date();
// //   const parts = ymd.split('-').map(Number);
// //   return (parts.length === 3 && !parts.some(isNaN))
// //     ? new Date(parts[0], parts[1] - 1, parts[2])
// //     : new Date();
// // }

// // function toLocalYMD(d) {
// //   return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// // }

// // function todayLocalYMD() {
// //   return toLocalYMD(new Date());
// // }

// // function formatDateGroupHeader(ymd) {
// //   const today = todayLocalYMD();
// //   const yestDate = new Date();
// //   yestDate.setDate(yestDate.getDate() - 1);
// //   if (ymd === today) return 'Today';
// //   if (ymd === toLocalYMD(yestDate)) return 'Yesterday';
// //   return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
// // }

// // function fmtINR(amount, compact = false) {
// //   const num = Number(amount) || 0;
// //   const sign = num < 0 ? '-' : '';
// //   const abs = Math.abs(num);
// //   if (compact) {
// //     if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
// //     if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
// //     if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}k`;
// //   }
// //   return `${sign}₹${abs.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
// // }

// // function fmtAvgBadgeINR(amount) {
// //   const num = Number(amount) || 0;
// //   const sign = num < 0 ? '-' : '';
// //   const abs = Math.abs(num);
// //   if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2).replace(/\.?0+$/, '')}CR`;
// //   if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2).replace(/\.?0+$/, '')}L`;
// //   if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(2).replace(/\.?0+$/, '')}K`;
// //   return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
// // }

// // function fmtShortDate(ymd) {
// //   return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
// // }

// // function escapeHtml(str) {
// //   return String(str ?? '')
// //     .replace(/&/g, '&amp;')
// //     .replace(/</g, '&lt;')
// //     .replace(/>/g, '&gt;')
// //     .replace(/"/g, '&quot;')
// //     .replace(/'/g, '&#39;');
// // }

// // function isCreditCard(acc) {
// //   return Boolean(acc && acc.type === 'Credit Card');
// // }

// // function getAccountColor(acc) {
// //   if (acc?.color && /^#[0-9A-Fa-f]{6}$/.test(acc.color)) return acc.color;
// //   const logo = BANK_LOGO_MAP[acc?.bankLogo];
// //   if (logo?.defaultColor) return logo.defaultColor;
// //   return isCreditCard(acc) ? '#8B5CF6' : '#3B82F6';
// // }

// // function getAccountMask(acc) {
// //   if (!acc) return '';
// //   if (isCreditCard(acc) && acc.cardLast4) return `•••• ${acc.cardLast4}`;
// //   if (acc.maskedAccountNumber) return acc.maskedAccountNumber;
// //   if (acc.accountNumber) {
// //     const c = String(acc.accountNumber).replace(/[\s-]+/g, '').trim();
// //     return c.length <= 4 ? 'xxxx' : `xxx${c.slice(-4)}`;
// //   }
// //   return '';
// // }

// // function formatAccountDisplayName(acc) {
// //   if (!acc) return 'Account';
// //   const m = getAccountMask(acc);
// //   return m ? `${acc.name} (${m})` : acc.name;
// // }

// // function hasAnySecretsFlag(acc) {
// //   return Boolean(acc && !isCreditCard(acc) && (acc.hasSecrets || acc.accountNumber || acc.ifscCode || acc.branch));
// // }

// // function buildBankBadgeHtml(acc, sizeClass = '') {
// //   const color = getAccountColor(acc);
// //   const logoId = acc?.bankLogo && BANK_LOGO_MAP[acc.bankLogo]
// //     ? acc.bankLogo
// //     : (isCreditCard(acc) ? 'card' : acc?.type === 'Cash' ? 'cash' : 'none');
// //   const logo = BANK_LOGO_MAP[logoId] || BANK_LOGO_MAP.none;
// //   const cls = sizeClass ? `bank-badge ${sizeClass}` : 'bank-badge';
// //   const style = `background:${color}22;color:${color};border-color:${color}44;`;

// //   if (logo.src) {
// //     return `<span class="${cls}" style="${style}"><img src="${escapeHtml(logo.src)}" alt="${escapeHtml(logo.label)}" class="bank-badge__img" /><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(logo.short)}</span></span>`;
// //   }
// //   return `<span class="${cls}" style="${style}"><span class="bank-badge__fallback">${escapeHtml(logo.short)}</span></span>`;
// // }

// // function bindBankLogoFallbacks(root = document) {
// //   root.querySelectorAll('.bank-badge__img').forEach(img => {
// //     if (img.dataset.fbBound) return;
// //     img.dataset.fbBound = '1';
// //     img.addEventListener('error', () => {
// //       img.classList.add('is-hidden');
// //       img.setAttribute('hidden', '');
// //       const fb = img.nextElementSibling;
// //       if (fb) {
// //         fb.classList.remove('is-hidden');
// //         fb.removeAttribute('hidden');
// //       }
// //     });
// //   });
// // }

// // function copyTextToClipboard(text, label = 'Copied') {
// //   const value = String(text ?? '');
// //   const ta = document.createElement('textarea');
// //   ta.value = value;
// //   ta.setAttribute('readonly', '');
// //   ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px;';
// //   document.body.appendChild(ta);
// //   ta.select();
// //   ta.setSelectionRange(0, value.length);
// //   try {
// //     const ok = document.execCommand('copy');
// //     if (ok) showToast(`${label} copied.`);
// //     else showToast('Could not copy to clipboard.', 'error');
// //   } catch (_) {
// //     showToast('Could not copy to clipboard.', 'error');
// //   } finally {
// //     ta.remove();
// //   }
// // }

// // function showToast(message, variant = 'success') {
// //   const c = document.getElementById('toastContainer');
// //   if (!c) return;
// //   const el = document.createElement('div');
// //   el.className = `toast ${variant === 'error' ? 'toast--error' : 'toast--success'}`;
// //   el.textContent = message;
// //   c.appendChild(el);
// //   setTimeout(() => {
// //     el.style.opacity = '0';
// //     el.style.transform = 'translateY(6px)';
// //     setTimeout(() => el.remove(), 220);
// //   }, 4200);
// // }

// // let lastDialText = '';
// // function setHeroDialValue(formattedText, animate = true) {
// //   const container = document.getElementById('scrubValue');
// //   if (!container) return;
// //   if (formattedText === lastDialText && container.querySelector('.dial-visual')) return;

// //   const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// //   const shouldAnimate = animate && !reducedMotion;
// //   container.setAttribute('aria-label', formattedText);

// //   const prevDigits = lastDialText.replace(/\D/g, '');
// //   const nextDigits = formattedText.replace(/\D/g, '');
// //   lastDialText = formattedText;

// //   const existingVisual = container.querySelector('.dial-visual');
// //   const existingTemplate = existingVisual?.dataset.template || '';
// //   const nextTemplate = formattedText.replace(/\d/g, '#');

// //   if (existingVisual && existingTemplate === nextTemplate) {
// //     const strips = existingVisual.querySelectorAll('.dial-strip');
// //     let dIdx = 0;
// //     for (let i = 0; i < formattedText.length; i++) {
// //       const ch = formattedText[i];
// //       if (ch >= '0' && ch <= '9') {
// //         const strip = strips[dIdx++];
// //         if (strip) {
// //           strip.classList.toggle('is-instant', !shouldAnimate);
// //           strip.style.transform = `translate3d(0, ${-Number(ch) * 1.1}em, 0)`;
// //         }
// //       }
// //     }
// //     return;
// //   }

// //   const visual = document.createElement('span');
// //   visual.className = 'dial-visual';
// //   visual.setAttribute('aria-hidden', 'true');
// //   visual.dataset.template = nextTemplate;

// //   const digitStripsToAnimate = [];
// //   let digitCounter = 0;
// //   const totalNextDigits = nextDigits.length;

// //   for (let i = 0; i < formattedText.length; i++) {
// //     const ch = formattedText[i];
// //     if (ch >= '0' && ch <= '9') {
// //       const targetDigit = Number(ch);
// //       const posFromRight = totalNextDigits - 1 - digitCounter;
// //       const prevIdx = prevDigits.length - 1 - posFromRight;
// //       const startDigit = shouldAnimate ? ((prevIdx >= 0) ? Number(prevDigits[prevIdx]) : 0) : targetDigit;
// //       digitCounter++;

// //       const col = document.createElement('span');
// //       col.className = 'dial-col';

// //       const strip = document.createElement('span');
// //       strip.className = 'dial-strip is-instant';
// //       strip.style.transform = `translate3d(0, ${-startDigit * 1.1}em, 0)`;

// //       for (let d = 0; d <= 9; d++) {
// //         const cell = document.createElement('span');
// //         cell.className = 'dial-cell';
// //         cell.textContent = String(d);
// //         strip.appendChild(cell);
// //       }
// //       col.appendChild(strip);
// //       visual.appendChild(col);
// //       if (shouldAnimate) digitStripsToAnimate.push({ strip, targetDigit });
// //     } else {
// //       const sym = document.createElement('span');
// //       sym.className = 'dial-static';
// //       sym.textContent = ch;
// //       visual.appendChild(sym);
// //     }
// //   }

// //   container.innerHTML = '';
// //   container.appendChild(visual);

// //   if (shouldAnimate && digitStripsToAnimate.length) {
// //     requestAnimationFrame(() => {
// //       requestAnimationFrame(() => {
// //         digitStripsToAnimate.forEach(({ strip, targetDigit }) => {
// //           strip.classList.remove('is-instant');
// //           strip.style.transform = `translate3d(0, ${-targetDigit * 1.1}em, 0)`;
// //         });
// //       });
// //     });
// //   }
// // }

// // /* ============================================================================
// //    3. APPLICATION STATE
// //    ============================================================================ */
// // const state = {
// //   firebaseReady: false,
// //   db: null,
// //   auth: null,
// //   user: null,
// //   ledgerId: '',
// //   lastReauthMs: 0,
// //   unsubscribers: [],
// //   authUnsub: null,
// //   accountsLoaded: false,
// //   appId: LEDGER_APP_ID,

// //   accounts: [],
// //   transactions: [],
// //   budgets: {},

// //   selectedAccountId: 'all',
// //   selectedCardId: 'all',
// //   cardChartScale: 'limit',
// //   granularity: 'month',
// //   selectedCategoryFilter: null,
// //   ledgerTypeFilter: 'all',
// //   ledgerSearch: '',

// //   hoveredAccountLineId: null,
// //   pinnedAccountLineId: null,
// //   hoveredCardLineId: null,
// //   pinnedCardLineId: null,
// //   overdraftAlertAccountIds: {},

// //   txModalType: 'expense',
// //   txModalCategory: 'dining',
// //   accBalanceMode: 'opening',
// //   accFormLogo: 'none',
// //   accFormColor: '#3B82F6',
// //   accLogoManualOverride: false,
// //   accColorManualOverride: false,

// //   pendingDeleteAccId: null,
// //   pendingDeleteTxId: null,
// //   unlockedEditAccId: null,
// //   unlockedCardLimitAccId: null,
// //   viewingBankAccId: null,
// //   pendingPasswordCallback: null,
// //   stagedSmsEntries: [],

// //   computed: null,
// //   lastScrubIdx: -1,
// //   pinnedScrubIdx: null,
// //   snapAnimId: null,

// //   lastInOutScrubIdx: -1,
// //   pinnedInOutIdx: null,
// //   inOutSnapAnimId: null,

// //   lastCardScrubIdx: -1,
// //   pinnedCardScrubIdx: null,
// //   cardSnapAnimId: null,

// //   modalStack: [],
// // };

// // /* ============================================================================
// //    4. FIREBASE INITIALIZATION & AUTH (LOCKED — UNTOUCHED)
// //    ============================================================================ */
// // function isClientReauthFresh() {
// //   return state.lastReauthMs > 0 && (Date.now() - state.lastReauthMs) < REAUTH_FRESH_WINDOW_MS;
// // }

// // function setSyncStatus(mode, text) {
// //   const dot = document.getElementById('syncDot');
// //   const label = document.getElementById('syncText');
// //   if (label) label.textContent = text;
// //   if (dot) {
// //     dot.className = 'sync-dot ' + (
// //       mode === 'cloud' ? 'sync-dot--cloud' :
// //       mode === 'error' ? 'sync-dot--error' : 'sync-pulse'
// //     );
// //   }
// // }

// // function setAuthConnectionStatus(ready, text) {
// //   const dot = document.getElementById('authConnDot');
// //   const status = document.getElementById('authConnStatus');
// //   if (status) status.textContent = text;
// //   if (dot) dot.style.background = ready ? '#10B981' : '#F43F5E';
// // }

// // function showAuthError(msg) {
// //   const box = document.getElementById('authErrorBox');
// //   if (!box) return;
// //   box.textContent = msg || '';
// //   setVisible(box, Boolean(msg));
// // }

// // function normalizeLedgerId(rawInput) {
// //   let cleaned = String(rawInput || '').trim().toLowerCase();
// //   if (!cleaned) return { error: 'Please enter your Ledger ID.' };
// //   const suffix = `@${LEDGER_EMAIL_DOMAIN}`;
// //   if (cleaned.endsWith(suffix)) cleaned = cleaned.slice(0, -suffix.length);
// //   else if (cleaned.includes('@')) return { error: `Enter only your Ledger ID — @${LEDGER_EMAIL_DOMAIN} is added automatically.` };
// //   if (!/^[a-z0-9._-]{3,32}$/.test(cleaned)) {
// //     return { error: 'Ledger ID must be 3–32 characters (letters, numbers, dots, underscores, or hyphens).' };
// //   }
// //   return { id: cleaned, email: `${cleaned}@${LEDGER_EMAIL_DOMAIN}` };
// // }

// // function mapFirebaseAuthError(err) {
// //   switch (err?.code || '') {
// //     case 'auth/invalid-credential':
// //     case 'auth/wrong-password':
// //     case 'auth/user-not-found':
// //       return 'Invalid Ledger ID or password.';
// //     case 'auth/too-many-requests':
// //       return 'Too many failed attempts. Please wait a minute.';
// //     case 'auth/unauthorized-domain':
// //       return 'This domain is not authorized in Firebase Console.';
// //     case 'auth/network-request-failed':
// //       return 'Network error while connecting to Firebase.';
// //     default:
// //       return err?.message || 'Sign-in failed. Please try again.';
// //   }
// // }

// // function initFirebaseApp() {
// //   try {
// //     const app = getApps().length ? getApps()[0] : initializeApp(MANUAL_FIREBASE_CONFIG);
// //     state.db = getFirestore(app);
// //     state.auth = getAuth(app);
// //     state.firebaseReady = true;
// //     setAuthConnectionStatus(true, 'Ready');

// //     if (state.authUnsub) {
// //       try { state.authUnsub(); } catch (_) {}
// //     }

// //     state.authUnsub = onAuthStateChanged(state.auth, async (user) => {
// //       if (user && user.isAnonymous) {
// //         await signOut(state.auth);
// //         return;
// //       }
// //       if (!user) {
// //         handleLoggedOutState();
// //         return;
// //       }
// //       state.user = user;
// //       if (!state.lastReauthMs) {
// //         try {
// //           const tokenRes = await user.getIdTokenResult(false);
// //           const authMs = Date.parse(tokenRes.authTime);
// //           if (!isNaN(authMs)) state.lastReauthMs = authMs;
// //         } catch (_) {}
// //       }

// //       const email = (user.email || '').toLowerCase();
// //       state.ledgerId = email.endsWith(`@${LEDGER_EMAIL_DOMAIN}`)
// //         ? email.slice(0, -(LEDGER_EMAIL_DOMAIN.length + 1))
// //         : email;
// //       const badge = document.getElementById('userLedgerIdBadge');
// //       if (badge) badge.textContent = state.ledgerId;
// //       setVisible(document.getElementById('authGate'), false);
// //       setVisible(document.getElementById('appShell'), true);
// //       setSyncStatus('connecting', 'Syncing…');
// //       subscribeFirestore();
// //     });
// //   } catch (err) {
// //     console.error('Firebase init error:', err);
// //     state.firebaseReady = false;
// //     setAuthConnectionStatus(false, 'Connection Error');
// //     showAuthError(`Could not initialize Firebase: ${err?.message || 'Configuration error.'}`);
// //   }
// // }

// // function unsubscribeFirestore() {
// //   state.unsubscribers.forEach(u => { try { u(); } catch (_) {} });
// //   state.unsubscribers = [];
// // }

// // function handleLoggedOutState() {
// //   unsubscribeFirestore();
// //   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
// //   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
// //   if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

// //   state.user = null;
// //   state.ledgerId = '';
// //   state.lastReauthMs = 0;
// //   state.accountsLoaded = false;
// //   state.accounts = [];
// //   state.transactions = [];
// //   state.budgets = {};
// //   state.computed = null;
// //   state.selectedAccountId = 'all';
// //   state.selectedCardId = 'all';
// //   state.selectedCategoryFilter = null;
// //   state.hoveredAccountLineId = null;
// //   state.pinnedAccountLineId = null;
// //   state.hoveredCardLineId = null;
// //   state.pinnedCardLineId = null;
// //   state.overdraftAlertAccountIds = {};
// //   state.stagedSmsEntries = [];
// //   state.unlockedEditAccId = null;
// //   state.unlockedCardLimitAccId = null;
// //   state.viewingBankAccId = null;
// //   state.pendingPasswordCallback = null;
// //   state.lastScrubIdx = -1;
// //   state.pinnedScrubIdx = null;
// //   state.lastInOutScrubIdx = -1;
// //   state.pinnedInOutIdx = null;
// //   state.lastCardScrubIdx = -1;
// //   state.pinnedCardScrubIdx = null;
// //   lastDialText = '';

// //   ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(closeModal);
// //   setVisible(document.getElementById('appShell'), false);
// //   setVisible(document.getElementById('authGate'), true);
// //   const pwd = document.getElementById('authPassword');
// //   if (pwd) pwd.value = '';
// // }

// // function subscribeFirestore() {
// //   if (!state.user || !state.db) return;
// //   unsubscribeFirestore();
// //   const uid = state.user.uid;
// //   const appId = state.appId;

// //   state.unsubscribers.push(
// //     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'accounts'), (snap) => {
// //       state.accountsLoaded = true;
// //       state.accounts = snap.docs
// //         .map(d => ({ id: d.id, ...d.data() }))
// //         .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id));

// //       if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId && !isCreditCard(a))) {
// //         state.selectedAccountId = 'all';
// //       }
// //       if (state.selectedCardId !== 'all' && !state.accounts.some(a => a.id === state.selectedCardId && isCreditCard(a))) {
// //         state.selectedCardId = 'all';
// //       }
// //       setSyncStatus('cloud', 'Synced');
// //       renderAll();
// //     }, (err) => {
// //       console.error('Accounts sync error:', err);
// //       setSyncStatus('error', 'Sync Blocked');
// //       showToast('Firestore access denied. Check your firestore.rules.', 'error');
// //     }),

// //     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'transactions'), (snap) => {
// //       state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
// //       renderAll();
// //     }, (err) => {
// //       console.error('Transactions sync error:', err);
// //       showToast('Transactions sync error.', 'error');
// //     }),

// //     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'budgets'), (snap) => {
// //       const next = {};
// //       snap.docs.forEach(d => {
// //         const v = Number(d.data()?.limit);
// //         if (v > 0) next[d.id] = v;
// //       });
// //       state.budgets = next;
// //       renderAll();
// //     }, (err) => {
// //       console.error('Budgets sync error:', err);
// //     })
// //   );
// // }

// // async function handleAuthSubmit(e) {
// //   e.preventDefault();
// //   showAuthError('');
// //   if (!state.firebaseReady || !state.auth) return showAuthError('Firebase is still connecting.');
// //   const parsed = normalizeLedgerId(document.getElementById('authLedgerId').value);
// //   const password = document.getElementById('authPassword').value;
// //   if (parsed.error) return showAuthError(parsed.error);
// //   if (!password) return showAuthError('Please enter your password.');

// //   const btn = document.getElementById('authSubmitBtn');
// //   const sp = document.getElementById('authSubmitSpinner');
// //   const lb = document.getElementById('authSubmitLabel');
// //   btn.disabled = true;
// //   setVisible(sp, true);
// //   lb.textContent = 'Signing In…';

// //   try {
// //     await signInWithEmailAndPassword(state.auth, parsed.email, password);
// //     state.lastReauthMs = Date.now();
// //     showToast(`Signed in as ${parsed.id}.`);
// //   } catch (err) {
// //     showAuthError(mapFirebaseAuthError(err));
// //   } finally {
// //     btn.disabled = false;
// //     setVisible(sp, false);
// //     lb.textContent = 'Sign In';
// //   }
// // }

// // async function handleSignOut() {
// //   if (!state.auth) return;
// //   try {
// //     unsubscribeFirestore();
// //     await signOut(state.auth);
// //     showToast('Signed out.');
// //   } catch (_) {
// //     showToast('Could not sign out cleanly.', 'error');
// //   }
// // }

// // /* ============================================================================
// //    5. FIRESTORE CRUD & ON-DEMAND /secrets/details VAULT
// //    ============================================================================ */
// // function getBankAccounts() {
// //   return state.accounts.filter(a => !isCreditCard(a));
// // }

// // function getCreditCardAccounts() {
// //   return state.accounts.filter(a => isCreditCard(a));
// // }

// // function getDefaultAccountId() {
// //   const bank = getBankAccounts()[0];
// //   return bank?.id || state.accounts[0]?.id || 'default_main';
// // }

// // function getInheritedAccountId() {
// //   if (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId)) {
// //     return state.selectedAccountId;
// //   }
// //   return getDefaultAccountId();
// // }

// // function resolveAccountId(tx) {
// //   return (tx.accountId && state.accounts.some(a => a.id === tx.accountId))
// //     ? tx.accountId
// //     : getDefaultAccountId();
// // }

// // async function commitChunkedOps(ops) {
// //   for (let i = 0; i < ops.length; i += 450) {
// //     const batch = writeBatch(state.db);
// //     ops.slice(i, i + 450).forEach(fn => fn(batch));
// //     await batch.commit();
// //   }
// // }

// // async function fetchAccountSecretsOnDemand(accId) {
// //   const ref = doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', accId, 'secrets', 'details');
// //   const snap = await getDoc(ref);
// //   if (snap.exists()) {
// //     const d = snap.data() || {};
// //     return {
// //       accountNumber: d.accountNumber || '',
// //       ifscCode: d.ifscCode || '',
// //       branch: d.branch || '',
// //       fromSubcollection: true,
// //     };
// //   }
// //   const acc = state.accounts.find(a => a.id === accId);
// //   if (acc && (acc.accountNumber || acc.ifscCode || acc.branch)) {
// //     return {
// //       accountNumber: acc.accountNumber || '',
// //       ifscCode: acc.ifscCode || '',
// //       branch: acc.branch || '',
// //       fromSubcollection: false,
// //       needsLegacyMigration: true,
// //     };
// //   }
// //   return { accountNumber: '', ifscCode: '', branch: '', fromSubcollection: true };
// // }

// // async function saveAccount(acc, secretInput = null) {
// //   if (!state.user || !state.db) return;
// //   const uid = state.user.uid;
// //   const accRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id);
// //   const existing = state.accounts.find(a => a.id === acc.id);

// //   const payload = {
// //     name: acc.name,
// //     type: acc.type,
// //     openingBalance: Number(acc.openingBalance) || 0,
// //     createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : Date.now(),
// //     color: /^#[0-9A-Fa-f]{6}$/.test(acc.color || '') ? acc.color : getAccountColor(acc),
// //     bankLogo: BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : (acc.type === 'Credit Card' ? 'card' : 'none'),
// //   };

// //   if (acc.type === 'Credit Card') {
// //     payload.creditLimit = Math.max(0, Number(acc.creditLimit) || 0);
// //     payload.cardLast4 = String(acc.cardLast4 || '').replace(/\D/g, '').slice(-4);
// //     payload.hasSecrets = false;
// //     payload.maskedAccountNumber = '';
// //   } else if (secretInput !== null) {
// //     const acNo = String(secretInput.accountNumber ?? '').trim();
// //     const ifsc = String(secretInput.ifscCode ?? '').trim().toUpperCase();
// //     const branch = String(secretInput.branch ?? '').trim();
// //     const hasAny = Boolean(acNo || ifsc || branch);
// //     const masked = acNo ? (acNo.replace(/[\s-]+/g, '').length <= 4 ? 'xxxx' : `xxx${acNo.replace(/[\s-]+/g, '').slice(-4)}`) : '';

// //     payload.hasSecrets = hasAny;
// //     payload.maskedAccountNumber = masked;

// //     const secretRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id, 'secrets', 'details');
// //     if (hasAny) {
// //       await setDoc(secretRef, { accountNumber: acNo, ifscCode: ifsc, branch });
// //     } else {
// //       await deleteDoc(secretRef).catch(() => {});
// //     }
// //   } else if (existing) {
// //     payload.hasSecrets = Boolean(existing.hasSecrets);
// //     payload.maskedAccountNumber = existing.maskedAccountNumber || '';
// //   }

// //   await setDoc(accRef, payload);

// //   if (existing && (existing.accountNumber !== undefined || existing.ifscCode !== undefined || existing.branch !== undefined)) {
// //     await setDoc(accRef, {
// //       accountNumber: deleteField(),
// //       ifscCode: deleteField(),
// //       branch: deleteField(),
// //     }, { merge: true }).catch(() => {});
// //   }
// // }

// // async function deleteAccountWithReassign(deleteId, targetId) {
// //   if (!state.user || !state.db) return;
// //   const uid = state.user.uid;
// //   const ops = [];

// //   if (targetId) {
// //     state.transactions.forEach(tx => {
// //       let nextAcc = resolveAccountId(tx);
// //       let nextTo = tx.toAccountId || null;
// //       let changed = false;
// //       if (nextAcc === deleteId) { nextAcc = targetId; changed = true; }
// //       if (tx.type === 'transfer' && nextTo === deleteId) { nextTo = targetId; changed = true; }
// //       if (!changed) return;

// //       const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id);
// //       if (tx.type === 'transfer' && nextAcc === nextTo) {
// //         ops.push(b => b.delete(ref));
// //       } else {
// //         ops.push(b => b.set(ref, buildTxPayload({ ...tx, accountId: nextAcc, toAccountId: nextTo })));
// //       }
// //     });
// //   }

// //   ops.push(b => b.delete(doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', deleteId)));
// //   await commitChunkedOps(ops);
// // }

// // function buildTxPayload(tx) {
// //   return {
// //     date: tx.date,
// //     title: tx.title,
// //     type: tx.type,
// //     amount: Math.abs(Number(tx.amount) || 0),
// //     category: tx.type === 'transfer' ? 'other' : (tx.category || 'other'),
// //     accountId: tx.accountId || getDefaultAccountId(),
// //     toAccountId: tx.type === 'transfer' ? (tx.toAccountId || null) : null,
// //     method: tx.type === 'transfer' ? 'Transfer' : (tx.method || 'UPI'),
// //     notes: tx.notes || '',
// //   };
// // }

// // async function saveTransaction(tx) {
// //   if (!state.user || !state.db) return;
// //   await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx));
// // }

// // async function saveTransactionsBatch(list) {
// //   if (!state.user || !state.db || !list.length) return;
// //   const uid = state.user.uid;
// //   await commitChunkedOps(
// //     list.map(tx => b => b.set(doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id), buildTxPayload(tx)))
// //   );
// // }

// // async function deleteTransaction(txId) {
// //   if (!state.user || !state.db) return;
// //   await deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
// // }

// // async function saveBudgetsMap(map) {
// //   if (!state.user || !state.db) return;
// //   const uid = state.user.uid;
// //   await commitChunkedOps(
// //     CATEGORIES.filter(c => c.type !== 'income').map(cat => {
// //       const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'budgets', cat.id);
// //       const v = Number(map[cat.id]) || 0;
// //       return v > 0 ? b => b.set(ref, { limit: v }) : b => b.delete(ref);
// //     })
// //   );
// // }

// // /* ============================================================================
// //    6. ANALYTICS & RECONCILIATION ENGINE
// //    ============================================================================ */
// // function computeAccountLiveStats(accountId) {
// //   const acc = state.accounts.find(a => a.id === accountId);
// //   const opening = Number(acc?.openingBalance) || 0;
// //   let net = 0;
// //   state.transactions.forEach(tx => {
// //     const amt = Math.abs(Number(tx.amount) || 0);
// //     const src = resolveAccountId(tx);
// //     if (tx.type === 'income' && src === accountId) net += amt;
// //     else if (tx.type === 'expense' && src === accountId) net -= amt;
// //     else if (tx.type === 'transfer') {
// //       if (src === accountId) net -= amt;
// //       if (tx.toAccountId === accountId) net += amt;
// //     }
// //   });
// //   return { opening, net, current: opening + net };
// // }

// // function computeCreditCardStats(acc) {
// //   const st = computeAccountLiveStats(acc.id);
// //   const limit = Math.max(0, Number(acc.creditLimit) || 0);
// //   const used = Math.max(0, -st.current);
// //   const creditBalance = st.current > 0 ? st.current : 0;
// //   const available = Math.max(0, limit - used);
// //   const overBy = limit > 0 && used > limit ? used - limit : 0;
// //   const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
// //   const barClass = pct > 70 ? 'fill-over' : pct > 30 ? 'fill-warn' : 'fill-ok';
// //   return { ...st, limit, used, creditBalance, available, overBy, pct, barClass };
// // }

// // function getTxDeltaForAccount(tx, accountId) {
// //   const amt = Math.abs(Number(tx.amount) || 0);
// //   const src = resolveAccountId(tx);
// //   if (tx.type === 'income' && src === accountId) return amt;
// //   if (tx.type === 'expense' && src === accountId) return -amt;
// //   if (tx.type === 'transfer') return (src === accountId ? -amt : 0) + (tx.toAccountId === accountId ? amt : 0);
// //   return 0;
// // }

// // function buildTimeBuckets(gran) {
// //   const now = new Date();
// //   const buckets = [];
// //   if (gran === 'day') {
// //     for (let i = 13; i >= 0; i--) {
// //       const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
// //       const ymd = toLocalYMD(d);
// //       buckets.push({
// //         key: ymd,
// //         label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
// //         shortLabel: String(d.getDate()),
// //         startYMD: ymd, endYMD: ymd,
// //         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
// //       });
// //     }
// //   } else if (gran === 'month') {
// //     for (let i = 5; i >= 0; i--) {
// //       const s = new Date(now.getFullYear(), now.getMonth() - i, 1);
// //       const e = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
// //       buckets.push({
// //         key: `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`,
// //         label: s.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
// //         shortLabel: s.toLocaleDateString('en-IN', { month: 'short' }),
// //         startYMD: toLocalYMD(s), endYMD: toLocalYMD(e),
// //         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
// //       });
// //     }
// //   } else {
// //     for (let i = 4; i >= 0; i--) {
// //       const yr = now.getFullYear() - i;
// //       buckets.push({
// //         key: String(yr), label: String(yr), shortLabel: String(yr),
// //         startYMD: `${yr}-01-01`, endYMD: `${yr}-12-31`,
// //         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
// //       });
// //     }
// //   }
// //   return buckets;
// // }

// // function computeAnalytics() {
// //   const bankScopeId = state.selectedAccountId;
// //   const gran = state.granularity;
// //   const buckets = buildTimeBuckets(gran);
// //   const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';

// //   const banks = getBankAccounts();
// //   const cards = getCreditCardAccounts();
// //   const activeBanks = bankScopeId === 'all' ? banks : banks.filter(b => b.id === bankScopeId);

// //   const firstStart = buckets[0].startYMD;
// //   const lastEnd = buckets[buckets.length - 1].endYMD;

// //   const bankSeries = banks.map(acc => {
// //     const opening = Number(acc.openingBalance) || 0;
// //     let prior = 0;
// //     const bNets = buckets.map(() => 0);
// //     state.transactions.forEach(tx => {
// //       const delta = getTxDeltaForAccount(tx, acc.id);
// //       if (!delta) return;
// //       if (tx.date < firstStart) prior += delta;
// //       else if (tx.date <= lastEnd) {
// //         const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
// //         if (bi >= 0) bNets[bi] += delta;
// //       }
// //     });
// //     let run = opening + prior;
// //     const closings = bNets.map(n => { run += n; return run; });
// //     return { acc, color: getAccountColor(acc), closings, nets: bNets };
// //   });

// //   const cardSeries = cards.map(acc => {
// //     const opening = Number(acc.openingBalance) || 0;
// //     let prior = 0;
// //     const bNets = buckets.map(() => 0);
// //     state.transactions.forEach(tx => {
// //       const delta = getTxDeltaForAccount(tx, acc.id);
// //       if (!delta) return;
// //       if (tx.date < firstStart) prior += delta;
// //       else if (tx.date <= lastEnd) {
// //         const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
// //         if (bi >= 0) bNets[bi] += delta;
// //       }
// //     });
// //     let run = opening + prior;
// //     const dues = bNets.map(n => { run += n; return Math.max(0, -run); });
// //     return { acc, color: getAccountColor(acc), dues, stats: computeCreditCardStats(acc) };
// //   });

// //   const openingBalance = activeBanks.reduce((s, a) => s + (Number(a.openingBalance) || 0), 0);
// //   let totalAllTimeNet = 0;
// //   buckets.forEach((b, i) => {
// //     const relevant = bankScopeId === 'all' ? bankSeries : bankSeries.filter(s => s.acc.id === bankScopeId);
// //     b.periodNet = relevant.reduce((sum, s) => sum + s.nets[i], 0);
// //     b.closingBalance = relevant.reduce((sum, s) => sum + s.closings[i], 0);
// //   });
// //   activeBanks.forEach(a => {
// //     totalAllTimeNet += computeAccountLiveStats(a.id).net;
// //   });

// //   let periodIncome = 0;
// //   let periodSpend = 0;
// //   let periodIncomeCount = 0;
// //   let periodSpendCount = 0;
// //   const categoryTotals = {};
// //   const curMonth = todayLocalYMD().slice(0, 7);
// //   const curMonthCats = {};
// //   const timeframeTxs = [];

// //   state.transactions.forEach(tx => {
// //     const amt = Math.abs(Number(tx.amount) || 0);
// //     if (tx.type === 'expense' && (tx.date || '').startsWith(curMonth)) {
// //       const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
// //       curMonthCats[cid] = (curMonthCats[cid] || 0) + amt;
// //     }
// //     if (tx.date >= firstStart && tx.date <= lastEnd) {
// //       timeframeTxs.push(tx);
// //       const b = buckets.find(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
// //       if (b) {
// //         if (tx.type === 'income') {
// //           b.income += amt;
// //           periodIncome += amt;
// //           periodIncomeCount++;
// //         } else if (tx.type === 'expense') {
// //           b.spend += amt;
// //           periodSpend += amt;
// //           periodSpendCount++;
// //           const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
// //           categoryTotals[cid] = (categoryTotals[cid] || 0) + amt;
// //         }
// //       }
// //     }
// //   });

// //   const rankedCategories = Object.entries(categoryTotals)
// //     .map(([id, total]) => ({
// //       ...(CATEGORY_MAP[id] || CATEGORY_MAP.other),
// //       total,
// //       monthSpend: curMonthCats[id] || 0,
// //       budget: Number(state.budgets[id]) || 0,
// //     }))
// //     .sort((a, b) => b.total - a.total);

// //   if (state.selectedCategoryFilter && !rankedCategories.some(c => c.id === state.selectedCategoryFilter)) {
// //     state.selectedCategoryFilter = null;
// //   }

// //   return (state.computed = {
// //     scopeId: bankScopeId,
// //     granularity: gran,
// //     rangeName,
// //     openingBalance,
// //     totalAllTimeNet,
// //     currentBalance: openingBalance + totalAllTimeNet,
// //     periodIncome,
// //     periodSpend,
// //     periodIncomeCount,
// //     periodSpendCount,
// //     buckets,
// //     bankSeries,
// //     cardSeries,
// //     rankedCategories,
// //     scopedTxs: timeframeTxs,
// //   });
// // }

// // function getFilteredLedgerTxs(data) {
// //   const q = state.ledgerSearch.trim().toLowerCase();
// //   return data.scopedTxs
// //     .filter(tx => {
// //       if (state.ledgerTypeFilter !== 'all' && tx.type !== state.ledgerTypeFilter) return false;
// //       if (state.selectedCategoryFilter && (tx.type !== 'expense' || (tx.category || 'other') !== state.selectedCategoryFilter)) return false;
// //       if (q && !`${tx.title || ''} ${tx.notes || ''} ${tx.method || ''} ${CATEGORY_MAP[tx.category]?.label || ''}`.toLowerCase().includes(q)) return false;
// //       return true;
// //     })
// //     .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
// // }

// // /* ============================================================================
// //    7. RENDERERS (T-004 Overdraft Ranking + 1211 Alert Focus)
// //    ============================================================================ */
// // function renderAll() {
// //   if (!state.user) return;
// //   const data = computeAnalytics();
// //   renderAccountsStrip();
// //   syncMasterScopeControls();
// //   renderKPIs(data);
// //   renderBalanceTrendChart(data);
// //   renderInOutBarChart(data);
// //   renderCreditCardsChart(data);
// //   renderCategoryDonut(data);
// //   renderLedger(data);
// //   bindBankLogoFallbacks();

// //   const accModal = document.getElementById('accountsModal');
// //   if (accModal && !accModal.classList.contains('is-hidden')) {
// //     renderAccountsManagerList();
// //   }
// // }

// // function renderAccountsStrip() {
// //   const c = document.getElementById('accountsStrip');
// //   if (!c) return;
// //   setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);

// //   const rawBanks = getBankAccounts();
// //   const bankStats = new Map(rawBanks.map(a => [a.id, computeAccountLiveStats(a.id)]));

// //   // Clear stale 1211 alert focus once an overdrafted bank account returns >= 0
// //   Object.keys(state.overdraftAlertAccountIds).forEach(accId => {
// //     const st = bankStats.get(accId);
// //     if (!st || st.current >= 0) delete state.overdraftAlertAccountIds[accId];
// //   });

// //   // Rank overdrafted bank/cash accounts #1 right after All Accounts
// //   const banks = [...rawBanks].sort((a, b) => {
// //     const aNeg = (bankStats.get(a.id)?.current ?? 0) < 0 ? 0 : 1;
// //     const bNeg = (bankStats.get(b.id)?.current ?? 0) < 0 ? 0 : 1;
// //     if (aNeg !== bNeg) return aNeg - bNeg;
// //     return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id);
// //   });

// //   const cards = getCreditCardAccounts();
// //   const allBanksNet = banks.reduce((s, a) => s + (bankStats.get(a.id)?.current ?? 0), 0);
// //   const hasCards = cards.length > 0;

// //   let html = `
// //     <button type="button" data-acc-chip="all" class="acc-chip acc-chip--all ${state.selectedAccountId === 'all' ? 'is-active' : ''}">
// //       <div>
// //         <div class="acc-chip__head">
// //           <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
// //           <span class="acc-chip__type">${banks.length}</span>
// //         </div>
// //         <div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allBanksNet)}</span></div>
// //       </div>
// //       ${hasCards ? `<div class="acc-chip__foot">Banks &amp; cash only</div>` : ''}
// //     </button>
// //   `;

// //   banks.forEach(acc => {
// //     const st = bankStats.get(acc.id) || computeAccountLiveStats(acc.id);
// //     const m = getAccountMask(acc);
// //     const clr = getAccountColor(acc);
// //     const active = state.selectedAccountId === acc.id;
// //     const isOverdraft = st.current < 0;
// //     const alertCode = isOverdraft && state.overdraftAlertAccountIds[acc.id] ? '1211' : '';
// //     const style = !isOverdraft && active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
// //     html += `
// //       <button type="button" data-acc-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''} ${isOverdraft ? 'acc-chip--overdraft' : ''}">
// //         <div>
// //           <div class="acc-chip__head">
// //             <div class="acc-chip__title-wrap">
// //               ${buildBankBadgeHtml(acc)}
// //               <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
// //             </div>
// //             <span class="acc-chip__bal-main">
// //               ${alertCode ? `<span class="acc-chip__alert-code">${alertCode}</span>` : ''}
// //               <span class="acc-chip__type">${isOverdraft ? '#1 OVERDRAFT' : escapeHtml(acc.type || 'Bank')}</span>
// //             </span>
// //           </div>
// //           <div class="acc-chip__bal-row">
// //             <span class="acc-chip__bal ${isOverdraft ? 'text-expense' : ''}">${fmtINR(st.current)}</span>
// //             ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
// //           </div>
// //         </div>
// //         ${hasCards ? `<div class="acc-chip__foot">${isOverdraft ? 'Negative balance alert' : `${escapeHtml(acc.type || 'Bank')} balance`}</div>` : ''}
// //       </button>
// //     `;
// //   });

// //   cards.forEach(acc => {
// //     const cs = computeCreditCardStats(acc);
// //     const m = getAccountMask(acc);
// //     const clr = getAccountColor(acc);
// //     const active = state.selectedCardId === acc.id;
// //     const style = active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
// //     const rightMeta = cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy, true)}</span>` : `${fmtINR(cs.available, true)} avail`;
// //     html += `
// //       <button type="button" data-card-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''}">
// //         <div>
// //           <div class="acc-chip__head">
// //             <div class="acc-chip__title-wrap">
// //               ${buildBankBadgeHtml(acc)}
// //               <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
// //             </div>
// //             <span class="acc-chip__type">Card</span>
// //           </div>
// //           <div class="acc-chip__bal-row">
// //             <span class="acc-chip__bal-main">
// //               <span class="acc-chip__bal ${cs.used > 0 ? 'text-expense' : ''}">${fmtINR(cs.used)}</span>
// //               <span class="acc-chip__due-tag ${cs.used > 0 ? '' : 'acc-chip__due-tag--clear'}">${cs.used > 0 ? 'DUE' : 'CLEAR'}</span>
// //             </span>
// //             ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
// //           </div>
// //         </div>
// //         <div class="acc-chip__util">
// //           <div class="acc-chip__util-track"><div class="acc-chip__util-fill ${cs.barClass}" style="width:${Math.min(100, cs.pct)}%"></div></div>
// //           <div class="acc-chip__foot"><span>${cs.pct}% used</span><span>${rightMeta}</span></div>
// //         </div>
// //       </button>
// //     `;
// //   });

// //   html += `
// //     <button type="button" id="stripAddAccBtn" class="acc-chip--add">
// //       <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
// //         <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
// //       </svg>
// //       <span>${state.accounts.length === 0 ? 'Add First Account' : 'Add Account'}</span>
// //     </button>
// //   `;

// //   c.innerHTML = html;

// //   c.querySelectorAll('[data-acc-chip]').forEach(btn => {
// //     btn.addEventListener('click', () => {
// //       state.selectedAccountId = btn.dataset.accChip;
// //       state.hoveredAccountLineId = null;
// //       state.pinnedAccountLineId = null;
// //       state.lastScrubIdx = -1;
// //       state.pinnedScrubIdx = null;
// //       renderAll();
// //     });
// //   });

// //   c.querySelectorAll('[data-card-chip]').forEach(btn => {
// //     btn.addEventListener('click', () => {
// //       const id = btn.dataset.cardChip;
// //       state.selectedCardId = (state.selectedCardId === id) ? 'all' : id;
// //       state.hoveredCardLineId = null;
// //       state.pinnedCardLineId = null;
// //       state.lastCardScrubIdx = -1;
// //       state.pinnedCardScrubIdx = null;
// //       renderAll();
// //     });
// //   });

// //   document.getElementById('stripAddAccBtn')?.addEventListener('click', () => openAccountsModal());
// //   const inh = state.accounts.find(a => a.id === getInheritedAccountId());
// //   const hint = document.getElementById('inheritedContextHint');
// //   if (hint) {
// //     hint.innerHTML = inh
// //       ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inh))}</strong>`
// //       : 'Add an account to start logging';
// //   }
// // }

// // function syncMasterScopeControls() {
// //   const bankOpts = getBankAccounts()
// //     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
// //     .join('');
// //   const allOpts = state.accounts
// //     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
// //     .join('');
// //   const cardOpts = getCreditCardAccounts()
// //     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
// //     .join('');

// //   const cs = document.getElementById('chartAccountSelect');
// //   if (cs) {
// //     cs.innerHTML = '<option value="all">All accounts (Banks &amp; Cash)</option>' + bankOpts;
// //     cs.value = state.selectedAccountId;
// //   }

// //   const ccs = document.getElementById('cardChartScopeSelect');
// //   if (ccs) {
// //     ccs.innerHTML = '<option value="all">All cards</option>' + cardOpts;
// //     ccs.value = state.selectedCardId;
// //   }

// //   const ss = document.getElementById('smsImportAccountSelect');
// //   if (ss) {
// //     ss.innerHTML = allOpts || '<option value="">No accounts yet</option>';
// //     const inh = getInheritedAccountId();
// //     if (state.accounts.some(a => a.id === inh)) ss.value = inh;
// //   }

// //   document.querySelectorAll('.granularity-btn').forEach(b => {
// //     b.classList.toggle('is-active', b.dataset.granularity === state.granularity);
// //   });

// //   document.querySelectorAll('.cc-scale-btn').forEach(b => {
// //     b.classList.toggle('is-active', b.dataset.ccScale === state.cardChartScale);
// //   });
// // }

// // function renderKPIs(d) {
// //   const rec = document.getElementById('reconcileSubLabel');
// //   if (rec) {
// //     rec.textContent = `Banks • Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
// //   }
// //   const ey = document.getElementById('kpiSectionEyebrow');
// //   if (ey) ey.textContent = `${d.rangeName} Cashflow`;
// //   document.getElementById('kpiIncome').textContent = fmtINR(d.periodIncome);
// //   document.getElementById('kpiIncomeSub').textContent = `${d.periodIncomeCount} credit${d.periodIncomeCount === 1 ? '' : 's'} in range`;
// //   document.getElementById('kpiSpend').textContent = fmtINR(d.periodSpend);
// //   document.getElementById('kpiSpendSub').textContent = `${d.periodSpendCount} debit${d.periodSpendCount === 1 ? '' : 's'} in range`;

// //   const net = d.periodIncome - d.periodSpend;
// //   const netEl = document.getElementById('kpiNet');
// //   netEl.textContent = `${net > 0 ? '+' : ''}${fmtINR(net)}`;
// //   netEl.className = 'kpi-card__value ' + (net > 0 ? 'text-income' : net < 0 ? 'text-expense' : '');
// //   document.getElementById('kpiNetSub').textContent = net >= 0 ? 'Surplus saved' : 'Outflow exceeded income';

// //   const rate = d.periodIncome > 0 ? Math.round((net / d.periodIncome) * 100) : 0;
// //   document.getElementById('kpiSavingsRate').textContent = `${rate}%`;
// //   document.getElementById('kpiSavingsSub').textContent = d.periodIncome > 0
// //     ? `Retained of ${fmtINR(d.periodIncome, true)}`
// //     : 'Log income to calculate';

// //   const b = document.getElementById('kpiSavingsBadge');
// //   if (d.periodIncome === 0 && d.periodSpend === 0) {
// //     b.textContent = 'No Activity';
// //     b.className = 'pill pill--neutral';
// //   } else if (rate >= 25) {
// //     b.textContent = 'Healthy';
// //     b.className = 'pill pill--healthy';
// //   } else if (rate >= 0) {
// //     b.textContent = 'Steady';
// //     b.className = 'pill pill--steady';
// //   } else {
// //     b.textContent = 'Deficit';
// //     b.className = 'pill pill--deficit';
// //   }
// // }

// // /* ============================================================================
// //    8. SPLINE MATH & ROW 1 CHARTS
// //    ============================================================================ */
// // function computeMonotoneSpline(pts) {
// //   const n = pts.length;
// //   if (n === 0) return { path: '', tangents: [] };
// //   if (n === 1) return { path: `M ${pts[0].x} ${pts[0].y}`, tangents: [0] };
// //   if (n === 2) {
// //     const dx = pts[1].x - pts[0].x;
// //     const sl = dx ? (pts[1].y - pts[0].y) / dx : 0;
// //     return {
// //       path: `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`,
// //       tangents: [sl, sl],
// //     };
// //   }
// //   const dx = [], dy = [], slope = [], m = new Array(n);
// //   for (let i = 0; i < n - 1; i++) {
// //     dx[i] = pts[i + 1].x - pts[i].x;
// //     dy[i] = pts[i + 1].y - pts[i].y;
// //     slope[i] = dx[i] ? dy[i] / dx[i] : 0;
// //   }
// //   m[0] = slope[0];
// //   m[n - 1] = slope[n - 2];
// //   for (let i = 1; i < n - 1; i++) {
// //     m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
// //   }
// //   for (let i = 0; i < n - 1; i++) {
// //     if (!slope[i]) { m[i] = 0; m[i + 1] = 0; }
// //     else {
// //       const h = Math.hypot(m[i] / slope[i], m[i + 1] / slope[i]);
// //       if (h > 3) { const t = 3 / h; m[i] *= t; m[i + 1] *= t; }
// //     }
// //   }
// //   let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
// //   for (let i = 0; i < n - 1; i++) {
// //     const s = dx[i] / 3;
// //     d += ` C ${(pts[i].x + s).toFixed(2)} ${(pts[i].y + m[i] * s).toFixed(2)}, ${(pts[i + 1].x - s).toFixed(2)} ${(pts[i + 1].y - m[i + 1] * s).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
// //   }
// //   return { path: d, tangents: m };
// // }

// // function evalSplineY(pts, tangents, floatIdx) {
// //   const n = pts.length;
// //   if (!n) return 0;
// //   if (n === 1 || floatIdx <= 0) return pts[0].y;
// //   if (floatIdx >= n - 1) return pts[n - 1].y;
// //   const i = Math.floor(floatIdx);
// //   const t = floatIdx - i;
// //   const p0 = pts[i], p1 = pts[i + 1], dx = p1.x - p0.x;
// //   const m0 = tangents[i] || 0, m1 = tangents[i + 1] || 0;
// //   const t2 = t * t, t3 = t2 * t;
// //   return (2 * t3 - 3 * t2 + 1) * p0.y + (t3 - 2 * t2 + t) * dx * m0 + (-2 * t3 + 3 * t2) * p1.y + (t3 - t2) * dx * m1;
// // }

// // function getFutureGhostLabels(gran) {
// //   const now = new Date();
// //   if (gran === 'day') return [1, 2].map(o => String(new Date(now.getFullYear(), now.getMonth(), now.getDate() + o).getDate()));
// //   if (gran === 'month') return [1, 2].map(o => new Date(now.getFullYear(), now.getMonth() + o, 1).toLocaleDateString('en-IN', { month: 'short' }));
// //   return [1, 2].map(o => String(now.getFullYear() + o));
// // }

// // function renderChartAccountLegend(data) {
// //   const leg = document.getElementById('chartAccountLegend');
// //   if (!leg) return;
// //   if (data.scopeId !== 'all' || data.bankSeries.length <= 1) {
// //     leg.innerHTML = '';
// //     setInspectVisible(document.getElementById('chartInspectWrap'), false);
// //     return;
// //   }

// //   let html = `<button type="button" data-leg-acc="all" class="chart-legend-chip ${!state.pinnedAccountLineId ? 'is-active' : ''}" style="border-color:rgba(255,153,51,0.42);color:#FFB366"><span class="chart-legend-chip__line" style="border-top-color:#FF9933"></span>Total</button>`;
// //   html += data.bankSeries.map(s => {
// //     const isActive = (state.pinnedAccountLineId === s.acc.id || state.hoveredAccountLineId === s.acc.id);
// //     return `<button type="button" data-leg-acc="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
// //   }).join('');

// //   leg.innerHTML = html;
// //   bindBankLogoFallbacks(leg);

// //   leg.querySelectorAll('[data-leg-acc]').forEach(btn => {
// //     const id = btn.dataset.legAcc;
// //     btn.addEventListener('mouseenter', () => {
// //       state.hoveredAccountLineId = id === 'all' ? null : id;
// //       updateChartAccountHighlightUI();
// //     });
// //     btn.addEventListener('mouseleave', () => {
// //       state.hoveredAccountLineId = null;
// //       updateChartAccountHighlightUI();
// //     });
// //     btn.addEventListener('click', () => {
// //       state.pinnedAccountLineId = (id === 'all' || state.pinnedAccountLineId === id) ? null : id;
// //       updateChartAccountHighlightUI();
// //     });
// //   });
// // }

// // function updateChartAccountHighlightUI() {
// //   const wrap = document.getElementById('chartInspectWrap');
// //   const banner = document.getElementById('chartInspectBanner');
// //   const focusId = state.hoveredAccountLineId || state.pinnedAccountLineId;
// //   const meta = document.getElementById('balanceChartContainer')?._chartMeta;
// //   const idx = state.lastScrubIdx >= 0 ? state.lastScrubIdx : (meta?.pts.length - 1 || 0);

// //   const series = focusId && state.computed ? state.computed.bankSeries.find(s => s.acc.id === focusId) : null;

// //   document.getElementById('balanceChartSvg')?.querySelectorAll('[data-line-acc]').forEach(el => {
// //     const isHit = el.dataset.lineAcc === focusId;
// //     el.style.opacity = !focusId ? '0.82' : isHit ? '1' : '0.18';
// //     if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
// //   });

// //   document.getElementById('chartAccountLegend')?.querySelectorAll('[data-leg-acc]').forEach(btn => {
// //     const id = btn.dataset.legAcc;
// //     btn.classList.toggle('is-active', (!focusId && id === 'all') || id === focusId);
// //   });

// //   if (focusId && series && state.computed?.buckets[idx]) {
// //     const b = state.computed.buckets[idx];
// //     const bal = series.closings[idx] ?? 0;
// //     const net = series.nets[idx] ?? 0;
// //     banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(bal)}</strong> <span class="text-muted">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
// //     bindBankLogoFallbacks(banner);
// //     setInspectVisible(wrap, true);
// //   } else {
// //     setInspectVisible(wrap, false);
// //   }
// // }

// // function renderBalanceTrendChart(data) {
// //   const container = document.getElementById('balanceChartContainer');
// //   const svg = document.getElementById('balanceChartSvg');
// //   if (!container || !svg) return;
// //   const buckets = data.buckets;

// //   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }

// //   const W = Math.max(300, Math.round(container.clientWidth || 560));
// //   const H = Math.max(210, Math.round(container.clientHeight || 232));
// //   const pad = { top: 22, bottom: 50 };
// //   const plotH = H - pad.top - pad.bottom;
// //   const centerX = W / 2;
// //   const spacing = Math.max(72, Math.min(108, W / 4.2));
// //   const axisY = H - 17;
// //   const capW = W < 400 ? 38 : 44;

// //   svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

// //   const totalVals = buckets.map(b => b.closingBalance);
// //   const avgVal = totalVals.reduce((s, v) => s + v, 0) / (totalVals.length || 1);
// //   const showOverlay = data.scopeId === 'all' && data.bankSeries.length > 1;
// //   const allVals = showOverlay ? [...totalVals, ...data.bankSeries.flatMap(s => s.closings), avgVal] : [...totalVals, avgVal];

// //   let minV = Math.min(...allVals);
// //   let maxV = Math.max(...allVals);
// //   if (minV === maxV) {
// //     const sp = Math.max(1000, Math.abs(minV) * 0.2);
// //     minV -= sp; maxV += sp;
// //   } else {
// //     const sp = maxV - minV;
// //     minV -= sp * 0.22; maxV += sp * 0.18;
// //   }

// //   const yFor = v => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
// //   const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal)));
// //   const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
// //   const avgPillW = Math.max(78, avgText.length * 7.2 + 20);

// //   const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(b.closingBalance), bucket: b }));
// //   const spline = computeMonotoneSpline(pts);

// //   const overlaySplines = showOverlay ? data.bankSeries.map(s => {
// //     const sPts = s.closings.map((v, i) => ({ x: i * spacing, y: yFor(v) }));
// //     return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) };
// //   }) : [];

// //   const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx >= 0 && state.pinnedScrubIdx < pts.length)
// //     ? state.pinnedScrubIdx
// //     : pts.length - 1;
// //   const translateX = centerX - pts[activeIdx].x;
// //   const pText = pts[activeIdx].bucket.shortLabel;
// //   const pW = Math.max(56, pText.length * 8 + 24);

// //   const singleAccent = data.scopeId !== 'all' ? getAccountColor(state.accounts.find(a => a.id === data.scopeId)) : '#FF9933';

// //   const overlayPathsHtml = overlaySplines.map(s =>
// //     `<g data-line-group="${escapeHtml(s.acc.id)}">
// //       <path data-line-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2.0" stroke-linecap="round" opacity="0.82" />
// //       <path data-hit-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer" />
// //     </g>`
// //   ).join('');

// //   const overlayDotsHtml = overlaySplines.map(s =>
// //     `<circle data-overlay-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#0E131B" stroke-width="2" />`
// //   ).join('');

// //   const xLabels = pts.map((p, i) =>
// //     `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12.5" font-weight="500" style="cursor:pointer">${escapeHtml(p.bucket.shortLabel)}</text>`
// //   ).join('');

// //   const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
// //     `<text data-future-lbl="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`
// //   ).join('');

// //   svg.innerHTML = `
// //     <defs>
// //       <linearGradient id="balSpotlightVignette" x1="0" y1="0" x2="1" y2="0">
// //         <stop offset="0%" stop-color="#0E131B" stop-opacity="1"/>
// //         <stop offset="18%" stop-color="#0E131B" stop-opacity="0.52"/>
// //         <stop offset="40%" stop-color="#0E131B" stop-opacity="0"/>
// //         <stop offset="60%" stop-color="#0E131B" stop-opacity="0"/>
// //         <stop offset="82%" stop-color="#0E131B" stop-opacity="0.52"/>
// //         <stop offset="100%" stop-color="#0E131B" stop-opacity="1"/>
// //       </linearGradient>
// //       <filter id="saffronDotGlow" x="-40%" y="-40%" width="180%" height="180%">
// //         <feGaussianBlur stdDeviation="3" result="blur"/>
// //         <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
// //       </filter>
// //     </defs>

// //     <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" stroke-dasharray="4 6"/>
// //     <rect x="${centerX - capW / 2}" y="${pad.top - 6}" width="${capW}" height="${plotH + 10}" rx="${capW / 2}" fill="rgba(148,163,184,0.13)"/>

// //     <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
// //       ${overlayPathsHtml}
// //       <path d="${spline.path}" fill="none" stroke="${singleAccent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
// //     </g>

// //     <rect x="0" y="0" width="${W}" height="${H - 36}" fill="url(#balSpotlightVignette)" pointer-events="none"/>

// //     <g id="chartLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
// //       ${xLabels}
// //       ${futureLabels}
// //     </g>

// //     <g>
// //       <rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0" stroke="#0E131B" stroke-width="2"/>
// //       <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
// //     </g>

// //     ${overlayDotsHtml}
// //     <circle id="scrubDotGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="13" fill="${singleAccent}38"/>
// //     <circle id="scrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="7" fill="${singleAccent}" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)"/>

// //     <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})">
// //       <rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
// //       <text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text>
// //     </g>
// //   `;

// //   svg.querySelectorAll('[data-hit-acc]').forEach(hit => {
// //     const id = hit.dataset.hitAcc;
// //     hit.addEventListener('pointerenter', () => { state.hoveredAccountLineId = id; updateChartAccountHighlightUI(); });
// //     hit.addEventListener('pointerleave', () => { state.hoveredAccountLineId = null; updateChartAccountHighlightUI(); });
// //     hit.addEventListener('click', (e) => {
// //       e.stopPropagation();
// //       state.pinnedAccountLineId = state.pinnedAccountLineId === id ? null : id;
// //       updateChartAccountHighlightUI();
// //     });
// //   });

// //   container._chartMeta = {
// //     pts, tangents: spline.tangents, overlaySplines,
// //     W, H, centerX, spacing, axisY,
// //     currentTx: translateX,
// //     minTx: centerX - pts[pts.length - 1].x,
// //     maxTx: centerX,
// //   };

// //   renderChartAccountLegend(data);
// //   applyChartSlideFrame(translateX, true, false);
// //   updateChartAccountHighlightUI();
// // }

// // function applyChartSlideFrame(tx, forceReadout = false, animateDial = true) {
// //   const c = document.getElementById('balanceChartContainer');
// //   const m = c?._chartMeta;
// //   if (!m || !m.pts.length) return;
// //   m.currentTx = tx;

// //   const tStr = `translate(${tx.toFixed(2)}, 0)`;
// //   document.getElementById('chartSlideGroup')?.setAttribute('transform', tStr);
// //   document.getElementById('chartLabelSlideGroup')?.setAttribute('transform', tStr);

// //   const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing));
// //   const idx = Math.round(clampedFloat);
// //   const p = m.pts[idx];

// //   const splineY = evalSplineY(m.pts, m.tangents, clampedFloat);
// //   document.getElementById('scrubDot')?.setAttribute('cy', splineY.toFixed(2));
// //   document.getElementById('scrubDotGlow')?.setAttribute('cy', splineY.toFixed(2));

// //   m.overlaySplines?.forEach(s => {
// //     const sy = evalSplineY(s.pts, s.spline.tangents, clampedFloat);
// //     const dot = document.querySelector(`[data-overlay-dot="${s.acc.id}"]`);
// //     if (dot) dot.setAttribute('cy', sy.toFixed(2));
// //   });

// //   const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24);
// //   const fadeInner = pillW / 2 + 4;
// //   document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx], text[data-future-lbl]').forEach(el => {
// //     const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
// //     let op = 1;
// //     if (dist <= fadeInner) op = 0;
// //     else {
// //       const steps = dist / m.spacing;
// //       op = steps <= 1.2 ? 0.56 : steps <= 2.2 ? 0.36 : 0.24;
// //     }
// //     el.style.opacity = op.toFixed(2);
// //   });

// //   if (state.lastScrubIdx !== idx || forceReadout) {
// //     state.lastScrubIdx = idx;
// //     const lb = p.bucket.shortLabel;
// //     const w = Math.max(56, lb.length * 8 + 24);
// //     document.getElementById('activeAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
// //     document.getElementById('activeAxisPillRect')?.setAttribute('width', w.toFixed(1));
// //     const at = document.getElementById('activeAxisPillText');
// //     if (at) at.textContent = lb;

// //     const isLast = idx === m.pts.length - 1;
// //     const dv = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
// //     setHeroDialValue(fmtINR(dv), animateDial);
// //     document.getElementById('scrubLabel').textContent =
// //       `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;

// //     updateChartAccountHighlightUI();
// //   }
// // }

// // function animateChartToIndex(targetIdx, duration = 260) {
// //   const c = document.getElementById('balanceChartContainer');
// //   const m = c?._chartMeta;
// //   if (!m?.pts.length) return;
// //   const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
// //   state.pinnedScrubIdx = clampedIdx;
// //   const startTx = m.currentTx;
// //   const endTx = m.centerX - m.pts[clampedIdx].x;
// //   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
// //   const startTime = performance.now();
// //   const step = (now) => {
// //     const t = Math.min(1, (now - startTime) / duration);
// //     const eased = 1 - Math.pow(1 - t, 3);
// //     applyChartSlideFrame(startTx + (endTx - startTx) * eased, t === 1, true);
// //     if (t < 1) state.snapAnimId = requestAnimationFrame(step);
// //     else state.snapAnimId = null;
// //   };
// //   state.snapAnimId = requestAnimationFrame(step);
// // }

// // function topRoundedBarPath(x, y, w, h, r = 4) {
// //   const rr = Math.min(r, w / 2, h);
// //   if (h <= 0.5) return '';
// //   return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
// // }

// // function renderInOutBarChart(data) {
// //   const container = document.getElementById('inOutChartContainer');
// //   const svg = document.getElementById('inOutChartSvg');
// //   if (!container || !svg) return;
// //   const buckets = data.buckets;

// //   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }

// //   const W = Math.max(280, Math.round(container.clientWidth || 420));
// //   const H = Math.max(226, Math.round(container.clientHeight || 248));
// //   const pad = { top: 20, right: 12, bottom: 48, left: 48 };
// //   const plotW = W - pad.left - pad.right;
// //   const plotH = H - pad.top - pad.bottom;
// //   const baseY = pad.top + plotH;
// //   const centerX = pad.left + plotW / 2;
// //   const spacing = Math.max(66, Math.min(92, plotW / 3.6));
// //   const barW = W < 360 ? 13 : 16;
// //   const barGap = 4;
// //   const axisY = H - 17;

// //   svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

// //   const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
// //   const activeIdx = (state.pinnedInOutIdx !== null && state.pinnedInOutIdx >= 0 && state.pinnedInOutIdx < buckets.length)
// //     ? state.pinnedInOutIdx
// //     : buckets.length - 1;
// //   const translateX = centerX - activeIdx * spacing;

// //   let gridHtml = '';
// //   for (let g = 0; g <= 3; g++) {
// //     const r = g / 3;
// //     const y = pad.top + r * plotH;
// //     const isBase = g === 3;
// //     gridHtml += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${isBase ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.1)'}" ${isBase ? '' : 'stroke-dasharray="3 4"'} />
// //       <text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="10.5">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`;
// //   }

// //   const groupsHtml = buckets.map((b, i) => {
// //     const cx = i * spacing;
// //     const ih = b.income > 0 ? Math.max(4, (b.income / maxVal) * plotH) : 2.5;
// //     const oh = b.spend > 0 ? Math.max(4, (b.spend / maxVal) * plotH) : 2.5;
// //     const inOp = b.income > 0 ? 1 : 0.25;
// //     const outOp = b.spend > 0 ? 1 : 0.25;
// //     return `
// //       <g data-io-grp="${i}">
// //         <path d="${topRoundedBarPath(cx - barW - barGap / 2, baseY - ih, barW, ih, 4)}" fill="#10B981" opacity="${inOp}" />
// //         <path d="${topRoundedBarPath(cx + barGap / 2, baseY - oh, barW, oh, 4)}" fill="#F43F5E" opacity="${outOp}" />
// //         <text data-io-lbl="${i}" x="${cx}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(b.shortLabel)}</text>
// //       </g>
// //     `;
// //   }).join('');

// //   const futureHtml = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
// //     `<text data-io-future="1" x="${(buckets.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`
// //   ).join('');

// //   const pText = buckets[activeIdx].shortLabel;
// //   const pW = Math.max(54, pText.length * 8 + 22);

// //   svg.innerHTML = `
// //     <defs>
// //       <clipPath id="ioPlotClip">
// //         <rect x="${pad.left}" y="0" width="${plotW + pad.right}" height="${H}" />
// //       </clipPath>
// //     </defs>
// //     ${gridHtml}
// //     <g clip-path="url(#ioPlotClip)">
// //       <g id="ioSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
// //         ${groupsHtml}
// //         ${futureHtml}
// //       </g>
// //     </g>
// //     <g id="ioAxisPillGroup" transform="translate(${centerX}, ${axisY})">
// //       <rect id="ioAxisPillRect" x="${-pW / 2}" y="-13" width="${pW}" height="26" rx="13" fill="#FF9933"/>
// //       <text id="ioAxisPillText" x="0" y="4.2" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
// //     </g>
// //   `;

// //   container._ioMeta = {
// //     buckets, W, H, centerX, spacing, axisY,
// //     currentTx: translateX,
// //     minTx: centerX - (buckets.length - 1) * spacing,
// //     maxTx: centerX,
// //   };
// //   applyInOutSlideFrame(translateX, true);
// // }

// // function applyInOutSlideFrame(tx, forceReadout = false) {
// //   const c = document.getElementById('inOutChartContainer');
// //   const m = c?._ioMeta;
// //   if (!m?.buckets.length) return;
// //   m.currentTx = tx;

// //   document.getElementById('ioSlideGroup')?.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);

// //   const floatIdx = (m.centerX - tx) / m.spacing;
// //   const idx = Math.max(0, Math.min(m.buckets.length - 1, Math.round(floatIdx)));
// //   const b = m.buckets[idx];

// //   const svg = document.getElementById('inOutChartSvg');
// //   svg?.querySelectorAll('[data-io-grp]').forEach(g => {
// //     const gi = Number(g.dataset.ioGrp);
// //     const dist = Math.abs(gi - floatIdx);
// //     const op = Math.max(0.32, 1 - dist * 0.42);
// //     g.style.opacity = op.toFixed(2);
// //   });

// //   const pillW = Math.max(54, b.shortLabel.length * 8 + 22);
// //   const fadeInner = pillW / 2 + 4;
// //   svg?.querySelectorAll('text[data-io-lbl], text[data-io-future]').forEach(el => {
// //     const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
// //     if (dist <= fadeInner) {
// //       el.style.opacity = '0';
// //     } else if (el.dataset.ioFuture) {
// //       el.style.opacity = Math.max(0.28, 0.56 - (dist / m.spacing) * 0.14).toFixed(2);
// //     } else {
// //       el.style.opacity = '1';
// //     }
// //   });

// //   if (state.lastInOutScrubIdx !== idx || forceReadout) {
// //     state.lastInOutScrubIdx = idx;
// //     const w = Math.max(54, b.shortLabel.length * 8 + 22);
// //     document.getElementById('ioAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
// //     document.getElementById('ioAxisPillRect')?.setAttribute('width', w.toFixed(1));
// //     const at = document.getElementById('ioAxisPillText');
// //     if (at) at.textContent = b.shortLabel;

// //     const net = b.income - b.spend;
// //     const ro = document.getElementById('inOutHoverReadout');
// //     if (ro) {
// //       ro.innerHTML = `<strong style="color:#F8FAFC">${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span> <span class="${net >= 0 ? 'text-income' : 'text-expense'}">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
// //     }
// //   }
// // }

// // function animateInOutToIndex(targetIdx, duration = 240) {
// //   const c = document.getElementById('inOutChartContainer');
// //   const m = c?._ioMeta;
// //   if (!m?.buckets.length) return;
// //   const clampedIdx = Math.max(0, Math.min(m.buckets.length - 1, targetIdx));
// //   state.pinnedInOutIdx = clampedIdx;
// //   const startTx = m.currentTx;
// //   const endTx = m.centerX - clampedIdx * m.spacing;
// //   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
// //   const startTime = performance.now();
// //   const step = (now) => {
// //     const t = Math.min(1, (now - startTime) / duration);
// //     const eased = 1 - Math.pow(1 - t, 3);
// //     applyInOutSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
// //     if (t < 1) state.inOutSnapAnimId = requestAnimationFrame(step);
// //     else state.inOutSnapAnimId = null;
// //   };
// //   state.inOutSnapAnimId = requestAnimationFrame(step);
// // }

// // /* ============================================================================
// //    9. DEDICATED CREDIT CARDS CHART (T-003 Per-Card Scrub Dots)
// //    ============================================================================ */
// // function renderCardChartLegend(data) {
// //   const leg = document.getElementById('cardChartLegend');
// //   if (!leg) return;
// //   if (data.cardSeries.length === 0) {
// //     leg.innerHTML = '';
// //     setInspectVisible(document.getElementById('cardChartInspectWrap'), false);
// //     return;
// //   }

// //   let html = `<button type="button" data-leg-card="all" class="chart-legend-chip ${state.selectedCardId === 'all' && !state.pinnedCardLineId ? 'is-active' : ''}" style="border-color:rgba(251,113,133,0.42);color:#FDA4AF"><span class="chart-legend-chip__line" style="border-top-color:#FB7185"></span>Total Due</button>`;
// //   html += data.cardSeries.map(s => {
// //     const isActive = (state.selectedCardId === s.acc.id || state.pinnedCardLineId === s.acc.id || state.hoveredCardLineId === s.acc.id);
// //     return `<button type="button" data-leg-card="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
// //   }).join('');

// //   leg.innerHTML = html;
// //   bindBankLogoFallbacks(leg);

// //   leg.querySelectorAll('[data-leg-card]').forEach(btn => {
// //     const id = btn.dataset.legCard;
// //     btn.addEventListener('mouseenter', () => {
// //       if (state.selectedCardId !== 'all') return;
// //       state.hoveredCardLineId = id === 'all' ? null : id;
// //       updateCardChartHighlightUI();
// //     });
// //     btn.addEventListener('mouseleave', () => {
// //       state.hoveredCardLineId = null;
// //       updateCardChartHighlightUI();
// //     });
// //     btn.addEventListener('click', () => {
// //       state.selectedCardId = (id === 'all' || state.selectedCardId === id) ? 'all' : id;
// //       state.hoveredCardLineId = null;
// //       state.pinnedCardLineId = null;
// //       state.lastCardScrubIdx = -1;
// //       state.pinnedCardScrubIdx = null;
// //       renderAll();
// //     });
// //   });
// // }

// // function updateCardChartHighlightUI() {
// //   const wrap = document.getElementById('cardChartInspectWrap');
// //   const banner = document.getElementById('cardChartInspectBanner');
// //   if (state.selectedCardId !== 'all') {
// //     setInspectVisible(wrap, false);
// //     return;
// //   }
// //   const focusId = state.hoveredCardLineId || state.pinnedCardLineId;
// //   const meta = document.getElementById('cardChartContainer')?._cardMeta;
// //   const idx = state.lastCardScrubIdx >= 0 ? state.lastCardScrubIdx : (meta?.pts.length - 1 || 0);
// //   const series = focusId && state.computed ? state.computed.cardSeries.find(s => s.acc.id === focusId) : null;

// //   document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-line]').forEach(el => {
// //     const isHit = el.dataset.cardLine === focusId;
// //     el.style.opacity = !focusId ? '0.78' : isHit ? '1' : '0.18';
// //     if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
// //   });

// //   document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-dot]').forEach(dot => {
// //     const isHit = dot.dataset.cardDot === focusId;
// //     dot.style.opacity = !focusId ? '1' : isHit ? '1' : '0.22';
// //   });

// //   if (focusId && series && state.computed?.buckets[idx]) {
// //     const b = state.computed.buckets[idx];
// //     const due = series.dues[idx] ?? 0;
// //     banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(due)} Due</strong>`;
// //     bindBankLogoFallbacks(banner);
// //     setInspectVisible(wrap, true);
// //   } else {
// //     setInspectVisible(wrap, false);
// //   }
// // }

// // function renderCreditCardsChart(data) {
// //   const emptyBox = document.getElementById('cardChartEmptyState');
// //   const liveWrap = document.getElementById('cardChartLiveWrap');
// //   const scaleToggle = document.getElementById('cardScaleToggle');
// //   const controls = document.getElementById('cardChartControls');
// //   const payBtn = document.getElementById('cardChartPayBillBtn');
// //   const cards = data.cardSeries;

// //   if (cards.length === 0) {
// //     setVisible(emptyBox, true);
// //     setVisible(liveWrap, false);
// //     setVisible(scaleToggle, false);
// //     setVisible(controls, false);
// //     document.getElementById('cardChartTopMeta').textContent = 'Separate from bank cash';
// //     return;
// //   }

// //   setVisible(emptyBox, false);
// //   setVisible(liveWrap, true);
// //   setVisible(controls, true);

// //   const isSingle = state.selectedCardId !== 'all';
// //   const activeSeries = isSingle ? cards.find(s => s.acc.id === state.selectedCardId) : null;
// //   setVisible(scaleToggle, Boolean(isSingle && activeSeries && activeSeries.stats.limit > 0));
// //   setVisible(payBtn, Boolean(isSingle && activeSeries && activeSeries.stats.used > 0));
// //   if (payBtn && activeSeries) {
// //     payBtn.textContent = `Pay ${activeSeries.acc.name.slice(0, 12)}`;
// //   }

// //   const totalLimit = activeSeries ? activeSeries.stats.limit : cards.reduce((s, c) => s + c.stats.limit, 0);
// //   const latestDue = activeSeries ? activeSeries.stats.used : cards.reduce((s, c) => s + c.stats.used, 0);
// //   const pct = totalLimit > 0 ? Math.round((latestDue / totalLimit) * 100) : 0;
// //   const overBy = totalLimit > 0 && latestDue > totalLimit ? latestDue - totalLimit : 0;
// //   const avail = Math.max(0, totalLimit - latestDue);

// //   document.getElementById('cardChartTopMeta').textContent = `${fmtINR(totalLimit, true)} limit • ${pct}% used`;
// //   document.getElementById('cardChartSubText').textContent = isSingle
// //     ? 'Single-card spending trend & CIBIL limit lines'
// //     : 'Tap a card chip to inspect limit thresholds';

// //   const fillEl = document.getElementById('cardChartUtilFill');
// //   fillEl.style.width = `${Math.min(100, pct)}%`;
// //   fillEl.className = `card-util-bar__fill ${pct > 70 ? 'budget-bar__fill--over' : pct > 30 ? 'cc-util-fill--warn' : 'budget-bar__fill--ok'}`;
// //   document.getElementById('cardChartUtilMeta').textContent = pct > 70
// //     ? `${pct}% utilization (High CIBIL impact)`
// //     : pct > 30 ? `${pct}% utilization (Watchful >30%)`
// //     : `${pct}% utilization (CIBIL healthy ≤30%)`;
// //   const availEl = document.getElementById('cardChartUtilAvail');
// //   availEl.textContent = overBy > 0 ? `Over by ${fmtINR(overBy)}` : `${fmtINR(avail)} avail`;
// //   availEl.className = overBy > 0 ? 'text-expense tabular-nums' : 'tabular-nums';

// //   const container = document.getElementById('cardChartContainer');
// //   const svg = document.getElementById('cardChartSvg');
// //   if (!container || !svg) return;
// //   if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

// //   const W = Math.max(300, Math.round(container.clientWidth || 560));
// //   const H = Math.max(180, Math.round(container.clientHeight || 204));
// //   const pad = { top: 20, bottom: 42 };
// //   const plotH = H - pad.top - pad.bottom;
// //   const centerX = W / 2;
// //   const spacing = Math.max(72, Math.min(108, W / 4.2));
// //   const axisY = H - 15;
// //   const capW = W < 400 ? 36 : 42;
// //   svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

// //   const buckets = data.buckets;
// //   const dueTotals = buckets.map((_, i) => isSingle && activeSeries ? activeSeries.dues[i] : cards.reduce((s, c) => s + c.dues[i], 0));
// //   const avgVal = dueTotals.reduce((s, v) => s + v, 0) / (dueTotals.length || 1);

// //   let minV = 0;
// //   let maxV = Math.max(1000, ...dueTotals);
// //   if (isSingle && activeSeries && activeSeries.stats.limit > 0 && state.cardChartScale === 'limit') {
// //     maxV = Math.max(activeSeries.stats.limit * 1.12, ...dueTotals) * 1.04;
// //   } else {
// //     maxV = Math.max(1000, maxV * 1.24);
// //   }

// //   const yFor = v => pad.top + plotH - ((v - minV) / Math.max(1, maxV - minV)) * plotH;
// //   const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(dueTotals[i]), bucket: b, due: dueTotals[i] }));
// //   const spline = computeMonotoneSpline(pts);

// //   const activeIdx = (state.pinnedCardScrubIdx !== null && state.pinnedCardScrubIdx >= 0 && state.pinnedCardScrubIdx < pts.length)
// //     ? state.pinnedCardScrubIdx : pts.length - 1;
// //   const translateX = centerX - pts[activeIdx].x;
// //   const curveColor = isSingle && activeSeries ? activeSeries.color : '#FB7185';

// //   let thresholdsHtml = '';
// //   if (isSingle && activeSeries && activeSeries.stats.limit > 0) {
// //     const lim = activeSeries.stats.limit;
// //     const lines = [
// //       { v: lim * 0.3, color: '#10B981', dash: '4 4', op: 0.72, lbl: `30% ${fmtAvgBadgeINR(lim * 0.3)}` },
// //       { v: lim * 0.7, color: '#EAB308', dash: '4 4', op: 0.78, lbl: `70% ${fmtAvgBadgeINR(lim * 0.7)}` },
// //       { v: lim,       color: '#F43F5E', dash: '',    op: 0.9,  lbl: `MAX ${fmtAvgBadgeINR(lim)}` },
// //     ];
// //     thresholdsHtml = lines.filter(l => l.v <= maxV).map(l => {
// //       const ly = yFor(l.v);
// //       const pw = Math.max(66, l.lbl.length * 6.4 + 14);
// //       return `<line x1="6" y1="${ly.toFixed(1)}" x2="${W - 6}" y2="${ly.toFixed(1)}" stroke="${l.color}" stroke-width="${l.dash ? 1.25 : 1.6}" ${l.dash ? `stroke-dasharray="${l.dash}"` : ''} opacity="${l.op}" />
// //         <rect x="6" y="${(ly - 9.5).toFixed(1)}" width="${pw}" height="19" rx="9.5" fill="#111620" stroke="${l.color}" stroke-width="1" opacity="0.95" />
// //         <text x="${6 + pw / 2}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" fill="${l.color}" font-size="9.5" font-weight="700">${escapeHtml(l.lbl)}</text>`;
// //     }).join('');
// //   } else {
// //     const avgY = Math.max(pad.top + 12, Math.min(pad.top + plotH - 12, yFor(avgVal)));
// //     const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
// //     const avgPillW = Math.max(78, avgText.length * 7 + 18);
// //     thresholdsHtml = `<line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.2)" stroke-width="1.2" stroke-dasharray="4 6"/>
// //       <rect x="4" y="${avgY - 11.5}" width="${avgPillW}" height="23" rx="11.5" fill="#8E94A0" stroke="#111620" stroke-width="2"/>
// //       <text x="${4 + avgPillW / 2}" y="${avgY + 3.5}" text-anchor="middle" fill="#070A0F" font-size="10.5" font-weight="700">${escapeHtml(avgText)}</text>`;
// //   }

// //   const overlaySplines = (!isSingle && cards.length > 1) ? cards.map(s => {
// //     const sPts = s.dues.map((v, i) => ({ x: i * spacing, y: yFor(v) }));
// //     return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) };
// //   }) : [];

// //   const overlayPaths = overlaySplines.map(s =>
// //     `<g>
// //       <path data-card-line="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" opacity="0.78"/>
// //       <path data-card-hit="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer"/>
// //     </g>`
// //   ).join('');

// //   const overlayDotsHtml = overlaySplines.map(s =>
// //     `<circle data-card-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#111620" stroke-width="2" />`
// //   ).join('');

// //   const xLabels = pts.map((p, i) =>
// //     `<text data-card-lbl="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(p.bucket.shortLabel)}</text>`
// //   ).join('');
// //   const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
// //     `<text data-card-future="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`
// //   ).join('');

// //   const pText = pts[activeIdx].bucket.shortLabel;
// //   const pW = Math.max(52, pText.length * 8 + 22);

// //   svg.innerHTML = `
// //     <defs>
// //       <linearGradient id="ccVig" x1="0" y1="0" x2="1" y2="0">
// //         <stop offset="0%" stop-color="#111620" stop-opacity="1"/>
// //         <stop offset="16%" stop-color="#111620" stop-opacity="0.5"/>
// //         <stop offset="40%" stop-color="#111620" stop-opacity="0"/>
// //         <stop offset="60%" stop-color="#111620" stop-opacity="0"/>
// //         <stop offset="84%" stop-color="#111620" stop-opacity="0.5"/>
// //         <stop offset="100%" stop-color="#111620" stop-opacity="1"/>
// //       </linearGradient>
// //     </defs>
// //     <rect x="${centerX - capW / 2}" y="${pad.top - 4}" width="${capW}" height="${plotH + 8}" rx="${capW / 2}" fill="rgba(148,163,184,0.12)"/>
// //     <g id="cardSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
// //       ${overlayPaths}
// //       <path d="${spline.path}" fill="none" stroke="#111620" stroke-width="6.5" stroke-linecap="round"/>
// //       <path d="${spline.path}" fill="none" stroke="${curveColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
// //     </g>
// //     <rect x="0" y="0" width="${W}" height="${H - 32}" fill="url(#ccVig)" pointer-events="none"/>
// //     ${thresholdsHtml}
// //     <g id="cardLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
// //       ${xLabels}
// //       ${futureLabels}
// //     </g>
// //     ${overlayDotsHtml}
// //     <circle id="ccScrubGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="12" fill="${curveColor}38"/>
// //     <circle id="ccScrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="6.5" fill="${curveColor}" stroke="#111620" stroke-width="2.8"/>
// //     <g id="ccAxisPillGroup" transform="translate(${centerX}, ${axisY})">
// //       <rect id="ccAxisPillRect" x="${-pW / 2}" y="-12.5" width="${pW}" height="25" rx="12.5" fill="#FF9933"/>
// //       <text id="ccAxisPillText" x="0" y="4.1" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
// //     </g>
// //   `;

// //   svg.querySelectorAll('[data-card-hit]').forEach(hit => {
// //     const id = hit.dataset.cardHit;
// //     hit.addEventListener('pointerenter', () => { state.hoveredCardLineId = id; updateCardChartHighlightUI(); });
// //     hit.addEventListener('pointerleave', () => { state.hoveredCardLineId = null; updateCardChartHighlightUI(); });
// //     hit.addEventListener('click', (e) => {
// //       e.stopPropagation();
// //       state.selectedCardId = id;
// //       state.hoveredCardLineId = null;
// //       state.pinnedCardLineId = null;
// //       state.lastCardScrubIdx = -1;
// //       state.pinnedCardScrubIdx = null;
// //       renderAll();
// //     });
// //   });

// //   container._cardMeta = {
// //     pts, tangents: spline.tangents, overlaySplines,
// //     W, H, centerX, spacing, axisY,
// //     currentTx: translateX,
// //     minTx: centerX - pts[pts.length - 1].x,
// //     maxTx: centerX,
// //     totalLimit, isSingle, activeSeries,
// //   };

// //   renderCardChartLegend(data);
// //   applyCardSlideFrame(translateX, true);
// //   updateCardChartHighlightUI();
// // }

// // function applyCardSlideFrame(tx, forceReadout = false) {
// //   const c = document.getElementById('cardChartContainer');
// //   const m = c?._cardMeta;
// //   if (!m?.pts.length) return;
// //   m.currentTx = tx;

// //   const tStr = `translate(${tx.toFixed(2)}, 0)`;
// //   document.getElementById('cardSlideGroup')?.setAttribute('transform', tStr);
// //   document.getElementById('cardLabelSlideGroup')?.setAttribute('transform', tStr);

// //   const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing));
// //   const idx = Math.round(clampedFloat);
// //   const p = m.pts[idx];

// //   const sy = evalSplineY(m.pts, m.tangents, clampedFloat);
// //   document.getElementById('ccScrubDot')?.setAttribute('cy', sy.toFixed(2));
// //   document.getElementById('ccScrubGlow')?.setAttribute('cy', sy.toFixed(2));

// //   m.overlaySplines?.forEach(s => {
// //     const dotY = evalSplineY(s.pts, s.spline.tangents, clampedFloat);
// //     const dot = document.querySelector(`[data-card-dot="${s.acc.id}"]`);
// //     if (dot) dot.setAttribute('cy', dotY.toFixed(2));
// //   });

// //   const pillW = Math.max(52, p.bucket.shortLabel.length * 8 + 22);
// //   const fadeInner = pillW / 2 + 4;
// //   document.getElementById('cardChartSvg')?.querySelectorAll('text[data-card-lbl], text[data-card-future]').forEach(el => {
// //     const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
// //     if (dist <= fadeInner) el.style.opacity = '0';
// //     else el.style.opacity = (dist / m.spacing <= 1.2 ? 0.56 : 0.34).toFixed(2);
// //   });

// //   if (state.lastCardScrubIdx !== idx || forceReadout) {
// //     state.lastCardScrubIdx = idx;
// //     const lb = p.bucket.shortLabel;
// //     const w = Math.max(52, lb.length * 8 + 22);
// //     document.getElementById('ccAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
// //     document.getElementById('ccAxisPillRect')?.setAttribute('width', w.toFixed(1));
// //     const at = document.getElementById('ccAxisPillText');
// //     if (at) at.textContent = lb;

// //     const val = p.due;
// //     document.getElementById('cardChartHeroDue').textContent = fmtINR(val);
// //     const badge = document.getElementById('cardChartHeroTag');
// //     badge.textContent = val > 0 ? 'DUE' : 'CLEAR';
// //     badge.className = `card-due-tag ${val > 0 ? '' : 'card-due-tag--clear'}`;

// //     const over = m.totalLimit > 0 && val > m.totalLimit ? val - m.totalLimit : 0;
// //     const avail = Math.max(0, m.totalLimit - val);
// //     document.getElementById('cardChartHeroSub').textContent = over > 0
// //       ? `${p.bucket.label} • Over limit by ${fmtINR(over)}`
// //       : `${p.bucket.label} • ${fmtINR(avail)} available of ${fmtINR(m.totalLimit)}`;

// //     updateCardChartHighlightUI();
// //   }
// // }

// // function animateCardToIndex(targetIdx, duration = 240) {
// //   const c = document.getElementById('cardChartContainer');
// //   const m = c?._cardMeta;
// //   if (!m?.pts.length) return;
// //   const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
// //   state.pinnedCardScrubIdx = clampedIdx;
// //   const startTx = m.currentTx;
// //   const endTx = m.centerX - m.pts[clampedIdx].x;
// //   if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }
// //   const startTime = performance.now();
// //   const step = (now) => {
// //     const t = Math.min(1, (now - startTime) / duration);
// //     const eased = 1 - Math.pow(1 - t, 3);
// //     applyCardSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
// //     if (t < 1) state.cardSnapAnimId = requestAnimationFrame(step);
// //     else state.cardSnapAnimId = null;
// //   };
// //   state.cardSnapAnimId = requestAnimationFrame(step);
// // }

// // /* ============================================================================
// //    10. CATEGORY DONUT & GROUPED LEDGER
// //    ============================================================================ */
// // function renderCategoryDonut(data) {
// //   const svg = document.getElementById('categoryDonutSvg');
// //   const legend = document.getElementById('categoryLegendList');
// //   setVisible(document.getElementById('donutClearFilterBtn'), Boolean(state.selectedCategoryFilter));
// //   document.getElementById('donutRangeBadge').textContent = data.rangeName;

// //   const cats = data.rankedCategories;
// //   const total = cats.reduce((s, c) => s + c.total, 0);

// //   const setCenter = (cid = state.selectedCategoryFilter) => {
// //     const l = document.getElementById('donutCenterLabel');
// //     const a = document.getElementById('donutCenterAmount');
// //     const s = document.getElementById('donutCenterSub');
// //     if (cid) {
// //       const m = cats.find(c => c.id === cid) || CATEGORY_MAP[cid] || CATEGORY_MAP.other;
// //       const v = m.total || 0;
// //       l.textContent = m.label; l.style.color = m.color;
// //       a.textContent = fmtINR(v);
// //       s.textContent = `${total > 0 ? Math.round((v / total) * 100) : 0}% of spend`;
// //     } else {
// //       l.textContent = 'Total Spend'; l.style.color = '';
// //       a.textContent = fmtINR(total);
// //       s.textContent = cats.length ? `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}` : 'No spend yet';
// //     }
// //   };

// //   const R = 82, C = 2 * Math.PI * R;
// //   if (total <= 0) {
// //     svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22"/>`;
// //     setCenter(null);
// //     legend.innerHTML = `<div class="empty-box"><p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p><button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button></div>`;
// //     document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal());
// //     return;
// //   }

// //   const ringSlices = cats.length > 7
// //     ? [
// //         ...cats.slice(0, 6),
// //         { id: '__tail__', label: 'Other', color: '#64748B', total: cats.slice(6).reduce((s, x) => s + x.total, 0) },
// //       ]
// //     : cats;

// //   let html = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22"/>`;
// //   let off = 0;
// //   ringSlices.forEach(cat => {
// //     const arc = (cat.total / total) * C;
// //     const gap = ringSlices.length === 1 ? 0 : Math.min(2.4, arc * 0.25);
// //     const dash = ringSlices.length === 1 ? C : Math.max(1.5, arc - gap);
// //     const sel = state.selectedCategoryFilter === cat.id;
// //     html += `<circle class="donut-slice" tabindex="0" role="button" aria-pressed="${sel}" data-cat-id="${escapeHtml(cat.id)}" cx="110" cy="110" r="${R}" fill="none" stroke="${cat.color}" stroke-width="${sel ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 110 110)" opacity="${state.selectedCategoryFilter && !sel ? 0.28 : 1}"/>`;
// //     off += arc;
// //   });

// //   svg.innerHTML = html;
// //   setCenter(state.selectedCategoryFilter);

// //   const toggle = id => {
// //     if (id === '__tail__') return;
// //     state.selectedCategoryFilter = state.selectedCategoryFilter === id ? null : id;
// //     if (state.selectedCategoryFilter && state.ledgerTypeFilter !== 'all' && state.ledgerTypeFilter !== 'expense') {
// //       state.ledgerTypeFilter = 'all';
// //     }
// //     renderAll();
// //   };

// //   svg.querySelectorAll('.donut-slice').forEach(el => {
// //     const id = el.dataset.catId;
// //     if (id !== '__tail__') {
// //       el.addEventListener('mouseenter', () => setCenter(id));
// //       el.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
// //       el.addEventListener('click', () => toggle(id));
// //       el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(id); } });
// //     }
// //   });

// //   legend.innerHTML = cats.map(cat => {
// //     const pct = Math.round((cat.total / total) * 100);
// //     let bh = '';
// //     if (cat.budget > 0) {
// //       const rp = Math.round((cat.monthSpend / cat.budget) * 100);
// //       const bp = Math.min(100, rp);
// //       const over = cat.monthSpend > cat.budget;
// //       bh = `<div class="budget-bar"><div class="budget-bar__meta"><span class="${over ? 'text-expense' : ''}">This Month: ${fmtINR(cat.monthSpend)} / ${fmtINR(cat.budget)}</span><span class="${over ? 'text-expense' : ''}">${rp}%</span></div><div class="budget-bar__track"><div class="budget-bar__fill ${over ? 'budget-bar__fill--over' : bp >= 85 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok'}" style="width:${bp}%"></div></div></div>`;
// //     }
// //     return `<button type="button" data-cat-row="${escapeHtml(cat.id)}" class="cat-legend-row ${state.selectedCategoryFilter === cat.id ? 'is-selected' : ''}"><div class="cat-legend-row__top"><div class="cat-legend-row__left"><span class="cat-icon-box" style="background:${cat.color}20;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><div class="min-w-0"><div class="cat-legend-row__name">${escapeHtml(cat.label)}</div><div class="cat-legend-row__share">${pct}% share</div></div></div><div class="cat-legend-row__amt">${fmtINR(cat.total)}</div></div>${bh}</button>`;
// //   }).join('');

// //   legend.querySelectorAll('.cat-legend-row').forEach(b => {
// //     b.addEventListener('mouseenter', () => setCenter(b.dataset.catRow));
// //     b.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
// //     b.addEventListener('click', () => toggle(b.dataset.catRow));
// //   });
// // }

// // function renderLedger(data) {
// //   const list = document.getElementById('ledgerList');
// //   document.getElementById('ledgerRangeBadge').textContent = data.rangeName;
// //   setVisible(document.getElementById('activeCategoryChip'), Boolean(state.selectedCategoryFilter));
// //   if (state.selectedCategoryFilter) {
// //     document.getElementById('activeCategoryChipText').textContent = CATEGORY_MAP[state.selectedCategoryFilter]?.label || state.selectedCategoryFilter;
// //   }
// //   document.querySelectorAll('.ledger-type-btn').forEach(b => b.classList.toggle('is-active', b.dataset.ledgerType === state.ledgerTypeFilter));

// //   const filtered = getFilteredLedgerTxs(data);
// //   document.getElementById('ledgerCountBadge').textContent = String(filtered.length);

// //   if (!filtered.length) {
// //     list.innerHTML = `<div class="ledger-empty">${state.accounts.length === 0 ? 'Add your first bank, wallet, or card above to start logging.' : `No transactions found in the ${escapeHtml(data.rangeName)} window.`}</div>`;
// //     return;
// //   }

// //   const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
// //   let html = '';
// //   let lastDate = '';

// //   filtered.forEach(tx => {
// //     if (tx.date !== lastDate) {
// //       lastDate = tx.date;
// //       html += `<div class="ledger-date-header">${escapeHtml(formatDateGroupHeader(tx.date))}</div>`;
// //     }
// //     const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other;
// //     const isT = tx.type === 'transfer';
// //     const isI = tx.type === 'income';
// //     const clr = isT ? '#FF9933' : cat.color;
// //     const path = isT ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon;
// //     const meta = isT
// //       ? `${escapeHtml(map[resolveAccountId(tx)] || 'Account')} → ${escapeHtml(map[tx.toAccountId] || 'Account')}`
// //       : `${escapeHtml(cat.label)} • ${escapeHtml(map[resolveAccountId(tx)] || 'Account')} • ${escapeHtml(tx.method || 'UPI')}`;

// //     html += `<div class="ledger-row"><div class="ledger-row__left"><span class="ledger-row__icon" style="background:${clr}1c;color:${clr}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg></span><div class="min-w-0"><div class="ledger-row__title">${escapeHtml(tx.title)}</div><div class="ledger-row__meta">${meta}</div>${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}</div></div><div class="ledger-row__right"><span class="ledger-row__amount ${isT ? 'text-saffron' : isI ? 'text-income' : 'text-expense'}">${isT ? '⇄ ' : isI ? '+' : '-'}${fmtINR(tx.amount)}</span><div class="ledger-row__actions"><button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button></div></div></div>`;
// //   });

// //   list.innerHTML = html;
// //   list.querySelectorAll('[data-edit-tx]').forEach(b => b.addEventListener('click', () => openTxModal(b.dataset.editTx)));
// //   list.querySelectorAll('[data-del-tx]').forEach(b => b.addEventListener('click', () => {
// //     const tx = state.transactions.find(t => t.id === b.dataset.delTx);
// //     if (!tx) return;
// //     state.pendingDeleteTxId = tx.id;
// //     document.getElementById('confirmDeleteTxText').textContent = `Delete "${tx.title}" (${fmtINR(tx.amount)}) on ${fmtShortDate(tx.date)}?`;
// //     openModal('confirmDeleteTxModal');
// //   }));
// // }

// // /* ============================================================================
// //    11. MODALS, FOCUS TRAP, ACCOUNT PICKERS & PASSWORD VAULT
// //    ============================================================================ */
// // function getFocusableElements(container) {
// //   return Array.from(container.querySelectorAll(
// //     'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
// //   )).filter(el => el.offsetParent !== null);
// // }

// // function openModal(id) {
// //   const el = document.getElementById(id);
// //   if (!el || !el.classList.contains('is-hidden')) return;
// //   state.modalStack.push({ id, ret: document.activeElement });
// //   setVisible(el, true);
// //   const f = getFocusableElements(el);
// //   if (f[0]) setTimeout(() => f[0].focus(), 20);
// // }

// // function closeModal(id) {
// //   const el = document.getElementById(id);
// //   if (!el || el.classList.contains('is-hidden')) return;
// //   setVisible(el, false);

// //   if (id === 'accountsModal') {
// //     state.unlockedEditAccId = null;
// //     state.unlockedCardLimitAccId = null;
// //     ['accNumber', 'accIfsc', 'accBranch'].forEach(f => { const i = document.getElementById(f); if (i) i.value = ''; });
// //   }
// //   if (id === 'bankDetailsModal') {
// //     state.viewingBankAccId = null;
// //     document.getElementById('bankDetailsBody').innerHTML = '';
// //   }
// //   if (id === 'confirmPasswordModal') {
// //     state.pendingPasswordCallback = null;
// //     document.getElementById('confirmPasswordInput').value = '';
// //     setVisible(document.getElementById('confirmPasswordError'), false);
// //   }

// //   const i = state.modalStack.findIndex(m => m.id === id);
// //   const e = i >= 0 ? state.modalStack.splice(i, 1)[0] : null;
// //   if (e?.ret?.focus) { try { e.ret.focus(); } catch (_) {} }
// // }

// // function requestPasswordConfirmation(sub, cb) {
// //   state.pendingPasswordCallback = cb;
// //   document.getElementById('confirmPasswordSubtitle').textContent = sub;
// //   setVisible(document.getElementById('confirmPasswordError'), false);
// //   document.getElementById('confirmPasswordInput').value = '';
// //   openModal('confirmPasswordModal');
// // }

// // async function openUnlockedBankDetailsModal(accId) {
// //   const acc = state.accounts.find(a => a.id === accId);
// //   if (!acc || isCreditCard(acc)) return;
// //   try {
// //     const secrets = await fetchAccountSecretsOnDemand(accId);
// //     if (secrets.needsLegacyMigration) {
// //       await saveAccount(acc, {
// //         accountNumber: secrets.accountNumber,
// //         ifscCode: secrets.ifscCode,
// //         branch: secrets.branch,
// //       });
// //     }
// //     state.viewingBankAccId = acc.id;
// //     document.getElementById('bankDetailsModalTitle').textContent = `${acc.name} — Bank Details`;

// //     const rows = [
// //       { label: 'Account Number', value: secrets.accountNumber || '', mono: true },
// //       { label: 'IFSC Code', value: secrets.ifscCode || '', mono: true },
// //       { label: 'Branch', value: secrets.branch || '', mono: false },
// //     ];
// //     const body = document.getElementById('bankDetailsBody');
// //     const hasAnyValue = rows.some(r => Boolean(r.value));

// //     body.innerHTML = rows.map((r, i) => `
// //       <div class="detail-row">
// //         <div class="min-w-0">
// //           <div class="detail-row__label">${escapeHtml(r.label)}</div>
// //           <div class="detail-row__value ${r.value ? '' : 'is-empty'} ${r.mono ? 'is-mono' : ''}">${r.value ? escapeHtml(r.value) : 'Not added'}</div>
// //         </div>
// //         ${r.value ? `<button type="button" data-copy-idx="${i}" class="btn btn--surface btn--sm shrink-0">Copy</button>` : ''}
// //       </div>
// //     `).join('') + (hasAnyValue ? `<button type="button" id="copyAllBankDetailsBtn" class="btn btn--saffron-soft btn--sm" style="width:100%;margin-top:0.25rem;">Copy All Details</button>` : '');

// //     body.querySelectorAll('[data-copy-idx]').forEach(b => {
// //       b.addEventListener('click', () => {
// //         const r = rows[Number(b.dataset.copyIdx)];
// //         if (r?.value) copyTextToClipboard(r.value, r.label);
// //       });
// //     });

// //     document.getElementById('copyAllBankDetailsBtn')?.addEventListener('click', () => {
// //       copyTextToClipboard([`Account: ${acc.name}`, ...rows.filter(r => r.value).map(r => `${r.label}: ${r.value}`)].join('\n'), 'All bank details');
// //     });

// //     openModal('bankDetailsModal');
// //   } catch (err) {
// //     showToast(`Could not load details: ${err?.message || 'Permission denied.'}`, 'error');
// //   }
// // }

// // function renderLogoAndColorPickers() {
// //   const lp = document.getElementById('accLogoPickerGrid');
// //   if (lp) {
// //     lp.innerHTML = BANK_LOGOS.map(b => {
// //       const active = state.accFormLogo === b.id;
// //       const style = `background:${state.accFormColor}22;color:${state.accFormColor};border-color:${state.accFormColor}44;`;
// //       const badge = b.src
// //         ? `<span class="bank-badge" style="${style}"><img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.label)}" class="bank-badge__img"/><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(b.short)}</span></span>`
// //         : `<span class="bank-badge" style="${style}"><span class="bank-badge__fallback">${escapeHtml(b.short)}</span></span>`;
// //       return `<button type="button" data-pick-logo="${b.id}" class="logo-pick-btn ${active ? 'is-active' : ''}">${badge}<span>${escapeHtml(b.label)}</span></button>`;
// //     }).join('');
// //     bindBankLogoFallbacks(lp);

// //     lp.querySelectorAll('[data-pick-logo]').forEach(btn => {
// //       btn.addEventListener('click', () => {
// //         state.accFormLogo = btn.dataset.pickLogo;
// //         state.accLogoManualOverride = true;
// //         if (!state.accColorManualOverride && BANK_LOGO_MAP[state.accFormLogo]?.defaultColor) {
// //           state.accFormColor = BANK_LOGO_MAP[state.accFormLogo].defaultColor;
// //         }
// //         renderLogoAndColorPickers();
// //       });
// //     });
// //   }

// //   const cp = document.getElementById('accColorSwatches');
// //   if (cp) {
// //     cp.innerHTML = ACCOUNT_COLORS.map(hex =>
// //       `<button type="button" data-pick-color="${hex}" aria-label="${hex}" class="color-swatch-btn ${state.accFormColor.toUpperCase() === hex ? 'is-active' : ''}" style="background:${hex}"></button>`
// //     ).join('');
// //     cp.querySelectorAll('[data-pick-color]').forEach(btn => {
// //       btn.addEventListener('click', () => {
// //         state.accFormColor = btn.dataset.pickColor;
// //         state.accColorManualOverride = true;
// //         renderLogoAndColorPickers();
// //       });
// //     });
// //   }

// //   const customInp = document.getElementById('accColorCustom');
// //   if (customInp && /^#[0-9A-Fa-f]{6}$/.test(state.accFormColor)) {
// //     customInp.value = state.accFormColor;
// //   }
// // }

// // function syncAccountTypePanels() {
// //   const isCard = document.getElementById('accType').value === 'Credit Card';
// //   setVisible(document.getElementById('accStandardBalPanel'), !isCard);
// //   setVisible(document.getElementById('accCreditCardPanel'), isCard);
// //   setVisible(document.getElementById('accBankVaultPanel'), !isCard);
// //   if (isCard) {
// //     updateCardLimitLockUI();
// //   }
// // }

// // // function updateCardLimitLockUI() {
// // //   const editId = document.getElementById('accEditId')?.value || '';
// // //   const existing = editId ? state.accounts.find(a => a.id === editId) : null;
// // //   const isExistingCard = Boolean(existing && isCreditCard(existing));
// // //   const unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId;
// // //   setVisible(document.getElementById('accLimitLockedBox'), isExistingCard && !unlocked);
// // //   setVisible(document.getElementById('accCreditLimitWrap'), unlocked);
// // //   if (isExistingCard && !unlocked) {
// // //     const valEl = document.getElementById('accLimitLockedVal');
// // //     if (valEl) valEl.textContent = fmtINR(existing.creditLimit || 0);
// // //   }
// // // }

// // /* Targeted T-005 Patch for app.js — drop into the corresponding functions */

// // // 1. Replace updateCardLimitLockUI() + add updateCardCreditHints()
// // function updateCardCreditHints() {
// //   const editId = document.getElementById('accEditId')?.value || '';
// //   const existing = editId ? state.accounts.find(a => a.id === editId) : null;
// //   // const isExistingCard = Boolean(existing && isCreditCard(existing));
// //   const unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId;

// //   const unlockHint = document.getElementById('accLimitUnlockHint');
// //   if (unlockHint) {
// //     unlockHint.textContent = isExistingCard && !unlocked
// //       ? 'Max Limit is locked. Click "Unlock Limit" and confirm your password to change it.'
// //       : '';
// //     setVisible(unlockHint, Boolean(isExistingCard && !unlocked));
// //   }

// //   const limitVal = unlocked
// //     ? Math.max(0, Number(document.getElementById('accCreditLimit')?.value) || 0)
// //     : Math.max(0, Number(existing?.creditLimit) || 0);
// //   const rawUsed = document.getElementById('accCardUsed')?.value?.trim() ?? '';
// //   const liveStats = existing ? computeCreditCardStats(existing) : null;
// //   const usedVal = rawUsed !== ''
// //     ? Math.max(0, Number(rawUsed) || 0)
// //     : (liveStats ? liveStats.used : 0);
// //   const availVal = Math.max(0, limitVal - usedVal);

// //   const formulaHint = document.getElementById('accCreditFormulaHint');
// //   if (formulaHint) {
// //     formulaHint.textContent = `Available ${fmtINR(availVal)} • Stored Debt ${fmtINR(usedVal)}`;
// //   }

// //   const overpaidHint = document.getElementById('ccOverpaidHint');
// //   if (overpaidHint) {
// //     const overpaid = liveStats?.creditBalance > 0;
// //     overpaidHint.textContent = overpaid
// //       ? `Card currently has a credit/overpayment balance of +${fmtINR(liveStats.creditBalance)}. Entering a Used Limit will overwrite its opening balance.`
// //       : '';
// //     setVisible(overpaidHint, Boolean(overpaid));
// //   }
// // }

// // function updateCardLimitLockUI() {
// //   const editId = document.getElementById('accEditId')?.value || '';
// //   const existing = editId ? state.accounts.find(a => a.id === editId) : null;
// //   const isExistingCard = Boolean(existing && isCreditCard(existing));
// //   const unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId;
// //   setVisible(document.getElementById('accLimitLockedBox'), isExistingCard && !unlocked);
// //   setVisible(document.getElementById('accCreditLimitWrap'), unlocked);
// //   if (isExistingCard && !unlocked) {
// //     const valEl = document.getElementById('accLimitLockedVal');
// //     if (valEl) valEl.textContent = fmtINR(existing.creditLimit || 0);
// //   }
// //   updateCardCreditHints();
// // }

// // // 2. Inside wireEvents(), bind live hint updates for credit card inputs
// // document.getElementById('accCreditLimit')?.addEventListener('input', updateCardCreditHints);
// // document.getElementById('accCardUsed')?.addEventListener('input', updateCardCreditHints);

// // // 3. Inside accountForm submit, verify Credit Card edit persistence
// // // - Blank accCardUsed preserves existing.openingBalance
// // // - Non-blank accCardUsed sets openingBalance = -usedVal - st.net
// // // - creditLimit uses unlocked value when state.unlockedCardLimitAccId === editId


// // function renderTxCategoryGrid() {
// //   const g = document.getElementById('txCategoryGrid');
// //   const allowed = CATEGORIES.filter(c => c.type === (state.txModalType === 'income' ? 'income' : 'expense'));
// //   if (!allowed.some(c => c.id === state.txModalCategory)) state.txModalCategory = allowed[0].id;
// //   g.innerHTML = allowed.map(cat => `<button type="button" data-pick-cat="${escapeHtml(cat.id)}" class="tx-cat-btn ${state.txModalCategory === cat.id ? 'is-active' : ''}"><span class="tx-cat-btn__icon" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="${cat.icon}"/></svg></span><span class="tx-cat-btn__label">${escapeHtml(cat.label)}</span></button>`).join('');
// //   g.querySelectorAll('[data-pick-cat]').forEach(b => b.addEventListener('click', () => { state.txModalCategory = b.dataset.pickCat; renderTxCategoryGrid(); }));
// // }

// // function updateTransferHintText() {
// //   const hint = document.getElementById('transferHintBox');
// //   const toAcc = state.accounts.find(a => a.id === document.getElementById('txToAccount').value);
// //   if (toAcc && isCreditCard(toAcc)) {
// //     hint.textContent = 'Counts as a Credit Card Bill Payment — overdrafts are allowed with a 1211 alert and #1 focus badge.';
// //   } else {
// //     hint.textContent = 'Self-Transfers move money between your own accounts without inflating Income or Spends.';
// //   }
// // }

// // function setTxModalType(type) {
// //   state.txModalType = type;
// //   document.querySelectorAll('.tx-type-tab').forEach(b => {
// //     b.className = 'tx-type-tab' + (b.dataset.txType === type ? ` is-active--${type}` : '');
// //   });
// //   const t = type === 'transfer';
// //   document.getElementById('txAccountLabel').textContent = t ? 'From Account' : 'Account';
// //   setVisible(document.getElementById('txToAccountWrap'), t);
// //   setVisible(document.getElementById('txMethodWrap'), !t);
// //   setVisible(document.getElementById('transferHintBox'), t);
// //   setVisible(document.getElementById('txCategorySection'), !t);
// //   if (t) updateTransferHintText();
// //   else renderTxCategoryGrid();
// // }

// // function autoSelectPaymentMethodForAccount(accId) {
// //   const acc = state.accounts.find(a => a.id === accId);
// //   const m = document.getElementById('txMethod');
// //   if (!acc || !m) return;
// //   if (isCreditCard(acc)) m.value = 'Credit Card';
// //   else if (acc.type === 'Cash') m.value = 'Cash';
// // }

// // function openTxModal(editId = null, prefill = null) {
// //   if (!state.accounts.length) {
// //     showToast('Add your first account first.', 'error');
// //     openAccountsModal();
// //     return;
// //   }
// //   document.getElementById('txForm').reset();
// //   document.getElementById('txEditId').value = editId || '';
// //   const today = todayLocalYMD();
// //   const di = document.getElementById('txDate');
// //   di.max = today;

// //   const opts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
// //   document.getElementById('txAccount').innerHTML = opts;
// //   document.getElementById('txToAccount').innerHTML = opts;

// //   if (editId) {
// //     const tx = state.transactions.find(t => t.id === editId);
// //     if (!tx) return;
// //     document.getElementById('txModalTitle').textContent = 'Edit Entry';
// //     document.getElementById('txAmount').value = tx.amount;
// //     di.value = tx.date > today ? today : tx.date;
// //     document.getElementById('txTitle').value = tx.title;
// //     document.getElementById('txAccount').value = resolveAccountId(tx);
// //     if (tx.toAccountId) document.getElementById('txToAccount').value = tx.toAccountId;
// //     document.getElementById('txMethod').value = tx.method || 'UPI';
// //     document.getElementById('txNotes').value = tx.notes || '';
// //     state.txModalCategory = tx.category || 'other';
// //     setTxModalType(tx.type || 'expense');
// //   } else {
// //     document.getElementById('txModalTitle').textContent = prefill?.modalTitle || 'Log Entry';
// //     di.value = today;
// //     const inh = getInheritedAccountId();
// //     document.getElementById('txAccount').value = prefill?.accountId || inh;
// //     const fallbackTo = state.accounts.find(a => a.id !== (prefill?.accountId || inh)) || state.accounts[0];
// //     document.getElementById('txToAccount').value = prefill?.toAccountId || fallbackTo?.id || inh;
// //     if (prefill?.title) document.getElementById('txTitle').value = prefill.title;
// //     if (prefill?.amount) document.getElementById('txAmount').value = prefill.amount;
// //     state.txModalCategory = 'dining';
// //     setTxModalType(prefill?.type || 'expense');
// //     if (!prefill?.type) autoSelectPaymentMethodForAccount(document.getElementById('txAccount').value);
// //   }
// //   openModal('txModal');
// // }

// // function updateAccountBalanceFormulaPreview() {
// //   const editId = document.getElementById('accEditId').value;
// //   const entered = Number(document.getElementById('accBalanceInput').value) || 0;
// //   const hint = document.getElementById('accBalanceFormulaHint');
// //   const net = editId ? computeAccountLiveStats(editId).net : 0;
// //   if (hint) {
// //     hint.textContent = state.accBalanceMode === 'current'
// //       ? `Auto-Calc: Opening (${fmtINR(entered - net)}) = Current (${fmtINR(entered)}) − Net (${fmtINR(net)})`
// //       : (editId ? `Stored Opening = ${fmtINR(entered)} → Live Balance = ${fmtINR(entered + net)}` : `Stored Opening Balance = ${fmtINR(entered)}`);
// //   }
// // }

// // function setAccBalanceMode(mode) {
// //   state.accBalanceMode = mode;
// //   document.querySelectorAll('.bal-mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.balMode === mode));
// //   document.getElementById('accBalanceInputLabel').textContent = mode === 'current'
// //     ? 'Actual Current Balance Right Now (₹)'
// //     : 'Starting / Opening Balance (₹)';
// //   const editId = document.getElementById('accEditId').value;
// //   if (editId) {
// //     const st = computeAccountLiveStats(editId);
// //     document.getElementById('accBalanceInput').value = mode === 'current' ? st.current : st.opening;
// //   }
// //   updateAccountBalanceFormulaPreview();
// // }

// // function syncBankDetailsEditLockUI(acc = null, preloadedSecrets = null) {
// //   const lb = document.getElementById('accBankLockedBox');
// //   const fw = document.getElementById('accBankFieldsWrap');
// //   const ac = document.getElementById('accNumber');
// //   const ifsc = document.getElementById('accIfsc');
// //   const br = document.getElementById('accBranch');

// //   if (!acc) {
// //     state.unlockedEditAccId = null;
// //     setVisible(lb, false); setVisible(fw, true);
// //     ac.value = ''; ifsc.value = ''; br.value = '';
// //     return;
// //   }

// //   if (state.unlockedEditAccId === acc.id) {
// //     setVisible(lb, false); setVisible(fw, true);
// //     ac.value = preloadedSecrets?.accountNumber || '';
// //     ifsc.value = preloadedSecrets?.ifscCode || '';
// //     br.value = preloadedSecrets?.branch || '';
// //   } else {
// //     ac.value = ''; ifsc.value = ''; br.value = '';
// //     const m = getAccountMask(acc);
// //     document.getElementById('accBankLockedHint').textContent = m ? `A/C ${m} • Locked` : 'Protected bank details';
// //     setVisible(lb, true); setVisible(fw, false);
// //   }
// // }

// // function populateAccountEditForm(acc, unlockedSecrets = null) {
// //   const st = computeAccountLiveStats(acc.id);
// //   document.getElementById('accEditId').value = acc.id;
// //   document.getElementById('accName').value = acc.name;
// //   document.getElementById('accType').value = acc.type || 'Savings';
// //   document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`;
// //   document.getElementById('accSubmitBtn').textContent = 'Save Changes';
// //   setVisible(document.getElementById('resetAccFormBtn'), true);

// //   state.accFormLogo = acc.bankLogo || (isCreditCard(acc) ? 'card' : 'none');
// //   state.accFormColor = getAccountColor(acc);
// //   state.accLogoManualOverride = true;
// //   state.accColorManualOverride = true;
// //   state.unlockedCardLimitAccId = null;
// //   renderLogoAndColorPickers();

// //   if (isCreditCard(acc)) {
// //     const cs = computeCreditCardStats(acc);
// //     document.getElementById('accCardLast4').value = acc.cardLast4 || '';
// //     document.getElementById('accCreditLimit').value = cs.limit || 0;
// //     document.getElementById('accCardUsed').value = cs.creditBalance > 0 ? '' : cs.used;
// //     document.getElementById('accCardUsed').placeholder = cs.creditBalance > 0 ? `Overpaid +${fmtINR(cs.creditBalance)}` : '0.00';
// //   } else {
// //     document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? st.current : st.opening;
// //   }

// //   state.unlockedEditAccId = unlockedSecrets ? acc.id : null;
// //   syncAccountTypePanels();
// //   syncBankDetailsEditLockUI(isCreditCard(acc) ? null : acc, unlockedSecrets);
// //   updateAccountBalanceFormulaPreview();
// // }

// // function resetAccountForm() {
// //   document.getElementById('accountForm').reset();
// //   document.getElementById('accEditId').value = '';
// //   document.getElementById('accFormHeading').textContent = 'Add New Account';
// //   document.getElementById('accSubmitBtn').textContent = 'Add Account';
// //   const usedInp = document.getElementById('accCardUsed');
// //   if (usedInp) usedInp.placeholder = '0.00';
// //   setVisible(document.getElementById('resetAccFormBtn'), false);
// //   state.accFormLogo = 'none';
// //   state.accFormColor = '#3B82F6';
// //   state.accLogoManualOverride = false;
// //   state.accColorManualOverride = false;
// //   state.unlockedEditAccId = null;
// //   state.unlockedCardLimitAccId = null;
// //   renderLogoAndColorPickers();
// //   syncAccountTypePanels();
// //   syncBankDetailsEditLockUI(null);
// //   setAccBalanceMode('opening');
// // }

// // function renderAccountsManagerList() {
// //   const list = document.getElementById('accountsManagerList');
// //   if (!list) return;
// //   if (!state.accounts.length) {
// //     list.innerHTML = `<div class="empty-box"><p>No accounts added yet.</p></div>`;
// //     return;
// //   }

// //   list.innerHTML = state.accounts.map(acc => {
// //     const isCard = isCreditCard(acc);
// //     const m = getAccountMask(acc);
// //     const sub = isCard
// //       ? (() => {
// //           const cs = computeCreditCardStats(acc);
// //           return cs.creditBalance > 0
// //             ? `Credit: <strong class="text-income">+${fmtINR(cs.creditBalance)}</strong> • Limit ${fmtINR(cs.limit)}`
// //             : `Due: <strong class="text-expense">${fmtINR(cs.used)}</strong> • ${cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy)}</span>` : `${fmtINR(cs.available, true)} avail`} / ${fmtINR(cs.limit, true)}`;
// //         })()
// //       : (() => {
// //           const st = computeAccountLiveStats(acc.id);
// //           return `Live: <strong class="${st.current < 0 ? 'text-expense' : ''}">${fmtINR(st.current)}</strong> • Opening: ${fmtINR(st.opening)}`;
// //         })();

// //     const actionBtn = isCard
// //       ? `<button type="button" data-pay-card="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Pay Bill</button>`
// //       : (hasAnySecretsFlag(acc) ? `<button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Details</button>` : '');

// //     return `<div class="acc-item"><div class="acc-item__left">${buildBankBadgeHtml(acc, 'bank-badge--lg')}<div class="min-w-0"><div class="acc-item__title-row"><span class="acc-item__name">${escapeHtml(acc.name)}</span><span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>${m ? `<span class="acc-item__mask">${escapeHtml(m)}</span>` : ''}</div><div class="acc-item__sub">${sub}</div></div></div><div class="acc-item__actions">${actionBtn}<button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button><button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button></div></div>`;
// //   }).join('');
// //   bindBankLogoFallbacks(list);

// //   list.querySelectorAll('[data-pay-card]').forEach(b => b.addEventListener('click', () => {
// //     const card = state.accounts.find(x => x.id === b.dataset.payCard);
// //     if (!card) return;
// //     const cs = computeCreditCardStats(card);
// //     closeModal('accountsModal');
// //     openTxModal(null, {
// //       modalTitle: `Pay ${card.name} Bill`,
// //       type: 'transfer',
// //       accountId: getBankAccounts()[0]?.id || getDefaultAccountId(),
// //       toAccountId: card.id,
// //       amount: cs.used > 0 ? cs.used : '',
// //       title: `${card.name} Bill Payment`,
// //     });
// //   }));

// //   list.querySelectorAll('[data-view-bank]').forEach(b => b.addEventListener('click', () => {
// //     const a = state.accounts.find(x => x.id === b.dataset.viewBank);
// //     if (a) requestPasswordConfirmation(`Enter password to view details for ${a.name}.`, () => openUnlockedBankDetailsModal(a.id));
// //   }));

// //   list.querySelectorAll('[data-edit-acc]').forEach(b => b.addEventListener('click', () => {
// //     const a = state.accounts.find(x => x.id === b.dataset.editAcc);
// //     if (a) populateAccountEditForm(a, null);
// //   }));

// //   list.querySelectorAll('[data-del-acc]').forEach(b => b.addEventListener('click', () => {
// //     const id = b.dataset.delAcc;
// //     const a = state.accounts.find(x => x.id === id);
// //     if (!a) return;
// //     const others = state.accounts.filter(x => x.id !== id);
// //     const linked = state.transactions.filter(t => resolveAccountId(t) === id || t.toAccountId === id).length;
// //     if (!others.length && linked > 0) return showToast('Add another account first.', 'error');
// //     state.pendingDeleteAccId = id;
// //     const rw = document.getElementById('reassignSelectWrap');
// //     const sel = document.getElementById('reassignTargetSelect');
// //     if (others.length && linked > 0) {
// //       document.getElementById('deleteGuardText').textContent = `Reassign ${linked} linked entries from "${a.name}":`;
// //       sel.innerHTML = others.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join('');
// //       setVisible(rw, true);
// //     } else {
// //       document.getElementById('deleteGuardText').textContent = `Remove "${a.name}" permanently?`;
// //       sel.innerHTML = '';
// //       setVisible(rw, false);
// //     }
// //     setVisible(document.getElementById('deleteAccountGuard'), true);
// //   }));
// // }

// // function openAccountsModal(defaultType = null) {
// //   setVisible(document.getElementById('deleteAccountGuard'), false);
// //   state.pendingDeleteAccId = null;
// //   resetAccountForm();
// //   if (defaultType) {
// //     document.getElementById('accType').value = defaultType;
// //     if (defaultType === 'Credit Card') {
// //       state.accFormLogo = 'card';
// //       state.accFormColor = '#8B5CF6';
// //       renderLogoAndColorPickers();
// //     }
// //     syncAccountTypePanels();
// //   }
// //   renderAccountsManagerList();
// //   openModal('accountsModal');
// // }

// // function openBudgetsModal() {
// //   document.getElementById('budgetsInputsList').innerHTML = CATEGORIES
// //     .filter(c => c.type === 'expense')
// //     .map(cat => `<div class="budget-input-row"><div class="budget-input-row__left"><span class="cat-icon-box" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${cat.icon}"/></svg></span><span class="budget-input-row__name">${escapeHtml(cat.label)}</span></div><input type="number" min="0" step="100" data-budget-cat="${escapeHtml(cat.id)}" value="${state.budgets[cat.id] || ''}" placeholder="No cap" class="lc-input lc-input--compact budget-input-row__field"/></div>`)
// //     .join('');
// //   openModal('budgetsModal');
// // }

// // /* ============================================================================
// //    12. SMART SMS IMPORT & CSV EXPORT
// //    ============================================================================ */
// // function extractLocalDateFromSms(line, fallbackYMD) {
// //   const iso = line.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
// //   if (iso) return iso[0] > fallbackYMD ? fallbackYMD : iso[0];
// //   const dmy = line.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
// //   if (dmy) {
// //     const day = Number(dmy[1]), mon = Number(dmy[2]);
// //     let yr = Number(dmy[3]);
// //     if (yr < 100) yr += 2000;
// //     if (mon >= 1 && mon <= 12 && day >= 1 && day <= 31) {
// //       const ymd = `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
// //       return ymd > fallbackYMD ? fallbackYMD : ymd;
// //     }
// //   }
// //   return fallbackYMD;
// // }

// // function guessCategoryFromText(text, isIncome) {
// //   const t = text.toLowerCase();
// //   if (isIncome) {
// //     if (/salary|payroll|stipend/.test(t)) return 'salary';
// //     if (/freelance|client|invoice|upwork/.test(t)) return 'freelance';
// //     if (/dividend|interest|mutual|nifty/.test(t)) return 'investments';
// //     if (/refund|cashback|reward/.test(t)) return 'cashback';
// //     return 'other_income';
// //   }
// //   if (/swiggy|zomato|cafe|coffee|starbucks|restaurant|pizza|burger|dinner|lunch|chai/.test(t)) return 'dining';
// //   if (/blinkit|zepto|bigbasket|dmart|grocery|milk|supermarket|instamart/.test(t)) return 'groceries';
// //   if (/rent|maintenance|housing|broker/.test(t)) return 'housing';
// //   if (/electricity|bescom|adani|tata power|water|wifi|jiofiber|airtel|broadband|gas|recharge/.test(t)) return 'utilities';
// //   if (/uber|ola|rapido|metro|auto|irctc|train|bus|cab/.test(t)) return 'transport';
// //   if (/petrol|diesel|hpcl|iocl|bpcl|shell|fuel|fastag/.test(t)) return 'fuel';
// //   if (/amazon|flipkart|myntra|ajio|nykaa|zara|mall|shopping/.test(t)) return 'shopping';
// //   if (/apollo|pharmacy|medplus|1mg|doctor|hospital|clinic|lab/.test(t)) return 'health';
// //   if (/netflix|spotify|youtube|prime|hotstar|icloud|apple|chatgpt|subscription/.test(t)) return 'subscriptions';
// //   if (/bookmyshow|pvr|inox|movie|concert|game/.test(t)) return 'entertainment';
// //   if (/indigo|air india|makemytrip|hotel|flight|airbnb/.test(t)) return 'travel';
// //   if (/emi|loan|bajaj|cred/.test(t)) return 'emi';
// //   if (/insurance|lic|policy/.test(t)) return 'insurance';
// //   return 'other';
// // }

// // function runSmsImportParse() {
// //   const lines = document.getElementById('smsImportInput').value.split(/\n+/).map(l => l.trim()).filter(Boolean);
// //   if (!lines.length) return showToast('Paste at least one bank alert first.', 'error');
// //   const today = todayLocalYMD();
// //   const parsed = [];
// //   lines.forEach((line, idx) => {
// //     const sanitized = line
// //       .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
// //       .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
// //       .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/gi, ' ');
// //     const m = line.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i) || sanitized.match(/\b([0-9,]+(?:\.[0-9]{1,2})?)\b/);
// //     const amount = m ? Number(m[1].replace(/,/g, '')) : 0;
// //     if (!amount || amount <= 0) return;
// //     const isInc = /\b(credited|received|salary|refund|cashback|deposit|cr\b|income)\b/i.test(line);
// //     const date = extractLocalDateFromSms(line, today);
// //     const method = /upi|gpay|phonepe|paytm|bhim/i.test(line) ? 'UPI'
// //       : /credit card|cc\b/i.test(line) ? 'Credit Card'
// //       : /debit card|dc\b/i.test(line) ? 'Debit Card'
// //       : /neft|imps|rtgs/i.test(line) ? 'NetBanking'
// //       : /cash/i.test(line) ? 'Cash' : 'UPI';
// //     const title = line
// //       .replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/ig, ' ')
// //       .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/ig, ' ')
// //       .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
// //       .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
// //       .replace(/\b(?:debited|credited|spent|paid|received|via|from|to|on|at|a\/c|upi|neft|imps)\b/ig, ' ')
// //       .replace(/\s+/g, ' ').trim().slice(0, 60) || (isInc ? 'Detected Credit' : 'Detected Spend');
// //     parsed.push({ uid: `s_${idx}_${Date.now()}`, selected: true, date, title, type: isInc ? 'income' : 'expense', amount, category: guessCategoryFromText(line, isInc), method });
// //   });
// //   if (!parsed.length) return showToast('No valid amounts detected.', 'error');
// //   state.stagedSmsEntries = parsed;
// //   const w = document.getElementById('stagedSmsWrap');
// //   const l = document.getElementById('stagedSmsList');
// //   setVisible(w, true);
// //   l.innerHTML = parsed.map((it, i) => `<label class="sms-staged-row"><div class="sms-staged-row__left"><input type="checkbox" data-stage-idx="${i}" checked class="accent-saffron"/><div class="min-w-0"><div class="sms-staged-row__title">${escapeHtml(it.title)}</div><div class="sms-staged-row__meta">${escapeHtml(CATEGORY_MAP[it.category]?.label || it.category)} &bull; ${escapeHtml(it.method)} &bull; ${escapeHtml(it.date)}</div></div></div><span class="sms-staged-row__amt ${it.type === 'income' ? 'text-income' : 'text-expense'}">${it.type === 'income' ? '+' : '-'}${fmtINR(it.amount)}</span></label>`).join('');
// //   l.querySelectorAll('[data-stage-idx]').forEach(cb => cb.addEventListener('change', () => { state.stagedSmsEntries[Number(cb.dataset.stageIdx)].selected = cb.checked; }));
// // }

// // function exportScopedCsv() {
// //   if (!state.computed) return;
// //   const rowsData = getFilteredLedgerTxs(state.computed);
// //   if (!rowsData.length) return showToast('No transactions to export.', 'error');
// //   const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
// //   const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
// //   const csv = [
// //     ['Date', 'Title', 'Type', 'Amount_INR', 'Category', 'Account', 'To_Account', 'Method', 'Notes'].join(','),
// //     ...rowsData.map(t => [t.date, t.title, t.type, t.amount, t.type === 'transfer' ? 'Self-Transfer' : (CATEGORY_MAP[t.category]?.label || t.category), map[resolveAccountId(t)] || '', t.type === 'transfer' ? (map[t.toAccountId] || '') : '', t.method || '', t.notes || ''].map(cell).join(',')),
// //   ].join('\n');
// //   const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
// //   const a = document.createElement('a');
// //   a.href = url; a.download = `ledgercloud_${state.ledgerId || 'export'}_${todayLocalYMD()}.csv`;
// //   document.body.appendChild(a); a.click(); a.remove();
// //   setTimeout(() => URL.revokeObjectURL(url), 1000);
// //   showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'} to CSV.`);
// // }

// // /* ============================================================================
// //    13. SWIPE SCRUBBER BINDER & EVENT WIRING
// //    ============================================================================ */
// // function bindHorizontalScrubber(containerId, getMeta, applyFrame, animateTo, getCurIdx, setAnimNull, cancelAnim) {
// //   const el = document.getElementById(containerId);
// //   if (!el) return;
// //   let pointerId = null, startX = 0, startY = 0, startTx = 0, moved = false, lastX = 0, lastT = 0, velX = 0;

// //   el.addEventListener('pointerdown', e => {
// //     const m = getMeta();
// //     if (!m) return;
// //     if (e.pointerType === 'mouse' && e.button !== 0) return;
// //     cancelAnim();
// //     pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; startTx = m.currentTx;
// //     lastX = e.clientX; lastT = performance.now(); velX = 0; moved = false;
// //     if (e.pointerType === 'mouse') { el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {} }
// //   });

// //   el.addEventListener('pointermove', e => {
// //     if (pointerId !== e.pointerId) return;
// //     const m = getMeta(); if (!m) return;
// //     const dx = e.clientX - startX, dy = e.clientY - startY;
// //     if (!moved) {
// //       if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
// //       if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.2) { pointerId = null; return; }
// //       moved = true; el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {}
// //     }
// //     const now = performance.now();
// //     const scale = m.W / Math.max(1, el.getBoundingClientRect().width);
// //     velX = ((e.clientX - lastX) * scale) / Math.max(1, now - lastT);
// //     lastX = e.clientX; lastT = now;
// //     let rawTx = startTx + dx * scale;
// //     if (rawTx > m.maxTx) rawTx = m.maxTx + (rawTx - m.maxTx) * 0.25;
// //     else if (rawTx < m.minTx) rawTx = m.minTx + (rawTx - m.minTx) * 0.25;
// //     applyFrame(rawTx, false);
// //   });

// //   const end = e => {
// //     if (pointerId !== e.pointerId) return;
// //     const wasDrag = moved;
// //     pointerId = null; moved = false; el.classList.remove('is-dragging');
// //     try { el.releasePointerCapture(e.pointerId); } catch (_) {}
// //     const m = getMeta(); if (!m) return;
// //     const len = (m.pts || m.buckets).length;
// //     if (!wasDrag) {
// //       const rect = el.getBoundingClientRect();
// //       const tapX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W;
// //       animateTo(Math.round((tapX - m.currentTx) / m.spacing), 240);
// //       return;
// //     }
// //     const proj = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + velX * 95));
// //     animateTo(Math.max(0, Math.min(len - 1, Math.round((m.centerX - proj) / m.spacing))), 240);
// //   };
// //   el.addEventListener('pointerup', end);
// //   el.addEventListener('pointercancel', end);

// //   el.addEventListener('keydown', e => {
// //     const m = getMeta(); if (!m) return;
// //     const len = (m.pts || m.buckets).length;
// //     const cur = getCurIdx() ?? (len - 1);
// //     if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); animateTo(cur - 1, 200); }
// //     else if (e.key === 'ArrowRight' && cur < len - 1) { e.preventDefault(); animateTo(cur + 1, 200); }
// //   });

// //   let wt = null;
// //   el.addEventListener('wheel', e => {
// //     const m = getMeta();
// //     if (!m || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
// //     e.preventDefault();
// //     cancelAnim();
// //     applyFrame(Math.max(m.minTx, Math.min(m.maxTx, m.currentTx - e.deltaX * 0.7)), false);
// //     clearTimeout(wt);
// //     wt = setTimeout(() => animateTo(Math.round((m.centerX - m.currentTx) / m.spacing), 200), 110);
// //   }, { passive: false });
// // }

// // function wireEvents() {
// //   // Auth
// //   document.getElementById('authLedgerId')?.addEventListener('input', e => {
// //     const r = e.target.value.trim().toLowerCase().replace(/@ledger\.com$/, '');
// //     document.getElementById('authEmailPreview').textContent = r ? `Will sign in as ${r}@${LEDGER_EMAIL_DOMAIN}` : 'e.g. aarav → aarav@ledger.com';
// //   });
// //   document.getElementById('togglePasswordBtn')?.addEventListener('click', e => {
// //     const i = document.getElementById('authPassword');
// //     const show = i.type === 'password';
// //     i.type = show ? 'text' : 'password';
// //     e.currentTarget.setAttribute('aria-pressed', String(show));
// //   });
// //   document.getElementById('authForm')?.addEventListener('submit', handleAuthSubmit);
// //   document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
// //   document.getElementById('signOutBtnMobile')?.addEventListener('click', handleSignOut);
// //   document.getElementById('emptyStartAccBtn')?.addEventListener('click', () => openAccountsModal());

// //   // Scopes & Granularity
// //   document.getElementById('chartAccountSelect')?.addEventListener('change', e => {
// //     state.selectedAccountId = e.target.value;
// //     state.hoveredAccountLineId = null; state.pinnedAccountLineId = null;
// //     state.lastScrubIdx = -1; state.pinnedScrubIdx = null;
// //     renderAll();
// //   });
// //   document.getElementById('cardChartScopeSelect')?.addEventListener('change', e => {
// //     state.selectedCardId = e.target.value;
// //     state.hoveredCardLineId = null; state.pinnedCardLineId = null;
// //     state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null;
// //     renderAll();
// //   });
// //   document.querySelectorAll('.granularity-btn').forEach(b => b.addEventListener('click', () => {
// //     state.granularity = b.dataset.granularity;
// //     state.lastScrubIdx = -1; state.pinnedScrubIdx = null;
// //     state.lastInOutScrubIdx = -1; state.pinnedInOutIdx = null;
// //     state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null;
// //     renderAll();
// //   }));
// //   document.querySelectorAll('.cc-scale-btn').forEach(b => b.addEventListener('click', () => {
// //     state.cardChartScale = b.dataset.ccScale;
// //     syncMasterScopeControls();
// //     if (state.computed) renderCreditCardsChart(state.computed);
// //   }));
// //   document.getElementById('cardChartAddBtn')?.addEventListener('click', () => openAccountsModal('Credit Card'));
// //   document.getElementById('cardChartPayBillBtn')?.addEventListener('click', () => {
// //     const card = state.accounts.find(a => a.id === state.selectedCardId && isCreditCard(a));
// //     if (!card) return;
// //     const cs = computeCreditCardStats(card);
// //     openTxModal(null, {
// //       modalTitle: `Pay ${card.name} Bill`,
// //       type: 'transfer',
// //       accountId: getBankAccounts()[0]?.id || getDefaultAccountId(),
// //       toAccountId: card.id,
// //       amount: cs.used > 0 ? cs.used : '',
// //       title: `${card.name} Bill Payment`,
// //     });
// //   });

// //   bindHorizontalScrubber('balanceChartContainer', () => document.getElementById('balanceChartContainer')?._chartMeta, (tx, f) => applyChartSlideFrame(tx, f, true), animateChartToIndex, () => state.pinnedScrubIdx, () => { state.snapAnimId = null; }, () => { if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; } });
// //   bindHorizontalScrubber('inOutChartContainer', () => document.getElementById('inOutChartContainer')?._ioMeta, applyInOutSlideFrame, animateInOutToIndex, () => state.pinnedInOutIdx, () => { state.inOutSnapAnimId = null; }, () => { if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; } });
// //   bindHorizontalScrubber('cardChartContainer', () => document.getElementById('cardChartContainer')?._cardMeta, applyCardSlideFrame, animateCardToIndex, () => state.pinnedCardScrubIdx, () => { state.cardSnapAnimId = null; }, () => { if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; } });

// //   if (typeof ResizeObserver !== 'undefined') {
// //     let raf;
// //     const ro = new ResizeObserver(() => {
// //       if (!state.computed) return;
// //       cancelAnimationFrame(raf);
// //       raf = requestAnimationFrame(() => {
// //         renderBalanceTrendChart(state.computed);
// //         renderInOutBarChart(state.computed);
// //         renderCreditCardsChart(state.computed);
// //       });
// //     });
// //     const bEl = document.getElementById('balanceChartContainer');
// //     const ioEl = document.getElementById('inOutChartContainer');
// //     const ccEl = document.getElementById('cardChartContainer');
// //     if (bEl) ro.observe(bEl);
// //     if (ioEl) ro.observe(ioEl);
// //     if (ccEl) ro.observe(ccEl);
// //   }

// //   // Smart SMS Import Drawer
// //   const toggleSms = forceOpen => {
// //     const d = document.getElementById('smsImportDrawer');
// //     if (!d) return;
// //     const o = typeof forceOpen === 'boolean' ? forceOpen : !d.classList.contains('open');
// //     d.classList.toggle('open', o);
// //     d.setAttribute('aria-hidden', String(!o));
// //     document.getElementById('toggleSmsImportBtn')?.setAttribute('aria-expanded', String(o));
// //     if (o) syncMasterScopeControls();
// //   };
// //   document.getElementById('toggleSmsImportBtn')?.addEventListener('click', () => toggleSms());
// //   document.getElementById('closeSmsImportBtn')?.addEventListener('click', () => toggleSms(false));
// //   document.getElementById('runSmsImportBtn')?.addEventListener('click', runSmsImportParse);
// //   document.getElementById('discardStagedBtn')?.addEventListener('click', () => { state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false); });
// //   document.getElementById('commitStagedBtn')?.addEventListener('click', async () => {
// //     if (!state.accounts.length) return openAccountsModal();
// //     const picked = state.stagedSmsEntries.filter(i => i.selected && i.amount > 0);
// //     if (!picked.length) return showToast('Select at least one entry.', 'error');
// //     const targetAcc = document.getElementById('smsImportAccountSelect').value || getInheritedAccountId();
// //     const btn = document.getElementById('commitStagedBtn');
// //     btn.disabled = true; btn.textContent = 'Importing…';
// //     try {
// //       await saveTransactionsBatch(picked.map((it, i) => ({ ...it, id: `tx_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`, accountId: targetAcc, notes: 'Imported via SMS' })));
// //       state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false);
// //       document.getElementById('smsImportInput').value = ''; toggleSms(false);
// //       showToast(`Imported ${picked.length} entr${picked.length === 1 ? 'y' : 'ies'}.`);
// //     } catch (err) {
// //       showToast(`Import failed: ${err?.message || 'Try again.'}`, 'error');
// //     } finally {
// //       btn.disabled = false; btn.textContent = 'Import Selected';
// //     }
// //   });

// //   // Main Buttons & Filters
// //   document.getElementById('openAddTxBtn')?.addEventListener('click', () => openTxModal());
// //   document.getElementById('openAccountsModalBtn')?.addEventListener('click', () => openAccountsModal());
// //   document.getElementById('openBudgetsModalBtn')?.addEventListener('click', openBudgetsModal);
// //   document.getElementById('exportCsvBtn')?.addEventListener('click', exportScopedCsv);
// //   const clr = () => { state.selectedCategoryFilter = null; renderAll(); };
// //   document.getElementById('clearCategoryFilterBtn')?.addEventListener('click', clr);
// //   document.getElementById('donutClearFilterBtn')?.addEventListener('click', clr);
// //   document.querySelectorAll('.ledger-type-btn').forEach(b => b.addEventListener('click', () => { state.ledgerTypeFilter = b.dataset.ledgerType; renderAll(); }));
// //   document.getElementById('ledgerSearchInput')?.addEventListener('input', e => { state.ledgerSearch = e.target.value; if (state.computed) renderLedger(state.computed); });

// //   // Modals
// //   document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
// //   ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(id => {
// //     document.getElementById(id)?.addEventListener('click', e => { if (e.target.id === id) closeModal(id); });
// //   });
// //   document.addEventListener('keydown', e => {
// //     if (!state.modalStack.length) return;
// //     const top = state.modalStack[state.modalStack.length - 1];
// //     if (e.key === 'Escape') { closeModal(top.id); return; }
// //     if (e.key === 'Tab') {
// //       const modalEl = document.getElementById(top.id);
// //       const focusables = modalEl ? getFocusableElements(modalEl) : [];
// //       if (!focusables.length) return;
// //       if (e.shiftKey && document.activeElement === focusables[0]) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
// //       else if (!e.shiftKey && document.activeElement === focusables[focusables.length - 1]) { e.preventDefault(); focusables[0].focus(); }
// //     }
// //   });

// //   document.getElementById('confirmPasswordForm')?.addEventListener('submit', async e => {
// //     e.preventDefault();
// //     const pwd = document.getElementById('confirmPasswordInput').value;
// //     const err = document.getElementById('confirmPasswordError');
// //     const btn = document.getElementById('confirmPasswordSubmitBtn');
// //     if (!pwd) { err.textContent = 'Enter your password.'; setVisible(err, true); return; }
// //     if (!state.user?.email) { err.textContent = 'Session expired. Please sign in again.'; setVisible(err, true); return; }
// //     btn.disabled = true; btn.textContent = 'Verifying…';
// //     try {
// //       await reauthenticateWithCredential(state.user, EmailAuthProvider.credential(state.user.email, pwd));
// //       await state.user.getIdToken(true);
// //       state.lastReauthMs = Date.now();
// //       const cb2 = state.pendingPasswordCallback;
// //       closeModal('confirmPasswordModal');
// //       if (cb2) cb2();
// //     } catch (_) {
// //       err.textContent = 'Incorrect password. Please try again.';
// //       setVisible(err, true);
// //     } finally {
// //       btn.disabled = false; btn.textContent = 'Verify';
// //     }
// //   });

// //   document.getElementById('bankDetailsEditBtn')?.addEventListener('click', async () => {
// //     const a = state.accounts.find(x => x.id === state.viewingBankAccId);
// //     closeModal('bankDetailsModal');
// //     if (a) {
// //       const secrets = await fetchAccountSecretsOnDemand(a.id).catch(() => ({}));
// //       populateAccountEditForm(a, secrets);
// //     }
// //   });

// //   document.getElementById('unlockEditBankDetailsBtn')?.addEventListener('click', () => {
// //     const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
// //     if (!a) return;
// //     requestPasswordConfirmation(`Enter password to edit details for ${a.name}.`, async () => {
// //       try {
// //         const secrets = await fetchAccountSecretsOnDemand(a.id);
// //         state.unlockedEditAccId = a.id;
// //         syncBankDetailsEditLockUI(a, secrets);
// //       } catch (err) {
// //         showToast(`Could not unlock details: ${err?.message || 'Permission denied.'}`, 'error');
// //       }
// //     });
// //   });

// //   document.getElementById('unlockCardLimitBtn')?.addEventListener('click', () => {
// //     const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
// //     if (!a) return;
// //     requestPasswordConfirmation(`Enter password to edit Max Limit for ${a.name}.`, () => {
// //       state.unlockedCardLimitAccId = a.id;
// //       updateCardLimitLockUI();
// //       document.getElementById('accCreditLimit')?.focus();
// //     });
// //   });

// //   document.querySelectorAll('.tx-type-tab').forEach(b => b.addEventListener('click', () => setTxModalType(b.dataset.txType)));
// //   document.getElementById('txAccount')?.addEventListener('change', e => {
// //     if (state.txModalType !== 'transfer') autoSelectPaymentMethodForAccount(e.target.value);
// //   });
// //   document.getElementById('txToAccount')?.addEventListener('change', () => {
// //     if (state.txModalType === 'transfer') updateTransferHintText();
// //   });

// //   document.getElementById('accIfsc')?.addEventListener('input', e => {
// //     const prefix = e.target.value.trim().toUpperCase().slice(0, 4);
// //     const match = IFSC_PREFIX_MAP[prefix];
// //     if (!match) return;
// //     let changed = false;
// //     if (!state.accLogoManualOverride) { state.accFormLogo = match.id; changed = true; }
// //     if (!state.accColorManualOverride) { state.accFormColor = match.defaultColor; changed = true; }
// //     if (changed) renderLogoAndColorPickers();
// //   });

// //   document.getElementById('accColorCustom')?.addEventListener('input', e => {
// //     state.accFormColor = e.target.value;
// //     state.accColorManualOverride = true;
// //     renderLogoAndColorPickers();
// //   });

// //   // Transaction Form Submit (T-004: allow overdraft bill-pay transfers with 1211 alert)
// //   document.getElementById('txForm')?.addEventListener('submit', async e => {
// //     e.preventDefault();
// //     const amount = Number(document.getElementById('txAmount').value);
// //     const date = document.getElementById('txDate').value;
// //     const title = document.getElementById('txTitle').value.trim();
// //     const accountId = document.getElementById('txAccount').value;
// //     const toAccountId = document.getElementById('txToAccount').value;
// //     if (!amount || amount <= 0 || !date || !title) return showToast('Fill amount, date, and description.', 'error');
// //     if (date > todayLocalYMD()) return showToast('Date cannot be in the future.', 'error');
// //     if (state.txModalType === 'transfer' && (state.accounts.length < 2 || accountId === toAccountId)) return showToast('Choose two different accounts.', 'error');

// //     const editId = document.getElementById('txEditId').value;
// //     const srcAcc = state.accounts.find(a => a.id === accountId);
// //     const dstAcc = state.accounts.find(a => a.id === toAccountId);
// //     let projectedSrcBalance = null;

// //     if (state.txModalType === 'transfer' && srcAcc && !isCreditCard(srcAcc)) {
// //       const currentSrcBal = computeAccountLiveStats(accountId).current;
// //       const oldTx = editId ? state.transactions.find(t => t.id === editId) : null;
// //       const oldDelta = oldTx ? getTxDeltaForAccount(oldTx, accountId) : 0;
// //       const newDelta = -Math.abs(amount) + (accountId === toAccountId ? Math.abs(amount) : 0);
// //       projectedSrcBalance = currentSrcBal - oldDelta + newDelta;
// //     }

// //     const btn = document.getElementById('txSubmitBtn');
// //     btn.disabled = true; btn.textContent = 'Saving…';
// //     try {
// //       await saveTransaction({
// //         id: editId || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
// //         date, title, type: state.txModalType, amount,
// //         category: state.txModalCategory, accountId,
// //         toAccountId: state.txModalType === 'transfer' ? toAccountId : null,
// //         method: document.getElementById('txMethod').value,
// //         notes: document.getElementById('txNotes').value.trim(),
// //       });
// //       closeModal('txModal');

// //       if (projectedSrcBalance !== null && projectedSrcBalance < 0) {
// //         state.overdraftAlertAccountIds[accountId] = true;
// //         const isCardBill = Boolean(dstAcc && isCreditCard(dstAcc));
// //         showToast(
// //           `Alert 1211: ${srcAcc.name} overdrafted to ${fmtINR(projectedSrcBalance)} after ${isCardBill ? `${dstAcc.name} bill payment` : 'transfer'}. Ranked #1 with red glow.`,
// //           'error'
// //         );
// //         renderAccountsStrip();
// //       } else {
// //         showToast(editId ? 'Entry updated.' : 'Entry logged.');
// //       }
// //     } catch (err) {
// //       showToast(`Save failed: ${err?.message || 'Try again.'}`, 'error');
// //     } finally {
// //       btn.disabled = false; btn.textContent = 'Save Entry';
// //     }
// //   });

// //   document.getElementById('confirmDeleteTxBtn')?.addEventListener('click', async () => {
// //     if (!state.pendingDeleteTxId) return;
// //     const btn = document.getElementById('confirmDeleteTxBtn');
// //     btn.disabled = true;
// //     try {
// //       await deleteTransaction(state.pendingDeleteTxId);
// //       state.pendingDeleteTxId = null;
// //       closeModal('confirmDeleteTxModal');
// //       showToast('Transaction deleted.');
// //     } catch (err) {
// //       showToast(`Delete failed: ${err?.message || 'Try again.'}`, 'error');
// //     } finally {
// //       btn.disabled = false;
// //     }
// //   });

// //   // Account Form Events
// //   document.getElementById('accType')?.addEventListener('change', () => {
// //     const t = document.getElementById('accType').value;
// //     if (!state.accLogoManualOverride) {
// //       state.accFormLogo = t === 'Credit Card' ? 'card' : t === 'Cash' ? 'cash' : 'none';
// //       if (!state.accColorManualOverride) state.accFormColor = BANK_LOGO_MAP[state.accFormLogo]?.defaultColor || '#3B82F6';
// //       renderLogoAndColorPickers();
// //     }
// //     syncAccountTypePanels();
// //   });
// //   document.querySelectorAll('.bal-mode-btn').forEach(b => b.addEventListener('click', () => setAccBalanceMode(b.dataset.balMode)));
// //   document.getElementById('accBalanceInput')?.addEventListener('input', updateAccountBalanceFormulaPreview);
// //   document.getElementById('resetAccFormBtn')?.addEventListener('click', resetAccountForm);

// //   document.getElementById('accountForm')?.addEventListener('submit', async e => {
// //     e.preventDefault();
// //     const name = document.getElementById('accName').value.trim();
// //     const type = document.getElementById('accType').value;
// //     if (!name) return showToast('Enter an account or card name.', 'error');

// //     const editId = document.getElementById('accEditId').value;
// //     const existing = editId ? state.accounts.find(a => a.id === editId) : null;
// //     const st = editId ? computeAccountLiveStats(editId) : { net: 0 };
// //     const isCard = type === 'Credit Card';

// //     let openingBalance = 0;
// //     let creditLimit = 0;
// //     let cardLast4 = '';
// //     let secretInput = null;

// //     if (isCard) {
// //       cardLast4 = document.getElementById('accCardLast4').value.replace(/\D/g, '').slice(-4);
// //       const rawUsed = document.getElementById('accCardUsed').value.trim();
// //       const canSaveLimit = !existing || !isCreditCard(existing) || state.unlockedCardLimitAccId === editId;
// //       creditLimit = canSaveLimit ? Math.max(0, Number(document.getElementById('accCreditLimit').value) || 0) : (Number(existing.creditLimit) || 0);
// //       if (rawUsed === '' && existing) {
// //         openingBalance = Number(existing.openingBalance) || 0;
// //       } else {
// //         const usedVal = Math.max(0, Number(rawUsed) || 0);
// //         openingBalance = -usedVal - st.net;
// //       }
// //     } else {
// //       const rawBal = document.getElementById('accBalanceInput').value.trim();
// //       const entered = Number(rawBal);
// //       if (rawBal === '' || isNaN(entered)) return showToast('Enter a valid balance.', 'error');
// //       openingBalance = state.accBalanceMode === 'current' ? entered - st.net : entered;

// //       const canSaveSecrets = !editId || state.unlockedEditAccId === editId;
// //       if (canSaveSecrets) {
// //         const ifscVal = document.getElementById('accIfsc').value.trim().toUpperCase();
// //         if (ifscVal && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscVal)) {
// //           return showToast('Enter a valid 11-character IFSC code (e.g., HDFC0000123).', 'error');
// //         }
// //         secretInput = {
// //           accountNumber: document.getElementById('accNumber').value.trim(),
// //           ifscCode: ifscVal,
// //           branch: document.getElementById('accBranch').value.trim(),
// //         };
// //       }
// //     }

// //     const changingExistingLimit = Boolean(
// //       isCard && existing && isCreditCard(existing)
// //       && Math.abs(creditLimit - Math.max(0, Number(existing.creditLimit) || 0)) > 0.001
// //     );

// //     const runSave = async () => {
// //       const btn = document.getElementById('accSubmitBtn');
// //       btn.disabled = true; btn.textContent = 'Saving…';
// //       try {
// //         await saveAccount({
// //           id: editId || `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
// //           name, type, openingBalance,
// //           createdAt: existing?.createdAt || Date.now(),
// //           color: state.accFormColor,
// //           bankLogo: state.accFormLogo,
// //           creditLimit, cardLast4,
// //         }, secretInput);
// //         resetAccountForm();
// //         renderAccountsManagerList();
// //         showToast(editId ? 'Account updated.' : `Added "${name}".`);
// //       } catch (err) {
// //         if (err?.code === 'permission-denied' && changingExistingLimit) {
// //           requestPasswordConfirmation('Confirm your password to update this card\'s Max Limit.', runSave);
// //       showToast(`Budget save failed: ${err?.message || 'Try again.'}`, 'error');
// //     }
// //   });
// // }

// // function bootApp() {
// //   initFirebaseApp();
// //   try {
// //     wireEvents();
// //   } catch (err) {
// //     console.error('LedgerCloud wireEvents error:', err);
// //   }
// // }

// // if (document.readyState === 'loading') {
// //   document.addEventListener('DOMContentLoaded', bootApp);
// // } else {
// //   bootApp();
// // }





// /* ============================================================================
//    LedgerCloud — Complete Firebase Auth/Firestore Application Module
//    - Single clean copy (zero duplicate functions, zero DOM ID mismatches)
//    - Bank Details Vault (/accounts/{id}/secrets/details): bank accounts only
//      (hidden & never created on Credit Cards)
//    - Credit cards store only last 4 digits (cardLast4) + creditLimit
//    - Password re-auth required to edit existing card Max Limit (5-min auth_time)
//    - All Accounts chip, hero balance dial & multi-line chart show BANKS & CASH
//      only — Credit Cards live in their own dedicated chart right after
//      Income vs Outflow, paired beside the 6-Month Cashflow 2x2 KPI panel
//    - Card spend curves are SOLID lines (dashes reserved strictly for 30%/70%
//      CIBIL threshold lines) + per-card [data-card-dot] scrub tracking
//    - Overdraft transfers allowed with 1211 alert + #1 rank after All Accounts
//    - Zero-shift reserved-height hover inspection pills
//    - Local bank logos (./assets/banks/*.svg) with CSP-safe inline fallbacks
//    - Rolling hero dial, shared 60fps spotlight swipe scrubbers, sticky
//      Today/Yesterday ledger headers, and Donut tail grouping
//    ============================================================================ */
// //           return;
// //         }
// //         showToast(`Account save failed: ${err?.message || 'Try again.'}`, 'error');
// //       } finally {
// //         btn.disabled = false;
// //         btn.textContent = document.getElementById('accEditId').value ? 'Save Changes' : 'Add Account';
// //       }
// //     };

// //     if (changingExistingLimit && !isClientReauthFresh()) {
// //       requestPasswordConfirmation('Confirm your password to update this card\'s Max Limit.', runSave);
// //       return;
// //     }

// //     await runSave();
// //   });

// //   document.getElementById('cancelDeleteAccBtn')?.addEventListener('click', () => {
// //     state.pendingDeleteAccId = null;
// //     setVisible(document.getElementById('deleteAccountGuard'), false);
// //   });

// //   document.getElementById('confirmDeleteAccBtn')?.addEventListener('click', async () => {
// //     const id = state.pendingDeleteAccId;
// //     const target = document.getElementById('reassignTargetSelect').value || null;
// //     if (!id) return;
// //     const btn = document.getElementById('confirmDeleteAccBtn');
// //     btn.disabled = true; btn.textContent = 'Removing…';
// //     try {
// //       await deleteAccountWithReassign(id, target);
// //       if (document.getElementById('accEditId').value === id) resetAccountForm();
// //       state.pendingDeleteAccId = null;
// //       setVisible(document.getElementById('deleteAccountGuard'), false);
// //       renderAccountsManagerList();
// //       showToast('Account removed.');
// //     } catch (err) {
// //       showToast(`Could not remove account: ${err?.message || 'Try again.'}`, 'error');
// //     } finally {
// //       btn.disabled = false; btn.textContent = 'Confirm Delete';
// //     }
// //   });

// //   // Budgets Form
// //   document.getElementById('budgetsForm')?.addEventListener('submit', async e => {
// //     e.preventDefault();
// //     const next = {};
// //     document.querySelectorAll('[data-budget-cat]').forEach(i => {
// //       const v = Number(i.value);
// //       if (v > 0) next[i.dataset.budgetCat] = v;
// //     });
// //     try {
// //       await saveBudgetsMap(next);
// //       closeModal('budgetsModal');
// //       showToast('Monthly budget caps saved.');
// //     } catch (err) {

// import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
// import {
//   getAuth,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signOut,
//   EmailAuthProvider,
//   reauthenticateWithCredential,
// } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
// import {
//   getFirestore,
//   collection,
//   doc,
//   getDoc,
//   setDoc,
//   deleteDoc,
//   onSnapshot,
//   writeBatch,
//   deleteField,
// } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// /* ============================================================================
//    1. FIREBASE CONFIG, BANK LOGOS, COLORS & 22-HUE CATEGORY PALETTE
//    ============================================================================ */
// const MANUAL_FIREBASE_CONFIG = {
//   apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
//   authDomain: "loyalty-4ddb6.firebaseapp.com",
//   projectId: "loyalty-4ddb6",
//   appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
// };

// const LEDGER_APP_ID = "ledgercloud-app";
// const LEDGER_EMAIL_DOMAIN = "ledger.com";
// const REAUTH_FRESH_WINDOW_MS = 4 * 60 * 1000;

// const BANK_LOGOS = [
//   { id: 'none',  label: 'Bank',  src: '',                         short: 'BK', defaultColor: '#3B82F6', ifscPrefix: '' },
//   { id: 'hdfc',  label: 'HDFC',  src: './assets/banks/hdfc.svg',  short: 'H',  defaultColor: '#3B82F6', ifscPrefix: 'HDFC' },
//   { id: 'sbi',   label: 'SBI',   src: './assets/banks/sbi.svg',   short: 'S',  defaultColor: '#0EA5E9', ifscPrefix: 'SBIN' },
//   { id: 'kotak', label: 'Kotak', src: './assets/banks/kotak.svg', short: 'K',  defaultColor: '#EF4444', ifscPrefix: 'KKBK' },
//   { id: 'hsbc',  label: 'HSBC',  src: './assets/banks/hsbc.svg',  short: 'HS', defaultColor: '#DC2626', ifscPrefix: 'HSBC' },
//   { id: 'icici', label: 'ICICI', src: './assets/banks/icici.svg', short: 'IC', defaultColor: '#F97316', ifscPrefix: 'ICIC' },
//   { id: 'cash',  label: 'Cash',  src: '',                         short: '₹',  defaultColor: '#10B981', ifscPrefix: '' },
//   { id: 'card',  label: 'Card',  src: '',                         short: 'CC', defaultColor: '#8B5CF6', ifscPrefix: '' },
// ];
// const BANK_LOGO_MAP = Object.fromEntries(BANK_LOGOS.map(b => [b.id, b]));
// const IFSC_PREFIX_MAP = Object.fromEntries(BANK_LOGOS.filter(b => b.ifscPrefix).map(b => [b.ifscPrefix, b]));

// const ACCOUNT_COLORS = [
//   '#3B82F6', '#0EA5E9', '#10B981', '#14B8A6',
//   '#8B5CF6', '#EC4899', '#F97316', '#EF4444',
//   '#EAB308', '#94A3B8',
// ];

// const CATEGORIES = [
//   { id: 'dining',        label: 'Dining & Food',      type: 'expense', color: '#F97316', icon: 'M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3' },
//   { id: 'groceries',     label: 'Groceries',          type: 'expense', color: '#84CC16', icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0' },
//   { id: 'housing',       label: 'Rent & Housing',     type: 'expense', color: '#3B82F6', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10' },
//   { id: 'utilities',     label: 'Utilities',          type: 'expense', color: '#06B6D4', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
//   { id: 'transport',     label: 'Transit & Cab',      type: 'expense', color: '#EAB308', icon: 'M5 17h14v-5l-2-5H7l-2 5v5zM7 17v2M17 17v2M7.5 14h.01M16.5 14h.01' },
//   { id: 'fuel',          label: 'Fuel & Auto',        type: 'expense', color: '#D97706', icon: 'M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 10h12M15 7h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2' },
//   { id: 'shopping',      label: 'Shopping',           type: 'expense', color: '#EC4899', icon: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01' },
//   { id: 'health',        label: 'Healthcare',         type: 'expense', color: '#EF4444', icon: 'M22 12h-4l-3 9L9 3l-3 9H2' },
//   { id: 'entertainment', label: 'Entertainment',      type: 'expense', color: '#A855F7', icon: 'M2 7h20v14H2zM17 2l-5 5-5-5' },
//   { id: 'subscriptions', label: 'Subscriptions',      type: 'expense', color: '#6366F1', icon: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' },
//   { id: 'travel',        label: 'Travel',             type: 'expense', color: '#14B8A6', icon: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z' },
//   { id: 'education',     label: 'Education',          type: 'expense', color: '#8B5CF6', icon: 'M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5' },
//   { id: 'personal',      label: 'Personal Care',      type: 'expense', color: '#F472B6', icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
//   { id: 'emi',           label: 'EMI & Loans',        type: 'expense', color: '#FB7185', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
//   { id: 'insurance',     label: 'Insurance',          type: 'expense', color: '#0EA5E9', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
//   { id: 'gifts',         label: 'Gifts & Family',     type: 'expense', color: '#E879F9', icon: 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z' },
//   { id: 'other',         label: 'Other Spend',        type: 'expense', color: '#94A3B8', icon: 'M12 12h.01M19 12h.01M5 12h.01' },
//   { id: 'salary',        label: 'Salary',             type: 'income',  color: '#10B981', icon: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
//   { id: 'freelance',     label: 'Freelance',          type: 'income',  color: '#34D399', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
//   { id: 'investments',   label: 'Dividends',          type: 'income',  color: '#2DD4BF', icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6' },
//   { id: 'cashback',      label: 'Refunds & Cashback', type: 'income',  color: '#A3E635', icon: 'M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15' },
//   { id: 'other_income',  label: 'Other Income',       type: 'income',  color: '#4ADE80', icon: 'M12 5v14M5 12h14' },
// ];
// const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

// /* ============================================================================
//    2. HELPERS (Visibility, Dates, INR, Bank Badges, Clipboard, Toasts, Dial)
//    ============================================================================ */
// function setVisible(el, visible) {
//   if (!el) return;
//   el.classList.toggle('is-hidden', !visible);
//   if (visible) el.removeAttribute('hidden');
//   else el.setAttribute('hidden', '');
// }

// function setInspectVisible(wrapEl, show) {
//   if (!wrapEl) return;
//   wrapEl.classList.toggle('is-visible', Boolean(show));
// }

// function parseLocalYMD(ymd) {
//   if (!ymd || typeof ymd !== 'string') return new Date();
//   const parts = ymd.split('-').map(Number);
//   return (parts.length === 3 && !parts.some(isNaN))
//     ? new Date(parts[0], parts[1] - 1, parts[2])
//     : new Date();
// }

// function toLocalYMD(d) {
//   return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// }

// function todayLocalYMD() {
//   return toLocalYMD(new Date());
// }

// function formatDateGroupHeader(ymd) {
//   const today = todayLocalYMD();
//   const yestDate = new Date();
//   yestDate.setDate(yestDate.getDate() - 1);
//   if (ymd === today) return 'Today';
//   if (ymd === toLocalYMD(yestDate)) return 'Yesterday';
//   return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
// }

// function fmtINR(amount, compact = false) {
//   const num = Number(amount) || 0;
//   const sign = num < 0 ? '-' : '';
//   const abs = Math.abs(num);
//   if (compact) {
//     if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
//     if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
//     if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}k`;
//   }
//   return `${sign}₹${abs.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
// }

// function fmtAvgBadgeINR(amount) {
//   const num = Number(amount) || 0;
//   const sign = num < 0 ? '-' : '';
//   const abs = Math.abs(num);
//   if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2).replace(/\.?0+$/, '')}CR`;
//   if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2).replace(/\.?0+$/, '')}L`;
//   if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(2).replace(/\.?0+$/, '')}K`;
//   return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
// }

// function fmtShortDate(ymd) {
//   return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
// }

// function escapeHtml(str) {
//   return String(str ?? '')
//     .replace(/&/g, '&amp;')
//     .replace(/</g, '&lt;')
//     .replace(/>/g, '&gt;')
//     .replace(/"/g, '&quot;')
//     .replace(/'/g, '&#39;');
// }

// function isCreditCard(acc) {
//   return Boolean(acc && acc.type === 'Credit Card');
// }

// function getAccountColor(acc) {
//   if (acc?.color && /^#[0-9A-Fa-f]{6}$/.test(acc.color)) return acc.color;
//   const logo = BANK_LOGO_MAP[acc?.bankLogo];
//   if (logo?.defaultColor) return logo.defaultColor;
//   return isCreditCard(acc) ? '#8B5CF6' : '#3B82F6';
// }

// function getAccountMask(acc) {
//   if (!acc) return '';
//   if (isCreditCard(acc) && acc.cardLast4) return `•••• ${acc.cardLast4}`;
//   if (acc.maskedAccountNumber) return acc.maskedAccountNumber;
//   if (acc.accountNumber) {
//     const c = String(acc.accountNumber).replace(/[\s-]+/g, '').trim();
//     return c.length <= 4 ? 'xxxx' : `xxx${c.slice(-4)}`;
//   }
//   return '';
// }

// function formatAccountDisplayName(acc) {
//   if (!acc) return 'Account';
//   const m = getAccountMask(acc);
//   return m ? `${acc.name} (${m})` : acc.name;
// }

// function hasAnySecretsFlag(acc) {
//   return Boolean(acc && !isCreditCard(acc) && (acc.hasSecrets || acc.accountNumber || acc.ifscCode || acc.branch));
// }

// function buildBankBadgeHtml(acc, sizeClass = '') {
//   const color = getAccountColor(acc);
//   const logoId = acc?.bankLogo && BANK_LOGO_MAP[acc.bankLogo]
//     ? acc.bankLogo
//     : (isCreditCard(acc) ? 'card' : acc?.type === 'Cash' ? 'cash' : 'none');
//   const logo = BANK_LOGO_MAP[logoId] || BANK_LOGO_MAP.none;
//   const cls = sizeClass ? `bank-badge ${sizeClass}` : 'bank-badge';
//   const style = `background:${color}22;color:${color};border-color:${color}44;`;

//   if (logo.src) {
//     return `<span class="${cls}" style="${style}"><img src="${escapeHtml(logo.src)}" alt="${escapeHtml(logo.label)}" class="bank-badge__img" /><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(logo.short)}</span></span>`;
//   }
//   return `<span class="${cls}" style="${style}"><span class="bank-badge__fallback">${escapeHtml(logo.short)}</span></span>`;
// }

// function bindBankLogoFallbacks(root = document) {
//   root.querySelectorAll('.bank-badge__img').forEach(img => {
//     if (img.dataset.fbBound) return;
//     img.dataset.fbBound = '1';
//     img.addEventListener('error', () => {
//       img.classList.add('is-hidden');
//       img.setAttribute('hidden', '');
//       const fb = img.nextElementSibling;
//       if (fb) {
//         fb.classList.remove('is-hidden');
//         fb.removeAttribute('hidden');
//       }
//     });
//   });
// }

// async function copyTextToClipboard(text, label = 'Copied') {
//   const value = String(text ?? '');
//   try {
//     if (navigator.clipboard && window.isSecureContext) {
//       await navigator.clipboard.writeText(value);
//       showToast(`${label} copied.`);
//       return;
//     }
//   } catch (_) {}
//   const ta = document.createElement('textarea');
//   ta.value = value;
//   ta.setAttribute('readonly', '');
//   ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:16px;';
//   document.body.appendChild(ta);
//   ta.select();
//   ta.setSelectionRange(0, value.length);
//   try {
//     const ok = document.execCommand('copy');
//     if (ok) showToast(`${label} copied.`);
//     else showToast('Could not copy to clipboard.', 'error');
//   } catch (_) {
//     showToast('Could not copy to clipboard.', 'error');
//   } finally {
//     ta.remove();
//   }
// }

// function showToast(message, variant = 'success') {
//   const c = document.getElementById('toastContainer');
//   if (!c) return;
//   const el = document.createElement('div');
//   el.className = `toast ${variant === 'error' ? 'toast--error' : 'toast--success'}`;
//   el.textContent = message;
//   c.appendChild(el);
//   setTimeout(() => {
//     el.style.opacity = '0';
//     el.style.transform = 'translateY(6px)';
//     setTimeout(() => el.remove(), 220);
//   }, 4200);
// }

// let lastDialText = '';
// function setHeroDialValue(formattedText, animate = true) {
//   const container = document.getElementById('scrubValue');
//   if (!container) return;
//   if (formattedText === lastDialText && container.querySelector('.dial-visual')) return;

//   const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
//   const shouldAnimate = animate && !reducedMotion;
//   container.setAttribute('aria-label', formattedText);

//   const prevDigits = lastDialText.replace(/\D/g, '');
//   const nextDigits = formattedText.replace(/\D/g, '');
//   lastDialText = formattedText;

//   const existingVisual = container.querySelector('.dial-visual');
//   const existingTemplate = existingVisual?.dataset.template || '';
//   const nextTemplate = formattedText.replace(/\d/g, '#');

//   if (existingVisual && existingTemplate === nextTemplate) {
//     const strips = existingVisual.querySelectorAll('.dial-strip');
//     let dIdx = 0;
//     for (let i = 0; i < formattedText.length; i++) {
//       const ch = formattedText[i];
//       if (ch >= '0' && ch <= '9') {
//         const strip = strips[dIdx++];
//         if (strip) {
//           strip.classList.toggle('is-instant', !shouldAnimate);
//           strip.style.transform = `translate3d(0, ${-Number(ch) * 1.1}em, 0)`;
//         }
//       }
//     }
//     return;
//   }

//   const visual = document.createElement('span');
//   visual.className = 'dial-visual';
//   visual.setAttribute('aria-hidden', 'true');
//   visual.dataset.template = nextTemplate;

//   const digitStripsToAnimate = [];
//   let digitCounter = 0;
//   const totalNextDigits = nextDigits.length;

//   for (let i = 0; i < formattedText.length; i++) {
//     const ch = formattedText[i];
//     if (ch >= '0' && ch <= '9') {
//       const targetDigit = Number(ch);
//       const posFromRight = totalNextDigits - 1 - digitCounter;
//       const prevIdx = prevDigits.length - 1 - posFromRight;
//       const startDigit = shouldAnimate ? ((prevIdx >= 0) ? Number(prevDigits[prevIdx]) : 0) : targetDigit;
//       digitCounter++;

//       const col = document.createElement('span');
//       col.className = 'dial-col';

//       const strip = document.createElement('span');
//       strip.className = 'dial-strip is-instant';
//       strip.style.transform = `translate3d(0, ${-startDigit * 1.1}em, 0)`;

//       for (let d = 0; d <= 9; d++) {
//         const cell = document.createElement('span');
//         cell.className = 'dial-cell';
//         cell.textContent = String(d);
//         strip.appendChild(cell);
//       }
//       col.appendChild(strip);
//       visual.appendChild(col);
//       if (shouldAnimate) digitStripsToAnimate.push({ strip, targetDigit });
//     } else {
//       const sym = document.createElement('span');
//       sym.className = 'dial-static';
//       sym.textContent = ch;
//       visual.appendChild(sym);
//     }
//   }

//   container.innerHTML = '';
//   container.appendChild(visual);

//   if (shouldAnimate && digitStripsToAnimate.length) {
//     requestAnimationFrame(() => {
//       requestAnimationFrame(() => {
//         digitStripsToAnimate.forEach(({ strip, targetDigit }) => {
//           strip.classList.remove('is-instant');
//           strip.style.transform = `translate3d(0, ${-targetDigit * 1.1}em, 0)`;
//         });
//       });
//     });
//   }
// }

// /* ============================================================================
//    3. APPLICATION STATE
//    ============================================================================ */
// const state = {
//   firebaseReady: false,
//   db: null,
//   auth: null,
//   user: null,
//   ledgerId: '',
//   lastReauthMs: 0,
//   unsubscribers: [],
//   authUnsub: null,
//   accountsLoaded: false,
//   appId: LEDGER_APP_ID,

//   accounts: [],
//   transactions: [],
//   budgets: {},

//   selectedAccountId: 'all',
//   selectedCardId: 'all',
//   cardChartScale: 'limit',
//   granularity: 'month',
//   selectedCategoryFilter: null,
//   ledgerTypeFilter: 'all',
//   ledgerSearch: '',

//   hoveredAccountLineId: null,
//   pinnedAccountLineId: null,
//   hoveredCardLineId: null,
//   pinnedCardLineId: null,
//   overdraftAlertAccountIds: {},

//   txModalType: 'expense',
//   txModalCategory: 'dining',
//   accBalanceMode: 'opening',
//   accFormLogo: 'none',
//   accFormColor: '#3B82F6',
//   accLogoManualOverride: false,
//   accColorManualOverride: false,

//   pendingDeleteAccId: null,
//   pendingDeleteTxId: null,
//   unlockedEditAccId: null,
//   unlockedCardLimitAccId: null,
//   viewingBankAccId: null,
//   pendingPasswordCallback: null,
//   stagedSmsEntries: [],

//   computed: null,
//   lastScrubIdx: -1,
//   pinnedScrubIdx: null,
//   snapAnimId: null,

//   lastInOutScrubIdx: -1,
//   pinnedInOutIdx: null,
//   inOutSnapAnimId: null,

//   lastCardScrubIdx: -1,
//   pinnedCardScrubIdx: null,
//   cardSnapAnimId: null,

//   modalStack: [],
// };

// /* ============================================================================
//    4. FIREBASE INITIALIZATION & AUTH (LOCKED — UNTOUCHED)
//    ============================================================================ */
// function isClientReauthFresh() {
//   return state.lastReauthMs > 0 && (Date.now() - state.lastReauthMs) < REAUTH_FRESH_WINDOW_MS;
// }

// function setSyncStatus(mode, text) {
//   const dot = document.getElementById('syncDot');
//   const label = document.getElementById('syncText');
//   if (label) label.textContent = text;
//   if (dot) {
//     dot.className = 'sync-dot ' + (
//       mode === 'cloud' ? 'sync-dot--cloud' :
//       mode === 'error' ? 'sync-dot--error' : 'sync-pulse'
//     );
//   }
// }

// function setAuthConnectionStatus(ready, text) {
//   const dot = document.getElementById('authConnDot');
//   const status = document.getElementById('authConnStatus');
//   if (status) status.textContent = text;
//   if (dot) dot.style.background = ready ? '#10B981' : '#F43F5E';
// }

// function showAuthError(msg) {
//   const box = document.getElementById('authErrorBox');
//   if (!box) return;
//   box.textContent = msg || '';
//   setVisible(box, Boolean(msg));
// }

// function normalizeLedgerId(rawInput) {
//   let cleaned = String(rawInput || '').trim().toLowerCase();
//   if (!cleaned) return { error: 'Please enter your Ledger ID.' };
//   const suffix = `@${LEDGER_EMAIL_DOMAIN}`;
//   if (cleaned.endsWith(suffix)) cleaned = cleaned.slice(0, -suffix.length);
//   else if (cleaned.includes('@')) return { error: `Enter only your Ledger ID — @${LEDGER_EMAIL_DOMAIN} is added automatically.` };
//   if (!/^[a-z0-9._-]{3,32}$/.test(cleaned)) {
//     return { error: 'Ledger ID must be 3–32 characters (letters, numbers, dots, underscores, or hyphens).' };
//   }
//   return { id: cleaned, email: `${cleaned}@${LEDGER_EMAIL_DOMAIN}` };
// }

// function mapFirebaseAuthError(err) {
//   switch (err?.code || '') {
//     case 'auth/invalid-credential':
//     case 'auth/wrong-password':
//     case 'auth/user-not-found':
//       return 'Invalid Ledger ID or password.';
//     case 'auth/too-many-requests':
//       return 'Too many failed attempts. Please wait a minute.';
//     case 'auth/unauthorized-domain':
//       return 'This domain is not authorized in Firebase Console.';
//     case 'auth/network-request-failed':
//       return 'Network error while connecting to Firebase.';
//     default:
//       return err?.message || 'Sign-in failed. Please try again.';
//   }
// }

// function initFirebaseApp() {
//   try {
//     const app = getApps().length ? getApps()[0] : initializeApp(MANUAL_FIREBASE_CONFIG);
//     state.db = getFirestore(app);
//     state.auth = getAuth(app);
//     state.firebaseReady = true;
//     setAuthConnectionStatus(true, 'Ready');

//     if (state.authUnsub) {
//       try { state.authUnsub(); } catch (_) {}
//     }

//     state.authUnsub = onAuthStateChanged(state.auth, async (user) => {
//       if (user && user.isAnonymous) {
//         await signOut(state.auth);
//         return;
//       }
//       if (!user) {
//         handleLoggedOutState();
//         return;
//       }
//       state.user = user;
//       if (!state.lastReauthMs) {
//         try {
//           const tokenRes = await user.getIdTokenResult(false);
//           const authMs = Date.parse(tokenRes.authTime);
//           if (!isNaN(authMs)) state.lastReauthMs = authMs;
//         } catch (_) {}
//       }

//       const email = (user.email || '').toLowerCase();
//       state.ledgerId = email.endsWith(`@${LEDGER_EMAIL_DOMAIN}`)
//         ? email.slice(0, -(LEDGER_EMAIL_DOMAIN.length + 1))
//         : email;
//       const badge = document.getElementById('userLedgerIdBadge');
//       if (badge) badge.textContent = state.ledgerId;
//       setVisible(document.getElementById('authGate'), false);
//       setVisible(document.getElementById('appShell'), true);
//       setSyncStatus('connecting', 'Syncing…');
//       subscribeFirestore();
//     });
//   } catch (err) {
//     console.error('Firebase init error:', err);
//     state.firebaseReady = false;
//     setAuthConnectionStatus(false, 'Connection Error');
//     showAuthError(`Could not initialize Firebase: ${err?.message || 'Configuration error.'}`);
//   }
// }

// function unsubscribeFirestore() {
//   state.unsubscribers.forEach(u => { try { u(); } catch (_) {} });
//   state.unsubscribers = [];
// }

// function handleLoggedOutState() {
//   unsubscribeFirestore();
//   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
//   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
//   if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

//   state.user = null;
//   state.ledgerId = '';
//   state.lastReauthMs = 0;
//   state.accountsLoaded = false;
//   state.accounts = [];
//   state.transactions = [];
//   state.budgets = {};
//   state.computed = null;
//   state.selectedAccountId = 'all';
//   state.selectedCardId = 'all';
//   state.selectedCategoryFilter = null;
//   state.hoveredAccountLineId = null;
//   state.pinnedAccountLineId = null;
//   state.hoveredCardLineId = null;
//   state.pinnedCardLineId = null;
//   state.overdraftAlertAccountIds = {};
//   state.stagedSmsEntries = [];
//   state.unlockedEditAccId = null;
//   state.unlockedCardLimitAccId = null;
//   state.viewingBankAccId = null;
//   state.pendingPasswordCallback = null;
//   state.lastScrubIdx = -1;
//   state.pinnedScrubIdx = null;
//   state.lastInOutScrubIdx = -1;
//   state.pinnedInOutIdx = null;
//   state.lastCardScrubIdx = -1;
//   state.pinnedCardScrubIdx = null;
//   lastDialText = '';

//   ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(closeModal);
//   setVisible(document.getElementById('appShell'), false);
//   setVisible(document.getElementById('authGate'), true);
//   const pwd = document.getElementById('authPassword');
//   if (pwd) pwd.value = '';
// }

// function subscribeFirestore() {
//   if (!state.user || !state.db) return;
//   unsubscribeFirestore();
//   const uid = state.user.uid;
//   const appId = state.appId;

//   state.unsubscribers.push(
//     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'accounts'), (snap) => {
//       state.accountsLoaded = true;
//       state.accounts = snap.docs
//         .map(d => ({ id: d.id, ...d.data() }))
//         .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id));

//       if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId && !isCreditCard(a))) {
//         state.selectedAccountId = 'all';
//       }
//       if (state.selectedCardId !== 'all' && !state.accounts.some(a => a.id === state.selectedCardId && isCreditCard(a))) {
//         state.selectedCardId = 'all';
//       }
//       setSyncStatus('cloud', 'Synced');
//       renderAll();
//     }, (err) => {
//       console.error('Accounts sync error:', err);
//       setSyncStatus('error', 'Sync Blocked');
//       showToast('Firestore access denied. Check your firestore.rules.', 'error');
//     }),

//     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'transactions'), (snap) => {
//       state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
//       renderAll();
//     }, (err) => {
//       console.error('Transactions sync error:', err);
//       showToast('Transactions sync error.', 'error');
//     }),

//     onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'budgets'), (snap) => {
//       const next = {};
//       snap.docs.forEach(d => {
//         const v = Number(d.data()?.limit);
//         if (v > 0) next[d.id] = v;
//       });
//       state.budgets = next;
//       renderAll();
//     }, (err) => {
//       console.error('Budgets sync error:', err);
//     })
//   );
// }

// async function handleAuthSubmit(e) {
//   e.preventDefault();
//   showAuthError('');
//   if (!state.firebaseReady || !state.auth) return showAuthError('Firebase is still connecting.');
//   const parsed = normalizeLedgerId(document.getElementById('authLedgerId').value);
//   const password = document.getElementById('authPassword').value;
//   if (parsed.error) return showAuthError(parsed.error);
//   if (!password) return showAuthError('Please enter your password.');

//   const btn = document.getElementById('authSubmitBtn');
//   const sp = document.getElementById('authSubmitSpinner');
//   const lb = document.getElementById('authSubmitLabel');
//   btn.disabled = true;
//   setVisible(sp, true);
//   lb.textContent = 'Signing In…';

//   try {
//     await signInWithEmailAndPassword(state.auth, parsed.email, password);
//     state.lastReauthMs = Date.now();
//     showToast(`Signed in as ${parsed.id}.`);
//   } catch (err) {
//     showAuthError(mapFirebaseAuthError(err));
//   } finally {
//     btn.disabled = false;
//     setVisible(sp, false);
//     lb.textContent = 'Sign In';
//   }
// }

// async function handleSignOut() {
//   if (!state.auth) return;
//   try {
//     unsubscribeFirestore();
//     await signOut(state.auth);
//     showToast('Signed out.');
//   } catch (_) {
//     showToast('Could not sign out cleanly.', 'error');
//   }
// }

// /* ============================================================================
//    5. FIRESTORE CRUD & ON-DEMAND /secrets/details VAULT
//    ============================================================================ */
// function getBankAccounts() {
//   return state.accounts.filter(a => !isCreditCard(a));
// }

// function getCreditCardAccounts() {
//   return state.accounts.filter(a => isCreditCard(a));
// }

// function getDefaultAccountId() {
//   const bank = getBankAccounts()[0];
//   return bank?.id || state.accounts[0]?.id || 'default_main';
// }

// function getInheritedAccountId() {
//   if (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId)) {
//     return state.selectedAccountId;
//   }
//   return getDefaultAccountId();
// }

// function resolveAccountId(tx) {
//   return (tx.accountId && state.accounts.some(a => a.id === tx.accountId))
//     ? tx.accountId
//     : getDefaultAccountId();
// }

// async function commitChunkedOps(ops) {
//   for (let i = 0; i < ops.length; i += 450) {
//     const batch = writeBatch(state.db);
//     ops.slice(i, i + 450).forEach(fn => fn(batch));
//     await batch.commit();
//   }
// }

// async function fetchAccountSecretsOnDemand(accId) {
//   const ref = doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', accId, 'secrets', 'details');
//   const snap = await getDoc(ref);
//   if (snap.exists()) {
//     const d = snap.data() || {};
//     return {
//       accountNumber: d.accountNumber || '',
//       ifscCode: d.ifscCode || '',
//       branch: d.branch || '',
//       fromSubcollection: true,
//     };
//   }
//   const acc = state.accounts.find(a => a.id === accId);
//   if (acc && (acc.accountNumber || acc.ifscCode || acc.branch)) {
//     return {
//       accountNumber: acc.accountNumber || '',
//       ifscCode: acc.ifscCode || '',
//       branch: acc.branch || '',
//       fromSubcollection: false,
//       needsLegacyMigration: true,
//     };
//   }
//   return { accountNumber: '', ifscCode: '', branch: '', fromSubcollection: true };
// }

// async function saveAccount(acc, secretInput = null) {
//   if (!state.user || !state.db) return;
//   const uid = state.user.uid;
//   const accRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id);
//   const existing = state.accounts.find(a => a.id === acc.id);

//   const payload = {
//     name: acc.name,
//     type: acc.type,
//     openingBalance: Number(acc.openingBalance) || 0,
//     createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : Date.now(),
//     color: /^#[0-9A-Fa-f]{6}$/.test(acc.color || '') ? acc.color : getAccountColor(acc),
//     bankLogo: BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : (acc.type === 'Credit Card' ? 'card' : 'none'),
//   };

//   if (acc.type === 'Credit Card') {
//     payload.creditLimit = Math.max(0, Number(acc.creditLimit) || 0);
//     payload.cardLast4 = String(acc.cardLast4 || '').replace(/\D/g, '').slice(-4);
//     payload.hasSecrets = false;
//     payload.maskedAccountNumber = '';
//   } else if (secretInput !== null) {
//     const acNo = String(secretInput.accountNumber ?? '').trim();
//     const ifsc = String(secretInput.ifscCode ?? '').trim().toUpperCase();
//     const branch = String(secretInput.branch ?? '').trim();
//     const hasAny = Boolean(acNo || ifsc || branch);
//     const masked = acNo ? (acNo.replace(/[\s-]+/g, '').length <= 4 ? 'xxxx' : `xxx${acNo.replace(/[\s-]+/g, '').slice(-4)}`) : '';

//     payload.hasSecrets = hasAny;
//     payload.maskedAccountNumber = masked;

//     const secretRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id, 'secrets', 'details');
//     if (hasAny) {
//       await setDoc(secretRef, { accountNumber: acNo, ifscCode: ifsc, branch });
//     } else {
//       await deleteDoc(secretRef).catch(() => {});
//     }
//   } else if (existing) {
//     payload.hasSecrets = Boolean(existing.hasSecrets);
//     payload.maskedAccountNumber = existing.maskedAccountNumber || '';
//   }

//   await setDoc(accRef, payload);

//   if (existing && (existing.accountNumber !== undefined || existing.ifscCode !== undefined || existing.branch !== undefined)) {
//     await setDoc(accRef, {
//       accountNumber: deleteField(),
//       ifscCode: deleteField(),
//       branch: deleteField(),
//     }, { merge: true }).catch(() => {});
//   }
// }

// async function deleteAccountWithReassign(deleteId, targetId) {
//   if (!state.user || !state.db) return;
//   const uid = state.user.uid;
//   const ops = [];

//   if (targetId) {
//     state.transactions.forEach(tx => {
//       let nextAcc = resolveAccountId(tx);
//       let nextTo = tx.toAccountId || null;
//       let changed = false;
//       if (nextAcc === deleteId) { nextAcc = targetId; changed = true; }
//       if (tx.type === 'transfer' && nextTo === deleteId) { nextTo = targetId; changed = true; }
//       if (!changed) return;

//       const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id);
//       if (tx.type === 'transfer' && nextAcc === nextTo) {
//         ops.push(b => b.delete(ref));
//       } else {
//         ops.push(b => b.set(ref, buildTxPayload({ ...tx, accountId: nextAcc, toAccountId: nextTo })));
//       }
//     });
//   }

//   ops.push(b => b.delete(doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', deleteId)));
//   await commitChunkedOps(ops);
// }

// function buildTxPayload(tx) {
//   return {
//     date: tx.date,
//     title: tx.title,
//     type: tx.type,
//     amount: Math.abs(Number(tx.amount) || 0),
//     category: tx.type === 'transfer' ? 'other' : (tx.category || 'other'),
//     accountId: tx.accountId || getDefaultAccountId(),
//     toAccountId: tx.type === 'transfer' ? (tx.toAccountId || null) : null,
//     method: tx.type === 'transfer' ? 'Transfer' : (tx.method || 'UPI'),
//     notes: tx.notes || '',
//   };
// }

// async function saveTransaction(tx) {
//   if (!state.user || !state.db) return;
//   await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', tx.id), buildTxPayload(tx));
// }

// async function saveTransactionsBatch(list) {
//   if (!state.user || !state.db || !list.length) return;
//   const uid = state.user.uid;
//   await commitChunkedOps(
//     list.map(tx => b => b.set(doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id), buildTxPayload(tx)))
//   );
// }

// async function deleteTransaction(txId) {
//   if (!state.user || !state.db) return;
//   await deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
// }

// async function saveBudgetsMap(map) {
//   if (!state.user || !state.db) return;
//   const uid = state.user.uid;
//   await commitChunkedOps(
//     CATEGORIES.filter(c => c.type !== 'income').map(cat => {
//       const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'budgets', cat.id);
//       const v = Number(map[cat.id]) || 0;
//       return v > 0 ? b => b.set(ref, { limit: v }) : b => b.delete(ref);
//     })
//   );
// }

// /* ============================================================================
//    6. ANALYTICS & RECONCILIATION ENGINE
//    ============================================================================ */
// function computeAccountLiveStats(accountId) {
//   const acc = state.accounts.find(a => a.id === accountId);
//   const opening = Number(acc?.openingBalance) || 0;
//   let net = 0;
//   state.transactions.forEach(tx => {
//     const amt = Math.abs(Number(tx.amount) || 0);
//     const src = resolveAccountId(tx);
//     if (tx.type === 'income' && src === accountId) net += amt;
//     else if (tx.type === 'expense' && src === accountId) net -= amt;
//     else if (tx.type === 'transfer') {
//       if (src === accountId) net -= amt;
//       if (tx.toAccountId === accountId) net += amt;
//     }
//   });
//   return { opening, net, current: opening + net };
// }

// function computeCreditCardStats(acc) {
//   const st = computeAccountLiveStats(acc.id);
//   const limit = Math.max(0, Number(acc.creditLimit) || 0);
//   const used = Math.max(0, -st.current);
//   const creditBalance = st.current > 0 ? st.current : 0;
//   const available = Math.max(0, limit - used);
//   const overBy = limit > 0 && used > limit ? used - limit : 0;
//   const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
//   const barClass = pct > 70 ? 'fill-over' : pct > 30 ? 'fill-warn' : 'fill-ok';
//   return { ...st, limit, used, creditBalance, available, overBy, pct, barClass };
// }

// function getTxDeltaForAccount(tx, accountId) {
//   const amt = Math.abs(Number(tx.amount) || 0);
//   const src = resolveAccountId(tx);
//   if (tx.type === 'income' && src === accountId) return amt;
//   if (tx.type === 'expense' && src === accountId) return -amt;
//   if (tx.type === 'transfer') return (src === accountId ? -amt : 0) + (tx.toAccountId === accountId ? amt : 0);
//   return 0;
// }

// function buildTimeBuckets(gran) {
//   const now = new Date();
//   const buckets = [];
//   if (gran === 'day') {
//     for (let i = 13; i >= 0; i--) {
//       const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
//       const ymd = toLocalYMD(d);
//       buckets.push({
//         key: ymd,
//         label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
//         shortLabel: String(d.getDate()),
//         startYMD: ymd, endYMD: ymd,
//         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
//       });
//     }
//   } else if (gran === 'month') {
//     for (let i = 5; i >= 0; i--) {
//       const s = new Date(now.getFullYear(), now.getMonth() - i, 1);
//       const e = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
//       buckets.push({
//         key: `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`,
//         label: s.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
//         shortLabel: s.toLocaleDateString('en-IN', { month: 'short' }),
//         startYMD: toLocalYMD(s), endYMD: toLocalYMD(e),
//         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
//       });
//     }
//   } else {
//     for (let i = 4; i >= 0; i--) {
//       const yr = now.getFullYear() - i;
//       buckets.push({
//         key: String(yr), label: String(yr), shortLabel: String(yr),
//         startYMD: `${yr}-01-01`, endYMD: `${yr}-12-31`,
//         income: 0, spend: 0, periodNet: 0, closingBalance: 0,
//       });
//     }
//   }
//   return buckets;
// }

// function computeAnalytics() {
//   const bankScopeId = state.selectedAccountId;
//   const gran = state.granularity;
//   const buckets = buildTimeBuckets(gran);
//   const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';

//   const banks = getBankAccounts();
//   const cards = getCreditCardAccounts();
//   const activeBanks = bankScopeId === 'all' ? banks : banks.filter(b => b.id === bankScopeId);

//   const firstStart = buckets[0].startYMD;
//   const lastEnd = buckets[buckets.length - 1].endYMD;

//   const bankSeries = banks.map(acc => {
//     const opening = Number(acc.openingBalance) || 0;
//     let prior = 0;
//     const bNets = buckets.map(() => 0);
//     state.transactions.forEach(tx => {
//       const delta = getTxDeltaForAccount(tx, acc.id);
//       if (!delta) return;
//       if (tx.date < firstStart) prior += delta;
//       else if (tx.date <= lastEnd) {
//         const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
//         if (bi >= 0) bNets[bi] += delta;
//       }
//     });
//     let run = opening + prior;
//     const closings = bNets.map(n => { run += n; return run; });
//     return { acc, color: getAccountColor(acc), closings, nets: bNets };
//   });

//   const cardSeries = cards.map(acc => {
//     const opening = Number(acc.openingBalance) || 0;
//     let prior = 0;
//     const bNets = buckets.map(() => 0);
//     state.transactions.forEach(tx => {
//       const delta = getTxDeltaForAccount(tx, acc.id);
//       if (!delta) return;
//       if (tx.date < firstStart) prior += delta;
//       else if (tx.date <= lastEnd) {
//         const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
//         if (bi >= 0) bNets[bi] += delta;
//       }
//     });
//     let run = opening + prior;
//     const dues = bNets.map(n => { run += n; return Math.max(0, -run); });
//     return { acc, color: getAccountColor(acc), dues, stats: computeCreditCardStats(acc) };
//   });

//   const openingBalance = activeBanks.reduce((s, a) => s + (Number(a.openingBalance) || 0), 0);
//   let totalAllTimeNet = 0;
//   buckets.forEach((b, i) => {
//     const relevant = bankScopeId === 'all' ? bankSeries : bankSeries.filter(s => s.acc.id === bankScopeId);
//     b.periodNet = relevant.reduce((sum, s) => sum + s.nets[i], 0);
//     b.closingBalance = relevant.reduce((sum, s) => sum + s.closings[i], 0);
//   });
//   activeBanks.forEach(a => {
//     totalAllTimeNet += computeAccountLiveStats(a.id).net;
//   });

//   let periodIncome = 0;
//   let periodSpend = 0;
//   let periodIncomeCount = 0;
//   let periodSpendCount = 0;
//   const categoryTotals = {};
//   const curMonth = todayLocalYMD().slice(0, 7);
//   const curMonthCats = {};
//   const timeframeTxs = [];

//   state.transactions.forEach(tx => {
//     const amt = Math.abs(Number(tx.amount) || 0);
//     if (tx.type === 'expense' && (tx.date || '').startsWith(curMonth)) {
//       const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
//       curMonthCats[cid] = (curMonthCats[cid] || 0) + amt;
//     }
//     if (tx.date >= firstStart && tx.date <= lastEnd) {
//       timeframeTxs.push(tx);
//       const b = buckets.find(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
//       if (b) {
//         if (tx.type === 'income') {
//           b.income += amt;
//           periodIncome += amt;
//           periodIncomeCount++;
//         } else if (tx.type === 'expense') {
//           b.spend += amt;
//           periodSpend += amt;
//           periodSpendCount++;
//           const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
//           categoryTotals[cid] = (categoryTotals[cid] || 0) + amt;
//         }
//       }
//     }
//   });

//   const rankedCategories = Object.entries(categoryTotals)
//     .map(([id, total]) => ({
//       ...(CATEGORY_MAP[id] || CATEGORY_MAP.other),
//       total,
//       monthSpend: curMonthCats[id] || 0,
//       budget: Number(state.budgets[id]) || 0,
//     }))
//     .sort((a, b) => b.total - a.total);

//   if (state.selectedCategoryFilter && !rankedCategories.some(c => c.id === state.selectedCategoryFilter)) {
//     state.selectedCategoryFilter = null;
//   }

//   return (state.computed = {
//     scopeId: bankScopeId,
//     granularity: gran,
//     rangeName,
//     openingBalance,
//     totalAllTimeNet,
//     currentBalance: openingBalance + totalAllTimeNet,
//     periodIncome,
//     periodSpend,
//     periodIncomeCount,
//     periodSpendCount,
//     buckets,
//     bankSeries,
//     cardSeries,
//     rankedCategories,
//     scopedTxs: timeframeTxs,
//   });
// }

// function getFilteredLedgerTxs(data) {
//   const q = state.ledgerSearch.trim().toLowerCase();
//   return data.scopedTxs
//     .filter(tx => {
//       if (state.ledgerTypeFilter !== 'all' && tx.type !== state.ledgerTypeFilter) return false;
//       if (state.selectedCategoryFilter && (tx.type !== 'expense' || (tx.category || 'other') !== state.selectedCategoryFilter)) return false;
//       if (q && !`${tx.title || ''} ${tx.notes || ''} ${tx.method || ''} ${CATEGORY_MAP[tx.category]?.label || ''}`.toLowerCase().includes(q)) return false;
//       return true;
//     })
//     .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
// }

// /* ============================================================================
//    7. RENDERERS (T-004 Overdraft Ranking + 1211 Alert Focus)
//    ============================================================================ */
// function renderAll() {
//   if (!state.user) return;
//   const data = computeAnalytics();
//   renderAccountsStrip();
//   syncMasterScopeControls();
//   renderKPIs(data);
//   renderBalanceTrendChart(data);
//   renderInOutBarChart(data);
//   renderCreditCardsChart(data);
//   renderCategoryDonut(data);
//   renderLedger(data);
//   bindBankLogoFallbacks();

//   const accModal = document.getElementById('accountsModal');
//   if (accModal && !accModal.classList.contains('is-hidden')) {
//     renderAccountsManagerList();
//   }
// }

// function renderAccountsStrip() {
//   const c = document.getElementById('accountsStrip');
//   if (!c) return;
//   setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);

//   const rawBanks = getBankAccounts();
//   const bankStats = new Map(rawBanks.map(a => [a.id, computeAccountLiveStats(a.id)]));

//   Object.keys(state.overdraftAlertAccountIds).forEach(accId => {
//     const st = bankStats.get(accId);
//     if (!st || st.current >= 0) delete state.overdraftAlertAccountIds[accId];
//   });

//   const banks = [...rawBanks].sort((a, b) => {
//     const aNeg = (bankStats.get(a.id)?.current ?? 0) < 0 ? 0 : 1;
//     const bNeg = (bankStats.get(b.id)?.current ?? 0) < 0 ? 0 : 1;
//     if (aNeg !== bNeg) return aNeg - bNeg;
//     return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id);
//   });

//   const cards = getCreditCardAccounts();
//   const allBanksNet = banks.reduce((s, a) => s + (bankStats.get(a.id)?.current ?? 0), 0);
//   const hasCards = cards.length > 0;

//   let html = `
//     <button type="button" data-acc-chip="all" class="acc-chip acc-chip--all ${state.selectedAccountId === 'all' ? 'is-active' : ''}">
//       <div>
//         <div class="acc-chip__head">
//           <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
//           <span class="acc-chip__type">${banks.length}</span>
//         </div>
//         <div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allBanksNet)}</span></div>
//       </div>
//       ${hasCards ? `<div class="acc-chip__foot">Banks &amp; cash only</div>` : ''}
//     </button>
//   `;

//   banks.forEach(acc => {
//     const st = bankStats.get(acc.id) || computeAccountLiveStats(acc.id);
//     const m = getAccountMask(acc);
//     const clr = getAccountColor(acc);
//     const active = state.selectedAccountId === acc.id;
//     const isOverdraft = st.current < 0;
//     const alertCode = isOverdraft && state.overdraftAlertAccountIds[acc.id] ? '1211' : '';
//     const style = !isOverdraft && active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
//     html += `
//       <button type="button" data-acc-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''} ${isOverdraft ? 'acc-chip--overdraft' : ''}">
//         <div>
//           <div class="acc-chip__head">
//             <div class="acc-chip__title-wrap">
//               ${buildBankBadgeHtml(acc)}
//               <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
//             </div>
//             <span class="acc-chip__bal-main">
//               ${alertCode ? `<span class="acc-chip__alert-code">${alertCode}</span>` : ''}
//               <span class="acc-chip__type">${isOverdraft ? '#1 OVERDRAFT' : escapeHtml(acc.type || 'Bank')}</span>
//             </span>
//           </div>
//           <div class="acc-chip__bal-row">
//             <span class="acc-chip__bal ${isOverdraft ? 'text-expense' : ''}">${fmtINR(st.current)}</span>
//             ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
//           </div>
//         </div>
//         ${hasCards ? `<div class="acc-chip__foot">${isOverdraft ? 'Negative balance alert' : `${escapeHtml(acc.type || 'Bank')} balance`}</div>` : ''}
//       </button>
//     `;
//   });

//   cards.forEach(acc => {
//     const cs = computeCreditCardStats(acc);
//     const m = getAccountMask(acc);
//     const clr = getAccountColor(acc);
//     const active = state.selectedCardId === acc.id;
//     const style = active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
//     const rightMeta = cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy, true)}</span>` : `${fmtINR(cs.available, true)} avail`;
//     html += `
//       <button type="button" data-card-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''}">
//         <div>
//           <div class="acc-chip__head">
//             <div class="acc-chip__title-wrap">
//               ${buildBankBadgeHtml(acc)}
//               <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
//             </div>
//             <span class="acc-chip__type">Card</span>
//           </div>
//           <div class="acc-chip__bal-row">
//             <span class="acc-chip__bal-main">
//               <span class="acc-chip__bal ${cs.used > 0 ? 'text-expense' : ''}">${fmtINR(cs.used)}</span>
//               <span class="acc-chip__due-tag ${cs.used > 0 ? '' : 'acc-chip__due-tag--clear'}">${cs.used > 0 ? 'DUE' : 'CLEAR'}</span>
//             </span>
//             ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
//           </div>
//         </div>
//         <div class="acc-chip__util">
//           <div class="acc-chip__util-track"><div class="acc-chip__util-fill ${cs.barClass}" style="width:${Math.min(100, cs.pct)}%"></div></div>
//           <div class="acc-chip__foot"><span>${cs.pct}% used</span><span>${rightMeta}</span></div>
//         </div>
//       </button>
//     `;
//   });

//   html += `
//     <button type="button" id="stripAddAccBtn" class="acc-chip--add">
//       <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
//         <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
//       </svg>
//       <span>${state.accounts.length === 0 ? 'Add First Account' : 'Add Account'}</span>
//     </button>
//   `;

//   c.innerHTML = html;

//   c.querySelectorAll('[data-acc-chip]').forEach(btn => {
//     btn.addEventListener('click', () => {
//       state.selectedAccountId = btn.dataset.accChip;
//       state.hoveredAccountLineId = null;
//       state.pinnedAccountLineId = null;
//       state.lastScrubIdx = -1;
//       state.pinnedScrubIdx = null;
//       renderAll();
//     });
//   });

//   c.querySelectorAll('[data-card-chip]').forEach(btn => {
//     btn.addEventListener('click', () => {
//       const id = btn.dataset.cardChip;
//       state.selectedCardId = (state.selectedCardId === id) ? 'all' : id;
//       state.hoveredCardLineId = null;
//       state.pinnedCardLineId = null;
//       state.lastCardScrubIdx = -1;
//       state.pinnedCardScrubIdx = null;
//       renderAll();
//     });
//   });

//   document.getElementById('stripAddAccBtn')?.addEventListener('click', () => openAccountsModal());
//   const inh = state.accounts.find(a => a.id === getInheritedAccountId());
//   const hint = document.getElementById('inheritedContextHint');
//   if (hint) {
//     hint.innerHTML = inh
//       ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inh))}</strong>`
//       : 'Add an account to start logging';
//   }
// }

// function syncMasterScopeControls() {
//   const bankOpts = getBankAccounts()
//     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
//     .join('');
//   const allOpts = state.accounts
//     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
//     .join('');
//   const cardOpts = getCreditCardAccounts()
//     .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
//     .join('');

//   const cs = document.getElementById('chartAccountSelect');
//   if (cs) {
//     cs.innerHTML = '<option value="all">All accounts (Banks &amp; Cash)</option>' + bankOpts;
//     cs.value = state.selectedAccountId;
//   }

//   const ccs = document.getElementById('cardChartScopeSelect');
//   if (ccs) {
//     ccs.innerHTML = '<option value="all">All cards</option>' + cardOpts;
//     ccs.value = state.selectedCardId;
//   }

//   const ss = document.getElementById('smsImportAccountSelect');
//   if (ss) {
//     ss.innerHTML = allOpts || '<option value="">No accounts yet</option>';
//     const inh = getInheritedAccountId();
//     if (state.accounts.some(a => a.id === inh)) ss.value = inh;
//   }

//   document.querySelectorAll('.granularity-btn').forEach(b => {
//     b.classList.toggle('is-active', b.dataset.granularity === state.granularity);
//   });

//   document.querySelectorAll('.cc-scale-btn').forEach(b => {
//     b.classList.toggle('is-active', b.dataset.ccScale === state.cardChartScale);
//   });
// }

// function renderKPIs(d) {
//   const rec = document.getElementById('reconcileSubLabel');
//   if (rec) {
//     rec.textContent = `Banks • Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
//   }
//   const ey = document.getElementById('kpiSectionEyebrow');
//   if (ey) ey.textContent = `${d.rangeName} Cashflow`;
//   document.getElementById('kpiIncome').textContent = fmtINR(d.periodIncome);
//   document.getElementById('kpiIncomeSub').textContent = `${d.periodIncomeCount} credit${d.periodIncomeCount === 1 ? '' : 's'} in range`;
//   document.getElementById('kpiSpend').textContent = fmtINR(d.periodSpend);
//   document.getElementById('kpiSpendSub').textContent = `${d.periodSpendCount} debit${d.periodSpendCount === 1 ? '' : 's'} in range`;

//   const net = d.periodIncome - d.periodSpend;
//   const netEl = document.getElementById('kpiNet');
//   netEl.textContent = `${net > 0 ? '+' : ''}${fmtINR(net)}`;
//   netEl.className = 'kpi-card__value ' + (net > 0 ? 'text-income' : net < 0 ? 'text-expense' : '');
//   document.getElementById('kpiNetSub').textContent = net >= 0 ? 'Surplus saved' : 'Outflow exceeded income';

//   const rate = d.periodIncome > 0 ? Math.round((net / d.periodIncome) * 100) : 0;
//   document.getElementById('kpiSavingsRate').textContent = `${rate}%`;
//   document.getElementById('kpiSavingsSub').textContent = d.periodIncome > 0
//     ? `Retained of ${fmtINR(d.periodIncome, true)}`
//     : 'Log income to calculate';

//   const b = document.getElementById('kpiSavingsBadge');
//   if (d.periodIncome === 0 && d.periodSpend === 0) {
//     b.textContent = 'No Activity';
//     b.className = 'pill pill--neutral';
//   } else if (rate >= 25) {
//     b.textContent = 'Healthy';
//     b.className = 'pill pill--healthy';
//   } else if (rate >= 0) {
//     b.textContent = 'Steady';
//     b.className = 'pill pill--steady';
//   } else {
//     b.textContent = 'Deficit';
//     b.className = 'pill pill--deficit';
//   }
// }

// /* ============================================================================
//    8. SPLINE MATH & ROW 1 CHARTS
//    ============================================================================ */
// function computeMonotoneSpline(pts) {
//   const n = pts.length;
//   if (n === 0) return { path: '', tangents: [] };
//   if (n === 1) return { path: `M ${pts[0].x} ${pts[0].y}`, tangents: [0] };
//   if (n === 2) {
//     const dx = pts[1].x - pts[0].x;
//     const sl = dx ? (pts[1].y - pts[0].y) / dx : 0;
//     return {
//       path: `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`,
//       tangents: [sl, sl],
//     };
//   }
//   const dx = [], dy = [], slope = [], m = new Array(n);
//   for (let i = 0; i < n - 1; i++) {
//     dx[i] = pts[i + 1].x - pts[i].x;
//     dy[i] = pts[i + 1].y - pts[i].y;
//     slope[i] = dx[i] ? dy[i] / dx[i] : 0;
//   }
//   m[0] = slope[0];
//   m[n - 1] = slope[n - 2];
//   for (let i = 1; i < n - 1; i++) {
//     m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
//   }
//   for (let i = 0; i < n - 1; i++) {
//     if (!slope[i]) { m[i] = 0; m[i + 1] = 0; }
//     else {
//       const h = Math.hypot(m[i] / slope[i], m[i + 1] / slope[i]);
//       if (h > 3) { const t = 3 / h; m[i] *= t; m[i + 1] *= t; }
//     }
//   }
//   let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
//   for (let i = 0; i < n - 1; i++) {
//     const s = dx[i] / 3;
//     d += ` C ${(pts[i].x + s).toFixed(2)} ${(pts[i].y + m[i] * s).toFixed(2)}, ${(pts[i + 1].x - s).toFixed(2)} ${(pts[i + 1].y - m[i + 1] * s).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
//   }
//   return { path: d, tangents: m };
// }

// function evalSplineY(pts, tangents, floatIdx) {
//   const n = pts.length;
//   if (!n) return 0;
//   if (n === 1 || floatIdx <= 0) return pts[0].y;
//   if (floatIdx >= n - 1) return pts[n - 1].y;
//   const i = Math.floor(floatIdx);
//   const t = floatIdx - i;
//   const p0 = pts[i], p1 = pts[i + 1], dx = p1.x - p0.x;
//   const m0 = tangents[i] || 0, m1 = tangents[i + 1] || 0;
//   const t2 = t * t, t3 = t2 * t;
//   return (2 * t3 - 3 * t2 + 1) * p0.y + (t3 - 2 * t2 + t) * dx * m0 + (-2 * t3 + 3 * t2) * p1.y + (t3 - t2) * dx * m1;
// }

// function getFutureGhostLabels(gran) {
//   const now = new Date();
//   if (gran === 'day') return [1, 2].map(o => String(new Date(now.getFullYear(), now.getMonth(), now.getDate() + o).getDate()));
//   if (gran === 'month') return [1, 2].map(o => new Date(now.getFullYear(), now.getMonth() + o, 1).toLocaleDateString('en-IN', { month: 'short' }));
//   return [1, 2].map(o => String(now.getFullYear() + o));
// }

// function renderChartAccountLegend(data) {
//   const leg = document.getElementById('chartAccountLegend');
//   if (!leg) return;
//   if (data.scopeId !== 'all' || data.bankSeries.length <= 1) {
//     leg.innerHTML = '';
//     setInspectVisible(document.getElementById('chartInspectWrap'), false);
//     return;
//   }

//   let html = `<button type="button" data-leg-acc="all" class="chart-legend-chip ${!state.pinnedAccountLineId ? 'is-active' : ''}" style="border-color:rgba(255,153,51,0.42);color:#FFB366"><span class="chart-legend-chip__line" style="border-top-color:#FF9933"></span>Total</button>`;
//   html += data.bankSeries.map(s => {
//     const isActive = (state.pinnedAccountLineId === s.acc.id || state.hoveredAccountLineId === s.acc.id);
//     return `<button type="button" data-leg-acc="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
//   }).join('');

//   leg.innerHTML = html;
//   bindBankLogoFallbacks(leg);

//   leg.querySelectorAll('[data-leg-acc]').forEach(btn => {
//     const id = btn.dataset.legAcc;
//     btn.addEventListener('mouseenter', () => {
//       state.hoveredAccountLineId = id === 'all' ? null : id;
//       updateChartAccountHighlightUI();
//     });
//     btn.addEventListener('mouseleave', () => {
//       state.hoveredAccountLineId = null;
//       updateChartAccountHighlightUI();
//     });
//     btn.addEventListener('click', () => {
//       state.pinnedAccountLineId = (id === 'all' || state.pinnedAccountLineId === id) ? null : id;
//       updateChartAccountHighlightUI();
//     });
//   });
// }

// function updateChartAccountHighlightUI() {
//   const wrap = document.getElementById('chartInspectWrap');
//   const banner = document.getElementById('chartInspectBanner');
//   const focusId = state.hoveredAccountLineId || state.pinnedAccountLineId;
//   const meta = document.getElementById('balanceChartContainer')?._chartMeta;
//   const idx = state.lastScrubIdx >= 0 ? state.lastScrubIdx : (meta?.pts.length - 1 || 0);

//   const series = focusId && state.computed ? state.computed.bankSeries.find(s => s.acc.id === focusId) : null;

//   document.getElementById('balanceChartSvg')?.querySelectorAll('[data-line-acc]').forEach(el => {
//     const isHit = el.dataset.lineAcc === focusId;
//     el.style.opacity = !focusId ? '0.82' : isHit ? '1' : '0.18';
//     if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
//   });

//   document.getElementById('chartAccountLegend')?.querySelectorAll('[data-leg-acc]').forEach(btn => {
//     const id = btn.dataset.legAcc;
//     btn.classList.toggle('is-active', (!focusId && id === 'all') || id === focusId);
//   });

//   if (focusId && series && state.computed?.buckets[idx]) {
//     const b = state.computed.buckets[idx];
//     const bal = series.closings[idx] ?? 0;
//     const net = series.nets[idx] ?? 0;
//     banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(bal)}</strong> <span class="text-muted">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
//     bindBankLogoFallbacks(banner);
//     setInspectVisible(wrap, true);
//   } else {
//     setInspectVisible(wrap, false);
//   }
// }

// function renderBalanceTrendChart(data) {
//   const container = document.getElementById('balanceChartContainer');
//   const svg = document.getElementById('balanceChartSvg');
//   if (!container || !svg) return;
//   const buckets = data.buckets;

//   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }

//   const W = Math.max(300, Math.round(container.clientWidth || 560));
//   const H = Math.max(210, Math.round(container.clientHeight || 232));
//   const pad = { top: 22, bottom: 50 };
//   const plotH = H - pad.top - pad.bottom;
//   const centerX = W / 2;
//   const spacing = Math.max(72, Math.min(108, W / 4.2));
//   const axisY = H - 17;
//   const capW = W < 400 ? 38 : 44;

//   svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

//   const totalVals = buckets.map(b => b.closingBalance);
//   const avgVal = totalVals.reduce((s, v) => s + v, 0) / (totalVals.length || 1);
//   const showOverlay = data.scopeId === 'all' && data.bankSeries.length > 1;
//   const allVals = showOverlay ? [...totalVals, ...data.bankSeries.flatMap(s => s.closings), avgVal] : [...totalVals, avgVal];

//   let minV = Math.min(...allVals);
//   let maxV = Math.max(...allVals);
//   if (minV === maxV) {
//     const sp = Math.max(1000, Math.abs(minV) * 0.2);
//     minV -= sp; maxV += sp;
//   } else {
//     const sp = maxV - minV;
//     minV -= sp * 0.22; maxV += sp * 0.18;
//   }

//   const yFor = v => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
//   const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal)));
//   const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
//   const avgPillW = Math.max(78, avgText.length * 7.2 + 20);

//   const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(b.closingBalance), bucket: b }));
//   const spline = computeMonotoneSpline(pts);

//   const overlaySplines = showOverlay ? data.bankSeries.map(s => {
//     const sPts = s.closings.map((v, i) => ({ x: i * spacing, y: yFor(v) }));
//     return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) };
//   }) : [];

//   const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx >= 0 && state.pinnedScrubIdx < pts.length)
//     ? state.pinnedScrubIdx
//     : pts.length - 1;
//   const translateX = centerX - pts[activeIdx].x;
//   const pText = pts[activeIdx].bucket.shortLabel;
//   const pW = Math.max(56, pText.length * 8 + 24);

//   const singleAccent = data.scopeId !== 'all' ? getAccountColor(state.accounts.find(a => a.id === data.scopeId)) : '#FF9933';

//   const overlayPathsHtml = overlaySplines.map(s =>
//     `<g data-line-group="${escapeHtml(s.acc.id)}">
//       <path data-line-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2.0" stroke-linecap="round" opacity="0.82" />
//       <path data-hit-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer" />
//     </g>`
//   ).join('');

//   const overlayDotsHtml = overlaySplines.map(s =>
//     `<circle data-overlay-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#0E131B" stroke-width="2" />`
//   ).join('');

//   const xLabels = pts.map((p, i) =>
//     `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12.5" font-weight="500" style="cursor:pointer">${escapeHtml(p.bucket.shortLabel)}</text>`
//   ).join('');

//   const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
//     `<text data-future-lbl="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`
//   ).join('');

//   svg.innerHTML = `
//     <defs>
//       <linearGradient id="balSpotlightVignette" x1="0" y1="0" x2="1" y2="0">
//         <stop offset="0%" stop-color="#0E131B" stop-opacity="1"/>
//         <stop offset="18%" stop-color="#0E131B" stop-opacity="0.52"/>
//         <stop offset="40%" stop-color="#0E131B" stop-opacity="0"/>
//         <stop offset="60%" stop-color="#0E131B" stop-opacity="0"/>
//         <stop offset="82%" stop-color="#0E131B" stop-opacity="0.52"/>
//         <stop offset="100%" stop-color="#0E131B" stop-opacity="1"/>
//       </linearGradient>
//       <filter id="saffronDotGlow" x="-40%" y="-40%" width="180%" height="180%">
//         <feGaussianBlur stdDeviation="3" result="blur"/>
//         <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
//       </filter>
//     </defs>

//     <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" stroke-dasharray="4 6"/>
//     <rect x="${centerX - capW / 2}" y="${pad.top - 6}" width="${capW}" height="${plotH + 10}" rx="${capW / 2}" fill="rgba(148,163,184,0.13)"/>

//     <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
//       ${overlayPathsHtml}
//       <path d="${spline.path}" fill="none" stroke="${singleAccent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
//     </g>

//     <rect x="0" y="0" width="${W}" height="${H - 36}" fill="url(#balSpotlightVignette)" pointer-events="none"/>

//     <g id="chartLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
//       ${xLabels}
//       ${futureLabels}
//     </g>

//     <g>
//       <rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0" stroke="#0E131B" stroke-width="2"/>
//       <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
//     </g>

//     ${overlayDotsHtml}
//     <circle id="scrubDotGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="13" fill="${singleAccent}38"/>
//     <circle id="scrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="7" fill="${singleAccent}" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)"/>

//     <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})">
//       <rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
//       <text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text>
//     </g>
//   `;

//   svg.querySelectorAll('[data-hit-acc]').forEach(hit => {
//     const id = hit.dataset.hitAcc;
//     hit.addEventListener('pointerenter', () => { state.hoveredAccountLineId = id; updateChartAccountHighlightUI(); });
//     hit.addEventListener('pointerleave', () => { state.hoveredAccountLineId = null; updateChartAccountHighlightUI(); });
//     hit.addEventListener('click', (e) => {
//       e.stopPropagation();
//       state.pinnedAccountLineId = state.pinnedAccountLineId === id ? null : id;
//       updateChartAccountHighlightUI();
//     });
//   });

//   container._chartMeta = {
//     pts, tangents: spline.tangents, overlaySplines,
//     W, H, centerX, spacing, axisY,
//     currentTx: translateX,
//     minTx: centerX - pts[pts.length - 1].x,
//     maxTx: centerX,
//   };

//   renderChartAccountLegend(data);
//   applyChartSlideFrame(translateX, true, false);
//   updateChartAccountHighlightUI();
// }

// function applyChartSlideFrame(tx, forceReadout = false, animateDial = true) {
//   const c = document.getElementById('balanceChartContainer');
//   const m = c?._chartMeta;
//   if (!m || !m.pts.length) return;
//   m.currentTx = tx;

//   const tStr = `translate(${tx.toFixed(2)}, 0)`;
//   document.getElementById('chartSlideGroup')?.setAttribute('transform', tStr);
//   document.getElementById('chartLabelSlideGroup')?.setAttribute('transform', tStr);

//   const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing));
//   const idx = Math.round(clampedFloat);
//   const p = m.pts[idx];

//   const splineY = evalSplineY(m.pts, m.tangents, clampedFloat);
//   document.getElementById('scrubDot')?.setAttribute('cy', splineY.toFixed(2));
//   document.getElementById('scrubDotGlow')?.setAttribute('cy', splineY.toFixed(2));

//   m.overlaySplines?.forEach(s => {
//     const sy = evalSplineY(s.pts, s.spline.tangents, clampedFloat);
//     const dot = document.querySelector(`[data-overlay-dot="${s.acc.id}"]`);
//     if (dot) dot.setAttribute('cy', sy.toFixed(2));
//   });

//   const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24);
//   const fadeInner = pillW / 2 + 4;
//   document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx], text[data-future-lbl]').forEach(el => {
//     const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
//     let op = 1;
//     if (dist <= fadeInner) op = 0;
//     else {
//       const steps = dist / m.spacing;
//       op = steps <= 1.2 ? 0.56 : steps <= 2.2 ? 0.36 : 0.24;
//     }
//     el.style.opacity = op.toFixed(2);
//   });

//   if (state.lastScrubIdx !== idx || forceReadout) {
//     state.lastScrubIdx = idx;
//     const lb = p.bucket.shortLabel;
//     const w = Math.max(56, lb.length * 8 + 24);
//     document.getElementById('activeAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
//     document.getElementById('activeAxisPillRect')?.setAttribute('width', w.toFixed(1));
//     const at = document.getElementById('activeAxisPillText');
//     if (at) at.textContent = lb;

//     const isLast = idx === m.pts.length - 1;
//     const dv = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
//     setHeroDialValue(fmtINR(dv), animateDial);
//     document.getElementById('scrubLabel').textContent =
//       `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;

//     updateChartAccountHighlightUI();
//   }
// }

// function animateChartToIndex(targetIdx, duration = 260) {
//   const c = document.getElementById('balanceChartContainer');
//   const m = c?._chartMeta;
//   if (!m?.pts.length) return;
//   const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
//   state.pinnedScrubIdx = clampedIdx;
//   const startTx = m.currentTx;
//   const endTx = m.centerX - m.pts[clampedIdx].x;
//   if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
//   const startTime = performance.now();
//   const step = (now) => {
//     const t = Math.min(1, (now - startTime) / duration);
//     const eased = 1 - Math.pow(1 - t, 3);
//     applyChartSlideFrame(startTx + (endTx - startTx) * eased, t === 1, true);
//     if (t < 1) state.snapAnimId = requestAnimationFrame(step);
//     else state.snapAnimId = null;
//   };
//   state.snapAnimId = requestAnimationFrame(step);
// }

// function topRoundedBarPath(x, y, w, h, r = 4) {
//   const rr = Math.min(r, w / 2, h);
//   if (h <= 0.5) return '';
//   return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
// }

// function renderInOutBarChart(data) {
//   const container = document.getElementById('inOutChartContainer');
//   const svg = document.getElementById('inOutChartSvg');
//   if (!container || !svg) return;
//   const buckets = data.buckets;

//   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }

//   const W = Math.max(280, Math.round(container.clientWidth || 420));
//   const H = Math.max(226, Math.round(container.clientHeight || 248));
//   const pad = { top: 20, right: 12, bottom: 48, left: 48 };
//   const plotW = W - pad.left - pad.right;
//   const plotH = H - pad.top - pad.bottom;
//   const baseY = pad.top + plotH;
//   const centerX = pad.left + plotW / 2;
//   const spacing = Math.max(66, Math.min(92, plotW / 3.6));
//   const barW = W < 360 ? 13 : 16;
//   const barGap = 4;
//   const axisY = H - 17;

//   svg.setAttribute('viewBox', `0 0 ${W}${H}`);

//   const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
//   const activeIdx = (state.pinnedInOutIdx !== null && state.pinnedInOutIdx >= 0 && state.pinnedInOutIdx < buckets.length)
//     ? state.pinnedInOutIdx
//     : buckets.length - 1;
//   const translateX = centerX - activeIdx * spacing;

//   let gridHtml = '';
//   for (let g = 0; g <= 3; g++) {
//     const r = g / 3;
//     const y = pad.top + r * plotH;
//     const isBase = g === 3;
//     gridHtml += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${isBase ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.1)'}" ${isBase ? '' : 'stroke-dasharray="3 4"'} />
//       <text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="10.5">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`;
//   }

//   const groupsHtml = buckets.map((b, i) => {
//     const cx = i * spacing;
//     const ih = b.income > 0 ? Math.max(4, (b.income / maxVal) * plotH) : 2.5;
//     const oh = b.spend > 0 ? Math.max(4, (b.spend / maxVal) * plotH) : 2.5;
//     const inOp = b.income > 0 ? 1 : 0.25;
//     const outOp = b.spend > 0 ? 1 : 0.25;
//     return `
//       <g data-io-grp="${i}">
//         <path d="${topRoundedBarPath(cx - barW - barGap / 2, baseY - ih, barW, ih, 4)}" fill="#10B981" opacity="${inOp}" />
//         <path d="${topRoundedBarPath(cx + barGap / 2, baseY - oh, barW, oh, 4)}" fill="#F43F5E" opacity="${outOp}" />
//         <text data-io-lbl="${i}" x="${cx}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(b.shortLabel)}</text>
//       </g>
//     `;
//   }).join('');

//   const futureHtml = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
//     `<text data-io-future="1" x="${(buckets.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`
//   ).join('');

//   const pText = buckets[activeIdx].shortLabel;
//   const pW = Math.max(54, pText.length * 8 + 22);

//   svg.innerHTML = `
//     <defs>
//       <clipPath id="ioPlotClip">
//         <rect x="${pad.left}" y="0" width="${plotW + pad.right}" height="${H}" />
//       </clipPath>
//     </defs>
//     ${gridHtml}
//     <g clip-path="url(#ioPlotClip)">
//       <g id="ioSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
//         ${groupsHtml}${futureHtml}
//       </g>
//     </g>
//     <g id="ioAxisPillGroup" transform="translate(${centerX},${axisY})">
//       <rect id="ioAxisPillRect" x="${-pW / 2}" y="-13" width="${pW}" height="26" rx="13" fill="#FF9933"/>
//       <text id="ioAxisPillText" x="0" y="4.2" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
//     </g>
//   `;

//   container._ioMeta = {
//     buckets, W, H, centerX, spacing, axisY,
//     currentTx: translateX,
//     minTx: centerX - (buckets.length - 1) * spacing,
//     maxTx: centerX,
//   };
//   applyInOutSlideFrame(translateX, true);
// }

// function applyInOutSlideFrame(tx, forceReadout = false) {
//   const c = document.getElementById('inOutChartContainer');
//   const m = c?._ioMeta;
//   if (!m?.buckets.length) return;
//   m.currentTx = tx;

//   document.getElementById('ioSlideGroup')?.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);

//   const floatIdx = (m.centerX - tx) / m.spacing;
//   const idx = Math.max(0, Math.min(m.buckets.length - 1, Math.round(floatIdx)));
//   const b = m.buckets[idx];

//   const svg = document.getElementById('inOutChartSvg');
//   svg?.querySelectorAll('[data-io-grp]').forEach(g => {
//     const gi = Number(g.dataset.ioGrp);
//     const dist = Math.abs(gi - floatIdx);
//     const op = Math.max(0.32, 1 - dist * 0.42);
//     g.style.opacity = op.toFixed(2);
//   });

//   const pillW = Math.max(54, b.shortLabel.length * 8 + 22);
//   const fadeInner = pillW / 2 + 4;
//   svg?.querySelectorAll('text[data-io-lbl], text[data-io-future]').forEach(el => {
//     const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
//     if (dist <= fadeInner) {
//       el.style.opacity = '0';
//     } else if (el.dataset.ioFuture) {
//       el.style.opacity = Math.max(0.28, 0.56 - (dist / m.spacing) * 0.14).toFixed(2);
//     } else {
//       el.style.opacity = '1';
//     }
//   });

//   if (state.lastInOutScrubIdx !== idx || forceReadout) {
//     state.lastInOutScrubIdx = idx;
//     const w = Math.max(54, b.shortLabel.length * 8 + 22);
//     document.getElementById('ioAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
//     document.getElementById('ioAxisPillRect')?.setAttribute('width', w.toFixed(1));
//     const at = document.getElementById('ioAxisPillText');
//     if (at) at.textContent = b.shortLabel;

//     const net = b.income - b.spend;
//     const ro = document.getElementById('inOutHoverReadout');
//     if (ro) {
//       ro.innerHTML = `<strong style="color:#F8FAFC">${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span> <span class="${net >= 0 ? 'text-income' : 'text-expense'}">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
//     }
//   }
// }

// function animateInOutToIndex(targetIdx, duration = 240) {
//   const c = document.getElementById('inOutChartContainer');
//   const m = c?._ioMeta;
//   if (!m?.buckets.length) return;
//   const clampedIdx = Math.max(0, Math.min(m.buckets.length - 1, targetIdx));
//   state.pinnedInOutIdx = clampedIdx;
//   const startTx = m.currentTx;
//   const endTx = m.centerX - clampedIdx * m.spacing;
//   if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
//   const startTime = performance.now();
//   const step = (now) => {
//     const t = Math.min(1, (now - startTime) / duration);
//     const eased = 1 - Math.pow(1 - t, 3);
//     applyInOutSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
//     if (t < 1) state.inOutSnapAnimId = requestAnimationFrame(step);
//     else state.inOutSnapAnimId = null;
//   };
//   state.inOutSnapAnimId = requestAnimationFrame(step);
// }

// /* ============================================================================
//    9. DEDICATED CREDIT CARDS CHART (T-003 Per-Card Scrub Dots)
//    ============================================================================ */
// function renderCardChartLegend(data) {
//   const leg = document.getElementById('cardChartLegend');
//   if (!leg) return;
//   if (data.cardSeries.length === 0) {
//     leg.innerHTML = '';
//     setInspectVisible(document.getElementById('cardChartInspectWrap'), false);
//     return;
//   }

//   let html = `<button type="button" data-leg-card="all" class="chart-legend-chip ${state.selectedCardId === 'all' && !state.pinnedCardLineId ? 'is-active' : ''}" style="border-color:rgba(251,113,133,0.42);color:#FDA4AF"><span class="chart-legend-chip__line" style="border-top-color:#FB7185"></span>Total Due</button>`;
//   html += data.cardSeries.map(s => {
//     const isActive = (state.selectedCardId === s.acc.id || state.pinnedCardLineId === s.acc.id || state.hoveredCardLineId === s.acc.id);
//     return `<button type="button" data-leg-card="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
//   }).join('');

//   leg.innerHTML = html;
//   bindBankLogoFallbacks(leg);

//   leg.querySelectorAll('[data-leg-card]').forEach(btn => {
//     const id = btn.dataset.legCard;
//     btn.addEventListener('mouseenter', () => {
//       if (state.selectedCardId !== 'all') return;
//       state.hoveredCardLineId = id === 'all' ? null : id;
//       updateCardChartHighlightUI();
//     });
//     btn.addEventListener('mouseleave', () => {
//       state.hoveredCardLineId = null;
//       updateCardChartHighlightUI();
//     });
//     btn.addEventListener('click', () => {
//       state.selectedCardId = (id === 'all' || state.selectedCardId === id) ? 'all' : id;
//       state.hoveredCardLineId = null;
//       state.pinnedCardLineId = null;
//       state.lastCardScrubIdx = -1;
//       state.pinnedCardScrubIdx = null;
//       renderAll();
//     });
//   });
// }

// function updateCardChartHighlightUI() {
//   const wrap = document.getElementById('cardChartInspectWrap');
//   const banner = document.getElementById('cardChartInspectBanner');
//   if (state.selectedCardId !== 'all') {
//     setInspectVisible(wrap, false);
//     return;
//   }
//   const focusId = state.hoveredCardLineId || state.pinnedCardLineId;
//   const meta = document.getElementById('cardChartContainer')?._cardMeta;
//   const idx = state.lastCardScrubIdx >= 0 ? state.lastCardScrubIdx : (meta?.pts.length - 1 || 0);
//   const series = focusId && state.computed ? state.computed.cardSeries.find(s => s.acc.id === focusId) : null;

//   document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-line]').forEach(el => {
//     const isHit = el.dataset.cardLine === focusId;
//     el.style.opacity = !focusId ? '0.78' : isHit ? '1' : '0.18';
//     if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
//   });

//   document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-dot]').forEach(dot => {
//     const isHit = dot.dataset.cardDot === focusId;
//     dot.style.opacity = !focusId ? '1' : isHit ? '1' : '0.22';
//   });

//   if (focusId && series && state.computed?.buckets[idx]) {
//     const b = state.computed.buckets[idx];
//     const due = series.dues[idx] ?? 0;
//     banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(due)} Due</strong>`;
//     bindBankLogoFallbacks(banner);
//     setInspectVisible(wrap, true);
//   } else {
//     setInspectVisible(wrap, false);
//   }
// }

// function renderCreditCardsChart(data) {
//   const emptyBox = document.getElementById('cardChartEmptyState');
//   const liveWrap = document.getElementById('cardChartLiveWrap');
//   const scaleToggle = document.getElementById('cardScaleToggle');
//   const controls = document.getElementById('cardChartControls');
//   const payBtn = document.getElementById('cardChartPayBillBtn');
//   const cards = data.cardSeries;

//   if (cards.length === 0) {
//     setVisible(emptyBox, true);
//     setVisible(liveWrap, false);
//     setVisible(scaleToggle, false);
//     setVisible(controls, false);
//     document.getElementById('cardChartTopMeta').textContent = 'Separate from bank cash';
//     return;
//   }

//   setVisible(emptyBox, false);
//   setVisible(liveWrap, true);
//   setVisible(controls, true);

//   const isSingle = state.selectedCardId !== 'all';
//   const activeSeries = isSingle ? cards.find(s => s.acc.id === state.selectedCardId) : null;
//   setVisible(scaleToggle, Boolean(isSingle && activeSeries && activeSeries.stats.limit > 0));
//   setVisible(payBtn, Boolean(isSingle && activeSeries && activeSeries.stats.used > 0));
//   if (payBtn && activeSeries) {
//     payBtn.textContent = `Pay ${activeSeries.acc.name.slice(0, 12)}`;
//   }

//   const totalLimit = activeSeries ? activeSeries.stats.limit : cards.reduce((s, c) => s + c.stats.limit, 0);
//   const latestDue = activeSeries ? activeSeries.stats.used : cards.reduce((s, c) => s + c.stats.used, 0);
//   const pct = totalLimit > 0 ? Math.round((latestDue / totalLimit) * 100) : 0;
//   const overBy = totalLimit > 0 && latestDue > totalLimit ? latestDue - totalLimit : 0;
//   const avail = Math.max(0, totalLimit - latestDue);

//   document.getElementById('cardChartTopMeta').textContent = `${fmtINR(totalLimit, true)} limit • ${pct}% used`;
//   document.getElementById('cardChartSubText').textContent = isSingle
//     ? 'Single-card spending trend & CIBIL limit lines'
//     : 'Tap a card chip to inspect limit thresholds';

//   const fillEl = document.getElementById('cardChartUtilFill');
//   fillEl.style.width = `${Math.min(100, pct)}%`;
//   fillEl.className = `card-util-bar__fill ${pct > 70 ? 'budget-bar__fill--over' : pct > 30 ? 'cc-util-fill--warn' : 'budget-bar__fill--ok'}`;
//   document.getElementById('cardChartUtilMeta').textContent = pct > 70
//     ? `${pct}% utilization (High CIBIL impact)`
//     : pct > 30 ? `${pct}% utilization (Watchful >30%)`
//     : `${pct}% utilization (CIBIL healthy ≤30%)`;
//   const availEl = document.getElementById('cardChartUtilAvail');
//   availEl.textContent = overBy > 0 ? `Over by ${fmtINR(overBy)}` : `${fmtINR(avail)} avail`;
//   availEl.className = overBy > 0 ? 'text-expense tabular-nums' : 'tabular-nums';

//   const container = document.getElementById('cardChartContainer');
//   const svg = document.getElementById('cardChartSvg');
//   if (!container || !svg) return;
//   if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

//   const W = Math.max(300, Math.round(container.clientWidth || 560));
//   const H = Math.max(180, Math.round(container.clientHeight || 204));
//   const pad = { top: 20, bottom: 42 };
//   const plotH = H - pad.top - pad.bottom;
//   const centerX = W / 2;
//   const spacing = Math.max(72, Math.min(108, W / 4.2));
//   const axisY = H - 15;
//   const capW = W < 400 ? 36 : 42;
//   svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

//   const buckets = data.buckets;
//   const dueTotals = buckets.map((_, i) => isSingle && activeSeries ? activeSeries.dues[i] : cards.reduce((s, c) => s + c.dues[i], 0));
//   const avgVal = dueTotals.reduce((s, v) => s + v, 0) / (dueTotals.length || 1);

//   let minV = 0;
//   let maxV = Math.max(1000, ...dueTotals);
//   if (isSingle && activeSeries && activeSeries.stats.limit > 0 && state.cardChartScale === 'limit') {
//     maxV = Math.max(activeSeries.stats.limit * 1.12, ...dueTotals) * 1.04;
//   } else {
//     maxV = Math.max(1000, maxV * 1.24);
//   }

//   const yFor = v => pad.top + plotH - ((v - minV) / Math.max(1, maxV - minV)) * plotH;
//   const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(dueTotals[i]), bucket: b, due: dueTotals[i] }));
//   const spline = computeMonotoneSpline(pts);

//   const activeIdx = (state.pinnedCardScrubIdx !== null && state.pinnedCardScrubIdx >= 0 && state.pinnedCardScrubIdx < pts.length)
//     ? state.pinnedCardScrubIdx : pts.length - 1;
//   const translateX = centerX - pts[activeIdx].x;
//   const curveColor = isSingle && activeSeries ? activeSeries.color : '#FB7185';

//   let thresholdsHtml = '';
//   if (isSingle && activeSeries && activeSeries.stats.limit > 0) {
//     const lim = activeSeries.stats.limit;
//     const lines = [
//       { v: lim * 0.3, color: '#10B981', dash: '4 4', op: 0.72, lbl: `30% ${fmtAvgBadgeINR(lim * 0.3)}` },
//       { v: lim * 0.7, color: '#EAB308', dash: '4 4', op: 0.78, lbl: `70% ${fmtAvgBadgeINR(lim * 0.7)}` },
//       { v: lim,       color: '#F43F5E', dash: '',    op: 0.9,  lbl: `MAX ${fmtAvgBadgeINR(lim)}` },
//     ];
//     thresholdsHtml = lines.filter(l => l.v <= maxV).map(l => {
//       const ly = yFor(l.v);
//       const pw = Math.max(66, l.lbl.length * 6.4 + 14);
//       return `<line x1="6" y1="${ly.toFixed(1)}" x2="${W - 6}" y2="${ly.toFixed(1)}" stroke="${l.color}" stroke-width="${l.dash ? 1.25 : 1.6}" ${l.dash ? `stroke-dasharray="${l.dash}"` : ''} opacity="${l.op}" />
//         <rect x="6" y="${(ly - 9.5).toFixed(1)}" width="${pw}" height="19" rx="9.5" fill="#111620" stroke="${l.color}" stroke-width="1" opacity="0


/* ============================================================================
   LedgerCloud — Complete Firebase Auth/Firestore Application Module
   - Single clean copy (zero duplicate functions, zero DOM ID mismatches)
   - Bank Details Vault (/accounts/{id}/secrets/details): bank accounts only
     (hidden & never created on Credit Cards)
   - Credit cards store only last 4 digits (cardLast4) + creditLimit
   - Password re-auth required to edit existing card Max Limit (5-min auth_time)
   - All Accounts chip, hero balance dial & multi-line chart show BANKS & CASH
     only — Credit Cards live in their own dedicated chart right after
     Income vs Outflow, paired beside the 6-Month Cashflow 2x2 KPI panel
   - Card spend curves are SOLID lines (dashes reserved strictly for 30%/70%
     CIBIL threshold lines) + per-card [data-card-dot] scrub tracking
   - Overdraft transfers allowed with 1211 alert + #1 rank after All Accounts
   - Zero-shift reserved-height hover inspection pills
   - Local bank logos (./assets/banks/*.svg) with CSP-safe inline fallbacks
   - Rolling hero dial, shared 60fps spotlight swipe scrubbers, sticky
     Today/Yesterday ledger headers, and Donut tail grouping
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
  deleteField,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

/* ============================================================================
   1. FIREBASE CONFIG, BANK LOGOS, COLORS & 22-HUE CATEGORY PALETTE
   ============================================================================ */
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

const ACCOUNT_COLORS = [
  '#3B82F6', '#0EA5E9', '#10B981', '#14B8A6',
  '#8B5CF6', '#EC4899', '#F97316', '#EF4444',
  '#EAB308', '#94A3B8',
];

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
   2. HELPERS (Visibility, Dates, INR, Bank Badges, Clipboard, Toasts, Dial)
   ============================================================================ */
function setVisible(el, visible) {
  if (!el) return;
  el.classList.toggle('is-hidden', !visible);
  if (visible) el.removeAttribute('hidden');
  else el.setAttribute('hidden', '');
}

function setInspectVisible(wrapEl, show) {
  if (!wrapEl) return;
  wrapEl.classList.toggle('is-visible', Boolean(show));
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

function formatDateGroupHeader(ymd) {
  const today = todayLocalYMD();
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  if (ymd === today) return 'Today';
  if (ymd === toLocalYMD(yestDate)) return 'Yesterday';
  return parseLocalYMD(ymd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' });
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

function isCreditCard(acc) {
  return Boolean(acc && acc.type === 'Credit Card');
}

function getAccountColor(acc) {
  if (acc?.color && /^#[0-9A-Fa-f]{6}$/.test(acc.color)) return acc.color;
  const logo = BANK_LOGO_MAP[acc?.bankLogo];
  if (logo?.defaultColor) return logo.defaultColor;
  return isCreditCard(acc) ? '#8B5CF6' : '#3B82F6';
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

function hasAnySecretsFlag(acc) {
  return Boolean(acc && !isCreditCard(acc) && (acc.hasSecrets || acc.accountNumber || acc.ifscCode || acc.branch));
}

function buildBankBadgeHtml(acc, sizeClass = '') {
  const color = getAccountColor(acc);
  const logoId = acc?.bankLogo && BANK_LOGO_MAP[acc.bankLogo]
    ? acc.bankLogo
    : (isCreditCard(acc) ? 'card' : acc?.type === 'Cash' ? 'cash' : 'none');
  const logo = BANK_LOGO_MAP[logoId] || BANK_LOGO_MAP.none;
  const cls = sizeClass ? `bank-badge ${sizeClass}` : 'bank-badge';
  const style = `background:${color}22;color:${color};border-color:${color}44;`;

  if (logo.src) {
    return `<span class="${cls}" style="${style}"><img src="${escapeHtml(logo.src)}" alt="${escapeHtml(logo.label)}" class="bank-badge__img" /><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(logo.short)}</span></span>`;
  }
  return `<span class="${cls}" style="${style}"><span class="bank-badge__fallback">${escapeHtml(logo.short)}</span></span>`;
}

function bindBankLogoFallbacks(root = document) {
  root.querySelectorAll('.bank-badge__img').forEach(img => {
    if (img.dataset.fbBound) return;
    img.dataset.fbBound = '1';
    img.addEventListener('error', () => {
      img.classList.add('is-hidden');
      img.setAttribute('hidden', '');
      const fb = img.nextElementSibling;
      if (fb) {
        fb.classList.remove('is-hidden');
        fb.removeAttribute('hidden');
      }
    });
  });
}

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
  }, 4200);
}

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

/* ============================================================================
   3. APPLICATION STATE
   ============================================================================ */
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
  selectedCardId: 'all',
  cardChartScale: 'limit',
  granularity: 'month',
  selectedCategoryFilter: null,
  ledgerTypeFilter: 'all',
  ledgerSearch: '',

  hoveredAccountLineId: null,
  pinnedAccountLineId: null,
  hoveredCardLineId: null,
  pinnedCardLineId: null,
  overdraftAlertAccountIds: {},

  txModalType: 'expense',
  txModalCategory: 'dining',
  accBalanceMode: 'opening',
  accFormLogo: 'none',
  accFormColor: '#3B82F6',
  accLogoManualOverride: false,
  accColorManualOverride: false,

  pendingDeleteAccId: null,
  pendingDeleteTxId: null,
  unlockedEditAccId: null,
  unlockedCardLimitAccId: null,
  viewingBankAccId: null,
  pendingPasswordCallback: null,
  stagedSmsEntries: [],

  computed: null,
  lastScrubIdx: -1,
  pinnedScrubIdx: null,
  snapAnimId: null,

  lastInOutScrubIdx: -1,
  pinnedInOutIdx: null,
  inOutSnapAnimId: null,

  lastCardScrubIdx: -1,
  pinnedCardScrubIdx: null,
  cardSnapAnimId: null,

  modalStack: [],
};

/* ============================================================================
   4. FIREBASE INITIALIZATION & AUTH (LOCKED — UNTOUCHED)
   ============================================================================ */
function isClientReauthFresh() {
  return state.lastReauthMs > 0 && (Date.now() - state.lastReauthMs) < REAUTH_FRESH_WINDOW_MS;
}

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
      const badge = document.getElementById('userLedgerIdBadge');
      if (badge) badge.textContent = state.ledgerId;
      setVisible(document.getElementById('authGate'), false);
      setVisible(document.getElementById('appShell'), true);
      setSyncStatus('connecting', 'Syncing…');
      subscribeFirestore();
    });
  } catch (err) {
    console.error('Firebase init error:', err);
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
  if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

  state.user = null;
  state.ledgerId = '';
  state.lastReauthMs = 0;
  state.accountsLoaded = false;
  state.accounts = [];
  state.transactions = [];
  state.budgets = {};
  state.computed = null;
  state.selectedAccountId = 'all';
  state.selectedCardId = 'all';
  state.selectedCategoryFilter = null;
  state.hoveredAccountLineId = null;
  state.pinnedAccountLineId = null;
  state.hoveredCardLineId = null;
  state.pinnedCardLineId = null;
  state.overdraftAlertAccountIds = {};
  state.stagedSmsEntries = [];
  state.unlockedEditAccId = null;
  state.unlockedCardLimitAccId = null;
  state.viewingBankAccId = null;
  state.pendingPasswordCallback = null;
  state.lastScrubIdx = -1;
  state.pinnedScrubIdx = null;
  state.lastInOutScrubIdx = -1;
  state.pinnedInOutIdx = null;
  state.lastCardScrubIdx = -1;
  state.pinnedCardScrubIdx = null;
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

      if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId && !isCreditCard(a))) {
        state.selectedAccountId = 'all';
      }
      if (state.selectedCardId !== 'all' && !state.accounts.some(a => a.id === state.selectedCardId && isCreditCard(a))) {
        state.selectedCardId = 'all';
      }
      setSyncStatus('cloud', 'Synced');
      renderAll();
    }, (err) => {
      console.error('Accounts sync error:', err);
      setSyncStatus('error', 'Sync Blocked');
      showToast('Firestore access denied. Check your firestore.rules.', 'error');
    }),

    onSnapshot(collection(state.db, 'artifacts', appId, 'users', uid, 'transactions'), (snap) => {
      state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      renderAll();
    }, (err) => {
      console.error('Transactions sync error:', err);
      showToast('Transactions sync error.', 'error');
    }),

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

/* ============================================================================
   5. FIRESTORE CRUD & ON-DEMAND /secrets/details VAULT
   ============================================================================ */
function getBankAccounts() {
  return state.accounts.filter(a => !isCreditCard(a));
}

function getCreditCardAccounts() {
  return state.accounts.filter(a => isCreditCard(a));
}

function getDefaultAccountId() {
  const bank = getBankAccounts()[0];
  return bank?.id || state.accounts[0]?.id || 'default_main';
}

function getInheritedAccountId() {
  if (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId)) {
    return state.selectedAccountId;
  }
  return getDefaultAccountId();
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

async function fetchAccountSecretsOnDemand(accId) {
  const ref = doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', accId, 'secrets', 'details');
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const d = snap.data() || {};
    return {
      accountNumber: d.accountNumber || '',
      ifscCode: d.ifscCode || '',
      branch: d.branch || '',
      fromSubcollection: true,
    };
  }
  const acc = state.accounts.find(a => a.id === accId);
  if (acc && (acc.accountNumber || acc.ifscCode || acc.branch)) {
    return {
      accountNumber: acc.accountNumber || '',
      ifscCode: acc.ifscCode || '',
      branch: acc.branch || '',
      fromSubcollection: false,
      needsLegacyMigration: true,
    };
  }
  return { accountNumber: '', ifscCode: '', branch: '', fromSubcollection: true };
}

async function saveAccount(acc, secretInput = null) {
  if (!state.user || !state.db) return;
  const uid = state.user.uid;
  const accRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id);
  const existing = state.accounts.find(a => a.id === acc.id);

  const payload = {
    name: acc.name,
    type: acc.type,
    openingBalance: Number(acc.openingBalance) || 0,
    createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : Date.now(),
    color: /^#[0-9A-Fa-f]{6}$/.test(acc.color || '') ? acc.color : getAccountColor(acc),
    bankLogo: BANK_LOGO_MAP[acc.bankLogo] ? acc.bankLogo : (acc.type === 'Credit Card' ? 'card' : 'none'),
  };

  if (acc.type === 'Credit Card') {
    payload.creditLimit = Math.max(0, Number(acc.creditLimit) || 0);
    payload.cardLast4 = String(acc.cardLast4 || '').replace(/\D/g, '').slice(-4);
    payload.hasSecrets = false;
    payload.maskedAccountNumber = '';
  } else if (secretInput !== null) {
    const acNo = String(secretInput.accountNumber ?? '').trim();
    const ifsc = String(secretInput.ifscCode ?? '').trim().toUpperCase();
    const branch = String(secretInput.branch ?? '').trim();
    const hasAny = Boolean(acNo || ifsc || branch);
    const masked = acNo ? (acNo.replace(/[\s-]+/g, '').length <= 4 ? 'xxxx' : `xxx${acNo.replace(/[\s-]+/g, '').slice(-4)}`) : '';

    payload.hasSecrets = hasAny;
    payload.maskedAccountNumber = masked;

    const secretRef = doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', acc.id, 'secrets', 'details');
    if (hasAny) {
      await setDoc(secretRef, { accountNumber: acNo, ifscCode: ifsc, branch });
    } else {
      await deleteDoc(secretRef).catch(() => {});
    }
  } else if (existing) {
    payload.hasSecrets = Boolean(existing.hasSecrets);
    payload.maskedAccountNumber = existing.maskedAccountNumber || '';
  }

  await setDoc(accRef, payload);

  if (existing && (existing.accountNumber !== undefined || existing.ifscCode !== undefined || existing.branch !== undefined)) {
    await setDoc(accRef, {
      accountNumber: deleteField(),
      ifscCode: deleteField(),
      branch: deleteField(),
    }, { merge: true }).catch(() => {});
  }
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
        ops.push(b => b.set(ref, buildTxPayload({ ...tx, accountId: nextAcc, toAccountId: nextTo })));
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

function computeCreditCardStats(acc) {
  const st = computeAccountLiveStats(acc.id);
  const limit = Math.max(0, Number(acc.creditLimit) || 0);
  const used = Math.max(0, -st.current);
  const creditBalance = st.current > 0 ? st.current : 0;
  const available = Math.max(0, limit - used);
  const overBy = limit > 0 && used > limit ? used - limit : 0;
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const barClass = pct > 70 ? 'fill-over' : pct > 30 ? 'fill-warn' : 'fill-ok';
  return { ...st, limit, used, creditBalance, available, overBy, pct, barClass };
}

function getTxDeltaForAccount(tx, accountId) {
  const amt = Math.abs(Number(tx.amount) || 0);
  const src = resolveAccountId(tx);
  if (tx.type === 'income' && src === accountId) return amt;
  if (tx.type === 'expense' && src === accountId) return -amt;
  if (tx.type === 'transfer') return (src === accountId ? -amt : 0) + (tx.toAccountId === accountId ? amt : 0);
  return 0;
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
        startYMD: ymd, endYMD: ymd,
        income: 0, spend: 0, periodNet: 0, closingBalance: 0,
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
        startYMD: toLocalYMD(s), endYMD: toLocalYMD(e),
        income: 0, spend: 0, periodNet: 0, closingBalance: 0,
      });
    }
  } else {
    for (let i = 4; i >= 0; i--) {
      const yr = now.getFullYear() - i;
      buckets.push({
        key: String(yr), label: String(yr), shortLabel: String(yr),
        startYMD: `${yr}-01-01`, endYMD: `${yr}-12-31`,
        income: 0, spend: 0, periodNet: 0, closingBalance: 0,
      });
    }
  }
  return buckets;
}

function computeAnalytics() {
  const bankScopeId = state.selectedAccountId;
  const gran = state.granularity;
  const buckets = buildTimeBuckets(gran);
  const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';

  const banks = getBankAccounts();
  const cards = getCreditCardAccounts();
  const activeBanks = bankScopeId === 'all' ? banks : banks.filter(b => b.id === bankScopeId);

  const firstStart = buckets[0].startYMD;
  const lastEnd = buckets[buckets.length - 1].endYMD;

  const bankSeries = banks.map(acc => {
    const opening = Number(acc.openingBalance) || 0;
    let prior = 0;
    const bNets = buckets.map(() => 0);
    state.transactions.forEach(tx => {
      const delta = getTxDeltaForAccount(tx, acc.id);
      if (!delta) return;
      if (tx.date < firstStart) prior += delta;
      else if (tx.date <= lastEnd) {
        const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
        if (bi >= 0) bNets[bi] += delta;
      }
    });
    let run = opening + prior;
    const closings = bNets.map(n => { run += n; return run; });
    return { acc, color: getAccountColor(acc), closings, nets: bNets };
  });

  const cardSeries = cards.map(acc => {
    const opening = Number(acc.openingBalance) || 0;
    let prior = 0;
    const bNets = buckets.map(() => 0);
    state.transactions.forEach(tx => {
      const delta = getTxDeltaForAccount(tx, acc.id);
      if (!delta) return;
      if (tx.date < firstStart) prior += delta;
      else if (tx.date <= lastEnd) {
        const bi = buckets.findIndex(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
        if (bi >= 0) bNets[bi] += delta;
      }
    });
    let run = opening + prior;
    const dues = bNets.map(n => { run += n; return Math.max(0, -run); });
    return { acc, color: getAccountColor(acc), dues, stats: computeCreditCardStats(acc) };
  });

  const openingBalance = activeBanks.reduce((s, a) => s + (Number(a.openingBalance) || 0), 0);
  let totalAllTimeNet = 0;
  buckets.forEach((b, i) => {
    const relevant = bankScopeId === 'all' ? bankSeries : bankSeries.filter(s => s.acc.id === bankScopeId);
    b.periodNet = relevant.reduce((sum, s) => sum + s.nets[i], 0);
    b.closingBalance = relevant.reduce((sum, s) => sum + s.closings[i], 0);
  });
  activeBanks.forEach(a => {
    totalAllTimeNet += computeAccountLiveStats(a.id).net;
  });

  let periodIncome = 0;
  let periodSpend = 0;
  let periodIncomeCount = 0;
  let periodSpendCount = 0;
  const categoryTotals = {};
  const curMonth = todayLocalYMD().slice(0, 7);
  const curMonthCats = {};
  const timeframeTxs = [];

  state.transactions.forEach(tx => {
    const amt = Math.abs(Number(tx.amount) || 0);
    if (tx.type === 'expense' && (tx.date || '').startsWith(curMonth)) {
      const cid = CATEGORY_MAP[tx.category] ? tx.category : 'other';
      curMonthCats[cid] = (curMonthCats[cid] || 0) + amt;
    }
    if (tx.date >= firstStart && tx.date <= lastEnd) {
      timeframeTxs.push(tx);
      const b = buckets.find(bk => tx.date >= bk.startYMD && tx.date <= bk.endYMD);
      if (b) {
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
    scopeId: bankScopeId,
    granularity: gran,
    rangeName,
    openingBalance,
    totalAllTimeNet,
    currentBalance: openingBalance + totalAllTimeNet,
    periodIncome,
    periodSpend,
    periodIncomeCount,
    periodSpendCount,
    buckets,
    bankSeries,
    cardSeries,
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
   7. RENDERERS (T-004 Overdraft Ranking + 1211 Alert Focus)
   ============================================================================ */
function renderAll() {
  if (!state.user) return;
  const data = computeAnalytics();
  renderAccountsStrip();
  syncMasterScopeControls();
  renderKPIs(data);
  renderBalanceTrendChart(data);
  renderInOutBarChart(data);
  renderCreditCardsChart(data);
  renderCategoryDonut(data);
  renderLedger(data);
  bindBankLogoFallbacks();

  const accModal = document.getElementById('accountsModal');
  if (accModal && !accModal.classList.contains('is-hidden')) {
    renderAccountsManagerList();
  }
}

function renderAccountsStrip() {
  const c = document.getElementById('accountsStrip');
  if (!c) return;
  setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);

  const rawBanks = getBankAccounts();
  const bankStats = new Map(rawBanks.map(a => [a.id, computeAccountLiveStats(a.id)]));

  Object.keys(state.overdraftAlertAccountIds).forEach(accId => {
    const st = bankStats.get(accId);
    if (!st || st.current >= 0) delete state.overdraftAlertAccountIds[accId];
  });

  const banks = [...rawBanks].sort((a, b) => {
    const aNeg = (bankStats.get(a.id)?.current ?? 0) < 0 ? 0 : 1;
    const bNeg = (bankStats.get(b.id)?.current ?? 0) < 0 ? 0 : 1;
    if (aNeg !== bNeg) return aNeg - bNeg;
    return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id);
  });

  const cards = getCreditCardAccounts();
  const allBanksNet = banks.reduce((s, a) => s + (bankStats.get(a.id)?.current ?? 0), 0);
  const hasCards = cards.length > 0;

  let html = `
    <button type="button" data-acc-chip="all" class="acc-chip acc-chip--all ${state.selectedAccountId === 'all' ? 'is-active' : ''}">
      <div>
        <div class="acc-chip__head">
          <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
          <span class="acc-chip__type">${banks.length}</span>
        </div>
        <div class="acc-chip__bal-row"><span class="acc-chip__bal">${fmtINR(allBanksNet)}</span></div>
      </div>
      ${hasCards ? `<div class="acc-chip__foot">Banks &amp; cash only</div>` : ''}
    </button>
  `;

  banks.forEach(acc => {
    const st = bankStats.get(acc.id) || computeAccountLiveStats(acc.id);
    const m = getAccountMask(acc);
    const clr = getAccountColor(acc);
    const active = state.selectedAccountId === acc.id;
    const isOverdraft = st.current < 0;
    const alertCode = isOverdraft && state.overdraftAlertAccountIds[acc.id] ? '1211' : '';
    const style = !isOverdraft && active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
    html += `
      <button type="button" data-acc-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''} ${isOverdraft ? 'acc-chip--overdraft' : ''}">
        <div>
          <div class="acc-chip__head">
            <div class="acc-chip__title-wrap">
              ${buildBankBadgeHtml(acc)}
              <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
            </div>
            <span class="acc-chip__bal-main">
              ${alertCode ? `<span class="acc-chip__alert-code">${alertCode}</span>` : ''}
              <span class="acc-chip__type">${isOverdraft ? '#1 OVERDRAFT' : escapeHtml(acc.type || 'Bank')}</span>
            </span>
          </div>
          <div class="acc-chip__bal-row">
            <span class="acc-chip__bal ${isOverdraft ? 'text-expense' : ''}">${fmtINR(st.current)}</span>
            ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
          </div>
        </div>
        ${hasCards ? `<div class="acc-chip__foot">${isOverdraft ? 'Negative balance alert' : `${escapeHtml(acc.type || 'Bank')} balance`}</div>` : ''}
      </button>
    `;
  });

  cards.forEach(acc => {
    const cs = computeCreditCardStats(acc);
    const m = getAccountMask(acc);
    const clr = getAccountColor(acc);
    const active = state.selectedCardId === acc.id;
    const style = active ? `border-color:${clr};box-shadow:0 0 0 1px ${clr}77;` : '';
    const rightMeta = cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy, true)}</span>` : `${fmtINR(cs.available, true)} avail`;
    html += `
      <button type="button" data-card-chip="${escapeHtml(acc.id)}" style="${style}" class="acc-chip ${active ? 'is-active' : ''}">
        <div>
          <div class="acc-chip__head">
            <div class="acc-chip__title-wrap">
              ${buildBankBadgeHtml(acc)}
              <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
            </div>
            <span class="acc-chip__type">Card</span>
          </div>
          <div class="acc-chip__bal-row">
            <span class="acc-chip__bal-main">
              <span class="acc-chip__bal ${cs.used > 0 ? 'text-expense' : ''}">${fmtINR(cs.used)}</span>
              <span class="acc-chip__due-tag ${cs.used > 0 ? '' : 'acc-chip__due-tag--clear'}">${cs.used > 0 ? 'DUE' : 'CLEAR'}</span>
            </span>
            ${m ? `<span class="acc-chip__mask">${escapeHtml(m)}</span>` : ''}
          </div>
        </div>
        <div class="acc-chip__util">
          <div class="acc-chip__util-track"><div class="acc-chip__util-fill ${cs.barClass}" style="width:${Math.min(100, cs.pct)}%"></div></div>
          <div class="acc-chip__foot"><span>${cs.pct}% used</span><span>${rightMeta}</span></div>
        </div>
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

  c.querySelectorAll('[data-acc-chip]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedAccountId = btn.dataset.accChip;
      state.hoveredAccountLineId = null;
      state.pinnedAccountLineId = null;
      state.lastScrubIdx = -1;
      state.pinnedScrubIdx = null;
      renderAll();
    });
  });

  c.querySelectorAll('[data-card-chip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cardChip;
      state.selectedCardId = (state.selectedCardId === id) ? 'all' : id;
      state.hoveredCardLineId = null;
      state.pinnedCardLineId = null;
      state.lastCardScrubIdx = -1;
      state.pinnedCardScrubIdx = null;
      renderAll();
    });
  });

  document.getElementById('stripAddAccBtn')?.addEventListener('click', () => openAccountsModal());
  const inh = state.accounts.find(a => a.id === getInheritedAccountId());
  const hint = document.getElementById('inheritedContextHint');
  if (hint) {
    hint.innerHTML = inh
      ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inh))}</strong>`
      : 'Add an account to start logging';
  }
}

function syncMasterScopeControls() {
  const bankOpts = getBankAccounts()
    .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
    .join('');
  const allOpts = state.accounts
    .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
    .join('');
  const cardOpts = getCreditCardAccounts()
    .map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`)
    .join('');

  const cs = document.getElementById('chartAccountSelect');
  if (cs) {
    cs.innerHTML = '<option value="all">All accounts (Banks &amp; Cash)</option>' + bankOpts;
    cs.value = state.selectedAccountId;
  }

  const ccs = document.getElementById('cardChartScopeSelect');
  if (ccs) {
    ccs.innerHTML = '<option value="all">All cards</option>' + cardOpts;
    ccs.value = state.selectedCardId;
  }

  const ss = document.getElementById('smsImportAccountSelect');
  if (ss) {
    ss.innerHTML = allOpts || '<option value="">No accounts yet</option>';
    const inh = getInheritedAccountId();
    if (state.accounts.some(a => a.id === inh)) ss.value = inh;
  }

  document.querySelectorAll('.granularity-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.granularity === state.granularity);
  });

  document.querySelectorAll('.cc-scale-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.ccScale === state.cardChartScale);
  });
}

function renderKPIs(d) {
  const rec = document.getElementById('reconcileSubLabel');
  if (rec) {
    rec.textContent = `Banks • Opening ${fmtINR(d.openingBalance)} ${d.totalAllTimeNet >= 0 ? '+' : '-'} Net ${fmtINR(Math.abs(d.totalAllTimeNet))}`;
  }
  const ey = document.getElementById('kpiSectionEyebrow');
  if (ey) ey.textContent = `${d.rangeName} Cashflow`;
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
   8. SPLINE MATH & ROW 1 CHARTS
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
  const dx = [], dy = [], slope = [], m = new Array(n);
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
    if (!slope[i]) { m[i] = 0; m[i + 1] = 0; }
    else {
      const h = Math.hypot(m[i] / slope[i], m[i + 1] / slope[i]);
      if (h > 3) { const t = 3 / h; m[i] *= t; m[i + 1] *= t; }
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
  const p0 = pts[i], p1 = pts[i + 1], dx = p1.x - p0.x;
  const m0 = tangents[i] || 0, m1 = tangents[i + 1] || 0;
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p0.y + (t3 - 2 * t2 + t) * dx * m0 + (-2 * t3 + 3 * t2) * p1.y + (t3 - t2) * dx * m1;
}

function getFutureGhostLabels(gran) {
  const now = new Date();
  if (gran === 'day') return [1, 2].map(o => String(new Date(now.getFullYear(), now.getMonth(), now.getDate() + o).getDate()));
  if (gran === 'month') return [1, 2].map(o => new Date(now.getFullYear(), now.getMonth() + o, 1).toLocaleDateString('en-IN', { month: 'short' }));
  return [1, 2].map(o => String(now.getFullYear() + o));
}

function renderChartAccountLegend(data) {
  const leg = document.getElementById('chartAccountLegend');
  if (!leg) return;
  if (data.scopeId !== 'all' || data.bankSeries.length <= 1) {
    leg.innerHTML = '';
    setInspectVisible(document.getElementById('chartInspectWrap'), false);
    return;
  }

  let html = `<button type="button" data-leg-acc="all" class="chart-legend-chip ${!state.pinnedAccountLineId ? 'is-active' : ''}" style="border-color:rgba(255,153,51,0.42);color:#FFB366"><span class="chart-legend-chip__line" style="border-top-color:#FF9933"></span>Total</button>`;
  html += data.bankSeries.map(s => {
    const isActive = (state.pinnedAccountLineId === s.acc.id || state.hoveredAccountLineId === s.acc.id);
    return `<button type="button" data-leg-acc="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
  }).join('');

  leg.innerHTML = html;
  bindBankLogoFallbacks(leg);

  leg.querySelectorAll('[data-leg-acc]').forEach(btn => {
    const id = btn.dataset.legAcc;
    btn.addEventListener('mouseenter', () => {
      state.hoveredAccountLineId = id === 'all' ? null : id;
      updateChartAccountHighlightUI();
    });
    btn.addEventListener('mouseleave', () => {
      state.hoveredAccountLineId = null;
      updateChartAccountHighlightUI();
    });
    btn.addEventListener('click', () => {
      state.pinnedAccountLineId = (id === 'all' || state.pinnedAccountLineId === id) ? null : id;
      updateChartAccountHighlightUI();
    });
  });
}

function updateChartAccountHighlightUI() {
  const wrap = document.getElementById('chartInspectWrap');
  const banner = document.getElementById('chartInspectBanner');
  const focusId = state.hoveredAccountLineId || state.pinnedAccountLineId;
  const meta = document.getElementById('balanceChartContainer')?._chartMeta;
  const idx = state.lastScrubIdx >= 0 ? state.lastScrubIdx : (meta?.pts.length - 1 || 0);

  const series = focusId && state.computed ? state.computed.bankSeries.find(s => s.acc.id === focusId) : null;

  document.getElementById('balanceChartSvg')?.querySelectorAll('[data-line-acc]').forEach(el => {
    const isHit = el.dataset.lineAcc === focusId;
    el.style.opacity = !focusId ? '0.82' : isHit ? '1' : '0.18';
    if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
  });

  document.getElementById('chartAccountLegend')?.querySelectorAll('[data-leg-acc]').forEach(btn => {
    const id = btn.dataset.legAcc;
    btn.classList.toggle('is-active', (!focusId && id === 'all') || id === focusId);
  });

  if (focusId && series && state.computed?.buckets[idx]) {
    const b = state.computed.buckets[idx];
    const bal = series.closings[idx] ?? 0;
    const net = series.nets[idx] ?? 0;
    banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(bal)}</strong> <span class="text-muted">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
    bindBankLogoFallbacks(banner);
    setInspectVisible(wrap, true);
  } else {
    setInspectVisible(wrap, false);
  }
}

function renderBalanceTrendChart(data) {
  const container = document.getElementById('balanceChartContainer');
  const svg = document.getElementById('balanceChartSvg');
  if (!container || !svg) return;
  const buckets = data.buckets;

  if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }

  const W = Math.max(300, Math.round(container.clientWidth || 560));
  const H = Math.max(210, Math.round(container.clientHeight || 232));
  const pad = { top: 22, bottom: 50 };
  const plotH = H - pad.top - pad.bottom;
  const centerX = W / 2;
  const spacing = Math.max(72, Math.min(108, W / 4.2));
  const axisY = H - 17;
  const capW = W < 400 ? 38 : 44;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const totalVals = buckets.map(b => b.closingBalance);
  const avgVal = totalVals.reduce((s, v) => s + v, 0) / (totalVals.length || 1);
  const showOverlay = data.scopeId === 'all' && data.bankSeries.length > 1;
  const allVals = showOverlay ? [...totalVals, ...data.bankSeries.flatMap(s => s.closings), avgVal] : [...totalVals, avgVal];

  let minV = Math.min(...allVals);
  let maxV = Math.max(...allVals);
  if (minV === maxV) {
    const sp = Math.max(1000, Math.abs(minV) * 0.2);
    minV -= sp; maxV += sp;
  } else {
    const sp = maxV - minV;
    minV -= sp * 0.22; maxV += sp * 0.18;
  }

  const yFor = v => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
  const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal)));
  const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
  const avgPillW = Math.max(78, avgText.length * 7.2 + 20);

  const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(b.closingBalance), bucket: b }));
  const spline = computeMonotoneSpline(pts);

  const overlaySplines = showOverlay ? data.bankSeries.map(s => {
    const sPts = s.closings.map((v, i) => ({ x: i * spacing, y: yFor(v) }));
    return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) };
  }) : [];

  const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx >= 0 && state.pinnedScrubIdx < pts.length)
    ? state.pinnedScrubIdx
    : pts.length - 1;
  const translateX = centerX - pts[activeIdx].x;
  const pText = pts[activeIdx].bucket.shortLabel;
  const pW = Math.max(56, pText.length * 8 + 24);

  const singleAccent = data.scopeId !== 'all' ? getAccountColor(state.accounts.find(a => a.id === data.scopeId)) : '#FF9933';

  const overlayPathsHtml = overlaySplines.map(s =>
    `<g data-line-group="${escapeHtml(s.acc.id)}">
      <path data-line-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2.0" stroke-linecap="round" opacity="0.82" />
      <path data-hit-acc="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer" />
    </g>`
  ).join('');

  const overlayDotsHtml = overlaySplines.map(s =>
    `<circle data-overlay-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#0E131B" stroke-width="2" />`
  ).join('');

  const xLabels = pts.map((p, i) =>
    `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12.5" font-weight="500" style="cursor:pointer">${escapeHtml(p.bucket.shortLabel)}</text>`
  ).join('');

  const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text data-future-lbl="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12.5" font-weight="500" pointer-events="none">${escapeHtml(lbl)}</text>`
  ).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="balSpotlightVignette" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0E131B" stop-opacity="1"/>
        <stop offset="18%" stop-color="#0E131B" stop-opacity="0.52"/>
        <stop offset="40%" stop-color="#0E131B" stop-opacity="0"/>
        <stop offset="60%" stop-color="#0E131B" stop-opacity="0"/>
        <stop offset="82%" stop-color="#0E131B" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#0E131B" stop-opacity="1"/>
      </linearGradient>
      <filter id="saffronDotGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" stroke-dasharray="4 6"/>
    <rect x="${centerX - capW / 2}" y="${pad.top - 6}" width="${capW}" height="${plotH + 10}" rx="${capW / 2}" fill="rgba(148,163,184,0.13)"/>

    <g id="chartSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      ${overlayPathsHtml}
      <path d="${spline.path}" fill="none" stroke="${singleAccent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <rect x="0" y="0" width="${W}" height="${H - 36}" fill="url(#balSpotlightVignette)" pointer-events="none"/>

    <g id="chartLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      ${xLabels}
      ${futureLabels}
    </g>

    <g>
      <rect x="4" y="${avgY - 12}" width="${avgPillW}" height="24" rx="12" fill="#8E94A0" stroke="#0E131B" stroke-width="2"/>
      <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
    </g>

    ${overlayDotsHtml}
    <circle id="scrubDotGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="13" fill="${singleAccent}38"/>
    <circle id="scrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="7" fill="${singleAccent}" stroke="#0E131B" stroke-width="3" filter="url(#saffronDotGlow)"/>

    <g id="activeAxisPillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="activeAxisPillRect" x="${-pW / 2}" y="-13.5" width="${pW}" height="27" rx="13.5" fill="#FF9933"/>
      <text id="activeAxisPillText" x="0" y="4.3" text-anchor="middle" fill="#070A0F" font-size="12.5" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  svg.querySelectorAll('[data-hit-acc]').forEach(hit => {
    const id = hit.dataset.hitAcc;
    hit.addEventListener('pointerenter', () => { state.hoveredAccountLineId = id; updateChartAccountHighlightUI(); });
    hit.addEventListener('pointerleave', () => { state.hoveredAccountLineId = null; updateChartAccountHighlightUI(); });
    hit.addEventListener('click', (e) => {
      e.stopPropagation();
      state.pinnedAccountLineId = state.pinnedAccountLineId === id ? null : id;
      updateChartAccountHighlightUI();
    });
  });

  container._chartMeta = {
    pts, tangents: spline.tangents, overlaySplines,
    W, H, centerX, spacing, axisY,
    currentTx: translateX,
    minTx: centerX - pts[pts.length - 1].x,
    maxTx: centerX,
  };

  renderChartAccountLegend(data);
  applyChartSlideFrame(translateX, true, false);
  updateChartAccountHighlightUI();
}

function applyChartSlideFrame(tx, forceReadout = false, animateDial = true) {
  const c = document.getElementById('balanceChartContainer');
  const m = c?._chartMeta;
  if (!m || !m.pts.length) return;
  m.currentTx = tx;

  const tStr = `translate(${tx.toFixed(2)}, 0)`;
  document.getElementById('chartSlideGroup')?.setAttribute('transform', tStr);
  document.getElementById('chartLabelSlideGroup')?.setAttribute('transform', tStr);

  const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing));
  const idx = Math.round(clampedFloat);
  const p = m.pts[idx];

  const splineY = evalSplineY(m.pts, m.tangents, clampedFloat);
  document.getElementById('scrubDot')?.setAttribute('cy', splineY.toFixed(2));
  document.getElementById('scrubDotGlow')?.setAttribute('cy', splineY.toFixed(2));

  m.overlaySplines?.forEach(s => {
    const sy = evalSplineY(s.pts, s.spline.tangents, clampedFloat);
    const dot = document.querySelector(`[data-overlay-dot="${s.acc.id}"]`);
    if (dot) dot.setAttribute('cy', sy.toFixed(2));
  });

  const pillW = Math.max(56, p.bucket.shortLabel.length * 8 + 24);
  const fadeInner = pillW / 2 + 4;
  document.getElementById('balanceChartSvg')?.querySelectorAll('text[data-axis-idx], text[data-future-lbl]').forEach(el => {
    const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
    let op = 1;
    if (dist <= fadeInner) op = 0;
    else {
      const steps = dist / m.spacing;
      op = steps <= 1.2 ? 0.56 : steps <= 2.2 ? 0.36 : 0.24;
    }
    el.style.opacity = op.toFixed(2);
  });

  if (state.lastScrubIdx !== idx || forceReadout) {
    state.lastScrubIdx = idx;
    const lb = p.bucket.shortLabel;
    const w = Math.max(56, lb.length * 8 + 24);
    document.getElementById('activeAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
    document.getElementById('activeAxisPillRect')?.setAttribute('width', w.toFixed(1));
    const at = document.getElementById('activeAxisPillText');
    if (at) at.textContent = lb;

    const isLast = idx === m.pts.length - 1;
    const dv = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
    setHeroDialValue(fmtINR(dv), animateDial);
    document.getElementById('scrubLabel').textContent =
      `${p.bucket.label} • ${isLast ? 'Closing' : 'Net'} (${p.bucket.periodNet >= 0 ? '+' : ''}${fmtINR(p.bucket.periodNet, true)})`;

    updateChartAccountHighlightUI();
  }
}

function animateChartToIndex(targetIdx, duration = 260) {
  const c = document.getElementById('balanceChartContainer');
  const m = c?._chartMeta;
  if (!m?.pts.length) return;
  const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
  state.pinnedScrubIdx = clampedIdx;
  const startTx = m.currentTx;
  const endTx = m.centerX - m.pts[clampedIdx].x;
  if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; }
  const startTime = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    applyChartSlideFrame(startTx + (endTx - startTx) * eased, t === 1, true);
    if (t < 1) state.snapAnimId = requestAnimationFrame(step);
    else state.snapAnimId = null;
  };
  state.snapAnimId = requestAnimationFrame(step);
}

function topRoundedBarPath(x, y, w, h, r = 4) {
  const rr = Math.min(r, w / 2, h);
  if (h <= 0.5) return '';
  return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
}

function renderInOutBarChart(data) {
  const container = document.getElementById('inOutChartContainer');
  const svg = document.getElementById('inOutChartSvg');
  if (!container || !svg) return;
  const buckets = data.buckets;

  if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }

  const W = Math.max(280, Math.round(container.clientWidth || 420));
  const H = Math.max(226, Math.round(container.clientHeight || 248));
  const pad = { top: 20, right: 12, bottom: 48, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const baseY = pad.top + plotH;
  const centerX = pad.left + plotW / 2;
  const spacing = Math.max(66, Math.min(92, plotW / 3.6));
  const barW = W < 360 ? 13 : 16;
  const barGap = 4;
  const axisY = H - 17;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
  const activeIdx = (state.pinnedInOutIdx !== null && state.pinnedInOutIdx >= 0 && state.pinnedInOutIdx < buckets.length)
    ? state.pinnedInOutIdx
    : buckets.length - 1;
  const translateX = centerX - activeIdx * spacing;

  let gridHtml = '';
  for (let g = 0; g <= 3; g++) {
    const r = g / 3;
    const y = pad.top + r * plotH;
    const isBase = g === 3;
    gridHtml += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${isBase ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.1)'}" ${isBase ? '' : 'stroke-dasharray="3 4"'} />
      <text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="10.5">${escapeHtml(fmtINR(maxVal * (1 - r), true))}</text>`;
  }

  const groupsHtml = buckets.map((b, i) => {
    const cx = i * spacing;
    const ih = b.income > 0 ? Math.max(4, (b.income / maxVal) * plotH) : 2.5;
    const oh = b.spend > 0 ? Math.max(4, (b.spend / maxVal) * plotH) : 2.5;
    const inOp = b.income > 0 ? 1 : 0.25;
    const outOp = b.spend > 0 ? 1 : 0.25;
    return `
      <g data-io-grp="${i}">
        <path d="${topRoundedBarPath(cx - barW - barGap / 2, baseY - ih, barW, ih, 4)}" fill="#10B981" opacity="${inOp}" />
        <path d="${topRoundedBarPath(cx + barGap / 2, baseY - oh, barW, oh, 4)}" fill="#F43F5E" opacity="${outOp}" />
        <text data-io-lbl="${i}" x="${cx}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(b.shortLabel)}</text>
      </g>
    `;
  }).join('');

  const futureHtml = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text data-io-future="1" x="${(buckets.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`
  ).join('');

  const pText = buckets[activeIdx].shortLabel;
  const pW = Math.max(54, pText.length * 8 + 22);

  svg.innerHTML = `
    <defs>
      <clipPath id="ioPlotClip">
        <rect x="${pad.left}" y="0" width="${plotW + pad.right}" height="${H}" />
      </clipPath>
    </defs>
    ${gridHtml}
    <g clip-path="url(#ioPlotClip)">
      <g id="ioSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
        ${groupsHtml}
        ${futureHtml}
      </g>
    </g>
    <g id="ioAxisPillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="ioAxisPillRect" x="${-pW / 2}" y="-13" width="${pW}" height="26" rx="13" fill="#FF9933"/>
      <text id="ioAxisPillText" x="0" y="4.2" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  container._ioMeta = {
    buckets, W, H, centerX, spacing, axisY,
    currentTx: translateX,
    minTx: centerX - (buckets.length - 1) * spacing,
    maxTx: centerX,
  };
  applyInOutSlideFrame(translateX, true);
}

function applyInOutSlideFrame(tx, forceReadout = false) {
  const c = document.getElementById('inOutChartContainer');
  const m = c?._ioMeta;
  if (!m?.buckets.length) return;
  m.currentTx = tx;

  document.getElementById('ioSlideGroup')?.setAttribute('transform', `translate(${tx.toFixed(2)}, 0)`);

  const floatIdx = (m.centerX - tx) / m.spacing;
  const idx = Math.max(0, Math.min(m.buckets.length - 1, Math.round(floatIdx)));
  const b = m.buckets[idx];

  const svg = document.getElementById('inOutChartSvg');
  svg?.querySelectorAll('[data-io-grp]').forEach(g => {
    const gi = Number(g.dataset.ioGrp);
    const dist = Math.abs(gi - floatIdx);
    const op = Math.max(0.32, 1 - dist * 0.42);
    g.style.opacity = op.toFixed(2);
  });

  const pillW = Math.max(54, b.shortLabel.length * 8 + 22);
  const fadeInner = pillW / 2 + 4;
  svg?.querySelectorAll('text[data-io-lbl], text[data-io-future]').forEach(el => {
    const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
    if (dist <= fadeInner) {
      el.style.opacity = '0';
    } else if (el.dataset.ioFuture) {
      el.style.opacity = Math.max(0.28, 0.56 - (dist / m.spacing) * 0.14).toFixed(2);
    } else {
      el.style.opacity = '1';
    }
  });

  if (state.lastInOutScrubIdx !== idx || forceReadout) {
    state.lastInOutScrubIdx = idx;
    const w = Math.max(54, b.shortLabel.length * 8 + 22);
    document.getElementById('ioAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
    document.getElementById('ioAxisPillRect')?.setAttribute('width', w.toFixed(1));
    const at = document.getElementById('ioAxisPillText');
    if (at) at.textContent = b.shortLabel;

    const net = b.income - b.spend;
    const ro = document.getElementById('inOutHoverReadout');
    if (ro) {
      ro.innerHTML = `<strong style="color:#F8FAFC">${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span> <span class="${net >= 0 ? 'text-income' : 'text-expense'}">(${net >= 0 ? '+' : ''}${fmtINR(net, true)})</span>`;
    }
  }
}

function animateInOutToIndex(targetIdx, duration = 240) {
  const c = document.getElementById('inOutChartContainer');
  const m = c?._ioMeta;
  if (!m?.buckets.length) return;
  const clampedIdx = Math.max(0, Math.min(m.buckets.length - 1, targetIdx));
  state.pinnedInOutIdx = clampedIdx;
  const startTx = m.currentTx;
  const endTx = m.centerX - clampedIdx * m.spacing;
  if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; }
  const startTime = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    applyInOutSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
    if (t < 1) state.inOutSnapAnimId = requestAnimationFrame(step);
    else state.inOutSnapAnimId = null;
  };
  state.inOutSnapAnimId = requestAnimationFrame(step);
}

/* ============================================================================
   9. DEDICATED CREDIT CARDS CHART (T-003 Per-Card Scrub Dots)
   ============================================================================ */
function renderCardChartLegend(data) {
  const leg = document.getElementById('cardChartLegend');
  if (!leg) return;
  if (data.cardSeries.length === 0) {
    leg.innerHTML = '';
    setInspectVisible(document.getElementById('cardChartInspectWrap'), false);
    return;
  }

  let html = `<button type="button" data-leg-card="all" class="chart-legend-chip ${state.selectedCardId === 'all' && !state.pinnedCardLineId ? 'is-active' : ''}" style="border-color:rgba(251,113,133,0.42);color:#FDA4AF"><span class="chart-legend-chip__line" style="border-top-color:#FB7185"></span>Total Due</button>`;
  html += data.cardSeries.map(s => {
    const isActive = (state.selectedCardId === s.acc.id || state.pinnedCardLineId === s.acc.id || state.hoveredCardLineId === s.acc.id);
    return `<button type="button" data-leg-card="${escapeHtml(s.acc.id)}" class="chart-legend-chip ${isActive ? 'is-active' : ''}" style="${isActive ? `border-color:${s.color}` : ''}">${buildBankBadgeHtml(s.acc, 'bank-badge--xs')}<span class="chart-legend-chip__line" style="border-top-color:${s.color}"></span><span>${escapeHtml(s.acc.name)}</span></button>`;
  }).join('');

  leg.innerHTML = html;
  bindBankLogoFallbacks(leg);

  leg.querySelectorAll('[data-leg-card]').forEach(btn => {
    const id = btn.dataset.legCard;
    btn.addEventListener('mouseenter', () => {
      if (state.selectedCardId !== 'all') return;
      state.hoveredCardLineId = id === 'all' ? null : id;
      updateCardChartHighlightUI();
    });
    btn.addEventListener('mouseleave', () => {
      state.hoveredCardLineId = null;
      updateCardChartHighlightUI();
    });
    btn.addEventListener('click', () => {
      state.selectedCardId = (id === 'all' || state.selectedCardId === id) ? 'all' : id;
      state.hoveredCardLineId = null;
      state.pinnedCardLineId = null;
      state.lastCardScrubIdx = -1;
      state.pinnedCardScrubIdx = null;
      renderAll();
    });
  });
}

function updateCardChartHighlightUI() {
  const wrap = document.getElementById('cardChartInspectWrap');
  const banner = document.getElementById('cardChartInspectBanner');
  if (state.selectedCardId !== 'all') {
    setInspectVisible(wrap, false);
    return;
  }
  const focusId = state.hoveredCardLineId || state.pinnedCardLineId;
  const meta = document.getElementById('cardChartContainer')?._cardMeta;
  const idx = state.lastCardScrubIdx >= 0 ? state.lastCardScrubIdx : (meta?.pts.length - 1 || 0);
  const series = focusId && state.computed ? state.computed.cardSeries.find(s => s.acc.id === focusId) : null;

  document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-line]').forEach(el => {
    const isHit = el.dataset.cardLine === focusId;
    el.style.opacity = !focusId ? '0.78' : isHit ? '1' : '0.18';
    if (el.tagName === 'path') el.style.strokeWidth = isHit ? '3.1' : '2.0';
  });

  document.getElementById('cardChartSvg')?.querySelectorAll('[data-card-dot]').forEach(dot => {
    const isHit = dot.dataset.cardDot === focusId;
    dot.style.opacity = !focusId ? '1' : isHit ? '1' : '0.22';
  });

  if (focusId && series && state.computed?.buckets[idx]) {
    const b = state.computed.buckets[idx];
    const due = series.dues[idx] ?? 0;
    banner.innerHTML = `${buildBankBadgeHtml(series.acc, 'bank-badge--xs')}<span style="color:${series.color};font-weight:700">${escapeHtml(series.acc.name)}</span> &bull; ${escapeHtml(b.label)}: <strong>${fmtINR(due)} Due</strong>`;
    bindBankLogoFallbacks(banner);
    setInspectVisible(wrap, true);
  } else {
    setInspectVisible(wrap, false);
  }
}

function renderCreditCardsChart(data) {
  const emptyBox = document.getElementById('cardChartEmptyState');
  const liveWrap = document.getElementById('cardChartLiveWrap');
  const scaleToggle = document.getElementById('cardScaleToggle');
  const controls = document.getElementById('cardChartControls');
  const payBtn = document.getElementById('cardChartPayBillBtn');
  const cards = data.cardSeries;

  if (cards.length === 0) {
    setVisible(emptyBox, true);
    setVisible(liveWrap, false);
    setVisible(scaleToggle, false);
    setVisible(controls, false);
    document.getElementById('cardChartTopMeta').textContent = 'Separate from bank cash';
    return;
  }

  setVisible(emptyBox, false);
  setVisible(liveWrap, true);
  setVisible(controls, true);

  const isSingle = state.selectedCardId !== 'all';
  const activeSeries = isSingle ? cards.find(s => s.acc.id === state.selectedCardId) : null;
  setVisible(scaleToggle, Boolean(isSingle && activeSeries && activeSeries.stats.limit > 0));
  setVisible(payBtn, Boolean(isSingle && activeSeries && activeSeries.stats.used > 0));
  if (payBtn && activeSeries) {
    payBtn.textContent = `Pay ${activeSeries.acc.name.slice(0, 12)}`;
  }

  const totalLimit = activeSeries ? activeSeries.stats.limit : cards.reduce((s, c) => s + c.stats.limit, 0);
  const latestDue = activeSeries ? activeSeries.stats.used : cards.reduce((s, c) => s + c.stats.used, 0);
  const pct = totalLimit > 0 ? Math.round((latestDue / totalLimit) * 100) : 0;
  const overBy = totalLimit > 0 && latestDue > totalLimit ? latestDue - totalLimit : 0;
  const avail = Math.max(0, totalLimit - latestDue);

  document.getElementById('cardChartTopMeta').textContent = `${fmtINR(totalLimit, true)} limit • ${pct}% used`;
  document.getElementById('cardChartSubText').textContent = isSingle
    ? 'Single-card spending trend & CIBIL limit lines'
    : 'Tap a card chip to inspect limit thresholds';

  const fillEl = document.getElementById('cardChartUtilFill');
  fillEl.style.width = `${Math.min(100, pct)}%`;
  fillEl.className = `card-util-bar__fill ${pct > 70 ? 'budget-bar__fill--over' : pct > 30 ? 'cc-util-fill--warn' : 'budget-bar__fill--ok'}`;
  document.getElementById('cardChartUtilMeta').textContent = pct > 70
    ? `${pct}% utilization (High CIBIL impact)`
    : pct > 30 ? `${pct}% utilization (Watchful >30%)`
    : `${pct}% utilization (CIBIL healthy ≤30%)`;
  const availEl = document.getElementById('cardChartUtilAvail');
  availEl.textContent = overBy > 0 ? `Over by ${fmtINR(overBy)}` : `${fmtINR(avail)} avail`;
  availEl.className = overBy > 0 ? 'text-expense tabular-nums' : 'tabular-nums';

  const container = document.getElementById('cardChartContainer');
  const svg = document.getElementById('cardChartSvg');
  if (!container || !svg) return;
  if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }

  const W = Math.max(300, Math.round(container.clientWidth || 560));
  const H = Math.max(180, Math.round(container.clientHeight || 204));
  const pad = { top: 20, bottom: 42 };
  const plotH = H - pad.top - pad.bottom;
  const centerX = W / 2;
  const spacing = Math.max(72, Math.min(108, W / 4.2));
  const axisY = H - 15;
  const capW = W < 400 ? 36 : 42;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const buckets = data.buckets;
  const dueTotals = buckets.map((_, i) => isSingle && activeSeries ? activeSeries.dues[i] : cards.reduce((s, c) => s + c.dues[i], 0));
  const avgVal = dueTotals.reduce((s, v) => s + v, 0) / (dueTotals.length || 1);

  let minV = 0;
  let maxV = Math.max(1000, ...dueTotals);
  if (isSingle && activeSeries && activeSeries.stats.limit > 0 && state.cardChartScale === 'limit') {
    maxV = Math.max(activeSeries.stats.limit * 1.12, ...dueTotals) * 1.04;
  } else {
    maxV = Math.max(1000, maxV * 1.24);
  }

  const yFor = v => pad.top + plotH - ((v - minV) / Math.max(1, maxV - minV)) * plotH;
  const pts = buckets.map((b, i) => ({ x: i * spacing, y: yFor(dueTotals[i]), bucket: b, due: dueTotals[i] }));
  const spline = computeMonotoneSpline(pts);

  const activeIdx = (state.pinnedCardScrubIdx !== null && state.pinnedCardScrubIdx >= 0 && state.pinnedCardScrubIdx < pts.length)
    ? state.pinnedCardScrubIdx : pts.length - 1;
  const translateX = centerX - pts[activeIdx].x;
  const curveColor = isSingle && activeSeries ? activeSeries.color : '#FB7185';

  let thresholdsHtml = '';
  if (isSingle && activeSeries && activeSeries.stats.limit > 0) {
    const lim = activeSeries.stats.limit;
    const lines = [
      { v: lim * 0.3, color: '#10B981', dash: '4 4', op: 0.72, lbl: `30% ${fmtAvgBadgeINR(lim * 0.3)}` },
      { v: lim * 0.7, color: '#EAB308', dash: '4 4', op: 0.78, lbl: `70% ${fmtAvgBadgeINR(lim * 0.7)}` },
      { v: lim,       color: '#F43F5E', dash: '',    op: 0.9,  lbl: `MAX ${fmtAvgBadgeINR(lim)}` },
    ];
    thresholdsHtml = lines.filter(l => l.v <= maxV).map(l => {
      const ly = yFor(l.v);
      const pw = Math.max(66, l.lbl.length * 6.4 + 14);
      return `<line x1="6" y1="${ly.toFixed(1)}" x2="${W - 6}" y2="${ly.toFixed(1)}" stroke="${l.color}" stroke-width="${l.dash ? 1.25 : 1.6}" ${l.dash ? `stroke-dasharray="${l.dash}"` : ''} opacity="${l.op}" />
        <rect x="6" y="${(ly - 9.5).toFixed(1)}" width="${pw}" height="19" rx="9.5" fill="#111620" stroke="${l.color}" stroke-width="1" opacity="0.95" />
        <text x="${6 + pw / 2}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" fill="${l.color}" font-size="9.5" font-weight="700">${escapeHtml(l.lbl)}</text>`;
    }).join('');
  } else {
    const avgY = Math.max(pad.top + 12, Math.min(pad.top + plotH - 12, yFor(avgVal)));
    const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
    const avgPillW = Math.max(78, avgText.length * 7 + 18);
    thresholdsHtml = `<line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.2)" stroke-width="1.2" stroke-dasharray="4 6"/>
      <rect x="4" y="${avgY - 11.5}" width="${avgPillW}" height="23" rx="11.5" fill="#8E94A0" stroke="#111620" stroke-width="2"/>
      <text x="${4 + avgPillW / 2}" y="${avgY + 3.5}" text-anchor="middle" fill="#070A0F" font-size="10.5" font-weight="700">${escapeHtml(avgText)}</text>`;
  }

  const overlaySplines = (!isSingle && cards.length > 1) ? cards.map(s => {
    const sPts = s.dues.map((v, i) => ({ x: i * spacing, y: yFor(v) }));
    return { ...s, pts: sPts, spline: computeMonotoneSpline(sPts) };
  }) : [];

  const overlayPaths = overlaySplines.map(s =>
    `<g>
      <path data-card-line="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" opacity="0.78"/>
      <path data-card-hit="${escapeHtml(s.acc.id)}" d="${s.spline.path}" fill="none" stroke="transparent" stroke-width="14" style="cursor:pointer"/>
    </g>`
  ).join('');

  const overlayDotsHtml = overlaySplines.map(s =>
    `<circle data-card-dot="${escapeHtml(s.acc.id)}" cx="${centerX}" cy="${s.pts[activeIdx].y.toFixed(2)}" r="4.2" fill="${s.color}" stroke="#111620" stroke-width="2" />`
  ).join('');

  const xLabels = pts.map((p, i) =>
    `<text data-card-lbl="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(p.bucket.shortLabel)}</text>`
  ).join('');
  const futureLabels = getFutureGhostLabels(data.granularity).map((lbl, idx) =>
    `<text data-card-future="1" x="${(pts.length + idx) * spacing}" y="${axisY + 4}" text-anchor="middle" fill="#56657A" font-size="12" font-weight="500">${escapeHtml(lbl)}</text>`
  ).join('');

  const pText = pts[activeIdx].bucket.shortLabel;
  const pW = Math.max(52, pText.length * 8 + 22);

  svg.innerHTML = `
    <defs>
      <linearGradient id="ccVig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#111620" stop-opacity="1"/>
        <stop offset="16%" stop-color="#111620" stop-opacity="0.5"/>
        <stop offset="40%" stop-color="#111620" stop-opacity="0"/>
        <stop offset="60%" stop-color="#111620" stop-opacity="0"/>
        <stop offset="84%" stop-color="#111620" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#111620" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <rect x="${centerX - capW / 2}" y="${pad.top - 4}" width="${capW}" height="${plotH + 8}" rx="${capW / 2}" fill="rgba(148,163,184,0.12)"/>
    <g id="cardSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      ${overlayPaths}
      <path d="${spline.path}" fill="none" stroke="#111620" stroke-width="6.5" stroke-linecap="round"/>
      <path d="${spline.path}" fill="none" stroke="${curveColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <rect x="0" y="0" width="${W}" height="${H - 32}" fill="url(#ccVig)" pointer-events="none"/>
    ${thresholdsHtml}
    <g id="cardLabelSlideGroup" transform="translate(${translateX.toFixed(2)}, 0)">
      ${xLabels}
      ${futureLabels}
    </g>
    ${overlayDotsHtml}
    <circle id="ccScrubGlow" cx="${centerX}" cy="${pts[activeIdx].y}" r="12" fill="${curveColor}38"/>
    <circle id="ccScrubDot" cx="${centerX}" cy="${pts[activeIdx].y}" r="6.5" fill="${curveColor}" stroke="#111620" stroke-width="2.8"/>
    <g id="ccAxisPillGroup" transform="translate(${centerX}, ${axisY})">
      <rect id="ccAxisPillRect" x="${-pW / 2}" y="-12.5" width="${pW}" height="25" rx="12.5" fill="#FF9933"/>
      <text id="ccAxisPillText" x="0" y="4.1" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pText)}</text>
    </g>
  `;

  svg.querySelectorAll('[data-card-hit]').forEach(hit => {
    const id = hit.dataset.cardHit;
    hit.addEventListener('pointerenter', () => { state.hoveredCardLineId = id; updateCardChartHighlightUI(); });
    hit.addEventListener('pointerleave', () => { state.hoveredCardLineId = null; updateCardChartHighlightUI(); });
    hit.addEventListener('click', (e) => {
      e.stopPropagation();
      state.selectedCardId = id;
      state.hoveredCardLineId = null;
      state.pinnedCardLineId = null;
      state.lastCardScrubIdx = -1;
      state.pinnedCardScrubIdx = null;
      renderAll();
    });
  });

  container._cardMeta = {
    pts, tangents: spline.tangents, overlaySplines,
    W, H, centerX, spacing, axisY,
    currentTx: translateX,
    minTx: centerX - pts[pts.length - 1].x,
    maxTx: centerX,
    totalLimit, isSingle, activeSeries,
  };

  renderCardChartLegend(data);
  applyCardSlideFrame(translateX, true);
  updateCardChartHighlightUI();
}

function applyCardSlideFrame(tx, forceReadout = false) {
  const c = document.getElementById('cardChartContainer');
  const m = c?._cardMeta;
  if (!m?.pts.length) return;
  m.currentTx = tx;

  const tStr = `translate(${tx.toFixed(2)}, 0)`;
  document.getElementById('cardSlideGroup')?.setAttribute('transform', tStr);
  document.getElementById('cardLabelSlideGroup')?.setAttribute('transform', tStr);

  const clampedFloat = Math.max(0, Math.min(m.pts.length - 1, (m.centerX - tx) / m.spacing));
  const idx = Math.round(clampedFloat);
  const p = m.pts[idx];

  const sy = evalSplineY(m.pts, m.tangents, clampedFloat);
  document.getElementById('ccScrubDot')?.setAttribute('cy', sy.toFixed(2));
  document.getElementById('ccScrubGlow')?.setAttribute('cy', sy.toFixed(2));

  m.overlaySplines?.forEach(s => {
    const dotY = evalSplineY(s.pts, s.spline.tangents, clampedFloat);
    const dot = document.querySelector(`[data-card-dot="${s.acc.id}"]`);
    if (dot) dot.setAttribute('cy', dotY.toFixed(2));
  });

  const pillW = Math.max(52, p.bucket.shortLabel.length * 8 + 22);
  const fadeInner = pillW / 2 + 4;
  document.getElementById('cardChartSvg')?.querySelectorAll('text[data-card-lbl], text[data-card-future]').forEach(el => {
    const dist = Math.abs(Number(el.getAttribute('x')) + tx - m.centerX);
    if (dist <= fadeInner) el.style.opacity = '0';
    else el.style.opacity = (dist / m.spacing <= 1.2 ? 0.56 : 0.34).toFixed(2);
  });

  if (state.lastCardScrubIdx !== idx || forceReadout) {
    state.lastCardScrubIdx = idx;
    const lb = p.bucket.shortLabel;
    const w = Math.max(52, lb.length * 8 + 22);
    document.getElementById('ccAxisPillRect')?.setAttribute('x', (-w / 2).toFixed(1));
    document.getElementById('ccAxisPillRect')?.setAttribute('width', w.toFixed(1));
    const at = document.getElementById('ccAxisPillText');
    if (at) at.textContent = lb;

    const val = p.due;
    document.getElementById('cardChartHeroDue').textContent = fmtINR(val);
    const badge = document.getElementById('cardChartHeroTag');
    badge.textContent = val > 0 ? 'DUE' : 'CLEAR';
    badge.className = `card-due-tag ${val > 0 ? '' : 'card-due-tag--clear'}`;

    const over = m.totalLimit > 0 && val > m.totalLimit ? val - m.totalLimit : 0;
    const avail = Math.max(0, m.totalLimit - val);
    document.getElementById('cardChartHeroSub').textContent = over > 0
      ? `${p.bucket.label} • Over limit by ${fmtINR(over)}`
      : `${p.bucket.label} • ${fmtINR(avail)} available of ${fmtINR(m.totalLimit)}`;

    updateCardChartHighlightUI();
  }
}

function animateCardToIndex(targetIdx, duration = 240) {
  const c = document.getElementById('cardChartContainer');
  const m = c?._cardMeta;
  if (!m?.pts.length) return;
  const clampedIdx = Math.max(0, Math.min(m.pts.length - 1, targetIdx));
  state.pinnedCardScrubIdx = clampedIdx;
  const startTx = m.currentTx;
  const endTx = m.centerX - m.pts[clampedIdx].x;
  if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; }
  const startTime = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    applyCardSlideFrame(startTx + (endTx - startTx) * eased, t === 1);
    if (t < 1) state.cardSnapAnimId = requestAnimationFrame(step);
    else state.cardSnapAnimId = null;
  };
  state.cardSnapAnimId = requestAnimationFrame(step);
}

/* ============================================================================
   10. CATEGORY DONUT & GROUPED LEDGER
   ============================================================================ */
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
      l.textContent = m.label; l.style.color = m.color;
      a.textContent = fmtINR(v);
      s.textContent = `${total > 0 ? Math.round((v / total) * 100) : 0}% of spend`;
    } else {
      l.textContent = 'Total Spend'; l.style.color = '';
      a.textContent = fmtINR(total);
      s.textContent = cats.length ? `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}` : 'No spend yet';
    }
  };

  const R = 82, C = 2 * Math.PI * R;
  if (total <= 0) {
    svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22"/>`;
    setCenter(null);
    legend.innerHTML = `<div class="empty-box"><p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p><button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button></div>`;
    document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal());
    return;
  }

  const ringSlices = cats.length > 7
    ? [
        ...cats.slice(0, 6),
        { id: '__tail__', label: 'Other', color: '#64748B', total: cats.slice(6).reduce((s, x) => s + x.total, 0) },
      ]
    : cats;

  let html = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22"/>`;
  let off = 0;
  ringSlices.forEach(cat => {
    const arc = (cat.total / total) * C;
    const gap = ringSlices.length === 1 ? 0 : Math.min(2.4, arc * 0.25);
    const dash = ringSlices.length === 1 ? C : Math.max(1.5, arc - gap);
    const sel = state.selectedCategoryFilter === cat.id;
    html += `<circle class="donut-slice" tabindex="0" role="button" aria-pressed="${sel}" data-cat-id="${escapeHtml(cat.id)}" cx="110" cy="110" r="${R}" fill="none" stroke="${cat.color}" stroke-width="${sel ? 28 : 22}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 110 110)" opacity="${state.selectedCategoryFilter && !sel ? 0.28 : 1}"/>`;
    off += arc;
  });

  svg.innerHTML = html;
  setCenter(state.selectedCategoryFilter);

  const toggle = id => {
    if (id === '__tail__') return;
    state.selectedCategoryFilter = state.selectedCategoryFilter === id ? null : id;
    if (state.selectedCategoryFilter && state.ledgerTypeFilter !== 'all' && state.ledgerTypeFilter !== 'expense') {
      state.ledgerTypeFilter = 'all';
    }
    renderAll();
  };

  svg.querySelectorAll('.donut-slice').forEach(el => {
    const id = el.dataset.catId;
    if (id !== '__tail__') {
      el.addEventListener('mouseenter', () => setCenter(id));
      el.addEventListener('mouseleave', () => setCenter(state.selectedCategoryFilter));
      el.addEventListener('click', () => toggle(id));
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(id); } });
    }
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

function renderLedger(data) {
  const list = document.getElementById('ledgerList');
  document.getElementById('ledgerRangeBadge').textContent = data.rangeName;
  setVisible(document.getElementById('activeCategoryChip'), Boolean(state.selectedCategoryFilter));
  if (state.selectedCategoryFilter) {
    document.getElementById('activeCategoryChipText').textContent = CATEGORY_MAP[state.selectedCategoryFilter]?.label || state.selectedCategoryFilter;
  }
  document.querySelectorAll('.ledger-type-btn').forEach(b => b.classList.toggle('is-active', b.dataset.ledgerType === state.ledgerTypeFilter));

  const filtered = getFilteredLedgerTxs(data);
  document.getElementById('ledgerCountBadge').textContent = String(filtered.length);

  if (!filtered.length) {
    list.innerHTML = `<div class="ledger-empty">${state.accounts.length === 0 ? 'Add your first bank, wallet, or card above to start logging.' : `No transactions found in the ${escapeHtml(data.rangeName)} window.`}</div>`;
    return;
  }

  const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
  let html = '';
  let lastDate = '';

  filtered.forEach(tx => {
    if (tx.date !== lastDate) {
      lastDate = tx.date;
      html += `<div class="ledger-date-header">${escapeHtml(formatDateGroupHeader(tx.date))}</div>`;
    }
    const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other;
    const isT = tx.type === 'transfer';
    const isI = tx.type === 'income';
    const clr = isT ? '#FF9933' : cat.color;
    const path = isT ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon;
    const meta = isT
      ? `${escapeHtml(map[resolveAccountId(tx)] || 'Account')} → ${escapeHtml(map[tx.toAccountId] || 'Account')}`
      : `${escapeHtml(cat.label)} • ${escapeHtml(map[resolveAccountId(tx)] || 'Account')} • ${escapeHtml(tx.method || 'UPI')}`;

    html += `<div class="ledger-row"><div class="ledger-row__left"><span class="ledger-row__icon" style="background:${clr}1c;color:${clr}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg></span><div class="min-w-0"><div class="ledger-row__title">${escapeHtml(tx.title)}</div><div class="ledger-row__meta">${meta}</div>${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}</div></div><div class="ledger-row__right"><span class="ledger-row__amount ${isT ? 'text-saffron' : isI ? 'text-income' : 'text-expense'}">${isT ? '⇄ ' : isI ? '+' : '-'}${fmtINR(tx.amount)}</span><div class="ledger-row__actions"><button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete"><svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button></div></div></div>`;
  });

  list.innerHTML = html;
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
   11. MODALS, FOCUS TRAP, ACCOUNT PICKERS & PASSWORD VAULT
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
  const f = getFocusableElements(el);
  if (f[0]) setTimeout(() => f[0].focus(), 20);
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el || el.classList.contains('is-hidden')) return;
  setVisible(el, false);

  if (id === 'accountsModal') {
    state.unlockedEditAccId = null;
    state.unlockedCardLimitAccId = null;
    ['accNumber', 'accIfsc', 'accBranch'].forEach(f => { const i = document.getElementById(f); if (i) i.value = ''; });
    updateCardCreditHints();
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
  if (e?.ret?.focus) { try { e.ret.focus(); } catch (_) {} }
}

function requestPasswordConfirmation(sub, cb) {
  state.pendingPasswordCallback = cb;
  document.getElementById('confirmPasswordSubtitle').textContent = sub;
  setVisible(document.getElementById('confirmPasswordError'), false);
  document.getElementById('confirmPasswordInput').value = '';
  openModal('confirmPasswordModal');
}

async function openUnlockedBankDetailsModal(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  if (!acc || isCreditCard(acc)) return;
  try {
    const secrets = await fetchAccountSecretsOnDemand(accId);
    if (secrets.needsLegacyMigration) {
      await saveAccount(acc, {
        accountNumber: secrets.accountNumber,
        ifscCode: secrets.ifscCode,
        branch: secrets.branch,
      });
    }
    state.viewingBankAccId = acc.id;
    document.getElementById('bankDetailsModalTitle').textContent = `${acc.name} — Bank Details`;
    const subEl = document.getElementById('bankDetailsAccSub');
    if (subEl) subEl.textContent = `${acc.type || 'Bank'} • Cleared from memory when closed`;

    const rows = [
      { label: 'Account Number', value: secrets.accountNumber || '', mono: true },
      { label: 'IFSC Code', value: secrets.ifscCode || '', mono: true },
      { label: 'Branch', value: secrets.branch || '', mono: false },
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
    `).join('') + (hasAnyValue ? `<button type="button" id="copyAllBankDetailsBtn" class="btn btn--saffron-soft btn--sm" style="width:100%;margin-top:0.25rem;">Copy All Details</button>` : '');

    body.querySelectorAll('[data-copy-idx]').forEach(b => {
      b.addEventListener('click', () => {
        const r = rows[Number(b.dataset.copyIdx)];
        if (r?.value) copyTextToClipboard(r.value, r.label);
      });
    });

    document.getElementById('copyAllBankDetailsBtn')?.addEventListener('click', () => {
      copyTextToClipboard([`Account: ${acc.name}`, ...rows.filter(r => r.value).map(r => `${r.label}: ${r.value}`)].join('\n'), 'All bank details');
    });

    openModal('bankDetailsModal');
  } catch (err) {
    showToast(`Could not load details: ${err?.message || 'Permission denied.'}`, 'error');
  }
}

function renderLogoAndColorPickers() {
  const lp = document.getElementById('accLogoPickerGrid');
  if (lp) {
    lp.innerHTML = BANK_LOGOS.map(b => {
      const active = state.accFormLogo === b.id;
      const style = `background:${state.accFormColor}22;color:${state.accFormColor};border-color:${state.accFormColor}44;`;
      const badge = b.src
        ? `<span class="bank-badge" style="${style}"><img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.label)}" class="bank-badge__img"/><span class="bank-badge__fallback is-hidden" hidden>${escapeHtml(b.short)}</span></span>`
        : `<span class="bank-badge" style="${style}"><span class="bank-badge__fallback">${escapeHtml(b.short)}</span></span>`;
      return `<button type="button" data-pick-logo="${b.id}" class="logo-pick-btn ${active ? 'is-active' : ''}">${badge}<span>${escapeHtml(b.label)}</span></button>`;
    }).join('');
    bindBankLogoFallbacks(lp);

    lp.querySelectorAll('[data-pick-logo]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.accFormLogo = btn.dataset.pickLogo;
        state.accLogoManualOverride = true;
        if (!state.accColorManualOverride && BANK_LOGO_MAP[state.accFormLogo]?.defaultColor) {
          state.accFormColor = BANK_LOGO_MAP[state.accFormLogo].defaultColor;
        }
        renderLogoAndColorPickers();
      });
    });
  }

  const cp = document.getElementById('accColorSwatches');
  if (cp) {
    cp.innerHTML = ACCOUNT_COLORS.map(hex =>
      `<button type="button" data-pick-color="${hex}" aria-label="${hex}" class="color-swatch-btn ${state.accFormColor.toUpperCase() === hex ? 'is-active' : ''}" style="background:${hex}"></button>`
    ).join('');
    cp.querySelectorAll('[data-pick-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.accFormColor = btn.dataset.pickColor;
        state.accColorManualOverride = true;
        renderLogoAndColorPickers();
      });
    });
  }

  const customInp = document.getElementById('accColorCustom');
  if (customInp && /^#[0-9A-Fa-f]{6}$/.test(state.accFormColor)) {
    customInp.value = state.accFormColor;
  }
}

function syncAccountTypePanels() {
  const isCard = document.getElementById('accType').value === 'Credit Card';
  setVisible(document.getElementById('accStandardBalPanel'), !isCard);
  setVisible(document.getElementById('accCreditCardPanel'), isCard);
  setVisible(document.getElementById('accBankVaultPanel'), !isCard);
  if (isCard) {
    updateCardLimitLockUI();
  }
}

function updateCardCreditHints() {
  const editId = document.getElementById('accEditId')?.value || '';
  const existing = editId ? state.accounts.find(a => a.id === editId) : null;
  const isExistingCard = Boolean(existing && isCreditCard(existing));
  const unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId;

  const addHint = document.getElementById('accLimitAddHint');
  if (addHint) {
    addHint.textContent = isExistingCard
      ? 'Unlocked for this edit session'
      : 'Password required to edit later';
  }

  const unlockHint = document.getElementById('accLimitUnlockHint');
  if (unlockHint) {
    unlockHint.textContent = isExistingCard && !unlocked
      ? 'Max Limit is locked. Click "Unlock Limit" and confirm your password to change it.'
      : '';
    setVisible(unlockHint, Boolean(isExistingCard && !unlocked));
  }

  const limitVal = unlocked
    ? Math.max(0, Number(document.getElementById('accCreditLimit')?.value) || 0)
    : Math.max(0, Number(existing?.creditLimit) || 0);
  const rawUsed = document.getElementById('accCardUsed')?.value?.trim() ?? '';
  const liveStats = existing ? computeCreditCardStats(existing) : null;
  const usedVal = rawUsed !== ''
    ? Math.max(0, Number(rawUsed) || 0)
    : (liveStats ? liveStats.used : 0);
  const availVal = Math.max(0, limitVal - usedVal);

  const formulaHint = document.getElementById('accCreditFormulaHint');
  if (formulaHint) {
    formulaHint.textContent = `Available ${fmtINR(availVal)} • Stored Debt ${fmtINR(usedVal)}`;
  }

  const overpaidHint = document.getElementById('ccOverpaidHint');
  if (overpaidHint) {
    const overpaid = liveStats?.creditBalance > 0;
    overpaidHint.textContent = overpaid
      ? `Card currently has a credit/overpayment balance of +${fmtINR(liveStats.creditBalance)}. Entering a Used Limit will overwrite its opening balance.`
      : '';
    setVisible(overpaidHint, Boolean(overpaid));
  }
}

function updateCardLimitLockUI() {
  const editId = document.getElementById('accEditId')?.value || '';
  const existing = editId ? state.accounts.find(a => a.id === editId) : null;
  const isExistingCard = Boolean(existing && isCreditCard(existing));
  const unlocked = !isExistingCard || state.unlockedCardLimitAccId === editId;
  setVisible(document.getElementById('accLimitLockedBox'), isExistingCard && !unlocked);
  setVisible(document.getElementById('accCreditLimitWrap'), unlocked);
  if (isExistingCard && !unlocked) {
    const valEl = document.getElementById('accLimitLockedVal');
    if (valEl) valEl.textContent = fmtINR(existing.creditLimit || 0);
  }
  updateCardCreditHints();
}

function renderTxCategoryGrid() {
  const g = document.getElementById('txCategoryGrid');
  const allowed = CATEGORIES.filter(c => c.type === (state.txModalType === 'income' ? 'income' : 'expense'));
  if (!allowed.some(c => c.id === state.txModalCategory)) state.txModalCategory = allowed[0].id;
  g.innerHTML = allowed.map(cat => `<button type="button" data-pick-cat="${escapeHtml(cat.id)}" class="tx-cat-btn ${state.txModalCategory === cat.id ? 'is-active' : ''}"><span class="tx-cat-btn__icon" style="background:${cat.color}22;color:${cat.color}"><svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="${cat.icon}"/></svg></span><span class="tx-cat-btn__label">${escapeHtml(cat.label)}</span></button>`).join('');
  g.querySelectorAll('[data-pick-cat]').forEach(b => b.addEventListener('click', () => { state.txModalCategory = b.dataset.pickCat; renderTxCategoryGrid(); }));
}

function updateTransferHintText() {
  const hint = document.getElementById('transferHintBox');
  const toAcc = state.accounts.find(a => a.id === document.getElementById('txToAccount').value);
  if (toAcc && isCreditCard(toAcc)) {
    hint.textContent = 'Counts as a Credit Card Bill Payment — overdrafts are allowed with a 1211 alert and #1 focus badge.';
  } else {
    hint.textContent = 'Self-Transfers move money between your own accounts without inflating Income or Spends.';
  }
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
  if (t) updateTransferHintText();
  else renderTxCategoryGrid();
}

function autoSelectPaymentMethodForAccount(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  const m = document.getElementById('txMethod');
  if (!acc || !m) return;
  if (isCreditCard(acc)) m.value = 'Credit Card';
  else if (acc.type === 'Cash') m.value = 'Cash';
}

function openTxModal(editId = null, prefill = null) {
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

  const opts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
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
    document.getElementById('txModalTitle').textContent = prefill?.modalTitle || 'Log Entry';
    di.value = today;
    const inh = getInheritedAccountId();
    document.getElementById('txAccount').value = prefill?.accountId || inh;
    const fallbackTo = state.accounts.find(a => a.id !== (prefill?.accountId || inh)) || state.accounts[0];
    document.getElementById('txToAccount').value = prefill?.toAccountId || fallbackTo?.id || inh;
    if (prefill?.title) document.getElementById('txTitle').value = prefill.title;
    if (prefill?.amount) document.getElementById('txAmount').value = prefill.amount;
    state.txModalCategory = 'dining';
    setTxModalType(prefill?.type || 'expense');
    if (!prefill?.type) autoSelectPaymentMethodForAccount(document.getElementById('txAccount').value);
  }
  openModal('txModal');
}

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

function syncBankDetailsEditLockUI(acc = null, preloadedSecrets = null) {
  const lb = document.getElementById('accBankLockedBox');
  const fw = document.getElementById('accBankFieldsWrap');
  const ac = document.getElementById('accNumber');
  const ifsc = document.getElementById('accIfsc');
  const br = document.getElementById('accBranch');
  const vaultStatus = document.getElementById('accBankVaultStatus');

  if (!acc) {
    state.unlockedEditAccId = null;
    setVisible(lb, false); setVisible(fw, true);
    if (vaultStatus) { vaultStatus.textContent = ''; setVisible(vaultStatus, false); }
    ac.value = ''; ifsc.value = ''; br.value = '';
    return;
  }

  if (state.unlockedEditAccId === acc.id) {
    setVisible(lb, false); setVisible(fw, true);
    ac.value = preloadedSecrets?.accountNumber || '';
    ifsc.value = preloadedSecrets?.ifscCode || '';
    br.value = preloadedSecrets?.branch || '';
    if (vaultStatus) { vaultStatus.textContent = 'Vault unlocked for this edit session.'; setVisible(vaultStatus, true); }
  } else {
    ac.value = ''; ifsc.value = ''; br.value = '';
    const m = getAccountMask(acc);
    document.getElementById('accBankLockedHint').textContent = m ? `A/C ${m} • Locked` : 'Protected bank details';
    if (vaultStatus) { vaultStatus.textContent = ''; setVisible(vaultStatus, false); }
    setVisible(lb, true); setVisible(fw, false);
  }
}

function populateAccountEditForm(acc, unlockedSecrets = null) {
  const st = computeAccountLiveStats(acc.id);
  document.getElementById('accEditId').value = acc.id;
  document.getElementById('accName').value = acc.name;
  document.getElementById('accType').value = acc.type || 'Savings';
  document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`;
  document.getElementById('accSubmitBtn').textContent = 'Save Changes';
  setVisible(document.getElementById('resetAccFormBtn'), true);

  state.accFormLogo = acc.bankLogo || (isCreditCard(acc) ? 'card' : 'none');
  state.accFormColor = getAccountColor(acc);
  state.accLogoManualOverride = true;
  state.accColorManualOverride = true;
  state.unlockedCardLimitAccId = null;
  renderLogoAndColorPickers();

  if (isCreditCard(acc)) {
    const cs = computeCreditCardStats(acc);
    document.getElementById('accCardLast4').value = acc.cardLast4 || '';
    document.getElementById('accCreditLimit').value = cs.limit || 0;
    document.getElementById('accCardUsed').value = cs.creditBalance > 0 ? '' : cs.used;
    document.getElementById('accCardUsed').placeholder = cs.creditBalance > 0 ? `Overpaid +${fmtINR(cs.creditBalance)}` : '0.00';
  } else {
    document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? st.current : st.opening;
  }

  state.unlockedEditAccId = unlockedSecrets ? acc.id : null;
  syncAccountTypePanels();
  syncBankDetailsEditLockUI(isCreditCard(acc) ? null : acc, unlockedSecrets);
  updateAccountBalanceFormulaPreview();
  updateCardCreditHints();
}

function resetAccountForm() {
  document.getElementById('accountForm').reset();
  document.getElementById('accEditId').value = '';
  document.getElementById('accFormHeading').textContent = 'Add New Account';
  document.getElementById('accSubmitBtn').textContent = 'Add Account';
  const usedInp = document.getElementById('accCardUsed');
  if (usedInp) usedInp.placeholder = '0.00';
  setVisible(document.getElementById('resetAccFormBtn'), false);
  state.accFormLogo = 'none';
  state.accFormColor = '#3B82F6';
  state.accLogoManualOverride = false;
  state.accColorManualOverride = false;
  state.unlockedEditAccId = null;
  state.unlockedCardLimitAccId = null;
  renderLogoAndColorPickers();
  syncAccountTypePanels();
  syncBankDetailsEditLockUI(null);
  setAccBalanceMode('opening');
  updateCardCreditHints();
}

function renderAccountsManagerList() {
  const list = document.getElementById('accountsManagerList');
  if (!list) return;
  if (!state.accounts.length) {
    list.innerHTML = `<div class="empty-box"><p>No accounts added yet.</p></div>`;
    return;
  }

  list.innerHTML = state.accounts.map(acc => {
    const isCard = isCreditCard(acc);
    const m = getAccountMask(acc);
    const sub = isCard
      ? (() => {
          const cs = computeCreditCardStats(acc);
          return cs.creditBalance > 0
            ? `Credit: <strong class="text-income">+${fmtINR(cs.creditBalance)}</strong> • Limit ${fmtINR(cs.limit)}`
            : `Due: <strong class="text-expense">${fmtINR(cs.used)}</strong> • ${cs.overBy > 0 ? `<span class="text-expense">Over ${fmtINR(cs.overBy)}</span>` : `${fmtINR(cs.available, true)} avail`} / ${fmtINR(cs.limit, true)}`;
        })()
      : (() => {
          const st = computeAccountLiveStats(acc.id);
          return `Live: <strong class="${st.current < 0 ? 'text-expense' : ''}">${fmtINR(st.current)}</strong> • Opening: ${fmtINR(st.opening)}`;
        })();

    const actionBtn = isCard
      ? `<button type="button" data-pay-card="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Pay Bill</button>`
      : (hasAnySecretsFlag(acc) ? `<button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm">Details</button>` : '');

    return `<div class="acc-item"><div class="acc-item__left">${buildBankBadgeHtml(acc, 'bank-badge--lg')}<div class="min-w-0"><div class="acc-item__title-row"><span class="acc-item__name">${escapeHtml(acc.name)}</span><span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>${m ? `<span class="acc-item__mask">${escapeHtml(m)}</span>` : ''}</div><div class="acc-item__sub">${sub}</div></div></div><div class="acc-item__actions">${actionBtn}<button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button><button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button></div></div>`;
  }).join('');
  bindBankLogoFallbacks(list);

  list.querySelectorAll('[data-pay-card]').forEach(b => b.addEventListener('click', () => {
    const card = state.accounts.find(x => x.id === b.dataset.payCard);
    if (!card) return;
    const cs = computeCreditCardStats(card);
    closeModal('accountsModal');
    openTxModal(null, {
      modalTitle: `Pay ${card.name} Bill`,
      type: 'transfer',
      accountId: getBankAccounts()[0]?.id || getDefaultAccountId(),
      toAccountId: card.id,
      amount: cs.used > 0 ? cs.used : '',
      title: `${card.name} Bill Payment`,
    });
  }));

  list.querySelectorAll('[data-view-bank]').forEach(b => b.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === b.dataset.viewBank);
    if (a) requestPasswordConfirmation(`Enter password to view details for ${a.name}.`, () => openUnlockedBankDetailsModal(a.id));
  }));

  list.querySelectorAll('[data-edit-acc]').forEach(b => b.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === b.dataset.editAcc);
    if (a) populateAccountEditForm(a, null);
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

function openAccountsModal(defaultType = null) {
  setVisible(document.getElementById('deleteAccountGuard'), false);
  state.pendingDeleteAccId = null;
  resetAccountForm();
  if (defaultType) {
    document.getElementById('accType').value = defaultType;
    if (defaultType === 'Credit Card') {
      state.accFormLogo = 'card';
      state.accFormColor = '#8B5CF6';
      renderLogoAndColorPickers();
    }
    syncAccountTypePanels();
  }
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
   12. SMART SMS IMPORT & CSV EXPORT
   ============================================================================ */
function extractLocalDateFromSms(line, fallbackYMD) {
  const iso = line.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (iso) return iso[0] > fallbackYMD ? fallbackYMD : iso[0];
  const dmy = line.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
  if (dmy) {
    const day = Number(dmy[1]), mon = Number(dmy[2]);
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
    const m = line.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i) || sanitized.match(/\b([0-9,]+(?:\.[0-9]{1,2})?)\b/);
    const amount = m ? Number(m[1].replace(/,/g, '')) : 0;
    if (!amount || amount <= 0) return;
    const isInc = /\b(credited|received|salary|refund|cashback|deposit|cr\b|income)\b/i.test(line);
    const date = extractLocalDateFromSms(line, today);
    const method = /upi|gpay|phonepe|paytm|bhim/i.test(line) ? 'UPI'
      : /credit card|cc\b/i.test(line) ? 'Credit Card'
      : /debit card|dc\b/i.test(line) ? 'Debit Card'
      : /neft|imps|rtgs/i.test(line) ? 'NetBanking'
      : /cash/i.test(line) ? 'Cash' : 'UPI';
    const title = line
      .replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/ig, ' ')
      .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/ig, ' ')
      .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
      .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
      .replace(/\b(?:debited|credited|spent|paid|received|via|from|to|on|at|a\/c|upi|neft|imps)\b/ig, ' ')
      .replace(/\s+/g, ' ').trim().slice(0, 60) || (isInc ? 'Detected Credit' : 'Detected Spend');
    parsed.push({ uid: `s_${idx}_${Date.now()}`, selected: true, date, title, type: isInc ? 'income' : 'expense', amount, category: guessCategoryFromText(line, isInc), method });
  });
  if (!parsed.length) return showToast('No valid amounts detected.', 'error');
  state.stagedSmsEntries = parsed;
  const w = document.getElementById('stagedSmsWrap');
  const l = document.getElementById('stagedSmsList');
  setVisible(w, true);
  l.innerHTML = parsed.map((it, i) => `<label class="sms-staged-row"><div class="sms-staged-row__left"><input type="checkbox" data-stage-idx="${i}" checked class="accent-saffron"/><div class="min-w-0"><div class="sms-staged-row__title">${escapeHtml(it.title)}</div><div class="sms-staged-row__meta">${escapeHtml(CATEGORY_MAP[it.category]?.label || it.category)} &bull; ${escapeHtml(it.method)} &bull; ${escapeHtml(it.date)}</div></div></div><span class="sms-staged-row__amt ${it.type === 'income' ? 'text-income' : 'text-expense'}">${it.type === 'income' ? '+' : '-'}${fmtINR(it.amount)}</span></label>`).join('');
  l.querySelectorAll('[data-stage-idx]').forEach(cb => cb.addEventListener('change', () => { state.stagedSmsEntries[Number(cb.dataset.stageIdx)].selected = cb.checked; }));
}

function exportScopedCsv() {
  if (!state.computed) return;
  const rowsData = getFilteredLedgerTxs(state.computed);
  if (!rowsData.length) return showToast('No transactions to export.', 'error');
  const map = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
  const csv = [
    ['Date', 'Title', 'Type', 'Amount_INR', 'Category', 'Account', 'To_Account', 'Method', 'Notes'].join(','),
    ...rowsData.map(t => [t.date, t.title, t.type, t.amount, t.type === 'transfer' ? 'Self-Transfer' : (CATEGORY_MAP[t.category]?.label || t.category), map[resolveAccountId(t)] || '', t.type === 'transfer' ? (map[t.toAccountId] || '') : '', t.method || '', t.notes || ''].map(cell).join(',')),
  ].join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url; a.download = `ledgercloud_${state.ledgerId || 'export'}_${todayLocalYMD()}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'} to CSV.`);
}

/* ============================================================================
   13. SWIPE SCRUBBER BINDER & EVENT WIRING
   ============================================================================ */
function bindHorizontalScrubber(containerId, getMeta, applyFrame, animateTo, getCurIdx, setAnimNull, cancelAnim) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let pointerId = null, startX = 0, startY = 0, startTx = 0, moved = false, lastX = 0, lastT = 0, velX = 0;

  el.addEventListener('pointerdown', e => {
    const m = getMeta();
    if (!m) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    cancelAnim();
    pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; startTx = m.currentTx;
    lastX = e.clientX; lastT = performance.now(); velX = 0; moved = false;
    if (e.pointerType === 'mouse') { el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {} }
  });

  el.addEventListener('pointermove', e => {
    if (pointerId !== e.pointerId) return;
    const m = getMeta(); if (!m) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved) {
      if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
      if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.2) { pointerId = null; return; }
      moved = true; el.classList.add('is-dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {}
    }
    const now = performance.now();
    const scale = m.W / Math.max(1, el.getBoundingClientRect().width);
    velX = ((e.clientX - lastX) * scale) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    let rawTx = startTx + dx * scale;
    if (rawTx > m.maxTx) rawTx = m.maxTx + (rawTx - m.maxTx) * 0.25;
    else if (rawTx < m.minTx) rawTx = m.minTx + (rawTx - m.minTx) * 0.25;
    applyFrame(rawTx, false);
  });

  const end = e => {
    if (pointerId !== e.pointerId) return;
    const wasDrag = moved;
    pointerId = null; moved = false; el.classList.remove('is-dragging');
    try { el.releasePointerCapture(e.pointerId); } catch (_) {}
    const m = getMeta(); if (!m) return;
    const len = (m.pts || m.buckets).length;
    if (!wasDrag) {
      const rect = el.getBoundingClientRect();
      const tapX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * m.W;
      animateTo(Math.round((tapX - m.currentTx) / m.spacing), 240);
      return;
    }
    const proj = Math.max(m.minTx, Math.min(m.maxTx, m.currentTx + velX * 95));
    animateTo(Math.max(0, Math.min(len - 1, Math.round((m.centerX - proj) / m.spacing))), 240);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);

  el.addEventListener('keydown', e => {
    const m = getMeta(); if (!m) return;
    const len = (m.pts || m.buckets).length;
    const cur = getCurIdx() ?? (len - 1);
    if (e.key === 'ArrowLeft' && cur > 0) { e.preventDefault(); animateTo(cur - 1, 200); }
    else if (e.key === 'ArrowRight' && cur < len - 1) { e.preventDefault(); animateTo(cur + 1, 200); }
  });

  let wt = null;
  el.addEventListener('wheel', e => {
    const m = getMeta();
    if (!m || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    cancelAnim();
    applyFrame(Math.max(m.minTx, Math.min(m.maxTx, m.currentTx - e.deltaX * 0.7)), false);
    clearTimeout(wt);
    wt = setTimeout(() => animateTo(Math.round((m.centerX - m.currentTx) / m.spacing), 200), 110);
  }, { passive: false });
}

function wireEvents() {
  // Auth
  document.getElementById('authLedgerId')?.addEventListener('input', e => {
    const r = e.target.value.trim().toLowerCase().replace(/@ledger\.com$/, '');
    document.getElementById('authEmailPreview').textContent = r ? `Will sign in as ${r}@${LEDGER_EMAIL_DOMAIN}` : 'e.g. aarav → aarav@ledger.com';
  });
  document.getElementById('togglePasswordBtn')?.addEventListener('click', e => {
    const i = document.getElementById('authPassword');
    const show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-pressed', String(show));
  });
  document.getElementById('authForm')?.addEventListener('submit', handleAuthSubmit);
  document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
  document.getElementById('signOutBtnMobile')?.addEventListener('click', handleSignOut);
  document.getElementById('emptyStartAccBtn')?.addEventListener('click', () => openAccountsModal());

  // Scopes & Granularity
  document.getElementById('chartAccountSelect')?.addEventListener('change', e => {
    state.selectedAccountId = e.target.value;
    state.hoveredAccountLineId = null; state.pinnedAccountLineId = null;
    state.lastScrubIdx = -1; state.pinnedScrubIdx = null;
    renderAll();
  });
  document.getElementById('cardChartScopeSelect')?.addEventListener('change', e => {
    state.selectedCardId = e.target.value;
    state.hoveredCardLineId = null; state.pinnedCardLineId = null;
    state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null;
    renderAll();
  });
  document.querySelectorAll('.granularity-btn').forEach(b => b.addEventListener('click', () => {
    state.granularity = b.dataset.granularity;
    state.lastScrubIdx = -1; state.pinnedScrubIdx = null;
    state.lastInOutScrubIdx = -1; state.pinnedInOutIdx = null;
    state.lastCardScrubIdx = -1; state.pinnedCardScrubIdx = null;
    renderAll();
  }));
  document.querySelectorAll('.cc-scale-btn').forEach(b => b.addEventListener('click', () => {
    state.cardChartScale = b.dataset.ccScale;
    syncMasterScopeControls();
    if (state.computed) renderCreditCardsChart(state.computed);
  }));
  document.getElementById('cardChartAddBtn')?.addEventListener('click', () => openAccountsModal('Credit Card'));
  document.getElementById('cardChartPayBillBtn')?.addEventListener('click', () => {
    const card = state.accounts.find(a => a.id === state.selectedCardId && isCreditCard(a));
    if (!card) return;
    const cs = computeCreditCardStats(card);
    openTxModal(null, {
      modalTitle: `Pay ${card.name} Bill`,
      type: 'transfer',
      accountId: getBankAccounts()[0]?.id || getDefaultAccountId(),
      toAccountId: card.id,
      amount: cs.used > 0 ? cs.used : '',
      title: `${card.name} Bill Payment`,
    });
  });

  bindHorizontalScrubber('balanceChartContainer', () => document.getElementById('balanceChartContainer')?._chartMeta, (tx, f) => applyChartSlideFrame(tx, f, true), animateChartToIndex, () => state.pinnedScrubIdx, () => { state.snapAnimId = null; }, () => { if (state.snapAnimId) { cancelAnimationFrame(state.snapAnimId); state.snapAnimId = null; } });
  bindHorizontalScrubber('inOutChartContainer', () => document.getElementById('inOutChartContainer')?._ioMeta, applyInOutSlideFrame, animateInOutToIndex, () => state.pinnedInOutIdx, () => { state.inOutSnapAnimId = null; }, () => { if (state.inOutSnapAnimId) { cancelAnimationFrame(state.inOutSnapAnimId); state.inOutSnapAnimId = null; } });
  bindHorizontalScrubber('cardChartContainer', () => document.getElementById('cardChartContainer')?._cardMeta, applyCardSlideFrame, animateCardToIndex, () => state.pinnedCardScrubIdx, () => { state.cardSnapAnimId = null; }, () => { if (state.cardSnapAnimId) { cancelAnimationFrame(state.cardSnapAnimId); state.cardSnapAnimId = null; } });

  if (typeof ResizeObserver !== 'undefined') {
    let raf;
    const ro = new ResizeObserver(() => {
      if (!state.computed) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        renderBalanceTrendChart(state.computed);
        renderInOutBarChart(state.computed);
        renderCreditCardsChart(state.computed);
      });
    });
    const bEl = document.getElementById('balanceChartContainer');
    const ioEl = document.getElementById('inOutChartContainer');
    const ccEl = document.getElementById('cardChartContainer');
    if (bEl) ro.observe(bEl);
    if (ioEl) ro.observe(ioEl);
    if (ccEl) ro.observe(ccEl);
  }

  // Smart SMS Import Drawer
  const toggleSms = forceOpen => {
    const d = document.getElementById('smsImportDrawer');
    if (!d) return;
    const o = typeof forceOpen === 'boolean' ? forceOpen : !d.classList.contains('open');
    d.classList.toggle('open', o);
    d.setAttribute('aria-hidden', String(!o));
    document.getElementById('toggleSmsImportBtn')?.setAttribute('aria-expanded', String(o));
    if (o) syncMasterScopeControls();
  };
  document.getElementById('toggleSmsImportBtn')?.addEventListener('click', () => toggleSms());
  document.getElementById('closeSmsImportBtn')?.addEventListener('click', () => toggleSms(false));
  document.getElementById('runSmsImportBtn')?.addEventListener('click', runSmsImportParse);
  document.getElementById('discardStagedBtn')?.addEventListener('click', () => { state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false); });
  document.getElementById('commitStagedBtn')?.addEventListener('click', async () => {
    if (!state.accounts.length) return openAccountsModal();
    const picked = state.stagedSmsEntries.filter(i => i.selected && i.amount > 0);
    if (!picked.length) return showToast('Select at least one entry.', 'error');
    const targetAcc = document.getElementById('smsImportAccountSelect').value || getInheritedAccountId();
    const btn = document.getElementById('commitStagedBtn');
    btn.disabled = true; btn.textContent = 'Importing…';
    try {
      await saveTransactionsBatch(picked.map((it, i) => ({ ...it, id: `tx_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`, accountId: targetAcc, notes: 'Imported via SMS' })));
      state.stagedSmsEntries = []; setVisible(document.getElementById('stagedSmsWrap'), false);
      document.getElementById('smsImportInput').value = ''; toggleSms(false);
      showToast(`Imported ${picked.length} entr${picked.length === 1 ? 'y' : 'ies'}.`);
    } catch (err) {
      showToast(`Import failed: ${err?.message || 'Try again.'}`, 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Import Selected';
    }
  });

  // Main Buttons & Filters
  document.getElementById('openAddTxBtn')?.addEventListener('click', () => openTxModal());
  document.getElementById('openAccountsModalBtn')?.addEventListener('click', () => openAccountsModal());
  document.getElementById('openBudgetsModalBtn')?.addEventListener('click', openBudgetsModal);
  document.getElementById('exportCsvBtn')?.addEventListener('click', exportScopedCsv);
  const clr = () => { state.selectedCategoryFilter = null; renderAll(); };
  document.getElementById('clearCategoryFilterBtn')?.addEventListener('click', clr);
  document.getElementById('donutClearFilterBtn')?.addEventListener('click', clr);
  document.querySelectorAll('.ledger-type-btn').forEach(b => b.addEventListener('click', () => { state.ledgerTypeFilter = b.dataset.ledgerType; renderAll(); }));
  document.getElementById('ledgerSearchInput')?.addEventListener('input', e => { state.ledgerSearch = e.target.value; if (state.computed) renderLedger(state.computed); });

  // Modals
  document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
  ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => { if (e.target.id === id) closeModal(id); });
  });
  document.addEventListener('keydown', e => {
    if (!state.modalStack.length) return;
    const top = state.modalStack[state.modalStack.length - 1];
    if (e.key === 'Escape') { closeModal(top.id); return; }
    if (e.key === 'Tab') {
      const modalEl = document.getElementById(top.id);
      const focusables = modalEl ? getFocusableElements(modalEl) : [];
      if (!focusables.length) return;
      if (e.shiftKey && document.activeElement === focusables[0]) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === focusables[focusables.length - 1]) { e.preventDefault(); focusables[0].focus(); }
    }
  });

  document.getElementById('confirmPasswordForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const pwd = document.getElementById('confirmPasswordInput').value;
    const err = document.getElementById('confirmPasswordError');
    const btn = document.getElementById('confirmPasswordSubmitBtn');
    if (!pwd) { err.textContent = 'Enter your password.'; setVisible(err, true); return; }
    if (!state.user?.email) { err.textContent = 'Session expired. Please sign in again.'; setVisible(err, true); return; }
    btn.disabled = true; btn.textContent = 'Verifying…';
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
      btn.disabled = false; btn.textContent = 'Verify';
    }
  });

  document.getElementById('bankDetailsEditBtn')?.addEventListener('click', async () => {
    const a = state.accounts.find(x => x.id === state.viewingBankAccId);
    closeModal('bankDetailsModal');
    if (a) {
      const secrets = await fetchAccountSecretsOnDemand(a.id).catch(() => ({}));
      populateAccountEditForm(a, secrets);
    }
  });

  document.getElementById('unlockEditBankDetailsBtn')?.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
    if (!a) return;
    requestPasswordConfirmation(`Enter password to edit details for ${a.name}.`, async () => {
      try {
        const secrets = await fetchAccountSecretsOnDemand(a.id);
        state.unlockedEditAccId = a.id;
        syncBankDetailsEditLockUI(a, secrets);
      } catch (err) {
        showToast(`Could not unlock details: ${err?.message || 'Permission denied.'}`, 'error');
      }
    });
  });

  document.getElementById('unlockCardLimitBtn')?.addEventListener('click', () => {
    const a = state.accounts.find(x => x.id === document.getElementById('accEditId').value);
    if (!a) return;
    requestPasswordConfirmation(`Enter password to edit Max Limit for ${a.name}.`, () => {
      state.unlockedCardLimitAccId = a.id;
      updateCardLimitLockUI();
      document.getElementById('accCreditLimit')?.focus();
    });
  });

  document.querySelectorAll('.tx-type-tab').forEach(b => b.addEventListener('click', () => setTxModalType(b.dataset.txType)));
  document.getElementById('txAccount')?.addEventListener('change', e => {
    if (state.txModalType !== 'transfer') autoSelectPaymentMethodForAccount(e.target.value);
  });
  document.getElementById('txToAccount')?.addEventListener('change', () => {
    if (state.txModalType === 'transfer') updateTransferHintText();
  });

  document.getElementById('accIfsc')?.addEventListener('input', e => {
    const prefix = e.target.value.trim().toUpperCase().slice(0, 4);
    const match = IFSC_PREFIX_MAP[prefix];
    if (!match) return;
    let changed = false;
    if (!state.accLogoManualOverride) { state.accFormLogo = match.id; changed = true; }
    if (!state.accColorManualOverride) { state.accFormColor = match.defaultColor; changed = true; }
    if (changed) renderLogoAndColorPickers();
  });

  document.getElementById('accColorCustom')?.addEventListener('input', e => {
    state.accFormColor = e.target.value;
    state.accColorManualOverride = true;
    renderLogoAndColorPickers();
  });

  // Transaction Form Submit (T-004: allow overdraft bill-pay transfers with 1211 alert)
  document.getElementById('txForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const amount = Number(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value;
    const title = document.getElementById('txTitle').value.trim();
    const accountId = document.getElementById('txAccount').value;
    const toAccountId = document.getElementById('txToAccount').value;
    if (!amount || amount <= 0 || !date || !title) return showToast('Fill amount, date, and description.', 'error');
    if (date > todayLocalYMD()) return showToast('Date cannot be in the future.', 'error');
    if (state.txModalType === 'transfer' && (state.accounts.length < 2 || accountId === toAccountId)) return showToast('Choose two different accounts.', 'error');

    const editId = document.getElementById('txEditId').value;
    const srcAcc = state.accounts.find(a => a.id === accountId);
    const dstAcc = state.accounts.find(a => a.id === toAccountId);
    let projectedSrcBalance = null;

    if (state.txModalType === 'transfer' && srcAcc && !isCreditCard(srcAcc)) {
      const currentSrcBal = computeAccountLiveStats(accountId).current;
      const oldTx = editId ? state.transactions.find(t => t.id === editId) : null;
      const oldDelta = oldTx ? getTxDeltaForAccount(oldTx, accountId) : 0;
      const newDelta = -Math.abs(amount) + (accountId === toAccountId ? Math.abs(amount) : 0);
      projectedSrcBalance = currentSrcBal - oldDelta + newDelta;
    }

    const btn = document.getElementById('txSubmitBtn');
    btn.disabled = true; btn.textContent = 'Saving…';
    try {
      await saveTransaction({
        id: editId || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        date, title, type: state.txModalType, amount,
        category: state.txModalCategory, accountId,
        toAccountId: state.txModalType === 'transfer' ? toAccountId : null,
        method: document.getElementById('txMethod').value,
        notes: document.getElementById('txNotes').value.trim(),
      });
      closeModal('txModal');

      if (projectedSrcBalance !== null && projectedSrcBalance < 0) {
        state.overdraftAlertAccountIds[accountId] = true;
        const isCardBill = Boolean(dstAcc && isCreditCard(dstAcc));
        showToast(
          `Alert 1211: ${srcAcc.name} overdrafted to ${fmtINR(projectedSrcBalance)} after ${isCardBill ? `${dstAcc.name} bill payment` : 'transfer'}. Ranked #1 with red glow.`,
          'error'
        );
        renderAccountsStrip();
      } else {
        showToast(editId ? 'Entry updated.' : 'Entry logged.');
      }
    } catch (err) {
      showToast(`Save failed: ${err?.message || 'Try again.'}`, 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Save Entry';
    }
  });

  document.getElementById('confirmDeleteTxBtn')?.addEventListener('click', async () => {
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

  // Account Form Events (T-005 credit card live hints & persistence)
  document.getElementById('accType')?.addEventListener('change', () => {
    const t = document.getElementById('accType').value;
    if (!state.accLogoManualOverride) {
      state.accFormLogo = t === 'Credit Card' ? 'card' : t === 'Cash' ? 'cash' : 'none';
      if (!state.accColorManualOverride) state.accFormColor = BANK_LOGO_MAP[state.accFormLogo]?.defaultColor || '#3B82F6';
      renderLogoAndColorPickers();
    }
    syncAccountTypePanels();
  });
  document.querySelectorAll('.bal-mode-btn').forEach(b => b.addEventListener('click', () => setAccBalanceMode(b.dataset.balMode)));
  document.getElementById('accBalanceInput')?.addEventListener('input', updateAccountBalanceFormulaPreview);
  document.getElementById('accCreditLimit')?.addEventListener('input', updateCardCreditHints);
  document.getElementById('accCardUsed')?.addEventListener('input', updateCardCreditHints);
  document.getElementById('resetAccFormBtn')?.addEventListener('click', resetAccountForm);

  document.getElementById('accountForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('accName').value.trim();
    const type = document.getElementById('accType').value;
    if (!name) return showToast('Enter an account or card name.', 'error');

    const editId = document.getElementById('accEditId').value;
    const existing = editId ? state.accounts.find(a => a.id === editId) : null;
    const st = editId ? computeAccountLiveStats(editId) : { net: 0 };
    const isCard = type === 'Credit Card';

    let openingBalance = 0;
    let creditLimit = 0;
    let cardLast4 = '';
    let secretInput = null;

    if (isCard) {
      cardLast4 = document.getElementById('accCardLast4').value.replace(/\D/g, '').slice(-4);
      const rawUsed = document.getElementById('accCardUsed').value.trim();
      const canSaveLimit = !existing || !isCreditCard(existing) || state.unlockedCardLimitAccId === editId;
      creditLimit = canSaveLimit ? Math.max(0, Number(document.getElementById('accCreditLimit').value) || 0) : (Number(existing.creditLimit) || 0);
      if (rawUsed === '' && existing) {
        openingBalance = Number(existing.openingBalance) || 0;
      } else {
        const usedVal = Math.max(0, Number(rawUsed) || 0);
        openingBalance = -usedVal - st.net;
      }
    } else {
      const rawBal = document.getElementById('accBalanceInput').value.trim();
      const entered = Number(rawBal);
      if (rawBal === '' || isNaN(entered)) return showToast('Enter a valid balance.', 'error');
      openingBalance = state.accBalanceMode === 'current' ? entered - st.net : entered;

      const canSaveSecrets = !editId || state.unlockedEditAccId === editId;
      if (canSaveSecrets) {
        const ifscVal = document.getElementById('accIfsc').value.trim().toUpperCase();
        if (ifscVal && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscVal)) {
          return showToast('Enter a valid 11-character IFSC code (e.g., HDFC0000123).', 'error');
        }
        secretInput = {
          accountNumber: document.getElementById('accNumber').value.trim(),
          ifscCode: ifscVal,
          branch: document.getElementById('accBranch').value.trim(),
        };
      }
    }

    const changingExistingLimit = Boolean(
      isCard && existing && isCreditCard(existing)
      && Math.abs(creditLimit - Math.max(0, Number(existing.creditLimit) || 0)) > 0.001
    );

    const runSave = async () => {
      const btn = document.getElementById('accSubmitBtn');
      btn.disabled = true; btn.textContent = 'Saving…';
      try {
        await saveAccount({
          id: editId || `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name, type, openingBalance,
          createdAt: existing?.createdAt || Date.now(),
          color: state.accFormColor,
          bankLogo: state.accFormLogo,
          creditLimit, cardLast4,
        }, secretInput);
        resetAccountForm();
        renderAccountsManagerList();
        showToast(editId ? 'Account updated.' : `Added "${name}".`);
      } catch (err) {
        if (err?.code === 'permission-denied' && changingExistingLimit) {
          requestPasswordConfirmation('Confirm your password to update this card\'s Max Limit.', runSave);
          return;
        }
        showToast(`Account save failed: ${err?.message || 'Try again.'}`, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = document.getElementById('accEditId').value ? 'Save Changes' : 'Add Account';
      }
    };

    if (changingExistingLimit && !isClientReauthFresh()) {
      requestPasswordConfirmation('Confirm your password to update this card\'s Max Limit.', runSave);
      return;
    }

    await runSave();
  });

  document.getElementById('cancelDeleteAccBtn')?.addEventListener('click', () => {
    state.pendingDeleteAccId = null;
    setVisible(document.getElementById('deleteAccountGuard'), false);
  });

  document.getElementById('confirmDeleteAccBtn')?.addEventListener('click', async () => {
    const id = state.pendingDeleteAccId;
    const target = document.getElementById('reassignTargetSelect').value || null;
    if (!id) return;
    const btn = document.getElementById('confirmDeleteAccBtn');
    btn.disabled = true; btn.textContent = 'Removing…';
    try {
      await deleteAccountWithReassign(id, target);
      if (document.getElementById('accEditId').value === id) resetAccountForm();
      state.pendingDeleteAccId = null;
      setVisible(document.getElementById('deleteAccountGuard'), false);
      renderAccountsManagerList();
      showToast('Account removed.');
    } catch (err) {
      showToast(`Could not remove account: ${err?.message || 'Try again.'}`, 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Confirm Delete';
    }
  });

  // Budgets Form
  document.getElementById('budgetsForm')?.addEventListener('submit', async e => {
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

function bootApp() {
  initFirebaseApp();
  try {
    wireEvents();
  } catch (err) {
    console.error('LedgerCloud wireEvents error:', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootApp);
} else {
  bootApp();
}







