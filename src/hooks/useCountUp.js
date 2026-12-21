import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './motion'

const DURATION_MS = 800

// Counts from 0 to the target value each time `runKey` changes.
// Returns progress (0–1); multiply by the target when rendering.
export function useCountUp(runKey, enabled = true) {
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return undefined
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const p = Math.min(1, (now - start) / DURATION_MS)
      setProgress(p)
      if (p < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [runKey, enabled])

  return enabled ? progress : 1
}
