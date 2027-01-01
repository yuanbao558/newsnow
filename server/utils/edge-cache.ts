import type { H3Event } from "h3"

export interface EdgeCacheOptions {
  cacheControl: string
  render: () => Promise<string> | string
  shouldCache?: (html: string) => boolean
}

interface EdgeCacheStore {
  match: (request: Request) => Promise<Response | undefined>
  put: (request: Request, response: Response) => Promise<void>
}

function getDefaultCloudflareCache(): EdgeCacheStore | undefined {
  const cachesObj = (globalThis as unknown as { caches?: { default?: EdgeCacheStore } }).caches
  return cachesObj?.default
}

/**
 * Serves HTML through Cloudflare's edge Cache API (`caches.default`) when running
 * on Cloudflare Pages Functions / Workers, preventing `CF-Cache-Status: DYNAMIC`
 * origin hits on repeated crawler and user requests. Falls back cleanly on Node.
 */
export async function withEdgeCache(event: H3Event, options: EdgeCacheOptions): Promise<string> {
  const { cacheControl, render, shouldCache } = options

  setResponseHeader(event, "content-type", "text/html; charset=utf-8")
  setResponseHeader(event, "cache-control", cacheControl)

  const cfCache = getDefaultCloudflareCache()
  if (!cfCache || event.method !== "GET") {
    return await render()
  }

  const url = getRequestURL(event)
  // Normalize cache key by origin + pathname (ignoring query strings)
  // so arbitrary tracking/bot query params cannot bust edge cache.
  const normalizedPath = url.pathname.length > 1 && url.pathname.endsWith("/")
    ? url.pathname.slice(0, -1)
    : url.pathname
  const cacheKey = new Request(`${url.origin}${normalizedPath}`, { method: "GET" })

  try {
    const cached = await cfCache.match(cacheKey)
    if (cached) {
      setResponseHeader(event, "x-edge-cache", "HIT")
      return await cached.text()
    }
  } catch (e) {
    logger.error("edge cache match failed", e)
  }

  const html = await render()
  setResponseHeader(event, "x-edge-cache", "MISS")

  if (!shouldCache || shouldCache(html)) {
    const response = new Response(html, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": cacheControl,
      },
    })
    const putPromise = cfCache.put(cacheKey, response).catch((e: unknown) => {
      logger.error("edge cache put failed", e)
    })
    if (typeof event.context.waitUntil === "function") {
      event.context.waitUntil(putPromise)
    } else {
      await putPromise
    }
  }

  return html
}
