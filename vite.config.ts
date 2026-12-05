import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Base-Pfad fuer GitHub Pages: bei Projekt-Sites "/<repo-name>/".
// Per Env ueberschreibbar (z. B. VITE_BASE=/ fuer lokale Domains / Vercel).
const base = process.env.VITE_BASE ?? '/onTour/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'bbz Cannonball \u2013 Tour de France',
        short_name: 'bbz Cannonball',
        description: 'Motorradtour durch die franz\u00f6sischen Alpen',
        theme_color: '#0E0D11',
        background_color: '#0E0D11',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' },
        ],
      },
      workbox: {
        // Web-Push-Handler in den generierten Service-Worker einbinden (public/push-sw.js)
        importScripts: ['push-sw.js'],
        // Kartenkacheln (Esri: Basiskarte, Relief, Labels) offline cachen, damit die
        // Karte unterwegs ohne Netz laedt. Neuer Cache-Name: der alte "map-tiles"
        // enthielt CARTO-Kacheln, teils mit dem Wasserzeichen "API KEY REQUIRED".
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/server\.arcgisonline\.com\/ArcGIS\/rest\/services\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'map-tiles-esri',
              expiration: { maxEntries: 3000, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
})
