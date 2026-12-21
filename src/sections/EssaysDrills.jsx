import Section from '../components/Section'
import { useContent, useT } from '../i18n/useI18n'

export default function EssaysDrills() {
  const t = useT().essays
  const { essaysDrills } = useContent()
  return (
    <Section id="essays-drills">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>
      <div className="grid-2 mt-18">
        {essaysDrills.map((e) => (
          <div key={e.title} className="card-box">
            <div className="row-between">
              <h3>{e.title}</h3>
              <span className="eyebrow-tag">{e.tag}</span>
            </div>
            <p className="muted-copy mt-8">{e.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
