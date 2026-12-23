import { useCallback, useEffect, useState } from 'react'
import client, { errorMessage } from '../api/client.js'

// GET a list or object with loading and error state
export function useLoad(url) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const reload = useCallback(
    () =>
      client
        .get(url)
        .then((r) => {
          setData(r.data)
          setError('')
        })
        .catch((e) => setError(errorMessage(e))),
    [url],
  )

  useEffect(() => {
    reload()
  }, [reload])

  return { data, error, loading: data === null && !error, reload, setError }
}
