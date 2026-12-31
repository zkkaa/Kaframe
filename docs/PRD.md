# PRD.md — Product Requirements: Kaframe

## 1. Ringkasan
Kaframe adalah web photobooth gratis di browser (tanpa akun). Pengguna mengambil foto sendiri (Solo) atau berdua bergiliran di satu perangkat (Foto Berdua), lalu mengkustomisasi hasilnya dan mengunduh gambar/video atau membagikannya lewat QR. Maskot **Aska**. Gaya: Sketch + Pastel. Teks selalu teks asli (bukan gambar).

## 2. Platform
Prioritas: **Android Chrome dan laptop/PC**. iPhone/Mac Safari: dukungan diperkirakan, tidak diuji. Kamera butuh HTTPS atau localhost.

## 3. Alur Solo (multi-halaman)
1. **Beranda:** navbar, judul dan pengenalan, cara kerja, bagian Foto Berdua, tombol Mulai foto.
2. **Pilih jumlah foto:** 1, 2, 3, 4, 6, 8, 9 (konfirmasi arti 8 dan 9 di S1).
3. **Kamera:** overlay pengantar berlatar buram (cara memotret + tombol lewati), lalu kamera. Satu klik "Mulai hitung mundur" = satu foto. Gesture peace dan ucapan "cheese" **otomatis aktif**. Kontrol: flash layar, ganti kamera (ikon), timer 3/5/10, latar Normal/Buram, stiker AR (tanpa, telinga kucing, telinga anjing, kacamata, hati). Tanpa toggle cermin dan tanpa layar penuh. Teks kecil di bawah kamera: bisa pose, bilang cheese, atau tekan tombol. Preview dan hasil sama: kamera depan dicermin, kamera belakang tidak (D63). Flash: layar putih (depan) atau LED (belakang, bila didukung; D67).
4. **Review:** semua foto; "Ulangi foto ini" (kembali ke kamera lalu langsung ke review), "Ulangi semuanya", "Lanjut".
5. **Customize:** hasil di kiri (awal: strip putih polos ke bawah), kontrol di kanan, lima tab:
   - **Layout:** 51 pilihan, terikat jumlah foto (strip bawah/samping, 2+2, 1+3, 3+1, 1 kiri 3 kanan, 3 kiri 1 kanan, berbentuk lingkaran/hati/lengkung, miring acak, bata, berselang-seling, kolase, "8 slot": 4 foto urut di atas + 4 foto acak di bawah). 9 foto = 3x3; 8 foto = 4x2 atau 2x4.
   - **Template:** 26 desain bingkai dan terus bertambah (koran, film strip, tiket, struk, majalah, polaroid, perangko, scrapbook, neon, komik, dst.), terinspirasi referensi, orisinal; digambar lewat kode.
   - **Elemen:** klik = tambah satu stiker; digeser bebas; ukuran tetap; jumlah tak terbatas; ada hapus dan undo. Set awal 30 doodle dari kode; ilustrasi tambahan dibuat user dengan AI (`ELEMENTS_PROMPT.md`).
   - **Filter:** Original, Cinematic, Monokrom, Film, Warm latte, ditambah yang sudah ada (Warm film, Soft pastel, Grain, Dreamy, Glow).
   - **Bingkai:** warna bingkai (putih, abu, biru, pink soft, dll.), edit teks langsung di template (maks 20 huruf; teks juga bisa digeser, D72), tukar posisi foto (drag atau ketuk dua foto). Teks **"Kaframe"** ada di setiap template dan tidak bisa diubah atau dihapus.
6. **Hasil:** (tombol "Selesai" di Customize) unduh PNG, GIF, story, video (a: slideshow, b: animasi tersusun), share, QR; strip masuk galeri.
7. **Galeri:** halaman sendiri di navbar; menyimpan PNG hasil; unduh dan hapus.

## 4. Alur Foto Berdua (one device, bergiliran)
1. Masuk dari Beranda. 2. **Tanpa pilih jumlah**; langsung pilih layout (jumlah kotak ditentukan layout). 3. Layout: strip 4 bawah/samping, strip 3 atas/samping, 2+2, **Love 3x3** (9 kotak; garis hati hanya muncul di pemilihan dan kamera, tidak di hasil), banyak gaya per jenis. 4. Kamera: tiap kotak berisi dua foto; **kiri dulu, lalu kanan**, kotak demi kotak (Love 3x3 = 18 jepretan). Teks perintah pose ("Make a heart"). Fitur kamera sama dengan Solo. 5. Review. 6. Customize (tanpa tab Layout). 7. Hasil.

## 5. Fitur dari versi sebelumnya yang dipertahankan
Auto-shutter gesture, backdrop segmentasi (UI hanya Normal/Buram, kode lain disimpan), stiker AR wajah, filter WebGL, export PNG/GIF/video, galeri lokal (IndexedDB), share QR (Workers KV, 24 jam), SFX (bisa dimatikan), confetti, upload foto dari perangkat, bahasa ID/EN, PWA.

## 6. Persyaratan non-fungsional
60fps UI; inferensi ML bergantian dengan mode kualitas otomatis (high/medium/low) diuji di Vivo Y17s; privasi: foto diproses di perangkat, upload hanya saat Bagikan via QR (kedaluwarsa 24 jam), suara "cheese" memakai layanan pengenal suara browser (harus diberitahukan); aksesibilitas (label, fokus, kontras, reduced motion, alternatif tap untuk drag); semua teks UI melalui `t()`.

## 7. Di luar cakupan (sementara)
Akun pengguna, cloud permanen, feed publik, pembayaran, analitik pelacak, dua perangkat untuk Foto Berdua, "Combine Strips" (opsional nanti), video hidup per slot (c).
