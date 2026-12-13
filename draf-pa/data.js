const LAYANAN = [
  { id: "pa-trip", nama: "PA Trip Luar Negeri", emoji: "✈️", desc: "Teman jalan yang urus itinerary, tiket, dan dokumen." },
  { id: "bride", nama: "Bride Assistant", emoji: "👰", desc: "Bantu hari pernikahan, dari persiapan sampai acara selesai." },
  { id: "jastip", nama: "Jastip", emoji: "🛍️", desc: "Titip beli apa saja saat kami jalan ke kota atau negara tujuan." },
  { id: "babysitter", nama: "Babysitter Saat Trip", emoji: "🧸", desc: "Jaga anak selama orang tua liburan atau ada acara." },
];

function layananNama(id) {
  const l = LAYANAN.find((x) => x.id === id);
  return l ? l.nama : id;
}

const SEED_BOOKINGS = [
  { id: 1, layanan: "pa-trip", tanggal: "2026-12-20", kota: "Tokyo, Jepang", jumlahOrang: 2, catatan: "Perlu yang bisa bahasa Jepang dasar", nama: "Ayu Pratiwi", wa: "6281211110001", status: "Selesai" },
  { id: 2, layanan: "bride", tanggal: "2026-12-05", kota: "Jogja", jumlahOrang: 1, catatan: "Akad dan resepsi di hari yang sama", nama: "Dinda Kurnia", wa: "6281211110002", status: "Selesai" },
  { id: 3, layanan: "jastip", tanggal: "2026-11-28", kota: "Singapura", jumlahOrang: 1, catatan: "Titip skincare 3 jenis", nama: "Rani Oktavia", wa: "6281211110003", status: "Selesai" },
  { id: 4, layanan: "babysitter", tanggal: "2026-12-15", kota: "Bali", jumlahOrang: 1, catatan: "Anak umur 4 tahun, 3 hari 2 malam", nama: "Fitri Handayani", wa: "6281211110004", status: "Dikonfirmasi" },
  { id: 5, layanan: "pa-trip", tanggal: "2026-12-22", kota: "Seoul, Korea Selatan", jumlahOrang: 3, catatan: "Rombongan kantor, suka foto-foto", nama: "Melati Sari", wa: "6281211110005", status: "Dikonfirmasi" },
  { id: 6, layanan: "jastip", tanggal: "2026-12-18", kota: "Kuala Lumpur", jumlahOrang: 1, catatan: "Titip coklat dan kosmetik", nama: "Ayu Pratiwi", wa: "6281211110001", status: "Baru" },
  { id: 7, layanan: "bride", tanggal: "2027-01-10", kota: "Semarang", jumlahOrang: 1, catatan: "Butuh survei lokasi dulu", nama: "Intan Permata", wa: "6281211110006", status: "Baru" },
  { id: 8, layanan: "babysitter", tanggal: "2026-12-19", kota: "Jogja", jumlahOrang: 2, catatan: "Dua anak, umur 2 dan 5 tahun", nama: "Rani Oktavia", wa: "6281211110003", status: "Baru" },
];

const SEED_TESTIMONI = [
  { nama: "Ayu Pratiwi", layanan: "pa-trip", teks: "Jalan ke Tokyo jadi santai, semua udah diurus, aku cuma tinggal foto-foto." },
  { nama: "Dinda Kurnia", layanan: "bride", teks: "Hari H nikahan aku nggak ribet sama sekali, ada yang pegangin semua kebutuhan." },
  { nama: "Rani Oktavia", layanan: "jastip", teks: "Titip barang dari Singapura sampainya rapi dan tepat waktu." },
  { nama: "Fitri Handayani", layanan: "babysitter", teks: "Anakku nyaman banget dijagain, aku bisa liburan tenang sama suami." },
  { nama: "Melati Sari", layanan: "pa-trip", teks: "Rombongan kantor kami kompak terurus, nggak ada drama di jalan." },
];

function seedIfEmpty() {
  if (!localStorage.getItem("tj_bookings")) {
    localStorage.setItem("tj_bookings", JSON.stringify(SEED_BOOKINGS));
  }
  if (!localStorage.getItem("tj_testimoni")) {
    localStorage.setItem("tj_testimoni", JSON.stringify(SEED_TESTIMONI));
  }
}

function getBookings() {
  seedIfEmpty();
  return JSON.parse(localStorage.getItem("tj_bookings") || "[]");
}
function saveBookings(list) {
  localStorage.setItem("tj_bookings", JSON.stringify(list));
}
function getTestimoni() {
  seedIfEmpty();
  return JSON.parse(localStorage.getItem("tj_testimoni") || "[]");
}
function saveTestimoni(list) {
  localStorage.setItem("tj_testimoni", JSON.stringify(list));
}

function addBooking(b) {
  const list = getBookings();
  const id = list.length ? Math.max(...list.map((x) => x.id)) + 1 : 1;
  list.push({ id, status: "Baru", ...b });
  saveBookings(list);
  return id;
}

function getCustomers() {
  const list = getBookings();
  const map = {};
  list.forEach((b) => {
    if (!map[b.wa]) {
      map[b.wa] = { nama: b.nama, wa: b.wa, jumlahOrder: 0, layananTerakhir: "", tanggalTerakhir: "" };
    }
    map[b.wa].jumlahOrder++;
    if (!map[b.wa].tanggalTerakhir || b.tanggal > map[b.wa].tanggalTerakhir) {
      map[b.wa].layananTerakhir = layananNama(b.layanan);
      map[b.wa].tanggalTerakhir = b.tanggal;
    }
  });
  return Object.values(map).sort((a, b) => b.jumlahOrder - a.jumlahOrder);
}
