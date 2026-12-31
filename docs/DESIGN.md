# DESIGN.md — Sistem Desain Kaframe (Sketch + Pastel)

## 1. Konsep dan nuansa
Hangat, lembut, seperti buku sketsa: coretan tangan di atas kertas krem, warna pastel, ilustrasi chibi Aska, sentuhan doodle (bintang, hati, percikan). Ramah dan playful, bukan retro-pixel, bukan gelap. Referensi utama: mockup user ("Little moments, lovely frames.").

## 2. Palet (design tokens)
| Token | Hex | Pemakaian |
|---|---|---|
| `--paper` | `#FBF1E6` | Latar halaman (plus tekstur noise halus) |
| `--card` | `#FFF9F1` | Kartu, panel |
| `--ink` | `#3B2F2F` | Teks utama |
| `--line` | `#4A3B3B` | Garis sketsa 2px |
| `--coral` | `#E5604C` | Tombol utama, aksen, banner |
| `--blush` | `#FAD3CB` | Nav aktif, lingkaran nomor |
| `--butter` | `#FBE3A0` | Badge, highlight |
| `--lilac` | `#D9C9EE` | Garis bawah judul, pita |
| `--sky` | `#C4DAF0` | Awan, ikon kamera |
| `--sage` | `#C3D6B0` | Semak, aksen hijau |
| booth coral | `#F29A8A` / `#D9705F` (sisi) / `#F7B1A3` (atap) | Badan booth |
| krem booth | `#FFF1D0`, `#FFF3D6` | Papan nama, panel, trim |
| tirai | `#F7EBD2` (lipatan `#E9DCBC`) | Tirai |
| kulit | `#FBDCC3` | Aska |
| rambut/dasi | `#3B2F2F` / `#2E2A33` | Aska |
| sepatu | `#E4DAF5` | Aska |

Aturan: teks krem di atas coral hanya untuk teks besar/tebal (kontras sekitar 3,5:1). Teks kecil memakai `--ink`.

## 3. Tipografi
| Peran | Font | Catatan |
|---|---|---|
| Headline | **Fraunces** 800, italic 700 untuk kata aksen | "lovely frames." italic coral + garis bergelombang |
| Hand/label/tombol/nav | **Gaegu** 700 | Kesan tulisan tangan |
| Body | **Nunito** 400/700 | Terbaca |
Semua dari Google Fonts (siapkan fallback). Headline desktop `clamp(2.6rem,5vw,4rem)`.

## 4. Teknik sketsa
- Border: elemen `.sk` memakai `::before` dengan `border: 2px solid var(--line)`, radius tidak simetris (mis. `22px 16px 24px 14px / 14px 24px 16px 22px`), dan `filter: url(#r)`.
- Filter `#r`: `feTurbulence` (fractalNoise, baseFrequency `.022`, numOctaves 2, seed 4) + `feDisplacementMap` scale `2.2`. Nilai lebih tinggi terlihat seperti sobekan, jangan dinaikkan.
- Isi warna (fill) tanpa filter, garis dengan filter, supaya terlihat seperti diwarnai dan digaris terpisah.
- Arsiran (hatch) tipis pada sisi bayangan booth (pattern 45°, opacity 0,3).
- Tekstur kertas: noise SVG sebagai `background-image` (opacity sangat rendah).
- Doodle: bintang, hati (symbol SVG dengan `--fill`), percikan, awan, garis miring kuning.

## 5. Komponen
- **Button** (`.btn.sk`): coral, teks krem, Gaegu 1.35rem, hover naik 2px + miring 1°, active turun 1px. Varian `cr` (krem) dan `sm`.
- **Pill/badge**: butter, huruf kapital kecil (sesuai mockup).
- **Card** (`.card.sk`): `--card`, nomor dalam lingkaran blush, ikon di kanan.
- **Chip** (pilih warna frame): pill, aktif = butter.
- **Bubble** (gelembung bicara Aska): putih, ekor kecil.
- **Ribbon** (pita teks berjalan): lilac, border atas-bawah, teks Gaegu.
- **Banner**: coral blob, teks krem, kucing mengintip (opsional), tombol krem.
- **Strip**: bingkai warna tema, washi tape di atas, 4 foto berlatar pastel, caption "kaframe ♥ 4 poses".

