import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/table_filtered/' : '/',
  plugins: [react()],
  define: { 'process.env.PUBLIC_URL': JSON.stringify(mode === 'production' ? '/table_filtered' : '') },
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { testTimeout: 30000, globals: true, environment: 'jsdom', setupFiles: ['./src/setupTests.js'], },
}));
