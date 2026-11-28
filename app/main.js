// RumahKas — router hash + boot. Rute: #/ (dashboard), #/tambah, #/transaksi,
// #/anggaran, #/laporan. Tambah/edit memakai #/tambah?id=<id transaksi>.
// window.__shotReady memberi tahu screenshot kapan halaman selesai dirender.
import { bind, renderAdd, renderBudgets, renderDashboard, renderReport, renderTransactions } from './views.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = (location.hash || '#/').slice(1); // "/tambah?id=x"
  const [path, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '/', params };
}

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  let html = '';
  let route = 'dashboard';
  if (path === '/' || path === '') {
    html = renderDashboard();
  } else if (path === '/tambah') {
    route = 'tambah';
    html = renderAdd(params.get('id'));
  } else if (path === '/transaksi') {
    route = 'transaksi';
    html = renderTransactions(params);
  } else if (path === '/anggaran') {
    route = 'anggaran';
    html = renderBudgets();
  } else if (path === '/laporan') {
    route = 'laporan';
    html = renderReport();
  } else {
    html = renderDashboard();
  }
  app.innerHTML = html;
  setActiveNav(route);
  bind(route, params);
  document.title = `RumahKas — ${{ dashboard: 'Dashboard', tambah: 'Tambah Transaksi', transaksi: 'Transaksi', anggaran: 'Anggaran', laporan: 'Laporan' }[route] || 'Dashboard'}`;
  // Beri dua frame supaya grafik SVG dan layout selesai sebelum screenshot.
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
}

window.addEventListener('hashchange', render);
render();
