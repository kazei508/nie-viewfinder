// EXPORTS: IPerformance, IPerformanceYear, PERFORMANCE_YEARS, PERFORMANCE_TOTAL
// 数据为站内固化快照（来源：站外整理表），运行时不请求任何外链。

export interface IPerformance {
  /** 场次序号 */
  no: number;
  /** 日期，格式 YYYY.MM.DD */
  date: string;
  /** 公演名称 */
  show: string;
}

export interface IPerformanceYear {
  year: string;
  items: IPerformance[];
}

export const PERFORMANCE_YEARS: IPerformanceYear[] = [
  {
    year: '2023',
    items: [
      { no: 1, date: '2023.03.18', show: '《我的舞台》&张智杰生日公演' },
      { no: 2, date: '2023.04.01', show: '《我的舞台》&王若诗蓝生日公演' },
      { no: 3, date: '2023.04.08', show: '《我的舞台》&张宸祎生日公演' },
      { no: 4, date: '2023.04.09', show: '《我的舞台》&韩雪生日公演' },
      { no: 5, date: '2023.04.22', show: '《我的舞台》&李思奥生日公演' },
      { no: 6, date: '2023.04.29', show: '《我的舞台》巡演天津站' },
      { no: 7, date: '2023.05.01', show: '《7遇乐章》七周年特别公演第一场' },
      { no: 8, date: '2023.05.02', show: '《7遇乐章》七周年特别公演第二场' },
      { no: 9, date: '2023.05.07', show: '《我的舞台》&周湘生日公演' },
      { no: 10, date: '2023.05.14', show: '《我的舞台》&陈蓁蓁生日公演' },
      { no: 11, date: '2023.05.21', show: '《我的舞台》巡演天津站' },
      { no: 12, date: '2023.05.27', show: '《我的舞台》&张智杰生日公演' },
      { no: 13, date: '2023.06.03', show: '《我的舞台》巡演天津站' },
      { no: 14, date: '2023.06.10', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 15, date: '2023.06.11', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 16, date: '2023.06.17', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 17, date: '2023.06.23', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 18, date: '2023.06.24', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 19, date: '2023.07.01', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演 &黄怡慈2022年第三季度MVP表演' },
      { no: 20, date: '2023.07.02', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 21, date: '2023.07.09', show: '《我的舞台》公演&SNH48GROUP年度青春盛典个人作品展演' },
      { no: 22, date: '2023.07.16', show: '《我的舞台》公演&郭晓盈2022年第四季度MVP表演 &马欣宇2023年第一季度MVP表演' },
      { no: 23, date: '2023.07.21', show: '《我的舞台》公演&第一阶段入围作品奖励展演' },
      { no: 24, date: '2023.07.22', show: '《6》黄怡慈2022年度MVP定制公演' },
      { no: 25, date: '2023.07.28', show: '《我的舞台》上海巡演' },
      { no: 26, date: '2023.08.12', show: '《我的舞台》公演' },
      { no: 27, date: '2023.08.25', show: '《第十届年度青春盛典BEJ48答谢》剧场公演第一场' },
      { no: 28, date: '2023.09.02', show: '《第十届年度青春盛典BEJ48答谢》剧场公演第二场' },
      { no: 29, date: '2023.09.09', show: '《我的舞台》&郭晓盈生日公演' },
      { no: 30, date: '2023.09.17', show: '《我的舞台》公演暨重大发表' },
      { no: 31, date: '2023.09.24', show: '《我的舞台》&朱虹蓉生日公演' },
      { no: 32, date: '2023.09.30', show: '《我的舞台》千秋乐剧场公演' },
      { no: 33, date: '2023.10.01', show: 'TEAM B《B A FIGHTER》公演首演第一场' },
      { no: 34, date: '2023.10.03', show: 'TEAM B《B A FIGHTER》公演首演第二场' },
      { no: 35, date: '2023.10.14', show: 'TEAM B《B A FIGHTER》&郑照暄生日公演' },
      { no: 36, date: '2023.10.22', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 37, date: '2023.10.28', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 38, date: '2023.11.05', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 39, date: '2023.11.11', show: '《彼异界GO！》BEJ48联合公演' },
      { no: 40, date: '2023.11.18', show: 'TEAM B《B A FIGHTER》&吴睿莎生日公演' },
      { no: 41, date: '2023.11.26', show: 'TEAM B《B A FIGHTER》&黄宣绮生日公演' },
      { no: 42, date: '2023.12.03', show: 'TEAM B《B A FIGHTER》&张梦慧生日公演' },
      { no: 43, date: '2023.12.09', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 44, date: '2023.12.10', show: '【助演】TEAM E《双面偶像》&庄雅雯生日公演' },
      { no: 45, date: '2023.12.17', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 46, date: '2023.12.23', show: 'TEAM B《B A FIGHTER》剧场公演 暨圣诞派对' },
      { no: 47, date: '2023.12.31', show: '《红白歌会》跨年特别公演' },
    ],
  },
  {
    year: '2024',
    items: [
      { no: 48, date: '2024.01.01', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 49, date: '2024.01.05', show: '联合《红白歌会》返场公演' },
      { no: 50, date: '2024.01.20', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 51, date: '2024.01.28', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 52, date: '2024.02.03', show: '《2024新春联合公演》' },
      { no: 53, date: '2024.02.24', show: '《2024元宵联合公演》' },
      { no: 54, date: '2024.03.02', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 55, date: '2024.03.10', show: 'TEAM B《B A FIGHTER》剧场公演 暨最佳拍档单人赛道公演' },
      { no: 56, date: '2024.03.16', show: '《帅瓜美花为我着迷》第1场白色情人节联合公演' },
      { no: 57, date: '2024.03.17', show: '《帅瓜美花为我着迷》第2场白色情人节联合公演' },
      { no: 58, date: '2024.03.23', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 59, date: '2024.03.31', show: 'TEAM B《B A FIGHTER》&张宸祎生日公演' },
      { no: 60, date: '2024.04.04', show: 'TEAM X《交X点》最佳拍档公演' },
      { no: 61, date: '2024.04.05', show: 'TEAM B《B A FIGHTER》剧场公演 暨最佳拍档双人赛道公演' },
      { no: 62, date: '2024.04.14', show: 'TEAM B《B A FIGHTER》剧场公演' },
      { no: 63, date: '2024.04.20', show: '《大声呐喊》八周年联合公演第一场' },
      { no: 64, date: '2024.04.21', show: '《大声呐喊》八周年联合公演第二场' },
      { no: 65, date: '2024.04.27', show: 'TEAM B《B A FIGHTER》千秋乐剧场公演' },
      { no: 66, date: '2024.05.02', show: 'TEAM B《B A FIGHTER》2.0剧场首演' },
      { no: 67, date: '2024.05.12', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 68, date: '2024.05.19', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨张梦慧季度MVP演出' },
      { no: 69, date: '2024.05.25', show: 'TEAM B《B A FIGHTER》2.0&陈蓁蓁生日公演' },
      { no: 70, date: '2024.06.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 71, date: '2024.06.09', show: '【助演】TEAM E《双面偶像》2.0&周湘生日公演' },
      { no: 72, date: '2024.06.10', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演' },
      { no: 73, date: '2024.06.16', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演' },
      { no: 74, date: '2024.06.22', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨陈蓁蓁季度MVP演出' },
      { no: 75, date: '2024.06.30', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨《北芭闪耀青春计划》第一阶段成员入围作品奖励展演' },
      { no: 76, date: '2024.07.06', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演' },
      { no: 77, date: '2024.07.14', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演' },
      { no: 78, date: '2024.07.20', show: 'TEAM B《B A FIGHTER》2.0 暨“新的序章”2024 SNH48 GROUP年度青春盛典个人作品展演' },
      { no: 79, date: '2024.08.17', show: 'TEAM B《B A FIGHTER》2.0剧场公演暨新生亮相' },
      { no: 80, date: '2024.08.24', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 81, date: '2024.09.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 82, date: '2024.09.07', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 83, date: '2024.09.16', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 84, date: '2024.09.17', show: 'BEJ48《月下游园会》中秋联合特别公演' },
      { no: 85, date: '2024.09.21', show: '《燃烧吧团魂》北京专场演出 第一轮社员竞演' },
      { no: 86, date: '2024.09.22', show: '《燃烧吧团魂》北京专场演出 第二轮社员竞演、队长演讲&拉票宣讲、社团组建' },
      { no: 87, date: '2024.10.01', show: '《休止符：写在最初的序言》TEAM B八周年特别公演第一场' },
      { no: 88, date: '2024.10.03', show: '《休止符：写在最初的序言》TEAM B八周年特别公演第二场' },
      { no: 89, date: '2024.10.20', show: 'TEAM B《B A FIGHTER》2.0&聂渝景生日公演' },
      { no: 90, date: '2024.10.26', show: 'BEJ48联合公演杭州巡演' },
      { no: 91, date: '2024.10.27', show: 'BEJ48联合公演上海巡演' },
      { no: 92, date: '2024.11.09', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨彼异界B班趣味运动会特殊环节' },
      { no: 93, date: '2024.11.17', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 94, date: '2024.11.23', show: 'TEAM B《B A FIGHTER》2.0&朱一柠生日公演' },
      { no: 95, date: '2024.11.24', show: 'TEAM E《双面偶像》2.0&庄雅雯生日公演 暨郭晓盈组、高志娴组《燃烧吧团魂》专场' },
      { no: 96, date: '2024.12.01', show: 'TEAM B《B A FIGHTER》2.0剧场公演暨张宸祎组《燃烧吧团魂》专场' },
      { no: 97, date: '2024.12.07', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 98, date: '2024.12.15', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 99, date: '2024.12.28', show: '《成为偶像的意义》黄怡慈主题生日公演' },
      { no: 100, date: '2024.12.31', show: '《爱我爱我》跨年联合特别公演' },
    ],
  },
  {
    year: '2025',
    items: [
      { no: 101, date: '2025.01.05', show: 'TEAM B《B A FIGHTER》2.0&郑照暄生日公演' },
      { no: 102, date: '2025.01.11', show: 'TEAM B《B A FIGHTER》2.0&黄宣绮生日公演' },
      { no: 103, date: '2025.01.18', show: '《新春联欢会》联合特别公演' },
      { no: 104, date: '2025.02.09', show: '《Year蛇儿》元宵联合公演' },
      { no: 105, date: '2025.02.16', show: 'TEAM B《B A FIGHTER》2.0&王祉依生日公演' },
      { no: 106, date: '2025.02.21', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 107, date: '2025.02.22', show: '【助演】《Lollipop》SNH48 GROUP 95Line 北京巡演' },
      { no: 108, date: '2025.02.26', show: '《令人心动的FIGHTER》上海联合巡演' },
      { no: 109, date: '2025.03.09', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 110, date: '2025.03.15', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨白情特别公演' },
      { no: 111, date: '2025.03.23', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 112, date: '2025.03.29', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 113, date: '2025.04.04', show: '【助演】TEAM E《怦然心动》剧场公演 暨马欣宇2024第三季度MVP演出' },
      { no: 114, date: '2025.04.06', show: 'TEAM B《B A FIGHTER》2.0&张宸祎生日公演' },
      { no: 115, date: '2025.04.13', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨郑照暄季度MVP演出' },
      { no: 116, date: '2025.04.20', show: 'TEAM B《B A FIGHTER》2.0&吴睿莎生日公演' },
      { no: 117, date: '2025.05.02', show: 'TEAM B《B A FIGHTER》2.0剧场公演 暨陈蓁蓁季度MVP演出' },
      { no: 118, date: '2025.05.03', show: 'BEJ48《就是热爱》九周年联合公演 第一场' },
      { no: 119, date: '2025.05.04', show: 'BEJ48《就是热爱》九周年联合公演 第二场' },
      { no: 120, date: '2025.05.17', show: '【代役】TEAM E《怦然心动》&孙嘉馥生日公演' },
      { no: 121, date: '2025.05.18', show: 'TEAM B《B A FIGHTER》2.0剧场公演' },
      { no: 122, date: '2025.05.24', show: 'TEAM B《B A FIGHTER》2.0千秋乐 剧场公演' },
      { no: 123, date: '2025.05.25', show: '【代役】TEAM E《怦然心动》&郭晓盈生日公演' },
      { no: 124, date: '2025.05.31', show: 'TEAM B《B·RISE梦之门》剧场首演 第1场' },
      { no: 125, date: '2025.06.02', show: 'TEAM B《B·RISE梦之门》剧场首演 第2场' },
      { no: 126, date: '2025.06.07', show: 'BEJ48联合公演 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演专场' },
      { no: 127, date: '2025.06.14', show: 'TEAM B《B·RISE梦之门》&陈蓁蓁生日公演' },
      { no: 128, date: '2025.06.15', show: '【代役】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 129, date: '2025.06.21', show: '【代役】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 130, date: '2025.06.22', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 131, date: '2025.06.28', show: 'TEAM B《B·RISE梦之门》杭州巡演' },
      { no: 132, date: '2025.06.29', show: 'TEAM B《B·RISE梦之门》上海巡演' },
      { no: 133, date: '2025.07.05', show: 'TEAM B《B·RISE梦之门》&朱一柠生日公演' },
      { no: 134, date: '2025.07.05', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典第一阶段入围作品奖励展演' },
      { no: 135, date: '2025.07.06', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 136, date: '2025.07.12', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 137, date: '2025.07.12', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 138, date: '2025.07.13', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 139, date: '2025.07.19', show: '朱虹蓉《追逐彩虹尽头的宝藏》2024年度MVP定制公演' },
      { no: 140, date: '2025.07.19', show: 'TEAM B《B·RISE梦之门》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 141, date: '2025.07.20', show: '【助演】TEAM E《怦然心动》 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 142, date: '2025.07.26', show: 'TEAM B《B·RISE梦之门》广州巡演' },
      { no: 143, date: '2025.08.17', show: 'TEAM B《B·RISE梦之门》&陈艺生日公演' },
      { no: 144, date: '2025.08.23', show: 'TEAM B《B·RISE梦之门》&聂渝景生日公演' },
      { no: 145, date: '2025.08.24', show: '【代役】TEAM E《怦然心动》剧场公演' },
      { no: 146, date: '2025.08.30', show: '【代役】TEAM E《怦然心动》剧场公演' },
      { no: 147, date: '2025.08.31', show: 'TEAM B《B·RISE梦之门》剧场公演 暨陈蓁蓁季度MVP演出' },
      { no: 148, date: '2025.09.06', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 149, date: '2025.09.07', show: '【代役】TEAM E《怦然心动》剧场公演' },
      { no: 150, date: '2025.09.13', show: '【代役】TEAM E《怦然心动》&丁子钦生日公演' },
      { no: 151, date: '2025.09.14', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 152, date: '2025.09.20', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 153, date: '2025.09.21', show: '【代役】TEAM E《怦然心动》&阿丽米热生日公演' },
      { no: 154, date: '2025.09.27', show: '【代役】TEAM E《怦然心动》&朱虹蓉生日公演' },
      { no: 155, date: '2025.10.01', show: '《STAGE#9：将故事写成我们》TEAM B九周年特别公演第一场' },
      { no: 156, date: '2025.10.03', show: '《STAGE#9：将故事写成我们》TEAM B九周年特别公演第二场' },
      { no: 157, date: '2025.10.05', show: 'BEJ48中秋特别公演 第一场' },
      { no: 158, date: '2025.10.06', show: 'BEJ48中秋特别公演 第二场' },
      { no: 159, date: '2025.10.12', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 160, date: '2025.10.18', show: 'TEAM B《B·RISE梦之门》&王祉依生日公演' },
      { no: 161, date: '2025.10.19', show: '【代役】TEAM E《怦然心动》&刁昕妤生日公演' },
      { no: 162, date: '2025.10.25', show: '【代役】TEAM E《怦然心动》&袁涵生日公演' },
      { no: 163, date: '2025.10.26', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 164, date: '2025.11.01', show: 'TEAM B《B·RISE梦之门》&郑照暄生日公演' },
      { no: 165, date: '2025.11.02', show: '【代役】TEAM E《怦然心动》&马欣宇生日公演' },
      { no: 166, date: '2025.11.08', show: '【代役】TEAM E《怦然心动》&朱玥彤生日公演' },
      { no: 167, date: '2025.11.09', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 168, date: '2025.11.15', show: '【代役】TEAM E《怦然心动》剧场公演 暨王思奕2025第二季度MVP演出' },
      { no: 169, date: '2025.11.16', show: 'TEAM B《B·RISE梦之门》&王佳琪生日公演' },
      { no: 170, date: '2025.11.22', show: '陈蓁蓁《The Twenty-Five 25》2024年度MVP定制公演' },
      { no: 171, date: '2025.11.23', show: '【代役】TEAM E《怦然心动》&郭依晨生日公演' },
      { no: 172, date: '2025.11.29', show: '第十一届金曲大赏TOP8~16曜阳组答谢巡演上海站' },
      { no: 173, date: '2025.11.30', show: '【代役】TEAM E《怦然心动》剧场公演' },
      { no: 174, date: '2025.12.06', show: 'BEJ48联合公演·运动会特辑' },
      { no: 175, date: '2025.12.13', show: 'TEAM B《B·RISE梦之门》&包楹生日公演' },
      { no: 176, date: '2025.12.20', show: 'TEAM B《B·RISE梦之门》剧场公演 暨黄宣绮2025第三季度剧场MVP演出' },
      { no: 177, date: '2025.12.28', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 178, date: '2025.12.31', show: '2025-2026跨年联合特别公演' },
    ],
  },
  {
    year: '2026',
    items: [
      { no: 179, date: '2026.01.02', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 180, date: '2026.01.11', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 181, date: '2026.01.17', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 182, date: '2026.01.25', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 183, date: '2026.02.01', show: 'TEAM B《B·RISE梦之门》&金宛盈生日公演' },
      { no: 184, date: '2026.02.07', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 185, date: '2026.03.01', show: '《天大的Horse（好事）在等你》BEJ48新春联合公演' },
      { no: 186, date: '2026.03.07', show: 'TEAM B《B·RISE梦之门》剧场公演 暨郑照暄2025第一季度剧场MVP演出' },
      { no: 187, date: '2026.03.14', show: '《BACK IN LOVE》白色情人节联合公演' },
      { no: 188, date: '2026.03.28', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 189, date: '2026.03.28', show: '【代役】TEAM E《遗忘的国度》&马明萱生日公演' },
      { no: 190, date: '2026.04.04', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨孙嘉馥2025第一季度剧场MVP演出' },
      { no: 191, date: '2026.04.05', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 192, date: '2026.04.11', show: 'TEAM B《B·RISE梦之门》&单子涵生日公演' },
      { no: 193, date: '2026.04.11', show: '【代役】TEAM E《遗忘的国度》&刁昕妤生日公演' },
      { no: 194, date: '2026.04.18', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 195, date: '2026.04.25', show: 'TEAM B《B·RISE梦之门》&聂渝景生日公演' },
      { no: 196, date: '2026.04.25', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨郭晓盈2025第三季度剧场MVP演出' },
      { no: 197, date: '2026.05.01', show: 'BEJ48《绽放的我》十周年联合公演' },
      { no: 198, date: '2026.05.02', show: 'BEJ48《绽放的我》十周年联合公演' },
      { no: 199, date: '2026.05.03', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 200, date: '2026.05.10', show: '【代役】TEAM E《遗忘的国度》剧场公演' },
      { no: 201, date: '2026.05.10', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 202, date: '2026.05.16', show: 'TEAM B《B·RISE梦之门》&吴睿莎生日公演' },
      { no: 203, date: '2026.05.23', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 204, date: '2026.05.30', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 205, date: '2026.06.06', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 206, date: '2026.06.13', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 207, date: '2026.06.19', show: '《明天也是不会改变的一天》黄宣绮主题生日公演' },
      { no: 208, date: '2026.06.20', show: '《嗨~》周湘主题生日公演' },
      { no: 209, date: '2026.06.27', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨2025 SNH48 GROUP年度青春盛典成员个人作品展演&年度青春盛典个人作品展演' },
      { no: 210, date: '2026.06.27', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 211, date: '2026.07.04', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 212, date: '2026.07.04', show: '【代役】TEAM E《遗忘的国度》剧场公演 暨郭晓盈2025第四季度剧场MVP演出&年度青春盛典个人作品展演' },
      { no: 213, date: '2026.07.18', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 214, date: '2026.07.19', show: '【代役】TEAM E《遗忘的国度》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 215, date: '2026.07.25', show: 'TEAM B《B·RISE梦之门》 暨2026 SNH48 GROUP年度青春盛典成员个人作品展演' },
      { no: 216, date: '2026.08.22', show: '【代役】TEAM E《遗忘的国度》剧场公演' },
      { no: 217, date: '2026.10.02', show: 'TEAM B《拾光信笺》十周年特别公演 第一场' },
      { no: 218, date: '2026.10.05', show: 'TEAM B《拾光信笺》十周年特别公演 第二场' },
      { no: 219, date: '2026.10.17', show: 'TEAM B《B·RISE梦之门》剧场公演' },
      { no: 220, date: '2026.10.25', show: 'TEAM B《B·RISE梦之门》千秋乐剧场公演' },
      { no: 221, date: '2026.10.31', show: 'BEJ48联合公演·运动会特辑' },
      { no: 222, date: '2026.11.07', show: '《破风手计划》BEJ48 联合川渝巡演·重庆场' },
      { no: 223, date: '2026.11.08', show: '《破风手计划》成都巡演' },
      { no: 224, date: '2026.11.14', show: 'TEAM B《不眠之夜》剧场首演 第一场' },
      { no: 225, date: '2026.11.15', show: 'TEAM B《不眠之夜》剧场首演 第二场' },
      { no: 226, date: '2026.11.21', show: 'TEAM B《不眠之夜》剧场公演' },
      { no: 227, date: '2026.11.29', show: 'TEAM B《不眠之夜》剧场公演' },
      { no: 228, date: '2026.12.05', show: 'TEAM B《不眠之夜》剧场公演' },
      { no: 229, date: '2026.12.13', show: 'TEAM B《不眠之夜》巡演 广州站' },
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

const STAT_ORDER: { key: ShowCategory; label: string; withSpan: boolean }[] = [
  { key: '我的舞台', label: '《我的舞台》', withSpan: true },
  { key: 'B A FIGHTER', label: '《B A FIGHTER》', withSpan: true },
  { key: 'B A FIGHTER 2.0', label: '《B A FIGHTER 2.0》', withSpan: true },
  { key: 'B·RISE梦之门', label: '《B·RISE梦之门》', withSpan: true },
  { key: '不眠之夜', label: '《不眠之夜》', withSpan: true },
  { key: '代役', label: '代役', withSpan: false },
  { key: '助演', label: '助演', withSpan: false },
  { key: '其他特殊场次', label: '其他特殊场次', withSpan: false },
];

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

/** 分类统计（由明细自动统计，仅主系列展示起止日期） */
export const SHOW_STATS: IShowStat[] = STAT_ORDER.map(({ key, label, withSpan }) => {
  const items = ALL_PERFORMANCES.filter((item) => classifyShow(item.show) === key);
  return { label, count: items.length, ...(withSpan ? { span: dateSpan(items) } : {}) };
});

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
