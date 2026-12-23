# Day 22 – ReactJS Evaluation and Backend Integration

- **Exercise 1:** Axios calls in `src/api/students.js`; the Vite proxy forwards `/api` to Spring Boot
- **Exercise 2:** register, list, update, delete and search students
- **Exercise 3:** loading text while fetching, backend error messages shown on screen

Screenshots: `screenshots/output.png`, `screenshots/error-message.png` (duplicate e-mail)

## Run

Start the backend first (`Day-06-OpenAPI`, port 8080), then:

```
npm install
npm run dev
```

If the backend is on another port: `$env:API_TARGET = "http://localhost:8081"` before `npm run dev`.
