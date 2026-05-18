import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), libInjectCss()],
  css: {
    modules: {
      generateScopedName: 'ipr_[name]__[local]__[hash:base64:5]',
    },
  },
  publicDir: process.env.LIB_BUILD ? false : 'public',
  build: {
    lib: {
      entry: resolve(rootDir, 'src/lib.ts'),
      name: 'IprUiKit',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        assetFileNames: (asset) => {
          const name = asset.names?.[0] ?? ''
          if (name.endsWith('.css')) return 'styles.css'
          return '[name][extname]'
        },
      },
    },
    sourcemap: true,
    emptyOutDir: false,
  },
})
