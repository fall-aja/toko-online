import { TRANSLATIONS } from './i18n/translations';
import { PRODUCT_PHOTOS } from './data/productPhotos';

export function formatRupiah(amount) {
    if (isNaN(amount)) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(dateString, lang = 'id') {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const locale = lang === 'en' ? 'en-US' : 'id-ID';
    const formatted = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
    return lang === 'en' ? formatted : `${formatted} WIB`;
}

const STATUS_STYLE_MAP = {
    pending: {
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-200',
        dot: 'bg-amber-500',
    },
    paid: {
        bg: 'bg-sky-50',
        text: 'text-sky-700',
        border: 'border-sky-200',
        dot: 'bg-sky-500',
    },
    shipped: {
        bg: 'bg-indigo-50',
        text: 'text-indigo-700',
        border: 'border-indigo-200',
        dot: 'bg-indigo-500',
    },
    completed: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        dot: 'bg-emerald-500',
    },
    cancelled: {
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-200',
        dot: 'bg-rose-500',
    },
};

export function getStatusConfig(lang = 'id') {
    const labels = (TRANSLATIONS[lang] || TRANSLATIONS.id).status;
    return Object.fromEntries(
        Object.entries(STATUS_STYLE_MAP).map(([key, style]) => [
            key,
            { label: labels[key] || key, ...style },
        ])
    );
}

export function getPaymentMethods(lang = 'id') {
    return (TRANSLATIONS[lang] || TRANSLATIONS.id).payment;
}

export const STATUS_CONFIG = getStatusConfig('id');
export const PAYMENT_METHODS = getPaymentMethods('id');

export { PRODUCT_PHOTOS };

export function getProductPhoto(nama) {
    // Nama di pesanan bisa berisi tambahan "(Ukuran: L, Warna: ...)", buang dulu sebelum mencocokkan.
    const baseName = (nama || '').replace(/\s*\(.*\)\s*$/, '').trim();
    return PRODUCT_PHOTOS[nama] || PRODUCT_PHOTOS[baseName] || '/images/baju/baju1.png';
}

export function getInitials(name) {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) {
        return parts[0].substring(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
}