## 6. Aska (maskot)
- Chibi: kepala besar, mata bulat berkilau, kacamata bulat, pipi merah muda, rambut gelombang bergaya comma berponi, kemeja putih + dasi hitam + pin kecil, celana gelap, sepatu lavender. Tangan kiri di saku, tangan kanan melambai.
- Pose: idle, blink (mata tertutup), wave (lambai), surprised (mulut "o"). Rencana tambahan: thumbs-up, tepuk tangan, menguap, mengintip.
- Rambut dan kacamata WAJIB selalu terlihat. Tanpa topi.
- Implementasi prototipe: satu `<g id="aska">` dipakai ulang dengan `<use>`; pose diatur custom property CSS (`--ad`, `--aw`, `--eo`, `--ec`, `--ms`, `--mo`) lewat kelas `p-wave`, `p-blink`, `p-surp`.
- Aset final: PNG transparan dari user (lihat `ASSETS.md`). Saat tiba, ganti implementasi SVG dengan gambar + animasi CSS/GSAP.

## 7. Booth (anatomi)
Sudut pandang tiga perempat: papan lampu "Kaframe" berikon kamera di atap, atap menjorok, sisi kanan berarsir, alas bertingkat, bohlam berkedip, panel foto di kiri, kotak koin dan lubang keluaran di kanan, stiker bintang, plakat "insert coin ✦ 4 poses", ventilasi, bukaan melengkung berbingkai krem.
- Tirai menggantung di rel dengan lipatan dan hem bergelombang. Saat dibuka: `scaleX(.2)` ke sisi kiri/kanan (gather) + pita pengikat muncul. Durasi 1,3 detik, easing `cubic-bezier(.6,0,.3,1)`.
- Saat tertutup, sepatu Aska mengintip dari bawah tirai.
- Overlay interaktif dipetakan dari koordinat SVG `viewBox 0 0 520 620`: bukaan dalam di `left 27.3%, top 24.2%, width 39.2%, height 51.9%`, radius atas `20.6% / 13%`.
- Mobile: booth `width:118%; margin-left:-9%` (tepi dipangkas agar Aska terlihat besar).

## 8. Layout halaman (rencana awal, sudah disetujui)
1. Header (logo kamera + Kaframe + tagline, nav, tombol Start booth)
2. Hero: kiri headline/badge/CTA, kanan panggung Aska (awan, bintang, gelembung, stiker "free · no sign-up")
3. Pita teks berjalan
4. **Try the booth**: booth interaktif + kontrol (Insert coin, chip warna) + strip hasil
5. Meet Aska: 4 pose
6. How it works: 3 kartu
7. Banner coral + kucing + "Let's go"
8. Footer: ikon sosial + "Made for little moments. ♥"

## 9. Gerak (motion)
| Gerak | Spesifikasi |
|---|---|
| Strip tercetak | `translateY(-104%)→0`, 1,9 dtk, `cubic-bezier(.3,.7,.3,1)` |
| Countdown | angka "pop": scale 1,8→1 dengan overshoot (0,5 dtk) |
| Blitz | overlay putih, opacity 1→0 (0,5 dtk) |
| Aska lambai | rotasi ±9° bolak-balik, 1,6 dtk, origin bahu |
| Aska berkedip | tiap sekitar 3,2 dtk, 170 ms |
| Percikan/bintang | kedip `steps(2)` 1,6 dtk |
| Bohlam booth | kedip `steps(2)` 1,4 dtk, selang-seling |
| Pita teks | 40 dtk linear loop |
Semua dimatikan/dipercepat saat `prefers-reduced-motion`. Rencana: sequence kompleks pakai GSAP timeline, transisi UI pakai Motion.

