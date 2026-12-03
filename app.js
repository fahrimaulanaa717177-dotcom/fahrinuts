/* ============================================================
   Donut Lab — ShopeeFood Merchant OS (versi sederhana)
   Struktur mengikuti workspace merchant food delivery: ringkasan,
   pesanan, dapur, pengantaran, dan operasional. Tanpa backend.
   ============================================================ */

const pageNames = {
  overview: 'Ringkasan',
  orders: 'Pesanan',
  scheduled: 'Pesanan Terjadwal',
  menu: 'Menu & produk',
  kitchen: 'Dapur / KDS',
  driver: 'Antar ke Lokasi',
  'batalkan-pesanan': 'Batalkan Pesanan',
  inventory: 'Persediaan',
  recipes: 'Resep / BOM',
  procurement: 'Pengadaan',
  finance: 'Keuangan',
  reports: 'Laporan',
  alerts: 'Alert Center',
  audit: 'Audit log',
  settings: 'Pengaturan'
};

const orders = [
  { id: '#DN-1041', guest: 'Nadia Putri', items: '2 item', detail: ['2× Strawberry Sprinkle', '1× Es Kopi Susu'], type: 'ShopeeFood · Delivery', dest: 'Jl. Cihampelas No. 112, Coblong', total: 96000, status: 'Diproses', cls: 'preparing', time: '12:42' },
  { id: '#DN-1040', guest: 'Raka Mahendra', items: '4 item', detail: ['2× Glazed Original', '1× Cokelat Klasik', '1× Thai Tea'], type: 'ShopeeFood · Delivery', dest: 'Jl. Dago No. 45, Coblong', total: 148000, status: 'Siap', cls: 'ready', time: '12:39' },
  { id: '#DN-1039', guest: 'Bima Pratama', items: '1 item', detail: ['1× Biscoff Crunch'], type: 'ShopeeFood · Pickup', dest: 'Pickup · Donut Lab Cihampelas', total: 28000, status: 'Dibayar', cls: 'paid', time: '12:36' },
  { id: '#DN-1038', guest: 'Salsa Aulia', items: '3 item', detail: ['1× Matcha White Choco', '1× Red Velvet', '2× Glazed Original'], type: 'ShopeeFood · Delivery', dest: 'Jl. Braga No. 78, Sumur Bandung', total: 112000, status: 'Diproses', cls: 'preparing', time: '12:31' },
  { id: '#DN-1037', guest: 'Dito Mahendra', items: '2 item', detail: ['1× Tiramisu Cream', '1× Es Kopi Susu'], type: 'ShopeeFood · Delivery', dest: 'Jl. Riau No. 23, Cibeunying', total: 76000, status: 'Dibayar', cls: 'paid', time: '12:26' },
  { id: '#DN-1036', guest: 'Rani Kusuma', items: '6 item', detail: ['1× Paket 6 Donat', '1× Thai Tea'], type: 'ShopeeFood · Delivery', dest: 'Jl. Setiabudi No. 210, Sukasari', total: 168000, status: 'Diantar', cls: 'delivering', time: '12:18' },
  { id: '#DN-1035', guest: 'Ayu Lestari', items: '4 item', detail: ['2× Blueberry Cheesecake', '1× Cokelat Klasik', '2× Es Kopi Susu'], type: 'ShopeeFood · Preorder', dest: 'Jl. Pasteur No. 17, Sukajadi', total: 132000, status: 'Terjadwal', cls: 'scheduled', time: '13:00' },
  { id: '#DN-1034', guest: 'Andi Wijaya', items: '2 item', detail: ['1× Glazed Original', '1× Cokelat Klasik'], type: 'ShopeeFood · Delivery', dest: 'Jl. Buah Batu No. 90, Lengkong', total: 64000, status: 'Dibatalkan', cls: 'cancelled', time: '11:58' },
  { id: '#DN-1033', guest: 'Maya Sari', items: '3 item', detail: ['1× Paket 6 Donat', '1× Es Kopi Susu'], type: 'ShopeeFood · Delivery', dest: 'Jl. Gatot Subroto No. 55, Batununggal', total: 88000, status: 'Terkirim', cls: 'served', time: '11:42' },
  { id: '#DN-1032', guest: 'Fajar Nugroho', items: '2 item', detail: ['1× Red Velvet', '1× Thai Tea'], type: 'ShopeeFood · Pickup', dest: 'Pickup · Donut Lab Cihampelas', total: 43000, status: 'Dibayar', cls: 'paid', time: '11:30' }
];

const products = [
  { name: 'Glazed Original', cat: 'Donat Klasik', price: 12000, stock: 48, sold: 124, variant: '1 pcs · Box 6', desc: 'Donat empuk dengan lapisan gula klasik.', c1: '#f6c453', c2: '#eaa02e' },
  { name: 'Cokelat Klasik', cat: 'Donat Klasik', price: 15000, stock: 36, sold: 108, variant: '1 pcs · Box 6', desc: 'Cokelat pekat di atas donat lembut.', c1: '#9c6138', c2: '#6d3d22' },
  { name: 'Strawberry Sprinkle', cat: 'Donat Isi', price: 18000, stock: 24, sold: 96, variant: '1 pcs · Box 6', desc: 'Isian selai stroberi dan sprinkle warna.', c1: '#f28ba0', c2: '#d9556d' },
  { name: 'Tiramisu Cream', cat: 'Donat Isi', price: 23000, stock: 9, sold: 74, variant: '1 pcs · Box 6', desc: 'Krim tiramisu dengan taburan bubuk kakao.', c1: '#c6a078', c2: '#8a6544' },
  { name: 'Blueberry Cheesecake', cat: 'Donat Isi', price: 22000, stock: 15, sold: 68, variant: '1 pcs · Box 6', desc: 'Selai blueberry dan krim keju lembut.', c1: '#8e9fd6', c2: '#596fb2' },
  { name: 'Matcha White Choco', cat: 'Donat Premium', price: 24000, stock: 18, sold: 61, variant: '1 pcs · Box 6', desc: 'Matcha Jepang dengan white chocolate.', c1: '#a7c47b', c2: '#719a4c' },
  { name: 'Biscoff Crunch', cat: 'Donat Premium', price: 26000, stock: 12, sold: 58, variant: '1 pcs · Box 6', desc: 'Krim biscoff dan remahan biskuit renyah.', c1: '#d59d6a', c2: '#a96b35' },
  { name: 'Red Velvet', cat: 'Donat Premium', price: 25000, stock: 20, sold: 55, variant: '1 pcs · Box 6', desc: 'Red velvet dengan cream cheese frosting.', c1: '#d96b7d', c2: '#a63e54' },
  { name: 'Es Kopi Susu', cat: 'Minuman', price: 20000, stock: 60, sold: 132, variant: 'Regular · Large', desc: 'Kopi susu dingin dengan gula aren.', c1: '#b98c68', c2: '#7b5133' },
  { name: 'Thai Tea', cat: 'Minuman', price: 18000, stock: 45, sold: 87, variant: 'Regular · Large', desc: 'Teh Thailand manis dengan susu.', c1: '#e9b167', c2: '#c77a2d' },
  { name: 'Paket 6 Donat', cat: 'Paket', price: 96000, stock: 14, sold: 42, variant: 'Pilih 6 rasa', desc: 'Enam donat pilihan dalam satu kotak.', c1: '#f3a6b4', c2: '#df6f86' },
  { name: 'Paket 12 Donat', cat: 'Paket', price: 178000, stock: 8, sold: 31, variant: 'Pilih 12 rasa', desc: 'Dua belas donat untuk berbagi bersama.', c1: '#e2b28e', c2: '#c98657' }
];

const productImages = {
  'Glazed Original': 'minidonut6.jpg',
  'Cokelat Klasik': 'donutcoklat1-opt.jpg',
  'Strawberry Sprinkle': 'donutstr1-opt.jpg',
  'Tiramisu Cream': '13_BlackForest_edit-opt.png',
  'Blueberry Cheesecake': 'donutbc1-opt.jpg',
  'Matcha White Choco': 'donutmt1-opt.jpg',
  'Biscoff Crunch': 'donutoo1-opt.jpg',
  'Red Velvet': 'donutbc2-opt.jpg',
  'Paket 6 Donat': 'donut-slide-1.jpg',
  'Paket 12 Donat': 'chocolatehazelnutcreamdoughnuts1-1-of-1.jpg'
};

const inventory = [
  { name: 'Tepung Serbaguna', cat: 'Bahan utama', unit: 'kg', stock: 24, min: 10, cost: 16000 },
  { name: 'Gula Halus', cat: 'Bahan utama', unit: 'kg', stock: 8, min: 4, cost: 18000 },
  { name: 'Cokelat Compound', cat: 'Bahan utama', unit: 'kg', stock: 6, min: 5, cost: 95000 },
  { name: 'Mentega', cat: 'Dairy', unit: 'kg', stock: 3.5, min: 4, cost: 120000, expiry: '18 Des 2026' },
  { name: 'Ragi Instan', cat: 'Bahan dasar', unit: 'kg', stock: 1.2, min: 1, cost: 75000 },
  { name: 'Susu Bubuk', cat: 'Dairy', unit: 'kg', stock: 2.8, min: 2, cost: 110000, expiry: '12 Des 2026' },
  { name: 'Strawberry Jam', cat: 'Sirup', unit: 'kg', stock: 4, min: 3, cost: 65000 },
  { name: 'Matcha Powder', cat: 'Bahan utama', unit: 'kg', stock: 1.1, min: 1, cost: 280000 },
  { name: 'Minyak Goreng', cat: 'Bahan utama', unit: 'liter', stock: 18, min: 8, cost: 22000 },
  { name: 'Sprinkles', cat: 'Topping', unit: 'kg', stock: 2.5, min: 1, cost: 45000 },
  { name: 'Keju Cream', cat: 'Dairy', unit: 'kg', stock: 2.2, min: 2, cost: 88000 },
  { name: 'Kemasan Box 6', cat: 'Kemasan', unit: 'pcs', stock: 120, min: 50, cost: 2500 },
  { name: 'Kemasan Box 12', cat: 'Kemasan', unit: 'pcs', stock: 40, min: 50, cost: 3800 }
];

