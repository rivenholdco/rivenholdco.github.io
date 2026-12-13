(function () {
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const HARI = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];

  const state = { item: null, varian: null, start: null, end: null };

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

  function goStep(n) {
    document.querySelectorAll(".step").forEach((s) => s.classList.remove("active"));
    document.getElementById("step" + n).classList.add("active");
    document.querySelectorAll(".progress .bar").forEach((b) => {
      b.classList.toggle("on", Number(b.dataset.step) <= n);
    });
  }

  function isBookedOn(item, iso) {
    return item.booked.some((r) => iso >= r.dari && iso <= r.sampai);
  }

  function hasBookedBetween(item, startIso, endIso) {
    let d = new Date(startIso + "T00:00:00");
    const end = new Date(endIso + "T00:00:00");
    while (d <= end) {
      const iso = isoLocal(d);
      if (isBookedOn(item, iso)) return true;
      d.setDate(d.getDate() + 1);
    }
    return false;
  }

  // ---------- STEP 1: Katalog ----------
  function renderCatalog() {
    const box = document.getElementById("catalogList");
    box.innerHTML = "";
    ITEMS.forEach((item) => {
      const el = document.createElement("div");
      el.className = "cat-item";
      el.innerHTML =
        '<div class="cat-photo">' + item.icon + '</div>' +
        '<div class="cat-info">' +
          '<div class="cat-name">' + item.nama + '</div>' +
          '<div class="cat-kat">' + item.kategori + '</div>' +
          '<div class="cat-varian">Varian: ' + item.varian.join(", ") + '</div>' +
          '<div class="cat-foot">' +
            '<span class="cat-harga">' + rupiah(item.hargaPerHari) + ' <span>/hari</span></span>' +
            '<span class="cat-cta">Cek tanggal &rarr;</span>' +
          '</div>' +
        '</div>';
      el.addEventListener("click", () => openDetail(item));
      box.appendChild(el);
    });
  }

  function openDetail(item) {
    state.item = item;
    state.varian = item.varian[0];
    state.start = null;
    state.end = null;

    document.getElementById("itemDetailBox").innerHTML =
      '<div class="item-detail-head">' +
        '<div class="cat-photo">' + item.icon + '</div>' +
        '<div>' +
          '<h2>' + item.nama + '</h2>' +
          '<div class="cat-kat">' + item.kategori + ' &middot; ' + rupiah(item.hargaPerHari) + '/hari</div>' +
        '</div>' +
      '</div>';

    const varBox = document.getElementById("varianList");
    varBox.innerHTML = '<div class="chip-row"></div>';
    const row = varBox.querySelector(".chip-row");
    item.varian.forEach((v) => {
      const chip = document.createElement("div");
      chip.className = "chip" + (v === state.varian ? " selected" : "");
      chip.textContent = v;
      chip.addEventListener("click", () => {
        state.varian = v;
        row.querySelectorAll(".chip").forEach((c) => c.classList.remove("selected"));
        chip.classList.add("selected");
      });
      row.appendChild(chip);
    });

    renderCalendar();
    updateCalPicked();
    document.getElementById("btnStep2Next").disabled = true;
    goStep(2);
  }

  // ---------- Kalender ----------
  function renderCalendar() {
    const item = state.item;
    const box = document.getElementById("calendarBox");
    box.innerHTML = "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let m = 0; m < 2; m++) {
      const first = new Date(today.getFullYear(), today.getMonth() + m, 1);
      const monthEl = document.createElement("div");
      monthEl.className = "cal-month";
      monthEl.innerHTML =
        '<div class="cal-title">' + BULAN[first.getMonth()] + " " + first.getFullYear() + '</div>' +
        '<div class="cal-grid cal-dow-row"></div>' +
        '<div class="cal-grid cal-days"></div>';
      box.appendChild(monthEl);

      const dowRow = monthEl.querySelector(".cal-dow-row");
      HARI.forEach((h) => {
        const d = document.createElement("div");
        d.className = "cal-dow";
        d.textContent = h;
        dowRow.appendChild(d);
      });

      const daysGrid = monthEl.querySelector(".cal-days");
      const startPad = first.getDay();
      for (let i = 0; i < startPad; i++) {
        const pad = document.createElement("div");
        pad.className = "cal-day pad";
        daysGrid.appendChild(pad);
      }
      const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (let day = 1; day <= daysInMonth; day++) {
        const dateObj = new Date(first.getFullYear(), first.getMonth(), day);
        const iso = isoLocal(dateObj);
        const cell = document.createElement("div");
        cell.className = "cal-day";
        cell.textContent = day;
        cell.dataset.iso = iso;

        if (dateObj < today) {
          cell.classList.add("past");
        } else if (isBookedOn(item, iso)) {
          cell.classList.add("booked");
        } else {
          cell.addEventListener("click", () => pickDate(iso));
        }
        daysGrid.appendChild(cell);
      }
    }
    paintSelection();
  }

  function paintSelection() {
    document.querySelectorAll(".cal-day[data-iso]").forEach((cell) => {
      cell.classList.remove("sel-start", "sel-end", "in-range");
      const iso = cell.dataset.iso;
      if (state.start && iso === state.start) cell.classList.add("sel-start");
      if (state.end && iso === state.end) cell.classList.add("sel-end");
      if (state.start && state.end && iso > state.start && iso < state.end) cell.classList.add("in-range");
    });
  }

  function pickDate(iso) {
    const item = state.item;
    if (!state.start || (state.start && state.end)) {
      state.start = iso;
      state.end = null;
    } else if (iso <= state.start) {
      state.start = iso;
      state.end = null;
    } else if (hasBookedBetween(item, state.start, iso)) {
      state.start = iso;
      state.end = null;
    } else {
      state.end = iso;
    }
    paintSelection();
    updateCalPicked();
  }

  function updateCalPicked() {
    const el = document.getElementById("calPicked");
    const next = document.getElementById("btnStep2Next");
    if (state.start && state.end) {
      const hari = diffDays(state.start, state.end);
      el.textContent = "Ambil: " + fmtTanggal(state.start) + "  →  Kembali: " + fmtTanggal(state.end) + " (" + hari + " hari)";
      next.disabled = false;
    } else if (state.start) {
      el.textContent = "Ambil: " + fmtTanggal(state.start) + "  →  klik tanggal kembali";
      next.disabled = true;
    } else {
      el.textContent = "Belum ada tanggal dipilih.";
      next.disabled = true;
    }
  }

  // ---------- STEP 3: Ringkasan ----------
  function renderSummary() {
    const item = state.item;
    const hari = diffDays(state.start, state.end);
    const hargaSewa = hari * item.hargaPerHari;
    const dp = Math.round(hargaSewa / 2);
    const deposit = item.deposit;
    const totalSekarang = dp + deposit;

    document.getElementById("summaryBox").innerHTML =
      row("Item", item.nama + " (" + state.varian + ")") +
      row("Ambil", fmtTanggal(state.start)) +
      row("Kembali", fmtTanggal(state.end)) +
      row("Lama Sewa", hari + " hari") +
      row("Harga Sewa", rupiah(hargaSewa) + ketTag(hari + " hari × " + rupiah(item.hargaPerHari))) +
      row("DP (50%)", rupiah(dp)) +
      row("Deposit / Jaminan", rupiah(deposit) + ketTag("dikembalikan saat barang kembali utuh")) +
      row("Total Dibayar Sekarang", rupiah(totalSekarang), true);
  }

  function row(label, value, total) {
    return '<div class="summary-row' + (total ? " total" : "") + '"><span>' + label + '</span><span>' + value + '</span></div>';
  }
  function ketTag(text) {
    return '<span class="ket">' + text + '</span>';
  }

  function buildWaMessage() {
    const item = state.item;
    const hari = diffDays(state.start, state.end);
    const hargaSewa = hari * item.hargaPerHari;
    const dp = Math.round(hargaSewa / 2);
    const deposit = item.deposit;
    const totalSekarang = dp + deposit;
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();

    return (
      "Halo Laras, saya mau pesan sewa:\n" +
      "Item: " + item.nama + " (Varian " + state.varian + ")\n" +
      "Tanggal ambil: " + fmtTanggal(state.start) + "\n" +
      "Tanggal kembali: " + fmtTanggal(state.end) + "\n" +
      "Lama sewa: " + hari + " hari\n" +
      "Harga sewa: " + rupiah(hargaSewa) + "\n" +
      "DP (50%): " + rupiah(dp) + "\n" +
      "Deposit (jaminan, dikembalikan): " + rupiah(deposit) + "\n" +
      "Total dibayar sekarang: " + rupiah(totalSekarang) + "\n" +
      "Nama: " + nama + "\n" +
      "No. HP: " + tel + "\n" +
      "(Pesan contoh dari demo, bukan pesanan sungguhan)"
    );
  }

  // ---------- Events ----------
  document.getElementById("btnBackCatalog").addEventListener("click", () => goStep(1));
  document.getElementById("btnStep2Next").addEventListener("click", () => {
    renderSummary();
    goStep(3);
  });
  document.getElementById("btnStep3Back").addEventListener("click", () => goStep(2));

  function checkContact() {
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    document.getElementById("btnKirimWA").disabled = !(nama && tel);
  }
  document.getElementById("inNama").addEventListener("input", checkContact);
  document.getElementById("inTel").addEventListener("input", checkContact);

  document.getElementById("btnKirimWA").addEventListener("click", () => {
    const msg = buildWaMessage();
    const url = "https://wa.me/" + NOMOR_WA_TOKO + "?text=" + encodeURIComponent(msg);
    document.getElementById("waPreview").textContent = msg;
    const linkNote = document.createElement("a");
    linkNote.href = url;
    linkNote.target = "_blank";
    linkNote.rel = "noopener";
    linkNote.className = "btn wa";
    linkNote.style.marginTop = "12px";
    linkNote.textContent = "Buka di WhatsApp";
    const box = document.getElementById("step4").querySelector(".confirm-box");
    const old = box.querySelector("a.btn.wa");
    if (old) old.remove();
    box.appendChild(linkNote);
    goStep(4);
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    state.item = null;
    state.start = null;
    state.end = null;
    document.getElementById("inNama").value = "";
    document.getElementById("inTel").value = "";
    goStep(1);
  });

  renderCatalog();
})();
