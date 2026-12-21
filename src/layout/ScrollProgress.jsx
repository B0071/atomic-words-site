import { useEffect, useRef } from 'react'

// Brick-stacking bar across the top that fills as you scroll.
export default function ScrollProgress() {
  const fillRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      if (fillRef.current) fillRef.current.style.width = `${pct.toFixed(1)}%`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="brick-progress-wrap" aria-hidden="true">
      <div className="brick-progress-fill" ref={fillRef} />
    </div>
  )
}