const schedules = [
  { id: 'SCH-501', name: 'Nadia Putri', phone: '0812-3456-7890', date: '4 Des 2026', time: '13:00', address: 'Jl. Cihampelas No. 112, Coblong', items: '4 item', detail: ['2× Blueberry Cheesecake', '2× Es Kopi Susu'], total: 132000, status: 'Terkonfirmasi' },
  { id: 'SCH-502', name: 'Bima Pratama', phone: '0813-2211-4455', date: '4 Des 2026', time: '14:00', address: 'Jl. Dago No. 45, Coblong', items: '2 item', detail: ['1× Biscoff Crunch', '1× Thai Tea'], total: 56000, status: 'Menunggu konfirmasi' },
  { id: 'SCH-503', name: 'Salsa Aulia', phone: '0821-7788-9900', date: '4 Des 2026', time: '16:30', address: 'Jl. Braga No. 78, Sumur Bandung', items: '6 item', detail: ['1× Paket 6 Donat', '1× Es Kopi Susu'], total: 186000, status: 'Terkonfirmasi' },
  { id: 'SCH-504', name: 'Keluarga Hartono', phone: '0819-1122-3344', date: '4 Des 2026', time: '18:00', address: 'Jl. Setiabudi No. 210, Sukasari', items: '12 item', detail: ['1× Paket 12 Donat', '2× Thai Tea'], total: 324000, status: 'Menunggu konfirmasi' },
  { id: 'SCH-505', name: 'Rina Marlina', phone: '0857-6677-8899', date: '4 Des 2026', time: '10:00', address: 'Jl. Buah Batu No. 90, Lengkong', items: '3 item', detail: ['2× Glazed Original', '1× Es Kopi Susu'], total: 96000, status: 'Dibatalkan' }
];

const recipes = [
  { name: 'Glazed Original', cat: 'Donat Klasik', price: 12000, hpp: 3200, ingredients: 'Tepung 80 g · Ragi 2 g · Gula 20 g · Mentega 10 g' },
  { name: 'Cokelat Klasik', cat: 'Donat Klasik', price: 15000, hpp: 4100, ingredients: 'Tepung 80 g · Cokelat compound 25 g · Mentega 12 g' },
  { name: 'Strawberry Sprinkle', cat: 'Donat Isi', price: 18000, hpp: 5000, ingredients: 'Tepung 80 g · Strawberry jam 30 g · Sprinkles 5 g' },
  { name: 'Matcha White Choco', cat: 'Donat Premium', price: 24000, hpp: 6800, ingredients: 'Tepung 80 g · Matcha 6 g · White chocolate 20 g' },
  { name: 'Biscoff Crunch', cat: 'Donat Premium', price: 26000, hpp: 7300, ingredients: 'Tepung 80 g · Krim biscoff 35 g · Remahan biskuit 10 g' },
  { name: 'Tiramisu Cream', cat: 'Donat Isi', price: 23000, hpp: 6400, ingredients: 'Tepung 80 g · Krim tiramisu 30 g · Bubuk kakao 4 g' },
  { name: 'Red Velvet', cat: 'Donat Premium', price: 25000, hpp: 6900, ingredients: 'Tepung 80 g · Red velvet base 12 g · Cream cheese 25 g' },
  { name: 'Blueberry Cheesecake', cat: 'Donat Isi', price: 22000, hpp: 6100, ingredients: 'Tepung 80 g · Blueberry jam 30 g · Keju cream 20 g' }
];

const purchaseOrders = [
  { no: 'PO-2026-0912', supplier: 'PT Sumber Tepung', date: '3 Des 2026', items: 3, total: 2450000, paid: 1500000, received: 2450000, status: 'Sebagian diterima', cls: 'warning' },
  { no: 'PO-2026-0911', supplier: 'CV Susu Nusantara', date: '2 Des 2026', items: 2, total: 1820000, paid: 1820000, received: 1820000, status: 'Diterima', cls: 'ready' },
  { no: 'PO-2026-0910', supplier: 'Toko Kemasan Jaya', date: '1 Des 2026', items: 2, total: 780000, paid: 0, received: 0, status: 'Dikirim', cls: 'info' },
  { no: 'PO-2026-0909', supplier: 'PT Sumber Tepung', date: '28 Nov 2026', items: 4, total: 3100000, paid: 3100000, received: 3100000, status: 'Diterima', cls: 'ready' }
];

const purchaseRequests = [
  { no: 'PR-2026-0341', note: 'Restock bahan premium minggu ini', date: '4 Des 2026', by: 'Dina Amalia', items: 3, total: 1240000, status: 'Menunggu persetujuan', cls: 'warning' },
  { no: 'PR-2026-0340', note: 'Kemasan box 12 hampir habis', date: '3 Des 2026', by: 'Sari Wulandari', items: 1, total: 380000, status: 'Disetujui', cls: 'ready' },
  { no: 'PR-2026-0339', note: 'Tambahan topping sprinkle', date: '2 Des 2026', by: 'Budi Santoso', items: 2, total: 265000, status: 'Dikonversi ke PO', cls: 'info' }
];

const suppliers = [
  { name: 'PT Sumber Tepung', contact: '0811-2200-3344', goods: 'Tepung, gula, ragi', term: '30 hari', status: 'Aktif' },
  { name: 'CV Susu Nusantara', contact: '0812-8899-1122', goods: 'Susu, mentega, keju', term: '14 hari', status: 'Aktif' },
  { name: 'Toko Kemasan Jaya', contact: '0813-4455-6677', goods: 'Box, paper bag, stiker', term: 'COD', status: 'Aktif' }
];

const journal = [
  { date: '4 Des', desc: 'Penjualan harian ShopeeFood & POS', account: 'Pendapatan penjualan', debit: 0, credit: 3240000 },
  { date: '4 Des', desc: 'HPP penjualan hari ini', account: 'Beban HPP', debit: 923000, credit: 0 },
  { date: '4 Des', desc: 'Pembelian topping & sprinkle', account: 'Persediaan', debit: 265000, credit: 0 },
  { date: '3 Des', desc: 'Pembayaran PO-2026-0911', account: 'Utang usaha', debit: 1820000, credit: 0 },
  { date: '3 Des', desc: 'Pembayaran PO-2026-0911', account: 'Kas bank', debit: 0, credit: 1820000 },
  { date: '2 Des', desc: 'Listrik & air toko', account: 'Beban operasional', debit: 850000, credit: 0 },
  { date: '1 Des', desc: 'Gaji tim produksi', account: 'Beban gaji', debit: 4200000, credit: 0 },
  { date: '1 Des', desc: 'Setoran kas ke bank', account: 'Kas bank', debit: 2500000, credit: 0 }
];

const reportPeriods = {
  today: { label: 'Hari ini', sales: 3240000, trx: 27, avg: 120000, hpp: 28.5, labels: ['08', '10', '12', '14', '16', '18', '20'], bars: [120000, 340000, 780000, 560000, 420000, 610000, 410000] },
  '7d': { label: '7 hari terakhir', sales: 20300000, trx: 168, avg: 120833, hpp: 28.2, labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], bars: [2100000, 2400000, 1900000, 2800000, 3100000, 4200000, 3800000] },
  '30d': { label: '30 hari terakhir', sales: 84600000, trx: 702, avg: 120512, hpp: 28.4, labels: ['1-5', '6-10', '11-15', '16-20', '21-25', '26-30', 'Lain'], bars: [13800000, 14200000, 12700000, 14600000, 13900000, 15400000, 0] },
  month: { label: 'Bulan ini', sales: 48750000, trx: 405, avg: 120370, hpp: 28.3, labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'], bars: [6200000, 7100000, 6900000, 7500000, 6800000, 7200000, 7050000] }
};

const alerts = [
  { id: 'AL-1', level: 'critical', icon: '📦', title: 'Stok Biscoff Crunch tinggal 12 pcs', desc: 'Di bawah batas aman 15 pcs. Segera buat purchase order.', time: '5 menit lalu', done: false },
  { id: 'AL-2', level: 'critical', icon: '🧈', title: 'Mentega di bawah stok minimum', desc: 'Sisa 3,5 kg dari minimum 4 kg. Produksi hari ini membutuhkan 6 kg.', time: '18 menit lalu', done: false },
  { id: 'AL-3', level: 'warning', icon: '📦', title: 'Kemasan Box 12 hampir habis', desc: 'Sisa 40 pcs, di bawah minimum 50 pcs.', time: '1 jam lalu', done: false },
  { id: 'AL-4', level: 'warning', icon: '💳', title: 'PO-2026-0910 belum dibayar', desc: 'Sisa tagihan Rp 780.000 ke Toko Kemasan Jaya.', time: '2 jam lalu', done: false },
  { id: 'AL-5', level: 'info', icon: '🥛', title: 'Susu bubuk mendekati kedaluwarsa', desc: 'Batch SUS-1204 kedaluwarsa 12 Des 2026. Gunakan lebih dulu.', time: '3 jam lalu', done: false },
  { id: 'AL-6', level: 'info', icon: '🔄', title: 'Sinkronisasi terakhir berhasil', desc: 'Data kasir dan dapur tersinkron 2 menit lalu.', time: '2 menit lalu', done: false }
];

