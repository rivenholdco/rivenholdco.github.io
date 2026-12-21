// Data contoh toko fashion fiktif. Dipakai index.html, produk.html, admin.html.
// Foto: Unsplash. Video: Pexels (Ron Lach). Keduanya berlisensi bebas pakai.
const KUNCI = "demo_fashion_v1";
const AWAL = {
  toko: {
    nama: "NAMA BRAND", koleksi: "Drop 01", musim: "Awal 2027",
    teks: "Drop 01 sudah tersedia · Kirim ke seluruh Indonesia", teksAktif: true, diskon: 0,
    video: "https://videos.pexels.com/video-files/8346467/8346467-hd_1366_720_25fps.mp4",
    banner: "", bannerHp: ""
  },
  produk: [
    { id: "p1", nama: "Static Hoodie", warna: "Off White", kategori: "Atasan", harga: 489000, diskon: 0, baru: true, habis: false, ukuran: ["S", "M", "L", "XL"], foto: ["1764069414670-5a869979755b", "1764069414641-01244b3222eb", "1764069414718-e2209c869438", "1764069415093-4e4a80e326e5"], ket: "Hoodie fleece tebal dengan grafis di dada. Potongan longgar, bahu jatuh, tudung dua lapis." },
    { id: "p2", nama: "Cloud Puffer", warna: "Cream", kategori: "Luaran", harga: 899000, diskon: 0, baru: true, habis: false, ukuran: ["S", "M", "L"], foto: ["1678884399113-0a2b079a31f5"], ket: "Jaket puffer ringan dengan kerah tinggi. Hangat, tidak berat, dan muat dipakai berlapis." },
    { id: "p3", nama: "Washed Tee", warna: "Ash", kategori: "Atasan", harga: 259000, diskon: 0, baru: true, habis: false, ukuran: ["S", "M", "L", "XL"], foto: ["1780566759999-4dbaa4218959", "1780566757478-e948aa0a7995"], ket: "Kaos oversized dengan warna washed. Katun tebal, jahitan rapi di bahu dan lengan." },
    { id: "p4", nama: "Field Cargo", warna: "Caramel", kategori: "Bawahan", harga: 449000, diskon: 0, baru: false, habis: false, ukuran: ["S", "M", "L"], foto: ["1780566759877-6292149482c0"], ket: "Celana cargo lurus dengan saku besar di samping dan tali di ujung kaki." },
    { id: "p5", nama: "Halo Tee", warna: "Black", kategori: "Atasan", harga: 269000, diskon: 15, baru: false, habis: false, ukuran: ["M", "L", "XL"], foto: ["1780566036313-1f12261769e8"], ket: "Kaos hitam dengan grafis besar di punggung. Potongan boxy." },
    { id: "p6", nama: "Rework Denim Jacket", warna: "Indigo", kategori: "Luaran", harga: 749000, diskon: 0, baru: true, habis: false, ukuran: ["M", "L", "XL"], foto: ["1634036219891-5ac9a6ac2f53", "1634036219791-7b669aab049b"], ket: "Jaket denim dengan panel kontras di lengan dan saku." },
    { id: "p7", nama: "Plain Tee", warna: "White", kategori: "Atasan", harga: 199000, diskon: 0, baru: false, habis: false, ukuran: ["S", "M", "L", "XL"], foto: ["1789110520587-73ddefb5941d", "1789110520079-c2714bd40d42"], ket: "Kaos polos oversized, bahan katun lembut dan tidak menerawang." },
    { id: "p8", nama: "Clay Bomber", warna: "Terracotta", kategori: "Luaran", harga: 649000, diskon: 20, baru: false, habis: false, ukuran: ["S", "M", "L"], foto: ["1591047139829-d91aecb6caea"], ket: "Bomber ringan dengan rib di kerah, lengan, dan pinggang." },
    { id: "p9", nama: "Parachute Pants", warna: "Black", kategori: "Bawahan", harga: 429000, diskon: 0, baru: true, habis: false, ukuran: ["S", "M", "L"], foto: ["1770918655041-5de83c95ccf9"], ket: "Celana parasut dengan potongan lebar dan pinggang karet." },
    { id: "p10", nama: "Raglan Tee", warna: "Grey Black", kategori: "Atasan", harga: 239000, diskon: 0, baru: false, habis: true, ukuran: ["M", "L"], foto: ["1790065665684-caf71c2bb65f"], ket: "Kaos raglan dua warna dengan lengan kontras." },
    { id: "p11", nama: "Night Trucker", warna: "Black", kategori: "Luaran", harga: 799000, diskon: 0, baru: false, habis: false, ukuran: ["M", "L", "XL"], foto: ["1610108702318-c94a123ad0cc", "1612373198398-db706d67de84"], ket: "Jaket trucker hitam dengan kerah sherpa yang hangat." },
    { id: "p12", nama: "Plain Tee", warna: "Black", kategori: "Atasan", harga: 199000, diskon: 0, baru: false, habis: false, ukuran: ["S", "M", "L", "XL"], foto: ["1789110854055-fc924935fd09", "1789110520255-a0b513c6025f"], ket: "Kaos polos oversized, bahan katun lembut dan tidak mudah pudar." },
    { id: "p13", nama: "Drape Shirt", warna: "Black", kategori: "Luaran", harga: 399000, diskon: 0, baru: true, habis: false, ukuran: ["S", "M", "L"], foto: ["1770918655041-5de83c95ccf9"], ket: "Kemeja longgar yang jatuh, enak dipakai sebagai luaran tipis." },
    { id: "p14", nama: "Smoke Crewneck", warna: "Charcoal", kategori: "Atasan", harga: 379000, diskon: 0, baru: false, habis: false, ukuran: ["S", "M", "L", "XL"], foto: ["1648249626189-d7a4d88a9416"], ket: "Crewneck tebal warna arang, potongan santai." },
    { id: "p15", nama: "Worn Denim", warna: "Light Blue", kategori: "Bawahan", harga: 529000, diskon: 0, baru: false, habis: false, ukuran: ["S", "M", "L"], foto: ["1648249626189-d7a4d88a9416"], ket: "Denim biru muda dengan aksen sobek dan potongan lurus." },
    { id: "p16", nama: "Paint Jacket", warna: "White", kategori: "Luaran", harga: 679000, diskon: 0, baru: false, habis: false, ukuran: ["M", "L", "XL"], foto: ["1754639627042-5fdc896d7242"], ket: "Jaket putih dengan kerah tegak, cocok dipadukan dengan denim terang." }
  ]
};
// Satu look = satu foto model. titik: [id produk, posisi kiri %, posisi atas %].
const LOOK = [
  { judul: "Everyday Oversized", foto: "1780566759999-4dbaa4218959", titik: [["p3", 50, 38]] },
  { judul: "Caramel Utility Set", foto: "1780566759877-6292149482c0", titik: [["p7", 50, 30], ["p4", 46, 64]] },
  { judul: "All Black Layer", foto: "1770918655041-5de83c95ccf9", titik: [["p13", 70, 42], ["p9", 52, 68]] },
  { judul: "Smoke and Denim", foto: "1648249626189-d7a4d88a9416", titik: [["p14", 50, 42], ["p15", 50, 66]] }
];

