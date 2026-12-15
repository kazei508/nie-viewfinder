// EXPORTS: IQuote, QUOTES

/** 个人语录条目：内容与出处当前均为占位，后续按真实语录逐步替换 */
export interface IQuote {
  id: string;
  /** 语录正文 */
  content: string;
  /** 出处：场次 / 日期 / 场合 */
  source: string;
  /** 占位标记：true 时以「待补充」弱化样式呈现 */
  pending?: boolean;
}

/** 语录数组（直接在此增删条目即可扩展板块） */
export const QUOTES: IQuote[] = [
  {
    id: '1',
    content: '语录内容待补充',
    source: '出处待补充 · 场次 / 日期 / 场合',
    pending: true,
  },
  {
    id: '2',
    content: '语录内容待补充',
    source: '出处待补充 · 场次 / 日期 / 场合',
    pending: true,
  },
  {
    id: '3',
    content: '语录内容待补充',
    source: '出处待补充 · 场次 / 日期 / 场合',
    pending: true,
  },
];
