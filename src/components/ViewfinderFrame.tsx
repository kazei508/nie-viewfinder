import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface ViewfinderFrameProps {
  children?: ReactNode;
  className?: string;
  /** dark: 深底用银白框线；light: 银白浅底卡片用暖金框线 */
  tone?: 'light' | 'dark';
  /** 四角框线尺寸，如 'size-5' */
  cornerSize?: string;
  /** 对焦刻度（上下中线短刻度） */
  ticks?: boolean;
  dashed?: boolean;
}

const CORNERS = [
  'left-0 top-0 border-l-2 border-t-2',
  'right-0 top-0 border-r-2 border-t-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2',
];

/** 取景框：四角 L 形框线 + 可选对焦刻度，核心视觉意象 */
export default function ViewfinderFrame({
  children,
  className,
  tone = 'dark',
  cornerSize = 'size-5',
  ticks = false,
  dashed = false,
}: ViewfinderFrameProps) {
  const cornerColor = tone === 'dark' ? 'border-background/55' : 'border-[#8F6D2E]/80';
  const tickColor = tone === 'dark' ? 'bg-background/35' : 'bg-[#8F6D2E]/55';

  return (
    <div className={cn('relative', className)}>
      {CORNERS.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute z-10',
            cornerSize,
            position,
            dashed ? 'border-dashed' : '',
            cornerColor,
          )}
        />
      ))}

      {ticks ? (
        <>
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute left-0 top-1/2 h-px w-2.5 -translate-y-1/2', tickColor)}
          />
          <span
            aria-hidden="true"
            className={cn('pointer-events-none absolute right-0 top-1/2 h-px w-2.5 -translate-y-1/2', tickColor)}
          />
        </>
      ) : null}

      {children}
    </div>
  );
}
