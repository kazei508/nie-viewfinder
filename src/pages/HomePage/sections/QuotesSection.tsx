import SectionHeading from '@/components/SectionHeading';
import { QUOTES } from '@/data/quotes';
import { SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

const MONO = "font-['IBM_Plex_Mono']";

/** 深灰底上的浅色文字：叠一层极淡暗影提升清晰度（与全站标题一致） */
const LIGHT_TEXT_SHADOW = '[text-shadow:0_1px_3px_rgba(12_17_22_/_0.45)]';

/** 个人语录：大字语录 + 小字出处，纵向排列，直接排版于深灰底 */
export default function QuotesSection() {
  return (
    <section id="quotes" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="05"
          en="QUOTES"
          title="个人语录"
          description="不管时间给什么历练，曾许下的誓言我们不会变。"
          marker={
            <span
              aria-hidden="true"
              className="flex size-[18px] shrink-0 items-center justify-center self-center rounded-full border border-[#8F6D2E]/70 bg-[#6A7581]"
            >
              <span className="size-1.5 rounded-full bg-[#C9A45F]" />
            </span>
          }
        />

        <div className="mt-6 max-w-3xl md:mt-8">
          {QUOTES.map((quote, index) => (
            <figure
              key={quote.id}
              className={cn(
                'flex gap-4 py-6 md:gap-6 md:py-7',
                index !== 0 && 'border-t border-[#FBFDFE]/12',
              )}
            >
              {/* 序号：等宽小字，作为语录的取景刻度 */}
              <span
                aria-hidden="true"
                className={cn(MONO, 'mt-2 shrink-0 text-[10px] tracking-[0.2em] text-[#FCE9BE]/85', LIGHT_TEXT_SHADOW)}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="min-w-0 flex-1">
                <blockquote
                  className={cn(
                    SERIF_FONT,
                    'text-[clamp(1.05rem,2.3vw,1.45rem)] font-medium leading-[1.8] tracking-[0.02em]',
                    quote.pending ? 'text-[#E4EDF3]' : 'text-[#FBFDFE]',
                    LIGHT_TEXT_SHADOW,
                  )}
                >
                  {quote.content}
                </blockquote>

                <figcaption
                  className={cn(
                    'mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2',
                    MONO,
                    'text-[10px] tracking-[0.16em] text-[#FCE9BE]/85',
                    LIGHT_TEXT_SHADOW,
                  )}
                >
                  <span aria-hidden="true" className="h-px w-5 shrink-0 bg-[#FCE9BE]/60" />
                  <span>{quote.source}</span>
                  {quote.pending ? (
                    <span className="border border-dashed border-[#E4EDF3]/55 px-1.5 py-0.5 text-[9px] tracking-[0.14em] text-[#E4EDF3]/90">
                      待补充
                    </span>
                  ) : null}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
