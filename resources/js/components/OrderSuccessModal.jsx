import React, { useEffect } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { formatRupiah, formatDate, getProductPhoto, getStatusConfig, getPaymentMethods } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedOrderItemName } from '../i18n/catalogTranslations';

export default function OrderSuccessModal({ transaction, isOpen, onClose, onViewOrders }) {
    const { lang, t } = useLanguage();

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !transaction) return null;

    const statusMap = getStatusConfig(lang);
    const paymentMap = getPaymentMethods(lang);
    const statusInfo = statusMap[transaction.status] || statusMap.paid;
    const paymentInfo = paymentMap[transaction.metode_pembayaran] || { name: transaction.metode_pembayaran };

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('orderSuccess.title')}
                className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200 text-center"
            >
                {/* Top Success Icon */}
                <div className="pt-8 pb-4 px-6 bg-emerald-50/60 border-b border-emerald-100/60">
                    <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-emerald-500/20">
                        <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                    </div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 mb-2">
                        {t('orderSuccess.badge')}
                    </span>
                    <h3 className="text-xl font-extrabold text-stone-900">
                        {t('orderSuccess.title')}
                    </h3>
                    <p className="text-xs text-stone-600 mt-1">
                        {t('orderSuccess.subtitle')}
                    </p>
                </div>

                {/* Receipt Details */}
                <div className="p-6 text-left space-y-4 max-h-[60vh] overflow-y-auto">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 text-xs">
                        <div className="flex justify-between">
                            <span className="text-slate-500">{t('orderSuccess.trxId')}</span>
                            <span className="font-mono text-[11px] text-slate-700">
                                #TRX-{String(transaction.id_transaksi).padStart(5, '0')}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">{t('orderSuccess.trxTime')}</span>
                            <span className="font-semibold text-slate-800">
                                {formatDate(transaction.tanggal, lang)}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">{t('orderSuccess.paymentMethod')}</span>
                            <span className="font-semibold text-slate-800">
                                {paymentInfo.name}
                            </span>
                        </div>
                        <div className="flex justify-between items-center pt-1 border-t border-slate-200">
                            <span className="text-slate-500">{t('orderSuccess.paymentStatus')}</span>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}>
                                {statusInfo.label}
                            </span>
                        </div>
                    </div>

                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                            {t('orderSuccess.itemsTitle', { count: transaction.detail_transaksi?.length || 0 })}
                        </span>
                        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
                            {transaction.detail_transaksi?.map((item) => {
                                const displayName = getLocalizedOrderItemName(item.nama_produk, lang);
                                return (
                                    <div key={item.id_detail} className="p-3 flex items-center gap-3 text-xs">
                                        <img
                                            src={getProductPhoto(item.nama_produk)}
                                            alt={displayName}
                                            className="w-12 h-12 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0"
                                        />
                                        <div className="pr-2 min-w-0 flex-1">
                                            <div className="font-bold text-slate-800 line-clamp-2">
                                                {displayName}
                                            </div>
                                            <div className="text-[11px] text-slate-500">
                                                {item.qty} pcs &bull; {formatRupiah(item.harga)}
                                            </div>
                                        </div>
                                        <div className="font-extrabold text-slate-900 shrink-0">
                                            {formatRupiah(item.subtotal)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950">
                        <span className="text-xs font-bold">{t('orderSuccess.totalPayment')}</span>
                        <span className="text-lg font-black text-emerald-800">
                            {formatRupiah(transaction.total)}
                        </span>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 pt-2 border-t border-slate-100 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                        {t('orderSuccess.shopAgain')}
                    </button>
                    <button
                        type="button"
                        onClick={onViewOrders}
                        className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
                    >
                        <span>{t('orderSuccess.viewOrders')}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    );
}
