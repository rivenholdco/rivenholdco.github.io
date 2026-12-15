function renderMejaGrid() {
  const grid = document.getElementById("mejaGrid");
  const meja = getMeja();
  const orders = getOrders();
  grid.innerHTML = "";
  meja.forEach(m => {
    const card = document.createElement("button");
    card.className = "meja-card " + m.status;
    const n = orders.filter(o => o.meja === m.no && !o.paid).reduce((s, o) => s + o.items.reduce((a, it) => a + it.qty, 0), 0);
    card.innerHTML = `<span class="no">${m.no}</span><span class="st">${m.status === "kosong" ? "Kosong" : m.status === "bayar" ? "Minta Bayar" : n + " item"}</span>`;
    card.addEventListener("click", () => openMejaDetail(m.no));
    grid.appendChild(card);
  });
}

function openMejaDetail(no) {
  const orders = getOrders().filter(o => o.meja === no && !o.paid);
  document.getElementById("mdTitle").textContent = "Meja " + no;
  const body = document.getElementById("mdBody");
  if (!orders.length) {
    body.innerHTML = '<p style="color:var(--muted)">Meja ini masih kosong, belum ada pesanan.</p>';
  } else {
    body.innerHTML = orders.map(o => `<div class="tix">
      <div class="tix-head"><span>${jam(o.createdAt)}</span><span class="badge ${o.status === "siap" ? "ok" : "low"}">${o.status === "baru" ? "Baru" : o.status === "dimasak" ? "Dimasak" : "Siap"}</span></div>
      ${o.items.map(it => `<div class="nrow"><span>${it.name}${it.size ? " (" + it.size + ")" : ""} x${it.qty}</span><span>${rupiah(it.price * it.qty)}</span></div>`).join("")}
    </div>`).join("");
  }
  document.getElementById("mdKeKasir").href = "kasir.html?meja=" + no;
  document.getElementById("mejaModal").classList.add("on");
}
document.getElementById("closeMeja").addEventListener("click", () => document.getElementById("mejaModal").classList.remove("on"));

renderMejaGrid();
setInterval(renderMejaGrid, 4000);
window.addEventListener("storage", renderMejaGrid);
