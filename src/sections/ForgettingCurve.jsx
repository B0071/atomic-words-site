import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { prefersReducedMotion } from '../hooks/motion'
import Rich from '../components/Rich'
import { fixedDailyBricks, retentionMilestones } from '../data/retention'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

// Chart geometry (SVG units).
const X_COORDS = [56, 122, 188, 254, 320]
const GRID_YS = [24, 66, 108, 150]
const AXIS_FONT = { fontFamily: 'ui-monospace, monospace', fontSize: 10, fill: 'currentColor' }
const yFromPct = (pct) => (192 - (pct / 100) * 168).toFixed(1)
const linePath = (key) =>
  'M ' + retentionMilestones.map((m, i) => `${X_COORDS[i]},${yFromPct(m[key])}`).join(' L ')

const CRAM_PATH = linePath('cram')
const ATOMIC_PATH = linePath('atomic')

function RecallCurve({ playCount, onReplay }) {
  const t = useT().curve
  const milestones = useContent().retentionMilestones
  const [dayIdx, setDayIdx] = useState(0)
  const atomicRef = useRef(null)

  // Draw the Atomic Words line from left to right.
  useLayoutEffect(() => {
    const path = atomicRef.current
    if (!path) return undefined
    if (prefersReducedMotion()) {
      path.style.strokeDasharray = 'none'
      path.style.strokeDashoffset = '0'
      return undefined
    }
    const len = path.getTotalLength ? path.getTotalLength() : 320
    path.style.transition = 'none'
    path.style.strokeDasharray = String(len)
    path.style.strokeDashoffset = String(len)
    path.getBoundingClientRect() // flush styles so the transition starts from the hidden state
    const frame = requestAnimationFrame(() => {
      path.style.transition = 'stroke-dashoffset 0.9s var(--ease-studio)'
      path.style.strokeDashoffset = '0'
    })
    return () => cancelAnimationFrame(frame)
  }, [playCount])

  const active = milestones[dayIdx]

  return (
    <div className="card-box">
      <div className="row-between wrap">
        <h3>{t.chartTitle}</h3>
        <button type="button" className="btn-pill" onClick={onReplay}>
          {t.replay}
        </button>
      </div>

      <div className="chart-legend" aria-label={t.legendLabel}>
        <span>
          <span className="legend-swatch hollow" />
          {t.legendCram}
        </span>
        <span>
          <span className="legend-swatch filled" />
          {t.legendAtomic}
        </span>
      </div>

      <svg
        viewBox="0 0 360 210"
        width="100%"
        height="210"
        role="img"
        aria-label={t.chartLabel}
      >
        {GRID_YS.map((y) => (
          <line key={y} x1="36" y1={y} x2="340" y2={y} stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        ))}
        <line x1="36" y1="192" x2="340" y2="192" stroke="currentColor" strokeOpacity="0.35" />

        {/* Sweet spot band (80–85%) */}
        <rect x="36" y="49" width="304" height="9" fill="currentColor" fillOpacity="0.12" />
        <text x="340" y="45" textAnchor="end" {...AXIS_FONT}>
          {t.sweetSpot}
        </text>

        <text x="28" y="28" textAnchor="end" {...AXIS_FONT}>100%</text>
        <text x="28" y="111" textAnchor="end" {...AXIS_FONT}>50%</text>
        <text x="28" y="192" textAnchor="end" {...AXIS_FONT}>0%</text>

        <path d={CRAM_PATH} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
        <path ref={atomicRef} d={ATOMIC_PATH} fill="none" stroke="currentColor" strokeWidth="3" />
        <g>
          {retentionMilestones.map((m, i) => (
            <g key={m.day}>
              <circle cx={X_COORDS[i]} cy={yFromPct(m.cram)} r="4.5" fill="var(--bg-paper)" stroke="currentColor" strokeWidth="2" />
              <circle
                cx={X_COORDS[i]}
                cy={yFromPct(m.atomic)}
                r={i === dayIdx ? 7 : 5}
                fill="currentColor"
                stroke="var(--bg-paper)"
                strokeWidth="1.5"
              />
              <text x={X_COORDS[i]} y="206" textAnchor="middle" {...AXIS_FONT}>
                {m.day}
              </text>
            </g>
          ))}
        </g>
      </svg>

      <div className="d-btn-row" role="group" aria-label={t.dayGroup}>
        {retentionMilestones.map((m, i) => (
          <button key={m.day} type="button" className={`d-btn${i === dayIdx ? ' active' : ''}`} onClick={() => setDayIdx(i)}>
            {m.day}
          </button>
        ))}
      </div>

      <div className="card-flat mt-10" aria-live="polite">
        <div className="mono-label">{fill(t.snapshot, active)}</div>
        <div className="fw-700 mt-4">{fill(t.versus, active)}</div>
        <p className="muted-copy m-0 mt-4">{active.note}</p>
      </div>
    </div>
  )
}

