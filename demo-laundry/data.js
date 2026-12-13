// Data contoh untuk DEMO "Kenanga Laundry". Semua nama usaha, pelanggan dan harga fiktif.

const KILOAN = {
  reguler: { label: "Reguler", hargaPerKg: 6000, estimasiJam: 48 },
  express: { label: "Express", hargaPerKg: 12000, estimasiJam: 12 },
};

const SATUAN_ITEMS = [
  { id: "selimut", nama: "Selimut", icon: "SL", hargaReguler: 15000, hargaExpress: 25000, jamReguler: 48, jamExpress: 12 },
  { id: "bedcover", nama: "Bed Cover", icon: "BC", hargaReguler: 25000, hargaExpress: 40000, jamReguler: 48, jamExpress: 12 },
  { id: "jaket", nama: "Jaket", icon: "JK", hargaReguler: 12000, hargaExpress: 20000, jamReguler: 24, jamExpress: 8 },
  { id: "boneka", nama: "Boneka", icon: "BN", hargaReguler: 20000, hargaExpress: 32000, jamReguler: 48, jamExpress: 12 },
  { id: "sepatu", nama: "Sepatu", icon: "SP", hargaReguler: 20000, hargaExpress: 32000, jamReguler: 24, jamExpress: 8 },
];

const STATUS_URUT = ["diterima", "dicuci", "disetrika", "siap"];
const STATUS_LABEL = { diterima: "Diterima", dicuci: "Dicuci", disetrika: "Disetrika", siap: "Siap Diambil" };
const STATUS_ICON = { diterima: "1", dicuci: "2", disetrika: "3", siap: "4" };

const NOMOR_WA_LAUNDRY = "6281200000000";

function rupiah(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}

function satuanById(id) {
  return SATUAN_ITEMS.find((s) => s.id === id);
}

function tanggalBagian(iso) {
  return iso.slice(0, 10);
}

function todayStr() {
  return tanggalBagian(new Date().toISOString());
}

function addJam(d, jam) {
  const r = new Date(d.getTime());
  r.setHours(r.getHours() + jam);
  return r;
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function fmtTanggalJam(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, "0");
  return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear() + ", " + p(d.getHours()) + ":" + p(d.getMinutes());
}

function nextStatus(status) {
  const i = STATUS_URUT.indexOf(status);
  return i >= 0 && i < STATUS_URUT.length - 1 ? STATUS_URUT[i + 1] : null;
}

// Nota contoh yang sudah "ada" supaya panel admin & halaman cek status tidak kosong.
// Jam dibuat dihitung mundur dari sekarang, jadi selalu bertarikh "hari ini" kapan pun dibuka.
function seedCucian() {
  const now = new Date();
  const jamLalu = (j) => new Date(now.getTime() - j * 3600000);
  const seeds = [
    { kode: "LDY-SEED1", nama: "Ratna Sari", telp: "0812-1111-2222", jenis: "kiloan", layanan: "reguler", labelItem: "Kiloan Reguler - 4 kg", total: 4 * KILOAN.reguler.hargaPerKg, jamLalu: 1, estimasiJam: KILOAN.reguler.estimasiJam, status: "diterima" },
    { kode: "LDY-SEED2", nama: "Budi Hartono", telp: "0813-2222-3333", jenis: "satuan", layanan: "express", labelItem: "Satuan - Jaket x2 (Express)", total: 2 * satuanLookupHarga("jaket", "express"), jamLalu: 3, estimasiJam: satuanLookupJam("jaket", "express"), status: "dicuci" },
    { kode: "LDY-SEED3", nama: "Kos Melati Putri", telp: "0814-3333-4444", jenis: "kiloan", layanan: "reguler", labelItem: "Kiloan Reguler - 6 kg", total: 6 * KILOAN.reguler.hargaPerKg, jamLalu: 20, estimasiJam: KILOAN.reguler.estimasiJam, status: "disetrika" },
    { kode: "LDY-SEED4", nama: "Dewi Anggraini", telp: "0815-4444-5555", jenis: "kiloan", layanan: "express", labelItem: "Kiloan Express - 3 kg", total: 3 * KILOAN.express.hargaPerKg, jamLalu: 14, estimasiJam: KILOAN.express.estimasiJam, status: "siap" },
    { kode: "LDY-SEED5", nama: "Rizky Maulana", telp: "0816-5555-6666", jenis: "satuan", layanan: "reguler", labelItem: "Satuan - Bed Cover x1 (Reguler)", total: 1 * satuanLookupHarga("bedcover", "reguler"), jamLalu: 50, estimasiJam: satuanLookupJam("bedcover", "reguler"), status: "siap" },
    { kode: "LDY-SEED6", nama: "Siti Aminah", telp: "0817-6666-7777", jenis: "kiloan", layanan: "reguler", labelItem: "Kiloan Reguler - 2.5 kg", total: 2.5 * KILOAN.reguler.hargaPerKg, jamLalu: 0.5, estimasiJam: KILOAN.reguler.estimasiJam, status: "diterima" },
  ];
  return seeds.map((s) => {
    const dibuat = jamLalu(s.jamLalu);
    return {
      kode: s.kode,
      nama: s.nama,
      telp: s.telp,
      jenis: s.jenis,
      layanan: s.layanan,
      labelItem: s.labelItem,
      total: s.total,
      dibuat: dibuat.toISOString(),
      estimasiSelesai: addJam(dibuat, s.estimasiJam).toISOString(),
      status: s.status,
    };
  });
}

function satuanLookupHarga(id, layanan) {
  const it = satuanById(id);
  return layanan === "express" ? it.hargaExpress : it.hargaReguler;
}
function satuanLookupJam(id, layanan) {
  const it = satuanById(id);
  return layanan === "express" ? it.jamExpress : it.jamReguler;
}

function loadOverrides() {
  try {
    return JSON.parse(localStorage.getItem("kenangaLaundryStatus") || "{}");
  } catch (e) {
    return {};
  }
}
function saveOverride(kode, status) {
  const o = loadOverrides();
  o[kode] = status;
  localStorage.setItem("kenangaLaundryStatus", JSON.stringify(o));
}

function loadBaru() {
  try {
    return JSON.parse(localStorage.getItem("kenangaLaundryBaru") || "[]");
  } catch (e) {
    return [];
  }
}
function saveBaru(list) {
  localStorage.setItem("kenangaLaundryBaru", JSON.stringify(list));
}

function tambahCucian(rec) {
  const list = loadBaru();
  list.unshift(rec);
  saveBaru(list);
}

function loadCucian() {
  const overrides = loadOverrides();
  const seed = seedCucian().map((c) => Object.assign({}, c, { status: overrides[c.kode] || c.status }));
  return loadBaru().concat(seed);
}

function setStatusCucian(kode, status) {
  const baru = loadBaru();
  const idx = baru.findIndex((c) => c.kode === kode);
  if (idx >= 0) {
    baru[idx].status = status;
    saveBaru(baru);
    return;
  }
  saveOverride(kode, status);
}

function cariCucian(kode) {
  const k = kode.trim().toUpperCase();
  return loadCucian().find((c) => c.kode.toUpperCase() === k);
}

function kodeNotaBaru() {
  return "LDY-" + Date.now().toString().slice(-6);
}
