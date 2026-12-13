// Data contoh dealer mobil bekas fiktif "Contoh Auto". Dipakai index.html, detail.html, admin.html.
const SEED_UNITS = [
  { id: "u1", merek: "Toyota", model: "Avanza 1.3 G", tahun: 2019, km: 68000, transmisi: "Manual", harga: 148000000, foto: ["images/unit-1.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Avanza 1.3 G tipe keluarga, servis rutin, kabin masih rapi, cocok dipakai harian." },
  { id: "u2", merek: "Honda", model: "Brio Satya E", tahun: 2020, km: 41000, transmisi: "Manual", harga: 132000000, foto: ["images/unit-2.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Brio Satya hemat bensin, bodi mulus, pajak hidup, siap pakai." },
  { id: "u3", merek: "Daihatsu", model: "Xenia 1.3 R", tahun: 2018, km: 72500, transmisi: "Automatic", harga: 139000000, foto: ["images/unit-3.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Xenia matic, AC dingin, interior bersih, kaki-kaki baru ganti." },
  { id: "u4", merek: "Mitsubishi", model: "Pajero Sport Dakar", tahun: 2021, km: 35000, transmisi: "Automatic", harga: 489000000, foto: ["images/unit-4.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Pajero Sport Dakar, kondisi istimewa, service record lengkap." },
  { id: "u5", merek: "Toyota", model: "Kijang Innova G", tahun: 2017, km: 95000, transmisi: "Manual", harga: 189000000, foto: ["images/unit-5.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Innova diesel tangguh, luar kota aman, ban masih tebal." },
  { id: "u6", merek: "Honda", model: "CR-V Turbo Prestige", tahun: 2019, km: 52000, transmisi: "Automatic", harga: 359000000, foto: ["images/unit-6.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "CR-V Turbo Prestige, sunroof, jok kulit, perawatan dealer resmi." },
  { id: "u7", merek: "Suzuki", model: "Ertiga GX", tahun: 2020, km: 38000, transmisi: "Manual", harga: 169000000, foto: ["images/unit-7.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Ertiga GX 7 seater, pas buat keluarga, BBM irit." },
  { id: "u8", merek: "Toyota", model: "Camry 2.5 V", tahun: 2016, km: 61000, transmisi: "Automatic", harga: 279000000, foto: ["images/unit-8.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Camry V, interior kulit, mesin halus, tampilan tetap mewah." },
  { id: "u9", merek: "Honda", model: "Jazz RS", tahun: 2018, km: 44000, transmisi: "Automatic", harga: 189000000, foto: ["images/unit-9.jpg", "images/gallery-interior.jpg", "images/gallery-key.jpg"], deskripsi: "Jazz RS, lincah buat harian, kabin lega, siap pakai." }
];

function loadUnits() {
  const raw = localStorage.getItem("ca_units");
  if (!raw) { localStorage.setItem("ca_units", JSON.stringify(SEED_UNITS)); return SEED_UNITS.slice(); }
  try { return JSON.parse(raw); } catch (e) { return SEED_UNITS.slice(); }
}
function saveUnits(units) { localStorage.setItem("ca_units", JSON.stringify(units)); }
function fmtRupiah(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }
function fmtKm(n) { return Number(n).toLocaleString("id-ID") + " km"; }
function waLink(unit) {
  const msg = `Halo, saya tertarik dengan ${unit.merek} ${unit.model} tahun ${unit.tahun} (${fmtRupiah(unit.harga)}). Apakah masih tersedia?`;
  return "https://wa.me/6281234567890?text=" + encodeURIComponent(msg);
}
