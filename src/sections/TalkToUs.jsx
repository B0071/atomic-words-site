import Section from '../components/Section'
import { useT } from '../i18n/useI18n'
import ImportForm from './talk/ImportForm'
import IdeaForm from './talk/IdeaForm'
import CompareRequestForm from './talk/CompareRequestForm'
import BrokenForm from './talk/BrokenForm'

const TALK_TABS = ['import', 'idea', 'compare', 'broken']

export default function TalkToUs({ tab, onTabChange }) {
  const t = useT().talk

  return (
    <Section id="talk-to-us">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>

      <div className="pill-row mt-16" role="tablist" aria-label={t.tabsLabel}>
        {TALK_TABS.map((key) => (
          <button
            key={key}
            type="button"
            className={`pill-tab${tab === key ? ' active' : ''}`}
            role="tab"
            aria-selected={tab === key}
            onClick={() => onTabChange(key)}
          >
            {t.tabs[key]}
          </button>
        ))}
      </div>

      <div className="card-box mt-16 talk-card" role="tabpanel">
        {tab === 'import' && <ImportForm />}
        {tab === 'idea' && <IdeaForm />}
        {tab === 'compare' && <CompareRequestForm />}
        {tab === 'broken' && <BrokenForm />}
      </div>
    </Section>
  )
}
