// Header & footer dibagikan ke semua halaman (demo preview HelperBee oleh Rivenhold)

// Ikon garis SVG pengganti emoji, warna ikut CSS (currentColor) supaya konsisten dengan konteksnya.
const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  frown: '<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  phoneOff: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1-1a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 21 17.72V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.76"/><path d="M1 1l22 22"/><path d="M3.08 8.08A19 19 0 0 1 1.8 4.18 2 2 0 0 1 3.78 2h2.28a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11l-1 1a16 16 0 0 0 1.7 2.37"/>',
  creditCard: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7a4 4 0 0 0 8 0l-3-7z"/><path d="M19 7l-3 7a4 4 0 0 0 8 0l-3-7z"/><path d="M8 21h8"/>',
  mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  bank: '<path d="M2 10l10-6 10 6"/><path d="M2 20h20"/><line x1="4" y1="20" x2="4" y2="10"/><line x1="8" y1="20" x2="8" y2="10"/><line x1="12" y1="20" x2="12" y2="10"/><line x1="16" y1="20" x2="16" y2="10"/><line x1="20" y1="20" x2="20" y2="10"/>',
  qrcode: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="14" y="18" width="3" height="3"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  plane: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  suitcase: '<rect x="4" y="7" width="16" height="13" rx="2" ry="2"/><path d="M9 7V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3"/><line x1="4" y1="12" x2="20" y2="12"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  broom: '<line x1="19" y1="5" x2="9" y2="15"/><path d="M5 20l3-7 4 4-7 3z"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  bag: '<path d="M6 2l-3 6v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-3-6z"/><line x1="3" y1="8" x2="21" y2="8"/><path d="M16 11a4 4 0 0 1-8 0"/>',
  bee: '<ellipse cx="12" cy="13" rx="5" ry="6"/><path d="M7 11h10"/><path d="M7 15h10"/><circle cx="7.5" cy="7" r="2.3"/><circle cx="16.5" cy="7" r="2.3"/><line x1="12" y1="7" x2="12" y2="4"/>',
};

function icon(name, size, color) {
  size = size || 20;
  color = color || "currentColor";
  const fill = (name === "star" || name === "heart") ? color : "none";
  return `<svg class="icon-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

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
  header.className = "site-header";
  footer.className = "site-footer";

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
            ${h.verified ? `<span class="badge-verified">${icon("checkCircle", 13)} Terverifikasi</span>` : ""}
          </div>
          <div class="meta">${icon(cat.icon, 16)} ${cat.name} &middot; ${h.city}</div>
        </div>
      </div>
      <div class="stars-row">${icon("star", 14)} ${h.rating.toFixed(1)} <span>(${h.reviews} ulasan)</span></div>
      <div class="skills">${h.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="rate">${formatRupiah(h.rate)}/jam</span>
        <span class="${h.online ? "badge-online" : "badge-offline"}">${h.online ? "● Online" : "Offline"}</span>
      </div>
    </a>
  `;
}
