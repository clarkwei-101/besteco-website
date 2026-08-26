# Staging vs Production Workflow

## 工作流程规则

### 1. 开发环境 (Development)
- 本地开发使用
- 所有新功能先在此环境开发
- 可以自由修改和测试

### 2. 测试服 (Staging) - **必须先上线测试**
- 所有新功能必须先在测试服上线
- 审核通过后才能迭代正式服
- 迭代步骤：
  1. 在 `staging` 分支进行开发和测试
  2. 部署到 `staging.besteco.local`
  3. 审核功能是否正常
  4. 确认无误后合并到 `main` 分支
  5. 自动部署到正式服

### 3. 正式服 (Production)
- 正式生产环境
- 只接收来自 `main` 分支的更新
- 任何更新都必须经过测试服审核

## Git 分支策略

```
main (Production)
  ↑
  │   合并审核通过的功能
  │
staging (Staging)
  ↑
  │
feature/xxx (功能开发分支)
```

## 部署流程

```bash
# 1. 开发新功能
git checkout -b feature/xxx
# ... 开发代码 ...

# 2. 提交到 staging 测试
git checkout staging
git merge feature/xxx
npm run build:staging
# 部署到 staging.besteco.local

# 3. 审核通过后合并到 main
git checkout main
git merge staging
npm run build:production
# 自动部署到正式服
```

## 审核检查清单

在测试服审核时，请检查：

- [ ] 页面加载正常
- [ ] 所有动画效果正常
- [ ] 多语言切换正常
- [ ] 表单提交正常
- [ ] 响应式布局正常
- [ ] 无控制台错误
- [ ] 无性能问题

## 回滚流程

如果正式服出现问题：

```bash
# 回滚到上一个稳定版本
git revert HEAD
npm run build:production
```

---

**规则**: 所有新功能必须先在测试服测试，确认无误后才能部署正式服。
