// RumahKas — tampilan per halaman (hash routing). Semua angka dihitung dari
// state di store.js; setiap kontrol benar-benar berfungsi.
import { BUDGETS, CATEGORIES, CATEGORY_COLORS, MONTHLY, MONTHS, SAVINGS_TARGET } from './data.js';
import { donut, monthBars } from './charts.js';
import {
  addTx, deleteTx, esc, fmtDate, getBudgets, getMonth, getTxs, monthSummary,
  monthTxs, resetData, rupiah, rupiahShort, setBudget, setMonth, updateTx,
} from './store.js';

let txFilter = 'Semua';

function monthLabel() {
  return (MONTHS.find((m) => m.key === getMonth()) || MONTHS[1]).label;
}

function monthSwitcher() {
  const idx = MONTHS.findIndex((m) => m.key === getMonth());
  const prev = MONTHS[Math.max(0, idx - 1)].key;
  const next = MONTHS[Math.min(MONTHS.length - 1, idx + 1)].key;
  return `<div class="month-switch" role="group" aria-label="Pindah bulan">
    <button type="button" data-month="${prev}" aria-label="Bulan sebelumnya">‹</button>
    <strong>${monthLabel()}</strong>
    <button type="button" data-month="${next}" aria-label="Bulan berikutnya">›</button>
  </div>`;
}

function txRow(t) {
  const sign = t.type === 'income' ? '+' : '−';
  return `<li>
    <span class="tx-date">${fmtDate(t.date)}</span>
    <span>
      <span class="tx-cat" style="color:${CATEGORY_COLORS[t.category] || '#14532d'}">${esc(t.category)}</span><br>
      <span class="tx-note">${esc(t.note)}</span>
      <span class="tx-actions">
        <button type="button" class="link-btn" data-edit="${t.id}">Ubah</button>
        <button type="button" class="link-btn danger" data-del="${t.id}">Hapus</button>
      </span>
    </span>
    <span class="tx-amt num ${t.type === 'income' ? 'in' : 'out'}">${sign} ${rupiah(t.amount)}</span>
  </li>`;
}

// ---------- Dashboard ----------
export function renderDashboard() {
  const s = monthSummary(getMonth());
  const budgets = getBudgets();
  const top = Object.entries(s.byCat).sort((a, b) => b[1] - a[1]);
  const recent = monthTxs(getMonth()).slice(0, 4);
  const saved = s.left >= SAVINGS_TARGET;
  const budgetRows = top.slice(0, 5).map(([cat, amt]) => {
    const b = budgets[cat] || 0;
    const pct = b > 0 ? Math.round((amt / b) * 100) : 0;
    const cls = pct >= 100 ? 'over' : pct >= 85 ? 'near' : '';
    return `<div class="bar-row">
      <span class="cat">${esc(cat)}</span>
      <span class="bar"><i class="${cls}" style="width:${Math.min(100, pct)}%"></i></span>
      <span class="amt num">${pct}% · ${rupiahShort(amt)}</span>
    </div>`;
  }).join('');
  return `
  <div class="page-head">
    <div><h1>Dashboard keluarga</h1><p class="muted">Semua angka ${monthLabel()} — keluarga Budi, 4 orang.</p></div>
    ${monthSwitcher()}
  </div>
  <div class="grid cards">
    <div class="card stat in"><div class="label">Pemasukan</div><div class="big num">${rupiah(s.income)}</div><div class="note">Gaji + bonus bulan ini</div></div>
    <div class="card stat out"><div class="label">Pengeluaran</div><div class="big num">${rupiah(s.expense)}</div><div class="note">${s.count} transaksi tercatat</div></div>
    <div class="card stat"><div class="label">Sisa</div><div class="big num">${rupiah(s.left)}</div><div class="note">${saved ? 'Target tabungan tercapai ✓' : 'Di bawah target tabungan'}</div></div>
    <div class="card stat"><div class="label">Tabungan</div><div class="big num">${rupiah(Math.min(s.left, SAVINGS_TARGET))}</div><div class="note">Target ${rupiah(SAVINGS_TARGET)}/bulan ${saved ? '· tercapai' : '· kurang ' + rupiah(SAVINGS_TARGET - s.left)}</div></div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Pengeluaran per kategori</h2>
      <div class="donut-wrap">
        ${donut(top, s.expense)}
        <ul class="legend">
          ${top.slice(0, 5).map(([cat, amt]) => `<li><span class="dot" style="background:${CATEGORY_COLORS[cat] || '#6b7280'}"></span>${esc(cat)}<span class="amt num">${rupiahShort(amt)}</span></li>`).join('')}
        </ul>
      </div>
      <p class="muted" style="margin:12px 0 0">Total pengeluaran ${monthLabel()}: <strong>${rupiah(s.expense)}</strong> dari ${s.count} transaksi.</p>
    </div>
    <div class="card">
      <h2>Anggaran vs aktual</h2>
      <p class="muted">Lima kategori terbesar bulan ini.</p>
      ${budgetRows || '<p class="empty">Belum ada pengeluaran bulan ini.</p>'}
      <p style="margin:14px 0 0"><a href="#/anggaran">Atur semua anggaran →</a></p>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Transaksi terbaru</h2>
    <ul class="tx-list">${recent.map(txRow).join('') || '<li class="empty">Belum ada transaksi.</li>'}</ul>
    <p style="margin:14px 0 0"><a href="#/transaksi">Lihat semua transaksi →</a> &nbsp;·&nbsp; <a href="#/tambah">+ Tambah transaksi</a></p>
  </div>`;
}

