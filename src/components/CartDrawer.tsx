import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { SHOP_CONFIG } from '../data/catalog';
import {
  buildOrderMessage,
  CartItem,
  copyTextReliable,
  CustomerNote,
  getMessengerUrl,
} from '../utils/orderFormatter';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onNotify: (msg: string) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onNotify,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerNote>({ name: '', note: '' });
  const [dmReady, setDmReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setDmReady(false);
      setCopied(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );
  const originalTotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.originalPrice * i.quantity, 0),
    [items]
  );
  const totalSaved = Math.max(0, originalTotal - total);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const orderMessage = useMemo(
    () => (items.length > 0 ? buildOrderMessage(items, customer) : ''),
    [items, customer]
  );
  const messengerUrl = useMemo(() => getMessengerUrl(orderMessage), [orderMessage]);

  if (!open) return null;

  const handleCheckoutDm = async () => {
    if (items.length === 0) return;
    const ok = await copyTextReliable(orderMessage);
    setCopied(ok);
    setDmReady(true);
    onNotify(
      ok
        ? 'Order copied! Opening Ranled\'s Shop Messenger DM...'
        : 'Opening Ranled\'s Shop Messenger DM...'
    );
    window.open(messengerUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyOnly = async () => {
    const ok = await copyTextReliable(orderMessage);
    setCopied(ok);
    onNotify(ok ? 'Order receipt copied — paste it into Facebook DM!' : 'Select & copy the text above.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag & Facebook DM Checkout"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="anim-backdrop fixed inset-0 bg-[#141518]/60 backdrop-blur-xs"
      />

      {/* Slide-over Panel */}
      <div className="anim-drawer relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.08] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141518] text-[#F5C92A]">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-2xl leading-none font-extrabold tracking-wide text-[#141518] uppercase">
                YOUR BAG ({itemCount})
              </h2>
              <p className="font-mono text-[10px] tracking-wider text-[#9E7B07] uppercase">
                75% OFF CHRISTMAS DROP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="btn-press rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold text-black/45 hover:bg-red-50 hover:text-red-600"
              >
                CLEAR
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="btn-press flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#141518] hover:bg-[#141518] hover:text-[#F5C92A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <img
                src="./assets/mascots/bee.webp"
                alt="Coding Bee waiting"
                className="anim-bee w-28 drop-shadow-md"
              />
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase text-[#141518]">
                Your bag is empty
              </h3>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-black/55">
                Grab limited-time 75% OFF CS shirts, button pins, keychains, and lanyards—then send
                your order straight to our Facebook DM!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-press mt-5 rounded-full bg-[#F5C92A] px-6 py-2.5 font-mono text-xs font-extrabold tracking-wider text-[#141518] uppercase"
              >
                BROWSE CHRISTMAS DROP
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Savings Banner */}
              <div className="flex items-center justify-between rounded-xl border border-[#E5B91C]/50 bg-[#FFFBEB] px-3.5 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141518]">
                  <Sparkles className="h-4 w-4 text-[#9E7B07]" />
                  Christmas 75% OFF Applied
                </span>
                <span className="font-mono text-xs font-extrabold text-[#9E7B07]">
                  -₱{totalSaved.toLocaleString()}
                </span>
              </div>

              {/* Cart Items */}
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-2xl border border-black/[0.08] bg-[#F8F9FB] p-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-18 w-18 shrink-0 rounded-xl border border-black/5 bg-white object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="truncate font-display text-lg leading-tight font-bold text-[#141518] uppercase">
                            {item.product.name}
                          </h4>
                          {item.variantLabel && (
                            <p className="mt-0.5 font-mono text-[10px] text-black/55">
                              {item.product.variantLabel}:{' '}
                              <span className="font-semibold text-[#141518]">
                                {item.variantLabel}
                              </span>
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="btn-press rounded-md p-1 text-black/35 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-black/10 bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease item quantity"
                            className="btn-press flex h-6 w-6 items-center justify-center rounded-full text-[#141518] hover:bg-[#F6F7FA]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center font-mono text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase item quantity"
                            className="btn-press flex h-6 w-6 items-center justify-center rounded-full text-[#141518] hover:bg-[#F6F7FA]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono text-[10px] text-black/35 line-through">
                            ₱{(item.product.originalPrice * item.quantity).toLocaleString()}
                          </span>
                          <span className="font-display text-xl leading-none font-extrabold text-[#141518]">
                            ₱{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional Quick Buyer Info for Clearer Facebook DM */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5">
                <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-black/55 uppercase">
                  OPTIONAL ORDER NOTE (INCLUDED IN DM)
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                    placeholder="Your Name (optional)"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-black/10 bg-[#F6F7FA] px-3 py-2 text-xs text-[#141518] placeholder:text-black/40 focus:border-[#E5B91C] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={customer.note}
                    onChange={(e) => setCustomer((c) => ({ ...c, note: e.target.value }))}
                    placeholder="Pickup / meetup in Ibajay, Aklan or note (optional)"
                    aria-label="Order pickup or delivery note"
                    className="w-full rounded-xl border border-black/10 bg-[#F6F7FA] px-3 py-2 text-xs text-[#141518] placeholder:text-black/40 focus:border-[#E5B91C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Ready-to-Send DM Fallback / Receipt Card */}
              {dmReady && (
                <div className="anim-modal rounded-2xl border border-[#0866FF]/25 bg-[#F0F7FF] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0866FF]">
                      <Check className="h-4 w-4" />
                      {copied ? 'Order copied! Paste & send in DM' : 'Order summary ready'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyOnly}
                      className="btn-press inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-[#141518] shadow-2xs"
                    >
                      <Copy className="h-3 w-3" /> COPY
                    </button>
                  </div>
                  <pre className="mt-2 max-h-32 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-2.5 font-mono text-[10px] leading-relaxed text-[#141518]/85">
                    {orderMessage}
                  </pre>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0866FF] px-3 py-2 font-mono text-[10px] font-bold tracking-wider text-white uppercase"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      OPEN MESSENGER DM
                    </a>
                    <a
                      href={SHOP_CONFIG.facebookPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0866FF]/30 bg-white px-3 py-2 font-mono text-[10px] font-bold tracking-wider text-[#0866FF] uppercase"
                    >
                      FB PAGE <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {items.length > 0 && (
          <div className="border-t border-black/[0.08] bg-white px-5 py-4">
            <div className="mb-3 space-y-1">
              <div className="flex items-center justify-between text-xs text-black/50">
                <span>Regular Price</span>
                <span className="font-mono line-through">₱{originalTotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#9E7B07]">
                <span>Christmas Drop (-75%)</span>
                <span className="font-mono">-₱{totalSaved.toLocaleString()}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-black/[0.06] pt-2">
                <span className="font-mono text-xs font-bold tracking-wider text-[#141518] uppercase">
                  TOTAL TO PAY
                </span>
                <span className="font-display text-3xl leading-none font-extrabold text-[#141518]">
                  ₱{total.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutDm}
              className="btn-press flex w-full items-center justify-center gap-2 rounded-full bg-[#F5C92A] px-5 py-3.5 font-mono text-xs font-extrabold tracking-wider text-[#141518] uppercase shadow-[0_10px_24px_-8px_rgba(229,185,28,0.7)] hover:bg-[#E5B91C]"
            >
              <MessageCircle className="h-4 w-4" />
              BUY &amp; SEND TO FACEBOOK DM
              <ExternalLink className="h-3.5 w-3.5" />
            </button>

            <div className="mt-2.5 flex items-center justify-between text-[10px] text-black/50">
              <button
                type="button"
                onClick={handleCopyOnly}
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#141518]/70 hover:text-[#9E7B07]"
              >
                <Copy className="h-3 w-3" /> Copy order summary
              </button>
              <a
                href={SHOP_CONFIG.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono hover:text-[#0866FF] hover:underline"
              >
                facebook.com/ranledshop ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
