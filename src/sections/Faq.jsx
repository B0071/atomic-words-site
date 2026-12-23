import { useState } from 'react'
import Section from '../components/Section'
import { useContent, useT } from '../i18n/useI18n'

function FaqItem({ item, idx }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-trigger"
        aria-expanded={open}
        aria-controls={`faqBody-${idx}`}
        id={`faqBtn-${idx}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{item.q}</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-body" id={`faqBody-${idx}`} hidden={!open}>
        <p className="faq-answer">{item.a}</p>
      </div>
    </div>
  )
}

export default function Faq({ children }) {
  const t = useT().faq
  const { faqs } = useContent()
  return (
    <Section id="faq">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ {t.eyebrow}</span>
        <span className="mono-label">{t.label}</span>
      </div>
      <h2>{t.title}</h2>
      <div className="mt-18">
        {faqs.map((item, idx) => (
          <FaqItem key={idx} item={item} idx={idx} />
        ))}
      </div>
      {children}
    </Section>
  )
}
