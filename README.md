# BestEco 独立宣传站项目

> Bio-based new materials, replacing plastic with bamboo.
> 多语言宣传网站 / Eco-friendly packaging / 百市生态

## 🚀 部署状态

- **生产 URL**: https://www.besteco.com.hk (Vercel)
- **GitHub**: <repo URL TBD>

## 项目概述

为百市生态产业链（深圳）有限公司打造的现代化宣传网站，采用液态玻璃效果、动态交互设计、15 种语言支持。CSS 完全用 Tailwind + 自定义属性,无任何硬编码颜色。

## 技术栈

| 类别 | 选型 |
|------|------|
| 前端框架 | React 18 + TypeScript + Vite |
| 样式 | Tailwind CSS 3 + 自定义 CSS（设计 token + 玻璃态） |
| 动画 | Framer Motion |
| 平滑滚动 | Lenis (respects `prefers-reduced-motion`) |
| 多语言 | i18next (15 种语言，懒加载，按需注入) |
| SEO | react-helmet-async + 静态 OG image |
| 表单 | Vercel Serverless + Resend + honeypot + rate limit |
| 部署 | Vercel (auto-deploy from `main`) |

## 目录结构

```
besteco-website/
├── api/
│   └── contact.ts            # Contact form → Resend email
├── public/                   # Static assets (favicon, manifest, robots, sitemap, og-image, media)
├── src/
│   ├── components/           # React 组件
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Capabilities.tsx
│   │   ├── Advantages.tsx
│   │   ├── Team.tsx
│   │   ├── Showcase.tsx
│   │   ├── Partners.tsx
│   │   ├── News.tsx
│   │   ├── Certificates.tsx
│   │   ├── FAQ.tsx           # Lazy
│   │   ├── CaseStudies.tsx   # Lazy
│   │   ├── TrustBadges.tsx   # Lazy
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── LiveChat.tsx
│   │   ├── SeoMeta.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── CarbonCalculator.tsx
│   │   ├── FadingVideo.tsx
│   │   └── BlurText.tsx
│   ├── hooks/                # useLenis, useLenisAnchors, useClickOutside,
│   │                         # useBodyScrollLock, useTranslationObject,
│   │                         # useRouteLangSync, useFocusTrap, useOrdinalLabel
│   ├── i18n/
│   │   ├── index.ts          # i18next init, lazy loaders, lang detector
│   │   └── locales/          # 15 JSON files (zh-CN 内联，其余懒加载)
│   ├── lib/
│   │   └── motion.ts         # 共享 motion 预设
│   ├── context/
│   │   └── ThemeContext.tsx  # Dark / Light theme
│   ├── App.tsx               # Router + 路由 + NotFound
│   ├── AppErrorBoundary.tsx
│   ├── content.ts            # 静态资源路径与品牌信息
│   ├── main.tsx
│   └── index.css
├── .github/workflows/ci.yml  # GitHub Actions: typecheck + build
├── vercel.json               # 缓存头、安全头、SPA fallback
├── vite.config.ts            # build chunks, sourcemap hidden
└── tsconfig.json / tsconfig.app.json / tsconfig.node.json
```

## 支持的语言 (15)

| | | |
|---|---|---|
| 简体中文 (zh-CN) | 繁体中文 (zh-TW) | 英语 (en-US) |
| 日语 (ja-JP) | 韩语 (ko-KR) | 西班牙语 (es-ES) |
| 法语 (fr-FR) | 德语 (de-DE) | 葡萄牙语 (pt-BR) |
| 俄语 (ru-RU) | 阿拉伯语 (ar-SA, RTL) | 印地语 (hi-IN) |
| 泰语 (th-TH) | 越南语 (vi-VN) | 印尼语 (id-ID) |

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev          # 端口 3000

# 类型检查 + 生产构建
npm run build

# 预览生产构建
npm run preview      # 端口 4173
```

## 部署

### 自动部署

- 推送到 `main` 分支 → Vercel 自动部署到生产
- 推送到其他分支 → Vercel 预览部署

### 必需的环境变量（Vercel Dashboard）

| 变量 | 说明 |
|------|------|
| `RESEND_API_KEY` | Resend API 密钥（用于 contact form 邮件发送） |
| `TO_EMAIL` | 收件邮箱 (默认 `besteco.info@bestinc.com.hk`) |
| `FROM_EMAIL` | 发件邮箱 (默认 `noreply@besteco.com.hk`) |

如果未配置 RESEND_API_KEY，contact form 会以 dry-run 模式运行（仅打印日志，返回 200）。

### 手动部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 首次部署
vercel login
vercel

# 生产部署
vercel --prod
```

## 安全与隐私

- `.env.local`、`.env*` 文件已在 .gitignore 中，不会被提交
- 任何包含 OIDC token、API key 的本地文件请勿提交
- `RESEND_API_KEY` 必须配置在 Vercel Dashboard 的 Environment Variables 中

## 性能指标（目标）

| 指标 | 目标 |
|------|------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| Total Blocking Time | < 200ms |
| Lighthouse SEO | ≥ 95 |
| Lighthouse A11y | ≥ 95 |

## 已实施的关键优化

- ✅ 代码分割：FAQ / CaseStudies / TrustBadges 使用 `React.lazy` 懒加载
- ✅ 字体异步加载 + 预连接
- ✅ 图片懒加载 (`loading="lazy"`)，首屏关键图 `fetchpriority="high"`
- ✅ 静态资源永久缓存 (`Cache-Control: immutable`)
- ✅ API 路由不缓存 (`Cache-Control: no-store`)
- ✅ 安全 headers (HSTS, X-Frame-Options, X-Content-Type-Options, Permissions-Policy, Referrer-Policy)
- ✅ `<html lang>` 跟随 i18n 动态切换；预渲染脚本避免 FOUC
- ✅ `prefers-reduced-motion` 全局尊重（动画降级、Lenis 跳过）
- ✅ 锚点平滑滚动 (`useLenisAnchors`)
- ✅ 模态焦点陷阱 (`useFocusTrap`)
- ✅ 模态 ESC 关闭
- ✅ 表单 honeypot + 5 req / 10 min 速率限制
- ✅ 404 / 任意路径 NotFound 页面
- ✅ robots.txt + sitemap.xml + manifest.json + og-image.svg
- ✅ TypeScript strict 模式 + CI 构建校验

## 设计原则

- 留白充足，留出呼吸感
- 玻璃态 + 渐变（仅在视觉焦点处使用）
- 动态交互克制，只在必要时启动
- 深色优先，所有 hero 与 section 都可以切换浅色
- 字体层级清晰（Cabinet Grotesk + Barlow + JetBrains Mono）

## 后续可扩展方向

1. 接入 Vercel Speed Insights / Analytics
2. 添加 Sentry / LogRocket 错误监控
3. 添加 Playwright e2e 测试
4. 添加 Storybook for component library
5. 接入真实博客系统（Notion / Contentful）
6. 产品详情页

## 许可证

私有项目 - All Rights Reserved.
