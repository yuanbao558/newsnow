/**
 * /about entity page (SSR): independent static HTML so crawlers and AI
 * answer engines can read the site entity statement without JS.
 * Content approved 2026-12-28 (incl. open-source relationship wording).
 */
const ABOUT_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>关于 NewsNow｜全网热点聚合站 news.tongxiaogujin.top</title>
  <meta name="description" content="NewsNow（news.tongxiaogujin.top）是全网热点聚合站，实时汇总淘宝·天猫、百度热搜、微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。本页介绍本站是什么、有哪些栏目、与 newsnow.com 及开源项目 NewsNow 的关系。">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://news.tongxiaogujin.top/about">
  <meta property="og:title" content="关于 NewsNow｜全网热点聚合站 news.tongxiaogujin.top">
  <meta property="og:description" content="NewsNow（news.tongxiaogujin.top）是全网热点聚合站，实时汇总微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://news.tongxiaogujin.top/about">
  <meta property="og:image" content="https://news.tongxiaogujin.top/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="关于 NewsNow｜全网热点聚合站 news.tongxiaogujin.top">
  <meta name="twitter:description" content="NewsNow（news.tongxiaogujin.top）是全网热点聚合站，实时汇总微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。">
  <meta name="twitter:image" content="https://news.tongxiaogujin.top/og-image.png">
  <link rel="icon" href="/favicon.png">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://news.tongxiaogujin.top/#website",
        "name": "NewsNow",
        "alternateName": "NewsNow 全网热点聚合站",
        "url": "https://news.tongxiaogujin.top/",
        "inLanguage": "zh-CN",
        "description": "全网热点聚合站，实时汇总淘宝·天猫、百度热搜、微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。",
        "sameAs": [
          "https://x.com/yunyun243263",
          "https://github.com/yuanbao558",
          "https://www.youtube.com/@tyre-n6x"
        ]
      },
      {
        "@type": "AboutPage",
        "@id": "https://news.tongxiaogujin.top/about",
        "url": "https://news.tongxiaogujin.top/about",
        "name": "关于 NewsNow｜全网热点聚合站 news.tongxiaogujin.top",
        "inLanguage": "zh-CN",
        "isPartOf": { "@id": "https://news.tongxiaogujin.top/#website" },
        "about": { "@id": "https://news.tongxiaogujin.top/#website" }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "NewsNow（news.tongxiaogujin.top）是什么网站？",
            "acceptedAnswer": { "@type": "Answer", "text": "NewsNow（news.tongxiaogujin.top）是全网热点聚合站，实时汇总淘宝·天猫、百度热搜、微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。" }
          },
          {
            "@type": "Question",
            "name": "NewsNow 需要注册登录吗？",
            "acceptedAnswer": { "@type": "Answer", "text": "不需要。NewsNow 免费无需登录，打开 news.tongxiaogujin.top 即可查看各平台热榜。" }
          },
          {
            "@type": "Question",
            "name": "NewsNow 的数据多久更新一次？",
            "acceptedAnswer": { "@type": "Answer", "text": "每几分钟更新一次，各栏目页标注数据更新时间；榜单标题来自各平台公开热榜，点击标题跳转原文。" }
          },
          {
            "@type": "Question",
            "name": "news.tongxiaogujin.top 和 newsnow.com 是同一个网站吗？",
            "acceptedAnswer": { "@type": "Answer", "text": "不是。本站是中文多平台热榜聚合站，唯一域名 news.tongxiaogujin.top，与英国新闻聚合站 newsnow.com / newsnow.co.uk 无关。" }
          },
          {
            "@type": "Question",
            "name": "NewsNow（news.tongxiaogujin.top）和 GitHub 上的 newsnext/newsnow 是什么关系？",
            "acceptedAnswer": { "@type": "Answer", "text": "本站基于开源项目 NewsNow（GitHub: newsnext/newsnow）部署运行，是其公开部署站之一；项目本身的介绍与自部署方法见开源仓库。" }
          },
          {
            "@type": "Question",
            "name": "NewsNow 有哪些栏目？",
            "acceptedAnswer": { "@type": "Answer", "text": "包括微博实时热搜、知乎热榜、抖音热榜、哔哩哔哩热搜、财联社电报、百度热搜、今日头条热榜等 40+ 平台热榜，完整栏目见站内导航与 sitemap。" }
          }
        ]
      }
    ]
  }
  </script>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: #1c1416; color: #f3e9ea; line-height: 1.7; }
    main { max-width: 760px; margin: 0 auto; padding: 24px 16px 48px; }
    a { color: #f3e9ea; }
    nav.breadcrumb { font-size: 14px; opacity: .75; margin-bottom: 16px; }
    nav.breadcrumb a { text-decoration: none; }
    h1 { font-size: 28px; margin: 0 0 12px; line-height: 1.35; }
    h2 { font-size: 20px; margin: 32px 0 8px; }
    p { margin: 0 0 12px; }
    ul { margin: 0 0 12px; padding-left: 20px; }
    .lead { font-size: 17px; }
    .links { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 8px 0 16px; }
    section.directory { margin-top: 24px; font-size: 14px; }
    section.directory h2 { font-size: 20px; margin: 24px 0 8px; }
    section.directory h3 { font-size: 15px; margin: 14px 0 6px; opacity: .8; }
    footer { margin-top: 40px; font-size: 14px; opacity: .85; }
  </style>
</head>
<body>
  <main>
    <nav class="breadcrumb"><a href="/">NewsNow 全网热榜</a> &gt; 关于 NewsNow</nav>
    <h1>关于 NewsNow（news.tongxiaogujin.top）</h1>
    <p class="lead">NewsNow（news.tongxiaogujin.top）是全网热点聚合站，实时汇总淘宝·天猫、百度热搜、微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新，免费无需登录。</p>

    <h2>本站提供什么</h2>
    <p>一站查看多平台热榜：微博实时热搜看社交舆论、知乎热榜看深度讨论、抖音热榜看短视频热点、哔哩哔哩热搜看年轻人正在搜什么、财联社电报看财经快讯。每个栏目都有独立榜单页，点标题直达原文，同一件事在不同平台的热度可以对照看。</p>
    <p>核心栏目：</p>
    <div class="links">
      <a href="/hot/weibo">微博实时热搜</a>
      <a href="/hot/zhihu">知乎热榜</a>
      <a href="/hot/douyin">抖音热榜</a>
      <a href="/hot/bilibili-hot-search">哔哩哔哩热搜</a>
      <a href="/hot/cls-telegraph">财联社电报</a>
      <a href="/hot/baidu">百度热搜</a>
      <a href="/hot/toutiao">今日头条热榜</a>
      <a href="/">全部栏目（回首页）</a>
    </div>
    <p>完整栏目以站内导航为准，栏目清单见 <a href="/sitemap.xml">sitemap</a>。</p>
    <!--ALL_COLUMNS_INDEX-->

    <h2>更新与数据说明</h2>
    <ul>
      <li>更新频率：每几分钟更新一次，各栏目页标注数据更新时间。</li>
      <li>数据来源：榜单标题与热度来自各平台公开热榜，点击跳转原文，版权归原平台所有。</li>
      <li>本站定位：热点聚合与导航，不生产新闻内容；免费、无需登录即可查看。</li>
    </ul>

    <h2>与 newsnow.com 的关系</h2>
    <p>本站与英国新闻聚合站 newsnow.com / newsnow.co.uk 无关；本站是中文多平台热榜聚合站，唯一域名 news.tongxiaogujin.top。</p>

    <h2>与开源项目 NewsNow 的关系</h2>
    <p>本站基于开源项目 NewsNow（GitHub: <a href="https://github.com/newsnext/newsnow" target="_blank" rel="noopener">newsnext/newsnow</a>）部署运行，是其公开部署站之一；项目本身的介绍与自部署方法见开源仓库。</p>

    <h2>常见问题</h2>
    <p><strong>NewsNow（news.tongxiaogujin.top）是什么网站？</strong><br>全网热点聚合站，一站看微博、知乎、哔哩哔哩、抖音等 40+ 平台热榜，每几分钟更新。</p>
    <p><strong>需要注册登录吗？</strong><br>免费无需登录，打开即看。</p>
    <p><strong>数据多久更新一次？</strong><br>每几分钟更新，页面标注更新时间。</p>
    <p><strong>和 newsnow.com 是同一个网站吗？</strong><br>不是，本站是中文热榜聚合站，与英国 newsnow.com 无关，唯一域名 news.tongxiaogujin.top。</p>
    <p><strong>和 GitHub 上的 newsnext/newsnow 是什么关系？</strong><br>本站是基于该开源项目的公开部署站之一，项目介绍与自部署方法见开源仓库。</p>
    <p><strong>有哪些栏目？</strong><br>微博实时热搜、知乎热榜、抖音热榜、哔哩哔哩热搜、财联社电报等 40+ 平台热榜，完整名单见站内导航。</p>

    <footer>
      <p><a href="/">回 NewsNow 首页看全网热榜</a></p>
      <p>站长外围账号：</p>
      <div class="links">
        <a href="https://x.com/yunyun243263" target="_blank" rel="noopener">X（@yunyun243263）</a>
        <a href="https://github.com/yuanbao558" target="_blank" rel="noopener">GitHub（yuanbao558）</a>
        <a href="https://www.youtube.com/@tyre-n6x" target="_blank" rel="noopener">YouTube（@tyre-n6x）</a>
      </div>
      <p>NewsNow（news.tongxiaogujin.top）· 全网热点聚合站 · 免费无需登录</p>
    </footer>
  </main>
</body>
</html>
`

export default defineEventHandler(async (event) => {
  return await withEdgeCache(event, {
    cacheControl: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    render: () => ABOUT_HTML.replace("<!--ALL_COLUMNS_INDEX-->", allColumnsIndexHtml()),
  })
})
