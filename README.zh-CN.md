![](./public/og-image.png)

[English](./README.md) | 简体中文 | [日本語](README.ja-JP.md)

# NewsNow 全网热点聚合站（公开部署站：`news.tongxiaogujin.top`）

> **在线访问**：https://news.tongxiaogujin.top/ · [关于本站](https://news.tongxiaogujin.top/about) · [全部栏目 Sitemap](https://news.tongxiaogujin.top/sitemap.xml) · [llms.txt](https://news.tongxiaogujin.top/llms.txt)

**NewsNow（`news.tongxiaogujin.top`）** 是基于开源项目 [NewsNow](https://github.com/ourongxing/newsnow)（`newsnext/newsnow`）构建并部署于 Cloudflare Pages + D1 的公开全网热点聚合站，实时汇总**微博实时热搜、知乎热榜、百度热搜、抖音热榜、哔哩哔哩热搜、今日头条热榜、财联社电报、GitHub 今日趋势、Hacker News** 等 **40+ 平台热榜**，每几分钟自动刷新，免费且无需登录即可一站对照查看。

> [!NOTE]
> 本站（`news.tongxiaogujin.top`）是中文多平台热榜聚合的独立公开部署站，基于开源项目 NewsNow（`MIT License © ourongxing`）持续维护，与英国新闻聚合站 `newsnow.com` / `newsnow.co.uk` 无关。

### 核心栏目直达（SSR 独立榜单页）

| 栏目 | 独立榜单直链 | 适合看什么 |
|---|---|---|
| 微博实时热搜 | https://news.tongxiaogujin.top/hot/weibo | 社交舆论与突发话题风向 |
| 知乎热榜 | https://news.tongxiaogujin.top/hot/zhihu | 高赞问题与深度讨论 |
| 百度热搜 | https://news.tongxiaogujin.top/hot/baidu | 全年龄段大众搜索焦点 |
| 抖音热榜 | https://news.tongxiaogujin.top/hot/douyin | 短视频流行梗与选题热点 |
| 哔哩哔哩热搜 | https://news.tongxiaogujin.top/hot/bilibili-hot-search | 年轻人、游戏、番剧与科技热词 |
| 今日头条热榜 | https://news.tongxiaogujin.top/hot/toutiao | 大众综合资讯与民生热点 |
| 百度贴吧热议 | https://news.tongxiaogujin.top/hot/tieba | 垂类兴趣圈层真实热议 |
| 财联社电报 | https://news.tongxiaogujin.top/hot/cls-telegraph | 7×24 政策、市场与公司实时财经快讯 |
| GithubToday | https://news.tongxiaogujin.top/hot/github-trending-today | 全球高热度开源仓库趋势 |
| Hacker News | https://news.tongxiaogujin.top/hot/hackernews | 全球极客与工程技术社区热议 |

---

***优雅地阅读实时热门新闻***

## 功能特性
- 优雅的阅读界面设计，实时聚合 40+ 平台最新热点新闻与财经快讯
- 全站 `/hot/<栏目id>` 服务端渲染（SSR）榜单页 + 常青栏目解读与跨榜对照入口 + Cloudflare 边缘缓存
- 免费无需登录即可看榜，同时支持 GitHub 登录及多端数据同步
- 根据内容源更新频率动态调整抓取间隔（最快每 2 分钟）与 Cloudflare D1 缓存，兼顾实时性与稳定性
- 支持 MCP server 接入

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

你可以将 `BASE_URL` 修改为你的域名。

## 部署指南

### 基础部署
无需登录和缓存功能时，可直接部署至 Cloudflare Pages 或 Vercel：
1. Fork 本仓库
2. 导入至目标平台

### Cloudflare Pages 配置
- 构建命令：`pnpm run build`
- 输出目录：`dist/output/public`

### GitHub OAuth 配置
1. [创建 GitHub App](https://github.com/settings/applications/new)
2. 无需特殊权限
3. 回调 URL 设置为：`https://your-domain.com/api/oauth/github`（替换 your-domain 为实际域名）
4. 获取 Client ID 和 Client Secret

### 环境变量配置
参考 `example.env.server` 文件，本地运行时重命名为 `.env.server` 并填写以下配置：

```env
# Github Clien ID
G_CLIENT_ID=
# Github Clien Secret
G_CLIENT_SECRET=
# JWT Secret, 通常就用 Clien Secret
JWT_SECRET=
# 初始化数据库, 首次运行必须设置为 true，之后可以将其关闭
INIT_TABLE=true
# 是否启用缓存
ENABLE_CACHE=true
```

### 数据库支持
本项目主推 Cloudflare Pages 以及 Docker 部署， Vercel 需要你自行搞定数据库，其他支持的数据库可以查看 https://db0.unjs.io/connectors 。

1. 在 Cloudflare Worker 控制面板创建 D1 数据库
2. 在 `wrangler.toml` 中配置 `database_id` 和 `database_name`
3. 若无 `wrangler.toml` ，可将 `example.wrangler.toml` 重命名并修改配置
4. 重新部署生效

### Docker 部署
对于 Docker 部署，只需要项目根目录 `docker-compose.yaml` 文件，同一目录下执行
```
docker compose up
```
同样可以通过 `docker-compose.yaml` 配置环境变量。

## 开发
> [!Note]
> 需要 Node.js >= 20

```bash
corepack enable
pnpm i
pnpm dev
```

你可能想要添加数据源，请关注 `shared/sources` `server/sources`，项目类型完备，结构简单，请自行探索。

## 路线图
- 添加 **多语言支持**（英语、中文，更多语言即将推出）
- 改进 **个性化选项**（基于分类的新闻、保存的偏好设置）
- 扩展 **数据源** 以涵盖多种语言的全球新闻

## 贡献指南
~~欢迎贡献代码！您可以提交 pull request 或创建 issue 来提出功能请求和报告 bug~~

新版即将到来，当前版本将不再接受贡献。

## License

[MIT](./LICENSE) © ourongxing

## 赞赏
如果你依赖本服务，欢迎赞助以帮助它长期运行。如果需要定制或者其他帮助，也可以下列方式联系备注。

![](./screenshots/reward.gif)

<a href="https://hellogithub.com/repository/c2978695e74a423189e9ca2543ab3b36" target="_blank"><img src="https://api.hellogithub.com/v1/widgets/recommend.svg?rid=c2978695e74a423189e9ca2543ab3b36&claim_uid=SMJiFwlsKCkWf89&theme=small" alt="Featured｜HelloGitHub" /></a>
