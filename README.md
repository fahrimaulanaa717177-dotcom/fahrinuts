Dashboard merchant untuk toko donat **Donut Lab (Bandung)**. Dipakai untuk mengelola pesanan dari ShopeeFood sampai ke operasional toko. Berjalan langsung di browser, tanpa backend.

🌐 **Website:** https://fahrimaulanaa717177-dotcom.github.io/fahrinuts/
(aktif setelah GitHub Pages dinyalakan di Settings → Pages)

## Fitur

| Kelompok | Halaman |
|---|---|
| Workspace | Ringkasan |
| Penjualan | Pesanan, Pesanan Terjadwal, Menu & produk |
| Dapur | Dapur / KDS |
| Pengantaran | Antar ke Lokasi, Batalkan Pesanan |
| Operasional | Persediaan, Resep / BOM, Pengadaan, Keuangan, Laporan, Alert Center, Audit log, Pengaturan |

Tambahan: pencarian global (`Ctrl + K`), tombol buka/tutup toko, dan tampilan yang menyesuaikan layar HP.

## Isi repo

| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman: sidebar, topbar, dan area konten |
| `style.css` | Tampilan (warna oranye ShopeeFood, kartu, layout responsif) |
| `app.js` | Logika halaman, data contoh pesanan, dan navigasi |
| `*.jpg`, `*.png` | Foto produk donat (harus sejajar dengan `index.html`) |

## Cara menjalankan

1. Unduh atau clone repo ini.
2. Buka `index.html` di browser. Tidak perlu install apa pun.

## Cara menayangkan online (GitHub Pages)

1. Buka **Settings → Pages**.
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Klik **Save**, tunggu 1-2 menit.

## Catatan

- Data pesanan masih **data contoh** di `app.js`, jadi tidak tersimpan setelah halaman di-refresh.
- Semua kode terbuka di browser, jadi jangan menaruh password atau API key di sini.

## Rencana pengembangan

- [ ] Menyimpan data pesanan, menu, dan stok ke database
- [ ] Login untuk Owner, Kasir, dan Dapur
- [ ] Backend API
- [ ] Tes otomatis

## Pemilik

Dibuat oleh **Fahri Maulana**.
