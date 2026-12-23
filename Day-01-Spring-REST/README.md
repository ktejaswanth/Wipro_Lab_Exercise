# Day 01 – Spring REST API Fundamentals

**Concepts:** REST architecture, HTTP methods, `@RestController`, `ResponseEntity`.

## Exercise 1 – Student Management application

`Student` has `studentId`, `studentName`, `department`, `email` and `marks`. Records are kept in memory by `StudentService`.

| Method | URL | Result |
|--------|-----|--------|
| GET | `/students` | all students |
| GET | `/students/{id}` | one student, 404 if missing |
| POST | `/students` | adds a student, 201 |
| PUT | `/students/{id}` | updates a student |
| DELETE | `/students/{id}` | removes a student, 204 |

Run it with `mvn spring-boot:run` and open http://localhost:8080/students

Sample body for POST and PUT:

```json
{ "studentName": "Charan Teja", "department": "IT", "email": "charan@example.com", "marks": 76 }
```

## Exercise 2 – Testing the endpoints

Import `postman/Day01-Students.postman_collection.json` into Postman and run the collection.

The same collection can be run from the terminal:

```
newman run postman/Day01-Students.postman_collection.json
```

The result is saved in `screenshots/api-test-run.txt` and the response of `GET /students` in `screenshots/output.png`.
