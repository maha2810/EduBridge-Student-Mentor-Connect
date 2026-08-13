@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM ----------------------------------------------------------------------------
@echo off
set ERROR_CODE=0

set MAVEN_PROJECTBASEDIR=%~dp0
if "%MAVEN_PROJECTBASEDIR%"=="" set MAVEN_PROJECTBASEDIR=.

set MAVEN_CMD=mvn
where %MAVEN_CMD% >nul 2>nul
if %ERRORLEVEL% equ 0 (
  %MAVEN_CMD% %*
  exit /b %ERRORLEVEL%
)

echo Maven not found in PATH. Please install Maven or run via IDE / mvn.
exit /b 1
