# Day 17 – React Events, Refs and Lifecycle

- **Exercise 1:** `onClick`, `onChange`, `onSubmit` in `EventsDemo`
- **Exercise 2:** `useRef` to focus, read a value and access a DOM element in `RefsDemo`
- **Exercise 3:** `ClassTimer` uses `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`
- **Exercise 4:** `HookTimer` does the same with `useEffect`

| Class method | useEffect equivalent |
|--------------|----------------------|
| `componentDidMount` | effect with `[]` |
| `componentDidUpdate` | effect with dependencies |
| `componentWillUnmount` | function returned by the effect |

Console output: `screenshots/console-log.txt`. In development, StrictMode mounts twice.

## Run

```
npm install
npm run dev
```
