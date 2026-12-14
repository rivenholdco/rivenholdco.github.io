if (requireRole("admin")) {
  const today = todayStr(0);
  const BADGE = { "Tepat Waktu": "ok", "Terlambat": "late", "Izin": "izin", "Alpa": "bad", "Belum Absen": "wait", "Menunggu": "wait", "Disetujui": "ok", "Ditolak": "bad" };
  document.getElementById("tglHariIni").textContent = fmtHari(today) + ", " + fmtTgl(today);

  function dateRange(mulai, selesai) {
    const out = []; let d = mulai;
    while (d <= selesai) { out.push(d); const nd = new Date(d + "T00:00:00"); nd.setDate(nd.getDate() + 1); d = nd.toISOString().slice(0, 10); }
    return out;
  }

  function renderHariIni() {
    const att = getAtt();
    const izin = getIzin();
    const body = document.getElementById("hadirBody");
    body.innerHTML = "";
    let tepat = 0, terlambat = 0, belum = 0, izinCount = 0;
    EMPLOYEES.forEach(emp => {
      const rec = att.find(a => a.empId === emp.id && a.date === today);
      const status = rec ? rec.status : "Belum Absen";
      if (status === "Tepat Waktu") tepat++; else if (status === "Terlambat") terlambat++; else if (status === "Izin") izinCount++; else belum++;
      const tr = document.createElement("tr");
      tr.innerHTML = "<td>" + emp.name + "</td><td>" + emp.jabatan + "</td><td>" + (rec && rec.jamMasuk ? rec.jamMasuk : "-") + "</td><td>" + (rec && rec.jamPulang ? rec.jamPulang : "-") + "</td>" +
        "<td>" + (rec && rec.jarakMasuk != null ? rec.jarakMasuk + " m" : "-") + "</td><td><span class=\"badge " + BADGE[status] + "\">" + status + "</span></td>";
      body.appendChild(tr);
    });
    document.getElementById("stTepat").textContent = tepat;
    document.getElementById("stTerlambat").textContent = terlambat;
    document.getElementById("stBelum").textContent = belum;
    document.getElementById("stIzin").textContent = izinCount;
  }

  function renderIzin() {
    const izin = getIzin();
    const pendingBox = document.getElementById("izinPendingList");
    const pending = izin.filter(i => i.status === "Menunggu").sort((a, b) => a.mulai.localeCompare(b.mulai));
    pendingBox.innerHTML = pending.length ? "" : '<p class="izin-empty">Tidak ada pengajuan yang menunggu.</p>';
    pending.forEach(iz => {
      const emp = EMPLOYEES.find(e => e.id === iz.empId);
      const card = document.createElement("div");
      card.className = "izin-card";
      card.innerHTML = '<div><div class="nm">' + emp.name + ' &middot; ' + iz.jenis + '</div><div class="meta">' + fmtTgl(iz.mulai) + (iz.mulai !== iz.selesai ? " - " + fmtTgl(iz.selesai) : "") + '</div><div class="alasan">' + iz.alasan + '</div></div>' +
        '<div class="act"><button class="btn sm" data-a="setuju" data-id="' + iz.id + '">Setujui</button><button class="btn sm danger" data-a="tolak" data-id="' + iz.id + '">Tolak</button></div>';
      pendingBox.appendChild(card);
    });
    pendingBox.querySelectorAll("button[data-a]").forEach(b => b.addEventListener("click", () => prosesIzin(b.dataset.id, b.dataset.a)));

    const riwayatBox = document.getElementById("izinRiwayatList");
    const riwayat = izin.filter(i => i.status !== "Menunggu").sort((a, b) => b.diajukan.localeCompare(a.diajukan)).slice(0, 10);
    riwayatBox.innerHTML = riwayat.length ? "" : '<p class="izin-empty">Belum ada riwayat.</p>';
    riwayat.forEach(iz => {
      const emp = EMPLOYEES.find(e => e.id === iz.empId);
      const card = document.createElement("div");
      card.className = "izin-card";
      card.innerHTML = '<div><div class="nm">' + emp.name + ' &middot; ' + iz.jenis + '</div><div class="meta">' + fmtTgl(iz.mulai) + (iz.mulai !== iz.selesai ? " - " + fmtTgl(iz.selesai) : "") + '</div><div class="alasan">' + iz.alasan + '</div></div><span class="badge ' + BADGE[iz.status] + '">' + iz.status + '</span>';
      riwayatBox.appendChild(card);
    });
  }

  function prosesIzin(id, aksi) {
    const izin = getIzin();
    const iz = izin.find(i => i.id === id);
    if (!iz) return;
    iz.status = aksi === "setuju" ? "Disetujui" : "Ditolak";
    setIzin(izin);
    if (aksi === "setuju") {
      const att = getAtt();
      dateRange(iz.mulai, iz.selesai).filter(d => d <= today).forEach(d => {
        const idx = att.findIndex(a => a.empId === iz.empId && a.date === d);
        const rec = { id: idx >= 0 ? att[idx].id : "a" + Date.now() + d, empId: iz.empId, date: d, status: "Izin", jamMasuk: null, jamPulang: null, jarakMasuk: null, jarakPulang: null, fotoMasuk: null, fotoPulang: null };
        if (idx >= 0) att[idx] = rec; else att.push(rec);
      });
      setAtt(att);
    }
    showToast(aksi === "setuju" ? "Pengajuan disetujui" : "Pengajuan ditolak");
    renderIzin(); renderHariIni(); renderRekap();
  }

  function computeRekap() {
    const att = getAtt();
    return EMPLOYEES.map(emp => {
      const recs = att.filter(a => a.empId === emp.id);
      const hadir = recs.filter(r => r.status === "Tepat Waktu").length;
      const terlambat = recs.filter(r => r.status === "Terlambat").length;
      const izin = recs.filter(r => r.status === "Izin").length;
      const alpa = recs.filter(r => r.status === "Alpa").length;
      const total = recs.length;
      const pct = total ? Math.round((hadir + terlambat) / total * 100) : 0;
      return { emp, hadir, terlambat, izin, alpa, pct };
    });
  }

  let rekapRows = [];
  function renderRekap() {
    rekapRows = computeRekap();
    document.getElementById("rekapBulanLabel").textContent = new Date(today + "T00:00:00").toLocaleDateString("id-ID", { month: "long", year: "numeric" });
    const body = document.getElementById("rekapBody");
    body.innerHTML = "";
    rekapRows.forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = "<td>" + r.emp.name + "</td><td>" + r.emp.jabatan + "</td><td>" + r.hadir + "</td><td>" + r.terlambat + "</td><td>" + r.izin + "</td><td>" + r.alpa + "</td><td>" + r.pct + "%</td>";
      body.appendChild(tr);
    });
  }

  document.getElementById("btnUnduhExcel").addEventListener("click", () => {
    const header = ["Nama", "Jabatan", "Hadir", "Terlambat", "Izin/Cuti", "Alpa", "% Kehadiran"];
    const rows = rekapRows.map(r => [r.emp.name, r.emp.jabatan, r.hadir, r.terlambat, r.izin, r.alpa, r.pct + "%"]);
    const nama = "rekap-absensi-" + today;
    if (typeof XLSX !== "undefined") {
      const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
      ws["!cols"] = [{ wch: 20 }, { wch: 14 }, { wch: 8 }, { wch: 10 }, { wch: 10 }, { wch: 8 }, { wch: 12 }];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Rekap");
      XLSX.writeFile(wb, nama + ".xlsx");
      showToast("Rekap diunduh (Excel)");
    } else {
      const lines = [header.join(";"), ...rows.map(r => r.join(";"))];
      const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = nama + ".csv"; a.click();
      showToast("Rekap diunduh (CSV)");
    }
  });

  renderHariIni(); renderIzin(); renderRekap();
}
