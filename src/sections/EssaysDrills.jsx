import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import { useContent, useT } from '../i18n/useI18n'

export default function EssaysDrills({ embedded = false }) {
  const t = useT().essays
  const { essaysDrills } = useContent()
  return (
    <Part id="essays-drills" embedded={embedded}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title} sub={embedded} />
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
    </Part>
  )
}
