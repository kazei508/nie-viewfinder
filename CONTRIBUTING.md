# 协作开发上手指南（贡献者必读）

English version: [CONTRIBUTING.en.md](./CONTRIBUTING.en.md)

> 「捏捏的取景框」——BEJ48 TEAM B 聂渝景（捏捏）非官方粉丝应援站，纯前端静态站。
> 线上地址：https://nyjfans.top 　仓库：https://github.com/kazei508/nie-viewfinder

本指南面向一起维护本站的小伙伴，说明从拿代码到提交改动的完整流程；部署配置另见 [`DEPLOY.md`](./DEPLOY.md)。

---

## 一、先了解协作权限

- 仓库当前是 **Public**：任何人可以浏览、克隆（clone）、Fork 代码，但**默认没有写（push）权限**。
- 要直接向仓库推分支、提 Pull Request，需要由仓库主理人在 **Settings → Collaborators** 里用你的 GitHub 用户名/邮箱发出邀请，你在 GitHub 接受邀请后才开通写权限。
- 未被邀请也可以：Fork 仓库到自己账号 → 在自己的 Fork 里改 → 向原仓库提 Pull Request，由主理人审核合并。

## 二、环境准备

本地需要装好以下工具（一次性）：

| 工具 | 版本要求 | 说明 |
| --- | --- | --- |
| Git | 任意较新版本 | 版本控制 |
| Node.js | **20 或 22** | 运行构建与开发服务器 |
| npm | 随 Node 自带 | 包管理 |
| Git Bash | Windows 用户建议安装 | 用于执行仓库里的 `.sh` 脚本 |

安装后在终端核对：

```bash
node -v
npm -v
git --version
```

> 网络提示：如果本机直连 GitHub 超时，可给 Git 配置本机代理（`git config --global http.proxy http://127.0.0.1:<端口>`）；能直连则跳过，端口以你自己的代理软件为准。

## 三、拉取代码并安装依赖

已被邀请为协作者（有写权限）：

```bash
git clone https://github.com/kazei508/nie-viewfinder.git
cd nie-viewfinder
npm ci
```

走 Fork 流程：先在 GitHub 网页上点 **Fork**，再克隆你自己的 Fork：

```bash
git clone https://github.com/<你的用户名>/nie-viewfinder.git
cd nie-viewfinder
npm ci
# 关联上游仓库，便于后续同步主仓库最新代码
git remote add upstream https://github.com/kazei508/nie-viewfinder.git
```

`npm ci` 会按 `package-lock.json` 装齐全部依赖（含 devDependencies，不要用 `--production`）。

## 四、本地开发

启动开发服务器（Vite，默认端口 **8001**）：

```bash
npm run dev
```

浏览器打开 http://localhost:8001 即可预览，改动会热更新。

> Windows 下若 `npm run dev` 启动异常，可直接运行：`npx vite --port 8001 --host`。

提交前先跑检查，确保没有类型错误和 lint 报错：

```bash
npm run typecheck   # TypeScript 类型检查
npm run lint        # 类型检查 + ESLint
```

## 五、本地构建验证

提交改动前，建议本地跑一次与线上一致的静态构建，确认能正常产出：

```bash
bash tools/build-static.sh
```

产物输出到 `dist/`（该目录已被 git 忽略，不会提交）。构建成功、无报错即可。

> 注意：线上产物请用 `bash tools/build-static.sh` 验证；`npm run build` 不是线上构建命令，详见 `DEPLOY.md`。

## 六、分支与提交规范（重要）

**`main` 分支是线上部署线**：推送到 main 会触发 Cloudflare Pages 自动构建并立刻更新到 https://nyjfans.top。请遵守：

