import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { migrationGuides } from '../data/switching'

const CSV_TEMPLATE = 'word,collocation,example\nmitigate,mitigate the risk,We mitigated the risk early.\n'

function downloadCsvTemplate() {
  const url = URL.createObjectURL(new Blob([CSV_TEMPLATE], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'atomic-words-template.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export default function Switching({ onRequestImport }) {
  return (
    <Section id="switching">
      <SectionHeader eyebrow="ACT // SWITCHING?" label="PACED MIGRATION" title="Bring your words. Leave the clutter.">
        You don’t have to start from zero, and you don’t have to import everything.{' '}
        <span className="key-u">Bring the words you keep missing</span>. We’ll pace the rest.
      </SectionHeader>

      <div className="grid-3 mt-20">
        <div className="card-box">
          <span className="mono-label">PATH 01 // PRO</span>
          <h3 className="mt-6">Self-serve CSV</h3>
          <p className="muted-copy mt-8">Download template, upload CSV, preview first 10 rows, confirm.</p>
          <button type="button" className="btn-outline mt-12" onClick={downloadCsvTemplate}>
            Download CSV template
          </button>
        </div>

        <div className="card-box">
          <span className="mono-label">PATH 02 // CONCIERGE</span>
          <h3 className="mt-6">Import Concierge</h3>
          <p className="muted-copy mt-8">
            For Anki (.apkg), Quizlet exports, spreadsheets, or notebook photos. Reply within 48 hours (Believers:
            priority).
          </p>
          <button type="button" className="btn-solid mt-12" onClick={onRequestImport}>
            Request an import
          </button>
        </div>

        <div className="card-box">
          <span className="mono-label">PATH 03 // PACED INTAKE</span>
          <h3 className="mt-6">Only the words that hurt</h3>
          <p className="muted-copy mt-8">
            Filter to words you missed; imported bricks enter as a paced backlog (e.g. 5/day) so daily caps stay calm.
          </p>
        </div>
      </div>

      <h3 className="mt-26">Migration guides</h3>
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
      <p className="mono-label mt-12">Your files are used only for import and deleted afterwards.</p>
    </Section>
  )
}
