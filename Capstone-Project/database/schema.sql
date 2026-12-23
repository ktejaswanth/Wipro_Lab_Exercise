-- One schema per service. Hibernate creates the same tables on first run.

CREATE DATABASE IF NOT EXISTS student_service_db;
CREATE DATABASE IF NOT EXISTS course_service_db;
CREATE DATABASE IF NOT EXISTS marks_service_db;

CREATE TABLE IF NOT EXISTS student_service_db.students (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(255),
    email        VARCHAR(255),
    department   VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS course_service_db.courses (
    id      BIGINT AUTO_INCREMENT PRIMARY KEY,
    title   VARCHAR(255),
    credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS marks_service_db.marks (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT,
    course_id  BIGINT,
    score      INT NOT NULL
);

CREATE TABLE IF NOT EXISTS marks_service_db.registrations (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id   BIGINT UNIQUE,
    student_name VARCHAR(255),
    department   VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS student_service_db.app_users (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    username   VARCHAR(255) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       ENUM('ADMIN', 'FACULTY', 'STUDENT'),
    student_id BIGINT
);

CREATE TABLE IF NOT EXISTS marks_service_db.notifications (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT,
    message    VARCHAR(255),
    created_at VARCHAR(255)
);
