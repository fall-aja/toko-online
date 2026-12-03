import { defineConfig, loadEnv } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    // Isi VITE_DEV_HOST di .env dengan IP LAN laptop (mis. 192.168.1.10) agar bisa dibuka dari HP.
    const devHost = env.VITE_DEV_HOST;

    return {
        plugins: [
            laravel({
                input: ['resources/css/app.css', 'resources/js/app.jsx', 'resources/js/vue-app.js'],
                refresh: true,
            }),
            react(),
            vue(),
        ],
        server: {
            host: '0.0.0.0',
            ...(devHost && {
                origin: `http://${devHost}:5173`,
                cors: true,
                hmr: { host: devHost },
            }),
        },
    };
});
