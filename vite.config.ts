import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/AI-Powered-Smart-Food-Waste-Reduction-and-Sustainable-Redistribution-Ecosystem-/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
