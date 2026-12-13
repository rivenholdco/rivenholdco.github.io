// Data contoh untuk DEMO "Jejak Titip". Nama usaha, trip, harga, dan pemesan semuanya fiktif.
// Tanggal dihitung relatif terhadap hari ini (offset hari) supaya demo selalu terlihat "hidup".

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

// Satu trip = satu kota/negara tujuan jastip yang sedang dibuka.
const TRIPS = [
  {
    id: "tokyo",
    negara: "Jepang",
    kota: "Tokyo & Osaka",
    foto: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=70&auto=format",
    mataUang: "JPY",
    kurs: 105,
    feePerItem: 25000,
    tanggalTutup: isoPlus(3),
    tanggalKirim: isoPlus(16),
    catatan: "Jastip langsung dari Tokyo & Osaka. Barang dikirim setelah jastipper pulang ke Indonesia.",
  },
  {
    id: "seoul",
    negara: "Korea Selatan",
    kota: "Seoul",
    foto: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200&q=70&auto=format",
    mataUang: "KRW",
    kurs: 11.3,
    feePerItem: 20000,
    tanggalTutup: isoPlus(5),
    tanggalKirim: isoPlus(18),
    catatan: "Belanja langsung di Myeongdong & Hongdae, termasuk photocard dan merchandise original.",
  },
  {
    id: "singapura",
    negara: "Singapura",
    kota: "Orchard Road",
    foto: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200&q=70&auto=format",
    mataUang: "SGD",
    kurs: 11850,
    feePerItem: 15000,
    tanggalTutup: isoPlus(8),
    tanggalKirim: isoPlus(15),
    catatan: "Titip barang branded dan snack khas Singapura, waktu tempuh paling singkat.",
  },
];

// Barang titipan per trip. hargaAsal dalam mata uang asal trip (mataUang).
const ITEMS = [
  // Tokyo
  { id: "tokyo-skincare", tripId: "tokyo", nama: "Set Skincare Hada Labo", kategori: "Skincare", foto: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=70&auto=format", deskripsi: "Paket toner & lotion edisi Jepang, belum beredar resmi di Indonesia.", hargaAsal: 4800, satuan: "set", kuota: 15, terjualAwal: 10 },
  { id: "tokyo-snack", tripId: "tokyo", nama: "Tokyo Banana Box", kategori: "Snack & Oleh-oleh", foto: "https://images.unsplash.com/photo-1612198791379-39b02c9c7da3?w=800&q=70&auto=format", deskripsi: "Kue sponge isi krim pisang, oleh-oleh khas Tokyo Station.", hargaAsal: 1500, satuan: "box", kuota: 20, terjualAwal: 14 },
  { id: "tokyo-sneakers", tripId: "tokyo", nama: "Sneakers Limited Edition", kategori: "Fashion", foto: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=70&auto=format", deskripsi: "Rilis terbatas yang hanya dijual di toko flagship Harajuku.", hargaAsal: 15800, satuan: "pasang", kuota: 8, terjualAwal: 5 },
  { id: "tokyo-matcha", tripId: "tokyo", nama: "Matcha Set Premium", kategori: "Snack & Oleh-oleh", foto: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&q=70&auto=format", deskripsi: "Bubuk matcha grade upacara dari Uji, Kyoto.", hargaAsal: 3200, satuan: "set", kuota: 12, terjualAwal: 9 },

  // Seoul
  { id: "seoul-serum", tripId: "seoul", nama: "Serum Glass Skin Set", kategori: "Skincare", foto: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=70&auto=format", deskripsi: "Serum viral yang sering habis di toko lokal Myeongdong.", hargaAsal: 68000, satuan: "set", kuota: 18, terjualAwal: 10 },
  { id: "seoul-snack", tripId: "seoul", nama: "Korean Snack Box", kategori: "Snack & Oleh-oleh", foto: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=800&q=70&auto=format", deskripsi: "Isi camilan kemasan khas minimarket Korea, campuran manis dan gurih.", hargaAsal: 25000, satuan: "box", kuota: 20, terjualAwal: 12 },
  { id: "seoul-photocard", tripId: "seoul", nama: "Photocard & Album Original", kategori: "K-Pop Merch", foto: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=800&q=70&auto=format", deskripsi: "Dibeli langsung dari official store, dijamin bukan replika.", hargaAsal: 45000, satuan: "pcs", kuota: 15, terjualAwal: 9 },
  { id: "seoul-fashion", tripId: "seoul", nama: "Outer Brand Lokal Korea", kategori: "Fashion", foto: "https://images.unsplash.com/photo-1586231912972-d0970f9ce787?w=800&q=70&auto=format", deskripsi: "Model yang sedang tren di jalanan Hongdae, belum masuk Indonesia.", hargaAsal: 89000, satuan: "pcs", kuota: 10, terjualAwal: 4 },

  // Singapura
  { id: "sg-choco", tripId: "singapura", nama: "Cokelat & Snack Changi", kategori: "Snack & Oleh-oleh", foto: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=800&q=70&auto=format", deskripsi: "Favorit oleh-oleh dari Bandara Changi, stok terbatas tiap trip.", hargaAsal: 18, satuan: "box", kuota: 20, terjualAwal: 8 },
  { id: "sg-parfum", tripId: "singapura", nama: "Parfum Branded Duty Free", kategori: "Fashion", foto: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=70&auto=format", deskripsi: "Harga duty free jauh lebih murah dibanding counter Indonesia.", hargaAsal: 120, satuan: "botol", kuota: 10, terjualAwal: 3 },
  { id: "sg-gadget", tripId: "singapura", nama: "Aksesoris Gadget Original", kategori: "Elektronik", foto: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&q=70&auto=format", deskripsi: "Case & earphone resmi yang harganya lebih bersaing di Singapura.", hargaAsal: 45, satuan: "pcs", kuota: 12, terjualAwal: 6 },
];

// Pesanan contoh yang sudah masuk sebelum demo dibuka (status: dp, lunas, dibelikan, dikirim)
const PESANAN_AWAL = [
  { kode: "JT-0001", nama: "Nadia Puspita", telp: "0812-2222-0001", tripId: "tokyo", items: [{ itemId: "tokyo-skincare", jumlah: 2 }], status: "dikirim", waktu: isoPlus(-6) },
  { kode: "JT-0002", nama: "Rangga Saputra", telp: "0812-2222-0002", tripId: "tokyo", items: [{ itemId: "tokyo-sneakers", jumlah: 1 }, { itemId: "tokyo-matcha", jumlah: 1 }], status: "dibelikan", waktu: isoPlus(-3) },
  { kode: "JT-0003", nama: "Clara Mentari", telp: "0812-2222-0003", tripId: "seoul", items: [{ itemId: "seoul-photocard", jumlah: 3 }], status: "lunas", waktu: isoPlus(-2) },
  { kode: "JT-0004", nama: "Bimo Aditya", telp: "0812-2222-0004", tripId: "seoul", items: [{ itemId: "seoul-serum", jumlah: 1 }, { itemId: "seoul-snack", jumlah: 2 }], status: "dp", waktu: isoPlus(-1) },
  { kode: "JT-0005", nama: "Sasa Amelia", telp: "0812-2222-0005", tripId: "singapura", items: [{ itemId: "sg-parfum", jumlah: 1 }], status: "dp", waktu: isoPlus(0) },
];

const NOMOR_WA_JEJAK = "6281300000111";
