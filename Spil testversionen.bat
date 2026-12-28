@echo off
chcp 65001 >nul
title QC mod Verden: testversion
cd /d "%~dp0"
where py >nul 2>nul && (py tools\spil.py) || (python tools\spil.py)
if errorlevel 1 pause
