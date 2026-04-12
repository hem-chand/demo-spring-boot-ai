@echo off
echo.
echo [1/4] Increasing Git HTTP buffer for large transfers...
git config --global http.postBuffer 524288000

echo.
echo [2/4] Refreshing Git index to ensure .gitignore is applied...
:: This removes everything from the index and re-adds it, 
:: forcing Git to respect the .gitignore for any files that were accidentally staged.
git rm -r --cached . >nul 2>&1
git add .

echo.
echo [3/4] Updating commit message...
git commit -m "Initial commit: Professional DemoSpringAI showcase (optimized)" --amend --no-edit >nul 2>&1 || git commit -m "Initial commit: Professional DemoSpringAI showcase (optimized)"

echo.
echo [4/4] Pushing to GitHub (this may take a moment)...
git push -u origin main --force

echo.
if %errorlevel% equ 0 (
    echo [SUCCESS] Your project is now on GitHub!
) else (
    echo [ERROR] Push failed again. Please check your internet connection or GitHub repository permissions.
)
pause
