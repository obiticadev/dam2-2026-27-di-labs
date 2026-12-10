@echo off
rem Doble clic: configura Visual Studio 2022 sin internet con los archivos de esta carpeta.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0configurar-visual-studio.ps1"
echo.
pause
