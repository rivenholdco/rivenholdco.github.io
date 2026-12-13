(function () {
  const state = { jenis: "kiloan", layanan: "reguler", itemId: null };

  function renderSatuanList() {
    const box = document.getElementById("satuanList");
    box.innerHTML = "";
    SATUAN_ITEMS.forEach((it) => {
      const harga = state.layanan === "express" ? it.hargaExpress : it.hargaReguler;
      const el = document.createElement("div");
      el.className = "item-row" + (state.itemId === it.id ? " selected" : "");
      el.innerHTML =
        '<div class="photo">' + it.icon + '</div>' +
        '<div class="info"><div class="nama">' + it.nama + '</div><div class="meta">' + rupiah(harga) + '/pcs</div></div>';
      el.addEventListener("click", () => {
        state.itemId = it.id;
        renderSatuanList();
        updatePreview();
      });
      box.appendChild(el);
    });
  }

  document.getElementById("chipJenis").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.jenis = chip.dataset.jenis;
    document.querySelectorAll("#chipJenis .chip").forEach((c) => c.classList.toggle("selected", c === chip));
    document.getElementById("kiloanBox").style.display = state.jenis === "kiloan" ? "" : "none";
    document.getElementById("satuanBox").style.display = state.jenis === "satuan" ? "" : "none";
    updatePreview();
  });

  document.getElementById("chipLayanan").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.layanan = chip.dataset.layanan;
    document.querySelectorAll("#chipLayanan .chip").forEach((c) => c.classList.toggle("selected", c === chip));
    renderSatuanList();
    updatePreview();
  });

  document.getElementById("inBerat").addEventListener("input", updatePreview);
  document.getElementById("inJumlah").addEventListener("input", updatePreview);
  document.getElementById("inNama").addEventListener("input", updatePreview);
  document.getElementById("inTelp").addEventListener("input", updatePreview);

  function hitung() {
    if (state.jenis === "kiloan") {
      const berat = Number(document.getElementById("inBerat").value) || 0;
      const k = KILOAN[state.layanan];
      return { ok: berat > 0, total: berat * k.hargaPerKg, estimasiJam: k.estimasiJam, labelItem: "Kiloan " + k.label + " - " + berat + " kg" };
    }
    const it = state.itemId ? satuanById(state.itemId) : null;
    const jumlah = Number(document.getElementById("inJumlah").value) || 0;
    if (!it) return { ok: false, total: 0, estimasiJam: 0, labelItem: "" };
    const harga = state.layanan === "express" ? it.hargaExpress : it.hargaReguler;
    const jam = state.layanan === "express" ? it.jamExpress : it.jamReguler;
    const layananLabel = KILOAN[state.layanan].label;
    return { ok: jumlah > 0, total: jumlah * harga, estimasiJam: jam, labelItem: "Satuan - " + it.nama + " x" + jumlah + " (" + layananLabel + ")" };
  }

  function updatePreview() {
    const nama = document.getElementById("inNama").value.trim();
    const telp = document.getElementById("inTelp").value.trim();
    const hasil = hitung();
    const box = document.getElementById("totalPreview");
    if (hasil.ok) {
      box.textContent = hasil.labelItem + " = " + rupiah(hasil.total) + " · estimasi " + Math.round(hasil.estimasiJam) + " jam";
    } else {
      box.textContent = "";
    }
    document.getElementById("btnBuatNota").disabled = !(nama && telp && hasil.ok);
  }

  document.getElementById("btnBuatNota").addEventListener("click", () => {
    const hasil = hitung();
    if (!hasil.ok) return;
    const nama = document.getElementById("inNama").value.trim();
    const telp = document.getElementById("inTelp").value.trim();
    const now = new Date();
    const estimasi = addJam(now, hasil.estimasiJam);
    const kode = kodeNotaBaru();

    const rec = {
      kode: kode,
      nama: nama,
      telp: telp,
      jenis: state.jenis,
      layanan: state.layanan,
      labelItem: hasil.labelItem,
      total: hasil.total,
      dibuat: now.toISOString(),
      estimasiSelesai: estimasi.toISOString(),
      status: "diterima",
    };
    tambahCucian(rec);

    const text =
      kode + " - Kenanga Laundry (DEMO)\n" +
      "Pelanggan: " + nama + " (" + telp + ")\n" +
      "Cucian: " + hasil.labelItem + "\n" +
      "Total: " + rupiah(hasil.total) + "\n" +
      "Estimasi selesai: " + fmtTanggalJam(rec.estimasiSelesai) + "\n" +
      "Cek status cucian kapan saja di halaman Cek Status, pakai kode nota ini.\n" +
      "(Nota contoh untuk demo, bukan transaksi sungguhan)";

    document.getElementById("notaTitle").textContent = "Nota " + kode;
    document.getElementById("notaText").textContent = text;
    document.getElementById("btnWaNota").href = "https://wa.me/" + telp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
    document.getElementById("notaOverlay").classList.add("on");

    document.getElementById("inNama").value = "";
    document.getElementById("inTelp").value = "";
    document.getElementById("inBerat").value = "1";
    document.getElementById("inJumlah").value = "1";
    state.itemId = null;
    renderSatuanList();
    updatePreview();
  });

  document.getElementById("btnCetakNota").addEventListener("click", () => window.print());
  document.getElementById("btnCloseNota").addEventListener("click", () => {
    document.getElementById("notaOverlay").classList.remove("on");
  });

  renderSatuanList();
  updatePreview();
})();
