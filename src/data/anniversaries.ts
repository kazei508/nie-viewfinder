// EXPORTS: IAnniversary, ANNIVERSARIES, BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY

export interface IAnniversary {
  id: 'debut' | 'team';
  /** 卡片小标题 */
  label: string;
  /** 卡片主标题 */
  title: string;
  /** 基准日期 YYYY-MM-DD */
  date: string;
  dateLabel: string;
  /** 右上角角标：中文两字（出道 / 入队） */
  cornerLabel: string;
  /** 底部一句话说明：基准日期 + 身份 */
  footerText: string;
  /** 计时动词，如「已陪伴」 */
  verb: string;
}

export const ANNIVERSARIES: IAnniversary[] = [
  {
    id: 'debut',
    label: 'DEBUT',
    title: '出道 / 入团日',
    date: '2023-03-11',
    dateLabel: '2023.03.11',
    cornerLabel: '出道',
    footerText: '2023.03.11 以BEJ48十二期生身份出道',
    verb: '已陪伴',
  },
  {
    id: 'team',
    label: 'TEAM B',
    title: '入队日',
    date: '2023-09-17',
    dateLabel: '2023.09.17',
    cornerLabel: '分队',
    footerText: '2023.09.17成为BEJ48 Team B的一员',
    verb: '入队以来',
  },
];

/** 生日：出生 2004.06.05，每年 06-05 计（年份用于推算下一次生日的年龄） */
export const BIRTH_YEAR = 2004;
export const BIRTH_MONTH = 6;
export const BIRTH_DAY = 5;
