(function () {
  const today = todayStr();
  const bookings = loadBookings().filter((b) => b.tarikh === today);

  document.getElementById("totalInfo").textContent = `${bookings.length} tempahan, bertarikh ${today}`;

  document.getElementById("tbodyBooking").innerHTML = bookings
    .map(
      (b) => `<tr>
        <td>${b.kod}</td>
        <td>${routeLabel(b.routeId)}</td>
        <td>${b.masa}</td>
        <td>${b.dewasa} dewasa, ${b.kanak} kanak</td>
        <td>${b.nama}</td>
        <td>${b.telefon}</td>
        <td>RM ${b.jumlah.toFixed(2)}</td>
      </tr>`
    )
    .join("") || `<tr><td colspan="7">Tiada tempahan lagi hari ini.</td></tr>`;

  const capBox = document.getElementById("capList");
  let html = "";
  ROUTES.forEach((r) => {
    SCHEDULE[r.id].forEach((t) => {
      const booked = seatsBooked(r.id, today, t.time);
      const pct = Math.min(100, Math.round((booked / t.kapasiti) * 100));
      const hot = pct >= 80;
      html += `<div class="cap-item">
        <div class="cap-top"><span>${r.label} · ${t.time} (${t.kapal})</span><span>${booked}/${t.kapasiti} kerusi</span></div>
        <div class="cap-bar"><div class="fill ${hot ? "hot" : ""}" style="width:${pct}%"></div></div>
      </div>`;
    });
  });
  capBox.innerHTML = html;
})();
