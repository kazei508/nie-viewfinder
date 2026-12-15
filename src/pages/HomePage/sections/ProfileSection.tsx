import { useMemo } from 'react';

import { Images } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import { Image } from '@/components/ui/image';
import { PROFILE } from '@/data/profile';
import { assetUrl } from '@/lib/asset-url';
import {
  BODY,
  CARD_HOVER,
  CARD_INNER,
  CARD_PENDING,
  CARD_SURFACE,
  GOLD,
  GOLD_LABEL,
  GREY_LABEL,
  INK,
  MUTED,
  SERIF_FONT,
} from '@/lib/surfaces';
import { cn } from '@/lib/utils';

interface IFact {
  label: string;
  value: string;
  sub?: string;
  pending?: boolean;
  swatch?: string;
}

const FACTS_BASE = (age: number): IFact[] => [
  { label: '姓名 / NAME', value: PROFILE.name },
  { label: '昵称 / NICKNAME', value: PROFILE.nicknames.join(' · ') },
  { label: '生日 / BIRTHDAY', value: `${PROFILE.birthYear}年${PROFILE.birthday}` },
  { label: '年龄 / AGE', value: `${age}岁` },
  { label: '出生地 / FROM', value: PROFILE.birthplace },
  { label: '星座 / ZODIAC', value: PROFILE.constellation },
  { label: '血型 / BLOOD', value: PROFILE.bloodType },
  { label: '身高 / HEIGHT', value: PROFILE.height },
  { label: '所属队伍 / TEAM', value: PROFILE.team },
  { label: '入团身份 / GEN', value: PROFILE.memberGeneration },
  { label: '应援色 / COLOR', value: PROFILE.supportColor },
  { label: '粉丝名 / FANDOM', value: PROFILE.fanName },
];

/** 按当前日期计算周岁：已过当年生日取年差，未过则再减一 */
function calcAge(birthYear: number, birthMonth: number, birthDay: number): number {
  const now = new Date();
  const yearDiff = now.getFullYear() - birthYear;
  const monthNow = now.getMonth() + 1;
  const dayNow = now.getDate();
  const beforeBirthday = monthNow < birthMonth || (monthNow === birthMonth && dayNow < birthDay);
  return beforeBirthday ? yearDiff - 1 : yearDiff;
}

const QUICK_STATS = [
  { label: '生日', value: '06.05' },
  { label: '身高', value: '166cm' },
  { label: '应援色', value: '银白' },
];

/** 资料小卡片：移动端也两列，标签在左上、值在下方 */
function FactCard({ fact }: { fact: IFact }) {
  return (
    <div className={cn('flex flex-col gap-2 p-3.5 md:p-5', fact.pending ? CARD_PENDING : cn(CARD_SURFACE, CARD_HOVER))}>
      <div className="flex items-start justify-between gap-2">
        <span className={cn('uppercase leading-tight', GOLD_LABEL)}>{fact.label}</span>
        {fact.pending ? (
          <span className="shrink-0 border border-[#8F6D2E]/50 px-1 py-0.5 font-['IBM_Plex_Mono'] text-[8px] tracking-[0.08em] text-[#8F6D2E]">
            待补充
          </span>
        ) : null}
      </div>

      <span
        className={cn(
          'break-words text-[13px] font-medium leading-snug tracking-tight md:text-[15px]',
          fact.pending ? cn('italic', MUTED) : INK,
        )}
      >
        {fact.value}
      </span>

      {fact.sub ? <span className={cn('leading-relaxed', GREY_LABEL)}>{fact.sub}</span> : null}

      {fact.swatch ? (
        <span className="flex items-center gap-2">
          <span className="size-4 shrink-0 border border-[#9AA3AD]" style={{ backgroundColor: fact.swatch }} />
          <span className={GREY_LABEL}>{fact.swatch}</span>
        </span>
      ) : null}
    </div>
  );
}

