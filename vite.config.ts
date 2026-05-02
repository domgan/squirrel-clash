import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/ — @vitejs/plugin-react v6 uses Oxc for JSX / Fast Refresh
export default defineConfig({
  base: '/squirrel-clash/',
  plugins: [react()],
});
