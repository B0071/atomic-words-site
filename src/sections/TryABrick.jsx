import { useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useT } from '../i18n/useI18n'
import BrickDemo from './BrickDemo'
import CollocationLab from './CollocationLab'

const TABS = ['word', 'lab']

// Both hands-on demos in one section: the word card and the collocation lab.
export default function TryABrick() {
  const t = useT().demo
  const [tab, setTab] = useState('word')

  return (
    <Section id="product-demo">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="pill-row mt-20" role="tablist" aria-label={t.tabsLabel}>
        {TABS.map((key) => (
          <button
            key={key}
            type="button"
            className={`pill-tab${tab === key ? ' active' : ''}`}
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
          >
            {t.tabs[key]}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="demo-panel">
        {tab === 'word' ? <BrickDemo embedded /> : <CollocationLab embedded />}
      </div>
    </Section>
  )
}
