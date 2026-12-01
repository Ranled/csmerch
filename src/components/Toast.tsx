import { Check, ShoppingBag } from 'lucide-react';

interface ToastProps {
  message: string | null;
  showBagAction?: boolean;
  onOpenCart: () => void;
}

export function Toast({ message, showBagAction, onOpenCart }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed top-20 right-4 z-50 transition-all duration-200 sm:right-6 ${
        message ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
      }`}
    >
      {message && (
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#E5B91C]/60 bg-[#141518] py-2 pr-3 pl-3 text-white shadow-xl">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5C92A] text-[#141518]">
            <Check className="h-3.5 w-3.5 stroke-[2.75]" />
          </span>
          <span className="max-w-[230px] text-xs font-medium leading-snug sm:max-w-xs">
            {message}
          </span>
          {showBagAction && (
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-press ml-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#F5C92A] uppercase hover:bg-white/25"
            >
              <ShoppingBag className="h-3 w-3" /> BAG
            </button>
          )}
        </div>
      )}
    </div>
  );
}
