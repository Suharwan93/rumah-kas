// RumahKas — state: memuat data contoh, menyimpan perubahan di localStorage,
// dan menyediakan ringkasan per bulan. Tidak ada network sama sekali.
import { BUDGETS, MONTHS, SEED_TXS, SAVINGS_TARGET } from './data.js';

const KEY = 'rumahkas-v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.txs) && parsed.txs.length > 0 && parsed.budgets) return parsed;
    }
  } catch { /* abaikan data rusak, kembali ke contoh */ }
  return { txs: SEED_TXS.map((t) => ({ ...t })), budgets: { ...BUDGETS }, month: '2026-11' };
}

let state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* penyimpanan penuh: tetap jalan di memori */ }
}

export function resetData() {
  state = { txs: SEED_TXS.map((t) => ({ ...t })), budgets: { ...BUDGETS }, month: '2026-11' };
  save();
}

export function getMonth() { return state.month; }
export function setMonth(key) {
  if (MONTHS.some((m) => m.key === key)) { state.month = key; save(); }
}
export function getBudgets() { return state.budgets; }
export function setBudget(category, amount) {
  const n = Math.max(0, Math.round(amount) || 0);
  state.budgets[category] = n;
  save();
}
export function getTxs() { return state.txs; }

export function monthTxs(monthKey) {
  return state.txs
    .filter((t) => t.date.startsWith(monthKey))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthSummary(monthKey) {
  const txs = monthTxs(monthKey);
  let income = 0, expense = 0;
  const byCat = {};
  for (const t of txs) {
    if (t.type === 'income') income += t.amount;
    else { expense += t.amount; byCat[t.category] = (byCat[t.category] || 0) + t.amount; }
  }
  const left = income - expense;
  return { income, expense, left, byCat, count: txs.length, savingsRate: income > 0 ? left / income : 0 };
}

export function addTx(tx) {
  const id = `u-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
  const row = { id, ...tx };
  state.txs.push(row);
  save();
  return row;
}

export function updateTx(id, patch) {
  const row = state.txs.find((t) => t.id === id);
  if (!row) return false;
  Object.assign(row, patch);
  save();
  return true;
}

export function deleteTx(id) {
  const before = state.txs.length;
  state.txs = state.txs.filter((t) => t.id !== id);
  if (state.txs.length !== before) { save(); return true; }
  return false;
}

// ---- format ----
export function rupiah(n) {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function rupiahShort(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][m - 1]} ${y}`;
}

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export { SAVINGS_TARGET };
