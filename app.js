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
  setDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

/* ============================================================================
   FIREBASE PROJECT CONFIG (Auth + Firestore Only)
   ============================================================================ */
const MANUAL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBlW4SCNoLwDgR3VKlc91xO1AXmVS4VHnI",
  authDomain: "loyalty-4ddb6.firebaseapp.com",
  projectId: "loyalty-4ddb6",
  appId: "1:879319908945:web:1c4d9953b5cc306ba16e70",
};

const LEDGER_APP_ID = "ledgercloud-app";
const LEDGER_EMAIL_DOMAIN = "ledger.com";

/* ============================================================================
   1. 22-HUE HARMONIZED CATEGORY PALETTE & INLINE SVG ICONS
   ============================================================================ */
const CATEGORIES = [
  // 17 Spend Categories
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

  // 5 Income Categories
  { id: 'salary',        label: 'Salary',             type: 'income',  color: '#10B981', icon: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2' },
  { id: 'freelance',     label: 'Freelance',          type: 'income',  color: '#34D399', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
  { id: 'investments',   label: 'Dividends',          type: 'income',  color: '#2DD4BF', icon: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6' },
  { id: 'cashback',      label: 'Refunds & Cashback', type: 'income',  color: '#A3E635', icon: 'M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15' },
  { id: 'other_income',  label: 'Other Income',       type: 'income',  color: '#4ADE80', icon: 'M12 5v14M5 12h14' },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

/* ============================================================================
   2. DOM VISIBILITY, IST-SAFE DATE & FORMATTING HELPERS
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
  if (parts.length !== 3 || parts.some(isNaN)) return new Date();
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toLocalYMD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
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

function maskAccountNumber(raw) {
  const clean = String(raw ?? '').replace(/[\s-]+/g, '').trim();
  if (!clean) return '';
  if (clean.length <= 4) return 'xxxx';
  return `xxx${clean.slice(-4)}`;
}

function formatAccountDisplayName(acc) {
  if (!acc) return 'Account';
  const masked = maskAccountNumber(acc.accountNumber);
  return masked ? `${acc.name} (${masked})` : acc.name;
}

function hasSensitiveBankDetails(acc) {
  return Boolean(acc && (acc.accountNumber || acc.ifscCode || acc.branch));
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
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`${label} copied.`);
  } catch (_) {
    showToast('Could not copy to clipboard.', 'error');
  } finally {
    ta.remove();
  }
}

function showToast(message, variant = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${variant === 'error' ? 'toast--error' : 'toast--success'}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(() => el.remove(), 220);
  }, 3200);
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
  pendingDeleteAccId: null,
  pendingDeleteTxId: null,
  unlockedEditAccId: null,
  viewingBankAccId: null,
  pendingPasswordCallback: null,
  stagedSmsEntries: [],

  computed: null,
  lastScrubIdx: -1,
  pinnedScrubIdx: null,
  modalStack: [],
};

/* ============================================================================
   4. FIREBASE INITIALIZATION & STRICT EMAIL/PASSWORD AUTH
   ============================================================================ */
function setSyncStatus(mode, text) {
  const dot = document.getElementById('syncDot');
  const label = document.getElementById('syncText');
  if (label) label.textContent = text;
  if (dot) {
    dot.className = 'sync-dot ' + (
      mode === 'cloud' ? 'sync-dot--cloud' :
      mode === 'error' ? 'sync-dot--error' :
      'sync-pulse'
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
  else if (cleaned.includes('@')) {
    return { error: `Enter only your Ledger ID — @${LEDGER_EMAIL_DOMAIN} is added automatically.` };
  }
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
      return 'Invalid Ledger ID or password. Please check your credentials and try again.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait a minute and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is disabled in Firebase Console.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for sign-in in Firebase Console.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Firebase. Check your connection.';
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
  state.unsubscribers.forEach(unsub => { try { unsub(); } catch (_) {} });
  state.unsubscribers = [];
}

function handleLoggedOutState() {
  unsubscribeFirestore();
  state.user = null;
  state.ledgerId = '';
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

  const accCol = collection(state.db, 'artifacts', appId, 'users', uid, 'accounts');
  const txCol = collection(state.db, 'artifacts', appId, 'users', uid, 'transactions');
  const budCol = collection(state.db, 'artifacts', appId, 'users', uid, 'budgets');

  const unsubAcc = onSnapshot(accCol, (snap) => {
    state.accountsLoaded = true;
    state.accounts = snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0) || a.id.localeCompare(b.id));

    if (state.selectedAccountId !== 'all' && !state.accounts.some(a => a.id === state.selectedAccountId)) {
      state.selectedAccountId = 'all';
    }
    setSyncStatus('cloud', 'Synced');
    renderAll();
  }, (err) => {
    console.error('Accounts sync error:', err);
    setSyncStatus('error', 'Sync Blocked');
    showToast('Firestore access denied. Publish the latest firestore.rules in Firebase Console.', 'error');
  });

  const unsubTx = onSnapshot(txCol, (snap) => {
    state.transactions = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderAll();
  }, (err) => {
    console.error('Transactions sync error:', err);
    showToast('Transactions sync error. Check Firestore rules.', 'error');
  });

  const unsubBud = onSnapshot(budCol, (snap) => {
    const nextBudgets = {};
    snap.docs.forEach(d => {
      const val = Number(d.data()?.limit);
      if (val > 0) nextBudgets[d.id] = val;
    });
    state.budgets = nextBudgets;
    renderAll();
  }, (err) => {
    console.error('Budgets sync error:', err);
  });

  state.unsubscribers.push(unsubAcc, unsubTx, unsubBud);
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  showAuthError('');

  if (!state.firebaseReady || !state.auth) {
    showAuthError('Firebase is still connecting. Please wait a moment and try again.');
    return;
  }

  const parsed = normalizeLedgerId(document.getElementById('authLedgerId').value);
  const password = document.getElementById('authPassword').value;
  if (parsed.error) return showAuthError(parsed.error);
  if (!password) return showAuthError('Please enter your password.');

  const btn = document.getElementById('authSubmitBtn');
  const spinner = document.getElementById('authSubmitSpinner');
  const label = document.getElementById('authSubmitLabel');
  btn.disabled = true;
  setVisible(spinner, true);
  label.textContent = 'Signing In…';

  try {
    await signInWithEmailAndPassword(state.auth, parsed.email, password);
    showToast(`Signed in as ${parsed.id}.`);
  } catch (err) {
    showAuthError(mapFirebaseAuthError(err));
  } finally {
    btn.disabled = false;
    setVisible(spinner, false);
    label.textContent = 'Sign In';
  }
}

async function handleSignOut() {
  if (!state.auth) return;
  try {
    unsubscribeFirestore();
    await signOut(state.auth);
    showToast('Signed out.');
  } catch (_) {
    showToast('Could not sign out cleanly. Try again.', 'error');
  }
}

/* ============================================================================
   5. CLOUD PERSISTENCE WRAPPERS (Chunked Safe Batches)
   ============================================================================ */
function getDefaultAccountId() {
  return state.accounts[0]?.id || 'default_main';
}

function getInheritedAccountId() {
  if (state.selectedAccountId !== 'all' && state.accounts.some(a => a.id === state.selectedAccountId)) {
    return state.selectedAccountId;
  }
  return getDefaultAccountId();
}

function resolveAccountId(tx) {
  if (tx.accountId && state.accounts.some(a => a.id === tx.accountId)) return tx.accountId;
  return getDefaultAccountId();
}

async function saveAccount(acc) {
  if (!state.user || !state.db) return;
  const payload = {
    name: acc.name,
    type: acc.type,
    openingBalance: Number(acc.openingBalance) || 0,
    createdAt: Number.isInteger(acc.createdAt) ? acc.createdAt : Date.now(),
  };
  const acNo = String(acc.accountNumber ?? '').trim();
  const ifsc = String(acc.ifscCode ?? '').trim().toUpperCase();
  const branch = String(acc.branch ?? '').trim();
  if (acNo) payload.accountNumber = acNo;
  if (ifsc) payload.ifscCode = ifsc;
  if (branch) payload.branch = branch;

  await setDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'accounts', acc.id), payload);
}

async function commitChunkedOps(ops) {
  for (let i = 0; i < ops.length; i += 450) {
    const batch = writeBatch(state.db);
    ops.slice(i, i + 450).forEach(fn => fn(batch));
    await batch.commit();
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
        ops.push(batch => batch.delete(ref));
      } else {
        ops.push(batch => batch.set(ref, {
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

  ops.push(batch => batch.delete(doc(state.db, 'artifacts', state.appId, 'users', uid, 'accounts', deleteId)));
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

async function saveTransactionsBatch(txList) {
  if (!state.user || !state.db || !txList.length) return;
  const uid = state.user.uid;
  const ops = txList.map(tx => {
    const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'transactions', tx.id);
    return batch => batch.set(ref, buildTxPayload(tx));
  });
  await commitChunkedOps(ops);
}

async function deleteTransaction(txId) {
  if (!state.user || !state.db) return;
  await deleteDoc(doc(state.db, 'artifacts', state.appId, 'users', state.user.uid, 'transactions', txId));
}

async function saveBudgetsMap(newBudgets) {
  if (!state.user || !state.db) return;
  const uid = state.user.uid;
  const ops = CATEGORIES.filter(c => c.type !== 'income').map(cat => {
    const ref = doc(state.db, 'artifacts', state.appId, 'users', uid, 'budgets', cat.id);
    const val = Number(newBudgets[cat.id]) || 0;
    return val > 0 ? (batch => batch.set(ref, { limit: val })) : (batch => batch.delete(ref));
  });
  await commitChunkedOps(ops);
}

/* ============================================================================
   6. RECONCILIATION & ANALYTICS ENGINE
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
  if (scopeId === 'all') {
    if (tx.type === 'income') return amt;
    if (tx.type === 'expense') return -amt;
    return 0;
  }
  if (tx.type === 'income' && src === scopeId) return amt;
  if (tx.type === 'expense' && src === scopeId) return -amt;
  if (tx.type === 'transfer') {
    let delta = 0;
    if (src === scopeId) delta -= amt;
    if (tx.toAccountId === scopeId) delta += amt;
    return delta;
  }
  return 0;
}

function isTxInAccountScope(tx, scopeId) {
  if (scopeId === 'all') return true;
  const src = resolveAccountId(tx);
  return src === scopeId || (tx.type === 'transfer' && tx.toAccountId === scopeId);
}

function buildTimeBuckets(granularity) {
  const now = new Date();
  const buckets = [];

  if (granularity === 'day') {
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
  } else if (granularity === 'month') {
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      buckets.push({
        key: `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}`,
        label: start.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
        shortLabel: start.toLocaleDateString('en-IN', { month: 'short' }),
        startYMD: toLocalYMD(start), endYMD: toLocalYMD(end),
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
  const scopeId = state.selectedAccountId;
  const gran = state.granularity;
  const buckets = buildTimeBuckets(gran);
  const rangeName = gran === 'day' ? '14-Day' : gran === 'month' ? '6-Month' : '5-Year';

  const openingBalance = scopeId === 'all'
    ? state.accounts.reduce((sum, a) => sum + (Number(a.openingBalance) || 0), 0)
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
  const currentMonthPrefix = todayLocalYMD().slice(0, 7);
  const currentMonthCategoryTotals = {};
  const timeframeTxs = [];

  state.transactions.forEach(tx => {
    if (!isTxInAccountScope(tx, scopeId)) return;

    const amt = Math.abs(Number(tx.amount) || 0);
    const delta = getTxDeltaForScope(tx, scopeId);
    totalAllTimeNet += delta;

    if (tx.type === 'expense' && (tx.date || '').startsWith(currentMonthPrefix)) {
      const catId = CATEGORY_MAP[tx.category] ? tx.category : 'other';
      currentMonthCategoryTotals[catId] = (currentMonthCategoryTotals[catId] || 0) + amt;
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
          const catId = CATEGORY_MAP[tx.category] ? tx.category : 'other';
          categoryTotals[catId] = (categoryTotals[catId] || 0) + amt;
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
      monthSpend: currentMonthCategoryTotals[id] || 0,
      budget: Number(state.budgets[id]) || 0,
    }))
    .sort((a, b) => b.total - a.total);

  // Auto-clear stale pinned category if it has no spend in the newly selected scope
  if (state.selectedCategoryFilter && !rankedCategories.some(c => c.id === state.selectedCategoryFilter)) {
    state.selectedCategoryFilter = null;
  }

  const snapshot = {
    scopeId,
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
    rankedCategories,
    scopedTxs: timeframeTxs,
  };
  state.computed = snapshot;
  return snapshot;
}

function getFilteredLedgerTxs(data) {
  const q = state.ledgerSearch.trim().toLowerCase();
  return data.scopedTxs
    .filter(tx => {
      if (state.ledgerTypeFilter !== 'all' && tx.type !== state.ledgerTypeFilter) return false;
      if (state.selectedCategoryFilter) {
        if (tx.type !== 'expense' || (tx.category || 'other') !== state.selectedCategoryFilter) return false;
      }
      if (q) {
        const hay = `${tx.title || ''} ${tx.notes || ''} ${tx.method || ''} ${CATEGORY_MAP[tx.category]?.label || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
}

/* ============================================================================
   7. RENDERERS (Pure Semantic CSS Classes — Zero Tailwind)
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
  const container = document.getElementById('accountsStrip');
  setVisible(document.getElementById('emptyOnboardingBanner'), state.accountsLoaded && state.accounts.length === 0);

  const allNetWorth = state.accounts.reduce((sum, a) => sum + computeAccountLiveStats(a.id).current, 0);
  const isAllActive = state.selectedAccountId === 'all';

  let html = `
    <button type="button" data-acc-chip="all" class="acc-chip ${isAllActive ? 'is-active' : ''}">
      <div class="acc-chip__head">
        <span class="acc-chip__name acc-chip__name--upper">All Accounts</span>
        <span class="acc-chip__type">${state.accounts.length}</span>
      </div>
      <div class="acc-chip__bal-row">
        <span class="acc-chip__bal">${fmtINR(allNetWorth)}</span>
      </div>
    </button>
  `;

  state.accounts.forEach(acc => {
    const stats = computeAccountLiveStats(acc.id);
    const active = state.selectedAccountId === acc.id;
    const maskedAc = maskAccountNumber(acc.accountNumber);
    html += `
      <button type="button" data-acc-chip="${escapeHtml(acc.id)}" class="acc-chip ${active ? 'is-active' : ''}">
        <div class="acc-chip__head">
          <span class="acc-chip__name">${escapeHtml(acc.name)}</span>
          <span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>
        </div>
        <div class="acc-chip__bal-row">
          <span class="acc-chip__bal">${fmtINR(stats.current)}</span>
          ${maskedAc ? `<span class="acc-chip__mask">${escapeHtml(maskedAc)}</span>` : ''}
        </div>
      </button>
    `;
  });

  html += `
    <button type="button" id="stripAddAccBtn" class="acc-chip--add">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      <span>${state.accounts.length === 0 ? 'Add First Account' : 'Add Account'}</span>
    </button>
  `;

  container.innerHTML = html;

  container.querySelectorAll('.acc-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedAccountId = btn.dataset.accChip;
      state.lastScrubIdx = -1;
      state.pinnedScrubIdx = null;
      renderAll();
    });
  });
  document.getElementById('stripAddAccBtn')?.addEventListener('click', openAccountsModal);

  const inheritedAcc = state.accounts.find(a => a.id === getInheritedAccountId());
  const hint = document.getElementById('inheritedContextHint');
  if (hint) {
    hint.innerHTML = inheritedAcc
      ? `New entries default to <strong>${escapeHtml(formatAccountDisplayName(inheritedAcc))}</strong>`
      : 'Add an account to start logging';
  }
}

function syncMasterScopeControls() {
  const cleanOpts = state.accounts.map(a =>
    `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`
  ).join('');

  const chartSel = document.getElementById('chartAccountSelect');
  if (chartSel) {
    chartSel.innerHTML = '<option value="all">All accounts</option>' + cleanOpts;
    chartSel.value = state.selectedAccountId;
  }

  const smsSel = document.getElementById('smsImportAccountSelect');
  if (smsSel) {
    smsSel.innerHTML = cleanOpts || '<option value="">No accounts yet</option>';
    const inherited = getInheritedAccountId();
    if (state.accounts.some(a => a.id === inherited)) smsSel.value = inherited;
  }

  document.querySelectorAll('.granularity-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.granularity === state.granularity);
  });
}

function renderKPIs(data) {
  const netSign = data.totalAllTimeNet >= 0 ? '+' : '-';
  document.getElementById('reconcileSubLabel').textContent =
    `Opening ${fmtINR(data.openingBalance)} ${netSign} Net ${fmtINR(Math.abs(data.totalAllTimeNet))}`;

  document.getElementById('kpiIncomeLabel').textContent = `${data.rangeName} Income`;
  document.getElementById('kpiSpendLabel').textContent = `${data.rangeName} Spend`;
  document.getElementById('kpiNetLabel').textContent = `${data.rangeName} Net Flow`;

  document.getElementById('kpiIncome').textContent = fmtINR(data.periodIncome);
  document.getElementById('kpiIncomeSub').textContent = `${data.periodIncomeCount} credit${data.periodIncomeCount === 1 ? '' : 's'} in range`;

  document.getElementById('kpiSpend').textContent = fmtINR(data.periodSpend);
  document.getElementById('kpiSpendSub').textContent = `${data.periodSpendCount} debit${data.periodSpendCount === 1 ? '' : 's'} in range`;

  const netFlow = data.periodIncome - data.periodSpend;
  const netEl = document.getElementById('kpiNet');
  netEl.textContent = `${netFlow > 0 ? '+' : ''}${fmtINR(netFlow)}`;
  netEl.className = 'kpi-card__value ' + (netFlow > 0 ? 'text-income' : netFlow < 0 ? 'text-expense' : '');
  document.getElementById('kpiNetSub').textContent = netFlow >= 0 ? 'Surplus saved' : 'Outflow exceeded income';

  const rate = data.periodIncome > 0 ? Math.round((netFlow / data.periodIncome) * 100) : 0;
  document.getElementById('kpiSavingsRate').textContent = `${rate}%`;
  document.getElementById('kpiSavingsSub').textContent = data.periodIncome > 0
    ? `Retained of ${fmtINR(data.periodIncome, true)}`
    : 'Log income to calculate';

  const badge = document.getElementById('kpiSavingsBadge');
  if (data.periodIncome === 0 && data.periodSpend === 0) {
    badge.textContent = 'No Activity';
    badge.className = 'pill pill--neutral';
  } else if (rate >= 25) {
    badge.textContent = 'Healthy';
    badge.className = 'pill pill--healthy';
  } else if (rate >= 0) {
    badge.textContent = 'Steady';
    badge.className = 'pill pill--steady';
  } else {
    badge.textContent = 'Deficit';
    badge.className = 'pill pill--deficit';
  }
}

/* ---------- RESPONSIVE BALANCE TREND SVG (With X-Axis Pill Collision Dodging) ---------- */
function buildMonotoneCurvePath(pts) {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  if (pts.length === 2) return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;

  const n = pts.length;
  const dx = new Array(n - 1);
  const dy = new Array(n - 1);
  const slope = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1].x - pts[i].x;
    dy[i] = pts[i + 1].y - pts[i].y;
    slope[i] = dx[i] === 0 ? 0 : dy[i] / dx[i];
  }

  const m = new Array(n);
  m[0] = slope[0];
  m[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = (slope[i - 1] * slope[i] <= 0) ? 0 : (slope[i - 1] + slope[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) { m[i] = 0; m[i + 1] = 0; }
    else {
      const a = m[i] / slope[i];
      const b = m[i + 1] / slope[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const t = 3 / h;
        m[i] = t * a * slope[i];
        m[i + 1] = t * b * slope[i];
      }
    }
  }

  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = dx[i] / 3;
    d += ` C ${(pts[i].x + seg).toFixed(2)} ${(pts[i].y + m[i] * seg).toFixed(2)}, ${(pts[i + 1].x - seg).toFixed(2)} ${(pts[i + 1].y - m[i + 1] * seg).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
  }
  return d;
}

function renderBalanceTrendChart(data) {
  const container = document.getElementById('balanceChartContainer');
  const svg = document.getElementById('balanceChartSvg');
  const buckets = data.buckets;

  const W = Math.max(300, Math.round(container.clientWidth || 560));
  const H = Math.max(210, Math.round(container.clientHeight || 236));
  const pad = { top: 18, right: 28, bottom: 48, left: 28 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const values = buckets.map(b => b.closingBalance);
  const avgVal = values.reduce((sum, v) => sum + v, 0) / (values.length || 1);

  let minV = Math.min(...values, avgVal);
  let maxV = Math.max(...values, avgVal);
  if (minV === maxV) {
    const span = Math.max(1000, Math.abs(minV) * 0.2);
    minV -= span;
    maxV += span;
  } else {
    const span = maxV - minV;
    minV -= span * 0.2;
    maxV += span * 0.16;
  }

  const xFor = (i) => pad.left + (buckets.length === 1 ? plotW / 2 : (i / (buckets.length - 1)) * plotW);
  const yFor = (v) => pad.top + plotH - ((v - minV) / (maxV - minV)) * plotH;
  const pts = buckets.map((b, i) => ({ x: xFor(i), y: yFor(b.closingBalance), bucket: b }));
  const lineD = buildMonotoneCurvePath(pts);

  const avgY = Math.max(pad.top + 14, Math.min(pad.top + plotH - 14, yFor(avgVal)));
  const avgText = `AVG.${fmtAvgBadgeINR(avgVal)}`;
  const avgPillW = Math.max(76, avgText.length * 7.2 + 20);
  const avgPillH = 24;

  const activeIdx = (state.pinnedScrubIdx !== null && state.pinnedScrubIdx >= 0 && state.pinnedScrubIdx < pts.length)
    ? state.pinnedScrubIdx
    : pts.length - 1;
  const activePt = pts[activeIdx];

  const capsuleW = W < 400 ? 34 : 42;
  const axisY = H - 15;
  const step = buckets.length > 8 ? (W < 420 ? 3 : 2) : 1;

  const xLabelsHtml = pts.map((p, i) => {
    if (i % step !== 0 && i !== pts.length - 1) return '';
    return `<text data-axis-idx="${i}" x="${p.x}" y="${axisY + 4}" text-anchor="middle" fill="#94A3B8" font-size="12" font-weight="500">${escapeHtml(p.bucket.shortLabel)}</text>`;
  }).join('');

  const pillLabelText = activePt.bucket.shortLabel;
  const activeAxisPillW = Math.max(52, pillLabelText.length * 8 + 22);
  const activeAxisPillH = 26;
  const clampedPillX = Math.max(activeAxisPillW / 2 + 2, Math.min(W - activeAxisPillW / 2 - 2, activePt.x));

  svg.innerHTML = `
    <defs>
      <linearGradient id="saffronStrokeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FF9933" stop-opacity="0.25" />
        <stop offset="32%" stop-color="#FF9933" stop-opacity="0.92" />
        <stop offset="100%" stop-color="#FFB347" stop-opacity="1" />
      </linearGradient>
      <filter id="saffronGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.8" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>

    <line x1="${avgPillW + 8}" y1="${avgY}" x2="${W - 4}" y2="${avgY}" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" stroke-dasharray="4 6" />

    <rect id="scrubPillBg" x="${activePt.x - capsuleW / 2}" y="${pad.top - 4}" width="${capsuleW}" height="${plotH + 8}" rx="${capsuleW / 2}" fill="rgba(148,163,184,0.11)" />

    <path d="${lineD}" fill="none" stroke="url(#saffronStrokeGrad)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#saffronGlow)" />

    <g id="avgPillGroup">
      <rect x="4" y="${avgY - avgPillH / 2}" width="${avgPillW}" height="${avgPillH}" rx="${avgPillH / 2}" fill="#8E94A0" />
      <text x="${4 + avgPillW / 2}" y="${avgY + 3.8}" text-anchor="middle" fill="#070A0F" font-size="11" font-weight="700">${escapeHtml(avgText)}</text>
    </g>

    <circle id="scrubDotGlow" cx="${activePt.x}" cy="${activePt.y}" r="12" fill="rgba(255,153,51,0.18)" />
    <circle id="scrubDot" cx="${activePt.x}" cy="${activePt.y}" r="7" fill="#FF9933" stroke="#0E131B" stroke-width="3" />

    ${xLabelsHtml}

    <g id="activeAxisPillGroup" transform="translate(${clampedPillX}, ${axisY})">
      <rect id="activeAxisPillRect" x="${-activeAxisPillW / 2}" y="${-activeAxisPillH / 2}" width="${activeAxisPillW}" height="${activeAxisPillH}" rx="${activeAxisPillH / 2}" fill="#FF9933" />
      <text id="activeAxisPillText" x="0" y="4.2" text-anchor="middle" fill="#070A0F" font-size="12" font-weight="700">${escapeHtml(pillLabelText)}</text>
    </g>
  `;

  container._chartMeta = { pts, W, pad, plotW, capsuleW, axisY, avgPillW };
  container.setAttribute('aria-valuemin', '0');
  container.setAttribute('aria-valuemax', String(pts.length - 1));
  updateScrubReadout(activeIdx, true);
}

function updateScrubReadout(idx, force = false) {
  const container = document.getElementById('balanceChartContainer');
  const meta = container?._chartMeta;
  if (!meta || !meta.pts[idx]) return;
  if (!force && state.lastScrubIdx === idx) return;
  state.lastScrubIdx = idx;

  const p = meta.pts[idx];
  const label = p.bucket.shortLabel;
  const w = Math.max(52, label.length * 8 + 22);
  const clampedX = Math.max(w / 2 + 2, Math.min(meta.W - w / 2 - 2, p.x));

  document.getElementById('scrubPillBg')?.setAttribute('x', p.x - meta.capsuleW / 2);
  const dot = document.getElementById('scrubDot');
  const glow = document.getElementById('scrubDotGlow');
  if (dot) { dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); }
  if (glow) { glow.setAttribute('cx', p.x); glow.setAttribute('cy', p.y); }

  const axisGroup = document.getElementById('activeAxisPillGroup');
  const axisRect = document.getElementById('activeAxisPillRect');
  const axisText = document.getElementById('activeAxisPillText');
  if (axisGroup && axisRect && axisText) {
    axisGroup.setAttribute('transform', `translate(${clampedX}, ${meta.axisY})`);
    axisRect.setAttribute('x', -w / 2);
    axisRect.setAttribute('width', w);
    axisText.textContent = label;
  }

  // Dodge overlapping X-axis labels cleanly underneath the active Saffron pill
  const svg = document.getElementById('balanceChartSvg');
  svg?.querySelectorAll('text[data-axis-idx]').forEach(el => {
    const labelX = Number(el.getAttribute('x'));
    el.style.opacity = Math.abs(labelX - clampedX) < (w / 2 + 16) ? '0' : '1';
  });

  // Softly fade AVG pill when inspecting leftmost node beneath it
  const avgGroup = document.getElementById('avgPillGroup');
  if (avgGroup) {
    avgGroup.style.opacity = p.x < meta.avgPillW + 22 ? '0.28' : '1';
  }

  const isLast = idx === meta.pts.length - 1;
  const displayVal = isLast && state.computed ? state.computed.currentBalance : p.bucket.closingBalance;
  document.getElementById('scrubValue').textContent = fmtINR(displayVal);

  const netPrefix = p.bucket.periodNet >= 0 ? '+' : '';
  document.getElementById('scrubLabel').textContent = isLast
    ? `${p.bucket.label} • Closing (${netPrefix}${fmtINR(p.bucket.periodNet, true)})`
    : `${p.bucket.label} • Net ${netPrefix}${fmtINR(p.bucket.periodNet, true)}`;

  container.setAttribute('aria-valuenow', String(idx));
  container.setAttribute('aria-valuetext', `${p.bucket.label}: ${fmtINR(displayVal)}`);
}

/* ---------- RESPONSIVE INCOME VS OUTFLOW GROUPED BARS ---------- */
function renderInOutBarChart(data) {
  const container = document.getElementById('inOutChartContainer');
  const svg = document.getElementById('inOutChartSvg');
  const buckets = data.buckets;

  const W = Math.max(280, Math.round(container.clientWidth || 420));
  const H = Math.max(216, Math.round(container.clientHeight || 240));
  const pad = { top: 18, right: 10, bottom: 28, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const maxVal = Math.max(1000, ...buckets.flatMap(b => [b.income, b.spend]));
  const groupW = plotW / buckets.length;
  const barW = Math.max(4, Math.min(16, groupW * 0.34));
  const gap = Math.max(2, barW * 0.22);

  let gridHtml = '';
  for (let g = 0; g <= 3; g++) {
    const ratio = g / 3;
    const val = maxVal * (1 - ratio);
    const y = pad.top + ratio * plotH;
    gridHtml += `
      <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(148,163,184,0.1)" stroke-dasharray="3 4" />
      <text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" fill="#94A3B8" font-size="11">${escapeHtml(fmtINR(val, true))}</text>
    `;
  }

  const step = buckets.length > 8 ? (W < 380 ? 3 : 2) : 1;
  let barsHtml = '';
  buckets.forEach((b, i) => {
    const cx = pad.left + i * groupW + groupW / 2;
    const inH = (b.income / maxVal) * plotH;
    const outH = (b.spend / maxVal) * plotH;
    const labelHtml = (i % step === 0 || i === buckets.length - 1)
      ? `<text x="${cx}" y="${H - 6}" text-anchor="middle" fill="#94A3B8" font-size="11">${escapeHtml(b.shortLabel)}</text>`
      : '';

    barsHtml += `
      <g class="inout-group" style="cursor:pointer" data-idx="${i}">
        <rect x="${pad.left + i * groupW}" y="${pad.top}" width="${groupW}" height="${plotH}" fill="transparent" />
        <rect x="${cx - barW - gap / 2}" y="${pad.top + plotH - inH}" width="${barW}" height="${Math.max(inH, b.income > 0 ? 2 : 0)}" rx="3" fill="#10B981" opacity="0.92" />
        <rect x="${cx + gap / 2}" y="${pad.top + plotH - outH}" width="${barW}" height="${Math.max(outH, b.spend > 0 ? 2 : 0)}" rx="3" fill="#F43F5E" opacity="0.92" />
        ${labelHtml}
      </g>
    `;
  });

  svg.innerHTML = gridHtml + barsHtml;

  const readout = document.getElementById('inOutHoverReadout');
  readout.textContent = 'Hover or tap any bucket for exact totals';
  svg.querySelectorAll('.inout-group').forEach(g => {
    const showInfo = () => {
      const b = buckets[Number(g.dataset.idx)];
      if (!b) return;
      readout.innerHTML = `<strong>${escapeHtml(b.label)}:</strong> <span class="text-income">In ${fmtINR(b.income)}</span> &bull; <span class="text-expense">Out ${fmtINR(b.spend)}</span>`;
    };
    g.addEventListener('mouseenter', showInfo);
    g.addEventListener('click', showInfo);
  });
}

/* ---------- PRECISION 22-HUE CATEGORY SPENDS DONUT ---------- */
function renderCategoryDonut(data) {
  const svg = document.getElementById('categoryDonutSvg');
  const legend = document.getElementById('categoryLegendList');
  setVisible(document.getElementById('donutClearFilterBtn'), Boolean(state.selectedCategoryFilter));
  document.getElementById('donutRangeBadge').textContent = data.rangeName;

  const cats = data.rankedCategories;
  const totalSpend = cats.reduce((s, c) => s + c.total, 0);

  const setDonutCenter = (catId = state.selectedCategoryFilter) => {
    const labelEl = document.getElementById('donutCenterLabel');
    const amountEl = document.getElementById('donutCenterAmount');
    const subEl = document.getElementById('donutCenterSub');

    if (catId) {
      const matched = cats.find(c => c.id === catId);
      const meta = matched || CATEGORY_MAP[catId] || CATEGORY_MAP.other;
      const val = matched ? matched.total : 0;
      const share = totalSpend > 0 ? Math.round((val / totalSpend) * 100) : 0;
      labelEl.textContent = meta.label;
      labelEl.style.color = meta.color;
      amountEl.textContent = fmtINR(val);
      subEl.textContent = `${share}% of ${data.rangeName.toLowerCase()} spend`;
    } else {
      labelEl.textContent = 'Total Spend';
      labelEl.style.color = '';
      amountEl.textContent = fmtINR(totalSpend);
      subEl.textContent = cats.length > 0 ? `${cats.length} categor${cats.length === 1 ? 'y' : 'ies'}` : 'No spend yet';
    }
  };

  const R = 82;
  const C = 2 * Math.PI * R;

  if (totalSpend <= 0) {
    svg.innerHTML = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="22" />`;
    setDonutCenter(null);
    legend.innerHTML = `
      <div class="empty-box">
        <p>No expenses logged in the ${escapeHtml(data.rangeName)} window yet.</p>
        <button type="button" id="donutEmptyLogBtn" class="btn btn--primary btn--sm">+ Log Spend</button>
      </div>
    `;
    document.getElementById('donutEmptyLogBtn')?.addEventListener('click', () => openTxModal());
    return;
  }

  let svgHtml = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="22" />`;
  let offset = 0;

  cats.forEach(cat => {
    const frac = cat.total / totalSpend;
    const arcLen = frac * C;
    const gap = cats.length === 1 ? 0 : Math.min(2.4, arcLen * 0.25);
    const dash = cats.length === 1 ? C : Math.max(1.5, arcLen - gap);
    const isSelected = state.selectedCategoryFilter === cat.id;
    const dimmed = state.selectedCategoryFilter && !isSelected;
    const share = Math.round(frac * 100);
    const glowStyle = isSelected ? `filter: drop-shadow(0 0 8px ${cat.color}66);` : '';

    svgHtml += `
      <circle class="donut-slice" tabindex="0" role="button"
        aria-pressed="${isSelected ? 'true' : 'false'}"
        aria-label="${escapeHtml(cat.label)}: ${escapeHtml(fmtINR(cat.total))} (${share}%)"
        data-cat-id="${escapeHtml(cat.id)}"
        cx="110" cy="110" r="${R}" fill="none"
        stroke="${cat.color}"
        stroke-width="${isSelected ? 28 : 22}"
        stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 110 110)"
        opacity="${dimmed ? 0.28 : 1}"
        style="${glowStyle}" />
    `;
    offset += arcLen;
  });

  svg.innerHTML = svgHtml;
  setDonutCenter(state.selectedCategoryFilter);

  const toggleCategoryFilter = (id) => {
    const next = state.selectedCategoryFilter === id ? null : id;
    state.selectedCategoryFilter = next;
    if (next && (state.ledgerTypeFilter === 'income' || state.ledgerTypeFilter === 'transfer')) {
      state.ledgerTypeFilter = 'all';
    }
    renderAll();
  };

  svg.querySelectorAll('.donut-slice').forEach(el => {
    const id = el.dataset.catId;
    el.addEventListener('mouseenter', () => setDonutCenter(id));
    el.addEventListener('mouseleave', () => setDonutCenter(state.selectedCategoryFilter));
    el.addEventListener('click', () => toggleCategoryFilter(id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCategoryFilter(id);
      }
    });
  });

  legend.innerHTML = cats.map(cat => {
    const pct = Math.round((cat.total / totalSpend) * 100);
    const isSelected = state.selectedCategoryFilter === cat.id;
    let budgetHtml = '';
    if (cat.budget > 0) {
      const rawPct = Math.round((cat.monthSpend / cat.budget) * 100);
      const bPct = Math.min(100, rawPct);
      const over = cat.monthSpend > cat.budget;
      const barMod = over ? 'budget-bar__fill--over' : bPct >= 85 ? 'budget-bar__fill--warn' : 'budget-bar__fill--ok';
      budgetHtml = `
        <div class="budget-bar">
          <div class="budget-bar__meta">
            <span class="${over ? 'text-expense' : ''}">This Month: ${fmtINR(cat.monthSpend)} / ${fmtINR(cat.budget)}</span>
            <span class="${over ? 'text-expense' : ''}">${rawPct}%</span>
          </div>
          <div class="budget-bar__track"><div class="budget-bar__fill ${barMod}" style="width:${bPct}%"></div></div>
        </div>
      `;
    }

    return `
      <button type="button" data-cat-row="${escapeHtml(cat.id)}" class="cat-legend-row ${isSelected ? 'is-selected' : ''}">
        <div class="cat-legend-row__top">
          <div class="cat-legend-row__left">
            <span class="cat-icon-box" style="background:${cat.color}20; color:${cat.color};">
              <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${cat.icon}"/></svg>
            </span>
            <div class="min-w-0">
              <div class="cat-legend-row__name">${escapeHtml(cat.label)}</div>
              <div class="cat-legend-row__share">${pct}% share</div>
            </div>
          </div>
          <div class="cat-legend-row__amt">${fmtINR(cat.total)}</div>
        </div>
        ${budgetHtml}
      </button>
    `;
  }).join('');

  legend.querySelectorAll('.cat-legend-row').forEach(btn => {
    const id = btn.dataset.catRow;
    btn.addEventListener('mouseenter', () => setDonutCenter(id));
    btn.addEventListener('mouseleave', () => setDonutCenter(state.selectedCategoryFilter));
    btn.addEventListener('click', () => toggleCategoryFilter(id));
  });
}

/* ---------- INTERACTIVE LEDGER ---------- */
function renderLedger(data) {
  const list = document.getElementById('ledgerList');
  const chip = document.getElementById('activeCategoryChip');
  document.getElementById('ledgerRangeBadge').textContent = data.rangeName;

  setVisible(chip, Boolean(state.selectedCategoryFilter));
  if (state.selectedCategoryFilter) {
    document.getElementById('activeCategoryChipText').textContent = CATEGORY_MAP[state.selectedCategoryFilter]?.label || state.selectedCategoryFilter;
  }

  document.querySelectorAll('.ledger-type-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.ledgerType === state.ledgerTypeFilter);
  });

  const filtered = getFilteredLedgerTxs(data);
  document.getElementById('ledgerCountBadge').textContent = String(filtered.length);

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="ledger-empty">
        ${state.accounts.length === 0
          ? 'Add your first bank or cash account above to start logging transactions.'
          : `No transactions found in the ${escapeHtml(data.rangeName)} window for the current filter.`}
      </div>
    `;
    return;
  }

  const accNameById = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));

  list.innerHTML = filtered.map(tx => {
    const cat = CATEGORY_MAP[tx.category] || CATEGORY_MAP.other;
    const srcName = accNameById[resolveAccountId(tx)] || 'Account';
    const isTransfer = tx.type === 'transfer';
    const isIncome = tx.type === 'income';
    const toName = isTransfer ? (accNameById[tx.toAccountId] || 'Account') : '';

    const amtClass = isTransfer ? 'text-saffron' : isIncome ? 'text-income' : 'text-expense';
    const amtPrefix = isTransfer ? '⇄ ' : isIncome ? '+' : '-';
    const iconColor = isTransfer ? '#FF9933' : cat.color;
    const iconPath = isTransfer ? 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3' : cat.icon;
    const metaText = isTransfer
      ? `${escapeHtml(srcName)} → ${escapeHtml(toName)}`
      : `${escapeHtml(cat.label)} • ${escapeHtml(srcName)} • ${escapeHtml(tx.method || 'UPI')}`;

    return `
      <div class="ledger-row">
        <div class="ledger-row__left">
          <span class="ledger-row__icon" style="background:${iconColor}1c; color:${iconColor};">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPath}"/></svg>
          </span>
          <div class="min-w-0">
            <div class="ledger-row__title">${escapeHtml(tx.title)}</div>
            <div class="ledger-row__meta">${metaText} &bull; ${escapeHtml(fmtShortDate(tx.date))}</div>
            ${tx.notes ? `<div class="ledger-row__notes">${escapeHtml(tx.notes)}</div>` : ''}
          </div>
        </div>
        <div class="ledger-row__right">
          <span class="ledger-row__amount ${amtClass}">${amtPrefix}${fmtINR(tx.amount)}</span>
          <button type="button" data-edit-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--edit" aria-label="Edit ${escapeHtml(tx.title)}">
            <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" data-del-tx="${escapeHtml(tx.id)}" class="icon-btn icon-btn--del" aria-label="Delete ${escapeHtml(tx.title)}">
            <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-edit-tx]').forEach(btn => {
    btn.addEventListener('click', () => openTxModal(btn.dataset.editTx));
  });
  list.querySelectorAll('[data-del-tx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tx = state.transactions.find(t => t.id === btn.dataset.delTx);
      if (!tx) return;
      state.pendingDeleteTxId = tx.id;
      document.getElementById('confirmDeleteTxText').textContent =
        `Delete "${tx.title}" (${fmtINR(tx.amount)}) on ${fmtShortDate(tx.date)}? Balances will recalculate immediately.`;
      openModal('confirmDeleteTxModal');
    });
  });
}

/* ============================================================================
   8. ACCESSIBLE MODALS (Focus Stack + Tab Trap + Password Gate)
   ============================================================================ */
function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el || !el.classList.contains('is-hidden')) return;
  state.modalStack.push({ id, returnFocusEl: document.activeElement });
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
    ['accNumber', 'accIfsc', 'accBranch'].forEach(fid => {
      const inp = document.getElementById(fid);
      if (inp) inp.value = '';
    });
  } else if (id === 'bankDetailsModal') {
    state.viewingBankAccId = null;
    document.getElementById('bankDetailsBody').innerHTML = '';
  } else if (id === 'confirmPasswordModal') {
    state.pendingPasswordCallback = null;
    document.getElementById('confirmPasswordInput').value = '';
    const err = document.getElementById('confirmPasswordError');
    err.textContent = '';
    setVisible(err, false);
  }

  const idx = state.modalStack.findIndex(m => m.id === id);
  const entry = idx >= 0 ? state.modalStack.splice(idx, 1)[0] : null;
  if (entry?.returnFocusEl && typeof entry.returnFocusEl.focus === 'function') {
    try { entry.returnFocusEl.focus(); } catch (_) {}
  }
}

function requestPasswordConfirmation(subtitle, onVerified) {
  if (!state.user || !state.user.email) {
    showToast('Please sign in again to confirm your password.', 'error');
    return;
  }
  state.pendingPasswordCallback = onVerified;
  document.getElementById('confirmPasswordSubtitle').textContent = subtitle;
  const err = document.getElementById('confirmPasswordError');
  err.textContent = '';
  setVisible(err, false);
  document.getElementById('confirmPasswordInput').value = '';
  openModal('confirmPasswordModal');
}

function openUnlockedBankDetailsModal(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  if (!acc) return;
  state.viewingBankAccId = acc.id;
  document.getElementById('bankDetailsModalTitle').textContent = `${acc.name} — Bank Details`;
  document.getElementById('bankDetailsAccSub').textContent = `${acc.type || 'Bank'} • Locks automatically when closed`;

  const rows = [
    { label: 'Account Number', value: acc.accountNumber || '', mono: true },
    { label: 'IFSC Code', value: acc.ifscCode || '', mono: true },
    { label: 'Branch', value: acc.branch || '', mono: false },
  ];

  const body = document.getElementById('bankDetailsBody');
  body.innerHTML = rows.map((row, idx) => `
    <div class="detail-row">
      <div class="min-w-0">
        <div class="detail-row__label">${escapeHtml(row.label)}</div>
        <div class="detail-row__value ${row.value ? '' : 'is-empty'} ${row.mono ? 'is-mono' : ''}">
          ${row.value ? escapeHtml(row.value) : 'Not added'}
        </div>
      </div>
      ${row.value ? `<button type="button" data-copy-bank-idx="${idx}" class="btn btn--surface btn--sm shrink-0">Copy</button>` : ''}
    </div>
  `).join('');

  body.querySelectorAll('[data-copy-bank-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = rows[Number(btn.dataset.copyBankIdx)];
      if (r && r.value) copyTextToClipboard(r.value, r.label);
    });
  });

  openModal('bankDetailsModal');
}

function renderTxCategoryGrid() {
  const grid = document.getElementById('txCategoryGrid');
  const allowed = CATEGORIES.filter(c => c.type === (state.txModalType === 'income' ? 'income' : 'expense'));
  if (!allowed.some(c => c.id === state.txModalCategory)) state.txModalCategory = allowed[0].id;

  grid.innerHTML = allowed.map(cat => `
    <button type="button" data-pick-cat="${escapeHtml(cat.id)}" class="tx-cat-btn ${state.txModalCategory === cat.id ? 'is-active' : ''}">
      <span class="tx-cat-btn__icon" style="background:${cat.color}22; color:${cat.color};">
        <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="${cat.icon}"/></svg>
      </span>
      <span class="tx-cat-btn__label">${escapeHtml(cat.label)}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-pick-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.txModalCategory = btn.dataset.pickCat;
      renderTxCategoryGrid();
    });
  });
}

