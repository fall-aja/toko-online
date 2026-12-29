import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
    ShoppingCart,
    Check,
    Package,
    ArrowUpDown,
    Heart,
    Star,
    ArrowRight
} from 'lucide-react';
import { formatRupiah, getProductPhoto } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { useSmoothScroll } from '../motion/SmoothScrollContext';
import ScrollRevealWords from './ScrollRevealWords';
import {
    getLocalizedCategoryName,
    getLocalizedProductName,
    getLocalizedProductDesc,
    getLocalizedColorName,
} from '../i18n/catalogTranslations';

// Helper untuk menentukan badge produk sesuai bahasa aktif
function getProductBadge(product, t) {
    const name = (product.nama_produk || '').toLowerCase();
    if (name.includes('hitam') || name.includes('hoodie') || name.includes('ultra')) {
        return { key: 'best', label: t('catalog.badgeBestSeller'), bg: 'bg-[#e07000]' };
    }
    if (name.includes('biru') || name.includes('sneakers') || name.includes('cokelat') || name.includes('keyboard')) {
        return { key: 'new', label: t('catalog.badgeNew'), bg: 'bg-[#194d33]' };
    }
    if (name.includes('cream') || name.includes('backpack') || name.includes('earphone') || name.includes('linen')) {
        return { key: 'sale', label: t('catalog.badgeSale'), bg: 'bg-[#204a2c]' };
    }
    const badges = [
        { key: 'sale', label: t('catalog.badgeSale'), bg: 'bg-[#204a2c]' },
        { key: 'best', label: t('catalog.badgeBestSeller'), bg: 'bg-[#e07000]' },
        { key: 'new', label: t('catalog.badgeNew'), bg: 'bg-[#194d33]' }
    ];
    return badges[product.id_produk % badges.length];
}

// Realistic review count per product
function getProductReviews(product) {
    const list = [128, 96, 142, 87, 110, 76, 105, 94, 118, 83, 134, 91, 150];
    return list[product.id_produk % list.length] || 98;
}

