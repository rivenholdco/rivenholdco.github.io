(function () {
  const state = { routeId: null, dewasa: 1, kanak: 0, time: null, kapal: null };

  const stepEls = { 1: document.getElementById("step1"), 2: document.getElementById("step2"), 3: document.getElementById("step3"), 4: document.getElementById("step4"), 5: document.getElementById("step5") };
  const bars = document.querySelectorAll(".progress .bar");

  function goStep(n) {
    Object.values(stepEls).forEach((el) => el.classList.remove("active"));
    stepEls[n].classList.add("active");
    bars.forEach((b) => b.classList.toggle("on", Number(b.dataset.step) <= n));
  }

  function renderRoutes() {
    const box = document.getElementById("routeList");
    box.innerHTML = ROUTES.map(
      (r) => `<label class="route-opt" data-route="${r.id}">
        <input type="radio" name="route" value="${r.id}"> ${r.label}
        <small>Perjalanan feri, ${SCHEDULE[r.id].length} trip setiap hari</small>
      </label>`
    ).join("");
    box.querySelectorAll(".route-opt").forEach((lbl) => {
      lbl.addEventListener("click", () => {
        state.routeId = lbl.dataset.route;
        box.querySelectorAll(".route-opt").forEach((l) => l.classList.remove("selected"));
        lbl.classList.add("selected");
        lbl.querySelector("input").checked = true;
      });
    });
  }

  document.querySelectorAll("[data-adj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.adj;
      const dir = Number(btn.dataset.dir);
      const min = key === "dewasa" ? 1 : 0;
      state[key] = Math.max(min, Math.min(10, state[key] + dir));
      document.getElementById(key === "dewasa" ? "cDewasa" : "cKanak").textContent = state[key];
    });
  });

  document.getElementById("inTarikh").value = todayStr();
  document.getElementById("inTarikh").min = todayStr();

  document.getElementById("btnStep1Next").addEventListener("click", () => {
    if (!state.routeId) { alert("Sila pilih laluan dahulu."); return; }
    state.tarikh = document.getElementById("inTarikh").value || todayStr();
    renderTrips();
    goStep(2);
  });

  function renderTrips() {
    const route = ROUTES.find((r) => r.id === state.routeId);
    document.getElementById("step2Sub").textContent = `${route.label} · ${state.tarikh}`;
    const box = document.getElementById("tripList");
    const total = state.dewasa + state.kanak;
    box.innerHTML = SCHEDULE[state.routeId]
      .map((t) => {
        const booked = seatsBooked(state.routeId, state.tarikh, t.time);
        const avail = t.kapasiti - booked;
        const full = avail < total;
        return `<div class="trip-opt ${full ? "disabled" : ""}" data-time="${t.time}" data-kapal="${t.kapal}" data-full="${full ? 1 : 0}">
          <div>
            <div class="t-time">${t.time}</div>
            <div class="t-kapal">${t.kapal}</div>
          </div>
          <div class="t-seats ${full ? "full" : ""}">${full ? "Penuh (contoh)" : avail + " kerusi tersedia"}</div>
        </div>`;
      })
      .join("");
    box.querySelectorAll(".trip-opt").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.full === "1") return;
        box.querySelectorAll(".trip-opt").forEach((e) => e.classList.remove("selected"));
        el.classList.add("selected");
        state.time = el.dataset.time;
        state.kapal = el.dataset.kapal;
        document.getElementById("btnStep2Next").disabled = false;
      });
    });
  }

  document.getElementById("btnStep2Back").addEventListener("click", () => goStep(1));
  document.getElementById("btnStep2Next").addEventListener("click", () => {
    renderSummary();
    goStep(3);
  });

  function renderSummary() {
    const route = ROUTES.find((r) => r.id === state.routeId);
    const hargaDewasa = state.dewasa * PRICE.dewasa;
    const hargaKanak = state.kanak * PRICE.kanak;
    const jumlah = hargaDewasa + hargaKanak;
    state.jumlah = jumlah;
    document.getElementById("summaryBox").innerHTML = `
      <div class="summary-row"><span>Laluan</span><span>${route.label}</span></div>
      <div class="summary-row"><span>Tarikh</span><span>${state.tarikh}</span></div>
      <div class="summary-row"><span>Masa / Kapal</span><span>${state.time} · ${state.kapal}</span></div>
      <div class="summary-row"><span>Dewasa × ${state.dewasa}</span><span>RM ${hargaDewasa.toFixed(2)}</span></div>
      <div class="summary-row"><span>Kanak-kanak × ${state.kanak}</span><span>RM ${hargaKanak.toFixed(2)}</span></div>
      <div class="summary-row total"><span>Jumlah</span><span>RM ${jumlah.toFixed(2)}</span></div>
    `;
  }

  document.getElementById("btnStep3Back").addEventListener("click", () => goStep(2));

  document.getElementById("btnBayar").addEventListener("click", () => {
    const nama = document.getElementById("inNama").value.trim();
    const tel = document.getElementById("inTel").value.trim();
    if (!nama || !tel) { alert("Sila isi nama dan no. telefon."); return; }
    state.nama = nama;
    state.tel = tel;
    goStep(4);
    setTimeout(() => {
      const kod = "FK-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      state.kod = kod;
      saveBooking({ kod, routeId: state.routeId, tarikh: state.tarikh, masa: state.time, dewasa: state.dewasa, kanak: state.kanak, nama: state.nama, telefon: state.tel, jumlah: state.jumlah });
      renderTicket();
      goStep(5);
    }, 1400);
  });

  function renderTicket() {
    const route = ROUTES.find((r) => r.id === state.routeId);
    document.getElementById("tkKod").textContent = state.kod;
    document.getElementById("tkLaluan").textContent = route.label;
    document.getElementById("tkTarikh").textContent = state.tarikh;
    document.getElementById("tkMasa").textContent = `${state.time} · ${state.kapal}`;
    document.getElementById("tkPenumpang").textContent = `${state.dewasa} dewasa, ${state.kanak} kanak-kanak`;
    document.getElementById("tkNama").textContent = state.nama;
    document.getElementById("tkJumlah").textContent = `RM ${state.jumlah.toFixed(2)}`;
    drawFakeQr(document.getElementById("qrCanvas"), state.kod);
  }

  // Corak visual sahaja (bukan QR sebenar) untuk e-tiket contoh.
  function drawFakeQr(canvas, seedText) {
    const ctx = canvas.getContext("2d");
    const size = 14;
    let seed = 0;
    for (let i = 0; i < seedText.length; i++) seed = (seed * 31 + seedText.charCodeAt(i)) % 100000;
    function rand() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0d2b36";
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const isCorner = (x < 3 && y < 3) || (x > size - 4 && y < 3) || (x < 3 && y > size - 4);
        if (isCorner ? ((x + y) % 2 === 0) : rand() > 0.55) {
          ctx.fillRect(x * (canvas.width / size), y * (canvas.height / size), canvas.width / size - 1, canvas.height / size - 1);
        }
      }
    }
  }

  document.getElementById("btnReset").addEventListener("click", () => {
    location.reload();
  });

  renderRoutes();
  goStep(1);
})();
