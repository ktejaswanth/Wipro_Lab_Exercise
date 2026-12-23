# Testing and debugging

| What | How | Result |
|------|-----|--------|
| Service logic | JUnit + Mockito (`mvn test` in each service) | student 3, marks 2, course 2 passed |
| Role rules | `CourseSecurityTest` with MockMvc | 4 passed |
| REST APIs, authorised and unauthorised | Postman collection run with Newman | [api-test-run.txt](test-results/api-test-run.txt) |
| Frontend forms and validation | Vitest + Testing Library (`npm test`) | [frontend-tests.txt](test-results/frontend-tests.txt) |
| One service down | course-service stopped | [service-down.txt](test-results/service-down.txt) |

The Postman collection expects empty databases.

## Problems met and how they were solved

| Problem | Cause | Fix |
|---------|-------|-----|
| 500 "could not initialize proxy - no Session" (Day 03) | lazy collection read after the transaction ended | fetch the collection eagerly |
| Same e-mail registered twice (Day 12) | no check in the service | `existsByEmail`, returns 409 |
| `npm install` fails with "Cannot read properties of null" | npm 10.9 and optional peer dependencies | `legacy-peer-deps=true` in `.npmrc` |
