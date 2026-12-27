// EXPORTS: IPerformance, IPerformanceYear, PERFORMANCE_YEARS, PERFORMANCE_TOTAL
// 数据为站内固化快照（来源：站外整理表），运行时不请求任何外链。

export interface IPerformance {
  /** 场次序号 */
  no: number;
  /** 日期，格式 YYYY.MM.DD */
  date: string;
  /** 公演名称 */
  show: string;
  /** B 站录播链接（可选；缺省时展示「暂无公演回放」） */
  video?: string;
}

export interface IPerformanceYear {
  year: string;
  items: IPerformance[];
}

export const PERFORMANCE_YEARS: IPerformanceYear[] = [
  {
    year: '2023',
    items: [
      { no: 1, date: '2023.03.18', show: '《我的舞台》&张智杰生日公演', video: 'https://www.bilibili.com/video/BV1EL411C7od' },
      { no: 2, date: '2023.04.01', show: '《我的舞台》&王若诗蓝生日公演', video: 'https://www.bilibili.com/video/BV1SN411N7oz' },
      { no: 3, date: '2023.04.08', show: '《我的舞台》&张宸祎生日公演', video: 'https://www.bilibili.com/video/BV1GN411P7xy' },
      { no: 4, date: '2023.04.09', show: '《我的舞台》&韩雪生日公演', video: 'https://www.bilibili.com/video/BV1mj411c7Y4' },
      { no: 5, date: '2023.04.22', show: '《我的舞台》&李思奥生日公演', video: 'https://www.bilibili.com/video/BV1Do4y157Jg' },
      { no: 6, date: '2023.04.29', show: '《我的舞台》巡演天津站' },
      { no: 7, date: '2023.05.01', show: '《7遇乐章》七周年特别公演第一场', video: 'https://www.bilibili.com/video/BV1Qh4y1E7iW' },
      { no: 8, date: '2023.05.02', show: '《7遇乐章》七周年特别公演第二场', video: 'https://www.bilibili.com/video/BV1ak4y1E7sq' },
      { no: 9, date: '2023.05.07', show: '《我的舞台》&周湘生日公演', video: 'https://www.bilibili.com/video/BV1BM41137Zx' },
      { no: 10, date: '2023.05.14', show: '《我的舞台》&陈蓁蓁生日公演', video: 'https://www.bilibili.com/video/BV1DT411t7zT' },
      { no: 11, date: '2023.05.21', show: '《我的舞台》巡演天津站' },
      { no: 12, date: '2023.05.27', show: '《我的舞台》&张智杰生日公演', video: 'https://www.bilibili.com/video/BV1Js4y1i7Dj' },
      { no: 13, date: '2023.06.03', show: '《我的舞台》巡演天津站' },
      { no: 14, date: '2023.06.10', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV16s4y1v7Wr' },
      { no: 15, date: '2023.06.11', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1JX4y1b7Do' },
      { no: 16, date: '2023.06.17', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1Ru411h7WT' },
      { no: 17, date: '2023.06.23', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1gW4y1D7AZ' },
      { no: 18, date: '2023.06.24', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV14F411d7gH' },
      { no: 19, date: '2023.07.01', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演 &黄怡慈2022年第三季度MVP表演', video: 'https://www.bilibili.com/video/BV18k4y1N7ys' },
      { no: 20, date: '2023.07.02', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1Nh411A7Mj' },
      { no: 21, date: '2023.07.09', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1jV411u7Bg' },
      { no: 22, date: '2023.07.16', show: '《我的舞台》公演&郭晓盈2022年第四季度MVP表演 &马欣宇2023年第一季度MVP表演', video: 'https://www.bilibili.com/video/BV1Jk4y15729' },
      { no: 23, date: '2023.07.21', show: '《我的舞台》公演&第一阶段入围作品奖励展演', video: 'https://www.bilibili.com/video/BV1ou4y1S7u4' },
      { no: 24, date: '2023.07.22', show: '《6》黄怡慈2022年度MVP定制公演', video: 'https://www.bilibili.com/video/BV1Pj411d7uy' },
      { no: 25, date: '2023.07.28', show: '《我的舞台》上海巡演', video: 'https://www.bilibili.com/video/BV1hj41197ax' },
      { no: 26, date: '2023.08.12', show: '《我的舞台》公演', video: 'https://www.bilibili.com/video/BV1bV4y1Y7fc' },
      { no: 27, date: '2023.08.25', show: '《第十届年度青春盛典BEJ48答谢》剧场公演第一场', video: 'https://www.bilibili.com/video/BV1b14y117Dv' },
      { no: 28, date: '2023.09.02', show: '《第十届年度青春盛典BEJ48答谢》剧场公演第二场', video: 'https://www.bilibili.com/video/BV1Lm4y1M7Ht' },
      { no: 29, date: '2023.09.09', show: '《我的舞台》&郭晓盈生日公演', video: 'https://www.bilibili.com/video/BV1Su4y1k7fe' },
      { no: 30, date: '2023.09.17', show: '《我的舞台》公演暨重大发表', video: 'https://www.bilibili.com/video/BV1gy4y1F7nt' },
      { no: 31, date: '2023.09.24', show: '《我的舞台》&朱虹蓉生日公演', video: 'https://www.bilibili.com/video/BV1PC4y1f7Fc' },
      { no: 32, date: '2023.09.30', show: '《我的舞台》千秋乐剧场公演', video: 'https://www.bilibili.com/video/BV1wh4y1h7hR' },
      { no: 33, date: '2023.10.01', show: 'TEAM B《B A FIGHTER》公演首演第一场', video: 'https://www.bilibili.com/video/BV1bH4y1Z7Km' },
      { no: 34, date: '2023.10.03', show: 'TEAM B《B A FIGHTER》公演首演第二场', video: 'https://www.bilibili.com/video/BV1Gm4y137bh' },
      { no: 35, date: '2023.10.14', show: 'TEAM B《B A FIGHTER》&郑照暄生日公演', video: 'https://www.bilibili.com/video/BV1X841167xH' },
      { no: 36, date: '2023.10.22', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV16C4y1g7bo' },
      { no: 37, date: '2023.10.28', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1iM411X7a4' },
      { no: 38, date: '2023.11.05', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1ka4y1D7gX' },
      { no: 39, date: '2023.11.11', show: '《彼异界GO！》BEJ48联合公演', video: 'https://www.bilibili.com/video/BV1FC4y1E7JG' },
      { no: 40, date: '2023.11.18', show: 'TEAM B《B A FIGHTER》&吴睿莎生日公演', video: 'https://www.bilibili.com/video/BV1gN4y1S7gu' },
      { no: 41, date: '2023.11.26', show: 'TEAM B《B A FIGHTER》&黄宣绮生日公演', video: 'https://www.bilibili.com/video/BV1Ev411F7jw' },
      { no: 42, date: '2023.12.03', show: 'TEAM B《B A FIGHTER》&张梦慧生日公演', video: 'https://www.bilibili.com/video/BV1SN4y1Y77L' },
      { no: 43, date: '2023.12.09', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1pg4y1Z7MB' },
      { no: 44, date: '2023.12.10', show: '【助演】TEAM E《双面偶像》&庄雅雯生日公演', video: 'https://www.bilibili.com/video/BV1Pc411S7gz' },
      { no: 45, date: '2023.12.17', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1nu4y1M7nE' },
      { no: 46, date: '2023.12.23', show: 'TEAM B《B A FIGHTER》剧场公演 暨圣诞派对', video: 'https://www.bilibili.com/video/BV1me411B7QD' },
      { no: 47, date: '2023.12.31', show: '《红白歌会》跨年特别公演', video: 'https://www.bilibili.com/video/BV11K41147CS' },
    ],
  },
  {
    year: '2024',
    items: [
      { no: 48, date: '2024.01.01', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1xC4y1K7Bi' },
      { no: 49, date: '2024.01.05', show: '联合《红白歌会》返场公演', video: 'https://www.bilibili.com/video/BV1Ug4y1D7M9' },
      { no: 50, date: '2024.01.20', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1pw411E76U' },
      { no: 51, date: '2024.01.28', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1Lp4y1m7CB' },
      { no: 52, date: '2024.02.03', show: '《2024新春联合公演》', video: 'https://www.bilibili.com/video/BV1Hm41197ko' },
      { no: 53, date: '2024.02.24', show: '《2024元宵联合公演》', video: 'https://www.bilibili.com/video/BV1qy421q7kP' },
      { no: 54, date: '2024.03.02', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1ku4m1375L' },
      { no: 55, date: '2024.03.10', show: 'TEAM B《B A FIGHTER》剧场公演 暨最佳拍档单人赛道公演', video: 'https://www.bilibili.com/video/BV1mZ421a7uh' },
      { no: 56, date: '2024.03.16', show: '《帅瓜美花为我着迷》第1场白色情人节联合公演', video: 'https://www.bilibili.com/video/BV1cK42147hJ' },
      { no: 57, date: '2024.03.17', show: '《帅瓜美花为我着迷》第2场白色情人节联合公演', video: 'https://www.bilibili.com/video/BV18m411R7zX' },
      { no: 58, date: '2024.03.23', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1Sx4y1U7T6' },
      { no: 59, date: '2024.03.31', show: 'TEAM B《B A FIGHTER》&张宸祎生日公演', video: 'https://www.bilibili.com/video/BV1Qx421S7cs' },
      { no: 60, date: '2024.04.04', show: 'TEAM X《交X点》最佳拍档公演', video: 'https://www.bilibili.com/video/BV1zr421t7JC' },
      { no: 61, date: '2024.04.05', show: 'TEAM B《B A FIGHTER》剧场公演 暨最佳拍档双人赛道公演', video: 'https://www.bilibili.com/video/BV1Vr421x7Yw' },
      { no: 62, date: '2024.04.14', show: 'TEAM B《B A FIGHTER》剧场公演', video: 'https://www.bilibili.com/video/BV1tZ421v7Yt' },
      { no: 63, date: '2024.04.20', show: '《大声呐喊》八周年联合公演第一场', video: 'https://www.bilibili.com/video/BV1Yx4y187vr' },
      { no: 64, date: '2024.04.21', show: '《大声呐喊》八周年联合公演第二场', video: 'https://www.bilibili.com/video/BV1Gw4m1U7f1' },
      { no: 65, date: '2024.04.27', show: 'TEAM B《B A FIGHTER》千秋乐剧场公演', video: 'https://www.bilibili.com/video/BV1TF4m1A7HE' },
      { no: 66, date: '2024.05.02', show: 'TEAM B《B A FIGHTER》2.0剧场首演', video: 'https://www.bilibili.com/video/BV17r421u76p' },
      { no: 67, date: '2024.05.12', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1WS411c7rk' },
      { no: 68, date: '2024.05.19', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨张梦慧季度MVP演出', video: 'https://www.bilibili.com/video/BV1bM4m1k7Ky' },
      { no: 69, date: '2024.05.25', show: 'TEAM B《B A FIGHTER》2.0&陈蓁蓁生日公演', video: 'https://www.bilibili.com/video/BV1Xw4m1U7YF' },
      { no: 70, date: '2024.06.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1MJ4m1g7BQ' },
      { no: 71, date: '2024.06.09', show: '【助演】TEAM E《双面偶像》2.0&周湘生日公演', video: 'https://www.bilibili.com/video/BV1dJ4m1g7qM' },
      { no: 72, date: '2024.06.10', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1ey411B73z' },
      { no: 73, date: '2024.06.16', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1Kz421z7tU' },
      { no: 74, date: '2024.06.22', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨陈蓁蓁季度MVP演出', video: 'https://www.bilibili.com/video/BV1ey411z77m' },
      { no: 75, date: '2024.06.30', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨《北芭闪耀青春计划》第一阶段成员入围作品奖励展演', video: 'https://www.bilibili.com/video/BV1vr421F7Xu' },
      { no: 76, date: '2024.07.06', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1dJ4m1T7vm' },
      { no: 77, date: '2024.07.14', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV12J4m1T7Ys' },
      { no: 78, date: '2024.07.20', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1er421K7Je' },
      { no: 79, date: '2024.08.17', show: 'TEAM B《B A FIGHTER》2.0剧场公演暨新生亮相', video: 'https://www.bilibili.com/video/BV1gx4y1s7Um' },
      { no: 80, date: '2024.08.24', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV14vW6eyEf1' },
      { no: 81, date: '2024.09.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1mUHee9E7h' },
      { no: 82, date: '2024.09.07', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1kKpeejE5u' },
      { no: 83, date: '2024.09.16', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1wbteeFE3F' },
      { no: 84, date: '2024.09.17', show: 'BEJ48《月下游园会》中秋联合特别公演', video: 'https://www.bilibili.com/video/BV1Q9tVeHE3x' },
      { no: 85, date: '2024.09.21', show: '《燃烧吧团魂》北京专场演出 第一轮社员竞演', video: 'https://www.bilibili.com/video/BV13YtUeXE93' },
      { no: 86, date: '2024.09.22', show: '《燃烧吧团魂》北京专场演出 第二轮社员竞演、队长演讲&拉票宣讲、社团组建', video: 'https://www.bilibili.com/video/BV15QskevECA' },
      { no: 87, date: '2024.10.01', show: '《休止符：写在最初的序言》TEAM B八周年特别公演第一场', video: 'https://www.bilibili.com/video/BV1BfxeeQEzr' },
      { no: 88, date: '2024.10.03', show: '《休止符：写在最初的序言》TEAM B八周年特别公演第二场', video: 'https://www.bilibili.com/video/BV1DZxZezEtU' },
      { no: 89, date: '2024.10.20', show: 'TEAM B《B A FIGHTER》2.0&聂渝景生日公演', video: 'https://www.bilibili.com/video/BV1qhyqYpEbX' },
      { no: 90, date: '2024.10.26', show: 'BEJ48联合公演杭州巡演' },
      { no: 91, date: '2024.10.27', show: 'BEJ48联合公演上海巡演', video: 'https://www.bilibili.com/video/BV1Pe1MYQEMT' },
      { no: 92, date: '2024.11.09', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨彼异界B班趣味运动会特殊环节', video: 'https://www.bilibili.com/video/BV1d6mUYdEA4' },
      { no: 93, date: '2024.11.17', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV11BUkYoENP' },
      { no: 94, date: '2024.11.23', show: 'TEAM B《B A FIGHTER》2.0&朱一柠生日公演', video: 'https://www.bilibili.com/video/BV1MvByYGEsZ' },
      { no: 95, date: '2024.11.24', show: 'TEAM E《双面偶像》2.0&庄雅雯生日公演 暨郭晓盈组、高志娴组《燃烧吧团魂》专场', video: 'https://www.bilibili.com/video/BV15aBtYgERa' },
      { no: 96, date: '2024.12.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演暨张宸祎组《燃烧吧团魂》专场', video: 'https://www.bilibili.com/video/BV1DBzoYDEt9' },
      { no: 97, date: '2024.12.07', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1yFqLYUEp7' },
      { no: 98, date: '2024.12.15', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1VABFYxENt' },
      { no: 99, date: '2024.12.28', show: '《成为偶像的意义》黄怡慈主题生日公演', video: 'https://www.bilibili.com/video/BV1UuChYJEgc' },
      { no: 100, date: '2024.12.31', show: '《爱我爱我》跨年联合特别公演', video: 'https://www.bilibili.com/video/BV1Q76XYkEnZ' },
    ],
  },
  {
    year: '2025',
    items: [
      { no: 101, date: '2025.01.05', show: 'TEAM B《B A FIGHTER》2.0&郑照暄生日公演', video: 'https://www.bilibili.com/video/BV1ZxrNYREYq' },
      { no: 102, date: '2025.01.11', show: 'TEAM B《B A FIGHTER》2.0&黄宣绮生日公演', video: 'https://www.bilibili.com/video/BV1LTcAefEhx' },
      { no: 103, date: '2025.01.18', show: '《新春联欢会》联合特别公演', video: 'https://www.bilibili.com/video/BV1vpwKeuEAX' },
      { no: 104, date: '2025.02.09', show: '《Year蛇儿》元宵联合公演', video: 'https://www.bilibili.com/video/BV1NKNSeDE3t' },
      { no: 105, date: '2025.02.16', show: 'TEAM B《B A FIGHTER》2.0&王祉依生日公演', video: 'https://www.bilibili.com/video/BV13LALefE5x' },
      { no: 106, date: '2025.02.21', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1N9PweJEJG' },
      { no: 107, date: '2025.02.22', show: '【助演】《Lollipop》SNH48 GROUP 95Line 北京巡演', video: 'https://www.bilibili.com/video/BV1DmACe6E6T' },
      { no: 108, date: '2025.02.26', show: '《令人心动的FIGHTER》上海联合巡演', video: 'https://www.bilibili.com/video/BV1VAP7ezEFZ' },
      { no: 109, date: '2025.03.09', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1PuRhY6E4c' },
      { no: 110, date: '2025.03.15', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨白情特别公演', video: 'https://www.bilibili.com/video/BV1CEQUY1EpV' },
      { no: 111, date: '2025.03.23', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1WfXaYMEMY' },
      { no: 112, date: '2025.03.29', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV1YmZAYDEs9' },
      { no: 113, date: '2025.04.04', show: '【助演】TEAM E《怦然心动》剧场公演 暨马欣宇2024第三季度MVP演出', video: 'https://www.bilibili.com/video/BV1ArZRY2EPz' },
      { no: 114, date: '2025.04.06', show: 'TEAM B《B A FIGHTER》2.0&张宸祎生日公演', video: 'https://www.bilibili.com/video/BV1jERBY2EjF' },
      { no: 115, date: '2025.04.13', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨郑照暄季度MVP演出', video: 'https://www.bilibili.com/video/BV14QdrYyEDu' },
      { no: 116, date: '2025.04.20', show: 'TEAM B《B A FIGHTER》2.0&吴睿莎生日公演', video: 'https://www.bilibili.com/video/BV1XQLwzJExq' },
      { no: 117, date: '2025.05.02', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨陈蓁蓁季度MVP演出', video: 'https://www.bilibili.com/video/BV1xxVGzcE1S' },
      { no: 118, date: '2025.05.03', show: 'BEJ48《就是热爱》九周年联合公演 第一场', video: 'https://www.bilibili.com/video/BV1H1GdzVE3L' },
      { no: 119, date: '2025.05.04', show: 'BEJ48《就是热爱》九周年联合公演 第二场', video: 'https://www.bilibili.com/video/BV1KQVPz3ENL' },
      { no: 120, date: '2025.05.17', show: '【代役】TEAM E《怦然心动》&孙嘉馥生日公演', video: 'https://www.bilibili.com/video/BV1bDJwzRER3' },
      { no: 121, date: '2025.05.18', show: 'TEAM B《B A FIGHTER》2.0剧场公演', video: 'https://www.bilibili.com/video/BV178J3zcEZB' },
      { no: 122, date: '2025.05.24', show: 'TEAM B《B A FIGHTER》2.0千秋乐 剧场公演', video: 'https://www.bilibili.com/video/BV19Njbz8E7E' },
      { no: 123, date: '2025.05.25', show: '【代役】TEAM E《怦然心动》&郭晓盈生日公演', video: 'https://www.bilibili.com/video/BV1AqjGzeEqt' },
      { no: 124, date: '2025.05.31', show: 'TEAM B《B·RISE梦之门》剧场首演 第1场', video: 'https://www.bilibili.com/video/BV1ds7PzYEYA' },
      { no: 125, date: '2025.06.02', show: 'TEAM B《B·RISE梦之门》剧场首演 第2场', video: 'https://www.bilibili.com/video/BV1xb7Dz7EPi' },
      { no: 126, date: '2025.06.07', show: 'BEJ48联合公演 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演专场', video: 'https://www.bilibili.com/video/BV15dTCzJE6P' },
      { no: 127, date: '2025.06.14', show: 'TEAM B《B·RISE梦之门》&陈蓁蓁生日公演', video: 'https://www.bilibili.com/video/BV1hnM4zAEFi' },
      { no: 128, date: '2025.06.15', show: '【代役】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1a6MtzMEKc' },
      { no: 129, date: '2025.06.21', show: '【代役】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1qvN1z9E9t' },
      { no: 130, date: '2025.06.22', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1L5N9z3E18' },
      { no: 131, date: '2025.06.28', show: 'TEAM B《B·RISE梦之门》杭州巡演' },
      { no: 132, date: '2025.06.29', show: 'TEAM B《B·RISE梦之门》上海巡演', video: 'https://www.bilibili.com/video/BV1cp3AzsEN6' },
      { no: 133, date: '2025.07.05', show: 'TEAM B《B·RISE梦之门》&朱一柠生日公演', video: 'https://www.bilibili.com/video/BV1eX3ozYEzi' },
      { no: 134, date: '2025.07.05', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典第一阶段入围作品奖励展演', video: 'https://www.bilibili.com/video/BV1WJGFzXEKL' },
      { no: 135, date: '2025.07.06', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1iG3izgENU' },
      { no: 136, date: '2025.07.12', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV18hM9zgEEb' },
      { no: 137, date: '2025.07.12', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1WmMdzTEu2' },
      { no: 138, date: '2025.07.13', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1apuAzqET8' },
      { no: 139, date: '2025.07.19', show: '朱虹蓉《追逐彩虹尽头的宝藏》2024年度MVP定制公演', video: 'https://www.bilibili.com/video/BV15euozfERo' },
      { no: 140, date: '2025.07.19', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1KLufzSEAJ' },
      { no: 141, date: '2025.07.20', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV12igaz5E5k' },
      { no: 142, date: '2025.07.26', show: 'TEAM B《B·RISE梦之门》广州巡演', video: 'https://www.bilibili.com/video/BV1Hc8bzgEME' },
      { no: 143, date: '2025.08.17', show: 'TEAM B《B·RISE梦之门》&陈艺生日公演', video: 'https://www.bilibili.com/video/BV11KY2z6E2n' },
      { no: 144, date: '2025.08.23', show: 'TEAM B《B·RISE梦之门》&聂渝景生日公演', video: 'https://www.bilibili.com/video/BV1xEeBzWEaf' },
      { no: 145, date: '2025.08.24', show: '【代役】TEAM E《怦然心动》剧场公演', video: 'https://www.bilibili.com/video/BV1BEeEzQEAh' },
      { no: 146, date: '2025.08.30', show: '【代役】TEAM E《怦然心动》剧场公演', video: 'https://www.bilibili.com/video/BV17ShqzYEJe' },
      { no: 147, date: '2025.08.31', show: 'TEAM B《B·RISE梦之门》剧场公演 暨陈蓁蓁季度MVP演出', video: 'https://www.bilibili.com/video/BV1F2a3zYEGq' },
      { no: 148, date: '2025.09.06', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1Z8YTzDEWp' },
      { no: 149, date: '2025.09.07', show: '【代役】TEAM E《怦然心动》剧场公演', video: 'https://www.bilibili.com/video/BV1vgYLzqEs9' },
      { no: 150, date: '2025.09.13', show: '【代役】TEAM E《怦然心动》&丁子钦生日公演', video: 'https://www.bilibili.com/video/BV1cypJzeEPR' },
      { no: 151, date: '2025.09.14', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1F3pcz5Enz' },
      { no: 152, date: '2025.09.20', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1DwpXz3EfD' },
      { no: 153, date: '2025.09.21', show: '【代役】TEAM E《怦然心动》&阿丽米热生日公演', video: 'https://www.bilibili.com/video/BV1GEWAz3EZY' },
      { no: 154, date: '2025.09.27', show: '【代役】TEAM E《怦然心动》&朱虹蓉生日公演', video: 'https://www.bilibili.com/video/BV1vFnHzsE1V' },
      { no: 155, date: '2025.10.01', show: '《STAGE#9：将故事写成我们》TEAM B九周年特别公演第一场', video: 'https://www.bilibili.com/video/BV1BCHnzFE4D' },
      { no: 156, date: '2025.10.03', show: '《STAGE#9：将故事写成我们》TEAM B九周年特别公演第二场', video: 'https://www.bilibili.com/video/BV13pHVzhEx2' },
      { no: 157, date: '2025.10.05', show: 'BEJ48中秋特别公演 第一场', video: 'https://www.bilibili.com/video/BV1GsxMzbEzE' },
      { no: 158, date: '2025.10.06', show: 'BEJ48中秋特别公演 第二场', video: 'https://www.bilibili.com/video/BV1g2xjzjEAs' },
      { no: 159, date: '2025.10.12', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1j24MzMEx1' },
      { no: 160, date: '2025.10.18', show: 'TEAM B《B·RISE梦之门》&王祉依生日公演', video: 'https://www.bilibili.com/video/BV1DKW4ziEWo' },
      { no: 161, date: '2025.10.19', show: '【代役】TEAM E《怦然心动》&刁昕妤生日公演', video: 'https://www.bilibili.com/video/BV1MzsPzzEc1' },
      { no: 162, date: '2025.10.25', show: '【代役】TEAM E《怦然心动》&袁涵生日公演', video: 'https://www.bilibili.com/video/BV1EVsozMEmN' },
      { no: 163, date: '2025.10.26', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV16WxNzaEvz' },
      { no: 164, date: '2025.11.01', show: 'TEAM B《B·RISE梦之门》&郑照暄生日公演', video: 'https://www.bilibili.com/video/BV1sS1LBPE6X' },
      { no: 165, date: '2025.11.02', show: '【代役】TEAM E《怦然心动》&马欣宇生日公演', video: 'https://www.bilibili.com/video/BV1yz1FBREeV' },
      { no: 166, date: '2025.11.08', show: '【代役】TEAM E《怦然心动》&朱玥彤生日公演', video: 'https://www.bilibili.com/video/BV1j81QB9EdX' },
      { no: 167, date: '2025.11.09', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1EBkDBmEdc' },
      { no: 168, date: '2025.11.15', show: '【代役】TEAM E《怦然心动》剧场公演 暨王思奕2025第二季度MVP演出', video: 'https://www.bilibili.com/video/BV1XMC1BdE4n' },
      { no: 169, date: '2025.11.16', show: 'TEAM B《B·RISE梦之门》&王佳琪生日公演', video: 'https://www.bilibili.com/video/BV1r4CXBoEGD' },
      { no: 170, date: '2025.11.22', show: '陈蓁蓁《The Twenty-Five 25》2024年度MVP定制公演', video: 'https://www.bilibili.com/video/BV1jUUxBxE22' },
      { no: 171, date: '2025.11.23', show: '【代役】TEAM E《怦然心动》&郭依晨生日公演', video: 'https://www.bilibili.com/video/BV1VZUNBfE16' },
      { no: 172, date: '2025.11.29', show: '第十一届金曲大赏TOP8~16曜阳组答谢巡演上海站', video: 'https://www.bilibili.com/video/BV1YVUZBzEEk' },
      { no: 173, date: '2025.11.30', show: '【代役】TEAM E《怦然心动》剧场公演', video: 'https://www.bilibili.com/video/BV12RSvBKEkY' },
      { no: 174, date: '2025.12.06', show: 'BEJ48联合公演·运动会特辑', video: 'https://www.bilibili.com/video/BV16V29BKE9F' },
      { no: 175, date: '2025.12.13', show: 'TEAM B《B·RISE梦之门》&包楹生日公演', video: 'https://www.bilibili.com/video/BV1EumYBGEJs' },
      { no: 176, date: '2025.12.20', show: 'TEAM B《B·RISE梦之门》剧场公演 暨黄宣绮2025第三季度剧场MVP演出', video: 'https://www.bilibili.com/video/BV1hfqkBYEsj' },
      { no: 177, date: '2025.12.28', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1hpvCBFE6e' },
      { no: 178, date: '2025.12.31', show: '2025-2026跨年联合特别公演', video: 'https://www.bilibili.com/video/BV1pDvSBNEzW' },
    ],
  },
  {
    year: '2026',
    items: [
      { no: 179, date: '2026.01.02', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1rYiFB4EVg' },
      { no: 180, date: '2026.01.11', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1HQ6ZBNEMb' },
      { no: 181, date: '2026.01.17', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1qGrDBrEz7' },
      { no: 182, date: '2026.01.25', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1HMzQBjEr4' },
      { no: 183, date: '2026.02.01', show: 'TEAM B《B·RISE梦之门》&金宛盈生日公演', video: 'https://www.bilibili.com/video/BV1we64BjEKW' },
      { no: 184, date: '2026.02.07', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1UqFszNEFT' },
      { no: 185, date: '2026.03.01', show: '《天大的Horse（好事）在等你》BEJ48新春联合公演', video: 'https://www.bilibili.com/video/BV16aPTzEEhY' },
      { no: 186, date: '2026.03.07', show: 'TEAM B《B·RISE梦之门》剧场公演 暨郑照暄2025第一季度剧场MVP演出', video: 'https://www.bilibili.com/video/BV1ErPazJEYs' },
      { no: 187, date: '2026.03.14', show: '《BACK IN LOVE》白色情人节联合公演', video: 'https://www.bilibili.com/video/BV18qw8z4EJQ' },
      { no: 188, date: '2026.03.28', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1ZFXUBwEvL' },
      { no: 189, date: '2026.03.28', show: '【代役】TEAM E《遗忘的国度》&马明萱生日公演', video: 'https://www.bilibili.com/video/BV15xXmBxEws' },
      { no: 190, date: '2026.04.04', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨孙嘉馥2025第一季度剧场MVP演出', video: 'https://www.bilibili.com/video/BV1rLD5BKEqS' },
      { no: 191, date: '2026.04.05', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1zbSZBpE6P' },
      { no: 192, date: '2026.04.11', show: 'TEAM B《B·RISE梦之门》&单子涵生日公演', video: 'https://www.bilibili.com/video/BV1jdDkBkEHy' },
      { no: 193, date: '2026.04.11', show: '【代役】TEAM E《遗忘的国度》&刁昕妤生日公演', video: 'https://www.bilibili.com/video/BV153DSBdExN' },
      { no: 194, date: '2026.04.18', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1HSoKBYEfG' },
      { no: 195, date: '2026.04.25', show: 'TEAM B《B·RISE梦之门》&聂渝景生日公演', video: 'https://www.bilibili.com/video/BV1NBofBDE5b' },
      { no: 196, date: '2026.04.25', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨郭晓盈2025第三季度剧场MVP演出', video: 'https://www.bilibili.com/video/BV1TeofBWEhU' },
      { no: 197, date: '2026.05.01', show: 'BEJ48《绽放的我》十周年联合公演', video: 'https://www.bilibili.com/video/BV1eeRuBpEgi' },
      { no: 198, date: '2026.05.02', show: 'BEJ48《绽放的我》十周年联合公演', video: 'https://www.bilibili.com/video/BV135R7BuEYM' },
      { no: 199, date: '2026.05.03', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1aHRcBbESX' },
      { no: 200, date: '2026.05.10', show: '【代役】TEAM E《遗忘的国度》剧场公演', video: 'https://www.bilibili.com/video/BV1s35b6bE5v' },
      { no: 201, date: '2026.05.10', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1dY5J6pEH4' },
      { no: 202, date: '2026.05.16', show: 'TEAM B《B·RISE梦之门》&吴睿莎生日公演', video: 'https://www.bilibili.com/video/BV1ywLJ6qEtk' },
      { no: 203, date: '2026.05.23', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1piG76RECT' },
      { no: 204, date: '2026.05.30', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1L8V36bEP8' },
      { no: 205, date: '2026.06.06', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1esEb6WEBL' },
      { no: 206, date: '2026.06.13', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1LqJn6TE3y' },
      { no: 207, date: '2026.06.19', show: '《明天也是不会改变的一天》黄宣绮主题生日公演', video: 'https://www.bilibili.com/video/BV1Erj66sE4j' },
      { no: 208, date: '2026.06.20', show: '《嗨~》周湘主题生日公演', video: 'https://www.bilibili.com/video/BV1crjH6kEbG' },
      { no: 209, date: '2026.06.27', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演&年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV1N9TM69Efs' },
      { no: 210, date: '2026.06.27', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1cATu6mEGX' },
      { no: 211, date: '2026.07.04', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1mHMu6bEnn' },
      { no: 212, date: '2026.07.04', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨郭晓盈2025第四季度剧场MVP演出&年度青春盛典个人作品展演', video: 'https://www.bilibili.com/video/BV16eMu6JE5S' },
      { no: 213, date: '2026.07.18', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1hTKP61EAj' },
      { no: 214, date: '2026.07.19', show: '【代役】TEAM E《遗忘的国度》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1wXKr66EWH' },
      { no: 215, date: '2026.07.25', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演', video: 'https://www.bilibili.com/video/BV1Qh376NEzX' },
      { no: 216, date: '2026.08.22', show: '【代役】TEAM E《遗忘的国度》剧场公演', video: 'https://www.bilibili.com/video/BV1468y6UEHz' },
      { no: 217, date: '2026.10.02', show: 'TEAM B《拾光信笺》十周年特别公演 第一场', video: 'https://www.bilibili.com/video/BV1ibaS6EEEm' },
      { no: 218, date: '2026.10.05', show: 'TEAM B《拾光信笺》十周年特别公演 第二场', video: 'https://www.bilibili.com/video/BV1LpH46ZERv' },
      { no: 219, date: '2026.10.17', show: 'TEAM B《B·RISE梦之门》剧场公演', video: 'https://www.bilibili.com/video/BV1EcJB6REuE' },
      { no: 220, date: '2026.10.25', show: 'TEAM B《B·RISE梦之门》千秋乐剧场公演', video: 'https://www.bilibili.com/video/BV1jZHV64EYx' },
      { no: 221, date: '2026.10.31', show: 'BEJ48联合公演·运动会特辑', video: 'https://www.bilibili.com/video/BV1zpxy6xEc4' },
      { no: 222, date: '2026.11.07', show: '《破风手计划》BEJ48 联合川渝巡演·重庆场', video: 'https://www.bilibili.com/video/BV1HWW16oESb' },
      { no: 223, date: '2026.11.08', show: '《破风手计划》成都巡演', video: 'https://www.bilibili.com/video/BV185W76FEbA' },
      { no: 224, date: '2026.11.14', show: 'TEAM B《不眠之夜》剧场首演 第一场', video: 'https://www.bilibili.com/video/BV13Ls56dEpr' },
      { no: 225, date: '2026.11.15', show: 'TEAM B《不眠之夜》剧场首演 第二场', video: 'https://www.bilibili.com/video/BV1PNsp6vE3w' },
      { no: 226, date: '2026.11.21', show: 'TEAM B《不眠之夜》剧场公演', video: 'https://www.bilibili.com/video/BV1YCyVz4ER8' },
      { no: 227, date: '2026.11.29', show: 'TEAM B《不眠之夜》剧场公演', video: 'https://www.bilibili.com/video/BV1UQ1QztE6D' },
      { no: 228, date: '2026.12.05', show: 'TEAM B《不眠之夜》剧场公演', video: 'https://www.bilibili.com/video/BV1DDCTzYEP9' },
      { no: 229, date: '2026.12.13', show: 'TEAM B《不眠之夜》巡演 广州站', video: 'https://www.bilibili.com/video/BV1vYC2zEEtZ' },
      { no: 230, date: '2026.12.20', show: 'TEAM B《不眠之夜》剧场公演', video: ' https://www.bilibili.com/video/BV1SxUZznEHZ' },
      { no: 231, date: '2026.12.26', show: 'TEAM B《不眠之夜》剧场公演', video: ' https://www.bilibili.com/video/BV1rESJzvEm6' },
    ],
  },
  {
    year: '2027',
    items: [],
  },
];

type ShowCategory =
  | '我的舞台'
  | 'B A FIGHTER'
  | 'B A FIGHTER 2.0'
  | 'B·RISE梦之门'
  | '不眠之夜'
  | '代役'
  | '助演'
  | '其他特殊场次';

/** 按场次标题归类：助演 / 代役优先，其余按公演名前缀匹配 */
function classifyShow(show: string): ShowCategory {
  if (show.startsWith('【助演】')) return '助演';
  if (show.startsWith('【代役】')) return '代役';
  if (show.includes('《B A FIGHTER》2.0')) return 'B A FIGHTER 2.0';
  if (show.includes('《B A FIGHTER》')) return 'B A FIGHTER';
  if (show.includes('《我的舞台》')) return '我的舞台';
  if (show.includes('《B·RISE梦之门》')) return 'B·RISE梦之门';
  if (show.includes('《不眠之夜》')) return '不眠之夜';
  return '其他特殊场次';
}

export interface IShowStat {
  label: string;
  count: number;
  span?: string;
}

const ALL_PERFORMANCES: IPerformance[] = PERFORMANCE_YEARS.flatMap((year) => year.items);

/** 判断是否为助演场次 */
export function isGuestShow(show: string): boolean {
  return classifyShow(show) === '助演';
}

/** 非助演场次明细（助演不计入总场数与年份条数，仅在分类统计单列） */
const MAIN_PERFORMANCES = ALL_PERFORMANCES.filter((item) => !isGuestShow(item.show));

/** 公演总场次（不含助演，由明细自动统计） */
export const PERFORMANCE_TOTAL = MAIN_PERFORMANCES.length;

function dateSpan(items: IPerformance[]): string | undefined {
  if (items.length === 0) return undefined;
  const dates = items.map((item) => item.date).sort();
  return `${dates[0]} —— ${dates[dates.length - 1]}`;
}

/** 提取代役场次所属公演名（《...》）；缺省归入其他特殊场次 */
function deputySetlist(show: string): string {
  const match = show.match(/《[^》]+》/);
  return match ? match[0] : '其他特殊场次';
}

/** 主系列统计行（按场次标题归类，展示起止日期） */
const MAIN_STATS: { key: ShowCategory; label: string }[] = [
  { key: '我的舞台', label: '《我的舞台》' },
  { key: 'B A FIGHTER', label: '《B A FIGHTER》' },
  { key: 'B A FIGHTER 2.0', label: '《B A FIGHTER 2.0》' },
  { key: 'B·RISE梦之门', label: '《B·RISE梦之门》' },
  { key: '不眠之夜', label: '《不眠之夜》' },
];

function categoryStats(key: ShowCategory, label: string): IShowStat {
  const items = ALL_PERFORMANCES.filter((item) => classifyShow(item.show) === key);
  return { label, count: items.length, span: dateSpan(items) };
}

/** 代役场次按所属公演分组，按最早日期排序，每组一行（场次 + 起止日期） */
const DEPUTY_STATS: IShowStat[] = Array.from(
  ALL_PERFORMANCES.filter((item) => classifyShow(item.show) === '代役').reduce(
    (groups, item) => {
      const title = deputySetlist(item.show);
      const list = groups.get(title) ?? [];
      list.push(item);
      groups.set(title, list);
      return groups;
    },
    new Map<string, IPerformance[]>(),
  ),
)
  .sort((a, b) => a[1][0].date.localeCompare(b[1][0].date))
  .map(([title, items]) => ({ label: `【代役】${title}`, count: items.length, span: dateSpan(items) }));

/** 分类统计（主系列 + 代役分组 + 其他特殊场次 + 助演，均由明细自动统计） */
export const SHOW_STATS: IShowStat[] = [
  ...MAIN_STATS.map(({ key, label }) => categoryStats(key, label)),
  ...DEPUTY_STATS,
  categoryStats('其他特殊场次', '其他特殊场次'),
  categoryStats('助演', '助演'),
];

export interface IMilestone {
  label: string;
  date: string;
  show: string;
}

/** 场数成就里程碑（按非助演累计；序号为 50 的倍数即记录，后续新增场次自动纳入） */
export const MILESTONES: IMilestone[] = MAIN_PERFORMANCES.flatMap((item, idx) => {
  const step = idx + 1;
  return step % 50 === 0 ? [{ label: `${step}场达成：`, date: item.date, show: item.show }] : [];
});
