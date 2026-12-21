import { useT } from '../i18n/useI18n'

export default function StickyMobileCta() {
  const t = useT().sticky
  return (
    <div className="sticky-mobile-cta" role="region" aria-label={t.region}>
      <span className="mono-label sticky-cta-label">{t.label}</span>
      <a href="#final-cta" className="btn-solid">
        {t.cta}
      </a>
    </div>
  )
}
