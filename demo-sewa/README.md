# Demo: Sistem Sewa Barang Online ("Sewa Kita")

Demo statis (HTML/CSS/JS, tanpa build) untuk prospek usaha rental (sewa baju prewedding, sewa alat foto, dll) yang mau sistem sewa online.
Nama usaha, barang, harga dan pelanggan semuanya fiktif. Label "DEMO — Data Contoh" ada di bagian atas tiap halaman.

## Cara buka
Buka `index.html` langsung di browser (double-click), tidak perlu server atau build step.

## Halaman
- `index.html` — Alur sewa: pilih item dari katalog -> pilih ukuran/varian -> pilih tanggal ambil & kembali di kalender (tanggal yang sudah dibooking tampil abu-abu, tidak bisa dipilih dobel) -> ringkasan biaya (harga sewa, DP 50%, deposit/jaminan, label "Contoh harga") + data penyewa -> tombol "Kirim Pesanan ke WhatsApp" yang menyiapkan pesan otomatis lengkap dan link wa.me ke nomor contoh (6281200000000).
- `admin.html` — Panel admin ringkas: jadwal ambil/kembali hari ini, daftar sewa aktif dengan status DP/Lunas, item yang terlambat dikembalikan beserta hitungan dendanya, dan tombol "Buat Invoice" yang menampilkan invoice siap kirim ke WhatsApp penyewa.

## Data
Katalog item, status booking, dan daftar sewa aktif ada di `data.js`. Tanggal dihitung relatif terhadap hari ini (bukan tanggal tetap) supaya demo selalu terlihat "hidup" kapan pun dibuka: ada transaksi yang jatuh tempo hari ini, ada yang terlambat, dan kalender menampilkan tanggal yang sudah terisi di masa depan.

## Verifikasi
`check.py` (Playwright) menguji alur penuh sewa (pilih item -> varian -> kalender -> ringkasan -> kirim WA) dan panel admin (jadwal hari ini, item terlambat + denda, buat invoice), pada lebar 375px dan 1280px, dan mengambil screenshot ke folder `draf/`.
