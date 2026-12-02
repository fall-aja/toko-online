import React from 'react';
import { ChevronRight } from 'lucide-react';

const BANNER_GARMENTS = [
    {
        src: '/images/banner/garment-1-hoodie.png',
        visibility: 'hidden md:block',
    },
    {
        src: '/images/banner/garment-2-polo.png',
        visibility: 'hidden lg:block',
    },
    {
        src: '/images/banner/garment-3-harrington.png',
        visibility: 'hidden sm:block',
    },
    {
        src: '/images/banner/garment-4-varsity.png',
        visibility: 'block',
    },
    {
        src: '/images/banner/garment-5-biker.png',
        visibility: 'block',
    },
];

export default function ShopHeroBanner({
    categories = [],
    selectedCategory = null,
    onResetToAll,
}) {
    const activeCategory = categories.find(
        (cat) => cat.id_kategori === selectedCategory || cat.category_id === selectedCategory
    );

    const headingTitle = activeCategory ? activeCategory.nama_kategori : 'Katalog';

    return (
        <section
            aria-label="Banner Koleksi Pakaian"
            className="w-full bg-[#f3f1ed] border-b border-stone-200 overflow-hidden relative h-[180px] sm:h-[225px] lg:h-[260px]"
        >
            {/* Scrim lembut di sisi kiri untuk menjaga keterbacaan teks pada layar sempit */}
            <div
                aria-hidden="true"
                className="sm:hidden absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#f3f1ed] via-[#f3f1ed]/95 to-transparent z-10 pointer-events-none"
            />

            <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 relative flex items-center">
                {/* Kiri: Judul Halaman & Breadcrumb */}
                <div className="relative z-20 max-w-[58%] sm:max-w-sm">
                    <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-stone-900 leading-tight font-sans">
                        {headingTitle}
                    </h1>

                    <nav
                        aria-label="Breadcrumb"
                        className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-stone-600 flex-wrap"
                    >
                        <button
                            type="button"
                            onClick={onResetToAll}
                            className="min-h-[44px] px-1.5 -ml-1.5 inline-flex items-center font-medium text-stone-600 hover:text-stone-900 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                        >
                            Beranda
                        </button>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-600 shrink-0" aria-hidden="true" />
                        {activeCategory ? (
                            <>
                                <button
                                    type="button"
                                    onClick={onResetToAll}
                                    className="min-h-[44px] px-1.5 inline-flex items-center font-medium text-stone-600 hover:text-stone-900 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                >
                                    Katalog
                                </button>
                                <ChevronRight className="w-3.5 h-3.5 text-stone-600 shrink-0" aria-hidden="true" />
                                <span className="font-semibold text-[#204a2c]">
                                    {activeCategory.nama_kategori}
                                </span>
                            </>
                        ) : (
                            <span className="font-semibold text-stone-900">Katalog</span>
                        )}
                    </nav>
                </div>

                {/* Kanan: Deretan Pakaian Miring dari public/images */}
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-[52%] sm:w-[58%] lg:w-[60%] pointer-events-none select-none flex items-end justify-end"
                >
                    <div className="flex items-end -space-x-10 sm:-space-x-12 md:-space-x-14 lg:-space-x-16 pr-0 sm:pr-2 translate-x-3 sm:translate-x-0 translate-y-6 sm:translate-y-7 lg:translate-y-8">
                        {BANNER_GARMENTS.map((item, idx) => (
                            <img
                                key={idx}
                                src={item.src}
                                alt=""
                                className={`${item.visibility} w-32 sm:w-40 md:w-44 lg:w-52 xl:w-56 h-auto object-contain -rotate-[12deg] origin-bottom drop-shadow-[-6px_6px_12px_rgba(28,25,23,0.10)]`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
