// Rana - panel admin (booking masuk, blokir jam, member, rekap)
function statusBadge(status) {
  if (status === "lunas") return '<span class="badge ok">Lunas</span>';
  if (status === "dp_terverifikasi") return '<span class="badge warn">DP Terverifikasi</span>';
  if (status === "batal") return '<span class="badge low">Batal</span>';
  return '<span class="badge" style="background:#EFEAE0;color:var(--muted)">Menunggu Verifikasi</span>';
}

function renderBookingList() {
  const days = next7Days();
  const list = getBookings().filter(b => days.some(d => d.date === b.date)).sort((a, b) => (a.date + a.jam).localeCompare(b.date + b.jam));
  document.getElementById("bookingList").innerHTML = list.length ? list.map(b => {
    const field = FIELDS.find(f => f.id === b.fieldId);
    const acts = [];
    if (b.status === "menunggu_verifikasi") acts.push(`<button class="ok" data-act="dp_terverifikasi" data-id="${b.id}">Verifikasi DP</button>`);
    if (b.status === "dp_terverifikasi") acts.push(`<button class="ok" data-act="lunas" data-id="${b.id}">Tandai Lunas</button>`);
    return `<div class="sched-row">
      <div class="time">${pad2(b.jam)}:00</div>
      <div class="who"><b>${b.kode} &middot; ${b.nama}</b><span>${field.name} &middot; ${b.date} &middot; DP ${rupiah(b.dp)} &middot; bukti: ${b.bukti}</span></div>
      <div>${statusBadge(b.status)}</div>
      <div class="acts">${acts.join("")}</div>
    </div>`;
  }).join("") : '<p style="color:var(--muted)">Belum ada booking 7 hari ke depan.</p>';

  document.querySelectorAll("#bookingList [data-act]").forEach(btn => btn.addEventListener("click", () => {
    ubahStatusBooking(btn.dataset.id, btn.dataset.act);
    showToast("Status booking diperbarui");
    renderBookingList();
    renderRekap();
  }));
}

function fillSelect(el, options) {
  el.innerHTML = options.map(o => `<option value="${o.v}">${o.t}</option>`).join("");
}

function fillFormSelects() {
  const fieldOpts = FIELDS.map(f => ({ v: f.id, t: f.name }));
  const days = next7Days();
  const dateOpts = days.map(d => ({ v: d.date, t: d.label }));
  const jamOpts = semuaJam().map(j => ({ v: j, t: pad2(j) + ":00" }));
  const hariOpts = HARI_NAMA.map((h, i) => ({ v: i, t: h }));
  fillSelect(document.getElementById("blField"), fieldOpts);
  fillSelect(document.getElementById("blDate"), dateOpts);
  fillSelect(document.getElementById("blJam"), jamOpts);
  fillSelect(document.getElementById("mbField"), fieldOpts);
  fillSelect(document.getElementById("mbHari"), hariOpts);
  fillSelect(document.getElementById("mbJam"), jamOpts);
}

function renderBlockedList() {
  const field = (id) => FIELDS.find(f => f.id === id).name;
  const list = getBlocked();
  document.getElementById("blockedList").innerHTML = list.length ? list.map(b =>
    `<div class="sched-row"><div class="time">${pad2(b.jam)}:00</div><div class="who"><b>${field(b.fieldId)}</b><span>${b.date} &middot; ${b.alasan}</span></div><div></div>
     <div class="acts"><button class="bad" data-remove-block="${b.id}">Hapus</button></div></div>`
  ).join("") : '<p style="color:var(--muted)">Belum ada jam yang diblokir.</p>';
  document.querySelectorAll("[data-remove-block]").forEach(btn => btn.addEventListener("click", () => {
    setBlocked(getBlocked().filter(b => b.id !== btn.dataset.removeBlock));
    showToast("Blokir jam dihapus");
    renderBlockedList();
  }));
}

function renderMemberList() {
  const field = (id) => FIELDS.find(f => f.id === id).name;
  const list = getMembers();
  document.getElementById("memberList").innerHTML = list.length ? list.map(m =>
    `<div class="sched-row"><div class="time">${pad2(m.jam)}:00</div><div class="who"><b>${m.nama}</b><span>${field(m.fieldId)} &middot; tiap ${HARI_NAMA[m.weekday]}</span></div><div></div>
     <div class="acts"><button class="bad" data-remove-member="${m.id}">Hapus</button></div></div>`
  ).join("") : '<p style="color:var(--muted)">Belum ada member langganan.</p>';
  document.querySelectorAll("[data-remove-member]").forEach(btn => btn.addEventListener("click", () => {
    setMembers(getMembers().filter(m => m.id !== btn.dataset.removeMember));
    showToast("Member dihapus");
    renderMemberList();
  }));
}

function renderRekap() {
  const days = next7Days();
  const all = getBookings().filter(b => days.some(d => d.date === b.date));
  const lunas = all.filter(b => b.status === "lunas");
  const total = lunas.reduce((s, b) => s + b.total, 0);
  document.getElementById("statTotal").textContent = rupiah(total);
  document.getElementById("statLunas").textContent = lunas.length;
  document.getElementById("statTerverifikasi").textContent = all.filter(b => b.status === "dp_terverifikasi").length;
  document.getElementById("statMenunggu").textContent = all.filter(b => b.status === "menunggu_verifikasi").length;

  const perField = FIELDS.map(f => ({ f, total: lunas.filter(b => b.fieldId === f.id).reduce((s, b) => s + b.total, 0) }));
  const max = Math.max(1, ...perField.map(x => x.total));
  document.getElementById("barList").innerHTML = perField.map(x =>
    `<div class="bar-row"><span>${x.f.name}</span><div class="bar-track"><div class="bar-fill" style="width:${(x.total / max) * 100}%"></div></div><span class="amt">${rupiah(x.total)}</span></div>`
  ).join("");
}

window.addEventListener("DOMContentLoaded", () => {
  fillFormSelects();
  renderBookingList();
  renderBlockedList();
  renderMemberList();
  renderRekap();

  document.getElementById("btnBlokir").addEventListener("click", () => {
    const alasan = document.getElementById("blAlasan").value.trim();
    if (!alasan) { showToast("Isi alasan blokir dulu ya"); return; }
    const list = getBlocked();
    list.push({ id: "bl" + Date.now(), fieldId: document.getElementById("blField").value, date: document.getElementById("blDate").value, jam: Number(document.getElementById("blJam").value), alasan });
    setBlocked(list);
    document.getElementById("blAlasan").value = "";
    showToast("Jam berhasil diblokir");
    renderBlockedList();
  });

  document.getElementById("btnMember").addEventListener("click", () => {
    const nama = document.getElementById("mbNama").value.trim();
    if (!nama) { showToast("Isi nama member dulu ya"); return; }
    const list = getMembers();
    list.push({ id: "mb" + Date.now(), fieldId: document.getElementById("mbField").value, weekday: Number(document.getElementById("mbHari").value), jam: Number(document.getElementById("mbJam").value), nama });
    setMembers(list);
    document.getElementById("mbNama").value = "";
    showToast("Member langganan ditambahkan");
    renderMemberList();
  });
});
