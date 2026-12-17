# CLAUDE.md — Aturan Kerja Proyek Kaframe

> Baca file ini PERTAMA di setiap sesi. Urutan baca: `CLAUDE.md` → `PROGRESS.md` → `DECISIONS.md` → `PRD.md` → `DESIGN.md` → `TECH.md` → `ASSETS.md`.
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
7. **Proaktif soal panjang sesi.** Kalau sesi sudah panjang, tawarkan memperbarui `PROGRESS.md` dan `DECISIONS.md` sebelum konteks penuh.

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
**Akhir:** perbarui `PROGRESS.md` (apa yang selesai, apa berikutnya), tambah keputusan baru ke `DECISIONS.md`, perbarui `ASSETS.md` (aset yang sudah diterima/masih diminta), lalu berikan versi terbaru file ke user.

## 7. Definisi selesai (per fitur)

Fitur dianggap selesai bila: berjalan di mobile dan desktop, animasi halus (tidak patah), tampilan sesuai `DESIGN.md`, ada state error/izin ditolak/memuat yang ramah (dengan Aska), aksesibel dasar (label, fokus terlihat, reduced motion), dan user sudah mengecek di perangkat nyata.

## 8. Pelajaran dari sesi sebelumnya

- Pixel art 16x16 terlalu kasar. Tema dipindah ke Sketch + Pastel.
- Dark mode otomatis membuat tampilan coklat. Sudah dihapus. Jangan diulang.
- Ilustrasi vektor buatan kode tidak bisa menyamai gambar referensi user. Aset final Aska dan booth berasal dari gambar user (PNG transparan).
- Struktur halaman mengikuti rencana awal (booth interaktif di pusat), bukan landing marketing ala foto.eksen.id.
