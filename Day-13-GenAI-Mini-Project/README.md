# Day 13 – GenAI and Backend Evaluation

| Exercise | Where |
|----------|-------|
| 1 – REST API test cases | [genai/01-api-test-cases.md](genai/01-api-test-cases.md) |
| 2 – Explaining an exception | [genai/02-explain-exception.md](genai/02-explain-exception.md) |
| 3 – SQL queries | [genai/03-sql-queries.md](genai/03-sql-queries.md) |
| 4 – Service class review | [genai/04-code-review.md](genai/04-code-review.md) |
| 5 – Backend mini project | [mini-project](mini-project) |

## Mini project – Student Management Microservices

Student registration, course management and marks management services with Eureka, API Gateway, Resilience4J, Kafka, MySQL, Swagger, and JUnit/Mockito tests.

### Start order
1. MySQL and Kafka (`docker compose up -d` inside `mini-project`)
2. `eureka-server`
3. `student-service`, `course-service`, `marks-service`
4. `api-gateway`

Run `mvn spring-boot:run` in each folder, with `DB_PASSWORD` set to your MySQL password.

Swagger UI: `http://localhost:8081/swagger-ui.html` (8082 and 8083 for the other services).

### Submission items
| Item | Location |
|------|----------|
| Source code | `mini-project/` |
| Postman collection | `mini-project/postman/` |
| Database script | `mini-project/database/schema.sql` |
| Architecture diagram | `mini-project/docs/architecture.md` |
| Test and run output | `mini-project/screenshots/` |
