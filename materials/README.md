# MCI Portal V3.0 设计素材包

对应《MCI Portal 产品设计方案 V3.0》§8「剩余需要补充的材料」，为第二阶段（信息架构、页面布局及中英文内容设计）的输入素材。本目录仅存放设计素材，不影响现有站点代码。

## 清单与状态

| # | 素材 | 状态 | 文件 / 说明 |
|---|------|------|-------------|
| 1 | Bridge 工作台截图（任务全景、路线图、任务详情，3 张） | ⏳ 待补 | 工作台仅在本地 127.0.0.1:3200 运行，需在本地打开后截图；请使用演示或脱敏数据（勿含内部任务契约、本地路径、真实回执） |
| 2 | JobPipe 产品截图（Today、Jobs & Applications，2 张） | ⏳ 待补 | 看板仅在本地 localhost:5173 运行，需本地截图；勿含真实求职记录 |
| 3 | eZBook 产品截图（商家目录、预约流程、商户后台，3 张） | ◐ 部分 | 公开页已抓取（见 `ezbook/`，2026-11-29 线上实拍，移动视口）；商户后台需登录，待补 1 张 |
| 4 | MCI 专属预约 URL | ✅ 已确认 | https://book.murphycode.net/m/murphy （直达 MCI 商户预约页，非商家目录；现行 Portal 页眉 CTA 与 Hero 按钮已在使用此链接） |
| 5 | 现有公司 Logo（原始 SVG） | ✅ 已提取 | 见 `brand/` |

## brand/

- `logo-mark.svg`：现行 Portal 页眉 Logo 标记原件，从 `app/page.tsx` 页眉内联 SVG 逐字提取（viewBox 0 0 92 68，「M」折线 + 蓝色线性渐变 #3cc2ff→#0a56e0、圆头描边 15）。
- `favicon.svg`：现行 `public/favicon.svg` 原件（另一版 M 标记，蓝色渐变斜切矩形），作参考保留。

注意：现行 Logo 为蓝色系，与 V3.0 品牌主色 #00794C（绿）不一致。V3.0 已定「现有 Logo 暂不重新设计」，本包按原样提交；配色是否对齐主色，留待高保真设计阶段决定。

## ezbook/

线上实拍（2026-11-29，公开页面，无登录、无下单）：

- `ezbook-directory.png`：商家目录首页（Discover Businesses）。
- `ezbook-merchant-mci.png`：MCI 商户页首屏（Murphy Code Innovations LLC，★4.9 / 42 条评价，Open Now）。
- `ezbook-booking-time.png`：预约流程选时步骤（/m/murphy/time，Technician → Time → Info → Done）。

MCI 商户页当前在售服务（2026-11-29 实查，共 6 项）：

| 服务 | 价格 | 时长 |
|------|------|------|
| Architecture Review Scoping Call | $0 | ≈30 min |
| Cloud-Native and DevOps Consulting | $100 | ≈60 min |
| Tech Consulting (1 hr) | $100 | ≈60 min |
| Web Dev Discovery Call | $0 | ≈30 min |
| eZBook Setup and Onboarding Help | $0 | ≈30 min |
| Product Consultation & Deployment | $0 | ≈30 min |

待决策：V3.0 §6 建议咨询预约收敛为三类（软件开发咨询、AI 自动化咨询、商户网站建设咨询），与当前 6 项服务的对应/取舍及时长收费口径，需在内容设计阶段确认。

## 待补素材的提交方式

Bridge / JobPipe / eZBook 商户后台截图备好后，放入对应子目录（`bridge/`、`jobpipe/`、`ezbook/`）并更新本表状态，再提交到本仓库即可。
