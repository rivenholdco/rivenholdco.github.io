// DEMO Klinik Online - Rivenhold. Data contoh, hanya tersimpan di localStorage browser ini.
const RK_KEY = "rk_klinik_demo_janji_v1";

const RK_SERVICES = [
  { id: "umum", nama: "Dokter Umum", icon: "🩺", desc: "Pemeriksaan umum, surat sehat, konsultasi harian." },
  { id: "gigi", nama: "Dokter Gigi", icon: "🦷", desc: "Periksa gigi, tambal, scaling, cabut gigi." },
  { id: "anak", nama: "Dokter Anak", icon: "🧸", desc: "Tumbuh kembang anak dan keluhan anak." },
  { id: "kulit", nama: "Dokter Kulit", icon: "✨", desc: "Konsultasi kulit, jerawat, dan alergi." },
  { id: "lab", nama: "Laboratorium", icon: "🧪", desc: "Cek darah, urine, dan pemeriksaan penunjang." },
  { id: "vaksin", nama: "Vaksinasi", icon: "💉", desc: "Vaksin dewasa dan anak sesuai jadwal." },
];

// hari: 0=Minggu .. 6=Sabtu (Date.getDay())
const RK_DOCTORS = [
  { id: "d1", nama: "dr. Siti Rahma, Sp.PD", layanan: ["umum", "lab", "vaksin"], hari: [1, 2, 3, 4, 5, 6], mulai: "08:00", selesai: "14:00", foto: "img/dr-1.jpg" },
  { id: "d2", nama: "drg. Budi Santoso", layanan: ["gigi"], hari: [1, 3, 5], mulai: "09:00", selesai: "16:00", foto: "img/dr-2.jpg" },
  { id: "d3", nama: "dr. Maya Putri, Sp.A", layanan: ["anak"], hari: [2, 4, 6], mulai: "08:00", selesai: "13:00", foto: "img/dr-3.jpg" },
  { id: "d4", nama: "dr. Hendra Wijaya, Sp.KK", layanan: ["kulit"], hari: [1, 3], mulai: "13:00", selesai: "18:00", foto: "img/dr-4.jpg" },
];

const RK_HARI_NAMA = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const RK_BULAN_NAMA = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// Data contoh minggu ini (Senin 7 - Minggu 13 Des 2026), dibuat manual supaya ringkasan dan daftar hari ini konsisten.
const RK_SEED = [
  { kode: "UM-01", layananId: "umum", dokterId: "d1", tanggal: "2026-12-07", jam: "08:00", nama: "Ahmad Fajar", hp: "081200000011", status: "Selesai" },
  { kode: "UM-02", layananId: "umum", dokterId: "d1", tanggal: "2026-12-07", jam: "09:00", nama: "Siti Aulia", hp: "081200000012", status: "Selesai" },
  { kode: "KU-01", layananId: "kulit", dokterId: "d4", tanggal: "2026-12-07", jam: "13:30", nama: "Bayu Setiawan", hp: "081200000013", status: "Selesai" },
  { kode: "UM-03", layananId: "vaksin", dokterId: "d1", tanggal: "2026-12-08", jam: "10:00", nama: "Dewi Kartika", hp: "081200000014", status: "Selesai" },
  { kode: "AN-01", layananId: "anak", dokterId: "d3", tanggal: "2026-12-08", jam: "08:30", nama: "Reza Pratama (anak: Kayla)", hp: "081200000015", status: "Selesai" },
  { kode: "GI-01", layananId: "gigi", dokterId: "d2", tanggal: "2026-12-09", jam: "09:30", nama: "Putri Ayu", hp: "081200000016", status: "Selesai" },
  { kode: "UM-04", layananId: "lab", dokterId: "d1", tanggal: "2026-12-09", jam: "11:00", nama: "Hendro Saputra", hp: "081200000017", status: "Batal" },
  { kode: "KU-02", layananId: "kulit", dokterId: "d4", tanggal: "2026-12-09", jam: "14:00", nama: "Nadia Permata", hp: "081200000018", status: "Selesai" },
  { kode: "UM-05", layananId: "umum", dokterId: "d1", tanggal: "2026-12-10", jam: "08:30", nama: "Yusuf Ibrahim", hp: "081200000019", status: "Selesai" },
  { kode: "AN-02", layananId: "anak", dokterId: "d3", tanggal: "2026-12-10", jam: "09:00", nama: "Lina Marlina (anak: Rafa)", hp: "081200000020", status: "Selesai" },
  { kode: "UM-06", layananId: "umum", dokterId: "d1", tanggal: "2026-12-11", jam: "08:00", nama: "Doni Kurniawan", hp: "081200000021", status: "Datang" },
  { kode: "UM-07", layananId: "vaksin", dokterId: "d1", tanggal: "2026-12-11", jam: "09:00", nama: "Rina Wulandari", hp: "081200000022", status: "Selesai" },
  { kode: "GI-02", layananId: "gigi", dokterId: "d2", tanggal: "2026-12-11", jam: "10:00", nama: "Agus Salim", hp: "081200000023", status: "Menunggu" },
  { kode: "UM-08", layananId: "lab", dokterId: "d1", tanggal: "2026-12-11", jam: "11:30", nama: "Melati Putri", hp: "081200000024", status: "Menunggu" },
  { kode: "GI-03", layananId: "gigi", dokterId: "d2", tanggal: "2026-12-11", jam: "13:30", nama: "Taufik Hidayat", hp: "081200000025", status: "Menunggu" },
  { kode: "UM-09", layananId: "umum", dokterId: "d1", tanggal: "2026-12-12", jam: "08:00", nama: "Citra Dewi", hp: "081200000026", status: "Menunggu" },
  { kode: "AN-03", layananId: "anak", dokterId: "d3", tanggal: "2026-12-12", jam: "08:30", nama: "Wawan Setiadi (anak: Bima)", hp: "081200000027", status: "Menunggu" },
];

