# Day 05 – Spring Testing and Mocking

```
mvn test
```

## Exercises 1–3 – JUnit and Mockito (`StudentServiceTest`)

| Case | Test method |
|------|-------------|
| Student creation | `createsStudent`, `doesNotCreateDuplicateStudent` |
| Student retrieval | `retrievesStudentById` |
| Student not found | `throwsWhenStudentNotFound` |
| Student deletion | `deletesStudent`, `doesNotDeleteMissingStudent` |

The repository is a `@Mock`, injected into the service with `@InjectMocks`. Behaviour is set with `when().thenReturn()` and calls are checked with `verify()`.

## Exercise 4 – Integration tests (`StudentControllerIntegrationTest`)

`@SpringBootTest` with `MockMvc` calls the real endpoints. An in-memory H2 database is used so the tests run without MySQL.

The test result is in `screenshots/test-run.txt`.
