import React, { useState, useRef, useEffect } from 'react';
import {
    Search,
    Heart,
    User as UserIcon,
    ShoppingBag,
    ChevronDown,
    X,
    Menu,
    Package,
    GitFork,
    LogOut,
    Layers,
    ArrowRight,
    Globe
} from 'lucide-react';
import { getInitials } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCategoryName } from '../i18n/catalogTranslations';
import { useSmoothScroll } from '../motion/SmoothScrollContext';

const FOCUS_RING =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:ring-offset-1';

export default function Navbar({
    activeTab,
    setActiveTab,
    cartCount = 0,
    setIsCartOpen,
    searchQuery = '',
    setSearchQuery,
    currentUser,
    onLogout,
    setIsAuthOpen,
    setAuthInitialMode,
    isFlowchartOpen,
    setIsFlowchartOpen,
    categories = [],
    selectedCategory,
    setSelectedCategory,
    onNavigate,
    activeNavLink = 'home',
    setActiveNavLink,
    onOpenAbout,
    onOpenContact,
    onOpenWishlist,
    wishlistCount = 0,
    onSwitchUser
}) {
    const { lang, setLang, toggleLang, t } = useLanguage();
    const { scrollToTarget, scrollToTop } = useSmoothScroll();

    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [hoveredNav, setHoveredNav] = useState(null);
    const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const [isScrolled, setIsScrolled] = useState(false);
    const navContainerRef = useRef(null);
    const navItemRefs = useRef({});

    const categoriesRef = useRef(null);
    const userMenuRef = useRef(null);
    const searchRef = useRef(null);
    const searchInputRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 15);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const updateIndicator = () => {
        const currentKey = hoveredNav || activeNavLink || 'home';
        const currentEl = navItemRefs.current[currentKey];
        const containerEl = navContainerRef.current;

        if (currentEl && containerEl) {
            const containerRect = containerEl.getBoundingClientRect();
            const elRect = currentEl.getBoundingClientRect();
            setIndicatorStyle({
                left: elRect.left - containerRect.left + 8,
                width: Math.max(elRect.width - 16, 24),
                opacity: 1,
            });
        }
    };

    // Perbarui posisi garis saat item aktif, hover, atau bahasa berubah
    useEffect(() => {
        const timer = setTimeout(updateIndicator, 20);
        return () => clearTimeout(timer);
    }, [activeNavLink, hoveredNav, categories, lang]);

    // Sinkronkan posisi awal saat mount & resize
    useEffect(() => {
        const t1 = setTimeout(updateIndicator, 50);
        const t2 = setTimeout(updateIndicator, 250);
        window.addEventListener('resize', updateIndicator);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            window.removeEventListener('resize', updateIndicator);
        };
    }, []);

    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchOpen]);

    // Tutup dropdown/popup saat klik di luar atau menekan Escape (R-32)
    useEffect(() => {
        function handleClickOutside(event) {
            if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
                setIsCategoriesOpen(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsSearchOpen(false);
            }
        }
        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsCategoriesOpen(false);
                setIsUserMenuOpen(false);
                setIsSearchOpen(false);
                setIsMobileMenuOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleNavClick = (linkKey) => {
        if (setActiveNavLink) setActiveNavLink(linkKey);
        setIsCategoriesOpen(false);
        setIsMobileMenuOpen(false);

        if (linkKey === 'home') {
            setActiveTab('catalog');
            if (setSelectedCategory) setSelectedCategory(null);
            if (setSearchQuery) setSearchQuery('');
            scrollToTop();
        } else if (linkKey === 'shop') {
            setActiveTab('catalog');
            if (setSelectedCategory) setSelectedCategory(null);
            const catalogEl = document.getElementById('catalog-section');
            if (catalogEl) {
                scrollToTarget(catalogEl, { offset: -96 });
            } else {
                scrollToTarget(350);
            }
        } else if (linkKey === 'new_arrivals') {
            setActiveTab('catalog');
            if (setSelectedCategory) setSelectedCategory(null);
            if (onNavigate) onNavigate('new_arrivals');
        } else if (linkKey === 'best_sellers') {
            setActiveTab('catalog');
            if (onNavigate) onNavigate('best_sellers');
        } else if (linkKey === 'about') {
            if (onOpenAbout) onOpenAbout();
        } else if (linkKey === 'contact') {
            if (onOpenContact) onOpenContact();
        }
    };

    const handleSelectCategory = (catId) => {
        setActiveTab('catalog');
        if (setSelectedCategory) setSelectedCategory(catId);
        if (setActiveNavLink) setActiveNavLink('categories');
        setIsCategoriesOpen(false);
        setIsMobileMenuOpen(false);
        scrollToTarget('#catalog-section', { offset: -96 });
    };

    const handleProfileClick = () => {
        if (!currentUser) {
            if (setAuthInitialMode) setAuthInitialMode('login');
            setIsAuthOpen(true);
        } else {
            setIsUserMenuOpen(!isUserMenuOpen);
        }
    };

    return (
        <header
            className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-all duration-300 ${
                isScrolled ? 'shadow-sm' : 'shadow-none'
            }`}
        >
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                <div
                    className={`flex items-center justify-between gap-1.5 sm:gap-4 transition-[height] duration-300 ${
                        isScrolled ? 'h-16' : 'h-16 sm:h-20'
                    }`}
                >
                    {/* 1. BRAND LOGO */}
                    <div className="flex items-center shrink-0">
                        <button
                            type="button"
                            onClick={() => handleNavClick('home')}
                            className={`min-h-[44px] px-1 rounded-lg flex items-center group text-left transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] ${FOCUS_RING}`}
                            title={t('nav.homeTitle')}
                        >
                            <span className="text-lg sm:text-[26px] font-bold italic tracking-tight text-stone-900 group-hover:text-stone-950 transition-colors">
                                RupaKala
                            </span>
                        </button>
                    </div>

                    {/* 2. CENTER NAVIGATION LINKS */}
                    <nav
                        ref={navContainerRef}
                        aria-label={t('nav.mainNavAria')}
                        onMouseLeave={() => setHoveredNav(null)}
                        className="hidden xl:flex items-center gap-1 2xl:gap-2 relative py-1 whitespace-nowrap"
                    >
                        {/* Garis indikator bergerak halus */}
                        <span
                            aria-hidden="true"
                            className="absolute -bottom-1 h-[2.5px] bg-[#204a2c] rounded-full transition-[left,width,opacity] duration-[550ms] pointer-events-none z-10"
                            style={{
                                left: `${indicatorStyle.left}px`,
                                width: `${indicatorStyle.width}px`,
                                opacity: indicatorStyle.opacity,
                                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                        />

                        {/* 1. Beranda / Home */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['home'] = el)}
                            onClick={() => handleNavClick('home')}
                            onMouseEnter={() => setHoveredNav('home')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'home'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.home')}
                        </button>

                        {/* 2. Kategori dengan dropdown */}
                        <div
                            className="relative"
                            ref={categoriesRef}
                            onMouseEnter={() => {
                                setHoveredNav('categories');
                                setIsCategoriesOpen(true);
                            }}
                            onMouseLeave={() => {
                                setIsCategoriesOpen(false);
                            }}
                        >
                            <button
                                type="button"
                                ref={(el) => (navItemRefs.current['categories'] = el)}
                                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                                aria-expanded={isCategoriesOpen}
                                aria-haspopup="menu"
                                className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer ${FOCUS_RING} ${
                                    activeNavLink === 'categories' || isCategoriesOpen
                                        ? 'text-stone-950 font-bold'
                                        : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                                }`}
                            >
                                <span>{t('nav.categories')}</span>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-out text-stone-600 ${
                                        isCategoriesOpen ? 'rotate-180 text-stone-900' : ''
                                    }`}
                                />
                            </button>

                            <div
                                role="menu"
                                className={`absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-300 py-2.5 z-50 transition-all duration-200 ease-out origin-top ${
                                    isCategoriesOpen
                                        ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                                        : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                                }`}
                            >
                                <div className="px-4 py-1.5 text-[11px] font-bold text-stone-600 uppercase tracking-wider border-b border-stone-200 flex items-center justify-between">
                                    <span>{t('nav.catalogCategories')}</span>
                                    <Layers className="w-3.5 h-3.5 text-stone-600" />
                                </div>

                                <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => handleSelectCategory(null)}
                                    className={`w-full min-h-[44px] px-4 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors group cursor-pointer ${FOCUS_RING} ${
                                        selectedCategory === null
                                            ? 'bg-stone-100 text-stone-950'
                                            : 'text-stone-700 hover:bg-stone-50 hover:text-stone-950'
                                    }`}
                                >
                                    <span className="group-hover:translate-x-1 transition-transform">{t('nav.allProducts')}</span>
                                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-mono">
                                        {t('nav.allBadge')}
                                    </span>
                                </button>

                                {categories.map((cat) => {
                                    const isSelected = selectedCategory === cat.id_kategori;
                                    const catLabel = getLocalizedCategoryName(cat.nama_kategori, lang);
                                    return (
                                        <button
                                            type="button"
                                            role="menuitem"
                                            key={cat.id_kategori}
                                            onClick={() => handleSelectCategory(cat.id_kategori)}
                                            className={`w-full min-h-[44px] px-4 py-2 text-left text-xs flex items-center justify-between transition-colors group cursor-pointer ${FOCUS_RING} ${
                                                isSelected
                                                    ? 'bg-stone-100 text-stone-950 font-bold'
                                                    : 'text-stone-700 hover:bg-stone-50 hover:text-stone-950 font-medium'
                                            }`}
                                        >
                                            <span className="truncate group-hover:translate-x-1 transition-transform">
                                                {catLabel}
                                            </span>
                                            {cat.produk_count !== undefined && (
                                                <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-mono">
                                                    {cat.produk_count}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* 3. Produk Terbaru / New Arrivals */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['new_arrivals'] = el)}
                            onClick={() => handleNavClick('new_arrivals')}
                            onMouseEnter={() => setHoveredNav('new_arrivals')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'new_arrivals'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.newArrivals')}
                        </button>

                        {/* 4. Katalog Belanja / Shop */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['shop'] = el)}
                            onClick={() => handleNavClick('shop')}
                            onMouseEnter={() => setHoveredNav('shop')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'shop'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.shop')}
                        </button>

                        {/* 5. Produk Terlaris / Best Sellers */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['best_sellers'] = el)}
                            onClick={() => handleNavClick('best_sellers')}
                            onMouseEnter={() => setHoveredNav('best_sellers')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'best_sellers'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.bestSellers')}
                        </button>

                        {/* 6. Tentang Kami / About */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['about'] = el)}
                            onClick={() => handleNavClick('about')}
                            onMouseEnter={() => setHoveredNav('about')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'about'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.about')}
                        </button>

                        {/* 7. Hubungi Kami / Contact */}
                        <button
                            type="button"
                            ref={(el) => (navItemRefs.current['contact'] = el)}
                            onClick={() => handleNavClick('contact')}
                            onMouseEnter={() => setHoveredNav('contact')}
                            className={`min-h-[44px] px-2.5 2xl:px-3 py-2 rounded-lg text-sm transition-colors duration-200 relative cursor-pointer ${FOCUS_RING} ${
                                activeNavLink === 'contact'
                                    ? 'text-stone-950 font-bold'
                                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100/70 font-medium'
                            }`}
                        >
                            {t('nav.contact')}
                        </button>
                    </nav>

                    {/* 3. RIGHT ACTION ICONS + LANGUAGE SWITCHER */}
                    <div className="flex items-center gap-0 sm:gap-1 shrink-0">
                        {/* Pemilih Bahasa Desktop/Tablet (IND | ING) */}
                        <div
                            role="group"
                            aria-label={t('lang.ariaGroup')}
                            className="hidden sm:inline-flex items-center rounded-full border border-[#78716c] bg-[#faf9f6] p-0.5 mr-1 shrink-0"
                        >
                            <button
                                type="button"
                                onClick={() => setLang('id')}
                                aria-pressed={lang === 'id'}
                                aria-label={t('lang.fullId')}
                                title={t('lang.fullId')}
                                className={`min-h-[38px] min-w-[44px] px-2.5 rounded-full text-xs font-bold tracking-wide transition-colors ${FOCUS_RING} ${
                                    lang === 'id'
                                        ? 'bg-[#204a2c] text-white'
                                        : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200/60'
                                }`}
                            >
                                {t('lang.shortId')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang('en')}
                                aria-pressed={lang === 'en'}
                                aria-label={t('lang.fullEn')}
                                title={t('lang.fullEn')}
                                className={`min-h-[38px] min-w-[44px] px-2.5 rounded-full text-xs font-bold tracking-wide transition-colors ${FOCUS_RING} ${
                                    lang === 'en'
                                        ? 'bg-[#204a2c] text-white'
                                        : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200/60'
                                }`}
                            >
                                {t('lang.shortEn')}
                            </button>
                        </div>

                        {/* Pemilih Bahasa Ringkas Mobile (< sm) */}
                        <button
                            type="button"
                            onClick={toggleLang}
                            aria-label={`${t('lang.ariaGroup')}: ${lang === 'id' ? t('lang.fullId') : t('lang.fullEn')}`}
                            title={lang === 'id' ? t('lang.fullEn') : t('lang.fullId')}
                            className={`sm:hidden min-w-[44px] h-11 px-2 rounded-full border border-[#78716c] bg-[#faf9f6] text-[#204a2c] text-[11px] font-bold flex items-center justify-center transition-colors hover:bg-stone-100 ${FOCUS_RING}`}
                        >
                            {lang === 'id' ? t('lang.shortId') : t('lang.shortEn')}
                        </button>

                        {/* 1. Search */}
                        <div className="relative" ref={searchRef}>
                            <button
                                type="button"
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                aria-expanded={isSearchOpen}
                                aria-label={t('nav.searchBtn')}
                                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING} ${
                                    isSearchOpen || searchQuery
                                        ? 'text-stone-950 bg-stone-100'
                                        : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100/70'
                                }`}
                                title={t('nav.searchBtn')}
                            >
                                <Search className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                            </button>

                            {isSearchOpen && (
                                <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-stone-300 p-3.5 z-50">
                                    <div className="relative">
                                        <Search className="w-4 h-4 text-stone-600 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                                        <input
                                            ref={searchInputRef}
                                            type="text"
                                            placeholder={t('nav.searchPlaceholder')}
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className={`w-full min-h-[42px] pl-9 pr-9 py-2 text-sm bg-white border border-[#78716c] rounded-lg text-stone-900 placeholder:text-stone-500 ${FOCUS_RING}`}
                                        />
                                        {searchQuery && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchQuery('')}
                                                aria-label={t('nav.clearSearch')}
                                                className={`w-9 h-9 absolute right-1 top-1/2 -translate-y-1/2 text-stone-600 hover:text-stone-900 rounded flex items-center justify-center text-xs ${FOCUS_RING}`}
                                            >
                                                <X className="w-4 h-4" aria-hidden="true" />
                                            </button>
                                        )}
                                    </div>
                                    <div className="mt-2.5 pt-2 border-t border-stone-200 flex items-center justify-between text-xs text-stone-600">
                                        <span>{t('nav.searchHint')}</span>
                                        <button
                                            type="button"
                                            onClick={() => setIsSearchOpen(false)}
                                            className={`px-2 py-1 text-stone-800 hover:text-stone-950 font-semibold rounded ${FOCUS_RING}`}
                                        >
                                            {t('nav.close')}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 2. Wishlist */}
                        <button
                            type="button"
                            onClick={onOpenWishlist}
                            aria-label={t('nav.wishlist')}
                            className={`relative w-11 h-11 text-stone-700 hover:text-stone-950 hover:bg-stone-100/70 rounded-full flex items-center justify-center transition-colors cursor-pointer ${FOCUS_RING}`}
                            title={t('nav.wishlist')}
                        >
                            <Heart className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                            {wishlistCount > 0 && (
                                <span
                                    aria-label={t('nav.wishlistAriaCount', { count: wishlistCount })}
                                    className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#b91c1c] rounded-full"
                                />
                            )}
                        </button>

                        {/* 3. Cart */}
                        <button
                            type="button"
                            onClick={() => setIsCartOpen(true)}
                            aria-label={t('nav.cartAriaCount', { count: cartCount })}
                            className={`relative w-11 h-11 text-stone-700 hover:text-stone-950 hover:bg-stone-100/70 rounded-full flex items-center justify-center transition-colors cursor-pointer ${FOCUS_RING}`}
                            title={t('nav.cart')}
                        >
                            <ShoppingBag className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                            {cartCount > 0 && (
                                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 bg-[#204a2c] text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* 4. Profile */}
                        <div className="relative" ref={userMenuRef}>
                            {!currentUser ? (
                                <button
                                    type="button"
                                    onClick={handleProfileClick}
                                    aria-label={t('nav.loginRegister')}
                                    className={`w-11 h-11 text-stone-700 hover:text-stone-950 hover:bg-stone-100/70 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING}`}
                                    title={t('nav.loginTitle')}
                                >
                                    <UserIcon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleProfileClick}
                                    aria-expanded={isUserMenuOpen}
                                    aria-haspopup="menu"
                                    aria-label={t('nav.accountMenuAria', { name: currentUser.nama_lengkap })}
                                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING}`}
                                    title={t('nav.accountTitle', { name: currentUser.nama_lengkap })}
                                >
                                    <span className="w-8 h-8 rounded-full overflow-hidden bg-stone-900 text-white flex items-center justify-center font-bold text-xs uppercase tracking-wider">
                                        {currentUser.foto ? (
                                            <img
                                                src={currentUser.foto}
                                                alt={currentUser.nama_lengkap}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            getInitials(currentUser.nama_lengkap)
                                        )}
                                    </span>
                                </button>
                            )}

                            {currentUser && isUserMenuOpen && (
                                <div
                                    role="menu"
                                    className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-300 py-2.5 z-50"
                                >
                                    <div className="px-4 py-2.5 border-b border-stone-200 flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full overflow-hidden bg-stone-900 text-white font-bold text-xs flex items-center justify-center uppercase shrink-0 border border-stone-200">
                                            {currentUser.foto ? (
                                                <img
                                                    src={currentUser.foto}
                                                    alt={currentUser.nama_lengkap}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                getInitials(currentUser.nama_lengkap)
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-stone-900 truncate">
                                                {currentUser.nama_lengkap}
                                            </p>
                                            <p className="text-[11px] text-stone-600 truncate">
                                                @{currentUser.username || currentUser.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="py-1">
                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={() => {
                                                setIsUserMenuOpen(false);
                                                if (setAuthInitialMode) setAuthInitialMode('profile');
                                                setIsAuthOpen(true);
                                            }}
                                            className={`w-full min-h-[40px] px-4 py-2 text-left text-xs text-stone-700 hover:bg-stone-50 hover:text-stone-950 flex items-center gap-2.5 transition-colors ${FOCUS_RING}`}
                                        >
                                            <UserIcon className="w-3.5 h-3.5 text-stone-600" aria-hidden="true" />
                                            <span>{t('nav.profileAccount')}</span>
                                        </button>

                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={() => {
                                                setIsUserMenuOpen(false);
                                                setActiveTab('orders');
                                            }}
                                            className={`w-full min-h-[40px] px-4 py-2 text-left text-xs text-stone-700 hover:bg-stone-50 hover:text-stone-950 flex items-center gap-2.5 transition-colors ${FOCUS_RING}`}
                                        >
                                            <Package className="w-3.5 h-3.5 text-stone-600" aria-hidden="true" />
                                            <span>{t('nav.orderHistory')}</span>
                                        </button>

                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={() => {
                                                setIsUserMenuOpen(false);
                                                setIsFlowchartOpen(!isFlowchartOpen);
                                            }}
                                            className={`w-full min-h-[40px] px-4 py-2 text-left text-xs text-stone-700 hover:bg-stone-50 hover:text-stone-950 flex items-center gap-2.5 transition-colors ${FOCUS_RING}`}
                                        >
                                            <GitFork className="w-3.5 h-3.5 text-stone-600" aria-hidden="true" />
                                            <span>{t('nav.systemArchitecture')}</span>
                                        </button>
                                    </div>

                                    {onSwitchUser && (
                                        <div className="px-4 py-2.5 border-t border-stone-200 bg-[#faf9f6]">
                                            <span className="text-[11px] font-bold text-stone-600 uppercase tracking-wider block mb-2">
                                                {t('nav.switchDemo')}
                                            </span>
                                            <div className="flex gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onSwitchUser(1);
                                                        setIsUserMenuOpen(false);
                                                    }}
                                                    className={`flex-1 min-h-[36px] py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-colors ${FOCUS_RING} ${
                                                        currentUser?.id_user === 1
                                                            ? 'bg-stone-900 text-white border-stone-900'
                                                            : 'bg-white text-stone-800 border-[#78716c] hover:bg-stone-100'
                                                    }`}
                                                >
                                                    Budi (ID 1)
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onSwitchUser(2);
                                                        setIsUserMenuOpen(false);
                                                    }}
                                                    className={`flex-1 min-h-[36px] py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-colors ${FOCUS_RING} ${
                                                        currentUser?.id_user === 2
                                                            ? 'bg-stone-900 text-white border-stone-900'
                                                            : 'bg-white text-stone-800 border-[#78716c] hover:bg-stone-100'
                                                    }`}
                                                >
                                                    Siti (ID 2)
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    <div className="pt-1 border-t border-stone-200">
                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={async () => {
                                                setIsUserMenuOpen(false);
                                                if (onLogout) await onLogout();
                                            }}
                                            className={`w-full min-h-[40px] px-4 py-2 text-left text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2.5 transition-colors font-semibold ${FOCUS_RING}`}
                                        >
                                            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                                            <span>{t('nav.logout')}</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile & Tablet Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-expanded={isMobileMenuOpen}
                            aria-label={t('nav.navMenuAria')}
                            className={`xl:hidden w-11 h-11 text-stone-700 hover:text-stone-950 hover:bg-stone-100/70 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING}`}
                            title={t('nav.navMenuAria')}
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Slide-down Nav Menu */}
            {isMobileMenuOpen && (
                <div
                    data-lenis-prevent
                    className="xl:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto"
                >
                    {/* Pemilih Bahasa penuh di menu mobile */}
                    <div className="pb-2.5 mb-1 border-b border-stone-100">
                        <div className="px-2 text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t('lang.label')}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 px-1" role="group" aria-label={t('lang.ariaGroup')}>
                            <button
                                type="button"
                                onClick={() => setLang('id')}
                                aria-pressed={lang === 'id'}
                                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${FOCUS_RING} ${
                                    lang === 'id'
                                        ? 'bg-[#204a2c] text-white border-[#204a2c]'
                                        : 'bg-[#faf9f6] text-stone-800 border-[#78716c] hover:bg-stone-100'
                                }`}
                            >
                                {t('lang.shortId')} - {t('lang.fullId')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang('en')}
                                aria-pressed={lang === 'en'}
                                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${FOCUS_RING} ${
                                    lang === 'en'
                                        ? 'bg-[#204a2c] text-white border-[#204a2c]'
                                        : 'bg-[#faf9f6] text-stone-800 border-[#78716c] hover:bg-stone-100'
                                }`}
                            >
                                {t('lang.shortEn')} - {t('lang.fullEn')}
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleNavClick('home')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'home' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.home')}</span>
                        {activeNavLink === 'home' && <span className="w-2 h-2 rounded-full bg-[#204a2c]" />}
                    </button>

                    <div className="py-2 border-y border-stone-100">
                        <div className="px-2 text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">
                            {t('nav.categoryProducts')}
                        </div>
                        <div className="pl-2 space-y-0.5">
                            <button
                                type="button"
                                onClick={() => handleSelectCategory(null)}
                                className={`w-full min-h-[44px] py-2 px-2 rounded-lg text-left text-xs flex items-center justify-between ${FOCUS_RING} ${
                                    selectedCategory === null ? 'font-bold text-stone-950 bg-stone-50' : 'text-stone-700'
                                }`}
                            >
                                <span>{t('nav.allProducts')}</span>
                            </button>
                            {categories.map((cat) => (
                                <button
                                    type="button"
                                    key={cat.id_kategori}
                                    onClick={() => handleSelectCategory(cat.id_kategori)}
                                    className={`w-full min-h-[44px] py-2 px-2 rounded-lg text-left text-xs flex items-center justify-between ${FOCUS_RING} ${
                                        selectedCategory === cat.id_kategori
                                            ? 'font-bold text-stone-950 bg-stone-50'
                                            : 'text-stone-700'
                                    }`}
                                >
                                    <span>{getLocalizedCategoryName(cat.nama_kategori, lang)}</span>
                                    <span className="text-[11px] text-stone-600 font-mono">{cat.produk_count}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleNavClick('new_arrivals')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'new_arrivals' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.newArrivals')}</span>
                        {activeNavLink === 'new_arrivals' && <span className="w-2 h-2 rounded-full bg-[#204a2c]" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => handleNavClick('shop')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'shop' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.shop')}</span>
                        {activeNavLink === 'shop' && <span className="w-2 h-2 rounded-full bg-[#204a2c]" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => handleNavClick('best_sellers')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'best_sellers' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.bestSellers')}</span>
                        {activeNavLink === 'best_sellers' && <span className="w-2 h-2 rounded-full bg-[#204a2c]" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => handleNavClick('about')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'about' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.about')}</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => handleNavClick('contact')}
                        className={`w-full min-h-[44px] py-2.5 px-2 rounded-lg text-left text-sm font-medium flex items-center justify-between ${FOCUS_RING} ${
                            activeNavLink === 'contact' ? 'text-stone-950 font-bold bg-stone-50' : 'text-stone-700'
                        }`}
                    >
                        <span>{t('nav.contact')}</span>
                    </button>

                    <div className="pt-2 border-t border-stone-200">
                        <button
                            type="button"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                setIsFlowchartOpen(!isFlowchartOpen);
                            }}
                            className={`w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold flex items-center justify-between ${FOCUS_RING}`}
                        >
                            <span className="flex items-center gap-2">
                                <GitFork className="w-4 h-4 text-stone-700" aria-hidden="true" />
                                {t('nav.systemArchitecture')}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-stone-700" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
