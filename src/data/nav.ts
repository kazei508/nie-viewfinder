// EXPORTS: NavIconKey, INavItem, NAV_ITEMS

export type NavIconKey =
  | 'focus'
  | 'user'
  | 'calendar'
  | 'milestone'
  | 'stage'
  | 'quote'
  | 'sparkle'
  | 'share'
  | 'message'
  | 'info';

export interface INavItem {
  label: string;
  hash: string;
  icon: NavIconKey;
}

export const NAV_ITEMS: INavItem[] = [
  { label: '首页', hash: '#hero', icon: 'focus' },
  { label: '个人档案', hash: '#profile', icon: 'user' },
  { label: '社交媒体', hash: '#social', icon: 'share' },
  { label: '特殊纪念日', hash: '#anniversary', icon: 'calendar' },
  { label: '成长轨迹', hash: '#timeline', icon: 'milestone' },
  { label: '个人语录', hash: '#quotes', icon: 'quote' },
  { label: '公演场次记录', hash: '#performances', icon: 'stage' },
  { label: '敬请期待', hash: '#upcoming', icon: 'sparkle' },
  { label: '作者声明', hash: '#author', icon: 'info' },
];
