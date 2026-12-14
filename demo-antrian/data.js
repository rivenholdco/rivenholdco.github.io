// Varna - data contoh (fiktif). Harga dalam Rupiah.
const NOMOR_WA_TOKO = "6281300000000";

const SERVICES = [
  { id: "s1", name: "Potong Rambut Pria", type: "pria", price: 45000, durasi: 30 },
  { id: "s2", name: "Cukur Jenggot & Rapi Pinggir", type: "pria", price: 35000, durasi: 20 },
  { id: "s3", name: "Creambath Pria", type: "pria", price: 60000, durasi: 40 },
  { id: "s4", name: "Potong & Styling Rambut", type: "wanita", price: 85000, durasi: 45 },
  { id: "s5", name: "Facial Wajah", type: "wanita", price: 120000, durasi: 50 },
  { id: "s6", name: "Creambath & Hair Spa", type: "wanita", price: 95000, durasi: 50 },
  { id: "s7", name: "Manicure Pedicure", type: "wanita", price: 90000, durasi: 60 },
];

const STAFF = [
  { id: "p1", name: "Dimas", peran: "Kapster Pria", skillType: "pria", foto: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=400&q=70&auto=format" },
  { id: "p2", name: "Rian", peran: "Kapster Pria", skillType: "pria", foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=70&auto=format" },
  { id: "p3", name: "Sinta", peran: "Terapis Kecantikan", skillType: "wanita", foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=70&auto=format" },
  { id: "p4", name: "Putri", peran: "Terapis Kecantikan", skillType: "wanita", foto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=70&auto=format" },
];

const JAM_BUKA = 9, JAM_TUTUP = 19; // 09:00 - 19:00, slot 30 menit

function rupiah(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
function todayStr() { return new Date().toISOString().slice(0, 10); }
function jamSekarang() { const d = new Date(); return d.getHours() + d.getMinutes() / 60; }

function semuaSlot() {
  const out = [];
  for (let h = JAM_BUKA; h < JAM_TUTUP; h++) {
    out.push(String(h).padStart(2, "0") + ":00");
    out.push(String(h).padStart(2, "0") + ":30");
  }
  return out;
}

function seedIfEmpty() {
  if (localStorage.getItem("varna_bookings")) return;
  const tgl = todayStr();
  const seed = [
    { staffId: "p1", serviceId: "s1", time: "09:00", nama: "Yoga P.", telp: "081234000001", status: "selesai" },
    { staffId: "p1", serviceId: "s2", time: "09:30", nama: "Firman A.", telp: "081234000002", status: "selesai" },
    { staffId: "p1", serviceId: "s1", time: "10:00", nama: "Bagus S.", telp: "081234000003", status: "datang" },
    { staffId: "p1", serviceId: "s3", time: "10:30", nama: "Reza M.", telp: "081234000004", status: "menunggu" },
    { staffId: "p2", serviceId: "s1", time: "09:30", nama: "Doni K.", telp: "081234000005", status: "selesai" },
    { staffId: "p2", serviceId: "s2", time: "10:30", nama: "Agus W.", telp: "081234000006", status: "datang" },
    { staffId: "p2", serviceId: "s1", time: "11:00", nama: "Hendra T.", telp: "081234000007", status: "menunggu" },
    { staffId: "p3", serviceId: "s5", time: "09:00", nama: "Lita R.", telp: "081234000008", status: "selesai" },
    { staffId: "p3", serviceId: "s4", time: "10:00", nama: "Wulan S.", telp: "081234000009", status: "datang" },
    { staffId: "p3", serviceId: "s7", time: "11:00", nama: "Dian P.", telp: "081234000010", status: "menunggu" },
    { staffId: "p4", serviceId: "s6", time: "09:30", nama: "Nadia F.", telp: "081234000011", status: "selesai" },
    { staffId: "p4", serviceId: "s5", time: "10:30", nama: "Citra A.", telp: "081234000012", status: "menunggu" },
  ];
  const bookings = seed.map((b, i) => {
    const svc = SERVICES.find(s => s.id === b.serviceId);
    return { id: "bk" + (i + 1), antrian: i + 1, date: tgl, price: svc.price, ...b };
  });
  localStorage.setItem("varna_bookings", JSON.stringify(bookings));
  localStorage.setItem("varna_counter", String(bookings.length));
}

function getBookings() { return JSON.parse(localStorage.getItem("varna_bookings") || "[]").filter(b => b.date === todayStr()); }
function setBookings(all) { localStorage.setItem("varna_bookings", JSON.stringify(all)); }
function allBookingsRaw() { return JSON.parse(localStorage.getItem("varna_bookings") || "[]"); }

function slotTerisi(staffId, time) {
  return getBookings().some(b => b.staffId === staffId && b.time === time && b.status !== "batal");
}

function buatBooking({ serviceId, staffId, time, nama, telp }) {
  const svc = SERVICES.find(s => s.id === serviceId);
  const n = parseInt(localStorage.getItem("varna_counter") || "0", 10) + 1;
  localStorage.setItem("varna_counter", String(n));
  const booking = { id: "bk" + Date.now(), antrian: n, date: todayStr(), serviceId, staffId, time, nama, telp, status: "menunggu", price: svc.price };
  const all = allBookingsRaw();
  all.push(booking);
  setBookings(all);
  return booking;
}

function ubahStatus(id, status) {
  const all = allBookingsRaw();
  const b = all.find(x => x.id === id);
  if (b) b.status = status;
  setBookings(all);
}

function labelAntrian(n) { return "A-" + String(n).padStart(2, "0"); }
