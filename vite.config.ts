import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3016,
    proxy: {
      '/blog': {
        target: 'http://localhost:4321',
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
