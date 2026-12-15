const grid = document.getElementById("qrGrid");
for (let n = 1; n <= MEJA_COUNT; n++) {
  const card = document.createElement("div");
  card.className = "qr-card";
  card.innerHTML = `<div class="box" id="qrbox${n}"></div><div class="no">Meja ${n}</div><div class="lbl">Scan untuk pesan</div>`;
  grid.appendChild(card);
}

const target = location.href.replace(/qr\.html.*/, "pesan.html?meja=");
for (let n = 1; n <= MEJA_COUNT; n++) {
  if (window.QRCode) {
    new QRCode(document.getElementById("qrbox" + n), { text: target + n, width: 150, height: 150, colorDark: "#0E2240", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
  } else {
    document.getElementById("qrbox" + n).textContent = "QR tidak bisa dimuat (offline)";
  }
}

document.getElementById("btnCetak").addEventListener("click", () => window.print());
