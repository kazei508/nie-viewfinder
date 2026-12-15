// EXPORTS: IProfile, PROFILE

export interface IProfile {
  /** 本名 */
  name: string;
  nameEn: string;
  /** 昵称：捏捏 / 麻薯 / 小聂 */
  nicknames: string[];
  /** 生日（MM-DD） */
  birthday: string;
  birthMonth: number;
  birthDay: number;
  /** 出生年份：2004，供前端按当前日期自动计算周岁 */
  birthYear?: number;
  /** 年龄，未公开时为占位文案 */
  age: string;
  birthplace: string;
  constellation: string;
  bloodType: string;
  height: string;
  team: string;
  memberGeneration: string;
  company: string;
  /** 加入十二期生日期 */
  debutDate: string;
  /** 加入 Team B 日期 */
  teamJoinDate: string;
  supportColor: string;
  supportColorHex: string;
  /** 粉丝名，未公开 */
  fanName: string;
  /** Catch Phrase，未公开 */
  catchPhrase: string;
  skills: string[];
  hobbies: string[];
  photoUrl: string;
  weiboAccount: string;
  weiboUrl: string;
}

export const PROFILE: IProfile = {
  name: '聂渝景',
  nameEn: 'Nie YuJing',
  nicknames: ['捏捏', '麻薯', '小聂'],
  birthday: '06月05日',
  birthMonth: 6,
  birthDay: 5,
  birthYear: 2004,
  age: '待补充',
  birthplace: '广东深圳',
  constellation: '双子座',
  bloodType: 'B型',
  height: '166cm',
  team: 'BEJ48 TEAM B',
  memberGeneration: 'BEJ48 十二期生',
  company: '北京丝芭文化传媒有限公司',
  debutDate: '2023-03-11',
  teamJoinDate: '2023-09-17',
  supportColor: '银白色',
  supportColorHex: '#E8ECEF',
  fanName: '肉肉',
  catchPhrase: '待补充',
  skills: ['干饭', '跳舞', '钢琴', '大提琴', '葫芦丝'],
  hobbies: ['花钱', '开车', '看美女', '看吃播', '打本', '青蛙蹲'],
  /** 官方公式照：已本地化到 public/images/formula.jpg，不再依赖临时签名外链 */
  photoUrl: '/images/formula.jpg',
  weiboAccount: 'BEJ48-聂渝景',
  weiboUrl: 'https://weibo.com/u/7825862535',
};