function setTxModalType(type) {
  state.txModalType = type;
  document.querySelectorAll('.tx-type-tab').forEach(btn => {
    const active = btn.dataset.txType === type;
    btn.className = 'tx-type-tab' + (active ? ` is-active--${type}` : '');
  });

  const isTransfer = type === 'transfer';
  document.getElementById('txAccountLabel').textContent = isTransfer ? 'From Account' : 'Account';
  setVisible(document.getElementById('txToAccountWrap'), isTransfer);
  setVisible(document.getElementById('txMethodWrap'), !isTransfer);
  setVisible(document.getElementById('transferHintBox'), isTransfer);
  setVisible(document.getElementById('txCategorySection'), !isTransfer);
  if (!isTransfer) renderTxCategoryGrid();
}

function openTxModal(editId = null) {
  if (state.accounts.length === 0) {
    showToast('Add your first bank or cash account before logging an entry.', 'error');
    openAccountsModal();
    return;
  }

  document.getElementById('txForm').reset();
  document.getElementById('txEditId').value = editId || '';

  const today = todayLocalYMD();
  const dateInput = document.getElementById('txDate');
  dateInput.max = today;

  const opts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(formatAccountDisplayName(a))}</option>`).join('');
  document.getElementById('txAccount').innerHTML = opts;
  document.getElementById('txToAccount').innerHTML = opts;

  if (editId) {
    const tx = state.transactions.find(t => t.id === editId);
    if (!tx) return;
    document.getElementById('txModalTitle').textContent = 'Edit Entry';
    document.getElementById('txAmount').value = tx.amount;
    dateInput.value = tx.date > today ? today : tx.date;
    document.getElementById('txTitle').value = tx.title;
    document.getElementById('txAccount').value = resolveAccountId(tx);
    if (tx.toAccountId) document.getElementById('txToAccount').value = tx.toAccountId;
    document.getElementById('txMethod').value = tx.method || 'UPI';
    document.getElementById('txNotes').value = tx.notes || '';
    state.txModalCategory = tx.category || 'other';
    setTxModalType(tx.type || 'expense');
  } else {
    document.getElementById('txModalTitle').textContent = 'Log Entry';
    dateInput.value = today;
    const inherited = getInheritedAccountId();
    document.getElementById('txAccount').value = inherited;
    const secondAcc = state.accounts.find(a => a.id !== inherited) || state.accounts[0];
    if (secondAcc) document.getElementById('txToAccount').value = secondAcc.id;
    state.txModalCategory = 'dining';
    setTxModalType('expense');
  }
  openModal('txModal');
}

/* ---------- ACCOUNT MANAGER MODAL ---------- */
function updateAccountBalanceFormulaPreview() {
  const editId = document.getElementById('accEditId').value;
  const entered = Number(document.getElementById('accBalanceInput').value) || 0;
  const hint = document.getElementById('accBalanceFormulaHint');

  if (state.accBalanceMode === 'current') {
    const net = editId ? computeAccountLiveStats(editId).net : 0;
    hint.textContent = `Auto-Calc: Opening (${fmtINR(entered - net)}) = Current (${fmtINR(entered)}) − Net (${fmtINR(net)})`;
  } else {
    const net = editId ? computeAccountLiveStats(editId).net : 0;
    hint.textContent = editId
      ? `Stored Opening = ${fmtINR(entered)} → Live Balance = ${fmtINR(entered + net)}`
      : `Stored Opening Balance = ${fmtINR(entered)}`;
  }
}

function setAccBalanceMode(mode) {
  state.accBalanceMode = mode;
  document.querySelectorAll('.bal-mode-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.balMode === mode);
  });
  document.getElementById('accBalanceInputLabel').textContent = mode === 'current'
    ? 'Actual Current Balance Right Now (₹)'
    : 'Starting / Opening Balance (₹)';

  const editId = document.getElementById('accEditId').value;
  if (editId) {
    const stats = computeAccountLiveStats(editId);
    document.getElementById('accBalanceInput').value = mode === 'current' ? stats.current : stats.opening;
  }
  updateAccountBalanceFormulaPreview();
}

function syncBankDetailsEditLockUI(acc = null) {
  const lockedBox = document.getElementById('accBankLockedBox');
  const fieldsWrap = document.getElementById('accBankFieldsWrap');
  const lockedHint = document.getElementById('accBankLockedHint');
  const acInp = document.getElementById('accNumber');
  const ifscInp = document.getElementById('accIfsc');
  const branchInp = document.getElementById('accBranch');

  if (!acc) {
    state.unlockedEditAccId = null;
    setVisible(lockedBox, false);
    setVisible(fieldsWrap, true);
    acInp.value = ''; ifscInp.value = ''; branchInp.value = '';
    return;
  }

  if (state.unlockedEditAccId === acc.id) {
    setVisible(lockedBox, false);
    setVisible(fieldsWrap, true);
    acInp.value = acc.accountNumber || '';
    ifscInp.value = acc.ifscCode || '';
    branchInp.value = acc.branch || '';
  } else {
    acInp.value = ''; ifscInp.value = ''; branchInp.value = '';
    const masked = maskAccountNumber(acc.accountNumber);
    lockedHint.textContent = masked
      ? `A/C ${masked} • Locked`
      : hasSensitiveBankDetails(acc)
        ? 'Saved bank details • Locked'
        : 'Confirm password to add or edit bank details';
    setVisible(lockedBox, true);
    setVisible(fieldsWrap, false);
  }
}

function populateAccountEditForm(acc, unlocked = false) {
  if (!acc) return;
  const stats = computeAccountLiveStats(acc.id);
  document.getElementById('accEditId').value = acc.id;
  document.getElementById('accName').value = acc.name;
  document.getElementById('accType').value = acc.type || 'Savings';
  document.getElementById('accFormHeading').textContent = `Edit ${acc.name}`;
  document.getElementById('accSubmitBtn').textContent = 'Save Changes';
  setVisible(document.getElementById('resetAccFormBtn'), true);
  document.getElementById('accBalanceInput').value = state.accBalanceMode === 'current' ? stats.current : stats.opening;
  state.unlockedEditAccId = unlocked ? acc.id : null;
  syncBankDetailsEditLockUI(acc);
  updateAccountBalanceFormulaPreview();
}

function resetAccountForm() {
  document.getElementById('accountForm').reset();
  document.getElementById('accEditId').value = '';
  document.getElementById('accFormHeading').textContent = 'Add New Account';
  document.getElementById('accSubmitBtn').textContent = 'Add Account';
  setVisible(document.getElementById('resetAccFormBtn'), false);
  syncBankDetailsEditLockUI(null);
  setAccBalanceMode('opening');
}

function renderAccountsManagerList() {
  const list = document.getElementById('accountsManagerList');
  if (state.accounts.length === 0) {
    list.innerHTML = `<div class="empty-box"><p>No accounts added yet. Add your primary bank account or cash wallet below.</p></div>`;
    return;
  }

  list.innerHTML = state.accounts.map(acc => {
    const stats = computeAccountLiveStats(acc.id);
    const maskedAc = maskAccountNumber(acc.accountNumber);
    const hasBankInfo = hasSensitiveBankDetails(acc);
    return `
      <div class="acc-item">
        <div class="min-w-0">
          <div class="acc-item__title-row">
            <span class="acc-item__name">${escapeHtml(acc.name)}</span>
            <span class="acc-chip__type">${escapeHtml(acc.type || 'Bank')}</span>
            ${maskedAc ? `<span class="acc-item__mask">${escapeHtml(maskedAc)}</span>` : ''}
          </div>
          <div class="acc-item__sub">
            Live: <strong>${fmtINR(stats.current)}</strong> &bull; Opening: ${fmtINR(stats.opening)}
          </div>
        </div>
        <div class="acc-item__actions">
          ${hasBankInfo ? `
            <button type="button" data-view-bank="${escapeHtml(acc.id)}" class="btn btn--saffron-soft btn--sm" title="Confirm password to view A/C No., IFSC &amp; Branch">
              <svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Details</span>
            </button>
          ` : ''}
          <button type="button" data-edit-acc="${escapeHtml(acc.id)}" class="btn btn--surface btn--sm">Edit</button>
          <button type="button" data-del-acc="${escapeHtml(acc.id)}" class="btn btn--danger-soft btn--sm">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-view-bank]').forEach(btn => {
    btn.addEventListener('click', () => {
      const acc = state.accounts.find(a => a.id === btn.dataset.viewBank);
      if (!acc) return;
      requestPasswordConfirmation(
        `Enter your password to view A/C No., IFSC & Branch for ${acc.name}.`,
        () => openUnlockedBankDetailsModal(acc.id)
      );
    });
  });

  list.querySelectorAll('[data-edit-acc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const acc = state.accounts.find(a => a.id === btn.dataset.editAcc);
      if (acc) populateAccountEditForm(acc, false);
    });
  });

  list.querySelectorAll('[data-del-acc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const delId = btn.dataset.delAcc;
      const acc = state.accounts.find(a => a.id === delId);
      if (!acc) return;
      const others = state.accounts.filter(a => a.id !== delId);
      const linkedCount = state.transactions.filter(tx => resolveAccountId(tx) === delId || tx.toAccountId === delId).length;

      if (others.length === 0 && linkedCount > 0) {
        showToast('Add another account first so your existing transactions are not orphaned.', 'error');
        return;
      }

      state.pendingDeleteAccId = delId;
      const guard = document.getElementById('deleteAccountGuard');
      const reassignWrap = document.getElementById('reassignSelectWrap');
      const sel = document.getElementById('reassignTargetSelect');

      if (others.length > 0 && linkedCount > 0) {
        document.getElementById('deleteGuardText').textContent =
          `"${acc.name}" has ${linkedCount} linked entr${linkedCount === 1 ? 'y' : 'ies'}. Reassign them safely before removal:`;
        sel.innerHTML = others.map(o => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join('');
        setVisible(reassignWrap, true);
      } else {
        document.getElementById('deleteGuardText').textContent =
          `Remove "${acc.name}" permanently? (0 linked transactions)`;
        sel.innerHTML = '';
        setVisible(reassignWrap, false);
      }
      setVisible(guard, true);
    });
  });
}

