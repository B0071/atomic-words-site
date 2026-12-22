import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useT } from '../i18n/useI18n'

const ICON_PROPS = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2 }

// One icon per step; the step text comes from the strings.
const STEP_ICONS = [
  (
    <svg {...ICON_PROPS}>
      <rect x="3" y="6" width="18" height="12" rx="1" />
      <line x1="12" y1="9" x2="12" y2="15" />
      <line x1="9" y1="12" x2="15" y2="12" />
    </svg>
  ),
  (
    <svg {...ICON_PROPS}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 16 14" />
    </svg>
  ),
  (
    <svg {...ICON_PROPS}>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="2" y="14" width="4" height="6" rx="1" />
      <rect x="18" y="14" width="4" height="6" rx="1" />
    </svg>
  ),
]

export default function HowItWorks({ children }) {
  const t = useT().how
  return (
    <Section id="how-it-works">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} face="•_•" title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-3 mt-24">
        {t.steps.map((step, i) => (
          <div key={step.label} className="card-box">
            <div className="step-icon-box pulse-subtle" aria-hidden="true">
              {STEP_ICONS[i]}
            </div>
            <span className="mono-label">{step.label}</span>
            <h3 className="mt-6">{step.title}</h3>
            <p className="muted-copy mt-8">
              <Rich text={step.body} />
            </p>
          </div>
        ))}
      </div>
      {children}
    </Section>
  )
}
