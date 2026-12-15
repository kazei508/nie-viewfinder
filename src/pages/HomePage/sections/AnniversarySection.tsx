import SectionHeading from '@/components/SectionHeading';
import ViewfinderFrame from '@/components/ViewfinderFrame';
import { ANNIVERSARIES, BIRTH_DAY, BIRTH_MONTH, BIRTH_YEAR } from '@/data/anniversaries';
import { useNow } from '@/hooks/useNow';
import { birthdayCountdown, elapsedSince } from '@/lib/time';
import { CARD_HOVER, CARD_SURFACE, GOLD, GOLD_LABEL, GREY_LABEL, INK, MUTED } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

/**
 * 右上角区块角标（出道 / 入队 / 生日）统一规格：
 * 优设标题黑（硬朗方正的标题黑体，非书法 / 非黄油体）+ 双倍字号，颜色沿用全站灰调。
 */
const CORNER_LABEL =
  "font-['YouSheBiaoTiHei','Noto_Sans_SC',sans-serif] text-[36px] font-normal leading-none tracking-[0.04em] text-[#5C666F]";

/** 大数字与右侧斜线单位的共用字号，保证两者视觉齐平 */
const READING_SIZE = 'text-[clamp(2.75rem,6.4vw,4.25rem)]';

/**
 * 数字右侧单位（/ DAYS、入队以来 / DAYS、DAYS LEFT 共用）：
 * 比大数字小一档的小字规格，单行不换行，与数字同基线对齐。
 */
const UNIT_LABEL =
  "font-['IBM_Plex_Mono'] shrink-0 whitespace-nowrap text-[11px] uppercase leading-none tracking-[0.14em] text-[#5C666F]";

/** 取景器刻度尺：12 段短线，用于读数区下方的仪器感分隔 */
function TickRuler() {
  return (
    <div aria-hidden="true" className="mt-3 flex items-end gap-1">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className={cn('w-px bg-[#1A1E23]/25', index % 4 === 0 ? 'h-2.5' : 'h-1.5')}
        />
      ))}
      <span className="ml-1 h-px flex-1 bg-[#1A1E23]/15" />
    </div>
  );
}

