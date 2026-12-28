import type { NewsItem, Source, SourceID } from "@shared/types"

export const SITE_ORIGIN = "https://news.tongxiaogujin.top"

/** Owner's external accounts, listed in every footer (real profile URLs). */
export const EXTERNAL_LINKS = [
  { label: "X（@yunyun243263）", href: "https://x.com/yunyun243263" },
  { label: "GitHub（yuanbao558）", href: "https://github.com/yuanbao558" },
  { label: "YouTube（@tyre-n6x）", href: "https://www.youtube.com/@tyre-n6x" },
] as const

export function externalLinksHtml(): string {
  const links = EXTERNAL_LINKS
    .map(link => `<a href="${link.href}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>`)
    .join("\n        ")
  return `<p><a href="/about">关于 NewsNow</a></p>\n      <p>站长外围账号：</p>\n      <div class="links">\n        ${links}\n      </div>`
}

const COLUMN_LABELS: Record<string, string> = {
  china: "国内",
  world: "国际",
  tech: "科技",
  finance: "财经",
  sports: "体育",
}

/** Main columns linked from every /hot page footer (filtered against live sources). */
export const MAIN_SOURCE_IDS = [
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
  section.about { margin-top: 32px; font-size: 15px; }
  section.about h2 { font-size: 20px; margin: 0 0 8px; }
  section.about ul { margin: 0; padding-left: 20px; opacity: .9; }
  .snapshot { max-width: 1100px; margin: 0 auto; padding: 24px 16px 48px; font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; color: #f3e9ea; line-height: 1.6; }
  .snapshot a { color: #f3e9ea; text-decoration: none; }
  .snapshot a:hover { text-decoration: underline; }
  .snapshot h1 { font-size: 28px; margin: 0 0 8px; }
  .snapshot .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; margin-top: 20px; }
  .snapshot section { background: rgba(255,255,255,.05); border-radius: 16px; padding: 16px; }
  .snapshot h2 { font-size: 18px; margin: 0 0 10px; }
  .snapshot ol { margin: 0; padding-left: 22px; }
  .snapshot li { margin-bottom: 6px; }
  .snapshot footer { margin-top: 32px; font-size: 14px; opacity: .85; }
  .snapshot footer .links { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 8px 0 16px; }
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

  // Entity info (step 7): what this column is, where data comes from, how
  // often it refreshes. All values come from shared/sources.json metadata.
  const columnLabel = source.column ? COLUMN_LABELS[source.column] : undefined
  const typeLabel = source.type === "realtime"
    ? "实时资讯流（按发布时间滚动更新）"
    : source.type === "hottest"
      ? "热度榜单（按平台热度排名）"
      : "榜单（按平台排序）"
  const intervalMinutes = Math.round(source.interval / 60000)
  const aboutHtml = `
    <section class="about">
      <h2>关于${escapeHtml(label)}</h2>
      <ul>
        <li>栏目：${escapeHtml(label)}${columnLabel ? `，属于 NewsNow「${columnLabel}」分类` : ""}，${typeLabel}。</li>
        <li>来源：标题与热度来自${escapeHtml(source.name)}公开榜单${source.home ? `（<a href="${escapeHtml(source.home)}" target="_blank" rel="noopener">${escapeHtml(source.name)}官网</a>）` : ""}，点击标题跳转原文，版权归原平台所有。</li>
        <li>更新频率：约每 ${intervalMinutes} 分钟刷新一次，本页数据更新于 ${updatedText}（北京时间）。</li>
        <li>聚合方式：NewsNow 全网热榜聚合站免费、无需登录查看，<a href="/">回首页看全部栏目</a>。</li>
      </ul>
    </section>`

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
    ${aboutHtml}
    <footer>
      <p><a href="/">在 NewsNow 打开完整榜单</a></p>
      <p>其他热门栏目：</p>
      ${mainLinks(id)}
      ${externalLinksHtml()}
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
      ${externalLinksHtml()}
    </footer>
  </main>
</body>
</html>`
}

export interface HomeSection {
  id: SourceID
  items: NewsItem[]
  updatedTime: number
}

/**
 * Server-rendered homepage snapshot injected into #app before the SPA bundle
 * loads (step 4). Crawlers and no-JS clients read real hot-list titles;
 * React replaces this markup on mount, so interactive behaviour is unchanged.
 */
export function renderHomeSnapshot(sections: HomeSection[]): string {
  const latest = sections.reduce((max, s) => Math.max(max, s.updatedTime), 0)
  const updatedText = latest ? formatTime(latest) : ""
  const sectionsHtml = sections
    .filter(section => section.items.length)
    .map((section) => {
      const label = sourceLabel(sources[section.id])
      const items = section.items.slice(0, 10).map(item =>
        `          <li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a></li>`,
      ).join("\n")
      return `      <section>
        <h2><a href="/hot/${section.id}">${escapeHtml(label)}</a></h2>
        <ol>
${items}
        </ol>
        <p><a href="/hot/${section.id}">查看${escapeHtml(label)}完整榜单</a></p>
      </section>`
    }).join("\n")

  return `<div class="snapshot">
    <style>${STYLE}</style>
    <h1>NewsNow 全网热榜聚合</h1>
    <p>NewsNow 是全网热点聚合站，实时汇总淘宝·天猫、百度热搜、微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。${updatedText ? `本页数据更新于 ${updatedText}（北京时间）。` : ""}</p>
    <nav aria-label="热门栏目">
      ${mainLinks()}
    </nav>
    <div class="grid">
${sectionsHtml}
    </div>
    <footer>
      ${externalLinksHtml()}
    </footer>
  </div>`
}
