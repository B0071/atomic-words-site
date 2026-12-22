import { useState } from 'react'
import Section from '../components/Section'
import { coreComparisonApps } from '../data/comparisons'
import { fill } from '../i18n/format'
import { useContent, useT } from '../i18n/useI18n'

// App names are the keys and stay the same in every language; an entry's
// optional `label` is the name shown on screen (e.g. a translated "Notebook / Docs").
const appLabel = (comparisons, app) => comparisons[app]?.label || app

function ComparisonDetail({ app, onReportError }) {
  const t = useT().compare
  const { comparisons } = useContent()
  const data = comparisons[app]
  const name = appLabel(comparisons, app)
  return (
    <div className="card-box mt-16">
      <div className="row-between wrap">
        <h3>{fill(t.vs, { app: name })}</h3>
        <span className="mono-label">{data.pricing}</span>
      </div>

      <div className="grid-2 mt-14">
        <div className="card-flat">
          <span className="mono-label">{fill(t.better, { app: name.toUpperCase() })}</span>
          <p className="m-0 mt-6">{data.better}</p>
        </div>
        <div className="card-flat">
          <span className="mono-label">{t.different}</span>
          <p className="m-0 mt-6">{data.different}</p>
        </div>
      </div>

      <div className="desktop-table-wrap table-scroll mt-16">
        <table className="mono-table">
          <thead>
            <tr>
              <th>{t.dimension}</th>
              <th>{name}</th>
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
              <strong>{name}:</strong> {theirs}
            </div>
            <div className="mt-4">
              <strong>Atomic Words:</strong> {ours}
            </div>
          </div>
        ))}
      </div>

      <div className="row-between wrap mt-14">
        <span className="mono-label">{t.asOf}</span>
        <button type="button" className="btn-outline" onClick={onReportError}>
          {t.report}
        </button>
      </div>
    </div>
  )
}

export default function Comparison({ onRequestComparison, children }) {
  const t = useT().compare
  const { comparisons } = useContent()
  const searchable = Object.keys(comparisons).filter((name) => !coreComparisonApps.includes(name))
  const [app, setApp] = useState('Anki')
  const [search, setSearch] = useState('')

  const pickTab = (name) => {
    setApp(name)
    setSearch('')
  }

  const handleSearch = (value) => {
    setSearch(value)
    const match = value.trim().toLowerCase()
    const found = Object.keys(comparisons).find(
      (key) => key.toLowerCase() === match || appLabel(comparisons, key).toLowerCase() === match,
    )
    if (found) setApp(found)
  }

  return (
    <Section id="comparison">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.asOf}</span>
      </div>
      <h2>{t.title}</h2>

      <div className="pill-row mt-16" role="tablist" aria-label={t.tabsLabel}>
        {coreComparisonApps.map((name) => (
          <button
            key={name}
            type="button"
            className={`pill-tab${app === name ? ' active' : ''}`}
            role="tab"
            aria-selected={app === name}
            onClick={() => pickTab(name)}
          >
            {appLabel(comparisons, name)}
          </button>
        ))}
      </div>

      <div className="mt-14">
        <label htmlFor="compSearchInput" className="mono-label comp-search-label">
          {t.searchLabel}
        </label>
        <input
          type="text"
          id="compSearchInput"
          className="comp-search-input"
          list="moreAppsDatalist"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <datalist id="moreAppsDatalist">
          {searchable.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </div>

      <ComparisonDetail app={app} onReportError={onRequestComparison} />

      <div className="card-box mt-20">
        <h3>{t.missingTitle}</h3>
        <p className="muted-copy mt-4">{t.missingBody}</p>
        <button type="button" className="btn-solid mt-10" onClick={onRequestComparison}>
          {t.request}
        </button>
      </div>
      {children}
    </Section>
  )
}
