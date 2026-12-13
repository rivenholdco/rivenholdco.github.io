// Data contoh (fiktif) untuk preview HelperBee. Tidak ada data asli pengguna.

const CATEGORIES = [
  { id: "nanny-harian", name: "Nanny Harian/Jam", icon: "baby", desc: "Jaga anak harian atau per jam di rumah." },
  { id: "nanny-trip", name: "Nanny Untuk Trip", icon: "suitcase", desc: "Nanny yang ikut mendampingi saat liburan/perjalanan." },
  { id: "pembantu-harian", name: "Pembantu Harian/Jam", icon: "broom", desc: "Bantu bersih-bersih dan pekerjaan rumah harian." },
  { id: "pembantu-tetap", name: "Pembantu Tetap", icon: "home", desc: "Asisten rumah tangga tinggal/kerja tetap." },
  { id: "pa-harian", name: "PA Harian/Jam", icon: "briefcase", desc: "Personal assistant untuk urusan harian Anda." },
  { id: "pa-luar", name: "PA Luar Kota/Luar Negeri", icon: "suitcase", desc: "PA yang siap mendampingi ke luar kota/negeri." },
  { id: "helper-serba", name: "Helper Serba Bisa", icon: "users", desc: "Bantuan serbaguna untuk kebutuhan campuran." },
  { id: "travel-umroh", name: "Travel & Umroh", icon: "compass", desc: "Pendamping perjalanan wisata dan umroh." },
  { id: "bride", name: "Bride Assistant", icon: "heart", desc: "Asisten pribadi mempelai di hari pernikahan." },
  { id: "jastip", name: "Jastip Antar Negara/Kota", icon: "bag", desc: "Titip beli barang antar kota maupun luar negeri." },
];

const CITIES = ["Yogyakarta", "Jakarta", "Bandung", "Surabaya"];

const AVATAR_COLORS = ["#F7931E", "#2FA3D8", "#4CAF78", "#E8614F", "#9B6BD6", "#D8A32F"];

