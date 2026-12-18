import { motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';

import SectionHeading from '@/components/SectionHeading';
import { GUEST_NOTE_TEXT, NO_RECORDING_TEXT, PENDING_TEXT } from '@/data/config';
import { PERFORMANCE_TOTAL, PERFORMANCE_YEARS, SHOW_STATS, MILESTONES, isGuestShow } from '@/data/performances';
import {
  BODY,
  CARD_HOVER,
  CARD_SURFACE,
  GOLD,
  GREY_LABEL_ON_DARK,
} from '@/lib/surfaces';
import { cn } from '@/lib/utils';

const MONO = "font-['IBM_Plex_Mono']";

/** 各年份取景面板色板：枚红 / 金 / 蓝 / 粉四色相的低饱和浅色版本（底色 + 文字 + 描边 + 年份字体气质） */
const YEAR_PALETTES = [
  {
    // 2023：枚红调（浅枚红 / 藕粉底 + 深莓果红字）
    surface: 'border-[#C69AA0] bg-[linear-gradient(158deg,#FBF4F5_0%,#EFDDDF_100%)]',
    hoverBg: 'hover:bg-[#F4E4E6]',
    corner: 'border-[#7A3E45]/45',
    yearType: "font-['Noto_Serif_SC'] text-[30px] font-bold tracking-[0.04em] md:text-[38px]",
    year: 'text-[#5C2130]',
    count: 'text-[#6E3139] tracking-[0.06em]',
    hud: 'text-[#96636D]',
    meta: 'text-[#7C4450]',
    line: 'bg-[#7A3E45]/28',
    btn: 'border-[#7A3E45]/35 group-hover:border-[#7A3E45]/65',
  },
  {
    // 2024：金调（浅米金 / 暖金底 + 深褐金字）
    surface: 'border-[#C9B48C] bg-[linear-gradient(158deg,#FCF7ED_0%,#EDE1C7_100%)]',
    hoverBg: 'hover:bg-[#F2E8D3]',
    corner: 'border-[#6B5426]/45',
    yearType: "font-['Noto_Serif_SC'] text-[30px] font-semibold tracking-[0.06em] md:text-[38px]",
    year: 'text-[#4A3410]',
    count: 'text-[#7A5A20] tracking-[0.08em]',
    hud: 'text-[#8A754A]',
    meta: 'text-[#6A5426]',
    line: 'bg-[#6B5426]/28',
    btn: 'border-[#6B5426]/35 group-hover:border-[#6B5426]/65',
  },
  {
    // 2025：蓝调（浅难蓝 / 灰蓝底 + 深蓝字）
    surface: 'border-[#A3B4C4] bg-[linear-gradient(158deg,#F3F7FB_0%,#DBE5EF_100%)]',
    hoverBg: 'hover:bg-[#E3EBF4]',
    corner: 'border-[#26455E]/45',
    yearType: "font-['Noto_Serif_SC'] text-[30px] font-bold tracking-[0.02em] md:text-[38px]",
    year: 'text-[#173C5C]',
    count: 'text-[#204B6E] tracking-[0.04em]',
    hud: 'text-[#68839B]',
    meta: 'text-[#3F5B75]',
    line: 'bg-[#26455E]/28',
    btn: 'border-[#26455E]/35 group-hover:border-[#26455E]/65',
  },
  {
    // 2026：粉调（浅樱花粉底 + 深枚粉字）
    surface: 'border-[#CFB0BA] bg-[linear-gradient(158deg,#FDF6F8_0%,#F2E1E6_100%)]',
    hoverBg: 'hover:bg-[#F7E8EC]',
    corner: 'border-[#6B4048]/40',
    yearType: "font-['Noto_Serif_SC'] text-[30px] font-semibold tracking-[0.08em] md:text-[38px]",
    year: 'text-[#5A2338]',
    count: 'text-[#7A2F48] tracking-[0.10em]',
    hud: 'text-[#9A6E7E]',
    meta: 'text-[#7C4557]',
    line: 'bg-[#6B4048]/28',
    btn: 'border-[#6B4048]/32 group-hover:border-[#6B4048]/62',
  },
  {
    // 2027：暂沿用 2026 粉调（待 2027 内容确定后可另配色）
    surface: 'border-[#CFB0BA] bg-[linear-gradient(158deg,#FDF6F8_0%,#F2E1E6_100%)]',
    hoverBg: 'hover:bg-[#F7E8EC]',
    corner: 'border-[#6B4048]/40',
    yearType: "font-['Noto_Serif_SC'] text-[30px] font-semibold tracking-[0.08em] md:text-[38px]",
    year: 'text-[#5A2338]',
    count: 'text-[#7A2F48] tracking-[0.10em]',
    hud: 'text-[#9A6E7E]',
    meta: 'text-[#7C4557]',
    line: 'bg-[#6B4048]/28',
    btn: 'border-[#6B4048]/32 group-hover:border-[#6B4048]/62',
  },
];

/** 取景框四角 L 形描边（沿用全站卡片语言） */
function CornerMarks({ color }: { color?: string }) {
  const line = color ?? 'border-[#0F1418]/40';

  return (
    <>
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute left-0 top-0 z-10 size-2 border-l border-t', line)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute right-0 top-0 z-10 size-2 border-r border-t', line)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute bottom-0 left-0 z-10 size-2 border-b border-l', line)}
      />
      <span
        aria-hidden="true"
        className={cn('pointer-events-none absolute bottom-0 right-0 z-10 size-2 border-b border-r', line)}
      />
    </>
  );
}

