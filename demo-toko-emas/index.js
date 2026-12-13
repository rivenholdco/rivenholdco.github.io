(function () {
  const hargaEmas = Object.assign({}, HARGA_EMAS_DEFAULT);
  let jenisFilter = "Semua";
  let statusFilter = "Semua";

  function renderPriceGrid() {
    const box = document.getElementById("priceGrid");
    box.innerHTML = KADAR_LIST.map((k) =>
      '<div class="price-field">' +
        '<label>' + k + '</label>' +
        '<div class="prefix-input"><span>Rp</span><input type="text" inputmode="numeric" data-kadar="' + k + '" value="' + hargaEmas[k].toLocaleString("id-ID") + '"></div>' +
      '</div>'
    ).join("");
    box.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const n = Number(inp.value.replace(/\D/g, "")) || 0;
        hargaEmas[inp.dataset.kadar] = n;
        renderItemList();
      });
    });
  }

  function renderChips(containerId, options, current, onPick) {
    const box = document.getElementById(containerId);
    box.innerHTML = "";
    options.forEach((opt) => {
      const chip = document.createElement("div");
      chip.className = "chip" + (opt === current ? " selected" : "");
      chip.textContent = opt;
      chip.addEventListener("click", () => onPick(opt));
      box.appendChild(chip);
    });
  }

  function renderFilters() {
    renderChips("filterJenis", ["Semua", "Cincin", "Kalung", "Gelang"], jenisFilter, (opt) => {
      jenisFilter = opt;
      renderFilters();
      renderItemList();
    });
    renderChips("filterStatus", ["Semua", "ada", "terjual"], statusFilter, (opt) => {
      statusFilter = opt;
      renderFilters();
      renderItemList();
    });
  }

  function renderItemList() {
    const box = document.getElementById("itemList");
    const list = ITEMS.filter(
      (it) => (jenisFilter === "Semua" || it.jenis === jenisFilter) && (statusFilter === "Semua" || it.status === statusFilter)
    );
    if (!list.length) {
      box.innerHTML = '<div class="empty-note">Tidak ada item yang cocok dengan filter ini.</div>';
      return;
    }
    box.innerHTML = list.map((it) => {
      const harga = hargaJualItem(it, hargaEmas);
      return (
        '<div class="item-row" data-kode="' + it.kode + '">' +
          '<div class="photo">' + ICON[it.jenis] + '</div>' +
          '<div class="info">' +
            '<div class="kode">' + it.kode + '</div>' +
            '<div class="nama">' + it.jenis + ' ' + it.kadar + ' &middot; ' + it.berat + ' gram</div>' +
            '<div class="meta"><span class="badge ' + it.status + '">' + (it.status === "ada" ? "Tersedia" : "Terjual") + '</span></div>' +
          '</div>' +
          '<div class="harga">' + rupiah(harga) + '</div>' +
        '</div>'
      );
    }).join("");
    box.querySelectorAll(".item-row").forEach((row) => {
      row.addEventListener("click", () => openDetail(row.dataset.kode));
    });
  }

  function openDetail(kode) {
    const it = ITEMS.find((i) => i.kode === kode);
    const harga = hargaJualItem(it, hargaEmas);
    document.getElementById("detailNama").textContent = it.jenis + " " + it.kadar + " (" + it.kode + ")";
    document.getElementById("detailBody").innerHTML =
      '<div class="photo" style="width:72px;height:72px;font-size:36px;margin-bottom:10px;">' + ICON[it.jenis] + '</div>' +
      row("Status", '<span class="badge ' + it.status + '">' + (it.status === "ada" ? "Tersedia" : "Terjual") + '</span>') +
      row("Berat", it.berat + " gram") +
      row("Kadar", it.kadar) +
      row("Harga emas (" + it.kadar + ")", rupiah(hargaEmas[it.kadar]) + "/gram") +
      row("Ongkos bikin", rupiah(it.ongkosBikin)) +
      row("Harga Jual", rupiah(harga), true);
    document.getElementById("detailOverlay").classList.add("on");
  }

  function row(label, value, total) {
    return '<div class="summary-row' + (total ? " total" : "") + '"><span>' + label + '</span><span>' + value + '</span></div>';
  }

  document.getElementById("btnCloseDetail").addEventListener("click", () => {
    document.getElementById("detailOverlay").classList.remove("on");
  });

  renderPriceGrid();
  renderFilters();
  renderItemList();
})();
