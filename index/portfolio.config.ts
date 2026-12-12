import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  define: { 'import.meta.env.VITE_PORTFOLIO': 'true', 'import.meta.env.VITE_LIVE_DATA': 'false' },
});
