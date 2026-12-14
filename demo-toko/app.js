// Loka - util bersama semua halaman
document.documentElement.classList.add("js");
seedIfEmpty();

function showToast(msg) {
  let el = document.getElementById("toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add("on");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("on"), 2600);
}

function paintRoleChip() {
  const chip = document.getElementById("roleChip");
  if (!chip) return;
  const role = getRole();
  chip.innerHTML = '<span class="dot"></span>' + (role === "pemilik" ? "Akun: Pemilik" : role === "kasir" ? "Akun: Kasir" : "Belum masuk");
}

function requireRole(role) {
  const cur = getRole();
  const main = document.getElementById("guardedMain");
  if (cur === role || !main) return true;
  main.innerHTML =
    '<div class="locked"><div class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>' +
    "<h3>Halaman khusus akun Pemilik</h3><p>Akun Kasir cuma bisa jualan di halaman Kasir. Rekap dan Stok hanya bisa dilihat akun Pemilik.</p>" +
    '<a class="btn" href="kasir.html">Kembali ke Kasir</a></div>';
  return false;
}

window.addEventListener("DOMContentLoaded", () => {
  paintRoleChip();
  document.querySelectorAll(".reveal").forEach((el, i) => {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    io.observe(el);
  });
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[href]").forEach(a => { if (a.getAttribute("href") === path) a.classList.add("active"); });
});
