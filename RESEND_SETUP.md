# Resend 邮件服务 — 30 秒接通指南

> 这个项目已经把 `api/contact.ts` 切到 **Resend**（HTTPS API，不依赖 SMTP，更快更稳）。
> 剩下的工作只有一个：拿到 API Key，贴到 Vercel。

---

## 第 1 步：注册 Resend（30 秒）

1. 打开 https://resend.com/signup
2. 用你的邮箱注册（建议用 `Zihongwei99@gmail.com`，方便后续测试）
3. 验证邮箱
4. 进入 Dashboard → 左边栏 **API Keys** → **Create API Key**
   - Name: `besteco-production`
   - Permission: `Full access`（或 `Sending access`）
5. **复制生成的 Key**（长得像 `re_AbCdEf123...`，只显示一次！）

---

## 第 2 步：把 Key 配到 Vercel

在终端执行（CLI 已经登录好了）：

```bash
cd /Users/yahweh/Desktop/国外独立站/国外独立站/besteco-website/besteco-website

# 把下面 re_xxx 换成你刚复制的那串
vercel env add RESEND_API_KEY production
# 粘贴你的 key，回车

# （可选）默认发件人是 noreply@besteco.com.hk
# 想用 Resend 自带的测试发件人就执行这一行
vercel env add RESEND_FROM production
# 输入：onboarding@resend.dev  回车

# 或者保持默认（noreply@besteco.com.hk），就跳过这一步
```

或者手动：在 https://vercel.com/dashboard → 项目 `besteco-website` → Settings → Environment Variables → 添加 `RESEND_API_KEY`，环境选 `Production`（如果要测试可同时加 Preview）。

---

## 第 3 步：触发部署

```bash
vercel --prod
```

部署完成后（~1 分钟），访问 https://besteco.com.hk → 联系页面 → 填表测试。

---

## 第 4 步：看懂结果

提交后看 Vercel 日志：

```bash
vercel logs --prod
```

你应该看到：

```
[api/contact] Sent via Resend abc123 → besteco.info@bestinc.com.hk,lena.li@bestinc.com.hk,Zihongwei99@gmail.com
```

收件箱：
- `besteco.info@bestinc.com.hk` ✅
- `lena.li@bestinc.com.hk` ✅
- `Zihongwei99@gmail.com` ✅

---

## 关于发件人域名（`noreply@besteco.com.hk`）

Resend **默认不允许**用未验证的域名发件。两个选择：

### 选项 A：先用 Resend 测试域名（5 秒，**推荐先用这个测试**）
```
RESEND_FROM=onboarding@resend.dev
```
- ✅ 立刻能用，不用动 DNS
- ⚠️ **只能发给 API Key 拥有者的邮箱**（你注册 Resend 时用的那个邮箱，比如 `Zihongwei99@gmail.com`）
- ⚠️ 显示的发件人是 `onboarding@resend.dev`
- 用途：先把整条链路跑通

### 选项 B：验证 besteco.com.hk（10 分钟，**正式上线推荐**）
1. Resend Dashboard → **Domains** → **Add Domain** → 输入 `besteco.com.hk`
2. Resend 给你 3 条 DNS 记录（DKIM、SPF、DMARC）
3. 去你的 DNS 服务商（Cloudflare / GoDaddy / 阿里云 / Namecheap 等）加这几条
4. 等 DNS 生效（一般 5-30 分钟）
5. 回到 Resend 点验证
6. 然后把 `RESEND_FROM` 改回 `noreply@besteco.com.hk`
7. 重新部署（`vercel --prod`）

---

## 故障排查

| 现象 | 原因 | 解决 |
|---|---|---|
| `Email service not configured` | 没设 `RESEND_API_KEY` | 回到第 2 步 |
| `Invalid `from` address` | 域名未验证就用了 `noreply@besteco.com.hk` | 改用 `onboarding@resend.dev` 或先验证域名 |
| `You can only send emails to ...@gmail.com` | 用了 `onboarding@resend.dev` 但想发给其他人 | 验证 `besteco.com.hk` 域名 |
| 部署后还是用旧 SMTP | 环境变量没生效 | 重启一次部署：`vercel --prod`（会重新读取 env） |
