/**
 * 静态资源 URL 补全。
 *
 * 背景：`public/` 下的文件在线上与站点同源，但应用可能部署在子路径下
 * （妙搭平台为 `/app/<appId>/`，独立根部署为 `/`）。代码里写死 `/images/formula.jpg`
 * 这类根绝对路径会被解析到域名根，导致 404 资源加载失败。
 *
 * 因此所有 public/ 静态资源引用统一经本函数补全 base：
 *   - 平台构建：assetUrl('/images/formula.jpg') → '/app/app_xxx/images/formula.jpg'
 *   - 根路径构建：→ '/images/formula.jpg'
 *   - 外链（http/https/data/blob）原样返回，不重复处理
 */

/** vite 构建时注入的应用 base（平台为 /app/<appId>/，根部署为 /） */
const BASE_URL: string =
  (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';

export function assetUrl(path: string): string {
  if (!path) return path;

  /* 外链与内联资源原样返回 */
  if (
    /^(?:[a-z]+:)?\/\//i.test(path) ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const base = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const relative = path.startsWith('/') ? path.slice(1) : path;

  return `${base}${relative}`;
}
