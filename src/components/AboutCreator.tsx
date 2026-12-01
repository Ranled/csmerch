import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { LOGO_IMAGE, SHOP_CONFIG } from '../data/catalog';

export function AboutCreator() {
  const { owner } = SHOP_CONFIG;

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="chamfer-card relative border border-black/[0.08] bg-[#F8F9FB] p-6 sm:p-10">
          {/* Subtle Peeking Transparent Mascots (lowkey, non-intrusive) */}
          <img
            src="./assets/mascots/panda.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="anim-panda pointer-events-none absolute -top-6 right-4 hidden w-24 drop-shadow-md select-none sm:block"
          />
          <img
            src="./assets/mascots/fish.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="anim-fish pointer-events-none absolute right-6 -bottom-5 hidden w-20 drop-shadow-md select-none md:block"
          />

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            {/* Left Minimal Identity Column */}
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#9E7B07] uppercase">
                [ BEHIND THE SHOP ]
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5B91C]/40 bg-white p-2 shadow-xs">
                  <img
                    src={LOGO_IMAGE}
                    alt="RL Mark"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2 className="font-display text-2xl leading-tight font-extrabold tracking-wide text-[#141518] uppercase sm:text-3xl">
                    {owner.name}
                  </h2>
                  <p className="font-mono text-[11px] text-black/55">
                    {owner.course}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-black/60">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#141518]">
                  <MapPin className="h-3 w-3 text-[#9E7B07]" />
                  {owner.location}
                </span>
              </div>
            </div>

            {/* Right Quiet Note & Direct DM Link */}
            <div className="flex flex-col justify-between gap-5 md:col-span-7 md:border-l md:border-black/[0.07] md:pl-8">
              <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                {owner.note}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SHOP_CONFIG.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-full bg-[#141518] px-4 py-2.5 font-mono text-[11px] font-bold tracking-wider text-[#F5C92A] uppercase hover:bg-[#24272d]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  MESSAGE RANLED&apos;S SHOP
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="font-mono text-[10px] text-black/45">
                  Questions on orders or meetup in Ibajay, Aklan? Feel free to DM anytime.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
