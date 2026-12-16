import type { SourceID, SourceResponse } from "@shared/types"
import { getters } from "#/getters"
import { getCacheTable } from "#/database/cache"
import type { CacheInfo } from "#/types"

export const sourceInfo = {
  LICENCE: "MIT",
  Github: "https://github.com/ourongxing/newsnow",
  Sponsorship: "If you rely on this service, sponsorship is welcome to help it run for the long term. Scan the QR code https://raw.githubusercontent.com/ourongxing/newsnow/main/screenshots/reward.gif",
}

/**
 * Resolve a raw id to a displayable source id (following redirect aliases).
 * Returns undefined when the id is unknown or has no getter.
 */
export function resolveSourceId(rawId: string | undefined): SourceID | undefined {
  let id = rawId as SourceID
  const invalid = (i: SourceID) => !i || !sources[i] || !getters[i]
  // Follow redirect aliases even when the alias itself has a getter
  // (e.g. v2ex -> v2ex-share), so /hot/<alias> 301s to the canonical page.
  const redirectID = sources?.[id]?.redirect
  if (redirectID) id = redirectID
  if (invalid(id)) return undefined
  return id
}

export interface GetSourceDataOptions {
  /** Bypass the TTL cache and fetch fresh data (only honoured for authorised callers). */
  bypassTtl?: boolean
  waitUntil?: (promise: Promise<unknown>) => void
}

/**
 * Shared data path for /api/s and the /hot/<id> pages:
 * D1 cache -> interval/TTL rules -> origin getter (sliced to 30 items).
 * Throws when the origin fetch fails and there is no cache to fall back on.
 */
export async function getSourceData(id: SourceID, options: GetSourceDataOptions = {}): Promise<SourceResponse> {
  const cacheTable = await getCacheTable()
  // Date.now() in Cloudflare Worker will not update throughout the entire runtime.
  const now = Date.now()
  let cache: CacheInfo | undefined
  if (cacheTable) {
    cache = await cacheTable.get(id)
    if (cache) {
      // interval 刷新间隔: this window the content likely has not changed at all.
      if (now - cache.updated < sources[id].interval) {
        return {
          status: "success",
          id,
          updatedTime: now,
          items: cache.items,
          info: sourceInfo,
        }
      }
      // TTL 缓存失效时间: within TTL reuse cache unless caller may force latest.
      if (now - cache.updated < TTL && !options.bypassTtl) {
        return {
          status: "cache",
          id,
          updatedTime: cache.updated,
          items: cache.items,
          info: sourceInfo,
        }
      }
    }
  }

  try {
    const newData = (await getters[id]()).slice(0, 30)
    if (cacheTable && newData.length) {
      if (options.waitUntil) options.waitUntil(cacheTable.set(id, newData))
      else await cacheTable.set(id, newData)
    }
    logger.success(`fetch ${id} latest`)
    return {
      status: "success",
      id,
      updatedTime: now,
      items: newData,
      info: sourceInfo,
    }
  } catch (e) {
    if (cache!) {
      return {
        status: "cache",
        id,
        updatedTime: cache.updated,
        items: cache.items,
        info: sourceInfo,
      }
    } else {
      throw e
    }
  }
}
