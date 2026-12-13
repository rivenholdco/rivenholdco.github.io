// Akademi Contoh - data demo (bukan data asli)
const KELAS = [
  {
    id: "desain-grafis",
    judul: "Desain Grafis Dasar",
    img: "img/kelas-1.jpg",
    durasi: "6 jam",
    jumlahMateri: 5,
    deskripsi: "Belajar dasar desain untuk konten media sosial dan promosi usaha.",
    modul: [
      {
        judul: "Modul 1: Pengenalan Desain",
        materi: [
          { judul: "Apa itu desain grafis?", tipe: "video", teks: "Video pengantar dasar desain grafis dan penggunaannya sehari-hari." },
          { judul: "Prinsip dasar: warna & layout", tipe: "teks", teks: "Pemilihan warna dan tata letak yang mudah dibaca adalah kunci desain yang baik. Gunakan maksimal 3 warna utama dan beri jarak yang cukup antar elemen." },
        ],
      },
      {
        judul: "Modul 2: Membuat Konten Promosi",
        materi: [
          { judul: "Membuat poster promosi", tipe: "video", teks: "Praktik membuat poster promosi sederhana." },
          { judul: "Template siap pakai", tipe: "teks", teks: "Gunakan template yang sudah ada sebagai titik awal, lalu sesuaikan warna dan teks dengan brand usaha kamu." },
          { judul: "Latihan mandiri", tipe: "teks", teks: "Coba buat satu desain promosi untuk produk pilihanmu sendiri." },
        ],
      },
    ],
  },
  {
    id: "excel-kerja",
    judul: "Microsoft Excel Kerja",
    img: "img/kelas-2.jpg",
    durasi: "8 jam",
    jumlahMateri: 6,
    deskripsi: "Mengolah data dan membuat laporan sederhana dengan Excel untuk kebutuhan kerja.",
    modul: [
      {
        judul: "Modul 1: Dasar Excel",
        materi: [
          { judul: "Mengenal baris, kolom, dan sel", tipe: "video", teks: "Pengantar tampilan dan navigasi Excel." },
          { judul: "Rumus dasar: SUM dan AVERAGE", tipe: "teks", teks: "Rumus SUM menjumlahkan angka dalam rentang sel, AVERAGE menghitung rata-ratanya. Contoh: =SUM(A1:A10)." },
        ],
      },
      {
        judul: "Modul 2: Laporan Sederhana",
        materi: [
          { judul: "Membuat tabel laporan", tipe: "video", teks: "Praktik membuat tabel laporan bulanan." },
          { judul: "Format angka dan tanggal", tipe: "teks", teks: "Gunakan format sel yang sesuai agar angka dan tanggal mudah dibaca." },
        ],
      },
    ],
  },
  {
    id: "bahasa-inggris",
    judul: "Bahasa Inggris Percakapan",
    img: "img/kelas-3.jpg",
    durasi: "10 jam",
    jumlahMateri: 8,
    deskripsi: "Percakapan bahasa Inggris praktis untuk kebutuhan kerja dan kehidupan sehari-hari.",
    modul: [
      {
        judul: "Modul 1: Perkenalan",
        materi: [
          { judul: "Memperkenalkan diri", tipe: "video", teks: "Contoh percakapan perkenalan diri dalam bahasa Inggris." },
          { judul: "Kosakata dasar", tipe: "teks", teks: "Kumpulan kosakata dasar yang sering dipakai dalam percakapan sehari-hari." },
        ],
      },
      {
        judul: "Modul 2: Percakapan di Tempat Kerja",
        materi: [
          { judul: "Rapat dan diskusi", tipe: "video", teks: "Contoh percakapan dalam rapat kerja." },
          { judul: "Email singkat", tipe: "teks", teks: "Cara menulis email singkat dan sopan dalam bahasa Inggris." },
        ],
      },
    ],
  },
  {
    id: "digital-marketing",
    judul: "Digital Marketing Pemula",
    img: "img/kelas-4.jpg",
    durasi: "7 jam",
    jumlahMateri: 6,
    deskripsi: "Dasar promosi usaha lewat media sosial dan platform digital.",
    modul: [
      {
        judul: "Modul 1: Dasar Promosi Digital",
        materi: [
          { judul: "Mengenal media sosial untuk usaha", tipe: "video", teks: "Pengantar pemilihan platform media sosial untuk usaha kecil." },
          { judul: "Membuat konten yang menarik", tipe: "teks", teks: "Konten yang menarik biasanya jelas, singkat, dan menunjukkan manfaat produk secara langsung." },
        ],
      },
      {
        judul: "Modul 2: Menjalankan Promosi",
        materi: [
          { judul: "Menyusun jadwal posting", tipe: "video", teks: "Cara menyusun jadwal konten mingguan." },
          { judul: "Membaca hasil sederhana", tipe: "teks", teks: "Perhatikan jumlah yang melihat dan yang bertanya sebagai tanda awal ketertarikan." },
        ],
      },
    ],
  },
  {
    id: "pemrograman-web",
    judul: "Dasar Pemrograman Web",
    img: "img/kelas-5.jpg",
    durasi: "12 jam",
    jumlahMateri: 9,
    deskripsi: "Pengantar HTML dan CSS untuk membuat halaman web sederhana.",
    modul: [
      {
        judul: "Modul 1: Pengenalan HTML",
        materi: [
          { judul: "Struktur dasar halaman web", tipe: "video", teks: "Pengantar tag HTML dan struktur dasar halaman." },
          { judul: "Tag umum: judul, paragraf, gambar", tipe: "teks", teks: "Tag <h1> untuk judul, <p> untuk paragraf, dan <img> untuk menampilkan gambar." },
        ],
      },
      {
        judul: "Modul 2: Pengenalan CSS",
        materi: [
          { judul: "Mengatur warna dan jarak", tipe: "video", teks: "Praktik dasar mengatur tampilan dengan CSS." },
          { judul: "Latihan halaman sederhana", tipe: "teks", teks: "Coba buat satu halaman profil sederhana dengan HTML dan CSS." },
        ],
      },
    ],
  },
  {
    id: "fotografi-produk",
    judul: "Fotografi Produk Handphone",
    img: "img/kelas-6.jpg",
    durasi: "5 jam",
    jumlahMateri: 4,
    deskripsi: "Teknik memotret produk jualan hanya dengan kamera handphone.",
    modul: [
      {
        judul: "Modul 1: Dasar Pencahayaan",
        materi: [
          { judul: "Memanfaatkan cahaya alami", tipe: "video", teks: "Cara memanfaatkan cahaya jendela untuk foto produk." },
          { judul: "Menghindari bayangan keras", tipe: "teks", teks: "Gunakan kain putih atau kertas sebagai pemantul cahaya untuk mengurangi bayangan keras." },
        ],
      },
      {
        judul: "Modul 2: Komposisi Foto",
        materi: [
          { judul: "Sudut pengambilan foto", tipe: "video", teks: "Contoh berbagai sudut pengambilan foto produk." },
          { judul: "Latihan memotret produk sendiri", tipe: "teks", teks: "Coba foto satu produk dari tiga sudut berbeda dan bandingkan hasilnya." },
        ],
      },
    ],
  },
];

