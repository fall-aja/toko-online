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
                className="text-stone-400 hover:text-white transition-colors text-left"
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
        { icon: Banknote, label: 'Transfer Bank' },
        { icon: Wallet, label: 'E-Wallet' },
        { icon: HandCoins, label: 'COD' },
    ];

    return (
        <footer className="bg-stone-950 text-stone-300 mt-12 text-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-1">
                        <button type="button" onClick={onGoHome} className="text-left">
                            <span className="block font-serif text-2xl font-bold tracking-tight text-white">
                                RupaKala
                            </span>
                            <span className="block text-[9px] tracking-[0.2em] uppercase text-stone-500 mt-0.5">
                                Kurasi Produk &amp; Estetika Lokal
                            </span>
                        </button>
                        <p className="mt-4 leading-relaxed text-stone-400 max-w-xs">
                            Kurasi produk estetis, fungsional, dan bernilai abadi dari para artisan dan desainer
                            independen Indonesia.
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
                                    className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center text-stone-300 hover:bg-white hover:text-stone-900 hover:border-white transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterColumn title="Tautan Cepat">
                        <FooterLink onClick={onGoHome}>Beranda</FooterLink>
                        <FooterLink onClick={() => onNavigate('new_arrivals')}>Produk Terbaru</FooterLink>
                        <FooterLink onClick={() => onNavigate('best_sellers')}>Terlaris</FooterLink>
                        <FooterLink onClick={onOpenAbout}>Tentang Kami</FooterLink>
                        <FooterLink onClick={onOpenContact}>Hubungi Kami</FooterLink>
                    </FooterColumn>

                    <FooterColumn title="Layanan Pelanggan">
                        <FooterLink onClick={onOpenContact}>Pusat Bantuan</FooterLink>
                        <FooterLink onClick={onOpenContact}>Pengiriman &amp; Ongkir</FooterLink>
                        <FooterLink onClick={onOpenContact}>Retur &amp; Garansi 7 Hari</FooterLink>
                        <FooterLink onClick={onOpenFlowchart}>Alur Belanja</FooterLink>
                        <FooterLink onClick={onOpenAbout}>Jaminan Kurasi</FooterLink>
                    </FooterColumn>

                    <FooterColumn title="Akun Saya">
                        <FooterLink onClick={() => onOpenAccount('profile')}>Akun Saya</FooterLink>
                        <FooterLink onClick={onOpenOrders}>Riwayat Pesanan</FooterLink>
                        <FooterLink onClick={onOpenWishlist}>Wishlist</FooterLink>
                        <FooterLink onClick={onOpenOrders}>Lacak Pesanan</FooterLink>
                        {!currentUser && <FooterLink onClick={() => onOpenAccount('login')}>Masuk / Daftar</FooterLink>}
                    </FooterColumn>

                    <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-white mb-4">Kontak</h4>
                        <ul className="space-y-3 text-stone-400">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-stone-500" />
                                <a href="tel:+6281234567890" className="hover:text-white transition-colors">
                                    +62 812-3456-7890
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-stone-500" />
                                <a href="mailto:halo@rupakala.com" className="hover:text-white transition-colors break-all">
                                    halo@rupakala.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-stone-500" />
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
                    <p className="text-stone-500">
                        &copy; {new Date().getFullYear()} RupaKala. Seluruh hak cipta dilindungi.
                    </p>
                    <div className="flex items-center gap-2">
                        {payments.map(({ icon: Icon, label }) => (
                            <span
                                key={label}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-900 border border-stone-800 text-stone-300 font-semibold"
                            >
                                <Icon className="w-3.5 h-3.5" />
                                {label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
