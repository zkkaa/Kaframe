# TECH.md — Arsitektur dan Teknologi Kaframe

## 1. Batasan lingkungan (PENTING)
- **Artifact di Claude.ai** hanya cocok untuk prototipe visual. Halaman yang dipublikasikan dibatasi CSP: skrip eksternal hanya dari beberapa host CDN, tidak ada request jaringan ke situs lain. Akses kamera di dalam iframe artifact belum terverifikasi dan kemungkinan besar bermasalah; model MediaPipe biasanya diunduh dari host yang tidak diizinkan.
- Karena itu fitur kamera, ML, dan QR **dibangun sebagai proyek Vite yang nyata**. Cara kerja di chat: Claude menulis dan mem-build proyek di sandbox (npm tersedia), lalu memberikan sebagai file/zip. User menjalankan `npm install && npm run dev` secara lokal, lalu melaporkan hasil uji di perangkat.
- Claude tidak dapat menguji kamera/ML di sandbox. Logika murni (komposisi strip, deteksi gesture dari landmark dummy, util) bisa diuji dengan unit test.

## 2. Stack (usulan, FINAL kecuali dicatat lain di DECISIONS.md)
| Lapisan | Pilihan | Alasan |
|---|---|---|
| Build/Framework | **Vite + React + TypeScript** (SPA) | Tidak butuh SSR; build cepat; kontrol penuh atas kamera/WebGL |
| Routing | react-router | Ringan |
| State | Zustand | Sederhana untuk alur booth |
| Animasi UI | **Motion** (Framer Motion) | Transisi layar dan komponen |
| Animasi sequence | **GSAP** | Timeline tirai/strip/reaksi Aska |
| ML | **@mediapipe/tasks-vision** | HandLandmarker (gesture), ImageSegmenter (backdrop), FaceLandmarker (AR) |
| Render/filter | **WebGL (PixiJS)** atau shader custom | Filter real-time 60fps, komposisi strip |
| GIF | **gifenc** | Cepat, ringan |
| Video | MediaRecorder / WebCodecs | Cek dukungan Safari |
| Penyimpanan | **Dexie** (IndexedDB) | Galeri lokal |
| PWA | vite-plugin-pwa | Install + cache model |
| QR | pustaka QR client-side (mis. `qrcode`) | Tanpa jaringan |
| Backend share | **Cloudflare Workers KV + Worker** | Murah, link kedaluwarsa |
| Styling | CSS variables + CSS Modules (atau Tailwind, putuskan saat bootstrap dan catat) | Efek sketsa butuh CSS kustom |
| Test | Vitest (+ Playwright bila perlu) | Logika murni dan alur UI |
Ditolak: Next.js (tanpa kebutuhan SSR), pixel/canvas-only UI.

## 3. Struktur proyek (usulan)
```
kaframe/
  src/
    app/            # routes: Home, Booth, Result, Gallery
    ui/             # SketchCard, Button, Chip, Aska, Booth, Strip, Doodles
    shells/         # mobile/, desktop/ (layout berbeda, komponen sama)
    core/
      camera/       # getUserMedia, switch kamera, capture
      ml/           # hands, segmentation, face, scheduler kualitas
      render/       # WebGL/Pixi: filter, backdrop, komposisi
      strip/        # template, layout, teks, stiker
      export/       # png, gif, video
      storage/      # dexie (galeri)
      share/        # upload ke Worker + QR
    styles/         # tokens.css, sketch.css
  public/
    art/            # aset dari user (aska/, booth/, props/)
    models/         # model MediaPipe self-hosted
    sfx/
  worker/           # Cloudflare Worker (share)
  docs/             # dokumen proyek ini
```

## 4. Kamera
- `getUserMedia({ video: { facingMode: 'user', width: {ideal:1280}, height: {ideal:720} } })`. Preview dicermin via CSS untuk kamera depan dan hasil tangkapan mengikuti preview (D63; `mirrorFor()` di `camera.ts`). Flash kamera belakang memakai torch (`torchSupported`, `setTorch`).
- Tangani: izin ditolak, tidak ada kamera, kamera dipakai aplikasi lain, ganti kamera depan/belakang, orientasi.
- Tangkap frame ke canvas offscreen. Rasio foto strip konsisten (mis. 4:3).

