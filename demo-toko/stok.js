if (requireRole("pemilik")) {
  let stock = getStock();
  const filterCat = document.getElementById("filterCat");
  CATEGORIES.forEach(c => { const o = document.createElement("option"); o.value = c; o.textContent = c; filterCat.appendChild(o); });
  const mProduct = document.getElementById("mProduct");
  PRODUCTS.forEach(p => { const o = document.createElement("option"); o.value = p.id; o.textContent = p.name; mProduct.appendChild(o); });
  const mSupplier = document.getElementById("mSupplier");
  SUPPLIERS.forEach(s => { const o = document.createElement("option"); o.value = s; o.textContent = s; mSupplier.appendChild(o); });

  function renderStok() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    const cat = filterCat.value;
    const onlyLow = document.getElementById("onlyLow").checked;
    const body = document.getElementById("stokBody");
    body.innerHTML = "";
    PRODUCTS.filter(p => (!cat || p.cat === cat) && (!q || p.name.toLowerCase().includes(q)))
      .filter(p => !onlyLow || stock[p.id] <= p.min)
      .forEach(p => {
        const s = stock[p.id];
        const low = s <= p.min;
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${p.name}</td><td>${p.cat}</td><td>${s}</td><td>${p.unit}</td><td>${rupiah(p.buy)}</td><td>${rupiah(p.sell)}</td>
          <td><span class="badge ${low ? "low" : "ok"}">${s <= 0 ? "Habis" : low ? "Stok Menipis" : "Aman"}</span></td>`;
        body.appendChild(tr);
      });
  }
  document.getElementById("search").addEventListener("input", renderStok);
  filterCat.addEventListener("change", renderStok);
  document.getElementById("onlyLow").addEventListener("change", renderStok);

  function renderMutasi() {
    const body = document.getElementById("mutasiBody");
    body.innerHTML = "";
    getMutasi().slice(0, 40).forEach(m => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${fmtTgl(m.date)}</td><td><span class="badge ${m.type === "Masuk" ? "in" : "out"}">${m.type}</span></td><td>${m.product}</td><td>${m.type === "Masuk" ? "+" : "-"}${m.qty}</td><td>${m.note}</td>`;
      body.appendChild(tr);
    });
  }

  const masukModal = document.getElementById("masukModal");
  document.getElementById("btnBarangMasuk").addEventListener("click", () => masukModal.classList.add("on"));
  document.getElementById("closeMasuk").addEventListener("click", () => masukModal.classList.remove("on"));
  document.getElementById("btnSimpanMasuk").addEventListener("click", () => {
    const pid = Number(mProduct.value);
    const qty = Number(document.getElementById("mQty").value);
    if (!qty || qty <= 0) { showToast("Isi jumlah dulu"); return; }
    stock[pid] += qty;
    setStock(stock);
    const p = PRODUCTS.find(x => x.id === pid);
    const mutasi = getMutasi();
    mutasi.unshift({ id: "in" + Date.now(), date: todayStr(0), type: "Masuk", product: p.name, qty, note: "Dari " + mSupplier.value });
    setMutasi(mutasi);
    masukModal.classList.remove("on");
    document.getElementById("mQty").value = "";
    showToast("Barang masuk dicatat");
    renderStok(); renderMutasi();
  });

  renderStok(); renderMutasi();
}
