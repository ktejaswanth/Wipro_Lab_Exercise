# Day 02 – Spring Data JPA and Database Connectivity

## Exercise 1 – Spring Boot with MySQL

- Database: `studentdb` (created on first run through `createDatabaseIfNotExist=true`)
- `Student` is a JPA entity mapped to the `students` table
- `StudentRepository` extends `JpaRepository`, which provides `save()`, `findAll()`, `findById()` and `deleteById()`

Set your MySQL password before running (default is `root`):

```powershell
$env:DB_PASSWORD = "your-password"
mvn spring-boot:run
```

## Exercise 2 – Custom repository methods

| Repository method | Endpoint |
|-------------------|----------|
| `findByDepartment()` | `GET /students/department/{department}` |
| `findByStudentName()` | `GET /students/name/{name}` |
| `findByMarksGreaterThan()` | `GET /students/marks-above/{marks}` |

## Exercise 3 – Verifying the records

Run `database/verify.sql` in MySQL Workbench. The output is in `screenshots/mysql-records.txt`.

## Testing

Run `postman/Day02-Students.postman_collection.json` on an empty table (e-mail ids are unique). Result: `screenshots/api-test-run.txt`.
