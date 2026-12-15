import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarHeart,
  Focus,
  Info,
  Menu,
  MessageSquare,
  Milestone,
  Quote,
  Share2,
  Sparkles,
  Ticket,
  User,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { NAV_ITEMS } from '@/data/nav';
import type { NavIconKey } from '@/data/nav';
import { SITE_NAME, SITE_TAGLINE } from '@/data/config';
import { HUD_SM, SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

const ICONS: Record<NavIconKey, LucideIcon> = {
  focus: Focus,
  user: User,
  calendar: CalendarHeart,
  milestone: Milestone,
  stage: Ticket,
  quote: Quote,
  share: Share2,
  sparkle: Sparkles,
  message: MessageSquare,
  info: Info,
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  /** 页内锚点跳转：平滑滚动 + 同步 hash（纯前端实现，不依赖平台组件） */
  const goToAnchor = (hash: string) => {
    const el = document.querySelector(hash);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navigate(hash);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          scrolled || open
            ? 'border-[#0F1418]/12 bg-white/92 shadow-[0_1px_0_rgba(255_255_255_/_0.7)] backdrop-blur-xl'
            : 'border-white/45 bg-white/78 backdrop-blur-md',
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
          {/* 品牌 */}
          <button
            type="button"
            onClick={() => goToAnchor('#hero')}
            className="group flex min-w-0 cursor-pointer items-center gap-3"
            aria-label="回到首页"
          >
            <span className="relative flex size-8 shrink-0 items-center justify-center border border-[#0F1418]/45 bg-white/70">
              <span className="absolute left-0 top-0 size-1.5 border-l border-t border-[#0F1418]" />
              <span className="absolute right-0 top-0 size-1.5 border-r border-t border-[#0F1418]" />
              <span className="absolute bottom-0 left-0 size-1.5 border-b border-l border-[#0F1418]" />
              <span className="absolute bottom-0 right-0 size-1.5 border-b border-r border-[#0F1418]" />
              <Focus className="size-4 text-[#0F1418] transition-transform duration-500 group-hover:rotate-90" />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className={cn(SERIF_FONT, 'truncate text-[17px] font-semibold tracking-[0.04em] text-[#0F1418]')}>
                {SITE_NAME}
              </span>
              <span className={cn('mt-1.5 hidden truncate sm:block', HUD_SM)}>{SITE_TAGLINE}</span>
            </span>
          </button>

          {/* 桌面导航 */}
            <nav className="hidden items-center gap-0 md:flex">
            {NAV_ITEMS.map((item, index) => {
              const isHome = index === 0;
              const isActive = location.hash === item.hash;
              return (
                <button
                  type="button"
                  key={item.hash}
                  onClick={() => goToAnchor(item.hash)}
                  className={cn(
                    'relative cursor-pointer px-1.5 py-2 tracking-wide transition-colors lg:px-2.5',
                    isHome ? 'text-[13.5px] lg:text-[14px]' : 'text-[12.5px] lg:text-[13px]',
                    isActive
                      ? 'font-semibold text-[#0F1418] after:absolute after:inset-x-2 after:-bottom-px after:h-px after:bg-[#0F1418]'
                      : 'text-[#16212B] hover:text-[#0F1418]',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <span className={HUD_SM}>BEJ48 · TEAM B</span>
          </div>

          {/* 移动端汉堡 */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            className="flex size-10 shrink-0 items-center justify-center border border-[#0F1418]/25 bg-white/90 text-[#0F1418] transition-colors hover:bg-white md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <div aria-hidden="true" className="h-px w-full bg-linear-to-r from-transparent via-[#0F1418]/20 to-transparent" />
      </header>

      {/* 移动端抽屉菜单 */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-[#C3CBD2] transition-opacity duration-300 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255_255_255_/_0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255_255_255_/_0.3)_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div className="absolute left-4 top-20 size-8 border-l-2 border-t-2 border-white/80" />
        <div className="absolute bottom-8 right-4 size-8 border-b-2 border-r-2 border-white/80" />

          <nav className="relative flex h-full flex-col justify-center gap-1 overflow-y-auto px-6 pb-10 pt-20">
          <span className={cn('mb-4 uppercase', HUD_SM)}>NAVIGATION</span>
          {NAV_ITEMS.map((item, index) => {
            const Icon = ICONS[item.icon];
            const isHome = index === 0;
            const isActive = location.hash === item.hash;
            return (
              <button
                type="button"
                key={item.hash}
                onClick={() => {
                  // 先关闭抽屉（会解锁 body 滚动），待抽屉动画让出滚动后再平滑定位，
                  // 避免在滚动锁定状态下点目录项出现“点了不动 / 位置错乱”
                  setOpen(false);
                  window.setTimeout(() => {
                    const el = document.querySelector(item.hash);
                    if (!el) return;
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    navigate(item.hash);
                  }, 160);
                }}
                className={cn(
                  'flex cursor-pointer items-center gap-4 border-b border-[#0F1418]/15 py-3.5 text-left transition-colors',
                  isActive ? 'text-[#0F1418]' : 'text-[#16212B]',
                )}
              >
                {!isHome && (
                  <span className="w-6 font-['IBM_Plex_Mono'] text-[10px] text-[#16212B]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <Icon className="size-4 shrink-0" />
                <span
                  className={cn(
                    SERIF_FONT,
                    'font-semibold tracking-[0.04em]',
                    isHome ? 'text-2xl' : 'text-xl',
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
          <span className={cn('mt-8 leading-relaxed uppercase', HUD_SM)}>
            {SITE_TAGLINE}
            <br />
            MADE BY @小镊子不夹人
          </span>
        </nav>
      </div>
    </>
  );
}
