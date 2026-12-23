# Day 30 – Angular Services and Dependency Injection

- **Exercise 1:** `StudentService`
- **Exercise 2:** student data lives in the service, not in the component
- **Exercise 3:** injected with `inject(StudentService)`
- **Exercise 4:** `getStudents`, `getStudentById`, `addStudent`, `updateStudent`, `deleteStudent`
- **Exercise 5:** Dependency injection: a class asks for what it needs and Angular's injector creates and supplies it. With `providedIn: 'root'` there is one shared instance, which keeps components small and easy to test with a fake service.

## Run

```
npm install
npm start
```

Open http://localhost:4200. Screenshot: `screenshots/output.png`
