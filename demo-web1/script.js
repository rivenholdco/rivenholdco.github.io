const WA_NUMBER = "6280000000002";
const OPENING = "Halo, saya mau daftar/pesan les di Bimbel Cerdas Mandiri (DEMO).";
const LABELS = {"nama": "Nama Siswa", "orangtua": "Nama Orang Tua / Wali", "hp": "No. WhatsApp Aktif", "layanan": "Pilih Program", "catatan": "Catatan (opsional)"};
const REQUIRED = ["nama", "orangtua", "hp", "layanan"];
const TEL = ["hp"];
const form = document.getElementById("daftarForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let first = null;
  REQUIRED.forEach(function (id) {
    const val = form[id].value.trim();
    const digits = val.replace(/\D/g, "");
    const ok = TEL.includes(id) ? digits.length >= 10 && digits.length <= 15 : !!val;
    form.querySelector('[data-field="' + id + '"]').classList.toggle("invalid", !ok);
    if (!ok && !first) first = form[id];
  });
  if (first) { first.focus(); return; }
  const lines = [OPENING];
  Object.keys(LABELS).forEach(function (id) {
    const v = form[id].value.trim();
    if (v) lines.push(LABELS[id] + ": " + v);
  });
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});

(function () {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach(function (el) { io.observe(el); });
})();
