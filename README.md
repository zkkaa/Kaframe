# Kaframe

Web photobooth bergaya Sketch + Pastel dengan maskot Aska. Dokumen proyek ada di `docs/` (mulai dari `docs/CLAUDE.md` dan `docs/PROGRESS.md`).

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # tes logika demo booth
npm run build      # tsc + vite build ke dist/
npm run preview
```
Kamera (nanti) butuh HTTPS atau `localhost`.

## Status
T1 selesai: prototipe v0.6 sudah dipindah ke proyek Vite + React + TypeScript. Kamera, ML, export, galeri, dan QR belum dikerjakan (lihat `docs/PROGRESS.md`).

## Struktur
```
src/
  app/sections/     Header, Hero, Ribbon, Meet, How, Banner, Footer
  features/booth/   BoothSection, useBoothDemo (urutan demo: tirai, hitung mundur, blitz, cetak)
  ui/               Aska, Booth, Strip, SvgDefs (+ svgDefs.ts, boothArt.ts: ilustrasi placeholder)
  lib/              util (useReducedMotion)
  core/             camera, ml, render, strip, export, storage, share (kosong, diisi tahap berikutnya)
  styles/global.css token dan gaya Sketch + Pastel
public/art|models|sfx  aset dari user dan model ML
worker/                Cloudflare Worker untuk share QR (tahap T10)
docs/                  dokumen proyek
```

## Catatan
- Aska dan booth masih ilustrasi vektor placeholder. Aset final (PNG transparan dari user) dipasang di `ui/Aska.tsx` dan `ui/Booth.tsx` tanpa mengubah pemakainya.
- Latar selalu terang (krem). Jangan tambahkan dark mode.
