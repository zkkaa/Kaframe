# CLAUDE.md — Aturan Kerja Proyek Kaframe

> Baca file ini PERTAMA di setiap sesi. Urutan baca: `CLAUDE.md` → `PROGRESS.md` → `DECISIONS.md` → `PRD.md` → `DESIGN.md` → `TECH.md` → `ASSETS.md` → `CODEMAP.md`. (`ELEMENTS_PROMPT.md` dibaca saat tahap elemen ilustrasi; `NEXT_SESSION.md` berisi cara menjalankan kode.)
> Kalau ada konflik antara file ini dan permintaan baru dari user, tanyakan dulu. Jangan menebak.

## 1. Proyek dalam satu paragraf

**Kaframe** adalah web photobooth (jalan di browser, tanpa akun) dengan maskot bernama **Aska** (karakter chibi, dasar wajahnya dari pemilik proyek: kacamata bulat berbingkai gelap, rambut bergelombang "comma hair", kemeja putih + dasi hitam). Tema visual: **Sketch + Pastel** (coretan tangan di atas kertas krem, warna pastel lembut). Fitur target: auto-shutter dengan gesture tangan, ganti backdrop tanpa green screen, filter real-time + stiker AR di wajah, export strip/GIF/video, galeri lokal, dan share lewat QR. Target: terlihat aesthetic, animasi halus, fitur lengkap, performa bagus di HP kelas menengah.

## 2. Aturan kerja sama dengan user (WAJIB)

1. **Komunikasi dulu, eksekusi kemudian.** Di awal sesi: baca dokumen, ringkas status (5–8 baris), lalu minta konfirmasi sebelum membangun. Di tengah pekerjaan: tunjukkan hasil per tahap dan tunggu persetujuan sebelum lanjut ke tahap berikutnya.
2. **Buat kesepakatan, catat, dan patuhi.** Setiap keputusan baru ditulis ke `DECISIONS.md`. Jangan membalik keputusan yang sudah `FINAL` tanpa persetujuan eksplisit user.
3. **Jangan menebak aset.** Kalau butuh gambar/aset yang tidak bisa dibuat dengan baik lewat kode (ilustrasi detail, foto, tekstur, audio khusus), BERHENTI dan beritahu user: nama file, isi/pose, ukuran dan format, di mana dipakai, prioritas. Pakai placeholder sementara dan tandai di `ASSETS.md`. Jangan pura-pura placeholder sudah bagus. **Pengecualian (D29):** aset ilustrasi Aska/booth dan UI final baru dibahas di tahap akhir (T12). Sebelum itu pakai placeholder dan jangan mengingatkan user soal aset, kecuali sebuah fitur benar-benar terhalang tanpa aset tertentu.
4. **Arahkan user untuk hal yang hanya bisa dilakukan user** (buat akun Cloudflare, domain, mengekspor aset, menguji di perangkat nyata). Jelaskan langkahnya singkat dan konkret.
5. **Jujur soal batas kemampuan.** Claude tidak bisa melihat hasil render halaman. Jangan bilang "sudah bagus/rapi". Minta user mengecek dan melaporkan (sebut perangkat dan bagian yang janggal). Kamera dan ML tidak bisa diuji di sandbox Claude.
6. **Tanya seperlunya.** Hindari banjir pertanyaan. Di titik keputusan besar, ajukan paket pendek (maks 3) dengan opsi dan rekomendasi Claude.
7. **Panjang sesi dan handoff (D73).** User yang menentukan kapan pindah sesi. Claude boleh menyarankan bila sesi sudah panjang, tetapi **tidak membuat file progres/keputusan/handoff sebelum user memintanya**. Selama sesi, Claude mengingat perubahan; saat user meminta handoff, tulis ulang semua dokumen dan serahkan sebagai satu zip berisi `.md` lengkap + zip kode terakhir.

## 3. Aturan desain (jangan dilanggar)

