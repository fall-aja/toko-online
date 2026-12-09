import React from 'react';
import {
    Phone,
    Mail,
    MapPin,
    Instagram,
    Facebook,
    Youtube,
    MessageCircle,
    Banknote,
    Wallet,
    HandCoins,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

function FooterColumn({ title, children }) {
    return (
        <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-white mb-4">{title}</h4>
            <ul className="space-y-2.5">{children}</ul>
        </div>
    );
}

function FooterLink({ onClick, children }) {
    return (
        <li>
            <button
                type="button"
                onClick={onClick}
                className="text-stone-300 hover:text-white transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
                {children}
            </button>
        </li>
    );
}

export default function Footer({
    currentUser,
    onGoHome,
    onNavigate,
    onOpenAbout,
    onOpenContact,
    onOpenWishlist,
    onOpenOrders,
    onOpenAccount,
    onOpenFlowchart,
}) {
    const { t } = useLanguage();

    const socials = [
        { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
        { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
        { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            href: 'https://wa.me/6281234567890?text=Halo%20RupaKala%2C%20saya%20ingin%20bertanya.',
        },
    ];

    const payments = [
        { icon: Banknote, label: t('footer.payBank') },
        { icon: Wallet, label: t('footer.payEwallet') },
        { icon: HandCoins, label: t('footer.payCod') },
    ];

    return (
        <footer className="bg-stone-950 text-stone-300 mt-12 text-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-1">
                        <button type="button" onClick={onGoHome} className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded">
                            <span className="block font-serif text-2xl font-bold tracking-tight text-white">
                                RupaKala
                            </span>
                            <span className="block text-[9px] tracking-[0.2em] uppercase text-stone-400 mt-0.5">
                                {t('footer.tagline')}
                            </span>
                        </button>
                        <p className="mt-4 leading-relaxed text-stone-400 max-w-xs">
                            {t('footer.description')}
                        </p>
                        <div className="flex items-center gap-2 mt-5">
                            {socials.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-300 hover:bg-white hover:text-stone-900 hover:border-white transition-colors"
                                >
                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterColumn title={t('footer.quickLinks')}>
                        <FooterLink onClick={onGoHome}>{t('footer.home')}</FooterLink>
                        <FooterLink onClick={() => onNavigate('new_arrivals')}>{t('footer.newArrivals')}</FooterLink>
                        <FooterLink onClick={() => onNavigate('best_sellers')}>{t('footer.bestSellers')}</FooterLink>
                        <FooterLink onClick={onOpenAbout}>{t('footer.about')}</FooterLink>
                        <FooterLink onClick={onOpenContact}>{t('footer.contact')}</FooterLink>
                    </FooterColumn>

                    <FooterColumn title={t('footer.customerCare')}>
                        <FooterLink onClick={onOpenContact}>{t('footer.helpCenter')}</FooterLink>
                        <FooterLink onClick={onOpenContact}>{t('footer.shippingRates')}</FooterLink>
                        <FooterLink onClick={onOpenContact}>{t('footer.returnsWarranty')}</FooterLink>
                        <FooterLink onClick={onOpenFlowchart}>{t('footer.shoppingFlow')}</FooterLink>
                        <FooterLink onClick={onOpenAbout}>{t('footer.curationGuarantee')}</FooterLink>
                    </FooterColumn>

                    <FooterColumn title={t('footer.myAccount')}>
                        <FooterLink onClick={() => onOpenAccount('profile')}>{t('footer.myAccount')}</FooterLink>
                        <FooterLink onClick={onOpenOrders}>{t('footer.orderHistory')}</FooterLink>
                        <FooterLink onClick={onOpenWishlist}>{t('footer.wishlist')}</FooterLink>
                        <FooterLink onClick={onOpenOrders}>{t('footer.trackOrder')}</FooterLink>
                        {!currentUser && <FooterLink onClick={() => onOpenAccount('login')}>{t('footer.loginRegister')}</FooterLink>}
                    </FooterColumn>

                    <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-white mb-4">{t('footer.contactTitle')}</h4>
                        <ul className="space-y-3 text-stone-300">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                                <a href="tel:+6281234567890" className="hover:text-white transition-colors">
                                    +62 812-3456-7890
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                                <a href="mailto:halo@rupakala.com" className="hover:text-white transition-colors break-all">
                                    halo@rupakala.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                                <span className="leading-relaxed">
                                    Jl. Senopati No. 42, Kebayoran Baru,
                                    <br />
                                    Jakarta Selatan 12190
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-stone-400">
                        &copy; {new Date().getFullYear()} {t('footer.copyright')}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                        {payments.map(({ icon: Icon, label }) => (
                            <span
                                key={label}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-900 border border-stone-800 text-stone-300 font-semibold"
                            >
                                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                                {label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
