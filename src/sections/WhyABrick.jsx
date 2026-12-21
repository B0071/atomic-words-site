import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useT } from '../i18n/useI18n'

export default function WhyABrick() {
  const t = useT().brick
  return (
    <Section id="why-a-brick">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>
    </Section>
  )
}
