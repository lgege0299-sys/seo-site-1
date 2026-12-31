import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
const lastmod = {};
for (const f of readdirSync('./src/content/articles')) {
  const t = readFileSync('./src/content/articles/' + f, 'utf8');
  const m = t.match(/updatedDate:\s*([0-9-]+)/) || t.match(/pubDate:\s*([0-9-]+)/);
  if (m) lastmod['/articles/' + f.replace(/\.md$/, '') + '/'] = m[1];
}
const latest = Object.values(lastmod).sort().pop();
export default defineConfig({
  site: 'https://jingzhunkeyuan.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/lp/'), serialize(item) {
    const path = new URL(item.url).pathname;
    if (lastmod[path]) item.lastmod = lastmod[path]; else delete item.lastmod;
    return item;
  } })],
  trailingSlash: 'always',
  build: { format: 'directory' },
});
