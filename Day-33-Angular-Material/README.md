# Day 33 – Angular Material and Angular Evaluation

## Exercise 1 – Install
```
ng add @angular/material
```

## Exercise 2 – Components used
`MatToolbar`, `MatSidenav`, `MatTable`, `MatPaginator`, `MatSort`, `MatFormField`, `MatInput`, `MatButton`, `MatDialog`

## Exercises 3 to 5 – Student Management Dashboard (mini project)
- Dashboard with totals, average and passed count
- Students table with search, sorting and pages
- Add, edit and delete through dialogs, connected to the REST API

Screenshots: `screenshots/edit-dialog.png`, `screenshots/output.png`

## Run

Start the backend first (`Day-06-OpenAPI`, port 8080), then:

```
npm install
npm start
```

Open http://localhost:4200. The API address is set in `proxy.conf.json`.