function rkLoad() {
  const raw = localStorage.getItem(RK_KEY);
  if (!raw) {
    localStorage.setItem(RK_KEY, JSON.stringify(RK_SEED));
    return RK_SEED.slice();
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function rkSave(list) {
  localStorage.setItem(RK_KEY, JSON.stringify(list));
}

function rkEsc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function rkDoctor(id) { return RK_DOCTORS.find((d) => d.id === id); }
function rkService(id) { return RK_SERVICES.find((s) => s.id === id); }

function rkDoctorsForService(serviceId) {
  return RK_DOCTORS.filter((d) => d.layanan.includes(serviceId));
}

// Jadwal praktik 14 hari ke depan mulai hari ini.
function rkNext14Days(from) {
  const out = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(from);
    d.setDate(d.getDate() + i);
    out.push(d);
  }
  return out;
}

function rkDateIso(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function rkFormatTanggal(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return iso || "";
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return RK_HARI_NAMA[d.getDay()] + ", " + Number(m[3]) + " " + RK_BULAN_NAMA[Number(m[2]) - 1] + " " + m[1];
}

// Slot 30 menit antara mulai..selesai, filled=true jika sudah dipesan (status bukan Batal) di localStorage.
function rkSlotsForDoctor(doctor, dateIso, list) {
  const day = new Date(dateIso + "T00:00:00").getDay();
  if (!doctor.hari.includes(day)) return [];
  const [h0, m0] = doctor.mulai.split(":").map(Number);
  const [h1, m1] = doctor.selesai.split(":").map(Number);
  const slots = [];
  let t = h0 * 60 + m0;
  const end = h1 * 60 + m1;
  const taken = new Set(list.filter((a) => a.dokterId === doctor.id && a.tanggal === dateIso && a.status !== "Batal").map((a) => a.jam));
  while (t < end) {
    const jam = String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
    slots.push({ jam, filled: taken.has(jam) });
    t += 30;
  }
  return slots;
}

function rkNextKode(serviceId, list) {
  const prefix = serviceId.slice(0, 2).toUpperCase();
  const n = list.filter((a) => a.kode.startsWith(prefix + "-")).length + 1;
  return prefix + "-" + String(n).padStart(2, "0");
}

// Senin..Minggu minggu berjalan dari tanggal acuan.
function rkWeekRange(ref) {
  const d = new Date(ref);
  const day = d.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const mon = new Date(d);
  mon.setDate(d.getDate() + diffToMon);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  return [rkDateIso(mon), rkDateIso(sun)];
}

// Fade sections in once as they scroll into view (skipped when reduced motion is on, see style.css).
(function () {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => io.observe(el));
})();
