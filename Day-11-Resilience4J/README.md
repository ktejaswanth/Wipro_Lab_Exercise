# Day 11 – Circuit Breaker using Resilience4J

## Exercise 1 – Integration
Resilience4J is added to `student-service`. `CourseLookup.getCourses()` wraps the call to course-service with `@CircuitBreaker`.

## Exercise 2 – Configuration (`application.properties`)

| Setting | Value |
|---------|-------|
| sliding window | 5 calls |
| minimum calls | 3 |
| failure rate threshold | 50 % |
| wait duration in open state | 10 s |
| calls allowed in half open | 2 |
| fallback method | `CourseLookup.fallback` |

## Exercises 3 and 4 – Failure and fallback
1. Start eureka-server, the three services and api-gateway
2. Call `GET http://localhost:8080/api/students/courses`
3. Stop course-service and call it again. The fallback response is returned

## Exercise 5 – Circuit breaker states
`GET http://localhost:8081/actuator/circuitbreakers` shows the state.

- **CLOSED** – calls go through
- **OPEN** – too many failures, calls are rejected and the fallback answers
- **HALF_OPEN** – after 10 s a few trial calls are allowed; if they pass, it closes again

The recorded run is in `screenshots/circuit-breaker-states.txt`.
