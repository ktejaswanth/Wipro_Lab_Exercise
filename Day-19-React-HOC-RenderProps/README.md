# Day 19 – Higher Order Components and Render Props

- **Exercise 1:** `hoc/withLogger.jsx`
- **Exercise 2:** it wraps `StudentList` and `CourseList` (see `screenshots/console-log.txt`)
- **Exercise 3:** `MouseTracker` receives a `render` prop
- **Exercise 4:** comparison

| | Normal component | Higher Order Component | Render props |
|-|------------------|------------------------|--------------|
| What it is | takes props, returns UI | function that takes a component and returns a new one | component that calls a function prop to render |
| Used for | showing UI | adding the same behaviour to many components | sharing state or logic while the caller controls the UI |
| Drawback | logic gets repeated | wrapper nesting, prop name clashes | nested callbacks can be hard to read |

Today custom hooks cover most cases where HOCs and render props were used.

## Run

```
npm install
npm run dev
```
