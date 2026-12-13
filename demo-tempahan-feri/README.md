# Demo: Sistem Tempahan Tiket Feri Online ("Feri Kita")

Demo statis (HTML/CSS/JS, tanpa build) untuk prospek operator feri yang mahu sistem tempahan tiket online.
Jenama, laluan, kapal, harga dan semua data adalah fiktif. Label "DEMO — Data Contoh" ada di bahagian atas tiap halaman.

## Cara buka
Buka `index.html` terus di pelayar (double-click), tidak perlu server atau build step.

## Halaman
- `index.html` — Alur tempahan: pilih laluan (Jeti A → Pulau B / Jeti A → Pulau C), tarikh, bilangan penumpang (dewasa/kanak-kanak) → pilih trip/jam → ringkasan harga (label "Contoh harga") + maklumat penumpang → simulasi pembayaran → e-tiket dengan kod QR contoh (corak visual, bukan QR sebenar).
- `admin.html` — Panel admin ringkas: senarai tempahan hari ini dan kapasiti kerusi tersisa per trip.

## Data
Jadual trip dan harga contoh ada di `data.js`. Tempahan yang dibuat melalui `index.html` disimpan di localStorage pelayar (jadi setiap pelawat demo boleh cuba sendiri tanpa mengganggu demo orang lain) dan terus muncul di `admin.html` pada pelayar yang sama. Beberapa tempahan contoh turut dijana secara automatik untuk "hari ini" supaya panel admin tidak kosong semasa pertama kali dibuka.

## Verifikasi
`check.py` (Playwright) menguji alur penuh tempahan (pilih laluan → tarikh → penumpang → trip → bayar simulasi → e-tiket) dan panel admin, pada lebar 375px dan 1280px, dan mengambil screenshot ke folder `draf/`.
