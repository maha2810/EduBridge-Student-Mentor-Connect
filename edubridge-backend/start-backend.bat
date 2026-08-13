@echo off
echo ========================================
echo  EduBridge - Spring Boot Backend Start
echo ========================================
echo.

REM ── SET YOUR MYSQL PASSWORD HERE ───────────────────────────────────────────
set DB_PASSWORD=root

REM ── Uncomment and change above line to your actual MySQL root password ──────
REM set DB_PASSWORD=yourpassword

echo [1] DB_PASSWORD is set.
echo [2] Starting Spring Boot on http://localhost:8080 ...
echo [3] Uploaded files will be saved in: %CD%\uploads\
echo.

.\mvn_dist\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run

pause
