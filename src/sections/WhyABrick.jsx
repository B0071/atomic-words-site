import Part from '../components/Part'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useT } from '../i18n/useI18n'

export default function WhyABrick({ embedded = false }) {
  const t = useT().brick
  return (
    <Part id="why-a-brick" embedded={embedded}>
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title} sub={embedded}>
        <Rich text={t.lead} />
      </SectionHeader>
    </Part>
  )
}