1. 不要直接在 `main` 上改代码。每次开工先从最新 main 开一个分支：

   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/xxx        # 或 fix/xxx、chore/xxx
   ```

2. 在自己的分支上开发、提交。提交信息用中文，前缀沿用现有习惯：
   - `feat:` 新功能 / 新内容
   - `fix:` 修复问题
   - `refactor:` 重构（不改行为）
   - `chore:` 杂项、文案、配置调整

   例：`feat: 个人语录板块补充两条收录`

3. 推送分支后到 GitHub 提 **Pull Request** 到 `main`，写明改动内容；由主理人审核、合并。合并后分支即可删除。
4. 自己的分支同步上游最新代码：

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

## 七、审核、合并与更新日志

本站**不再攒批次发版**：任何一个 PR 合进 `main` 就会立刻构建上线。所以合并节奏看主理人有没有空，而不是等某个「发版日」。

### 7.1 交出 PR 之后会发生什么

1. **自动检查**：GitHub Actions 会跑类型检查、ESLint、静态构建（Verify 工作流）。
2. **自动预览**：Cloudflare 会为你的分支生成一个独立预览地址（形如 `https://<分支名>.nyjfans.pages.dev`），可以在 PR 页面的 Cloudflare 评论里点开看真实效果，不影响线上站点。
3. **主理人审核**：看改动内容、看预览效果；有空时会直接合并。
4. **合并即上线**：合并进 `main` 后 Cloudflare 自动部署到 https://nyjfans.top，一般 1–2 分钟生效。

### 7.2 要等多久？怎么催

- 没有固定时长，主理人**有空就会处理**。改动放着不影响站点，正常等即可。
- **如果 PR 放了很久，既没合并、也没收到任何驳回意见，直接在群里联系主理人**，把 PR 链接发出来即可。
- 催的时候别只发「在吗」——直接给 **PR 链接 + 一句话说明**（改了什么、希望什么时候上线），这样最快。
- 如果被驳回或要求修改：在**同一个分支**继续改、继续 push，PR 会自动更新，不用重开一个。

### 7.3 更新日志由主理人写

- 站内更新日志在 `src/pages/HomePage/sections/AuthorSection.tsx` 顶部的 `CHANGELOG` 数组，**最新一条排在最前**。
- **由主理人在合并时统一补写，贡献者不用改这个文件**（多条 PR 同时动同一处容易冲突，统一由一人维护最省事）。
- 主理人写日志时按「新增 / 修改 / 修复」归类，涉及共创可署名，例如：

  ```ts
  { date: '2026.12.20', text: '新增：公演统计卡增加 50 场倍数里程碑；修复：年份场次条数口径。感谢 @xxx 参与。' },
  ```

### 7.4 版本号（按情况定，不按固定周期）

- 不再「每隔一段时间发一版」。主理人写更新日志时判断这次改动值不值得单独标一个版本：**值得就顺手带上版本号，零散小修就不标**。
- 需要标时仍用语义化版本 `vMAJOR.MINOR.PATCH`：
  - `MAJOR`：大改版或不兼容的结构调整；
  - `MINOR`：新增功能 / 新内容板块；
  - `PATCH`：小修复、文案与样式微调。
- 标签打在合并后的 `main` 提交上：

  ```bash
  git tag v1.1.0
  git push origin v1.1.0
  ```

- 版本号只在主理人这边统一维护，贡献者不用管。

### 7.5 合并之后

- 分支已经合并就可以删掉：GitHub 合并成功后会出现 **Delete branch** 按钮，点一下即可；本地分支用 `git branch -d 分支名` 清理。
- 本地同步最新代码：

  ```bash
  git checkout main
  git pull origin main
  ```

### 7.6 提交 PR 前自查（贡献者）

- [ ] `npm run typecheck`、`npm run lint`、`bash tools/build-static.sh` 全部通过
- [ ] 没有遗留调试代码，没有密钥 / Token 入库
- [ ] 占位内容（「待补充」字段等）没有被误删或写死
- [ ] PR 描述写清「改了什么、为什么改、看了哪个板块」

> 更新日志和版本标签由主理人负责，**你不需要在 PR 里改 `AuthorSection.tsx` 的 `CHANGELOG`**。