function openAccountsModal() {
  setVisible(document.getElementById('deleteAccountGuard'), false);
  state.pendingDeleteAccId = null;
  resetAccountForm();
  renderAccountsManagerList();
  openModal('accountsModal');
}

function openBudgetsModal() {
  const container = document.getElementById('budgetsInputsList');
  container.innerHTML = CATEGORIES.filter(c => c.type === 'expense').map(cat => `
    <div class="budget-input-row">
      <div class="budget-input-row__left">
        <span class="cat-icon-box" style="background:${cat.color}22; color:${cat.color};">
          <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${cat.icon}"/></svg>
        </span>
        <span class="budget-input-row__name">${escapeHtml(cat.label)}</span>
      </div>
      <input type="number" min="0" step="100" data-budget-cat="${escapeHtml(cat.id)}"
        value="${state.budgets[cat.id] || ''}" placeholder="No cap" class="lc-input lc-input--compact budget-input-row__field" />
    </div>
  `).join('');
  openModal('budgetsModal');
}

/* ============================================================================
   9. INDIAN BANK SMS IMPORT & FORMULA-SAFE CSV EXPORT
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
  if (!lines.length) return showToast('Paste at least one bank alert or note first.', 'error');

  const today = todayLocalYMD();
  const parsed = [];

  lines.forEach((line, idx) => {
    const sanitized = line
      .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
      .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
      .replace(/\b(?:xx|x{2,}|\*{2,}|a\/c|acct|card)\s*[-:]?\s*\d{3,6}\b/gi, ' ');

    const amtMatch = line.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i)
      || sanitized.match(/\b([0-9,]+(?:\.[0-9]{1,2})?)\b/);
    const amount = amtMatch ? Number(amtMatch[1].replace(/,/g, '')) : 0;
    if (!amount || amount <= 0) return;

    const isIncome = /\b(credited|received|salary|refund|cashback|deposit|cr\b|income)\b/i.test(line);
    const date = extractLocalDateFromSms(line, today);
    const method = /upi|gpay|phonepe|paytm|bhim/i.test(line) ? 'UPI'
      : /credit card|cc\b/i.test(line) ? 'Credit Card'
      : /debit card|dc\b/i.test(line) ? 'Debit Card'
      : /neft|imps|rtgs/i.test(line) ? 'NetBanking'
      : /cash/i.test(line) ? 'Cash'
      : 'UPI';

    const cleanedTitle = line
      .replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/ig, ' ')
      .replace(/\b(?:debited|credited|spent|paid|received|deposited)\b/ig, ' ')
      .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
      .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, ' ')
      .replace(/\b(?:a\/c|acct|account)\s*(?:no\.?)?\s*(?:xx|x{2,}|\*{2,})?\d{0,6}\b/ig, ' ')
      .replace(/\b(via|on|at|from|to|upi|neft|imps|rtgs)\b/ig, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 60) || (isIncome ? 'Detected Credit' : 'Detected Spend');

    parsed.push({
      uid: `stage_${idx}_${Date.now()}`,
      selected: true,
      date, title: cleanedTitle,
      type: isIncome ? 'income' : 'expense',
      amount, category: guessCategoryFromText(line, isIncome), method,
    });
  });

  if (!parsed.length) return showToast('Could not detect any valid rupee amounts in the pasted text.', 'error');
  state.stagedSmsEntries = parsed;
  renderStagedSmsEntries();
}

function renderStagedSmsEntries() {
  const wrap = document.getElementById('stagedSmsWrap');
  const list = document.getElementById('stagedSmsList');
  setVisible(wrap, state.stagedSmsEntries.length > 0);
  if (!state.stagedSmsEntries.length) {
    list.innerHTML = '';
    return;
  }

  list.innerHTML = state.stagedSmsEntries.map((item, i) => `
    <label class="sms-staged-row">
      <div class="sms-staged-row__left">
        <input type="checkbox" data-stage-idx="${i}" ${item.selected ? 'checked' : ''} class="accent-saffron" />
        <div class="min-w-0">
          <div class="sms-staged-row__title">${escapeHtml(item.title)}</div>
          <div class="sms-staged-row__meta">${escapeHtml(CATEGORY_MAP[item.category]?.label || item.category)} &bull; ${escapeHtml(item.method)} &bull; ${escapeHtml(item.date)}</div>
        </div>
      </div>
      <span class="sms-staged-row__amt ${item.type === 'income' ? 'text-income' : 'text-expense'}">
        ${item.type === 'income' ? '+' : '-'}${fmtINR(item.amount)}
      </span>
    </label>
  `).join('');

  list.querySelectorAll('[data-stage-idx]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.stagedSmsEntries[Number(cb.dataset.stageIdx)].selected = cb.checked;
    });
  });
}

function exportScopedCsv() {
  if (!state.computed) return;
  const rowsData = getFilteredLedgerTxs(state.computed);
  if (!rowsData.length) return showToast('No transactions to export in the current view.', 'error');

  const accMap = Object.fromEntries(state.accounts.map(a => [a.id, formatAccountDisplayName(a)]));
  const csvCell = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };

  const header = ['Date', 'Title', 'Type', 'Amount_INR', 'Category', 'Account', 'To_Account', 'Method', 'Notes'];
  const rows = rowsData.map(tx => [
    tx.date, tx.title, tx.type, tx.amount,
    tx.type === 'transfer' ? 'Self-Transfer' : (CATEGORY_MAP[tx.category]?.label || tx.category),
    accMap[resolveAccountId(tx)] || '',
    tx.type === 'transfer' ? (accMap[tx.toAccountId] || '') : '',
    tx.method || '', tx.notes || '',
  ].map(csvCell).join(','));

  const blob = new Blob([[header.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ledgercloud_${state.ledgerId || 'export'}_${state.granularity}_${todayLocalYMD()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Exported ${rowsData.length} row${rowsData.length === 1 ? '' : 's'} to CSV.`);
}

/* ============================================================================
   10. EVENT WIRING & RESPONSIVE CHART OBSERVER
   ============================================================================ */
