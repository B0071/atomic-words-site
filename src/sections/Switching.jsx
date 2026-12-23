import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useContent, useT } from '../i18n/useI18n'

const CSV_TEMPLATE = 'word,collocation,example\nmitigate,mitigate the risk,We mitigated the risk early.\n'

function downloadCsvTemplate() {
  const url = URL.createObjectURL(new Blob([CSV_TEMPLATE], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'atomic-words-template.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export default function Switching({ onRequestImport, embedded = false }) {
  const t = useT().switching
  const { migrationGuides } = useContent()
  return (
    <Part id="switching" embedded={embedded}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title} sub={embedded}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="grid-3 mt-20">
        <div className="card-box">
          <span className="mono-label">{t.csvLabel}</span>
          <h3 className="mt-6">{t.csvTitle}</h3>
          <p className="muted-copy mt-8">{t.csvBody}</p>
          <button type="button" className="btn-outline mt-12" onClick={downloadCsvTemplate}>
            {t.csvButton}
          </button>
        </div>

        <div className="card-box">
          <span className="mono-label">{t.conciergeLabel}</span>
          <h3 className="mt-6">{t.conciergeTitle}</h3>
          <p className="muted-copy mt-8">{t.conciergeBody}</p>
          <button type="button" className="btn-solid mt-12" onClick={onRequestImport}>
            {t.conciergeButton}
          </button>
        </div>

        <div className="card-box">
          <span className="mono-label">{t.pacedLabel}</span>
          <h3 className="mt-6">{t.pacedTitle}</h3>
          <p className="muted-copy mt-8">{t.pacedBody}</p>
        </div>
      </div>

      <h3 className="mt-26">{t.guides}</h3>
      <div className="grid-3 mt-12">
        {migrationGuides.map((g) => (
          <div key={g.app} className="card-flat">
            <div className="row-between row-top">
              <strong>{g.app}</strong>
              <span className="mono-label">{g.time}</span>
            </div>
            <p className="muted-copy guide-steps">{g.steps}</p>
          </div>
        ))}
      </div>
      <p className="mono-label mt-12">{t.privacy}</p>
    </Part>
  )
}
