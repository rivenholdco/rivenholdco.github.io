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

// Foto contoh per jenis perhiasan (Unsplash, bukan barang asli toko). Dipakai kalau item tidak punya foto sendiri di PHOTO_ITEM.
const PHOTO_JENIS = {
  Cincin: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=70&auto=format",
  Kalung: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=500&q=70&auto=format",
  Gelang: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=70&auto=format",
};

// Foto berbeda per item (kode), supaya item sejenis tidak tampil dengan foto yang sama persis.
const PHOTO_ITEM = {
  "EMS-1002": "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=500&q=70&auto=format",
  "EMS-1007": "https://images.unsplash.com/photo-1611955167811-4711904bb9f8?w=500&q=70&auto=format",
  "EMS-1004": "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=500&q=70&auto=format",
  "EMS-1008": "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500&q=70&auto=format",
  "EMS-1006": "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=500&q=70&auto=format",
};

function fotoItem(it) {
  return PHOTO_ITEM[it.kode] || PHOTO_JENIS[it.jenis];
}

const STATUS_LABEL = { ada: "Tersedia", terjual: "Terjual" };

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
