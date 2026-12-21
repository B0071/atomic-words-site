import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useContent, useT } from '../i18n/useI18n'

function BrickStackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <rect x="7" y="4" width="10" height="5" rx="1" />
      <rect x="4" y="10" width="7" height="5" rx="1" />
      <rect x="13" y="10" width="7" height="5" rx="1" />
      <rect x="2" y="16" width="9" height="5" rx="1" />
      <rect x="13" y="16" width="9" height="5" rx="1" />
    </svg>
  )
}

export default function MerchTeaser({ onOpenShop }) {
  const t = useT().merch
  const { merchTeaser } = useContent()
  return (
    <Section id="merch-teaser">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-2 mt-20">
        {merchTeaser.map((m) => (
          <div key={m.name} className="card-flat row gap-14">
            <div className="step-icon-box merch-icon" aria-hidden="true">
              <BrickStackIcon />
            </div>
            <div>
              <strong>
                {m.name} — {m.price}
              </strong>
              <div className="muted-copy text-sm">{m.note}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-18">
        <button type="button" className="btn-solid" onClick={onOpenShop}>
          {t.visit}
        </button>
      </div>
    </Section>
  )
}
