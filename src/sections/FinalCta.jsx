import Section from '../components/Section'
import { useT } from '../i18n/useI18n'
import { botLinkProps } from '../links'

export default function FinalCta() {
  const t = useT().final
  return (
    <Section id="final-cta">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>

      <div className="grid-2 mt-20">
        <div className="card-box">
          <span className="mono-label">{t.stepLabel}</span>
          <h3 className="mt-6">{t.stepTitle}</h3>
          <p className="muted-copy mt-12">{t.stepBody}</p>
          <a {...botLinkProps} className="btn-solid mt-12">
            {t.open}
          </a>
          <p className="mono-label mt-8">{t.upgrade}</p>
        </div>

        <div className="card-box">
          <span className="mono-label">{t.founderLabel}</span>
          <div className="row gap-12 mt-10">
            <div className="persona-portrait-frame founder-portrait" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="56" height="56">
                <rect width="64" height="64" fill="var(--bg-surface)" />
                <circle cx="32" cy="24" r="11" fill="currentColor" />
                <path d="M12 58 C14 42, 50 42, 52 58 Z" fill="currentColor" />
              </svg>
            </div>
            <div>
              <strong>Bekhruz S.</strong>
              <div className="mono-label">{t.founderRole}</div>
            </div>
          </div>
          <p className="muted-copy mt-12">{t.founderNote}</p>
        </div>
      </div>
    </Section>
  )
}
