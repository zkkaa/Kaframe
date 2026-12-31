# ELEMENTS_PROMPT.md — Membuat Elemen Ilustrasi dengan AI

> Status: **menunggu**. Dikerjakan SETELAH semua tahap fitur selesai (S5, S6). Claude wajib mengingatkan user (D69). Set awal 30 doodle buatan kode sudah terpasang; ini untuk menambah ilustrasi bergaya lebih kaya.
> Tujuan: user menghasilkan **satu gambar berisi banyak elemen** (sheet), lalu Claude memotongnya menjadi PNG transparan dan memasangnya di tab Elemen.

## 1. Gambaran alur
1. User membuat sheet dengan alat AI gambar (pilih yang mendukung gambar besar; makin tinggi resolusi makin baik).
2. Hapus latar menjadi transparan (bila alat tidak langsung menghasilkan PNG transparan).
3. User mengirim sheet ke Claude + daftar nama elemen sesuai urutan (kiri ke kanan, atas ke bawah) + jumlah kolom x baris.
4. Claude membuat **skrip pemotong** (otomatis memotong tiap sel, memangkas ruang kosong, menyeragamkan 512x512), membuat `public/art/elements/manifest.json` (`[{id, name, file}]`), dan memperluas `core/elements/elements.ts` agar elemen gambar tampil bersama 30 doodle kode di tab Elemen, ikut ke PNG dan video.

