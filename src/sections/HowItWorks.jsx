import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'

const ICON_PROPS = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 }

const STEPS = [
  {
    label: 'STEP 01 // CAPTURE',
    title: 'Lay one brick',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="6" width="18" height="12" rx="1" />
        <line x1="12" y1="9" x2="12" y2="15" />
        <line x1="9" y1="12" x2="15" y2="12" />
      </svg>
    ),
    body: (
      <>
        Save <span className="key-u">one high-value word</span> with a natural phrase—not a 30-word dictionary
        dump you never revisit.
      </>
    ),
  },
  {
    label: 'STEP 02 // REVIEW',
    title: 'Catch it before it drops',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 16 14" />
      </svg>
    ),
    body: (
      <>
        Spaced intervals bring back <span className="key-u">due bricks</span> right when effort peaks, keeping
        recall in the 80–86% zone.
      </>
    ),
  },
  {
    label: 'STEP 03 // SPEAK',
    title: 'Retrieve on cue',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
        <rect x="2" y="14" width="4" height="6" rx="1" />
        <rect x="18" y="14" width="4" height="6" rx="1" />
      </svg>
    ),
    body: (
      <>
        Short active recall prompts train <span className="key-u">spoken retrieval</span> so the word shows up in
        live conversation.
      </>
    ),
  },
]

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeader
        eyebrow="ACT II // HOW IT WORKS"
        label="THREE QUIET STEPS"
        face="•_•"
        title="Capture one brick. Review before it fades. Speak under pressure."
      >
        No 40-card cramming marathons. Just <span className="key-u">one word with its real collocation</span>,
        returned right inside the 80–85% recall window.
      </SectionHeader>

      <div className="grid-3 mt-24">
        {STEPS.map((step) => (
          <div key={step.label} className="card-box">
            <div className="step-icon-box pulse-subtle" aria-hidden="true">
              {step.icon}
            </div>
            <span className="mono-label">{step.label}</span>
            <h3 className="mt-6">{step.title}</h3>
            <p className="muted-copy mt-8">{step.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
