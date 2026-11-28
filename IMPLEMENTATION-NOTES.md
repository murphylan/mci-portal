# Murphy Code homepage Hero update

This revision refines the existing Next.js App Router homepage to closely match the supplied Murphy Code Hero reference:

- sticky translucent header with the existing locale switcher and section navigation
- two-column desktop hero with oversized two-line headline, supporting copy and paired CTA buttons
- existing transparent AI architecture artwork on the right, layered over the blue silk background
- responsive single-column mobile layout
- all existing Services, Platform, Solutions, About and Contact sections are retained

Files changed:
- `app/page.tsx` — scoped homepage styles and Hero/header layout
- `messages/en.json` — adds Contact navigation label
- `messages/zh.json` — adds 联系 navigation label

Validation performed: TSX transpile syntax check and English/Chinese JSON parse check. A full Next.js production build was not run because dependencies are not installed in this extracted environment.

## Hero 对齐设计图（第二次修订）

- `app/page.tsx`：头部改为 Hero 顶部完全透明（滚动后才出现磨砂底）；新增 SVG 的 M 标志；Services / Solutions 带下拉箭头与悬停菜单；语言切换改为胶囊样式；Hero 背景改为蓝色渐变 + 丝绸纹理 + 底部波浪；右侧架构图放大并靠右，带缓慢浮动；去掉设计图中没有的 trust-note
- `app/components/header-scroll-state.tsx`：新增，仅负责给头部切换 data-scrolled
- `app/components/locale-switcher.tsx`：图标换成 Globe + ChevronDown
- `messages/en.json`：hero.kicker → "Engineering Intelligence"，header.cta → "Contact Us ↗"
- `messages/zh.json`：hero.kicker → "工程化智能"