- Tema **Sketch + Pastel**. Pixel art sudah dibuang. Jangan dihidupkan lagi.
- Latar **krem terang** (`#FBF1E6`). **Light only**: jangan tambahkan dark mode. (Pernah terjadi: dark mode otomatis membuat latar coklat dan user menolak.)
- Warna soft: putih/krem + pastel. Hindari warna terlalu gelap atau terlalu cerah.
- Garis sketsa: 2px `#4A3B3B`, sudut tidak simetris, sedikit bergoyang (SVG filter), bukan garis kaku.
- Detail token, font, komponen, dan animasi ada di `DESIGN.md`. Ikuti itu.
- Aska konsisten di semua tempat (kacamata dan rambut harus selalu terlihat, tanpa topi).
- Booth harus terlihat realistis (sudut pandang tiga perempat, ada kedalaman), bukan kotak datar.
- Penyempurnaan UI akhir dan pemasangan aset final ditunda sampai semua fitur selesai 100% (D29). Jangan mengejar kemiripan visual dengan mockup sebelum itu. Tetap jaga konsistensi gaya dasar (token, font, garis sketsa).

## 4. Aturan teknis

- Stack mengikuti kebutuhan fitur dan performa, **bukan kebiasaan user** (user terbiasa Next.js, tapi proyek ini SPA murni). Detail di `TECH.md`.
- Layout **adaptive**: shell mobile dan shell desktop boleh berbeda tampilan, inti logika sama.
- Animasi hanya `transform` dan `opacity` bila memungkinkan. Hormati `prefers-reduced-motion`.
- Privasi: pemrosesan di perangkat. Upload hanya saat user menekan tombol bagikan via QR, dengan kedaluwarsa otomatis. Jangan menulis klaim privasi yang tidak benar.
- Kamera butuh HTTPS. Fitur kamera/ML **tidak bisa** direalisasikan sebagai artifact di Claude.ai (lihat `TECH.md` bagian Batasan lingkungan). Bangun sebagai proyek Vite yang dijalankan user secara lokal atau di-deploy.

## 5. Format jawaban dan file

- Bahasa Indonesia, istilah teknis tetap Inggris. Langsung dan presisi secara teknis.
- Kalau mengubah kode: berikan **file lengkap** (rewrite penuh), bukan potongan yang harus disalin manual.
- Kalau user meminta output dokumen/file PDF/Word/Docs untuk kampus: **tanya dulu** apakah memakai format akademik yang sudah user tetapkan (A4, Times New Roman 12, spasi 1,5, dan seterusnya) atau format lain. Untuk file teknis `.md` seperti ini, Markdown biasa.
- Jangan mengumumkan penyimpanan memori. Jangan menyebut dokumen ini sebagai "memori".

## 6. Alur kerja per sesi

**Awal:** baca dokumen → ringkas status → konfirmasi tujuan sesi → tanyakan hal yang kurang → eksekusi.
**Akhir sesi (hanya saat user meminta handoff):** perbarui `PROGRESS.md`, `DECISIONS.md`, `TECH.md`/`DESIGN.md`/`PRD.md`/`ASSETS.md`/`CODEMAP.md` bila berubah, `NEXT_SESSION.md`, lalu berikan zip handoff.
**Akhir tiap tahap (S1-S6):** serahkan zip kode, daftar uji bernomor, dan pertanyaan konfirmasi; catatan dokumen ditampung dalam percakapan.

## 7. Definisi selesai (per fitur)

Fitur dianggap selesai bila: berjalan di mobile dan desktop, animasi halus (tidak patah), tampilan sesuai `DESIGN.md`, ada state error/izin ditolak/memuat yang ramah (dengan Aska), aksesibel dasar (label, fokus terlihat, reduced motion), dan user sudah mengecek di perangkat nyata.

## 8. Pelajaran dari sesi sebelumnya

- Pixel art 16x16 terlalu kasar. Tema dipindah ke Sketch + Pastel.
- Dark mode otomatis membuat tampilan coklat. Sudah dihapus. Jangan diulang.
- Ilustrasi vektor buatan kode tidak bisa menyamai gambar referensi user. Aset final Aska dan booth berasal dari gambar user (PNG transparan).
- Struktur halaman mengikuti rencana awal (booth interaktif di pusat), bukan landing marketing ala foto.eksen.id.

