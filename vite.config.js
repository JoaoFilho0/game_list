import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Minha Game List',
        short_name: 'Game List',
        description: 'Os jogos que eu tenho e os que já zerei',
        theme_color: '#7c3aed',
        background_color: '#121212',
        display: 'standalone',
        icons: [{ src: 'icone.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
    }),
  ],
})
