import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import basicSsl from '@vitejs/plugin-basic-ssl'

// Mode "hp" menyalakan HTTPS agar kamera bisa dipakai dari HP lewat LAN.
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Kaframe',
        short_name: 'Kaframe',
        description: 'Your little photo corner',
        theme_color: '#FBF1E6',
        background_color: '#FBF1E6',
        display: 'standalone',
        icons: [192, 512].map((n) => ({ src: `icons/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
      },
      workbox: {
        globIgnores: ['mediapipe/**', 'og.png'],
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        runtimeCaching: [
          { urlPattern: /\/(mediapipe|models|art)\//, handler: 'CacheFirst', options: { cacheName: 'ml' } },
        ],
      },
    }),
    ...(mode === 'hp' ? [basicSsl()] : [])],
  test: { environment: 'jsdom', globals: false },
}))
