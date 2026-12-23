# Project overview

## Introduction
Student Management Portal: a small college system for student registration, courses and marks, built as microservices with a React frontend.

## Problem statement
Student records, course details and marks are often kept in separate sheets. They go out of step, anyone with the file can change them, and students cannot check their own marks easily. The portal keeps each kind of data in its own service and lets each user do only what their role allows.

## Frontend modules
| Module | Users |
|--------|-------|
| Login | all |
| Dashboard | staff see students and notifications, a student sees own marks |
| Student registration | Admin |
| Course management | Admin manages, others view |
| Marks management | Admin, Faculty |

## Backend microservices
| Service | Responsibility |
|---------|----------------|
| student-service | students, user accounts, JWT login, student report |
| course-service | courses |
| marks-service | marks, registration events, notifications |
| api-gateway | routing |
| eureka-server | discovery |
