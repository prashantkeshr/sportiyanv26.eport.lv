import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// BASE_PATH is "/" for a custom domain or "/<repo>/" for a github.io project page.
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

export default defineConfig({
  base,
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  server: { port: 5400, strictPort: false },
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router')) return 'router';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('react')) return 'react';
          }
        },
      },
    },
  },
});
