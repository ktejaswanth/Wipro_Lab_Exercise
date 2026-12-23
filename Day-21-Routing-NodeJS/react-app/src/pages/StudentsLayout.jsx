import { NavLink, Outlet } from 'react-router-dom'
import { students } from '../data/students.js'

// parent route: the list stays, the child route is rendered in <Outlet />
export default function StudentsLayout() {
  return (
    <>
      <h1>Students</h1>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            <NavLink to={`/students/${s.id}`}>{s.name}</NavLink>
          </li>
        ))}
      </ul>
      <Outlet />
    </>
  )
}
