@echo off
setlocal
pushd "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto usepython
py -3.11 -c "import sys" >nul 2>nul
if errorlevel 1 goto usepython
py -3.11 launch.py --open %*
goto done
:usepython
python launch.py --open %*
:done
set "sentinel_result=%errorlevel%"
popd
if not "%sentinel_result%"=="0" pause
exit /b %sentinel_result%
