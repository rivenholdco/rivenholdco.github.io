// Data contoh untuk DEMO "Swarna Perhiasan". Semua nama toko, barang, harga, dan pelanggan fiktif.

const KADAR_LIST = ["24K", "22K", "18K", "17K"];

// Harga emas per gram per kadar, hari ini (CONTOH, admin bisa ubah di halaman).
const HARGA_EMAS_DEFAULT = { "24K": 1350000, "22K": 1237000, "18K": 1012000, "17K": 956000 };

// Potongan saat buyback (emas dibeli kembali oleh toko). Ongkos bikin tidak dihitung balik.
const POTONGAN_BUYBACK = 0.08; // 8%, contoh

function rupiah(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}

function hargaJualItem(item, hargaEmas) {
  return item.berat * hargaEmas[item.kadar] + item.ongkosBikin;
}

function hargaBuybackItem(item, hargaEmas) {
  return Math.round(item.berat * hargaEmas[item.kadar] * (1 - POTONGAN_BUYBACK));
}

const ICON = {
  Cincin: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="28" r="12"/><path d="M18 16l6-8 6 8"/></svg>',
  Kalung: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10c0 10 6 18 14 18s14-8 14-18"/><circle cx="24" cy="32" r="4"/></svg>',
  Gelang: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="24" cy="24" rx="16" ry="10"/></svg>',
};

const ITEMS = [
  { kode: "EMS-1001", jenis: "Cincin", kadar: "22K", berat: 3.2, ongkosBikin: 95000, status: "ada" },
  { kode: "EMS-1002", jenis: "Cincin", kadar: "24K", berat: 2.8, ongkosBikin: 70000, status: "ada" },
  { kode: "EMS-1003", jenis: "Kalung", kadar: "22K", berat: 12.5, ongkosBikin: 350000, status: "ada" },
  { kode: "EMS-1004", jenis: "Kalung", kadar: "18K", berat: 10.0, ongkosBikin: 280000, status: "terjual" },
  { kode: "EMS-1005", jenis: "Gelang", kadar: "22K", berat: 8.4, ongkosBikin: 220000, status: "ada" },
  { kode: "EMS-1006", jenis: "Gelang", kadar: "17K", berat: 7.0, ongkosBikin: 180000, status: "ada" },
  { kode: "EMS-1007", jenis: "Cincin", kadar: "18K", berat: 3.5, ongkosBikin: 90000, status: "terjual" },
  { kode: "EMS-1008", jenis: "Kalung", kadar: "24K", berat: 15.2, ongkosBikin: 400000, status: "ada" },
];

// Transaksi hari ini (seed, supaya rekap harian terlihat hidup). Dihitung dengan HARGA_EMAS_DEFAULT.
const TRANSAKSI_AWAL = [
  { tipe: "jual", kode: "EMS-1004", nama: "Siti Aminah", harga: hargaJualItem(ITEMS.find((i) => i.kode === "EMS-1004"), HARGA_EMAS_DEFAULT), berat: 10.0 },
  { tipe: "jual", kode: "EMS-1007", nama: "Budi Santoso", harga: hargaJualItem(ITEMS.find((i) => i.kode === "EMS-1007"), HARGA_EMAS_DEFAULT), berat: 3.5 },
  { tipe: "buyback", kode: "-", nama: "Rina Wulandari", jenis: "Kalung lama pelanggan", kadar: "18K", berat: 6.0, harga: Math.round(6.0 * HARGA_EMAS_DEFAULT["18K"] * (1 - POTONGAN_BUYBACK)) },
];

const NOMOR_WA_TOKO = "6281200000000";
