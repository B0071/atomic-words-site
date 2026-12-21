import Section from '../components/Section'
import { essaysDrills } from '../data/switching'

export default function EssaysDrills() {
  return (
    <Section id="essays-drills">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT VI // ESSAYS &amp; DRILLS</span>
        <span className="mono-label">OUTPUT EXTENSIONS</span>
      </div>
      <h2>Turn single bricks into paragraphs and live spoken replies.</h2>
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
