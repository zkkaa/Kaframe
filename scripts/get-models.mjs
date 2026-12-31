// Menyiapkan berkas ML agar di-host sendiri (tidak memanggil CDN saat aplikasi berjalan).
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'

cpSync('node_modules/@mediapipe/tasks-vision/wasm', 'public/mediapipe', { recursive: true })
const base = 'https://storage.googleapis.com/mediapipe-models/'
const models = {
  'face_landmarker.task': 'face_landmarker/face_landmarker/float16/1/face_landmarker.task',
  'hand_landmarker.task': 'hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
  'selfie_segmenter.tflite': 'image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite',
}
mkdirSync('public/models', { recursive: true })
for (const [name, path] of Object.entries(models)) {
  const file = `public/models/${name}`
  if (existsSync(file)) continue
  try {
    console.log(`Mengunduh ${name}...`)
    const res = await fetch(base + path)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    writeFileSync(file, Buffer.from(await res.arrayBuffer()))
    console.log(`${name} siap.`)
  } catch (e) {
    console.warn(`GAGAL mengunduh ${name}:`, e.message)
  }
}
