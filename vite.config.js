import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    server: {
        port: 3000,
        host: true,
        strictPort: false,
    },
    preview: {
        port: 4173,
        host: true,
    },
    build: {
        outDir: 'dist',
        // Hidden sourcemaps let Sentry / LogRocket resolve stack traces
        // without exposing the full bundle to anyone who opens DevTools.
        sourcemap: 'hidden',
        cssCodeSplit: true,
        // Slightly above default (500kB) — the website has a large i18n
        // surface and lazy-loaded routes; this keeps each chunk under
        // ~250kB gzipped which is the practical soft limit for first paint.
        chunkSizeWarningLimit: 800,
        target: 'es2018',
        rollupOptions: {
            output: {
                // Predictable file names so Vercel CDN can cache by hash and
                // we never have to bust caches by hand.
                entryFileNames: 'assets/[name]-[hash].js',
                chunkFileNames: 'assets/[name]-[hash].js',
                assetFileNames: 'assets/[name]-[hash][extname]',
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                    'i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
                    'motion': ['framer-motion'],
                },
            },
        },
    },
});