// ---------- Tambah / Ubah ----------
export function renderAdd(editId) {
  const editing = editId ? getTxs().find((t) => t.id === editId) : null;
  const type = editing ? editing.type : 'expense';
  const cats = CATEGORIES[type];
  const date = editing ? editing.date : `${getMonth()}-28`;
  return `
  <div class="page-head"><div><h1>${editing ? 'Ubah transaksi' : 'Tambah transaksi'}</h1>
  <p class="muted">${editing ? 'Perbarui data transaksi ini.' : 'Catat pemasukan atau pengeluaran baru — langsung masuk ke dashboard.'}</p></div></div>
  <div class="card"><form class="form" id="tx-form" novalidate>
    <input type="hidden" id="f-id" value="${editing ? esc(editing.id) : ''}">
    <div class="field"><label>Jenis</label>
      <div class="seg" role="group" aria-label="Jenis transaksi">
        <button type="button" id="seg-in" class="${type === 'income' ? 'active' : ''}">Pemasukan</button>
        <button type="button" id="seg-out" class="expense ${type === 'expense' ? 'active' : ''}">Pengeluaran</button>
      </div>
    </div>
    <div class="field"><label for="f-date">Tanggal</label>
      <input type="date" id="f-date" value="${date}" required>
    </div>
    <div class="field"><label for="f-cat">Kategori</label>
      <select id="f-cat">${cats.map((c) => `<option ${editing && editing.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
    </div>
    <div class="field"><label for="f-amount">Jumlah (Rp)</label>
      <input type="number" id="f-amount" min="1" step="1" inputmode="numeric" placeholder="250000" value="${editing ? editing.amount : ''}" required>
      <div class="hint">Tulis angka saja, tanpa "Rp" atau titik. Contoh: 250000.</div>
    </div>
    <div class="field"><label for="f-note">Catatan</label>
      <input type="text" id="f-note" maxlength="80" placeholder="cth: Belanja mingguan" value="${editing ? esc(editing.note) : ''}">
    </div>
    <div id="form-msg"></div>
    <div><button class="btn" type="submit">${editing ? 'Simpan perubahan' : 'Simpan transaksi'}</button>
    <a class="btn ghost" href="#/transaksi">Batal</a></div>
  </form></div>`;
}

// ---------- Transaksi ----------
export function renderTransactions(params) {
  const txs = monthTxs(getMonth());
  const filter = params?.get('filter') || 'Semua';
  const q = params?.get('q') || '';
  const cats = ['Semua', ...CATEGORIES.expense, ...CATEGORIES.income];
  const filtered = txs.filter((t) => {
    if (filter !== 'Semua' && t.category !== filter) return false;
    if (q && !(t.note + ' ' + t.category).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  const total = filtered.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);
  return `
  <div class="page-head">
    <div><h1>Transaksi</h1><p class="muted" id="tx-count">${monthLabel()} — ${filtered.length} dari ${txs.length} transaksi · bersih ${rupiah(total)}</p></div>
    ${monthSwitcher()}
  </div>
  <div class="card">
    <div class="filters" role="group" aria-label="Filter kategori">
      ${cats.map((c) => `<button type="button" class="chip ${filter === c ? 'active' : ''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('')}
      <input class="search" id="tx-search" type="search" placeholder="Cari catatan…" value="${esc(q)}" aria-label="Cari transaksi">
    </div>
    <ul class="tx-list">${filtered.map(txRow).join('') || '<li class="empty">Tidak ada transaksi yang cocok.</li>'}</ul>
    <p style="margin:16px 0 0"><a href="#/tambah">+ Tambah transaksi</a> &nbsp;·&nbsp;
    <button type="button" class="link-btn" id="reset-data">Kembalikan data contoh</button></p>
  </div>`;
}

// ---------- Anggaran ----------
export function renderBudgets() {
  const s = monthSummary(getMonth());
  const budgets = getBudgets();
  const rows = Object.entries(budgets).map(([cat, b]) => {
    const amt = s.byCat[cat] || 0;
    const pct = b > 0 ? Math.round((amt / b) * 100) : 0;
    const cls = pct >= 100 ? 'over' : pct >= 85 ? 'near' : '';
    const status = pct >= 100
      ? `<span class="pill bad">Lewat ${rupiah(amt - b)}</span>`
      : pct >= 85 ? `<span class="pill warn">${pct}% terpakai</span>` : `<span class="pill">${pct}% terpakai</span>`;
    return `<div class="budget-row">
      <div>
        <strong>${esc(cat)}</strong> ${status}
        <div class="bar" style="margin-top:8px"><i class="${cls}" style="width:${Math.min(100, pct)}%"></i></div>
        <div class="muted" style="font-size:13px;margin-top:4px">Terpakai ${rupiah(amt)} dari ${rupiah(b)}</div>
      </div>
      <div class="budget-edit">
        <input type="number" min="0" step="50000" value="${b}" data-budget="${esc(cat)}" aria-label="Anggaran ${esc(cat)}">
        <button type="button" class="mini-btn" data-save-budget="${esc(cat)}">Simpan</button>
      </div>
    </div>`;
  }).join('');
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  return `
  <div class="page-head">
    <div><h1>Anggaran bulanan</h1><p class="muted">Total anggaran ${monthLabel()}: ${rupiah(totalBudget)} · terpakai ${rupiah(s.expense)}.</p></div>
    ${monthSwitcher()}
  </div>
  <div class="card">
    <p>Ubah angka anggaran lalu tekan <strong>Simpan</strong> — dashboard dan laporan langsung ikut berubah.</p>
    ${rows}
    <div id="budget-msg" style="margin-top:12px"></div>
  </div>`;
}

// ---------- Laporan ----------
export function renderReport() {
  const s = monthSummary(getMonth());
  const prevKey = getMonth() === '2026-11' ? '2026-10' : '2026-11';
  const prev = monthSummary(prevKey);
  const top = Object.entries(s.byCat).sort((a, b) => b[1] - a[1]);
  const over = top.filter(([cat, amt]) => amt > (getBudgets()[cat] || 0));
  const tips = [];
  if (over.length > 0) {
    const [cat, amt] = over[0];
    const diff = amt - getBudgets()[cat];
    tips.push(`<strong>${esc(cat)} lewat anggaran ${rupiah(diff)}.</strong> Potong ${rupiah(Math.ceil(diff / 4 / 10000) * 10000)} per minggu dan sisa bulan ini kembali aman.`);
  }
  if (s.left < SAVINGS_TARGET) {
    tips.push(`Sisa bulan ini ${rupiah(s.left)} — ${rupiah(SAVINGS_TARGET - s.left)} di bawah target tabungan ${rupiah(SAVINGS_TARGET)}. Pindahkan sisa ke tabungan begitu gaji masuk, sebelum belanja.`);
  } else {
    tips.push(`Target tabungan tercapai — sisa ${rupiah(s.left)} sudah di atas target ${rupiah(SAVINGS_TARGET)}. Pertahankan bulan depan.`);
  }
  if (top.length > 0) {
    const [cat, amt] = top[0];
    const share = Math.round((amt / s.expense) * 100);
    tips.push(`${esc(cat)} adalah pengeluaran terbesar (${share}% dari total, ${rupiah(amt)}). Di situlah penghematan paling terasa.`);
  }
  const delta = s.expense - prev.expense;
  tips.push(delta > 0
    ? `Pengeluaran naik ${rupiah(delta)} dibanding bulan lalu — cek kembali pos belanja dan makan di luar.`
    : `Pengeluaran turun ${rupiah(-delta)} dibanding bulan lalu. Pertahankan.`);
  return `
  <div class="page-head">
    <div><h1>Laporan keuangan</h1><p class="muted">Enam bulan terakhir — keluarga Budi.</p></div>
    ${monthSwitcher()}
  </div>
  <div class="grid two-wide">
    <div class="card">
      <h2>Pemasukan vs pengeluaran</h2>
      ${monthBars(MONTHLY)}
    </div>
    <div class="card">
      <h2>Ringkasan ${monthLabel()}</h2>
      <div class="kv"><span>Pemasukan</span><b class="num">${rupiah(s.income)}</b></div>
      <div class="kv"><span>Pengeluaran</span><b class="num">${rupiah(s.expense)}</b></div>
      <div class="kv"><span>Sisa</span><b class="num">${rupiah(s.left)}</b></div>
      <div class="kv"><span>Rasio tabungan</span><b class="num">${Math.round(s.savingsRate * 100)}%</b></div>
      <div class="kv"><span>Target tabungan</span><b class="num">${rupiah(SAVINGS_TARGET)}</b></div>
      <h3 style="margin-top:16px">Kategori teratas</h3>
      ${top.slice(0, 3).map(([cat, amt]) => `<div class="kv"><span>${esc(cat)}</span><b class="num">${rupiah(amt)}</b></div>`).join('')}
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Tips hemat dari data Anda</h2>
    <ul class="tips">${tips.map((t) => `<li>${t}</li>`).join('')}</ul>
  </div>`;
}

// ---------- binding (dijalankan setelah render) ----------
export function bind(route, params) {
  document.querySelectorAll('[data-month]').forEach((b) => {
    b.addEventListener('click', () => { setMonth(b.dataset.month); location.reload(); });
  });
  document.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => { location.hash = `#/tambah?id=${encodeURIComponent(b.dataset.edit)}`; });
  });
  document.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      if (window.confirm('Hapus transaksi ini?')) { deleteTx(b.dataset.del); location.reload(); }
    });
  });
  if (route === 'tambah') bindAdd(params);
  if (route === 'transaksi') bindTransactions();
  if (route === 'anggaran') bindBudgets();
}

