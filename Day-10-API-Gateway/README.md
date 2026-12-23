# Day 10 – Spring Cloud Gateway

## Exercises 1 and 2 – Gateway and routing
`api-gateway` runs on port 8080. Routes are in `api-gateway/src/main/resources/application.yml`.

| Path | Service |
|------|---------|
| `/api/students/**` | student-service |
| `/api/courses/**` | course-service |
| `/api/marks/**` | marks-service |

## Exercises 3 and 4 – All requests through the gateway
The routes use `lb://service-name`, so the gateway finds instances through Eureka. Start order: eureka-server, the three services, then api-gateway. Then run `postman/Day10-Gateway.postman_collection.json`.

## Exercise 5 – Direct access vs gateway

| | Direct | Through gateway |
|-|--------|-----------------|
| Client needs to know | every service host and port | one address |
| Instance selection | fixed | load balanced through Eureka |
| Common concerns (security, logging, CORS) | repeated in each service | can be handled in one place |
| Extra network hop | no | yes, slightly slower |

A sample of both calls is in `screenshots/direct-vs-gateway.txt`.
