import React, { useEffect } from 'react';
import {
    X,
    ShieldCheck,
    Leaf,
    RotateCcw,
    Users,
    Store
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function AboutModal({ isOpen, onClose }) {
    const { t } = useLanguage();

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const guaranteeItems = t('about.guarantees');
    const guaranteeStyles = [
        { icon: ShieldCheck, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
        { icon: RotateCcw, color: 'text-blue-700 bg-blue-50 border-blue-200' },
        { icon: Leaf, color: 'text-amber-700 bg-amber-50 border-amber-200' },
        { icon: Users, color: 'text-stone-800 bg-stone-100 border-stone-300' },
    ];

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('about.title')}
                className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-stone-200/90 overflow-hidden my-6 flex flex-col max-h-[92vh]"
            >
                {/* Header Banner */}
                <div className="relative bg-stone-900 text-stone-50 p-6 sm:p-8">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('about.closeAria')}
                        className="absolute right-4 top-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        title={t('about.closeBtn')}
                    >
                        <X className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-semibold tracking-wide mb-3 border border-white/15">
                        <Store className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{t('about.officialBadge')}</span>
                    </div>

                    <h3 className="font-bold text-2xl sm:text-3xl tracking-tight text-white mb-2 font-serif">
                        {t('about.title')}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
                        {t('about.subtitle')}
                    </p>
                </div>

                {/* Content Body */}
                <div className="p-6 overflow-y-auto space-y-6 text-xs text-stone-600">
                    <div className="space-y-2">
                        <h4 className="font-bold text-sm text-stone-900 flex items-center gap-2">
                            <span>{t('about.philosophyTitle')}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-stone-100 text-stone-700 font-normal">
                                {t('about.identityTag')}
                            </span>
                        </h4>
                        <p className="leading-relaxed text-stone-600">
                            <strong>{t('about.philosophyBodyStart')}</strong>
                            {t('about.philosophyBodyMid')}
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-stone-500 mb-3">
                            {t('about.standardsTitle')}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {guaranteeItems.map((g, idx) => {
                                const style = guaranteeStyles[idx] || guaranteeStyles[0];
                                const Icon = style.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-3"
                                    >
                                        <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${style.color}`}>
                                            <Icon className="w-4 h-4" aria-hidden="true" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h5 className="font-bold text-stone-900 mb-0.5 text-xs">
                                                {g.title}
                                            </h5>
                                            <p className="text-[11px] text-stone-600 leading-normal">
                                                {g.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-stone-900 text-stone-100 grid grid-cols-3 text-center divide-x divide-stone-800">
                        <div>
                            <span className="font-extrabold text-base sm:text-lg block text-emerald-400">100%</span>
                            <span className="text-[10px] text-stone-300">{t('about.metric1Label')}</span>
                        </div>
                        <div>
                            <span className="font-extrabold text-base sm:text-lg block text-amber-400">4.9/5</span>
                            <span className="text-[10px] text-stone-300">{t('about.metric2Label')}</span>
                        </div>
                        <div>
                            <span className="font-extrabold text-base sm:text-lg block text-sky-400">{t('about.metric3Val')}</span>
                            <span className="text-[10px] text-stone-300">{t('about.metric3Label')}</span>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                        <span>{t('about.footerNote')}</span>
                        <button
                            type="button"
                            onClick={onClose}
                            className="min-h-[40px] px-5 py-2 bg-stone-900 text-stone-50 font-bold rounded-xl hover:bg-stone-800 transition-colors shadow-2xs"
                        >
                            {t('about.closeBtn')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
