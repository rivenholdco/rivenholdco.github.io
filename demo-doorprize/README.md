# Demo: Doorprize Event 3 Hari

Demo satu halaman (HTML/CSS/JS murni, tanpa server, data disimpan di localStorage browser) untuk aplikasi data peserta + undian doorprize acara multi-hari. Dibuat untuk calon klien freelancer event dengan acara 17-19 Desember. Nama event, data peserta dan nomor HP di sini semuanya contoh/fiktif.

## Kenapa beda dari aplikasi doorprize lain
Kebanyakan aplikasi sejenis hanya untuk acara 1 hari. Demo ini dirancang untuk event **3 hari berturut-turut**: tiap peserta check-in per hari, hadiah diatur per hari, dan ada aturan anti-dobel supaya satu orang tidak menang berkali-kali selama 3 hari (bisa dimatikan lewat satu toggle kalau klien mau membolehkan menang lagi di hari lain).

## Cara pakai
Buka `index.html` langsung di browser, atau akses online di `https://rivenholdco.github.io/demo-doorprize/`.

1. **Peserta**: tambah manual, atau impor tempel daftar / file CSV (format `Nama, No HP` per baris). Tiap peserta otomatis dapat nomor undian (001, 002, ...) dan QR kecil berisi nomornya.
2. **Check-in**: pilih Hari 1/2/3, cari nama atau ketik nomor hasil scan QR lalu Enter untuk menandai hadir. Hanya yang hadir di hari itu yang masuk undian hari itu.
3. **Hadiah**: daftar hadiah per hari, bisa tambah/hapus. Sudah ada contoh isi untuk 3 hari.
4. **Undian**: pilih hari + hadiah, klik UNDI (nama berputar acak lalu berhenti, ada confetti). Tombol "Layar Penuh (Proyektor)" untuk ditampilkan di layar besar. Setelah berhenti:
   - **Sah, Menang!** mencatat pemenang dan mengurangi stok hadiah.
   - **Tidak Hadir - Undi Ulang** mencatat hangus dan langsung mengundi ulang dari sisa peserta yang hadir.
   - Yang sudah menang tidak ikut undian lagi selama 3 hari, kecuali toggle "Boleh menang lagi di hari lain" diaktifkan.
5. **Rekap**: daftar pemenang per hari/semua hari, riwayat hangus, tombol Ekspor CSV dan Cetak.
6. Tombol **Reset Demo** mengembalikan ke 60 peserta contoh (sebagian sudah check-in Hari 1) dan hadiah default.

## Catatan teknis
- QR pakai library `qrcodejs` dari CDN; kalau gagal dimuat, otomatis tampil nomor undian sebagai teks saja.
- Semua data (peserta, hadiah, pemenang, pengaturan) disimpan di `localStorage` browser, tidak ada server/backend.
- `check.py` (Playwright) membuka halaman di lebar 375px dan 1366px, memastikan tidak ada scroll samping, lalu menjalankan 3x undian untuk mengecek anti-dobel dan rekap. Screenshot ada di folder `check/`.

Label "DEMO - DATA CONTOH, BUKAN EVENT SEBENARNYA" tampil di bagian atas setiap saat. Footer: "Demo oleh Rivenhold".
