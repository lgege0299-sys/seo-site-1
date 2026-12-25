# seo-site-1

SEO 优先的 Astro 静态站框架（中文 Google 搜索优化）：默认零 JS、自动 sitemap/robots、Canonical/Open Graph/JSON-LD（WebSite/Article/FAQPage/BreadcrumbList）、语义化 HTML5、移动端适配。

## 本地运行
```bash
npm install
npm run dev
npm run build
```

## 部署（Cloudflare Pages）
- Build command: `npm run build`
- Build output directory: `dist`

## 上线前必改
把占位域名 `https://example-site-1.com` 替换为真实域名，共三处：`astro.config.mjs`、`public/robots.txt`、`src/config/site.ts`（含邮箱）。

复制为其他站点时：不仅改 site.ts 文案和主色，还要调整 Header/Footer 布局与 CSS 命名，使各站代码指纹和视觉结构独立。
