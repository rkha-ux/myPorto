import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The design checker writes screenshots and browser profiles here; never reload on them.
  server: { watch: { ignored: ['**/.taste-skill/**'] } },
});
