(function () {
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const LS_TERJUAL = "ranum_terjual_extra";
  const LS_ORDERS = "ranum_orders_extra";

  const cart = {}; // menuId -> jumlah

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

  function getExtraTerjual() {
    try { return JSON.parse(localStorage.getItem(LS_TERJUAL)) || {}; } catch (e) { return {}; }
  }
  function setExtraTerjual(obj) {
    localStorage.setItem(LS_TERJUAL, JSON.stringify(obj));
  }
  function getExtraOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS)) || []; } catch (e) { return []; }
  }

  function terjual(menu) {
    const extra = getExtraTerjual();
    return menu.terjualAwal + (extra[menu.id] || 0);
  }
  function sisa(menu) {
    return Math.max(0, menu.kuota - terjual(menu));
  }

  function goStep(n) {
    document.querySelectorAll(".step").forEach((s) => s.classList.remove("active"));
    document.getElementById("step" + n).classList.add("active");
    document.querySelectorAll(".progress .bar").forEach((b) => {
      b.classList.toggle("on", Number(b.dataset.step) <= n);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  // ---------- Header / hero info ----------
  function renderHeroInfo() {
    const now = new Date(); now.setHours(0,0,0,0);
    const tutup = new Date(PO_INFO.tanggalTutup + "T00:00:00");
    const hariLagi = Math.max(0, Math.round((tutup - now) / 86400000));
    document.getElementById("countdownChip").textContent =
      hariLagi > 0 ? "Tutup PO dalam " + hariLagi + " hari lagi" : "Hari terakhir PO!";
    document.getElementById("statSisaTotal").textContent =
      MENU.reduce((s, m) => s + sisa(m), 0);
    document.getElementById("statMenu").textContent = MENU.length;
    document.getElementById("statTutup").textContent = fmtTanggal(PO_INFO.tanggalTutup).split(" ").slice(0,2).join(" ");
    document.getElementById("poBatchLabel").textContent = PO_INFO.batch;
    document.getElementById("poCatatan").textContent =
      PO_INFO.catatan + " Tutup PO: " + fmtTanggal(PO_INFO.tanggalTutup) + ".";
  }

  // ---------- STEP 1: Katalog ----------
  function renderCatalog() {
    const box = document.getElementById("catalogList");
    box.innerHTML = "";
    MENU.forEach((m) => {
      const s = sisa(m);
      const pct = Math.round((terjual(m) / m.kuota) * 100);
      const habis = s <= 0;
      const qty = cart[m.id] || 0;

      const el = document.createElement("div");
      el.className = "cat-item";
      el.innerHTML =
        '<div class="cat-photo"><img src="' + m.foto + '" alt="' + m.nama + '" loading="lazy"></div>' +
        '<div class="cat-info">' +
          '<div class="cat-name">' + m.nama + '</div>' +
          '<div class="cat-kat">' + m.kategori + ' &middot; ' + m.satuan + '</div>' +
          '<div class="cat-varian">' + m.deskripsi + '</div>' +
          '<div class="cat-foot">' +
            '<span class="cat-harga">' + rupiah(m.harga) + '<span> /' + m.satuan + '</span></span>' +
          '</div>' +
          '<div class="quota-wrap">' +
            '<div class="quota-bar"><span style="width:' + Math.min(100, pct) + '%"></span></div>' +
            '<div class="quota-label' + (habis ? ' habis' : '') + '">' +
              (habis ? "Kuota batch ini habis" : "Sisa " + s + " dari " + m.kuota + " slot") +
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
        const m = menuById(id);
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
    return Object.entries(cart).reduce((s, [id, q]) => s + q * menuById(id).harga, 0);
  }
  function updateCartCount() {
    document.getElementById("cartCount").textContent = cartTotalQty();
  }

  // ---------- STEP 2: Keranjang ----------
  function renderCart() {
    const box = document.getElementById("cartList");
    const ids = Object.keys(cart);
    if (ids.length === 0) {
      box.innerHTML = '<div class="cart-empty">Keranjang masih kosong. Pilih menu dulu, ya.</div>';
      document.getElementById("cartTotalPreview").textContent = "";
      document.getElementById("btnStep2Next").disabled = true;
      return;
    }
    box.innerHTML = ids.map((id) => {
      const m = menuById(id);
      const q = cart[id];
      return (
        '<div class="cart-item">' +
          '<div class="cart-photo"><img src="' + m.foto + '" alt="' + m.nama + '"></div>' +
          '<div class="cart-info">' +
            '<div class="cart-name">' + m.nama + '</div>' +
            '<div class="cart-harga">' + q + ' ' + m.satuan + ' &times; ' + rupiah(m.harga) + ' = ' + rupiah(q * m.harga) + '</div>' +
          '</div>' +
          '<button type="button" class="cart-remove" data-id="' + id + '">Hapus</button>' +
        '</div>'
      );
    }).join("");
    document.getElementById("cartTotalPreview").innerHTML =
      cartTotalQty() + " item &middot; Total <b>" + rupiah(cartTotalNilai()) + "</b>";
    document.getElementById("btnStep2Next").disabled = false;

    box.querySelectorAll(".cart-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete cart[btn.dataset.id];
        renderCart();
        updateCartCount();
      });
    });
  }

  // ---------- STEP 3: Ringkasan ----------
  function renderSummary() {
    const total = cartTotalNilai();
    const dp = Math.round(total / 2);
    const rows = Object.entries(cart).map(([id, q]) => {
      const m = menuById(id);
      return row(m.nama, q + " " + m.satuan + " = " + rupiah(q * m.harga));
    }).join("");
    document.getElementById("summaryBox").innerHTML =
      rows +
      row("Total Pesanan", rupiah(total), true) +
      '<div class="summary-row"><span>DP 50% (dibayar sekarang)</span><span>' + rupiah(dp) + '</span><span class="ket"></span></div>';
  }
  function row(label, value, total) {
    return '<div class="summary-row' + (total ? " total" : "") + '"><span>' + label + '</span><span>' + value + '</span></div>';
  }

  function buildWaMessage(kode) {
    const total = cartTotalNilai();
    const dp = Math.round(total / 2);
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    const alamat = document.getElementById("inAlamat").value.trim();
    const items = Object.entries(cart).map(([id, q]) => {
      const m = menuById(id);
      return "- " + m.nama + " x" + q + " " + m.satuan + " = " + rupiah(q * m.harga);
    }).join("\n");

    return (
      "Halo Ranum, saya mau ikut PO " + PO_INFO.batch + ":\n" +
      items + "\n" +
      "Total: " + rupiah(total) + "\n" +
      "DP 50%: " + rupiah(dp) + "\n" +
      "Kode pesanan: " + kode + "\n" +
      "Nama: " + nama + "\n" +
      "No. HP: " + tel + "\n" +
      "Alamat ambil/kirim: " + alamat + "\n" +
      "(Pesan contoh dari demo, bukan pesanan sungguhan)"
    );
  }

  function kodeBerikutnya() {
    const n = PESANAN_AWAL.length + getExtraOrders().length + 1;
    return "PO-" + String(n).padStart(4, "0");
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
      alamat: document.getElementById("inAlamat").value.trim(),
      items: Object.entries(cart).map(([id, q]) => ({ menuId: id, jumlah: q })),
      status: "dp",
      waktu: isoLocal(new Date()),
    });
    localStorage.setItem(LS_ORDERS, JSON.stringify(extraOrders));
  }

  // ---------- Events ----------
  document.getElementById("btnOpenCart").addEventListener("click", (e) => { e.preventDefault(); renderCart(); goStep(2); });
  document.getElementById("btnLihatKeranjangBawah").addEventListener("click", () => { renderCart(); goStep(2); });
  document.getElementById("btnBackCatalog").addEventListener("click", () => { renderCatalog(); goStep(1); });
  document.getElementById("btnStep2Next").addEventListener("click", () => { renderSummary(); goStep(3); });
  document.getElementById("btnStep3Back").addEventListener("click", () => goStep(2));

  function checkContact() {
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    const alamat = document.getElementById("inAlamat").value.trim();
    document.getElementById("btnKirimWA").disabled = !(nama && tel && alamat);
  }
  document.getElementById("inNama").addEventListener("input", checkContact);
  document.getElementById("inTel").addEventListener("input", checkContact);
  document.getElementById("inAlamat").addEventListener("input", checkContact);

  document.getElementById("btnKirimWA").addEventListener("click", () => {
    const kode = kodeBerikutnya();
    const msg = buildWaMessage(kode);
    simpanPesanan(kode);

    document.getElementById("waPreview").textContent = msg;
    const url = "https://wa.me/" + NOMOR_WA_TOKO + "?text=" + encodeURIComponent(msg);
    const box = document.getElementById("step4").querySelector(".confirm-box");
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

    goStep(4);
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    Object.keys(cart).forEach((k) => delete cart[k]);
    document.getElementById("inNama").value = "";
    document.getElementById("inTel").value = "";
    document.getElementById("inAlamat").value = "";
    updateCartCount();
    renderHeroInfo();
    renderCatalog();
    goStep(1);
  });

  renderHeroInfo();
  renderCatalog();
  updateCartCount();
})();