const auditLog = [
  { time: '4 Des 12:42', user: 'Dina Amalia', module: 'Pesanan', action: 'Ubah status', detail: '#DN-1041 → Diproses' },
  { time: '4 Des 12:39', user: 'Budi Santoso', module: 'Dapur', action: 'Tandai siap', detail: '#DN-1040 siap disajikan' },
  { time: '4 Des 12:31', user: 'Sari Wulandari', module: 'Pesanan', action: 'Buat pesanan', detail: '#DN-1038 · ShopeeFood · Delivery' },
  { time: '4 Des 11:58', user: 'Sari Wulandari', module: 'Pesanan', action: 'Batalkan pesanan', detail: '#DN-1034 · stok dikembalikan' },
  { time: '4 Des 10:15', user: 'Dina Amalia', module: 'Menu', action: 'Ubah menu', detail: 'Biscoff Crunch · harga Rp 26.000' },
  { time: '4 Des 09:48', user: 'Budi Santoso', module: 'Persediaan', action: 'Stok opname', detail: 'Mentega 3,5 kg · selisih -0,5 kg' },
  { time: '3 Des 18:20', user: 'Dina Amalia', module: 'Keuangan', action: 'Bayar PO', detail: 'PO-2026-0911 · Rp 1.820.000' },
  { time: '3 Des 16:02', user: 'Raka Pratama', module: 'Pengadaan', action: 'Buat PO', detail: 'PO-2026-0912 · PT Sumber Tepung' },
  { time: '3 Des 14:33', user: 'Nadia Putri', module: 'Terjadwal', action: 'Konfirmasi pesanan', detail: 'SCH-501 · 13:00 · Jl. Cihampelas' },
  { time: '2 Des 11:10', user: 'Dina Amalia', module: 'Pengaturan', action: 'Ubah profil', detail: 'Jam operasional 08.00–21.00' }
];

const state = {
  page: 'overview',
  open: true,
  orderFilter: 'Semua',
  menuCat: 'Semua',
  menuQuery: '',
  procTab: 'po',
  reportPeriod: 'today',
  auditFilter: 'Semua'
};

const money = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const fmtQty = n => Number(n || 0).toLocaleString('id-ID', { maximumFractionDigits: 2 });
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const dateLabel = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();
const inventoryValue = () => inventory.reduce((n, x) => n + x.stock * x.cost, 0);
const activeSchedules = () => schedules.filter(r => r.status !== 'Dibatalkan');
const liveOrders = () => orders.filter(o => o.cls !== 'cancelled');
const salesToday = () => liveOrders().reduce((n, o) => n + o.total, 0);
const lowStock = () => inventory.filter(x => x.stock <= x.min);

function badge(label, cls) { return `<span class="status ${cls}">${label}</span>`; }
function orderBadge(o) { return badge(o.status, o.cls); }
function resBadge(r) { return badge(r.status, r.status === 'Terkonfirmasi' ? 'ready' : r.status === 'Dibatalkan' ? 'cancelled' : 'pending'); }

function heading(title, subtitle, actions = '') {
  return `<div class="page-heading"><div><div class="eyebrow">ShopeeFood · Donut Lab Bandung · ${dateLabel}</div><h1>${title}</h1><div class="subtitle">${subtitle}</div></div><div class="heading-actions">${actions}</div></div>`;
}

function stat(label, value, foot, icon, trend = '') {
  return `<div class="stat-card"><div class="stat-top">${label}<span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${trend ? `<span class="trend">${trend}</span> ` : ''}${foot}</div></div>`;
}

function shortMoney(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return Math.round(n / 1000) + ' rb';
  return String(n);
}

function chartBars(labels, values, title, caption) {
  const max = Math.max(...values, 1);
  const bars = labels.map((label, i) => `<div class="bar-col"><span class="bar-value">${shortMoney(values[i])}</span><div class="bar-track"><div class="bar" style="height:${Math.max(3, Math.round(values[i] / max * 100))}%"></div></div><span class="bar-label">${label}</span></div>`).join('');
  return `<div class="panel"><div class="panel-head"><div><div class="panel-title">${title}</div><div class="panel-caption">${caption}</div></div></div><div class="chart">${bars}</div></div>`;
}

function orderTable(rows, title, caption, allLink = true) {
  const body = rows.length ? rows.map(o => `<tr>
    <td><b>${o.id}</b><span class="subcell">${o.type}</span></td>
    <td>${o.guest}</td>
    <td>${o.items}<span class="subcell">${(o.detail || []).join(' · ')}</span></td>
    <td class="amount">${money(o.total)}</td>
    <td>${orderBadge(o)}</td>
    <td>${o.time}</td>
    <td style="text-align:right"><button class="link-btn" data-action="order-detail:${o.id}">Detail</button></td>
  </tr>`).join('') : '<tr><td colspan="7" class="empty-state">Tidak ada pesanan pada filter ini.</td></tr>';
  return `<div class="panel"><div class="panel-head"><div><div class="panel-title">${title}</div><div class="panel-caption">${caption}</div></div>${allLink ? '<button class="link-btn" data-page="orders">Lihat semua →</button>' : ''}</div><div class="table-wrap"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Item</th><th>Total</th><th>Status</th><th>Waktu</th><th style="text-align:right">Aksi</th></tr></thead><tbody>${body}</tbody></table></div></div>`;
}

/* ---------- Ringkasan ---------- */
function overviewPage() {
  const shopeeOrders = orders.filter(o => o.type.startsWith('ShopeeFood'));
  const deliveryCount = orders.filter(o => o.type.includes('Delivery')).length;
  const pickupCount = orders.filter(o => o.type.includes('Pickup')).length;
  const scheduledCount = activeSchedules().length;
  const avg = liveOrders().length ? Math.round(salesToday() / liveOrders().length) : 0;
  const chart = chartBars(
    ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    [2100000, 2400000, 1900000, 2800000, 3100000, 4200000, 3800000],
    'Penjualan 7 hari terakhir',
    `Total ${money(20300000)} · rata-rata ${money(2900000)} per hari`
  );
  const channels = `<div class="panel"><div class="panel-head"><div><div class="panel-title">Kanal penjualan</div><div class="panel-caption">Kontribusi pesanan hari ini</div></div></div><div class="channel-list">
    <div><div class="channel-top"><span class="channel-name">🛵 ShopeeFood Delivery</span><b>62%</b></div><div class="channel-bar"><span style="width:62%"></span></div><div class="channel-meta">18 pesanan · ${money(2008800)}</div></div>
    <div><div class="channel-top"><span class="channel-name">🥡 ShopeeFood Pickup</span><b>23%</b></div><div class="channel-bar"><span style="width:23%;background:#ffa06b"></span></div><div class="channel-meta">7 pesanan · ${money(745200)}</div></div>
    <div><div class="channel-top"><span class="channel-name">🏪 POS Toko</span><b>15%</b></div><div class="channel-bar"><span style="width:15%;background:#7b9b63"></span></div><div class="channel-meta">4 pesanan · ${money(486000)}</div></div>
  </div></div>`;

  const low = lowStock().slice(0, 3).map(x => `<div class="alert-item"><span class="alert-icon">📦</span><div class="alert-body"><b>${x.name}</b><small>Sisa ${fmtQty(x.stock)} ${x.unit} · minimum ${fmtQty(x.min)} ${x.unit}</small></div>${badge('Menipis', 'critical')}</div>`).join('');
  const lowPanel = `<div class="panel"><div class="panel-head"><div><div class="panel-title">Stok menipis</div><div class="panel-caption">Bahan yang perlu segera di-restock</div></div><button class="link-btn" data-page="inventory">Kelola →</button></div><div class="alert-list">${low}</div></div>`;

  const ledger = `<div class="panel"><div class="panel-head"><div><div class="panel-title">Arus kas hari ini</div><div class="panel-caption">Ringkasan masuk dan keluar</div></div><button class="link-btn" data-page="finance">Detail →</button></div><div class="ledger-list">
    <div class="ledger-row"><div><b>Pesanan ShopeeFood</b><small>Delivery & pickup</small></div><span class="ledger-amount in">+ ${money(1240000)}</span></div>
    <div class="ledger-row"><div><b>Saldo ShopeePay</b><small>Pembayaran non-tunai</small></div><span class="ledger-amount in">+ ${money(2000000)}</span></div>
    <div class="ledger-row"><div><b>Pembelian bahan</b><small>Topping & kemasan</small></div><span class="ledger-amount out">− ${money(420000)}</span></div>
    <div class="ledger-row"><div><b>Saldo bersih</b><small>Hari ini</small></div><span class="ledger-amount in">+ ${money(2820000)}</span></div>
  </div></div>`;

  return heading(
    `${greeting()}, Dina 👋`,
    'Berikut ringkasan operasional Donut Lab hari ini — ikut berubah mengikuti pesanan, menu, dan pengantaran ShopeeFood. Semua data contoh tersimpan di halaman ini.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button><button class="btn btn-primary" data-action="new-order">+ Pesanan baru</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Penjualan hari ini', money(salesToday()), `dari ${liveOrders().length} pesanan tercatat`, '💵', '+12%')}
      ${stat('Pesanan masuk', String(orders.length), `${orders.filter(o => o.cls === 'preparing').length} perlu diproses · ${orders.filter(o => o.cls === 'ready').length} siap`, '🧾')}
      ${stat('Rata-rata transaksi', money(avg), `dari ${liveOrders().length} transaksi`, '📈', '+4%')}
      ${stat('Pesanan ShopeeFood', String(shopeeOrders.length), `${deliveryCount} delivery · ${pickupCount} pickup · ${scheduledCount} preorder`, '🛵', 'kanal utama')}
    </div>
    <div class="dashboard-grid">${chart}${channels}</div>
    ${orderTable(orders.slice(0, 6), 'Pesanan terbaru', 'Pantau pesanan yang baru masuk dari ShopeeFood dan POS toko')}
    <div class="bottom-grid">${lowPanel}${ledger}</div>`;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 19) return 'Selamat sore';
  return 'Selamat malam';
}

/* ---------- Pesanan ---------- */
function ordersPage() {
  const filters = ['Semua', 'Diproses', 'Siap', 'Diantar', 'Terkirim', 'Dibayar', 'Dibatalkan', 'Terjadwal'];
  const chips = filters.map(f => {
    const n = f === 'Semua' ? orders.length : orders.filter(o => o.status === f).length;
    return `<button class="filter-chip${state.orderFilter === f ? ' selected' : ''}" data-action="order-filter" data-filter="${f}">${f} <b>${n}</b></button>`;
  }).join('');
  const rows = state.orderFilter === 'Semua' ? orders : orders.filter(o => o.status === state.orderFilter);
  return heading(
    'Semua pesanan',
    'Pantau dan kelola pesanan masuk dari ShopeeFood Delivery, ShopeeFood Pickup, dan POS toko.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button><button class="btn btn-primary" data-action="new-order">+ Pesanan baru</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Semua pesanan', String(orders.length), 'Tersinkron dengan akun toko', '🧾')}
      ${stat('Perlu diproses', String(orders.filter(o => o.cls === 'preparing').length), 'Masuk ke antrean dapur', '👨‍🍳', 'segera')}
      ${stat('Siap diantar', String(orders.filter(o => o.cls === 'ready').length), 'Menunggu diambil driver', '🛵')}
      ${stat('Terkirim', String(orders.filter(o => o.cls === 'served').length), 'Selesai diantar driver', '✅')}
    </div>
    <div class="filter-row">${chips}</div>
    ${orderTable(rows, state.orderFilter === 'Semua' ? 'Semua pesanan' : `Pesanan · ${state.orderFilter}`, `${rows.length} pesanan ditampilkan`, false)}`;
}

