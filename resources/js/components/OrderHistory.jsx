import React, { useState } from 'react';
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
    Clock,
    Sparkles
} from 'lucide-react';
import { formatRupiah, formatDate, getProductPhoto, STATUS_CONFIG, PAYMENT_METHODS } from '../utils';

export default function OrderHistory({ transactions, onStartShopping, currentUser, onUpdateOrderStatus }) {
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [expandedId, setExpandedId] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);

    const filteredTransactions = transactions.filter(t => {
        if (selectedStatus === 'all') return true;
        return t.status === selectedStatus;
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

    return (
        <div className="space-y-5 sm:space-y-6">

            {/* Header Banner */}
            <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 md:p-8 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="min-w-0">
                        <div className="inline-flex items-start gap-1.5 px-3 py-1 rounded-2xl text-[11px] sm:text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2 text-left">
                            <Database className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                            <span>Relasi Basis Data: Tabel orders, order_items &amp; payments</span>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
                            Riwayat Pesanan &amp; Transaksi Saya
                        </h1>
                        <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                            Akun: <strong className="text-stone-800">{currentUser?.nama_lengkap}</strong> (@{currentUser?.username}) &bull; Total {transactions.length} pesanan tercatat.
                        </p>
                    </div>

                    <button
                        onClick={onStartShopping}
                        className="w-full md:w-auto px-4 py-2.5 min-h-[44px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Katalog Belanja</span>
                    </button>
                </div>

                {/* Status Filter Tabs */}
                <div className="mt-5 pt-5 border-t border-stone-100">
                    <span className="text-xs font-bold text-stone-400 mb-2 flex items-center gap-1">
                        <Filter className="w-3 h-3" />
                        Filter Status
                    </span>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                        {[
                            { key: 'all', label: 'Semua' },
                            { key: 'pending', label: 'Menunggu Pembayaran' },
                            { key: 'paid', label: 'Sudah Dibayar' },
                            { key: 'shipped', label: 'Sedang Dikirim' },
                            { key: 'completed', label: 'Selesai' },
                            { key: 'cancelled', label: 'Dibatalkan' },
                        ].map((tab) => {
                            const count = tab.key === 'all'
                                ? transactions.length
                                : transactions.filter(t => t.status === tab.key).length;
                            const isSelected = selectedStatus === tab.key;

                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setSelectedStatus(tab.key)}
                                    className={`shrink-0 whitespace-nowrap min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                        isSelected
                                            ? 'bg-stone-900 text-white shadow-xs'
                                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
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
                    <Package className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-stone-800 mb-1">
                        Belum Ada Transaksi
                    </h3>
                    <p className="text-xs text-stone-500 max-w-sm mx-auto mb-4">
                        Anda belum memiliki pesanan dengan filter status ini. Silakan pilih produk dari katalog untuk memulai transaksi baru.
                    </p>
                    <button
                        onClick={onStartShopping}
                        className="px-4 py-2 min-h-[44px] bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                        Mulai Belanja Sekarang
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredTransactions.map((trx) => {
                        const isExpanded = expandedId === trx.id_transaksi;
                        const status = STATUS_CONFIG[trx.status] || STATUS_CONFIG.pending;
                        const payment = PAYMENT_METHODS[trx.metode_pembayaran] || { name: trx.metode_pembayaran };
                        const items = trx.detail_transaksi || [];
                        const itemCount = items.length;
                        const firstItem = items[0];
                        const orderId = trx.order_id || trx.id_transaksi;
                        const isUpdating = updatingId === orderId;

                        return (
                            <div
                                key={trx.id_transaksi}
                                className="bg-white rounded-2xl border border-stone-200 hover:border-stone-300 shadow-2xs overflow-hidden transition-all"
                            >
                                {/* Transaction Card Header */}
                                <div
                                    onClick={() => toggleExpand(trx.id_transaksi)}
                                    className="p-4 sm:p-5 cursor-pointer select-none hover:bg-stone-50/50 transition-colors"
                                >
                                    <div className="flex items-start gap-3.5">
                                        {/* Foto produk pertama */}
                                        <div className="relative shrink-0">
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-stone-100 border border-stone-200 overflow-hidden flex items-center justify-center">
                                                {firstItem ? (
                                                    <img
                                                        src={getProductPhoto(firstItem.nama_produk)}
                                                        alt={firstItem.nama_produk}
                                                        className="w-full h-full object-cover"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <Package className="w-6 h-6 text-stone-500" />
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
                                                    {firstItem.nama_produk}
                                                    {itemCount > 1 && (
                                                        <span className="text-xs sm:text-sm font-medium text-stone-500"> dan {itemCount - 1} produk lainnya</span>
                                                    )}
                                                </p>
                                            )}

                                            <div className="mt-1 flex items-center gap-x-2 gap-y-1 flex-wrap">
                                                <span className="font-mono text-[11px] text-stone-400">
                                                    #TRX-{String(trx.id_transaksi).padStart(5, '0')}
                                                </span>
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${status.bg} ${status.text} ${status.border}`}>
                                                    {status.label}
                                                </span>
                                            </div>

                                            <div className="mt-1.5 space-y-1 text-xs text-stone-500">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                                                    {formatDate(trx.tanggal)}
                                                </span>
                                                <span className="flex items-start gap-1.5">
                                                    <CreditCard className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                                                    <span className="min-w-0">{payment.name}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-3.5 pt-3.5 border-t border-stone-100 flex items-center justify-between gap-3">
                                        <div>
                                            <span className="text-[11px] text-stone-400 block">Total Tagihan ({itemCount} item)</span>
                                            <span className="text-base font-extrabold text-stone-900">
                                                {formatRupiah(trx.total)}
                                            </span>
                                        </div>
                                        <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-500 shrink-0">
                                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                        </div>
                                    </div>
                                </div>

                                {/* Flowchart Tahap 5: Interactive Simulation Bar */}
                                <div className="px-4 sm:px-5 py-3 bg-stone-50/70 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-stone-600">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                                            Alur Flowchart
                                        </span>
                                        {trx.status === 'pending' && (
                                            <span className="inline-flex items-start gap-1.5 text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200 text-[11px] font-medium leading-snug">
                                                <Clock className="w-3 h-3 mt-0.5 shrink-0" />
                                                <span>Tahap 4: Menunggu Pembayaran</span>
                                            </span>
                                        )}
                                        {trx.status === 'paid' && (
                                            <span className="inline-flex items-start gap-1.5 text-sky-700 bg-sky-50 px-2 py-1 rounded border border-sky-200 text-[11px] font-medium leading-snug">
                                                <CheckCircle2 className="w-3 h-3 mt-0.5 shrink-0" />
                                                <span>Tahap 4: Pembayaran Terverifikasi</span>
                                            </span>
                                        )}
                                        {trx.status === 'shipped' && (
                                            <span className="inline-flex items-start gap-1.5 text-indigo-700 bg-indigo-50 px-2 py-1 rounded border border-indigo-200 text-[11px] font-medium leading-snug">
                                                <Truck className="w-3 h-3 mt-0.5 shrink-0" />
                                                <span>Tahap 5: Pesanan Dikirim</span>
                                            </span>
                                        )}
                                        {trx.status === 'completed' && (
                                            <span className="inline-flex items-start gap-1.5 text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 text-[11px] font-medium leading-snug">
                                                <Sparkles className="w-3 h-3 mt-0.5 shrink-0" />
                                                <span>Tahap 5: Pesanan Diterima &bull; Selesai</span>
                                            </span>
                                        )}
                                        {trx.status === 'cancelled' && (
                                            <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 px-2 py-1 rounded border border-rose-200 text-[11px] font-medium">
                                                Transaksi Dibatalkan
                                            </span>
                                        )}
                                    </div>

                                    {/* Action Buttons to Advance Flowchart Status */}
                                    {onUpdateOrderStatus && trx.status !== 'completed' && trx.status !== 'cancelled' && (
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                            {trx.status === 'pending' && (
                                                <button
                                                    onClick={(e) => handleStatusChange(orderId, 'paid', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title="Simulasikan pembayaran lunas"
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                                                    <span>Konfirmasi Bayar</span>
                                                </button>
                                            )}

                                            {(trx.status === 'paid' || trx.status === 'pending') && (
                                                <button
                                                    onClick={(e) => handleStatusChange(orderId, 'shipped', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title="Ubah status ke pesanan dikirim"
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Truck className="w-3.5 h-3.5" />}
                                                    <span>Kirim Pesanan</span>
                                                </button>
                                            )}

                                            {trx.status === 'shipped' && (
                                                <button
                                                    onClick={(e) => handleStatusChange(orderId, 'completed', e)}
                                                    disabled={isUpdating}
                                                    className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                                                    title="Konfirmasi pesanan telah diterima pembeli"
                                                >
                                                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCheck className="w-3.5 h-3.5" />}
                                                    <span>Pesanan Diterima</span>
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Expanded Details */}
                                {isExpanded && (
                                    <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-stone-100 bg-stone-50/60 animate-in fade-in duration-150">
                                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2.5">
                                            Detail Item Pesanan
                                        </span>

                                        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden divide-y divide-stone-100">
                                            {items.map((item) => (
                                                <div key={item.id_detail || item.order_item_id} className="p-3 flex items-start gap-3 text-xs">
                                                    <img
                                                        src={getProductPhoto(item.nama_produk)}
                                                        alt={item.nama_produk}
                                                        className="w-14 h-14 rounded-lg object-cover border border-stone-200 bg-stone-100 shrink-0"
                                                        loading="lazy"
                                                    />
                                                    <div className="min-w-0 flex-1">
                                                        <div className="font-bold text-stone-900 text-[13px] leading-snug">
                                                            {item.nama_produk}
                                                        </div>
                                                        <div className="text-[11px] text-stone-500 mt-0.5">
                                                            {item.qty || item.jumlah} pcs &times; {formatRupiah(item.harga || item.harga_satuan)}
                                                        </div>
                                                        <div className="font-extrabold text-stone-900 text-sm mt-1">
                                                            {formatRupiah(item.subtotal)}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-xs text-stone-500 px-1">
                                            <span>Metode Pembayaran: <strong className="text-stone-800">{payment.name}</strong></span>
                                            <span>Total Transaksi: <strong className="text-emerald-700 font-extrabold text-sm">{formatRupiah(trx.total)}</strong></span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
