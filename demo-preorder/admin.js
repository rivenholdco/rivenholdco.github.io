(function () {
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const LS_TERJUAL = "ranum_terjual_extra";
  const LS_ORDERS = "ranum_orders_extra";

  function rupiah(n) {
    return "Rp" + n.toLocaleString("id-ID");
  }
  function fmtTanggal(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }
  function menuById(id) {
    return MENU.find((m) => m.id === id);
  }
  function statusLabel(status) {
    return status === "lunas" ? { cls: "lunas", text: "Lunas" } : { cls: "dp", text: "DP 50%" };
  }
  function getExtraTerjual() {
    try { return JSON.parse(localStorage.getItem(LS_TERJUAL)) || {}; } catch (e) { return {}; }
  }
  function getExtraOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS)) || []; } catch (e) { return []; }
  }
  function semuaPesanan() {
    return PESANAN_AWAL.concat(getExtraOrders());
  }
  function orderTotal(order) {
    return order.items.reduce((s, it) => s + it.jumlah * menuById(it.menuId).harga, 0);
  }
  function orderRingkas(order) {
    return order.items.map((it) => menuById(it.menuId).nama + " x" + it.jumlah).join(", ");
  }

  function renderRekapMenu() {
    const extra = getExtraTerjual();
    document.getElementById("batchInfo").textContent =
      PO_INFO.batch + " · tutup " + fmtTanggal(PO_INFO.tanggalTutup);

    document.getElementById("rekapMenu").innerHTML =
      '<div class="tx-table-wrap" style="overflow-x:auto;">' +
        '<table class="admin-table"><thead><tr><th>Menu</th><th>Kuota</th><th>Terjual</th><th>Sisa</th><th>Nilai Terjual</th></tr></thead>' +
        '<tbody>' + MENU.map((m) => {
          const terjual = m.terjualAwal + (extra[m.id] || 0);
          const sisa = Math.max(0, m.kuota - terjual);
          return (
            "<tr>" +
              "<td>" + m.nama + "</td>" +
              "<td>" + m.kuota + "</td>" +
              "<td>" + terjual + "</td>" +
              "<td>" + (sisa <= 0 ? '<span class="badge dp">Habis</span>' : sisa) + "</td>" +
              "<td>" + rupiah(terjual * m.harga) + "</td>" +
            "</tr>"
          );
        }).join("") + '</tbody></table>' +
      '</div>';
  }

  function renderDaftarPesanan() {
    const list = semuaPesanan();
    document.getElementById("totalInfo").textContent = list.length + " pesanan tercatat";

    const rows = list.map((o) => {
      const st = statusLabel(o.status);
      return (
        "<tr>" +
          "<td>" + o.kode + "</td>" +
          "<td>" + o.nama + "</td>" +
          "<td>" + orderRingkas(o) + "</td>" +
          "<td>" + rupiah(orderTotal(o)) + "</td>" +
          '<td><span class="badge ' + st.cls + '">' + st.text + "</span></td>" +
          '<td><button type="button" class="btn-mini" data-kode="' + o.kode + '">Buat Invoice</button></td>' +
        "</tr>"
      );
    }).join("");

    const cards = list.map((o) => {
      const st = statusLabel(o.status);
      return (
        '<div class="tx-card">' +
          '<div class="tx-card-top"><span class="badge ' + st.cls + '">' + st.text + '</span><span class="tx-card-nilai">' + rupiah(orderTotal(o)) + '</span></div>' +
          '<div class="tx-card-kode">' + o.kode + ' &middot; ' + o.nama + '</div>' +
          '<div class="tx-card-row"><span>' + orderRingkas(o) + '</span></div>' +
          '<button type="button" class="btn-mini" data-kode="' + o.kode + '" style="margin-top:8px;width:100%;">Buat Invoice</button>' +
        '</div>'
      );
    }).join("");

    document.getElementById("daftarPesanan").innerHTML =
      '<div class="tx-table-wrap" style="overflow-x:auto;">' +
        '<table class="admin-table"><thead><tr><th>Kode</th><th>Pemesan</th><th>Item</th><th>Total</th><th>Status</th><th>Invoice</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table>' +
      '</div>' +
      '<div class="tx-cards">' + cards + '</div>';

    document.querySelectorAll(".btn-mini").forEach((btn) => {
      btn.addEventListener("click", () => openInvoice(btn.dataset.kode));
    });
  }

  function openInvoice(kode) {
    const o = semuaPesanan().find((x) => x.kode === kode);
    const total = orderTotal(o);
    const st = statusLabel(o.status);
    const dp = Math.round(total / 2);
    const sisaBayar = o.status === "dp" ? total - dp : 0;
    const itemLines = o.items.map((it) => {
      const m = menuById(it.menuId);
      return "- " + m.nama + " x" + it.jumlah + " " + m.satuan + " = " + rupiah(it.jumlah * m.harga);
    }).join("\n");

    const text =
      "INVOICE " + o.kode + " - Ranum (DEMO)\n" +
      "Pemesan: " + o.nama + " (" + o.telp + ")\n" +
      itemLines + "\n" +
      "Alamat ambil/kirim: " + (o.alamat || "-") + "\n" +
      "Total pesanan: " + rupiah(total) + "\n" +
      (o.status === "dp" ? "DP dibayar: " + rupiah(dp) + "\nSisa bayar saat ambil: " + rupiah(sisaBayar) + "\n" : "Lunas dibayar: " + rupiah(total) + "\n") +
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

  renderRekapMenu();
  renderDaftarPesanan();
})();
