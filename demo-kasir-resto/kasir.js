let selectedMeja = null; // number, 0 = take away
let manualOrderId = null;
let cat = KATEGORI[0];

function renderMejaPick() {
  const box = document.getElementById("mejaPick");
  box.innerHTML = "";
  getMeja().forEach(m => {
    const b = document.createElement("button");
    b.className = "meja-pick " + m.status + (selectedMeja === m.no ? " on" : "");
    b.textContent = m.no;
    b.addEventListener("click", () => selectContext(m.no));
    box.appendChild(b);
  });
}
document.getElementById("btnTakeAway").addEventListener("click", () => selectContext(0));

function selectContext(no) {
  selectedMeja = no;
  manualOrderId = null;
  const open = getOrders().find(o => o.meja === no && !o.paid && o.fromKasir);
  if (open) manualOrderId = open.id;
  document.getElementById("billTitle").textContent = no === 0 ? "Tagihan Bawa Pulang" : "Tagihan Meja " + no;
  document.getElementById("kasirArea").style.display = "block"; document.getElementById("kasirArea").scrollIntoView({ behavior: "smooth", block: "start" });
  renderMejaPick();
  renderCatTabs();
  renderProdGrid();
  renderBill();
}
document.getElementById("btnTutupTagihan").addEventListener("click", () => {
  selectedMeja = null; manualOrderId = null;
  document.getElementById("kasirArea").style.display = "none";
  renderMejaPick();
});

function renderCatTabs() {
  const tabs = document.getElementById("catTabs");
  tabs.innerHTML = "";
  KATEGORI.forEach(c => {
    const b = document.createElement("button");
    b.textContent = c;
    b.className = c === cat ? "on" : "";
    b.addEventListener("click", () => { cat = c; renderCatTabs(); renderProdGrid(); });
    tabs.appendChild(b);
  });
}

function renderProdGrid() {
  const grid = document.getElementById("prodGrid");
  grid.innerHTML = "";
  MENU.filter(m => m.cat === cat).forEach(m => {
    const card = document.createElement("button");
    card.className = "prod-card";
    const priceLabel = m.hasSize ? rupiah(m.priceSedang) + " / " + rupiah(m.priceKecil) : rupiah(m.price);
    card.innerHTML = `<span class="cat">${m.cat}</span><b>${m.name}</b><span class="price">${priceLabel}</span>`;
    card.addEventListener("click", () => addManualItem(m));
    grid.appendChild(card);
  });
}

function addManualItem(m) {
  const size = m.hasSize ? "Sedang" : null;
  const price = m.hasSize ? m.priceSedang : m.price;
  const orders = getOrders();
  let order = orders.find(o => o.id === manualOrderId);
  if (!order) {
    order = { id: "m" + Date.now(), meja: selectedMeja, items: [], status: "siap", paid: false, createdAt: Date.now(), fromKasir: true, takeAway: selectedMeja === 0 };
    orders.push(order);
    manualOrderId = order.id;
  }
  const line = order.items.find(it => it.menuId === m.id && it.size === size);
  if (line) line.qty++; else order.items.push({ menuId: m.id, name: m.name, size, price, qty: 1, note: "" });
  setOrders(orders);
  showToast(m.name + " ditambahkan ke tagihan");
  renderBill();
}

// Kurangi/tambah/batalkan item di tagihan; item 0 dihapus, pesanan kosong ikut dihapus
function changeQty(orderId, item, delta) {
  const orders = getOrders();
  const o = orders.find(x => x.id === orderId);
  if (!o) return;
  const line = o.items.find(x => x.menuId === item.menuId && x.size === item.size && x.note === item.note);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) { o.items.splice(o.items.indexOf(line), 1); showToast(item.name + " dibatalkan"); }
  const kept = o.items.length ? orders : orders.filter(x => x.id !== orderId);
  if (!o.items.length && orderId === manualOrderId) manualOrderId = null;
  setOrders(kept);
  renderBill();
}

function billOrders() { return getOrders().filter(o => o.meja === selectedMeja && !o.paid); }

function calcTotals() {
  const subtotal = billOrders().reduce((s, o) => s + o.items.reduce((a, it) => a + it.qty * it.price, 0), 0);
  const dType = document.getElementById("discType").value;
  const dVal = Number(document.getElementById("discVal").value) || 0;
  let disc = dType === "pct" ? Math.round(subtotal * Math.min(dVal, 100) / 100) : Math.min(dVal, subtotal);
  if (disc < 0) disc = 0;
  return { subtotal, disc, total: subtotal - disc };
}

