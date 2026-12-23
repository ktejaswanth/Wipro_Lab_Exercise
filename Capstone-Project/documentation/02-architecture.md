# Architecture

```mermaid
flowchart LR
    U[React app] -->|/api with JWT cookie| G[API Gateway]
    G --> S[student-service]
    G --> C[course-service]
    G --> M[marks-service]
    S -->|Feign + circuit breaker| C
    S -->|Feign| M
    M -->|Feign| S
    M -->|Feign| C
    S -->|student-events| K[(Kafka)]
    K --> M
    S --> DB1[(student_service_db)]
    C --> DB2[(course_service_db)]
    M --> DB3[(marks_service_db)]
    E[Eureka] -.-> G
    E -.-> S
    E -.-> C
    E -.-> M
```

- **Discovery:** services register with Eureka; the gateway and Feign clients call them by name.
- **Resilience:** student-service uses a Resilience4J circuit breaker around course-service and returns a fallback.
- **Security:** every service validates the JWT itself, so calling a service directly is protected too. Feign calls pass the caller's token on.
