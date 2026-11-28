// RumahKas — data contoh: keluarga Budi, Oktober–November 2026.
// Semua angka realistis dan konsisten: total per kategori dihitung dari transaksi
// di bawah, dan agregat bulanan Jun–Okt cocok dengan laporan 6 bulan.

export const CATEGORIES = {
  income: ['Gaji', 'Bonus', 'Lainnya'],
  expense: ['Belanja', 'Listrik', 'Air', 'Internet', 'Sekolah', 'Transport', 'Makan', 'Hiburan', 'Kesehatan', 'Lainnya'],
};

export const CATEGORY_COLORS = {
  Belanja: '#16a34a', Sekolah: '#1d4ed8', Makan: '#d97706', Transport: '#0e7490',
  Listrik: '#ca8a04', Hiburan: '#7c3aed', Internet: '#0891b2', Kesehatan: '#db2777',
  Air: '#2563eb', Lainnya: '#6b7280', Gaji: '#14532d', Bonus: '#15803d',
};

// Anggaran bulanan per kategori pengeluaran (Rp).
export const BUDGETS = {
  Belanja: 2500000, Listrik: 500000, Air: 200000, Internet: 400000, Sekolah: 1500000,
  Transport: 800000, Makan: 900000, Hiburan: 500000, Kesehatan: 300000, Lainnya: 300000,
};

// Target tabungan bulanan keluarga (Rp).
export const SAVINGS_TARGET = 1500000;

// Agregat bulanan untuk grafik laporan 6 bulan (Rp). Nov cocok dengan transaksi di bawah.
export const MONTHLY = [
  { month: '2026-06', label: 'Jun', income: 8500000, expense: 6900000 },
  { month: '2026-07', label: 'Jul', income: 8500000, expense: 7100000 },
  { month: '2026-08', label: 'Agu', income: 8750000, expense: 6800000 },
  { month: '2026-09', label: 'Sep', income: 8500000, expense: 7300000 },
  { month: '2026-10', label: 'Okt', income: 8500000, expense: 6575000 },
  { month: '2026-11', label: 'Nov', income: 9000000, expense: 7935000 },
];

export const MONTHS = [
  { key: '2026-10', label: 'Oktober 2026' },
  { key: '2026-11', label: 'November 2026' },
];