function renderBill() {
  const box = document.getElementById("billItems");
  const orders = billOrders();
  box.innerHTML = "";
  if (!orders.length) box.innerHTML = '<p class="cart-empty">Belum ada pesanan. Tambah item di kiri atau tunggu pesanan dari QR meja.</p>';
  orders.forEach(o => {
    o.items.forEach(it => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `<span class="nm">${it.name}${it.size ? " (" + it.size + ")" : ""}</span><span class="sub">${rupiah(it.qty * it.price)}</span>
        <span class="pr">x${it.qty} ${o.fromKasir ? "" : "&middot; " + (o.status === "baru" ? "Baru" : o.status === "dimasak" ? "Dimasak" : "Siap")}</span>
        <span class="qty"><button class="qbtn" aria-label="Kurangi">&minus;</button><b>${it.qty}</b><button class="qbtn" aria-label="Tambah">+</button><button class="link-batal">Batalkan</button></span>`;
      const [minus, plus, batal] = row.querySelectorAll("button");
      minus.addEventListener("click", () => changeQty(o.id, it, -1));
      plus.addEventListener("click", () => changeQty(o.id, it, 1));
      batal.addEventListener("click", () => changeQty(o.id, it, -it.qty));
      box.appendChild(row);
    });
  });
  const t = calcTotals();
  document.getElementById("subTotal").textContent = rupiah(t.subtotal);
  document.getElementById("discShow").textContent = "-" + rupiah(t.disc);
  document.getElementById("grandTotal").textContent = rupiah(t.total);
  const n = Math.max(1, Number(document.getElementById("splitN").value) || 1);
  document.getElementById("splitShow").textContent = n > 1 ? "(" + rupiah(t.total / n) + " / orang)" : "";
  document.getElementById("btnBayar").disabled = orders.length === 0;
}
document.getElementById("discType").addEventListener("change", renderBill);
document.getElementById("discVal").addEventListener("input", renderBill);
document.getElementById("splitN").addEventListener("input", renderBill);

// Payment
const payModal = document.getElementById("payModal");
const notaModal = document.getElementById("notaModal");
let payMethod = "Tunai";

document.getElementById("btnBayar").addEventListener("click", () => {
  document.getElementById("payTotal").textContent = rupiah(calcTotals().total);
  document.getElementById("uangDiterima").value = "";
  document.getElementById("changeBox").style.display = "none";
  document.getElementById("btnKonfirmasiBayar").disabled = true;
  setPayTab("Tunai");
  payModal.classList.add("on");
});
document.getElementById("closePay").addEventListener("click", () => payModal.classList.remove("on"));

function setPayTab(m) {
  payMethod = m;
  document.getElementById("tabTunai").classList.toggle("on", m === "Tunai");
  document.getElementById("tabQris").classList.toggle("on", m === "QRIS");
  document.getElementById("paneTunai").style.display = m === "Tunai" ? "block" : "none";
  document.getElementById("paneQris").style.display = m === "QRIS" ? "block" : "none";
  document.getElementById("btnKonfirmasiBayar").disabled = m === "Tunai";
  document.getElementById("btnKonfirmasiBayar").textContent = m === "QRIS" ? "Simulasikan Bayar Berhasil" : "Konfirmasi Bayar";
}
document.getElementById("tabTunai").addEventListener("click", () => setPayTab("Tunai"));
document.getElementById("tabQris").addEventListener("click", () => setPayTab("QRIS"));

document.getElementById("uangDiterima").addEventListener("input", () => {
  const total = calcTotals().total;
  const terima = Number(document.getElementById("uangDiterima").value) || 0;
  const box = document.getElementById("changeBox");
  if (!terima) { box.style.display = "none"; document.getElementById("btnKonfirmasiBayar").disabled = true; return; }
  box.style.display = "block";
  if (terima < total) {
    box.className = "change-box bad"; box.textContent = "Kurang " + rupiah(total - terima);
    document.getElementById("btnKonfirmasiBayar").disabled = true;
  } else {
    box.className = "change-box"; box.textContent = "Kembalian: " + rupiah(terima - total);
    document.getElementById("btnKonfirmasiBayar").disabled = false;
  }
});

