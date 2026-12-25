import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 上线前替换为真实域名（与 src/config/site.ts、public/robots.txt 保持一致）
export default defineConfig({
  site: 'https://jingzhunkeyuan.com',
  integrations: [sitemap()],
  trailingSlash: 'always',
  build: { format: 'directory' },
});