function initialsOf(name) {
  return name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

const HELPERS = [
  { id: "h01", name: "Salsabila Putri", category: "nanny-harian", city: "Yogyakarta", rate: 35000, rating: 4.9, reviews: 128, verified: true, online: true, exp: 4, skills: ["Pengasuhan Bayi", "MPASI"], languages: ["ID", "EN"], bio: "Sudah 4 tahun mendampingi balita, sabar dan telaten." },
  { id: "h02", name: "Dewi Anggraini", category: "nanny-harian", city: "Jakarta", rate: 40000, rating: 4.8, reviews: 96, verified: true, online: false, exp: 3, skills: ["Pengasuhan Balita", "P3K Dasar"], languages: ["ID"], bio: "Pernah bekerja di daycare, terbiasa dengan anak aktif." },
  { id: "h03", name: "Rizka Amelia", category: "nanny-trip", city: "Bandung", rate: 55000, rating: 4.9, reviews: 64, verified: true, online: true, exp: 5, skills: ["Perjalanan Keluarga", "Bahasa Inggris"], languages: ["ID", "EN"], bio: "Terbiasa mendampingi anak saat liburan keluarga ke luar kota." },
  { id: "h04", name: "Intan Permatasari", category: "nanny-trip", city: "Yogyakarta", rate: 50000, rating: 4.7, reviews: 41, verified: true, online: true, exp: 2, skills: ["Aktivitas Anak", "Pertolongan Pertama"], languages: ["ID"], bio: "Enerjik, cocok menemani anak-anak selama trip." },
  { id: "h05", name: "Sri Wahyuni", category: "pembantu-harian", city: "Yogyakarta", rate: 30000, rating: 4.8, reviews: 150, verified: true, online: true, exp: 6, skills: ["Beres-beres", "Setrika"], languages: ["ID"], bio: "Rapi dan teliti, biasa kerja di rumah dengan anak kecil." },
  { id: "h06", name: "Yuliana Sari", category: "pembantu-harian", city: "Surabaya", rate: 32000, rating: 4.6, reviews: 58, verified: true, online: false, exp: 3, skills: ["Bersih Rumah", "Cuci Baju"], languages: ["ID"], bio: "Cekatan, bisa panggilan harian maupun mingguan." },
  { id: "h07", name: "Ningsih Wulandari", category: "pembantu-tetap", city: "Jakarta", rate: 45000, rating: 4.9, reviews: 73, verified: true, online: true, exp: 7, skills: ["Rumah Tangga Lengkap", "Masak Harian"], languages: ["ID"], bio: "Siap kerja tetap, berpengalaman di rumah tangga keluarga besar." },
  { id: "h08", name: "Marlina Hutapea", category: "pembantu-tetap", city: "Bandung", rate: 42000, rating: 4.7, reviews: 39, verified: true, online: true, exp: 5, skills: ["Rumah Tangga", "Jaga Lansia"], languages: ["ID"], bio: "Berpengalaman merawat lansia sekaligus urus rumah." },
  { id: "h09", name: "Bagas Prasetyo", category: "pa-harian", city: "Jakarta", rate: 60000, rating: 4.8, reviews: 85, verified: true, online: true, exp: 4, skills: ["Jadwal & Dokumen", "Microsoft Office"], languages: ["ID", "EN"], bio: "Terbiasa membantu urusan administrasi dan jadwal harian." },
  { id: "h10", name: "Clara Patricia", category: "pa-harian", city: "Yogyakarta", rate: 55000, rating: 4.9, reviews: 102, verified: true, online: true, exp: 5, skills: ["Belanja Kebutuhan", "Perencanaan Acara"], languages: ["ID", "EN"], bio: "PA berpengalaman, rapi dan responsif." },
  { id: "h11", name: "Vina Kusuma", category: "pa-luar", city: "Jakarta", rate: 75000, rating: 4.9, reviews: 47, verified: true, online: true, exp: 6, skills: ["Travel Planning", "Bahasa Inggris"], languages: ["ID", "EN"], bio: "Siap mendampingi perjalanan dinas ke luar kota/negeri." },
  { id: "h12", name: "Dimas Ariyanto", category: "pa-luar", city: "Surabaya", rate: 70000, rating: 4.6, reviews: 23, verified: true, online: false, exp: 3, skills: ["Logistik Perjalanan", "Negosiasi"], languages: ["ID"], bio: "Mantan tour leader, paham kebutuhan perjalanan jauh." },
  { id: "h13", name: "Agus Setiawan", category: "helper-serba", city: "Bandung", rate: 38000, rating: 4.7, reviews: 66, verified: true, online: true, exp: 4, skills: ["Antar Jemput", "Perbaikan Ringan"], languages: ["ID"], bio: "Fleksibel bantu apa saja, dari antar jemput sampai beres rumah." },
  { id: "h14", name: "Putri Ramadhani", category: "helper-serba", city: "Yogyakarta", rate: 36000, rating: 4.8, reviews: 54, verified: true, online: true, exp: 3, skills: ["Serbaguna", "Belanja Harian"], languages: ["ID"], bio: "Siap bantu berbagai kebutuhan harian dengan cepat." },
  { id: "h15", name: "Hendra Gunawan", category: "travel-umroh", city: "Jakarta", rate: 65000, rating: 4.9, reviews: 112, verified: true, online: true, exp: 8, skills: ["Pendamping Umroh", "Bahasa Arab Dasar"], languages: ["ID", "AR"], bio: "Berpengalaman mendampingi jamaah umroh berkali-kali." },
  { id: "h16", name: "Siti Rahma", category: "travel-umroh", city: "Surabaya", rate: 62000, rating: 4.8, reviews: 77, verified: true, online: true, exp: 6, skills: ["Pendamping Wisata", "P3K"], languages: ["ID"], bio: "Sigap dan sabar mendampingi rombongan keluarga." },
  { id: "h17", name: "Felicia Angelina", category: "bride", city: "Bandung", rate: 80000, rating: 5.0, reviews: 36, verified: true, online: true, exp: 5, skills: ["Manajemen Hari-H", "Koordinasi Vendor"], languages: ["ID", "EN"], bio: "Spesialis mendampingi mempelai, teliti dan tenang di hari besar." },
  { id: "h18", name: "Nadira Oktaviani", category: "bride", city: "Yogyakarta", rate: 70000, rating: 4.9, reviews: 29, verified: true, online: true, exp: 3, skills: ["Persiapan Acara", "Koordinasi Keluarga"], languages: ["ID"], bio: "Membantu mempelai fokus menikmati hari pernikahan." },
  { id: "h19", name: "Michael Tanuwijaya", category: "jastip", city: "Jakarta", rate: 50000, rating: 4.7, reviews: 91, verified: true, online: true, exp: 4, skills: ["Jastip Luar Negeri", "Pengurusan Bea Cukai Dasar"], languages: ["ID", "EN"], bio: "Rutin jastip dari Singapura dan Jepang, aman dan tepat waktu." },
  { id: "h20", name: "Larasati Dewi", category: "jastip", city: "Surabaya", rate: 45000, rating: 4.8, reviews: 53, verified: true, online: false, exp: 3, skills: ["Jastip Antar Kota", "Packing Rapi"], languages: ["ID"], bio: "Jastip oleh-oleh dan produk antar kota, dikemas rapi." },
];

HELPERS.forEach(h => {
  h.initials = initialsOf(h.name);
  h.color = AVATAR_COLORS[Math.abs(h.id.charCodeAt(1) + h.id.charCodeAt(2)) % AVATAR_COLORS.length];
});

const TESTIMONIALS = [
  { name: "Maya S.", city: "Jakarta", text: "Super helpful! Nanny-nya ramah dan profesional. Booking juga mudah banget.", rating: 5 },
  { name: "Andi P.", city: "Yogyakarta", text: "Pembantu harian yang saya pesan datang tepat waktu dan kerjanya rapi.", rating: 5 },
  { name: "Ratna W.", city: "Bandung", text: "Dipakai buat Bride Assistant pas nikahan, sangat membantu dan tenang hatinya.", rating: 5 },
  { name: "Budi K.", city: "Surabaya", text: "PA-nya sigap bantu urusan dokumen dan jadwal, komunikasinya enak.", rating: 4.8 },
];

function categoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}

function helperById(id) {
  return HELPERS.find(h => h.id === id);
}

function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}
