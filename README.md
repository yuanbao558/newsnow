![](./public/og-image.png)

English | [简体中文](README.zh-CN.md) | [日本語](README.ja-JP.md)

# NewsNow Public Instance — `news.tongxiaogujin.top`

> **Live Site**: https://news.tongxiaogujin.top/ · [About](https://news.tongxiaogujin.top/about) · [Sitemap](https://news.tongxiaogujin.top/sitemap.xml) · [llms.txt](https://news.tongxiaogujin.top/llms.txt)

**NewsNow (`news.tongxiaogujin.top`)** is a free, no-login Chinese & global real-time trending news aggregator built on top of the open-source [NewsNow](https://github.com/ourongxing/newsnow) (`newsnext/newsnow`) project and deployed on Cloudflare Pages + D1. It aggregates **40+ live hot-lists** (Weibo, Zhihu, Baidu, Douyin, Bilibili, Toutiao, Tieba, CLS Telegraph, GitHub Trending, Hacker News, and more) refreshed every few minutes, with server-rendered `/hot/<id>` column pages and evergreen reading guides.

> [!NOTE]
> This site (`news.tongxiaogujin.top`) is an independent public Chinese hotspot aggregator deployment based on the open-source NewsNow codebase (`MIT License © ourongxing`). It is **not** affiliated with the UK news site `newsnow.com` / `newsnow.co.uk`.

### Core Live Column Pages (SSR)

| Column | Live URL | Focus |
|---|---|---|
| 微博实时热搜 (Weibo Hot Search) | https://news.tongxiaogujin.top/hot/weibo | Real-time social public opinion |
| 知乎热榜 (Zhihu Hot) | https://news.tongxiaogujin.top/hot/zhihu | In-depth Q&A and discussions |
| 百度热搜 (Baidu Hot) | https://news.tongxiaogujin.top/hot/baidu | Broad public search demand |
| 抖音热榜 (Douyin Hot) | https://news.tongxiaogujin.top/hot/douyin | Short-video trends & topics |
| 哔哩哔哩热搜 (Bilibili Hot Search) | https://news.tongxiaogujin.top/hot/bilibili-hot-search | Youth, gaming, anime & tech trends |
| 今日头条热榜 (Toutiao Hot) | https://news.tongxiaogujin.top/hot/toutiao | Mainstream general news |
| 百度贴吧热议 (Tieba Hot) | https://news.tongxiaogujin.top/hot/tieba | Niche interest communities |
| 财联社电报 (CLS Telegraph) | https://news.tongxiaogujin.top/hot/cls-telegraph | 24/7 Chinese financial breaking wire |
| GithubToday (GitHub Trending) | https://news.tongxiaogujin.top/hot/github-trending-today | Fast-rising open-source repositories |
| Hacker News | https://news.tongxiaogujin.top/hot/hackernews | Global engineering & startup discussions |

---

**_Elegant reading of real-time and hottest news_**

## Features

- Clean and elegant UI design for optimal reading experience
- Real-time updates on trending news with SSR column snapshots (`/hot/<id>`) and Cloudflare edge caching
- Free to browse with no login required; optional GitHub OAuth login for preference sync
- Adaptive scraping interval (minimum 2 minutes) with Cloudflare D1 caching
- Compatible with MCP server

```json
{
  "mcpServers": {
    "newsnow": {
      "command": "npx",
      "args": [
        "-y",
        "newsnow-mcp-server"
      ],
      "env": {
        "BASE_URL": "https://news.tongxiaogujin.top"
      }
    }
  }
}
```
You can change the `BASE_URL` to your own domain.

## Deployment

### Basic Deployment

For deployments without login and caching:

1. Fork this repository
2. Import to platforms like Cloudflare Page or Vercel

### Cloudflare Page Configuration

- Build command: `pnpm run build`
- Output directory: `dist/output/public`

### GitHub OAuth Setup

1. [Create a GitHub App](https://github.com/settings/applications/new)
2. No special permissions required
3. Set callback URL to: `https://your-domain.com/api/oauth/github` (replace `your-domain` with your actual domain)
4. Obtain Client ID and Client Secret

### Environment Variables

Refer to `example.env.server`. For local development, rename it to `.env.server` and configure:

```env
# Github Client ID
G_CLIENT_ID=
# Github Client Secret
G_CLIENT_SECRET=
# JWT Secret, usually the same as Client Secret
JWT_SECRET=
# Initialize database, must be set to true on first run, can be turned off afterward
INIT_TABLE=true
# Whether to enable cache
ENABLE_CACHE=true
```

### Database Support

Supported database connectors: https://db0.unjs.io/connectors
**Cloudflare D1 Database** is recommended.

1. Create D1 database in Cloudflare Worker dashboard
2. Configure database_id and database_name in wrangler.toml
3. If wrangler.toml doesn't exist, rename example.wrangler.toml and modify configurations
4. Changes will take effect on next deployment

### Docker Deployment

In project root directory:

```sh
docker compose up
```

You can also set Environment Variables in `docker-compose.yml`.

## Development

> [!Note]
> Requires Node.js >= 20

```sh
corepack enable
pnpm i
pnpm dev
```

### Adding Data Sources

Refer to `shared/sources` and `server/sources` directories. The project provides complete type definitions and a clean architecture.

For detailed instructions on how to add new sources, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Roadmap

- Add **multi-language support** (English, Chinese, more to come).
- Improve **personalization options** (category-based news, saved preferences).
- Expand **data sources** to cover global news in multiple languages.

**_release when ready_**
![](https://testmnbbs.oss-cn-zhangjiakou.aliyuncs.com/pic/20250328172146_rec_.gif?x-oss-process=base_webp)

## Contributing

~~Contributions are welcome! Feel free to submit pull requests or create issues for feature requests and bug reports.~~

The new version is coming soon and we will no longer accept contributions

~~See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines on how to contribute, especially for adding new data sources.~~

## License

[MIT](./LICENSE) © ourongxing

## Sponsorship

If you rely on this service, sponsorship is welcome to help it run for the long term. If you need customization or other help, you can also use the contact method below and include a note.

![](./screenshots/reward.gif)
