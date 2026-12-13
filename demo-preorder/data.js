// Data contoh untuk DEMO "Ranum". Nama usaha, menu, harga, dan pemesan semuanya fiktif.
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

const PO_INFO = {
  batch: "Open PO - Batch Desember #3",
  tanggalTutup: isoPlus(4),
  tanggalAmbil: isoPlus(7),
  catatan: "Pesanan mulai diproses setelah PO tutup, siap diambil/dikirim sesuai tanggal di atas.",
};

const MENU = [
  {
    id: "cookie-choco",
    nama: "Chocolate Chip Cookies",
    kategori: "Cookies & Pastry",
    foto: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=70&auto=format",
    deskripsi: "Cookies renyah di luar, lumer di dalam, isi choco chip premium.",
    harga: 35000,
    satuan: "box isi 6",
    kuota: 30,
    terjualAwal: 21,
  },
  {
    id: "cinnamon-roll",
    nama: "Cinnamon Roll",
    kategori: "Cookies & Pastry",
    foto: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800&q=70&auto=format",
    deskripsi: "Pastry gulung kayu manis dengan taburan gula, empuk dan harum.",
    harga: 42000,
    satuan: "box isi 4",
    kuota: 24,
    terjualAwal: 19,
  },
  {
    id: "cookie-funfetti",
    nama: "Funfetti Cookies",
    kategori: "Cookies & Pastry",
    foto: "https://images.unsplash.com/photo-1621236378699-8597faf6a176?w=800&q=70&auto=format",
    deskripsi: "Cookies warna-warni favorit anak-anak, manis pas dan lembut.",
    harga: 38000,
    satuan: "box isi 6",
    kuota: 20,
    terjualAwal: 20,
  },
  {
    id: "cupcake-mint",
    nama: "Cupcake Mint Choco",
    kategori: "Cupcake & Cake",
    foto: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&q=70&auto=format",
    deskripsi: "Cupcake coklat dengan frosting mint segar dan topping choco ball.",
    harga: 45000,
    satuan: "box isi 4",
    kuota: 18,
    terjualAwal: 10,
  },
  {
    id: "cupcake-oreo",
    nama: "Cupcake Oreo Cream",
    kategori: "Cupcake & Cake",
    foto: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=800&q=70&auto=format",
    deskripsi: "Cupcake coklat lumer dengan cream cheese dan remahan oreo.",
    harga: 48000,
    satuan: "box isi 4",
    kuota: 18,
    terjualAwal: 14,
  },
  {
    id: "cake-ultah",
    nama: "Drip Cake Ulang Tahun",
    kategori: "Cupcake & Cake",
    foto: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=70&auto=format",
    deskripsi: "Cake custom 3 lapis dengan drip cokelat dan topping sesuai request.",
    harga: 285000,
    satuan: "loyang (18cm)",
    kuota: 10,
    terjualAwal: 6,
  },
];

const PESANAN_AWAL = [
  { kode: "PO-0001", nama: "Nadia Puspita", telp: "0812-1111-0001", alamat: "Jl. Kenanga No. 7, Bandung", items: [{ menuId: "cookie-choco", jumlah: 3 }], status: "lunas", waktu: isoPlus(-1) },
  { kode: "PO-0002", nama: "Yoga Pratama", telp: "0812-1111-0002", alamat: "Jl. Sawo No. 2, Bandung", items: [{ menuId: "cinnamon-roll", jumlah: 2 }, { menuId: "cupcake-oreo", jumlah: 1 }], status: "dp", waktu: isoPlus(-1) },
  { kode: "PO-0003", nama: "Kantor PT Mitra Selaras", telp: "0812-1111-0003", alamat: "Jl. Asia Afrika No. 60, Bandung", items: [{ menuId: "cookie-funfetti", jumlah: 4 }], status: "lunas", waktu: isoPlus(0) },
  { kode: "PO-0004", nama: "Rani Oktaviani", telp: "0812-1111-0004", alamat: "Jl. Dago No. 88, Bandung", items: [{ menuId: "cake-ultah", jumlah: 1 }], status: "dp", waktu: isoPlus(0) },
];

const NOMOR_WA_TOKO = "6281300000000";
