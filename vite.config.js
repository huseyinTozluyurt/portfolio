import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'

// Short content hash of the CV in /public. It is added to the CV link as
// ?v=<hash>, so replacing the PDF under the same file name gives it a new URL
// and browsers / the GitHub Pages CDN can't keep serving the old copy.
const cvPath = new URL('./public/Huseyin_Tozluyurt_CV.pdf', import.meta.url)
const cvVersion = existsSync(cvPath)
  ? createHash('sha256').update(readFileSync(cvPath)).digest('hex').slice(0, 10)
  : 'missing'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // This must match your GitHub repository name exactly, including the slashes
  base: '/portfolio/',
  define: {
    __CV_VERSION__: JSON.stringify(cvVersion),
  },
})
