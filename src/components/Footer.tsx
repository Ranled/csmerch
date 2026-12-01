import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { LOGO_IMAGE, SHOP_CONFIG } from '../data/catalog';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-black/10 bg-[#141518] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-24 sm:px-6 sm:pt-12 sm:pb-20">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 p-2">
              <img
                src={LOGO_IMAGE}
                alt="Ranled's Shop Logo"
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <p className="font-display text-2xl leading-none font-extrabold tracking-wide text-[#F5C92A] uppercase">
                {SHOP_CONFIG.name}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                {SHOP_CONFIG.org}
              </p>
            </div>
          </div>

          {/* Center playful peeking Apple Worm mascot */}
          <div className="hidden items-center gap-3 lg:flex">
            <img
              src="./assets/mascots/apple.webp"
              alt="Cool Apple Worm Mascot"
              loading="lazy"
              decoding="async"
              className="anim-apple h-14 w-auto object-contain"
            />
            <div className="font-mono text-[10px] leading-relaxed text-white/60">
              <p className="font-bold text-[#F5C92A]">LIMITED CHRISTMAS 75% OFF</p>
              <p>Orders confirmed directly via Facebook DM.</p>
            </div>
          </div>

          {/* Direct Facebook Page Link */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SHOP_CONFIG.facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 rounded-full bg-[#F5C92A] px-4 py-2.5 font-mono text-[11px] font-extrabold tracking-wider text-[#141518] uppercase hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" />
              FACEBOOK.COM/RANLEDSHOP
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 font-mono text-[10px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SHOP_CONFIG.name} · Curated by {SHOP_CONFIG.owner.name}</p>
          <p>Merry Christmas &amp; Happy Holidays 🎄</p>
        </div>
      </div>
    </footer>
  );
}