/* ---------- Pesanan terjadwal ---------- */
function scheduledPage() {
  const active = activeSchedules();
  const confirmed = active.filter(r => r.status === 'Terkonfirmasi').length;
  const waiting = active.filter(r => r.status !== 'Terkonfirmasi').length;
  const totalValue = active.reduce((n, r) => n + r.total, 0);
  const next = active.slice().sort((a, b) => a.time.localeCompare(b.time))[0];
  const nextStrip = next ? `<div class="res-next"><span class="res-next-icon">🛵</span><div><b>Pengantaran berikutnya — ${next.id} · ${next.name}</b><small>${next.date} pukul ${next.time} · ${next.items} · ${next.address}</small></div><span class="res-next-time">${next.time}</span></div>` : '';
  const card = r => `<div class="booking-card"><div><b>${r.id} · ${r.name}</b><small>⏰ ${r.date} pukul ${r.time} · ${r.items}<br>📍 ${r.address}<br>${(r.detail || []).join(' · ')}</small></div><div class="booking-side"><b>${money(r.total)}</b>${resBadge(r)}${r.status !== 'Terkonfirmasi' ? `<button class="btn btn-mini btn-primary" data-action="confirm-res:${r.id}">Konfirmasi</button>` : `<button class="btn btn-mini" data-action="res-detail:${r.id}">Detail</button>`}<button class="link-btn danger-link" data-action="cancel-res:${r.id}">Batalkan</button></div></div>`;
  const cards = active.map(card).join('');
  const cancelled = schedules.filter(r => r.status === 'Dibatalkan');
  const history = cancelled.length ? `<div class="panel"><div class="panel-head"><div><div class="panel-title">Riwayat pesanan terjadwal</div><div class="panel-caption">Pesanan yang dibatalkan tetap tersimpan sebagai arsip</div></div></div><div class="booking-grid">${cancelled.map(card).join('')}</div></div>` : '';
  return heading(
    'Pesanan Terjadwal',
    'Pesanan <b>preorder ShopeeFood</b> dengan slot pengantaran tertentu. Konfirmasi pesanan sebelum jam kirim, lalu driver mengantar sesuai jadwal ke lokasi pelanggan.',
    '<button class="btn btn-primary" data-action="new-res">+ Pesanan terjadwal</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Terjadwal hari ini', String(active.length), `${cancelled.length} dibatalkan`, '🕒')}
      ${stat('Terkonfirmasi', String(confirmed), 'siap masuk antrean driver', '✅')}
      ${stat('Menunggu konfirmasi', String(waiting), 'Perlu dicek sebelum dikirim', '⏳', waiting ? 'tindak lanjuti' : '')}
      ${stat('Nilai terjadwal', money(totalValue), 'total preorder aktif', '💵')}
    </div>
    ${nextStrip}
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Jadwal pengantaran</div><div class="panel-caption">Semua preorder ShopeeFood aktif hari ini</div></div></div><div class="booking-grid">${cards}</div></div>
    ${history}`;
}

/* ---------- Menu & produk ---------- */
function menuPage() {
  const cats = ['Semua', ...new Set(products.map(p => p.cat))];
  const chips = cats.map(c => {
    const n = c === 'Semua' ? products.length : products.filter(p => p.cat === c).length;
    return `<button class="filter-chip${state.menuCat === c ? ' selected' : ''}" data-action="menucat" data-menucat="${c}">${c} <b>${n}</b></button>`;
  }).join('');
  const base = state.menuCat === 'Semua' ? products : products.filter(p => p.cat === state.menuCat);
  const cards = base.map(p => `<article class="product-card" data-search="${esc((p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase())}">
    ${productImages[p.name] ? `<img class="product-photo" src="img/${productImages[p.name]}" alt="${esc(p.name)}" loading="lazy" />` : `<div class="donut" style="--c1:${p.c1};--c2:${p.c2}"></div>`}
    <div class="product-info">
      <div class="product-top"><b>${p.name}</b><span class="price">${money(p.price)}</span></div>
      <div class="product-meta">${p.cat} · stok ${p.stock} pcs</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-actions"><span class="status ${p.stock <= 12 ? 'warning' : 'ready'}">${p.stock <= 12 ? 'Stok rendah' : 'Aktif'}</span><button class="link-btn" data-action="product-edit:${p.name}">Ubah</button></div>
    </div>
  </article>`).join('');
  return heading(
    'Menu & produk',
    'Pilih kategori — Donat Klasik, Donat Isi, Donat Premium, Minuman, dan Paket — agar produk lebih cepat ditemukan; kelola varian, stok, dan harga di sini.',
    '<button class="btn btn-primary" data-action="add-menu">+ Tambah menu</button>'
  ) +
    `<div class="filter-row">${chips}</div>
    <div class="panel">
      <div class="panel-head menu-head"><div><div class="panel-title">${state.menuCat === 'Semua' ? 'Menu aktif' : 'Menu · ' + state.menuCat}</div><div class="panel-caption"><b id="menuCount">${base.length}</b> produk ditampilkan · klik "Ubah" untuk mengatur varian dan stok</div></div><div class="menu-search"><input class="input" id="menuSearch" type="search" placeholder="⌕ Cari menu donat…" value="${esc(state.menuQuery)}" autocomplete="off" aria-label="Cari menu"><button class="link-btn menu-search-x" data-action="menu-search-clear" ${state.menuQuery ? '' : 'hidden'}>✕</button></div></div>
      <div class="menu-grid" id="menuGrid">${cards}</div>
    </div>
    <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
      <div><b style="font-size:12.5px">Keranjang pesanan cepat</b><div class="panel-caption">3 item · ShopeeFood · pelanggan Nadia Putri</div></div>
      <div style="display:flex;align-items:center;gap:12px"><b>${money(84000)}</b><button class="btn btn-primary" data-action="checkout">Checkout pesanan</button></div>
    </div>`;
}

/* ---------- Dapur / KDS ---------- */
function kitchenPage() {
  const scheduled = orders.filter(o => o.cls === 'scheduled');
  const incoming = orders.filter(o => o.cls === 'paid');
  const prep = orders.filter(o => o.cls === 'preparing');
  const ready = orders.filter(o => o.cls === 'ready');

  const ticket = (o, button) => `<div class="ticket"><div class="ticket-top"><span>${o.id}</span><span>${o.time}</span></div><small>${o.guest} · ${o.type}</small><ul>${(o.detail || []).map(d => `<li>${d}</li>`).join('')}</ul><span class="ticket-status">${button}<i class="ticket-age ${o.cls === 'preparing' ? 'warm' : ''}">${o.cls === 'scheduled' ? 'terjadwal' : '12 mnt'}</i></span></div>`;
  const col = (title, list, button, empty) => `<div class="kitchen-column"><h3>${title}<span class="nav-count">${list.length}</span></h3>${list.length ? list.map(o => ticket(o, button(o))).join('') : `<div class="empty-state">${empty}</div>`}</div>`;

  return heading(
    'Kitchen display system',
    'Pesanan preorder muncul di kolom <b>Terjadwal</b> dan otomatis naik ke <b>Baru masuk</b> saat jam pengantaran tiba. Setelah ditandai <b>Siap</b>, pesanan langsung muncul di workspace <b>Antar ke Lokasi</b> untuk diambil driver.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="kitchen-board">
      ${col('Terjadwal (preorder)', scheduled, o => `<button class="btn btn-primary" data-action="start-prep:${o.id}">Mulai menyiapkan →</button>`, 'Tidak ada pesanan terjadwal.')}
      ${col('Baru masuk', incoming, o => `<button class="btn btn-primary" data-action="start-prep:${o.id}">Mulai menyiapkan →</button>`, 'Belum ada pesanan baru.')}
      ${col('Sedang disiapkan', prep, o => `<button class="btn" data-action="mark-ready:${o.id}">Tandai siap →</button>`, 'Tidak ada antrean dapur.')}
      ${col('Siap disajikan', ready, o => badge('Menunggu driver', 'ready'), 'Belum ada yang siap. Setelah dapur menandai Siap, pesanan menunggu diambil driver.')}
    </div>`;
}

