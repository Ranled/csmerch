import { useState } from 'react';
import { Menu, Music, ShoppingBag, Snowflake, X } from 'lucide-react';
import { LOGO_IMAGE, SHOP_CONFIG } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  bgmPlaying: boolean;
  onToggleBgm: () => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onSelectCategory: (cat: 'all' | 'shirts' | 'accessories') => void;
}

const NAV_LINKS = [
  { label: 'DROP', href: '#hero', cat: null },
  { label: 'SHIRTS', href: '#collection', cat: 'shirts' as const },
  { label: 'ACCESSORIES', href: '#collection', cat: 'accessories' as const },
  { label: 'MASCOTS', href: '#mascots', cat: null },
  { label: 'ABOUT', href: '#about', cat: null },
];

export function Navbar({
  cartCount,
  onOpenCart,
  bgmPlaying,
  onToggleBgm,
  snowEnabled,
  onToggleSnow,
  onSelectCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (cat: 'shirts' | 'accessories' | null) => {
    if (cat) {
      onSelectCategory(cat);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-white/90 backdrop-blur-md">
      {/* Slim Festive Top Strip */}
      <div className="bg-[#141518] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[10px] font-medium tracking-wider sm:px-6 sm:text-[11px]">
          <div className="flex min-w-0 items-center gap-1.5 font-mono uppercase">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#B01717]" />
            <span className="truncate font-semibold text-[#F5C92A] sm:hidden">
              XMAS DROP · 75% OFF
            </span>
            <span className="hidden font-semibold text-[#F5C92A] sm:inline">
              LIMITED TIME CHRISTMAS DROP
            </span>
            <span className="hidden text-white/40 sm:inline">·</span>
            <span className="hidden text-white/80 sm:inline">ALL CS MERCH 75% OFF</span>
          </div>
          <a
            href={SHOP_CONFIG.facebookPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-[#F5C92A] hover:underline"
          >
            FB.COM/RANLEDSHOP ↗
          </a>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6">
        {/* Brand */}
        <a
          href="#hero"
          className="btn-press flex min-w-0 shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5"
          aria-label="Ranled's Shop Home"
        >
          <img
            src={LOGO_IMAGE}
            alt="Ranled's Shop Logo"
            className="h-8 w-auto shrink-0 object-contain sm:h-10"
            width={44}
            height={40}
          />
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-lg font-extrabold tracking-wide text-[#141518] sm:text-xl">
              RANLED&apos;S SHOP
            </span>
            <span className="mt-0.5 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.16em] text-[#9E7B07] sm:text-[9px]">
              CS XMAS EDITION
            </span>
          </div>
        </a>

        {/* Editorial Bracket Links (Desktop) */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item.cat)}
              className="group rounded-md px-3 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#141518]/75 transition-colors hover:bg-[#FFFBEB] hover:text-[#141518]"
            >
              <span className="text-[#E5B91C] opacity-70 transition-opacity group-hover:opacity-100">[</span>{' '}
              {item.label}{' '}
              <span className="text-[#E5B91C] opacity-70 transition-opacity group-hover:opacity-100">]</span>
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Christmas BGM Toggle */}
          <button
            type="button"
            data-bgm-control="true"
            onClick={onToggleBgm}
            aria-label={bgmPlaying ? 'Pause Christmas BGM' : 'Play Christmas BGM'}
            title={bgmPlaying ? 'Pause Christmas BGM' : 'Play Cozy Christmas BGM'}
            className={`btn-press flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold sm:px-3 ${
              bgmPlaying
                ? 'border-[#E5B91C] bg-[#FFFBEB] text-[#141518] shadow-xs'
                : 'border-black/10 bg-white text-[#141518]/75 hover:border-[#E5B91C]/60'
            }`}
          >
            {bgmPlaying ? (
              <>
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="anim-eq-1 h-full w-[2px] rounded-full bg-[#D4A50B]" />
                  <span className="anim-eq-2 h-full w-[2px] rounded-full bg-[#B01717]" />
                  <span className="anim-eq-3 h-full w-[2px] rounded-full bg-[#D4A50B]" />
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-wider sm:inline">BGM ON</span>
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5 text-[#9E7B07]" />
                <span className="hidden font-mono text-[10px] uppercase tracking-wider sm:inline">XMAS BGM</span>
              </>
            )}
          </button>

          {/* Snow Toggle */}
          <button
            type="button"
            onClick={onToggleSnow}
            aria-label={snowEnabled ? 'Disable snowfall effect' : 'Enable snowfall effect'}
            title={snowEnabled ? 'Turn off snowfall' : 'Turn on snowfall'}
            className={`btn-press flex h-9 w-9 items-center justify-center rounded-full border ${
              snowEnabled
                ? 'border-[#E5B91C]/60 bg-[#FFFBEB] text-[#9E7B07]'
                : 'border-black/10 bg-white text-[#141518]/45 hover:text-[#141518]'
            }`}
          >
            <Snowflake className={snowEnabled ? 'h-4 w-4' : 'h-4 w-4 opacity-40'} />
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="btn-press relative flex h-9 items-center gap-2 rounded-full bg-[#141518] px-3.5 text-white shadow-sm hover:bg-[#23252a]"
          >
            <ShoppingBag className="h-4 w-4 text-[#F5C92A]" />
            <span className="hidden font-mono text-[11px] font-semibold tracking-wider sm:inline">BAG</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F5C92A] px-1.5 font-mono text-[11px] font-bold text-[#141518]">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="btn-press flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#141518] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Nav */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.06] bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.cat)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#141518] active:bg-[#FFFBEB]"
              >
                <span>
                  <span className="text-[#E5B91C]">[</span> {item.label} <span className="text-[#E5B91C]">]</span>
                </span>
                <span className="text-[10px] text-black/35">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
