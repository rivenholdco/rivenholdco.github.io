// Varna - layar antrian (TV/tablet toko)
seedIfEmpty();

function renderBoard() {
  const bookings = getBookings();
  document.getElementById("boardCols").innerHTML = STAFF.map(staff => {
    const punya = bookings.filter(b => b.staffId === staff.id);
    const dilayani = punya.filter(b => b.status === "datang").sort((a, b) => a.time.localeCompare(b.time))[0];
    const berikutnya = punya.filter(b => b.status === "menunggu").sort((a, b) => a.time.localeCompare(b.time)).slice(0, 3);
    const servingHtml = dilayani
      ? `<div class="serving"><div class="lbl">Sedang Dilayani</div><div class="no">${labelAntrian(dilayani.antrian)}</div><div class="nm">${dilayani.nama}</div></div>`
      : `<div class="serving empty"><div class="lbl">Sedang Dilayani</div><div class="no">-</div><div class="nm">Belum ada</div></div>`;
    const nextHtml = berikutnya.length
      ? berikutnya.map(b => `<div class="row"><span>${labelAntrian(b.antrian)} &middot; ${b.time}</span><span>${b.nama}</span></div>`).join("")
      : `<div class="row"><span>Tidak ada antrian</span></div>`;
    return `<div class="board-col">
      <div class="staffname">${staff.name}</div>
      <div class="staffrole">${staff.peran}</div>
      ${servingHtml}
      <div class="board-next"><div class="lbl">Antrian Berikutnya</div>${nextHtml}</div>
    </div>`;
  }).join("");
}

function tickClock() {
  document.getElementById("jamSekarang").textContent = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";
}

tickClock();
renderBoard();
setInterval(tickClock, 1000 * 15);
setInterval(renderBoard, 1000 * 3);
