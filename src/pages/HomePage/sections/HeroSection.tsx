import { useNavigate } from 'react-router-dom';

import { buttonVariants } from '@/components/ui/button';
import { SLOGAN_MAIN, SLOGAN_SUB } from '@/data/config';
import { DISPLAY_FONT, HUD, HUD_SM, SERIF_FONT } from '@/lib/surfaces';
import { cn } from '@/lib/utils';

/** 取景框四角 L 形框线 */
function FocusCorners({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      <span className="absolute -left-px -top-px size-5 border-l-2 border-t-2 border-[#0F1418]/80" />
      <span className="absolute -right-px -top-px size-5 border-r-2 border-t-2 border-[#0F1418]/80" />
      <span className="absolute -bottom-px -left-px size-5 border-b-2 border-l-2 border-[#0F1418]/80" />
      <span className="absolute -bottom-px -right-px size-5 border-b-2 border-r-2 border-[#0F1418]/80" />
    </span>
  );
}

/** 开屏面板底部快速跳转：导航编号 04–07 区块，锚点与顶部导航一致 */
const HERO_QUICK_LINKS: { label: string; hash: string }[] = [
  { label: '特殊纪念日', hash: '#anniversary' },
  { label: '成长轨迹', hash: '#timeline' },
  { label: '个人语录', hash: '#quotes' },
  { label: '公演场次记录', hash: '#performances' },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center pb-10 pt-28 md:pb-12 md:pt-32"
    >
      {/* 取景窗内的柔光（呼应镜头进光） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto hidden h-[460px] max-w-4xl bg-[radial-gradient(ellipse_at_center,rgba(255_255_255_/_0.55),transparent_68%)] lg:block"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        {/* 顶部 HUD 条 */}
        <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-2 uppercase', HUD)}>
          <span className="inline-flex items-center gap-2 text-[#F0DCAC]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#F0DCAC]" />
            REC
          </span>
          <span className="h-px w-8 bg-[#F8FBFC]/58" />
          <span>BEJ48 TEAM B · 聂渝景</span>
          <span className="hidden sm:inline">22MM / f4 / ISO 0605</span>
          <span className="ml-auto hidden items-center gap-2 border border-[#0F1418]/45 bg-white/55 px-2 py-1 text-[#0F1418] sm:inline-flex">
            <span className="size-1.5 rounded-full bg-[#0F1418]" />
            AF LOCKED
          </span>
        </div>

        {/* 开屏取景框面板：标题 / slogan / 副标 / 简介 全部收在卡内 */}
        <div className="relative mt-5 border border-[#0F1418]/35 bg-white/70 shadow-[inset_0_1px_0_rgba(255_255_255_/_0.45)] backdrop-blur-[2px]">
          <FocusCorners />

          {/* ① 顶部参数条 */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[#0F1418]/25 px-4 py-2.5 md:px-7 md:py-3">
            <span className={cn('flex items-center gap-2 uppercase', HUD_SM)}>
              <span className="text-[#8A672A]">SUBJECT NIE YU JING</span>
              <span className="h-px w-6 bg-[#8A672A]/50" />
              <span className="normal-case">To be witnessed</span>
            </span>
            <span className="ml-auto hidden items-center gap-1.5 md:inline-flex">
              <span className="size-1 rounded-full bg-[#0F1418]/70" />
              <span className="font-['IBM_Plex_Mono'] text-[9px] tracking-[0.14em] text-[#3B4450]">
                FRAME 01 / 07
              </span>
            </span>
          </div>

          {/* ② 标题区（含对焦十字） */}
          <div className="relative px-4 pb-4 pt-5 md:px-7 md:pb-5 md:pt-7">
            {/* 右侧对焦十字 */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 hidden size-6 items-center justify-center sm:flex md:right-7 md:top-6"
            >
              <span className="absolute h-px w-full bg-[#0F1418]/45" />
              <span className="absolute h-full w-px bg-[#0F1418]/45" />
              <span className="size-1.5 rounded-full border border-[#0F1418]/60 bg-[#6A7581]" />
            </span>

            <h1
              className={cn(
                DISPLAY_FONT,
                'whitespace-nowrap text-[clamp(1.95rem,9.4vw,4.4rem)] font-black leading-[1.06] tracking-[0.02em] text-[#0F1418]',
              )}
            >
              捏捏的取景框
            </h1>
          </div>

          {/* ③ 说明区：slogan / 副标 / 简介 */}
          <div className="border-t border-dashed border-[#0F1418]/25 px-4 py-5 md:px-7 md:py-6">
            <p
              className="max-w-xl border-l-2 border-[#8A672A]/60 pl-4 text-[clamp(1.05rem,2.4vw,1.5rem)] leading-[1.8] tracking-[0.06em] text-[#1F262C]"
              style={{
                fontFamily: "'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', serif",
                fontWeight: 400,
              }}
            >
              {SLOGAN_MAIN.split('，').map((line, index, lines) => (
                <span key={`${line}-${index}`} className="block">
                  {index < lines.length - 1 ? `${line}，` : line}
                </span>
              ))}
            </p>
            <p className={cn('mt-2 pl-4 uppercase', HUD_SM, 'text-[11px] text-[#8A672A]')}>{SLOGAN_SUB}</p>

            <div className="mt-5 border-t border-[#0F1418]/20 pt-4">
              <span className="block font-['IBM_Plex_Mono'] text-[10px] uppercase tracking-[0.16em] text-[#8A672A]">
                NOTE / 取景说明
              </span>
              <div className="mt-2 w-full min-w-0 space-y-2">
                <p className="text-sm leading-relaxed tracking-normal text-[#2C343B] [text-indent:2em]">
                  哈萨克语中“我喜欢你 ”翻译过来是“我清楚的看见了你 ”，世间最强的滤镜不过一双爱人的眼睛。
                </p>
                <p className="text-sm leading-relaxed tracking-normal text-[#2C343B] [text-indent:2em]">
                  在这条河里，“被看见”是每个站上舞台的小偶像最真诚的愿望，「捏捏的取景框」正是为此而存在的。
                </p>
              </div>
            </div>
          </div>

          {/* ④ 底部数据条 */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[#0F1418]/25 px-4 py-2.5 md:px-7">
            <span className="flex items-center gap-1.5">
              <span className="size-1 rotate-45 bg-[#8A672A]" />
              <span className="font-['IBM_Plex_Mono'] text-[9px] tracking-[0.14em] text-[#3B4450]">
                SUPPORT COLOR / SILVER WHITE
              </span>
            </span>
          </div>
        </div>

        {/* 操作入口：第 04–07 区块的快速跳转（锚点与顶部导航一致） */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-5 md:gap-7">
          {HERO_QUICK_LINKS.map((item) => (
            <button
              type="button"
              key={item.hash}
              onClick={() => {
                const el = document.querySelector(item.hash);
                if (!el) return;
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                navigate(item.hash);
              }}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'group relative h-11 w-full justify-center whitespace-nowrap rounded-none border border-[#F0DCAC]/45 bg-[#0F1418]/92 px-4 text-[13px] tracking-wide text-[#F0DCAC] no-default-hover-elevate transition-[border-color,background-color,color,box-shadow] duration-300 hover:border-[#F8EBC8] hover:bg-[#0F1418] hover:text-[#F8EBC8] hover:shadow-[0_0_0_1px_rgba(240_220_172_/_0.8),0_0_20px_2px_rgba(240_220_172_/_0.38)] sm:w-auto sm:px-6',
              )}
            >
              {/* 四角金色微角（取景框语言，hover 亮度提升） */}
              <span
                aria-hidden="true"
                className="absolute left-1 top-1 size-1.5 border-l border-t border-[#F0DCAC]/40 transition-colors duration-300 group-hover:border-[#F8EBC8]"
              />
              <span
                aria-hidden="true"
                className="absolute right-1 top-1 size-1.5 border-r border-t border-[#F0DCAC]/40 transition-colors duration-300 group-hover:border-[#F8EBC8]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-1 size-1.5 border-b border-l border-[#F0DCAC]/40 transition-colors duration-300 group-hover:border-[#F8EBC8]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 size-1.5 border-b border-r border-[#F0DCAC]/40 transition-colors duration-300 group-hover:border-[#F8EBC8]"
              />
              <span className="flex items-center gap-2">
                {/* 菱形对焦标记 */}
                <span
                  aria-hidden="true"
                  className="size-1 rotate-45 bg-[#F0DCAC]/65 transition-[background-color,box-shadow] duration-300 group-hover:bg-[#F8EBC8] group-hover:shadow-[0_0_6px_rgba(240_220_172_/_0.85)]"
                />
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* 致意语：取景框内的一句题献 */}
        <div className="mt-8 w-full border-t border-[#F8FBFC]/45 pt-6">
          <figure className="group relative w-full px-6 py-5 md:px-8">
            {/* 四角 L 形取景框线 */}
            <span className="absolute left-0 top-0 size-3.5 border-l border-t border-[#F8FBFC]/55" />
            <span className="absolute right-0 top-0 size-3.5 border-r border-t border-[#F8FBFC]/55" />
            <span className="absolute bottom-0 left-0 size-3.5 border-b border-l border-[#F8FBFC]/55" />
            <span className="absolute bottom-0 right-0 size-3.5 border-b border-r border-[#F8FBFC]/55" />

            {/* 起首引号点缀 */}
            <span
              aria-hidden="true"
              className={cn('pointer-events-none absolute left-1 top-0.5 text-[36px] leading-none text-[#F0DCAC]/60', SERIF_FONT)}
            >
              “
            </span>

            {/* 题献抬头：暖金小字左对齐；To 放大到与中文正文字身高一致 */}
            <p className="mb-2 text-[clamp(0.7rem,1.45vw,0.84rem)] leading-relaxed tracking-[0.16em] text-[#F0DCAC] transition-[color,text-shadow] duration-500 ease-out group-hover:text-[#F8EBC8] group-hover:[text-shadow:0_0_10px_rgba(240_220_172_/_0.6),0_0_26px_rgba(240_220_172_/_0.32)]">
              <span className="mr-1 inline-block align-baseline font-['Playfair_Display'] text-[1.7em] italic leading-none tracking-[0.02em]">To</span>
              每一位看见捏捏的粉丝
            </p>

            <blockquote
              className={cn(
                'text-center text-[clamp(1.42rem,3.15vw,1.95rem)] font-semibold leading-[1.65] tracking-[0.08em] text-[#FBFDFE] transition-[color,text-shadow] duration-500 ease-out group-hover:text-[#FFFFFF] group-hover:[text-shadow:0_0_14px_rgba(248_251_252_/_0.7),0_0_36px_rgba(214_226_236_/_0.42)]',
                SERIF_FONT,
              )}
            >
              感谢你来到我的身边
            </blockquote>

            <figcaption className="mt-4 flex min-w-0 items-center justify-end gap-3">
              <span className="h-px w-9 shrink-0 bg-[#F0DCAC]/55 transition-[background-color,box-shadow] duration-500 ease-out group-hover:bg-[#F8EBC8]/90 group-hover:shadow-[0_0_10px_rgba(240_220_172_/_0.6)]" />
              <span className="whitespace-nowrap font-['IBM_Plex_Mono'] text-[clamp(0.95rem,1.6vw,1.125rem)] leading-none tracking-[0.18em] text-[#F0DCAC] transition-[color,text-shadow] duration-500 ease-out group-hover:text-[#F8EBC8] group-hover:[text-shadow:0_0_10px_rgba(240_220_172_/_0.6),0_0_26px_rgba(240_220_172_/_0.32)]">聂渝景</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
