// Header & footer dibagikan ke semua halaman (demo preview HelperBee oleh Rivenhold)

const NAV_LINKS = [
  { href: "index.html", label: "Home", key: "home" },
  { href: "kategori.html", label: "Layanan", key: "layanan" },
  { href: "jadi-helper.html", label: "Jadi Helper", key: "helper" },
  { href: "mitra-travel.html", label: "Mitra Travel", key: "mitra" },
  { href: "keamanan.html", label: "Keamanan", key: "keamanan" },
];

function renderChrome(active) {
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");

  const navHtml = NAV_LINKS.map(
    l => `<a href="${l.href}"${l.key === active ? ' style="color:var(--orange-dark)"' : ""}>${l.label}</a>`
  ).join("");

  header.innerHTML = `
    <div class="demo-banner">PREVIEW &mdash; Contoh tampilan HelperBee oleh Rivenhold, data di sini bukan data asli</div>
    <div class="wrap">
      <a href="index.html" class="brand"><img src="assets/logo.png" alt="HelperBee"></a>
      <nav class="nav-desktop">${navHtml}</nav>
      <div style="display:flex;align-items:center;gap:10px;">
        <a href="booking.html" class="btn btn-primary header-cta">Mulai Booking</a>
        <button class="menu-toggle" id="menuToggle" aria-label="Menu">&#9776;</button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">${navHtml}<a href="booking.html" style="color:var(--orange-dark)">Mulai Booking</a></div>
  `;

  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  toggle.addEventListener("click", () => menu.classList.toggle("open"));

  footer.innerHTML = `
    <div class="wrap">
      <div>
        <div class="brand"><img src="assets/logo.png" alt="HelperBee" style="height:28px"></div>
        <p style="margin-top:10px;max-width:320px;">Marketplace pencarian nanny, pembantu, personal assistant, travel/umroh, bride assistant dan jastip tepercaya.</p>
      </div>
      <div>
        <h4>Layanan</h4>
        <ul>
          <li><a href="kategori.html">Semua Kategori</a></li>
          <li><a href="booking.html">Booking</a></li>
        </ul>
      </div>
      <div>
        <h4>Gabung</h4>
        <ul>
          <li><a href="jadi-helper.html">Daftar Jadi Helper</a></li>
          <li><a href="mitra-travel.html">Daftar Mitra Travel/Umroh</a></li>
        </ul>
      </div>
      <div>
        <h4>Lainnya</h4>
        <ul>
          <li><a href="keamanan.html">Keamanan &amp; Privasi</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2026 HelperBee (contoh). Seluruh data di preview ini fiktif.
      <span class="preview-tag">Preview oleh Rivenhold</span>
    </div>
  `;
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

function avatarHtml(h, size) {
  size = size || 52;
  return `<div class="avatar" style="width:${size}px;height:${size}px;background:${h.color};font-size:${size * 0.32}px">${h.initials}</div>`;
}

function helperCardHtml(h) {
  const cat = categoryById(h.category);
  return `
    <a href="helper.html?id=${h.id}" class="helper-card">
      <div class="top">
        ${avatarHtml(h)}
        <div>
          <div class="name-row">
            <strong>${h.name}</strong>
            ${h.verified ? '<span class="badge-verified">✔ Terverifikasi</span>' : ""}
          </div>
          <div class="meta">${cat.icon} ${cat.name} &middot; ${h.city}</div>
        </div>
      </div>
      <div class="stars-row">★ ${h.rating.toFixed(1)} <span>(${h.reviews} ulasan)</span></div>
      <div class="skills">${h.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="rate">${formatRupiah(h.rate)}/jam</span>
        <span class="${h.online ? "badge-online" : "badge-offline"}">${h.online ? "● Online" : "Offline"}</span>
      </div>
    </a>
  `;
}
