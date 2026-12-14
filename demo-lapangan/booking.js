// Rana - alur booking (index.html)
const WSTEPS = [
  { n: 1, label: "Lapangan" },
  { n: 2, label: "Tanggal & Jam" },
  { n: 3, label: "Bayar" },
];
let wState = { step: 1, fieldId: null, date: null, weekday: null, jam: null, method: "transfer", bukti: null };

function renderWizardNav() {
  document.getElementById("wizardNav").innerHTML = WSTEPS.map(s => {
    const cls = s.n === wState.step ? "on" : s.n < wState.step ? "done" : "";
    return `<div class="wn ${cls}"><span class="dot">${s.n}</span><span class="lbl">${s.label}</span></div>`;
  }).join("");
}

function goStep(n, scroll) {
  wState.step = n;
  document.querySelectorAll(".wizard-step").forEach(el => el.classList.toggle("on", Number(el.dataset.step) === n));
  renderWizardNav();
  if (n === 2) renderDateAndSlots();
  if (n === 3) renderConfirm();
  if (scroll) document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderFieldGrid() {
  document.getElementById("fieldGrid").innerHTML = FIELDS.map(f => `
    <button class="field-card" data-field="${f.id}">
      <img src="${f.foto}" alt="${f.name}">
      <div class="body">
        <span class="tag">${f.type}</span>
        <b>${f.name}</b>
        <div class="price-lines">
          <span>Siang <b>${rupiah(f.siang)}</b>/jam</span>
          <span>Malam <b>${rupiah(f.malam)}</b>/jam</span>
          <span>Akhir Pekan <b>${rupiah(f.weekend)}</b>/jam</span>
        </div>
      </div>
    </button>`).join("");
  document.querySelectorAll("#fieldGrid .field-card").forEach(btn => btn.addEventListener("click", () => {
    wState.fieldId = btn.dataset.field;
    wState.date = null; wState.jam = null;
    goStep(2, true);
  }));
}

function renderDateAndSlots() {
  const days = next7Days();
  if (!wState.date) { wState.date = days[0].date; wState.weekday = days[0].weekday; }
  document.getElementById("datePills").innerHTML = days.map(d =>
    `<button class="date-pill${d.date === wState.date ? " sel" : ""}" data-date="${d.date}" data-weekday="${d.weekday}">${d.label}</button>`
  ).join("");
  document.querySelectorAll("#datePills .date-pill").forEach(btn => btn.addEventListener("click", () => {
    wState.date = btn.dataset.date;
    wState.weekday = Number(btn.dataset.weekday);
    wState.jam = null;
    renderDateAndSlots();
  }));
  renderSlotGrid();
}

function renderSlotGrid() {
  const now = new Date();
  const isToday = wState.date === todayStr();
  document.getElementById("slotGrid").innerHTML = semuaJam().map(jam => {
    const lewat = isToday && jam <= now.getHours();
    const st = slotStatus(wState.fieldId, wState.date, wState.weekday, jam);
    const cls = lewat ? "past" : st.kind !== "kosong" ? st.kind : "";
    const disabled = lewat || st.kind !== "kosong";
    const sel = wState.jam === jam ? " sel" : "";
    return `<button class="slot-btn ${cls}${sel}" data-jam="${jam}" ${disabled ? "disabled" : ""}>${pad2(jam)}:00</button>`;
  }).join("");
  document.querySelectorAll("#slotGrid .slot-btn:not(:disabled)").forEach(btn => btn.addEventListener("click", () => {
    wState.jam = Number(btn.dataset.jam);
    goStep(3, true);
  }));
}

function renderConfirm() {
  const field = FIELDS.find(f => f.id === wState.fieldId);
  const total = hargaSlot(field, wState.weekday, wState.jam);
  const dp = Math.round(total / 2);
  document.getElementById("confirmSummary").innerHTML =
    `<div class="confirm-row"><span>Lapangan</span><b>${field.name}</b></div>` +
    `<div class="confirm-row"><span>Tanggal</span><b>${wState.date} &middot; ${pad2(wState.jam)}:00 - ${pad2(wState.jam + 1)}:00</b></div>` +
    `<div class="confirm-row"><span>Total Sewa</span><b>${rupiah(total)}</b></div>` +
    `<div class="confirm-row total"><span>DP Dibayar (50%)</span><b>${rupiah(dp)}</b></div>`;
}

function setPayMethod(method) {
  wState.method = method;
  document.querySelectorAll("#paySeg button").forEach(b => b.classList.toggle("on", b.dataset.method === method));
  document.getElementById("payBoxTransfer").style.display = method === "transfer" ? "" : "none";
  document.getElementById("payBoxQris").style.display = method === "qris" ? "" : "none";
}

function resetWizard() {
  wState = { step: 1, fieldId: null, date: null, weekday: null, jam: null, method: "transfer", bukti: null };
  document.getElementById("iNama").value = "";
  document.getElementById("iTelp").value = "";
  document.getElementById("iBukti").value = "";
  document.getElementById("uploadLabel").textContent = "Pilih Bukti Pembayaran";
  document.getElementById("uploadBox").classList.remove("done");
  setPayMethod("transfer");
  renderFieldGrid();
  goStep(1, true);
}

window.addEventListener("DOMContentLoaded", () => {
  renderFieldGrid();
  goStep(1);
  document.querySelectorAll("[data-back]").forEach(btn => btn.addEventListener("click", () => goStep(Math.max(1, wState.step - 1), true)));
  document.querySelectorAll("#paySeg button").forEach(btn => btn.addEventListener("click", () => setPayMethod(btn.dataset.method)));

  document.getElementById("iBukti").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    wState.bukti = file.name;
    document.getElementById("uploadLabel").textContent = "Terunggah: " + file.name;
    document.getElementById("uploadBox").classList.add("done");
  });

  document.getElementById("btnConfirm").addEventListener("click", () => {
    const nama = document.getElementById("iNama").value.trim();
    const telp = document.getElementById("iTelp").value.trim();
    if (!nama || !telp) { showToast("Isi nama dan nomor WhatsApp dulu ya"); return; }
    if (!wState.bukti) { showToast("Unggah bukti pembayaran DP dulu ya"); return; }
    const field = FIELDS.find(f => f.id === wState.fieldId);
    const booking = buatBooking({ fieldId: wState.fieldId, date: wState.date, weekday: wState.weekday, jam: wState.jam, nama, telp, bukti: wState.bukti });
    document.getElementById("kodeBooking").textContent = booking.kode;
    document.getElementById("successDetail").textContent = `${field.name}, ${wState.date} jam ${pad2(wState.jam)}:00. DP ${rupiah(booking.dp)} menunggu diverifikasi admin.`;
    const msg = `Halo Rana, saya ${nama} sudah booking ${field.name} tanggal ${wState.date} jam ${pad2(wState.jam)}:00. Kode booking saya ${booking.kode}, sudah transfer DP ${rupiah(booking.dp)}.`;
    document.getElementById("btnWa").href = "https://wa.me/" + NOMOR_WA_TOKO + "?text=" + encodeURIComponent(msg);
    goStep(4, true);
    showToast("Booking terkirim, kode " + booking.kode);
  });

  document.getElementById("btnReset").addEventListener("click", resetWizard);
});
