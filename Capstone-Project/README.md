# Capstone – Student Management Portal

A full stack application to register students, manage courses and record marks, with separate access for Admin, Faculty and Student.

## Folders

```
frontend/          React + Vite
student-service/   students, login, reports          (8081)
course-service/    courses                            (8082)
marks-service/     marks, registrations, notifications (8083)
api-gateway/       single entry point                 (8080)
eureka-server/     service discovery                  (8761)
database/          SQL script
documentation/     design, API, testing, screenshots
postman/           API collection
```

## Run

1. Start MySQL 8 and set `$env:DB_PASSWORD` to your password
2. Start Kafka: `docker compose up -d` (or a local Kafka on port 9092)
3. `mvn spring-boot:run` in `eureka-server`, then the three services, then `api-gateway`
4. In `frontend`: `npm install` and `npm run dev`, open http://localhost:5173

Set `$env:JWT_SECRET` (32 characters or more, the same in every service) for anything other than local practice.

## Demo accounts

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| faculty | faculty123 | FACULTY |
| student | student123 | STUDENT (Anil Kumar) |

They are created on first start and are for local practice only.

## Documentation

- [Project overview](documentation/01-project-overview.md)
- [Architecture](documentation/02-architecture.md)
- [Database design](documentation/03-database-design.md)
- [REST API and security](documentation/04-api-and-security.md)
- [Kafka events](documentation/05-kafka-events.md)
- [Testing and debugging](documentation/06-testing-and-debugging.md)
- [Use of GenAI](documentation/07-genai.md)
- [Demonstration steps](documentation/08-demo-steps.md)