## 5. Pipeline ML dan performa
- Muat model **lazy** dan **self-hosted** di `/models` (periksa lisensi).
- Jalankan model **bergantian**, bukan semua tiap frame: hand landmark tiap 2-3 frame, segmentasi hanya saat backdrop aktif (input sekitar 256px), face landmark hanya saat AR aktif.
- **Scheduler kualitas**: ukur waktu frame; turunkan resolusi inferensi/frekuensi bila di bawah target; tiga tingkat (high/medium/low). Fallback jika GPU delegate gagal.
- **Gesture peace**: telunjuk dan tengah lurus, jari manis, kelingking, dan jempol tertekuk; stabil sekitar 600 ms; ring progres; cooldown antar jepretan; fallback tombol manual selalu ada.
- Hindari layout thrash; animasi lewat `transform`/`opacity`; satu `requestAnimationFrame` loop terpusat.

## 6. Komposisi dan export
- Strip dirender di canvas/WebGL dari template (JSON: ukuran slot, warna, teks, stiker). Target output sekitar 1200x3600 px (strip 4 foto).
- PNG: `toBlob`. Unduh + Web Share API bila ada.
- GIF: 4 foto sebagai animasi (sekitar 480px) via gifenc.
- Video: MediaRecorder (webm; mp4 di Safari) atau WebCodecs. Uji kompatibilitas.
- Story image 9:16.

## 7. Share via QR (upload sementara)
- Alur: user menekan Bagikan → upload ke Worker → dapat link `/s/<token>` → QR dibuat di klien.
- Worker: endpoint `POST /upload` (batas ukuran sekitar 8 MB, allowlist tipe file, rate limit), `GET /s/:token` (halaman unduh). Token acak 128-bit, tanpa listing, CORS ke origin situs.
- Kedaluwarsa: simpan `expiresAt` di metadata dan validasi di Worker. KV menghapus entri otomatis lewat `expirationTtl`.
- **Butuh akun Cloudflare dari user** (arahkan langkah-langkahnya saat tahap ini tiba).
- Teks privasi harus akurat: diproses di perangkat; diunggah hanya saat Bagikan; terhapus otomatis.

## 8. PWA dan deploy
- vite-plugin-pwa: cache shell, font, model. Deploy ke Cloudflare Pages atau Vercel (HTTPS wajib untuk kamera).

## 9. Prototipe saat ini (ringkasan teknis)
- Satu file HTML (`prototype/kaframe-prototype.html`), tanpa framework.
- Aska: `<g id="aska">` + `<use>` + custom property untuk pose. Booth: SVG `viewBox 520x620` + overlay HTML (`.op`) untuk interior, tirai (`#curp`), hitung mundur, blitz.
- Efek sketsa: filter `#r`. Animasi: CSS keyframes + sedikit JS async untuk urutan jepret.
- Ini bahan acuan visual dan gerak. Saat dipindah ke React, pecah menjadi komponen (`Aska`, `Booth`, `Curtain`, `Strip`, `SketchCard`).

## 10. Risiko teknis
| Risiko | Mitigasi |
|---|---|
| Beban ML di HP menengah | Scheduler kualitas, model ringan, input kecil, uji di perangkat nyata |
| Safari iOS: kamera, MediaRecorder, WebGL | Uji awal di iPhone, fallback |
| Ukuran model memperlambat awal | Lazy load + cache PWA |
| Kamera tidak bisa diuji Claude | User menguji dan melaporkan; logika dipisah agar bisa diuji unit |
| Efek filter SVG berat jika terlalu banyak | Batasi filter pada elemen statis; jangan animasikan elemen berfilter |

## 11. Arsitektur sesi 2 (rencana S1-S6)
- **Routing:** react-router; state alur (jumlah foto, foto, layout, template, elemen, filter, teks) di **Zustand**; foto hilang bila halaman direfresh kecuali disimpan (galeri hanya PNG).
- **Mesin layout dan template berbasis data (JSON/TS):** layout = daftar slot (x, y, w, h, bentuk) per jumlah foto; template = latar, dekorasi, slot teks (maks 20 huruf), wajib "Kaframe". Renderer tunggal di canvas menghasilkan preview, PNG, dan frame video. Tambah desain baru = tambah data, bukan kode.
- **Filter** dipasang di renderer (WebGL) pada foto yang sudah diambil.
- **Elemen:** objek {id, jenis, x, y} di atas hasil; render ke canvas saat ekspor.
- **Video (b):** canvas + MediaRecorder menganimasikan penyusunan strip; (a) slideshow sudah ada di `core/export/media.ts`.
- **Foto Berdua:** urutan jepretan dihasilkan dari layout (kotak -> kiri, kanan); kamera menampilkan setengah bingkai.
- **Mode kualitas otomatis:** ukur waktu frame; turunkan resolusi/frekuensi inferensi dan efek (backdrop, stiker, gesture) di HP lemah.
- **Infrastruktur yang sudah jalan:** Vite + React + TS; MediaPipe (hands, selfie segmenter, face) di-host sendiri lewat `scripts/get-models.mjs`; Dexie; vite-plugin-pwa; gifenc; Worker Cloudflare + **Workers KV** (menggantikan R2, D37).
- Uji otomatis (Vitest): logika murni, worker dengan KV tiruan, penjaga i18n. Kamera/ML hanya diuji user.

