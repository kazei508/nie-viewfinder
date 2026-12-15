# 部署到 Cloudflare Pages（Git 集成）

本站已做迁出妙搭（Miaoda / Lark APaaS）的适配：无水印组件、无运行时后端接口、无鉴权依赖，
字体与图片全部自托管，构建产物可直接作为静态站根目录。

## 1. Cloudflare Pages 配置

| 配置项 | 取值 |
| --- | --- |
| Framework preset | `None`（或 `Vite`，两者都可，关键看下面命令与输出目录） |
| Build command | `bash tools/build-static.sh` |
| Build output directory | `dist` |
| Root directory | 仓库根目录（留空） |
| Node.js version | `20` 或 `22`（环境变量 `NODE_VERSION=20`） |

`bash tools/build-static.sh` 做的事：根路径 `vite build` → 把 `public/` 并入 `dist/` →
清理平台注入的监控脚本与 `{{...}}` 占位符 → 删除 sourcemap 与平台 `routes.json`。

手动等价命令（不想跑脚本时）：

```bash
CLIENT_BASE_PATH=/ ASSETS_CDN_PATH=/ npx vite build --outDir dist --emptyOutDir \
  && cp -R public/. dist/ \
  && node tools/strip-platform-html.mjs dist \
  && find dist -name '*.map' -delete && rm -f dist/routes.json
```

环境变量：

| 变量名 | 取值 | 作用 |
| --- | --- | --- |
| `CLIENT_BASE_PATH` | `/` | 资源引用使用根绝对路径 `/assets/...`（不附加 `/app/<appId>` 前缀） |
| `ASSETS_CDN_PATH` | `/` | 同上，静态资源走站点自身域名 |
| `NODE_VERSION` | `20` | 构建 Node 版本 |

> 不要设置 `MIAODA_APP_ID`。本仓库的 `npm run build` 是妙搭平台脚本（会注入 `/app/<appId>/` 前缀并输出分层目录），
> Cloudflare Pages 请使用 `bash tools/build-static.sh` 或上表中的手动等价命令。

不要在 Cloudflare 侧设置 `NODE_ENV=production`：Vite 与构建插件在 devDependencies 中，
若 `NODE_ENV=production`，`npm ci` 会跳过 devDependencies 导致构建失败。

## 2. 产物结构（dist/）

```
dist/
├── index.html          # 入口，已清理平台注入的 performance 脚本与 {{appAvatar}} 占位符
├── assets/             # 打包后的 JS / CSS（hash 名，引用为 /assets/...）
├── fonts/              # 自托管字体
│   ├── fonts.css       # Noto Sans SC / Noto Serif SC / Oswald / IBM Plex Mono / Playfair Display
│   ├── lxgw.css + lxgw/    # 霞鹜文楷（官方 cn-font-split 分片，97 个）
│   ├── ysbth.css + ysbth/  # 优设标题黑（官方分片，37 个）
│   └── *.woff2
├── images/             # 公式照等本地图片
└── favicon.svg        # 社交平台图标已内联为 SVG 组件（src/components/PlatformLogoMark.tsx），无独立文件
```

## 3. 本地复现构建

```bash
npm ci
bash tools/build-static.sh     # 产出 dist/（可直接拖拽上传或作为 Pages 输出目录）
```

## 4. 字体维护

字体全部子集化/镜像后放在 `public/fonts/`，由 `tools/build-local-fonts.py` 生成。

```bash
python3 -m pip install fonttools brotli
python3 tools/build-local-fonts.py
```

- 子集字符集来自 `src/`、`index.html`、`index.css` 的全部实际用字（约 750 个）。
  **改页面文案后请重跑脚本**，否则新增汉字会回退到系统字体。
- 霞鹜文楷、优设标题黑官方只提供分片（无完整字体文件），因此按官方分片整体镜像。

## 5. 外部请求清单

页面运行时不请求任何第三方资源：

- 字体：全部 `/fonts/**` 本地文件；
- 图片：`/images/formula.jpg`（社交平台图标以内联 SVG 渲染，不产生资源请求）；
- 脚本：仅 `/assets/**` 自打包产物；
- 外链仅为用户主动点击的社交平台与口袋 48 入口（`target="_blank"`），不作为页面资源加载。
