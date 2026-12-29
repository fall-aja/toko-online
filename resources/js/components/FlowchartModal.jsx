import React, { useState, useEffect } from 'react';
import {
    GitFork,
    CheckCircle2,
    Database,
    X,
    UserCheck,
    ShoppingBag,
    CreditCard,
    CheckCircle,
    Server,
    ExternalLink
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const STEP_META = [
    { icon: UserCheck, color: 'text-stone-900 bg-stone-100 border-stone-300' },
    { icon: ShoppingBag, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { icon: CreditCard, color: 'text-amber-700 bg-amber-50 border-amber-200' },
    { icon: Server, color: 'text-sky-700 bg-sky-50 border-sky-200' },
    { icon: CheckCircle, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
];

const TABLE_COLUMNS = {
    USERS: [
        { name: 'user_id', type: 'int', key: 'PK' },
        { name: 'username', type: 'string' },
        { name: 'email', type: 'string' },
        { name: 'password', type: 'string' },
        { name: 'nama_lengkap', type: 'string' },
        { name: 'no_hp', type: 'string' },
        { name: 'alamat', type: 'string' },
        { name: 'foto', type: 'text' },
    ],
    CATEGORIES: [
        { name: 'category_id', type: 'int', key: 'PK' },
        { name: 'nama_kategori', type: 'string' },
    ],
    PRODUCTS: [
        { name: 'product_id', type: 'int', key: 'PK' },
        { name: 'category_id', type: 'int', key: 'FK' },
        { name: 'nama_produk', type: 'string' },
        { name: 'deskripsi', type: 'text' },
        { name: 'harga', type: 'decimal' },
        { name: 'stok', type: 'int' },
        { name: 'berat_gram', type: 'int' },
        { name: 'ukuran', type: 'json' },
        { name: 'warna', type: 'json' },
        { name: 'is_active', type: 'boolean' },
    ],
    CART_ITEMS: [
        { name: 'cart_item_id', type: 'int', key: 'PK' },
        { name: 'user_id', type: 'int', key: 'FK' },
        { name: 'product_id', type: 'int', key: 'FK' },
        { name: 'ukuran', type: 'string' },
        { name: 'warna', type: 'string' },
        { name: 'jumlah', type: 'int' },
    ],
    ORDERS: [
        { name: 'order_id', type: 'int', key: 'PK' },
        { name: 'user_id', type: 'int', key: 'FK' },
        { name: 'tanggal_pesan', type: 'datetime' },
        { name: 'total_harga', type: 'decimal' },
        { name: 'status_pesanan', type: 'string' },
    ],
    ORDER_ITEMS: [
        { name: 'order_item_id', type: 'int', key: 'PK' },
        { name: 'order_id', type: 'int', key: 'FK' },
        { name: 'product_id', type: 'int', key: 'FK' },
        { name: 'nama_produk', type: 'string' },
        { name: 'jumlah', type: 'int' },
        { name: 'harga_satuan', type: 'decimal' },
        { name: 'subtotal', type: 'decimal' },
    ],
    PAYMENTS: [
        { name: 'payment_id', type: 'int', key: 'PK' },
        { name: 'order_id', type: 'int', key: 'FK' },
        { name: 'metode_pembayaran', type: 'string' },
        { name: 'status_pembayaran', type: 'string' },
        { name: 'tanggal_bayar', type: 'datetime' },
    ],
};

export default function FlowchartModal({ isOpen, onClose }) {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('flowchart');
    const [selectedDiagram, setSelectedDiagram] = useState('flowchart');

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const flowchartSteps = t('flowchart.steps');
    const databaseTables = t('flowchart.tables');

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('flowchart.title')}
                className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-stone-200/90 overflow-hidden my-6 flex flex-col max-h-[92vh]"
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-stone-200/80 bg-stone-50/80 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-stone-900 text-stone-50 flex items-center justify-center shadow-sm">
                            <GitFork className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-base font-bold text-stone-900 tracking-tight">
                                    {t('flowchart.title')}
                                </h3>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                    {t('flowchart.badge')}
                                </span>
                            </div>
                            <p className="text-xs text-stone-600 mt-0.5">
                                {t('flowchart.subtitle')}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('flowchart.closeAria')}
                        className="w-10 h-10 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                {/* Tab Switcher */}
                <div className="grid grid-cols-3 border-b border-stone-200/80 text-xs font-semibold bg-stone-50/60 shrink-0">
                    <button
                        type="button"
                        onClick={() => setActiveTab('flowchart')}
                        className={`min-h-[44px] py-3 px-2 text-center border-b-2 transition-all cursor-pointer ${
                            activeTab === 'flowchart'
                                ? 'border-stone-950 text-stone-950 bg-white font-bold'
                                : 'border-transparent text-stone-600 hover:text-stone-900'
                        }`}
                    >
                        {t('flowchart.tabFlowchart')}
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('erd')}
                        className={`min-h-[44px] py-3 px-2 text-center border-b-2 transition-all cursor-pointer ${
                            activeTab === 'erd'
                                ? 'border-stone-950 text-stone-950 bg-white font-bold'
                                : 'border-transparent text-stone-600 hover:text-stone-900'
                        }`}
                    >
                        {t('flowchart.tabErd')}
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('diagram')}
                        className={`min-h-[44px] py-3 px-2 text-center border-b-2 transition-all cursor-pointer ${
                            activeTab === 'diagram'
                                ? 'border-stone-950 text-stone-950 bg-white font-bold'
                                : 'border-transparent text-stone-600 hover:text-stone-900'
                        }`}
                    >
                        {t('flowchart.tabDiagram')}
                    </button>
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs text-stone-600">
                    {activeTab === 'flowchart' && (
                        <div className="space-y-4">
                            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="text-xs leading-relaxed">
                                    <span className="font-bold block text-emerald-950">{t('flowchart.activeFlowTitle')}</span>
                                    {t('flowchart.activeFlowDesc')}
                                </div>
                            </div>

                            <div className="space-y-3 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-stone-200 before:top-4 before:bottom-4">
                                {flowchartSteps.map((step, idx) => {
                                    const meta = STEP_META[idx] || STEP_META[0];
                                    const Icon = meta.icon;
                                    return (
                                        <div key={step.num} className="relative flex items-start gap-4">
                                            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 z-10 shadow-2xs ${meta.color}`}>
                                                <Icon className="w-5 h-5" aria-hidden="true" />
                                            </div>

                                            <div className="flex-1 bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs hover:border-stone-300 transition-colors">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                                                        {t('flowchart.stagePrefix', { num: step.num })}
                                                    </span>
                                                </div>

                                                <h4 className="text-xs sm:text-sm font-bold text-stone-900 mb-1">
                                                    {step.title}
                                                </h4>

                                                {step.desc && (
                                                    <p className="text-xs text-stone-600 leading-relaxed">
                                                        {step.desc}
                                                    </p>
                                                )}

                                                {step.condition && (
                                                    <div className="mt-2.5 pt-2.5 border-t border-stone-100">
                                                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-100 text-stone-700 mb-2">
                                                            {t('flowchart.checkPrefix', { cond: step.condition })}
                                                        </span>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                                                            {step.options.map((opt, i) => (
                                                                <div key={i} className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80">
                                                                    <span className="font-bold text-stone-800 block mb-1">
                                                                        {opt.label}:
                                                                    </span>
                                                                    <span className="text-stone-600 leading-relaxed block">
                                                                        {opt.action}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'erd' && (
                        <div className="space-y-4">
                            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800 flex items-start gap-3">
                                <Database className="w-5 h-5 text-stone-700 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="text-xs leading-relaxed">
                                    <span className="font-bold block text-stone-950">{t('flowchart.erdInfoTitle')}</span>
                                    {t('flowchart.erdInfoDesc')}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3.5">
                                {databaseTables.map((tableItem, idx) => {
                                    const cols = TABLE_COLUMNS[tableItem.name] || [];
                                    return (
                                        <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs">
                                            <div className="flex items-center justify-between mb-1.5">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
                                                    <h4 className="font-mono font-bold text-xs text-stone-900 tracking-wide">
                                                        {t('flowchart.tablePrefix', { name: tableItem.name })}
                                                    </h4>
                                                </div>
                                                <span className="text-[10px] text-stone-500 font-mono">
                                                    {t('flowchart.columnsCount', { count: cols.length })}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-stone-600 mb-2">
                                                {tableItem.desc}
                                            </p>
                                            <div className="text-[10px] font-mono text-stone-700 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-200/70 mb-2.5">
                                                {tableItem.relations}
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {cols.map((col, cIdx) => (
                                                    <span
                                                        key={cIdx}
                                                        className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 ${
                                                            col.key === 'PK'
                                                                ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
                                                                : col.key === 'FK'
                                                                ? 'bg-sky-100 text-sky-900 font-semibold border border-sky-300'
                                                                : 'bg-stone-100 text-stone-700'
                                                        }`}
                                                    >
                                                        <span className="opacity-70 text-[9px]">{col.type}</span>
                                                        <span className="font-semibold">{col.name}</span>
                                                        {col.key && <strong className="text-[9px] font-extrabold">[{col.key}]</strong>}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'diagram' && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-100 p-2 rounded-2xl">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedDiagram('flowchart')}
                                        className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                            selectedDiagram === 'flowchart'
                                                ? 'bg-stone-900 text-white shadow-xs'
                                                : 'text-stone-700 hover:text-stone-950'
                                        }`}
                                    >
                                        {t('flowchart.diagramFlowBtn')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedDiagram('erd')}
                                        className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                            selectedDiagram === 'erd'
                                                ? 'bg-stone-900 text-white shadow-xs'
                                                : 'text-stone-700 hover:text-stone-950'
                                        }`}
                                    >
                                        {t('flowchart.diagramErdBtn')}
                                    </button>
                                </div>

                                <a
                                    href={selectedDiagram === 'flowchart' ? '/docs/Flowchart Toko-Online.png' : '/docs/ERD Toko-Online.png'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white text-stone-800 border border-stone-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-stone-50 shadow-2xs"
                                >
                                    <span>{t('flowchart.openFullSize')}</span>
                                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </div>

                            <div className="p-4 bg-stone-900 rounded-3xl overflow-auto text-center border border-stone-800 max-h-[60vh]">
                                <img
                                    src={selectedDiagram === 'flowchart' ? '/docs/Flowchart Toko-Online.png' : '/docs/ERD Toko-Online.png'}
                                    alt={selectedDiagram === 'flowchart' ? 'Flowchart Toko-Online' : 'ERD Toko-Online'}
                                    className="max-w-full h-auto mx-auto rounded-xl shadow-lg"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-3.5 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-600 shrink-0">
                    <span className="font-mono text-[11px]">{t('flowchart.footerDb')}</span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="min-h-[38px] px-4 py-1.5 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-colors text-xs cursor-pointer"
                    >
                        {t('flowchart.closeBtn')}
                    </button>
                </div>
            </div>
        </div>
    );
}
