// client/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5008',   // <-- your backend port
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,           // keep same /api path
      },
    },
  },
});
