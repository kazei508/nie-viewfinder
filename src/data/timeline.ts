// EXPORTS: ITimelineNode, TIMELINE_NODES

export interface ITimelineNode {
  id: string;
  /** ISO 日期，占位节点为空 */
  date: string;
  dateLabel: string;
  title: string;
  desc: string;
  badge?: string;
  /** true 表示资料待补充的占位节点 */
  pending?: boolean;
}

export const TIMELINE_NODES: ITimelineNode[] = [
  {
    id: 't20230311',
    date: '2023-03-11',
    dateLabel: '2023.03.11',
    title: '加入 BEJ48 十二期生',
    desc: '',
    badge: '出道',
  },
  {
    id: 't20230917',
    date: '2023-09-17',
    dateLabel: '2023.09.17',
    title: '加入 BEJ48 Team B',
    desc: '',
    badge: '分队',
  },
  {
    id: 't20231001',
    date: '2023-10-01',
    dateLabel: '2023.10.01',
    title: '《B A FIGHTER》首演',
    desc: '',
    badge: '新公演首演',
  },
  {
    id: 't20240502',
    date: '2024-05-02',
    dateLabel: '2024.05.02',
    title: '《B A FIGHTER 2.0》首演',
    desc: '',
    badge: '新公演首演',
  },
  {
    id: 't20241020',
    date: '2024-10-20',
    dateLabel: '2024.10.20',
    title: '《B A FIGHTER 2.0》& 聂渝景生日公演',
    desc: '',
    badge: '第一场生日公演',
  },
  {
    id: 't20250531',
    date: '2025-05-31',
    dateLabel: '2025.05.31',
    title: '《B·RISE梦之门》首演',
    desc: '',
    badge: '第一套原创公演',
  },
  {
    id: 't20250823',
    date: '2025-08-23',
    dateLabel: '2025.08.23',
    title: '《B·RISE梦之门》& 聂渝景生日公演',
    desc: '',
    badge: '第二场生日公演',
  },
  {
    id: 't20260425',
    date: '2026-04-25',
    dateLabel: '2026.04.25',
    title: '《B·RISE梦之门》& 聂渝景生日公演',
    desc: '',
    badge: '第三场生日公演',
  },
  {
    id: 't20261114',
    date: '2026-11-14',
    dateLabel: '2026.11.14',
    title: '《不眠之夜》首演',
    desc: '',
    badge: '新公演首演',
  },
  {
    id: 't-pending-end',
    date: '',
    dateLabel: '待补充',
    title: '未完待续',
    desc: '',
    pending: true,
  },
];
