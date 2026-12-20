@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    echo [1/3] Creating virtual environment...
    py -3 -m venv .venv
    if errorlevel 1 python -m venv .venv
    if errorlevel 1 goto error
)
echo [2/3] Installing required packages...
.venv\Scripts\python.exe -m pip install -r starter\requirements.txt
if errorlevel 1 goto error
echo [3/3] Starting Quick Notes at http://127.0.0.1:5000
cd starter
..\.venv\Scripts\python.exe app.py
goto end
:error
echo.
echo Setup failed. Check that Python and pip are installed and that internet access is available.
pause
:end
endlocal
