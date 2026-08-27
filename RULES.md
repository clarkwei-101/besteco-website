# BestEco Website — Development Rules

## 导航架构规范

### 只有一个导航系统
- **页面顶层导航 = `<Navbar />` 组件**，位于 `src/components/Navbar.tsx`
- **`Hero` 组件里禁止内置任何导航、Logo、语言切换按钮** — 只负责首屏内容展示
- 所有页面的锚点跳转统一通过 Navbar 和 Hero 的 CTA 按钮触发

### Navbar 导航项（固定不变）
```tsx
const navItems = [
  { key: 'about',       href: '#about' },
  { key: 'products',    href: '#products' },   // 对应 Capabilities section id="products"
  { key: 'advantages',  href: '#advantages' },
  { key: 'partners',    href: '#partners' },
  { key: 'news',        href: '#news' },
  { key: 'certificates',href: '#certificates' },
  { key: 'contact',    href: '#contact' },
];
```

### Section ID 必须与导航项 href 严格对应
每个 section 的根元素必须有对应的 `id` 属性：
- About → `id="about"`
- Products/Capabilities → `id="products"`（非 `capabilities`）
- Advantages → `id="advantages"`
- Partners → `id="partners"`
- News → `id="news"`
- Certificates → `id="certificates"`
- Contact → `id="contact"`

### 品牌标识
- Navbar 左上角 Logo：绿色渐变方块 + "BestEco" 文字
- **禁止**在 Hero 或其他位置出现重复的 Logo、"a"图标、额外语言切换按钮

## 滚动行为规范
- `body` 必须设置 `overflow-y: auto; scroll-behavior: smooth;`
- **禁止**在根元素上使用 `overflow: hidden`（会阻止页面滚动）
- Hero section 使用 `h-screen overflow-hidden` 防止溢出，内容通过 `pt-20` 避开 Navbar

## 语言切换规范
- **只使用 Navbar 中的语言切换器**
- 禁止在其他组件（Hero、Footer、Modal）里重复放置语言切换按钮
