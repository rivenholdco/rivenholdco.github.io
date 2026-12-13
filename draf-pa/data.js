const LAYANAN = [
  { id: "pa-trip", nama: "PA Trip Luar Negeri", icon: "plane", desc: "Teman jalan yang urus itinerary, tiket, dan dokumen." },
  { id: "bride", nama: "Bride Assistant", icon: "ring", desc: "Bantu hari pernikahan, dari persiapan sampai acara selesai." },
  { id: "jastip", nama: "Jastip", icon: "bag", desc: "Titip beli apa saja saat kami jalan ke kota atau negara tujuan." },
  { id: "babysitter", nama: "Babysitter Saat Trip", icon: "heart", desc: "Jaga anak selama orang tua liburan atau ada acara." },
];

const ICONS = {
  plane: '<path d="M10 21l2-7-8-3 2-2 9 1 5-5c1-1 3-1 3 1s-4 4-5 5l1 9-2 2-3-7-7 8z"/>',
  ring: '<circle cx="12" cy="15" r="6"/><path d="M12 9V5m-3 2l3-4 3 4"/>',
  bag: '<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  heart: '<path d="M12 20s-7-4.4-9.3-8.8C1.3 8 3 5 6.2 5c2 0 3.3 1 3.8 2 .5-1 1.8-2 3.8-2 3.2 0 4.9 3 3.5 6.2C19 15.6 12 20 12 20z"/>',
};
function iconSvg(name, size) {
  size = size || 24;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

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
