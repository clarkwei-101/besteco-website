@echo off
REM ============================================================================
REM BestEco Website - One-Click Deploy Script (Windows CMD)
REM ============================================================================
REM Usage:
REM   scripts\deploy.cmd                REM push to main (production)
REM   scripts\deploy.cmd staging        REM push to develop (staging)
REM ============================================================================

set TARGET=%1
if "%TARGET%"=="" set TARGET=production

echo ============================================================
echo  BestEco Website - Deploy
echo ============================================================
echo.
echo Target: %TARGET%
echo.

git status --porcelain > "%TEMP%\gitstatus.txt"
findstr /r "." "%TEMP%\gitstatus.txt" >nul
if %errorlevel%==0 (
    echo ERROR: Working tree has uncommitted changes.
    echo Run: git add -A ^&^& git commit -m "your message"
    exit /b 1
)

if "%TARGET%"=="staging" goto :staging
goto :production

:production
echo Pushing to origin/main...
git push -u origin main
echo.
echo ============================================================
echo  Production deploy triggered.
echo ============================================================
echo.
echo Production URL: https://besteco-website.vercel.app/
goto :end

:staging
echo Switching to develop branch...
git checkout develop 2>nul
if %errorlevel% neq 0 git checkout -b develop
git merge main --no-ff -m "Merge main into develop"
echo Pushing to origin/develop...
git push -u origin develop
echo.
echo Staging deploy triggered.

:end