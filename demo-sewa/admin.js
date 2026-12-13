(function () {
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];

  function rupiah(n) {
    return "Rp" + n.toLocaleString("id-ID");
  }
  function fmtTanggal(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }
  function diffDays(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }
  function itemById(id) {
    return ITEMS.find((i) => i.id === id);
  }
  function todayIso() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return isoLocal(d);
  }

  const today = todayIso();

  function statusLabel(b) {
    if (b.kembali < today && !b.dikembalikan) return { cls: "telat", text: "Terlambat" };
    if (b.status === "lunas") return { cls: "lunas", text: "Lunas" };
    return { cls: "dp", text: "DP 50%" };
  }

  function renderToday() {
    const list = BOOKINGS.filter((b) => b.ambil === today || b.kembali === today);
    document.getElementById("todayInfo").textContent = fmtTanggal(today) + " · " + list.length + " transaksi";
    const box = document.getElementById("todayList");
    if (!list.length) {
      box.innerHTML = '<div class="empty-note">Tidak ada jadwal ambil/kembali hari ini.</div>';
      return;
    }
    box.innerHTML = list.map((b) => {
      const item = itemById(b.itemId);
      const jenis = b.ambil === today ? "Ambil hari ini" : "Kembali hari ini";
      return (
        '<div class="today-item">' +
          '<div><div class="ti-name">' + item.nama + ' (' + b.varian + ')</div>' +
          '<div class="ti-sub">' + b.nama + ' &middot; ' + b.kode + '</div></div>' +
          '<span class="badge ' + (b.ambil === today ? "dp" : "lunas") + '">' + jenis + '</span>' +
        '</div>'
      );
    }).join("");
  }

  function renderTelat() {
    const list = BOOKINGS.filter((b) => b.kembali < today && !b.dikembalikan);
    const box = document.getElementById("telatList");
    if (!list.length) {
      box.innerHTML = '<div class="empty-note">Tidak ada item yang terlambat dikembalikan.</div>';
      return;
    }
    box.innerHTML = list.map((b) => {
      const item = itemById(b.itemId);
      const hariTelat = diffDays(b.kembali, today);
      const denda = hariTelat * item.dendaPerHari;
      return (
        '<div class="telat-item">' +
          '<div><div class="ti-name">' + item.nama + ' (' + b.varian + ')</div>' +
          '<div class="ti-sub">' + b.nama + ' &middot; harusnya kembali ' + fmtTanggal(b.kembali) + ' &middot; telat ' + hariTelat + ' hari</div></div>' +
          '<div class="ti-denda">' + rupiah(denda) + '<div class="ti-sub">' + rupiah(item.dendaPerHari) + '/hari</div></div>' +
        '</div>'
      );
    }).join("");
  }

  function renderTable() {
    const list = BOOKINGS.filter((b) => !b.dikembalikan);
    document.getElementById("totalInfo").textContent = list.length + " sewa sedang berjalan";
    document.getElementById("tbodySewa").innerHTML = list.map((b) => {
      const item = itemById(b.itemId);
      const st = statusLabel(b);
      return (
        "<tr>" +
          "<td>" + b.kode + "</td>" +
          "<td>" + item.nama + "</td>" +
          "<td>" + b.varian + "</td>" +
          "<td>" + b.nama + "</td>" +
          "<td>" + fmtTanggal(b.ambil) + "</td>" +
          "<td>" + fmtTanggal(b.kembali) + "</td>" +
          '<td><span class="badge ' + st.cls + '">' + st.text + "</span></td>" +
          '<td><button type="button" class="btn-mini" data-kode="' + b.kode + '">Buat Invoice</button></td>' +
        "</tr>"
      );
    }).join("");

    document.querySelectorAll(".btn-mini").forEach((btn) => {
      btn.addEventListener("click", () => openInvoice(btn.dataset.kode));
    });
  }

  function openInvoice(kode) {
    const b = BOOKINGS.find((x) => x.kode === kode);
    const item = itemById(b.itemId);
    const hari = diffDays(b.ambil, b.kembali);
    const hargaSewa = hari * item.hargaPerHari;
    const dp = Math.round(hargaSewa / 2);
    const deposit = item.deposit;
    const st = statusLabel(b);
    let sisaBayar = 0;
    if (st.cls === "dp") sisaBayar = hargaSewa - dp;
    let denda = 0;
    if (st.cls === "telat") denda = diffDays(b.kembali, today) * item.dendaPerHari;

    const text =
      "INVOICE " + b.kode + " — Sewa Kita (DEMO)\n" +
      "Penyewa: " + b.nama + " (" + b.telp + ")\n" +
      "Item: " + item.nama + " (Varian " + b.varian + ")\n" +
      "Ambil: " + fmtTanggal(b.ambil) + "  |  Kembali: " + fmtTanggal(b.kembali) + " (" + hari + " hari)\n" +
      "Harga sewa: " + rupiah(hargaSewa) + "\n" +
      "DP dibayar: " + rupiah(dp) + "\n" +
      "Deposit (jaminan): " + rupiah(deposit) + "\n" +
      (sisaBayar > 0 ? "Sisa bayar saat ambil/kembali: " + rupiah(sisaBayar) + "\n" : "") +
      (denda > 0 ? "Denda keterlambatan: " + rupiah(denda) + "\n" : "") +
      "Status: " + st.text + "\n" +
      "(Invoice contoh untuk demo, bukan tagihan sungguhan)";

    document.getElementById("invoiceText").textContent = text;
    document.getElementById("btnKirimInvoiceWA").href =
      "https://wa.me/" + b.telp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
    document.getElementById("invoiceOverlay").classList.add("on");
  }

  document.getElementById("btnCloseInvoice").addEventListener("click", () => {
    document.getElementById("invoiceOverlay").classList.remove("on");
  });

  renderToday();
  renderTelat();
  renderTable();
})();
