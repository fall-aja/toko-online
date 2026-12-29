import React, { useState, useEffect } from 'react';
import {
    X,
    CreditCard,
    Truck,
    Wallet,
    Banknote,
    AlertCircle,
    ShieldCheck,
    Phone,
    MapPin,
    Loader2
} from 'lucide-react';
import { formatRupiah } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProductName, getLocalizedColorName } from '../i18n/catalogTranslations';

export default function CheckoutModal({
    isOpen,
    onClose,
    cartItems,
    currentUser,
    onConfirmCheckout,
    isSubmitting
}) {
    const { lang, t } = useLanguage();
    const [paymentMethod, setPaymentMethod] = useState('transfer');
    const [simulateMode, setSimulateMode] = useState('success');
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && !isSubmitting) onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, isSubmitting, onClose]);

    if (!isOpen) return null;

    const subtotal = cartItems.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    const totalWeight = cartItems.reduce((sum, item) => sum + ((item.berat || 0) * item.qty), 0);
    const shippingFee = 0;
    const grandTotal = subtotal + shippingFee;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage(null);

        const payload = {
            user_id: currentUser?.user_id || currentUser?.id_user || 1,
            items: cartItems.map(item => ({
                product_id: item.product_id || item.id_produk,
                produk_id: item.product_id || item.id_produk,
                qty: item.qty || item.jumlah || 1,
                jumlah: item.qty || item.jumlah || 1,
                size: item.selectedSize || item.ukuran || null,
                color: item.selectedColor || item.warna || null,
            })),
            metode_pembayaran: paymentMethod,
            simulate_payment: simulateMode,
        };

        const result = await onConfirmCheckout(payload);
        if (result && !result.success) {
            setErrorMessage(result.message || t('checkout.paymentFailedFallback'));
        }
    };

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('checkout.title')}
                className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-stone-900 text-stone-50 flex items-center justify-center shadow-sm">
                            <CreditCard className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-stone-900">
                                {t('checkout.title')}
                            </h3>
                            <p className="text-xs text-stone-600">
                                {t('checkout.subtitle')}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        aria-label={t('checkout.closeAria')}
                        className="w-10 h-10 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 max-h-[75vh] overflow-y-auto space-y-5">
                    {errorMessage && (
                        <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                                <span className="font-bold block text-sm mb-0.5">{t('checkout.paymentFailedTitle')}</span>
                                <p>{errorMessage}</p>
                                <span className="text-[11px] text-rose-700 block mt-1">
                                    {t('checkout.paymentFailedHint')}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Shipping Address */}
                    <div className="bg-stone-50 border border-stone-200 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-stone-700" aria-hidden="true" />
                                {t('checkout.shippingAddressLabel')}
                            </span>
                            <span className="text-[11px] text-slate-500">
                                {t('checkout.userIdLabel', { id: currentUser?.id_user || 1 })}
                            </span>
                        </div>
                        <div className="text-xs text-slate-800 space-y-1">
                            <div className="font-bold text-sm">
                                {currentUser?.nama_lengkap || t('checkout.userFallback')}
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Phone className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                                {currentUser?.no_hp || '0812-xxxx-xxxx'} &bull; @{currentUser?.username || 'user'}
                            </div>
                            <div className="text-slate-600 pt-1">
                                {currentUser?.alamat || t('checkout.addressEmpty')}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary Items */}
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                            {t('checkout.orderSummaryTitle', { count: cartItems.length })}
                        </span>
                        <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 divide-y divide-slate-100 max-h-44 overflow-y-auto">
                            {cartItems.map((item) => {
                                const displayName = getLocalizedProductName(item.nama_produk, lang);
                                const colorLabel = item.selectedColor
                                    ? getLocalizedColorName(item.selectedColor, lang)
                                    : null;
                                return (
                                    <div key={item.cartKey || item.id_produk} className="py-2 first:pt-0 last:pb-0 flex items-center justify-between text-xs">
                                        <div className="min-w-0 pr-2">
                                            <div className="font-semibold text-slate-800 truncate">
                                                {displayName}
                                            </div>
                                            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 flex-wrap mt-0.5">
                                                <span>{item.qty} x {formatRupiah(item.harga)}</span>
                                                {item.selectedSize && (
                                                    <span className="font-bold text-stone-700 bg-stone-200/80 px-1.5 py-0.5 rounded text-[10px]">
                                                        {t('checkout.sizePrefix', { size: item.selectedSize })}
                                                    </span>
                                                )}
                                                {colorLabel && (
                                                    <span className="text-stone-700 bg-stone-100 px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1 border border-stone-200">
                                                        {item.selectedColorHex && (
                                                            <span
                                                                className="w-1.5 h-1.5 rounded-full inline-block"
                                                                style={{ backgroundColor: item.selectedColorHex }}
                                                            />
                                                        )}
                                                        {t('checkout.colorPrefix', { color: colorLabel })}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="font-bold text-slate-900 shrink-0">
                                            {formatRupiah(item.harga * item.qty)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Payment Method Selector */}
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                            {t('checkout.paymentMethodTitle')}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <label className={`cursor-pointer p-3 rounded-xl border transition-all flex flex-col justify-between ${
                                paymentMethod === 'transfer'
                                    ? 'bg-emerald-50/80 border-emerald-600 ring-2 ring-emerald-500/15'
                                    : 'bg-white border-slate-300 hover:bg-slate-50'
                            }`}>
                                <div className="flex items-center justify-between mb-2">
                                    <Banknote className={`w-5 h-5 ${paymentMethod === 'transfer' ? 'text-emerald-700' : 'text-slate-500'}`} aria-hidden="true" />
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="transfer"
                                        checked={paymentMethod === 'transfer'}
                                        onChange={() => setPaymentMethod('transfer')}
                                        className="text-emerald-700 focus:ring-emerald-600"
                                    />
                                </div>
                                <div>
                                    <span className="font-bold text-xs text-slate-800 block">{t('checkout.bankTitle')}</span>
                                    <span className="text-[10px] text-slate-600 block">{t('checkout.bankSub')}</span>
                                </div>
                            </label>

                            <label className={`cursor-pointer p-3 rounded-xl border transition-all flex flex-col justify-between ${
                                paymentMethod === 'ewallet'
                                    ? 'bg-emerald-50/80 border-emerald-600 ring-2 ring-emerald-500/15'
                                    : 'bg-white border-slate-300 hover:bg-slate-50'
                            }`}>
                                <div className="flex items-center justify-between mb-2">
                                    <Wallet className={`w-5 h-5 ${paymentMethod === 'ewallet' ? 'text-emerald-700' : 'text-slate-500'}`} aria-hidden="true" />
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="ewallet"
                                        checked={paymentMethod === 'ewallet'}
                                        onChange={() => setPaymentMethod('ewallet')}
                                        className="text-emerald-700 focus:ring-emerald-600"
                                    />
                                </div>
                                <div>
                                    <span className="font-bold text-xs text-slate-800 block">{t('checkout.ewalletTitle')}</span>
                                    <span className="text-[10px] text-slate-600 block">{t('checkout.ewalletSub')}</span>
                                </div>
                            </label>

                            <label className={`cursor-pointer p-3 rounded-xl border transition-all flex flex-col justify-between ${
                                paymentMethod === 'cod'
                                    ? 'bg-emerald-50/80 border-emerald-600 ring-2 ring-emerald-500/15'
                                    : 'bg-white border-slate-300 hover:bg-slate-50'
                            }`}>
                                <div className="flex items-center justify-between mb-2">
                                    <Truck className={`w-5 h-5 ${paymentMethod === 'cod' ? 'text-emerald-700' : 'text-slate-500'}`} aria-hidden="true" />
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={() => setPaymentMethod('cod')}
                                        className="text-emerald-700 focus:ring-emerald-600"
                                    />
                                </div>
                                <div>
                                    <span className="font-bold text-xs text-slate-800 block">{t('checkout.codTitle')}</span>
                                    <span className="text-[10px] text-slate-600 block">{t('checkout.codSub')}</span>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Payment Simulation Switch */}
                    <div className="bg-stone-50 rounded-xl p-3 border border-stone-200">
                        <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[11px] font-bold text-stone-700">
                                {t('checkout.simTitle')}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-stone-700 border border-stone-300">
                                {t('checkout.simBadge')}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <label className={`cursor-pointer p-2 rounded-lg border text-center transition-all ${
                                simulateMode === 'success'
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                    : 'bg-white border-slate-300 text-slate-700'
                            }`}>
                                <input
                                    type="radio"
                                    name="simulateMode"
                                    value="success"
                                    checked={simulateMode === 'success'}
                                    onChange={() => setSimulateMode('success')}
                                    className="sr-only"
                                />
                                &bull; {t('checkout.simSuccess')}
                            </label>
                            <label className={`cursor-pointer p-2 rounded-lg border text-center transition-all ${
                                simulateMode === 'failed'
                                    ? 'bg-rose-50 border-rose-500 text-rose-900 font-bold'
                                    : 'bg-white border-slate-300 text-slate-700'
                            }`}>
                                <input
                                    type="radio"
                                    name="simulateMode"
                                    value="failed"
                                    checked={simulateMode === 'failed'}
                                    onChange={() => setSimulateMode('failed')}
                                    className="sr-only"
                                />
                                &bull; {t('checkout.simFailed')}
                            </label>
                        </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                        <div className="flex justify-between text-slate-600">
                            <span>{t('checkout.subtotal')}</span>
                            <span>{formatRupiah(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>{t('checkout.shippingCost', { weight: totalWeight })}</span>
                            <span className="text-emerald-700 font-semibold">{t('checkout.freePromo')}</span>
                        </div>
                        <div className="flex justify-between text-slate-900 font-extrabold text-sm pt-2 border-t border-slate-100">
                            <span>{t('checkout.grandTotal')}</span>
                            <span className="text-[#204a2c] text-base">{formatRupiah(grandTotal)}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                            {t('checkout.backBtn')}
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#204a2c] hover:bg-[#15351e] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                    <span>{t('checkout.processingBtn')}</span>
                                </>
                            ) : (
                                <>
                                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                                    <span>{t('checkout.confirmBtn')}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
