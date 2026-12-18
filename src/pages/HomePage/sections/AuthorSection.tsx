import { History, Info } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import { SITE_NAME } from '@/data/config';
import {
  BODY,
  CARD_HOVER,
  CARD_SURFACE,
  SERIF_FONT,
  GOLD_LABEL,
  INK,
  MUTED,
} from '@/lib/surfaces';
import { cn } from '@/lib/utils';

const STATEMENTS = [
  '「取景框」为非官方粉丝应援站，由粉丝自发搭建与维护，仅用于兴趣记录与同好交流，不代表聂渝景本人、其所属公司或任何官方机构。',
  '站内出现的姓名、公式照、影像、文字及其他相关资料，版权归原作者及北京丝芭文化传媒有限公司所有，本站仅作非商业性展示与分享。',
  '若权利人认为相关内容存在侵权，核实后将第一时间删除或修正。',
];

interface IChangelog {
  date: string;
  text?: string;
  lines?: string[];
}

/** 更新日志：后续版本迭代在此追加条目，最新一条排在最前 */
const CHANGELOG: IChangelog[] = [
  {
    date: '2026.12.18',
    lines: [
      '修正公演总场次计算规则（不含助演场次），并设置特殊场数达成记录。',
      '公演条目支持跳转对应 B 站公演回放',
    ],
  },
  { date: '2026.12.14', text: '「捏捏的取景框」正式上线，站内内容持续补充完善中。' },
];

export default function AuthorSection() {
  return (
    <section id="author" className="w-full scroll-mt-20 pb-12 pt-2 md:pb-16">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="08"
          en="DISCLAIMER"
          title="作者声明"
          description="取景框主理人：@小镊子不夹人"
        />

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={cn(CARD_SURFACE, CARD_HOVER, 'p-6 md:p-8')}>
            <ol className="space-y-5">
              {STATEMENTS.map((statement, index) => (
                <li key={statement} className="flex items-start gap-4">
                  <span className={cn('mt-1 shrink-0', GOLD_LABEL)}>{String(index + 1).padStart(2, '0')}</span>
                  <p className={cn('text-sm leading-relaxed', BODY)}>{statement}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-4">
            <div className={cn(CARD_SURFACE, CARD_HOVER, 'p-6')}>
              <div className={cn('flex items-center gap-2 uppercase', GOLD_LABEL)}>
                <Info className="size-3.5" />
                SITE INFO
              </div>

              <dl className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[#C3CAD1] pb-3">
                  <dt className={cn('text-xs', MUTED)}>站点名称</dt>
                  <dd className={cn('text-sm font-medium', INK)}>{SITE_NAME}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-[#C3CAD1] pb-3">
                  <dt className={cn('text-xs', MUTED)}>站点性质</dt>
                  <dd className={cn('text-sm font-medium', INK)}>非官方粉丝应援站</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className={cn('text-xs', MUTED)}>资料状态</dt>
                  <dd className={cn('text-sm font-medium', INK)}>持续补充中</dd>
                </div>
              </dl>
            </div>

            <div
              className={cn(
                CARD_HOVER,
                'relative overflow-hidden border border-[#C3A45F]/70 bg-[linear-gradient(158deg,#FAFBFC_0%,#E6EBEE_100%)] p-6',
              )}
            >
              <p className={cn(SERIF_FONT, 'text-[19px] font-semibold leading-relaxed tracking-[0.02em]', INK)}>
                「像曾经做过的梦那样，伫立在舞台中央。想要被看见的执念，从未改变」
              </p>
            </div>
          </div>
        </div>

        <div className={cn(CARD_SURFACE, CARD_HOVER, 'mt-4 p-6 md:p-8')}>
          <div className={cn('flex items-center gap-2 uppercase', GOLD_LABEL)}>
            <History className="size-3.5" />
            CHANGELOG · 更新日志
          </div>
          <ul className="mt-5 space-y-4">
            {CHANGELOG.map((item) => (
              <li key={item.date} className="flex items-start gap-4">
                <span className={cn('mt-1 shrink-0 font-mono text-xs leading-relaxed', MUTED)}>{item.date}</span>
                <div className="flex min-w-0 flex-col gap-1">
                  {(item.lines ?? [item.text ?? '']).map((line, index) => (
                    <p key={index} className={cn('text-sm leading-relaxed', BODY)}>{line}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
