/* Bimbel Contoh Cerdas, demo Rivenhold. Data contoh, tersimpan di localStorage browser. */

function bcEsc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function bcLoad(key, seed) {
  try {
    const raw = localStorage.getItem("bc_" + key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("bc_" + key, JSON.stringify(seed));
  return seed;
}
function bcSave(key, data) { localStorage.setItem("bc_" + key, JSON.stringify(data)); }

const BC_LEVELS = ["A1", "A2", "B1", "B2", "C1"];

const BC_TENTORS = [
  { id: "t1", nama: "Tentor Rani" },
  { id: "t2", nama: "Tentor Dimas" },
  { id: "t3", nama: "Tentor Clara" },
  { id: "t4", nama: "Tentor Bagas" },
];
function bcTentor(id) { return BC_TENTORS.find((t) => t.id === id) || { nama: "-" }; }

const BC_CLASSES = [
  { id: "k1", nama: "Basic Pagi", level: "A1", tentorId: "t1", tempat: "Ruang A", jadwal: [{ hari: "Senin", jam: "08:00-09:30" }, { hari: "Rabu", jam: "08:00-09:30" }] },
  { id: "k2", nama: "Elementary Sore", level: "A2", tentorId: "t2", tempat: "Ruang B", jadwal: [{ hari: "Selasa", jam: "16:00-17:30" }, { hari: "Kamis", jam: "16:00-17:30" }] },
  { id: "k3", nama: "Intermediate Konversasi", level: "B1", tentorId: "t3", tempat: "Online", jadwal: [{ hari: "Senin", jam: "19:00-20:30" }, { hari: "Rabu", jam: "19:00-20:30" }] },
  { id: "k4", nama: "Upper Intensif", level: "B2", tentorId: "t4", tempat: "Ruang A", jadwal: [{ hari: "Selasa", jam: "16:00-17:30" }, { hari: "Jumat", jam: "16:00-17:30" }] },
  { id: "k5", nama: "Advanced Writing", level: "C1", tentorId: "t1", tempat: "Online", jadwal: [{ hari: "Sabtu", jam: "10:00-12:00" }] },
  { id: "k6", nama: "Basic Sore", level: "A1", tentorId: "t2", tempat: "Ruang B", jadwal: [{ hari: "Kamis", jam: "14:00-15:30" }, { hari: "Sabtu", jam: "14:00-15:30" }] },
];
function bcClass(id) { return BC_CLASSES.find((k) => k.id === id) || { nama: "-" }; }

const BC_SEED_SISWA = [
  { id: "s1", nama: "Anindya Putri", level: "A1", kelasId: "k1" },
  { id: "s2", nama: "Bagus Wirawan", level: "A1", kelasId: "k1" },
  { id: "s3", nama: "Citra Lestari", level: "A1", kelasId: "k6" },
  { id: "s4", nama: "Dimas Prakoso", level: "A2", kelasId: "k2" },
  { id: "s5", nama: "Elvira Sari", level: "A2", kelasId: "k2" },
  { id: "s6", nama: "Farhan Hidayat", level: "A2", kelasId: "k2" },
  { id: "s7", nama: "Gita Ramadhani", level: "B1", kelasId: "k3" },
  { id: "s8", nama: "Hafiz Maulana", level: "B1", kelasId: "k3" },
  { id: "s9", nama: "Indah Permata", level: "B1", kelasId: "k3" },
  { id: "s10", nama: "Joko Susanto", level: "B2", kelasId: "k4" },
  { id: "s11", nama: "Kirana Dewi", level: "B2", kelasId: "k4" },
  { id: "s12", nama: "Lutfi Rahman", level: "C1", kelasId: "k5" },
  { id: "s13", nama: "Maya Anggraini", level: "C1", kelasId: "k5" },
  { id: "s14", nama: "Nabila Putri", level: "A1", kelasId: "k6" },
  { id: "s15", nama: "Oscar Pratama", level: "A2", kelasId: "k2" },
];

const BC_MATERI = ["Grammar", "Listening", "Speaking", "Reading", "Writing"];

function bcCurrentMonth() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}
function bcMonthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  const names = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  return names[m - 1] + " " + y;
}
function bcPrevMonth(ym) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 2, 1);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}

function bcSeedSpp() {
  const bulanIni = bcCurrentMonth();
  const bulanLalu = bcPrevMonth(bulanIni);
  const out = [];
  BC_SEED_SISWA.forEach((s, i) => {
    out.push({ id: s.id + "-" + bulanLalu, siswaId: s.id, bulan: bulanLalu, nominal: 450000, lunas: true });
    out.push({ id: s.id + "-" + bulanIni, siswaId: s.id, bulan: bulanIni, nominal: 450000, lunas: i % 3 === 0 });
  });
  return out;
}

function bcSeedNilai() {
  const out = [];
  let seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  BC_SEED_SISWA.forEach((s) => {
    BC_MATERI.forEach((m) => out.push({ siswaId: s.id, materi: m, nilai: 65 + Math.floor(rnd() * 31) }));
  });
  return out;
}

function bcDateIso(d) { return d.toISOString().slice(0, 10); }
function bcFormatTanggal(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
const BC_HARI_LIST = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function bcSeedAbsensi() {
  const out = [];
  let seed = 3;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  const today = new Date();
  for (let back = 1; back <= 14; back++) {
    const d = new Date(today); d.setDate(d.getDate() - back);
    const hariNama = BC_HARI_LIST[d.getDay()];
    const iso = bcDateIso(d);
    BC_CLASSES.forEach((k) => {
      if (!k.jadwal.some((j) => j.hari === hariNama)) return;
      BC_SEED_SISWA.filter((s) => s.kelasId === k.id).forEach((s) => {
        const r = rnd();
        const status = r > 0.85 ? "Alpa" : r > 0.72 ? "Izin" : "Hadir";
        out.push({ kelasId: k.id, tanggal: iso, siswaId: s.id, status });
      });
    });
  }
  return out;
}

function bcKehadiranPersen(siswaId, absensi) {
  const list = absensi.filter((a) => a.siswaId === siswaId);
  if (!list.length) return null;
  const hadir = list.filter((a) => a.status === "Hadir").length;
  return Math.round((hadir / list.length) * 100);
}