// Recall at the end of the horizon follows the same milestones as the chart.
function recallAt(days) {
  if (days <= 1) return { atomic: 95, cram: 95 }
  if (days <= 3) return { atomic: 84, cram: 45 }
  if (days <= 7) return { atomic: 80, cram: 25 }
  if (days <= 14) return { atomic: 84, cram: 18 }
  return { atomic: 84, cram: 11 }
}

function PaceCalculator() {
  const t = useT().curve
  const [minutes, setMinutes] = useState(15)
  const [months, setMonths] = useState(3)

  const pace = fixedDailyBricks
  const days = months * 30
  const laid = pace * days
  const mature = Math.max(0, laid - (days > 21 ? pace * 21 : 0))
  const recall = recallAt(days)

  const metrics = [
    [t.laid, laid],
    [t.mature, mature],
    [t.atomicRecall, `${recall.atomic}%`],
    [t.cramRecall, `${recall.cram}%`],
  ]

  return (
    <div className="card-box">
      <h3>{t.calcTitle}</h3>
      <p className="muted-copy mt-4">
        <Rich text={fill(t.fixedIntake, { pace })} />
      </p>

      <div className="form-field mt-14">
        <label htmlFor="calcMinutesSlider">{fill(t.minutes, { minutes })}</label>
        <input
          type="range"
          id="calcMinutesSlider"
          min="5"
          max="45"
          step="5"
          value={minutes}
          style={{ '--fill': `${((minutes - 5) / 40) * 100}%` }}
          onChange={(e) => setMinutes(Number(e.target.value))}
        />
      </div>

      <div className="form-field">
        <label htmlFor="calcMonthsSlider">{fill(t.horizon, { months, days })}</label>
        <input
          type="range"
          id="calcMonthsSlider"
          min="1"
          max="12"
          step="1"
          value={months}
          style={{ '--fill': `${((months - 1) / 11) * 100}%` }}
          onChange={(e) => setMonths(Number(e.target.value))}
        />
      </div>

      <div className="metrics-4" aria-live="polite">
        {metrics.map(([label, value]) => (
          <div key={label} className="metric-box">
            <div className="mono-label">{label}</div>
            <div className="metric-val">{value}</div>
          </div>
        ))}
      </div>

      <p className="mono-label mt-12">{t.assumptions}</p>
    </div>
  )
}

export default function ForgettingCurve({ children }) {
  const t = useT().curve
  // Bumping this redraws the curve: on load, on the replay button, and
  // whenever the section scrolls back into view.
  const [playCount, setPlayCount] = useState(1)
  const replay = useCallback(() => setPlayCount((n) => n + 1), [])

  return (
    <Section id="problem" onEnter={replay}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} face="ಠ_ಠ" title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-2 mt-22">
        <RecallCurve playCount={playCount} onReplay={replay} />
        <PaceCalculator />
      </div>
      {children}
    </Section>
  )
}
