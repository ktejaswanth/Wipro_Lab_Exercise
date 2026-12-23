# Day 14 – Introduction to React and Project Setup

## Exercise 1 – Node.js and npm
Check the installation with `node -v` and `npm -v`.

## Exercise 2 – Create the application
Vite is used because Create React App is deprecated.

```
npm create vite@latest student-react-app -- --template react
cd student-react-app
npm install
npm run dev
```

## Exercise 3 – Project structure

| Item | Purpose |
|------|---------|
| `package.json` | project name, scripts and dependencies |
| `src/` | application source code |
| `public/` | static files served as they are |
| `src/App.jsx` | root component |
| `src/main.jsx` | entry point, renders `App` into `#root` in `index.html` |

## Exercise 4 – Welcome component
`src/components/Welcome.jsx` shows the student information.

## Run

```
npm install
npm run dev
```

Screenshot: `screenshots/output.png`
