import type { ReactNode } from 'react';

import { SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  index: string;
  en: string;
  title: string;
  description?: string;
  /** 标题前装饰符号（如取景器对焦标记），不传则不渲染 */
  marker?: ReactNode;
  className?: string;
}

/** 浅色字在深灰底上叠一层极淡暗影，进一步提升清晰度 */
const LIGHT_TEXT_SHADOW = '[text-shadow:0_1px_3px_rgba(12_17_22_/_0.45)]';

/**
 * 分区标题：取景器编号（亮暖金 HUD 小字） + 宋体中文标题 + 无衬线说明
 * 该区域直接落在深灰背景上，全部走浅色文字保证对比充足。
 */
export default function SectionHeading({
  index,
  en,
  title,
  description,
  marker,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div
        className={cn(
          "flex items-center gap-3 font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.2em] text-[#FCE9BE]",
          LIGHT_TEXT_SHADOW,
        )}
      >
        <span>{`[ ${index} ]`}</span>
        <span className="h-px w-8 bg-[#FCE9BE]/75" />
        <span className="text-[#EFF5F9]">{en}</span>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-3">
          {marker}
          <h2
            className={cn(
              SERIF_FONT,
              'text-[clamp(1.85rem,4.2vw,2.75rem)] font-semibold leading-[1.25] tracking-[0.02em] text-[#FBFDFE]',
              LIGHT_TEXT_SHADOW,
            )}
          >
            {title}
          </h2>
        </div>
        {description ? (
          <p
            className={cn(
              'max-w-xl text-[13px] font-normal leading-relaxed tracking-normal text-[#E8F0F6]',
              LIGHT_TEXT_SHADOW,
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
