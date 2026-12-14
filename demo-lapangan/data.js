// Rana - data contoh (fiktif). Harga dalam Rupiah per jam.
const NOMOR_WA_TOKO = "6281300000000";
const HARI_NAMA = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const JAM_BUKA = 6, JAM_TUTUP = 23; // 06:00 - 23:00

const FIELDS = [
  { id: "f1", name: "Lapangan A - Futsal Sintetis", type: "Futsal", foto: "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=1000&q=70&auto=format", siang: 120000, malam: 180000, weekend: 200000 },
  { id: "f2", name: "Lapangan B - Bulutangkis Indoor", type: "Badminton", foto: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1000&q=70&auto=format", siang: 60000, malam: 90000, weekend: 100000 },
  { id: "f3", name: "Lapangan C - Mini Soccer", type: "Mini Soccer", foto: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=1000&q=70&auto=format", siang: 250000, malam: 350000, weekend: 400000 },
];

function rupiah(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
function pad2(n) { return String(n).padStart(2, "0"); }
function toDateStr(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function todayStr() { return toDateStr(new Date()); }

function next7Days() {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({ date: toDateStr(d), weekday: d.getDay(), label: (i === 0 ? "Hari ini, " : "") + HARI_NAMA[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1) });
  }
  return out;
}

function isWeekend(weekday) { return weekday === 0 || weekday === 6; }

function hargaSlot(field, weekday, jam) {
  if (isWeekend(weekday)) return field.weekend;
  return jam < 17 ? field.siang : field.malam;
}

function semuaJam() {
  const out = [];
  for (let h = JAM_BUKA; h < JAM_TUTUP; h++) out.push(h);
  return out;
}

function seedIfEmpty() {
  if (localStorage.getItem("rana_bookings")) return;
  const days = next7Days();
  const seed = [
    { fieldId: "f1", date: days[0].date, jam: 19, nama: "Dimas Saputra", telp: "081234100001", status: "lunas" },
    { fieldId: "f1", date: days[0].date, jam: 20, nama: "Rizal Firmansyah", telp: "081234100002", status: "dp_terverifikasi" },
    { fieldId: "f1", date: days[1].date, jam: 16, nama: "Bagas Wicaksono", telp: "081234100003", status: "menunggu_verifikasi" },
    { fieldId: "f2", date: days[0].date, jam: 18, nama: "Siti Amelia", telp: "081234100004", status: "lunas" },
    { fieldId: "f2", date: days[2].date, jam: 9, nama: "Yoga Pratama", telp: "081234100005", status: "menunggu_verifikasi" },
    { fieldId: "f3", date: days[1].date, jam: 20, nama: "Fajar Nugroho", telp: "081234100006", status: "dp_terverifikasi" },
  ];
  const bookings = seed.map((b, i) => {
    const field = FIELDS.find(f => f.id === b.fieldId);
    const d = days.find(x => x.date === b.date);
    const harga = hargaSlot(field, d.weekday, b.jam);
    return { id: "bk" + (i + 1), kode: "RN-" + String(1000 + i), total: harga, dp: Math.round(harga / 2), bukti: "bukti-transfer.jpg", ...b };
  });
  localStorage.setItem("rana_bookings", JSON.stringify(bookings));

  const blocked = [
    { id: "bl1", fieldId: "f2", date: days[2].date, jam: 19, alasan: "Perawatan lantai" },
  ];
  localStorage.setItem("rana_blocked", JSON.stringify(blocked));

  const members = [
    { id: "mb1", fieldId: "f1", weekday: 1, jam: 21, nama: "Komunitas Futsal Senin", telp: "081234200001" },
    { id: "mb2", fieldId: "f3", weekday: 3, jam: 19, nama: "Tim Mini Soccer Rabu", telp: "081234200002" },
  ];
  localStorage.setItem("rana_members", JSON.stringify(members));
}

function getBookings() { return JSON.parse(localStorage.getItem("rana_bookings") || "[]"); }
function setBookings(all) { localStorage.setItem("rana_bookings", JSON.stringify(all)); }
function getBlocked() { return JSON.parse(localStorage.getItem("rana_blocked") || "[]"); }
function setBlocked(all) { localStorage.setItem("rana_blocked", JSON.stringify(all)); }
function getMembers() { return JSON.parse(localStorage.getItem("rana_members") || "[]"); }
function setMembers(all) { localStorage.setItem("rana_members", JSON.stringify(all)); }

function slotStatus(fieldId, date, weekday, jam) {
  const booked = getBookings().find(b => b.fieldId === fieldId && b.date === date && b.jam === jam && b.status !== "batal");
  if (booked) return { kind: "booked", booking: booked };
  const blocked = getBlocked().find(b => b.fieldId === fieldId && b.date === date && b.jam === jam);
  if (blocked) return { kind: "blocked", blocked };
  const member = getMembers().find(m => m.fieldId === fieldId && m.weekday === weekday && m.jam === jam);
  if (member) return { kind: "member", member };
  return { kind: "kosong" };
}

function buatBooking({ fieldId, date, weekday, jam, nama, telp, bukti }) {
  const field = FIELDS.find(f => f.id === fieldId);
  const total = hargaSlot(field, weekday, jam);
  const all = getBookings();
  const n = all.length + 1;
  const booking = { id: "bk" + Date.now(), kode: "RN-" + String(1000 + n), fieldId, date, jam, nama, telp, total, dp: Math.round(total / 2), bukti, status: "menunggu_verifikasi" };
  all.push(booking);
  setBookings(all);
  return booking;
}

function ubahStatusBooking(id, status) {
  const all = getBookings();
  const b = all.find(x => x.id === id);
  if (b) b.status = status;
  setBookings(all);
}

function statusLabel(status) {
  if (status === "lunas") return "Lunas";
  if (status === "dp_terverifikasi") return "DP Terverifikasi";
  if (status === "batal") return "Batal";
  return "Menunggu Verifikasi DP";
}
