import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Serve (in sola lettura) i PDF della cartella ../Materiale all'indirizzo /materiale/<file>.
 * I file originali non vengono copiati né modificati.
 */
const MATERIALE_DIR = path.resolve(import.meta.dirname, '..', 'Materiale')
function materialePlugin(): Plugin {
  const handler = (req: any, res: any, next: () => void) => {
    if (!req.url || !req.url.startsWith('/materiale/')) return next()
    const name = decodeURIComponent(req.url.slice('/materiale/'.length).split('?')[0].split('#')[0])
    const file = path.resolve(MATERIALE_DIR, name)
    if (!file.startsWith(MATERIALE_DIR) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.statusCode = 404
      res.end('File non trovato nella cartella Materiale')
      return
    }
    const ext = path.extname(file).toLowerCase()
    res.setHeader('Content-Type', ext === '.pdf' ? 'application/pdf' : 'application/octet-stream')
    res.setHeader('Content-Length', fs.statSync(file).size)
    fs.createReadStream(file).pipe(res)
  }
  return {
    name: 'materiale-readonly',
    configureServer(server) { server.middlewares.use(handler) },
    configurePreviewServer(server) { server.middlewares.use(handler) },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    materialePlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'English Boost – Preparazione Cambridge',
        short_name: 'English Boost',
        description: 'Piattaforma intensiva di inglese e preparazione A2 Key, B1 Preliminary, B2 First',
        lang: 'it',
        theme_color: '#4f46e5',
        background_color: '#0b1020',
        display: 'standalone',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,aff,dic}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallbackDenylist: [/^\/materiale\//],
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
} as any)
