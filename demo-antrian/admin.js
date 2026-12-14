// Varna - panel admin (jadwal + rekap)
let adminStaffId = STAFF[0].id;

function renderStaffTabs() {
  document.getElementById("staffTabs").innerHTML = STAFF.map(p =>
    `<button data-staff="${p.id}" class="${p.id === adminStaffId ? "on" : ""}"><img src="${p.foto}" alt="${p.name}">${p.name}</button>`
  ).join("");
  document.querySelectorAll("#staffTabs button").forEach(btn => btn.addEventListener("click", () => {
    adminStaffId = btn.dataset.staff;
    renderStaffTabs();
    renderSched();
  }));
}

function statusBadge(status) {
  if (status === "selesai") return '<span class="badge ok">Selesai</span>';
  if (status === "datang") return '<span class="badge warn">Sedang Dilayani</span>';
  if (status === "batal") return '<span class="badge low">Batal</span>';
  return '<span class="badge" style="background:#EFEAE0;color:var(--muted)">Menunggu</span>';
}

function renderSched() {
  const list = getBookings().filter(b => b.staffId === adminStaffId).sort((a, b) => a.time.localeCompare(b.time));
  document.getElementById("schedList").innerHTML = list.length ? list.map(b => {
    const svc = SERVICES.find(s => s.id === b.serviceId);
    const acts = [];
    if (b.status === "menunggu") { acts.push(`<button class="ok" data-act="datang" data-id="${b.id}">Datang</button>`); acts.push(`<button class="bad" data-act="batal" data-id="${b.id}">Batal</button>`); }
    if (b.status === "datang") { acts.push(`<button class="ok" data-act="selesai" data-id="${b.id}">Selesai</button>`); acts.push(`<button class="bad" data-act="batal" data-id="${b.id}">Batal</button>`); }
    return `<div class="sched-row">
      <div class="time">${b.time}</div>
      <div class="who"><b>${labelAntrian(b.antrian)} &middot; ${b.nama}</b><span>${svc.name} &middot; ${rupiah(b.price)}</span></div>
      <div>${statusBadge(b.status)}</div>
      <div class="acts">${acts.join("")}</div>
    </div>`;
  }).join("") : '<p style="color:var(--muted)">Belum ada booking untuk kapster/terapis ini hari ini.</p>';

  document.querySelectorAll("#schedList [data-act]").forEach(btn => btn.addEventListener("click", () => {
    ubahStatus(btn.dataset.id, btn.dataset.act);
    showToast("Status diperbarui");
    renderSched();
    renderRekap();
  }));
}

function renderRekap() {
  const all = getBookings();
  const selesai = all.filter(b => b.status === "selesai");
  const total = selesai.reduce((s, b) => s + b.price, 0);
  document.getElementById("statTotal").textContent = rupiah(total);
  document.getElementById("statSelesai").textContent = selesai.length;
  document.getElementById("statDatang").textContent = all.filter(b => b.status === "datang").length;
  document.getElementById("statMenunggu").textContent = all.filter(b => b.status === "menunggu").length;

  const perStaff = STAFF.map(p => ({ p, total: selesai.filter(b => b.staffId === p.id).reduce((s, b) => s + b.price, 0) }));
  const max = Math.max(1, ...perStaff.map(x => x.total));
  document.getElementById("barList").innerHTML = perStaff.map(x =>
    `<div class="bar-row"><span>${x.p.name}</span><div class="bar-track"><div class="bar-fill" style="width:${(x.total / max) * 100}%"></div></div><span class="amt">${rupiah(x.total)}</span></div>`
  ).join("");
}

window.addEventListener("DOMContentLoaded", () => {
  renderStaffTabs();
  renderSched();
  renderRekap();
});