// Transaksi contoh. November: pemasukan Rp 9.000.000, pengeluaran Rp 7.935.000,
// sisa Rp 1.065.000 (tabungan target Rp 1.500.000 belum tercapai — Belanja lewat
// anggaran Rp 500.000). Oktober: pemasukan Rp 8.500.000, pengeluaran Rp 6.575.000.
export const SEED_TXS = [
  // ---- Oktober 2026 ----
  { id: 'okt-01', date: '2026-10-01', type: 'income', category: 'Gaji', amount: 8500000, note: 'Gaji Oktober — PT Maju Bersama' },
  { id: 'okt-02', date: '2026-10-02', type: 'expense', category: 'Belanja', amount: 780000, note: 'Belanja mingguan' },
  { id: 'okt-03', date: '2026-10-03', type: 'expense', category: 'Transport', amount: 140000, note: 'Bensin motor' },
  { id: 'okt-04', date: '2026-10-05', type: 'expense', category: 'Listrik', amount: 430000, note: 'Tagihan listrik PLN' },
  { id: 'okt-05', date: '2026-10-06', type: 'expense', category: 'Internet', amount: 350000, note: 'Internet rumah 50 Mbps' },
  { id: 'okt-06', date: '2026-10-07', type: 'expense', category: 'Belanja', amount: 590000, note: 'Belanja mingguan' },
  { id: 'okt-07', date: '2026-10-09', type: 'expense', category: 'Sekolah', amount: 1200000, note: 'SPP anak — Oktober' },
  { id: 'okt-08', date: '2026-10-10', type: 'expense', category: 'Air', amount: 175000, note: 'Tagihan air PDAM' },
  { id: 'okt-09', date: '2026-10-12', type: 'expense', category: 'Makan', amount: 110000, note: 'Makan siang keluarga' },
  { id: 'okt-10', date: '2026-10-13', type: 'expense', category: 'Transport', amount: 190000, note: 'Bensin + parkir' },
  { id: 'okt-11', date: '2026-10-14', type: 'expense', category: 'Belanja', amount: 450000, note: 'Belanja mingguan' },
  { id: 'okt-12', date: '2026-10-15', type: 'expense', category: 'Kesehatan', amount: 200000, note: 'Periksa ke dokter' },
  { id: 'okt-13', date: '2026-10-17', type: 'expense', category: 'Hiburan', amount: 220000, note: 'Bioskop keluarga' },
  { id: 'okt-14', date: '2026-10-18', type: 'expense', category: 'Makan', amount: 160000, note: 'Makan malam di luar' },
  { id: 'okt-15', date: '2026-10-20', type: 'expense', category: 'Transport', amount: 130000, note: 'Ojek online' },
  { id: 'okt-16', date: '2026-10-21', type: 'expense', category: 'Belanja', amount: 380000, note: 'Belanja mingguan' },
  { id: 'okt-17', date: '2026-10-23', type: 'expense', category: 'Sekolah', amount: 250000, note: 'Buku & alat tulis' },
  { id: 'okt-18', date: '2026-10-24', type: 'expense', category: 'Makan', amount: 130000, note: 'Makan siang' },
  { id: 'okt-19', date: '2026-10-25', type: 'expense', category: 'Hiburan', amount: 120000, note: 'Langganan streaming' },
  { id: 'okt-20', date: '2026-10-26', type: 'expense', category: 'Transport', amount: 110000, note: 'Parkir & tol' },
  { id: 'okt-21', date: '2026-10-27', type: 'expense', category: 'Lainnya', amount: 150000, note: 'Servis AC' },
  { id: 'okt-22', date: '2026-10-28', type: 'expense', category: 'Belanja', amount: 310000, note: 'Belanja mingguan' },
  // ---- November 2026 ----
  { id: 'nov-01', date: '2026-11-01', type: 'income', category: 'Gaji', amount: 8500000, note: 'Gaji November — PT Maju Bersama' },
  { id: 'nov-02', date: '2026-11-02', type: 'expense', category: 'Belanja', amount: 850000, note: 'Belanja mingguan — pasar & supermarket' },
  { id: 'nov-03', date: '2026-11-03', type: 'expense', category: 'Transport', amount: 150000, note: 'Bensin motor' },
  { id: 'nov-04', date: '2026-11-04', type: 'expense', category: 'Makan', amount: 120000, note: 'Makan siang keluarga' },
  { id: 'nov-05', date: '2026-11-05', type: 'expense', category: 'Listrik', amount: 450000, note: 'Tagihan listrik PLN' },
  { id: 'nov-06', date: '2026-11-06', type: 'expense', category: 'Internet', amount: 350000, note: 'Internet rumah 50 Mbps' },
  { id: 'nov-07', date: '2026-11-07', type: 'expense', category: 'Belanja', amount: 620000, note: 'Belanja mingguan' },
  { id: 'nov-08', date: '2026-11-08', type: 'expense', category: 'Hiburan', amount: 250000, note: 'Bioskop keluarga' },
  { id: 'nov-09', date: '2026-11-09', type: 'expense', category: 'Sekolah', amount: 1200000, note: 'SPP anak — November' },
  { id: 'nov-10', date: '2026-11-10', type: 'expense', category: 'Air', amount: 180000, note: 'Tagihan air PDAM' },
  { id: 'nov-11', date: '2026-11-11', type: 'expense', category: 'Makan', amount: 95000, note: 'Jajan anak sekolah' },
  { id: 'nov-12', date: '2026-11-12', type: 'expense', category: 'Transport', amount: 200000, note: 'Bensin + parkir' },
  { id: 'nov-13', date: '2026-11-13', type: 'expense', category: 'Belanja', amount: 480000, note: 'Belanja mingguan' },
  { id: 'nov-14', date: '2026-11-14', type: 'expense', category: 'Kesehatan', amount: 150000, note: 'Obat & vitamin' },
  { id: 'nov-15', date: '2026-11-15', type: 'income', category: 'Bonus', amount: 500000, note: 'Bonus proyek' },
  { id: 'nov-16', date: '2026-11-15', type: 'expense', category: 'Makan', amount: 180000, note: 'Makan malam di luar' },
  { id: 'nov-17', date: '2026-11-16', type: 'expense', category: 'Hiburan', amount: 150000, note: 'Langganan streaming' },
  { id: 'nov-18', date: '2026-11-17', type: 'expense', category: 'Transport', amount: 120000, note: 'Ojek online' },
  { id: 'nov-19', date: '2026-11-18', type: 'expense', category: 'Belanja', amount: 350000, note: 'Belanja mingguan' },
  { id: 'nov-20', date: '2026-11-19', type: 'expense', category: 'Sekolah', amount: 300000, note: 'Buku & alat tulis' },
  { id: 'nov-21', date: '2026-11-20', type: 'expense', category: 'Makan', amount: 210000, note: 'Makan malam keluarga' },
  { id: 'nov-22', date: '2026-11-21', type: 'expense', category: 'Belanja', amount: 420000, note: 'Belanja mingguan' },
  { id: 'nov-23', date: '2026-11-22', type: 'expense', category: 'Transport', amount: 180000, note: 'Bensin motor' },
  { id: 'nov-24', date: '2026-11-23', type: 'expense', category: 'Kesehatan', amount: 120000, note: 'Vitamin anak' },
  { id: 'nov-25', date: '2026-11-24', type: 'expense', category: 'Makan', amount: 140000, note: 'Makan siang' },
  { id: 'nov-26', date: '2026-11-25', type: 'expense', category: 'Hiburan', amount: 100000, note: 'Pulsa & kuota' },
  { id: 'nov-27', date: '2026-11-26', type: 'expense', category: 'Belanja', amount: 280000, note: 'Belanja mingguan' },
  { id: 'nov-28', date: '2026-11-27', type: 'expense', category: 'Lainnya', amount: 200000, note: 'Perbaikan kran bocor' },
  { id: 'nov-29', date: '2026-11-28', type: 'expense', category: 'Transport', amount: 90000, note: 'Parkir & tol' },
];
