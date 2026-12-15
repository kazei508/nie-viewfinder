import { useEffect } from 'react';

import BackdropLines from '@/components/BackdropLines';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Toaster } from '@/components/ui/sonner';
import { assetUrl } from '@/lib/asset-url';
import { PAGE_BG } from '@/lib/surfaces';
import { cn } from '@/lib/utils';
import AnniversarySection from '@/pages/HomePage/sections/AnniversarySection';
import AuthorSection from '@/pages/HomePage/sections/AuthorSection';
import HeroSection from '@/pages/HomePage/sections/HeroSection';
import PerformancesSection from '@/pages/HomePage/sections/PerformancesSection';
import ProfileSection from '@/pages/HomePage/sections/ProfileSection';
import QuotesSection from '@/pages/HomePage/sections/QuotesSection';
import SocialSection from '@/pages/HomePage/sections/SocialSection';
import TimelineSection from '@/pages/HomePage/sections/TimelineSection';
import UpcomingSection from '@/pages/HomePage/sections/UpcomingSection';

export default function HomePage() {
  /*
   * 平台会往 index.html 注入 <link rel="icon" href="{{appAvatar}}">。
   * 预览/静态服务对任意路径都做 SPA 回退（返回 HTML），浏览器把这段 HTML 当图片解码必然失败，
   * 于是控制台反复出现「Resource load failed」资源错误。
   * 仅在 href 仍是未替换的模板占位符时才兜底指向本地图标：线上若已替换为真实应用头像则保持不动。
   */
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const href = link?.getAttribute('href') ?? '';
    if (link && !href.includes('{{') && !href.includes('%7B')) return;

    const resolved = assetUrl('/favicon.svg');
    if (link) {
      link.type = 'image/svg+xml';
      link.href = resolved;
      return;
    }

    const created = document.createElement('link');
    created.rel = 'icon';
    created.type = 'image/svg+xml';
    created.href = resolved;
    document.head.appendChild(created);
  }, []);

  return (
    <div className={cn('relative min-h-screen text-[#0F1418]', PAGE_BG)}>
      {/* 全站统一背景：浅银灰底 + 纯线条取景器装饰 */}
      <BackdropLines />

      <div className="relative z-10">
        <Header />

        <main>
          <HeroSection />
          <ProfileSection />
          <SocialSection />
          <AnniversarySection />
          <TimelineSection />
          <QuotesSection />
          <PerformancesSection />
          <UpcomingSection />
          <AuthorSection />
        </main>

        <Footer />
      </div>

      <Toaster position="top-center" />
    </div>
  );
}
