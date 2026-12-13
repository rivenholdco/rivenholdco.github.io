(function () {
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const LS_TERJUAL = "jejak_terjual_extra";
  const LS_ORDERS = "jejak_orders_extra";

  const cart = {}; // itemId -> jumlah
  let tripAktif = null;

  function rupiah(n) {
    return "Rp" + Math.round(n).toLocaleString("id-ID");
  }
  function asalFmt(n, mataUang) {
    return mataUang + " " + n.toLocaleString("id-ID");
  }
  function fmtTanggal(iso) {
    const d = new Date(iso + "T00:00:00");
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("on"), 2200);
  }

  function tripById(id) { return TRIPS.find((t) => t.id === id); }
  function itemById(id) { return ITEMS.find((m) => m.id === id); }
  function itemsOfTrip(tripId) { return ITEMS.filter((m) => m.tripId === tripId); }

  // harga akhir per barang = (harga asal x kurs trip) + ongkos titip per barang trip
  function hargaFinal(item) {
    const trip = tripById(item.tripId);
    return item.hargaAsal * trip.kurs + trip.feePerItem;
  }

  function getExtraTerjual() {
    try { return JSON.parse(localStorage.getItem(LS_TERJUAL)) || {}; } catch (e) { return {}; }
  }
  function setExtraTerjual(obj) {
    localStorage.setItem(LS_TERJUAL, JSON.stringify(obj));
  }
  function getExtraOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS)) || []; } catch (e) { return []; }
  }

  function terjual(item) {
    const extra = getExtraTerjual();
    return item.terjualAwal + (extra[item.id] || 0);
  }
  function sisa(item) {
    return Math.max(0, item.kuota - terjual(item));
  }
  function tripSisaSlot(tripId) {
    return itemsOfTrip(tripId).reduce((s, m) => s + sisa(m), 0);
  }
  function tripKuotaTotal(tripId) {
    return itemsOfTrip(tripId).reduce((s, m) => s + m.kuota, 0);
  }

  function goStep(n) {
    document.querySelectorAll(".step").forEach((s) => s.classList.remove("active"));
    document.getElementById("step" + n).classList.add("active");
    document.querySelectorAll(".progress .bar").forEach((b) => {
      b.classList.toggle("on", Number(b.dataset.step) <= n);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  // ---------- Hero info (semua trip) ----------
  function renderHeroInfo() {
    const sisaTotal = TRIPS.reduce((s, t) => s + tripSisaSlot(t.id), 0);
    document.getElementById("tripOpenChip").textContent = TRIPS.length + " trip sedang dibuka";
    document.getElementById("statSisaTotal").textContent = sisaTotal;
    document.getElementById("statTrip").textContent = TRIPS.length;
    document.getElementById("statBarang").textContent = ITEMS.length;
  }

  // ---------- STEP 1: Daftar trip ----------
  function renderTripList() {
    const box = document.getElementById("tripList");
    box.innerHTML = "";
    TRIPS.forEach((t) => {
      const now = new Date(); now.setHours(0,0,0,0);
      const tutup = new Date(t.tanggalTutup + "T00:00:00");
      const hariLagi = Math.max(0, Math.round((tutup - now) / 86400000));
      const s = tripSisaSlot(t.id);
      const kuota = tripKuotaTotal(t.id);
      const pct = Math.round(((kuota - s) / kuota) * 100);
      const habis = s <= 0;

      const el = document.createElement("div");
      el.className = "cat-item";
      el.innerHTML =
        '<div class="cat-photo"><img src="' + t.foto + '" alt="' + t.negara + '" loading="lazy"></div>' +
        '<div class="cat-info">' +
          '<div class="cat-name">' + t.negara + '</div>' +
          '<div class="cat-kat">' + t.kota + '</div>' +
          '<div class="cat-varian">' + t.catatan + '</div>' +
          '<div class="cat-foot">' +
            '<span class="cat-harga">' + itemsOfTrip(t.id).length + '<span> pilihan barang</span></span>' +
          '</div>' +
          '<div class="quota-wrap">' +
            '<div class="quota-bar"><span style="width:' + Math.min(100, pct) + '%"></span></div>' +
            '<div class="quota-label' + (habis ? ' habis' : '') + '">' +
              (habis ? "Kuota trip ini penuh" : "Tutup " + fmtTanggal(t.tanggalTutup) + " &middot; sisa " + s + " slot") +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-add" data-trip="' + t.id + '"' + (habis ? " disabled" : "") + ' style="margin-top:14px">' +
            (habis ? "Kuota Penuh" : "Lihat Katalog &rarr;") +
          '</button>' +
        '</div>';
      box.appendChild(el);
    });

    box.querySelectorAll(".btn-add[data-trip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tripAktif = btn.dataset.trip;
        renderCatalog();
        goStep(2);
      });
    });
  }

  // ---------- STEP 2: Katalog barang trip terpilih ----------
  function renderCatalog() {
    const trip = tripById(tripAktif);
    document.getElementById("tripBatchLabel").textContent = trip.negara + " · " + trip.kota;
    document.getElementById("tripCatalogTitle").textContent = "Pilih Barang Titipan dari " + trip.negara;
    document.getElementById("tripCatatan").textContent =
      trip.catatan + " Tutup titip: " + fmtTanggal(trip.tanggalTutup) + ". Estimasi sampai: " + fmtTanggal(trip.tanggalKirim) + ".";

    const box = document.getElementById("catalogList");
    box.innerHTML = "";
    itemsOfTrip(tripAktif).forEach((m) => {
      const s = sisa(m);
      const pct = Math.round((terjual(m) / m.kuota) * 100);
      const habis = s <= 0;
      const qty = cart[m.id] || 0;
      const harga = hargaFinal(m);

      const el = document.createElement("div");
      el.className = "cat-item";
      el.innerHTML =
        '<div class="cat-photo"><img src="' + m.foto + '" alt="' + m.nama + '" loading="lazy"></div>' +
        '<div class="cat-info">' +
          '<div class="cat-name">' + m.nama + '</div>' +
          '<div class="cat-kat">' + m.kategori + ' &middot; ' + m.satuan + '</div>' +
          '<div class="cat-varian">' + m.deskripsi + '</div>' +
          '<div class="cat-foot">' +
            '<span class="cat-harga">' + rupiah(harga) + '<span> /' + m.satuan + '</span></span>' +
          '</div>' +
          '<div class="cat-asal">Harga asal ' + asalFmt(m.hargaAsal, trip.mataUang) + ' &times; kurs Rp' + trip.kurs.toLocaleString("id-ID") + ' + ongkos titip ' + rupiah(trip.feePerItem) + '</div>' +
          '<div class="quota-wrap">' +
            '<div class="quota-bar"><span style="width:' + Math.min(100, pct) + '%"></span></div>' +
            '<div class="quota-label' + (habis ? ' habis' : '') + '">' +
              (habis ? "Kuota barang ini habis" : "Sisa " + s + " dari " + m.kuota + " slot") +
            '</div>' +
          '</div>' +
          (habis
            ? '<button class="btn secondary btn-add" disabled>Kuota Habis</button>'
            : '<div class="stepper" data-id="' + m.id + '">' +
                '<button type="button" class="qty-dec" ' + (qty <= 0 ? "disabled" : "") + '>&minus;</button>' +
                '<span class="qty-val">' + qty + '</span>' +
                '<button type="button" class="qty-inc" ' + (qty >= s ? "disabled" : "") + '>+</button>' +
              '</div>'
          ) +
        '</div>';
      box.appendChild(el);
    });

    box.querySelectorAll(".qty-inc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.closest(".stepper").dataset.id;
        const m = itemById(id);
        const cur = cart[id] || 0;
        if (cur < sisa(m)) { cart[id] = cur + 1; renderCatalog(); updateCartCount(); }
      });
    });
    box.querySelectorAll(".qty-dec").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.closest(".stepper").dataset.id;
        const cur = cart[id] || 0;
        if (cur > 0) { cart[id] = cur - 1; if (cart[id] === 0) delete cart[id]; renderCatalog(); updateCartCount(); }
      });
    });
  }

  function cartTotalQty() {
    return Object.values(cart).reduce((s, q) => s + q, 0);
  }
  function cartTotalNilai() {
    return Object.entries(cart).reduce((s, [id, q]) => s + q * hargaFinal(itemById(id)), 0);
  }
  function updateCartCount() {
    document.getElementById("cartCount").textContent = cartTotalQty();
  }

  // ---------- STEP 3: Keranjang ----------
  function renderCart() {
    const box = document.getElementById("cartList");
    const ids = Object.keys(cart);
    if (ids.length === 0) {
      box.innerHTML = '<div class="cart-empty">Keranjang masih kosong. Pilih barang titipan dulu, ya.</div>';
      document.getElementById("cartTotalPreview").textContent = "";
      document.getElementById("btnStep3Next").disabled = true;
      return;
    }
    box.innerHTML = ids.map((id) => {
      const m = itemById(id);
      const q = cart[id];
      const harga = hargaFinal(m);
      return (
        '<div class="cart-item">' +
          '<div class="cart-photo"><img src="' + m.foto + '" alt="' + m.nama + '"></div>' +
          '<div class="cart-info">' +
            '<div class="cart-name">' + m.nama + '</div>' +
            '<div class="cart-harga">' + q + ' ' + m.satuan + ' &times; ' + rupiah(harga) + ' = ' + rupiah(q * harga) + '</div>' +
          '</div>' +
          '<button type="button" class="cart-remove" data-id="' + id + '">Hapus</button>' +
        '</div>'
      );
    }).join("");
    document.getElementById("cartTotalPreview").innerHTML =
      cartTotalQty() + " barang &middot; Total <b>" + rupiah(cartTotalNilai()) + "</b>";
    document.getElementById("btnStep3Next").disabled = false;

    box.querySelectorAll(".cart-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete cart[btn.dataset.id];
        renderCart();
        updateCartCount();
      });
    });
  }

  // ---------- STEP 4: Ringkasan ----------
  function renderSummary() {
    const total = cartTotalNilai();
    const dp = Math.round(total / 2);
    const rows = Object.entries(cart).map(([id, q]) => {
      const m = itemById(id);
      const harga = hargaFinal(m);
      return row(m.nama, q + " " + m.satuan + " = " + rupiah(q * harga));
    }).join("");
    document.getElementById("summaryBox").innerHTML =
      rows +
      row("Total Titipan", rupiah(total), true) +
      '<div class="summary-row"><span>DP 50% (dibayar sekarang)</span><span>' + rupiah(dp) + '</span><span class="ket"></span></div>';
  }
  function row(label, value, total) {
    return '<div class="summary-row' + (total ? " total" : "") + '"><span>' + label + '</span><span>' + value + '</span></div>';
  }

  function buildWaMessage(kode) {
    const trip = tripById(tripAktif);
    const total = cartTotalNilai();
    const dp = Math.round(total / 2);
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    const items = Object.entries(cart).map(([id, q]) => {
      const m = itemById(id);
      return "- " + m.nama + " x" + q + " " + m.satuan + " = " + rupiah(q * hargaFinal(m));
    }).join("\n");

    return (
      "Halo Jejak Titip, saya mau titip dari trip " + trip.negara + " (" + trip.kota + "):\n" +
      items + "\n" +
      "Total: " + rupiah(total) + "\n" +
      "DP 50%: " + rupiah(dp) + "\n" +
      "Kode pesanan: " + kode + "\n" +
      "Nama: " + nama + "\n" +
      "No. HP: " + tel + "\n" +
      "(Pesan contoh dari demo, bukan titipan sungguhan)"
    );
  }

  function kodeBerikutnya() {
    const n = PESANAN_AWAL.length + getExtraOrders().length + 1;
    return "JT-" + String(n).padStart(4, "0");
  }

  function simpanPesanan(kode) {
    const extraTerjual = getExtraTerjual();
    Object.entries(cart).forEach(([id, q]) => {
      extraTerjual[id] = (extraTerjual[id] || 0) + q;
    });
    setExtraTerjual(extraTerjual);

    const extraOrders = getExtraOrders();
    extraOrders.push({
      kode: kode,
      nama: document.getElementById("inNama").value.trim(),
      telp: document.getElementById("inTel").value.trim(),
      tripId: tripAktif,
      items: Object.entries(cart).map(([id, q]) => ({ itemId: id, jumlah: q })),
      status: "dp",
      waktu: isoLocal(new Date()),
    });
    localStorage.setItem(LS_ORDERS, JSON.stringify(extraOrders));
  }

  // ---------- Events ----------
  document.getElementById("btnOpenCart").addEventListener("click", (e) => {
    e.preventDefault();
    if (!tripAktif) { showToast("Pilih trip dan barang dulu, ya"); return; }
    renderCart();
    goStep(3);
  });
  document.getElementById("btnLihatKeranjangBawah").addEventListener("click", () => { renderCart(); goStep(3); });
  document.getElementById("btnBackTrip").addEventListener("click", () => { renderTripList(); goStep(1); });
  document.getElementById("btnBackCatalog").addEventListener("click", () => { renderCatalog(); goStep(2); });
  document.getElementById("btnStep3Next").addEventListener("click", () => { renderSummary(); goStep(4); });
  document.getElementById("btnStep4Back").addEventListener("click", () => goStep(3));

  function checkContact() {
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    document.getElementById("btnKirimWA").disabled = !(nama && tel);
  }
  document.getElementById("inNama").addEventListener("input", checkContact);
  document.getElementById("inTel").addEventListener("input", checkContact);

  document.getElementById("btnKirimWA").addEventListener("click", () => {
    const kode = kodeBerikutnya();
    const msg = buildWaMessage(kode);
    simpanPesanan(kode);

    document.getElementById("waPreview").textContent = msg;
    const url = "https://wa.me/" + NOMOR_WA_JEJAK + "?text=" + encodeURIComponent(msg);
    const box = document.getElementById("step5").querySelector(".confirm-box");
    const old = box.querySelector("a.btn.wa");
    if (old) old.remove();
    const linkNote = document.createElement("a");
    linkNote.href = url;
    linkNote.target = "_blank";
    linkNote.rel = "noopener";
    linkNote.className = "btn wa";
    linkNote.style.marginTop = "12px";
    linkNote.textContent = "Buka di WhatsApp";
    box.appendChild(linkNote);

    goStep(5);
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    Object.keys(cart).forEach((k) => delete cart[k]);
    tripAktif = null;
    document.getElementById("inNama").value = "";
    document.getElementById("inTel").value = "";
    updateCartCount();
    renderHeroInfo();
    renderTripList();
    goStep(1);
  });

  renderHeroInfo();
  renderTripList();
  updateCartCount();
})();
