import { useId } from 'react'

const PAPER = 'var(--bg-paper)'

// Halftone composite portraits, one simple variation per persona.
const SHAPES = {
  dilnoza: (
    <>
      <circle cx="48" cy="36" r="16" fill="currentColor" />
      <path d="M20 96 C22 68, 74 68, 76 96 Z" fill="currentColor" />
      <rect x="36" y="18" width="24" height="6" fill={PAPER} />
    </>
  ),
  marcus: (
    <>
      <rect x="33" y="20" width="30" height="30" rx="4" fill="currentColor" />
      <path d="M18 96 C20 66, 76 66, 78 96 Z" fill="currentColor" />
      <rect x="38" y="31" width="20" height="5" fill={PAPER} />
    </>
  ),
  aylin: (
    <>
      <circle cx="48" cy="35" r="15" fill="currentColor" />
      <path d="M22 96 C24 68, 72 68, 74 96 Z" fill="currentColor" />
      <line x1="34" y1="22" x2="62" y2="22" stroke={PAPER} strokeWidth="3" />
    </>
  ),
  kenji: (
    <>
      <circle cx="48" cy="35" r="15" fill="currentColor" />
      <path d="M18 96 C20 67, 76 67, 78 96 Z" fill="currentColor" />
      <rect x="34" y="33" width="28" height="4" fill={PAPER} />
    </>
  ),
  sofia: (
    <>
      <circle cx="48" cy="35" r="15" fill="currentColor" />
      <path d="M21 96 C23 69, 73 69, 75 96 Z" fill="currentColor" />
      <circle cx="48" cy="20" r="4" fill={PAPER} />
    </>
  ),
  ravi: (
    <>
      <circle cx="48" cy="36" r="15" fill="currentColor" />
      <path d="M19 96 C21 67, 75 67, 77 96 Z" fill="currentColor" />
      <path d="M48 56 L48 68 M42 62 L54 62" stroke={PAPER} strokeWidth="3" />
    </>
  ),
  lena: (
    <>
      <circle cx="48" cy="35" r="15" fill="currentColor" />
      <path d="M20 96 C22 68, 74 68, 76 96 Z" fill="currentColor" />
      <circle cx="48" cy="35" r="5" fill={PAPER} />
    </>
  ),
}

export default function Portrait({ id, label }) {
  const patternId = `ht-${useId().replace(/:/g, '')}`
  return (
    <svg
      viewBox="0 0 96 112"
      width="100%"
      height="100%"
      className="portrait-halftone"
      role="img"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <pattern id={patternId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="currentColor" opacity="0.22" />
        </pattern>
      </defs>
      <rect width="96" height="112" fill={`url(#${patternId})`} />
      {SHAPES[id] || SHAPES.dilnoza}
    </svg>
  )
}