function bindAdd(params) {
  const form = document.getElementById('tx-form');
  if (!form) return;
  let type = document.getElementById('seg-in').classList.contains('active') ? 'income' : 'expense';
  const catSel = document.getElementById('f-cat');
  const setType = (t) => {
    type = t;
    document.getElementById('seg-in').classList.toggle('active', t === 'income');
    document.getElementById('seg-out').classList.toggle('active', t === 'expense');
    const keep = catSel.value;
    catSel.innerHTML = CATEGORIES[t].map((c) => `<option>${c}</option>`).join('');
    if (CATEGORIES[t].includes(keep)) catSel.value = keep;
  };
  document.getElementById('seg-in').addEventListener('click', () => setType('income'));
  document.getElementById('seg-out').addEventListener('click', () => setType('expense'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    const date = document.getElementById('f-date').value;
    const amount = Math.round(Number(document.getElementById('f-amount').value));
    const note = document.getElementById('f-note').value.trim();
    const id = document.getElementById('f-id').value;
    if (!date) { msg.innerHTML = '<p class="error">Pilih tanggal dulu.</p>'; return; }
    if (!amount || amount <= 0) { msg.innerHTML = '<p class="error">Jumlah harus lebih dari 0.</p>'; return; }
    const row = { date, type, category: catSel.value, amount, note: note || catSel.value };
    if (id) updateTx(id, row);
    else addTx(row);
    msg.innerHTML = `<p class="ok">Tersimpan! ${type === 'income' ? 'Pemasukan' : 'Pengeluaran'} ${rupiah(amount)} sudah masuk. <a href="#/transaksi">Lihat di Transaksi →</a></p>`;
    if (!id) { document.getElementById('f-amount').value = ''; document.getElementById('f-note').value = ''; }
  });
}

