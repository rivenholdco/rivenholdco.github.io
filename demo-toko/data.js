// Loka - data contoh (fiktif). Harga dalam Rupiah.
const PRODUCTS = [
  { id: 1, name: "Beras Pandan 5kg", cat: "Sembako", unit: "karung", buy: 62000, sell: 69000, stock: 24, min: 6 },
  { id: 2, name: "Minyak Goreng 2L", cat: "Sembako", unit: "pouch", buy: 31000, sell: 36000, stock: 18, min: 5 },
  { id: 3, name: "Gula Pasir 1kg", cat: "Sembako", unit: "pack", buy: 13500, sell: 16000, stock: 30, min: 8 },
  { id: 4, name: "Telur Ayam 1kg", cat: "Sembako", unit: "kg", buy: 26000, sell: 30000, stock: 4, min: 5 },
  { id: 5, name: "Tepung Terigu 1kg", cat: "Sembako", unit: "pack", buy: 11000, sell: 13500, stock: 16, min: 6 },
  { id: 6, name: "Garam Dapur 500g", cat: "Sembako", unit: "pack", buy: 3000, sell: 4000, stock: 22, min: 5 },
  { id: 7, name: "Kecap Manis 220ml", cat: "Sembako", unit: "botol", buy: 9500, sell: 12000, stock: 14, min: 5 },
  { id: 8, name: "Mi Instan Goreng", cat: "Sembako", unit: "bks", buy: 2800, sell: 3500, stock: 60, min: 15 },
  { id: 9, name: "Kopi Sachet Renceng", cat: "Minuman", unit: "renceng", buy: 10500, sell: 13000, stock: 20, min: 5 },
  { id: 10, name: "Teh Celup Isi 25", cat: "Minuman", unit: "box", buy: 7500, sell: 9500, stock: 17, min: 5 },
  { id: 11, name: "Air Mineral 600ml", cat: "Minuman", unit: "botol", buy: 2500, sell: 4000, stock: 48, min: 12 },
  { id: 12, name: "Teh Botol Kemasan", cat: "Minuman", unit: "botol", buy: 4000, sell: 6000, stock: 36, min: 10 },
  { id: 13, name: "Susu UHT Cokelat 200ml", cat: "Minuman", unit: "kotak", buy: 4800, sell: 6500, stock: 3, min: 8 },
  { id: 14, name: "Sirup Rasa Leci 600ml", cat: "Minuman", unit: "botol", buy: 18000, sell: 23000, stock: 9, min: 4 },
  { id: 15, name: "Keripik Singkong Pedas", cat: "Snack", unit: "bks", buy: 6500, sell: 9000, stock: 25, min: 6 },
  { id: 16, name: "Biskuit Sandwich Cokelat", cat: "Snack", unit: "pack", buy: 7000, sell: 9500, stock: 21, min: 6 },
  { id: 17, name: "Permen Mint Kaleng", cat: "Snack", unit: "kaleng", buy: 9000, sell: 12000, stock: 11, min: 4 },
  { id: 18, name: "Wafer Cokelat Stik", cat: "Snack", unit: "pack", buy: 5500, sell: 7500, stock: 2, min: 6 },
  { id: 19, name: "Kacang Atom Pedas", cat: "Snack", unit: "bks", buy: 6000, sell: 8500, stock: 19, min: 5 },
  { id: 20, name: "Cokelat Batang Susu", cat: "Snack", unit: "pcs", buy: 6500, sell: 9000, stock: 14, min: 5 },
  { id: 21, name: "Sabun Mandi Batang", cat: "Kosmetik", unit: "pcs", buy: 4200, sell: 6000, stock: 28, min: 8 },
  { id: 22, name: "Sampo Sachet Renceng", cat: "Kosmetik", unit: "renceng", buy: 11000, sell: 14000, stock: 15, min: 5 },
  { id: 23, name: "Pasta Gigi 190g", cat: "Kosmetik", unit: "tube", buy: 10500, sell: 13500, stock: 13, min: 5 },
  { id: 24, name: "Bedak Tabur Mini", cat: "Kosmetik", unit: "pcs", buy: 13000, sell: 17000, stock: 1, min: 4 },
  { id: 25, name: "Lotion Pelembap 100ml", cat: "Kosmetik", unit: "botol", buy: 16000, sell: 21000, stock: 8, min: 4 },
  { id: 26, name: "Masker Wajah Lembar", cat: "Kosmetik", unit: "sachet", buy: 3500, sell: 5000, stock: 24, min: 6 },
  { id: 27, name: "Anting Imitasi Model Bunga", cat: "Aksesoris", unit: "psg", buy: 9000, sell: 15000, stock: 10, min: 3 },
  { id: 28, name: "Gelang Manik Rajut", cat: "Aksesoris", unit: "pcs", buy: 7000, sell: 12000, stock: 12, min: 3 },
  { id: 29, name: "Kalung Liontin Simpel", cat: "Aksesoris", unit: "pcs", buy: 11000, sell: 18000, stock: 6, min: 3 },
  { id: 30, name: "Jepit Rambut Set", cat: "Aksesoris", unit: "set", buy: 6000, sell: 10000, stock: 15, min: 4 },
  { id: 31, name: "Dompet Kain Lipat", cat: "Aksesoris", unit: "pcs", buy: 15000, sell: 23000, stock: 7, min: 3 },
  { id: 32, name: "Sapu Lidi Gagang Plastik", cat: "Rumah Tangga", unit: "pcs", buy: 14000, sell: 19000, stock: 9, min: 3 },
  { id: 33, name: "Deterjen Bubuk 800g", cat: "Rumah Tangga", unit: "pack", buy: 13500, sell: 17500, stock: 16, min: 5 },
  { id: 34, name: "Sabun Cuci Piring 750ml", cat: "Rumah Tangga", unit: "botol", buy: 10000, sell: 13500, stock: 12, min: 5 },
  { id: 35, name: "Kantong Plastik HD Isi 50", cat: "Rumah Tangga", unit: "pack", buy: 5500, sell: 8000, stock: 20, min: 6 },
  { id: 36, name: "Korek Api Gas Isi Ulang", cat: "Rumah Tangga", unit: "pcs", buy: 4000, sell: 6000, stock: 17, min: 5 },
  { id: 37, name: "Lilin Penerangan 6 Batang", cat: "Rumah Tangga", unit: "pack", buy: 7000, sell: 10000, stock: 10, min: 4 },
];

