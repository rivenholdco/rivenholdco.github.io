function isToday(ts) { return new Date(ts).toDateString() === new Date().toDateString(); }

const salesToday = getSales().filter(s => isToday(s.createdAt));
const omzet = salesToday.reduce((s, t) => s + t.total, 0);
const porsi = salesToday.reduce((s, t) => s + t.items.reduce((a, it) => a + it.qty, 0), 0);

document.getElementById("stOmzet").textContent = rupiah(omzet);
document.getElementById("stTrx").textContent = salesToday.length;
document.getElementById("stRata").textContent = rupiah(salesToday.length ? omzet / salesToday.length : 0);
document.getElementById("stPorsi").textContent = porsi;

const byPay = { Tunai: 0, QRIS: 0 };
salesToday.forEach(t => { byPay[t.pay] = (byPay[t.pay] || 0) + t.total; });
const maxPay = Math.max(1, ...Object.values(byPay));
document.getElementById("caraBayar").innerHTML = Object.entries(byPay).map(([cara, total]) =>
  `<div class="bar-row"><span>${cara}</span><span class="bar-track"><span class="bar-fill" style="width:${total / maxPay * 100}%"></span></span><span class="amt">${rupiah(total)}</span></div>`
).join("");

const byMenu = {};
salesToday.forEach(t => t.items.forEach(it => { byMenu[it.name] = (byMenu[it.name] || 0) + it.qty; }));
const menuTeratas = Object.entries(byMenu).sort((a, b) => b[1] - a[1]).slice(0, 6);
const maxQty = menuTeratas.length ? menuTeratas[0][1] : 1;
document.getElementById("terlaris").innerHTML = menuTeratas.length ? menuTeratas.map(([name, qty]) =>
  `<div class="bar-row"><span>${name}</span><span class="bar-track"><span class="bar-fill" style="width:${qty / maxQty * 100}%"></span></span><span class="amt">${qty} porsi</span></div>`
).join("") : '<p style="color:var(--muted)">Belum ada transaksi hari ini.</p>';

const stok = getStok();
const BAHAN = [
  { key: "nila", label: "Ikan Nila", unit: "ekor", min: 10 },
  { key: "bawal", label: "Ikan Bawal", unit: "ekor", min: 10 },
  { key: "beras", label: "Beras", unit: "kg", min: 5 },
  { key: "minyak", label: "Minyak Goreng", unit: "liter", min: 5 },
];
document.getElementById("stokBody").innerHTML = BAHAN.map(b => {
  const sisa = stok[b.key];
  const low = sisa <= b.min;
  return `<tr><td>${b.label}</td><td>${b.unit}</td><td>${Number(sisa.toFixed(1)).toLocaleString("id-ID")}</td><td><span class="badge ${low ? "low" : "ok"}">${low ? "Hampir Habis" : "Aman"}</span></td></tr>`;
}).join("");

function salesInPeriod(periode) {
  const now = new Date();
  const start = new Date(now);
  if (periode === "hari") start.setHours(0, 0, 0, 0);
  else if (periode === "minggu") { start.setDate(start.getDate() - 6); start.setHours(0, 0, 0, 0); }
  else { start.setDate(1); start.setHours(0, 0, 0, 0); }
  return getSales().filter(s => s.createdAt >= start.getTime());
}

document.getElementById("btnExport").addEventListener("click", () => {
  const periode = document.getElementById("periodeExport").value;
  const rows = salesInPeriod(periode).sort((a, b) => a.createdAt - b.createdAt).map(s => ({
    Tanggal: new Date(s.createdAt).toLocaleDateString("id-ID"),
    Jam: jam(s.createdAt),
    Meja: s.meja ? s.meja : "Take Away",
    "Metode Bayar": s.pay,
    Menu: s.items.map(it => `${it.name}${it.size ? " (" + it.size + ")" : ""} x${it.qty}`).join(", "),
    Total: s.total,
  }));
  if (!rows.length) { showToast("Tidak ada transaksi di periode ini"); return; }
  const totalOmzet = rows.reduce((sum, r) => sum + r.Total, 0);
  rows.push({ Tanggal: "", Jam: "", Meja: "", "Metode Bayar": "", Menu: "TOTAL OMZET", Total: totalOmzet });
  const ws = XLSX.utils.json_to_sheet(rows);
  ws["!cols"] = [{ wch: 12 }, { wch: 8 }, { wch: 10 }, { wch: 13 }, { wch: 50 }, { wch: 14 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Laporan Omzet");
  const label = { hari: "Hari-Ini", minggu: "7-Hari", bulan: "Bulan-Ini" }[periode];
  XLSX.writeFile(wb, `Laporan-${RESTO_NAME}-${label}-${new Date().toISOString().slice(0, 10)}.xlsx`);
  showToast("Laporan Excel sedang diunduh");
});
