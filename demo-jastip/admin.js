(function () {
  const LS_TERJUAL = "jejak_terjual_extra";
  const LS_ORDERS = "jejak_orders_extra";
  const LS_STATUS = "jejak_status_override";

  const STATUS_LABEL = {
    dp: { cls: "dp", text: "DP 50%" },
    lunas: { cls: "lunas", text: "Lunas" },
    dibelikan: { cls: "dibelikan", text: "Sudah Dibelikan" },
    dikirim: { cls: "dikirim", text: "Dikirim" },
  };

  function rupiah(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
  function fmtTanggal(iso) {
    const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
    const d = new Date(iso + "T00:00:00");
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }
  function tripById(id) { return TRIPS.find((t) => t.id === id); }
  function itemById(id) { return ITEMS.find((m) => m.id === id); }
  function itemsOfTrip(tripId) { return ITEMS.filter((m) => m.tripId === tripId); }
  function hargaFinal(item) {
    const trip = tripById(item.tripId);
    return item.hargaAsal * trip.kurs + trip.feePerItem;
  }

  function getExtraTerjual() {
    try { return JSON.parse(localStorage.getItem(LS_TERJUAL)) || {}; } catch (e) { return {}; }
  }
  function getExtraOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS)) || []; } catch (e) { return []; }
  }
  function getStatusOverride() {
    try { return JSON.parse(localStorage.getItem(LS_STATUS)) || {}; } catch (e) { return {}; }
  }
  function setStatus(kode, status) {
    const o = getStatusOverride();
    o[kode] = status;
    localStorage.setItem(LS_STATUS, JSON.stringify(o));
  }

  function semuaPesanan() {
    const override = getStatusOverride();
    return PESANAN_AWAL.concat(getExtraOrders()).map((o) => ({
      ...o,
      status: override[o.kode] || o.status,
    }));
  }

  function orderTotal(order) {
    return order.items.reduce((s, it) => s + it.jumlah * hargaFinal(itemById(it.itemId)), 0);
  }
  function orderRingkas(order) {
    return order.items.map((it) => itemById(it.itemId).nama + " x" + it.jumlah).join(", ");
  }

  function statusSelect(order) {
    const opts = Object.keys(STATUS_LABEL).map((key) =>
      '<option value="' + key + '"' + (order.status === key ? " selected" : "") + '>' + STATUS_LABEL[key].text + '</option>'
    ).join("");
    return '<select class="status-select" data-kode="' + order.kode + '">' + opts + '</select>';
  }

  function renderRekapTrip() {
    document.getElementById("tripInfo").textContent = TRIPS.length + " trip jastip, tutup di tanggal berbeda-beda";
    const extra = getExtraTerjual();

    document.getElementById("rekapTrip").innerHTML = TRIPS.map((t) => {
      const rows = itemsOfTrip(t.id).map((m) => {
        const terjual = m.terjualAwal + (extra[m.id] || 0);
        const sisa = Math.max(0, m.kuota - terjual);
        return (
          "<tr>" +
            "<td>" + m.nama + "</td>" +
            "<td>" + m.kuota + "</td>" +
            "<td>" + terjual + "</td>" +
            "<td>" + (sisa <= 0 ? '<span class="badge dp">Habis</span>' : sisa) + "</td>" +
            "<td>" + rupiah(terjual * hargaFinal(m)) + "</td>" +
          "</tr>"
        );
      }).join("");
      return (
        '<p class="sub" style="margin-top:18px;margin-bottom:8px"><b style="color:var(--ink)">' + t.negara + ' (' + t.kota + ')</b> &middot; tutup ' + fmtTanggal(t.tanggalTutup) + '</p>' +
        '<div class="tx-table-wrap" style="overflow-x:auto;">' +
          '<table class="admin-table"><thead><tr><th>Barang</th><th>Kuota</th><th>Terjual</th><th>Sisa</th><th>Nilai Terjual</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table>' +
        '</div>'
      );
    }).join("");
  }

  function renderDaftarPesanan() {
    const list = semuaPesanan();
    document.getElementById("totalInfo").textContent = list.length + " titipan tercatat dari semua trip";

    const rows = list.map((o) => {
      const trip = tripById(o.tripId);
      const st = STATUS_LABEL[o.status];
      return (
        "<tr>" +
          "<td>" + o.kode + "</td>" +
          "<td>" + o.nama + "</td>" +
          "<td>" + trip.negara + "</td>" +
          "<td>" + orderRingkas(o) + "</td>" +
          "<td>" + rupiah(orderTotal(o)) + "</td>" +
          '<td><span class="badge ' + st.cls + '">' + st.text + "</span></td>" +
          "<td>" + statusSelect(o) + "</td>" +
          '<td><button type="button" class="btn-mini" data-kode="' + o.kode + '">Buat Invoice</button></td>' +
        "</tr>"
      );
    }).join("");

    const cards = list.map((o) => {
      const trip = tripById(o.tripId);
      const st = STATUS_LABEL[o.status];
      return (
        '<div class="tx-card">' +
          '<div class="tx-card-top"><span class="badge ' + st.cls + '">' + st.text + '</span><span class="tx-card-nilai">' + rupiah(orderTotal(o)) + '</span></div>' +
          '<div class="tx-card-kode">' + o.kode + ' &middot; ' + o.nama + ' &middot; ' + trip.negara + '</div>' +
          '<div class="tx-card-row"><span>' + orderRingkas(o) + '</span></div>' +
          '<div class="tx-card-row">' + statusSelect(o) +
            '<button type="button" class="btn-mini" data-kode="' + o.kode + '">Buat Invoice</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    document.getElementById("daftarPesanan").innerHTML =
      '<div class="tx-table-wrap" style="overflow-x:auto;">' +
        '<table class="admin-table"><thead><tr><th>Kode</th><th>Pemesan</th><th>Trip</th><th>Barang</th><th>Total</th><th>Status</th><th>Ubah Status</th><th>Invoice</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table>' +
      '</div>' +
      '<div class="tx-cards">' + cards + '</div>';

    document.querySelectorAll(".btn-mini").forEach((btn) => {
      btn.addEventListener("click", () => openInvoice(btn.dataset.kode));
    });
    document.querySelectorAll(".status-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        setStatus(sel.dataset.kode, sel.value);
        renderDaftarPesanan();
        showToast("Status " + sel.dataset.kode + " diubah jadi " + STATUS_LABEL[sel.value].text);
      });
    });
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("on"), 2200);
  }

  function openInvoice(kode) {
    const o = semuaPesanan().find((x) => x.kode === kode);
    const trip = tripById(o.tripId);
    const total = orderTotal(o);
    const st = STATUS_LABEL[o.status];
    const dp = Math.round(total / 2);
    const sisaBayar = o.status === "dp" ? total - dp : 0;
    const itemLines = o.items.map((it) => {
      const m = itemById(it.itemId);
      return "- " + m.nama + " x" + it.jumlah + " " + m.satuan + " = " + rupiah(it.jumlah * hargaFinal(m));
    }).join("\n");

    const text =
      "INVOICE " + o.kode + " - Jejak Titip (DEMO)\n" +
      "Trip: " + trip.negara + " (" + trip.kota + ")\n" +
      "Pemesan: " + o.nama + " (" + o.telp + ")\n" +
      itemLines + "\n" +
      "Total titipan: " + rupiah(total) + "\n" +
      (o.status === "dp" ? "DP dibayar: " + rupiah(dp) + "\nSisa bayar: " + rupiah(sisaBayar) + "\n" : "Dibayar lunas: " + rupiah(total) + "\n") +
      "Status: " + st.text + "\n" +
      "(Invoice contoh untuk demo, bukan tagihan sungguhan)";

    document.getElementById("invoiceText").textContent = text;
    document.getElementById("btnKirimInvoiceWA").href =
      "https://wa.me/" + o.telp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
    document.getElementById("invoiceOverlay").classList.add("on");
  }

  document.getElementById("btnCloseInvoice").addEventListener("click", () => {
    document.getElementById("invoiceOverlay").classList.remove("on");
  });

  renderRekapTrip();
  renderDaftarPesanan();
})();
