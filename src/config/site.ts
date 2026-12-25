// 站点配置：5 个站各改一份（站名/域名/主色/导航都要不同，避免指纹雷同）
export const SITE_CONFIG = {
  name: '出海增长笔记',
  domain: 'https://seo-site-1-yhw.pages.dev', // 上线前替换为真实域名
  defaultTitle: '出海增长笔记 | 海外中文搜索营销与流量获取实战',
  defaultDescription: '专注海外市场中文搜索流量研究、独立站架构优化与内容营销方法论，分享可落地的实战案例与数据复盘。',
  language: 'zh-Hans',
  locale: 'zh_CN',
  themeColor: '#1e3a5f',
  author: '编辑部',
  email: 'contact@seo-site-1-yhw.pages.dev',
  nav: [
    { label: '首页', href: '/' },
    { label: '实战指南', href: '/articles/' },
  ],
};