document.getElementById("btnKonfirmasiBayar").addEventListener("click", () => {
  const t = calcTotals();
  const terima = payMethod === "Tunai" ? Number(document.getElementById("uangDiterima").value) || 0 : t.total;
  const orders = getOrders();
  const paidOrders = orders.filter(o => o.meja === selectedMeja && !o.paid);
  const allItems = paidOrders.flatMap(o => o.items);

  const stok = getStok();
  allItems.forEach(it => {
    const menu = menuById(it.menuId);
    if (menu.bahan === "nila") stok.nila = Math.max(0, stok.nila - it.qty);
    if (menu.bahan === "bawal") stok.bawal = Math.max(0, stok.bawal - it.qty);
    if (menu.bahan === "beras") stok.beras = Math.max(0, stok.beras - it.qty * 0.1);
    if (menu.cat === "Ikan Nila" || menu.cat === "Ikan Bawal") stok.minyak = Math.max(0, stok.minyak - it.qty * 0.05);
  });
  setStok(stok);

  paidOrders.forEach(o => { o.paid = true; });
  setOrders(orders);
  refreshMejaFromOrders();

  const sales = getSales();
  const saleId = "t" + Date.now();
  sales.push({ id: saleId, meja: selectedMeja, total: t.total, pay: payMethod, createdAt: Date.now(), items: allItems.map(it => ({ name: it.name, size: it.size, qty: it.qty, price: it.price })) });
  setSales(sales);

  payModal.classList.remove("on");
  showNota({ items: allItems, total: t.total, disc: t.disc, pay: payMethod, terima, kembalian: payMethod === "Tunai" ? terima - t.total : 0, saleId });
});

function showNota(sale) {
  const rows = sale.items.map(it => `<div class="nrow"><span>${it.name}${it.size ? " (" + it.size + ")" : ""} x${it.qty}</span><span>${rupiah(it.qty * it.price)}</span></div>`).join("");
  document.getElementById("notaBody").innerHTML = rows +
    (sale.disc ? `<div class="nrow"><span>Diskon</span><span>-${rupiah(sale.disc)}</span></div>` : "") +
    `<div class="nrow"><span>Metode</span><span>${sale.pay}</span></div>` +
    (sale.pay === "Tunai" ? `<div class="nrow"><span>Uang diterima</span><span>${rupiah(sale.terima)}</span></div><div class="nrow"><span>Kembalian</span><span>${rupiah(sale.kembalian)}</span></div>` : "") +
    `<div class="nrow tot"><span>Total</span><span>${rupiah(sale.total)}</span></div>`;

  document.getElementById("strukPrint").innerHTML =
    `<div style="text-align:center;font-weight:bold">RESTO IKAN</div><div style="text-align:center">${selectedMeja === 0 ? "Bawa Pulang" : "Meja " + selectedMeja}</div>
     <div>${new Date().toLocaleString("id-ID")}</div><hr>` +
    sale.items.map(it => `<div>${it.name}${it.size ? " (" + it.size + ")" : ""}<br>${it.qty} x ${rupiah(it.price)} = ${rupiah(it.qty * it.price)}</div>`).join("") +
    `<hr>` + (sale.disc ? `<div>Diskon: -${rupiah(sale.disc)}</div>` : "") +
    `<div><b>Total: ${rupiah(sale.total)}</b></div><div>Bayar: ${sale.pay}</div>` +
    (sale.pay === "Tunai" ? `<div>Kembalian: ${rupiah(sale.kembalian)}</div>` : "") +
    `<div style="text-align:center;margin-top:8px">Terima kasih</div>`;

  notaModal.classList.add("on");
}
document.getElementById("closeNota").addEventListener("click", () => finishTransaction());
document.getElementById("btnSelesai").addEventListener("click", () => finishTransaction());
document.getElementById("btnCetak").addEventListener("click", () => window.print());

function finishTransaction() {
  notaModal.classList.remove("on");
  selectedMeja = null; manualOrderId = null;
  document.getElementById("kasirArea").style.display = "none";
  renderMejaPick();
}

renderMejaPick();
const qMeja = Number(new URLSearchParams(location.search).get("meja"));
if (qMeja) selectContext(qMeja);
setInterval(() => { if (selectedMeja !== null) renderBill(); renderMejaPick(); }, 4000);
