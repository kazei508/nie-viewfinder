// EXPORTS: SocialStatus, ISocialLink, SOCIALS

export type SocialStatus = 'active' | 'pending';

export interface ISocialLink {
  key: string;
  platform: string;
  /** 卡片上的拉丁字标 */
  initial: string;
  /** 头像图片路径（应用内相对路径，渲染时经 resolveAppUrl 补全） */
  avatarUrl?: string;
  accountName: string;
  /** 账号号码（可选，仅在卡片标题行紧随名称展示） */
  uid?: string;
  /** 标题行不展示平台名（名称直接占首位） */
  hidePlatformLabel?: boolean;
  description: string;
  url?: string;
  status: SocialStatus;
  /** 官方 / 社区等标签 */
  tag?: string;
}

export const SOCIALS: ISocialLink[] = [
  {
    key: 'weibo',
    platform: '微博',
    initial: 'WB',
    avatarUrl: '/weibo-avatar.jpg',
    accountName: 'BEJ48-聂渝景',
    description: '本人官方微博，日常动态与营业内容。',
    url: 'https://weibo.com/u/7825862535',
    status: 'active',
    tag: '官方',
  },
  {
    key: 'weibo-2',
    platform: '微博',
    initial: 'WB',
    accountName: '别惹小鹦鹉哼',
    description: '第二个微博账号，点击卡片进入主页。',
    url: 'https://weibo.com/u/7082052909',
    status: 'active',
  },
  {
    key: 'douyin',
    platform: '抖音',
    initial: 'DY',
    avatarUrl: '/douyin-avatar.jpg',
    accountName: 'BEJ48-聂渝景',
    description: '本人官方抖音，日常动态与作品。',
    url: 'https://v.douyin.com/BIMkIkyvQ7w/',
    status: 'active',
  },
  {
    key: 'douyin-2',
    platform: '抖音',
    initial: 'DY',
    accountName: '不吃糯叽叽',
    description: '第二个抖音账号，点击卡片进入主页。',
    url: 'https://v.douyin.com/JHtH8v7Bep4/',
    status: 'active',
  },
  {
    key: 'bilibili',
    platform: 'B站',
    initial: 'BILI',
    avatarUrl: '/bilibili-avatar.jpg',
    accountName: 'BEJ48-聂渝景',
    description: '本人官方 B 站帐号，动态与投稿。',
    url: 'https://space.bilibili.com/1402555239',
    status: 'active',
  },
  {
    key: 'xiaohongshu',
    platform: '小红书',
    initial: 'XHS',
    accountName: 'BEJ48-聂渝景',
    description: '小红书主页，点击卡片进入。',
    // 主页分享短链（跳转至 user/profile/66b4ac02000000001d030fb5）
    url: 'https://xhslink.com/o/17MbmqeQpf3',
    status: 'active',
  },
  {
    key: 'qq',
    platform: 'QQ',
    initial: 'QQ',
    accountName: '神秘代码',
    uid: '499202834',
    hidePlatformLabel: true,
    description: '纯静态展示，不做跳转。',
    // 纯静态卡：不绑定外链，点击无反应
    status: 'active',
  },
];
