import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import OrderHistory from './components/OrderHistory';
import AuthModal from './components/AuthModal';
import FlowchartModal from './components/FlowchartModal';
import AboutModal from './components/AboutModal';
import ContactModal from './components/ContactModal';
import WishlistModal from './components/WishlistModal';
import ShopHeroBanner from './components/ShopHeroBanner';
import Footer from './components/Footer';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SmoothScrollProvider, useSmoothScroll } from './motion/SmoothScrollContext';
import { Loader2, AlertCircle } from 'lucide-react';

function MainAppContent() {
    const { t } = useLanguage();
    const { scrollToTarget, scrollToTop, setScrollPaused, refreshScrollTriggers } = useSmoothScroll();

    // State management
    const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'orders'
    const [currentUser, setCurrentUser] = useState(null);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeNavLink, setActiveNavLink] = useState('home');
    const [catalogSortBy, setCatalogSortBy] = useState('newest');

    // Cart State with localStorage persistence
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem('toko_online_cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Wishlist State with localStorage persistence
    const [wishlistIds, setWishlistIds] = useState(() => {
        try {
            const saved = localStorage.getItem('toko_online_wishlist');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Modals
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [latestTransaction, setLatestTransaction] = useState(null);
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authInitialMode, setAuthInitialMode] = useState('profile');
    const [isFlowchartOpen, setIsFlowchartOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);

    // Loading & Network States
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasLoadError, setHasLoadError] = useState(false);

    // Save cart to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('toko_online_cart', JSON.stringify(cartItems));
        } catch (e) {
            console.error('Failed to save cart:', e);
        }
    }, [cartItems]);

    // Save wishlist to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('toko_online_wishlist', JSON.stringify(wishlistIds));
        } catch (e) {
            console.error('Failed to save wishlist:', e);
        }
    }, [wishlistIds]);

    // Initial Fetch from Laravel API
    const fetchInitialData = async () => {
        setIsLoading(true);
        setHasLoadError(false);
        try {
            const response = await axios.get('/api/init');
            if (response.data && response.data.success) {
                setCurrentUser(response.data.user);
                setCategories(response.data.categories || []);
                setProducts(response.data.products || []);
                setTransactions(response.data.transactions || []);
            }
        } catch (err) {
            console.error('Error fetching initial data:', err);
            setHasLoadError(true);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialData();
    }, []);

    // Cart actions with Size and Color variant support
    const handleAddToCart = (product, qty = 1, options = {}) => {
        const selectedSize = options.size || (Array.isArray(product.ukuran) && product.ukuran.length > 0 ? product.ukuran[0] : null);
        const selectedColor = options.color || (Array.isArray(product.warna) && product.warna.length > 0 ? product.warna[0].nama : null);
        const selectedColorHex = options.colorHex || (Array.isArray(product.warna) && product.warna.length > 0 ? product.warna[0].hex : null);
        const selectedPhoto = options.photo || null;

        const cartKey = `${product.id_produk}_${selectedSize || 'none'}_${selectedColor || 'none'}`;

        setCartItems(prev => {
            const existingIndex = prev.findIndex(item => item.cartKey === cartKey || (!item.cartKey && item.id_produk === product.id_produk));
            if (existingIndex > -1) {
                const existing = prev[existingIndex];
                const newQty = Math.min(product.stok, existing.qty + qty);
                const updated = [...prev];
                updated[existingIndex] = {
                    ...existing,
                    cartKey,
                    selectedSize: existing.selectedSize || selectedSize,
                    selectedColor: existing.selectedColor || selectedColor,
                    selectedColorHex: existing.selectedColorHex || selectedColorHex,
                    selectedPhoto: existing.selectedPhoto || selectedPhoto,
                    qty: newQty,
                };
                return updated;
            } else {
                return [
                    ...prev,
                    {
                        ...product,
                        cartKey,
                        selectedSize,
                        selectedColor,
                        selectedColorHex,
                        selectedPhoto,
                        qty: Math.min(product.stok, qty),
                    }
                ];
            }
        });
    };

    const handleUpdateCartQty = (key, newQty) => {
        if (newQty <= 0) {
            handleRemoveCartItem(key);
            return;
        }
        setCartItems(prev => prev.map(item => {
            const itemKey = item.cartKey || item.id_produk;
            if (itemKey === key) {
                return { ...item, qty: Math.min(item.stok, newQty) };
            }
            return item;
        }));
    };

    const handleRemoveCartItem = (key) => {
        setCartItems(prev => prev.filter(item => {
            const itemKey = item.cartKey || item.id_produk;
            return itemKey !== key;
        }));
    };

    const handleClearCart = () => {
        setCartItems([]);
    };

    // Wishlist actions
    const handleToggleWishlist = (product) => {
        setWishlistIds(prev => {
            if (prev.includes(product.id_produk)) {
                return prev.filter(id => id !== product.id_produk);
            } else {
                return [...prev, product.id_produk];
            }
        });
    };

    const handleRemoveFromWishlist = (productId) => {
        setWishlistIds(prev => prev.filter(id => id !== productId));
    };

    // Checkout Flow
    const handleProceedCheckout = () => {
        if (!currentUser) {
            setIsCartOpen(false);
            setAuthInitialMode('login');
            setIsAuthOpen(true);
            return;
        }
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
    };

    const handleConfirmCheckout = async (payload) => {
        setIsSubmitting(true);
        try {
            const response = await axios.post('/api/checkout', payload);
            if (response.data && response.data.success) {
                setCartItems([]);
                setIsCheckoutOpen(false);
                setLatestTransaction(response.data.transaksi);
                setIsSuccessOpen(true);

                if (response.data.products) {
                    setProducts(response.data.products);
                }
                setTransactions(prev => [response.data.transaksi, ...prev]);

                return { success: true };
            } else {
                return {
                    success: false,
                    message: response.data.message || t('app.checkoutFail'),
                };
            }
        } catch (err) {
            const msg = err.response?.data?.message || err.message || t('app.orderFail');
            return { success: false, message: msg };
        } finally {
            setIsSubmitting(false);
        }
    };

    // User authentication
    const handleLogin = async (identifier, password) => {
        const response = await axios.post('/api/login', { identifier, password });
        if (response.data && response.data.success) {
            setCurrentUser(response.data.user);
            const trxRes = await axios.get(`/api/transaksi?user_id=${response.data.user.id_user}`);
            if (trxRes.data && trxRes.data.success) {
                setTransactions(trxRes.data.transactions);
            }
            return response.data;
        }
        return response.data;
    };

    const handleLogout = async () => {
        try {
            await axios.post('/api/logout');
        } catch (e) {
            console.error('Logout error:', e);
        }
        setCurrentUser(null);
        setTransactions([]);
    };

    const handleRegister = async (payload) => {
        const response = await axios.post('/api/register', payload);
        if (response.data && response.data.success) {
            setCurrentUser(response.data.user);
            setTransactions([]);
            return response.data;
        }
        return response.data;
    };

    const handleSwitchUser = async (userId) => {
        const response = await axios.post('/api/switch-user', { user_id: userId });
        if (response.data && response.data.success) {
            setCurrentUser(response.data.user);
            const trxRes = await axios.get(`/api/transaksi?user_id=${userId}`);
            if (trxRes.data && trxRes.data.success) {
                setTransactions(trxRes.data.transactions);
            }
        }
    };

    // Update Profile handler
    const handleUpdateProfile = async (payload) => {
        try {
            const data = {
                user_id: currentUser?.id_user,
                ...payload
            };
            const response = await axios.post('/api/profile', data);
            if (response.data && response.data.success) {
                setCurrentUser(response.data.user);
                return response.data;
            }
            return response.data;
        } catch (err) {
            const msg = err.response?.data?.message || err.message || t('app.profileSaveFail');
            return { success: false, message: msg };
        }
    };

    // Direct Buy from Wishlist
    const handleDirectBuy = (product) => {
        handleAddToCart(product, 1);
        setIsWishlistOpen(false);
        if (!currentUser) {
            setAuthInitialMode('login');
            setIsAuthOpen(true);
        } else {
            setIsCheckoutOpen(true);
        }
    };

    // Update order status
    const handleUpdateOrderStatus = async (orderId, newStatus) => {
        try {
            const res = await axios.patch(`/api/orders/${orderId}/status`, { status: newStatus });
            if (res.data && res.data.success) {
                const updated = res.data.order;
                setTransactions(prev => prev.map(tItem => (tItem.id_transaksi === orderId || tItem.order_id === orderId) ? updated : tItem));
                return { success: true };
            }
            return { success: false };
        } catch (e) {
            console.error('Error updating order status:', e);
            return { success: false, message: e.message };
        }
    };

    // Navbar navigation actions
    const handleNavigate = (key) => {
        if (key === 'new_arrivals') {
            setCatalogSortBy('newest');
            setActiveNavLink('new_arrivals');
            scrollToTarget('#catalog-section', { offset: -96 });
        } else if (key === 'best_sellers') {
            setCatalogSortBy('price_desc');
            setActiveNavLink('best_sellers');
            scrollToTarget('#catalog-section', { offset: -96 });
        }
    };

    const isAnyOverlayOpen = Boolean(
        selectedProduct ||
        isCartOpen ||
        isCheckoutOpen ||
        isSuccessOpen ||
        isAuthOpen ||
        isFlowchartOpen ||
        isAboutOpen ||
        isContactOpen ||
        isWishlistOpen
    );

    useEffect(() => {
        setScrollPaused(isAnyOverlayOpen);
    }, [isAnyOverlayOpen, setScrollPaused]);

    useEffect(() => {
        if (!isLoading) {
            refreshScrollTriggers();
        }
    }, [isLoading, activeTab, refreshScrollTriggers]);

    const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id_produk));

    return (
        <div className="min-h-screen flex flex-col bg-[#faf9f6] text-stone-900">
            {/* Top Navigation Bar */}
            <Navbar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                cartCount={cartCount}
                setIsCartOpen={setIsCartOpen}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                currentUser={currentUser}
                onLogout={handleLogout}
                setIsAuthOpen={setIsAuthOpen}
                setAuthInitialMode={setAuthInitialMode}
                isFlowchartOpen={isFlowchartOpen}
                setIsFlowchartOpen={setIsFlowchartOpen}
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                onNavigate={handleNavigate}
                activeNavLink={activeNavLink}
                setActiveNavLink={setActiveNavLink}
                onOpenAbout={() => setIsAboutOpen(true)}
                onOpenContact={() => setIsContactOpen(true)}
                onOpenWishlist={() => setIsWishlistOpen(true)}
                wishlistCount={wishlistIds.length}
                onSwitchUser={handleSwitchUser}
            />

            {/* Main Content Area */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12">
                {isLoading ? (
                    <div className="h-96 flex flex-col items-center justify-center text-stone-400">
                        <Loader2 className="w-10 h-10 animate-spin text-stone-900 mb-3" />
                        <p className="text-xs font-semibold text-stone-600">
                            {t('app.loading')}
                        </p>
                    </div>
                ) : hasLoadError ? (
                    <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 text-center max-w-md mx-auto my-12">
                        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-2" />
                        <h3 className="text-sm font-bold text-rose-900 mb-1">{t('app.dbErrorTitle')}</h3>
                        <p className="text-xs text-rose-700 mb-4">{t('app.dbErrorDesc')}</p>
                        <button
                            type="button"
                            onClick={fetchInitialData}
                            className="min-h-[44px] px-4 py-2 bg-rose-600 text-white rounded-full text-xs font-semibold hover:bg-rose-700 transition-colors"
                        >
                            {t('app.retryBtn')}
                        </button>
                    </div>
                ) : (
                    <>
                        {activeTab === 'catalog' ? (
                            <>
                                <ShopHeroBanner
                                    categories={categories}
                                    selectedCategory={selectedCategory}
                                    onResetToAll={() => {
                                        setSelectedCategory(null);
                                        setSearchQuery('');
                                        setActiveNavLink('home');
                                    }}
                                    onShopNow={() => {
                                        setActiveNavLink('shop');
                                    }}
                                />
                                <ProductCatalog
                                    products={products}
                                    categories={categories}
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                    onAddToCart={handleAddToCart}
                                    onOpenProductDetail={(prod) => setSelectedProduct(prod)}
                                    searchQuery={searchQuery}
                                    currentUser={currentUser}
                                    wishlistIds={wishlistIds}
                                    onToggleWishlist={handleToggleWishlist}
                                    catalogSortBy={catalogSortBy}
                                />
                            </>
                        ) : (
                            <OrderHistory
                                transactions={transactions}
                                onStartShopping={() => {
                                    setActiveTab('catalog');
                                    setActiveNavLink('home');
                                }}
                                currentUser={currentUser}
                                onUpdateOrderStatus={handleUpdateOrderStatus}
                            />
                        )}
                    </>
                )}
            </main>

            {/* Footer */}
            <Footer
                currentUser={currentUser}
                onGoHome={() => {
                    setActiveTab('catalog');
                    setSelectedCategory(null);
                    setSearchQuery('');
                    setActiveNavLink('home');
                    scrollToTop();
                }}
                onNavigate={(key) => {
                    setActiveTab('catalog');
                    setTimeout(() => handleNavigate(key), 0);
                }}
                onOpenAbout={() => setIsAboutOpen(true)}
                onOpenContact={() => setIsContactOpen(true)}
                onOpenWishlist={() => setIsWishlistOpen(true)}
                onOpenOrders={() => {
                    if (!currentUser) {
                        setAuthInitialMode('login');
                        setIsAuthOpen(true);
                    } else {
                        setActiveTab('orders');
                        scrollToTop();
                    }
                }}
                onOpenAccount={(mode) => {
                    setAuthInitialMode(currentUser ? 'profile' : mode);
                    setIsAuthOpen(true);
                }}
                onOpenFlowchart={() => setIsFlowchartOpen(true)}
            />

            {/* Modals & Drawers */}
            <ProductDetailModal
                product={selectedProduct}
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                onAddToCart={handleAddToCart}
            />

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onProceedCheckout={handleProceedCheckout}
            />

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                cartItems={cartItems}
                currentUser={currentUser}
                onConfirmCheckout={handleConfirmCheckout}
                isSubmitting={isSubmitting}
            />

            <OrderSuccessModal
                isOpen={isSuccessOpen}
                onClose={() => setIsSuccessOpen(false)}
                transaction={latestTransaction}
                onViewOrders={() => {
                    setIsSuccessOpen(false);
                    setActiveTab('orders');
                }}
            />

            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
                currentUser={currentUser}
                onLogin={handleLogin}
                onRegister={handleRegister}
                onSwitchUser={handleSwitchUser}
                onLogout={handleLogout}
                onUpdateProfile={handleUpdateProfile}
                initialMode={authInitialMode}
            />

            <FlowchartModal
                isOpen={isFlowchartOpen}
                onClose={() => setIsFlowchartOpen(false)}
            />

            <AboutModal
                isOpen={isAboutOpen}
                onClose={() => setIsAboutOpen(false)}
            />

            <ContactModal
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
            />

            <WishlistModal
                isOpen={isWishlistOpen}
                onClose={() => setIsWishlistOpen(false)}
                wishlistItems={wishlistedProducts}
                onRemoveFromWishlist={handleRemoveFromWishlist}
                onAddToCart={handleAddToCart}
                onDirectBuy={handleDirectBuy}
            />
        </div>
    );
}

export default function MainApp() {
    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <SmoothScrollProvider>
                    <MainAppContent />
                </SmoothScrollProvider>
            </LanguageProvider>
        </MotionConfig>
    );
}
