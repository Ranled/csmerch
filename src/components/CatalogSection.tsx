import { ArrowUpRight, Plus, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import {
  MAIN_PUBMAT_IMAGE,
  MASCOTS,
  MascotId,
  Product,
  SHOP_CONFIG,
} from '../data/catalog';

interface CatalogSectionProps {
  products: Product[];
  category: 'all' | 'shirts' | 'accessories';
  onCategoryChange: (cat: 'all' | 'shirts' | 'accessories') => void;
  activeMascot: MascotId | null;
  onClearMascot: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogSection({
  products,
  category,
  onCategoryChange,
  activeMascot,
  onClearMascot,
  searchQuery,
  onSearchChange,
  onOpenProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const activeMascotObj = activeMascot
    ? MASCOTS.find((m) => m.id === activeMascot)
    : null;

  const filtered = products.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    if (activeMascot && !p.mascots.includes(activeMascot)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const tabs: Array<{ id: 'all' | 'shirts' | 'accessories'; label: string; count: number }> = [
    { id: 'all', label: 'ALL DROP', count: products.length },
    { id: 'shirts', label: 'SHIRTS', count: products.filter((p) => p.category === 'shirts').length },
    {
      id: 'accessories',
      label: 'ACCESSORIES',
      count: products.filter((p) => p.category === 'accessories').length,
    },
  ];

  return (
    <section id="collection" className="relative scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Editorial Section Header (echoing NEW COLLECTION in reference) */}
        <div className="flex flex-col gap-6 border-b border-black/[0.08] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-black/50 uppercase">
              <span>[ NEW COLLECTION ]</span>
              <span className="text-[#E5B91C]">[ 75% OFF HOLIDAY SALE ]</span>
              <span className="hidden sm:inline">[ LIMITED STOCK ]</span>
            </div>
            <h2 className="mt-1.5 font-display text-4xl leading-none font-extrabold tracking-tight text-[#141518] uppercase sm:text-5xl">
              HOLIDAY COLLECTION
            </h2>
          </div>

          {/* Filter Tabs + Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="inline-flex rounded-full border border-black/10 bg-[#F6F7FA] p-1"
            >
              {tabs.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(tab.id)}
                    className={`btn-press rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider uppercase ${
                      active
                        ? 'bg-[#141518] text-[#F5C92A] shadow-xs'
                        : 'text-[#141518]/65 hover:text-[#141518]'
                    }`}
                  >
                    {tab.label}{' '}
                    <span className={active ? 'text-white/75' : 'text-black/35'}>({tab.count})</span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 sm:w-52 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-black/40" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search shirts, pins..."
                aria-label="Search merch catalog"
                className="w-full rounded-full border border-black/10 bg-[#F6F7FA] py-2 pr-8 pl-9 text-xs font-medium text-[#141518] placeholder:text-black/40 focus:border-[#E5B91C] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-black/40 hover:text-black"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Active Mascot Filter Chip */}
        {activeMascotObj && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B91C] bg-[#FFFBEB] py-1 pr-2 pl-2.5 text-xs font-semibold text-[#141518]">
              <img
                src={activeMascotObj.image}
                alt={activeMascotObj.name}
                className="h-5 w-5 object-contain"
              />
              Filtering by mascot: <span className="text-[#9E7B07]">{activeMascotObj.name}</span>
              <button
                type="button"
                onClick={onClearMascot}
                aria-label="Clear mascot filter"
                className="btn-press ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#141518] text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          </div>
        )}

        {/* Featured Editorial Grid: Wide Campaign Poster Card (echoing AURORA wide card) + Products */}
        {filtered.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-[#F6F7FA] px-6 py-14 text-center">
            <SlidersHorizontal className="h-8 w-8 text-[#9E7B07]" />
            <p className="mt-3 font-display text-2xl font-bold uppercase text-[#141518]">
              No matching merch found
            </p>
            <p className="mt-1 text-sm text-black/60">
              Try clearing your search or switching back to the full Christmas drop.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
                onClearMascot();
              }}
              className="btn-press mt-4 rounded-full bg-[#141518] px-5 py-2 font-mono text-xs font-bold tracking-wider text-[#F5C92A] uppercase"
            >
              SHOW ALL ITEMS
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {/* Wide Official Christmas Campaign Spotlight Card (shown when viewing ALL & no search) */}
            {category === 'all' && !activeMascot && !searchQuery.trim() && (
              <div
                id="campaign-poster"
                className="chamfer-card relative col-span-2 scroll-mt-28 overflow-hidden border border-[#E5B91C]/45 bg-gradient-to-br from-[#141518] via-[#1C1E23] to-[#141518] text-white shadow-md"
              >
                <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                  <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-white sm:col-span-6 sm:aspect-auto">
                    <img
                      src={MAIN_PUBMAT_IMAGE}
                      alt="Computer Science Year 3 Merchandise Christmas Discount"
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-[#B01717] px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-white uppercase shadow-xs">
                      LIMITED TIME
                    </div>
                  </div>

                  <div className="relative flex flex-col justify-between p-5 sm:col-span-6 sm:p-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#F5C92A] uppercase">
                        <Sparkles className="h-3.5 w-3.5" /> OFFICIAL HOLIDAY DROP
                      </span>
                      <h3 className="mt-2 font-display text-3xl leading-[0.95] font-extrabold tracking-tight uppercase sm:text-4xl">
                        CS YEAR 3<br />
                        <span className="text-[#F5C92A]">75% OFF SALE</span>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                        Celebrate Christmas in Computer Science style. Tees from{' '}
                        <strong className="text-white">₱125</strong> and collectible pins, keychains &amp;
                        lanyards at <strong className="text-[#F5C92A]">₱25 each</strong> while holiday stock lasts.
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
                          DIRECT DM ORDERING
                        </p>
                        <p className="font-mono text-xs font-bold text-[#F5C92A]">
                          fb.com/ranledshop
                        </p>
                      </div>
                      <a
                        href={SHOP_CONFIG.facebookPageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C92A] text-[#141518] hover:bg-white"
                        aria-label="Visit Ranled's Shop Facebook Page"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Product Cards */}
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col"
              >
                {/* Chamfered Image Container */}
                <div
                  onClick={() => onOpenProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenProduct(product);
                    }
                  }}
                  aria-label={`Inspect ${product.name}`}
                  className="card-hover chamfer-card relative aspect-square cursor-pointer overflow-hidden border border-black/[0.08] bg-[#F7F8FA]"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} — ₱${product.price}`}
                    className="card-img h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={480}
                  />

                  {/* Top-Left 75% OFF Badge */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
                    <span className="rounded bg-[#141518]/90 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[#F5C92A] uppercase sm:text-[10px]">
                      -{product.discountPercent}%
                    </span>
                    {product.badge && (
                      <span className="rounded bg-[#F5C92A] px-2 py-0.5 font-mono text-[9px] font-extrabold tracking-wider text-[#141518] uppercase shadow-xs">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Quick Add + Button (Top Right) */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    aria-label={`Quick add ${product.name} to bag`}
                    title="Quick Add to Bag"
                    className="btn-press absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#141518] shadow-sm hover:border-[#141518] hover:bg-[#141518] hover:text-[#F5C92A] sm:h-9 sm:w-9"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Clean Editorial Caption Underneath (just like the reference layout!) */}
                <div className="mt-3 flex flex-1 flex-col justify-between px-0.5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="text-left font-display text-lg leading-tight font-bold tracking-wide text-[#141518] uppercase hover:text-[#9E7B07] sm:text-xl"
                      >
                        {product.name}
                      </button>
                      <span className="shrink-0 font-mono text-[10px] text-black/35">
                        {product.code}
                      </span>
                    </div>

                    <p className="mt-0.5 line-clamp-1 font-mono text-[10px] tracking-wide text-black/55 uppercase">
                      {product.subtitle}
                    </p>

                    {/* Specs / Variant Dots */}
                    <div className="mt-2 flex items-center gap-1.5">
                      {product.variants.length === 0 ? (
                        <span className="font-mono text-[10px] text-black/50 uppercase">
                          {product.specs[0]}
                        </span>
                      ) : (
                        <div className="flex items-center gap-1">
                          {product.variants.slice(0, 6).map((v) => (
                            <span
                              key={v.id}
                              title={v.label}
                              className="h-2.5 w-2.5 rounded-full border border-black/20"
                              style={{ backgroundColor: v.colorHex }}
                            />
                          ))}
                          {product.variants.length > 6 && (
                            <span className="ml-0.5 font-mono text-[9px] font-semibold text-[#9E7B07]">
                              +{product.variants.length - 6}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price Row */}
                  <div className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-black/[0.06] pt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl leading-none font-extrabold text-[#141518]">
                        ₱{product.price}
                      </span>
                      <span className="font-mono text-xs text-black/35 line-through">
                        ₱{product.originalPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="btn-press font-mono text-[10px] font-bold tracking-wider text-[#9E7B07] uppercase hover:text-[#141518]"
                    >
                      SELECT ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
