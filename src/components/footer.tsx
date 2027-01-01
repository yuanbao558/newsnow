export function Footer() {
  return (
    <>
      <nav aria-label="站长外围账号" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pb-2">
        <a href="/about">关于 NewsNow</a>
        <a href="/sitemap.xml">全部栏目索引</a>
        <a href="https://x.com/yunyun243263" target="_blank" rel="noopener">X（@yunyun243263）</a>
        <a href="https://github.com/yuanbao558" target="_blank" rel="noopener">GitHub（yuanbao558）</a>
        <a href="https://www.youtube.com/@tyre-n6x" target="_blank" rel="noopener">YouTube（@tyre-n6x）</a>
      </nav>
      <a href={`${Homepage}/blob/main/LICENSE`} target="_blank">MIT LICENSE</a>
      <span>
        <span>NewsNow © 2024 By </span>
        <a href={Author.url} target="_blank">
          {Author.name}
        </a>
      </span>
    </>
  )
}
