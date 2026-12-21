const SORTS = [
  ['top', 'Top'],
  ['newest', 'Newest'],
  ['shipped', 'Shipped'],
]

function sortIdeas(ideas, sort) {
  if (sort === 'top') return [...ideas].sort((a, b) => b.votes - a.votes)
  if (sort === 'newest') return [...ideas].sort((a, b) => b.created - a.created)
  return ideas.filter((idea) => idea.status === 'Shipped')
}

export default function IdeaBoard({ ideas, votesLeft, sort, onSortChange, onToggleVote }) {
  return (
    <div className="card-box mt-24" id="roadmap">
      <div className="row-between wrap gap-10">
        <div>
          <span className="mono-label">ROADMAP &amp; VOTING</span>
          <h3 className="mt-4">Idea Board</h3>
        </div>
        <div className="row-wrap">
          <span className="mono-label">{votesLeft} votes left</span>
          {SORTS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`btn-pill${sort === value ? ' active' : ''}`}
              onClick={() => onSortChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="stack-10 mt-14">
        {sortIdeas(ideas, sort).map((item) => (
          <div key={item.id} className="card-flat row-between wrap gap-12">
            <div>
              <span className="eyebrow-tag">{item.category}</span> <span className="eyebrow-tag">{item.status}</span>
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
