import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

const pageMetadata = {
  name: 'portfolio-page-metadata',
  transformIndexHtml(html, { filename }) {
    const page = filename.endsWith('atlas.html') ? 'atlas' : 'portfolio'
    const file = new URL(`./src/content/${page}/metadata.json`, import.meta.url)
    const metadata = JSON.parse(readFileSync(file, 'utf8'))
    return html.replace(/{{(title|description)}}/g, (_, key) => escapeHtml(metadata[key]))
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageMetadata],
  build: { rollupOptions: { input: ['index.html', 'atlas.html'] } },
  base: '/',
})
