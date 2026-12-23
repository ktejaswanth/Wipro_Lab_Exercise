import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 8000 })

export const getStudents = () => api.get('/students').then((r) => r.data)
export const createStudent = (student) => api.post('/students', student).then((r) => r.data)
export const updateStudent = (id, student) => api.put(`/students/${id}`, student).then((r) => r.data)
export const deleteStudent = (id) => api.delete(`/students/${id}`)

// turn a backend error into a message for the screen
export function errorMessage(error) {
  const data = error.response?.data
  if (data?.fieldErrors) return Object.values(data.fieldErrors).join(', ')
  if (data?.message) return data.message
  return 'Cannot reach the server. Is the Spring Boot application running?'
}
