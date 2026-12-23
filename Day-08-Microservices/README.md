# Day 08 – Convert the monolith into microservices

| Service | Port | Database | Base path |
|---------|------|----------|-----------|
| student-service | 8081 | `student_service_db` | `/api/students` |
| course-service | 8082 | `course_service_db` | `/api/courses` |
| marks-service | 8083 | `marks_service_db` | `/api/marks` |

## Exercises 1–3
Each folder is its own Spring Boot project with its own controller, service, repository and schema. Marks only stores `studentId` and `courseId`; there are no foreign keys across services.

## Exercise 4 – Testing each service
Start one service and run its collection from `postman/`.

```powershell
$env:DB_PASSWORD = "your-password"
mvn spring-boot:run
```

Results are in `screenshots/`.
