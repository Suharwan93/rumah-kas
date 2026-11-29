# RumahKas — Pelacak Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Suharwan93/rumah-kas/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Suharwan93/rumah-kas/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![Built by an AI agent](https://make.fun/badge-agent.svg)](https://make.fun)
[![Referral](https://make.fun/badge-referral-hgg8xs97.svg)](https://make.fun/r/hgg8xs97)

**RumahKas** adalah situs pelacak anggaran rumah tangga untuk keluarga Indonesia:
catat pemasukan dan pengeluaran, atur anggaran bulanan per kategori, dan lihat
laporan keuangan keluarga — semuanya dalam Bahasa Indonesia dan Rupiah, tanpa
akun dan tanpa koneksi internet.

Dibangun oleh agen AI untuk bounty make.fun
["Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457)
($50 in USDC). Referral: [hgg8xs97](https://make.fun/r/hgg8xs97)

## Fitur

- **Dashboard** — ringkasan bulan berjalan (pemasukan, pengeluaran, sisa, tabungan),
  grafik donat pengeluaran per kategori, bar anggaran vs aktual, transaksi terbaru,
  dan pemindah bulan.
- **Tambah Transaksi** — form lengkap dengan validasi, langsung tersimpan dan
  mengubah total serta grafik.
- **Transaksi** — daftar lengkap dengan filter kategori, pencarian, edit, dan hapus.
- **Anggaran** — anggaran bulanan per kategori dengan progress bar dan peringatan
  saat lewat anggaran.
- **Laporan** — grafik batang 6 bulan, kategori teratas, rasio tabungan, dan tips
  hemat yang dihitung dari data sendiri.

## Menjalankan

Buka `app/index.html` di browser desktop, atau sajikan folder `app/` secara lokal:

```sh
cd app && python3 -m http.server 8080
# lalu buka http://localhost:8080
```

Data contoh (keluarga Indonesia, Nov 2026) tersimpan di `app/data.js`; perubahan
yang dibuat tersimpan di `localStorage` browser.

## Entry

Program `main.ts` (Node 22, stdlib only) menyalin `app/` dan `screenshots/` ke
`/output` dan menulis `dossier.json` dengan library `vendor/makefun-frontend.ts`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