function wireEvents() {
  document.getElementById('authLedgerId').addEventListener('input', (e) => {
    const raw = e.target.value.trim().toLowerCase().replace(/@ledger\.com$/, '');
    const preview = document.getElementById('authEmailPreview');
    preview.textContent = raw ? `Will sign in as ${raw}@${LEDGER_EMAIL_DOMAIN}` : 'e.g. aarav → aarav@ledger.com';
  });

  document.getElementById('togglePasswordBtn').addEventListener('click', (e) => {
    const inp = document.getElementById('authPassword');
    const showing = inp.type === 'password';
    inp.type = showing ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
    e.currentTarget.setAttribute('aria-pressed', String(showing));
  });

  document.getElementById('authForm').addEventListener('submit', handleAuthSubmit);
  document.getElementById('signOutBtn')?.addEventListener('click', handleSignOut);
  document.getElementById('signOutBtnMobile')?.addEventListener('click', handleSignOut);

  document.getElementById('emptyStartAccBtn').addEventListener('click', () => {
    openAccountsModal();
    setTimeout(() => document.getElementById('accName')?.focus(), 40);
  });

  document.getElementById('chartAccountSelect').addEventListener('change', (e) => {
    state.selectedAccountId = e.target.value;
    state.lastScrubIdx = -1;
    state.pinnedScrubIdx = null;
    renderAll();
  });

  document.querySelectorAll('.granularity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.granularity = btn.dataset.granularity;
      state.lastScrubIdx = -1;
      state.pinnedScrubIdx = null;
      renderAll();
    });
  });

  // 60fps Pointer, Touch & Keyboard Scrubbing
  const chartBox = document.getElementById('balanceChartContainer');
  const findNearestBucketIdx = (clientX) => {
    const meta = chartBox._chartMeta;
    if (!meta || !meta.pts.length) return -1;
    const rect = chartBox.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * meta.W;
    let nearest = 0;
    let minDist = Infinity;
    for (let i = 0; i < meta.pts.length; i++) {
      const d = Math.abs(meta.pts[i].x - relX);
      if (d < minDist) { minDist = d; nearest = i; }
    }
    return nearest;
  };

  chartBox.addEventListener('pointerdown', (e) => {
    const idx = findNearestBucketIdx(e.clientX);
    if (idx >= 0) { state.pinnedScrubIdx = idx; updateScrubReadout(idx); }
  });
  chartBox.addEventListener('pointermove', (e) => {
    const idx = findNearestBucketIdx(e.clientX);
    if (idx < 0) return;
    if (e.buttons > 0) { state.pinnedScrubIdx = idx; updateScrubReadout(idx); }
    else if (e.pointerType === 'mouse') updateScrubReadout(idx);
  });
  chartBox.addEventListener('pointerleave', () => {
    const meta = chartBox._chartMeta;
    if (!meta || !meta.pts.length) return;
    updateScrubReadout(state.pinnedScrubIdx ?? meta.pts.length - 1);
  });
  chartBox.addEventListener('keydown', (e) => {
    const meta = chartBox._chartMeta;
    if (!meta || !meta.pts.length) return;
    const cur = state.pinnedScrubIdx ?? meta.pts.length - 1;
    if (e.key === 'ArrowLeft') { e.preventDefault(); state.pinnedScrubIdx = Math.max(0, cur - 1); updateScrubReadout(state.pinnedScrubIdx); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); state.pinnedScrubIdx = Math.min(meta.pts.length - 1, cur + 1); updateScrubReadout(state.pinnedScrubIdx); }
  });

  if (typeof ResizeObserver !== 'undefined') {
    let rafId = null;
    const ro = new ResizeObserver(() => {
      if (!state.computed) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        renderBalanceTrendChart(state.computed);
        renderInOutBarChart(state.computed);
      });
    });
    ro.observe(chartBox);
    const inOutBox = document.getElementById('inOutChartContainer');
    if (inOutBox) ro.observe(inOutBox);
  }

  // SMS Import Drawer
  const toggleDrawer = (forceState) => {
    const drawer = document.getElementById('smsImportDrawer');
    const btn = document.getElementById('toggleSmsImportBtn');
    const nextOpen = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
    drawer.classList.toggle('open', nextOpen);
    drawer.setAttribute('aria-hidden', String(!nextOpen));
    btn.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) syncMasterScopeControls();
  };
  document.getElementById('toggleSmsImportBtn').addEventListener('click', () => toggleDrawer());
  document.getElementById('closeSmsImportBtn').addEventListener('click', () => toggleDrawer(false));
  document.getElementById('runSmsImportBtn').addEventListener('click', runSmsImportParse);
  document.getElementById('discardStagedBtn').addEventListener('click', () => {
    state.stagedSmsEntries = [];
    renderStagedSmsEntries();
  });

  document.getElementById('commitStagedBtn').addEventListener('click', async () => {
    if (state.accounts.length === 0) {
      showToast('Add at least one account before importing entries.', 'error');
      openAccountsModal();
      return;
    }
    const targetAcc = document.getElementById('smsImportAccountSelect').value || getInheritedAccountId();
    const picked = state.stagedSmsEntries.filter(i => i.selected && i.amount > 0);
    if (!picked.length) return showToast('Select at least one valid entry to import.', 'error');

    const btn = document.getElementById('commitStagedBtn');
    btn.disabled = true;
    btn.textContent = 'Importing…';
    try {
      await saveTransactionsBatch(picked.map((item, idx) => ({
        id: `tx_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        date: item.date, title: item.title, type: item.type, amount: item.amount,
        category: item.category, accountId: targetAcc, method: item.method || 'UPI',
        notes: 'Imported via Smart SMS Import',
      })));
      state.stagedSmsEntries = [];
      renderStagedSmsEntries();
      document.getElementById('smsImportInput').value = '';
      toggleDrawer(false);
      showToast(`Imported ${picked.length} entr${picked.length === 1 ? 'y' : 'ies'}.`);
    } catch (err) {
      showToast(`Import failed: ${err?.message || 'Permission denied.'}`, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Import Selected';
    }
  });

  // Main Triggers
  document.getElementById('openAddTxBtn').addEventListener('click', () => openTxModal());
  document.getElementById('openAccountsModalBtn').addEventListener('click', openAccountsModal);
  document.getElementById('openBudgetsModalBtn').addEventListener('click', openBudgetsModal);
  document.getElementById('exportCsvBtn').addEventListener('click', exportScopedCsv);

  const clearCategoryFilter = () => { state.selectedCategoryFilter = null; renderAll(); };
  document.getElementById('clearCategoryFilterBtn').addEventListener('click', clearCategoryFilter);
  document.getElementById('donutClearFilterBtn').addEventListener('click', clearCategoryFilter);

  document.querySelectorAll('.ledger-type-btn').forEach(btn => {
    btn.addEventListener('click', () => { state.ledgerTypeFilter = btn.dataset.ledgerType; renderAll(); });
  });
  document.getElementById('ledgerSearchInput').addEventListener('input', (e) => {
    state.ledgerSearch = e.target.value;
    if (state.computed) renderLedger(state.computed);
  });

  // Modal Close, Escape & Tab Focus Trap
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  ['confirmPasswordModal', 'bankDetailsModal', 'txModal', 'accountsModal', 'budgetsModal', 'confirmDeleteTxModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
  });
  document.addEventListener('keydown', (e) => {
    if (state.modalStack.length === 0) return;
    const top = state.modalStack[state.modalStack.length - 1];
    if (e.key === 'Escape') {
      closeModal(top.id);
    } else if (e.key === 'Tab') {
      const modalEl = document.getElementById(top.id);
      const focusables = modalEl ? getFocusableElements(modalEl) : [];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Password Confirmation Submit
  document.getElementById('confirmPasswordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pwd = document.getElementById('confirmPasswordInput').value;
    const errBox = document.getElementById('confirmPasswordError');
    const submitBtn = document.getElementById('confirmPasswordSubmitBtn');

    if (!pwd) { errBox.textContent = 'Please enter your account password.'; setVisible(errBox, true); return; }
    if (!state.user?.email) { errBox.textContent = 'Session expired. Please sign in again.'; setVisible(errBox, true); return; }

    setVisible(errBox, false);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Verifying…';
    try {
      await reauthenticateWithCredential(state.user, EmailAuthProvider.credential(state.user.email, pwd));
      const callback = state.pendingPasswordCallback;
      closeModal('confirmPasswordModal');
      if (typeof callback === 'function') callback();
    } catch (err) {
      const code = err?.code || '';
      errBox.textContent = (code === 'auth/wrong-password' || code === 'auth/invalid-credential')
        ? 'Incorrect password. Please try again.'
        : mapFirebaseAuthError(err);
      setVisible(errBox, true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Verify';
    }
  });

  document.getElementById('bankDetailsEditBtn').addEventListener('click', () => {
    const acc = state.accounts.find(a => a.id === state.viewingBankAccId);
    closeModal('bankDetailsModal');
    if (!acc) return;
    populateAccountEditForm(acc, true);
    document.getElementById('accNumber')?.focus();
  });

  document.getElementById('unlockEditBankDetailsBtn').addEventListener('click', () => {
    const acc = state.accounts.find(a => a.id === document.getElementById('accEditId').value);
    if (!acc) return;
    requestPasswordConfirmation(
      `Enter your password to view or edit A/C No., IFSC & Branch for ${acc.name}.`,
      () => {
        state.unlockedEditAccId = acc.id;
        syncBankDetailsEditLockUI(acc);
        document.getElementById('accNumber')?.focus();
      }
    );
  });

  // Transactions Form
  document.querySelectorAll('.tx-type-tab').forEach(btn => {
    btn.addEventListener('click', () => setTxModalType(btn.dataset.txType));
  });
  document.getElementById('txForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById('txAmount').value);
    const date = document.getElementById('txDate').value;
    const title = document.getElementById('txTitle').value.trim();
    const accountId = document.getElementById('txAccount').value;
    const toAccountId = document.getElementById('txToAccount').value;

    if (!amount || amount <= 0 || !date || !title) return showToast('Please fill amount, date, and description.', 'error');
    if (date > todayLocalYMD()) return showToast('Transaction date cannot be in the future.', 'error');
    if (state.txModalType === 'transfer') {
      if (state.accounts.length < 2) return showToast('Add a second account to record a Self-Transfer.', 'error');
      if (accountId === toAccountId) return showToast('Choose two different accounts for a Self-Transfer.', 'error');
    }

    const editId = document.getElementById('txEditId').value;
    const submitBtn = document.getElementById('txSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving…';
    try {
      await saveTransaction({
        id: editId || `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        date, title, type: state.txModalType, amount, category: state.txModalCategory,
        accountId, toAccountId: state.txModalType === 'transfer' ? toAccountId : null,
        method: document.getElementById('txMethod').value,
        notes: document.getElementById('txNotes').value.trim(),
      });
      closeModal('txModal');
      showToast(editId ? 'Entry updated.' : 'Entry logged.');
    } catch (err) {
      showToast(`Save failed: ${err?.message || 'Check Firestore rules.'}`, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Save Entry';
    }
  });

  document.getElementById('confirmDeleteTxBtn').addEventListener('click', async () => {
    const txId = state.pendingDeleteTxId;
    if (!txId) return;
    try {
      await deleteTransaction(txId);
      state.pendingDeleteTxId = null;
      closeModal('confirmDeleteTxModal');
      showToast('Transaction deleted.');
    } catch (err) {
      showToast(`Delete failed: ${err?.message || 'Try again.'}`, 'error');
    }
  });

  // Account Manager Events
  document.querySelectorAll('.bal-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => setAccBalanceMode(btn.dataset.balMode));
  });
  document.getElementById('accBalanceInput').addEventListener('input', updateAccountBalanceFormulaPreview);
  document.getElementById('resetAccFormBtn').addEventListener('click', resetAccountForm);

  document.getElementById('accountForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('accName').value.trim();
    const type = document.getElementById('accType').value;
    const rawBal = document.getElementById('accBalanceInput').value.trim();
    const entered = Number(rawBal);
    if (!name || rawBal === '' || isNaN(entered)) return showToast('Enter a valid account name and balance.', 'error');

    const editId = document.getElementById('accEditId').value;
    const existing = editId ? state.accounts.find(a => a.id === editId) : null;
    const stats = editId ? computeAccountLiveStats(editId) : { net: 0 };
    const openingBalance = state.accBalanceMode === 'current' ? (entered - stats.net) : entered;

    const canSaveBankInputs = !editId || state.unlockedEditAccId === editId;
    const accountNumber = canSaveBankInputs ? document.getElementById('accNumber').value.trim() : (existing?.accountNumber || '');
    const ifscCode = canSaveBankInputs ? document.getElementById('accIfsc').value.trim().toUpperCase() : (existing?.ifscCode || '');
    const branch = canSaveBankInputs ? document.getElementById('accBranch').value.trim() : (existing?.branch || '');

    if (canSaveBankInputs && ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode)) {
      return showToast('Enter a valid 11-character IFSC code (e.g., HDFC0000123).', 'error');
    }

    const submitBtn = document.getElementById('accSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving…';
    try {
      await saveAccount({
        id: editId || `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name, type, openingBalance, createdAt: existing?.createdAt || Date.now(),
        accountNumber, ifscCode, branch,
      });
      resetAccountForm();
      renderAccountsManagerList();
      showToast(editId ? 'Account updated.' : `Added "${name}".`);
    } catch (err) {
      showToast(`Account save failed: ${err?.message || 'Check Firestore rules.'}`, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = document.getElementById('accEditId').value ? 'Save Changes' : 'Add Account';
    }
  });

  document.getElementById('cancelDeleteAccBtn').addEventListener('click', () => {
    state.pendingDeleteAccId = null;
    setVisible(document.getElementById('deleteAccountGuard'), false);
  });

  document.getElementById('confirmDeleteAccBtn').addEventListener('click', async () => {
    const delId = state.pendingDeleteAccId;
    const targetId = document.getElementById('reassignTargetSelect').value || null;
    if (!delId || (targetId && delId === targetId)) return;

    const btn = document.getElementById('confirmDeleteAccBtn');
    btn.disabled = true;
    btn.textContent = 'Removing…';
    try {
      await deleteAccountWithReassign(delId, targetId);
      if (document.getElementById('accEditId').value === delId) resetAccountForm();
      state.pendingDeleteAccId = null;
      setVisible(document.getElementById('deleteAccountGuard'), false);
      renderAccountsManagerList();
      showToast('Account removed safely.');
    } catch (err) {
      showToast(`Could not remove account: ${err?.message || 'Try again.'}`, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Confirm Delete';
    }
  });

  document.getElementById('budgetsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nextMap = {};
    document.querySelectorAll('[data-budget-cat]').forEach(inp => {
      const val = Number(inp.value);
      if (val > 0) nextMap[inp.dataset.budgetCat] = val;
    });
    try {
      await saveBudgetsMap(nextMap);
      closeModal('budgetsModal');
      showToast('Monthly budget caps saved.');
    } catch (err) {
      showToast(`Budget save failed: ${err?.message || 'Check Firestore rules.'}`, 'error');
    }
  });
}

// Boot
window.addEventListener('load', () => {
  wireEvents();
  initFirebaseApp();
});