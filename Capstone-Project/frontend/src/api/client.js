import axios from 'axios'

// The JWT is kept in an HttpOnly cookie set by the login API, so the browser sends it
// automatically and no script (including ours) can read it.
const client = axios.create({ baseURL: '/api', timeout: 10000 })

export function errorMessage(error) {
  const data = error.response?.data
  if (data?.errors?.length) return data.errors.map((e) => `${e.field}: ${e.defaultMessage}`).join(', ')
  if (data?.message) return data.message
  if (error.response?.status === 403) return 'You are not allowed to do this'
  return 'Cannot reach the server'
}

export default client