// Data contoh untuk admin.html (bukan data peserta asli)
const PESERTA = [
  { nama: "Dian Pramesti", kelas: "Desain Grafis Dasar", progres: 80, nilaiKuis: 90 },
  { nama: "Yusuf Pratama", kelas: "Microsoft Excel Kerja", progres: 100, nilaiKuis: 100 },
  { nama: "Nabila Putri", kelas: "Bahasa Inggris Percakapan", progres: 45, nilaiKuis: null },
  { nama: "Rian Hidayat", kelas: "Digital Marketing Pemula", progres: 100, nilaiKuis: 80 },
  { nama: "Citra Ayu", kelas: "Dasar Pemrograman Web", progres: 20, nilaiKuis: null },
  { nama: "Bagas Saputra", kelas: "Fotografi Produk Handphone", progres: 100, nilaiKuis: 70 },
  { nama: "Wulan Sari", kelas: "Desain Grafis Dasar", progres: 60, nilaiKuis: null },
  { nama: "Eko Firmansyah", kelas: "Microsoft Excel Kerja", progres: 75, nilaiKuis: 85 },
];

// Soal kuis demo (berlaku untuk semua kelas pada demo ini)
const SOAL_KUIS = [
  {
    soal: "Apa tujuan utama membuat laporan dengan rapi?",
    pilihan: ["Agar terlihat panjang", "Agar mudah dibaca dan dipahami", "Agar memakai banyak warna", "Agar filenya besar"],
    jawaban: 1,
  },
  {
    soal: "Rumus Excel untuk menjumlahkan angka dalam rentang sel adalah?",
    pilihan: ["=AVERAGE()", "=COUNT()", "=SUM()", "=TEXT()"],
    jawaban: 2,
  },
  {
    soal: "Dalam desain, apa fungsi memberi jarak antar elemen?",
    pilihan: ["Membuat desain lebih mudah dibaca", "Membuat file lebih besar", "Tidak ada fungsinya", "Membuat warna lebih terang"],
    jawaban: 0,
  },
  {
    soal: "Apa manfaat cahaya alami saat memotret produk?",
    pilihan: ["Membuat foto lebih gelap", "Menghasilkan warna lebih natural", "Membuat kamera cepat rusak", "Tidak ada manfaatnya"],
    jawaban: 1,
  },
  {
    soal: "Hal yang sebaiknya diperhatikan saat menulis email kerja singkat?",
    pilihan: ["Bahasa yang jelas dan sopan", "Kalimat sepanjang mungkin", "Tanpa salam pembuka", "Banyak singkatan tidak baku"],
    jawaban: 0,
  },
];
