import { useState } from 'react'
import Section from '../components/Section'
import { comparisons, coreComparisonApps } from '../data/comparisons'

const SEARCHABLE_APPS = Object.keys(comparisons).filter((name) => !coreComparisonApps.includes(name))

function ComparisonDetail({ app, onReportError }) {
  const data = comparisons[app]
  return (
    <div className="card-box mt-16">
      <div className="row-between wrap">
        <h3>Atomic Words vs. {app}</h3>
        <span className="mono-label">{data.pricing}</span>
      </div>

      <div className="grid-2 mt-14">
        <div className="card-flat">
          <span className="mono-label">WHERE {app.toUpperCase()} IS BETTER</span>
          <p className="m-0 mt-6">{data.better}</p>
        </div>
        <div className="card-flat">
          <span className="mono-label">WHERE ATOMIC WORDS IS DIFFERENT</span>
          <p className="m-0 mt-6">{data.different}</p>
        </div>
      </div>

      <div className="desktop-table-wrap table-scroll mt-16">
        <table className="mono-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>{app}</th>
              <th>Atomic Words</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map(([dimension, theirs, ours]) => (
              <tr key={dimension}>
                <td>
                  <strong>{dimension}</strong>
                </td>
                <td>{theirs}</td>
                <td>{ours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-stack-cards mt-14">
        {data.rows.map(([dimension, theirs, ours]) => (
          <div key={dimension} className="card-flat">
            <div className="mono-label">{dimension}</div>
            <div className="mt-4">
              <strong>{app}:</strong> {theirs}
            </div>
            <div className="mt-4">
              <strong>Atomic Words:</strong> {ours}
            </div>
          </div>
        ))}
      </div>

      <div className="row-between wrap mt-14">
        <span className="mono-label">Prices as of Nov 2026</span>
        <button type="button" className="btn-outline" onClick={onReportError}>
          Report an error
        </button>
      </div>
    </div>
  )
}

export default function Comparison({ onRequestComparison }) {
  const [app, setApp] = useState('Anki')
  const [search, setSearch] = useState('')

  const pickTab = (name) => {
    setApp(name)
    setSearch('')
  }

  const handleSearch = (value) => {
    setSearch(value)
    const match = value.trim()
    if (comparisons[match]) setApp(match)
  }

  return (
    <Section id="comparison">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT VIII // 1:1 COMPARISON</span>
        <span className="mono-label">Prices as of Nov 2026</span>
      </div>
      <h2>Atomic Words vs. other tools—honest trade-offs.</h2>

      <div className="pill-row mt-16" role="tablist" aria-label="Core comparison tabs">
        {coreComparisonApps.map((name) => (
          <button
            key={name}
            type="button"
            className={`pill-tab${app === name ? ' active' : ''}`}
            role="tab"
            aria-selected={app === name}
            onClick={() => pickTab(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-14">
        <label htmlFor="compSearchInput" className="mono-label comp-search-label">
          SEARCHABLE COMBOBOX // COMPARE WITH…
        </label>
        <input
          type="text"
          id="compSearchInput"
          className="comp-search-input"
          list="moreAppsDatalist"
          placeholder="Type Busuu, Babbel, Vocabulary.com, Clozemaster, Lingvist, Readlang, LingQ…"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <datalist id="moreAppsDatalist">
          {SEARCHABLE_APPS.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </div>

      <ComparisonDetail app={app} onReportError={onRequestComparison} />

      <div className="card-box mt-20">
        <h3>Don’t see your app here? Tell us. We’ll compare it honestly.</h3>
        <p className="muted-copy mt-4">We list where each rival is stronger and link dated pricing.</p>
        <button type="button" className="btn-solid mt-10" onClick={onRequestComparison}>
          Request a comparison →
        </button>
      </div>
    </Section>
  )
}
