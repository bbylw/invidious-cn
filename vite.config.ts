import { defineConfig } from 'vite-plus';

export default defineConfig({
  base: '/',
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 4096,
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: true,
  },
  fmt: {
    singleQuote: true,
    semi: true,
    printWidth: 100,
  },
  lint: {
    ignorePatterns: ['dist/**'],
  },
});
