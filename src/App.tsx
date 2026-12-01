import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AboutCreator } from './components/AboutCreator';
import { BgmFloatingDock } from './components/BgmFloatingDock';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MascotParade } from './components/MascotParade';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { Toast } from './components/Toast';
import { MascotId, Product, PRODUCTS } from './data/catalog';
import { bgmEngine } from './utils/christmasBgm';
import { CartItem } from './utils/orderFormatter';

const CART_STORAGE_KEY = 'ranleds_shop_cart_v1';

interface StoredCartEntry {
  productId: string;
  variantLabel: string;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartEntry[];
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const entry of parsed) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (product && entry.quantity > 0) {
        const cleanVariant = product.variants.length > 0 ? entry.variantLabel : '';
        hydrated.push({
          key: `${product.id}::${cleanVariant}`,
          product,
          variantLabel: cleanVariant,
          quantity: entry.quantity,
        });
      }
    }
    return hydrated;
  } catch {
    return [];
  }
}

export function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<'all' | 'shirts' | 'accessories'>('all');
  const [activeMascot, setActiveMascot] = useState<MascotId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Festive effects state
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [bgmTrack, setBgmTrack] = useState(0);
  const [bgmVolume, setBgmVolume] = useState(0.28);

  // Toast feedback state
  const [toast, setToast] = useState<{ message: string | null; showBag: boolean }>({
    message: null,
    showBag: false,
  });
  const toastTimer = useRef<number | null>(null);
  const userPausedBgmRef = useRef(false);
  const bgmPlayingRef = useRef(false);

  useEffect(() => {
    bgmPlayingRef.current = bgmPlaying;
  }, [bgmPlaying]);

  const showToast = useCallback((message: string, showBag = false) => {
    setToast({ message, showBag });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast({ message: null, showBag: false });
    }, 2800);
  }, []);

  // Persist cart cleanly
  useEffect(() => {
    try {
      const compact: StoredCartEntry[] = cart.map((item) => ({
        productId: item.product.id,
        variantLabel: item.variantLabel,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  // Auto-play Christmas BGM on load (and seamlessly unlock on first tap/click if browser blocks autoplay)
  useEffect(() => {
    bgmEngine.setOnTrackChange((idx) => setBgmTrack(idx));
    let cancelled = false;

    const cleanupUnlock = () => {
      window.removeEventListener('pointerdown', unlockOnFirstGesture, true);
      window.removeEventListener('touchstart', unlockOnFirstGesture, true);
      window.removeEventListener('keydown', unlockOnFirstGesture, true);
      window.removeEventListener('click', unlockOnFirstGesture, true);
    };

    const unlockOnFirstGesture = (e: Event) => {
      if (cancelled || userPausedBgmRef.current || bgmPlayingRef.current) {
        cleanupUnlock();
        return;
      }
      // If the user clicked the explicit BGM toggle button, let its own handler manage state
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-bgm-control="true"]')) {
        cleanupUnlock();
        return;
      }
      bgmEngine.start().then((ok) => {
        if (!cancelled && ok && !userPausedBgmRef.current) {
          setBgmPlaying(true);
          cleanupUnlock();
        }
      });
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (bgmPlayingRef.current) {
          bgmEngine.pause();
        }
      } else if (!userPausedBgmRef.current && bgmPlayingRef.current) {
        bgmEngine.start().catch(() => {});
      }
    };

    // Attempt immediate autoplay right when the page opens
    bgmEngine.start().then((ok) => {
      if (cancelled) return;
      if (ok && !userPausedBgmRef.current) {
        setBgmPlaying(true);
      } else {
        window.addEventListener('pointerdown', unlockOnFirstGesture, { capture: true, passive: true });
        window.addEventListener('touchstart', unlockOnFirstGesture, { capture: true, passive: true });
        window.addEventListener('keydown', unlockOnFirstGesture, { capture: true });
        window.addEventListener('click', unlockOnFirstGesture, { capture: true });
      }
    });

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelled = true;
      cleanupUnlock();
      document.removeEventListener('visibilitychange', onVisibility);
      bgmEngine.pause();
    };
  }, []);

  const handleToggleBgm = useCallback(async () => {
    if (bgmPlaying) {
      userPausedBgmRef.current = true;
      bgmEngine.pause();
      setBgmPlaying(false);
    } else {
      userPausedBgmRef.current = false;
      const started = await bgmEngine.start();
      setBgmPlaying(started);
      if (started) {
        showToast('Playing cozy Christmas BGM 🎄');
      }
    }
  }, [bgmPlaying, showToast]);

  const handleNextTrack = useCallback(() => {
    const next = bgmEngine.nextTrack();
    setBgmTrack(next);
    if (!bgmPlaying) {
      userPausedBgmRef.current = false;
      bgmEngine.start().then((ok) => setBgmPlaying(ok));
    }
  }, [bgmPlaying]);

  const handleVolumeChange = useCallback((val: number) => {
    setBgmVolume(val);
    bgmEngine.setVolume(val);
  }, []);

  const addToCart = useCallback(
    (product: Product, variantLabel: string, quantity = 1) => {
      const key = `${product.id}::${variantLabel}`;
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.key === key);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [...prev, { key, product, variantLabel, quantity }];
      });
      showToast(
        variantLabel ? `Added ${product.name} (${variantLabel})` : `Added ${product.name}`,
        true
      );
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const defaultVariant = product.variants[0]?.id ?? '';
      addToCart(product, defaultVariant, 1);
    },
    [addToCart]
  );

  const handleBuyNow = useCallback(
    (product: Product, variantLabel: string, quantity = 1) => {
      addToCart(product, variantLabel, quantity);
      setCartOpen(true);
    },
    [addToCart]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.product.price * i.quantity, 0),
    [cart]
  );

  const handleSelectMascot = useCallback((id: MascotId) => {
    setCategory('all');
    setActiveMascot((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#141518]">
      {/* Lightweight Festive Snowfall Overlay */}
      <SnowfallCanvas enabled={snowEnabled} />

      {/* Top Sticky Navigation */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        bgmPlaying={bgmPlaying}
        onToggleBgm={handleToggleBgm}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((s) => !s)}
        onSelectCategory={(cat) => {
          setCategory(cat);
          setActiveMascot(null);
        }}
      />

      {/* Main Content */}
      <main>
        <HeroSection
          onAddToCart={addToCart}
          onQuickBuy={(product, variant) => handleBuyNow(product, variant, 1)}
          onOpenProduct={setActiveProduct}
        />

        <CatalogSection
          products={PRODUCTS}
          category={category}
          onCategoryChange={(cat) => setCategory(cat)}
          activeMascot={activeMascot}
          onClearMascot={() => setActiveMascot(null)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <MascotParade
          activeMascot={activeMascot}
          onSelectMascot={handleSelectMascot}
        />

        <AboutCreator />
      </main>

      <Footer />

      {/* Floating Christmas BGM Mini-Dock */}
      <BgmFloatingDock
        isPlaying={bgmPlaying}
        trackIndex={bgmTrack}
        volume={bgmVolume}
        onTogglePlay={handleToggleBgm}
        onNextTrack={handleNextTrack}
        onVolumeChange={handleVolumeChange}
      />

      {/* Mobile Sticky Bottom Checkout Bar (effortless thumb access on phones) */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed right-3 bottom-3 left-3 z-30 sm:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn-press flex w-full items-center justify-between rounded-full border border-[#E5B91C]/60 bg-[#141518] px-4 py-3 text-white shadow-2xl"
          >
            <span className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5C92A] font-mono text-xs font-extrabold text-[#141518]">
                {cartCount}
              </span>
              <span className="font-mono text-xs font-bold tracking-wider uppercase">
                VIEW BAG · ORDER DM
              </span>
            </span>
            <span className="flex items-center gap-1.5 font-display text-xl leading-none font-extrabold text-[#F5C92A]">
              ₱{cartTotal.toLocaleString()}
              <ShoppingBag className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      {/* Product Detail Quick-View Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Slide-Over Cart & Facebook DM Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
        onNotify={(msg) => showToast(msg)}
      />

      {/* Crisp Toast Feedback */}
      <Toast
        message={cartOpen ? null : toast.message}
        showBagAction={toast.showBag}
        onOpenCart={() => {
          setToast({ message: null, showBag: false });
          setCartOpen(true);
        }}
      />
    </div>
  );
}

export default App;
