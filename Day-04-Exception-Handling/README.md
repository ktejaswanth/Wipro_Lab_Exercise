# Day 04 – Exception Handling and REST API Validation

## Exercise 1 – Custom exceptions

| Exception | Thrown when | Status |
|-----------|-------------|--------|
| `StudentNotFoundException` | the id does not exist | 404 |
| `DuplicateStudentException` | the e-mail is already used | 409 |
| `InvalidMarksException` | marks outside 0–100 on `PATCH /students/{id}/marks` | 400 |

## Exercise 2 – Global exception handling

`GlobalExceptionHandler` is annotated with `@ControllerAdvice`. Each `@ExceptionHandler` method returns the same `ErrorResponse` shape.

## Exercise 3 – Validation

| Field | Rule | Annotation |
|-------|------|------------|
| studentName | cannot be empty | `@NotBlank` |
| email | must be valid | `@NotBlank`, `@Email` |
| marks | 0 to 100 | `@DecimalMin`, `@DecimalMax` |

The controller uses `@Valid` on the request body.

## Testing

Run `postman/Day04-Exceptions.postman_collection.json` on an empty table. Result: `screenshots/api-test-run.txt`. A sample error response is in `screenshots/output.png`.
