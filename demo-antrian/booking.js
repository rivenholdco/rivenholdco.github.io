// Varna - alur booking (index.html)
const WSTEPS = [
  { n: 1, label: "Layanan" },
  { n: 2, label: "Orang" },
  { n: 3, label: "Jam" },
  { n: 4, label: "Konfirmasi" },
];
let wState = { step: 1, serviceId: null, staffId: null, time: null };

function renderWizardNav() {
  const el = document.getElementById("wizardNav");
  el.innerHTML = WSTEPS.map(s => {
    const cls = s.n === wState.step ? "on" : s.n < wState.step ? "done" : "";
    return `<div class="wn ${cls}"><span class="dot">${s.n}</span><span class="lbl">${s.label}</span></div>`;
  }).join("");
}

function goStep(n, scroll) {
  wState.step = n;
  document.querySelectorAll(".wizard-step").forEach(el => el.classList.toggle("on", Number(el.dataset.step) === n));
  renderWizardNav();
  if (n === 2) renderStaffGrid();
  if (n === 3) renderSlotGrid();
  if (n === 4) renderConfirm();
  if (scroll) document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderServiceGroups() {
  const groups = [["pria", "Layanan Pria"], ["wanita", "Layanan Wanita"]];
  document.getElementById("svcGroups").innerHTML = groups.map(([type, label]) => {
    const items = SERVICES.filter(s => s.type === type);
    return `<div class="group-label">${label}</div><div class="svc-grid">` +
      items.map(s => `<button class="svc-card" data-svc="${s.id}"><b>${s.name}</b><div class="meta">${s.durasi} menit</div><span class="price">${rupiah(s.price)}</span></button>`).join("") +
      `</div>`;
  }).join("");
  document.querySelectorAll("#svcGroups .svc-card").forEach(btn => btn.addEventListener("click", () => {
    wState.serviceId = btn.dataset.svc;
    wState.staffId = null; wState.time = null;
    goStep(2, true);
  }));
}

function renderStaffGrid() {
  const svc = SERVICES.find(s => s.id === wState.serviceId);
  document.getElementById("staffLabel").textContent = "Pilih " + (svc.type === "pria" ? "Kapster" : "Terapis");
  const list = STAFF.filter(p => p.skillType === svc.type);
  document.getElementById("staffGrid").innerHTML = list.map(p =>
    `<button class="staff-card" data-staff="${p.id}"><img src="${p.foto}" alt="${p.name}"><span><b>${p.name}</b><div class="peran">${p.peran}</div></span></button>`
  ).join("");
  document.querySelectorAll("#staffGrid .staff-card").forEach(btn => btn.addEventListener("click", () => {
    wState.staffId = btn.dataset.staff;
    wState.time = null;
    goStep(3, true);
  }));
}

function renderSlotGrid() {
  const jamNow = jamSekarang();
  document.getElementById("slotGrid").innerHTML = semuaSlot().map(t => {
    const [h, m] = t.split(":").map(Number);
    const lewat = (h + m / 60) < jamNow;
    const terisi = slotTerisi(wState.staffId, t);
    const disabled = lewat || terisi;
    return `<button class="slot-btn${lewat ? " past" : ""}" data-time="${t}" ${disabled ? "disabled" : ""}>${t}</button>`;
  }).join("");
  document.querySelectorAll("#slotGrid .slot-btn:not(:disabled)").forEach(btn => btn.addEventListener("click", () => {
    wState.time = btn.dataset.time;
    goStep(4, true);
  }));
}

function renderConfirm() {
  const svc = SERVICES.find(s => s.id === wState.serviceId);
  const staff = STAFF.find(p => p.id === wState.staffId);
  document.getElementById("confirmSummary").innerHTML =
    `<div class="confirm-row"><span>Layanan</span><b>${svc.name}</b></div>` +
    `<div class="confirm-row"><span>${staff.peran}</span><b>${staff.name}</b></div>` +
    `<div class="confirm-row"><span>Jam</span><b>${wState.time} WIB</b></div>` +
    `<div class="confirm-row total"><span>Total</span><b>${rupiah(svc.price)}</b></div>`;
}

function resetWizard() {
  wState = { step: 1, serviceId: null, staffId: null, time: null };
  document.getElementById("iNama").value = "";
  document.getElementById("iTelp").value = "";
  renderServiceGroups();
  goStep(1, true);
}

window.addEventListener("DOMContentLoaded", () => {
  renderServiceGroups();
  goStep(1);
  document.querySelectorAll("[data-back]").forEach(btn => btn.addEventListener("click", () => goStep(Math.max(1, wState.step - 1), true)));

  document.getElementById("btnConfirm").addEventListener("click", () => {
    const nama = document.getElementById("iNama").value.trim();
    const telp = document.getElementById("iTelp").value.trim();
    if (!nama || !telp) { showToast("Isi nama dan nomor WhatsApp dulu ya"); return; }
    const svc = SERVICES.find(s => s.id === wState.serviceId);
    const staff = STAFF.find(p => p.id === wState.staffId);
    const booking = buatBooking({ serviceId: wState.serviceId, staffId: wState.staffId, time: wState.time, nama, telp });
    document.getElementById("noAntrian").textContent = labelAntrian(booking.antrian);
    document.getElementById("successDetail").textContent = `${svc.name} bersama ${staff.name}, jam ${wState.time} WIB`;
    const msg = `Halo Varna, saya ${nama} sudah booking ${svc.name} bersama ${staff.name} jam ${wState.time} WIB. Nomor antrian saya ${labelAntrian(booking.antrian)}.`;
    document.getElementById("btnWa").href = "https://wa.me/" + NOMOR_WA_TOKO + "?text=" + encodeURIComponent(msg);
    goStep(5, true);
    showToast("Booking berhasil, nomor antrian " + labelAntrian(booking.antrian));
  });

  document.getElementById("btnReset").addEventListener("click", resetWizard);
});
