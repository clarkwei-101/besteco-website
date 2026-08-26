# 百市生态官网部署指南

## 快速部署到 Vercel

### 方法一：使用 Vercel CLI（推荐，最快）

1. 安装 Vercel CLI：
```bash
npm i -g vercel
```

2. 在项目目录运行：
```bash
cd D:\国外独立站\besteco-website
vercel
```

3. 首次部署按提示操作，之后每次运行：
```bash
vercel --prod
```

### 方法二：通过 GitHub 部署

#### 第一步：创建 GitHub 仓库

1. 打开 https://github.com 并登录
2. 点击右上角 `+` → `New repository`
3. 仓库名称填 `besteco-website`
4. 不要勾选 "Add a README file"（已有）
5. 点击 `Create repository`

#### 第二步：初始化本地 Git 并推送

在项目目录运行：

```bash
cd D:\国外独立站\besteco-website

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 百市生态官网"

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/besteco-website.git

# 推送
git branch -M main
git push -u origin main
```

#### 第三步：连接 Vercel

1. 打开 https://vercel.com 并登录（可用 GitHub 账号）
2. 点击 `Add New...` → `Project`
3. 选择刚创建的 `besteco-website` 仓库
4. Framework Preset 会自动检测 `Vite`
5. 点击 `Deploy`

### 方法三：直接拖拽部署

1. 先构建项目：`npm run build`
2. 打开 https://vercel.com/drop
3. 直接拖拽 `dist` 文件夹到页面

---

## 常见问题

### Q: 构建失败怎么办？
A: 确保 Node.js 版本 >= 18，运行 `npm install` 后再试。

### Q: 如何自定义域名？
A: Vercel 部署后，在 Project Settings → Domains 添加你的域名。

### Q: 更新代码后如何重新部署？
A: 
- CLI: `vercel --prod`
- GitHub: 推送到 main 分支后自动部署
