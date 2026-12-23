import { useState } from 'react'
import client, { errorMessage } from '../api/client.js'
import RegistrationForm from '../components/RegistrationForm.jsx'

export default function Register() {
  const [message, setMessage] = useState('')
  const [failed, setFailed] = useState(false)

  async function register(student) {
    try {
      const { data } = await client.post('/students', student)
      setFailed(false)
      setMessage(`${data.studentName} registered with id ${data.id}`)
      return true
    } catch (e) {
      setFailed(true)
      setMessage(errorMessage(e))
      return false
    }
  }

  return (
    <>
      <h1>Student registration</h1>
      <RegistrationForm onRegister={register} />
      <p className={failed ? 'error' : 'pass'}>{message}</p>
    </>
  )
}
