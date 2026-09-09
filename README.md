# BestEco 独立宣传站项目

## 项目概述

这是一个为百市生态产业链（深圳）有限公司创建的现代化宣传网站，采用液态玻璃效果和动态交互设计。

## 技术栈

- **前端框架**: React 18 + TypeScript + Vite
- **样式**: Tailwind CSS + 自定义 CSS 效果
- **动画**: Framer Motion
- **平滑滚动**: Lenis
- **多语言**: i18next (支持15种语言，按需懒加载)
- **SEO**: react-helmet-async

## 目录结构

```
besteco-website/
├── src/
│   ├── components/     # React 组件
│   │   ├── Navbar.tsx       # 导航栏
│   │   ├── Hero.tsx         # 首屏区域
│   │   ├── About.tsx        # 关于我们
│   │   ├── Capabilities.tsx # 产品中心
│   │   ├── Advantages.tsx   # 核心优势
│   │   ├── Partners.tsx     # 合作伙伴
│   │   ├── News.tsx         # 新闻资讯
│   │   ├── CaseStudies.tsx  # 案例研究
│   │   ├── Certificates.tsx # 专利证书
│   │   ├── FAQ.tsx          # 常见问题
│   │   ├── Contact.tsx      # 联系方式
│   │   ├── Footer.tsx       # 页脚
│   │   ├── LiveChat.tsx     # 在线聊天
│   │   └── SeoMeta.tsx      # SEO 元信息
│   ├── hooks/          # 自定义 Hooks
│   ├── i18n/           # 多语言配置
│   │   └── locales/    # 语言文件 (zh-CN 内联，其余懒加载)
│   ├── lib/            # 共享工具 (motion presets)
│   ├── context/        # React Context (主题)
│   └── App.tsx         # 主应用
├── public/             # 静态资源
├── STAGING_RULES.md    # 测试服工作流规则
└── package.json
```

## 支持的语言

1. 简体中文 (zh-CN) - 默认
2. 繁体中文 (zh-TW)
3. 英语 (en-US)
4. 日语 (ja-JP)
5. 韩语 (ko-KR)
6. 西班牙语 (es-ES)
7. 法语 (fr-FR)
8. 德语 (de-DE)
9. 葡萄牙语 (pt-BR)
10. 俄语 (ru-RU)
11. 阿拉伯语 (ar-SA)
12. 印地语 (hi-IN)
13. 泰语 (th-TH)
14. 越南语 (vi-VN)
15. 印尼语 (id-ID)

## 快速开始

### 安装依赖

```bash
cd besteco-website
npm install
```

### 开发模式

```bash
npm run dev          # 开发模式 (端口 3000)
npm run dev:staging # 测试服模式 (端口 3001)
```

### 构建

```bash
npm run build        # 默认构建
npm run build:staging  # 测试服构建
npm run build:production # 正式服构建
```

### 预览

```bash
npm run preview
```

## 工作流规则

### 开发新功能

1. 创建功能分支: `git checkout -b feature/功能名称`
2. 开发完成后合并到 `staging` 分支
3. 在测试服审核
4. 审核通过后合并到 `main` 分支

### 测试服规则

- 所有新功能必须先在测试服测试
- 审核通过后才能部署正式服
- 详见 [STAGING_RULES.md](STAGING_RULES.md)

## 设计特点

### 液态玻璃效果 (Glassmorphism)
- 半透明背景
- 模糊效果 (backdrop-filter)
- 微妙的边框
- 悬浮高亮效果

### 动态效果
- Framer Motion 滚动入场动画
- 悬浮 3D 变换效果
- 液态流动 blob 背景

### 响应式设计
- 移动端优化的导航
- 自适应网格布局
- 灵活的字体大小

## 项目状态

- [x] 项目结构搭建
- [x] 多语言支持 (15种语言，按需懒加载)
- [x] 液态玻璃 UI 框架
- [x] Framer Motion 动画集成
- [x] Lenis 平滑滚动
- [x] 响应式设计
- [x] 测试服工作流
- [ ] 实际部署
- [ ] 内容填充
- [ ] 社交媒体链接完善

## 后续计划

1. 添加更多动态交互效果
2. 优化移动端体验
3. 接入 Figma MCP 进行设计迭代
4. 添加博客/新闻系统
5. 添加产品详情页
6. 优化 SEO

## 许可证

私有项目 - All Rights Reserved
