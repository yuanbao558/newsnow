/**
 * Server-rendered homepage snapshot: GET /
 *
 * The SPA shell (index.html) is fetched from static assets and a real
 * hot-list snapshot is injected into #app, so crawlers and no-JS clients
 * read actual titles instead of an empty shell. React replaces the
 * snapshot on mount (see src/main.tsx), keeping the interactive UI intact.
 * Data reuses the /hot/<id> path (D1 cache + interval/TTL + origin getter).
 */
export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)
  let hasAnyItems = false

  return await withEdgeCache(event, {
    cacheControl: "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
    shouldCache: () => hasAnyItems,
    render: async () => {
      const withTimeout = <T>(promise: Promise<T>, ms: number): Promise<T> =>
        Promise.race([
          promise,
          new Promise<T>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
        ])

      const sectionsPromise = Promise.all(
        MAIN_SOURCE_IDS
          .filter(id => sources[id] && !sources[id].redirect && !EXCLUDED_SEO_SOURCE_IDS.has(id))
          .map(async (id) => {
            try {
              const data = await withTimeout(
                getSourceData(id, { waitUntil: event.context.waitUntil }),
                5000,
              )
              return { id, items: data.items, updatedTime: Number(data.updatedTime) }
            } catch {
              // One column failing must not blank the homepage snapshot.
              return { id, items: [], updatedTime: 0 }
            }
          }),
      )

      const shellPromise = (async (): Promise<string | undefined> => {
        try {
          const assets = (event.context as any)?.cloudflare?.env?.ASSETS
          const shellUrl = new URL("/index.html", url.origin)
          const res = assets
            ? await assets.fetch(new Request(shellUrl))
            : await fetch(shellUrl)
          if (res.ok) return await res.text()
        } catch (e) {
          logger.error(e)
        }
        return undefined
      })()

      const [sections, shell] = await Promise.all([sectionsPromise, shellPromise])
      hasAnyItems = sections.some(section => section.items.length > 0)
      const snapshot = renderHomeSnapshot(sections)

      if (shell && shell.includes("<div id=\"app\"></div>")) {
        return shell.replace("<div id=\"app\"></div>", `<div id="app">${snapshot}</div>`)
      }

      // Shell unavailable: still serve a readable standalone snapshot page
      // rather than an empty shell or a 500.
      return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>NewsNow | 全网热榜聚合</title>
  <meta name="description" content="NewsNow 是全网热点聚合站，实时汇总微博实时热搜、知乎热榜、百度热搜、抖音热榜、哔哩哔哩热搜、财联社电报等 40+ 平台热榜，每几分钟更新，免费无需登录。">
  <link rel="canonical" href="${SITE_ORIGIN}/">
  <link rel="icon" href="/favicon.png">
</head>
<body style="margin:0;background:#1c1416">
${snapshot}
</body>
</html>`
    },
  })
})
