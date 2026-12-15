// Mara - data contoh (fiktif). Harga dalam Rupiah. Ganti RESTO_NAME saat nama asli sudah ada.
const RESTO_NAME = "Mara";
const MEJA_COUNT = 25;

const OLAHAN = [
  "Goreng", "Bakar", "Bakar Cobek", "Goreng Cobek", "Bakar Pecak", "Goreng Pecak",
  "Saos Padang", "Saos Tiram", "Asam Manis", "Rica-Rica", "Cabe Ijo", "Pesmol", "Sop Kuah Kuning",
];
const HARGA_NILA = [48000, 52000, 58000, 55000, 60000, 57000, 62000, 60000, 58000, 59000, 57000, 61000, 54000];
const HARGA_BAWAL = [53000, 57000, 63000, 60000, 65000, 62000, 67000, 65000, 63000, 64000, 62000, 66000, 59000];

let _id = 0;
const MENU = [];
OLAHAN.forEach((nama, i) => {
  MENU.push({ id: ++_id, cat: "Ikan Nila", name: "Ikan Nila " + nama, hasSize: true, priceSedang: HARGA_NILA[i], priceKecil: HARGA_NILA[i] - 10000, bahan: "nila" });
});
OLAHAN.forEach((nama, i) => {
  MENU.push({ id: ++_id, cat: "Ikan Bawal", name: "Ikan Bawal " + nama, hasSize: true, priceSedang: HARGA_BAWAL[i], priceKecil: HARGA_BAWAL[i] - 10000, bahan: "bawal" });
});
[["Nasi Putih", 6000, "beras"], ["Es Teh Manis", 8000, null], ["Es Jeruk", 10000, null], ["Air Mineral", 5000, null]].forEach(([nama, harga, bahan]) => {
  MENU.push({ id: ++_id, cat: "Nasi & Minuman", name: nama, hasSize: false, price: harga, bahan });
});

const KATEGORI = ["Ikan Nila", "Ikan Bawal", "Nasi & Minuman"];

function rupiah(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
function menuById(id) { return MENU.find(m => m.id === id); }
function itemPrice(it) { return it.size === "Kecil" ? menuById(it.menuId).priceKecil : it.size === "Sedang" ? menuById(it.menuId).priceSedang : menuById(it.menuId).price; }
function jam(ts) { return new Date(ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }); }

function getMeja() { return JSON.parse(localStorage.getItem("resto_meja") || "[]"); }
function setMeja(m) { localStorage.setItem("resto_meja", JSON.stringify(m)); }
function getOrders() { return JSON.parse(localStorage.getItem("resto_orders") || "[]"); }
function setOrders(o) { localStorage.setItem("resto_orders", JSON.stringify(o)); }
function getStok() { return JSON.parse(localStorage.getItem("resto_stok") || "{}"); }
function setStok(s) { localStorage.setItem("resto_stok", JSON.stringify(s)); }
function getSales() { return JSON.parse(localStorage.getItem("resto_sales") || "[]"); }
function setSales(s) { localStorage.setItem("resto_sales", JSON.stringify(s)); }

// Status meja disimpan eksplisit (kosong/terisi/bayar) supaya kasir bisa menandai "minta bayar" manual.
function refreshMejaFromOrders() {
  const meja = getMeja();
  meja.forEach(m => {
    const hasOpen = getOrders().some(o => o.meja === m.no && !o.paid);
    if (!hasOpen) m.status = "kosong";
    else if (m.status !== "bayar") m.status = "terisi";
  });
  setMeja(meja);
}

