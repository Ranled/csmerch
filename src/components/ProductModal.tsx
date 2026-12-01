import { useEffect, useState } from 'react';
import {
  Check,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantLabel: string, quantity: number) => void;
  onBuyNow: (product: Product, variantLabel: string, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart, onBuyNow }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants[0]?.id ?? '');
    setQuantity(1);
    setZoomed(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, zoomed, onClose]);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const originalSubtotal = product.originalPrice * quantity;
  const saved = originalSubtotal - subtotal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="anim-backdrop fixed inset-0 bg-[#141518]/65 backdrop-blur-xs"
      />

      {/* Zoom Lightbox */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Close zoomed image"
            className="btn-press absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141518]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

      {/* Modal Container */}
      <div className="anim-sheet sm:anim-modal relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl md:grid md:grid-cols-12">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="btn-press absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#141518] shadow-sm hover:bg-[#141518] hover:text-[#F5C92A]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Preview */}
        <div className="relative flex items-center justify-center bg-white md:col-span-6 md:border-r md:border-black/[0.06]">
          <div className="relative flex aspect-square w-full max-h-[42vh] items-center justify-center overflow-hidden bg-white p-2 md:max-h-none md:h-full md:p-4">
            <img
              src={product.image}
              alt={product.name}
              onClick={() => setZoomed(true)}
              className="h-full w-full cursor-zoom-in rounded-xl object-contain"
            />
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="rounded bg-[#141518] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#F5C92A]">
                -75% XMAS
              </span>
              {product.badge && (
                <span className="rounded bg-[#F5C92A] px-2 py-1 font-mono text-[10px] font-extrabold text-[#141518]">
                  {product.badge}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Zoom pubmat image"
              className="btn-press absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 font-mono text-[10px] font-semibold text-[#141518] shadow-xs"
            >
              <Maximize2 className="h-3 w-3" />
              ZOOM PUBMAT
            </button>
          </div>
        </div>

        {/* Right Details & Actions */}
        <div className="flex flex-1 flex-col overflow-y-auto p-5 sm:p-6 md:col-span-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#9E7B07] uppercase">
              <span>{product.code}</span>
              <span>•</span>
              <span>{product.category === 'shirts' ? 'CS APPAREL' : 'CS COLLECTIBLE'}</span>
            </div>

            <h3 className="mt-1 font-display text-3xl leading-none font-extrabold tracking-tight text-[#141518] uppercase">
              {product.name}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-black/50 uppercase">{product.subtitle}</p>

            {/* Price & 75% Savings */}
            <div className="mt-3.5 flex flex-wrap items-baseline gap-2.5 border-y border-black/[0.07] py-3">
              <span className="font-display text-4xl leading-none font-extrabold text-[#141518]">
                ₱{subtotal.toLocaleString()}
              </span>
              <span className="font-mono text-sm text-black/35 line-through">
                ₱{originalSubtotal.toLocaleString()}
              </span>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-1 font-mono text-[10px] font-bold text-[#9E7B07] ring-1 ring-[#E5B91C]/40">
                <Sparkles className="h-3 w-3" /> SAVE ₱{saved.toLocaleString()}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-black/70 sm:text-sm">
              {product.description}
            </p>

            {/* Promo Note (e.g., Buy 2 for ₱50 on Lanyards) */}
            {product.promoNote && (
              <div className="mt-3 rounded-xl border border-[#E5B91C]/60 bg-[#FFFBEB] px-3 py-2 text-xs font-semibold text-[#141518]">
                🎁 {product.promoNote}
              </div>
            )}

            {/* Quick specs chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.specs.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1 rounded-md bg-[#F6F7FA] px-2 py-1 font-mono text-[10px] text-black/65"
                >
                  <Check className="h-3 w-3 text-[#9E7B07]" />
                  {spec}
                </span>
              ))}
            </div>

            {/* Design Variant Selector (only for multi-design accessories) */}
            {product.variants.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[10px] font-bold tracking-[0.16em] text-black/60 uppercase">
                    SELECT {product.variantLabel}:{' '}
                    <span className="text-[#141518]">{selectedVariant}</span>
                  </label>
                </div>

                <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
                  {product.variants.map((v) => {
                    const active = selectedVariant === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v.id)}
                        className={`btn-press inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold ${
                          active
                            ? 'border-[#141518] bg-[#141518] text-[#F5C92A]'
                            : 'border-black/12 bg-white text-[#141518] hover:border-[#E5B91C]'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-black/25"
                          style={{ backgroundColor: v.colorHex }}
                        />
                        {v.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper */}
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-black/60 uppercase">
                QUANTITY
              </span>
              <div className="inline-flex items-center rounded-full border border-black/12 bg-[#F6F7FA] p-0.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="btn-press flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141518] shadow-2xs"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[36px] text-center font-mono text-sm font-bold text-[#141518]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="btn-press flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141518] shadow-2xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Action Buttons */}
          <div className="mt-6 flex flex-col gap-2.5 border-t border-black/[0.07] pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedVariant, quantity);
                onClose();
              }}
              className="btn-press flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F5C92A] px-5 py-3 font-mono text-xs font-extrabold tracking-wider text-[#141518] uppercase shadow-sm hover:bg-[#E5B91C]"
            >
              <ShoppingBag className="h-4 w-4" />
              ADD TO BAG · ₱{subtotal.toLocaleString()}
            </button>
            <button
              type="button"
              onClick={() => {
                onBuyNow(product, selectedVariant, quantity);
                onClose();
              }}
              className="btn-press flex items-center justify-center gap-2 rounded-full bg-[#141518] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#F5C92A] uppercase hover:bg-[#23252a]"
            >
              <MessageCircle className="h-4 w-4" />
              BUY VIA DM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
