import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import solid from '@solidjs/vite-plugin'
import { defineConfig } from 'vite-plus'
import { getThemeInitScript } from './src/lib/theme'

export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    solid(),
    tailwindcss(),
    {
      name: 'inject-theme-init',
      transformIndexHtml() {
        return [
          {
            tag: 'script',
            children: getThemeInitScript(),
            injectTo: 'head',
          },
        ]
      },
    },
  ],
  lint: {
    ignorePatterns: ['dist/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    ignorePatterns: ['dist/**', 'registry.json'],
    singleQuote: true,
    semi: false,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    conditions:
      command === 'build'
        ? ['module', 'browser', 'production']
        : ['module', 'browser', 'development'],
  },
  server: {
    port: 25180,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
}))
