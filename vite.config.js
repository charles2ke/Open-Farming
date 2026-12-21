import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The footer links to LICENSE, so publish it next to the built site
function copyLicense() {
  return {
    name: 'copy-license',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'LICENSE',
        source: readFileSync(new URL('./LICENSE', import.meta.url)),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs, so the build works under the /Open-Farming/ sub-path on GitHub Pages
  base: './',
  build: {
    // Ship styles.css as written: minifying it for Vite's default browser targets drops
    // fallbacks such as the 100vh one the mobile menu needs where 100dvh is unsupported
    cssMinify: false,
  },
  plugins: [react(), copyLicense()],
})
