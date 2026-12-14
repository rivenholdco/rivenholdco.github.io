// DEMO Lensa Belajar - Rivenhold. Data contoh, hanya di localStorage browser ini.
document.documentElement.classList.add("js");

const RH_KEY = "rh_ar_edukasi_demo_v1";

const RH_SEED = [
  { nama: "Rani Oktaviani", jenis: "Pre-test", skor: 40, waktu: "2026-12-10T08:12:00" },
  { nama: "Rani Oktaviani", jenis: "Post-test", skor: 100, waktu: "2026-12-10T08:34:00" },
  { nama: "Dimas Alfarizi", jenis: "Pre-test", skor: 60, waktu: "2026-12-11T09:02:00" },
  { nama: "Dimas Alfarizi", jenis: "Post-test", skor: 80, waktu: "2026-12-11T09:21:00" },
  { nama: "Salsabila Putri", jenis: "Pre-test", skor: 20, waktu: "2026-12-12T10:40:00" },
  { nama: "Salsabila Putri", jenis: "Post-test", skor: 80, waktu: "2026-12-12T11:05:00" },
];

function rhLoad() {
  const raw = localStorage.getItem(RH_KEY);
  if (!raw) { localStorage.setItem(RH_KEY, JSON.stringify(RH_SEED)); return RH_SEED.slice(); }
  try { return JSON.parse(raw); } catch (e) { return []; }
}

function rhAdd(entry) {
  const list = rhLoad();
  list.push(entry);
  localStorage.setItem(RH_KEY, JSON.stringify(list));
  return list;
}

function rhEsc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function rhTanggal(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return iso || "";
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const jam = String(d.getHours()).padStart(2, "0"), mnt = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}, ${jam}:${mnt}`;
}

function showToast(msg) {
  let el = document.getElementById("toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add("on");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("on"), 2600);
}

(function () {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => io.observe(el));
})();

// Soal pilihan ganda - materi Sistem Tata Surya
const RH_SOAL = [
  { q: "Planet apa yang letaknya paling dekat dengan Matahari?", opt: ["Venus", "Merkurius", "Bumi", "Mars"], jawaban: 1 },
  { q: "Ada berapa planet dalam tata surya kita?", opt: ["7 planet", "8 planet", "9 planet", "10 planet"], jawaban: 1 },
  { q: "Planet apa yang dijuluki \"Planet Merah\"?", opt: ["Jupiter", "Saturnus", "Mars", "Venus"], jawaban: 2 },
  { q: "Planet mana yang punya cincin paling terkenal?", opt: ["Saturnus", "Uranus", "Neptunus", "Jupiter"], jawaban: 0 },
  { q: "Apa nama bintang yang menjadi pusat tata surya kita?", opt: ["Sirius", "Matahari", "Proxima Centauri", "Alpha Centauri"], jawaban: 1 },
];
