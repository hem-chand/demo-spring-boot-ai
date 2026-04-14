@echo off
setlocal

echo [1/7] Boosting Git network performance...
:: Increase buffer to 500MB for large transfers
git config http.postBuffer 524288000
git config http.lowSpeedLimit 0
git config http.lowSpeedTime 999999

echo.
echo [2/7] Configuring Git credentials...
git config user.email "phemchand987@gmail.com"
git config user.name "hem-chand"

echo.
echo [3/7] Initializing Git if needed...
if not exist .git (
    git init
    git branch -M main
)

echo.
echo [4/7] Setting remote origin...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/hem-chand/demo-spring-boot-ai.git

echo.
echo [5/7] Staging files...
:: Clear cache to ensure .gitignore is respected if files were previously tracked
git rm -r --cached . >nul 2>&1
git add .

echo.
echo [6/7] Committing changes...
git commit -m "Update DemoSpringAI with premium 3D UI and performance optimizations" >nul 2>&1 || echo Commit already up to date or no changes.

echo.
echo [7/7] Pushing to GitHub (this may take a few minutes)...
:: Using --force to ensure the remote matches your local state exactly
git push -u origin main --force

echo.
if %errorlevel% equ 0 (
    echo [SUCCESS] Your project has been pushed to: https://github.com/hem-chand/demo-spring-boot-ai.git
) else (
    echo [ERROR] Push failed. 
    echo TIP: If you see "HTTP 408", your internet might be slow. Try running this script one more time.
)

pause
