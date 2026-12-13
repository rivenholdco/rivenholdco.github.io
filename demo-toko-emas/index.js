(function () {
  const hargaEmas = Object.assign({}, HARGA_EMAS_DEFAULT);
  let jenisFilter = "Semua";
  let statusFilter = "Semua";

  function renderPriceSummary() {
    const box = document.getElementById("priceSummary");
    box.innerHTML = KADAR_LIST.map((k) =>
      '<div class="price-tile"><div class="k">' + k + '</div><div class="v">' + rupiah(hargaEmas[k]) + '</div></div>'
    ).join("");
  }

  function renderPriceForm() {
    const box = document.getElementById("priceForm");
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
        renderPriceSummary();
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
    renderChips("filterStatus", ["Semua", "Tersedia", "Terjual"], statusFilter, (opt) => {
      statusFilter = opt;
      renderFilters();
      renderItemList();
    });
  }

  function renderItemList() {
    const box = document.getElementById("itemList");
    const list = ITEMS.filter(
      (it) => (jenisFilter === "Semua" || it.jenis === jenisFilter) && (statusFilter === "Semua" || STATUS_LABEL[it.status] === statusFilter)
    );
    if (!list.length) {
      box.innerHTML = '<div class="empty-note">Tidak ada item yang cocok dengan filter ini.</div>';
      return;
    }
    box.innerHTML = list.map((it) => {
      const harga = hargaJualItem(it, hargaEmas);
      return (
        '<div class="item-card" data-kode="' + it.kode + '">' +
          '<div class="thumb">' +
            '<img src="' + PHOTO_JENIS[it.jenis] + '" alt="' + it.jenis + ' ' + it.kadar + '">' +
            '<span class="badge ' + it.status + '">' + STATUS_LABEL[it.status] + '</span>' +
          '</div>' +
          '<div class="body">' +
            '<div class="kode">' + it.kode + '</div>' +
            '<div class="nama">' + it.jenis + ' ' + it.kadar + ' &middot; ' + it.berat + ' gram</div>' +
            '<div class="harga">' + rupiah(harga) + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
    box.querySelectorAll(".item-card").forEach((row) => {
      row.addEventListener("click", () => openDetail(row.dataset.kode));
    });
  }

  function openDetail(kode) {
    const it = ITEMS.find((i) => i.kode === kode);
    const harga = hargaJualItem(it, hargaEmas);
    document.getElementById("detailNama").textContent = it.jenis + " " + it.kadar + " (" + it.kode + ")";
    document.getElementById("detailBody").innerHTML =
      '<img src="' + PHOTO_JENIS[it.jenis] + '" alt="' + it.jenis + '" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:var(--radius);margin-bottom:12px;">' +
      row("Status", '<span class="badge ' + it.status + '">' + STATUS_LABEL[it.status] + '</span>') +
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

  document.getElementById("btnUbahHarga").addEventListener("click", () => {
    renderPriceForm();
    document.getElementById("priceOverlay").classList.add("on");
  });
  document.getElementById("btnClosePrice").addEventListener("click", () => {
    document.getElementById("priceOverlay").classList.remove("on");
  });

  renderPriceSummary();
  renderFilters();
  renderItemList();
})();
