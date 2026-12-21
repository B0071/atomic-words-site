import { useState } from 'react'
import Section from '../components/Section'
import { comparisonTracker as initialTracker, ideaBoard as initialIdeas } from '../data/roadmap'
import ImportForm from './talk/ImportForm'
import IdeaForm from './talk/IdeaForm'
import CompareRequestForm from './talk/CompareRequestForm'
import BrokenForm from './talk/BrokenForm'
import IdeaBoard from './talk/IdeaBoard'

const TALK_TABS = [
  ['import', 'Import my words'],
  ['idea', 'Share an idea'],
  ['compare', 'Request a comparison'],
  ['broken', 'Something’s broken'],
]

const VOTE_BUDGET = 3
const VOTES_ALREADY_USED = 1 // sample state: this visitor has spent one vote

export default function TalkToUs({ tab, onTabChange, preview }) {
  const [ideas, setIdeas] = useState(initialIdeas)
  const [votesUsed, setVotesUsed] = useState(VOTES_ALREADY_USED)
  const [sort, setSort] = useState('top')
  const [tracker, setTracker] = useState(initialTracker)

  const addIdea = ({ title, category }) => {
    setIdeas((prev) => [
      { id: `i-${Date.now()}`, title, category, votes: 1, status: 'Under review', created: prev.length + 1, voted: true },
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
    setTracker((prev) => [...prev, { app, status: 'Queued', requests: 1 }])
  }

  return (
    <Section id="talk-to-us">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT // TALK TO US</span>
        <span className="mono-label">DIRECT DESK &amp; IDEA BOARD</span>
      </div>
      <h2>Imports, ideas, comparison requests, or bug reports.</h2>

      <div className="pill-row mt-16" role="tablist" aria-label="Talk to us topics">
        {TALK_TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`pill-tab${tab === key ? ' active' : ''}`}
            role="tab"
            aria-selected={tab === key}
            onClick={() => onTabChange(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="card-box mt-16" role="tabpanel">
        {tab === 'import' && <ImportForm />}
        {tab === 'idea' && <IdeaForm onAddIdea={addIdea} />}
        {tab === 'compare' && <CompareRequestForm tracker={tracker} onAddRequest={addComparisonRequest} />}
        {tab === 'broken' && <BrokenForm preview={preview} />}
      </div>

      <IdeaBoard
        ideas={ideas}
        votesLeft={Math.max(0, VOTE_BUDGET - votesUsed)}
        sort={sort}
        onSortChange={setSort}
        onToggleVote={toggleVote}
      />
    </Section>
  )
}
