# NEXT_SESSION.md — Cara Melanjutkan di Sesi Baru

## Persiapan (sekali saja)
1. Buka chat baru di Claude.ai. Disarankan membuat **Project** bernama "Kaframe": masukkan semua file `.md` ke knowledge Project, dan isi `CLAUDE.md` sebagai instruksi Project.
2. Lampirkan `kaframe-app.zip` (kode proyek terbaru) di pesan pertama. Claude bisa membukanya di sandbox.
3. Aset ilustrasi TIDAK perlu dilampirkan sekarang (aset dikerjakan di tahap akhir, lihat D29).

## Prompt pembuka (salin-tempel, isi bagian dalam kurung siku)

```
Kita melanjutkan proyek Kaframe (web photobooth, tema Sketch + Pastel, maskot Aska).

Lampiran: dokumen proyek (CLAUDE.md, PROGRESS.md, DECISIONS.md, PRD.md, DESIGN.md,
TECH.md, ASSETS.md, NEXT_SESSION.md) dan kaframe-app.zip (kode proyek Vite + React + TS
hasil T1).

Status dariku:
- Hasil npm run dev: [sama dengan prototipe / ada masalah: ...]
- Perangkat dan browser yang kupakai: [mis. Android Chrome, iPhone Safari, laptop Chrome]
- Jawaban pertanyaan terbuka di PROGRESS.md: [isi bila sudah, atau "pakai default"]

Fokus kita: semua fitur dan elemen tambahan dulu sampai 100%. Aset ilustrasi dan UI final
nanti di akhir (D29), jadi pakai placeholder dan jangan menagih aset.

Tugasmu:
1. Baca CLAUDE.md dulu, lalu PROGRESS.md dan DECISIONS.md. Buka kaframe-app.zip
   dan periksa kodenya.
2. Ringkas status dalam 5-8 baris dan sebutkan tahap berikutnya (mulai dari T3: kamera inti).
3. Ajukan pertanyaan yang perlu dipastikan, lalu tunggu konfirmasiku.
4. Setelah kukonfirmasi, kerjakan tahap berikutnya sesuai aturan di CLAUDE.md. Berikan
   kode sebagai file lengkap dalam zip, dan perbarui PROGRESS.md serta DECISIONS.md di akhir.
```

## Yang perlu kamu lakukan selama pengerjaan
- Jalankan proyek secara lokal (`npm install`, `npm run dev`) dan laporkan hasil uji di perangkat nyata setelah tiap tahap: model HP, browser, dan bagian yang janggal.
- Untuk tahap QR nanti (T10): akun Cloudflare (gratis cukup).

## Link referensi
- Prototipe visual (artifact): https://claude.ai/artifact/HZzAq62t7dGaXMGEiAGAS6
- Kode prototipe: `prototype/kaframe-prototype.html`
- Referensi fitur: https://foto.eksen.id/ dan https://fotokita.space/
