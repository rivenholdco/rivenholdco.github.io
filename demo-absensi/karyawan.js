if (requireRole("karyawan")) {
  const emp = EMPLOYEES.find(e => e.id === getEmpId());
  document.getElementById("empTitle").textContent = "Halo, " + emp.name;
  document.getElementById("empSub").textContent = emp.jabatan + " - " + STORE.name;

  const today = todayStr(0);
  const BADGE = { "Tepat Waktu": "ok", "Terlambat": "late", "Izin": "izin", "Alpa": "bad", "Belum Absen": "wait", "Menunggu": "wait", "Disetujui": "ok", "Ditolak": "bad" };

  function todaysLeave() {
    return getIzin().find(iz => iz.empId === emp.id && iz.status === "Disetujui" && today >= iz.mulai && today <= iz.selesai);
  }
  function todaysAtt() {
    return getAtt().find(a => a.empId === emp.id && a.date === today);
  }

  function renderStatus() {
    const leave = todaysLeave();
    const banner = document.getElementById("leaveBanner");
    const card = document.getElementById("statusCard");
    if (leave) {
      banner.style.display = "block";
      banner.innerHTML = "Hari ini kamu sedang <b>" + leave.jenis + "</b> (disetujui admin). Tidak perlu absen masuk/pulang.";
      card.innerHTML = "";
      return;
    }
    banner.style.display = "none";
    const rec = todaysAtt();
    let big, sub, actions;
    if (!rec) {
      big = "Belum Absen Masuk"; sub = "Jadwal masuk " + JADWAL.jamMasuk + ", toleransi " + JADWAL.toleransiMenit + " menit.";
      actions = '<button class="btn" id="btnAbsenMasuk">Absen Masuk</button>';
    } else if (!rec.jamPulang) {
      big = "Masuk " + rec.jamMasuk + " <span class=\"badge " + BADGE[rec.status] + "\">" + rec.status + "</span>"; sub = "Jangan lupa absen pulang sebelum meninggalkan toko.";
      actions = '<button class="btn" id="btnAbsenPulang">Absen Pulang</button>';
    } else {
      big = "Absen Hari Ini Lengkap"; sub = "Masuk " + rec.jamMasuk + " &middot; Pulang " + rec.jamPulang;
      actions = "";
    }
    card.innerHTML = '<div><div class="big">' + big + '</div><div class="sub">' + sub + '</div></div><div class="status-actions">' + actions + '</div>';
    const bM = document.getElementById("btnAbsenMasuk"); if (bM) bM.addEventListener("click", () => openAbsen("masuk"));
    const bP = document.getElementById("btnAbsenPulang"); if (bP) bP.addEventListener("click", () => openAbsen("pulang"));
  }

  function renderRiwayat() {
    const body = document.getElementById("riwayatBody");
    body.innerHTML = "";
    const att = getAtt();
    for (let d = 13; d >= 0; d--) {
      const date = todayStr(d);
      const rec = att.find(a => a.empId === emp.id && a.date === date);
      const status = rec ? rec.status : "Belum Absen";
      const tr = document.createElement("tr");
      tr.innerHTML = "<td>" + fmtTgl(date) + "</td><td>" + (rec && rec.jamMasuk ? rec.jamMasuk : "-") + "</td><td>" + (rec && rec.jamPulang ? rec.jamPulang : "-") + "</td>" +
        "<td>" + (rec && rec.jarakMasuk != null ? rec.jarakMasuk + " m" : "-") + "</td><td><span class=\"badge " + BADGE[status] + "\">" + status + "</span></td>";
      body.appendChild(tr);
    }
  }

  function renderIzinList() {
    const list = document.getElementById("izinList");
    const mine = getIzin().filter(iz => iz.empId === emp.id).sort((a, b) => b.diajukan.localeCompare(a.diajukan));
    list.innerHTML = mine.length ? "" : '<p class="izin-empty">Belum ada pengajuan izin.</p>';
    mine.forEach(iz => {
      const card = document.createElement("div");
      card.className = "izin-card";
      card.innerHTML = '<div><div class="nm">' + iz.jenis + '</div><div class="meta">' + fmtTgl(iz.mulai) + (iz.mulai !== iz.selesai ? " - " + fmtTgl(iz.selesai) : "") + '</div><div class="alasan">' + iz.alasan + '</div></div><span class="badge ' + BADGE[iz.status] + '">' + iz.status + '</span>';
      list.appendChild(card);
    });
  }

  document.getElementById("btnAjukanIzin").addEventListener("click", () => {
    const jenis = document.getElementById("izJenis").value;
    const mulai = document.getElementById("izMulai").value;
    const selesai = document.getElementById("izSelesai").value || mulai;
    const alasan = document.getElementById("izAlasan").value.trim();
    if (!mulai) { showToast("Pilih tanggal mulai dulu"); return; }
    if (selesai < mulai) { showToast("Tanggal selesai tidak boleh sebelum tanggal mulai"); return; }
    if (!alasan) { showToast("Isi alasan dulu"); return; }
    const izin = getIzin();
    izin.push({ id: "iz" + Date.now(), empId: emp.id, mulai, selesai, jenis, alasan, status: "Menunggu", diajukan: today });
    setIzin(izin);
    document.getElementById("izAlasan").value = "";
    showToast("Pengajuan dikirim, menunggu persetujuan admin");
    renderIzinList();
  });

  // ---- Modal absen: kamera + lokasi ----
  const modal = document.getElementById("absenModal");
  let mode = "masuk";
  let stream = null;
  let photoData = null;
  let distance = null;
  let simulated = false;

  function openAbsen(m) {
    mode = m;
    document.getElementById("modalTitle").textContent = m === "masuk" ? "Absen Masuk" : "Absen Pulang";
    photoData = null; distance = null; simulated = false;
    document.getElementById("camPhoto").style.display = "none";
    document.getElementById("camVideo").style.display = "none";
    document.getElementById("camEmpty").style.display = "flex";
    document.getElementById("camEmpty").textContent = "Mengaktifkan kamera…";
    document.getElementById("btnAmbilFoto").style.display = "inline-flex";
    document.getElementById("btnUlangFoto").style.display = "none";
    document.getElementById("btnPilihFoto").style.display = "none";
    document.getElementById("btnSimulasiLokasi").style.display = "none";
    const locBox = document.getElementById("locBox"); locBox.className = "loc-box";
    document.getElementById("locText").textContent = "Mengambil lokasi…";
    document.getElementById("locBadge").textContent = "";
    updateConfirm();
    modal.classList.add("on");
    startCamera();
    startLocation();
  }
  function closeAbsen() {
    modal.classList.remove("on");
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
  }
  document.getElementById("closeAbsen").addEventListener("click", closeAbsen);

  function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { cameraFailed(); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }).then(s => {
      stream = s;
      const v = document.getElementById("camVideo");
      v.srcObject = s; v.style.display = "block";
      document.getElementById("camEmpty").style.display = "none";
    }).catch(cameraFailed);
  }
  function cameraFailed() {
    document.getElementById("camEmpty").textContent = "Kamera tidak bisa diakses. Pilih foto dari galeri.";
    document.getElementById("btnAmbilFoto").style.display = "none";
    document.getElementById("btnPilihFoto").style.display = "inline-flex";
  }
  document.getElementById("btnAmbilFoto").addEventListener("click", () => {
    const v = document.getElementById("camVideo"), c = document.getElementById("camCanvas");
    c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    photoData = c.toDataURL("image/jpeg", 0.6);
    document.getElementById("camPhoto").src = photoData;
    document.getElementById("camPhoto").style.display = "block";
    v.style.display = "none";
    document.getElementById("btnAmbilFoto").style.display = "none";
    document.getElementById("btnUlangFoto").style.display = "inline-flex";
    updateConfirm();
  });
  document.getElementById("btnUlangFoto").addEventListener("click", () => {
    photoData = null;
    document.getElementById("camPhoto").style.display = "none";
    document.getElementById("camVideo").style.display = "block";
    document.getElementById("btnAmbilFoto").style.display = "inline-flex";
    document.getElementById("btnUlangFoto").style.display = "none";
    updateConfirm();
  });
  document.getElementById("btnPilihFoto").addEventListener("click", () => document.getElementById("camFallback").click());
  document.getElementById("camFallback").addEventListener("change", (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { photoData = reader.result; document.getElementById("camPhoto").src = photoData; document.getElementById("camPhoto").style.display = "block"; updateConfirm(); };
    reader.readAsDataURL(file);
  });

  function paintLoc(ok, text) {
    const box = document.getElementById("locBox");
    box.className = "loc-box " + (ok ? "ok" : "bad");
    document.getElementById("locText").textContent = text;
    document.getElementById("locBadge").innerHTML = ok ? '<span class="badge ok">Dalam radius</span>' : '<span class="badge bad">Di luar radius</span>';
    document.getElementById("btnSimulasiLokasi").style.display = ok ? "none" : "inline-block";
  }
  function startLocation() {
    if (!navigator.geolocation) { paintLoc(false, "Lokasi tidak didukung perangkat ini."); return; }
    navigator.geolocation.getCurrentPosition((pos) => {
      distance = distanceMeters(pos.coords.latitude, pos.coords.longitude, STORE.lat, STORE.lng);
      simulated = false;
      paintLoc(distance <= STORE.radius, distance + " meter dari " + STORE.name + ".");
      updateConfirm();
    }, () => {
      paintLoc(false, "Lokasi tidak bisa diakses (izin ditolak atau tidak tersedia).");
      updateConfirm();
    }, { enableHighAccuracy: true, timeout: 8000 });
  }
  document.getElementById("btnSimulasiLokasi").addEventListener("click", () => {
    distance = Math.round(8 + Math.random() * 30);
    simulated = true;
    paintLoc(true, distance + " meter dari " + STORE.name + " (lokasi disimulasikan untuk demo).");
    updateConfirm();
  });

  function updateConfirm() {
    document.getElementById("btnKonfirmasiAbsen").disabled = !(photoData && distance != null && (distance <= STORE.radius || simulated));
  }

  document.getElementById("btnKonfirmasiAbsen").addEventListener("click", () => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const att = getAtt();
    if (mode === "masuk") {
      const status = jam <= addMinutes(JADWAL.jamMasuk, JADWAL.toleransiMenit) ? "Tepat Waktu" : "Terlambat";
      att.push({ id: "a" + Date.now(), empId: emp.id, date: today, status, jamMasuk: jam, jamPulang: null, jarakMasuk: distance, jarakPulang: null, fotoMasuk: photoData, fotoPulang: null });
    } else {
      const rec = att.find(a => a.empId === emp.id && a.date === today);
      if (rec) { rec.jamPulang = jam; rec.jarakPulang = distance; rec.fotoPulang = photoData; }
    }
    setAtt(att);
    closeAbsen();
    showToast(mode === "masuk" ? "Absen masuk tercatat" : "Absen pulang tercatat");
    renderStatus(); renderRiwayat();
  });
  function addMinutes(hhmm, min) {
    const [h, m] = hhmm.split(":").map(Number);
    const t = h * 60 + m + min;
    return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
  }

  renderStatus(); renderRiwayat(); renderIzinList();
}
