# Day 31 – Angular Routing and REST API Integration

| Route | Page |
|-------|------|
| `/home` | Home |
| `/students` | list from MySQL through the API |
| `/students/:id` | one student |
| `/add-student` | form |

- **Exercise 2:** `RouterLink` and `RouterOutlet` in `app.ts`
- **Exercise 3:** the `:id` route parameter is bound to a component input
- **Exercises 4 and 5:** `StudentApi` uses `HttpClient`
- **Exercise 6:** loading text and error messages

Screenshots: `screenshots/student-list.png`, `screenshots/output.png`

## Run

Start the backend first (`Day-06-OpenAPI`, port 8080), then:

```
npm install
npm start
```

Open http://localhost:4200. The API address is set in `proxy.conf.json`.
