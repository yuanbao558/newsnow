import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { sources } from "../shared/sources"
import { metadata } from "../shared/metadata"
import {
  EXCLUDED_SEO_SOURCE_IDS,
  MAIN_SOURCE_IDS,
  allColumnsIndexHtml,
  renderHomeSnapshot,
  renderHotPage,
} from "../server/utils/hot-page"
import { COLUMN_GUIDES } from "../server/utils/column-guides"

const rootDir = resolve(__dirname, "..")

describe("newsNow Stage B SEO remediation", () => {
  it("excludes /about from PWA navigateFallbackDenylist", () => {
    const pwaSource = readFileSync(resolve(rootDir, "pwa.config.ts"), "utf8")
    expect(pwaSource).toMatch(/navigateFallbackDenylist:[\s\S]*\/about/)
  })

  it("removes leaked upstream GA4 ID and adds sameAs in index.html", () => {
    const html = readFileSync(resolve(rootDir, "index.html"), "utf8")
    expect(html).not.toContain("G-EL9HHYE5LC")
    expect(html).toContain("\"sameAs\"")
    expect(html).toContain("https://news.tongxiaogujin.top/about")
  })

  it("places real news hot-lists first and pushes taobao to the tail", () => {
    expect(MAIN_SOURCE_IDS[0]).toBe("weibo")
    expect(MAIN_SOURCE_IDS).not.toContain("taobao")
    const hottest = metadata.hottest.sources
    expect(hottest[0]).toBe("weibo")
    if (hottest.includes("taobao")) {
      expect(hottest.at(-1)).toBe("taobao")
    }
  })

  it("marks taobao outbound links as sponsored nofollow and sets noindex on /hot/taobao", () => {
    const html = renderHotPage({
      id: "taobao",
      items: [{ id: "1", title: "测试商品", url: "https://s.click.taobao.com/example" }],
      updatedTime: Date.now(),
    })
    expect(html).toContain("rel=\"sponsored nofollow noopener noreferrer\"")
    expect(html).toContain("<meta name=\"robots\" content=\"noindex, follow\">")
  })

  it("sets noindex on empty soft-404 column pages and index on healthy pages", () => {
    const emptyHtml = renderHotPage({
      id: "weibo",
      items: [],
      updatedTime: Date.now(),
    })
    expect(emptyHtml).toContain("<meta name=\"robots\" content=\"noindex, follow\">")

    const healthyHtml = renderHotPage({
      id: "weibo",
      items: [{ id: "1", title: "热点标题", url: "https://weibo.com/1" }],
      updatedTime: Date.now(),
    })
    expect(healthyHtml).toContain("<meta name=\"robots\" content=\"index, follow\">")
    expect(healthyHtml).toContain("同分类「国内」栏目")
  })

  it("links every active indexable column from homepage SSR snapshot (0% orphan rate)", () => {
    const snapshot = renderHomeSnapshot([
      {
        id: "weibo",
        items: [{ id: "1", title: "热点标题", url: "https://weibo.com/1" }],
        updatedTime: Date.now(),
      },
    ])
    const indexableIds = Object.entries(sources)
      .filter(([id, s]) => !s.redirect && !EXCLUDED_SEO_SOURCE_IDS.has(id as any))
      .map(([id]) => id)

    expect(indexableIds.length).toBeGreaterThanOrEqual(40)
    for (const id of indexableIds) {
      expect(snapshot).toContain(`href="/hot/${id}"`)
    }
    expect(allColumnsIndexHtml()).not.toContain("href=\"/hot/taobao\"")
    expect(allColumnsIndexHtml()).not.toContain("href=\"/hot/pcbeta-windows11\"")
    expect(allColumnsIndexHtml()).not.toContain("href=\"/hot/freebuf\"")
  })

  it("provides distinct evergreen guides and FAQPage JSON-LD for all 10 core columns", () => {
    const summaries = new Set<string>()
    for (const id of MAIN_SOURCE_IDS) {
      const guide = COLUMN_GUIDES[id]
      expect(guide, `missing guide for ${id}`).toBeDefined()
      expect(guide!.summary.length).toBeGreaterThanOrEqual(60)
      expect(guide!.howToRead.length).toBeGreaterThanOrEqual(3)
      expect(guide!.faqs.length).toBeGreaterThanOrEqual(3)
      summaries.add(guide!.summary)

      const html = renderHotPage({
        id,
        items: [{ id: "1", title: "示例热点", url: "https://example.com/1" }],
        updatedTime: Date.now(),
      })
      expect(html).toContain("\"@type\":\"FAQPage\"")
      expect(html).toContain(guide!.summary)
      expect(html).toContain("常见问题")
      expect(html).toContain("推荐对照栏目")
    }
    expect(summaries.size).toBe(MAIN_SOURCE_IDS.length)
  })

  it("binds news.tongxiaogujin.top in both README.md and README.zh-CN.md", () => {
    for (const name of ["README.md", "README.zh-CN.md"]) {
      const text = readFileSync(resolve(rootDir, name), "utf8")
      expect(text).toContain("https://news.tongxiaogujin.top")
      expect(text).toContain("https://news.tongxiaogujin.top/about")
      expect(text).toContain("https://news.tongxiaogujin.top/hot/weibo")
      expect(text).toContain("newsnow.com")
    }
  })
})