function muat() {
  try {
    const d = JSON.parse(localStorage.getItem(KUNCI));
    if (d && d.toko && Array.isArray(d.produk)) return d;
  } catch (e) {}
  return JSON.parse(JSON.stringify(AWAL));
}
// Link ?nama=... mengisi nama brand calon klien, jadi namanya tidak perlu ditulis di kode.
function namaDariLink() {
  const n = (new URLSearchParams(location.search).get("nama") || "").trim().slice(0, 18);
  if (n) { const d = muat(); d.toko.nama = n; simpan(d); }
}
function simpan(d) {
  try { localStorage.setItem(KUNCI, JSON.stringify(d)); return true; }
  catch (e) { return false; } // penyimpanan browser penuh
}
const aman = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rp = n => "Rp " + Math.round(n).toLocaleString("id-ID");
// Diskon semua produk dan diskon per produk tidak dijumlah: yang dipakai yang paling besar.
const potongan = (p, t) => Math.min(90, Math.max(Number(p.diskon) || 0, Number(t.diskon) || 0));
const hargaAkhir = (p, t) => potongan(p, t) ? Math.round(p.harga * (100 - potongan(p, t)) / 100 / 1000) * 1000 : p.harga;
const gambar = (f, w, h) => /^\d/.test(f || "") ? `https://images.unsplash.com/photo-${f}?w=${w}${h ? `&h=${h}&fit=crop` : ""}&q=75&auto=format` : aman(f);
const hargaHtml = (p, t) => potongan(p, t)
  ? `<s>${rp(p.harga)}</s> <b class="sale">${rp(hargaAkhir(p, t))}</b>` : `<b>${rp(p.harga)}</b>`;
namaDariLink();
