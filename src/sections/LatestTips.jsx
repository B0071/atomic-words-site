import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import TipCard from '../tips/TipCard'
import { forLanguage, tipAnchor, useTips } from '../tips/useTips'
import { useLanguage, useT } from '../i18n/useI18n'

const TIPS_PAGE = `${import.meta.env.BASE_URL}tips/`

// A short strip of the three newest Tips posts. Hidden until the feed has tips,
// so a missing or empty feed never leaves an empty box on the page.
export default function LatestTips() {
  const t = useT().tips
  const { lang } = useLanguage()
  const { status, tips } = useTips()
  if (status !== 'ready' || tips.length === 0) return null

  const latest = forLanguage(tips, lang).slice(0, 3)
  return (
    <Section id="tips">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.stripTitle} />
      <div className="tips-grid mt-18">
        {latest.map((tip) => (
          <TipCard key={tip.id} tip={tip} compact href={`${TIPS_PAGE}#${tipAnchor(tip.id)}`} />
        ))}
      </div>
      <a className="btn-outline mt-18 tips-all" href={TIPS_PAGE}>
        {t.all}
      </a>
    </Section>
  )
}
