// DEMO PMB Online - Rivenhold. Data contoh, hanya di localStorage browser ini.
const RH_KEY = "rh_pmb_demo_pendaftar_v1";

const RH_SEED = [
  { id: "RH-0001", nama: "Ahmad Fajar Ramadhan", nisn: "0098765432", asalSD: "SDN Contoh 01", program: "Reguler", gelombang: "Gelombang 1", noHp: "081200000001", email: "ahmad.contoh@example.com", alamat: "Jl. Mawar No. 1, Jakarta", dokumen: { kk: true, akte: true, rapor: true }, status: "Diterima", tanggal: "2026-11-20" },
  { id: "RH-0002", nama: "Siti Nur Aulia", nisn: "0098765433", asalSD: "SDN Contoh 02", program: "Kelas Unggulan", gelombang: "Gelombang 1", noHp: "081200000002", email: "siti.contoh@example.com", alamat: "Jl. Melati No. 2, Jakarta", dokumen: { kk: true, akte: true, rapor: true }, status: "Diverifikasi", tanggal: "2026-11-22" },
  { id: "RH-0003", nama: "Bayu Setiawan", nisn: "0098765434", asalSD: "SD Islam Contoh", program: "Reguler", gelombang: "Gelombang 1", noHp: "081200000003", email: "bayu.contoh@example.com", alamat: "Jl. Kenanga No. 3, Jakarta", dokumen: { kk: true, akte: false, rapor: true }, status: "Baru", tanggal: "2026-11-25" },
  { id: "RH-0004", nama: "Dewi Kartika Sari", nisn: "0098765435", asalSD: "SDN Contoh 03", program: "Reguler", gelombang: "Gelombang 2", noHp: "081200000004", email: "dewi.contoh@example.com", alamat: "Jl. Anggrek No. 4, Jakarta", dokumen: { kk: true, akte: true, rapor: false }, status: "Baru", tanggal: "2026-12-01" },
  { id: "RH-0005", nama: "Reza Pratama", nisn: "0098765436", asalSD: "SD Tunas Contoh", program: "Kelas Unggulan", gelombang: "Gelombang 2", noHp: "081200000005", email: "reza.contoh@example.com", alamat: "Jl. Dahlia No. 5, Jakarta", dokumen: { kk: true, akte: true, rapor: true }, status: "Ditolak", tanggal: "2026-12-02" },
  { id: "RH-0006", nama: "Putri Ayu Lestari", nisn: "0098765437", asalSD: "SDN Contoh 04", program: "Reguler", gelombang: "Gelombang 2", noHp: "081200000006", email: "putri.contoh@example.com", alamat: "Jl. Kamboja No. 6, Jakarta", dokumen: { kk: true, akte: true, rapor: true }, status: "Diverifikasi", tanggal: "2026-12-03" },
];

function rhLoad() {
  const raw = localStorage.getItem(RH_KEY);
  if (!raw) {
    localStorage.setItem(RH_KEY, JSON.stringify(RH_SEED));
    return RH_SEED.slice();
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function rhSave(list) {
  localStorage.setItem(RH_KEY, JSON.stringify(list));
}

function rhNextId(list) {
  const n = list.length + 1;
  return "RH-" + String(n).padStart(4, "0");
}

function rhAdd(entry) {
  const list = rhLoad();
  entry.id = rhNextId(list);
  entry.status = "Baru";
  entry.tanggal = new Date().toISOString().slice(0, 10);
  list.push(entry);
  rhSave(list);
  return entry;
}

function rhEsc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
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

function rhTanggal(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return iso || "";
  return Number(m[3]) + " " + ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"][Number(m[2]) - 1] + " " + m[1];
}
