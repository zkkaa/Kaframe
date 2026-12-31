# NEXT_SESSION.md — Cara Melanjutkan di Sesi Baru

## Persiapan
1. Chat baru di Claude.ai, dalam Project "Kaframe".
2. Di **knowledge Project**: ganti semua `.md` lama dengan yang ada di folder `docs/` zip handoff ini (CLAUDE.md, PROGRESS.md, DECISIONS.md, PRD.md, DESIGN.md, TECH.md, ASSETS.md, CODEMAP.md, ELEMENTS_PROMPT.md, NEXT_SESSION.md). Isi instruksi Project dengan `CLAUDE.md`.
3. Tiga zip referensi (`referensi_1`, `referensi_2-live_foto`, `referensi_template`) dipakai ulang yang sudah ada di knowledge.
4. Lampirkan **zip kode terbaru**: `kaframe-app-s4b.zip` (ada di dalam zip handoff). Jangan lampirkan zip lama.

## Menjalankan kode di laptop (urut)
```bash
unzip kaframe-app-s4b.zip   # lalu masuk ke folder kaframe
npm install                 # wajib di folder baru
echo 'VITE_SHARE_URL=https://kaframe-share.kaframe.workers.dev' > .env.local
npm run dev                  # laptop: http://localhost:5173
npm run dev:hp               # HP lewat Wi-Fi yang sama (HTTPS; lewati peringatan sertifikat)
```
- `.env.local` tidak ikut zip. Buat lagi tiap folder baru.
- Model ML terunduh otomatis saat `npm run dev` (butuh internet). Font template juga butuh internet saat pertama kali.
- Worker (Cloudflare KV) sudah ter-deploy di `https://kaframe-share.kaframe.workers.dev`; tidak perlu diulang.
- Pengecekan opsional: `npm test` (58 tes), `npm run build`.

## Unggah QR dari HP
1. `hostname -I` di laptop (mis. `192.168.1.6`; abaikan `172.17.0.1`).
2. Di `worker/wrangler.toml`: `ALLOWED_ORIGINS = "http://localhost:5173,http://localhost:4173,https://192.168.1.6:5173"`.
3. `cd worker && npx wrangler@4 deploy`.
4. Di folder utama: `npm run dev:hp`; buka `https://192.168.1.6:5173` di HP.
5. Setelah deploy situs, tambahkan alamat situs ke daftar yang sama.

## Prompt pembuka (salin-tempel)
```
Kita melanjutkan proyek Kaframe (web photobooth, tema Sketch + Pastel, maskot Aska).

Lampiran: kaframe-app-s4b.zip (kode) dan dokumen proyek di Project.
Referensi visual ada di knowledge (referensi_1, referensi_2-live_foto, referensi_template).

Status dariku: [hasil npm run dev; hasil uji S4 (daftar di PROGRESS.md); perangkat; pesan error bila ada]

Tugasmu:
1. Baca CLAUDE.md, lalu PROGRESS.md, DECISIONS.md, PRD.md, DESIGN.md, TECH.md, ASSETS.md, CODEMAP.md.
2. Buka zip dan periksa kodenya (kalau tidak bisa cek isi zip, bilang).
3. Ringkas status (5-8 baris), sebut tahap berikutnya (S5 Foto Berdua), lalu ajukan pertanyaan yang perlu dikonfirmasi.
4. Setelah kukonfirmasi, kerjakan S5 sesuai CLAUDE.md. Kode sebagai file lengkap dalam zip.
Aku yang menentukan kapan pindah sesi. Jangan buat file progres/handoff sebelum aku minta.
```

## Pengingat penting untuk Claude di sesi berikutnya
- **Setelah semua tahap fitur selesai (S5 dan S6), INGATKAN user dan arahkan membuat elemen ilustrasi dengan AI** memakai `ELEMENTS_PROMPT.md` (D69). Setelah user menyerahkan gambar, Claude membuat skrip pemotong sheet dan pemuat manifest, lalu memasangnya di tab Elemen.
- Aset Aska/booth (ASSETS.md A1-A12) dibahas di tahap akhir (T12, D29).
- User ingin template terus ditambah (D66); tawarkan batch tambahan di S6.
- Jangan mengulang pertanyaan yang sudah dijawab; lihat DECISIONS.md D57-D74.

## Yang dilakukan user selama pengerjaan
Uji tiap tahap di Android + laptop dan laporkan hasilnya (bagian yang janggal, pesan error F12 > Console, tangkapan layar membantu). Siapkan aset sesuai ASSETS.md bila diminta (PNG transparan). Deploy situs: akun Cloudflare sudah ada.
