import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    base: '/hub/', // 👈 súper importante para cPanel
    plugins: [react()],
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
    },
});
