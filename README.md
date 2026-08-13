# EduBridge – Student–Mentor Connect Platform

EduBridge is a full-stack platform connecting university students with industry mentors for academic and career guidance. Students can find mentors, send requests, communicate, and access approved learning materials. Built with React.js, Spring Boot, REST APIs, Java, and MySQL.

**Stack:** React + Vite → Spring Boot REST API → MySQL

---

## Quick Start

### 1. MySQL Setup (Run once)
```sql
CREATE DATABASE IF NOT EXISTS edubridge;
```

### 2. Set DB Password Environment Variable
```powershell
# PowerShell
$env:DB_PASSWORD = "your_mysql_root_password"

# OR set in Eclipse: Run Configurations → Environment tab → Name: DB_PASSWORD
```

### 3. Start Backend (Eclipse or Terminal)
```powershell
# Using portable Maven (included):
cd edubridge-backend
.\mvn_dist\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run

# OR open in Eclipse: Run As > Spring Boot App
```
Backend runs at: http://localhost:8080

### 4. Start Frontend
```powershell
cd edubridge-frontend
npm install   # First time only
npm run dev
```
Frontend runs at: http://localhost:5173

---

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@edubridge.com | admin123 |
| Mentor | sarah.smith@code.com | mentor123 |
| Student | rahul.kumar@student.edu | student123 |

> Login page has **Quick Demo buttons** — no typing needed for viva!

---

## Database: MySQL `edubridge`

Tables auto-created by Spring Boot JPA on first run:
- `users` — all registered users with roles
- `student_profiles` — student details
- `mentor_profiles` — mentor expertise, company, experience
- `mentorship_requests` — PENDING/ACCEPTED/REJECTED connections
- `messages` — 1-on-1 chat messages

---

## Project Structure

```
edubridge-backend/     ← Spring Boot Maven (import into Eclipse)
edubridge-frontend/    ← React Vite app (npm run dev)
edubridge-database-setup.sql  ← Run in MySQL Workbench first
```

See the complete guide in the walkthrough document for API endpoints, MySQL verification queries, and viva Q&A.

