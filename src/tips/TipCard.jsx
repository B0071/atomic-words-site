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
        <div className="tip-body tip-html" dangerouslySetInnerHTML={{ __html: tip.html }} />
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
