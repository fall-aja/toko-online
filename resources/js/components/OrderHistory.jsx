import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
    Package,
    Calendar,
    CreditCard,
    ChevronDown,
    ChevronUp,
    Database,
    ShoppingBag,
    Filter,
    CheckCircle2,
    Truck,
    CheckCheck,
    Loader2,
    Clock
} from 'lucide-react';
import { formatRupiah, formatDate, getProductPhoto, getStatusConfig, getPaymentMethods } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedOrderItemName } from '../i18n/catalogTranslations';
import { useSmoothScroll } from '../motion/SmoothScrollContext';
import ScrollRevealWords from './ScrollRevealWords';

export default function OrderHistory({ transactions, onStartShopping, currentUser, onUpdateOrderStatus }) {
    const { lang, t } = useLanguage();
    const { prefersReducedMotion } = useSmoothScroll();
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [expandedId, setExpandedId] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);

    const statusConfig = getStatusConfig(lang);
    const paymentMethods = getPaymentMethods(lang);

    const filteredTransactions = transactions.filter(trx => {
        if (selectedStatus === 'all') return true;
        return trx.status === selectedStatus;
    });

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleStatusChange = async (orderId, newStatus, e) => {
        if (e) e.stopPropagation();
        if (!onUpdateOrderStatus) return;
        setUpdatingId(orderId);
        await onUpdateOrderStatus(orderId, newStatus);
        setUpdatingId(null);
    };

    const statusTabs = [
        { key: 'all', label: t('orders.tabAll') },
        { key: 'pending', label: statusConfig.pending.label },
        { key: 'paid', label: statusConfig.paid.label },
        { key: 'shipped', label: statusConfig.shipped.label },
        { key: 'completed', label: statusConfig.completed.label },
        { key: 'cancelled', label: statusConfig.cancelled.label },
    ];

    return (
        <div className="space-y-5 sm:space-y-6">
            {/* Header Banner */}
            <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 md:p-8 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="min-w-0">
                        <div className="inline-flex items-start gap-1.5 px-3 py-1 rounded-2xl text-[11px] sm:text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2 text-left">
                            <Database className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{t('orders.dbBadge')}</span>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
                            <ScrollRevealWords
                                text={t('orders.title')}
                                triggerStart="top 94%"
                            />
                        </h1>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                            {t('orders.accountLine')} <strong className="text-stone-900">{currentUser?.nama_lengkap}</strong> (@{currentUser?.username}) &bull; {t('orders.totalRecorded', { count: transactions.length })}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onStartShopping}
                        className="w-full md:w-auto px-4 py-2.5 min-h-[44px] bg-[#204a2c] hover:bg-[#15351e] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span>{t('orders.shopCatalogBtn')}</span>
                    </button>
                </div>

                {/* Status Filter Tabs */}
                <div className="mt-5 pt-5 border-t border-stone-100">
                    <span className="text-xs font-bold text-stone-500 mb-2 flex items-center gap-1">
                        <Filter className="w-3 h-3" aria-hidden="true" />
                        {t('orders.filterStatus')}
                    </span>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                        {statusTabs.map((tab) => {
                            const count = tab.key === 'all'
                                ? transactions.length
                                : transactions.filter(trx => trx.status === tab.key).length;
                            const isSelected = selectedStatus === tab.key;

                            return (
                                <button
                                    type="button"
                                    key={tab.key}
                                    onClick={() => setSelectedStatus(tab.key)}
                                    className={`shrink-0 whitespace-nowrap min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                        isSelected
                                            ? 'bg-stone-900 text-white shadow-xs'
                                            : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                    }`}
                                >
                                    {tab.label} ({count})
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Transactions List */}
            {filteredTransactions.length === 0 ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-8 sm:p-12 text-center">
                    <Package className="w-12 h-12 text-stone-300 mx-auto mb-3" aria-hidden="true" />
                    <h3 className="text-base font-bold text-stone-800 mb-1">
                        {t('orders.emptyTitle')}
                    </h3>
                    <p className="text-xs text-stone-600 max-w-sm mx-auto mb-4">
                        {t('orders.emptyDesc')}
                    </p>
                    <button
                        type="button"
                        onClick={onStartShopping}
                        className="px-4 py-2 min-h-[44px] bg-[#204a2c] text-white text-xs font-semibold rounded-lg hover:bg-[#15351e] transition-colors cursor-pointer"
                    >
                        {t('orders.startShoppingBtn')}
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredTransactions.map((trx, index) => {
                        const isExpanded = expandedId === trx.id_transaksi;
                        const status = statusConfig[trx.status] || statusConfig.pending;
                        const payment = paymentMethods[trx.metode_pembayaran] || { name: trx.metode_pembayaran };
                        const items = trx.detail_transaksi || [];
                        const itemCount = items.length;
                        const firstItem = items[0];
                        const firstItemName = firstItem ? getLocalizedOrderItemName(firstItem.nama_produk, lang) : '';
                        const orderId = trx.order_id || trx.id_transaksi;
                        const isUpdating = updatingId === orderId;

                        return (
                            <motion.div
                                key={trx.id_transaksi}
                                data-order-card
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.08 }}
                                whileHover={
                                    prefersReducedMotion
                                        ? undefined
                                        : {
                                              y: -3,
                                              transition: { type: 'spring', stiffness: 380, damping: 28 },
                                          }
                                }
                                transition={
                                    prefersReducedMotion
                                        ? { duration: 0 }
                                        : {
                                              duration: 0.38,
                                              delay: Math.min(index * 0.05, 0.25),
                                              ease: [0.22, 1, 0.36, 1],
                                          }
                                }
                                className="bg-white rounded-2xl border border-stone-200 hover:border-stone-300 hover:shadow-md shadow-2xs overflow-hidden transition-colors transition-shadow duration-200"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleExpand(trx.id_transaksi)}
                                    aria-expanded={isExpanded}
                                    className="w-full text-left p-4 sm:p-5 cursor-pointer select-none hover:bg-stone-50/50 transition-colors"
                                >
                                    <div className="flex items-start gap-3.5">
                                        <div className="relative shrink-0">
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-stone-100 border border-stone-200 overflow-hidden flex items-center justify-center">
                                                {firstItem ? (
                                                    <img
                                                        src={getProductPhoto(firstItem.nama_produk)}
                                                        alt={firstItemName}
                                                        className="w-full h-full object-cover"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <Package className="w-6 h-6 text-stone-500" aria-hidden="true" />
                                                )}
                                            </div>
                                            {itemCount > 1 && (
                                                <span className="absolute -bottom-1.5 -right-1.5 min-w-[22px] h-[22px] px-1.5 rounded-full bg-stone-900 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                                                    +{itemCount - 1}
                                                </span>
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            {firstItem && (
                                                <p className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug line-clamp-2">
                                                    {firstItemName}
                                                    {itemCount > 1 && (
                                                        <span className="text-xs sm:text-sm font-medium text-stone-600">
                                                            {t('orders.andMoreItems', { count: itemCount - 1 })}
                                                        </span>
                                                    )}
                                                </p>
                                            )}

                                            <div className="mt-1 flex items-center gap-x-2 gap-y-1 flex-wrap">
                                                <span className="font-mono text-[11px] text-stone-500">
                                                    #TRX-{String(trx.id_transaksi).padStart(5, '0')}
                                                </span>
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${status.bg} ${status.text} ${status.border}`}>
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="mt-1.5 space-y-1 text-xs text-stone-600">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
                                                    {formatDate(trx.tanggal, lang)}
                                                </span>
                                                <span className="flex items-start gap-1.5">
                                                    <CreditCard className="w-3.5 h-3.5 text-stone-500 shrink-0 mt-0.5" aria-hidden="true" />
                                                    <span className="min-w-0">{payment.name}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-3.5 pt-3.5 border-t border-stone-100 flex items-center justify-between gap-3">
                                        <div>
                                            <span className="text-[11px] text-stone-500 block">
                                                {t('orders.totalBill', { count: itemCount })}
                                            </span>
                                            <span className="text-base font-extrabold text-stone-900">
                                                {formatRupiah(trx.total)}
                                            </span>
                                        </div>
                                        <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-600 shrink-0">
                                            {isExpanded ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
                                        </div>
                                    </div>
                                </button>

                                {/* Flowchart Simulation Bar */}
                                <div className="px-4 sm:px-5 py-3 bg-stone-50/70 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-stone-600">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                                            {t('orders.flowchartLabel')}
                                        </span>
                                        {trx.status === 'pending' && (
                                            <span className="inline-flex items-start gap-1.5 text-amber-800 bg-amber-50 px-2 py-1 rounded border border-amber-200 text-[11px] font-medium leading-snug">
                                                <Clock className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
                                                <span>{t('orders.stagePending')}</span>
                                            </span>
                                        )}
                                        {trx.status === 'paid' && (
                                            <span className="inline-flex items-start gap-1.5 text-sky-800 bg-sky-50 px-2 py-1 rounded border border-sky-200 text-[11px] font-medium leading-snug">
                                                <CheckCircle2 className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
                                                <span>{t('orders.stagePaid')}</span>
                                            </span>
                                        )}
                                        {trx.status === 'shipped' && (
                                            <span className="inline-flex items-start gap-1.5 text-indigo-800 bg-indigo-50 px-2 py-1 rounded border border-indigo-200 text-[11px] font-medium leading-snug">
                                                <Truck className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
                                                <span>{t('orders.stageShipped')}</span>
                                            </span>
                                        )}
                                        {trx.status === 'completed' && (
                                            <span className="inline-flex items-start gap-1.5 text-emerald-800 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 text-[11px] font-medium leading-snug">
                                                <CheckCheck className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
                                                <span>{t('orders.stageCompleted')}</span>
                                            </span>
                                        )}
                                        {trx.status === 'cancelled' && (
                                            <span className="inline-flex items-center gap-1 text-rose-800 bg-rose-50 px-2 py-1 rounded border border-rose-200 text-[11px] font-medium">
                                                {t('orders.stageCancelled')}
                                            </span>
                                        )}
                                    </div>

                                    {onUpdateOrderStatus && trx.status !== 'completed' && trx.status !== 'cancelled' && (
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                            {trx.status === 'pending' && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => handleStatusChange(orderId, 'paid', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title={t('orders.confirmPayTitle')}
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                                                    <span>{t('orders.confirmPayBtn')}</span>
                                                </button>
                                            )}

                                            {(trx.status === 'paid' || trx.status === 'pending') && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => handleStatusChange(orderId, 'shipped', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title={t('orders.shipOrderTitle')}
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Truck className="w-3.5 h-3.5" aria-hidden="true" />}
                                                    <span>{t('orders.shipOrderBtn')}</span>
                                                </button>
                                            )}

                                            {trx.status === 'shipped' && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => handleStatusChange(orderId, 'completed', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-[#204a2c] hover:bg-[#15351e] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title={t('orders.receiveOrderTitle')}
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                                                    <span>{t('orders.receiveOrderBtn')}</span>
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {isExpanded && (
                                    <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-stone-100 bg-stone-50/60 animate-in fade-in duration-150">
                                        <span className="text-xs font-bold uppercase tracking-wider text-stone-600 block mb-2.5">
                                            {t('orders.orderItemsDetailTitle')}
                                        </span>

                                        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
                                            {items.map((item) => {
                                                const itemName = getLocalizedOrderItemName(item.nama_produk, lang);
                                                return (
                                                    <div key={item.id_detail || item.order_item_id} className="p-3 flex items-start gap-3 text-xs">
                                                        <img
                                                            src={getProductPhoto(item.nama_produk)}
                                                            alt={itemName}
                                                            className="w-14 h-14 rounded-lg object-cover border border-stone-200 bg-stone-100 shrink-0"
                                                            loading="lazy"
                                                        />
                                                        <div className="min-w-0 flex-1">
                                                            <div className="font-bold text-stone-900 text-[13px] leading-snug">
                                                                {itemName}
                                                            </div>
                                                            <div className="text-[11px] text-stone-600 mt-0.5">
                                                                {item.qty || item.jumlah} pcs &times; {formatRupiah(item.harga || item.harga_satuan)}
                                                            </div>
                                                            <div className="font-extrabold text-stone-900 text-sm mt-1">
                                                                {formatRupiah(item.subtotal)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-xs text-stone-600 px-1">
                                            <span>{t('orders.paymentMethodLabel')} <strong className="text-stone-800">{payment.name}</strong></span>
                                            <span>{t('orders.totalTransactionLabel')} <strong className="text-[#204a2c] font-extrabold text-sm">{formatRupiah(trx.total)}</strong></span>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
