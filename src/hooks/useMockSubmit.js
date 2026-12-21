import { useCallback, useEffect, useRef, useState } from 'react'

const MOCK_LATENCY_MS = 800

// Stand-in for a real network request: waits, then runs `onDone`.
// Every form goes through this hook, so connecting a backend later means
// changing this one file.
export function useMockSubmit() {
  const [pending, setPending] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const submit = useCallback((onDone) => {
    setPending(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setPending(false)
      onDone()
    }, MOCK_LATENCY_MS)
  }, [])

  return [pending, submit]
}
