# Draft: HelperBee Marketplace Web

Preview website statis (HTML/CSS/JS, tanpa backend) untuk marketplace pencarian helper (nanny, pembantu, PA, travel/umroh, bride assistant, jastip). Dibuat berdasarkan mockup dan logo dari klien. Seluruh data contoh di sini fiktif, bukan data pengguna asli.

## Halaman
- `index.html` — beranda: hero, pencarian, 10 kategori, Why Choose, testimoni.
- `kategori.html` — daftar helper, bisa difilter kategori/kota/urutkan, dan dicari dari beranda.
- `helper.html?id=...` — profil helper (badge terverifikasi, rating, tarif, skill, bahasa, ulasan).
- `booking.html?helper=...` — alur pesan 4 langkah: Layanan → Jadwal & Durasi → Detail → Bayar (simulasi), lalu halaman sukses.
- `jadi-helper.html` — formulir daftar jadi helper (upload KTP & selfie disimulasikan, tidak benar-benar diunggah ke server).
- `mitra-travel.html` — formulir daftar mitra travel/umroh (upload dokumen legalitas disimulasikan).
- `keamanan.html` — penjelasan keamanan data (KTP terenkripsi, nomor HP muncul setelah bayar, payment gateway resmi, UU PDP).

## Cara pakai
Buka `index.html` langsung di browser (tidak perlu server/build apa pun), atau akses online di `https://rivenholdco.github.io/draf-helperbee/`.

## Catatan teknis
- Logo (`assets/logo.png`) adalah hasil potong latar dari `logo.jpg` klien (deteksi background otomatis + crop manual area wordmark), transparan tanpa kotak putih.
- Avatar helper memakai inisial nama dalam lingkaran warna, bukan foto orang asli.
- `data.js` berisi 20 helper contoh (2 per kategori, lintas 4 kota) dan testimoni contoh.
- `check.py` (Playwright) menjalankan seluruh alur di atas pada lebar 375px & 1280px, cek tidak ada scroll horizontal dan tidak ada error console, lalu menyimpan screenshot ke folder `draf/`.

Label "Preview oleh Rivenhold" ada di footer setiap halaman. Tidak ada harga jasa Rivenhold yang dicantumkan di preview ini.
