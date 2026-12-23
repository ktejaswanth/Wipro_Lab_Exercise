import { useRef, useState } from 'react'
import { DEPARTMENTS, validate } from '../utils/validate.js'
import SubmittedDetails from './SubmittedDetails.jsx'

// the DOM keeps the values, they are read only on submit
function UncontrolledForm() {
  const formRef = useRef(null)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(formRef.current))
    const student = { gender: '', ...data }
    const found = validate(student)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSubmitted(student)
      formRef.current.reset()
    }
  }

  return (
    <section>
      <form className="card" ref={formRef} onSubmit={handleSubmit} noValidate>
        <h2>Uncontrolled form</h2>
        <input name="name" placeholder="Student name" defaultValue="" />
        <input name="rollNumber" placeholder="Roll number" />
        <input name="email" placeholder="Email" />
        <select name="department" defaultValue="">
          <option value="">Department</option>
          {DEPARTMENTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        {['Female', 'Male', 'Other'].map((g) => (
          <label key={g}>
            <input type="radio" name="gender" value={g} />
            {g}
          </label>
        ))}
        <button type="submit">Register</button>
        {Object.values(errors).map((message) => (
          <p className="error" key={message}>
            {message}
          </p>
        ))}
      </form>
      {submitted && <SubmittedDetails student={submitted} />}
    </section>
  )
}

export default UncontrolledForm
