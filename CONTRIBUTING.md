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

## 七、分阶段发版与更新日志

本站**不按固定周期更新**，而是攒够一批改动后统一上线：日常改动都在功能分支上积累，只有到发版节点才合并进 `main`、统一部署并写日志。

### 7.1 日常攒改动

- 所有改动在各自功能分支提交，不直接合 `main`；多个改动并行时互不影响。
- 功能分支可推到远端，Cloudflare 会为非 `main` 分支生成预览部署，方便合并前先看效果。

### 7.2 发版流程

1. 主理人判断攒够一批（一组相关内容 / 功能）后发起发版。
2. 拉齐最新 `main`，本地跑 `npm run typecheck`、`npm run lint`、`bash tools/build-static.sh`，确认无报错。
3. 更新站内更新日志（见 7.4）。
4. 各功能分支提 PR，审核通过后合并进 `main`，Cloudflare 自动部署上线。
5. 给本次上线打版本标签并推送（见 7.3）。

### 7.3 版本号（语义化版本）

- 格式：`vMAJOR.MINOR.PATCH`，例如 `v1.0.0`。
  - `MAJOR`：大改版或不兼容的结构调整；
  - `MINOR`：新增功能 / 新内容板块；
  - `PATCH`：小修复、文案与样式微调。
- 标签打在发版合并到 `main` 的提交上：

  ```bash
  git tag v1.0.0
  git push origin v1.0.0
  ```

### 7.4 更新日志写法

- 站内日志维护在 `src/pages/HomePage/sections/AuthorSection.tsx` 顶部的 `CHANGELOG` 数组，**最新一条排在最前**。
- 每条记录日期 + 本次改动，按「新增 / 修改 / 修复」分类，涉及共创贡献时署名。示例：

  ```ts
  { date: '2026.12.15', text: '新增：语录板块收录两条；修改：场次卡片排版。感谢 @xxx 参与。' },
  ```

### 7.5 发版前检查清单

- [ ] `npm run typecheck`、`npm run lint`、`bash tools/build-static.sh` 全部通过
- [ ] 站内 CHANGELOG 已追加本次记录
- [ ] 无遗留调试代码、无密钥 / Token 入库
- [ ] 占位内容（待补充语录等）不带上线
- [ ] 合并 `main` 后已打版本标签并推送

## 八、项目结构速览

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

### 各板块数据对应文件

| 板块 | 数据文件 | 板块组件 |
| --- | --- | --- |
| 个人档案 | `src/data/profile.ts` | `ProfileSection.tsx` |
| 社交媒体 | `src/data/socials.ts` | `SocialSection.tsx` |
| 特殊纪念日 | `src/data/anniversaries.ts` | `AnniversarySection.tsx` |
| 成长轨迹 | `src/data/timeline.ts` | `TimelineSection.tsx` |
| 个人语录 | `src/data/quotes.ts` | `QuotesSection.tsx` |
| 公演场次记录 | `src/data/performances.ts` | `PerformancesSection.tsx` |
| 导航菜单 | `src/data/nav.ts` | `Header.tsx` |
| 站点名 / slogan | `src/data/config.ts` | 多处引用 |

板块组件都在 `src/pages/HomePage/sections/`；新增首页板块时，按现有板块的写法新建组件并在首页入口引入。

## 九、注意事项

- **不要提交任何密钥、Token、密码**。Cloudflare、GitHub 授权都在平台后台和本机 Git 配置里，不在仓库中；`node_modules/`、`dist/`、`logs/` 已被忽略，不要强行提交。
- **版权口径**：本站为非官方粉丝应援站，站内姓名、公式照、影像、文字版权归原作者及北京丝芭文化传媒所有；新增内容仅作非商业展示，不代表官方。
- **字体**：页面新增了大量汉字文案后，需按 `DEPLOY.md` 第四节重跑字体子集脚本，否则新字会回退到系统字体；常规文案调整一般不涉及。
- **不要改** `src/components/ui/*`（shadcn/ui 内置组件，版本锁定）和构建入口相关配置；有疑问先和主理人确认。
- **视觉风格**：全站沿用冷银取景器语言——直角或极小圆角、1px 细线、大留白、低饱和冷银；不要引入粉紫渐变、爱心、圆润大卡片等甜美风格元素。「待补充」字段用虚线框 + 弱化文字呈现，不要把占位文案写死在页面里。
- 站点当前的固定口径（人名、昵称、生日、应援色、粉丝名等）以 `src/data/` 现有内容为准，修改前核对，不要凭记忆改动。
