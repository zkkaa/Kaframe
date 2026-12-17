# PRD.md — Product Requirements: Kaframe

## 1. Ringkasan
Kaframe adalah web photobooth gratis yang berjalan di browser. Pengguna masuk ke booth, memilih bingkai, berpose (manual atau dengan gesture), lalu mendapatkan strip foto, GIF, atau video yang bisa diunduh dan dibagikan. Maskot **Aska** menemani seluruh pengalaman. Gaya visual: Sketch + Pastel.

## 2. Tujuan
- Pengalaman photobooth yang terasa seperti booth sungguhan: tirai, hitung mundur, blitz, strip tercetak.
- Fitur setara atau lebih lengkap dari referensi (foto.eksen.id dan fotokita.space), dengan identitas visual sendiri.
- Ringan dan halus di HP kelas menengah.
- Privasi: pemrosesan di perangkat.

## 3. Pengguna
Remaja dan mahasiswa yang suka foto estetik bersama teman, dipakai terutama dari HP, kadang dari laptop (acara, kafe, kampus).

## 4. Referensi
| Referensi | Yang diambil |
|---|---|
| foto.eksen.id | Alur 3 langkah (pilih frame, berpose dengan countdown dan retake, simpan), panel Live Print yang berubah real-time, kustomisasi Template/Look/Backdrop/Text, demo poses, foto tidak diunggah |
| fotokita.space | Auto-shutter dengan gesture peace, strip 4 foto, frame lucu, gratis dan lokal, mobile-first |
| Mockup Sketch + Pastel (dari user) | Gaya visual, palet, susunan elemen, maskot Aska |

## 5. Fitur

### Wajib (MVP)
| ID | Fitur | Catatan |
|---|---|---|
| F1 | Akses kamera (depan/belakang), preview mirror | Izin ditolak: state ramah dengan Aska |
| F2 | Pilih frame/template strip | Beberapa tema warna dan layout |
| F3 | Hitung mundur + blitz + ambil 4 foto, retake per foto | Timer 3/5/10 detik |
| F4 | Komposisi strip (canvas) + animasi cetak keluar dari booth | Teks, tanggal, stiker dekoratif |
| F5 | Export PNG resolusi tinggi | Unduh dan Web Share API |
| F6 | Galeri lokal (IndexedDB) | Lihat, unduh, hapus |
| F7 | Layout adaptive mobile dan desktop | Shell berbeda, inti sama |
| F8 | PWA (bisa di-install, shell offline) | Model ML dicache |

### Andalan (harus ada di versi lengkap)
| ID | Fitur | Catatan |
|---|---|---|
| F9 | Auto-shutter gesture peace | Tahan pose sebentar, ring progres, fallback tombol |
| F10 | Ganti backdrop tanpa green screen | Segmentasi orang, backdrop pastel/sketsa, blur |
| F11 | Filter real-time | Shader WebGL: warm film, soft pastel, B&W, grain, dreamy |
| F12 | Stiker/AR di wajah | Face landmarks: kacamata, telinga, hati, blush, bergaya sketsa |
| F13 | Export GIF dan video | GIF (gifenc), video (MediaRecorder/WebCodecs) |
| F14 | Share via QR | Upload sementara, link kedaluwarsa otomatis |

### Tambahan (backlog, urut prioritas)
1. Efek suara (koin, bip hitung mundur, rana, cetak), default aman (bisa dimatikan).
2. Variasi layout: strip 4, grid 2x2, polaroid, foto tunggal, strip 3.
3. Reaksi Aska: berkedip, melirik, menguap saat idle, kaget saat blitz, tepuk tangan saat strip selesai.
4. Sparkle/confetti saat strip keluar, mikro-interaksi tombol.
5. Retouch ringan (glow), toggle mirror, toggle flash layar.
6. Upload foto dari galeri HP sebagai alternatif kamera.
7. Pemicu suara "cheese" (Web Speech API), opsional dan eksperimental.
8. Mode kiosk desktop layar penuh.
9. Pilihan bahasa Indonesia/Inggris.
10. Open Graph image dan halaman share yang cantik.

## 6. Alur pengguna
Home (hero + booth) → Insert coin → tirai terbuka → Pilih frame → Atur (backdrop, filter, stiker, mode manual/gesture, timer) → Hitung mundur dan jepret → Review dan retake → Kustomisasi strip → Animasi cetak → Hasil (unduh, GIF, video, QR) → Galeri.

## 7. Persyaratan non-fungsional
- **Performa:** UI 60fps. Inferensi ML bergantian dan beresolusi turun, ada mode kualitas otomatis (high/medium/low). Uji di HP Android kelas menengah, bukan flagship.
- **Kompatibilitas:** Chrome Android, Safari iOS (versi cukup baru), Chrome/Edge/Safari desktop. Kamera butuh HTTPS.
- **Privasi:** foto diproses di perangkat. Upload hanya saat user menekan bagikan via QR; file kedaluwarsa otomatis; tanpa akun.
- **Aksesibilitas:** label tombol, fokus terlihat, kontras teks memadai, `prefers-reduced-motion`.
- **Ukuran:** model ML dimuat lazy, tidak menghambat tampilan awal.

## 8. Di luar cakupan (sementara)
Akun pengguna, penyimpanan cloud permanen, komunitas/feed publik, pembayaran, analitik pelacak.

## 9. Pertanyaan terbuka
Lihat `PROGRESS.md`.
