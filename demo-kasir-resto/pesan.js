const params = new URLSearchParams(location.search);
const meja = Number(params.get("meja")) || 1;
document.getElementById("mejaBadge").textContent = "Meja " + meja;

let cat = KATEGORI[0];
let cart = []; // {menuId, size, qty, note}
let activeMenu = null;

const catTabs = document.getElementById("catTabs");
KATEGORI.forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.className = c === cat ? "on" : "";
  b.addEventListener("click", () => { cat = c; renderMenuList(); catTabs.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
  catTabs.appendChild(b);
});

function renderMenuList() {
  const list = document.getElementById("menuList");
  list.innerHTML = "";
  MENU.filter(m => m.cat === cat).forEach(m => {
    const row = document.createElement("div");
    row.className = "menu-item";
    const priceLabel = m.hasSize ? rupiah(m.priceKecil) + " - " + rupiah(m.priceSedang) : rupiah(m.price);
    row.innerHTML = `<span><span class="nm">${m.name}</span><span class="pr">${priceLabel}</span></span><span class="plus">+</span>`;
    row.addEventListener("click", () => openItemModal(m));
    list.appendChild(row);
  });
}
renderMenuList();

const itemModal = document.getElementById("itemModal");
let imSize = "Sedang", imQty = 1;

function openItemModal(m) {
  activeMenu = m;
  imQty = 1; imSize = "Sedang";
  document.getElementById("imName").textContent = m.name;
  document.getElementById("imQty").textContent = imQty;
  document.getElementById("imNote").value = "";
  document.getElementById("imSizeField").style.display = m.hasSize ? "block" : "none";
  if (m.hasSize) { document.getElementById("imSedang").classList.add("on"); document.getElementById("imKecil").classList.remove("on"); }
  updateImPrice();
  itemModal.classList.add("on");
}
function updateImPrice() {
  const price = activeMenu.hasSize ? (imSize === "Sedang" ? activeMenu.priceSedang : activeMenu.priceKecil) : activeMenu.price;
  document.getElementById("imPrice").textContent = rupiah(price) + " / porsi";
}
document.getElementById("imSedang").addEventListener("click", () => { imSize = "Sedang"; document.getElementById("imSedang").classList.add("on"); document.getElementById("imKecil").classList.remove("on"); updateImPrice(); });
document.getElementById("imKecil").addEventListener("click", () => { imSize = "Kecil"; document.getElementById("imKecil").classList.add("on"); document.getElementById("imSedang").classList.remove("on"); updateImPrice(); });
document.getElementById("imMin").addEventListener("click", () => { if (imQty > 1) imQty--; document.getElementById("imQty").textContent = imQty; });
document.getElementById("imPlus").addEventListener("click", () => { imQty++; document.getElementById("imQty").textContent = imQty; });
document.getElementById("closeItem").addEventListener("click", () => itemModal.classList.remove("on"));

document.getElementById("imAdd").addEventListener("click", () => {
  const price = activeMenu.hasSize ? (imSize === "Sedang" ? activeMenu.priceSedang : activeMenu.priceKecil) : activeMenu.price;
  cart.push({ menuId: activeMenu.id, name: activeMenu.name, size: activeMenu.hasSize ? imSize : null, price, qty: imQty, note: document.getElementById("imNote").value.trim() });
  itemModal.classList.remove("on");
  showToast(activeMenu.name + " ditambahkan");
  renderCartBar();
});

function renderCartBar() {
  const bar = document.getElementById("cartBar");
  const count = cart.reduce((s, c) => s + c.qty, 0);
  if (!count) { bar.style.display = "none"; return; }
  bar.style.display = "flex";
  const total = cart.reduce((s, c) => s + c.qty * c.price, 0);
  document.getElementById("cartBarLabel").textContent = count + " item - " + rupiah(total);
}
document.getElementById("cartBar").addEventListener("click", () => {
  const box = document.getElementById("cmItems");
  box.innerHTML = cart.map((c, i) => `<div class="cart-row"><span class="nm">${c.name}${c.size ? " (" + c.size + ")" : ""}${c.note ? " - " + c.note : ""}</span><span class="sub">${rupiah(c.price * c.qty)}</span><span class="pr">x${c.qty}</span></div>`).join("");
  document.getElementById("cmTotal").textContent = rupiah(cart.reduce((s, c) => s + c.qty * c.price, 0));
  document.getElementById("cartModal").classList.add("on");
});
document.getElementById("closeCart").addEventListener("click", () => document.getElementById("cartModal").classList.remove("on"));

document.getElementById("btnKirim").addEventListener("click", () => {
  if (!cart.length) return;
  const orders = getOrders();
  orders.push({ id: "o" + Date.now(), meja, items: cart, status: "baru", paid: false, createdAt: Date.now(), fromKasir: false, takeAway: false });
  setOrders(orders);
  const mejaList = getMeja();
  const m = mejaList.find(x => x.no === meja);
  if (m && m.status === "kosong") m.status = "terisi";
  setMeja(mejaList);

  document.getElementById("cartModal").classList.remove("on");
  document.getElementById("menuView").style.display = "none";
  document.getElementById("cartBar").style.display = "none";
  document.getElementById("successView").style.display = "block";
  document.getElementById("successMeja").textContent = "Meja " + meja;
  cart = [];
});
document.getElementById("btnPesanLagi").addEventListener("click", () => {
  document.getElementById("menuView").style.display = "block";
  document.getElementById("successView").style.display = "none";
  renderCartBar();
});
