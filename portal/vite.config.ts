import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // grid-table is linked from the repo root, so keep one copy of React and Bear.
    dedupe: ['react', 'react-dom', '@forgedevstack/bear'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      vue: path.resolve(__dirname, './src/vue-stub.ts'),
    },
  },
});
