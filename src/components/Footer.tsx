import { ArrowUp, Focus } from 'lucide-react';

import { SITE_NAME } from '@/data/config';
import { SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/68">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-start gap-3">
          <span className="relative mt-0.5 flex size-7 shrink-0 items-center justify-center border border-[#0F1418]/35 bg-white/70">
            <Focus className="size-3.5 text-[#0F1418]" />
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-baseline gap-2">
              <span className={cn(SERIF_FONT, 'text-lg font-semibold tracking-[0.04em] text-[#FBFDFE]')}>
                {SITE_NAME}
              </span>
              <span className="text-xs font-normal leading-relaxed text-[#DEE7ED]">@小镊子不夹人</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#DEE7ED]">
              非官方粉丝应援站 · Made with ♡ for 捏捏 · {year}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 border border-[#0F1418]/35 bg-white/70 px-3 py-2 text-[11px] tracking-wider text-[#1F262C] transition-all duration-300 hover:border-[#0F1418]/60 hover:text-[#0F1418] hover:shadow-[0_0_24px_-6px_rgba(255_255_255_/_0.9)]"
          >
            回到顶端
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
