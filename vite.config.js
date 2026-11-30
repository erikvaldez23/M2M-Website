import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  base: '/', // your base URL
  // Used by the build-time prerender (src/entry-server.jsx). These packages use
  // directory imports that Node's ESM loader rejects, so bundle them instead.
  ssr: {
    noExternal: [/^@mui\//, 'react-helmet-async', 'react-icons'],
  },
  server: {
    historyApiFallback: true,  // This will catch refresh errors and redirect to index.html
  },
});