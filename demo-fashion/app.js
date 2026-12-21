// Bagian yang sama di halaman toko dan halaman produk.
let D = muat();
const $ = s => document.querySelector(s);
const KAT = ["Atasan", "Luaran", "Bawahan"];
if (self !== top) document.documentElement.classList.add("bingkai"); // tampil di dalam halaman admin

function kepala() {
  const t = D.toko;
  const teks = [Number(t.diskon) ? `Diskon ${t.diskon}% untuk semua produk` : "", t.teks].filter(Boolean).join(" · ");
  const tampil = t.teksAktif && teks;
  $("#kepala").innerHTML = `
    <div class="jalan" ${tampil ? "" : "hidden"}><div aria-label="${aman(teks)}" role="img">${`<span>${aman(teks)}</span>`.repeat(12)}</div></div>
    <div class="nav">
      <button class="menu" aria-expanded="false">Menu</button>
      <nav aria-label="Kategori"><a href="index.html#koleksi" data-kat="">Semua</a>${KAT.map(k => `<a href="index.html?k=${k}#koleksi" data-kat="${k}">${k}</a>`).join("")}<a href="index.html?k=Sale#koleksi" data-kat="Sale">Sale</a></nav>
      <a class="logo" href="index.html">${aman(t.nama)}</a>
      <nav aria-label="Bantuan"><a href="index.html#cara">Cara pesan</a><a class="wa" href="#" data-wa>WhatsApp</a></nav>
    </div>`;
  const m = $(".menu");
  m.onclick = () => { const b = $("#kepala").classList.toggle("buka"); m.setAttribute("aria-expanded", b); m.textContent = b ? "Tutup" : "Menu"; };
  $("[data-wa]").onclick = e => { e.preventDefault(); bukaWa(`Halo ${t.nama}, saya mau tanya soal produknya.`); };
}

function kartu(p) {
  const t = D.toko, d = potongan(p, t), f = p.foto;
  const cap = p.habis ? `<span class="cap">Habis</span>` : d ? `<span class="cap d">-${d}%</span>` : p.baru ? `<span class="cap">Baru</span>` : "";
  return `<a class="kartu${p.habis ? " habis" : ""}" href="produk.html?id=${encodeURIComponent(p.id)}">
    <span class="f">${cap}${f[1] ? `<img class="dua" src="${gambar(f[1], 640, 800)}" alt="" loading="lazy">` : ""}
    <img class="satu${f[1] ? " ada" : ""}" src="${gambar(f[0], 640, 800)}" alt="${aman(p.nama)} ${aman(p.warna)}" loading="lazy">
    <span class="uk">${p.ukuran.map(u => `<span>${aman(u)}</span>`).join("")}</span></span>
    <span class="ket"><span>${aman(p.nama)}<small>${aman(p.warna)}</small></span><span>${hargaHtml(p, t)}</span></span></a>`;
}

// Pilihan ukuran + tombol pesan, dipakai halaman produk dan panel dari bawah.
const beliHtml = p => `<div class="pilih">${p.ukuran.map(u => `<button data-u="${aman(u)}" aria-pressed="false" ${p.habis ? "disabled" : ""}>${aman(u)}</button>`).join("")}</div>
  <p class="salah" role="alert"></p>
  <div class="beli"><button class="tombol" data-beli ${p.habis ? "disabled" : ""}>${p.habis ? "Stok habis" : "Pesan lewat WhatsApp"}</button></div>`;
function pasangBeli(el, p) {
  const pilihan = [...el.querySelectorAll("[data-u]")], salah = el.querySelector(".salah"); let uk = "";
  pilihan.forEach(b => b.onclick = () => { uk = b.dataset.u; pilihan.forEach(x => x.setAttribute("aria-pressed", x === b)); salah.textContent = ""; });
  el.querySelector("[data-beli]").onclick = () => {
    if (!uk) { salah.textContent = "Pilih ukurannya dulu ya."; el.querySelector(".pilih").scrollIntoView({ block: "center" }); return; }
    bukaWa(`Halo ${D.toko.nama}, saya mau pesan:\n\n${p.nama} (${p.warna})\nUkuran: ${uk}\nHarga: ${rp(hargaAkhir(p, D.toko))}\n\nApakah masih tersedia?`);
  };
}

// Demo: isi pesan ditampilkan, tidak dikirim ke nomor siapa pun.
function bukaWa(pesan) {
  let d = $("#wa");
  if (!d) {
    d = document.createElement("dialog"); d.id = "wa"; d.setAttribute("aria-labelledby", "waj");
    d.innerHTML = `<h2 id="waj">Pesan ke WhatsApp toko</h2><div class="pesan"></div><p class="redup">Ini demo, jadi pesannya tidak dikirim. Di web aslinya, tombol ini langsung membuka WhatsApp toko dengan pesan di atas.</p><div class="aksi"><button class="tombol">Mengerti</button></div>`;
    document.body.append(d);
    d.querySelector("button").onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };
  }
  d.querySelector(".pesan").textContent = pesan;
  d.showModal();
}

// Perubahan dari halaman admin langsung tampil tanpa muat ulang.
addEventListener("storage", e => { if (e.key === KUNCI || e.key === null) { D = muat(); gambarUlang(); } });
