import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The footer links to LICENSE, so serve it in dev and publish it next to the built site
function licenseFile() {
  const license = new URL('./LICENSE', import.meta.url)
  return {
    name: 'license-file',
    configureServer(server) {
      // The dev server would otherwise treat the extensionless file as a JS module and fail
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== `${server.config.base}LICENSE`) return next()
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end(readFileSync(license))
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'LICENSE',
        source: readFileSync(license),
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
  plugins: [react(), licenseFile()],
})
