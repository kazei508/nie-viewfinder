#!/bin/bash
# 静态站构建（迁出妙搭 / Cloudflare Pages 用）
#
# 与平台构建的区别：
#   - 不注入 /app/<appId> 前缀（CLIENT_BASE_PATH=/），资源引用为根绝对路径 /assets/...
#   - public/ 原样并入 dist 根目录（图片 / fonts / favicon；社交平台图标已内联，无独立文件）
#   - 清理平台注入的 performance 脚本与 {{appAvatar}} 占位符
#
# 用法：bash tools/build-static.sh
# 也可以在 Cloudflare Pages 里把 Build command 直接填：
#   npx vite build --outDir dist --emptyOutDir && cp -R public/. dist/ && node tools/strip-platform-html.mjs dist
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export CLIENT_BASE_PATH=/
export ASSETS_CDN_PATH=/
export STATIC_ASSETS_BASE_URL=
export NODE_ENV=production
# 关键：不要设置 MIAODA_APP_ID，否则平台 preset 会把 base path 改成 /app/<appId>
unset MIAODA_APP_ID

rm -rf dist
npx vite build --outDir dist --emptyOutDir
cp -R public/. dist/
node tools/strip-platform-html.mjs dist
# 不对外发布 sourcemap（减小体积，也不暴露源码）
find dist -name '*.map' -delete
# 平台路由清单，静态托管不需要
rm -f dist/routes.json

echo "静态产物就绪: dist/"
du -sh dist
