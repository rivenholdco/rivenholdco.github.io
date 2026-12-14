let stock = getStock();
let cart = []; // {id, qty}

const grid = document.getElementById("prodGrid");
const filterCat = document.getElementById("filterCat");
CATEGORIES.forEach(c => { const o = document.createElement("option"); o.value = c; o.textContent = c; filterCat.appendChild(o); });

function renderGrid() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const cat = filterCat.value;
  grid.innerHTML = "";
  PRODUCTS.filter(p => (!cat || p.cat === cat) && (!q || p.name.toLowerCase().includes(q))).forEach(p => {
    const s = stock[p.id];
    const card = document.createElement("button");
    card.className = "prod-card" + (s <= 0 ? " out" : "");
    card.disabled = s <= 0;
    card.innerHTML = `<span class="cat">${p.cat}</span><b>${p.name}</b><span class="price">${rupiah(p.sell)}</span>` +
      (s <= p.min ? `<span class="low">${s <= 0 ? "Habis" : "Stok " + s}</span>` : `<span style="display:block;margin-top:8px;font-size:12.5px;color:var(--muted)">Stok ${s}</span>`);
    card.addEventListener("click", () => addToCart(p.id));
    grid.appendChild(card);
  });
}
document.getElementById("search").addEventListener("input", renderGrid);
filterCat.addEventListener("change", renderGrid);

function addToCart(id) {
  if (stock[id] <= 0) { showToast("Stok habis"); return; }
  const line = cart.find(c => c.id === id);
  const inCart = line ? line.qty : 0;
  if (inCart + 1 > stock[id]) { showToast("Stok tidak cukup"); return; }
  if (line) line.qty++; else cart.push({ id, qty: 1 });
  renderCart();
  showToast(PRODUCTS.find(p => p.id === id).name + " ditambahkan");
}
function changeQty(id, delta) {
  const line = cart.find(c => c.id === id);
  if (!line) return;
  const next = line.qty + delta;
  if (next <= 0) { cart = cart.filter(c => c.id !== id); }
  else if (next > stock[id]) { showToast("Stok tidak cukup"); return; }
  else line.qty = next;
  renderCart();
}

function calcTotals() {
  const subtotal = cart.reduce((s, c) => s + c.qty * PRODUCTS.find(p => p.id === c.id).sell, 0);
  const dType = document.getElementById("discType").value;
  const dVal = Number(document.getElementById("discVal").value) || 0;
  let disc = dType === "pct" ? Math.round(subtotal * Math.min(dVal, 100) / 100) : Math.min(dVal, subtotal);
  if (disc < 0) disc = 0;
  return { subtotal, disc, total: subtotal - disc };
}

function renderCart() {
  const box = document.getElementById("cartItems");
  box.innerHTML = cart.length ? "" : '<p class="cart-empty">Keranjang masih kosong. Tap barang di kiri.</p>';
  cart.forEach(c => {
    const p = PRODUCTS.find(x => x.id === c.id);
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `<span class="nm">${p.name}</span><span class="sub">${rupiah(c.qty * p.sell)}</span>
      <span class="pr">${rupiah(p.sell)}</span>
      <span class="qty"><button class="qbtn" data-a="-1">-</button><span>${c.qty}</span><button class="qbtn" data-a="1">1+</button></span>`;
    row.querySelectorAll(".qbtn").forEach(b => b.addEventListener("click", () => changeQty(c.id, Number(b.dataset.a))));
    box.appendChild(row);
  });
  const t = calcTotals();
  document.getElementById("subTotal").textContent = rupiah(t.subtotal);
  document.getElementById("discShow").textContent = "-" + rupiah(t.disc);
  document.getElementById("grandTotal").textContent = rupiah(t.total);
  document.getElementById("btnBayar").disabled = cart.length === 0;
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("floatCartLabel").textContent = count ? count + " barang - " + rupiah(t.total) : "Keranjang kosong";
  renderGrid();
}
document.getElementById("discType").addEventListener("change", renderCart);
document.getElementById("discVal").addEventListener("input", renderCart);

// Mobile cart drawer
const cartPanel = document.getElementById("cartPanel");
const backdrop = document.getElementById("cartBackdrop");
function openCartSheet() { cartPanel.classList.add("open"); backdrop.classList.add("on"); }
function closeCartSheet() { cartPanel.classList.remove("open"); backdrop.classList.remove("on"); }
document.getElementById("floatCart").addEventListener("click", openCartSheet);
backdrop.addEventListener("click", closeCartSheet);

// Payment modal
const payModal = document.getElementById("payModal");
const notaModal = document.getElementById("notaModal");
let payMethod = "Tunai";
let lastSale = null;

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
  const items = cart.map(c => { const p = PRODUCTS.find(x => x.id === c.id); return { id: p.id, name: p.name, qty: c.qty, sell: p.sell, buy: p.buy }; });

  items.forEach(it => { stock[it.id] -= it.qty; });
  setStock(stock);

  const mutasi = getMutasi();
  const saleId = "s" + Date.now();
  items.forEach(it => mutasi.unshift({ id: saleId + "-" + it.id, date: todayStr(0), type: "Keluar", product: it.name, qty: it.qty, note: "Transaksi " + saleId.slice(-6) }));
  setMutasi(mutasi);

  const profit = items.reduce((s, it) => s + it.qty * (it.sell - it.buy), 0) - t.disc;
  const sales = getSales();
  sales.push({ id: saleId, date: todayStr(0), items, total: t.total, profit, pay: payMethod, disc: t.disc });
  setSales(sales);

  lastSale = { items, total: t.total, disc: t.disc, pay: payMethod, terima, kembalian: payMethod === "Tunai" ? terima - t.total : 0 };
  payModal.classList.remove("on");
  showNota(lastSale);

  cart = []; renderCart(); closeCartSheet();
});

function showNota(sale) {
  const rows = sale.items.map(it => `<div class="nrow"><span>${it.name} x${it.qty}</span><span>${rupiah(it.qty * it.sell)}</span></div>`).join("");
  document.getElementById("notaBody").innerHTML = rows +
    (sale.disc ? `<div class="nrow"><span>Diskon</span><span>-${rupiah(sale.disc)}</span></div>` : "") +
    `<div class="nrow"><span>Metode</span><span>${sale.pay}</span></div>` +
    (sale.pay === "Tunai" ? `<div class="nrow"><span>Uang diterima</span><span>${rupiah(sale.terima)}</span></div><div class="nrow"><span>Kembalian</span><span>${rupiah(sale.kembalian)}</span></div>` : "") +
    `<div class="nrow tot"><span>Total</span><span>${rupiah(sale.total)}</span></div>`;
  notaModal.classList.add("on");
}
document.getElementById("closeNota").addEventListener("click", () => notaModal.classList.remove("on"));
document.getElementById("btnSelesai").addEventListener("click", () => notaModal.classList.remove("on"));
document.getElementById("btnCetak").addEventListener("click", () => window.print());
document.getElementById("btnKirimWa").addEventListener("click", () => {
  if (!lastSale) return;
  const lines = ["*Nota Loka*", ...lastSale.items.map(it => `${it.name} x${it.qty} = ${rupiah(it.qty * it.sell)}`)];
  if (lastSale.disc) lines.push(`Diskon: -${rupiah(lastSale.disc)}`);
  lines.push(`Total: ${rupiah(lastSale.total)}`, `Metode: ${lastSale.pay}`);
  window.open("https://wa.me/6281200000000?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  showToast("Contoh nota dibuka di WhatsApp");
});

renderCart();
