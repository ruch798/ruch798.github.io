import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Finder opens file URLs, where module scripts and server-root paths fail.
function localPreview() {
  return {
    name: 'local-preview',
    apply: 'build',
    writeBundle({ dir }, bundle) {
      const index = join(dir, 'index.html')
      const html = readFileSync(index, 'utf8').replace('./dist/preview.html', './preview.html')
      writeFileSync(index, html)
      const entry = Object.values(bundle).find(file => file.isEntry)
      const localPaths = text => text.replaceAll('/assets/', './assets/')
      writeFileSync(join(dir, 'preview.js'), localPaths(entry.code))
      const preview = html
        .replace(/<script>[^<]*location\.replace[^<]*<\/script>/, '')
        .replace(/<script type="module"[^>]*><\/script>/, '<script defer src="./preview.js"></script>')
        .replace('crossorigin href="/assets/', 'href="./assets/')
      writeFileSync(join(dir, 'preview.html'), preview)
    },
  }
}

export default defineConfig({
  plugins: [react(), localPreview()],
})
