import { defineConfig, loadEnv } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    // Isi VITE_DEV_HOST di .env dengan IP LAN laptop (mis. 192.168.1.10) jika ingin memaksa host HMR tertentu.
    const explicitDevHost = env.VITE_DEV_HOST;
    const devHost = explicitDevHost || '127.0.0.1';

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
            cors: true,
            origin: `http://${devHost}:5173`,
            ...(explicitDevHost && {
                hmr: { host: explicitDevHost },
            }),
        },
    };
});
