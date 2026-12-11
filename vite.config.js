import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react()],
  define: { __PROJECT_NAME__: JSON.stringify('2026-dmfas') },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'terser',
    sourcemap: true,
    rollupOptions: {
      input: {
        index: './index.html',
        header: './header.html',
        map: './map.html',
        stories: './stories.html',
        home: './home.html',
        'country-profiles': './country-profiles.html'
      },
      output: {
        entryFileNames: 'js/2026-dmfas.[name].min.js',
        chunkFileNames: 'js/2026-dmfas.[name]-[hash].js',
        // Stable, readable shared chunks: React rarely changes, so its chunk stays cached between releases.
        codeSplitting: {
          groups: [
            { name: 'vendor', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'theme', test: /src[\\/]jsx[\\/]theme\.css$/ }
          ]
        },
        assetFileNames: asset =>
          asset.names?.some(n => n.endsWith('.css'))
            ? 'css/2026-dmfas.[name]-[hash][extname]'
            : 'assets/[name]-[hash][extname]'
      }
    }
  },
  server: { host: '127.0.0.1', port: 8080, strictPort: false, open: true }
});
