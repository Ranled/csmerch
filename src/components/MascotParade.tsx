import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MASCOTS, MascotId } from '../data/catalog';

interface MascotParadeProps {
  activeMascot: MascotId | null;
  onSelectMascot: (id: MascotId) => void;
}

export function MascotParade({ activeMascot, onSelectMascot }: MascotParadeProps) {
  const [poppedId, setPoppedId] = useState<MascotId | null>(null);

  const handleMascotTap = (id: MascotId) => {
    setPoppedId(id);
    onSelectMascot(id);
    window.setTimeout(() => {
      setPoppedId((curr) => (curr === id ? null : curr));
    }, 450);

    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="mascots"
      className="relative scroll-mt-24 overflow-hidden border-y border-black/[0.07] bg-gradient-to-b from-[#FFFDF4] via-white to-[#F7F8FA] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#9E7B07] uppercase">
              <Sparkles className="h-3.5 w-3.5" /> [ ORIGINAL CS CHARACTERS ]
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none font-extrabold tracking-tight text-[#141518] uppercase sm:text-5xl">
              MEET THE MASCOT SQUAD
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-black/60 sm:text-right sm:text-sm">
            Tap any moving mascot below to filter the Christmas collection and find their shirts,
            button pins, keychains &amp; lanyards.
          </p>
        </div>

        {/* 6 Animated Transparent Mascots Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {MASCOTS.map((mascot) => {
            const isSelected = activeMascot === mascot.id;
            const isPopped = poppedId === mascot.id;
            return (
              <button
                key={mascot.id}
                type="button"
                onClick={() => handleMascotTap(mascot.id)}
                className={`btn-press group relative flex flex-col items-center rounded-2xl border p-4 text-center transition-colors ${
                  isSelected
                    ? 'border-[#141518] bg-[#FFFBEB] shadow-md ring-2 ring-[#F5C92A]/50'
                    : `border-black/[0.07] bg-white hover:border-[#E5B91C]`
                }`}
              >
                {/* Spider silk line detail */}
                {mascot.id === 'spider' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 h-6 w-[1px] -translate-x-1/2 bg-black/15"
                  />
                )}

                {/* Transparent Mascot Stage with Dedicated Smooth Animation */}
                <div className="relative flex h-28 w-full items-center justify-center sm:h-32">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-20 w-20 rounded-full opacity-45 blur-xl"
                    style={{ backgroundColor: mascot.accentDot }}
                  />
                  <img
                    src={mascot.image}
                    alt={mascot.name}
                    loading="lazy"
                    decoding="async"
                    className={`${mascot.animClass} relative z-10 max-h-24 w-auto object-contain drop-shadow-[0_8px_14px_rgba(20,21,24,0.16)] transition-transform duration-200 sm:max-h-28 ${
                      isPopped ? 'scale-110' : ''
                    }`}
                  />
                </div>

                {/* Name & Role */}
                <div className="mt-2 w-full">
                  <div className="flex items-center justify-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: mascot.accentDot }}
                    />
                    <span className="font-display text-lg leading-none font-bold tracking-wide text-[#141518] uppercase">
                      {mascot.name}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] tracking-wider text-[#9E7B07] uppercase">
                    {mascot.role}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-black/55">
                    &ldquo;{mascot.quote}&rdquo;
                  </p>
                </div>

                <span
                  className={`mt-3 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest uppercase ${
                    isSelected
                      ? 'bg-[#141518] text-[#F5C92A]'
                      : 'bg-[#F6F7FA] text-black/55 group-hover:bg-[#F5C92A] group-hover:text-[#141518]'
                  }`}
                >
                  {isSelected ? 'ACTIVE FILTER' : 'SEE MERCH →'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
