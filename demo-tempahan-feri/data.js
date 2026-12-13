// Data contoh "Feri Kita" (DEMO). Semua laluan, kapal, harga dan tempahan adalah fiktif.

const ROUTES = [
  { id: "ab", label: "Jeti A → Pulau B", from: "Jeti A", to: "Pulau B" },
  { id: "ac", label: "Jeti A → Pulau C", from: "Jeti A", to: "Pulau C" },
];

const PRICE = { dewasa: 35, kanak: 20 }; // RM, contoh harga sahaja

// Jadual trip setiap laluan: jam, nama kapal (fiktif), kapasiti kerusi
const SCHEDULE = {
  ab: [
    { time: "08:00", kapal: "Feri Mutiara 1", kapasiti: 60 },
    { time: "11:00", kapal: "Feri Mutiara 2", kapasiti: 60 },
    { time: "14:30", kapal: "Feri Mutiara 1", kapasiti: 60 },
    { time: "17:30", kapal: "Feri Mutiara 2", kapasiti: 60 },
  ],
  ac: [
    { time: "09:00", kapal: "Feri Sinar 1", kapasiti: 45 },
    { time: "13:00", kapal: "Feri Sinar 2", kapasiti: 45 },
    { time: "16:00", kapal: "Feri Sinar 1", kapasiti: 45 },
  ],
};

function todayStr() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function routeLabel(id) {
  const r = ROUTES.find((r) => r.id === id);
  return r ? r.label : id;
}

// Tempahan contoh yang sudah "wujud" untuk hari ini, supaya panel admin tidak kosong.
// Dijana semula tiap kali dibuka (bukan disimpan), jadi sentiasa bertarikh "hari ini".
function seedBookingsForToday() {
  const today = todayStr();
  return [
    { kod: "FK-SEED1", routeId: "ab", tarikh: today, masa: "08:00", dewasa: 2, kanak: 1, nama: "Ahmad bin Osman", telefon: "012-3456789", jumlah: 2 * PRICE.dewasa + 1 * PRICE.kanak },
    { kod: "FK-SEED2", routeId: "ab", tarikh: today, masa: "08:00", dewasa: 4, kanak: 0, nama: "Siti Nurhaliza", telefon: "013-2223344", jumlah: 4 * PRICE.dewasa },
    { kod: "FK-SEED3", routeId: "ac", tarikh: today, masa: "09:00", dewasa: 1, kanak: 0, nama: "Tan Wei Ming", telefon: "016-7778899", jumlah: 1 * PRICE.dewasa },
  ];
}

function loadBookings() {
  let own = [];
  try {
    own = JSON.parse(localStorage.getItem("feriKitaBookings") || "[]");
  } catch (e) {
    own = [];
  }
  return seedBookingsForToday().concat(own);
}

function saveBooking(b) {
  let own = [];
  try {
    own = JSON.parse(localStorage.getItem("feriKitaBookings") || "[]");
  } catch (e) {
    own = [];
  }
  own.push(b);
  localStorage.setItem("feriKitaBookings", JSON.stringify(own));
}

function seatsBooked(routeId, tarikh, masa) {
  return loadBookings()
    .filter((b) => b.routeId === routeId && b.tarikh === tarikh && b.masa === masa)
    .reduce((sum, b) => sum + b.dewasa + b.kanak, 0);
}
