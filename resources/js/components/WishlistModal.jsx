import React, { useState, useMemo, useEffect } from 'react';
import {
    X,
    Heart,
    ShoppingCart,
    Trash2,
    ArrowRight,
    Search,
    ShoppingBag,
    CheckCircle2
} from 'lucide-react';
import { formatRupiah, getProductPhoto } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCategoryName, getLocalizedProductName } from '../i18n/catalogTranslations';

export default function WishlistModal({
    isOpen,
    onClose,
    wishlistItems = [],
    onRemoveFromWishlist,
    onAddToCart,
    onDirectBuy
}) {
    const { lang, t } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIds, setSelectedIds] = useState([]);
    const [filterAvailability, setFilterAvailability] = useState('all');
    const [actionFeedback, setActionFeedback] = useState(null);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    const filteredItems = useMemo(() => {
        return wishlistItems.filter(item => {
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                const localizedName = getLocalizedProductName(item.nama_produk, lang).toLowerCase();
                const rawCat = item.kategori?.nama_kategori || item.category?.nama_kategori || '';
                const localizedCat = getLocalizedCategoryName(rawCat, lang).toLowerCase();
                const matchName = item.nama_produk.toLowerCase().includes(q) || localizedName.includes(q);
                const matchCat = rawCat.toLowerCase().includes(q) || localizedCat.includes(q);
                if (!matchName && !matchCat) return false;
            }
            if (filterAvailability === 'in_stock' && item.stok <= 0) {
                return false;
            }
            return true;
        });
    }, [wishlistItems, searchQuery, filterAvailability, lang]);

    if (!isOpen) return null;

    const isAllSelected = filteredItems.length > 0 && selectedIds.length === filteredItems.length;

    const handleToggleSelectAll = () => {
        if (isAllSelected) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredItems.map(item => item.id_produk));
        }
    };

    const handleToggleSelect = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const showFeedback = (text) => {
        setActionFeedback(text);
        setTimeout(() => setActionFeedback(null), 2500);
    };

    const handleMoveSelectedToCart = () => {
        const toAdd = wishlistItems.filter(item => selectedIds.includes(item.id_produk));
        toAdd.forEach(item => {
            onAddToCart(item, 1);
            if (onRemoveFromWishlist) {
                onRemoveFromWishlist(item.id_produk);
            }
        });
        setSelectedIds([]);
        showFeedback(t('wishlist.movedFeedback', { count: toAdd.length }));
    };

    const handleRemoveSelected = () => {
        selectedIds.forEach(id => {
            if (onRemoveFromWishlist) {
                onRemoveFromWishlist(id);
            }
        });
        setSelectedIds([]);
        showFeedback(t('wishlist.removedFeedback'));
    };

    const totalSelectedPrice = wishlistItems
        .filter(item => selectedIds.includes(item.id_produk))
        .reduce((sum, item) => sum + item.harga, 0);

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('wishlist.title')}
                className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-stone-200/90 overflow-hidden my-6 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-stone-200/80 bg-stone-50/80 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200/80 shadow-sm">
                            <Heart className="w-5 h-5 fill-rose-600" aria-hidden="true" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-bold text-stone-900 tracking-tight">
                                    {t('wishlist.title')}
                                </h3>
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-200/80 text-stone-700">
                                    {t('wishlist.countBadge', { count: wishlistItems.length })}
                                </span>
                            </div>
                            <p className="text-xs text-stone-600 mt-0.5">
                                {t('wishlist.subtitle')}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('wishlist.closeAria')}
                        className="w-10 h-10 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                {/* Search & Filter Toolbar */}
                {wishlistItems.length > 0 && (
                    <div className="px-6 py-3 border-b border-stone-100 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                            <input
                                type="text"
                                placeholder={t('wishlist.searchPlaceholder')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full min-h-[38px] pl-9 pr-8 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-stone-900 text-stone-900"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    aria-label={t('wishlist.clearSearchAria')}
                                    className="w-7 h-7 absolute right-1.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800 flex items-center justify-center"
                                >
                                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
                            <button
                                type="button"
                                onClick={() => setFilterAvailability('all')}
                                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                                    filterAvailability === 'all'
                                        ? 'bg-stone-900 text-white'
                                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                }`}
                            >
                                {t('wishlist.filterAll')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setFilterAvailability('in_stock')}
                                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                                    filterAvailability === 'in_stock'
                                        ? 'bg-stone-900 text-white'
                                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                }`}
                            >
                                {t('wishlist.filterInStock')}
                            </button>
                        </div>
                    </div>
                )}

                {/* Batch Action Bar */}
                {filteredItems.length > 0 && (
                    <div className="px-6 py-2.5 bg-stone-50/50 border-b border-stone-100 flex items-center justify-between text-xs text-stone-700 shrink-0">
                        <label className="flex items-center gap-2 cursor-pointer select-none font-medium hover:text-stone-900">
                            <input
                                type="checkbox"
                                checked={isAllSelected}
                                onChange={handleToggleSelectAll}
                                className="w-4 h-4 rounded text-stone-900 border-stone-300 focus:ring-stone-900 cursor-pointer"
                            />
                            <span>{t('wishlist.selectAll', { count: filteredItems.length })}</span>
                        </label>

                        {selectedIds.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-stone-600 font-mono text-[11px]">
                                    {t('wishlist.selectedCount', { count: selectedIds.length })}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleRemoveSelected}
                                    className="min-h-[34px] px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-medium text-[11px] flex items-center gap-1 transition-colors"
                                >
                                    <Trash2 className="w-3 h-3" aria-hidden="true" />
                                    <span>{t('wishlist.deleteSelected')}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleMoveSelectedToCart}
                                    className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#204a2c] hover:bg-[#15351e] text-white font-medium text-[11px] flex items-center gap-1 transition-colors"
                                >
                                    <ShoppingCart className="w-3 h-3" aria-hidden="true" />
                                    <span>{t('wishlist.moveSelectedCart')}</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Action Feedback Toast */}
                {actionFeedback && (
                    <div role="status" className="mx-6 mt-3 p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>{actionFeedback}</span>
                    </div>
                )}

                {/* Wishlist Items List */}
                <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
                    {wishlistItems.length === 0 ? (
                        <div className="py-16 text-center text-stone-400">
                            <div className="w-16 h-16 rounded-3xl bg-stone-100 flex items-center justify-center mx-auto mb-3 text-stone-400">
                                <Heart className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
                            </div>
                            <h4 className="font-bold text-sm text-stone-800">
                                {t('wishlist.emptyTitle')}
                            </h4>
                            <p className="text-xs text-stone-600 mt-1 max-w-sm mx-auto leading-relaxed">
                                {t('wishlist.emptyDesc')}
                            </p>
                            <button
                                type="button"
                                onClick={onClose}
                                className="mt-5 min-h-[44px] px-5 py-2.5 bg-stone-900 text-white rounded-full text-xs font-semibold hover:bg-stone-800 transition-colors inline-flex items-center gap-2 shadow-sm"
                            >
                                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t('wishlist.startShoppingBtn')}</span>
                            </button>
                        </div>
                    ) : filteredItems.length === 0 ? (
                        <div className="py-12 text-center text-stone-400">
                            <Search className="w-10 h-10 mx-auto text-stone-300 mb-2" aria-hidden="true" />
                            <p className="font-semibold text-xs text-stone-700">
                                {t('wishlist.noMatchText')}
                            </p>
                            <button
                                type="button"
                                onClick={() => { setSearchQuery(''); setFilterAvailability('all'); }}
                                className="min-h-[36px] px-2 text-xs text-stone-900 font-semibold underline mt-2"
                            >
                                {t('wishlist.resetSearchBtn')}
                            </button>
                        </div>
                    ) : (
                        filteredItems.map((product) => {
                            const isSelected = selectedIds.includes(product.id_produk);
                            const inStock = product.stok > 0;
                            const displayName = getLocalizedProductName(product.nama_produk, lang);
                            const rawCat = product.kategori?.nama_kategori || product.category?.nama_kategori || '';
                            const catLabel = rawCat ? getLocalizedCategoryName(rawCat, lang) : '';

                            return (
                                <div
                                    key={product.id_produk}
                                    className={`flex items-start sm:items-center gap-3.5 p-3.5 rounded-2xl border transition-all ${
                                        isSelected
                                            ? 'bg-stone-50/90 border-stone-400 shadow-2xs'
                                            : 'bg-white border-stone-200/90 hover:border-stone-300'
                                    }`}
                                >
                                    <div className="pt-2 sm:pt-0 shrink-0">
                                        <input
                                            type="checkbox"
                                            checked={isSelected}
                                            onChange={() => handleToggleSelect(product.id_produk)}
                                            aria-label={displayName}
                                            className="w-4 h-4 rounded text-stone-900 border-stone-300 focus:ring-stone-900 cursor-pointer"
                                        />
                                    </div>

                                    <div className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white border border-stone-200">
                                        <img
                                            src={getProductPhoto(product.nama_produk)}
                                            alt={displayName}
                                            className="w-full h-full object-cover"
                                        />
                                        {!inStock && (
                                            <div className="absolute inset-0 bg-stone-900/70 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">
                                                {t('wishlist.soldOut')}
                                            </div>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                                            {catLabel && (
                                                <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-600">
                                                    {catLabel}
                                                </span>
                                            )}
                                            <span className="text-stone-300">&bull;</span>
                                            <span className="text-[10px] font-medium text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                                {t('wishlist.authenticBadge')}
                                            </span>
                                        </div>

                                        <h4 className="font-bold text-xs sm:text-sm text-stone-900 truncate">
                                            {displayName}
                                        </h4>

                                        <div className="flex items-baseline gap-2 mt-1">
                                            <span className="text-xs sm:text-sm font-extrabold text-stone-900">
                                                {formatRupiah(product.harga)}
                                            </span>
                                            {inStock ? (
                                                <span className="text-[10px] font-semibold text-emerald-700">
                                                    {t('wishlist.stockLeft', { count: product.stok })}
                                                </span>
                                            ) : (
                                                <span className="text-[10px] font-semibold text-rose-700">
                                                    {t('wishlist.stockEmpty')}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 shrink-0 self-center">
                                        <button
                                            type="button"
                                            disabled={!inStock}
                                            onClick={() => {
                                                onAddToCart(product, 1);
                                                showFeedback(t('wishlist.addedFeedback', { name: displayName }));
                                            }}
                                            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                                                inStock
                                                    ? 'bg-stone-100 hover:bg-stone-200 text-stone-900'
                                                    : 'bg-stone-100 text-stone-400 cursor-not-allowed'
                                            }`}
                                            title={t('wishlist.addToCartTitle')}
                                        >
                                            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                                            <span className="hidden sm:inline">{t('wishlist.addToCartShort')}</span>
                                        </button>

                                        {onDirectBuy && inStock && (
                                            <button
                                                type="button"
                                                onClick={() => onDirectBuy(product)}
                                                className="min-h-[36px] px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-1 transition-all shadow-2xs"
                                                title={t('wishlist.buyDirectTitle')}
                                            >
                                                <span>{t('wishlist.buyDirectBtn')}</span>
                                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                            </button>
                                        )}

                                        {onRemoveFromWishlist && (
                                            <button
                                                type="button"
                                                onClick={() => onRemoveFromWishlist(product.id_produk)}
                                                aria-label={t('wishlist.removeTitle')}
                                                className="w-9 h-9 rounded-xl text-stone-500 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                                                title={t('wishlist.removeTitle')}
                                            >
                                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer */}
                {selectedIds.length > 0 && (
                    <div className="px-6 py-3.5 border-t border-stone-200 bg-stone-50/90 flex items-center justify-between shrink-0">
                        <div>
                            <span className="text-[11px] text-stone-600 block">
                                {t('wishlist.totalSelected', { count: selectedIds.length })}
                            </span>
                            <span className="text-sm sm:text-base font-extrabold text-stone-900">
                                {formatRupiah(totalSelectedPrice)}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleMoveSelectedToCart}
                                className="min-h-[40px] px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                            >
                                <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t('wishlist.moveAllToCart')}</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
