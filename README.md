# mci-portal（portal.murphycode.net）

Murphy Code Innovations 官网，Next.js 16 + next-intl，源码来自 `/Users/murphy/work/projects/murphy-cloud/portal`。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 部署到 Cloudflare Workers

```bash
pnpm build
npx @cloudflare/next-on-pages
wrangler deploy
```

线上绑定：ASSETS（assets）、IMAGES（images）。
