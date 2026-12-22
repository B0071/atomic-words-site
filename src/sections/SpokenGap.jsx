import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useT } from '../i18n/useI18n'

const PAPER = 'var(--bg-paper)'

function Supercar({ label }) {
  return (
    <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-label={label}>
      <g className="speed-line" stroke="currentColor" strokeWidth="1.5" opacity="0.55">
        <line x1="20" y1="42" x2="72" y2="42" />
        <line x1="12" y1="62" x2="58" y2="62" />
        <line x1="24" y1="84" x2="66" y2="84" />
      </g>
      <path d="M58 106 L84 82 L146 66 L218 68 L272 88 L294 96 L292 110 L58 110 Z" fill="currentColor" />
      <path d="M150 70 L206 72 L222 86 L138 86 Z" fill={PAPER} />
      <circle cx="102" cy="110" r="17" fill={PAPER} stroke="currentColor" strokeWidth="3" />
      <circle cx="102" cy="110" r="7" fill="currentColor" />
      <circle cx="248" cy="110" r="17" fill={PAPER} stroke="currentColor" strokeWidth="3" />
      <circle cx="248" cy="110" r="7" fill="currentColor" />
    </svg>
  )
}

function Jalopy({ label }) {
  return (
    <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-label={label}>
      <g className="smoke-puff" fill="currentColor" opacity="0.45">
        <circle cx="268" cy="54" r="9" />
        <circle cx="282" cy="40" r="12" />
        <circle cx="298" cy="28" r="8" />
      </g>
      <g transform="rotate(-4 160 95)">
        <rect x="64" y="80" width="188" height="28" fill="currentColor" />
        <path d="M104 80 L122 54 L196 54 L214 80 Z" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="106" cy="112" r="15" fill={PAPER} stroke="currentColor" strokeWidth="3" />
        <circle cx="222" cy="110" r="17" fill={PAPER} stroke="currentColor" strokeWidth="3" />
      </g>
    </svg>
  )
}

function GapCard({ left, right, stageLabel, vehicle, children }) {
  return (
    <div className="gap-card">
      <div className="row-between">
        <span className="mono-label">{left}</span>
        <span className="mono-label">{right}</span>
      </div>
      <div className="vehicle-stage" aria-label={stageLabel}>
        {vehicle}
      </div>
      <p>{children}</p>
    </div>
  )
}

export default function SpokenGap({ embedded = false }) {
  const t = useT().gap
  return (
    <Part id="spoken-gap" embedded={embedded}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title} sub={embedded}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-2 mt-22">
        <GapCard left={t.mindLeft} right={t.mindRight} stageLabel={t.mindStage} vehicle={<Supercar label={t.supercar} />}>
          <Rich text={t.mindBody} />
        </GapCard>
        <GapCard left={t.speakLeft} right={t.speakRight} stageLabel={t.speakStage} vehicle={<Jalopy label={t.jalopy} />}>
          <Rich text={t.speakBody} />
        </GapCard>
      </div>
    </Part>
  )
}
