import { useState } from 'react'

const EMPTY = { studentName: '', email: '', department: '' }

export function validate(student) {
  const errors = {}
  if (student.studentName.trim().length < 3) errors.studentName = 'Name needs at least 3 letters'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) errors.email = 'Enter a valid email'
  if (!student.department) errors.department = 'Select a department'
  return errors
}

function RegistrationForm({ onRegister }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0 && (await onRegister(form))) setForm(EMPTY)
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <div>
        <input name="studentName" placeholder="Name" value={form.studentName} onChange={change} />
        <span className="error">{errors.studentName}</span>
      </div>
      <div>
        <input name="email" placeholder="Email" value={form.email} onChange={change} />
        <span className="error">{errors.email}</span>
      </div>
      <div>
        <select name="department" aria-label="Department" value={form.department} onChange={change}>
          <option value="">Department</option>
          {['CSE', 'ECE', 'EEE', 'IT', 'MECH'].map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <span className="error">{errors.department}</span>
      </div>
      <button type="submit">Register</button>
    </form>
  )
}

export default RegistrationForm