/* ---------- Antar ke lokasi (driver) ---------- */
function driverPage() {
  const ready = orders.filter(o => o.cls === 'ready');
  const onTheWay = orders.filter(o => o.cls === 'delivering');
  const delivered = orders.filter(o => o.cls === 'served');
  const active = [...ready, ...onTheWay, ...delivered];
  const ticket = (o, button) => `<div class="ticket"><div class="ticket-top"><span>${o.id}</span><span>${o.time}</span></div><small>${o.guest} · ${o.type}</small><div class="dest-line"><span>📍</span>${o.dest || 'Lokasi pelanggan'}</div><ul>${(o.detail || []).map(d => `<li>${d}</li>`).join('')}</ul><span class="ticket-status">${button}</span></div>`;
  const col = (title, list, button, empty) => `<div class="kitchen-column"><h3>${title}<span class="nav-count">${list.length}</span></h3>${list.length ? list.map(o => ticket(o, button(o))).join('') : `<div class="empty-state">${empty}</div>`}</div>`;
  const rows = active.length ? active.map(o => `<tr>
    <td><b>${o.id}</b><span class="subcell">${o.type}</span></td>
    <td>${o.guest}</td>
    <td>${o.dest || 'Lokasi pelanggan'}</td>
    <td class="amount">${money(o.total)}</td>
    <td>${orderBadge(o)}</td>
    <td>${o.time}</td>
  </tr>`).join('') : '<tr><td colspan="6" class="empty-state">Belum ada pengantaran hari ini.</td></tr>';
  return heading(
    'Antar ke Lokasi',
    'Pesanan yang <b>siap dari dapur</b> masuk ke antrean driver. Ambil pesanan, antar ke lokasi tujuan, lalu tandai <b>Terkirim</b> setelah sampai.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Siap diambil', String(ready.length), 'sudah siap dari dapur', '🛵', ready.length ? 'segera ambil' : 'lancar')}
      ${stat('Sedang diantar', String(onTheWay.length), 'driver menuju lokasi', '📍', onTheWay.length ? onTheWay.length + ' perjalanan' : 'kosong')}
      ${stat('Terkirim', String(delivered.length), 'selesai diantar hari ini', '✅', delivered.length ? delivered.length + ' pesanan' : '')}
      ${stat('Pesanan aktif', String(liveOrders().length), 'termasuk yang masih diproses', '🧾')}
    </div>
    <div class="kitchen-board three">
      ${col('Siap diambil', ready, o => `<button class="btn btn-primary" data-action="dispatch-order:${o.id}">Ambil & antar →</button>`, 'Tidak ada pesanan yang menunggu driver.')}
      ${col('Sedang diantar', onTheWay, o => `<button class="btn" data-action="complete-delivery:${o.id}">Tandai terkirim →</button>`, 'Tidak ada pengantaran berjalan.')}
      ${col('Terkirim', delivered, o => badge('Terkirim', 'served'), 'Belum ada pesanan yang selesai diantar.')}
    </div>
    <div class="panel" style="margin-top:14px"><div class="panel-head"><div><div class="panel-title">Daftar pengantaran</div><div class="panel-caption">Pesanan yang siap, sedang diantar, dan sudah sampai tujuan</div></div><button class="link-btn" data-page="orders">Semua pesanan →</button></div><div class="table-wrap"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Tujuan</th><th>Total</th><th>Status</th><th>Waktu</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}

/* ---------- Batalkan pesanan ---------- */
function cancelOrdersPage() {
  const cancellable = orders.filter(o => !['cancelled', 'served', 'delivering'].includes(o.cls));
  const cancelled = orders.filter(o => o.cls === 'cancelled');
  const activeValue = cancellable.reduce((n, o) => n + o.total, 0);
  const cancelledValue = cancelled.reduce((n, o) => n + o.total, 0);
  const activeRows = cancellable.length ? cancellable.map(o => `<tr>
    <td><b>${o.id}</b><span class="subcell">${o.type}</span></td>
    <td>${o.guest}</td>
    <td>${o.items}<span class="subcell">${(o.detail || []).join(' · ')}</span></td>
    <td class="amount">${money(o.total)}</td>
    <td>${orderBadge(o)}</td>
    <td>${o.time}</td>
    <td style="text-align:right"><button class="link-btn danger-link" data-action="cancel-order:${o.id}">Batalkan</button></td>
  </tr>`).join('') : '<tr><td colspan="7" class="empty-state">Tidak ada pesanan aktif yang bisa dibatalkan.</td></tr>';
  const historyRows = cancelled.length ? cancelled.map(o => `<tr>
    <td><b>${o.id}</b><span class="subcell">${o.type}</span></td>
    <td>${o.guest}</td>
    <td>${o.items}<span class="subcell">${(o.detail || []).join(' · ')}</span></td>
    <td class="amount">${money(o.total)}</td>
    <td>${orderBadge(o)}</td>
    <td>${o.time}</td>
  </tr>`).join('') : '<tr><td colspan="6" class="empty-state">Belum ada pesanan yang dibatalkan hari ini.</td></tr>';
  return heading(
    'Batalkan Pesanan',
    'Batalkan pesanan aktif dengan menekan tombol <b>Batalkan</b>. Status berubah menjadi <b>Dibatalkan</b> dan data tetap tersimpan di riwayat — pesanan yang sudah dibayar dicatat sebagai refund.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Pesanan aktif', String(cancellable.length), 'masih berjalan hari ini', '🧾', cancellable.length ? 'bisa dibatalkan' : 'tidak ada')}
      ${stat('Nilai pesanan aktif', money(activeValue), 'total transaksi berjalan', '💵')}
      ${stat('Sudah dibatalkan', String(cancelled.length), 'tersimpan di riwayat', '🚫')}
      ${stat('Nilai dibatalkan', money(cancelledValue), 'total pesanan batal', '📉')}
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Pesanan yang bisa dibatalkan</div><div class="panel-caption">Pilih pesanan lalu konfirmasi pembatalan — aksi langsung tersimpan di perangkat ini</div></div></div><div class="table-wrap"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Item</th><th>Total</th><th>Status</th><th>Waktu</th><th style="text-align:right">Aksi</th></tr></thead><tbody>${activeRows}</tbody></table></div><div class="hint">Pembatalan tidak menghapus data. Pesanan yang sudah dibayar akan muncul sebagai refund pada ringkasan keuangan.</div></div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Riwayat pembatalan</div><div class="panel-caption">Arsip pesanan yang sudah dibatalkan hari ini</div></div><button class="link-btn" data-page="audit">Lihat audit log →</button></div><div class="table-wrap"><table><thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Item</th><th>Total</th><th>Status</th><th>Waktu</th></tr></thead><tbody>${historyRows}</tbody></table></div></div>`;
}

/* ---------- Persediaan ---------- */
function invStatus(x) {
  if (x.stock <= x.min) return ['Menipis', 'critical'];
  if (x.stock <= x.min * 1.25) return ['Mendekati', 'warning'];
  return ['Aman', 'ready'];
}
function inventoryPage() {
  const rows = inventory.map(x => {
    const st = invStatus(x);
    return `<tr><td><b>${x.name}</b>${x.expiry ? `<span class="subcell">exp. ${x.expiry}</span>` : ''}</td><td>${x.cat}</td><td>${fmtQty(x.stock)} ${x.unit}</td><td>${fmtQty(x.min)} ${x.unit}</td><td>${money(x.cost)}<span class="subcell">per ${x.unit}</span></td><td>${money(x.stock * x.cost)}</td><td>${badge(st[0], st[1])}</td><td style="text-align:right;white-space:nowrap"><button class="link-btn" data-action="inv-adjust:${x.name}">Stok</button> · <button class="link-btn" data-action="inv-log:${x.name}">Riwayat</button></td></tr>`;
  }).join('');
  return heading(
    'Persediaan bahan baku',
    'Stok real-time yang terhubung ke resep (BOM) dan berkurang otomatis saat pesanan dibayar.',
    '<button class="btn" data-action="inv-add">+ Tambah bahan</button><button class="btn btn-primary" data-action="inv-opname">↻ Stok opname</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Nilai persediaan', money(inventoryValue()), `${inventory.length} jenis bahan baku`, '📦')}
      ${stat('Stok menipis', `${lowStock().length} bahan`, 'Perlu dibuat purchase order', '⚠️', lowStock().length ? 'perlu restock' : 'semua aman')}
      ${stat('Pemakaian hari ini', money(923000), 'Berdasarkan resep (BOM)', '📉')}
      ${stat('Kedaluwarsa', '0 kedaluwarsa', '1 mendekati kedaluwarsa', '⏳', '12 Des 2026')}
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Bahan baku</div><div class="panel-caption">Pengurangan otomatis sesuai Bill of Materials saat pesanan dibayar — harga beli dipakai langsung untuk HPP</div></div><button class="link-btn" data-page="recipes">Kelola resep (${recipes.length}) →</button></div><div class="table-wrap"><table><thead><tr><th>Bahan baku</th><th>Kategori</th><th>Stok tersedia</th><th>Minimum</th><th>Harga beli</th><th>Nilai stok</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div><div class="hint">Stok berkurang otomatis mengikuti resep setiap produk yang dibayar, dan <b>hanya bertambah</b> saat barang diterima dari purchase order. Stok tidak boleh kurang dari 0.</div></div>`;
}

