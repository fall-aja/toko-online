import React, { useState, useEffect } from 'react';
import {
    X,
    Phone,
    Mail,
    MapPin,
    MessageCircle,
    Clock,
    Send,
    CheckCircle2,
    Copy,
    ExternalLink
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function ContactModal({ isOpen, onClose }) {
    const { lang, t } = useLanguage();
    const helpTopics = t('contact.topics');

    const [submitted, setSubmitted] = useState(false);
    const [ticketNumber, setTicketNumber] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [topic, setTopic] = useState(helpTopics[4] || helpTopics[0]);
    const [message, setMessage] = useState('');
    const [copiedEmail, setCopiedEmail] = useState(false);

    useEffect(() => {
        setTopic(helpTopics[4] || helpTopics[0]);
    }, [lang]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const code = `RPK-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${randomNum}`;
        setTicketNumber(code);
        setSubmitted(true);
    };

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('halo@rupakala.com');
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const handleReset = () => {
        setSubmitted(false);
        setName('');
        setEmail('');
        setMessage('');
        onClose();
    };

    return (
        <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t('contact.title')}
                className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-stone-200/90 overflow-hidden my-6 flex flex-col max-h-[92vh]"
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-stone-200/80 bg-stone-50/80 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-stone-900 text-stone-50 flex items-center justify-center shadow-sm">
                            <MessageCircle className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-stone-900 tracking-tight">
                                {t('contact.title')}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-stone-600 mt-0.5 flex-wrap">
                                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
                                    <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
                                    {t('contact.csOnline')}
                                </span>
                                <span>&bull;</span>
                                <span>{t('contact.avgResponse')}</span>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={t('contact.closeAria')}
                        className="w-10 h-10 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto space-y-6 text-xs text-stone-600">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-2.5">
                            {t('contact.channelsTitle')}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <a
                                href="https://wa.me/6281234567890?text=Halo%20RupaKala%20Customer%20Care%2C%20saya%20ingin%20bertanya%20seputar%20pesanan%20dan%20kurasi%20produk."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3.5 rounded-2xl bg-white border border-stone-200 hover:border-emerald-600 hover:shadow-xs text-stone-900 flex items-start gap-3 transition-all group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                                    <Phone className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-stone-950 group-hover:text-emerald-800 transition-colors">
                                            {t('contact.waTitle')}
                                        </span>
                                        <ExternalLink className="w-3.5 h-3.5 text-stone-500 group-hover:text-emerald-700" aria-hidden="true" />
                                    </div>
                                    <span className="text-xs font-mono text-stone-700 block mt-0.5">
                                        +62 812-3456-7890
                                    </span>
                                    <span className="text-[10px] text-emerald-700 font-medium">
                                        {t('contact.waDesc')}
                                    </span>
                                </div>
                            </a>

                            <div className="p-3.5 rounded-2xl bg-white border border-stone-200 hover:border-stone-400 hover:shadow-xs text-stone-900 flex items-start gap-3 transition-all group">
                                <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center shrink-0 shadow-2xs">
                                    <Mail className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-stone-950">
                                            {t('contact.emailTitle')}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            aria-label={t('contact.copyEmailTitle')}
                                            className="text-stone-500 hover:text-stone-900 transition-colors p-1"
                                            title={t('contact.copyEmailTitle')}
                                        >
                                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                    </div>
                                    <span className="text-xs font-mono text-stone-700 block mt-0.5 truncate">
                                        halo@rupakala.com
                                    </span>
                                    <span className="text-[10px] text-stone-600">
                                        {copiedEmail ? t('contact.emailCopied') : t('contact.emailHours')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Studio Fisik & Jam Operasional */}
                    <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/90 space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-stone-200/70 text-stone-700 flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-stone-900 block text-xs">
                                        {t('contact.studioTitle')}
                                    </span>
                                    <a
                                        href="https://maps.google.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[11px] text-stone-700 hover:text-stone-950 font-semibold hover:underline inline-flex items-center gap-1"
                                    >
                                        <span>{t('contact.mapLink')}</span>
                                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                    </a>
                                </div>
                                <span className="text-[11px] text-stone-600 leading-relaxed block mt-0.5">
                                    Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan 12190
                                </span>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 pt-2 border-t border-stone-200/60">
                            <div className="w-8 h-8 rounded-lg bg-stone-200/70 text-stone-700 flex items-center justify-center shrink-0">
                                <Clock className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div>
                                <span className="font-bold text-stone-900 block text-xs">
                                    {t('contact.hoursTitle')}
                                </span>
                                <span className="text-[11px] text-stone-600 block mt-0.5">
                                    {t('contact.hoursDesc')}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Inquiry Form */}
                    <div>
                        {submitted ? (
                            <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-3 animate-in fade-in">
                                <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center mx-auto shadow-sm">
                                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-sm text-emerald-950">
                                        {t('contact.sentTitle')}
                                    </h4>
                                    <p className="text-xs text-emerald-800 mt-1">
                                        {t('contact.ticketLabel')}{' '}
                                        <span className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-emerald-300">
                                            {ticketNumber}
                                        </span>
                                    </p>
                                    <p className="text-[11px] text-emerald-800 mt-2 max-w-sm mx-auto leading-relaxed">
                                        {t('contact.sentDesc', { name: name || '-', email })}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="min-h-[40px] px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold transition-colors inline-block"
                                >
                                    {t('contact.doneBtn')}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-3.5">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-stone-900">
                                        {t('contact.formTitle')}
                                    </span>
                                    <span className="text-[11px] text-stone-500">
                                        {t('contact.formSub')}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-[11px] font-semibold text-stone-700 block mb-1.5">
                                        {t('contact.topicLabel')}
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {helpTopics.map((topicItem) => (
                                            <button
                                                key={topicItem}
                                                type="button"
                                                onClick={() => setTopic(topicItem)}
                                                aria-pressed={topic === topicItem}
                                                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                                                    topic === topicItem
                                                        ? 'bg-stone-900 text-white shadow-2xs'
                                                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                                                }`}
                                            >
                                                {topicItem}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label htmlFor="contact-name" className="text-[11px] font-semibold text-stone-700 block mb-1">
                                            {t('contact.nameLabel')}
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            placeholder={t('contact.namePlaceholder')}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full min-h-[40px] px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-stone-900 text-stone-900 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className="text-[11px] font-semibold text-stone-700 block mb-1">
                                            {t('contact.emailLabel')}
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            placeholder={t('contact.emailPlaceholder')}
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full min-h-[40px] px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-stone-900 text-stone-900 text-xs"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="contact-message" className="text-[11px] font-semibold text-stone-700 block mb-1">
                                        {t('contact.messageLabel')}
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        required
                                        rows="3"
                                        placeholder={t('contact.messagePlaceholder')}
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-stone-900 text-stone-900 text-xs resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full min-h-[44px] py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
                                >
                                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>{t('contact.sendBtn')}</span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
