import { useLayoutEffect, useRef, useState } from 'react'
import { useLanguage, useT } from '../i18n/useI18n'
import { tipAnchor } from './useTips'

const LOCALES = { en: 'en-GB', uz: 'uz-Latn-UZ', ru: 'ru-RU' }

export function TipDate({ date }) {
  const { lang } = useLanguage()
  const label = new Intl.DateTimeFormat(LOCALES[lang] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
  return <time dateTime={date.toISOString()}>{label}</time>
}

// `compact`: the main-page strip (title, a few lines, link to the Tips page).
// Otherwise the full tip, as on the Tips page.
export default function TipCard({ tip, compact = false, href }) {
  const t = useT().tips
  const bodyRef = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)

  // Offer "Show more" only when the clamp actually hides text.
  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!compact && el && !expanded) setOverflows(el.scrollHeight > el.clientHeight + 1)
  }, [compact, expanded, tip.html])

  return (
    <article className={`card-box tip-card${compact ? ' tip-card--compact' : ''}`} id={compact ? undefined : tipAnchor(tip.id)}>
      {tip.image &&
        (compact ? (
          <img className="tip-image" src={tip.image} alt="" loading="lazy" decoding="async" />
        ) : (
          // Full-size picture in a new tab; on the page it stays a thumbnail.
          <a className="tip-image-link" href={tip.image} target="_blank" rel="noopener noreferrer" aria-label={t.openImage}>
            <img className="tip-image" src={tip.image} alt="" loading="lazy" decoding="async" />
          </a>
        ))}
      <div className="tip-content">
      <div className="mono-label tip-date">
        <TipDate date={tip.date} />
      </div>
      <h3 className="tip-title">{compact && href ? <a href={href}>{tip.title}</a> : tip.title}</h3>
      {compact || !tip.html ? (
        tip.body && <p className="tip-body">{tip.body}</p>
      ) : (
        // Sanitised in telegramHtml.js: only Telegram's formatting tags and https links survive.
        <div
          ref={bodyRef}
          className={`tip-body tip-html${expanded ? '' : ' is-clamped'}`}
          dangerouslySetInnerHTML={{ __html: tip.html }}
        />
      )}
      {!compact && tip.html && (overflows || expanded) && (
        <button type="button" className="tip-more" aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
          {expanded ? t.showLess : t.showMore}
        </button>
      )}
      {!compact && tip.url && (
        <a className="tip-source" href={tip.url} target="_blank" rel="noopener noreferrer">
          {t.onTelegram}
        </a>
      )}
      </div>
    </article>
  )
}