## 12. Arsitektur terkini (setelah S4)
Peta berkas ada di `CODEMAP.md`. Ringkasan alur data:
```
Kamera (CameraPage) --foto--> store Zustand (core/flow/store.ts: total, photos, retake, sessionId, design)
   -> Review -> Customize (state lokal: layoutId, tplId, color, texts, shifts, showDate, order, elements, filter)
        useFiltered(photos, filter)      -> foto terfilter (WebGL stills, core/render/stills.ts)
        buildScene(input) -> Scene       -> core/template/scene.ts (SATU sumber geometri)
        StripPanel: composeStrip(photos, scene) -> PNG (core/strip/compose.ts -> template/paint.ts)
        PreviewOverlay: drag/ketuk teks, tukar foto, geser elemen (persen dari scene)
   -> "Selesai" -> store.design {scene, photos, file} -> ResultPage (PNG, share, QR, Extras)
        Extras: GIF, slideshow (media.ts), animasi penyusunan (export/assemble.ts), story
        saveStrip -> galeri (Dexie) sekali per sesi
```
- **Layout** (`core/layout/layouts.ts`): `LayoutDef {id, name, photos, w, h, slots[{x,y,w,h,shape}], shuffled?, rotate?}`; `layoutsFor(n)`, `getLayout`, `slotPhotos` (peta slot->foto, "8 slot" memakai `seededPerm`), `slotRotations`, `swapMap`. Ukuran kanvas: margin M=60, jarak G=36, area bawah FOOT=300. Bentuk slot di `shapes.ts` (`shapeD` menghasilkan path SVG dan dipakai `Path2D`).
- **Template** (`core/template/*`): `types.ts` (Scene, TemplateDef, FieldDef, SlotFx), `scene.ts` (`buildScene`, `PALETTE`, `tint`, `isDark`, `MAX_TEXT=20`, `textKey`), `paint.ts` (`paintScene` = `paintBase` + `paintSlot` per foto + `paintOverlay` + `cut`; `coverSrc`), `templates.ts` (26 template), `draw.ts` (stiker kecil, tape, barcode karangan, teks pengisi koran, `freeSpots`). Urutan gambar: latar -> `paint` template -> foto (kartu/bentuk) -> `paintTop` -> teks -> elemen -> "Kaframe" -> `cut` (lubang transparan untuk perforasi/takik).
- **Elemen** (`core/elements/elements.ts`): `drawElement(g, kind, cx, cy, size)`; `Scene.elements` berisi `{id, kind, x, y}` (pecahan).
- **Filter** (`core/render/filter.ts` shader WebGL; `stills.ts` untuk foto diam). Mode shader = indeks kunci `FILTERS`.
- **Ekspor**: `core/export/media.ts` (GIF, slideshow, story, `pickVideoType`), `assemble.ts` (video animasi 9:16: lapisan latar, foto per slot, overlay; jadwal `assembleTimeline`).
- **Kamera**: `features/solo/CameraPage.tsx` memakai hook di `features/booth/` (`useBackdrop`, `useStickers` di `useEffects.ts`, `useGesture`, `useVoice`).
- **Pengujian**: Vitest + jsdom; polyfill `PointerEvent` ada di `app.test.tsx`. Kanvas tidak ada di jsdom, jadi gambar diperiksa terpisah dengan `@napi-rs/canvas`.
- **Font**: Gaegu, Fraunces, Nunito, Playfair Display, Special Elite, UnifrakturCook lewat Google Fonts (`index.html`); `composeStrip` memanggil `document.fonts.load` untuk font template.
