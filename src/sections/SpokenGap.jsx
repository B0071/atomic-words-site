import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'

const PAPER = 'var(--bg-paper)'

function Supercar() {
  return (
    <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-label="Sleek monochrome supercar illustration">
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

function Jalopy() {
  return (
    <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-label="Dented jalopy car with smoke puffs">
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

export default function SpokenGap() {
  return (
    <Section id="spoken-gap">
      <SectionHeader
        eyebrow="ACT // THE SPOKEN GAP"
        label="PASSIVE RECOGNITION VS. LIVE SPEECH"
        title="In your head it’s a supercar. Out loud it sputters like a jalopy."
      >
        Recognizing a word when reading is <span className="key-u">not the same</span> as calling it up on a live
        call.
      </SectionHeader>

      <div className="grid-2 mt-22">
        <GapCard
          left="01 // ENGLISH IN YOUR MIND"
          right="C1 DEPTH"
          stageLabel="Aerodynamic supercar with speed lines"
          vehicle={<Supercar />}
        >
          You read articles smoothly and think, <em>"I know that word."</em> Then the pause hits.
        </GapCard>
        <GapCard
          left="02 // ENGLISH YOU SPEAK"
          right="UNPRACTICED RECALL"
          stageLabel="Tilted jalopy emitting smoke"
          vehicle={<Jalopy />}
        >
          Under real-time pressure, you fall back on safe filler phrases like <em>"very good"</em> or{' '}
          <em>"big problem."</em>
        </GapCard>
      </div>
    </Section>
  )
}
