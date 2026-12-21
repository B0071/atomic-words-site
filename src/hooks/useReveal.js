import { useEffect, useRef, useState } from 'react'

// Adds the scroll-reveal behaviour: `visible` turns true the first time the
// element enters the viewport. `onEnter` fires on every entry.
export function useReveal(onEnter) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const onEnterRef = useRef(onEnter)

  useEffect(() => {
    onEnterRef.current = onEnter
  })

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            onEnterRef.current?.()
          }
        })
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}