## 八、各板块的数据在哪补（不会写代码也能改）

这一节写给**只补内容、不写逻辑**的伙伴：全站文字与数据都集中在 `src/data/` 下的几个 `.ts` 文件里，只要**照着现有条目的格式复制一行、把引号里的文字换掉**就行，不需要懂 TypeScript。

### 8.1 开改之前的三条铁律

1. **只改引号里的文字**，不要动结构符号：`{ }`、`[ ]`、`,`、`:`。
2. **条目之间必须有英文逗号**隔开；最后一条后面可带可不带，但中间不能漏。
3. **文字里不要出现英文单引号 `'`**（会把字符串截断）。需要引号时用中文引号「」或书名号《》；英文撇号也改成中文标点。

补充两条：文件用 **UTF-8** 保存（别用记事本另存成 GBK）；改完不确定就本地 `npm run dev` 看一眼，或者直接提 PR 看 Cloudflare 预览。

### 8.2 总表：哪个板块改哪个文件

| 板块 | 数据文件 | 补什么 | 要不要动组件 |
| --- | --- | --- | --- |
| 个人档案 | `src/data/profile.ts` | 身高、粉丝名、才艺、爱好、照片路径等 | 不用 |
| 社交媒体 | `src/data/socials.ts` | 增删平台卡片、账号链接 | 不用 |
| 特殊纪念日 | `src/data/anniversaries.ts` | 出道日、入队日的日期与文案 | 不用 |
| 成长轨迹 | `src/data/timeline.ts` | 新增时间线节点 | 不用 |
| 个人语录 | `src/data/quotes.ts` | 语录正文与出处 | 不用 |
| 公演场次记录 | `src/data/performances.ts` | 每场公演的日期与名称 | 不用 |
| 站点名 / slogan | `src/data/config.ts` | 站名、英文名、标语 | 不用 |
| 导航菜单 | `src/data/nav.ts` | 顶部菜单项 | 一般不用（增删板块时才涉及） |

### 8.3 逐个板块的补法

#### 8.3.1 个人档案 `src/data/profile.ts`

整个文件是**一个对象**（`export const PROFILE = { ... }`），改字段值即可，不需要增删结构。

```ts
nicknames: ['捏捏', '麻薯', '小聂'],        // 数组：多个昵称用英文逗号隔开，各自套单引号
height: '166cm',
supportColor: '银白色',
supportColorHex: '#E8ECEF',
fanName: '肉肉',
catchPhrase: '待补充',                     // 补上真实 catch phrase 时直接替换这段文字
skills: ['干饭', '跳舞', '钢琴'],           // 数组，增删都要保留单引号与逗号
hobbies: ['花钱', '开车', '看吃播'],
```

- 未公开的字段统一填 `'待补充'`，前端会用弱化样式显示，**不要把字段删掉**。
- `photoUrl` 指向 `public/images/` 里的图片；换公式照时先把图片放进该目录，再改这里的路径（如 `'/images/formula.jpg'`）。

#### 8.3.2 社交媒体 `src/data/socials.ts`

数组，一个平台一张卡。**新增就是把整块 `{ ... }` 复制一份**，改字段：

```ts
{
  key: 'weibo-3',                 // 唯一标识，不能和别的重复
  platform: '微博',
  initial: 'WB',                  // 卡片上的拉丁字标
  accountName: '账号名称',
  description: '一句话说明这个账号是做什么的。',
  url: 'https://weibo.com/u/xxxxxxxxxx',
  status: 'active',               // active = 正常；pending = 待补充
  tag: '官方',                    // 可选，不写就不显示标签
},
```

- `key` 必须唯一；`url` 不带就点不进主页。

#### 8.3.3 特殊纪念日 `src/data/anniversaries.ts`

只有两张卡（出道 / 入队），改日期和文案：

