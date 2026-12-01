import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Copies existing root asset directories (fotos-portafoli, images) into dist/
 * on production build without altering root layout or touching activitats/.
 */
function copyStaticAssetsPlugin(dirs: string[]): Plugin {
  return {
    name: 'copy-legacy-static-assets',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      for (const dir of dirs) {
        const src = path.resolve(__dirname, dir);
        const dest = path.join(distDir, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true });
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssetsPlugin(['fotos-portafoli', 'images'])],
  publicDir: false,
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
