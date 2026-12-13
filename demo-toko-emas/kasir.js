(function () {
  const hargaEmas = Object.assign({}, HARGA_EMAS_DEFAULT);
  const items = ITEMS.map((it) => Object.assign({}, it));
  const transaksi = TRANSAKSI_AWAL.map((t) => Object.assign({}, t));
  let notaCounter = 1;

  function itemByKode(kode) {
    return items.find((i) => i.kode === kode);
  }

  function renderRekap() {
    const jual = transaksi.filter((t) => t.tipe === "jual");
    const buyback = transaksi.filter((t) => t.tipe === "buyback");
    const totalJual = jual.reduce((s, t) => s + t.harga, 0);
    const totalBuyback = buyback.reduce((s, t) => s + t.harga, 0);
    const totalGram = jual.reduce((s, t) => s + t.berat, 0);

    document.getElementById("rekapGrid").innerHTML =
      tile(jual.length, "Nota Penjualan") +
      tile(buyback.length, "Nota Buyback") +
      tile(totalGram.toFixed(1) + " g", "Gram Terjual") +
      tile(rupiah(totalJual), "Total Penjualan") +
      tile(rupiah(totalBuyback), "Total Buyback") +
      tile(rupiah(totalJual - totalBuyback), "Selisih Hari Ini");

    document.getElementById("tbodyTx").innerHTML = transaksi.map((t) => {
      const jenisTx = t.tipe === "jual" ? "Jual" : "Buyback";
      const jenisItem = t.jenis || (itemByKode(t.kode) ? itemByKode(t.kode).jenis + " " + itemByKode(t.kode).kadar : "-");
      const kodeLabel = t.kode && t.kode !== "-" ? t.kode + " &middot; " + jenisItem : jenisTx + " &middot; " + jenisItem;
      return (
        "<tr><td>" + jenisTx + "</td><td>" + kodeLabel + "</td><td>" + t.nama + "</td><td>" + t.berat + " g</td><td>" + rupiah(t.harga) + "</td></tr>"
      );
    }).join("");

    document.getElementById("txCards").innerHTML = transaksi.map((t) => {
      const jenisTx = t.tipe === "jual" ? "Jual" : "Buyback";
      const jenisItem = t.jenis || (itemByKode(t.kode) ? itemByKode(t.kode).jenis + " " + itemByKode(t.kode).kadar : "-");
      const kodeLabel = t.kode && t.kode !== "-" ? t.kode + " &middot; " + jenisItem : jenisTx + " &middot; " + jenisItem;
      return (
        '<div class="tx-card"><div class="tx-card-top"><span class="tx-badge ' + t.tipe + '">' + jenisTx + '</span><span class="tx-card-nilai">' + rupiah(t.harga) + '</span></div>' +
        '<div class="tx-card-kode">' + kodeLabel + '</div>' +
        '<div class="tx-card-row"><span>' + t.nama + '</span><span>' + t.berat + ' g</span></div></div>'
      );
    }).join("");
  }
  function tile(num, lbl) {
    return '<div class="rekap-tile"><div class="num">' + num + '</div><div class="lbl">' + lbl + '</div></div>';
  }

  function renderSelect() {
    const sel = document.getElementById("selItem");
    const tersedia = items.filter((i) => i.status === "ada");
    sel.innerHTML = tersedia.length
      ? tersedia.map((i) => '<option value="' + i.kode + '">' + i.kode + " - " + i.jenis + " " + i.kadar + " " + i.berat + "g (" + rupiah(hargaJualItem(i, hargaEmas)) + ")</option>").join("")
      : '<option value="">Tidak ada item tersedia</option>';
    checkFormJual();
  }

  function checkFormJual() {
    const nama = document.getElementById("inNamaJual").value.trim();
    const tel = document.getElementById("inTelJual").value.trim();
    const ada = items.some((i) => i.status === "ada");
    document.getElementById("btnBuatNota").disabled = !(nama && tel && ada);
  }
  document.getElementById("inNamaJual").addEventListener("input", checkFormJual);
  document.getElementById("inTelJual").addEventListener("input", checkFormJual);

  function showNota(title, text, waTel) {
    document.getElementById("notaTitle").textContent = title;
    document.getElementById("notaText").textContent = text;
    document.getElementById("btnWaNota").href = "https://wa.me/" + waTel + "?text=" + encodeURIComponent(text);
    document.getElementById("notaOverlay").classList.add("on");
  }

  document.getElementById("btnBuatNota").addEventListener("click", () => {
    const kode = document.getElementById("selItem").value;
    const it = itemByKode(kode);
    if (!it) return;
    const nama = document.getElementById("inNamaJual").value.trim();
    const tel = document.getElementById("inTelJual").value.trim();
    const harga = hargaJualItem(it, hargaEmas);
    const noNota = "NOTA-" + String(notaCounter++).padStart(4, "0");

    const text =
      noNota + " - Swarna Perhiasan (DEMO)\n" +
      "Pembeli: " + nama + " (" + tel + ")\n" +
      "Item: " + it.jenis + " " + it.kadar + " - " + it.kode + "\n" +
      "Berat: " + it.berat + " gram\n" +
      "Harga emas (" + it.kadar + "): " + rupiah(hargaEmas[it.kadar]) + "/gram\n" +
      "Ongkos bikin: " + rupiah(it.ongkosBikin) + "\n" +
      "Total: " + rupiah(harga) + "\n" +
      "(Nota contoh untuk demo, bukan transaksi sungguhan)";

    it.status = "terjual";
    transaksi.unshift({ tipe: "jual", kode: it.kode, nama: nama, harga: harga, berat: it.berat });

    document.getElementById("inNamaJual").value = "";
    document.getElementById("inTelJual").value = "";
    renderSelect();
    renderRekap();
    showNota("Nota Penjualan " + noNota, text, tel.replace(/\D/g, ""));
  });

  function renderBuybackResult() {
    const seri = document.getElementById("inCariSeri").value.trim().toUpperCase();
    const box = document.getElementById("buybackResult");
    if (!seri) {
      box.innerHTML = "";
      return;
    }
    const it = itemByKode(seri);
    if (!it) {
      box.innerHTML = '<div class="empty-note">Nomor seri tidak ditemukan.</div>';
      return;
    }
    if (it.status === "ada") {
      box.innerHTML = '<div class="empty-note">Item ini masih berstatus tersedia (belum terjual), tidak bisa dibeli kembali.</div>';
      return;
    }
    const hargaBack = hargaBuybackItem(it, hargaEmas);
    box.innerHTML =
      '<div class="summary-row"><span>Item</span><span>' + it.jenis + " " + it.kadar + " (" + it.kode + ")</span></div>" +
      '<div class="summary-row"><span>Berat</span><span>' + it.berat + ' gram</span></div>' +
      '<div class="summary-row"><span>Harga emas (' + it.kadar + ')</span><span>' + rupiah(hargaEmas[it.kadar]) + '/gram</span></div>' +
      '<div class="summary-row"><span>Potongan buyback</span><span>' + Math.round(POTONGAN_BUYBACK * 100) + '%' + '</span></div>' +
      '<div class="summary-row total"><span>Harga Beli Kembali</span><span>' + rupiah(hargaBack) + '</span></div>' +
      '<label class="field" for="inNamaBack">Nama Penjual</label>' +
      '<input type="text" id="inNamaBack" placeholder="Cth: Rina Wulandari">' +
      '<label class="field" for="inTelBack">No. WhatsApp</label>' +
      '<input type="tel" id="inTelBack" placeholder="Cth: 0812-3456-7890">' +
      '<button class="btn" id="btnBuatNotaBack">Buat Nota Buyback</button>';

    document.getElementById("btnBuatNotaBack").addEventListener("click", () => {
      const nama = document.getElementById("inNamaBack").value.trim() || "Pelanggan";
      const tel = document.getElementById("inTelBack").value.trim();
      const noNota = "BUY-" + String(notaCounter++).padStart(4, "0");
      const text =
        noNota + " - Swarna Perhiasan (DEMO)\n" +
        "Penjual: " + nama + (tel ? " (" + tel + ")" : "") + "\n" +
        "Item: " + it.jenis + " " + it.kadar + " - " + it.kode + "\n" +
        "Berat: " + it.berat + " gram\n" +
        "Harga emas (" + it.kadar + "): " + rupiah(hargaEmas[it.kadar]) + "/gram\n" +
        "Potongan buyback: " + Math.round(POTONGAN_BUYBACK * 100) + "%\n" +
        "Total Dibayar Toko: " + rupiah(hargaBack) + "\n" +
        "(Nota contoh untuk demo, bukan transaksi sungguhan)";

      it.status = "ada";
      transaksi.unshift({ tipe: "buyback", kode: it.kode, nama: nama, harga: hargaBack, berat: it.berat });

      document.getElementById("inCariSeri").value = "";
      box.innerHTML = "";
      renderSelect();
      renderRekap();
      showNota("Nota Buyback " + noNota, text, tel.replace(/\D/g, "") || NOMOR_WA_TOKO);
    });
  }
  document.getElementById("inCariSeri").addEventListener("input", renderBuybackResult);

  document.getElementById("btnCetakNota").addEventListener("click", () => window.print());
  document.getElementById("btnCloseNota").addEventListener("click", () => {
    document.getElementById("notaOverlay").classList.remove("on");
  });

  renderRekap();
  renderSelect();
})();
