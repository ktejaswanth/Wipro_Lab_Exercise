import { useCallback, useEffect, useState } from 'react'
import { createStudent, deleteStudent, errorMessage, getStudents, updateStudent } from '../api/students.js'

// loading, error and CRUD calls in one place
export function useStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setStudents(await getStudents())
      setError('')
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function run(action) {
    try {
      await action()
      await load()
      return true
    } catch (e) {
      setError(errorMessage(e))
      return false
    }
  }

  return {
    students,
    loading,
    error,
    add: (student) => run(() => createStudent(student)),
    update: (id, student) => run(() => updateStudent(id, student)),
    remove: (id) => run(() => deleteStudent(id)),
  }
}