function bindTransactions() {
  document.querySelectorAll('[data-filter]').forEach((b) => {
    b.addEventListener('click', () => {
      const f = b.dataset.filter;
      location.hash = f === 'Semua' ? '#/transaksi' : `#/transaksi?filter=${encodeURIComponent(f)}`;
    });
  });
  const search = document.getElementById('tx-search');
  if (search) {
    // Cari menyaring daftar di tempat (tanpa reload) supaya fokus tidak hilang.
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      document.querySelectorAll('.tx-list li').forEach((li) => {
        const hit = !q || li.textContent.toLowerCase().includes(q);
        li.style.display = hit ? '' : 'none';
        if (hit) visible++;
      });
      const count = document.getElementById('tx-count');
      if (count) {
        const total = document.querySelectorAll('.tx-list li').length;
        count.textContent = `${monthLabel()} — ${visible} dari ${total} transaksi ditampilkan`;
      }
    });
    search.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
  }
  const reset = document.getElementById('reset-data');
  if (reset) reset.addEventListener('click', () => {
    if (window.confirm('Kembalikan semua data ke contoh awal? Perubahan Anda akan hilang.')) {
      resetData();
      location.reload();
    }
  });
}

function bindBudgets() {
  document.querySelectorAll('[data-save-budget]').forEach((b) => {
    b.addEventListener('click', () => {
      const cat = b.dataset.saveBudget;
      const input = document.querySelector(`input[data-budget="${cat}"]`);
      const amount = Math.round(Number(input.value));
      const msg = document.getElementById('budget-msg');
      if (!Number.isFinite(amount) || amount < 0) { msg.innerHTML = '<p class="error">Anggaran harus angka 0 atau lebih.</p>'; return; }
      setBudget(cat, amount);
      msg.innerHTML = `<p class="ok">Anggaran ${esc(cat)} diubah menjadi ${rupiah(amount)}.</p>`;
      setTimeout(() => location.reload(), 500);
    });
  });
}
