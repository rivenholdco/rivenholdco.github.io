// Absen Sinar - data contoh (fiktif). Toko Sinar Jaya, 12 karyawan.
const STORE = { name: "Toko Sinar Jaya", address: "Jl. Melati Raya No. 10, Jakarta Selatan", lat: -6.238200, lng: 106.802500, radius: 100 };
const JADWAL = { jamMasuk: "08:00", toleransiMenit: 15, jamPulang: "17:00" };

const EMPLOYEES = [
  { id: 1, name: "Siti Marlina", jabatan: "Kasir" },
  { id: 2, name: "Budi Santoso", jabatan: "Kasir" },
  { id: 3, name: "Dewi Lestari", jabatan: "SPG" },
  { id: 4, name: "Agus Hermawan", jabatan: "Gudang" },
  { id: 5, name: "Rina Wulandari", jabatan: "SPG" },
  { id: 6, name: "Fajar Nugroho", jabatan: "Gudang" },
  { id: 7, name: "Indah Permata", jabatan: "Admin Toko" },
  { id: 8, name: "Yusuf Hidayat", jabatan: "Satpam" },
  { id: 9, name: "Lilis Suryani", jabatan: "Kasir" },
  { id: 10, name: "Hendra Saputra", jabatan: "SPG" },
  { id: 11, name: "Nur Aisyah", jabatan: "Admin Toko" },
  { id: 12, name: "Taufik Rahman", jabatan: "Satpam" },
];

function todayStr(offsetDays) {
  const d = new Date(); d.setDate(d.getDate() - (offsetDays || 0));
  return d.toISOString().slice(0, 10);
}
function fmtTgl(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
function fmtHari(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long" });
}
function distanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000, toRad = x => x * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
function randTime(h1, m1, h2, m2) {
  const t1 = h1 * 60 + m1, t2 = h2 * 60 + m2;
  const t = t1 + Math.round(Math.random() * (t2 - t1));
  return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
}

function seedIfEmpty() {
  if (localStorage.getItem("absensi_seeded")) return;

  const izin = [
    { id: "iz1", empId: 3, mulai: todayStr(9), selesai: todayStr(9), jenis: "Sakit", alasan: "Demam, istirahat di rumah", status: "Disetujui", diajukan: todayStr(10) },
    { id: "iz2", empId: 8, mulai: todayStr(6), selesai: todayStr(5), jenis: "Cuti", alasan: "Acara keluarga di luar kota", status: "Disetujui", diajukan: todayStr(9) },
    { id: "iz3", empId: 11, mulai: todayStr(3), selesai: todayStr(3), jenis: "Izin", alasan: "Mengurus dokumen keluarga", status: "Ditolak", diajukan: todayStr(4) },
    { id: "iz4", empId: 12, mulai: todayStr(0), selesai: todayStr(0), jenis: "Sakit", alasan: "Flu, periksa ke klinik", status: "Disetujui", diajukan: todayStr(1) },
    { id: "iz5", empId: 5, mulai: todayStr(-1), selesai: todayStr(-1), jenis: "Izin", alasan: "Antar anak ke dokter gigi", status: "Menunggu", diajukan: todayStr(0) },
    { id: "iz6", empId: 9, mulai: todayStr(-1), selesai: todayStr(-2), jenis: "Cuti", alasan: "Cuti tahunan, pulang kampung", status: "Menunggu", diajukan: todayStr(0) },
  ];
  localStorage.setItem("absensi_izin", JSON.stringify(izin));

  function onApprovedLeave(empId, dateStr) {
    return izin.find(iz => iz.empId === empId && iz.status === "Disetujui" && dateStr >= iz.mulai && dateStr <= iz.selesai);
  }

  const att = [];
  let n = 0;
  for (let d = 13; d >= 1; d--) {
    const date = todayStr(d);
    EMPLOYEES.forEach(emp => {
      if (onApprovedLeave(emp.id, date)) {
        att.push({ id: "a" + (n++), empId: emp.id, date, status: "Izin", jamMasuk: null, jamPulang: null, jarakMasuk: null, jarakPulang: null, fotoMasuk: null, fotoPulang: null });
        return;
      }
      if (Math.random() < 0.05) {
        att.push({ id: "a" + (n++), empId: emp.id, date, status: "Alpa", jamMasuk: null, jamPulang: null, jarakMasuk: null, jarakPulang: null, fotoMasuk: null, fotoPulang: null });
        return;
      }
      const isLate = Math.random() < 0.18;
      att.push({
        id: "a" + (n++), empId: emp.id, date,
        status: isLate ? "Terlambat" : "Tepat Waktu",
        jamMasuk: isLate ? randTime(8, 16, 8, 50) : randTime(7, 45, 8, 14),
        jamPulang: randTime(17, 0, 17, 40),
        jarakMasuk: Math.round(5 + Math.random() * 55), jarakPulang: Math.round(5 + Math.random() * 55),
        fotoMasuk: null, fotoPulang: null,
      });
    });
  }
  // Hari ini: sebagian sudah absen masuk, sebagian belum, belum ada yang pulang.
  const today = todayStr(0);
  EMPLOYEES.forEach((emp, i) => {
    if (onApprovedLeave(emp.id, today)) {
      att.push({ id: "a" + (n++), empId: emp.id, date: today, status: "Izin", jamMasuk: null, jamPulang: null, jarakMasuk: null, jarakPulang: null, fotoMasuk: null, fotoPulang: null });
      return;
    }
    if (i % 12 >= 8) return; // belum absen hari ini
    const isLate = i % 5 === 0;
    att.push({
      id: "a" + (n++), empId: emp.id, date: today,
      status: isLate ? "Terlambat" : "Tepat Waktu",
      jamMasuk: isLate ? randTime(8, 16, 8, 35) : randTime(7, 48, 8, 14),
      jamPulang: null, jarakMasuk: Math.round(5 + Math.random() * 55), jarakPulang: null,
      fotoMasuk: null, fotoPulang: null,
    });
  });

  localStorage.setItem("absensi_att", JSON.stringify(att));
  localStorage.setItem("absensi_seeded", "1");
}

function getAtt() { return JSON.parse(localStorage.getItem("absensi_att") || "[]"); }
function setAtt(a) { localStorage.setItem("absensi_att", JSON.stringify(a)); }
function getIzin() { return JSON.parse(localStorage.getItem("absensi_izin") || "[]"); }
function setIzin(i) { localStorage.setItem("absensi_izin", JSON.stringify(i)); }
function getEmpId() { return Number(localStorage.getItem("absensi_emp") || 0); }
function setEmpId(id) { localStorage.setItem("absensi_emp", id); }
function getRole() { return localStorage.getItem("absensi_role") || ""; }
function setRole(r) { localStorage.setItem("absensi_role", r); }
