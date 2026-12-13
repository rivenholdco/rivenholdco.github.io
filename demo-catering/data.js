// Data contoh untuk DEMO "Seruni". Semua nama usaha, menu, harga, dan pelanggan fiktif.
// Tanggal dihitung relatif terhadap hari ini (offset hari) supaya demo selalu terlihat "hidup"
// kapan pun dibuka, bukan hardcode tanggal tetap.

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

const MENU = [
  {
    id: "nb-hemat",
    nama: "Nasi Box Hemat",
    kategori: "Nasi Box",
    icon: "box",
    foto: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=800&q=70&auto=format",
    deskripsi: "Nasi, ayam goreng, tumis sayur, kerupuk, buah potong.",
    harga: 22000,
    satuan: "porsi",
    minOrder: 20,
  },
  {
    id: "nb-komplit",
    nama: "Nasi Box Komplit",
    kategori: "Nasi Box",
    icon: "box",
    foto: "https://images.unsplash.com/photo-1772729440931-e8efd3adc748?w=800&q=70&auto=format",
    deskripsi: "Nasi, ayam bakar madu, sate telur puyuh, sayur lodeh, kerupuk, buah, es teh manis.",
    harga: 32000,
    satuan: "porsi",
    minOrder: 20,
  },
  {
    id: "nb-premium",
    nama: "Nasi Box Premium",
    kategori: "Nasi Box",
    icon: "box",
    foto: "https://images.unsplash.com/photo-1677921755291-c39158477b8e?w=800&q=70&auto=format",
    deskripsi: "Nasi, rendang sapi, ayam bakar, sayur asem, kerupuk, puding, buah potong.",
    harga: 45000,
    satuan: "porsi",
    minOrder: 15,
  },
  {
    id: "nb-vegetarian",
    nama: "Nasi Box Vegetarian",
    kategori: "Nasi Box",
    icon: "box",
    foto: "https://images.unsplash.com/photo-1650527816195-de23b57449d9?w=800&q=70&auto=format",
    deskripsi: "Nasi, tahu tempe bacem, tumis sayur, orak-arik telur, kerupuk, buah potong.",
    harga: 25000,
    satuan: "porsi",
    minOrder: 15,
  },
  {
    id: "tp-mini",
    nama: "Tumpeng Mini",
    kategori: "Tumpeng",
    icon: "tumpeng",
    foto: "https://images.unsplash.com/photo-1747055884659-fe1726ed8e47?w=800&q=70&auto=format",
    deskripsi: "Untuk 10-15 orang: nasi kuning, ayam goreng, telur balado, perkedel, sambal goreng kentang.",
    harga: 350000,
    satuan: "paket",
    minOrder: 1,
  },
  {
    id: "tp-syukuran",
    nama: "Tumpeng Syukuran",
    kategori: "Tumpeng",
    icon: "tumpeng",
    foto: "https://images.unsplash.com/photo-1764315652645-81e5c2bdafb9?w=800&q=70&auto=format",
    deskripsi: "Untuk 25-30 orang: nasi kuning, ayam ingkung, urap sayur, telur pindang, kering tempe, kerupuk.",
    harga: 650000,
    satuan: "paket",
    minOrder: 1,
  },
  {
    id: "tp-modern",
    nama: "Tumpeng Modern",
    kategori: "Tumpeng",
    icon: "tumpeng",
    foto: "https://images.unsplash.com/photo-1706145461918-b6810c3fbba2?w=800&q=70&auto=format",
    deskripsi: "Untuk 20-25 orang: nasi kuning cetak modern, ayam goreng lengkuas, sosis saus, salad buah, acar.",
    harga: 550000,
    satuan: "paket",
    minOrder: 1,
  },
];

const PESANAN_AWAL = [
  { kode: "ORD-0001", menuId: "nb-komplit", nama: "Siti Rahma", telp: "0812-1111-2222", alamat: "Jl. Mawar No. 12, Bandung", jumlah: 30, tanggalKirim: isoPlus(0), status: "lunas" },
  { kode: "ORD-0002", menuId: "tp-syukuran", nama: "Hendra Gunawan", telp: "0813-2222-3333", alamat: "Jl. Kenanga No. 5, Bandung", jumlah: 1, tanggalKirim: isoPlus(0), status: "dp" },
  { kode: "ORD-0003", menuId: "nb-hemat", nama: "Kantor Notaris Wijaya", telp: "0814-3333-4444", alamat: "Jl. Asia Afrika No. 88, Bandung", jumlah: 25, tanggalKirim: isoPlus(1), status: "dp" },
  { kode: "ORD-0004", menuId: "nb-premium", nama: "Dewi Anggraini", telp: "0815-4444-5555", alamat: "Jl. Dago No. 101, Bandung", jumlah: 20, tanggalKirim: isoPlus(1), status: "lunas" },
  { kode: "ORD-0005", menuId: "tp-modern", nama: "Rizky Maulana", telp: "0816-5555-6666", alamat: "Jl. Cihampelas No. 40, Bandung", jumlah: 1, tanggalKirim: isoPlus(3), status: "dp" },
];

const NOMOR_WA_TOKO = "6281200000000";