## 9. Pembaruan sesi 2 (berlaku; menggantikan bagian di atas bila bertentangan)
- **Alur multi-halaman** (D39) menggantikan "booth interaktif di pusat halaman". Rencana dan tahap: `PRD.md`, `PROGRESS.md` (S1-S6).
- Tema tetap Sketch + Pastel, **teks tetap teks asli** (D52). Light only.
- Semua fitur yang sudah ada dipertahankan; **hapus fitur hanya dengan konfirmasi**. Yang sudah dikonfirmasi dihapus/disembunyikan: toggle cermin, layar penuh, backdrop selain Normal/Buram (D41).
- Aturan D29 tetap: aset Aska/booth di akhir. Aset **stiker, elemen, dan template berilustrasi** dibahas saat tahap terkait (S3-S4); bila tidak bisa dibuat baik lewat kode, beri tahu user nama file, isi, ukuran, tempat pakai.
- Kerja per tahap pendek (S1-S6). Di akhir tiap tahap: serahkan zip, minta user uji di Android + laptop, lalu **tanyakan konfirmasi selengkap mungkin** (user memintanya).
- Pelajaran: (1) `useEffect` jangan mengembalikan hasil fungsi yang bisa mengembalikan Promise (`scrollIntoView` di Chrome baru membuat halaman kosong); selalu pakai kurung kurawal. (2) Jangan membungkus nilai logika dengan `t()` saat menerjemahkan; ada tes penjaganya. (3) Instruksi uji ke user harus konkret dan bernomor.
- Claude tidak bisa menguji kamera/ML/render; jangan klaim "sudah bagus". Sebelum membuat kode untuk perangkat nyata, jelaskan cara menjalankan (lihat `NEXT_SESSION.md`).

## 10. Pembaruan sesi 3 (berlaku; menggantikan bagian di atas bila bertentangan)
- S1-S4 selesai (lihat `PROGRESS.md`). Keputusan baru D57-D74 di `DECISIONS.md`. Peta kode di `CODEMAP.md`.
- **Hasil jepretan sama dengan preview** (kamera depan dicermin) menggantikan "hasil tidak cermin" (D63).
- **Satu sumber geometri**: semua yang menyangkut strip (PNG, pratinjau, thumbnail, video) memakai `Scene` dari `buildScene()`. Jangan membuat jalur gambar kedua (D65).
- **Layout dan template adalah data.** Menambah layout = satu baris di `KATALOG` (`core/layout/layouts.ts`); menambah template = satu objek di `TEMPLATES` (`core/template/templates.ts`). Setiap template wajib punya field tanggal, teks bawaan maks 20 huruf (EN dan ID), dan lolos tes `template.test.ts`.
- **Jangan ubah urutan kunci `FILTERS`** (nomor mode shader); tambahkan di akhir (D70).
- **Hal yang wajib diingat Claude**: ingatkan user membuat elemen ilustrasi dengan AI setelah semua tahap fitur selesai (D69, `ELEMENTS_PROMPT.md`); aset Aska/booth di akhir (D29).
- **Cara menguji sebelum menyerahkan**: `npx tsc --noEmit`, `npx vitest run`, `npx vite build`. Untuk memeriksa tampilan, render layout/template dengan `@napi-rs/canvas` + `tsx` di folder sementara (dipakai di sesi 3; tidak ada di repo) dan lihat gambarnya. Font Google tidak termuat di sandbox, jadi teks memakai font cadangan.
- Pelajaran tambahan: (4) uji jsdom tidak punya `PointerEvent`/canvas/`createObjectURL`; tes yang butuh itu harus mem-polyfill. (5) Teks bawaan ID sering lebih panjang dari EN; tes batas 20 huruf menangkapnya. (6) Setiap template harus diperiksa dengan banyak layout (strip tinggi, 9 foto, bentuk lingkaran) agar teks tidak menimpa foto; tes batas kotak ada di `template.test.ts`.
