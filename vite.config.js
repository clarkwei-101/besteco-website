import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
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
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        // Split heavy vendor libraries into their own chunks so the initial
        // bundle stays small and the browser can cache them across deploys.
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom'],
                    'i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
                    'motion': ['framer-motion'],
                },
            },
        },
    },
});