export default function ProductCatalog({
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    onAddToCart,
    onOpenProductDetail,
    searchQuery,
    currentUser,
    wishlistIds = [],
    onToggleWishlist,
    catalogSortBy = 'newest'
}) {
    const { lang, t } = useLanguage();
    const { refreshScrollTriggers, prefersReducedMotion } = useSmoothScroll();
    const [sortBy, setSortBy] = useState(catalogSortBy || 'newest');
    const [onlyInStock, setOnlyInStock] = useState(false);
    const [addedIds] = useState([]);

    useEffect(() => {
        if (catalogSortBy) {
            setSortBy(catalogSortBy);
        }
    }, [catalogSortBy]);

    useEffect(() => {
        refreshScrollTriggers();
    }, [selectedCategory, sortBy, onlyInStock, searchQuery, products.length, refreshScrollTriggers]);

    // Filter products across both Indonesian DB names and localized English names
    const filteredProducts = products.filter(p => {
        if (selectedCategory && p.kategori_id !== selectedCategory) {
            return false;
        }
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            const localizedName = getLocalizedProductName(p.nama_produk, lang).toLowerCase();
            const localizedDesc = getLocalizedProductDesc(p, lang).toLowerCase();
            const matchName = p.nama_produk.toLowerCase().includes(q) || localizedName.includes(q);
            const matchDesc = (p.deskripsi && p.deskripsi.toLowerCase().includes(q)) || localizedDesc.includes(q);
            if (!matchName && !matchDesc) return false;
        }
        if (onlyInStock && p.stok <= 0) {
            return false;
        }
        return true;
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === 'price_asc') return a.harga - b.harga;
        if (sortBy === 'price_desc') return b.harga - a.harga;
        return b.id_produk - a.id_produk;
    });

    const handleAdd = (product, e) => {
        e.stopPropagation();
        onOpenProductDetail(product);
    };

    return (
        <div className="space-y-6">
            {/* Section Header Produk Pilihan */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 font-sans">
                        <ScrollRevealWords
                            text={t('catalog.sectionTitle')}
                            triggerStart="top 90%"
                        />
                    </h2>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategory(null);
                        }}
                        className="min-h-[44px] text-xs sm:text-sm font-semibold text-[#204a2c] hover:text-[#132e1b] flex items-center gap-1.5 transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] rounded-lg px-1"
                    >
                        <span>{t('catalog.viewAll')}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Category Filter Pills & Controls */}
            <div id="catalog-section" className="space-y-3 scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-stone-200/80 px-4 py-3 shadow-2xs">
                    {/* Category Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
                        <button
                            type="button"
                            onClick={() => setSelectedCategory(null)}
                            className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs transition-all font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                selectedCategory === null
                                    ? 'bg-[#204a2c] text-white shadow-xs'
                                    : 'bg-stone-50 text-stone-700 border border-stone-200 hover:border-stone-400'
                            }`}
                        >
                            {t('catalog.allProductsCount', { count: products.length })}
                        </button>
                        {categories.map((cat) => {
                            const isSelected = selectedCategory === cat.id_kategori;
                            const catLabel = getLocalizedCategoryName(cat.nama_kategori, lang);
                            return (
                                <button
                                    type="button"
                                    key={cat.id_kategori}
                                    onClick={() => setSelectedCategory(isSelected ? null : cat.id_kategori)}
                                    className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs transition-all font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                        isSelected
                                            ? 'bg-[#204a2c] text-white shadow-xs'
                                            : 'bg-stone-50 text-stone-700 border border-stone-200 hover:border-stone-400'
                                    }`}
                                >
                                    {catLabel} ({cat.produk_count ?? 0})
                                </button>
                            );
                        })}
                    </div>

                    {/* Filter and Sorting Controls */}
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end text-xs text-stone-600">
                        <label className="flex items-center gap-2 cursor-pointer select-none min-h-[38px]">
                            <input
                                type="checkbox"
                                checked={onlyInStock}
                                onChange={(e) => setOnlyInStock(e.target.checked)}
                                className="rounded border-stone-300 text-[#204a2c] focus:ring-[#204a2c] w-4 h-4 cursor-pointer"
                            />
                            <span className="text-stone-700 font-medium">{t('catalog.inStockOnly')}</span>
                        </label>

                        <div className="flex items-center gap-1.5 border-l border-stone-200 pl-3">
                            <ArrowUpDown className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                            <select
                                aria-label={t('catalog.sortLabel')}
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="min-h-[38px] bg-transparent border-none text-xs font-semibold text-stone-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] rounded cursor-pointer"
                            >
                                <option value="newest">{t('catalog.sortNewest')}</option>
                                <option value="price_asc">{t('catalog.sortPriceAsc')}</option>
                                <option value="price_desc">{t('catalog.sortPriceDesc')}</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            {sortedProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center shadow-2xs">
                    <Package className="w-12 h-12 text-stone-300 mx-auto mb-3 stroke-1" aria-hidden="true" />
                    <h3 className="text-xl font-bold text-stone-900 mb-1">
                        {t('catalog.emptyTitle')}
                    </h3>
                    <p className="text-xs text-stone-600 max-w-sm mx-auto mb-5">
                        {t('catalog.emptyDesc')}
                    </p>
                    <button
                        type="button"
                        onClick={() => setSelectedCategory(null)}
                        className="min-h-[44px] px-5 py-2.5 bg-[#204a2c] text-white text-xs font-medium rounded-full hover:bg-[#15351e] transition-colors cursor-pointer"
                    >
                        {t('catalog.showAllCollection')}
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
                    {sortedProducts.map((product, index) => {
                        const isAdded = addedIds.includes(product.id_produk);
                        const isOutOfStock = product.stok <= 0;
                        const isWishlisted = wishlistIds.includes(product.id_produk);
                        const badge = getProductBadge(product, t);
                        const reviewCount = getProductReviews(product);
                        const isSale = badge.key === 'sale';
                        const originalPrice = isSale
                            ? Math.round((product.harga * 1.25) / 5000) * 5000
                            : null;
                        const displayName = getLocalizedProductName(product.nama_produk, lang);
                        const entranceDelay = Math.min((index % 6) * 0.05, 0.25);

                        return (
                            <motion.div
                                key={`${selectedCategory ?? 'all'}-${sortBy}-${product.id_produk}`}
                                data-product-card
                                onClick={() => onOpenProductDetail(product)}
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: 0.08 }}
                                whileHover={
                                    prefersReducedMotion
                                        ? undefined
                                        : {
                                              y: -6,
                                              transition: { type: 'spring', stiffness: 380, damping: 26 },
                                          }
                                }
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : {
                                              duration: 0.42,
                                              delay: entranceDelay,
                                              ease: [0.22, 1, 0.36, 1],
                                          }
                                }
                                className="group bg-white rounded-2xl border border-stone-200/80 hover:border-stone-400 hover:shadow-lg transition-colors transition-shadow duration-300 flex flex-col p-3 sm:p-3.5 cursor-pointer relative justify-between"
                            >
                                <div>
                                    {/* Product Image Container */}
                                    <div className="relative aspect-[4/5] w-full bg-white rounded-xl overflow-hidden flex items-center justify-center p-2 mb-2.5">
                                        <img
                                            src={getProductPhoto(product.nama_produk)}
                                            alt={displayName}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                            loading="lazy"
                                        />

                                        {/* Status Badge */}
                                        <div className="absolute top-2.5 left-2.5 z-10">
                                            {isOutOfStock ? (
                                                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-stone-800 text-white shadow-2xs">
                                                    {t('catalog.soldOut')}
                                                </span>
                                            ) : (
                                                <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold text-white shadow-2xs ${badge.bg}`}>
                                                    {badge.label}
                                                </span>
                                            )}
                                        </div>

                                        {/* Wishlist Heart Button */}
                                        <motion.button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (onToggleWishlist) onToggleWishlist(product);
                                            }}
                                            whileHover={{ scale: 1.12 }}
                                            whileTap={{ scale: 0.9 }}
                                            aria-label={isWishlisted ? t('catalog.removeWishlist') : t('catalog.addWishlist')}
                                            className="absolute top-1.5 right-1.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white flex items-center justify-center text-stone-700 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] z-10"
                                            title={isWishlisted ? t('catalog.removeWishlist') : t('catalog.addWishlist')}
                                        >
                                            <Heart className={`w-3.5 h-3.5 transition-colors ${
                                                isWishlisted
                                                    ? 'fill-rose-500 text-rose-500'
                                                    : 'text-stone-700'
                                            }`} aria-hidden="true" />
                                        </motion.button>
                                    </div>

                                    {/* Product Title */}
                                    <h3
                                        className="font-semibold text-xs sm:text-[13px] text-stone-900 group-hover:text-[#204a2c] transition-colors truncate mb-1 leading-snug"
                                        title={displayName}
                                    >
                                        {displayName}
                                    </h3>

                                    {/* Price Line */}
                                    <div className="flex items-baseline gap-1.5 flex-wrap mb-1">
                                        <span className="text-xs sm:text-sm font-bold text-stone-950 tracking-tight">
                                            {formatRupiah(product.harga)}
                                        </span>
                                        {originalPrice && (
                                            <span className="text-[10px] sm:text-xs text-stone-500 line-through font-normal">
                                                {formatRupiah(originalPrice)}
                                            </span>
                                        )}
                                    </div>

                                    {/* 5-Star Rating & Review Count */}
                                    <div className="flex items-center gap-1 mb-2">
                                        <div className="flex text-amber-400" aria-hidden="true">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <span className="text-[11px] text-stone-600 font-normal">
                                            ({reviewCount})
                                        </span>
                                    </div>

                                    {/* Variant Swatches & Sizes Preview */}
                                    {(Array.isArray(product.warna) || Array.isArray(product.ukuran)) && (
                                        <div className="flex items-center justify-between gap-1 mb-2 pt-1.5 border-t border-stone-100/90">
                                            {Array.isArray(product.warna) && product.warna.length > 0 && (
                                                <div className="flex items-center gap-1">
                                                    {product.warna.slice(0, 4).map((c, i) => (
                                                        <span
                                                            key={i}
                                                            className="w-2.5 h-2.5 rounded-full border border-stone-300"
                                                            style={{ backgroundColor: c.hex }}
                                                            title={getLocalizedColorName(c.nama, lang)}
                                                        />
                                                    ))}
                                                    {product.warna.length > 4 && (
                                                        <span className="text-[9px] text-stone-500 font-medium">+{product.warna.length - 4}</span>
                                                    )}
                                                </div>
                                            )}
                                            {Array.isArray(product.ukuran) && product.ukuran.length > 0 && (
                                                <span className="text-[10px] text-stone-500 font-medium ml-auto tracking-wide">
                                                    {product.ukuran.join(' ')}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Full-Width Forest Green Add to Cart Button */}
                                <div>
                                    <motion.button
                                        type="button"
                                        onClick={(e) => handleAdd(product, e)}
                                        disabled={isOutOfStock}
                                        whileTap={isOutOfStock ? undefined : { scale: 0.97 }}
                                        className={`w-full min-h-[40px] py-2 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                            isOutOfStock
                                                ? 'bg-stone-100 text-stone-500 cursor-not-allowed'
                                                : isAdded
                                                ? 'bg-[#15351e] text-emerald-200'
                                                : 'bg-[#204a2c] hover:bg-[#15351e] text-white'
                                        }`}
                                        title={t('catalog.chooseOptions')}
                                    >
                                        {isAdded ? (
                                            <>
                                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>{t('catalog.added')}</span>
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>{t('catalog.chooseOptions')}</span>
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
