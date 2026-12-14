// Rana - jadwal mingguan per lapangan (jadwal.html)
let jadwalFieldId = FIELDS[0].id;

function renderFieldTabs() {
  document.getElementById("fieldTabs").innerHTML = FIELDS.map(f =>
    `<button data-field="${f.id}" class="${f.id === jadwalFieldId ? "on" : ""}">${f.name}</button>`
  ).join("");
  document.querySelectorAll("#fieldTabs button").forEach(btn => btn.addEventListener("click", () => {
    jadwalFieldId = btn.dataset.field;
    renderFieldTabs();
    renderJadwalTable();
  }));
}

function cellLabel(st) {
  if (st.kind === "booked") return st.booking.nama.split(" ")[0];
  if (st.kind === "member") return "Member";
  if (st.kind === "blocked") return st.blocked.alasan;
  return "";
}

function renderJadwalTable() {
  const days = next7Days();
  let html = "<thead><tr><th>Jam</th>" + days.map(d => `<th>${d.label}</th>`).join("") + "</tr></thead><tbody>";
  semuaJam().forEach(jam => {
    html += `<tr><td class="jam">${pad2(jam)}:00</td>`;
    days.forEach(d => {
      const st = slotStatus(jadwalFieldId, d.date, d.weekday, jam);
      html += `<td class="cell ${st.kind}" title="${cellLabel(st)}">${cellLabel(st)}</td>`;
    });
    html += "</tr>";
  });
  html += "</tbody>";
  document.getElementById("jadwalTable").innerHTML = html;
}

window.addEventListener("DOMContentLoaded", () => {
  renderFieldTabs();
  renderJadwalTable();
});
