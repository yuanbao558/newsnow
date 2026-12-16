import type { NewsItem, Source, SourceID } from "@shared/types"

export const SITE_ORIGIN = "https://news.tongxiaogujin.top"

/** Main columns linked from every /hot page footer (filtered against live sources). */
const MAIN_SOURCE_IDS = [
  "taobao",
  "weibo",
  "zhihu",
  "baidu",
  "douyin",
  "bilibili-hot-search",
  "toutiao",
  "tieba",
  "cls-telegraph",
  "github-trending-today",
] as SourceID[]

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;")
}

function sourceLabel(source: Source): string {
  if (source.title) return `${source.name}${source.title}`
  return /热[搜榜议]$/.test(source.name) ? source.name : `${source.name}热榜`
}

function formatTime(ts: number): string {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(ts))
}

const STYLE = `
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: #1c1416; color: #f3e9ea; line-height: 1.6; }
  main { max-width: 760px; margin: 0 auto; padding: 24px 16px 48px; }
  a { color: #f3e9ea; text-decoration: none; }
  a:hover { text-decoration: underline; }
  nav.breadcrumb { font-size: 14px; opacity: .75; margin-bottom: 16px; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .meta { font-size: 14px; opacity: .75; margin-bottom: 24px; }
  ol.items { margin: 0; padding: 0; list-style: none; counter-reset: rank; }
  ol.items li { display: flex; gap: 12px; align-items: baseline; padding: 10px 12px; border-radius: 12px; background: rgba(255,255,255,.05); margin-bottom: 8px; }
  ol.items li::before { counter-increment: rank; content: counter(rank); font-weight: 700; opacity: .55; min-width: 1.6em; text-align: right; }
  .info { margin-left: auto; font-size: 13px; opacity: .65; white-space: nowrap; }
  footer { margin-top: 40px; font-size: 14px; opacity: .85; }
  footer .links { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 8px 0 16px; }
  .empty { padding: 24px 12px; border-radius: 12px; background: rgba(255,255,255,.05); }
`

function mainLinks(currentId?: SourceID): string {
  const links = MAIN_SOURCE_IDS
    .filter(id => id !== currentId && sources[id] && !sources[id].redirect)
    .map(id => `<a href="/hot/${id}">${escapeHtml(sourceLabel(sources[id]))}</a>`)
    .join("\n        ")
  return `<div class="links">\n        ${links}\n      </div>`
}

export interface HotPageData {
  id: SourceID
  items: NewsItem[]
  updatedTime: number
}

/** Server-rendered, crawler-readable column page. No SPA bundle, inline CSS only. */
export function renderHotPage({ id, items, updatedTime }: HotPageData): string {
  const source = sources[id]
  const label = sourceLabel(source)
  const pageTitle = `${label} - NewsNow 全网热榜`
  const canonical = `${SITE_ORIGIN}/hot/${id}`
  const updatedText = formatTime(updatedTime)
  const topTitles = items.slice(0, 3).map(item => item.title).join("；")
  const description = items.length
    ? `实时更新的${label}，当前前 ${items.length} 条：${topTitles}… 数据更新于 ${updatedText}，点击标题查看原文。`.slice(0, 160)
    : `实时更新的${label}，数据更新中。NewsNow 全网热榜聚合，免费、无需登录即可查看。`

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": label,
    "itemListOrder": "https://schema.org/ItemListOrderDescending",
    "numberOfItems": Math.min(items.length, 10),
    "itemListElement": items.slice(0, 10).map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.title,
      "url": item.url,
    })),
  }
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "NewsNow 全网热榜", "item": `${SITE_ORIGIN}/` },
      { "@type": "ListItem", "position": 2, "name": label, "item": canonical },
    ],
  }
  // Escape </script> breakouts inside JSON-LD string values.
  const jsonLd = (obj: unknown) => JSON.stringify(obj).replaceAll("<", "\\u003c")

  const listHtml = items.length
    ? `<ol class="items">\n${items.map((item) => {
        const info = typeof item.extra?.info === "string" && item.extra.info
          ? `<span class="info">${escapeHtml(item.extra.info)}</span>`
          : ""
        return `      <li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>${info}</li>`
      }).join("\n")}\n    </ol>`
    : `<p class="empty">数据更新中，请稍后刷新，或<a href="/">回首页查看其他栏目</a>。</p>`

  const homeLink = source.home
    ? ` · <a href="${escapeHtml(source.home)}" target="_blank" rel="noopener">${escapeHtml(source.name)}官网</a>`
    : ""

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE_ORIGIN}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.png">
  <script type="application/ld+json">${jsonLd(itemList)}</script>
  <script type="application/ld+json">${jsonLd(breadcrumb)}</script>
  <style>${STYLE}</style>
</head>
<body>
  <main>
    <nav class="breadcrumb"><a href="/">NewsNow 全网热榜</a> &gt; ${escapeHtml(label)}</nav>
    <h1>${escapeHtml(label)}</h1>
    <p class="meta">数据更新于 ${updatedText}（北京时间）· 标题版权归原平台所有，点击跳转原文${homeLink}</p>
    ${listHtml}
    <footer>
      <p><a href="/">在 NewsNow 打开完整榜单</a></p>
      <p>其他热门栏目：</p>
      ${mainLinks(id)}
    </footer>
  </main>
</body>
</html>`
}

export function renderHotNotFound(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>栏目不存在 - NewsNow 全网热榜</title>
  <meta name="robots" content="noindex">
  <style>${STYLE}</style>
</head>
<body>
  <main>
    <nav class="breadcrumb"><a href="/">NewsNow 全网热榜</a></nav>
    <h1>栏目不存在</h1>
    <p class="empty">这个栏目不存在或已下线，<a href="/">回首页查看全网热榜</a>。</p>
    <footer>
      <p>热门栏目：</p>
      ${mainLinks()}
    </footer>
  </main>
</body>
</html>`
}
