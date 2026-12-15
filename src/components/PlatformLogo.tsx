/**
 * 平台品牌标识：图形取自公开图标库 Simple Icons 收录的各平台官方标识（Sina Weibo / TikTok / Bilibili / Xiaohongshu / QQ），
 * 由 PlatformLogoMark 以内联矢量渲染，**不发起任何静态资源请求** ——
 * 因此无论应用部署在根路径还是平台子路径（/app/<appId>/）下，都不会再出现图片 404 / Resource load failed。
 * 单色矢量统一使用全站暖金 #8A672A，尺寸 18px 与卡片标题文字同行垂直居中。
 */

import PlatformLogoMark, { type PlatformLogoMarkKey } from '@/components/PlatformLogoMark';

interface PlatformLogoProps {
  /** 平台 key（对应 SOCIALS 中的 key） */
  platformKey: string;
  /** 未收录平台时退回到拉丁字标 */
  initial: string;
}

/** 平台 key → 内联标识（weibo-2 与首个微博卡共用同一标识；douyin-2 与首个抖音卡共用同一音符标识） */
const KEY_TO_MARK: Record<string, PlatformLogoMarkKey> = {
  weibo: 'weibo',
  'weibo-2': 'weibo',
  douyin: 'douyin',
  'douyin-2': 'douyin',
  bilibili: 'bilibili',
  xiaohongshu: 'xiaohongshu',
  qq: 'qq',
};

const LOGO_CLASS = 'block size-[18px] shrink-0 text-[#8A672A]';

export default function PlatformLogo({ platformKey, initial }: PlatformLogoProps) {
  const mark = KEY_TO_MARK[platformKey];

  /* 未收录平台：退回到拉丁字标，不编造图形 */
  if (!mark) {
    return (
      <span className="text-[10px] font-medium tracking-[0.08em]" aria-hidden="true">
        {initial}
      </span>
    );
  }

  return <PlatformLogoMark platform={mark} className={LOGO_CLASS} />;
}