/** 读数条：三/四格数字 + 单位同行并排（如「3 年」），单位不换行 */
function ReadingStrip({ items }: { items: { unit: string; value: string }[] }) {
  return (
    <div
      className="mt-4 grid divide-x divide-[#C3CAD1] border-y border-[#C3CAD1] py-2.5"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <div key={item.unit} className="flex items-baseline justify-center gap-1 px-1">
          <span
            className={cn("font-['Oswald'] text-base font-semibold leading-none tabular-nums", INK)}
          >
            {item.value}
          </span>
          <span className={cn('whitespace-nowrap', GREY_LABEL)}>{item.unit}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnniversarySection() {
  const now = useNow(60_000);
  const countdown = birthdayCountdown(now, BIRTH_MONTH, BIRTH_DAY);
  /** 下一次生日的年龄：目标年份 − 出生年份，随倒计时年份顺延自动变化 */
  const targetAge = countdown.target.getFullYear() - BIRTH_YEAR;

  return (
    <section id="anniversary" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="03"
          en="ANNIVERSARY"
          title="特殊纪念日"
          description="人生像漫长旅途，永远记得曾和你并肩出发。"
        />

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ANNIVERSARIES.map((item) => {
            const elapsed = elapsedSince(item.date, now);

            return (
              <ViewfinderFrame
                key={item.id}
                tone="light"
                cornerSize="size-6"
                ticks
                className={cn(CARD_SURFACE, CARD_HOVER, 'flex h-full flex-col justify-between p-6 md:p-7')}
              >
                <div>
                  {/* 顶部标签条 */}
                  <div className="flex items-center justify-between gap-3">
                    <span className={cn('flex items-center gap-2 uppercase', GOLD_LABEL)}>
                      <span className="size-1.5 rotate-45 bg-[#8F6D2E]" />
                      {item.label}
                    </span>
                    <span className={CORNER_LABEL}>{item.cornerLabel}</span>
                  </div>

                  {/* 主读数：已经（小字前缀）+ 大数字 + 单位靠右，同一行基线对齐不换行 */}
                  <div className="mt-6 flex flex-nowrap items-baseline gap-2.5 whitespace-nowrap">
                    <span className={UNIT_LABEL}>已经</span>
                    <span
                      className={cn(
                        "font-['Oswald'] font-semibold leading-none tabular-nums",
                        READING_SIZE,
                        GOLD,
                      )}
                    >
                      {elapsed.totalDays.toLocaleString('en-US')}
                    </span>
                    {/* 单位：统一为小字规格的「/ DAYS」，与数字基线齐平、单行显示 */}
                    <span className={UNIT_LABEL}>/ DAYS</span>
                  </div>

                  <TickRuler />

                  {/* 读数条 */}
                  <ReadingStrip
                    items={[
                      { unit: '年', value: String(elapsed.years) },
                      { unit: '个月', value: String(elapsed.months) },
                      { unit: '天', value: String(elapsed.days) },
                    ]}
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-[#C3CAD1] pt-3.5">
                  <span className={cn('min-w-0 text-[10px] leading-relaxed tracking-wide', MUTED)}>{item.footerText}</span>
                  <span className={cn('flex items-center gap-1.5 uppercase', GREY_LABEL)}>
                    <span className="size-1.5 rounded-full bg-[#8F6D2E]" />
                    LIVE
                  </span>
                </div>
              </ViewfinderFrame>
            );
          })}

          {/* 生日倒计时 */}
          <ViewfinderFrame
            tone="light"
            cornerSize="size-6"
            ticks
            className={cn(
              CARD_HOVER,
              'relative flex h-full flex-col justify-between border border-[#C3A45F]/70 bg-[linear-gradient(158deg,#FDFDFE_0%,#EBEFF2_100%)] p-6 md:p-7',
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className={cn('flex items-center gap-2 uppercase', GOLD_LABEL)}>
                  <span className="size-1.5 rotate-45 bg-[#8F6D2E]" />
                  BIRTHDAY
                </span>
                <span className={CORNER_LABEL}>生日</span>
              </div>

              {countdown.isTargetDay ? (
                <>
                  <p className={cn("mt-6 font-['Oswald'] text-[clamp(1.9rem,4.6vw,2.75rem)] font-semibold leading-tight", GOLD)}>
                    HAPPY BIRTHDAY
                  </p>
                  <TickRuler />
                  <p className={cn('mt-4 text-xs leading-relaxed', MUTED)}>06 月 05 日 · 今天的主角是捏捏</p>
                  <ReadingStrip items={[{ unit: '月', value: '06' }, { unit: '日', value: '05' }]} />
                </>
              ) : (
                <>
                  {/* 主读数：距离下一次生日剩余天数（只算天，不再显示时分秒） */}
                  <p className={cn('mt-6', GREY_LABEL)}>{`距离${targetAge}岁生日还有`}</p>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span
                      className={cn(
                        "font-['Oswald'] text-[clamp(2.75rem,6.4vw,4.25rem)] font-semibold leading-none tabular-nums",
                        GOLD,
                      )}
                    >
                      {countdown.days}
                    </span>
                    <span className={UNIT_LABEL}>天</span>
                  </div>

                  <TickRuler />
                </>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end border-t border-[#C3CAD1] pt-3.5">
              <span className={cn('flex items-center gap-1.5 uppercase', GREY_LABEL)}>
                <span className={cn('size-1.5 rounded-full bg-[#8F6D2E]', !countdown.isTargetDay && 'animate-pulse')} />
                LIVE
              </span>
            </div>
          </ViewfinderFrame>
        </div>
      </div>
    </section>
  );
}
