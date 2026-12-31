# CODEMAP.md — Peta Kode Kaframe (setelah S4)

> Untuk sesi baru: baca ini setelah TECH.md. Semua path relatif terhadap folder `kaframe/`.

## Skrip dan konfigurasi
| Perintah | Fungsi |
|---|---|
| `npm run dev` / `dev:hp` | Vite (HP: HTTPS + `--host`); `predev` menjalankan `scripts/get-models.mjs` (unduh model MediaPipe ke `public/models`, `public/mediapipe`) |
| `npm test` | Vitest (58 tes) |
| `npm run build` | `tsc --noEmit` + `vite build` (+ PWA) |
Konfigurasi: `vite.config.ts` (PWA, basic-ssl untuk mode hp), `index.html` (font Google), `worker/` (Cloudflare Worker share + KV, `wrangler.toml`), `.env.local` (`VITE_SHARE_URL`, tidak ikut zip).

## Rute (`src/App.tsx`, BrowserRouter di `src/main.tsx`)
| Rute | Komponen | Catatan |
|---|---|---|
| `/` | `app/pages/Home` | Hero, Ribbon, How, Together (teaser), Banner |
| `/solo` | `features/solo/PickCount` | pilih 1/2/3/4/6/8/9 + `UploadPhotos` (jumlah file menentukan jumlah) |
| `/solo/kamera` | `features/solo/CameraPage` | penjaga: tanpa jumlah -> `/solo`; foto penuh (bukan ulang) -> `/review` |
| `/review` | `features/solo/ReviewPage` | ulangi satu/semua, lanjut |
| `/customize` | `features/solo/CustomizePage` | lima tab; tombol "Selesai" -> `/hasil` |
| `/hasil` | `features/result/ResultPage` | butuh `store.design` |
| `/galeri` | `app/pages/Pages` (GalleryPage -> `features/gallery/GallerySection`) | |
| `/berdua` | `app/pages/Pages` (TogetherPage) | **penanda; dikerjakan di S5** |
Penjaga rute dicek sekali saat masuk (`useState(() => ...)` + `<Navigate>`).

## `src/core/` (logika tanpa UI)
| Berkas | Isi |
|---|---|
| `flow/flow.ts` | `COUNTS`, `emptyPhotos`, `nextEmpty`, `isComplete`, `gridCols` (murni, teruji) |
| `flow/store.ts` | Zustand `useFlow`: `total, photos, retake, sessionId, design` + aksi `start, loadPhotos, setPhoto, retakeOne/All, clearRetake, setDesign, reset`; tipe `Design {scene, photos, file}` |
| `camera/camera.ts` | `openCamera`, `captureFrame(source, mirror, overlay)`, `mirrorFor(facing)`, `cameraMessage`, `coverRect`, `torchSupported`, `setTorch` |
| `ml/*` | `hands`+`gesture` (peace), `segmenter`+`backdrop`, `face`+`stickers` (AR: none, ears, dog, glasses, hearts) |
| `render/filter.ts` | shader WebGL; `FILTERS` (urutan = nomor mode!), `FILTER_ORDER`, `createFilter` |
| `render/stills.ts` | `filterStill` (satu GL canvas bersama), `filterPhotos(photos, filter)` |
| `layout/shapes.ts` | `shapeD`, `roundedD`, tipe `Shape` (rect, round, circle, heart, arch) |
| `layout/layouts.ts` | `KATALOG` (51 layout), `layoutsFor`, `getLayout`, `slotPhotos`, `seededPerm`, `slotRotations`, `swapMap`, `mulberry32`, konstanta `M, G, FOOT` |
| `template/types.ts` | `Scene`, `TemplateDef`, `FieldDef`, `Field` (dx, dy), `SlotFx`, `PlacedElement`, `Brand` |
| `template/scene.ts` | `buildScene(input)`, `PALETTE`, `tint`, `isDark`, `formatDate`, `MAX_TEXT`, `textKey` |
| `template/paint.ts` | `paintScene`, `paintBase`, `paintSlot`, `paintOverlay`, `drawField`, `drawBrand`, `coverSrc` |
| `template/templates.ts` | `TEMPLATES` (26), `getTemplate` |
| `template/draw.ts` | `sticker`, `tape`, `barcode`, `wrapLines`, `filler`, `paragraph`, `freeSpots`, `rrPath` |
| `elements/elements.ts` | `ELEMENTS` (30 id+nama), `drawElement` |
| `strip/compose.ts` | `composeStrip(photos, scene) -> PNG`, `fileName`, re-export `coverSrc`, `buildScene` |
| `export/media.ts` | `makeGif`, `makeVideo` (slideshow), `makeStory`, `encodeGif`, `pickVideoType` |
| `export/assemble.ts` | `makeAssemble` (video animasi), `assembleTimeline` |
| `share/share.ts` | upload ke Worker, `SHARE_URL` |
| `storage/gallery.ts` | Dexie: `saveStrip(id, blob)`, daftar, hapus |
| `audio/sfx.ts` | SFX sintetis WebAudio, `isMuted/setMuted` |
| `i18n/index.ts`, `id.json` | `t()`, `lang`, `toggleLang`, `useLang`; EN default, ID lewat kamus. **Jangan membungkus nilai logika dengan t()** |

