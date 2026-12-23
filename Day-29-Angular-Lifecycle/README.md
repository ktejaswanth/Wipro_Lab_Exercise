# Day 29 – Angular Lifecycle Methods

## Exercise 1 – The methods

| Method | When it runs |
|--------|--------------|
| `ngOnChanges` | an input property changes (also before `ngOnInit`) |
| `ngOnInit` | once, after the first inputs are set |
| `ngDoCheck` | on every change detection run |
| `ngAfterContentInit` | once, after projected content is added |
| `ngAfterContentChecked` | after every check of projected content |
| `ngAfterViewInit` | once, after the view is created |
| `ngAfterViewChecked` | after every check of the view |
| `ngOnDestroy` | just before the component is removed |

- **Exercise 2:** `ngOnInit` loads the student records
- **Exercise 3:** `ngOnChanges` tracks the `department` input
- **Exercise 4:** `ngOnDestroy` clears the timer
- **Exercise 5:** order printed with `console.log()`, saved in `screenshots/console-log.txt`

## Run

```
npm install
npm start
```

Open http://localhost:4200. Screenshot: `screenshots/output.png`
