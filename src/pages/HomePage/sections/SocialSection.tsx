import { Lock } from 'lucide-react';

import PlatformLogo from '@/components/PlatformLogo';
import SectionHeading from '@/components/SectionHeading';
import { PENDING_TEXT } from '@/data/config';
import { SOCIALS } from '@/data/socials';
import type { ISocialLink } from '@/data/socials';
import { CARD_HOVER, CARD_SURFACE, INK, MUTED } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

/** 左侧品牌标识：单色暖金，尺寸与标题文字齐平，不再使用头像框 */
const LOGO_WRAP = 'flex shrink-0 items-center text-[#8A672A]';

function WeiboCard({ social }: { social: ISocialLink }) {
  const cardInner = (
    <>
      <span className={LOGO_WRAP}>
        <PlatformLogo platformKey={social.key} initial={social.initial} />
      </span>

      {/* 标题行：平台名 + ID 同行不换行；整卡即链接，ID 不再单独做锚点 */}
      <h3
        className={cn(
          'flex min-w-0 items-center gap-2 whitespace-nowrap text-base font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#0E1114]',
          INK,
        )}
      >
        <span className="shrink-0">{social.platform}</span>
        <span aria-hidden="true" className="shrink-0 text-[#C3CAD1]">
          ·
        </span>
        <span className="min-w-0 truncate">{social.accountName}</span>
      </h3>
    </>
  );

  const cardClass = cn('group flex h-full items-center gap-2.5 px-5 py-4', CARD_SURFACE, CARD_HOVER);

  if (!social.url) {
    return <div className={cardClass}>{cardInner}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer')}
      className={cn(cardClass, 'cursor-pointer text-left')}
    >
      {cardInner}
    </button>
  );
}

function PlatformCard({ social }: { social: ISocialLink }) {
  const isActive = social.status === 'active' && Boolean(social.url);
  const isPending = social.status === 'pending';
  /** 账号名为「待补充」时仍走灰色占位文案（与是否可点击无关） */
  const isNamePending = social.accountName === PENDING_TEXT;

  const cardInner = (
    <>
      {/* 左侧品牌标识：平台 logo 与标题同行齐平，不再使用方形头像框 */}
      <span className={LOGO_WRAP}>
        <PlatformLogo platformKey={social.key} initial={social.initial} />
      </span>

      {/* 标题行：平台名 + 账号/状态同行不换行；整卡即链接，不再单独做锚点 */}
      <h3
        className={cn(
          'flex min-w-0 items-center gap-2 whitespace-nowrap text-base font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#0E1114]',
          INK,
        )}
      >
        {social.hidePlatformLabel ? null : (
          <>
            <span className="shrink-0">{social.platform}</span>
            <span aria-hidden="true" className="shrink-0 text-[#C3CAD1]">
              ·
            </span>
          </>
        )}
        <span className={cn('min-w-0 truncate', (isPending || isNamePending) && cn('italic', MUTED))}>
          {social.accountName}
        </span>
        {social.uid ? (
          <>
            <span aria-hidden="true" className="shrink-0 text-[#C3CAD1]">
              ·
            </span>
            <span className="shrink-0 font-normal tabular-nums text-[#6B747C]">{social.uid}</span>
          </>
        ) : null}
        {isPending ? <Lock aria-hidden="true" className="size-3.5 shrink-0 text-[#9AA3AD]" /> : null}
      </h3>
    </>
  );

  const cardClass = cn('group flex h-full items-center gap-2.5 px-5 py-4', CARD_SURFACE, CARD_HOVER);

  if (isActive && social.url) {
    return (
      <button
      type="button"
      onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer')}
      className={cn(cardClass, 'cursor-pointer text-left')}
    >
        {cardInner}
      </button>
    );
  }

  return (
    <div aria-disabled="true" className={cn(cardClass, isPending && 'cursor-not-allowed')}>
      {cardInner}
    </div>
  );
}

export default function SocialSection() {
  return (
    <section id="social" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="02"
          en="SNS"
          title="社交媒体"
          description="点击卡片即可在新窗口打开对应平台。"
        />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIALS.map((social) =>
            social.key === 'weibo' ? (
              <WeiboCard key={social.key} social={social} />
            ) : (
              <PlatformCard key={social.key} social={social} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
