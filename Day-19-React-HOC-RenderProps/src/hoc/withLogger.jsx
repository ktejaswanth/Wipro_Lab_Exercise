import { useEffect } from 'react'

// Higher Order Component: takes a component and returns it with logging added
function withLogger(WrappedComponent) {
  const name = WrappedComponent.displayName || WrappedComponent.name

  function WithLogger(props) {
    useEffect(() => {
      console.log(`[withLogger] ${name} mounted`)
      return () => console.log(`[withLogger] ${name} unmounted`)
    }, [])

    console.log(`[withLogger] ${name} rendered`)
    return <WrappedComponent {...props} />
  }

  WithLogger.displayName = `withLogger(${name})`
  return WithLogger
}

export default withLogger