/* ---------- Resep / BOM ---------- */
function recipesPage() {
  const rows = recipes.map(r => {
    const laba = r.price - r.hpp;
    const fc = Math.round(r.hpp / r.price * 100);
    return `<tr><td><b>${r.name}</b><span class="subcell">${r.cat} · ${money(r.price)} · 1 porsi</span></td><td>${r.ingredients}</td><td>${money(r.hpp)}</td><td><b style="color:var(--green)">${money(laba)}</b></td><td>${badge(fc + '%', fc > 30 ? 'warning' : 'ready')}</td><td style="text-align:right"><button class="link-btn" data-action="recipe-edit:${r.name}">Ubah resep →</button></td></tr>`;
  }).join('');
  const avgHpp = Math.round(recipes.reduce((n, r) => n + r.hpp, 0) / recipes.length);
  return heading(
    'Resep & Bill of Materials',
    'Tentukan bahan apa yang dipakai setiap produk — stok bahan otomatis berkurang saat pesanan dibayar.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Produk ber-resep', `${recipes.length} / ${products.length}`, 'sudah punya BOM', '📖', `${products.length - recipes.length} belum`)}
      ${stat('Bahan terpakai', String(inventory.length), 'jenis bahan tersedia', '📦')}
      ${stat('Nilai persediaan', money(inventoryValue()), 'seluruh bahan baku', '💵')}
      ${stat('Rata-rata HPP', money(avgHpp), 'harga pokok per porsi', '🧮')}
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">BOM per produk</div><div class="panel-caption">Hubungkan produk dengan bahan persediaan, lengkap dengan takaran & varian</div></div><button class="link-btn" data-page="inventory">Kelola bahan →</button></div><div class="table-wrap"><table><thead><tr><th>Produk</th><th>Bahan (takaran)</th><th>HPP / porsi</th><th>Laba kotor</th><th>Food cost %</th><th style="text-align:right">Aksi</th></tr></thead><tbody>${rows}</tbody></table></div><div class="hint">Saat pesanan dibayar, stok bahan pada resep dipotong otomatis dan dicatat ke <b>log stok</b>. Food cost ideal &lt; 30%.</div></div>`;
}

/* ---------- Pengadaan ---------- */
function procurementPage() {
  const thead = state.procTab === 'pr' ? '<tr><th>Nomor</th><th>Catatan</th><th>Tanggal</th><th>Oleh</th><th>Item</th><th>Total</th><th>Status</th></tr>'
    : state.procTab === 'supplier' ? '<tr><th>Pemasok</th><th>Kontak</th><th>Barang</th><th>Termin</th><th>Status</th></tr>'
      : '<tr><th>Nomor</th><th>Pemasok</th><th>Tanggal</th><th>Total</th><th>Dibayar</th><th>Status</th><th style="text-align:right">Aksi</th></tr>';
  let body = '';
  if (state.procTab === 'po') {
    body = purchaseOrders.map(po => `<tr><td><b>${po.no}</b><span class="subcell">${po.items} barang</span></td><td>${po.supplier}</td><td>${po.date}</td><td class="amount">${money(po.total)}</td><td class="amount">${money(po.paid)}</td><td>${badge(po.status, po.cls)}</td><td style="text-align:right"><button class="link-btn" data-action="po-detail:${po.no}">Detail</button></td></tr>`).join('');
  } else if (state.procTab === 'pr') {
    body = purchaseRequests.map(pr => `<tr><td><b>${pr.no}</b></td><td>${pr.note}</td><td>${pr.date}</td><td>${pr.by}</td><td>${pr.items} barang</td><td class="amount">${money(pr.total)}</td><td>${badge(pr.status, pr.cls)}</td></tr>`).join('');
  } else {
    body = suppliers.map(s => `<tr><td><b>${s.name}</b></td><td>${s.contact}</td><td>${s.goods}</td><td>${s.term}</td><td>${badge(s.status, 'ready')}</td></tr>`).join('');
  }
  const tabs = [['po', 'Purchase order', purchaseOrders.length], ['pr', 'Permintaan beli (PR)', purchaseRequests.length], ['supplier', 'Pemasok & harga', suppliers.length]]
    .map(t => `<button class="filter-chip${state.procTab === t[0] ? ' selected' : ''}" data-action="proc-tab:${t[0]}">${t[1]} <b>${t[2]}</b></button>`).join('');
  return heading(
    'Pengadaan bahan baku',
    'Permintaan beli, purchase order, penerimaan barang, dan pembayaran pemasok — semuanya terhubung ke persediaan & keuangan.',
    '<button class="btn" data-action="new-pr">+ Permintaan (PR)</button><button class="btn btn-primary" data-action="new-po">+ Purchase order</button>'
  ) +
    `<div class="stats-grid">
      ${stat('PO aktif', String(purchaseOrders.filter(p => p.status !== 'Diterima').length), 'belum selesai diterima', '🛒')}
      ${stat('Pembelian bulan ini', money(8150000), 'dari 4 purchase order', '💳')}
      ${stat('Utang pemasok', money(950000), 'sisa tagihan PO', '⏳', 'perlu dibayar')}
      ${stat('Stok menipis', `${lowStock().length} bahan`, 'siap dibuat PO cepat', '⚠️')}
    </div>
    <div class="filter-row">${tabs}</div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">${state.procTab === 'po' ? 'Purchase order' : state.procTab === 'pr' ? 'Permintaan beli' : 'Pemasok & harga'}</div><div class="panel-caption">Data contoh pengadaan yang terhubung ke persediaan dan keuangan</div></div></div><div class="table-wrap"><table><thead>${thead}</thead><tbody>${body}</tbody></table></div><div class="hint">Stok baru bertambah setelah barang diterima dari purchase order. Pembayaran PO otomatis tercatat di jurnal keuangan.</div></div>`;
}

/* ---------- Keuangan ---------- */
function financePage() {
  const rows = journal.map(j => `<tr><td>${j.date}</td><td><b>${j.desc}</b><span class="subcell">${j.account}</span></td><td class="amount">${j.debit ? money(j.debit) : '—'}</td><td class="amount">${j.credit ? money(j.credit) : '—'}</td></tr>`).join('');
  return heading(
    'Keuangan & akuntansi',
    'Pembukuan double-entry — jurnal otomatis dari penjualan, HPP, dan pengadaan, plus jurnal manual untuk beban.',
    '<button class="btn" data-action="new-journal">+ Jurnal manual</button><button class="btn btn-primary" data-action="export">⇩ Ekspor CSV</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Pendapatan bulan ini', money(48750000), 'dari ShopeeFood & POS toko', '💰', '+8,4%')}
      ${stat('HPP', money(13765000), '28,3% dari pendapatan', '🧾')}
      ${stat('Beban operasional', money(9800000), 'gaji, listrik, sewa', '📉')}
      ${stat('Laba bersih', money(25185000), 'setelah HPP & beban', '📈', '+6,1%')}
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Jurnal umum</div><div class="panel-caption">Semua transaksi tercatat otomatis dari pesanan dan pengadaan</div></div><button class="link-btn" data-page="reports">Lihat laporan →</button></div><div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Debit</th><th>Kredit</th></tr></thead><tbody>${rows}</tbody></table></div><div class="hint">Jurnal dibuat otomatis saat pesanan dibayar, stok berkurang, dan PO diterima. Angka di laporan dihitung dari transaksi nyata.</div></div>
    <div class="bottom-grid">
      <div class="panel"><div class="panel-head"><div><div class="panel-title">Ringkasan akun</div><div class="panel-caption">Saldo bulan berjalan</div></div></div><div class="ledger-list">
        <div class="ledger-row"><div><b>Kas & bank</b><small>Aset lancar</small></div><span class="ledger-amount in">${money(18450000)}</span></div>
        <div class="ledger-row"><div><b>Persediaan</b><small>Aset</small></div><span class="ledger-amount">${money(inventoryValue())}</span></div>
        <div class="ledger-row"><div><b>Utang usaha</b><small>Liabilitas</small></div><span class="ledger-amount out">${money(950000)}</span></div>
        <div class="ledger-row"><div><b>Ekuitas pemilik</b><small>Modal disetor</small></div><span class="ledger-amount">${money(25000000)}</span></div>
      </div></div>
      <div class="panel"><div class="panel-head"><div><div class="panel-title">Beban terbesar</div><div class="panel-caption">Bulan ini</div></div></div><div class="ledger-list">
        <div class="ledger-row"><div><b>Gaji tim</b><small>Produksi & pelayanan</small></div><span class="ledger-amount out">${money(4200000)}</span></div>
        <div class="ledger-row"><div><b>Sewa tempat</b><small>Cabang Bandung</small></div><span class="ledger-amount out">${money(3000000)}</span></div>
        <div class="ledger-row"><div><b>Listrik & air</b><small>Operasional toko</small></div><span class="ledger-amount out">${money(850000)}</span></div>
        <div class="ledger-row"><div><b>Marketing</b><small>Promo & konten</small></div><span class="ledger-amount out">${money(750000)}</span></div>
      </div></div>
    </div>`;
}

/* ---------- Laporan ---------- */
function reportsPage() {
  const data = reportPeriods[state.reportPeriod];
  const chips = Object.entries(reportPeriods).map(([key, p]) => `<button class="filter-chip${state.reportPeriod === key ? ' selected' : ''}" data-action="rep-period:${key}">${p.label}</button>`).join('');
  const chart = chartBars(data.labels, data.bars, `Tren penjualan · ${data.label}`, `Total ${money(data.sales)} dari ${data.trx} transaksi`);
  const top = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5).map((p, i) => `<tr><td><b>${i + 1}. ${p.name}</b><span class="subcell">${p.cat}</span></td><td>${p.sold} pcs</td><td class="amount">${money(p.sold * p.price)}</td></tr>`).join('');
  return heading(
    'Laporan',
    'Semua angka dihitung dari transaksi nyata — filter periode, drill-down ke data sumber, dan ekspor CSV.',
    '<button class="btn" data-action="export">⇩ Ekspor CSV</button><button class="btn" data-action="refresh">↻ Reset</button>'
  ) +
    `<div class="filter-row">${chips}</div>
    <div class="stats-grid">
      ${stat('Penjualan', money(data.sales), data.label, '💵', '+9,2%')}
      ${stat('Transaksi', String(data.trx), 'nota tercatat', '🧾')}
      ${stat('Rata-rata transaksi', money(data.avg), 'per nota', '📈')}
      ${stat('Food cost', data.hpp + '%', 'dari penjualan', '🧮')}
    </div>
    ${chart}
    <div class="bottom-grid">
      <div class="panel"><div class="panel-head"><div><div class="panel-title">Produk terlaris</div><div class="panel-caption">Berdasarkan jumlah terjual · ${data.label}</div></div></div><div class="table-wrap"><table><thead><tr><th>Produk</th><th>Terjual</th><th>Nilai</th></tr></thead><tbody>${top}</tbody></table></div></div>
      <div class="panel"><div class="panel-head"><div><div class="panel-title">Ringkasan kategori</div><div class="panel-caption">Kontribusi penjualan</div></div></div><div class="ledger-list">
        <div class="ledger-row"><div><b>Donat Premium</b><small>3 varian</small></div><span class="ledger-amount">42%</span></div>
        <div class="ledger-row"><div><b>Donat Isi</b><small>3 varian</small></div><span class="ledger-amount">28%</span></div>
        <div class="ledger-row"><div><b>Donat Klasik</b><small>2 varian</small></div><span class="ledger-amount">16%</span></div>
        <div class="ledger-row"><div><b>Minuman & paket</b><small>4 varian</small></div><span class="ledger-amount">14%</span></div>
      </div></div>
    </div>`;
}

/* ---------- Alert center ---------- */
function alertsPage() {
  const active = alerts.filter(a => !a.done);
  const count = l => active.filter(a => a.level === l).length;
  const items = alerts.map(a => {
    const meta = a.level === 'critical' ? ['Kritis', 'critical'] : a.level === 'warning' ? ['Peringatan', 'warning'] : ['Info', 'info'];
    return `<div class="alert-item"><span class="alert-icon">${a.icon}</span><div class="alert-body"><b>${a.title}</b><small>${a.desc}</small></div><div class="alert-side">${a.done ? badge('Selesai', 'done') : badge(meta[0], meta[1])}<time>${a.time}</time>${a.done ? '' : `<button class="link-btn" data-action="resolve-alert:${a.id}">Tandai selesai</button>`}</div></div>`;
  }).join('');
  return heading(
    'Alert Center',
    'Peringatan stok, pembayaran, dan operasional yang perlu ditindaklanjuti hari ini.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="stats-grid">
      ${stat('Kritis', String(count('critical')), 'butuh tindakan segera', '🚨', count('critical') ? 'prioritas' : 'aman')}
      ${stat('Peringatan', String(count('warning')), 'pantau sebelum memburuk', '⚠️')}
      ${stat('Info', String(count('info')), 'informasi operasional', 'ℹ️')}
      ${stat('Selesai', String(alerts.filter(a => a.done).length), 'sudah ditindaklanjuti', '✅')}
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Semua peringatan</div><div class="panel-caption">Klik "Tandai selesai" untuk memindahkan alert ke status selesai</div></div></div><div class="alert-list">${items}</div></div>`;
}

