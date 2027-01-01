/**
 * Server-rendered, crawler-readable column page: GET /hot/<source-id>
 * Data path is shared with /api/s (D1 cache + interval/TTL + origin getter),
 * so freshness matches the homepage cards.
 */
export default defineEventHandler(async (event) => {
  const rawId = getRouterParam(event, "id")
  const id = resolveSourceId(rawId)

  setResponseHeader(event, "content-type", "text/html; charset=utf-8")

  if (!id) {
    setResponseStatus(event, 404)
    setResponseHeader(event, "cache-control", "public, max-age=60, s-maxage=300")
    return renderHotNotFound()
  }

  // Redirect aliases (e.g. /hot/v2ex) canonicalise to the real column page.
  if (rawId !== id) {
    return sendRedirect(event, `/hot/${id}`, 301)
  }

  // Edge-cache the HTML for half the source interval (capped at 15 min) so
  // crawler hits do not amplify origin fetches beyond the D1 cache rules.
  const sMaxAge = Math.min(Math.floor(sources[id].interval / 2000), 900)
  let hasItems = false

  return await withEdgeCache(event, {
    cacheControl: `public, max-age=60, s-maxage=${sMaxAge}`,
    // Never pin empty fallback pages into edge cache.
    shouldCache: () => hasItems,
    render: async () => {
      try {
        const data = await getSourceData(id, { waitUntil: event.context.waitUntil })
        hasItems = data.items.length > 0
        return renderHotPage({
          id,
          items: data.items,
          updatedTime: Number(data.updatedTime),
        })
      } catch (e) {
        // Origin fetch failed with no cache: degrade to a 200 page with noindex
        // and an "updating" note instead of a 500.
        logger.error(e)
        hasItems = false
        return renderHotPage({ id, items: [], updatedTime: Date.now() })
      }
    },
  })
})