const CATEGORIES = ["Sembako", "Minuman", "Snack", "Kosmetik", "Aksesoris", "Rumah Tangga"];
const SUPPLIERS = ["CV Sumber Makmur", "Agen Grosir Jaya Abadi", "Distributor Kosmetik Cantika", "UD Aksesoris Kencana", "Toko Grosir Rumah Tangga Berkah"];

function rupiah(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
function todayStr(offsetDays) {
  const d = new Date(); d.setDate(d.getDate() - (offsetDays || 0));
  return d.toISOString().slice(0, 10);
}
function fmtTgl(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function seedIfEmpty() {
  if (!localStorage.getItem("loka_stock")) {
    const stock = {}; PRODUCTS.forEach(p => stock[p.id] = p.stock);
    localStorage.setItem("loka_stock", JSON.stringify(stock));
  }
  if (!localStorage.getItem("loka_mutasi")) {
    const mutasi = [
      { id: "m1", date: todayStr(5), type: "Masuk", product: "Beras Pandan 5kg", qty: 20, note: "Dari CV Sumber Makmur" },
      { id: "m2", date: todayStr(4), type: "Masuk", product: "Air Mineral 600ml", qty: 48, note: "Dari Agen Grosir Jaya Abadi" },
      { id: "m3", date: todayStr(2), type: "Masuk", product: "Sampo Sachet Renceng", qty: 20, note: "Dari Distributor Kosmetik Cantika" },
    ];
    localStorage.setItem("loka_mutasi", JSON.stringify(mutasi));
  }
  if (!localStorage.getItem("loka_sales")) {
    const sales = [];
    const picks = [1,2,3,8,9,11,15,16,21,22,27,33,13,18,24];
    for (let d = 6; d >= 0; d--) {
      const n = 2 + (d % 3);
      for (let t = 0; t < n; t++) {
        const items = [];
        const count = 1 + (t % 3);
        for (let i = 0; i < count; i++) {
          const pid = picks[(d * 3 + t + i) % picks.length];
          const p = PRODUCTS.find(x => x.id === pid);
          const qty = 1 + ((d + i) % 3);
          items.push({ id: p.id, name: p.name, qty, sell: p.sell, buy: p.buy });
        }
        const total = items.reduce((s, it) => s + it.qty * it.sell, 0);
        const profit = items.reduce((s, it) => s + it.qty * (it.sell - it.buy), 0);
        sales.push({ id: "s" + d + "-" + t, date: todayStr(d), items, total, profit, pay: t % 2 ? "QRIS" : "Tunai" });
      }
    }
    localStorage.setItem("loka_sales", JSON.stringify(sales));
  }
}

function getStock() { return JSON.parse(localStorage.getItem("loka_stock") || "{}"); }
function setStock(s) { localStorage.setItem("loka_stock", JSON.stringify(s)); }
function getMutasi() { return JSON.parse(localStorage.getItem("loka_mutasi") || "[]"); }
function setMutasi(m) { localStorage.setItem("loka_mutasi", JSON.stringify(m)); }
function getSales() { return JSON.parse(localStorage.getItem("loka_sales") || "[]"); }
function setSales(s) { localStorage.setItem("loka_sales", JSON.stringify(s)); }
function getRole() { return localStorage.getItem("loka_role") || ""; }
function setRole(r) { localStorage.setItem("loka_role", r); }