/* ---------- Audit log ---------- */
function auditPage() {
  const modules = ['Semua', 'Pesanan', 'Dapur', 'Menu', 'Persediaan', 'Keuangan', 'Pengadaan', 'Terjadwal', 'Pengaturan'];
  const chips = modules.map(m => `<button class="filter-chip${state.auditFilter === m ? ' selected' : ''}" data-action="audit-filter" data-filter="${m}">${m}</button>`).join('');
  const rows = auditLog.filter(a => state.auditFilter === 'Semua' || a.module === state.auditFilter).map(a => `<tr><td>${a.time}</td><td><b>${a.user}</b></td><td>${a.module}</td><td>${a.action}</td><td>${a.detail}</td></tr>`).join('');
  return heading(
    'Audit log',
    'Jejak semua perubahan penting di workspace — siapa, kapan, dan apa yang diubah.',
    '<button class="btn" data-action="export">⇩ Ekspor CSV</button>'
  ) +
    `<div class="filter-row">${chips}</div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Aktivitas terbaru</div><div class="panel-caption">${state.auditFilter === 'Semua' ? 'Semua modul' : 'Modul ' + state.auditFilter} · data tidak dapat dihapus</div></div></div><div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Pengguna</th><th>Modul</th><th>Aksi</th><th>Detail</th></tr></thead><tbody>${rows || '<tr><td colspan="5" class="empty-state">Tidak ada aktivitas pada modul ini.</td></tr>'}</tbody></table></div></div>`;
}

/* ---------- Pengaturan ---------- */
function settingsPage() {
  const team = [
    { name: 'Dina Amalia', email: 'dina@donutlab.id', role: 'Owner', status: 'Aktif' },
    { name: 'Raka Pratama', email: 'raka@donutlab.id', role: 'Manager', status: 'Aktif' },
    { name: 'Sari Wulandari', email: 'sari@donutlab.id', role: 'Kasir', status: 'Aktif' },
    { name: 'Budi Santoso', email: 'budi@donutlab.id', role: 'Dapur', status: 'Aktif' }
  ].map(t => `<tr><td><b>${t.name}</b><span class="subcell">${t.email}</span></td><td>${t.role}</td><td>${badge(t.status, 'ready')}</td><td style="text-align:right"><button class="link-btn" data-action="team-edit:${t.name}">Ubah akses</button></td></tr>`).join('');
  return heading(
    'Pengaturan & akun',
    'Atur identitas toko, profil pribadi Anda, dan akun yang ditautkan — semua perubahan tersimpan otomatis di perangkat ini.',
    '<button class="btn" data-action="refresh">↻ Segarkan</button>'
  ) +
    `<div class="panel"><div class="panel-head"><div><div class="panel-title">Identitas toko</div><div class="panel-caption">Tampil di struk, halaman pesanan, dan laporan</div></div></div>
      <form data-form="store"><div class="form-grid">
        <label class="field"><span>Nama toko</span><input class="input" value="Donut Lab" /></label>
        <label class="field"><span>Cabang</span><input class="input" value="Bandung" /></label>
        <label class="field full"><span>Alamat</span><input class="input" value="Jl. Braga No. 24, Bandung" /></label>
        <label class="field"><span>Telepon</span><input class="input" value="022-420-2026" /></label>
        <label class="field"><span>Jam operasional</span><input class="input" value="08.00 – 21.00" /></label>
        <label class="field full"><span>Deskripsi singkat</span><input class="input" value="Donat segar handmade setiap hari." /></label>
      </div><div class="form-actions"><button class="btn btn-primary" type="submit">Simpan identitas</button></div></form>
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Profil pemilik</div><div class="panel-caption">Akun utama yang mengelola workspace</div></div></div>
      <form data-form="profile"><div class="form-grid">
        <label class="field"><span>Nama lengkap</span><input class="input" value="Dina Amalia" /></label>
        <label class="field"><span>Email</span><input class="input" type="email" value="dina@donutlab.id" /></label>
        <label class="field"><span>Peran</span><select class="input"><option>Owner</option><option>Manager</option><option>Kasir</option></select></label>
        <label class="field"><span>Nomor telepon</span><input class="input" value="0812-3456-7890" /></label>
      </div><div class="form-actions"><button class="btn btn-primary" type="submit">Simpan profil</button></div></form>
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Preferensi</div><div class="panel-caption">Mata uang, bahasa, dan notifikasi</div></div></div>
      <form data-form="prefs"><div class="form-grid">
        <label class="field"><span>Mata uang</span><select class="input"><option>IDR — Rupiah</option><option>USD — Dollar</option></select></label>
        <label class="field"><span>Bahasa</span><select class="input"><option>Bahasa Indonesia</option><option>English</option></select></label>
        <label class="field full check-line"><input type="checkbox" checked /> Kirim notifikasi stok menipis</label>
        <label class="field full check-line"><input type="checkbox" checked /> Tampilkan ringkasan harian saat login</label>
      </div><div class="form-actions"><button class="btn btn-primary" type="submit">Simpan preferensi</button></div></form>
    </div>
    <div class="panel"><div class="panel-head"><div><div class="panel-title">Tim & akses</div><div class="panel-caption">Siapa yang bisa membuka workspace ini</div></div><button class="link-btn" data-action="invite">+ Undang anggota</button></div><div class="table-wrap"><table><thead><tr><th>Anggota</th><th>Peran</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody>${team}</tbody></table></div></div>`;
}

/* ---------- Render & event ---------- */
const pages = {
  overview: overviewPage,
  orders: ordersPage,
  scheduled: scheduledPage,
  menu: menuPage,
  kitchen: kitchenPage,
  driver: driverPage,
  'batalkan-pesanan': cancelOrdersPage,
  inventory: inventoryPage,
  recipes: recipesPage,
  procurement: procurementPage,
  finance: financePage,
  reports: reportsPage,
  alerts: alertsPage,
  audit: auditPage,
  settings: settingsPage
};

function updateOpenStatus() {
  const btn = document.getElementById('openStatus');
  const stateEl = document.getElementById('osState');
  const branch = document.getElementById('branchStatus');
  if (!btn || !stateEl || !branch) return;
  btn.classList.toggle('closed', !state.open);
  btn.setAttribute('aria-pressed', String(state.open));
  stateEl.textContent = state.open ? 'BUKA' : 'TUTUP';
  branch.textContent = state.open ? 'BUKA' : 'TUTUP';
  branch.classList.toggle('closed', !state.open);
}

