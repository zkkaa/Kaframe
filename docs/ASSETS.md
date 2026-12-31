# ASSETS.md — Daftar Aset dan Arahan

> **Jadwal (D29): semua aset ilustrasi diserahkan di TAHAP AKHIR (T12)**, setelah fitur selesai 100%. Sampai saat itu placeholder dipakai dan user tidak perlu membuat aset. Daftar di bawah menjadi acuan saat tahap itu tiba.

> Aturan: kalau sebuah aset tidak bisa dibuat dengan baik lewat kode, Claude WAJIB memberi tahu user: nama file, isi, ukuran/format, tempat pemakaian, prioritas. Sementara itu pakai placeholder dan tandai statusnya di sini.
> Status: `BELUM` (belum ada) · `PLACEHOLDER` (sementara, dibuat Claude lewat kode) · `DITERIMA` (dari user, sudah dipasang).

## A. Aset yang user buat manual (prioritas tinggi)

| ID | File | Isi | Spesifikasi | Dipakai di | Status |
|---|---|---|---|---|---|
| A1 | `aska-wave.png` | Aska melambai (tangan kanan) | PNG transparan, badan penuh, tinggi min. 1600px | Hero, loading, sapaan | PLACEHOLDER (SVG) |
| A2 | `aska-idle.png` | Aska berdiri tenang, mata terbuka | sama | Booth, idle | PLACEHOLDER |
| A3 | `aska-blink.png` | Aska idle dengan mata tertutup | sama, pose identik dengan A2 | Animasi berkedip | PLACEHOLDER |
| A4 | `aska-surprised.png` | Kaget, mulut "o" | sama | Saat blitz | PLACEHOLDER |
| A5 | `aska-thumbsup.png` | Jempol | sama | Strip selesai | BELUM |
| A6 | `aska-clap.png` | Tepuk tangan | sama | Hasil siap | BELUM |
| A7 | `aska-yawn.png` | Menguap/ngantuk | sama | Idle lama | BELUM |
| A8 | `aska-peek.png` | Mengintip dari samping | sama | Error/izin kamera, mengintip tirai | BELUM |
| A9 | `booth-body.png` | Badan booth tampak tiga perempat, **lubang pintu transparan** | PNG transparan, lebar min. 1600px | Hero dan section booth | PLACEHOLDER (SVG) |
| A10 | `booth-curtain-left.png`, `booth-curtain-right.png` | Panel tirai terpisah (menggantung, hem bergelombang) | PNG transparan, tinggi sama dengan lubang pintu | Animasi tirai | PLACEHOLDER (SVG) |
| A11 | `booth-interior.png` | Dinding dan lantai dalam booth (tanpa karakter) | PNG, rasio sesuai lubang pintu | Latar di balik Aska | PLACEHOLDER (CSS) |
| A12 | `booth-sign.png` | Papan lampu "Kaframe" (opsional jika sudah ada di A9) | PNG transparan | Atap booth | OPSIONAL |

Catatan A1-A8: semua pose harus **satu kanvas, satu ukuran, posisi kaki sejajar**, agar bisa ditukar tanpa melompat. Pose identik kecuali bagian yang berubah (mata, tangan).

## B. Aset pendukung (opsional, user boleh buat sendiri atau biarkan Claude)
| ID | File | Isi | Status |
|---|---|---|---|
| B1 | `cat-peek.png` | Kucing mengintip untuk banner | PLACEHOLDER (SVG) |
| B2 | `logo-kaframe.svg/png` | Logo teks + ikon kamera tulisan tangan | PLACEHOLDER |
| B3 | `paper-texture.jpg` | Tekstur kertas seamless 1024px | PLACEHOLDER (noise SVG) |
| B4 | `og-image.png` | 1200x630 untuk preview link | BELUM |
| B5 | `stickers/*.png` | Bintang, hati, awan, bunga, pita, dll bergaya krayon | PLACEHOLDER (SVG) |
| B6 | `sfx/*.mp3` | coin, beep, shutter, print | BELUM (bisa disintesis dengan WebAudio) |
| B7 | `frames/*.png` | Dekorasi frame strip (pita, bintang, bunga) | BELUM |

