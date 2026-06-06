@echo off
echo =========================================
echo  Portfolio Website Updater
echo =========================================
echo.
echo Save all your changes in the Admin Panel before running this!
echo.
pause

echo Adding new files and photos...
git add .

echo Committing changes...
git commit -m "Update portfolio website"

echo Pushing to internet (GitHub Pages)...
git push

echo.
echo =========================================
echo DONE! Your website is now updating on the internet.
echo It may take 1-2 minutes for changes to be visible.
echo =========================================
pause
