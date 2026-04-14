#!/bin/bash

echo "[1/6] Configuring Git credentials..."
git config user.email "phemchand987@gmail.com"
git config user.name "hem-chand"

echo ""
echo "[2/6] Initializing Git if needed..."
if [ ! -d ".git" ]; then
    git init
    git branch -M main
fi

echo ""
echo "[3/6] Setting remote origin..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/hem-chand/demo-spring-boot-ai.git

echo ""
echo "[4/6] Staging files..."
# Clear cache to ensure .gitignore is respected if files were previously tracked
git rm -r --cached . 2>/dev/null
git add .

echo ""
echo "[5/6] Committing changes..."
git commit -m "Update DemoSpringAI with premium 3D UI and performance optimizations"

echo ""
echo "[6/6] Pushing to GitHub..."
git push -u origin main --force

echo ""
if [ $? -eq 0 ]; then
    echo "[SUCCESS] Your project has been pushed to: https://github.com/hem-chand/demo-spring-boot-ai.git"
else
    echo "[ERROR] Push failed. Please verify your internet connection and GitHub permissions."
fi
