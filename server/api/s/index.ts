import type { SourceResponse } from "@shared/types"

export default defineEventHandler(async (event): Promise<SourceResponse> => {
  try {
    const query = getQuery(event)
    const latest = query.latest !== undefined && query.latest !== "false"
    const id = resolveSourceId(query.id as string)
    if (!id) throw new Error("Invalid source id")

    // Only bypass the TTL cache when latest is requested and the caller is
    // allowed to force a refresh (login disabled, or a logged-in user).
    const bypassTtl = latest && (!!event.context.disabledLogin || !!event.context.user)
    return await getSourceData(id, {
      bypassTtl,
      waitUntil: event.context.waitUntil,
    })
  } catch (e: any) {
    logger.error(e)
    throw createError({
      statusCode: 500,
      message: e instanceof Error ? e.message : "Internal Server Error",
    })
  }
})
