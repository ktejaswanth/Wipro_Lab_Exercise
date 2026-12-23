# Day 09 – Netflix OSS and Spring Cloud

| Application | Port |
|-------------|------|
| eureka-server | 8761 |
| student-service | 8081 |
| course-service | 8082 |
| marks-service | 8083 |

## Start order
Run `mvn spring-boot:run` in `eureka-server` first, then in each service. Set `DB_PASSWORD` to your MySQL password.

## Exercises 1–5 – Discovery
Every service has the Eureka client and registers under its `spring.application.name`. The dashboard at http://localhost:8761 lists all three (see `screenshots/eureka-dashboard.png`).

## Exercise 6 – Service to service calls
OpenFeign clients call by service name; Spring Cloud LoadBalancer picks the instance.

| Caller | Calls | Used for |
|--------|-------|----------|
| student-service | course-service, marks-service | `GET /api/students/{id}/report` |
| marks-service | student-service, course-service | checking ids before saving marks |

Test with `postman/Day09-Eureka.postman_collection.json`. Result: `screenshots/api-test-run.txt`.

The screenshot shows ports 1808x because the run was made on a machine where 8081 was already in use.
