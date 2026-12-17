# PROGRESS.md — Status Proyek Kaframe

> Terakhir diperbarui: sesi 1 (16 Des 2026), setelah T1. Perbarui file ini di akhir setiap sesi.

## Ringkasan status
Fase konsep, keputusan, dan **prototipe visual** selesai. **T1 (bootstrap proyek Vite + React + TS) selesai**. Fitur nyata (kamera, ML, export, QR) belum dimulai. Prioritas user: merealisasikan semua fitur, animasi, dan elemen tambahan dulu sampai 100%. **Aset ilustrasi (Aska, booth) dan UI final dikerjakan di akhir** (D29). Sampai itu, placeholder dipakai dan user tidak perlu menyediakan aset.

## Sudah selesai
- [x] Riset referensi (foto.eksen.id, fotokita.space) dan perbandingan fitur
- [x] Keputusan stack berdasarkan kebutuhan (lihat TECH.md)
- [x] Keputusan arsitektur QR (upload sementara via Cloudflare R2 + Worker)
- [x] Nama dan identitas: **Kaframe**, maskot **Aska**
- [x] Tema final: **Sketch + Pastel** (pixel art dibuang)
- [x] Struktur halaman sesuai rencana awal (booth interaktif di pusat)
- [x] Prototipe visual: hero + panggung Aska, pita, booth realistis tiga perempat dengan tirai tersibak, hitung mundur, blitz, strip tercetak, pilihan warna frame, Meet Aska (4 pose), How it works, banner + kucing, footer
- [x] Paket dokumen handoff ini

## Riwayat versi prototipe
| Versi | Isi |
|---|---|
| v0.1 | Pixel retro, palet Sunset, booth CSS, Aska sprite 16x16 |
| v0.2 | Pixel detail 64x102, palet pastel, dekorasi |
| v0.3 | Pindah ke Sketch + Pastel (mockup user), susunan ala landing |
| v0.4 | Hapus dark mode (latar coklat), gambar ulang booth dan Aska |
| v0.5 | Struktur kembali ke rencana awal: booth interaktif di pusat, Aska multi-pose |
| v0.6 | Booth realistis tiga perempat, tirai menggantung dan tersibak, sepatu mengintip |
| v0.7 | T1: dipindah ke proyek Vite + React + TS (`kaframe-app.zip`), komponen dan hook, 3 tes lulus, build berhasil |

## Tahap berikutnya (urut)
**Mulai dari T3** (T2 ditunda).
Tahap dilakukan satu per satu. Setelah tiap tahap: tunjukkan, minta uji user, catat, baru lanjut.

- [x] **T1 Bootstrap proyek** (selesai): Vite + React + TS, tokens CSS, komponen dasar (`SketchCard`, `Button`, `Chip`, `Aska`, `Booth`, `Strip`), port prototipe ke komponen, shell mobile/desktop. Output: zip proyek + cara menjalankan.
- [~] **T2 Pasang aset user + animasi berbasis aset**: DITUNDA ke tahap akhir (digabung dengan T12) sesuai D29. Animasi GSAP tetap dikerjakan di tahap fitur terkait memakai placeholder.
- [ ] **T3 Kamera inti**: getUserMedia, izin, ganti kamera, hitung mundur, tangkap 4 foto, retake, timer 3/5/10 dtk.
- [ ] **T4 Strip composer**: template, warna tema, teks/tanggal/stiker, export PNG resolusi tinggi, animasi cetak dari lubang booth (strip keluar dari booth).
- [ ] **T5 Galeri lokal** (Dexie) + PWA.
- [ ] **T6 Gesture auto-shutter** (peace) + scheduler kualitas.
- [ ] **T7 Backdrop tanpa green screen** (segmentasi) + backdrop pastel/sketsa.
- [ ] **T8 Filter real-time** (WebGL) + **stiker AR wajah** bergaya sketsa.
- [ ] **T9 Export GIF dan video**, story image.
- [ ] **T10 Share via QR** (Worker + R2, kedaluwarsa otomatis).
- [ ] **T11 Elemen tambahan**: SFX, variasi layout, reaksi Aska (idle/menguap/tepuk), sparkle/confetti, upload dari galeri, opsi bahasa, mode kiosk.
- [ ] **T12 Aset dan polesan akhir**: pasang aset final user (ASSETS.md A1-A12) dan sambungkan animasinya, UI final, optimasi performa di HP menengah, aksesibilitas, uji lintas perangkat, deploy.

## Catatan T1 (hasil)
- Proyek ada di `kaframe-app.zip`. Jalankan: `npm install` lalu `npm run dev`. `npm test` (3 tes) dan `npm run build` lulus di sandbox.
- Komponen: `Aska` (props `pose`, `view`), `Booth`, `Strip`, `SvgDefs`; hook `useBoothDemo` memegang urutan demo (siap diganti tangkapan kamera di T3).
- Ilustrasi Aska/booth masih string SVG placeholder (`ui/svgDefs.ts`, `ui/boothArt.ts`), dirender lewat `dangerouslySetInnerHTML`. Diganti PNG saat aset A1-A12 tiba.
- Gaya masih satu `styles/global.css` (diport apa adanya dari prototipe). Dipecah per komponen saat menyentuh komponen terkait.
- Belum ada Motion/GSAP/Pixi di dependensi; ditambahkan saat dipakai (T2 dan seterusnya).
- Default yang dipakai untuk pertanyaan terbuka: teks Inggris, kucing dipertahankan, strip keluar dari lubang booth dikerjakan di T4, styling CSS biasa.

## Pertanyaan terbuka (butuh keputusan user)
1. Bahasa tampilan: Inggris (sesuai mockup) saja, atau tambah Indonesia? (default sementara: Inggris)
2. Kucing di banner: dipertahankan atau dihapus? (default: dipertahankan, opsional)
3. Strip hasil sebaiknya keluar langsung dari lubang di booth (Claude sudah menawarkan, user belum menjawab). Rekomendasi Claude: ya, dikerjakan di T4.
4. Styling: CSS Modules atau Tailwind? (rekomendasi: CSS variables + CSS Modules; putuskan saat T1)
5. ~~Aset ilustrasi: kapan?~~ Terjawab: di tahap akhir (D29).
6. Nama frame/template dan jumlah template awal.

## Masalah dan catatan diketahui
- Claude belum pernah melihat hasil render prototipe secara langsung. Tampilan dan posisi overlay booth (tirai, hitung mundur, Aska di bukaan) perlu dicek user di HP dan laptop; laporkan bagian yang bergeser/terpotong.
- Strip hasil di prototipe masih muncul di kolom kanan, belum dari lubang booth.
- Ilustrasi SVG Aska dan booth hanyalah placeholder kualitas sedang; aset final dari user.
- Hasil visual proyek belum pernah dilihat Claude; user perlu menjalankan `npm run dev` dan mencocokkannya dengan prototipe (seharusnya identik).
- Kamera/ML belum diuji sama sekali.

## Link
- Prototipe (artifact): https://claude.ai/artifact/HZzAq62t7dGaXMGEiAGAS6
- Kode: `prototype/kaframe-prototype.html`
