# Day 07 – Introduction to Microservices (the monolith)

## Exercise 1 – Monolithic application

One Spring Boot application with four modules, each in its own package: `student`, `course`, `marks`, `department`.

| Module | Endpoints |
|--------|-----------|
| Department | `GET/POST /departments` |
| Course | `GET/POST /courses` |
| Student | `GET/POST /students` |
| Marks | `GET/POST /marks`, `GET /marks/student/{id}` |

## Exercise 2 – Dependencies between modules
[docs/module-dependencies.md](docs/module-dependencies.md)

## Exercise 3 – Architecture diagram
[docs/architecture.md](docs/architecture.md)

## Exercise 4 – Monolith vs microservices
[docs/monolith-vs-microservices.md](docs/monolith-vs-microservices.md)

## Run

```powershell
$env:DB_PASSWORD = "your-password"
mvn spring-boot:run
```

Then run `postman/Day07-Monolith.postman_collection.json` on an empty database. Result: `screenshots/api-test-run.txt`.
