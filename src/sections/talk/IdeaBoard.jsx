import { fill } from '../../i18n/format'
import { useT } from '../../i18n/useI18n'

const SORTS = ['top', 'newest', 'shipped']

function sortIdeas(ideas, sort) {
  if (sort === 'top') return [...ideas].sort((a, b) => b.votes - a.votes)
  if (sort === 'newest') return [...ideas].sort((a, b) => b.created - a.created)
  return ideas.filter((idea) => idea.status === 'shipped')
}

export default function IdeaBoard({ ideas, votesLeft, sort, onSortChange, onToggleVote }) {
  const t = useT().board
  return (
    <div className="card-box mt-24" id="roadmap">
      <div className="row-between wrap gap-10">
        <div>
          <span className="mono-label">{t.label}</span>
          <h3 className="mt-4">{t.title}</h3>
        </div>
        <div className="row-wrap">
          <span className="mono-label">{fill(t.votesLeft, { n: votesLeft })}</span>
          {SORTS.map((value) => (
            <button
              key={value}
              type="button"
              className={`btn-pill${sort === value ? ' active' : ''}`}
              onClick={() => onSortChange(value)}
            >
              {t.sorts[value]}
            </button>
          ))}
        </div>
      </div>
      <div className="stack-10 mt-14">
        {sortIdeas(ideas, sort).map((item) => (
          <div key={item.id} className="card-flat row-between wrap gap-12">
            <div>
              <span className="eyebrow-tag">{t.categories[item.category]}</span>{' '}
              <span className="eyebrow-tag">{t.statuses[item.status]}</span>
              <strong className="idea-title">{item.title}</strong>
            </div>
            <button
              type="button"
              className={`btn-pill${item.voted ? ' active' : ''}`}
              aria-pressed={item.voted}
              onClick={() => onToggleVote(item.id)}
            >
              ▲ {item.votes}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
