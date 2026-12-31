# DECISIONS.md — Log Keputusan dan Kesepakatan

Status: `FINAL` (jangan diubah tanpa persetujuan user) · `SEMENTARA` (default, boleh ditinjau) · `TERBUKA`.
Sesi 1: 16 Des 2026. Sesi 2: 17 Des 2026. Sesi 3 (S1-S4): 21-22 Des 2026.

| ID | Keputusan | Alasan | Status |
|---|---|---|---|
| D01 | Nama web **Kaframe**, maskot **Aska** | Pilihan user | FINAL |
| D02 | Tech stack mengikuti kebutuhan fitur/performa, bukan kebiasaan user | Permintaan eksplisit user | FINAL |
| D03 | SPA **Vite + React + TS**, bukan Next.js | Tidak butuh SSR; kontrol kamera/WebGL | FINAL |
| D04 | ML dengan MediaPipe Tasks Vision (hand, segmentation, face) | Satu ekosistem, jalan di browser | FINAL |
| D05 | Render/filter WebGL (PixiJS atau shader custom); GIF gifenc; galeri Dexie; PWA | Performa 60fps dan ringan | FINAL |
| D06 | Share QR dengan **upload sementara** (Cloudflare R2 + Worker, link kedaluwarsa), bukan P2P | WebRTC P2P rapuh di jaringan seluler; user menyerahkan pilihan ke rekomendasi Claude | DIGANTI D37 |
| D07 | Foto diproses di perangkat; upload hanya saat Bagikan | Privasi; klaim harus jujur | FINAL |
| D08 | Tema visual semula **retro pixel** (palet Sunset Booth) → diganti **Sketch + Pastel** | Pixel dirasa sulit/kasar; user suka mockup sketsa pastel | FINAL |
| D09 | Pixel art dan palet Sunset/Mint Arcade/Grape dibuang | Mengikuti D08 | FINAL |
| D10 | **Light only**, latar krem; tanpa dark mode | Dark mode sempat membuat latar coklat dan ditolak user | FINAL |
| D11 | Palet dan gaya mengikuti mockup user (lihat DESIGN.md) | Preferensi kuat user | FINAL |
| D12 | Layout **adaptive**: mobile dan desktop boleh berbeda | Supaya keduanya tetap bagus | FINAL |
| D13 | Prototipe dibuat langsung di kode, **tanpa Figma** | Menghindari kerja dua kali; gerak perlu divalidasi | FINAL |
| D14 | Susunan halaman: hero → pita → booth interaktif → ... | "Rencana awal" user | DIGANTI D39 |
| D15 | Booth realistis (tiga perempat, kedalaman), tetap gaya Sketch + Pastel | Booth kotak datar ditolak user | FINAL |
| D16 | Aska berdasarkan wajah user (kacamata bulat gelap, rambut comma, kemeja putih + dasi); rambut selalu terlihat, tanpa topi | Permintaan user | FINAL |
| D17 | Aset ilustrasi final Aska dan booth = PNG transparan dari user; Claude memasang dan menganimasikan | Kualitas ilustrasi kode tidak menyamai referensi | FINAL |
| D18 | Claude memberi tahu aset apa yang harus dibuat user, di mana dipakai, dan spesifikasinya | Permintaan user | FINAL |
| D19 | Alur kerja: komunikasi tiap tahap, kesepakatan dicatat, tunjukkan hasil sebelum lanjut | Permintaan user | FINAL |
| D20 | Penyempurnaan UI akhir ditunda; prioritas animasi, fitur, elemen tambahan dulu | Permintaan user | FINAL |
| D21 | Teks UI Inggris sesuai mockup | Mengikuti referensi | DIGANTI D38 |
| D22 | Kucing di banner dipertahankan sebagai opsional | Dari mockup | SEMENTARA |
| D23 | Dokumen proyek: Markdown biasa, Indonesia + istilah teknis Inggris | Pilihan user | FINAL |
| D24 | Sesi berikutnya di chat Claude.ai; fitur kamera/ML dibangun sebagai proyek Vite yang dijalankan user (bukan artifact) | Batasan sandbox/CSP artifact | FINAL |
| D25 | Styling T1: CSS variables + satu `global.css` dulu, dipecah bertahap (bukan Tailwind) | Port cepat dan identik dengan prototipe; efek sketsa butuh CSS kustom | SEMENTARA |
| D26 | Strip keluar langsung dari lubang di booth dikerjakan di T4 | Lebih realistis; Claude merekomendasikan, user belum menjawab | SEMENTARA |
| D27 | Dependensi animasi/render (Motion, GSAP, Pixi) ditambahkan saat dipakai, bukan di muka | Hindari beban dan kode mati | FINAL |
| D28 | ~~Melanjutkan di sesi yang sama sampai selesai~~ DIBATALKAN: pindah sesi setelah T1 | User memutuskan melanjutkan di sesi berikutnya | DIBATALKAN |
| D29 | Aset ilustrasi (Aska, booth) dan UI final dikerjakan di TAHAP AKHIR, setelah semua fitur dan elemen tambahan selesai 100%; sebelum itu pakai placeholder dan jangan menagih aset | Keputusan user: fokus ke fitur agar semuanya berjalan sesuai rencana | FINAL |
| D30 | Berpose di layar kamera besar 4:3 (bukan di dalam pintu booth) | Pintu booth tegak dan kecil di HP | FINAL |
| D31 | HTTPS lokal hanya di `npm run dev:hp` (plugin basic-ssl) | Kamera di HP butuh secure context; laptop tetap localhost | SEMENTARA |
| D32 | Perangkat uji: ThinkPad T440p (desktop) dan Vivo Y17s (Android) | Perangkat user | FINAL |
| D33 | Strip mini keluar dari lubang booth, hasil penuh tampil di panel hasil; 3 dekorasi awal (tape, hearts, stars), caption dan tanggal | Lubang booth terlalu kecil untuk strip ukuran penuh | SEMENTARA |
| D34 | Strip tersimpan otomatis ke galeri (satu entri per sesi foto); galeri berupa section di halaman, tanpa router | Foto tidak hilang tanpa langkah tambahan; hanya di perangkat | SEMENTARA |
| D35 | Satu gesture peace = satu foto (dengan timer terpilih); mode Auto default mati; model diunduh skrip `get-models` lalu di-host sendiri | Sempat ganti pose; model hanya dimuat bila dipakai | SEMENTARA |
| D36 | Link share berlaku 24 jam, batas file 15 MB (PNG strip bisa melebihi 8 MB), tombol QR tersembunyi bila VITE_SHARE_URL kosong | Perlu batas yang jelas | SEMENTARA |
| D37 | Share QR memakai **Cloudflare Workers KV** (kedaluwarsa otomatis 24 jam), menggantikan R2 di D06 | R2 mewajibkan metode pembayaran; disetujui user 17 Des 2026 | FINAL |
| D38 | UI dua bahasa (Inggris default, tombol ID/EN), pilihan disimpan di browser | Permintaan user; menggantikan D21 | FINAL |
| D39 | Alur **multi-halaman** (react-router): Beranda, jumlah foto, kamera, review, customize, hasil, galeri, foto berdua. Desain Sketch + Pastel tetap | Permintaan user setelah mencoba photobooth lain | FINAL |
| D40 | Jumlah foto Solo: 1, 2, 3, 4, 6, 8, 9. "8" dan "9" = jumlah foto. "Layout 8 slot dari 4 foto" tetap ada untuk 4 foto | Dikonfirmasi user 21 Des 2026 | FINAL |
| D41 | Kamera (bagian cermin digantikan D63): preview cermin, tanpa toggle cermin dan tanpa layar penuh; kontrol flash, ganti kamera (ikon), timer 3/5/10; latar hanya Normal/Buram (kode backdrop lain disimpan, UI disembunyikan); stiker AR: tanpa, telinga kucing, telinga anjing, kacamata, hati | Permintaan user | FINAL |
| D42 | Gesture peace dan "cheese" otomatis aktif; tombol manual = satu foto per klik; overlay pengantar berlatar buram dengan tombol lewati; bila izin mikrofon ditolak, suara dimatikan diam-diam | Permintaan user | FINAL |
| D43 | Review: ulangi foto ini, ulangi semuanya, lanjut | Referensi fotokita | FINAL |
| D44 | Customize lima tab: Layout, Template, Elemen, Filter, Bingkai. Hasil di kiri (awal strip putih polos ke bawah) | Permintaan user | FINAL |
| D45 | Elemen: satu klik satu stiker, digeser, ukuran tetap, tak terbatas, ada hapus dan undo. Set awal ±30 doodle dari kode; ilustrasi tambahan dari user | Permintaan user + default | FINAL |
| D46 | Bingkai: ganti warna, edit teks langsung (maks 20 huruf), tukar posisi foto (drag + ketuk dua foto). Teks "Kaframe" permanen di setiap template | Lisensi; permintaan user | FINAL |
| D47 | Filter berpindah ke halaman customize (dipasang setelah foto diambil): Original, Cinematic, Monokrom, Film, Warm latte + yang sudah ada | Permintaan user | FINAL |
| D48 | Video unduhan: (a) slideshow dan (b) animasi tersusun ala Photo for Two; (c) video hidup per slot menyusul bila Y17s kuat | Pilihan user | FINAL |
| D49 | Galeri: halaman sendiri `/galeri` di navbar; hanya PNG hasil; **disimpan sekali per sesi saat halaman Hasil dibuka** (bukan tiap perubahan di Customize) | Default; diperbarui di S4 | SEMENTARA |
| D50 | Foto Berdua (one device): layout dipilih langsung (tanpa pilih jumlah), kiri lalu kanan per kotak, teks perintah pose, Love 3x3 = 9 kotak x 2 = 18 jepretan, garis hati hanya di pemilihan/kamera | Permintaan user | FINAL |
| D51 | Template target 20+, berbasis data, orisinal terinspirasi referensi; yang butuh ilustrasi memakai aset dari user | Permintaan user | FINAL |
| D52 | Teks tetap teks asli (bukan gambar); yang jadi gambar hanya judul dekoratif, logo, ilustrasi | Aksesibilitas dan i18n | FINAL |
| D53 | Pengerjaan dalam 6 tahap pendek (S1-S6), konfirmasi selengkap mungkin setelah tiap tahap | Permintaan user | FINAL |
| D54 | Platform prioritas: Android Chrome + laptop. iPhone/Mac diperkirakan saja | Tidak ada perangkat | FINAL |
| D55 | Semua teks UI lewat `t()`; **nilai untuk logika tidak boleh dibungkus t()** (pernah merusak filter di mode ID) | Pelajaran bug | FINAL |
| D56 | Kamera dan ML hanya diuji oleh user; Claude hanya menguji logika murni | Batas sandbox | FINAL |
| D57 | Bentuk layout untuk jumlah besar (dibuat di S2): **9 foto = grid 3x3**; **8 foto = 4x2 atau 2x4** (user memilih salah satu di Customize) | Penjelasan user saat konfirmasi S1 | FINAL |
| D58 | Stiker AR final: tanpa, telinga kucing, telinga anjing, kacamata, hati. **Blush dihapus** (kode dan UI). Telinga anjing digambar lewat kode | Konfirmasi user 21 Des 2026 | FINAL |
| D59 | Batas S1: Customize + Hasil sementara memakai `StripPanel` lama (PNG, QR, GIF, video, story tetap bisa diuji); `/hasil` hanya halaman penanda sampai S4 (SELESAI di S4, lihat D71); `/berdua` penanda sampai S5; filter keluar dari kamera (D47) sehingga foto S1-S3 tanpa filter; Beranda tanpa demo booth dan Meet Aska (kode disimpan, dirapikan di S6/T12) | Disetujui user 21 Des 2026 | FINAL |
| D60 | Unggah foto sendiri: **jumlah file menentukan jumlah foto** (harus 1, 2, 3, 4, 6, 8, atau 9), langsung ke Review, melewati kamera | Menyesuaikan D40 tanpa langkah tambahan | SEMENTARA |
| D61 | Teknis S1: BrowserRouter (deploy butuh SPA fallback); store Zustand di `core/flow`; foto hilang bila halaman di-refresh dan Review/Customize/Kamera kembali ke awal (penjaga rute dicek sekali saat masuk); preview cermin hanya kamera depan (hasil mengikuti preview, lihat D63); overlay pengantar tampil tiap masuk kamera dan memuat pemberitahuan layanan suara browser | Mengikuti D41, D42, TECH §11 | FINAL |
| D62 | Nama Inggris untuk Foto Berdua di UI: **"Together"** (ID: "Foto Berdua"). Hindari nama "Photo for Two" karena milik aplikasi referensi | Orisinalitas (D51) | SEMENTARA |
| D63 | **Hasil jepretan sama dengan preview**: kamera depan dicermin (preview dan hasil), kamera belakang tidak. Menggantikan bagian "hasil tidak cermin" di D41/D61 | Permintaan user setelah uji di laptop | FINAL |
| D64 | **Layout bebas**: selain grid kaku ada layout miring acak (sudut acak stabil per sesi, maks 4-5 derajat), bata, berselang-seling, dan kolase; 51 layout total. Layout terikat jumlah foto (fitur lama "pilih 1 dari 4 foto / Strip 3" hilang; Single/Polaroid kini pilihan 1 foto). Data di `core/layout/layouts.ts` (KATALOG); 9 foto = 3x3; 8 foto = 4x2 atau 2x4 (D57) | Permintaan user ("layout tidak harus kaku") | FINAL |
| D65 | **Mesin template berbasis data**: `buildScene()` menggabungkan layout + template + warna + teks + pergeseran teks + elemen + urutan foto menjadi satu `Scene` yang dipakai renderer PNG, pratinjau interaktif, thumbnail, dan video animasi. Template = {color, top, foot, padX, fx, tilt, fonts, fields, paint, paintTop, cut, brand}. Teks "Kaframe" digambar terakhir dan tidak bisa diubah (D46) | Satu sumber geometri mencegah pratinjau dan hasil berbeda | FINAL |
| D66 | **26 template** (Polos, Washi tape, Hati, Bintang, Koran, Tiket, Film, Polaroid, Perangko, Scrapbook, Tiket retro, Nama, Permen, Kotak-kotak, Tiket pesawat, Struk, Majalah, Y2K, Taman, Buku tulis, Langit awan, Neon, Komik, Senja, Jendela retro, Jemuran); semua digambar lewat kode, orisinal. User ingin template terus ditambah; yang butuh ilustrasi memakai aset user. Teks maks 20 huruf; warna bingkai 10 pilihan + "Bawaan" | Permintaan user | FINAL |
| D67 | **Flash**: kamera depan = layar menyala putih; kamera belakang = LED torch bila perangkat mendukung (`getCapabilities().torch`); bila tidak, tombol nonaktif + catatan. Tidak didukung di iPhone/Safari | Layar tidak menerangi subjek di kamera belakang | FINAL |
| D68 | **Navbar HP = hamburger -> sidebar dari kanan**, latar diburamkan, scroll halaman dikunci; tutup lewat tombol X, ketuk latar, Esc, atau pindah halaman. Tombol "Mulai foto" tetap di header. Desktop tetap satu baris | Permintaan user | FINAL |
| D69 | **Elemen**: 30 doodle dari kode (`core/elements/elements.ts`); posisi disimpan sebagai pecahan 0..1 (ikut saat layout/template berganti); ukuran tetap (clamp 150-220 px scene); undo maks 50; hapus, hapus semua; geser dengan pointer atau tombol panah. **Ilustrasi tambahan dibuat user dengan AI** (satu gambar berisi banyak elemen); prompt ada di `ELEMENTS_PROMPT.md`. **Claude wajib mengingatkan dan mengarahkan user membuatnya setelah semua tahap fitur selesai** | Permintaan user | FINAL |
| D70 | **Filter**: 10 pilihan (Original, Cinematic, Monokrom, Film, Warm latte, Warm film, Soft pastel, Grain, Dreamy, Glow); satu filter untuk semua foto; diterapkan ke foto diam (`core/render/stills.ts`, satu konteks WebGL bersama) lalu dipakai PNG/GIF/video. **Urutan kunci `FILTERS` = nomor mode shader; jangan diubah, tambahkan di akhir** (dijaga tes) | Permintaan user; kompatibilitas shader | FINAL |
| D71 | **Halaman Hasil** `/hasil`: Customize berakhir tombol "Selesai"; Hasil berisi PNG, share, QR, GIF, video slideshow (a), video animasi penyusunan (b, 9:16), story. Data lewat `store.design` {scene, photos terfilter, file}; tanpa desain, rute kembali ke tahap yang sesuai | D47-D48 | FINAL |
| D72 | **Teks bisa digeser** (semua teks template termasuk tanggal; "Kaframe" tidak): seret = pindah, ketuk = edit, panah keyboard = geser halus; pergeseran disimpan per template+field (pecahan) dan bisa direset. Tidak ada undo untuk teks | Saran Claude disetujui user | FINAL |
| D73 | **Aturan sesi**: user yang menentukan kapan pindah sesi; Claude hanya boleh menyarankan bila sesi sudah panjang. Dokumen (PROGRESS, DECISIONS, dll.) tidak dibuat tiap akhir tahap; Claude menampung perubahan dalam percakapan dan menulisnya saat user meminta handoff | Koreksi user di sesi 3 | FINAL |
| D74 | Font template (Playfair Display, Special Elite, UnifrakturCook) dimuat dari Google Fonts lewat `index.html`; tanpa internet pertama kali, font cadangan dipakai. Bisa di-self-host di S6 | Praktis, sama dengan font lama | SEMENTARA |
