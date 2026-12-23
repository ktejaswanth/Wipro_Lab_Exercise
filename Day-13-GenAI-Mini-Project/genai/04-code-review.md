# Exercise 4 – Review of a Spring Boot service class

**Prompt:** Review `StudentService` of student-service and suggest improvements.

| Finding | Action |
|---------|--------|
| The same e-mail could be registered twice | fixed: `existsByEmail` check, returns 409 |
| Update could take another student's e-mail | fixed: `existsByEmailAndIdNot` |
| The service throws `ResponseStatusException`, which ties it to the web layer | later: own exceptions with `@ControllerAdvice`, as on Day 04 |
| The event is sent right after saving; if Kafka is down it is only logged | later: outbox table and retry |
| `findAll` returns every row | later: pagination, as on Day 03 |