function render() {
  if (!pages[state.page]) state.page = 'overview';
  const content = document.getElementById('pageContent');
  content.innerHTML = pages[state.page]();
  document.getElementById('crumb').textContent = pageNames[state.page] || 'Ringkasan';
  document.title = `${pageNames[state.page]} · Donut Lab ShopeeFood`;
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.classList.toggle('active', item.dataset.page === state.page);
  });
  document.querySelectorAll('.sidebar .nav-item[data-page="orders"] .nav-count').forEach(el => {
    el.textContent = orders.filter(o => o.cls !== 'cancelled').length;
  });
  const serveCount = document.getElementById('serveCount');
  if (serveCount) serveCount.textContent = orders.filter(o => o.cls === 'ready').length;
  updateOpenStatus();
  if (state.page === 'menu' && state.menuQuery) {
    const input = document.getElementById('menuSearch');
    if (input) { input.value = state.menuQuery; input.focus(); }
  }
}

function navigate(page) {
  if (!pages[page]) page = 'overview';
  state.page = page;
  closeSearch();
  closeSidebar();
  if (location.hash.slice(1) !== page) location.hash = page;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterMenuDom() {
  const q = state.menuQuery.trim().toLowerCase();
  let hits = 0;
  document.querySelectorAll('#menuGrid .product-card').forEach(card => {
    const match = !q || (card.dataset.search || '').includes(q);
    card.hidden = !match;
    if (match) hits++;
  });
  const count = document.getElementById('menuCount');
  if (count) count.textContent = hits;
  const clear = document.querySelector('.menu-search-x');
  if (clear) clear.hidden = !q;
}

let toastTimer;
function toast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function openSidebar() { document.body.classList.add('sidebar-open'); }
function closeSidebar() { document.body.classList.remove('sidebar-open'); }

function openSearch() {
  const modal = document.getElementById('searchModal');
  modal.hidden = false;
  const input = document.getElementById('searchInput');
  input.value = '';
  renderSearchResults('');
  setTimeout(() => input.focus(), 20);
}
function closeSearch() {
  const modal = document.getElementById('searchModal');
  if (modal) modal.hidden = true;
}
function renderSearchResults(query) {
  const q = String(query || '').trim().toLowerCase();
  const pageHits = Object.entries(pageNames).filter(([, name]) => !q || name.toLowerCase().includes(q));
  const orderHits = orders.filter(o => !q || (o.id + ' ' + o.guest + ' ' + o.type).toLowerCase().includes(q)).slice(0, 4);
  const productHits = products.filter(p => !q || (p.name + ' ' + p.cat).toLowerCase().includes(q)).slice(0, 4);
  const group = (label, items) => items ? `<div class="subcell" style="padding:8px 10px 3px">${label}</div>${items}` : '';
  const pagesHtml = pageHits.map(([key, name]) => `<button class="search-item" data-page="${key}"><span>${name}</span><small>Halaman</small></button>`).join('');
  const ordersHtml = orderHits.map(o => `<button class="search-item" data-page="orders"><span>${o.id} · ${o.guest}</span><small>${o.status} · ${money(o.total)}</small></button>`).join('');
  const productsHtml = productHits.map(p => `<button class="search-item" data-page="menu"><span>🍩 ${p.name}</span><small>${p.cat} · ${money(p.price)}</small></button>`).join('');
  const html = pagesHtml + group('Pesanan', ordersHtml) + group('Menu', productsHtml);
  document.getElementById('searchResults').innerHTML = html || '<div class="search-empty">Tidak ada hasil yang cocok.</div>';
}

document.addEventListener('click', e => {
  const pageEl = e.target.closest('[data-page]');
  if (pageEl) {
    e.preventDefault();
    navigate(pageEl.dataset.page);
    return;
  }
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;
  const parts = actionEl.dataset.action.split(':');
  const action = parts[0];
  const arg = parts[1];
  const findOrder = id => orders.find(o => o.id === id);

  switch (action) {
    case 'toggle-open':
      state.open = !state.open;
      updateOpenStatus();
      toast(state.open ? 'Toko dibuka. Pesanan baru bisa masuk.' : 'Toko ditutup. Pesanan baru dinonaktifkan.');
      break;
    case 'refresh':
      render();
      toast('Data terbaru dimuat.');
      break;
    case 'search':
      openSearch();
      break;
    case 'close-search':
      closeSearch();
      break;
    case 'open-sidebar':
      openSidebar();
      break;
    case 'close-sidebar':
      closeSidebar();
      break;
    case 'support':
      toast('Tim support dihubungi. Kami akan segera membalas.');
      break;
    case 'new-order':
      toast('Form pesanan ShopeeFood baru siap diisi.');
      break;
    case 'new-res':
      toast('Form pesanan terjadwal siap diisi.');
      break;
    case 'add-menu':
      toast('Form tambah menu dibuka.');
      break;
    case 'checkout':
      toast('Pesanan dibuat dan dikirim ke dapur.');
      break;
    case 'export':
      toast('File CSV sedang disiapkan.');
      break;
    case 'inv-add':
      toast('Form tambah bahan baku dibuka.');
      break;
    case 'inv-opname':
      toast('Mode stok opname diaktifkan.');
      break;
    case 'new-pr':
      toast('Form permintaan beli dibuka.');
      break;
    case 'new-po':
      toast('Form purchase order dibuka.');
      break;
    case 'new-journal':
      toast('Form jurnal manual dibuka.');
      break;
    case 'invite':
      toast('Undangan anggota tim dibuat.');
      break;
    case 'product-edit':
      toast(`Mengubah ${arg}.`);
      break;
    case 'recipe-edit':
      toast(`Mengubah resep ${arg}.`);
      break;
    case 'team-edit':
      toast(`Mengubah akses ${arg}.`);
      break;
    case 'order-detail':
      toast(`Detail pesanan ${arg} dibuka.`);
      break;
    case 'res-detail':
      toast(`Detail pesanan terjadwal ${arg} dibuka.`);
      break;
    case 'po-detail':
      toast(`Detail ${arg} dibuka.`);
      break;
    case 'inv-adjust':
      toast(`Menyesuaikan stok ${arg}.`);
      break;
    case 'inv-log':
      toast(`Riwayat stok ${arg} dibuka.`);
      break;
    case 'order-filter':
      state.orderFilter = actionEl.dataset.filter;
      render();
      break;
    case 'menucat':
      state.menuCat = actionEl.dataset.menucat;
      state.menuQuery = '';
      render();
      break;
    case 'menu-search-clear':
      state.menuQuery = '';
      render();
      break;
    case 'proc-tab':
      state.procTab = arg;
      render();
      break;
    case 'rep-period':
      state.reportPeriod = arg;
      render();
      break;
    case 'audit-filter':
      state.auditFilter = actionEl.dataset.filter;
      render();
      break;
    case 'start-prep': {
      const o = findOrder(arg);
      if (o) { o.cls = 'preparing'; o.status = 'Diproses'; render(); toast(`${o.id} masuk antrean dapur.`); }
      break;
    }
    case 'mark-ready': {
      const o = findOrder(arg);
      if (o) { o.cls = 'ready'; o.status = 'Siap'; render(); toast(`${o.id} siap diambil driver.`); }
      break;
    }
    case 'dispatch-order': {
      const o = findOrder(arg);
      if (o) { o.cls = 'delivering'; o.status = 'Diantar'; render(); toast(`${o.id} diambil driver dan sedang diantar.`); }
      break;
    }
    case 'complete-delivery': {
      const o = findOrder(arg);
      if (o) { o.cls = 'served'; o.status = 'Terkirim'; render(); toast(`${o.id} sudah terkirim ke lokasi tujuan.`); }
      break;
    }
    case 'cancel-order': {
      const o = findOrder(arg);
      if (o && !['cancelled', 'served', 'delivering'].includes(o.cls)) {
        o.cls = 'cancelled';
        o.status = 'Dibatalkan';
        render();
        toast(`${o.id} dibatalkan. Data tersimpan di riwayat.`);
      } else if (o) {
        toast(`${o.id} tidak bisa dibatalkan pada status ini.`);
      }
      break;
    }
    case 'confirm-res': {
      const r = schedules.find(x => x.id === arg);
      if (r) { r.status = 'Terkonfirmasi'; render(); toast(`Pesanan terjadwal ${r.id} dikonfirmasi.`); }
      break;
    }
    case 'cancel-res': {
      const r = schedules.find(x => x.id === arg);
      if (r) { r.status = 'Dibatalkan'; render(); toast(`Pesanan terjadwal ${r.id} dibatalkan.`); }
      break;
    }
    case 'resolve-alert': {
      const a = alerts.find(x => x.id === arg);
      if (a) { a.done = true; render(); toast('Alert ditandai selesai.'); }
      break;
    }
    default:
      break;
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'menuSearch') {
    state.menuQuery = e.target.value;
    filterMenuDom();
  }
  if (e.target.id === 'searchInput') {
    renderSearchResults(e.target.value);
  }
});

document.addEventListener('submit', e => {
  if (e.target.matches('form[data-form]')) {
    e.preventDefault();
    toast('Pengaturan berhasil disimpan.');
  }
});

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
    return;
  }
  if (e.key === 'Escape') closeSearch();
});

document.getElementById('menuToggle').addEventListener('click', openSidebar);
document.getElementById('sidebarBackdrop').addEventListener('click', closeSidebar);
document.getElementById('searchModal').addEventListener('click', e => {
  if (e.target.id === 'searchModal') closeSearch();
});

window.addEventListener('hashchange', () => {
  const page = location.hash.slice(1);
  if (pages[page] && page !== state.page) {
    state.page = page;
    render();
  }
});

const initialPage = location.hash.slice(1);
if (pages[initialPage]) state.page = initialPage;
render();
