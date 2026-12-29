import React, { useState, useEffect } from 'react';
import {
    X,
    ShoppingCart,
    Check,
    Scale,
    ShieldCheck,
    Truck,
    Ruler,
    ChevronRight,
    CreditCard,
    Wallet,
    Banknote,
    RotateCcw
} from 'lucide-react';
import { formatRupiah, getProductPhoto, getPaymentMethods } from '../utils';
import { useLanguage } from '../i18n/LanguageContext';
import {
    getLocalizedCategoryName,
    getLocalizedProductName,
    getLocalizedProductDesc,
    getLocalizedColorName,
} from '../i18n/catalogTranslations';

const TOP_SIZE_CHART = [
    { size: 'S', ld: '48 cm', chest: '96 cm', pb: '68 cm', pt: '58 cm', height: '155-165 cm', weight: '48-56 kg' },
    { size: 'M', ld: '51 cm', chest: '102 cm', pb: '70 cm', pt: '60 cm', height: '165-172 cm', weight: '57-65 kg' },
    { size: 'L', ld: '54 cm', chest: '108 cm', pb: '72 cm', pt: '62 cm', height: '170-178 cm', weight: '66-74 kg' },
    { size: 'XL', ld: '57 cm', chest: '114 cm', pb: '74 cm', pt: '63 cm', height: '175-183 cm', weight: '75-84 kg' },
    { size: 'XXL', ld: '60 cm', chest: '120 cm', pb: '76 cm', pt: '64 cm', height: '180-188 cm', weight: '85-95 kg' },
];

const BOTTOM_SIZE_CHART = [
    { size: 'S', waistNo: '28-29', waist: '74-76 cm', thigh: '56 cm', length: '97 cm', hem: '16 cm', height: '155-165 cm', weight: '48-56 kg' },
    { size: 'M', waistNo: '30-31', waist: '79-81 cm', thigh: '58 cm', length: '99 cm', hem: '17 cm', height: '165-172 cm', weight: '57-65 kg' },
    { size: 'L', waistNo: '32-33', waist: '84-86 cm', thigh: '60 cm', length: '101 cm', hem: '18 cm', height: '170-178 cm', weight: '66-74 kg' },
    { size: 'XL', waistNo: '34-35', waist: '89-91 cm', thigh: '63 cm', length: '103 cm', hem: '19 cm', height: '175-183 cm', weight: '75-84 kg' },
    { size: 'XXL', waistNo: '36-37', waist: '94-96 cm', thigh: '66 cm', length: '104 cm', hem: '20 cm', height: '180-188 cm', weight: '85-95 kg' },
];

const FOCUS_RING =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:ring-offset-1';

