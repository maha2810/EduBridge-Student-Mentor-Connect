-- ============================================================
-- EduBridge – Student–Mentor Connect Platform
-- MySQL Database Setup Script
-- Run this in MySQL Workbench or MySQL CLI before starting app
-- ============================================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS edubridge;

-- Step 2: Use the database
USE edubridge;

-- ============================================================
-- NOTE: Spring Boot with JPA (ddl-auto=update) will
-- automatically create all tables on first startup.
-- You do NOT need to create tables manually.
-- Just run this script to create the database, then start the app.
-- ============================================================

-- Optional: Verify database was created
SHOW DATABASES LIKE 'edubridge';

-- ============================================================
-- TABLES auto-created by Spring Boot JPA:
-- ============================================================
-- users
--   id, name, email, password, role (STUDENT/MENTOR/ADMIN),
--   status (ACTIVE/INACTIVE), created_at
--
-- student_profiles
--   id, user_id (FK->users), department, year_of_study,
--   bio, interests
--
-- mentor_profiles
--   id, user_id (FK->users), job_title, company,
--   years_of_experience, expertise, bio, available_slots
--
-- mentorship_requests
--   id, student_id (FK->users), mentor_id (FK->users),
--   status (PENDING/ACCEPTED/REJECTED), note, created_at
--
-- messages
--   id, sender_id (FK->users), receiver_id (FK->users),
--   content, timestamp
-- ============================================================

-- ============================================================
-- To verify data after Spring Boot starts (seed data is auto-inserted):
-- ============================================================

-- Check all users:
-- SELECT id, name, email, role, status FROM users;

-- Check mentor profiles:
-- SELECT mp.id, u.name, mp.job_title, mp.company, mp.expertise
-- FROM mentor_profiles mp JOIN users u ON mp.user_id = u.id;

-- Check student profiles:
-- SELECT sp.id, u.name, sp.department, sp.year_of_study
-- FROM student_profiles sp JOIN users u ON sp.user_id = u.id;

-- Check mentorship requests:
-- SELECT mr.id, s.name AS student, m.name AS mentor, mr.status, mr.note
-- FROM mentorship_requests mr
-- JOIN users s ON mr.student_id = s.id
-- JOIN users m ON mr.mentor_id = m.id;

-- Check messages:
-- SELECT msg.id, s.name AS sender, r.name AS receiver, msg.content, msg.timestamp
-- FROM messages msg
-- JOIN users s ON msg.sender_id = s.id
-- JOIN users r ON msg.receiver_id = r.id;

-- ============================================================
-- NEW: Learning Materials Feature Tables (auto-created by JPA)
-- ============================================================
-- materials
--   id, mentor_id (FK->users), title, description,
--   file_name, file_type, file_path, uploaded_at
--
-- material_access_requests
--   id, material_id (FK->materials), student_id (FK->users),
--   status (PENDING/APPROVED/REJECTED), requested_at
--   UNIQUE constraint: (material_id, student_id)
-- ============================================================

-- Check uploaded materials:
-- SELECT m.id, u.name AS mentor, m.title, m.file_name, m.file_type, m.uploaded_at
-- FROM materials m JOIN users u ON m.mentor_id = u.id;

-- Check material access requests:
-- SELECT ar.id, s.name AS student, m.title AS material, ar.status, ar.requested_at
-- FROM material_access_requests ar
-- JOIN users s ON ar.student_id = s.id
-- JOIN materials m ON ar.material_id = m.id;