## 2. Spesifikasi hasil akhir (per elemen)
- PNG transparan, persegi **512x512**, objek di tengah dengan ruang kosong sekitar 8%.
- Gaya konsisten: garis tepi cokelat tua (#4A3B3B) agak tebal, isi pastel datar, tanpa gradasi, tanpa bayangan, tanpa teks.
- Di strip, elemen tampil sekitar **13% lebar strip** (sekitar 150-220 px dari 1200 px). Jadi bentuk harus sederhana dan tebal; detail halus akan hilang.
- Ukuran file target < 80 KB per elemen (Claude akan mengompres).
- Nama berkas Claude yang tentukan (kebab-case), tidak perlu dipikirkan user.

## 3. Ukuran sheet
- 5 kolom x 4 baris = **20 elemen** per sheet, atau 4x3 = 12 bila alat membatasi.
- Resolusi sheet: minimal 2048x2048 (ideal 3072x3072 atau lebih).
- Latar: **putih polos #FFFFFF** (paling mudah dihapus). Jangan hijau chroma: merusak tepi pastel.
- Buat 3-5 sheet bertema (di bawah). Total 60-100 elemen sudah sangat cukup.

## 4. Prompt induk (ganti bagian [DAFTAR] dengan daftar tema di bagian 5)
```
A sticker sheet of 20 cute hand-drawn doodle stickers, arranged in a clean grid of
5 columns and 4 rows on a plain solid pure white background (#FFFFFF).
Soft crayon and colored-pencil sketch style, thin dark brown outline (#4A3B3B) with
slightly wobbly hand-drawn lines, flat pastel fills (peach, mint, lilac, butter yellow,
baby blue, soft pink), no gradients, no shadows, no glow, no paper texture.
Each sticker is one simple standalone object of about the same visual size, centered
in its own cell with wide empty margins, nothing touching or overlapping,
all cells evenly spaced.
The 20 stickers, in order left to right, top to bottom: [DAFTAR].
Strictly no text, no letters, no numbers, no watermark, no borders, no frames, no
background scenery. Original designs only, not any existing character or brand.
```
Prompt negatif (bila alat punya kolom khusus): `text, letters, watermark, signature, shadow, gradient, 3d render, photo, realistic, overlapping, cropped, border, frame, busy background, trademarked characters`.

## 5. Daftar tema (isi [DAFTAR])
1. **Hewan lucu:** cat face, dog face, bunny, bear, duck, frog, penguin, chick, panda, fox, hamster, whale, paw print, fish, bee, ladybug, snail, turtle, sheep, mouse.
2. **Makanan manis:** strawberry, cherries, ice cream cone, donut, cupcake, bubble tea, macaron, cookie, lollipop, slice of cake, pizza slice, toast with egg, avocado half, watermelon slice, banana, peach, croissant, popcorn bucket, milk carton, coffee cup.
3. **Alam dan cuaca:** smiling sun, cloud, rainbow, moon with star, lightning bolt, raindrop, snowflake, flower, sunflower, tulip, leaf, mushroom, cactus, four-leaf clover, butterfly, cherry blossom branch, wave, planet with ring, comet, umbrella.
4. **Benda retro dan seru:** instant camera, film roll, cassette tape, headphones, music note, vinyl record, heart-shaped sunglasses, generic handheld game console, star magic wand, balloon, gift box, party hat, confetti popper, crown, bow, ribbon, key, love letter envelope, old telephone, hand mirror.
5. **Wajah ekspresi (kuning bulat, desain orisinal, bukan emoji merek):** happy, wink, laughing, blushing, surprised, sleepy, cool with sunglasses, happy tears, blowing a kiss, star eyes, silly tongue out, cute angry, thinking, hugging, shy, cute sad, nerdy glasses, party hat, cute sick with thermometer, heart eyes.
6. **Hiasan dan tanda:** hearts in different shapes, stars, sparkles, curved arrows, empty speech bubbles, washi tape strips, squiggle lines, circle scribbles, underline swooshes, flower border pieces, stitched lines, dotted lines, empty ribbon banners, bursts, thought bubble, corner flourishes, plus signs, crescent moons, tiny dots cluster, zigzag.
7. **Perayaan (opsional):** birthday cake with candles, balloons bunch, confetti, graduation cap, diploma scroll, trophy, medal, fireworks, paper lantern, Christmas tree, Santa hat, snowman, gift, ketupat, crescent moon with star, dates in a bowl, party streamers, piñata, champagne-free sparkling juice glass, wrapped candy.

## 6. Setelah sheet jadi (langkah user)
1. Periksa: gaya seragam, tidak ada teks, tidak ada yang bertumpuk/terpotong. Buat ulang bagian yang jelek (atau buat sheet baru).
2. Hapus latar putih -> transparan. Pilihan alat: remove.bg, Photoroom, Adobe Express "remove background", atau lokal `rembg` (`pip install rembg`). Simpan sebagai PNG-24 dengan alpha. Simpan juga versi asli berlatar putih.
3. Beri nama berkas sheet: `elements-sheet-01-hewan.png`, dst.
4. Kirim ke Claude di sesi: lampirkan sheet, sebut **jumlah kolom x baris** dan **daftar nama sesuai urutan** (boleh pakai daftar tema di atas apa adanya).

## 7. Masalah umum dan solusinya
| Masalah | Solusi |
|---|---|
| Ada teks/angka di gambar | Ulangi "strictly no text, no letters" dan tambah ke prompt negatif |
| Elemen bertumpuk atau menempel tepi | Tambah "wide empty margins, each object in its own invisible grid cell"; kurangi jadi 4x3 |
| Gaya antar sheet berbeda | Pakai sheet pertama yang bagus sebagai gambar referensi (image-to-image) untuk sheet berikutnya, kunci seed bila ada |
| Latar tidak putih polos | Tambah "pure white background #FFFFFF, no paper texture, no vignette" |
| Garis terlalu tipis | Tambah "bold clean outline, thick dark brown line" |
| Tepi jelek setelah hapus latar (halo putih) | Buat ulang dengan "pure white" lalu hapus latar dengan alat lain, atau minta Claude merapikan tepi |

## 8. Hukum dan etika
- Jangan memakai atau meniru karakter/merek yang ada (Sanrio, Disney, Pokemon, Line Friends, emoji Apple/Google, dsb.). Prompt di atas sengaja meminta desain orisinal.
- Periksa ketentuan alat AI yang dipakai: pastikan hasilnya boleh dipakai untuk proyek publik/komersial.
- Elemen dari referensi di knowledge hanya inspirasi gaya, bukan untuk disalin.
