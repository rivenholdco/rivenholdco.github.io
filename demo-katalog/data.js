/* Data kandidat fiktif, demo PT Contoh Karya Mandiri. Dipakai katalog.html, kandidat.html, admin.html. */
const KATEGORI = ["ART", "Baby Sitter", "Perawat Lansia", "Sopir", "Juru Masak", "Office Boy"];
const STATUS = ["Tersedia", "Proses Penempatan", "Tidak Tersedia"];
const WARNA = ["#8C1D2C", "#1F5C4A", "#0E2240", "#9A6B00", "#5A6474", "#1F5C4A"];

const KANDIDAT_DEFAULT = [
  { id: 1, kode: "TK-0231", nama: "Siti Marlina", kategori: "ART", usia: 29, pengalaman: 5, domisili: "Bekasi", status: "Tersedia",
    keahlian: ["Masak harian", "Bersih rumah", "Setrika"], deskripsi: "Berpengalaman mengurus rumah tangga keluarga kecil, rajin dan teliti." },
  { id: 2, kode: "TK-0198", nama: "Wulan Andriani", kategori: "ART", usia: 34, pengalaman: 8, domisili: "Tangerang", status: "Tersedia",
    keahlian: ["Masak", "Momong anak", "Bersih rumah"], deskripsi: "Sudah berpengalaman di 3 keluarga sebelumnya, bisa kerja mandiri." },
  { id: 3, kode: "TK-0305", nama: "Yuni Kartika", kategori: "ART", usia: 25, pengalaman: 2, domisili: "Depok", status: "Proses Penempatan",
    keahlian: ["Bersih rumah", "Cuci setrika"], deskripsi: "Cekatan dan cepat belajar, cocok untuk rumah tangga muda." },
  { id: 4, kode: "TK-0112", nama: "Rohaya Saputri", kategori: "ART", usia: 41, pengalaman: 12, domisili: "Bogor", status: "Tersedia",
    keahlian: ["Masak masakan rumahan", "Bersih rumah", "Jaga rumah"], deskripsi: "Paling senior, biasa mengatur rumah besar sendirian." },
  { id: 5, kode: "TK-0276", nama: "Dewi Ambar", kategori: "Baby Sitter", usia: 27, pengalaman: 4, domisili: "Jakarta Selatan", status: "Tersedia",
    keahlian: ["Bayi 0-1 tahun", "MPASI", "Malam hari"], deskripsi: "Sudah terbiasa jaga bayi baru lahir sampai usia batita." },
  { id: 6, kode: "TK-0144", nama: "Lestari Putri", kategori: "Baby Sitter", usia: 31, pengalaman: 6, domisili: "Jakarta Timur", status: "Tidak Tersedia",
    keahlian: ["Balita", "Antar sekolah", "Rutinitas harian"], deskripsi: "Sedang menyelesaikan penempatan sebelumnya, belum siap pindah." },
  { id: 7, kode: "TK-0330", nama: "Fitriani Nur", kategori: "Baby Sitter", usia: 23, pengalaman: 1, domisili: "Tangerang Selatan", status: "Tersedia",
    keahlian: ["Bayi 0-1 tahun", "Momong aktif"], deskripsi: "Baru lulus pelatihan baby sitter, enerjik dan sabar." },
  { id: 8, kode: "TK-0087", nama: "Suharti", kategori: "Perawat Lansia", usia: 38, pengalaman: 7, domisili: "Jakarta Barat", status: "Tersedia",
    keahlian: ["Pendamping lansia", "Bantu mandi/makan", "Pasca stroke ringan"], deskripsi: "Terlatih mendampingi lansia dengan mobilitas terbatas." },
  { id: 9, kode: "TK-0059", nama: "Maryati Indah", kategori: "Perawat Lansia", usia: 45, pengalaman: 10, domisili: "Bekasi", status: "Proses Penempatan",
    keahlian: ["Pendamping lansia", "Cek tensi/gula", "Obat rutin"], deskripsi: "Paling berpengalaman, biasa dampingi lansia dengan sakit kronis." },
  { id: 10, kode: "TK-0291", nama: "Ningsih Oktaviani", kategori: "Perawat Lansia", usia: 33, pengalaman: 5, domisili: "Depok", status: "Tersedia",
    keahlian: ["Pendamping lansia", "Masak diet khusus"], deskripsi: "Sabar dan komunikatif, terbiasa dengan lansia yang mudah rewel." },
  { id: 11, kode: "TK-0163", nama: "Agus Prasetyo", kategori: "Sopir", usia: 36, pengalaman: 9, domisili: "Jakarta Utara", status: "Tersedia",
    keahlian: ["Sopir keluarga", "Luar kota", "SIM A & B1"], deskripsi: "Tahu rute Jabodetabek dengan baik, rekam jejak bersih." },
  { id: 12, kode: "TK-0042", nama: "Bambang Hermawan", kategori: "Sopir", usia: 42, pengalaman: 15, domisili: "Tangerang", status: "Tersedia",
    keahlian: ["Sopir pribadi", "Antar jemput anak", "SIM A"], deskripsi: "Paling senior, biasa jadi sopir pribadi keluarga besar." },
  { id: 13, kode: "TK-0218", nama: "Lia Permata", kategori: "Juru Masak", usia: 30, pengalaman: 6, domisili: "Bogor", status: "Tersedia",
    keahlian: ["Masakan rumahan", "Catering kecil", "Menu diet"], deskripsi: "Biasa masak untuk keluarga besar dan acara kecil di rumah." },
  { id: 14, kode: "TK-0355", nama: "Dedi Kurniawan", kategori: "Office Boy", usia: 26, pengalaman: 3, domisili: "Jakarta Pusat", status: "Tersedia",
    keahlian: ["Kebersihan kantor", "Antar dokumen", "Bantu pantry"], deskripsi: "Rapi dan disiplin, terbiasa kerja di lingkungan kantor kecil." },
];

function muatKandidat() {
  const simpan = localStorage.getItem("ktk_kandidat");
  if (simpan) {
    try { return JSON.parse(simpan); } catch (e) { /* data rusak, pakai default */ }
  }
  return KANDIDAT_DEFAULT.slice();
}

function simpanKandidat(list) {
  localStorage.setItem("ktk_kandidat", JSON.stringify(list));
}

function resetKandidat() {
  localStorage.removeItem("ktk_kandidat");
}

function inisial(nama) {
  return nama.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function warnaUntuk(id) {
  return WARNA[id % WARNA.length];
}

function waLink(nomor, pesan) {
  return "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan);
}
