const NEXT = { baru: "dimasak", dimasak: "siap" };
const NEXT_LABEL = { baru: "Mulai Masak", dimasak: "Tandai Siap" };

function ticketHtml(o) {
  const items = o.items.map(it => `<li>${it.name}${it.size ? " (" + it.size + ")" : ""} x${it.qty}${it.note ? ' <span class="note">- ' + it.note + "</span>" : ""}</li>`).join("");
  const btn = NEXT[o.status] ? `<button class="btn sm block" data-id="${o.id}" data-next="${NEXT[o.status]}">${NEXT_LABEL[o.status]}</button>` : "";
  return `<div class="tiket"><div class="thead"><b>${o.takeAway ? "Bawa Pulang" : "Meja " + o.meja}</b><span>${jam(o.createdAt)}</span></div><ul>${items}</ul>${btn}</div>`;
}

function renderKanban() {
  const orders = getOrders().filter(o => !o.paid).sort((a, b) => a.createdAt - b.createdAt);
  const cols = { baru: [], dimasak: [], siap: [] };
  orders.forEach(o => cols[o.status].push(o));

  ["baru", "dimasak", "siap"].forEach(s => {
    const el = document.getElementById("col" + s[0].toUpperCase() + s.slice(1));
    document.getElementById("cnt" + s[0].toUpperCase() + s.slice(1)).textContent = cols[s].length;
    el.innerHTML = cols[s].length ? cols[s].map(ticketHtml).join("") : '<p class="tiket empty">Tidak ada pesanan.</p>';
  });

  document.querySelectorAll("button[data-next]").forEach(b => {
    b.addEventListener("click", () => {
      const orders = getOrders();
      const o = orders.find(x => x.id === b.dataset.id);
      if (o) { o.status = b.dataset.next; setOrders(orders); showToast("Meja " + (o.takeAway ? "Bawa Pulang" : o.meja) + " -> " + (o.status === "dimasak" ? "Dimasak" : "Siap")); renderKanban(); }
    });
  });
}

renderKanban();
setInterval(renderKanban, 3000);
window.addEventListener("storage", renderKanban);
