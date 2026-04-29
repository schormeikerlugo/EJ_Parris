import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    sourcemap: false,
  },
  css: {
    modules: {
      // Localmente: nombres legibles. En build: hasheados.
      generateScopedName: '[name]__[local]__[hash:base64:5]',
    },
  },
});
