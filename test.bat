@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    echo Run run.bat once first to install the project dependencies.
    pause
    exit /b 1
)
echo Running VirtualWorks Task 1 checker...
.venv\Scripts\python.exe check_notes.py
pause