## `src/features/` (UI per fitur)
- `solo/`: `PickCount`, `UploadPhotos`, `CameraPage` + `CameraIntro` + `camera.css`, `ReviewPage`, `CustomizePage` (state: layoutId, tplId, color, texts, shifts, showDate, order, elements+undo, filter, file) + `customize.css`, `LayoutPicker` (thumb SVG), `TemplatePicker` (thumb canvas), `ElementPicker`, `FilterPicker`, `useFiltered`, `PreviewOverlay` (teks seret/ketuk, tukar foto, geser elemen).
- `booth/`: hook kamera (`useBackdrop`, `useEffects` = `useStickers`, `useGesture`, `useVoice`), `StripPanel` (pratinjau + compose debounce 250 ms, melaporkan file lewat `onStatus`), `Extras` (GIF, slideshow, animasi, story), `QrShare`, `strip.css`; `useAskaPose` (dipakai Meet, tidak tampil).
- `result/ResultPage` (+ `result.css`), `gallery/GallerySection` (+ css).
- `app/sections/`: `Header` (hamburger + sidebar), `Hero`, `HeroAska`, `How`, `Together`, `Banner`, `Ribbon`, `Footer`, `Meet` (tidak tampil).
- `ui/`: `Aska`, `Booth`, `Strip`, `SvgDefs`, `boothArt` (aset SVG sementara).
- `styles/global.css` (token, komponen), `styles/pages.css` (navbar, halaman, animasi `kf-*`).

## Tes (`src/__tests__/`)
`app.test.tsx` (rute, hamburger, Customize semua tab, elemen, filter, Hasil, polyfill PointerEvent), `layout.test.ts` (geometri 51 layout: di dalam kanvas, tidak tumpang tindih; D57), `template.test.ts` (semua template x semua layout; batas teks 20 huruf; elemen; filter; torch; jadwal video), `flow.test.ts`, `strip.test.tsx`, `gallery.test.tsx`, `gesture.test.ts`, `media.test.ts`, `i18n.test.tsx`, `i18n-logic.test.ts` (penjaga `t()`), `worker.test.js`.

## Invarian yang harus dijaga
1. Satu `Scene` untuk semua keluaran (PNG, pratinjau, thumbnail, video).
2. Slot layout tidak saling tumpang tindih dan berada di dalam `h - FOOT` (dijaga tes).
3. Teks bawaan template (EN dan ID) maks 20 huruf; setiap template punya field `date`.
4. Urutan kunci `FILTERS` tetap; fitur baru ditambahkan di akhir.
5. "Kaframe" digambar terakhir (setelah elemen) dan tidak bisa digeser/diubah.
6. Hasil kamera depan dicermin sama dengan preview (D63).
7. `useEffect` tidak boleh mengembalikan Promise (pakai kurung kurawal).
