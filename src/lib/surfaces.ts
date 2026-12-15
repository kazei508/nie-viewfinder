// EXPORTS: PAGE_BG, CARD_SURFACE, CARD_INNER, CARD_HOVER, CARD_GLOW, CARD_PENDING, INK, BODY, MUTED, GOLD, GOLD_LABEL, GREY_LABEL, HUD, HUD_SM, PAGE_TITLE, PAGE_BODY, PAGE_MUTED, GOLD_LABEL_ON_DARK, GREY_LABEL_ON_DARK, DISPLAY_FONT, SLOGAN_FONT, SERIF_FONT

/* ---------- 页面与卡片表面（中灰底 + 银白卡片） ---------- */

/** 页面底色：冷调深灰（较上一版再深一档，保留灰色层次，非墨黑） */
export const PAGE_BG = 'bg-[#6A7581]';

/** 取景框卡片：银白/浅银灰渐变面板 */
export const CARD_SURFACE =
  'relative border border-[#AEB7C0] bg-[linear-gradient(158deg,#FCFDFD_0%,#EEF1F4_100%)]';

/** 卡片内的次级面板（表单/入口区） */
export const CARD_INNER = 'border border-[#C6CDD4] bg-[#F5F7F9]';

/** 悬停：银白描边光 + 银灰光晕 + 轻微上浮 */
export const CARD_HOVER =
  'transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#FFFFFF] hover:shadow-[0_0_0_1px_rgba(255_255_255_/_1),0_18px_44px_-16px_rgba(52_60_68_/_0.45)]';

/** 悬停只发光不位移（大面板） */
export const CARD_GLOW =
  'transition-[border-color,box-shadow] duration-300 hover:border-[#FFFFFF] hover:shadow-[0_0_0_1px_rgba(255_255_255_/_0.95),0_0_48px_-10px_rgba(52_60_68_/_0.4)]';

/** 虚线占位卡片 */
export const CARD_PENDING = 'relative border border-dashed border-[#8C959E] bg-[#E9EDF0]';

/* ---------- 文字色（深灰 + 暖金点缀） ---------- */

/** 标题 / 强调文字：深灰近黑 */
export const INK = 'text-[#1A1E23]';

/** 正文：深灰 */
export const BODY = 'text-[#3B4249]';

/** 说明 / 元信息 / 占位：中灰 */
export const MUTED = 'text-[#5C666F]';

/** 金色点缀（低调暖金） */
export const GOLD = 'text-[#8A672A]';

/** 小标签：暖金等宽大写 */
export const GOLD_LABEL = "font-['IBM_Plex_Mono'] text-[10px] tracking-[0.2em] text-[#8A672A]";

/** 小标签：中灰等宽大写（卡片内） */
export const GREY_LABEL = "font-['IBM_Plex_Mono'] text-[9px] tracking-[0.16em] text-[#5C666F]";

/* ---------- 页面级文字（深灰底上走浅色，保证对比充足） ---------- */

/** 页面级大标题：近银白 */
export const PAGE_TITLE = 'text-[#FBFDFE]';

/** 页面级正文：浅银灰 */
export const PAGE_BODY = 'text-[#EAF0F5]';

/** 页面级说明文字：稍暗一级的浅灰 */
export const PAGE_MUTED = 'text-[#DEE7ED]';

/** 页面级 HUD 小字（深底上的浅银灰等宽字） */
export const HUD = "font-['IBM_Plex_Mono'] text-[10px] tracking-[0.2em] text-[#ECF2F6]";

export const HUD_SM = "font-['IBM_Plex_Mono'] text-[9px] tracking-[0.16em] text-[#16212B]";

/* ---------- 页面级（深灰底上）的小标签 ---------- */

/** 深灰底上的等宽大写小标签：亮暖金 + 浅银灰 */
export const GOLD_LABEL_ON_DARK = "font-['IBM_Plex_Mono'] text-[10px] tracking-[0.2em] text-[#FCE9BE]";

export const GREY_LABEL_ON_DARK = "font-['IBM_Plex_Mono'] text-[9px] tracking-[0.16em] text-[#DEE7ED]";

/* ---------- 字体 ---------- */

/** 首页标题：笔画粗壮、利落有力的黑体展示字（900 字重） */
export const DISPLAY_FONT = "font-['Noto_Sans_SC']";

/** slogan：温润秀气的书写体（回退到宋体） */
export const SLOGAN_FONT = "font-['LXGW_WenKai']";

/** 板块大标题 / 成员名字 / 尾声引言：宋体 */
export const SERIF_FONT = "font-['Noto_Serif_SC']";