function seedIfEmpty() {
  if (!localStorage.getItem("resto_meja")) {
    const meja = [];
    for (let n = 1; n <= MEJA_COUNT; n++) meja.push({ no: n, status: "kosong" });
    setMeja(meja);
  }
  if (!localStorage.getItem("resto_stok")) {
    setStok({ nila: 40, bawal: 35, beras: 20, minyak: 15 });
  }
  if (!localStorage.getItem("resto_orders")) {
    const now = Date.now();
    const seed = [
      { id: "o1", meja: 3, items: [{ menuId: 2, name: "Ikan Nila Bakar", size: "Sedang", price: 52000, qty: 1, note: "" }, { menuId: 27, name: "Nasi Putih", size: null, price: 6000, qty: 2, note: "" }, { menuId: 28, name: "Es Teh Manis", size: null, price: 8000, qty: 2, note: "" }], status: "siap", paid: false, createdAt: now - 18 * 60000, fromKasir: false, takeAway: false },
      { id: "o2", meja: 8, items: [{ menuId: 20, name: "Ikan Bawal Saos Padang", size: "Sedang", price: 67000, qty: 2, note: "Pedas sedang" }, { menuId: 27, name: "Nasi Putih", size: null, price: 6000, qty: 2, note: "" }], status: "dimasak", paid: false, createdAt: now - 6 * 60000, fromKasir: false, takeAway: false },
      { id: "o3", meja: 14, items: [{ menuId: 5, name: "Ikan Nila Bakar Pecak", size: "Kecil", price: 50000, qty: 1, note: "" }, { menuId: 29, name: "Es Jeruk", size: null, price: 10000, qty: 1, note: "" }], status: "baru", paid: false, createdAt: now - 90000, fromKasir: false, takeAway: false },
      { id: "o4", meja: 20, items: [{ menuId: 1, name: "Ikan Nila Goreng", size: "Sedang", price: 48000, qty: 1, note: "" }, { menuId: 27, name: "Nasi Putih", size: null, price: 6000, qty: 1, note: "" }, { menuId: 30, name: "Air Mineral", size: null, price: 5000, qty: 1, note: "" }], status: "siap", paid: false, createdAt: now - 25 * 60000, fromKasir: false, takeAway: false },
    ];
    setOrders(seed);
    const meja = getMeja();
    [3, 8, 14, 20].forEach(n => { const m = meja.find(x => x.no === n); if (m) m.status = "terisi"; });
    const bayarMeja = meja.find(x => x.no === 20); if (bayarMeja) bayarMeja.status = "bayar";
    setMeja(meja);
  }
  if (!localStorage.getItem("resto_sales")) {
    const now = Date.now();
    const sales = [
      { id: "t1", meja: 5, total: 171000, pay: "Tunai", createdAt: now - 3 * 3600000, items: [{ name: "Ikan Nila Goreng", size: "Sedang", qty: 2, price: 48000 }, { name: "Nasi Putih", size: null, qty: 2, price: 6000 }, { name: "Es Teh Manis", size: null, qty: 2, price: 8000 }] },
      { id: "t2", meja: 11, total: 143000, pay: "QRIS", createdAt: now - 2 * 3600000, items: [{ name: "Ikan Bawal Asam Manis", size: "Sedang", qty: 1, price: 63000 }, { name: "Nasi Putih", size: null, qty: 2, price: 6000 }, { name: "Es Jeruk", size: null, qty: 2, price: 10000 }, { name: "Air Mineral", size: null, qty: 1, price: 5000 }] },
      { id: "t3", meja: 0, total: 112000, pay: "Tunai", createdAt: now - 70 * 60000, items: [{ name: "Ikan Nila Bakar Cobek", size: "Sedang", qty: 1, price: 58000 }, { name: "Ikan Nila Goreng", size: "Kecil", qty: 1, price: 38000 }, { name: "Nasi Putih", size: null, qty: 1, price: 6000 }, { name: "Air Mineral", size: null, qty: 2, price: 5000 }] },
      { id: "t4", meja: 17, total: 198000, pay: "QRIS", createdAt: now - 45 * 60000, items: [{ name: "Ikan Bawal Saos Tiram", size: "Sedang", qty: 2, price: 65000 }, { name: "Nasi Putih", size: null, qty: 3, price: 6000 }, { name: "Es Teh Manis", size: null, qty: 2, price: 8000 }] },
    ];
    setSales(sales);
  }
}
