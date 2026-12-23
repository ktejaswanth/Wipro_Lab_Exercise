# Day 06 – API Documentation using OpenAPI

## Exercise 1 – Springdoc integration

Dependency: `springdoc-openapi-starter-webmvc-ui`.

| Page | URL |
|------|-----|
| Swagger UI | http://localhost:8080/swagger-ui.html |
| OpenAPI JSON | http://localhost:8080/v3/api-docs |

## Exercises 2 and 3 – Documentation

GET, POST, PUT, PATCH and DELETE operations are described with `@Operation`, `@Parameter`, `@ApiResponse` and `@Schema`. See `StudentController`, `Student` and `OpenApiConfig`.

## Exercise 4 – Executing from Swagger UI

1. Run `mvn spring-boot:run`
2. Open Swagger UI, pick an operation and click **Try it out**, then **Execute**

Screenshots: `screenshots/swagger-ui.png` (all operations) and `screenshots/swagger-execute.png` (a request executed from the page).
