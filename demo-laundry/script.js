(function () {
  function renderHasil(kode) {
    const card = document.getElementById("hasilCard");
    const rec = cariCucian(kode);
    if (!rec) {
      card.style.display = "block";
      card.innerHTML = '<div class="empty-note">Nomor nota tidak ditemukan. Cek kembali kode pada nota.</div>';
      return;
    }
    const curIdx = STATUS_URUT.indexOf(rec.status);
    card.style.display = "block";
    card.innerHTML =
      '<h2>Nota ' + rec.kode + '</h2>' +
      '<p class="sub">' + rec.nama + '</p>' +
      '<div class="status-track" id="track"></div>' +
      '<div class="summary-row"><span>Cucian</span><span>' + rec.labelItem + '</span></div>' +
      '<div class="summary-row"><span>Total</span><span>' + rupiah(rec.total) + '</span></div>' +
      '<div class="summary-row total"><span>Estimasi Selesai</span><span>' + fmtTanggalJam(rec.estimasiSelesai) + '</span></div>' +
      (rec.status === "siap" ? '<div class="siap-note">Cucian sudah bisa diambil di toko.</div>' : '');

    const track = document.getElementById("track");
    track.innerHTML = STATUS_URUT.map((s, i) => {
      const cls = i < curIdx ? "done" : i === curIdx ? "current" : "";
      return '<div class="status-step ' + cls + '"><div class="dot">' + STATUS_ICON[s] + '</div><div class="lbl">' + STATUS_LABEL[s] + '</div></div>';
    }).join("");
  }

  document.getElementById("btnCek").addEventListener("click", () => {
    const kode = document.getElementById("inKode").value.trim();
    if (!kode) return;
    renderHasil(kode);
  });
  document.getElementById("inKode").addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("btnCek").click();
  });

  document.getElementById("satuanHarga").innerHTML = SATUAN_ITEMS.map(
    (it) => '<div class="satuan-pill">' + it.nama + ' <b>' + rupiah(it.hargaReguler) + '</b></div>'
  ).join("");
})();