/** 公演场次记录：年份分组折叠卡 + 明细行（刻意区别于成长轨迹的竖向轴线） */
export default function PerformancesSection() {
  const [openYears, setOpenYears] = useState<string[]>([]);

  const allExpanded = openYears.length === PERFORMANCE_YEARS.length;

  const toggleYear = (year: string) => {
    setOpenYears((prev) => (prev.includes(year) ? prev.filter((item) => item !== year) : [...prev, year]));
  };

  const toggleAll = () => {
    setOpenYears(allExpanded ? [] : PERFORMANCE_YEARS.map((group) => group.year));
  };

  return (
    <section id="performances" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="06"
          en="SHOW LOG"
          title="公演场次记录"
          description="青春用它那稚嫩的指尖，让未完的剧本继续上演。"
          marker={
            <span
              aria-hidden="true"
              className="flex size-[18px] shrink-0 items-center justify-center self-center rounded-full border border-[#8F6D2E]/70 bg-[#6A7581]"
            >
              <span className="size-1.5 rounded-full bg-[#C9A45F]" />
            </span>
          }
        />

        {/* 分类统计题头：固定统计结果，仅作展示 */}
        <div className={cn(CARD_SURFACE, 'mt-6 overflow-hidden px-5 py-4 md:px-6 md:py-5')}>
          <CornerMarks />

          <div className="flex flex-col gap-3">
            <span className={cn(MONO, 'flex items-center gap-2.5 text-[9px] tracking-[0.24em] text-[#8B949B]')}>
              SETLIST STATS
              <span aria-hidden="true" className="h-px flex-1 bg-[#0F1418]/12" />
            </span>

            {/* 分类明细：每种分类单独一行，纵向逐条排列 */}
            <div className="flex flex-col">
              {SHOW_STATS.map((item) => (
                <div key={item.label} className="flex flex-col gap-1 py-1.5">
                  <div className="flex items-center gap-3">
                    <span className="min-w-0 text-[12px] leading-snug tracking-[0.02em] text-[#3B4249]">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-0 min-w-4 flex-1 border-t border-dotted border-[#0F1418]/30"
                    />
                    <span className="flex shrink-0 items-baseline gap-1.5">
                      <span className={cn(MONO, 'text-[13px] font-bold leading-none tracking-[0.04em]', GOLD)}>
                        {item.count}
                      </span>
                      <span className="text-[10px] leading-none text-[#5C666F]">场</span>
                    </span>
                  </div>

                  {item.span ? (
                    <span className={cn(MONO, 'text-[10px] tracking-[0.08em] text-[#8B949B]')}>
                      {item.span}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            {/* 场数成就：50/100/150/200 场达成记录 */}
            <div className="flex flex-col gap-1.5 border-t border-dotted border-[#0F1418]/15 pt-2.5">
              <p className={cn(MONO, 'text-[10px] leading-relaxed text-[#8B949B]')}>{GUEST_NOTE_TEXT}</p>
              <span className={cn(MONO, 'text-[9px] tracking-[0.24em] text-[#8B949B]')}>
                MILESTONES
              </span>
              <div className="flex flex-col gap-1.5">
                {MILESTONES.map((m) => (
                  <span key={m.label} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[6px] size-1.5 shrink-0 rounded-full bg-[#8A672A]" />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className={cn(MONO, 'text-[12px] font-bold leading-none', GOLD)}>{m.label}</span>
                        <span className={cn(MONO, 'text-[10px] tracking-[0.08em]', GOLD)}>{m.date}</span>
                      </span>
                      <span className="text-[10px] leading-relaxed tracking-[0.04em] text-[#5C666F]">{m.show}</span>
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* 合计：单独收尾一块，字号明显大于分类数字 */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2">
              <span className={cn(MONO, 'text-[9px] tracking-[0.24em] text-[#8B949B]')}>TOTAL</span>
              <span className="text-[11px] tracking-[0.14em] text-[#5C666F]">总场数</span>
              <span
                className={cn(
                  MONO,
                  'text-[30px] font-bold leading-none tracking-[0.02em] md:text-[34px]',
                  GOLD,
                )}
              >
                {PERFORMANCE_TOTAL}
              </span>
              <span className="text-[12px] font-bold leading-none text-[#5C666F]">场</span>
            </div>
          </div>
        </div>

        {/* 工具条：总场次统计 + 一键展开 / 收起 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1', GREY_LABEL_ON_DARK)}>
            <span>总场次 {PERFORMANCE_TOTAL}</span>
            <span aria-hidden="true" className="h-px w-5 bg-[#DEE7ED]/55" />
            <span>{PERFORMANCE_YEARS.length} 个年份</span>
          </span>

          <button
            type="button"
            onClick={toggleAll}
            aria-pressed={allExpanded}
            className={cn(
              'inline-flex items-center gap-2 border border-[#F8FBFC]/45 bg-white/10 px-3.5 py-2 transition-colors duration-300 hover:border-white hover:bg-white/20',
              MONO,
              'text-[10px] tracking-[0.16em] text-[#F2F7FA]',
            )}
          >
            {allExpanded ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
            {allExpanded ? '全部收起' : '全部展开'}
          </button>
        </div>

        {/* 年份分组卡 */}
        <div className="mt-4 flex flex-col gap-3">
          {PERFORMANCE_YEARS.map((group, index) => {
            const isOpen = openYears.includes(group.year);
            const palette = YEAR_PALETTES[index % YEAR_PALETTES.length];
            const mainItems = group.items.filter((item) => !isGuestShow(item.show));

            return (
              <article
                key={group.year}
                className={cn('relative', palette.surface, CARD_HOVER, 'overflow-hidden')}
              >
                <CornerMarks color={palette.corner} />

                <button
                  type="button"
                  onClick={() => toggleYear(group.year)}
                  aria-expanded={isOpen}
                  aria-controls={`performances-${group.year}`}
                  className={cn(
                    'group flex w-full items-center gap-4 px-5 py-6 text-left transition-colors duration-300 md:px-8 md:py-7',
                    palette.hoverBg,
                  )}
                >
                  {/* 年份 + 场次条数：衬线大字 + 发丝线留白 */}
                  <span className="flex min-w-0 flex-1 flex-col gap-2.5">
                    <span className={cn(MONO, 'text-[9px] tracking-[0.24em]', palette.hud)}>
                      {`FILE ${String(index + 1).padStart(2, '0')} / ${group.year}`}
                    </span>

                    <span className="flex min-h-[32px] flex-nowrap items-baseline gap-x-3 md:min-h-[40px]">
                      <span
                        className={cn(
                          'shrink-0 leading-none',
                          palette.yearType,
                          palette.year,
                        )}
                      >
                        {group.year}
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn('mb-1 h-px min-w-4 max-w-8 flex-1', palette.line)}
                      />

                      <span className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
                        <span className={cn(MONO, 'text-[13px] font-bold', palette.count)}>
                          {mainItems.length}
                        </span>
                        <span className={cn(MONO, 'text-[10px] font-bold tracking-[0.18em]', palette.meta)}>
                          SHOWS
                        </span>
                        <span className={cn('text-[11px] font-bold tracking-[0.04em]', palette.meta)}>
                          / {mainItems.length} 场
                        </span>
                      </span>
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center border transition-colors duration-300',
                      palette.btn,
                      palette.meta,
                    )}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>

                {isOpen ? (
                  <motion.ul
                    id={`performances-${group.year}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="divide-y divide-[#0F1418]/10 border-t border-[#0F1418]/12"
                  >
                    {group.items.map((item) => (
                      <li
                        key={`${group.year}-${item.no}`}
                        className="px-5 py-3.5 transition-colors duration-200 hover:bg-[#E7EBEF] md:px-8"
                      >
                        {/* 日期行（暖金色等宽字）+ 次要场次序号 */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className={cn(MONO, 'text-[11px] tracking-[0.12em]', GOLD)}>{item.date}</span>
                          <span aria-hidden="true" className="h-px w-3 bg-[#8A672A]/35" />
                          {isGuestShow(item.show) ? (
                            <span className={cn(MONO, 'text-[9px] tracking-[0.12em] text-[#8B949B]')}>【助演】</span>
                          ) : (
                            <span className={cn(MONO, 'text-[9px] tracking-[0.12em] text-[#8B949B]')}>
                              {`NO.${String(item.no).padStart(3, '0')}`}
                            </span>
                          )}
                        </div>

                        {/* 公演名称另起一行；右侧录播跳转或兜底占位 */}
                        <div className="mt-1.5 flex items-start justify-between gap-3">
                          <p className={cn('min-w-0 text-[13px] leading-relaxed', BODY)}>{item.show}</p>

                          {item.video ? (
                            <a
                              href={item.video}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="查看 B 站录播"
                              aria-label={`查看《${item.show}》B站录播`}
                              className="mt-0.5 flex shrink-0 items-center gap-1 text-[#8A672A] transition-colors duration-200 hover:text-[#C9A45F]"
                            >
                              <ArrowUpRight className="size-3.5" />
                            </a>
                          ) : (
                            <span
                              className={cn(
                                MONO,
                                'mt-0.5 shrink-0 text-right text-[10px] leading-relaxed tracking-[0.08em] text-[#8B949B]',
                              )}
                            >
                              {NO_RECORDING_TEXT}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                    {group.items.length === 0 ? (
                      <li className="px-5 py-4 md:px-8">
                        <span className={cn(MONO, 'text-[11px] tracking-[0.12em]', palette.meta)}>
                          {PENDING_TEXT}
                        </span>
                      </li>
                    ) : null}
                  </motion.ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