export default function ProductDetailModal({ product, isOpen, onClose, onAddToCart }) {
    const { lang, t } = useLanguage();
    const paymentMethods = getPaymentMethods(lang);

    const rawCategoryName =
        product?.category?.nama_kategori ||
        product?.kategori?.nama_kategori ||
        product?.nama_kategori ||
        '';
    const categoryName = rawCategoryName
        ? getLocalizedCategoryName(rawCategoryName, lang)
        : t('productDetail.fallbackCategory');

    const isBottomCategory =
        rawCategoryName.toLowerCase().includes('celana') ||
        rawCategoryName.toLowerCase().includes('bawahan') ||
        (product?.nama_produk || '').toLowerCase().includes('celana');

    const availableSizes =
        Array.isArray(product?.ukuran) && product.ukuran.length > 0
            ? product.ukuran
            : ['S', 'M', 'L', 'XL', 'XXL'];

    const availableColors =
        Array.isArray(product?.warna) && product.warna.length > 0
            ? product.warna
            : [{ nama: 'Warna Utama', hex: '#1e293b' }];

    const [selectedSize, setSelectedSize] = useState(availableSizes[0] || 'L');
    const [selectedColor, setSelectedColor] = useState(availableColors[0] || null);
    const [activePhoto, setActivePhoto] = useState(
        product ? getProductPhoto(product.nama_produk) : ''
    );
    const [qty, setQty] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [sizeGuideTab, setSizeGuideTab] = useState('chart'); // 'chart' | 'fit'

    useEffect(() => {
        if (product) {
            const firstColor =
                Array.isArray(product.warna) && product.warna.length > 0 ? product.warna[0] : null;
            const firstSize =
                Array.isArray(product.ukuran) && product.ukuran.length > 0
                    ? product.ukuran[0]
                    : 'L';

            setSelectedColor(firstColor);
            setSelectedSize(firstSize);
            setQty(1);
            setIsAdded(false);
            setShowSizeGuide(false);
            setSizeGuideTab('chart');

            if (firstColor && firstColor.foto) {
                setActivePhoto(firstColor.foto);
            } else {
                setActivePhoto(getProductPhoto(product.nama_produk));
            }
        }
    }, [product]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (showSizeGuide) {
                    setShowSizeGuide(false);
                } else {
                    onClose();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, showSizeGuide, onClose]);

    if (!isOpen || !product) return null;

    const displayName = getLocalizedProductName(product.nama_produk, lang);
    const displayDesc = getLocalizedProductDesc(product, lang);
    const selectedColorDisplay = selectedColor
        ? getLocalizedColorName(selectedColor.nama, lang)
        : '-';

    const handleSelectColor = (color) => {
        setSelectedColor(color);
        if (color.foto) {
            setActivePhoto(color.foto);
        } else {
            setActivePhoto(getProductPhoto(product.nama_produk));
        }
    };

    const handleAddToCart = () => {
        onAddToCart(product, qty, {
            size: selectedSize,
            color: selectedColor?.nama || null,
            colorHex: selectedColor?.hex || null,
            photo: activePhoto || getProductPhoto(product.nama_produk),
        });
        setIsAdded(true);
        setTimeout(() => {
            setIsAdded(false);
            onClose();
        }, 700);
    };

    const isOutOfStock = product.stok <= 0;
    const sizeChartRows = isBottomCategory ? BOTTOM_SIZE_CHART : TOP_SIZE_CHART;

    return (
        <div
            data-lenis-prevent
            className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/60 backdrop-blur-sm"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    if (showSizeGuide) setShowSizeGuide(false);
                    else onClose();
                }
            }}
        >
            <div className="min-h-full flex items-start sm:items-center justify-center px-3 sm:px-6 py-6 sm:py-10">
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="product-detail-title"
                    className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-stone-300 overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-stone-200 bg-[#faf9f6]">
                        <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                            <span className="px-2.5 py-1 rounded-md bg-[#f2f7f4] text-[#204a2c] border border-[#204a2c]/30 text-xs font-bold">
                                {categoryName}
                            </span>
                            <span className="text-xs font-medium text-stone-600">
                                {t('productDetail.headerSubtitle')}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t('productDetail.closeAria')}
                            className={`w-11 h-11 -mr-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 flex items-center justify-center transition-colors shrink-0 ${FOCUS_RING}`}
                            title={t('productDetail.closeTitle')}
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-5 sm:p-7 space-y-7 max-h-[82vh] overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            {/* Kolom Foto */}
                            <div className="md:col-span-5 space-y-3">
                                <div className="aspect-[4/5] bg-white rounded-xl overflow-hidden relative border border-stone-300 p-4 flex items-center justify-center group">
                                    <img
                                        key={activePhoto}
                                        src={activePhoto}
                                        alt={displayName}
                                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                                    />

                                    {selectedColor && (
                                        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-xs font-semibold bg-white/95 text-stone-900 border border-stone-300 flex items-center gap-1.5 shadow-sm">
                                            <span
                                                className="w-3 h-3 rounded-full border border-stone-400 shrink-0"
                                                style={{ backgroundColor: selectedColor.hex || '#ccc' }}
                                            />
                                            <span>{selectedColorDisplay}</span>
                                        </div>
                                    )}
                                </div>

                                {availableColors.length > 1 && (
                                    <div className="flex items-center justify-center gap-1 flex-wrap">
                                        <span className="text-xs font-medium text-stone-600 mr-1">
                                            {t('productDetail.variantLabel')}
                                        </span>
                                        {availableColors.map((color, idx) => {
                                            const isSelected = selectedColor?.nama === color.nama;
                                            const colorLabel = getLocalizedColorName(color.nama, lang);
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => handleSelectColor(color)}
                                                    aria-label={t('productDetail.chooseColorAria', { name: colorLabel })}
                                                    aria-pressed={isSelected}
                                                    title={colorLabel}
                                                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${FOCUS_RING}`}
                                                >
                                                    <span
                                                        className={`w-7 h-7 rounded-full border-2 block transition-transform ${
                                                            isSelected
                                                                ? 'border-[#204a2c] ring-2 ring-[#204a2c]/30 scale-110'
                                                                : 'border-stone-400 hover:scale-105'
                                                        }`}
                                                        style={{ backgroundColor: color.hex }}
                                                    />
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Kolom Informasi Pembelian & Varian */}
                            <div className="md:col-span-7 flex flex-col justify-between space-y-5">
                                <div className="space-y-4">
                                    <div>
                                        <h2
                                            id="product-detail-title"
                                            className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug font-sans"
                                        >
                                            {displayName}
                                        </h2>
                                        <div className="mt-2.5 p-3.5 rounded-xl bg-[#faf9f6] border border-stone-200 flex items-baseline justify-between gap-3 flex-wrap">
                                            <span className="text-2xl font-extrabold text-[#204a2c] tracking-tight">
                                                {formatRupiah(product.harga)}
                                            </span>
                                            <span
                                                className={`text-xs font-semibold ${
                                                    isOutOfStock ? 'text-rose-700' : 'text-stone-700'
                                                }`}
                                            >
                                                {isOutOfStock
                                                    ? t('productDetail.outOfStock')
                                                    : t('productDetail.availableStock', { count: product.stok })}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-y border-stone-200 py-3 space-y-2.5 text-xs">
                                        <div className="grid grid-cols-12 gap-2 items-start">
                                            <span className="col-span-4 text-stone-600 font-medium">
                                                {t('productDetail.shippingLabel')}
                                            </span>
                                            <div className="col-span-8 text-stone-900 space-y-0.5">
                                                <div className="font-semibold flex items-center gap-1.5 text-[#204a2c]">
                                                    <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                                    <span>{t('productDetail.shippingFree')}</span>
                                                </div>
                                                <span className="text-stone-600 block">
                                                    {t('productDetail.shippingWeight', { weight: product.berat || 0 })}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-12 gap-2 items-start">
                                            <span className="col-span-4 text-stone-600 font-medium">
                                                {t('productDetail.paymentLabel')}
                                            </span>
                                            <div className="col-span-8 text-stone-800 space-y-1">
                                                <div className="flex flex-wrap gap-1.5">
                                                    <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-300 font-medium text-stone-800">
                                                        {t('productDetail.paymentBank')}
                                                    </span>
                                                    <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-300 font-medium text-stone-800">
                                                        {t('productDetail.paymentWallet')}
                                                    </span>
                                                    <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-300 font-medium text-stone-800">
                                                        {t('productDetail.paymentCod')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-12 gap-2 items-start">
                                            <span className="col-span-4 text-stone-600 font-medium">
                                                {t('productDetail.protectionLabel')}
                                            </span>
                                            <div className="col-span-8 text-stone-800 flex items-center gap-1.5">
                                                <ShieldCheck className="w-3.5 h-3.5 text-[#204a2c] shrink-0" aria-hidden="true" />
                                                <span>{t('productDetail.protectionText')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 1. PEMILIHAN WARNA */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-bold text-stone-800">
                                                {t('productDetail.colorLabel')}
                                            </span>
                                            <span className="text-xs font-semibold text-[#204a2c]">
                                                {selectedColorDisplay}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {availableColors.map((color, index) => {
                                                const isSelected = selectedColor?.nama === color.nama;
                                                const colorLabel = getLocalizedColorName(color.nama, lang);
                                                return (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() => handleSelectColor(color)}
                                                        aria-pressed={isSelected}
                                                        className={`min-h-[44px] px-3 py-2 rounded-lg text-xs flex items-center gap-2 transition-colors cursor-pointer ${FOCUS_RING} ${
                                                            isSelected
                                                                ? 'border-2 border-[#204a2c] bg-[#f2f7f4] text-[#204a2c] font-bold'
                                                                : 'border border-[#78716c] bg-white text-stone-800 hover:bg-stone-50 font-medium'
                                                        }`}
                                                    >
                                                        <span
                                                            className="w-3.5 h-3.5 rounded-full border border-stone-400 shrink-0"
                                                            style={{ backgroundColor: color.hex }}
                                                        />
                                                        <span>{colorLabel}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* 2. PEMILIHAN UKURAN + PANDUAN UKURAN */}
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <div className="text-xs font-bold text-stone-800">
                                                {t('productDetail.sizeLabel')}{' '}
                                                <span className="text-[#204a2c] font-bold">
                                                    {selectedSize}
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setShowSizeGuide(true)}
                                                className={`min-h-[44px] px-2 -mr-2 inline-flex items-center gap-1 text-xs font-semibold text-[#204a2c] hover:text-[#15351e] rounded-lg transition-colors cursor-pointer ${FOCUS_RING}`}
                                            >
                                                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span className="underline underline-offset-4">
                                                    {t('productDetail.sizeGuideBtn')}
                                                </span>
                                                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-5 gap-2">
                                            {availableSizes.map((size) => {
                                                const isSelected = selectedSize === size;
                                                return (
                                                    <button
                                                        key={size}
                                                        type="button"
                                                        onClick={() => setSelectedSize(size)}
                                                        aria-pressed={isSelected}
                                                        className={`min-h-[44px] py-2 text-center rounded-lg text-xs transition-colors cursor-pointer ${FOCUS_RING} ${
                                                            isSelected
                                                                ? 'border-2 border-[#204a2c] bg-[#f2f7f4] text-[#204a2c] font-bold'
                                                                : 'border border-[#78716c] bg-white text-stone-800 hover:bg-stone-50 font-semibold'
                                                        }`}
                                                    >
                                                        {size}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {!isOutOfStock && (
                                    <div className="pt-4 border-t border-stone-200 space-y-3">
                                        <div className="flex items-center justify-between gap-4">
                                            <span className="text-xs font-bold text-stone-800">
                                                {t('productDetail.quantityLabel')}
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center border border-[#78716c] rounded-lg overflow-hidden bg-white">
                                                    <button
                                                        type="button"
                                                        onClick={() => setQty(Math.max(1, qty - 1))}
                                                        aria-label={t('productDetail.decreaseQtyAria')}
                                                        className={`w-11 h-11 flex items-center justify-center text-stone-800 hover:bg-stone-100 text-base font-bold cursor-pointer ${FOCUS_RING}`}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-10 text-center text-sm font-bold text-stone-900">
                                                        {qty}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setQty(Math.min(product.stok, qty + 1))}
                                                        aria-label={t('productDetail.increaseQtyAria')}
                                                        className={`w-11 h-11 flex items-center justify-center text-stone-800 hover:bg-stone-100 text-base font-bold cursor-pointer ${FOCUS_RING}`}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <span className="text-xs text-stone-600">
                                                    {t('productDetail.stockLeft', { count: product.stok })}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleAddToCart}
                                            className={`w-full min-h-[48px] py-3 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer ${FOCUS_RING} ${
                                                isAdded
                                                    ? 'bg-[#15351e] text-emerald-100'
                                                    : 'bg-[#204a2c] hover:bg-[#15351e] text-white'
                                            }`}
                                        >
                                            {isAdded ? (
                                                <>
                                                    <Check className="w-4 h-4" aria-hidden="true" />
                                                    <span>{t('productDetail.addedToCartSuccess')}</span>
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                                                    <span>
                                                        {t('productDetail.addToCartBtn')} &bull; {formatRupiah(product.harga * qty)}
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* SPESIFIKASI PRODUK */}
                        <div className="border border-stone-300 rounded-xl overflow-hidden">
                            <div className="px-4 sm:px-5 py-3 bg-[#faf9f6] border-b border-stone-200">
                                <h3 className="text-sm font-bold text-stone-900">
                                    {t('productDetail.specsTitle')}
                                </h3>
                            </div>
                            <div className="divide-y divide-stone-200 text-xs sm:text-sm bg-white">
                                <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5">
                                    <span className="col-span-5 sm:col-span-4 text-stone-600">{t('productDetail.specCategory')}</span>
                                    <span className="col-span-7 sm:col-span-8 font-semibold text-[#204a2c]">
                                        {categoryName}
                                    </span>
                                </div>
                                <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5">
                                    <span className="col-span-5 sm:col-span-4 text-stone-600">{t('productDetail.specStock')}</span>
                                    <span className="col-span-7 sm:col-span-8 text-stone-900 font-medium">
                                        {t('productDetail.specStockUnit', { count: product.stok })}
                                    </span>
                                </div>
                                <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5">
                                    <span className="col-span-5 sm:col-span-4 text-stone-600">{t('productDetail.specWeight')}</span>
                                    <span className="col-span-7 sm:col-span-8 text-stone-900 font-medium flex items-center gap-1.5">
                                        <Scale className="w-3.5 h-3.5 text-stone-600" aria-hidden="true" />
                                        {t('productDetail.specWeightUnit', { weight: product.berat || 0 })}
                                    </span>
                                </div>
                                <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5">
                                    <span className="col-span-5 sm:col-span-4 text-stone-600">{t('productDetail.specSizes')}</span>
                                    <span className="col-span-7 sm:col-span-8 text-stone-900 font-medium">
                                        {availableSizes.join(', ')}
                                    </span>
                                </div>
                                <div className="grid grid-cols-12 px-4 sm:px-5 py-2.5">
                                    <span className="col-span-5 sm:col-span-4 text-stone-600">{t('productDetail.specColors')}</span>
                                    <span className="col-span-7 sm:col-span-8 text-stone-900 font-medium">
                                        {availableColors.map((c) => getLocalizedColorName(c.nama, lang)).join(', ')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* DESKRIPSI PRODUK & PEMBAYARAN */}
                        <div className="border border-stone-300 rounded-xl overflow-hidden">
                            <div className="px-4 sm:px-5 py-3 bg-[#faf9f6] border-b border-stone-200">
                                <h3 className="text-sm font-bold text-stone-900">
                                    {t('productDetail.descTitle')}
                                </h3>
                            </div>

                            <div className="p-4 sm:p-5 space-y-5 text-xs sm:text-sm text-stone-700 leading-relaxed bg-white">
                                <p className="whitespace-pre-line">{displayDesc}</p>

                                <div className="pt-4 border-t border-stone-200 space-y-3">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                                        {t('productDetail.paymentSupportedTitle')}
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                                        <div className="p-3 rounded-lg bg-[#faf9f6] border border-stone-300 space-y-1">
                                            <div className="font-bold text-stone-900 flex items-center gap-1.5">
                                                <Banknote className="w-4 h-4 text-[#204a2c]" aria-hidden="true" />
                                                <span>{t('productDetail.paymentBank')}</span>
                                            </div>
                                            <p className="text-stone-600 leading-snug">
                                                {paymentMethods.transfer.desc}. {t('productDetail.paymentBankDescSuffix')}
                                            </p>
                                        </div>

                                        <div className="p-3 rounded-lg bg-[#faf9f6] border border-stone-300 space-y-1">
                                            <div className="font-bold text-stone-900 flex items-center gap-1.5">
                                                <Wallet className="w-4 h-4 text-[#204a2c]" aria-hidden="true" />
                                                <span>{t('productDetail.paymentWallet')}</span>
                                            </div>
                                            <p className="text-stone-600 leading-snug">
                                                {paymentMethods.ewallet.desc}. {t('productDetail.paymentWalletDescSuffix')}
                                            </p>
                                        </div>

                                        <div className="p-3 rounded-lg bg-[#faf9f6] border border-stone-300 space-y-1">
                                            <div className="font-bold text-stone-900 flex items-center gap-1.5">
                                                <CreditCard className="w-4 h-4 text-[#204a2c]" aria-hidden="true" />
                                                <span>{t('productDetail.paymentCod')}</span>
                                            </div>
                                            <p className="text-stone-600 leading-snug">
                                                {paymentMethods.cod.desc}. {t('productDetail.paymentCodDescSuffix')}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div className="flex items-start gap-2 text-xs text-stone-600">
                                        <RotateCcw className="w-4 h-4 text-[#204a2c] shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{t('productDetail.sizeExchangeNote')}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowSizeGuide(true)}
                                        className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-lg border border-[#204a2c] text-[#204a2c] hover:bg-[#f2f7f4] text-xs font-semibold transition-colors cursor-pointer ${FOCUS_RING}`}
                                    >
                                        {t('productDetail.viewSizeTableBtn')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SUB-MODAL PANDUAN UKURAN */}
            {showSizeGuide && (
                <div
                    className="fixed inset-0 z-[60] overflow-y-auto bg-stone-950/65 flex items-start sm:items-center justify-center px-3 sm:px-6 py-8 sm:py-12"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setShowSizeGuide(false);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="size-guide-title"
                        className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-stone-300 overflow-hidden"
                    >
                        <div className="px-5 sm:px-6 pt-5 pb-4 bg-[#faf9f6] border-b border-stone-200 flex items-center justify-between gap-3">
                            <div>
                                <h3
                                    id="size-guide-title"
                                    className="text-base sm:text-lg font-bold text-stone-900"
                                >
                                    {t('productDetail.sizeGuideTitle', {
                                        group: isBottomCategory
                                            ? t('productDetail.sizeGuideBottom')
                                            : t('productDetail.sizeGuideTop'),
                                    })}
                                </h3>
                                <p className="text-xs text-stone-600 mt-0.5">
                                    {t('productDetail.sizeGuideSubtitle', { name: displayName })}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowSizeGuide(false)}
                                aria-label={t('productDetail.closeSizeGuideAria')}
                                className={`w-11 h-11 -mr-2 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 flex items-center justify-center transition-colors ${FOCUS_RING}`}
                            >
                                <X className="w-5 h-5" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 px-5 sm:px-6 bg-[#faf9f6] border-b border-stone-200 gap-6">
                            <button
                                type="button"
                                onClick={() => setSizeGuideTab('chart')}
                                className={`min-h-[44px] py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${FOCUS_RING} ${
                                    sizeGuideTab === 'chart'
                                        ? 'border-[#204a2c] text-stone-900'
                                        : 'border-transparent text-stone-600 hover:text-stone-900'
                                }`}
                            >
                                {t('productDetail.tabChart')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setSizeGuideTab('fit')}
                                className={`min-h-[44px] py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${FOCUS_RING} ${
                                    sizeGuideTab === 'fit'
                                        ? 'border-[#204a2c] text-stone-900'
                                        : 'border-transparent text-stone-600 hover:text-stone-900'
                                }`}
                            >
                                {t('productDetail.tabFit')}
                            </button>
                        </div>

                        <div className="p-5 sm:p-6 space-y-4">
                            {sizeGuideTab === 'chart' ? (
                                <>
                                    <div className="overflow-x-auto border border-stone-300 rounded-xl">
                                        {isBottomCategory ? (
                                            <table className="w-full text-xs text-left">
                                                <thead className="bg-[#faf9f6] border-b border-stone-200 text-stone-800">
                                                    <tr>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colSize')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colWaistNo')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colWaist')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colThigh')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colLength')}</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-stone-200 text-stone-800">
                                                    {BOTTOM_SIZE_CHART.map((row) => {
                                                        const active = selectedSize === row.size;
                                                        return (
                                                            <tr
                                                                key={row.size}
                                                                className={active ? 'bg-[#f2f7f4] text-[#204a2c] font-bold' : ''}
                                                            >
                                                                <td className="py-2.5 px-3">
                                                                    {row.size}
                                                                    {active && t('productDetail.selectedSuffix')}
                                                                </td>
                                                                <td className="py-2.5 px-3">{row.waistNo}</td>
                                                                <td className="py-2.5 px-3">{row.waist}</td>
                                                                <td className="py-2.5 px-3">{row.thigh}</td>
                                                                <td className="py-2.5 px-3">{row.length}</td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <table className="w-full text-xs text-left">
                                                <thead className="bg-[#faf9f6] border-b border-stone-200 text-stone-800">
                                                    <tr>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colSize')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colChestWidth')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colChestCirc')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colBodyLength')}</th>
                                                        <th className="py-2.5 px-3 font-bold">{t('productDetail.colSleeveLength')}</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-stone-200 text-stone-800">
                                                    {TOP_SIZE_CHART.map((row) => {
                                                        const active = selectedSize === row.size;
                                                        return (
                                                            <tr
                                                                key={row.size}
                                                                className={active ? 'bg-[#f2f7f4] text-[#204a2c] font-bold' : ''}
                                                            >
                                                                <td className="py-2.5 px-3">
                                                                    {row.size}
                                                                    {active && t('productDetail.selectedSuffix')}
                                                                </td>
                                                                <td className="py-2.5 px-3">{row.ld}</td>
                                                                <td className="py-2.5 px-3">{row.chest}</td>
                                                                <td className="py-2.5 px-3">{row.pb}</td>
                                                                <td className="py-2.5 px-3">{row.pt}</td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        )}
                                    </div>
                                    <p className="text-xs text-stone-600 leading-relaxed">
                                        {t('productDetail.sizeNote')}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <div className="overflow-x-auto border border-stone-300 rounded-xl">
                                        <table className="w-full text-xs text-left">
                                            <thead className="bg-[#faf9f6] border-b border-stone-200 text-stone-800">
                                                <tr>
                                                    <th className="py-2.5 px-3 font-bold">{t('productDetail.colSize')}</th>
                                                    <th className="py-2.5 px-3 font-bold">{t('productDetail.colHeight')}</th>
                                                    <th className="py-2.5 px-3 font-bold">{t('productDetail.colWeight')}</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-stone-200 text-stone-800">
                                                {sizeChartRows.map((row) => {
                                                    const active = selectedSize === row.size;
                                                    return (
                                                        <tr
                                                            key={row.size}
                                                            className={active ? 'bg-[#f2f7f4] text-[#204a2c] font-bold' : ''}
                                                        >
                                                            <td className="py-2.5 px-3">
                                                                {row.size}
                                                                {active && t('productDetail.selectedSuffix')}
                                                            </td>
                                                            <td className="py-2.5 px-3">{row.height}</td>
                                                            <td className="py-2.5 px-3">{row.weight}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="p-3.5 rounded-xl bg-[#faf9f6] border border-stone-200 text-xs text-stone-700 space-y-1.5">
                                        <span className="font-bold text-stone-900 block">
                                            {t('productDetail.measureTitle')}
                                        </span>
                                        {isBottomCategory ? (
                                            <ul className="list-disc pl-4 space-y-1">
                                                <li><strong>{t('productDetail.measureBottom1Label')}</strong> {t('productDetail.measureBottom1Desc')}</li>
                                                <li><strong>{t('productDetail.measureBottom2Label')}</strong> {t('productDetail.measureBottom2Desc')}</li>
                                                <li><strong>{t('productDetail.measureBottom3Label')}</strong> {t('productDetail.measureBottom3Desc')}</li>
                                            </ul>
                                        ) : (
                                            <ul className="list-disc pl-4 space-y-1">
                                                <li><strong>{t('productDetail.measureTop1Label')}</strong> {t('productDetail.measureTop1Desc')}</li>
                                                <li><strong>{t('productDetail.measureTop2Label')}</strong> {t('productDetail.measureTop2Desc')}</li>
                                                <li><strong>{t('productDetail.measureTop3Label')}</strong> {t('productDetail.measureTop3Desc')}</li>
                                            </ul>
                                        )}
                                    </div>
                                </>
                            )}

                            <div className="flex justify-end pt-1">
                                <button
                                    type="button"
                                    onClick={() => setShowSizeGuide(false)}
                                    className={`min-h-[44px] px-5 py-2.5 rounded-lg bg-[#204a2c] hover:bg-[#15351e] text-white text-xs font-semibold transition-colors ${FOCUS_RING}`}
                                >
                                    {t('productDetail.understandCloseBtn')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