/** 特长 / 兴趣：与资料小卡片完全一致的格式 */
function ChipCard({ label, list }: { label: string; list: string[] }) {
  return (
    <div className={cn(CARD_SURFACE, CARD_HOVER, 'flex flex-col gap-2.5 p-3.5 md:p-5')}>
      <span className={cn('uppercase leading-tight', GOLD_LABEL)}>{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {list.map((item) => (
          <span
            key={item}
            className="border border-[#C3CAD1] bg-[#F7F9FA] px-2 py-0.5 text-[12px] leading-relaxed tracking-wide text-[#3B4249] md:text-[13px]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/** 纯文字身份卡：姓名在左，缩小公式照并排在姓名右侧 */
function ProfileIdentityCard() {
  return (
    <div className={cn(CARD_SURFACE, CARD_HOVER, 'p-5 md:p-6')}>
      <div className="flex items-center justify-between gap-3">
        <span className={cn('uppercase', GOLD_LABEL)}>PROFILE CARD</span>
        <span className={GREY_LABEL}>NO.0605</span>
      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              SERIF_FONT,
              'text-[clamp(1.9rem,4vw,2.5rem)] font-semibold leading-tight tracking-[0.02em]',
              INK,
            )}
          >
            {PROFILE.name}
          </h3>
          <p className={cn('mt-1.5 uppercase', GOLD_LABEL)}>{PROFILE.nameEn}</p>
          <p className={cn('mt-3 text-sm leading-relaxed', BODY)}>{PROFILE.nicknames.join(' · ')}</p>
        </div>

        {/* 圆形公式照头像（细银外环 + 贴合圆框的对焦刻度） */}
        <div className="relative size-[76px] shrink-0 md:size-[92px]">
          {/* 外圈虚线银环刻度：贴合圆形边界 */}
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-[3px] rounded-full border border-dashed border-[#9AA3AD]/60"
          />
          {/* 12 点位置小十字对焦标记 */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 z-10 h-2 w-[1px] -translate-x-1/2 -translate-y-[3px] bg-[#9AA3AD]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 z-10 h-[1px] w-2 -translate-x-1/2 -translate-y-[3px] bg-[#9AA3AD]"
          />
          <div className="size-full overflow-hidden rounded-full border border-[#AEB7C0] bg-[#F5F7F9] p-1">
            <Image
              src={assetUrl(PROFILE.photoUrl)}
              alt="聂渝景 BEJ48 公式照"
              loading="lazy"
              className="size-full rounded-full object-cover object-[50%_6%] grayscale-[0.08]"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        <span className="border border-[#DA3070] bg-[#F5F7F9] px-2 py-0.5 font-['IBM_Plex_Mono'] text-[9px] tracking-[0.12em] text-[#DA3070]">
          {PROFILE.team}
        </span>
        <span className="border border-[#DA3070] bg-[#DA3070] px-2 py-0.5 font-['IBM_Plex_Mono'] text-[9px] tracking-[0.12em] text-white">
          {PROFILE.memberGeneration}
        </span>
      </div>

      {/* 关键数据 */}
      <dl className="mt-6 grid grid-cols-3 divide-x divide-[#C3CAD1] border-y border-[#C3CAD1] py-3 text-center">
        {QUICK_STATS.map((stat) => (
          <div key={stat.label}>
            <dt className={cn('text-[10px] tracking-wide', MUTED)}>{stat.label}</dt>
            <dd className={cn('mt-1 text-sm font-semibold tracking-tight', GOLD)}>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className={cn(CARD_INNER, 'mt-4 px-4 py-3')}>
        <p className={cn('text-sm font-medium leading-relaxed', INK)}>
          红鲤鱼与绿鲤鱼与驴，大家好我是BEJ48 Team B的聂渝景~
        </p>
      </div>
    </div>
  );
}

export default function ProfileSection() {
  const facts = useMemo(
    () => FACTS_BASE(calcAge(PROFILE.birthYear ?? 2004, PROFILE.birthMonth, PROFILE.birthDay)),
    [],
  );

  return (
    <section id="profile" className="w-full scroll-mt-20 py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="01"
          en="PROFILE"
          title="个人档案"
          description="最初的梦想是成为第一。"
        />

        <div className="mt-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProfileIdentityCard />
          </div>

          <div>
            {/* 资料小卡片：移动端亦为两列 */}
            <div className="grid grid-cols-2 gap-2.5 md:gap-3">
              {facts.map((fact) => (
                <FactCard key={fact.label} fact={fact} />
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:mt-3 md:gap-3">
              <ChipCard label="个人特长 / SKILLS" list={PROFILE.skills} />
              <ChipCard label="兴趣爱好 / HOBBIES" list={PROFILE.hobbies} />
            </div>

            {/* 敬请期待占位 */}
            <div className={cn(CARD_PENDING, 'mt-2.5 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between md:mt-3')}>
              <div className="flex items-start gap-3">
                <Images className="mt-0.5 size-4 shrink-0 text-[#66707A]" />
                <div>
                  <p className={cn('text-sm font-medium', INK)}>图片记载</p>
                  <p className={cn('mt-1 text-xs leading-relaxed', MUTED)}>历年公式照、官方周边图，陆续补充中。</p>
                </div>
              </div>
              <span className="shrink-0 self-start border border-[#8F6D2E]/50 px-2 py-1 font-['IBM_Plex_Mono'] text-[9px] tracking-[0.16em] text-[#8F6D2E] sm:self-auto">
                敬请期待
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
