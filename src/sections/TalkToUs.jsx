import { useState } from 'react'
import Section from '../components/Section'
import { comparisonTracker as initialTracker, ideaBoard as initialIdeas } from '../data/roadmap'
import { useContent, useT } from '../i18n/useI18n'
import ImportForm from './talk/ImportForm'
import IdeaForm from './talk/IdeaForm'
import CompareRequestForm from './talk/CompareRequestForm'
import BrokenForm from './talk/BrokenForm'
import IdeaBoard from './talk/IdeaBoard'

const TALK_TABS = ['import', 'idea', 'compare', 'broken']

const VOTE_BUDGET = 3
const VOTES_ALREADY_USED = 1 // sample state: this visitor has spent one vote

export default function TalkToUs({ tab, onTabChange }) {
  const t = useT().talk
  const { ideaBoard: localizedIdeas } = useContent()
  const [ideas, setIdeas] = useState(initialIdeas)
  const [votesUsed, setVotesUsed] = useState(VOTES_ALREADY_USED)
  const [sort, setSort] = useState('top')
  const [tracker, setTracker] = useState(initialTracker)

  const addIdea = ({ title, category }) => {
    setIdeas((prev) => [
      { id: `i-${Date.now()}`, title, category, votes: 1, status: 'review', created: prev.length + 1, voted: true },
      ...prev,
    ])
  }

  const toggleVote = (id) => {
    const idea = ideas.find((x) => x.id === id)
    if (!idea) return
    if (!idea.voted && votesUsed >= VOTE_BUDGET) return
    const delta = idea.voted ? -1 : 1
    setIdeas((prev) => prev.map((x) => (x.id === id ? { ...x, voted: !x.voted, votes: x.votes + delta } : x)))
    setVotesUsed((used) => Math.max(0, used + delta))
  }

  const addComparisonRequest = (app) => {
    setTracker((prev) => [...prev, { app, status: 'queued', requests: 1 }])
  }

  // Votes live in state; the sample ideas' titles follow the current language.
  // Ideas a visitor posts keep the text they typed.
  const titles = Object.fromEntries(localizedIdeas.map((idea) => [idea.id, idea.title]))
  const shownIdeas = ideas.map((idea) => (titles[idea.id] ? { ...idea, title: titles[idea.id] } : idea))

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

      <div className="card-box mt-16" role="tabpanel">
        {tab === 'import' && <ImportForm />}
        {tab === 'idea' && <IdeaForm onAddIdea={addIdea} />}
        {tab === 'compare' && <CompareRequestForm tracker={tracker} onAddRequest={addComparisonRequest} />}
        {tab === 'broken' && <BrokenForm />}
      </div>

      <IdeaBoard
        ideas={shownIdeas}
        votesLeft={Math.max(0, VOTE_BUDGET - votesUsed)}
        sort={sort}
        onSortChange={setSort}
        onToggleVote={toggleVote}
      />
    </Section>
  )
}
