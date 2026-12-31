# PROGRESS.md — Status Proyek Kaframe

> Terakhir diperbarui: akhir sesi 3 (handoff, 22 Des 2026). S1-S4 selesai dikodekan. Berikutnya: S5 (Foto Berdua).

## Ringkasan status
Alur Solo lengkap dan berjalan ujung ke ujung: Beranda -> pilih jumlah foto -> kamera -> review -> Customize (Layout, Template, Elemen, Filter, Bingkai) -> Hasil -> Galeri. Foto Berdua masih halaman penanda. Aset ilustrasi Aska/booth tetap di akhir (D29, T12).

## Status uji (oleh user: laptop ThinkPad T440p + Android Vivo Y17s)
| Bagian | Status |
|---|---|
| T1-T11d, S1, S2, S3 | Lolos uji (laporan user) |
| **S4** (elemen, filter, Hasil, 12 template baru) | **Diuji sebagian**: stiker (tambah, seret, hapus) dan template Struk terlihat berfungsi (tangkapan layar user). **Belum dikonfirmasi**: filter (WebGL), video animasi (MediaRecorder), halaman Hasil penuh, seret stiker/teks dengan sentuhan, template baru lain |
| Perbaikan setelah uji S4 (struk + teks bisa digeser, D72) | Kode jadi, belum diuji user |
| PWA install, unggah QR dari HP | Belum diuji (butuh deploy HTTPS / langkah di NEXT_SESSION.md) |
| iPhone/Mac Safari | Tidak ada perangkat |

Uji otomatis di sandbox (Claude): `tsc --noEmit` bersih, **58 tes lolos**, `vite build` berhasil. Kamera, ML, WebGL, MediaRecorder tidak bisa diuji Claude.

## Rencana: 6 tahap pendek
- [x] **S1** Kerangka multi-halaman, kamera baru, review.
- [x] **S2** Mesin layout (51 layout).
- [x] **S3** Mesin template (14 template awal), edit teks langsung, warna bingkai, tukar foto, sidebar HP, flash LED.
- [x] **S4** Elemen (30 doodle, undo), filter (10), halaman Hasil, video animasi, 12 template baru (total 26), teks bisa digeser.
- [ ] **S5 Foto Berdua (one device)** — BERIKUTNYA. Lihat rencana di bawah.
- [ ] **S6 Polesan akhir**: animasi besar (GSAP/Motion), mode kualitas otomatis untuk Y17s, Open Graph, audit aksesibilitas, self-host font (D74), deploy Cloudflare Pages (SPA fallback BrowserRouter), PWA, uji QR dari HP, template tambahan (user ingin terus menambah).
- [ ] **T12 (terakhir)** Aset Aska/booth dari user (ASSETS.md A1-A12), merapikan Beranda (demo booth, Meet Aska disimpan di kode, belum ditampilkan), **elemen ilustrasi dari AI (ELEMENTS_PROMPT.md)**.

### Rencana S5 (usulan Claude, konfirmasi dulu dengan user)
- Rute: `/berdua` (pilih layout, tanpa pilih jumlah), `/berdua/kamera`, lalu memakai ulang `/review`, `/customize` (tanpa tab Layout), `/hasil`.
- Layout Foto Berdua: strip 4 bawah/samping, strip 3 atas/samping, 2+2, **Love 3x3** (9 kotak; garis hati hanya di pemilihan dan kamera, bukan di hasil), beberapa gaya per jenis. Tiap kotak berisi **dua foto** (kiri lalu kanan).
- Cara memakai mesin yang ada: tambahkan konsep "kotak berpasangan" pada layout (satu slot dibagi dua setengah, masing-masing satu foto) sehingga `buildScene`, template, elemen, filter, Hasil, dan video bisa dipakai ulang. Jumlah foto = 2 x jumlah kotak; Love 3x3 = 18 jepretan.
- Kamera: fitur sama dengan Solo; tampilkan setengah bingkai (kiri/kanan) dan teks perintah pose ("Make a heart"); urutan: kotak demi kotak, kiri dulu lalu kanan; label "Kiri"/"Kanan" jelas; setengah layar diredupkan bergantian.
- Pertanyaan untuk user di awal S5: daftar layout Berdua, daftar teks perintah pose (EN/ID), apakah kamera boleh dicermin per sisi, apakah Love 3x3 hasilnya hati atau kotak biasa (PRD: garis hati tidak muncul di hasil).

## Daftar uji S4 (yang masih perlu dikonfirmasi user)
1. Tab Elemen: tambah, seret (laptop dan HP sentuh), Urungkan, Hapus, Hapus semua; ganti layout/template, stiker tetap di tempatnya.
2. Tab Filter: 10 filter; contoh tampil; hasil PNG berfilter; catat waktu di Y17s dengan 8-9 foto.
3. 12 template baru dengan beberapa layout: cek tidak ada teks menimpa foto.
4. Teks bisa digeser (seret) dan diketuk (edit); "Posisi teks awal" mengembalikan.
5. Klik "Selesai": halaman Hasil: PNG, QR, GIF, story, video slideshow, **video animasi** (lancar? bagian "cut" Tiket/Perangko/Struk benar?).
6. Galeri: satu entri per sesi.

## Pertanyaan terbuka
1. Stiker saat ini ukuran tetap tanpa putar/ubah ukuran: cukup, atau tambah putar/ubah ukuran?
2. Filter satu untuk semua foto: cukup, atau per foto?
3. Template tambahan: user ingin lebih banyak (terus bertambah); daftar ide ada di bawah.
4. Template yang paling cocok dengan layout tertentu (mis. Koran dengan layout foto besar): menyarankan layout otomatis? (user: "udah seperti ini saja dulu").
5. Video (c) "hidup di tiap slot": menyusul bila Y17s kuat.

Ide template berikutnya: Passport/ID card, Kalender, Polaroid dinding bertali, Peta/postcard, Bunga kering, Kaset/vinyl, Ujian/rapor lucu, Menu kafe, Boarding kereta, Cermin kamar, Pixel-free retro arcade (tanpa pixel art, D3 melarang), Tema musiman (Natal, Lebaran, ulang tahun), Wedding minimal, Graduation.

## Masalah dan catatan diketahui
- Claude tidak bisa melihat render; semua tampilan dikonfirmasi user.
- Font template butuh internet saat pertama dibuka (D74). Tanpa itu teks memakai font cadangan.
- Kanvas 9 foto bisa sangat besar (layout satu kolom); cek memori di Y17s.
- Model ML diunduh `scripts/get-models.mjs` saat `npm run dev`.
- Deploy dengan BrowserRouter butuh fallback ke `index.html` (Cloudflare Pages umumnya menangani bila tidak ada `404.html`).
- Kode lama yang disimpan tapi tidak tampil: backdrop clouds/dots/stars, `ui/Booth`, `ui/Strip`, `Meet`, `HeroAska` pose lain.
- Telinga anjing (stiker AR) digambar kode; posisinya dikonfirmasi pas oleh user.

## Riwayat tahap sesi 3
S1 (21 Des): kerangka halaman, kamera, review. Revisi: hasil mengikuti preview (D63), hamburger. S2: layout. Revisi: sidebar (D68), flash LED (D67). S3: template. S4: elemen, filter, Hasil, 12 template, lalu perbaikan struk dan teks bisa digeser (D72).