```ts
{
  id: 'debut',                    // 'debut' 或 'team'，不要改
  label: 'DEBUT',
  title: '出道 / 入团日',
  date: '2023-03-11',             // 横杠格式，用于计算天数
  dateLabel: '2023.03.11',        // 点分格式，用于页面展示
  cornerLabel: '出道',
  footerText: '2023.03.11 以BEJ48十二期生身份出道',
  verb: '已陪伴',
},
```

- **`date` 用横杠 `YYYY-MM-DD`，`dateLabel` 用点分 `YYYY.MM.DD`**，两者不要混。
- 文件末尾的生日常量（`BIRTH_YEAR` / `BIRTH_MONTH` / `BIRTH_DAY`）与生日倒计时相关，改前先跟主理人确认。

#### 8.3.4 成长轨迹 `src/data/timeline.ts`

数组，按时间顺序排列。新增节点就复制一块、改内容，**插到对应年份的位置上**：

```ts
{
  id: 't20270101',                // 建议 t + 日期，保证不重复
  date: '2027-01-01',             // 横杠格式；没有确切日期时留空字符串 ''
  dateLabel: '2027.01.01',        // 点分格式，页面显示用
  title: '节点标题',
  desc: '',                       // 说明，可以留空
  badge: '新公演首演',             // 可选角标
},
```

- 占位节点（`pending: true`）固定在数组最后，别插到中间。
- `date` 留空时该节点会显示成待补充样式。

#### 8.3.5 个人语录 `src/data/quotes.ts`

数组，补真实语录时把 `pending: true` **整行删掉**，否则仍按「待补充」的弱化样式显示：

```ts
{
  id: '4',                                  // 递增且唯一
  content: '语录正文，原话照录，不要自行改写。',
  source: '2026.06.19 《明天也是不会改变的一天》生日公演',
},
```

- 出处尽量写全：日期 + 场次 / 场合，方便后续核对。

#### 8.3.6 公演场次记录 `src/data/performances.ts`（最常改）

结构是**按年份分块**，每年一个 `items` 数组，每场一行：

```ts
{
  year: '2026',
  items: [
    { no: 179, date: '2026.01.02', show: 'TEAM B《B·RISE梦之门》剧场公演' },
    { no: 180, date: '2026.01.11', show: 'TEAM B《B·RISE梦之门》剧场公演' },
  ],
},
```

**照着下面几条改，基本不会错：**

1. `date` 用点分 `YYYY.MM.DD`；`no` 是全局连续序号，**接着上一场往后加**。
2. **必须按日期顺序插入**，不要图省事只在数组末尾追加——站内统计和里程碑是按数组顺序累计的，乱序会让统计出错。
3. 跨年时**新开一个年份块**：`{ year: '2027', items: [ ... ] }`，`no` 继续往下接。
4. `show` 的写法直接决定它被归到哪一类，前缀和书名号有讲究：
   - 助演场次：以 **`【助演】`** 开头，例：`【助演】TEAM E《遗忘的国度》剧场公演`；
   - 代役场次：以 **`【代役】`** 开头；
   - 主系列靠书名号识别：`《我的舞台》`、`《B A FIGHTER》`、`《B A FIGHTER》2.0`、`《B·RISE梦之门》`、`《不眠之夜》`；
   - 都不匹配的自动归为「其他特殊场次」。
5. 名称照抄官方写法即可，不要自己加「第X场」「合集」这类补充说明，否则可能归类错。

**以下数字全部自动计算，一个都不要手改**：总场数、每年场次条数、各分类统计（含起止日期）、50 场倍数成就里程碑。加了助演场次也不会进总场数（站内已自动排除助演）。

#### 8.3.7 站点名与标语 `src/data/config.ts`

```ts
export const SITE_NAME = '捏捏的取景框';
export const SITE_TAGLINE = 'BEJ48 TEAM B · 聂渝景 非官方粉丝应援站';
export const SLOGAN_MAIN = '爱的本质是「被看见」，愿你能被更多人看见';
```

