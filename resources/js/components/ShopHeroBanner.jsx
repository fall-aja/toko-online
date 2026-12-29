import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCategoryName } from '../i18n/catalogTranslations';
import { useSmoothScroll } from '../motion/SmoothScrollContext';
import ScrollRevealWords from './ScrollRevealWords';

const FOCUS_RING =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b88a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17130f]';

/**
 * Hero banner toko fashion bergaya premium dark-luxury di dalam container utama,
 * dengan grid 2 kolom seimbang, tipografi Playfair Display, foto rasio 1:1 di kanan,
 * CTA fungsional dengan efek hover halus, dan dukungan dwi-bahasa (IND/ING).
 */
export default function ShopHeroBanner({
    categories = [],
    selectedCategory = null,
    onResetToAll,
    onShopNow,
}) {
    const { lang, t } = useLanguage();
    const { scrollToTarget } = useSmoothScroll();

    const activeCategory = categories.find(
        (cat) => cat.id_kategori === selectedCategory || cat.category_id === selectedCategory
    );

    const activeCategoryName = activeCategory
        ? getLocalizedCategoryName(activeCategory.nama_kategori, lang)
        : null;

    const scrollToCatalog = () => {
        scrollToTarget('#catalog-section', { offset: -96 });
    };

    const handleShopNowClick = () => {
        if (onShopNow) {
            onShopNow();
        }
        scrollToCatalog();
    };

    const handleExploreClick = () => {
        if (onResetToAll) {
            onResetToAll();
        }
        scrollToCatalog();
    };

    return (
        <section
            aria-label={t('hero.ariaLabel')}
            className="w-full mb-8 sm:mb-10"
        >
            <div className="relative overflow-hidden rounded-[32px] bg-[#17130f] border border-[#2c241c] shadow-[0_24px_60px_-20px_rgba(23,19,15,0.48)] px-6 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-14">
                {/* Radial glow cokelat keemasan tipis di tengah */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(ellipse_62%_78%_at_50%_50%,rgba(196,154,102,0.16)_0%,rgba(23,19,15,0.45)_55%,rgba(23,19,15,0.92)_100%)] pointer-events-none"
                />

                {/* Garis highlight tipis di tepi atas kartu */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b88a]/30 to-transparent pointer-events-none"
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 sm:gap-10 lg:gap-12">
                    {/* Kolom kiri: Blok teks menempel kiri dengan spacing 16 / 20 / 28px */}
                    <div className="w-full justify-self-start flex flex-col items-start">
                        <div className="flex items-center gap-3">
                            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] sm:tracking-[0.26em] text-[#d9b88a] whitespace-nowrap">
                                {t('hero.eyebrow')}
                            </span>
                            <span
                                aria-hidden="true"
                                className="h-px w-14 sm:w-24 bg-gradient-to-r from-[#d9b88a]/75 to-transparent"
                            />
                        </div>

                        <h1 className="mt-4 font-playfair text-[30px] sm:text-[44px] lg:text-[52px] tracking-tight leading-[1.08]">
                            <ScrollRevealWords
                                text={t('hero.titleLine1')}
                                className="block font-bold text-white"
                                triggerStart="top 96%"
                            />
                            <ScrollRevealWords
                                text={t('hero.titleLine2')}
                                className="block font-semibold italic text-[#d9b88a] mt-1"
                                delay={0.14}
                                triggerStart="top 96%"
                            />
                        </h1>

                        <p className="mt-5 text-sm sm:text-[15px] text-[#d8cfc4] max-w-[440px] leading-relaxed">
                            {t('hero.subtitle')}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
                            <button
                                type="button"
                                onClick={handleShopNowClick}
                                className={`group h-[46px] px-4 sm:px-6 rounded-full bg-[#f5efe6] hover:bg-white text-[#17130f] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 shadow-sm ${FOCUS_RING}`}
                            >
                                <span>{t('hero.shopNow')}</span>
                                <ArrowRight
                                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </button>

                            <button
                                type="button"
                                onClick={handleExploreClick}
                                className={`h-[46px] px-4 sm:px-6 rounded-full bg-transparent hover:bg-white/[0.08] text-[#f5efe6] border border-[#d9b88a]/40 hover:border-[#d9b88a]/75 text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 ${FOCUS_RING}`}
                            >
                                {t('hero.exploreCollection')}
                            </button>
                        </div>

                        {activeCategoryName && (
                            <nav
                                aria-label={t('hero.breadcrumbAria')}
                                className="mt-5 pt-4 border-t border-[#d9b88a]/20 flex items-center gap-1.5 text-xs text-[#d8cfc4] flex-wrap w-full"
                            >
                                <button
                                    type="button"
                                    onClick={onResetToAll}
                                    className={`min-h-[36px] px-1.5 -ml-1.5 inline-flex items-center font-medium hover:text-white rounded transition-colors ${FOCUS_RING}`}
                                >
                                    {t('hero.home')}
                                </button>
                                <ChevronRight className="w-3.5 h-3.5 text-[#d9b88a] shrink-0" aria-hidden="true" />
                                <button
                                    type="button"
                                    onClick={onResetToAll}
                                    className={`min-h-[36px] px-1.5 inline-flex items-center font-medium hover:text-white rounded transition-colors ${FOCUS_RING}`}
                                >
                                    {t('hero.catalog')}
                                </button>
                                <ChevronRight className="w-3.5 h-3.5 text-[#d9b88a] shrink-0" aria-hidden="true" />
                                <span className="font-bold text-[#d9b88a]">
                                    {activeCategoryName}
                                </span>
                                <button
                                    type="button"
                                    onClick={onResetToAll}
                                    className={`ml-2 min-h-[36px] px-2.5 py-1 rounded-full border border-[#d9b88a]/45 bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors ${FOCUS_RING}`}
                                >
                                    {t('hero.showAll')}
                                </button>
                            </nav>
                        )}
                    </div>

                    {/* Kolom kanan: Foto model rasio tetap 1:1 menempel kanan */}
                    <div className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[316px] aspect-square mx-auto lg:mx-0 lg:justify-self-end rounded-[20px] overflow-hidden border border-[#d9b88a]/25 bg-[#ebe2d5] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)] relative">
                        <img
                            src="/images/banner/hero-fashion-model.jpg"
                            alt={t('hero.modelAlt')}
                            width={900}
                            height={900}
                            fetchpriority="high"
                            className="w-full h-full object-cover object-top"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/15 pointer-events-none"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
