import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { MAIN_PUBMAT_IMAGE, Product, PRODUCTS, SHOP_CONFIG } from '../data/catalog';

interface HeroSectionProps {
  onAddToCart: (product: Product, variantLabel: string, quantity?: number) => void;
  onQuickBuy: (product: Product, variantLabel: string) => void;
  onOpenProduct: (product: Product) => void;
}

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getChristmasCountdown(): CountdownParts {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 25, 23, 59, 59); // Dec 25 local
  if (now.getTime() > target.getTime()) {
    target = new Date(now.getFullYear() + 1, 11, 25, 23, 59, 59);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

export function HeroSection({ onAddToCart, onQuickBuy, onOpenProduct }: HeroSectionProps) {
  const featuredItems = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProduct = featuredItems[activeIdx] ?? PRODUCTS[0];
  const [selectedVariant, setSelectedVariant] = useState<string>(
    activeProduct.variants[0]?.id ?? ''
  );
  const [countdown, setCountdown] = useState<CountdownParts>(() => getChristmasCountdown());

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getChristmasCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectSlide = (index: number) => {
    setActiveIdx(index);
    const next = featuredItems[index];
    if (next) {
      setSelectedVariant(next.variants[0]?.id ?? '');
    }
  };

  return (
    <section
      id="hero"
      className="studio-rings relative scroll-mt-24 overflow-hidden border-b border-black/[0.07] bg-gradient-to-b from-white via-[#FFFDF5] to-[#F7F8FB]"
    >
      {/* Subtle hanging Christmas ornaments (top-right, inspired by MAIN PUBMAT.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-6 z-10 hidden items-start gap-5 md:flex lg:right-14"
      >
        <div className="anim-ornament flex flex-col items-center">
          <div className="h-10 w-[1.5px] bg-[#D4A50B]/60" />
          <div className="h-7 w-7 rounded-full border border-[#F5C92A] bg-gradient-to-br from-[#C82323] to-[#7D0E0E] shadow-sm" />
        </div>
        <div className="anim-ornament flex flex-col items-center" style={{ animationDelay: '-1.4s' }}>
          <div className="h-16 w-[1.5px] bg-[#D4A50B]/70" />
          <div className="h-9 w-9 rounded-full border border-white/60 bg-gradient-to-br from-[#F7D147] via-[#E0B820] to-[#9E7B07] shadow-md" />
        </div>
        <div className="anim-ornament flex flex-col items-center" style={{ animationDelay: '-2.6s' }}>
          <div className="h-7 w-[1.5px] bg-[#D4A50B]/55" />
          <div className="h-5 w-5 rounded-full border border-[#F5C92A] bg-gradient-to-br from-[#B01717] to-[#6B0A0A] shadow-sm" />
        </div>
      </div>

      {/* Subtle spider mascot dangling gracefully at top-center-left on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[44%] z-10 hidden flex-col items-center xl:flex"
      >
        <div className="h-7 w-[1px] bg-black/15" />
        <img
          src="./assets/mascots/spider.webp"
          alt=""
          className="anim-spider -mt-1 w-20 drop-shadow-[0_6px_12px_rgba(20,21,24,0.14)]"
          width={80}
          height={61}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT EDITORIAL COLUMN (Echoing Artic 01 reference hierarchy) */}
          <div className="relative z-20 flex flex-col items-start lg:col-span-5">
            {/* Series Meta Bracket */}
            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#141518]/65 uppercase sm:text-[11px]">
              <span>[ SERIES: BSCS YEAR 3 ]</span>
              <span className="text-[#E5B91C]">•</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#B01717]/10 px-2 py-0.5 text-[#B01717]">
                <Sparkles className="h-3 w-3" /> CHRISTMAS DROP
              </span>
            </div>

            {/* Bold Condensed Display Title */}
            <h1 className="font-display text-[3.1rem] leading-[0.88] font-extrabold tracking-tight text-[#141518] uppercase sm:text-[4.25rem] lg:text-[4.8rem]">
              CHRISTMAS
              <span className="block text-[#D8AA0E]">
                DROP 01<sup className="ml-0.5 text-[0.42em] font-bold text-[#141518]">™</sup>
              </span>
            </h1>

            {/* Limited-Time 75% OFF + Countdown Banner */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <div className="chamfer-sm inline-flex items-center gap-2 bg-[#141518] px-3.5 py-2 text-white shadow-sm">
                <span className="font-display text-xl leading-none font-extrabold tracking-wide text-[#F5C92A]">
                  75% OFF
                </span>
                <span className="h-3.5 w-[1px] bg-white/20" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.15em] uppercase">
                  LIMITED TIME ONLY
                </span>
              </div>

              <div
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5B91C]/45 bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#141518] shadow-xs"
                title="Time remaining in Christmas Drop"
              >
                <Clock className="h-3.5 w-3.5 text-[#B01717]" />
                <span>{countdown.days}D</span>
                <span className="text-black/30">:</span>
                <span>{countdown.hours}H</span>
                <span className="text-black/30">:</span>
                <span>{countdown.minutes}M</span>
                <span className="text-black/30">:</span>
                <span className="text-[#9E7B07]">{countdown.seconds}S</span>
              </div>
            </div>

            {/* Active Spotlight Product Info */}
            <div className="mt-5 w-full max-w-md border-t border-black/[0.08] pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#9E7B07] uppercase">
                  SPOTLIGHT · {activeProduct.code}
                </p>
                <span className="font-mono text-[10px] text-black/45 uppercase">
                  {activeProduct.subtitle}
                </span>
              </div>
              <h2 className="mt-0.5 font-display text-2xl font-bold tracking-wide text-[#141518] uppercase sm:text-3xl">
                {activeProduct.name}
              </h2>

              {/* Optional Design Variant Selector Row (accessories only) */}
              {activeProduct.variants.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="w-14 font-mono text-[10px] font-semibold tracking-[0.16em] text-black/50 uppercase">
                    {activeProduct.variantLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProduct.variants.slice(0, 5).map((v) => {
                      const active = selectedVariant === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v.id)}
                          className={`btn-press min-w-[34px] rounded-md border px-2 py-1 font-mono text-[11px] font-semibold ${
                            active
                              ? 'border-[#141518] bg-[#141518] text-[#F5C92A]'
                              : 'border-black/12 bg-white text-[#141518]/80 hover:border-[#E5B91C]'
                          }`}
                        >
                          {v.label.split(' · ')[0]}
                        </button>
                      );
                    })}
                    {activeProduct.variants.length > 5 && (
                      <button
                        type="button"
                        onClick={() => onOpenProduct(activeProduct)}
                        className="btn-press rounded-md border border-dashed border-[#E5B91C] bg-[#FFFBEB] px-2 py-1 font-mono text-[10px] font-semibold text-[#9E7B07]"
                      >
                        +{activeProduct.variants.length - 5} MORE
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Signature Circular Arrow CTA + Price Block */}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onAddToCart(activeProduct, selectedVariant, 1)}
                  className="btn-press group flex items-center gap-3.5 rounded-full bg-[#F5C92A] py-2 pr-5 pl-2 text-[#141518] shadow-[0_12px_28px_-10px_rgba(229,185,28,0.65)] hover:bg-[#E5B91C]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141518] text-[#F5C92A] transition-transform duration-200 group-hover:rotate-12">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col items-start text-left">
                    <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase opacity-80">
                      ADD TO BAG
                    </span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-display text-2xl leading-none font-extrabold">
                        ₱{activeProduct.price}
                      </span>
                      <span className="font-mono text-xs line-through opacity-55">
                        ₱{activeProduct.originalPrice}
                      </span>
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onQuickBuy(activeProduct, selectedVariant)}
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-3 font-mono text-[11px] font-bold tracking-wider text-[#141518] uppercase hover:border-[#141518] hover:bg-[#FFFBEB]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0866FF]" />
                  BUY VIA FB DM
                </button>
              </div>
            </div>
          </div>

          {/* CENTER HERO VISUAL STAGE WITH ANIMATED TRANSPARENT MASCOTS */}
          <div className="relative z-10 lg:col-span-5">
            <div className="relative mx-auto max-w-[440px]">
              {/* Soft sun-yellow glow backing */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#F5C92A]/30 via-white to-[#F5C92A]/20 blur-2xl"
              />

              {/* Main Featured Frame */}
              <div
                onClick={() => onOpenProduct(activeProduct)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProduct(activeProduct);
                  }
                }}
                aria-label={`View details for ${activeProduct.name}`}
                className="chamfer-card group relative cursor-pointer overflow-hidden border border-black/10 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(20,21,24,0.22)]"
              >
                <div className="relative aspect-square overflow-hidden bg-[#F7F8FA]">
                  <img
                    key={activeProduct.id}
                    src={activeProduct.image}
                    alt={`${activeProduct.name} — ₱${activeProduct.price} Christmas Drop`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    width={960}
                    height={960}
                    fetchPriority="high"
                  />

                  {/* Crisp corner discount tag */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#141518]/90 px-3 py-1 backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5C92A]" />
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[#F5C92A]">
                      -75% XMAS
                    </span>
                  </div>

                  {/* Quick inspect hint */}
                  <div className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#141518] shadow-xs backdrop-blur-xs">
                    TAP TO INSPECT ↗
                  </div>
                </div>
              </div>

              {/* Moving Transparent Mascot 1: Coding Bee hovering top-right */}
              <img
                src="./assets/mascots/bee.webp"
                alt="Coding Bee Mascot"
                className="anim-bee pointer-events-none absolute -top-7 -right-4 z-20 w-20 drop-shadow-[0_10px_18px_rgba(20,21,24,0.18)] select-none sm:-top-9 sm:-right-8 sm:w-28"
                width={112}
                height={105}
              />

              {/* Moving Transparent Mascot 2: Chill Frog vibing bottom-left */}
              <img
                src="./assets/mascots/frog.webp"
                alt="Chill Frog Mascot"
                className="anim-frog pointer-events-none absolute -bottom-6 -left-4 z-20 w-24 drop-shadow-[0_10px_18px_rgba(20,21,24,0.18)] select-none sm:-bottom-8 sm:-left-9 sm:w-32"
                width={128}
                height={107}
              />
            </div>
          </div>

          {/* RIGHT PREVIEW RAIL (Echoing the 01 —— 06 thumbnails in the reference!) */}
          <div className="relative z-20 flex flex-col justify-between gap-4 lg:col-span-2 lg:h-full lg:py-4">
            <div>
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.16em] text-black/50">
                <span>PREVIEW</span>
                <span className="text-[#141518]">
                  0{activeIdx + 1} <span className="text-[#E5B91C]">——</span> 0{featuredItems.length}
                </span>
              </div>

              {/* Horizontal scroll on phones, clean 2-col or vertical stack on desktop */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-2 lg:overflow-visible">
                {featuredItems.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      aria-label={`Preview ${item.name}`}
                      className={`btn-press relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white lg:h-auto lg:w-full lg:aspect-square ${
                        isActive
                          ? 'border-[#E5B91C] ring-2 ring-[#F5C92A]/40'
                          : 'border-black/10 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute top-1 left-1 rounded bg-[#141518]/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#F5C92A]">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Official Poster Mini-Card & Direct Page Link */}
            <div className="hidden flex-col gap-2.5 lg:flex">
              <a
                href="#campaign-poster"
                className="btn-press group relative overflow-hidden rounded-xl border border-[#E5B91C]/40 bg-white p-1.5 shadow-xs"
              >
                <img
                  src={MAIN_PUBMAT_IMAGE}
                  alt="Computer Science Year 3 Merchandise Christmas Discount Poster"
                  className="aspect-square w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="mt-1.5 block text-center font-mono text-[9px] font-bold tracking-wider text-[#9E7B07] uppercase">
                  OFFICIAL DROP POSTER
                </span>
              </a>

              <a
                href={SHOP_CONFIG.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white py-2 font-mono text-[10px] font-semibold tracking-wider text-[#141518] hover:border-[#0866FF] hover:text-[#0866FF]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                @RANLEDSHOP
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Smooth Holiday Marquee Strip */}
      <div className="overflow-hidden border-t border-black/[0.07] bg-[#F5C92A] py-2 text-[#141518]">
        <div className="anim-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>🎄 LIMITED TIME CHRISTMAS SALE</span>
              <span>•</span>
              <span>75% OFF ALL ITEMS</span>
              <span>•</span>
              <span>SHIRTS FROM ₱125</span>
              <span>•</span>
              <span>PINS · KEYCHAINS · LANYARDS ₱25</span>
              <span>•</span>
              <span>BUY 2 LANYARDS FOR ₱50</span>
              <span>•</span>
              <span>ORDER VIA FACEBOOK DM @RANLEDSHOP</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
