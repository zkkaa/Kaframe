# DECISIONS.md — Log Keputusan dan Kesepakatan

Status: `FINAL` (jangan diubah tanpa persetujuan user) · `SEMENTARA` (default, boleh ditinjau) · `TERBUKA`.
Semua tercatat dari sesi 1 (16 Des 2026).

| ID | Keputusan | Alasan | Status |
|---|---|---|---|
| D01 | Nama web **Kaframe**, maskot **Aska** | Pilihan user | FINAL |
| D02 | Tech stack mengikuti kebutuhan fitur/performa, bukan kebiasaan user | Permintaan eksplisit user | FINAL |
| D03 | SPA **Vite + React + TS**, bukan Next.js | Tidak butuh SSR; kontrol kamera/WebGL | FINAL |
| D04 | ML dengan MediaPipe Tasks Vision (hand, segmentation, face) | Satu ekosistem, jalan di browser | FINAL |
| D05 | Render/filter WebGL (PixiJS atau shader custom); GIF gifenc; galeri Dexie; PWA | Performa 60fps dan ringan | FINAL |
| D06 | Share QR dengan **upload sementara** (Cloudflare R2 + Worker, link kedaluwarsa), bukan P2P | WebRTC P2P rapuh di jaringan seluler; user menyerahkan pilihan ke rekomendasi Claude | FINAL |
| D07 | Foto diproses di perangkat; upload hanya saat Bagikan | Privasi; klaim harus jujur | FINAL |
| D08 | Tema visual semula **retro pixel** (palet Sunset Booth) → diganti **Sketch + Pastel** | Pixel dirasa sulit/kasar; user suka mockup sketsa pastel | FINAL |
| D09 | Pixel art dan palet Sunset/Mint Arcade/Grape dibuang | Mengikuti D08 | FINAL |
| D10 | **Light only**, latar krem; tanpa dark mode | Dark mode sempat membuat latar coklat dan ditolak user | FINAL |
| D11 | Palet dan gaya mengikuti mockup user (lihat DESIGN.md) | Preferensi kuat user | FINAL |
| D12 | Layout **adaptive**: mobile dan desktop boleh berbeda | Supaya keduanya tetap bagus | FINAL |
| D13 | Prototipe dibuat langsung di kode, **tanpa Figma** | Menghindari kerja dua kali; gerak perlu divalidasi | FINAL |
| D14 | Susunan halaman: hero → pita → booth interaktif → Meet Aska → How it works → banner → footer | "Rencana awal" user: booth sebagai pengalaman utama, bukan landing ala eksen | FINAL |
| D15 | Booth realistis (tiga perempat, kedalaman), tetap gaya Sketch + Pastel | Booth kotak datar ditolak user | FINAL |
| D16 | Aska berdasarkan wajah user (kacamata bulat gelap, rambut comma, kemeja putih + dasi); rambut selalu terlihat, tanpa topi | Permintaan user | FINAL |
| D17 | Aset ilustrasi final Aska dan booth = PNG transparan dari user; Claude memasang dan menganimasikan | Kualitas ilustrasi kode tidak menyamai referensi | FINAL |
| D18 | Claude memberi tahu aset apa yang harus dibuat user, di mana dipakai, dan spesifikasinya | Permintaan user | FINAL |
| D19 | Alur kerja: komunikasi tiap tahap, kesepakatan dicatat, tunjukkan hasil sebelum lanjut | Permintaan user | FINAL |
| D20 | Penyempurnaan UI akhir ditunda; prioritas animasi, fitur, elemen tambahan dulu | Permintaan user | FINAL |
| D21 | Teks UI Inggris sesuai mockup | Mengikuti referensi | SEMENTARA |
| D22 | Kucing di banner dipertahankan sebagai opsional | Dari mockup | SEMENTARA |
| D23 | Dokumen proyek: Markdown biasa, Indonesia + istilah teknis Inggris | Pilihan user | FINAL |
| D24 | Sesi berikutnya di chat Claude.ai; fitur kamera/ML dibangun sebagai proyek Vite yang dijalankan user (bukan artifact) | Batasan sandbox/CSP artifact | FINAL |
| D25 | Styling T1: CSS variables + satu `global.css` dulu, dipecah bertahap (bukan Tailwind) | Port cepat dan identik dengan prototipe; efek sketsa butuh CSS kustom | SEMENTARA |
| D26 | Strip keluar langsung dari lubang di booth dikerjakan di T4 | Lebih realistis; Claude merekomendasikan, user belum menjawab | SEMENTARA |
| D27 | Dependensi animasi/render (Motion, GSAP, Pixi) ditambahkan saat dipakai, bukan di muka | Hindari beban dan kode mati | FINAL |
| D28 | ~~Melanjutkan di sesi yang sama sampai selesai~~ DIBATALKAN: pindah sesi setelah T1 | User memutuskan melanjutkan di sesi berikutnya | DIBATALKAN |
| D29 | Aset ilustrasi (Aska, booth) dan UI final dikerjakan di TAHAP AKHIR, setelah semua fitur dan elemen tambahan selesai 100%; sebelum itu pakai placeholder dan jangan menagih aset | Keputusan user: fokus ke fitur agar semuanya berjalan sesuai rencana | FINAL |
