#!/bin/bash
# mci-portal 生产部署脚本 (OpenNext + Cloudflare Workers)
# 用法: bash deploy-prod.sh
# 前提: 已登录 wrangler (npx wrangler login)，pnpm 已安装
set -e

cd "$(dirname "$0")"

echo "=== 1/4 安装依赖 ==="
pnpm install

echo "=== 1.5/4 清理旧构建缓存 ==="
rm -rf .next .open-next

echo "=== 2/4 构建 Next.js ==="
pnpm build

echo "=== 3/4 OpenNext 转换为 Cloudflare Workers 格式 ==="
pnpm add -D wrangler @opennextjs/cloudflare --config.strict-peer-dependencies=false
pnpm opennextjs-cloudflare build

echo "=== 4/4 部署到生产 ==="
# OpenNext 输出在 .open-next/，直接用 wrangler 部署
pnpm wrangler deploy .open-next/worker.js --assets .open-next/assets

echo ""
echo "=== 部署完成 ==="
echo "验证: curl -s -o /dev/null -w '%{http_code}' https://portal.murphycode.net/"
