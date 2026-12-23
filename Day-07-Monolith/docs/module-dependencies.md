# Module dependencies

| Module | Depends on | Why |
|--------|------------|-----|
| Department | – | independent |
| Course | – | independent |
| Student | Department | a student must belong to an existing department |
| Marks | Student, Course | marks are recorded for an existing student in an existing course |

```mermaid
graph LR
    Student --> Department
    Marks --> Student
    Marks --> Course
```

In the code these are direct Java method calls: `StudentService` uses `DepartmentService`, and `MarksService` uses `StudentService` and `CourseService`.
