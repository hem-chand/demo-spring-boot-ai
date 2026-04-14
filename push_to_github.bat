@echo off
setlocal

echo [1/6] Configuring Git credentials...
git config user.email "phemchand987@gmail.com"
git config user.name "hem-chand"

echo.
echo [2/6] Initializing Git if needed...
if not exist .git (
    git init
    git branch -M main
)

echo.
echo [3/6] Setting remote origin...
git remote remove origin >nul 2>&1
git remote add origin https://github.com/hem-chand/demo-spring-boot-ai.git

echo.
echo [4/6] Staging files...
:: Clear cache to ensure .gitignore is respected if files were previously tracked
git rm -r --cached . >nul 2>&1
git add .

echo.
echo [5/6] Committing changes...
git commit -m "Update DemoSpringAI with premium 3D UI and performance optimizations"

echo.
echo [6/6] Pushing to GitHub...
git push -u origin main --force

echo.
if %errorlevel% equ 0 (
    echo [SUCCESS] Your project has been pushed to: https://github.com/hem-chand/demo-spring-boot-ai.git
) else (
    echo [ERROR] Push failed. Please verify your internet connection and GitHub permissions.
)

pause
