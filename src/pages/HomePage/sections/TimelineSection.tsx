import SectionHeading from '@/components/SectionHeading';
import { TIMELINE_NODES } from '@/data/timeline';
import { GOLD_LABEL_ON_DARK, GREY_LABEL_ON_DARK, PAGE_BODY, PAGE_TITLE, SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

/** 悬停时文字泛银白光晕（与全站卡片悬停光感一致） */
const GLOW_HOVER =
  'transition-[color,text-shadow] duration-300 group-hover:text-[#F7FAFC] group-hover:[text-shadow:0_0_14px_rgba(255_255_255_/_0.9),0_0_30px_rgba(255_255_255_/_0.45)]';

/** 成长轨迹：去卡片化，节点统一排在左侧轴线右侧 */
export default function TimelineSection() {
  return (
    <section id="timeline" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="04"
          en="GROWTH LOG"
          title="成长轨迹"
          description="世俗的眼光折不断我的翅膀，烈火燃烧中仍能飞翔。"
        />

        <div className="relative mt-6">
          {/* 轴线：统一在左，节点全部同侧排布 */}
          <div className="absolute bottom-4 left-[15px] top-2 w-px bg-[#F8FBFC]/40" />

          {TIMELINE_NODES.map((node) => (
            <div
              key={node.id}
              className="group relative pb-9 pl-11 last:pb-0 md:pb-11 md:pl-14"
            >
              {/* 对焦标记 */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-[7px] top-1.5 flex size-[18px] items-center justify-center rounded-full border border-[#F8FBFC]/55 bg-[#6A7581]',
                  node.pending ? 'border-dashed' : 'border-[#8F6D2E]/70',
                )}
              >
                  <span className={cn('size-1.5 rounded-full', node.pending ? 'bg-[#F8FBFC]/60' : 'bg-[#C9A45F]')} />
              </span>

              <div className="relative">
                <div className="flex flex-col items-start gap-y-2">
                  <span
                    className={cn(
                      "font-['IBM_Plex_Mono'] text-[11px] tracking-[0.16em]",
                      node.pending ? 'italic text-[#DFE8EE]' : GOLD_LABEL_ON_DARK,
                      GLOW_HOVER,
                    )}
                  >
                    {node.dateLabel}
                  </span>
                  <span
                    className={cn(
                      'max-w-full text-base leading-snug tracking-tight md:text-lg',
                      SERIF_FONT,
                      'font-bold',
                      node.pending ? 'text-[#E6EEF4]' : PAGE_TITLE,
                      GLOW_HOVER,
                    )}
                  >
                    {node.title}
                  </span>
                  {node.badge ? (
                    <span className={cn(GOLD_LABEL_ON_DARK, GLOW_HOVER)}>{node.badge}</span>
                  ) : null}
                  {node.pending ? (
                    <span className={cn(GREY_LABEL_ON_DARK, GLOW_HOVER)}>待补充</span>
                  ) : null}
                </div>

                {node.desc ? (
                  <p className={cn('mt-2 max-w-xl text-sm leading-relaxed', PAGE_BODY, GLOW_HOVER)}>{node.desc}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
