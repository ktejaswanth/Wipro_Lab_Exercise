# Day 03 – Spring Data JPA Advanced Operations

## Exercise 1 – Pagination and sorting

```
GET /students?page=0&size=3
GET /students?sortBy=studentName
GET /students?sortBy=marks&direction=desc
GET /students/department/CSE
```

## Exercise 2 – Entity relationships

| Relationship | Annotation | Stored in |
|--------------|------------|-----------|
| Student – Address | `@OneToOne` | `students.address_id` |
| Department – Students | `@OneToMany` / `@ManyToOne` | `students.department_id` |
| Students – Courses | `@ManyToMany` | `student_courses` |

The back references are marked `@JsonIgnore` so the JSON does not loop.

## Exercise 3 – Custom JPQL queries

| Query | Endpoint |
|-------|----------|
| students of a department | `GET /students/department/{name}` |
| students above the average marks | `GET /students/above-average` |
| students from a city | `GET /students/city/{city}` |
| students of a course | `GET /students/course/{title}` |
| count and average marks per department | `GET /departments/summary` |

## Run

Database `studentdb_advanced` is created on first start and filled with sample rows by `DataLoader`.

```powershell
$env:DB_PASSWORD = "your-password"
mvn spring-boot:run
```

Output: `screenshots/api-test-run.txt`, `screenshots/mysql-records.txt`, `screenshots/output.png`.
