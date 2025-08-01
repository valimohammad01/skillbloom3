@echo off
echo ========================================
echo    SkillBloom Deployment Helper
echo ========================================
echo.
echo Your project is ready for deployment!
echo.
echo Built files are in the 'dist' folder:
echo - index.html
echo - assets/ (CSS and JS files)
echo - SkillBloom_Logo_No_Grid.png
echo.
echo ========================================
echo DEPLOYMENT OPTIONS:
echo ========================================
echo.
echo 1. NETLIFY (Easiest):
echo    - Go to https://netlify.com
echo    - Drag and drop the 'dist' folder
echo    - Your site will be live instantly!
echo.
echo 2. VERCEL:
echo    - Go to https://vercel.com
echo    - Import your project
echo    - Set build command: npm run build
echo    - Set output directory: dist
echo.
echo 3. GITHUB PAGES:
echo    - Push code to GitHub
echo    - Go to Settings > Pages
echo    - Select /docs folder (copy dist to docs)
echo.
echo 4. TEST LOCALLY:
echo    - Run: npm run preview
echo    - Visit: http://localhost:4173
echo.
echo ========================================
echo.
pause 