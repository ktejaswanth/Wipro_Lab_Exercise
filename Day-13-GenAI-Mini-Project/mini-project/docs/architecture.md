# Architecture – Student Management Microservices

```mermaid
flowchart LR
    C[Client / Postman] --> G[API Gateway :8080]
    G --> S[student-service :8081]
    G --> CS[course-service :8082]
    G --> M[marks-service :8083]
    S -- Feign + circuit breaker --> CS
    S -- Feign --> M
    M -- Feign --> S
    M -- Feign --> CS
    S -- student-events --> K[(Kafka)]
    K --> M
    S --> D1[(student_service_db)]
    CS --> D2[(course_service_db)]
    M --> D3[(marks_service_db)]
    E[Eureka :8761] -. registry .- G
    E -. registry .- S
    E -. registry .- CS
    E -. registry .- M
```
