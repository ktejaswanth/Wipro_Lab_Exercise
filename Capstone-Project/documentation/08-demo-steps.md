# Demonstration steps

1. Introduce the problem and show the architecture and database diagrams
2. Show the Eureka dashboard with the registered services
3. Log in as `admin`: add a course, register a student, show the Kafka notification on the dashboard
4. Log in as `faculty`: add marks
5. Log in as `student`: show own marks; the Marks menu is not there
6. Run the Postman collection to show 401 and 403 cases
7. Stop course-service and call `GET /api/students/courses` to show the circuit breaker fallback
8. Show the tests and the GitHub repository

## Screenshots
`screenshots/01-login.png` to `06-student-dashboard.png`, `eureka-dashboard.png`, `swagger-student-service.png`.
