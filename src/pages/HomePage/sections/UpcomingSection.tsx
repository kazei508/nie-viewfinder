import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

import SectionHeading from '@/components/SectionHeading';
import { BODY, CARD_HOVER, CARD_SURFACE, GOLD, GOLD_LABEL } from '@/lib/surfaces';
import { assetUrl } from '@/lib/asset-url';
import { cn } from '@/lib/utils';

/** 未点击：引导文案（彩蛋入口文字单独加粗 + 暖金色） */
const HINT_PREFIX = '感谢耐心看到最后的你，愿你被世界温柔以待，';
const HINT_ACTION = '点击查看小彩蛋';

/** 点击后：彩蛋文案（文字原样保留，请勿改动） */
const EGG_TEXT = '进来的入都v捏捏50🍗——聂渝景';

/** 彩蛋 BGM（public/audio 下的本地音频，经 assetUrl 补全 base；文件名带版本号以破除旧缓存） */
const BGM_SRC = assetUrl('/audio/egg-bgm-v4.mp3');

export default function UpcomingSection() {
  const [revealed, setRevealed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio(BGM_SRC);
      audio.loop = true;
      audio.volume = 0.5;
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const handleToggle = () => {
    const next = !revealed;
    setRevealed(next);
    const audio = getAudio();
    if (next) {
      // 展开彩蛋：从头开始播放（处于用户点击手势内，浏览器允许自动播放）
      audio.currentTime = 0;
      audio.play().catch(() => {
        /* 浏览器拦截自动播放时静默忽略，不影响彩蛋文案展示 */
      });
    } else {
      // 收起彩蛋：暂停并回到开头
      audio.pause();
      audio.currentTime = 0;
    }
  };

  // 组件卸载时释放音频
  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
    },
    [],
  );

  return (
    <section id="upcoming" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="07"
          en="UPCOMING"
          title="敬请期待"
          description="更多内容正在筹备中，敬请期待。"
        />

        <div className="mt-6">
          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={revealed}
            aria-label={revealed ? '点击收起彩蛋' : '点击查看小彩蛋'}
            className={cn(
              CARD_SURFACE,
              CARD_HOVER,
              'group mx-auto flex w-full max-w-3xl cursor-pointer flex-col p-6 text-left md:p-8',
            )}
          >
            <span className={cn('flex items-center gap-2', GOLD_LABEL)}>
              <span aria-hidden="true" className="text-[12px] leading-none tracking-normal">
                🚧
              </span>
              施工中
            </span>

            <motion.span
              key={revealed ? 'egg' : 'hint'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'mt-4 block min-h-[3.25rem] text-sm leading-relaxed',
                revealed ? cn('font-medium tracking-wide', GOLD) : BODY,
              )}
            >
              {revealed ? (
                EGG_TEXT
              ) : (
                <>
                  {HINT_PREFIX}
                  <span className={cn('font-semibold', GOLD)}>{HINT_ACTION}</span>
                </>
              )}
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
