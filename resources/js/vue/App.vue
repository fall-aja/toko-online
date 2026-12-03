<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const products = ref([]);
const loading = ref(true);
const error = ref(null);
const search = ref('');
const screen = ref({ w: window.innerWidth, h: window.innerHeight });
const online = ref(navigator.onLine);
const pixelRatio = window.devicePixelRatio;

const filtered = computed(() => {
    const q = search.value.trim().toLowerCase();
    return q ? products.value.filter((p) => (p.nama_produk || '').toLowerCase().includes(q)) : products.value;
});

const deviceType = computed(() => (screen.value.w < 640 ? 'Mobile' : screen.value.w < 1024 ? 'Tablet' : 'Desktop'));

const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

onMounted(async () => {
    window.addEventListener('resize', () => {
        screen.value = { w: window.innerWidth, h: window.innerHeight };
    });
    window.addEventListener('online', () => (online.value = true));
    window.addEventListener('offline', () => (online.value = false));

    try {
        const { data } = await axios.get('/api/produk');
        products.value = Array.isArray(data) ? data : data.products || data.data || [];
    } catch (e) {
        error.value = 'Gagal memuat produk dari API.';
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <main class="mx-auto max-w-3xl p-4 sm:p-8">
        <header class="mb-6 flex items-center justify-between gap-3">
            <h1 class="text-2xl font-semibold">RupaKala · Halaman Vue</h1>
            <a href="/" class="text-sm underline underline-offset-4">← Ke toko (React)</a>
        </header>

        <section class="mb-6 grid grid-cols-2 gap-3 rounded-xl border border-stone-200 bg-white p-4 text-sm sm:grid-cols-4">
            <div><p class="text-stone-500">Tipe device</p><p class="font-medium">{{ deviceType }}</p></div>
            <div><p class="text-stone-500">Layar</p><p class="font-medium">{{ screen.w }} × {{ screen.h }}</p></div>
            <div><p class="text-stone-500">Pixel ratio</p><p class="font-medium">{{ pixelRatio }}</p></div>
            <div><p class="text-stone-500">Koneksi</p><p class="font-medium">{{ online ? 'Online' : 'Offline' }}</p></div>
        </section>

        <input
            v-model="search"
            type="search"
            placeholder="Cari produk…"
            class="mb-4 w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-base outline-none focus:border-stone-900"
        />

        <p v-if="loading" class="text-stone-500">Memuat produk…</p>
        <p v-else-if="error" class="text-red-600">{{ error }}</p>
        <p v-else-if="!filtered.length" class="text-stone-500">Produk tidak ditemukan.</p>

        <ul v-else class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <li v-for="p in filtered" :key="p.product_id" class="rounded-xl border border-stone-200 bg-white p-4">
                <p class="font-medium">{{ p.nama_produk }}</p>
                <p class="text-sm text-stone-500">{{ rupiah(p.harga) }}</p>
            </li>
        </ul>
    </main>
</template>
