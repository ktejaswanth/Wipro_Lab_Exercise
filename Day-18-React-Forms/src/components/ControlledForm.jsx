import { useState } from 'react'
import { DEPARTMENTS, validate } from '../utils/validate.js'
import SubmittedDetails from './SubmittedDetails.jsx'

const EMPTY = { name: '', rollNumber: '', email: '', department: '', gender: '' }

// every input value lives in React state
function ControlledForm() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSubmitted(form)
      setForm(EMPTY)
    }
  }

  const field = (name, label) => (
    <div>
      <input name={name} placeholder={label} value={form[name]} onChange={handleChange} />
      <span className="error">{errors[name]}</span>
    </div>
  )

  return (
    <section>
      <form className="card" onSubmit={handleSubmit} noValidate>
        <h2>Controlled form</h2>
        {field('name', 'Student name')}
        {field('rollNumber', 'Roll number')}
        {field('email', 'Email')}
        <div>
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="">Department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <span className="error">{errors.department}</span>
        </div>
        <div>
          {['Female', 'Male', 'Other'].map((g) => (
            <label key={g}>
              <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} />
              {g}
            </label>
          ))}
          <span className="error">{errors.gender}</span>
        </div>
        <button type="submit">Register</button>
      </form>
      {submitted && <SubmittedDetails student={submitted} />}
    </section>
  )
}

export default ControlledForm
