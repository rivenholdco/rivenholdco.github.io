(function () {
  let filter = "semua";

  function renderRekap() {
    const all = loadCucian();
    const today = todayStr();
    const hariIni = all.filter((c) => tanggalBagian(c.dibuat) === today);
    const pendapatan = hariIni.reduce((s, c) => s + c.total, 0);

    document.getElementById("rekapGrid").innerHTML =
      tile(hariIni.length, "Nota Hari Ini") +
      tile(rupiah(pendapatan), "Pendapatan Hari Ini") +
      tile(all.filter((c) => c.status === "siap").length, "Siap Diambil");
  }
  function tile(num, lbl) {
    return '<div class="rekap-tile"><div class="num">' + num + '</div><div class="lbl">' + lbl + '</div></div>';
  }

  function renderTabs() {
    const all = loadCucian();
    const tabs = [["semua", "Semua"]].concat(STATUS_URUT.map((s) => [s, STATUS_LABEL[s]]));
    document.getElementById("tabRow").innerHTML = tabs.map(([key, label]) => {
      const n = key === "semua" ? all.length : all.filter((c) => c.status === key).length;
      return '<div class="tab-btn' + (filter === key ? " active" : "") + '" data-key="' + key + '">' + label + " (" + n + ")</div>";
    }).join("");
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filter = btn.dataset.key;
        render();
      });
    });
  }

  function renderList() {
    const list = loadCucian()
      .filter((c) => filter === "semua" || c.status === filter)
      .sort((a, b) => new Date(b.dibuat) - new Date(a.dibuat));

    const tbody = document.getElementById("tbodyCuci");
    const cards = document.getElementById("cuciCards");

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="7"><div class="empty-note">Tidak ada cucian pada status ini.</div></td></tr>';
      cards.innerHTML = '<div class="empty-note">Tidak ada cucian pada status ini.</div>';
      return;
    }

    tbody.innerHTML = list.map(rowTable).join("");
    cards.innerHTML = list.map(rowCard).join("");

    document.querySelectorAll("[data-lanjut]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = nextStatus(btn.dataset.status);
        if (next) {
          setStatusCucian(btn.dataset.lanjut, next);
          render();
        }
      });
    });
  }

  function aksiBtn(c) {
    const next = nextStatus(c.status);
    if (!next) return "";
    return '<button class="btn small" data-lanjut="' + c.kode + '" data-status="' + c.status + '">Lanjut ke ' + STATUS_LABEL[next] + '</button>';
  }

  function rowTable(c) {
    return "<tr><td>" + c.kode + "</td><td>" + c.nama + "<br><span class=\"empty-note\">" + c.telp + "</span></td><td>" + c.labelItem +
      "</td><td>" + rupiah(c.total) + "</td><td>" + fmtTanggalJam(c.estimasiSelesai) + "</td><td><span class=\"badge " + c.status + "\">" + STATUS_LABEL[c.status] + "</span></td><td>" + aksiBtn(c) + "</td></tr>";
  }

  function rowCard(c) {
    return '<div class="cuci-card"><div class="cuci-card-top"><strong>' + c.kode + '</strong><span class="cuci-card-nilai">' + rupiah(c.total) + '</span></div>' +
      '<div class="cuci-card-row"><span>' + c.nama + '</span><span class="badge ' + c.status + '">' + STATUS_LABEL[c.status] + '</span></div>' +
      '<div class="cuci-card-row"><span>' + c.labelItem + '</span><span>' + fmtTanggalJam(c.estimasiSelesai) + '</span></div>' +
      (aksiBtn(c) ? '<div style="margin-top:8px;">' + aksiBtn(c) + '</div>' : '') +
      '</div>';
  }

  function render() {
    renderRekap();
    renderTabs();
    renderList();
  }

  render();
})();
