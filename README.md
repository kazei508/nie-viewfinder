# 捏捏的取景框（nie-viewfinder）

English version: [README.en.md](./README.en.md)

BEJ48 TEAM B 聂渝景（捏捏）非官方粉丝应援站，纯前端静态站。

- 线上地址：https://nyjfans.top
- 仓库：https://github.com/kazei508/nie-viewfinder

> 本站为粉丝个人应援站，仅作兴趣记录与交流，不代表聂渝景本人及北京丝芭文化传媒；站内姓名、公式照、影像、文字版权归原作者及所属公司所有。

## 技术栈

- 框架：React 19 + TypeScript + Vite 8
- 样式：Tailwind CSS 4
- 路由：react-router-dom 7（hash 路由）
- 动效 / 图标：framer-motion、lucide-react

## 快速开始

```bash
npm ci          # 安装依赖
npm run dev     # 本地开发，默认端口 8001
```

提交前的检查、本地构建与协作流程见下面的文档。

## 文档导航

| 文档 | 内容 |
| --- | --- |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 协作开发上手指南：权限、环境、分支提交规范、发版与更新日志、项目结构 |
| [CONTRIBUTING.en.md](./CONTRIBUTING.en.md) | 英文版协作指南 |
| [DEPLOY.md](./DEPLOY.md) | Cloudflare Pages 部署配置、环境变量、字体维护说明 |
| [DEPLOY.en.md](./DEPLOY.en.md) | 英文版部署说明 |

## 目录概览

```
src/
├── components/   # 基础组件、布局、UI 组件
├── data/        # 站点数据（改内容优先改这里）
├── hooks/       # 自定义 Hooks
├── lib/         # 工具函数、样式常量
└── pages/       # 页面与首页各板块组件
public/          # 静态资源（音频、字体、图片）
tools/           # 静态构建与字体处理脚本
```
