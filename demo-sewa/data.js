// Data contoh untuk DEMO "Laras". Semua nama usaha, barang, harga, dan pelanggan fiktif.
// Tanggal dihitung relatif terhadap hari ini (offset hari) supaya demo selalu terlihat "hidup"
// kapan pun dibuka, bukan hardcode tanggal tetap.

const ICON_SUIT = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8l6 5 6-5 8 6-4 5v18a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V19l-4-5 8-6z"/><path d="M24 13v23"/></svg>';
const ICON_DRESS = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6h8l2 8-3 2 5 22H16l5-22-3-2 2-8z"/><path d="M24 16v4"/></svg>';
const ICON_CAMERA = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="14" width="36" height="24" rx="3"/><path d="M16 14l3-5h10l3 5"/><circle cx="24" cy="26" r="7"/></svg>';
const ICON_LIGHT = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="6" width="24" height="18" rx="2"/><path d="M12 6l-6-4M36 6l6-4M18 24v6M30 24v6"/><path d="M14 34h20l-3 8H17z"/></svg>';

function isoLocal(d) {
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

function isoPlus(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return isoLocal(d);
}

function rangeDays(fromOffset, toOffset) {
  return { dari: isoPlus(fromOffset), sampai: isoPlus(toOffset) };
}

const ITEMS = [
  {
    id: "jas-pengantin",
    nama: "Jas Pengantin Pria",
    kategori: "Baju Prewedding",
    icon: ICON_SUIT,
    varian: ["S", "M", "L", "XL"],
    hargaPerHari: 150000,
    deposit: 300000,
    dendaPerHari: 25000,
    booked: [rangeDays(-3, 1), rangeDays(5, 8)],
  },
  {
    id: "gaun-prewedding",
    nama: "Gaun Prewedding Wanita",
    kategori: "Baju Prewedding",
    icon: ICON_DRESS,
    varian: ["S", "M", "L"],
    hargaPerHari: 200000,
    deposit: 400000,
    dendaPerHari: 30000,
    booked: [rangeDays(-5, -2), rangeDays(6, 9)],
  },
  {
    id: "kamera-mirrorless",
    nama: "Kamera Mirrorless + Lensa Kit",
    kategori: "Alat Foto",
    icon: ICON_CAMERA,
    varian: ["Body Only", "Lensa Kit 18-55mm"],
    hargaPerHari: 125000,
    deposit: 1000000,
    dendaPerHari: 50000,
    booked: [rangeDays(0, 3), rangeDays(12, 14)],
  },
  {
    id: "lighting-studio",
    nama: "Lighting Set Studio (2 Softbox)",
    kategori: "Alat Foto",
    icon: ICON_LIGHT,
    varian: ["Standard"],
    hargaPerHari: 80000,
    deposit: 200000,
    dendaPerHari: 15000,
    booked: [rangeDays(1, 2), rangeDays(9, 11)],
  },
];

const BOOKINGS = [
  {
    kode: "INV-0001",
    itemId: "jas-pengantin",
    varian: "XL",
    nama: "Dimas Ananta",
    telp: "0812-1111-2222",
    ambil: isoPlus(-2),
    kembali: isoPlus(1),
    status: "dp",
    dikembalikan: false,
  },
  {
    kode: "INV-0002",
    itemId: "gaun-prewedding",
    varian: "S",
    nama: "Putri Lestari",
    telp: "0813-2222-3333",
    ambil: isoPlus(-5),
    kembali: isoPlus(-2),
    status: "lunas",
    dikembalikan: false,
  },
  {
    kode: "INV-0003",
    itemId: "kamera-mirrorless",
    varian: "Lensa Kit 18-55mm",
    nama: "Studio Andra",
    telp: "0814-3333-4444",
    ambil: isoPlus(0),
    kembali: isoPlus(3),
    status: "lunas",
    dikembalikan: false,
  },
  {
    kode: "INV-0004",
    itemId: "lighting-studio",
    varian: "Standard",
    nama: "Rumah Produksi Vio",
    telp: "0815-4444-5555",
    ambil: isoPlus(1),
    kembali: isoPlus(2),
    status: "dp",
    dikembalikan: false,
  },
  {
    kode: "INV-0005",
    itemId: "jas-pengantin",
    varian: "L",
    nama: "Bagas Setiawan",
    telp: "0816-5555-6666",
    ambil: isoPlus(-3),
    kembali: isoPlus(0),
    status: "lunas",
    dikembalikan: false,
  },
];

const NOMOR_WA_TOKO = "6281200000000";
