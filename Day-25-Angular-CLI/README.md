# Day 25 – Angular Overview and Angular CLI

## Exercise 1 – Install
```
node -v
npm install -g @angular/cli@21
ng version
```

## Exercise 2 – Create the application
```
ng new student-angular-app
cd student-angular-app
ng serve -o
```

## Exercise 3 – Project structure

| Item | Purpose |
|------|---------|
| `src/` | application source |
| `src/app/` | components, routes and configuration |
| `assets` | static files; new Angular projects use the `public/` folder for this |
| `angular.json` | workspace and build configuration |
| `package.json` | dependencies and scripts |
| `src/main.ts` | bootstraps the root component |

## Exercise 4 – Components
`Header`, `Footer`, `Home` and `Student`, used in `app.ts`.

## Run

```
npm install
npm start
```

Open http://localhost:4200. Screenshot: `screenshots/output.png`
