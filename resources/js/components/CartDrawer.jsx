import React, { useEffect } from 'react';
import {
    X,
    Trash2,
    Plus,
    Minus,
    ShoppingCart,
    ArrowRight,
    Scale,
    Package
} from 'lucide-react';
import { formatRupiah, getProductPhoto } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProductName, getLocalizedColorName } from '../i18n/catalogTranslations';

export default function CartDrawer({
    isOpen,
    onClose,
    cartItems,
    onUpdateQty,
    onRemoveItem,
    onClearCart,
    onProceedCheckout
}) {
    const { lang, t } = useLanguage();

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const totalWeight = cartItems.reduce((sum, item) => sum + ((item.berat || 0) * item.qty), 0);
    const subtotal = cartItems.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={t('cart.title')}
                    className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200"
                >
                    {/* Header */}
                    <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/80">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-2xl bg-stone-900 text-stone-50 flex items-center justify-center shadow-sm">
                                <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-stone-900">
                                    {t('cart.title')}
                                </h3>
                                <p className="text-xs text-stone-600">
                                    {t('cart.selectedCount', { count: totalItems })}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t('cart.closeAria')}
                            className="w-10 h-10 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Trust Banner */}
                    <div className="bg-emerald-50/80 px-4 py-2 border-b border-emerald-100 flex items-center gap-2 text-[11px] text-emerald-900">
                        <Package className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>
                            <strong>{t('cart.trustPrefix')}</strong> {t('cart.trustDesc')}
                        </span>
                    </div>

                    {/* Cart Items List */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
                        {cartItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                                <Package className="w-16 h-16 stroke-1 text-slate-300 mb-3" aria-hidden="true" />
                                <h4 className="font-bold text-slate-800 text-sm mb-1">
                                    {t('cart.emptyTitle')}
                                </h4>
                                <p className="text-xs text-slate-600 max-w-xs mb-4">
                                    {t('cart.emptyDesc')}
                                </p>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="min-h-[44px] px-4 py-2 bg-[#204a2c] hover:bg-[#15351e] text-white text-xs font-semibold rounded-xl transition-colors shadow-xs"
                                >
                                    {t('cart.browseBtn')}
                                </button>
                            </div>
                        ) : (
                            cartItems.map((item) => {
                                const itemSubtotal = item.harga * item.qty;
                                const itemKey = item.cartKey || item.id_produk;
                                const itemPhoto = item.selectedPhoto || getProductPhoto(item.nama_produk);
                                const displayName = getLocalizedProductName(item.nama_produk, lang);
                                const colorLabel = item.selectedColor
                                    ? getLocalizedColorName(item.selectedColor, lang)
                                    : null;

                                return (
                                    <div key={itemKey} className="pt-3 first:pt-0 flex gap-3">
                                        <div className="w-16 h-16 rounded-xl bg-white overflow-hidden shrink-0 border border-slate-200">
                                            <img
                                                src={itemPhoto}
                                                alt={displayName}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-start justify-between gap-2">
                                                    <h4 className="font-bold text-xs text-slate-800 line-clamp-1">
                                                        {displayName}
                                                    </h4>
                                                    <button
                                                        type="button"
                                                        onClick={() => onRemoveItem(itemKey)}
                                                        aria-label={t('cart.removeItemTitle')}
                                                        className="text-slate-500 hover:text-rose-600 p-1 rounded transition-colors"
                                                        title={t('cart.removeItemTitle')}
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                                    </button>
                                                </div>

                                                {(item.selectedSize || colorLabel) && (
                                                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                                        {item.selectedSize && (
                                                            <span className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-bold border border-stone-200">
                                                                {t('cart.sizePrefix', { size: item.selectedSize })}
                                                            </span>
                                                        )}
                                                        {colorLabel && (
                                                            <span className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-medium border border-stone-200 flex items-center gap-1">
                                                                {item.selectedColorHex && (
                                                                    <span
                                                                        className="w-2 h-2 rounded-full border border-stone-300"
                                                                        style={{ backgroundColor: item.selectedColorHex }}
                                                                    />
                                                                )}
                                                                {t('cart.colorPrefix', { color: colorLabel })}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                                <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-1">
                                                    <span>{formatRupiah(item.harga)}</span>
                                                    {item.berat && (
                                                        <span>&bull; {item.berat * item.qty} gr</span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between mt-2 pt-1">
                                                <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                                                    <button
                                                        type="button"
                                                        onClick={() => onUpdateQty(itemKey, item.qty - 1)}
                                                        aria-label={t('cart.decreaseQtyTitle')}
                                                        className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                                                        title={t('cart.decreaseQtyTitle')}
                                                    >
                                                        <Minus className="w-3 h-3" aria-hidden="true" />
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-bold text-slate-800">
                                                        {item.qty}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => onUpdateQty(itemKey, item.qty + 1)}
                                                        disabled={item.qty >= item.stok}
                                                        aria-label={t('cart.increaseQtyTitle')}
                                                        className={`w-7 h-7 flex items-center justify-center cursor-pointer ${
                                                            item.qty >= item.stok
                                                                ? 'text-slate-300 cursor-not-allowed'
                                                                : 'text-slate-700 hover:bg-slate-100'
                                                        }`}
                                                        title={t('cart.increaseQtyTitle')}
                                                    >
                                                        <Plus className="w-3 h-3" aria-hidden="true" />
                                                    </button>
                                                </div>

                                                <div className="text-xs font-extrabold text-slate-900">
                                                    {formatRupiah(itemSubtotal)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Footer Summary & Checkout Button */}
                    {cartItems.length > 0 && (
                        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/80 space-y-3">
                            <div className="space-y-1.5 text-xs">
                                <div className="flex justify-between text-slate-600">
                                    <span>{t('cart.totalItemsLabel', { count: totalItems })}</span>
                                    <span>{t('cart.itemsUnit', { count: totalItems })}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span className="flex items-center gap-1">
                                        <Scale className="w-3 h-3 text-slate-500" aria-hidden="true" />
                                        {t('cart.estimatedWeight')}
                                    </span>
                                    <span>{(totalWeight / 1000).toFixed(2)} kg ({totalWeight} gr)</span>
                                </div>
                                <div className="flex justify-between text-slate-900 font-extrabold text-sm pt-2 border-t border-slate-200">
                                    <span>{t('cart.subtotalLabel')}</span>
                                    <span className="text-[#204a2c] text-base">{formatRupiah(subtotal)}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={onClearCart}
                                    className="min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                                    title={t('cart.clearTitle')}
                                >
                                    {t('cart.clearBtn')}
                                </button>
                                <button
                                    type="button"
                                    onClick={onProceedCheckout}
                                    className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-[#204a2c] hover:bg-[#15351e] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
                                >
                                    <span>{t('cart.proceedBtn')}</span>
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
