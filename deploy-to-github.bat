@echo off
chcp 65001 >nul
echo ========================================
echo   百市生态官网 - GitHub 部署脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] 检查 Git 安装...
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未安装 Git
    echo 请从 https://git-scm.com 下载安装
    pause
    exit /b 1
)
echo   ✓ Git 已安装

echo.
echo [2/5] 初始化 Git 仓库...
if exist .git (
    echo   ✓ 仓库已初始化
) else (
    git init
    echo   ✓ 仓库初始化完成
)

echo.
echo [3/5] 添加文件到暂存区...
git add .
echo   ✓ 文件已添加

echo.
echo [4/5] 提交更改...
git commit -m "Initial commit: 百市生态官网"
echo   ✓ 提交完成

echo.
echo [5/5] 设置远程仓库...
echo.
echo 请在 GitHub 创建仓库后，复制仓库 URL
echo 格式: https://github.com/你的用户名/besteco-website.git
echo.
set /p REMOTE_URL="请输入仓库 URL: "

git remote add origin "%REMOTE_URL%"
git branch -M main

echo.
echo ========================================
echo   正在推送到 GitHub...
echo ========================================
git push -u origin main

echo.
echo ========================================
echo   完成！现在可以在 Vercel 部署了
echo ========================================
pause
