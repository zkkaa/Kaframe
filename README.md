# Kaframe

Web photobooth bergaya Sketch + Pastel dengan maskot Aska. Dokumen proyek ada di `docs/` (mulai dari `docs/CLAUDE.md` dan `docs/PROGRESS.md`).

## Menjalankan
```bash
npm install
npm run dev        # http://localhost:5173
npm run dev:hp     # HTTPS + LAN, untuk uji di HP
npm test           # tes logika, rute, i18n
npm run build      # tsc + vite build ke dist/
npm run preview
```
Kamera (nanti) butuh HTTPS atau `localhost`.

## Status
S1-S4 selesai (alur Solo lengkap: kamera, review, Customize, Hasil, Galeri). Berikutnya S5 (Foto Berdua). Lihat `docs/PROGRESS.md`, `docs/CODEMAP.md`.

## Struktur
```
src/
  app/sections/     Header, Hero, Ribbon, Meet, How, Banner, Footer
  app/pages/        Home, halaman penanda (Berdua, Hasil), Galeri
  features/solo/    PickCount, CameraPage, ReviewPage, CustomizePage (sementara)
  features/booth/   hook kamera (backdrop, stiker, gesture, suara) dan StripPanel sementara
  core/flow/        store alur foto (Zustand) + logika murni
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

## Share via QR (Cloudflare Workers KV)
1. `cd worker`
2. `npx wrangler@4 login`
3. `npx wrangler@4 kv namespace create kaframe-share`
4. Salin `id` yang muncul ke `wrangler.toml`, menggantikan `GANTI_DENGAN_ID`.
5. `npx wrangler@4 deploy` lalu salin URL `*.workers.dev`.
6. Di folder utama buat `.env.local` berisi `VITE_SHARE_URL=<URL tadi>`, lalu jalankan ulang `npm run dev`.
7. Untuk unggah dari HP, tambahkan `https://<IP-laptop>:5173` ke `ALLOWED_ORIGINS`, lalu deploy lagi.