改的是引号内的文字，变量名（`SITE_NAME` 这些）不要动，否则页面会取不到值。

#### 8.3.8 导航菜单 `src/data/nav.ts`

```ts
{ label: '公演场次记录', hash: '#performances', icon: 'stage' },
```

- `hash` 必须和板块的 `id` 一致；
- `icon` 只能填文件顶部 `NavIconKey` 里已有的图形名（如 `stage`、`quote`）；
- **新增或删除板块属于结构改动**，除了这个文件还要改组件，建议先跟主理人说一声。

### 8.4 改完怎么自查

| 现象 | 大概率原因 |
| --- | --- |
| 页面整块空白 / 构建失败，提示 `Unexpected token` | 某条记录漏了英文逗号，或多了一个 |
| 一大段文字变色、后面全乱 | 中文文字里混进了英文单引号 `'`，把字符串截断了 |
| typecheck 报「属性不存在」 | 字段名拼错（如 `dateLable`），或删掉了不该删的字段 |
| 公演统计数字对不上 | 新场次没按日期插入，或 `show` 前缀 / 书名号写错 |
| 新加的汉字显示成系统字体 | 新增汉字较多，需要按 `DEPLOY.md` 第四节重跑字体子集脚本，交给主理人处理 |

自查顺序：`npm run typecheck` → `npm run lint` → `bash tools/build-static.sh`，三条都过再提 PR。

## 九、项目结构速览

```
nie-viewfinder/
├── public/                 # 静态资源，原样并入产物 dist/
│   ├── audio/             # 彩蛋 BGM 等音频
│   ├── fonts/             # 自托管字体（勿手动改）
│   └── images/            # 公式照等图片
├── src/
│   ├── components/        # 基础组件、布局、shadcn/ui 组件
│   ├── data/              # 站点数据（TypeScript，改内容优先改这里）
│   ├── hooks/             # 自定义 Hooks
│   ├── lib/               # 工具函数、样式常量
│   └── pages/
│       └── HomePage/
│           └── sections/   # 首页各板块组件
├── scripts/               # dev / 构建脚本（一般不用改）
├── tools/                 # 静态构建、字体处理脚本
├── DEPLOY.md              # Cloudflare Pages 部署配置说明
└── CONTRIBUTING.md        # 本指南
```

板块组件都在 `src/pages/HomePage/sections/`；新增首页板块时，按现有板块的写法新建组件并在首页入口引入。各板块的数据文件对应关系见 **8.2 总表**。

## 十、注意事项

- **不要提交任何密钥、Token、密码**。Cloudflare、GitHub 授权都在平台后台和本机 Git 配置里，不在仓库中；`node_modules/`、`dist/`、`logs/` 已被忽略，不要强行提交。
- **版权口径**：本站为非官方粉丝应援站，站内姓名、公式照、影像、文字版权归原作者及北京丝芭文化传媒所有；新增内容仅作非商业展示，不代表官方。
- **字体**：页面新增了大量汉字文案后，需按 `DEPLOY.md` 第四节重跑字体子集脚本，否则新字会回退到系统字体；常规文案调整一般不涉及。
- **不要改** `src/components/ui/*`（shadcn/ui 内置组件，版本锁定）和构建入口相关配置；有疑问先和主理人确认。
- **视觉风格**：全站沿用冷银取景器语言——直角或极小圆角、1px 细线、大留白、低饱和冷银；不要引入粉紫渐变、爱心、圆润大卡片等甜美风格元素。「待补充」字段用虚线框 + 弱化文字呈现，不要把占位文案写死在页面里。
- 站点当前的固定口径（人名、昵称、生日、应援色、粉丝名等）以 `src/data/` 现有内容为准，修改前核对，不要凭记忆改动。
- **更新日志和版本号**统一由主理人在合并时维护，贡献者不需要改 `CHANGELOG`、也不用打 tag。
