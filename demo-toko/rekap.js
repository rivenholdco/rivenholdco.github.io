if (requireRole("pemilik")) {
  let range = "harian";
  function render() {
    const sales = getSales();
    const days = range === "harian" ? 1 : 7;
    const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - days + 1); cutoff.setHours(0, 0, 0, 0);
    const filtered = sales.filter(s => new Date(s.date + "T00:00:00") >= cutoff);

    const omzet = filtered.reduce((s, t) => s + t.total, 0);
    const laba = filtered.reduce((s, t) => s + t.profit, 0);
    document.getElementById("stTransaksi").textContent = filtered.length;
    document.getElementById("stOmzet").textContent = rupiah(omzet);
    document.getElementById("stLaba").textContent = rupiah(laba);
    document.getElementById("stRata").textContent = rupiah(filtered.length ? omzet / filtered.length : 0);

    const byProduct = {};
    filtered.forEach(t => t.items.forEach(it => { byProduct[it.name] = (byProduct[it.name] || 0) + it.qty; }));
    const top = Object.entries(byProduct).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = top.length ? top[0][1] : 1;
    const barList = document.getElementById("barList");
    barList.innerHTML = top.length ? "" : '<p style="color:var(--muted)">Belum ada penjualan di periode ini.</p>';
    top.forEach(([name, qty]) => {
      const row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = `<span>${name}</span><div class="bar-track"><div class="bar-fill" style="width:${(qty / max * 100).toFixed(0)}%"></div></div><span class="amt">${qty} terjual</span>`;
      barList.appendChild(row);
    });
  }
  document.getElementById("segHarian").addEventListener("click", function () { range = "harian"; this.classList.add("on"); document.getElementById("segMingguan").classList.remove("on"); render(); });
  document.getElementById("segMingguan").addEventListener("click", function () { range = "mingguan"; this.classList.add("on"); document.getElementById("segHarian").classList.remove("on"); render(); });
  render();
}
