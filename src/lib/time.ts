// EXPORTS: MS_PER_DAY, IElapsed, ICountdown, parseDate, elapsedSince, birthdayCountdown, pad2

export const MS_PER_DAY = 86400000;

/** 'YYYY-MM-DD' → 本地零点 Date（避免 UTC 解析偏移） */
export function parseDate(iso: string): Date {
  const [year = '1970', month = '1', day = '1'] = iso.split('-');
  return new Date(Number(year), Number(month) - 1, Number(day), 0, 0, 0, 0);
}

export interface IElapsed {
  /** 累计天数 */
  totalDays: number;
  years: number;
  months: number;
  days: number;
}

/** 计算从基准日到 now 已过去的自然年/月/日 + 累计天数 */
export function elapsedSince(iso: string, now: Date): IElapsed {
  const start = parseDate(iso);

  const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const nowUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const totalDays = Math.max(0, Math.floor((nowUTC - startUTC) / MS_PER_DAY));

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { totalDays, years: Math.max(0, years), months: Math.max(0, months), days: Math.max(0, days) };
}

export interface ICountdown {
  /** 距离下一次生日还剩的自然天数（当天为 0） */
  days: number;
  /** 今天是否就是纪念日当天 */
  isTargetDay: boolean;
  target: Date;
}

/** 距离下一个「每年 MM-DD」还有多少天（只按自然日计算，不看时分秒）；当天返回 isTargetDay */
export function birthdayCountdown(now: Date, month: number, day: number): ICountdown {
  const isTargetDay = now.getMonth() === month - 1 && now.getDate() === day;

  const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let targetYear = now.getFullYear();
  let targetUTC = Date.UTC(targetYear, month - 1, day);

  /* 今年生日已过（且今天不是生日）→ 目标顺延到明年 */
  if (!isTargetDay && targetUTC < todayUTC) {
    targetYear += 1;
    targetUTC = Date.UTC(targetYear, month - 1, day);
  }

  const days = isTargetDay ? 0 : Math.max(0, Math.round((targetUTC - todayUTC) / MS_PER_DAY));

  return {
    days,
    isTargetDay,
    target: new Date(targetYear, month - 1, day, 0, 0, 0, 0),
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}
