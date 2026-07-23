import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs';

function copyToDistPlugin(): import('vite').Plugin {
  return {
    name: 'copy-to-dist',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      const rootDir = __dirname;

      // Copy manifest.json
      copyFileSync(resolve(rootDir, 'manifest.json'), resolve(distDir, 'manifest.json'));

      // Copy icons directory
      const iconsSrc = resolve(rootDir, 'icons');
      const iconsDest = resolve(distDir, 'icons');
      if (!existsSync(iconsDest)) {
        mkdirSync(iconsDest, { recursive: true });
      }
      const iconFiles = readdirSync(iconsSrc);
      for (const file of iconFiles) {
        const srcPath = resolve(iconsSrc, file);
        if (statSync(srcPath).isFile()) {
          copyFileSync(srcPath, resolve(iconsDest, file));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyToDistPlugin()],
  build: {
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'index.html'),
        content: resolve(__dirname, 'src/content/content.ts'),
      },
      output: {
        entryFileNames: '[name].js',
        format: 'es',
        chunkFileNames: '[name]-[hash].js',
      },
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
});