## C. Yang dibuat Claude lewat kode
Ikon UI, doodle, garis bergelombang, awan, bintang, hati, tekstur kertas, template frame (warna dan layout), efek filter, favicon, animasi, SFX sintetis.

## D. Panduan membuat aset konsisten
- Pakai **gambar referensi yang sama** (mockup Aska) untuk setiap pose, dengan seed/gaya yang dikunci bila alat generator mendukung.
- Gaya: krayon/pensil lembut, garis cokelat tua tipis, warna pastel, kertas krem, tanpa bayangan keras.
- Latar transparan bersih (periksa tepi: tidak ada halo putih). Ekspor PNG-24 dengan alpha. Kompres (mis. Squoosh/TinyPNG), target di bawah 300 KB per gambar. Sediakan versi @2x bila perlu.
- Kerangka prompt yang bisa diadaptasi (sesuaikan dengan alat yang dipakai):
  ```
  Chibi character "Aska": wavy dark comma hair with bangs, round dark-framed glasses,
  rosy cheeks, white shirt, black tie, dark trousers, lavender sneakers.
  Soft crayon sketch style, thin brown outline, pastel colors, warm cream paper feel.
  Pose: <waving | idle | surprised | thumbs up | clapping | yawning | peeking>.
  Full body, centered, transparent background, same proportions as the reference image.
  ```
- Penamaan: huruf kecil, kebab-case, sesuai tabel. Folder proyek: `public/art/aska/`, `public/art/booth/`, `public/art/props/`.

## E. Cara menyerahkan aset ke Claude
Lampirkan file di chat sesi berikutnya (PNG satu per satu atau zip). Sebutkan ID aset (mis. "A1-A4"). Claude akan memasangnya, menyesuaikan posisi/animasi, dan memperbarui kolom Status di sini.

## F. Hal lain yang hanya bisa dilakukan user
| Kebutuhan | Kapan | Catatan |
|---|---|---|
| Akun Cloudflare (Pages/R2/Workers) | Tahap QR | Gratis cukup untuk awal |
| Domain (opsional) | Saat deploy | Bisa pakai subdomain bawaan dulu |
| Uji di perangkat nyata (Android menengah, iPhone) | Setiap tahap fitur | Laporkan model perangkat, browser, dan bagian yang janggal |
| Keputusan bahasa UI, kucing banner, nama frame | Lihat PROGRESS.md | |

## G. Aset tambahan untuk rencana sesi 2 (dibahas saat tahapnya)
D29 tetap: aset Aska dan booth (A1-A12) di akhir. Yang di bawah ini diminta saat S3-S4.
| ID | Isi | Spesifikasi | Dipakai di | Status |
|---|---|---|---|---|
| G1 | Elemen/stiker ilustrasi (kucing, bunga, permen, kamera, kaset, pita, wajah kuning berbagai ekspresi, dll.), **dibuat user dengan AI: satu gambar berisi banyak elemen** | Panduan, prompt, dan spesifikasi lengkap di `ELEMENTS_PROMPT.md`. PNG transparan, folder `public/art/elements/` | Tab Elemen | Set awal 30 doodle kode sudah terpasang (S4). **Claude wajib mengingatkan user setelah semua tahap fitur selesai** (D69). Pemotong sheet dan pemuat manifest dibuat Claude saat user menyerahkan gambar |
| G2 | Hiasan template berilustrasi (karakter, kolase, tekstur kayu/kain/kertas) | PNG transparan atau JPG seamless, folder `public/art/templates/` | Tab Template (batch berikutnya) | BELUM. 26 template saat ini semuanya dari kode; user belum meminta aset ini |
| G3 | Open Graph image 1200x630 | PNG | Pratinjau link | Dibuat di S6 (kode atau user) |
Panduan: jangan menyalin artwork/merek dari gambar referensi; buat orisinal atau gunakan sumber berlisensi. Referensi gaya ada di knowledge Project.

## H. Font (bukan aset user)
Gaegu, Fraunces, Nunito, Playfair Display, Special Elite, UnifrakturCook (semua Google Fonts, lisensi terbuka; D74). Rencana S6: self-host agar tidak bergantung internet.