## 10. Responsif
- Breakpoint utama: 850px (grid booth+strip) dan 900px (nav, hero 2 kolom, kartu 3 kolom).
- Mobile boleh berbeda tampilan dari desktop asalkan tetap rapi dan aesthetic (kesepakatan user). Nav disembunyikan di mobile, tombol Start booth tetap.

## 11. Copy
Teks UI saat ini Inggris, mengikuti mockup. Nada: pendek, hangat. Opsi Indonesia: lihat `DECISIONS.md` (belum diputuskan).

## 12. Do dan Don't
- DO: garis sketsa, pastel, krem, doodle, animasi halus, Aska ekspresif.
- DON'T: pixel art, dark mode, warna neon/jenuh, sudut siku kaku, bayangan keras hitam, efek goyang berlebihan.

## 13. Halaman dan komponen baru (sesi 2)
Rute: `/` Beranda, `/solo` pilih jumlah, `/solo/kamera`, `/review`, `/customize`, `/hasil`, `/galeri`, `/berdua` (pilih layout), `/berdua/kamera`. Navbar tetap: Beranda, Foto Berdua, Galeri, tombol Mulai foto, tombol ID/EN.
- **Overlay pengantar kamera:** latar buram, teks tengah, tombol "Lewati".
- **Kamera:** teks petunjuk kecil di bawah; ikon putar untuk ganti kamera; ikon flash; segmen timer 3/5/10; segmen latar Normal/Buram; strip pilihan stiker AR; tombol "Mulai hitung mundur".
- **Customize:** dua kolom (hasil kiri, kontrol kanan; di HP hasil di atas, kontrol di bawah dengan tab bergulir). Tab: Layout, Template, Elemen, Filter, Bingkai. Elemen digeser dengan pointer; tombol hapus/undo.
- **Review:** grid foto, tiap foto punya "Ulangi foto ini".
- **Foto Berdua:** pemandu hati 3x3 dan lengkung hanya sebagai overlay kamera; label "Kiri"/"Kanan" jelas; setengah layar kamera diredupkan bergantian.
- Semua gaya mengikuti token yang ada (krem, pastel, garis sketsa 2px, Gaegu/Fraunces/Nunito).

## 14. Pola UI sesi 3 (sudah dibangun)
- **Navbar:** desktop satu baris (logo | Beranda, Foto Berdua, Galeri | suara, ID/EN | Mulai foto). HP: logo + tombol Mulai foto + hamburger; hamburger membuka **sidebar kanan** (lebar maks 320px), isi: Beranda, Foto Berdua, Galeri, suara, ID/EN; latar halaman diburamkan ringan (`backdrop-filter`), scroll dikunci.
- **Pilih jumlah:** kartu sketsa dengan ikon titik-titik sesuai bentuk grid; muncul berurutan (stagger).
- **Kamera:** halaman (bukan modal); overlay pengantar buram; tombol ikon bulat 44px (flash, ganti kamera); chip timer, latar, stiker; thumbnail progres.
- **Customize:** dua kolom >= 900px; tab berbentuk pil (bergulir di HP); panel animasi masuk ringan. Pratinjau memiliki lapisan interaktif: teks (kursor grab, ketuk = edit), foto (ketuk dua / seret = tukar), elemen (seret; tombol hapus bulat di pojok elemen terpilih). Outline putus-putus koral saat hover, solid saat dipilih.
- **Hasil:** gambar di kiri (jatuh masuk dengan sedikit putar), tombol dan format di kanan; confetti.
- **Animasi** hanya `transform`/`opacity`: keyframes `kf-rise`, `kf-drop`, `kf-fade`, `kf-pop`, `kf-panel`; `prefers-reduced-motion` mematikannya (global.css). User meminta animasi dimaksimalkan: pass besar GSAP/Motion di S6.
