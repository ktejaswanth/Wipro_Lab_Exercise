# REST API and security

## Authentication
`POST /api/auth/login` returns a JWT (valid for 1 hour) and also sets it in an `HttpOnly`, `SameSite=Strict` cookie.

- The React app uses only the cookie, so page scripts never hold the token. Nothing is put in `localStorage`.
- Postman and other clients send `Authorization: Bearer <token>`.
- Over HTTPS the cookie should also be marked `Secure`.

## Endpoints

| Method and path | Admin | Faculty | Student |
|-----------------|:-----:|:-------:|:-------:|
| POST `/api/auth/login`, `/logout` | open | open | open |
| GET `/api/auth/me` | yes | yes | yes |
| GET `/api/students` | yes | yes | no |
| GET `/api/students/{id}`, `/{id}/report` | yes | yes | own only |
| POST, PUT, DELETE `/api/students` | yes | no | no |
| GET `/api/courses` | yes | yes | yes |
| POST, PUT, DELETE `/api/courses` | yes | no | no |
| GET `/api/marks/student/{id}` | yes | yes | own only |
| GET `/api/marks`, `/registrations`, `/notifications` | yes | yes | no |
| POST, PUT `/api/marks` | yes | yes | no |
| DELETE `/api/marks/{id}` | yes | no | no |

Without a token the answer is 401, with the wrong role it is 403.

Swagger UI is on each service: `http://localhost:8081/swagger-ui.html` (8082, 8083).
