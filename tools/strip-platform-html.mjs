#!/usr/bin/env node
/**
 * 构建产物 HTML 清理（迁出妙搭 / Cloudflare Pages 用）
 *
 * 平台构建插件会往 index.html 注入两处平台残留，源文件里并没有：
 *   1. sf3-scmcdn-cn.feishucdn.com 的 performance.iife.js 性能脚本；
 *   2. <link href="{{appAvatar}}"> 未替换的模板占位符。
 * 同时兜底保证 favicon 指向本地 /favicon.svg、字体来自本地 /fonts/。
 *
 * 用法：node tools/strip-platform-html.mjs [dist 目录，默认 dist]
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const distDir = process.argv[2] ?? 'dist';
const htmlPath = join(distDir, 'index.html');
let html = readFileSync(htmlPath, 'utf8');
const removed = [];

// 1) 平台性能监控脚本（feishucdn）
const scriptRe = /<script[^>]*lf3-static\.bytednsdoc\.com[^>]*>\s*<\/script>|<script[^>]*sf3-scmcdn-cn\.feishucdn\.com[^>]*>\s*<\/script>/g;
if (scriptRe.test(html)) {
  html = html.replace(scriptRe, '');
  removed.push('platform performance script (feishucdn)');
}

// 2) 内联的平台埋点/监控脚本（Slardar 早期监听 + SDK loader + collect.js）
//    这些块没有 src 属性，而是用 document.createElement('script') 动态拉取平台域名，必须整块删除。
const inlineScriptRe = /<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/g;
const monitorMarks = ['ibytedapm', 'KSlardarWeb', 'slardarScript', 'bytescm', 'LogAnalyticsObject'];
html = html.replace(inlineScriptRe, (block) =>
  monitorMarks.some((mark) => block.includes(mark)) ? (removed.push('inline platform monitor script'), '') : block,
);

// 3) 未替换的平台模板占位符（静态托管无平台运行时，永远是字面量）
const placeholderTagRe = /<[^>]*\{\{\s*[a-zA-Z]+\s*\}\}[^>]*>/g;
if (placeholderTagRe.test(html)) {
  html = html.replace(placeholderTagRe, '');
  removed.push('{{...}} placeholder tags (favicon etc.)');
}
if (/\{\{\s*[a-zA-Z]+\s*\}\}/.test(html)) {
  html = html.replace(/\{\{\s*[a-zA-Z]+\s*\}\}/g, '');
  removed.push('unresolved {{...}} template placeholders');
}

// 4) 兜底：title 被平台模板清空时用站点名回填
const emptyTitleRe = /<title>\s*<\/title>/;
if (emptyTitleRe.test(html)) {
  let siteName = '捏捏的取景框';
  try {
    const config = readFileSync('src/data/config.ts', 'utf8');
    const m = config.match(/SITE_NAME\s*=\s*['"]([^'"]+)['"]/);
    if (m) siteName = m[1];
  } catch {
    /* 读取失败时用默认名称 */
  }
  html = html.replace(emptyTitleRe, `<title>${siteName}</title>`);
  removed.push(`empty <title> -> ${siteName}`);
}

// 5) 兜底：favicon 与字体引用本地
if (!/rel="icon"[^>]*\/favicon\.svg/.test(html)) {
  html = html.replace(
    /<\/head>/,
    '  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n  </head>',
  );
  removed.push('inject local favicon (fallback)');
}
for (const href of ['/fonts/fonts.css', '/fonts/ysbth.css']) {
  if (!html.includes(href)) {
    html = html.replace(/<\/head>/, `  <link rel="stylesheet" href="${href}" />\n  </head>`);
    removed.push(`inject ${href}`);
  }
}

writeFileSync(htmlPath, html, 'utf8');

// 4) 报告产物中仍存在的外部 http(s) 引用
const external = [...html.matchAll(/https?:\/\/[^\s"'<>)]+/g)].map((m) => m[0]);
const uniqExternal = [...new Set(external)];

console.log(`[strip-platform-html] ${htmlPath}`);
console.log(removed.length ? `  已清理: ${removed.join(', ')}` : '  无需清理');
console.log(
  uniqExternal.length
    ? `  仍存在的 html 外链(${uniqExternal.length}):\n    ${uniqExternal.join('\n    ')}`
    : '  仍存在的 html 外链: 无',
);
