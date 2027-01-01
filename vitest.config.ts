import path from 'path';
import { defineConfig } from 'vitest/config';

const src = (dir: string) => path.resolve(__dirname, 'src', dir);

export default defineConfig({
  resolve: {
    alias: {
      '@constants': src('constants'),
      '@types': src('types'),
      '@utils': src('utils'),
      '@hooks': src('hooks'),
      '@components': src('components'),
      '@context': src('context'),
      '@': src(''),
    },
  },
  test: { include: ['tests/**/*.test.ts'] },
});
